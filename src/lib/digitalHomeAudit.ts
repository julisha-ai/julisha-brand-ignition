export type IndustryArchetypeId =
  | "ecommerce_dtc"
  | "b2b_saas"
  | "high_ticket_agency_prof"
  | "local_brick_mortar"
  | "creator_education";

export type AuditPillarCode = "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7";

export type AuditTierId =
  | "tier_0_snapshot"
  | "tier_1_full_audit"
  | "tier_2_executive"
  | "tier_3_sprint"
  | "tier_4_sentinel";

export type JurisdictionCode = "KE" | "EAST_AFRICA" | "EU_UK" | "US_GLOBAL";

export interface AuditCheckSpec {
  id: string;
  title: string;
  tier0Included: boolean;
}

export interface AuditPillar {
  code: AuditPillarCode;
  shortName: string;
  title: string;
  checkCount: number;
  summary: string;
  checks: AuditCheckSpec[];
}

export interface IndustryArchetype {
  id: IndustryArchetypeId;
  label: string;
  shortLabel: string;
  tagline: string;
  idealFor: string;
  weights: Record<AuditPillarCode, number>;
}

export interface ValueLadderTier {
  id: AuditTierId;
  tierBadge: string;
  name: string;
  usdPrice: string;
  kesPrice: string;
  cadence: string;
  highlight?: boolean;
  creditNote?: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
}

export interface JurisdictionOption {
  code: JurisdictionCode;
  label: string;
  complianceNote: string;
}

