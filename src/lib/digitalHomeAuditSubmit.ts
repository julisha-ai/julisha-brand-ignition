import { supabase } from "@/integrations/supabase/client";
import {
  AuditTierId,
  generateClientReferenceId,
  IndustryArchetypeId,
  JurisdictionCode,
  normalizeAndValidateWebsiteUrl,
  sanitizeAuditText,
} from "./digitalHomeAudit";

export interface DigitalHomeAuditPayload {
  referenceId?: string;
  websiteUrl: string;
  industryArchetype: IndustryArchetypeId;
  auditTier: AuditTierId;
  fullName: string;
  email: string;
  company: string;
  phone?: string;
  jurisdictions: JurisdictionCode[];
  primaryGoal?: string;
  competitorUrl?: string;
  dpaConsent: boolean;
  sourcePath?: string;
  companyWebsiteFax?: string; // Honeypot field — must stay empty
  formOpenedAtMs?: number;
}

export interface DigitalHomeAuditResult {
  ok: boolean;
  referenceId: string;
  normalizedUrl: string;
  domainNormalized: string;
  sheetsSynced: boolean;
  dbSynced: boolean;
  duplicateWithin30Days: boolean;
  gateway: "netlify-proxy" | "supabase-edge" | "resilient-fallback" | "validation-error";
  submittedAt: string;
  error?: string;
}

/**
 * Tri-Resilient Submission Cascade:
 * 1. Primary: Same-origin Netlify Function `/api/digital-home-audit` (server-to-server Sheets + Supabase)
 * 2. Secondary: Supabase Edge Function `digital-home-audit-request` (server-to-server Sheets + Supabase)
 * 3. Zero-Lost-Lead Fail-Safe: Supabase `contact_submissions` anon insert (NO `.select().single()`!)
 *    + optional direct CORS-simple Apps Script fallback if `VITE_BRANDWISE_APPS_SCRIPT_FALLBACK_URL` is configured.
 */
