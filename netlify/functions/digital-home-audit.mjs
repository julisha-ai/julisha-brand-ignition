import crypto from "node:crypto";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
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

function sanitizeField(val, maxLen = 400) {
  if (typeof val !== "string") return "";
  return val
    .normalize("NFKC")
    .replace(ZERO_WIDTH_BIDI_REGEX, "")
    .replace(/<\/?untrusted_context>/gi, "")
    .trim()
    .slice(0, maxLen);
}

function validatePublicUrl(raw) {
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

function generateServerReferenceId() {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(
    now.getUTCDate()
  ).padStart(2, "0")}`;
  const randomSuffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `BWA-${datePart}-${randomSuffix}`;
}

async function postToAppsScriptWithRetry(appsScriptUrl, payload) {
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        redirect: "follow",
        signal: AbortSignal.timeout(10000),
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
          lastError = parsed?.error || "Apps Script returned ok:false";
        } catch {
          // Some Apps Script deployments return HTML redirect interstitial on GET,
          // but valid JSON text on successful POST; treat 2xx text conservatively if non-error.
          if (!text.toLowerCase().includes("<!doctype html")) {
            return { synced: true, rowNumber: null, duplicateWithin30Days: false };
          }
          lastError = "Unexpected HTML response from Apps Script.";
        }
      } else {
        lastError = `HTTP ${response.status}`;
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
    if (attempt === 0) {
      await new Promise((r) => setTimeout(r, 700));
    }
  }
  return { synced: false, rowNumber: null, duplicateWithin30Days: false, error: lastError };
}

async function insertIntoSupabase(record) {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return { synced: false, error: "Supabase env not configured" };
  }

  const endpoint = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/digital_home_audit_requests`;
  const headers = {
    apikey: supabaseKey,
    Authorization: `Bearer ${supabaseKey}`,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    });

    if (res.ok) {
      return { synced: true };
    }

    // Fallback to contact_submissions if new migration hasn't been applied remotely yet
    const fallbackEndpoint = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/contact_submissions`;
    const fallbackRes = await fetch(fallbackEndpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: record.full_name,
        email: record.email,
        company: record.company,
        phone: record.phone,
        service: `brandwise-${record.audit_tier}`,
        budget: record.industry_archetype,
        message: `[BrandWise Digital Home Snapshot]\nRef: ${record.reference_id}\nURL: ${record.website_url}\nDomain: ${record.domain_normalized}\nJurisdictions: ${(record.jurisdictions || []).join(", ")}\nGoal: ${record.primary_goal || "N/A"}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    return { synced: fallbackRes.ok };
  } catch (err) {
    return { synced: false, error: err instanceof Error ? err.message : String(err) };
  }
}

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: CORS_HEADERS, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: CORS_HEADERS,
      body: JSON.stringify({ ok: false, error: "Method Not Allowed" }),
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ ok: false, error: "Invalid JSON payload." }),
    };
  }

  // Honeypot silent discard to starve automated form bots
  if (typeof body.companyWebsiteFax === "string" && body.companyWebsiteFax.trim().length > 0) {
    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        ok: true,
        referenceId: generateServerReferenceId(),
        filtered: true,
      }),
    };
  }

  if (typeof body.elapsedMs === "number" && body.elapsedMs < 800) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ ok: false, error: "Submission rate guard triggered. Please review and retry." }),
    };
  }

  const urlCheck = validatePublicUrl(body.websiteUrl);
  if (!urlCheck.valid) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ ok: false, error: urlCheck.error }),
    };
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
    .map((j) => sanitizeField(String(j), 32))
    .filter(Boolean)
    .slice(0, 6);

  if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !company || !dpaConsent) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        ok: false,
        error: "Full name, valid work email, company name, and Kenya DPA consent are required.",
      }),
    };
  }

  let competitorUrl = null;
  if (typeof body.competitorUrl === "string" && body.competitorUrl.trim().length > 0) {
    const compCheck = validatePublicUrl(body.competitorUrl);
    if (compCheck.valid) {
      competitorUrl = compCheck.normalizedUrl;
    }
  }

  const referenceId =
    typeof body.referenceId === "string" && /^BWA-\d{8}-[A-Z0-9]{4,8}$/.test(body.referenceId)
      ? body.referenceId
      : generateServerReferenceId();
  const submittedAt = new Date().toISOString();

  // Sink 1: Google Apps Script -> Google Sheets
  const appsScriptUrl = process.env.APPS_SCRIPT_AUDIT_URL;
  const sharedSecret = process.env.BRANDWISE_SHEETS_SECRET || "";
  let sheetsResult = { synced: false, rowNumber: null, duplicateWithin30Days: false };

  if (appsScriptUrl && appsScriptUrl.startsWith("https://script.google.com/")) {
    sheetsResult = await postToAppsScriptWithRetry(appsScriptUrl, {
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

  // Sink 2: Supabase Durable Postgres Record
  const dbRecord = {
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
  };

  const dbResult = await insertIntoSupabase(dbRecord);

  if (!sheetsResult.synced && !dbResult.synced) {
    return {
      statusCode: 503,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        ok: false,
        error: "Intake sinks unavailable; triggering client fail-safe.",
      }),
    };
  }

  return {
    statusCode: 200,
    headers: CORS_HEADERS,
    body: JSON.stringify({
      ok: true,
      referenceId,
      normalizedUrl: urlCheck.normalizedUrl,
      domainNormalized: urlCheck.domainNormalized,
      sheetsSynced: sheetsResult.synced,
      dbSynced: dbResult.synced,
      duplicateWithin30Days: sheetsResult.duplicateWithin30Days,
      submittedAt,
    }),
  };
};