export const AUDIT_PILLARS: AuditPillar[] = [
  {
    code: "P1",
    shortName: "Offer & Monetization",
    title: "Offer & Monetization Architecture",
    checkCount: 3,
    summary:
      "Evaluates whether revenue entry points, value-ladder tiers, and transparent qualification pricing convert visitors cleanly.",
    checks: [
      { id: "P1-01", title: "Distinct revenue & lead collection surfaces per buyer intent", tier0Included: true },
      { id: "P1-02", title: "Progressive value-ladder entry path (diagnostic before flagship)", tier0Included: true },
      { id: "P1-03", title: "Transparent USD/KES anchoring or interactive qualification gates", tier0Included: false },
    ],
  },
  {
    code: "P2",
    shortName: "Copy & Value Prop",
    title: "Copy & Value Proposition Clarity",
    checkCount: 3,
    summary:
      "Audits above-the-fold specificity, verifiable proof points, and decision-stage objection coverage within 5 seconds.",
    checks: [
      { id: "P2-01", title: "5-second above-the-fold clarity: ICP + problem + measurable outcome", tier0Included: true },
      { id: "P2-02", title: "Verifiable claims backed by production URLs, metrics, or artifacts", tier0Included: false },
      { id: "P2-03", title: "Structured buyer Q&A resolving timeline, risk, and integration scope", tier0Included: false },
    ],
  },
  {
    code: "P3",
    shortName: "UX / CRO & Funnel",
    title: "UX / CRO & Landing Funnel Friction",
    checkCount: 4,
    summary:
      "Measures homepage routing clarity, CTA visual hierarchy, mobile thumb ergonomics, and friction near conversion controls.",
    checks: [
      { id: "P3-01", title: "Intentional homepage routing hub with zero dead-end corridors", tier0Included: true },
      { id: "P3-02", title: "High-contrast primary CTA above the fold with low field friction", tier0Included: true },
      { id: "P3-03", title: "Mobile/tablet responsiveness (360px-1440px, >=44px targets, zero clip)", tier0Included: true },
      { id: "P3-04", title: "Micro-copy reassurance & risk reversal adjacent to submit actions", tier0Included: false },
    ],
  },
  {
    code: "P4",
    shortName: "Owned Audience",
    title: "Owned Audience Capture & Retention",
    checkCount: 3,
    summary:
      "Checks 'digital guest book' mechanisms capturing non-ready buyers via diagnostics, newsletters, or progressive opt-ins.",
    checks: [
      { id: "P4-01", title: "Non-buyer diagnostic or insight magnet capturing warm interest", tier0Included: true },
      { id: "P4-02", title: "First-party retention channel without third-party cookie dependency", tier0Included: false },
      { id: "P4-03", title: "Low-friction progressive profiling instead of intimidating mega-forms", tier0Included: false },
    ],
  },
  {
    code: "P5",
    shortName: "SEO, CWV & A11y",
    title: "Technical SEO, Core Web Vitals & Accessibility",
    checkCount: 3,
    summary:
      "Inspects indexable HTML rendering, PageSpeed/CrUX Core Web Vitals (LCP/INP/CLS), and WCAG 2.2 AA/AAA contrast.",
    checks: [
      { id: "P5-01", title: "Crawlable HTML structure, canonical URLs, and clean metadata", tier0Included: true },
      { id: "P5-02", title: "Core Web Vitals threshold telemetry (LCP <=2.5s, INP <=200ms, CLS <=0.1)", tier0Included: true },
      { id: "P5-03", title: "WCAG 2.2 contrast compliance, semantic landmarks, and keyboard focus", tier0Included: false },
    ],
  },
  {
    code: "P6",
    shortName: "AI / GEO & Entity",
    title: "AI Search (GEO), Entity & Off-Site Corroboration",
    checkCount: 3,
    summary:
      "Applies 2026 GEO rules: RFC 9309 AI crawler policy, Entity/sameAs JSON-LD graphs, and multi-surface corroboration.",
    checks: [
      {
        id: "P6-01",
        title: "2026 RFC 9309 AI Search bot posture (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot)",
        tier0Included: true,
      },
      {
        id: "P6-02",
        title: "Structured Organization/LocalBusiness JSON-LD with verified sameAs entity links",
        tier0Included: true,
      },
      {
        id: "P6-03",
        title: "Dual-surface editorial + video/case-study corroboration (no fake FAQ/llms penalties)",
        tier0Included: false,
      },
    ],
  },
  {
    code: "P7",
    shortName: "Trust & Compliance",
    title: "Trust, Compliance, Privacy & Security",
    checkCount: 3,
    summary:
      "Verifies HTTPS transport, hidden admin/internal routes, third-party proof, and Kenya DPA 2019 / GDPR consent hygiene.",
    checks: [
      { id: "P7-01", title: "HTTPS security posture & zero exposed admin dashboards or empty logos", tier0Included: true },
      { id: "P7-02", title: "Authentic social proof, partner attribution, and live deployment links", tier0Included: false },
      { id: "P7-03", title: "Explicit Kenya DPA 2019 / GDPR consent, Privacy, Terms & DPA routes", tier0Included: true },
    ],
  },
];

export const INDUSTRY_ARCHETYPES: IndustryArchetype[] = [
  {
    id: "ecommerce_dtc",
    label: "E-Commerce & DTC Retail",
    shortLabel: "E-Commerce / DTC",
    tagline: "High weight on Offer Architecture (20%) and UX/CRO checkout friction (22%).",
    idealFor: "Online stores, omnichannel retail, FMCG, M-Pesa/card checkout funnels",
    weights: { P1: 20, P2: 12, P3: 22, P4: 16, P5: 12, P6: 8, P7: 10 },
  },
  {
    id: "b2b_saas",
    label: "B2B SaaS & Digital Platforms",
    shortLabel: "B2B SaaS / Platform",
    tagline: "Balanced scoring across Offer (18%), Value Prop (16%), CRO (16%) & AI/GEO (14%).",
    idealFor: "Software products, FinTech engines, APIs, multi-tenant cloud platforms",
    weights: { P1: 18, P2: 16, P3: 16, P4: 12, P5: 12, P6: 14, P7: 12 },
  },
  {
    id: "high_ticket_agency_prof",
    label: "High-Ticket Agency, Advisory & YMYL",
    shortLabel: "Agency / YMYL Advisory",
    tagline: "Prioritizes Copy Clarity (18%), AI/GEO Authority (16%) & Trust/Compliance (16%).",
    idealFor: "Consultancies, legal/financial firms, healthcare, AI transformation partners",
    weights: { P1: 16, P2: 18, P3: 12, P4: 12, P5: 10, P6: 16, P7: 16 },
  },
  {
    id: "local_brick_mortar",
    label: "Local Flagship, Hospitality & Clinics",
    shortLabel: "Hospitality / Local Flagship",
    tagline: "Prioritizes AI/GEO Local Entity Search (18%), CWV Speed (16%) & Booking CRO (16%).",
    idealFor: "Luxury dining, hotels, estates, clinics, multi-branch service destinations",
    weights: { P1: 14, P2: 14, P3: 16, P4: 10, P5: 16, P6: 18, P7: 12 },
  },
  {
    id: "creator_education",
    label: "Creator, Education & Institutional Portals",
    shortLabel: "Education / Institutional",
    tagline: "Leads with Monetization/Admissions (22%) and Owned Audience Capture (20%).",
    idealFor: "Universities, schools, cohorts, research hubs, non-profits, media brands",
    weights: { P1: 22, P2: 16, P3: 16, P4: 20, P5: 6, P6: 10, P7: 10 },
  },
];

