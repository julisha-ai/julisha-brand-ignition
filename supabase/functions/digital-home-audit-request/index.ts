import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.50.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const ZERO_WIDTH_BIDI_REGEX = /[\u200B-\u200D\u00AD\uFEFF\u202A-\u202E]/g;

const ALLOWED_ARCHETYPES = new Set([
  "ecommerce_dtc",
  "b2b_saas",
  "high_ticket_agency_prof",
  "local_brick_mortar",
  "creator_education",
]);

const ALLOWED_TIERS = new Set([
  "tier_0_snapshot",
  "tier_1_full_audit",
  "tier_2_executive",
  "tier_3_sprint",
  "tier_4_sentinel",
]);

const PRIVATE_HOST_PATTERNS = [
  /^localhost$/i,
  /\.local$/i,
  /\.internal$/i,
  /\.localhost$/i,
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^169\.254\./,
  /^0\.0\.0\.0$/,
  /^172\.(1[6-9]|2\d|3[0-1])\./,
  /^\[?::1\]?$/,
  /^\[?fe80:/i,
  /^\[?fc00:/i,
  /^\[?fd/i,
];

function sanitizeField(val: unknown, maxLen = 400): string {
  if (typeof val !== "string") return "";
  return val
    .normalize("NFKC")
    .replace(ZERO_WIDTH_BIDI_REGEX, "")
    .replace(/<\/?untrusted_context>/gi, "")
    .trim()
    .slice(0, maxLen);
}

function validatePublicUrl(raw: unknown): {
  valid: boolean;
  normalizedUrl?: string;
  domainNormalized?: string;
  error?: string;
} {
  const cleaned = sanitizeField(raw, 320);
  if (!cleaned) return { valid: false, error: "Website URL is required." };
  const lower = cleaned.toLowerCase();
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("file:") ||
    lower.startsWith("ftp:")
  ) {
    return { valid: false, error: "Unsupported URL scheme." };
  }
  const candidate = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { valid: false, error: "Only HTTP/HTTPS URLs are supported." };
    }
    const hostname = parsed.hostname.toLowerCase();
    if (PRIVATE_HOST_PATTERNS.some((re) => re.test(hostname))) {
      return { valid: false, error: "Private or loopback hosts cannot be audited." };
    }
    const parts = hostname.split(".").filter(Boolean);
    const tld = parts[parts.length - 1] || "";
    if (parts.length < 2 || tld.length < 2) {
      return { valid: false, error: "Valid public domain required." };
    }
    return {
      valid: true,
      normalizedUrl: parsed.toString(),
      domainNormalized: hostname.replace(/^www\./, ""),
    };
  } catch {
    return { valid: false, error: "Malformed website URL." };
  }
}