export async function submitDigitalHomeAuditRequest(
  rawPayload: DigitalHomeAuditPayload
): Promise<DigitalHomeAuditResult> {
  const urlCheck = normalizeAndValidateWebsiteUrl(rawPayload.websiteUrl);
  const referenceId = rawPayload.referenceId || generateClientReferenceId();
  const submittedAt = new Date().toISOString();

  if (!urlCheck.valid) {
    return {
      ok: false,
      referenceId,
      normalizedUrl: "",
      domainNormalized: "",
      sheetsSynced: false,
      dbSynced: false,
      duplicateWithin30Days: false,
      gateway: "validation-error",
      submittedAt,
      error: urlCheck.error || "Invalid website URL.",
    };
  }

  let normalizedCompetitor = "";
  if (rawPayload.competitorUrl && rawPayload.competitorUrl.trim().length > 0) {
    const compCheck = normalizeAndValidateWebsiteUrl(rawPayload.competitorUrl);
    normalizedCompetitor = compCheck.valid ? compCheck.normalizedUrl : "";
  }

  const sanitizedBody = {
    referenceId,
    websiteUrl: urlCheck.normalizedUrl,
    domainNormalized: urlCheck.domainNormalized,
    industryArchetype: rawPayload.industryArchetype,
    auditTier: rawPayload.auditTier,
    fullName: sanitizeAuditText(rawPayload.fullName, 120),
    email: sanitizeAuditText(rawPayload.email, 160).toLowerCase(),
    company: sanitizeAuditText(rawPayload.company, 160),
    phone: rawPayload.phone ? sanitizeAuditText(rawPayload.phone, 40) : "",
    jurisdictions: rawPayload.jurisdictions.length > 0 ? rawPayload.jurisdictions : (["KE"] as JurisdictionCode[]),
    primaryGoal: rawPayload.primaryGoal ? sanitizeAuditText(rawPayload.primaryGoal, 600) : "",
    competitorUrl: normalizedCompetitor,
    dpaConsent: Boolean(rawPayload.dpaConsent),
    sourcePath: rawPayload.sourcePath || "/brandwise/digital-home-snapshot",
    companyWebsiteFax: rawPayload.companyWebsiteFax || "",
    elapsedMs: rawPayload.formOpenedAtMs ? Date.now() - rawPayload.formOpenedAtMs : 5000,
    submittedAt,
  };

  // Gateway 1: Primary Same-Origin Netlify Function Proxy
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);
    const response = await fetch("/api/digital-home-audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sanitizedBody),
      signal: controller.signal,
    });
    window.clearTimeout(timeoutId);

    const contentType = response.headers.get("content-type") || "";
    if (response.ok && contentType.includes("application/json")) {
      const data = await response.json();
      if (data?.ok) {
        return {
          ok: true,
          referenceId: data.referenceId || referenceId,
          normalizedUrl: urlCheck.normalizedUrl,
          domainNormalized: data.domainNormalized || urlCheck.domainNormalized,
          sheetsSynced: Boolean(data.sheetsSynced),
          dbSynced: Boolean(data.dbSynced),
          duplicateWithin30Days: Boolean(data.duplicateWithin30Days),
          gateway: "netlify-proxy",
          submittedAt: data.submittedAt || submittedAt,
        };
      }
    }
  } catch {
    // Expected on local Vite dev or non-Netlify previews; cascade smoothly to Gateway 2.
  }

  // Gateway 2: Secondary Supabase Edge Function Proxy
  try {
    const { data, error } = await supabase.functions.invoke("digital-home-audit-request", {
      body: sanitizedBody,
    });

    if (!error && data?.ok) {
      return {
        ok: true,
        referenceId: data.referenceId || referenceId,
        normalizedUrl: urlCheck.normalizedUrl,
        domainNormalized: data.domainNormalized || urlCheck.domainNormalized,
        sheetsSynced: Boolean(data.sheetsSynced),
        dbSynced: Boolean(data.dbSynced),
        duplicateWithin30Days: Boolean(data.duplicateWithin30Days),
        gateway: "supabase-edge",
        submittedAt: data.submittedAt || submittedAt,
      };
    }
  } catch {
    // Cascade smoothly to Gateway 3 if Edge Function is not yet deployed in remote project.
  }

  // Gateway 3: Zero-Lost-Lead Durable Fail-Safe (`contact_submissions` + optional Sheets fallback)
  let dbSynced = false;
  let sheetsSynced = false;

  const fallbackSummary = [
    `[BrandWise Digital Home Snapshot Request]`,
    `Reference ID: ${sanitizedBody.referenceId}`,
    `Website URL: ${sanitizedBody.websiteUrl}`,
    `Normalized Domain: ${sanitizedBody.domainNormalized}`,
    `Industry Archetype: ${sanitizedBody.industryArchetype}`,
    `Requested Depth: ${sanitizedBody.auditTier}`,
    `Jurisdictions: ${sanitizedBody.jurisdictions.join(", ")}`,
    sanitizedBody.competitorUrl ? `Competitor URL: ${sanitizedBody.competitorUrl}` : "",
    sanitizedBody.primaryGoal ? `Primary Goal: ${sanitizedBody.primaryGoal}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  try {
    // IMPORTANT: Never chain .select().single() on anon inserts because SELECT is authenticated-only.
    const { error: dbError } = await supabase.from("contact_submissions").insert([
      {
        name: sanitizedBody.fullName,
        email: sanitizedBody.email,
        company: sanitizedBody.company || null,
        phone: sanitizedBody.phone || null,
        service: `brandwise-${sanitizedBody.auditTier}`,
        budget: sanitizedBody.industryArchetype,
        message: fallbackSummary,
      },
    ]);
    if (!dbError) {
      dbSynced = true;
    }
  } catch {
    dbSynced = false;
  }

  const directAppsScriptUrl = import.meta.env.VITE_BRANDWISE_APPS_SCRIPT_FALLBACK_URL as string | undefined;
  if (directAppsScriptUrl && directAppsScriptUrl.startsWith("https://script.google.com/")) {
    try {
      const gasRes = await fetch(directAppsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(sanitizedBody),
        redirect: "follow",
      });
      if (gasRes.ok) {
        sheetsSynced = true;
      }
    } catch {
      sheetsSynced = false;
    }
  }

  if (dbSynced || sheetsSynced) {
    return {
      ok: true,
      referenceId: sanitizedBody.referenceId,
      normalizedUrl: sanitizedBody.websiteUrl,
      domainNormalized: sanitizedBody.domainNormalized,
      sheetsSynced,
      dbSynced,
      duplicateWithin30Days: false,
      gateway: "resilient-fallback",
      submittedAt,
    };
  }

  return {
    ok: false,
    referenceId: sanitizedBody.referenceId,
    normalizedUrl: sanitizedBody.websiteUrl,
    domainNormalized: sanitizedBody.domainNormalized,
    sheetsSynced: false,
    dbSynced: false,
    duplicateWithin30Days: false,
    gateway: "resilient-fallback",
    submittedAt,
    error:
      "We could not reach the intake servers right now. Please retry or email marketing@julishasolutions.com with your URL.",
  };
}