export const JURISDICTION_OPTIONS: JurisdictionOption[] = [
  { code: "KE", label: "Kenya (DPA 2019)", complianceNote: "Kenya Data Protection Act 2019" },
  { code: "EAST_AFRICA", label: "East Africa", complianceNote: "Regional EA cross-border commercial standards" },
  { code: "EU_UK", label: "EU / UK (GDPR)", complianceNote: "EU GDPR & UK Data Protection Act" },
  { code: "US_GLOBAL", label: "US / Global", complianceNote: "CCPA/FTC & International Search/GEO" },
];

export const BRANDWISE_VALUE_LADDER: ValueLadderTier[] = [
  {
    id: "tier_0_snapshot",
    tierBadge: "TIER 0 · FREE DIAGNOSTIC",
    name: "BrandWise Digital Home Snapshot",
    usdPrice: "$0",
    kesPrice: "KES 0",
    cadence: "1 scan / domain per 30 days · 24h Verified Delivery",
    highlight: true,
    summary:
      "Zero-assumption executive health snapshot establishing your observable baseline across all 7 Digital Home pillars.",
    deliverables: [
      "Observable Score (0-100) + Coverage Tier badge",
      "7-Pillar radar weightings tailored to your vertical",
      "Top 3 verified FIX_NOW defects (evidence-backed)",
      "2026 AI Search Readiness Flag (OAI / Claude / Perplexity)",
    ],
    ctaLabel: "Request Free Tier-0 Snapshot",
  },
  {
    id: "tier_1_full_audit",
    tierBadge: "TIER 1 · TECHNICAL PACK",
    name: "Full Audit & Dev Ticket Pack",
    usdPrice: "$75 - $149",
    kesPrice: "KES 9,500 - 19,500",
    cadence: "One-off diagnostic package",
    summary:
      "Full 22-check Playwright desktop + mobile inspection, PSI/CrUX telemetry, and prioritized developer sprint tickets.",
    deliverables: [
      "Complete 22-check Tri-State Evidence Ledger",
      "Desktop (1440px) + Mobile (390px) defect pinpoints",
      "CXL PXL (0-12) Roadmap: FIX_NOW vs AB_TEST tracks",
      "Executive PDF + structured JSON + JIRA/Linear dev tickets",
    ],
    ctaLabel: "Select Tier-1 Full Pack",
  },
  {
    id: "tier_2_executive",
    tierBadge: "TIER 2 · STRATEGY BRIEFING",
    name: "Executive Digital Home Audit",
    usdPrice: "$750 - $2,000 KE | $1,500 - $3,500 Global",
    kesPrice: "KES 95,000 - 250,000",
    cadence: "One-off executive engagement",
    highlight: true,
    creditNote: "100% credited toward Tier-3 Transformation Sprint within 14 days",
    summary:
      "Senior strategist QA with optional first-party GA4/GSC/CRM integration (>=90% HIGH_COVERAGE), copy rewrite, and board readout.",
    deliverables: [
      "Full 7-Pillar senior strategist & engineering review",
      "Above-the-fold hero copy & offer architecture rewrite",
      "First-party GA4 / Search Console telemetry reconciliation",
      "60-minute recorded leadership briefing + sprint blueprint",
    ],
    ctaLabel: "Request Tier-2 Executive Audit",
  },
  {
    id: "tier_3_sprint",
    tierBadge: "TIER 3 · IMPLEMENTATION",
    name: "Digital Home Transformation Sprint",
    usdPrice: "$2,500 - $12,000+ KE | $5,000 - $25,000+",
    kesPrice: "KES 350,000 - 1.5M+",
    cadence: "4-8 week dedicated build sprint",
    summary:
      "End-to-end engineering, CRO landing architecture, schema/GEO repair, and verified Core Web Vitals hardening.",
    deliverables: [
      "Every FIX_NOW & PXL ticket implemented in production",
      "Interactive calculator/estimator & CRM/Sheets automation",
      "Clean Organization + sameAs Entity Graph & WCAG 2.2 AA",
      "Post-launch regression audit verifying score lift",
    ],
    ctaLabel: "Scope Tier-3 Sprint",
  },
  {
    id: "tier_4_sentinel",
    tierBadge: "TIER 4 · CONTINUOUS RETAINER",
    name: "BrandWise Sentinel Monitor & CRO",
    usdPrice: "$120 - $275/mo | Managed $950 - $2,750/mo",
    kesPrice: "KES 15,000 - 350,000/mo",
    cadence: "Monthly continuous protection",
    summary:
      "Automated weekly/monthly regression sentinel watching Core Web Vitals, AI crawler access, and conversion integrity.",
    deliverables: [
      "Scheduled 7-pillar delta alerts (Slack / Email / Sheets)",
      "Early warning on accidental robots.txt AI-bot blocks",
      "Continuous A/B hypotheses for traffic-qualified hubs",
      "Quarterly executive Entity & AI visibility benchmark",
    ],
    ctaLabel: "Inquire About Sentinel",
  },
];