function generateServerReferenceId(): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(
    now.getUTCDate()
  ).padStart(2, "0")}`;
  const bytes = new Uint8Array(2);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `BWA-${datePart}-${hex}`;
}

async function postToAppsScript(appsScriptUrl: string, payload: Record<string, unknown>) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        redirect: "follow",
      });
      const text = await response.text();
      if (response.ok) {
        try {
          const parsed = JSON.parse(text);
          if (parsed?.ok !== false) {
            return {
              synced: true,
              rowNumber: parsed?.rowNumber ?? null,
              duplicateWithin30Days: Boolean(parsed?.duplicateWithin30Days),
            };
          }
        } catch {
          if (!text.toLowerCase().includes("<!doctype html")) {
            return { synced: true, rowNumber: null, duplicateWithin30Days: false };
          }
        }
      }
    } catch {
      // Retry once after short backoff
    }
    if (attempt === 0) {
      await new Promise((resolve) => setTimeout(resolve, 650));
    }
  }
  return { synced: false, rowNumber: null, duplicateWithin30Days: false };
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();

    if (typeof body.companyWebsiteFax === "string" && body.companyWebsiteFax.trim().length > 0) {
      return new Response(
        JSON.stringify({ ok: true, referenceId: generateServerReferenceId(), filtered: true }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const urlCheck = validatePublicUrl(body.websiteUrl);
    if (!urlCheck.valid || !urlCheck.normalizedUrl || !urlCheck.domainNormalized) {
      return new Response(
        JSON.stringify({ ok: false, error: urlCheck.error || "Invalid URL" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const fullName = sanitizeField(body.fullName, 120);
    const email = sanitizeField(body.email, 160).toLowerCase();
    const company = sanitizeField(body.company, 160);
    const phone = sanitizeField(body.phone, 40) || null;
    const industryArchetype = ALLOWED_ARCHETYPES.has(body.industryArchetype)
      ? body.industryArchetype
      : "high_ticket_agency_prof";
    const auditTier = ALLOWED_TIERS.has(body.auditTier) ? body.auditTier : "tier_0_snapshot";
    const primaryGoal = sanitizeField(body.primaryGoal, 600) || null;
    const dpaConsent = Boolean(body.dpaConsent);
    const sourcePath = sanitizeField(body.sourcePath, 120) || "/brandwise/digital-home-snapshot";

    const rawJurisdictions = Array.isArray(body.jurisdictions) ? body.jurisdictions : ["KE"];
    const jurisdictions = rawJurisdictions
      .map((j: unknown) => sanitizeField(String(j), 32))
      .filter(Boolean)
      .slice(0, 6);

    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !company || !dpaConsent) {
      return new Response(
        JSON.stringify({ ok: false, error: "Required fields or DPA consent missing." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let competitorUrl: string | null = null;
    if (typeof body.competitorUrl === "string" && body.competitorUrl.trim().length > 0) {
      const compCheck = validatePublicUrl(body.competitorUrl);
      if (compCheck.valid && compCheck.normalizedUrl) {
        competitorUrl = compCheck.normalizedUrl;
      }
    }

    const referenceId =
      typeof body.referenceId === "string" && /^BWA-\d{8}-[A-Z0-9]{4,8}$/.test(body.referenceId)
        ? body.referenceId
        : generateServerReferenceId();
    const submittedAt = new Date().toISOString();

    const appsScriptUrl = Deno.env.get("APPS_SCRIPT_AUDIT_URL");
    const sharedSecret = Deno.env.get("BRANDWISE_SHEETS_SECRET") || "";
    let sheetsResult = { synced: false, rowNumber: null as number | null, duplicateWithin30Days: false };

    if (appsScriptUrl && appsScriptUrl.startsWith("https://script.google.com/")) {
      sheetsResult = await postToAppsScript(appsScriptUrl, {
        sharedSecret,
        referenceId,
        submittedAt,
        websiteUrl: urlCheck.normalizedUrl,
        domainNormalized: urlCheck.domainNormalized,
        industryArchetype,
        auditTier,
        fullName,
        email,
        company,
        phone: phone || "",
        jurisdictions: jurisdictions.length > 0 ? jurisdictions : ["KE"],
        primaryGoal: primaryGoal || "",
        competitorUrl: competitorUrl || "",
        dpaConsent,
        sourcePath,
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    let dbSynced = false;

    if (supabaseUrl && supabaseServiceKey) {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      const { error: insertError } = await supabase.from("digital_home_audit_requests").insert({
        reference_id: referenceId,
        website_url: urlCheck.normalizedUrl,
        domain_normalized: urlCheck.domainNormalized,
        industry_archetype: industryArchetype,
        audit_tier: auditTier,
        full_name: fullName,
        email,
        company,
        phone,
        jurisdictions: jurisdictions.length > 0 ? jurisdictions : ["KE"],
        primary_goal: primaryGoal,
        competitor_url: competitorUrl,
        dpa_consent: dpaConsent,
        source_path: sourcePath,
        status: "NEW",
        sheets_sync_status: sheetsResult.synced ? "SYNCED" : appsScriptUrl ? "RETRY_NEEDED" : "NOT_CONFIGURED",
        sheets_row_number: sheetsResult.rowNumber,
        duplicate_within_30d: sheetsResult.duplicateWithin30Days,
      });

      if (!insertError) {
        dbSynced = true;
      } else {
        const { error: fallbackError } = await supabase.from("contact_submissions").insert({
          name: fullName,
          email,
          company,
          phone,
          service: `brandwise-${auditTier}`,
          budget: industryArchetype,
          message: `[BrandWise Digital Home Snapshot]\nRef: ${referenceId}\nURL: ${urlCheck.normalizedUrl}\nDomain: ${urlCheck.domainNormalized}\nJurisdictions: ${jurisdictions.join(", ")}\nGoal: ${primaryGoal || "N/A"}`,
        });
        dbSynced = !fallbackError;
      }
    }

    return new Response(
      JSON.stringify({
        ok: dbSynced || sheetsResult.synced,
        referenceId,
        normalizedUrl: urlCheck.normalizedUrl,
        domainNormalized: urlCheck.domainNormalized,
        sheetsSynced: sheetsResult.synced,
        dbSynced,
        duplicateWithin30Days: sheetsResult.duplicateWithin30Days,
        submittedAt,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : "Unexpected error",
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