export const AUDIT_FAQS = [
  {
    question: "How is Digital Home Snapshot different from the BrandWise Scope Estimator?",
    answer:
      "They are complementary sibling tools under BrandWise. The Digital Home Snapshot inspects your existing live website across 7 pillars (Offer, Copy, CRO, Audience, SEO/CWV, AI/GEO, and Compliance) and delivers a concrete defect scorecard within 24 hours. The Interactive Scope Estimator calculates investment bands and a 90-day build roadmap for deploying new AI systems or custom software.",
  },
  {
    question: "Do I need to share CMS passwords, GA4 logins, or codebase access for Tier 0?",
    answer:
      "No. Tier 0 (Free Digital Home Snapshot) runs exclusively on publicly observable surfaces: desktop and mobile DOM/visual rendering, Core Web Vitals, HTML metadata, robots.txt, and structured Entity schema—meaning zero credentials are needed.",
  },
  {
    question: "What does 'Tri-State Zero-Assumption Grading' mean?",
    answer:
      "Every check resolves to OBSERVED_PASS, OBSERVED_FAIL (backed by Chain-of-Verification evidence), or UNVERIFIABLE when data is genuinely behind a login or gated. We never hallucinate pass scores or penalize your site for unobservable items—instead we report both your Observable Score (0-100) and a Coverage Tier.",
  },
  {
    question: "Why does P6 check AI Search bots instead of just llms.txt or FAQ schema?",
    answer:
      "Our 2026 GEO rubric tracks what actually drives AI answer visibility: clean RFC 9309 policies for OAI-SearchBot, Claude-SearchBot, PerplexityBot, and Googlebot alongside structured Organization/sameAs entity graphs and real multi-surface corroboration—without falsely penalizing retired FAQPage rich results or unreferenced llms.txt files.",
  },
  {
    question: "Why is there a limit of 1 free Tier-0 snapshot per domain every 30 days?",
    answer:
      "Each free Tier-0 Snapshot includes human strategist QA on top of automated Playwright, PageSpeed, and schema telemetry to prevent false positives. Capping free scans at once per normalized domain per 30 days ensures rapid 24-hour executive turnaround.",
  },
  {
    question: "How are my audit request details protected and backed up?",
    answer:
      "Requests transmit over TLS to our server-side validation proxy—never leaking raw Google Apps Script endpoints or secrets in browser code—then write redundantly to an access-controlled PostgreSQL vault and Julisha Solutions' Google Sheets intake ledger in compliance with Kenya DPA 2019.",
  },
];

const ZERO_WIDTH_BIDI_REGEX = /[\u200B-\u200D\u00AD\uFEFF\u202A-\u202E]/g;

/**
 * Normalizes untrusted visitor text via NFKC, strips zero-width/bidi smuggling
 * codepoints, removes <untrusted_context> delimiter attempts, and bounds length.
 */
export function sanitizeAuditText(raw: string, maxLen = 500): string {
  return raw
    .normalize("NFKC")
    .replace(ZERO_WIDTH_BIDI_REGEX, "")
    .replace(/<\/?untrusted_context>/gi, "")
    .trim()
    .slice(0, maxLen);
}

const PRIVATE_HOST_PATTERNS: RegExp[] = [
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

export interface NormalizedUrlResult {
  valid: boolean;
  normalizedUrl: string;
  domainNormalized: string;
  error?: string;
}

/**
 * Validates and canonicalizes a public website URL while blocking SSRF,
 * loopback, and private RFC1918 targets.
 */
export function normalizeAndValidateWebsiteUrl(rawUrl: string): NormalizedUrlResult {
  const cleaned = sanitizeAuditText(rawUrl, 320);
  if (!cleaned) {
    return {
      valid: false,
      normalizedUrl: "",
      domainNormalized: "",
      error: "Please enter the website URL you want audited.",
    };
  }

  const lower = cleaned.toLowerCase();
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("file:") ||
    lower.startsWith("ftp:")
  ) {
    return {
      valid: false,
      normalizedUrl: "",
      domainNormalized: "",
      error: "Only public HTTP/HTTPS website URLs are supported.",
    };
  }

  const candidate = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return {
        valid: false,
        normalizedUrl: "",
        domainNormalized: "",
        error: "URL must use http:// or https://.",
      };
    }

    const hostname = parsed.hostname.toLowerCase();
    if (PRIVATE_HOST_PATTERNS.some((pattern) => pattern.test(hostname))) {
      return {
        valid: false,
        normalizedUrl: "",
        domainNormalized: "",
        error: "Localhost and internal network hosts cannot be queued for external audit.",
      };
    }

    const parts = hostname.split(".").filter(Boolean);
    const tld = parts[parts.length - 1] ?? "";
    if (parts.length < 2 || tld.length < 2) {
      return {
        valid: false,
        normalizedUrl: "",
        domainNormalized: "",
        error: "Please enter a valid public domain (e.g., https://yourbrand.com).",
      };
    }

    const domainNormalized = hostname.replace(/^www\./, "");
    return {
      valid: true,
      normalizedUrl: parsed.toString(),
      domainNormalized,
    };
  } catch {
    return {
      valid: false,
      normalizedUrl: "",
      domainNormalized: "",
      error: "Please enter a valid domain name or URL (e.g., https://company.co.ke).",
    };
  }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidWorkEmail(rawEmail: string): boolean {
  const cleaned = sanitizeAuditText(rawEmail, 160).toLowerCase();
  return EMAIL_REGEX.test(cleaned);
}

/** Generates a deterministic-style audit ticket code (e.g., BWA-20261202-7K9M). */
export function generateClientReferenceId(): string {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, "0")}${String(
    now.getUTCDate()
  ).padStart(2, "0")}`;
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let suffix = "";
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const bytes = new Uint8Array(4);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < 4; i++) {
      suffix += alphabet[bytes[i] % alphabet.length];
    }
  } else {
    for (let i = 0; i < 4; i++) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }
  return `BWA-${datePart}-${suffix}`;
}
