import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  IconAuditRadar,
  IconScopeDial,
  IconGovernanceShield,
  IconVerifiedSeal,
  IconArchitectureCompass,
  IconPlatformCore,
} from "@/components/icons/JulishaIcons";
import {
  AUDIT_FAQS,
  AUDIT_PILLARS,
  AuditTierId,
  BRANDWISE_VALUE_LADDER,
  INDUSTRY_ARCHETYPES,
  IndustryArchetypeId,
  isValidWorkEmail,
  JURISDICTION_OPTIONS,
  JurisdictionCode,
  normalizeAndValidateWebsiteUrl,
} from "@/lib/digitalHomeAudit";
import {
  DigitalHomeAuditResult,
  submitDigitalHomeAuditRequest,
} from "@/lib/digitalHomeAuditSubmit";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Database,
  FileSpreadsheet,
  Globe,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";

const HERO_TELEMETRY = [
  { metric: "7 Pillars", label: "22 Binary Checks", detail: "Offer, Copy, CRO, Audience, SEO, AI/GEO, Trust" },
  { metric: "24 Hours", label: "Verified Delivery", detail: "Playwright + CrUX + Strategist QA verification" },
  { metric: "Tri-State", label: "Zero Fabrication", detail: "OBSERVED_PASS · OBSERVED_FAIL · UNVERIFIABLE" },
  { metric: "$0 / KES 0", label: "Free Tier-0 Entry", detail: "No passwords or CMS credentials required" },
];

export default function DigitalHomeSnapshot() {
  const openedAtRef = useRef<number>(Date.now());

  const [websiteUrl, setWebsiteUrl] = useState("");
  const [industryArchetype, setIndustryArchetype] = useState<IndustryArchetypeId>("high_ticket_agency_prof");
  const [auditTier, setAuditTier] = useState<AuditTierId>("tier_0_snapshot");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [jurisdictions, setJurisdictions] = useState<JurisdictionCode[]>(["KE"]);
  const [primaryGoal, setPrimaryGoal] = useState("");
  const [competitorUrl, setCompetitorUrl] = useState("");
  const [dpaConsent, setDpaConsent] = useState(false);
  const [companyWebsiteFax, setCompanyWebsiteFax] = useState(""); // Honeypot

  const [urlTouched, setUrlTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<DigitalHomeAuditResult | null>(null);
  const [ladderCurrency, setLadderCurrency] = useState<"USD" | "KES">("USD");

  useEffect(() => {
    openedAtRef.current = Date.now();
  }, []);

  const activeArchetype = useMemo(
    () =>
      INDUSTRY_ARCHETYPES.find((arch) => arch.id === industryArchetype) ?? INDUSTRY_ARCHETYPES[2],
    [industryArchetype]
  );

  const liveUrlPreview = useMemo(() => {
    if (!websiteUrl.trim()) return null;
    return normalizeAndValidateWebsiteUrl(websiteUrl);
  }, [websiteUrl]);

  const toggleJurisdiction = (code: JurisdictionCode) => {
    setJurisdictions((prev) => {
      if (prev.includes(code)) {
        return prev.length > 1 ? prev.filter((item) => item !== code) : prev;
      }
      return [...prev, code];
    });
  };

  const handleSelectTierAndScroll = (tierId: AuditTierId) => {
    setAuditTier(tierId);
    setReceipt(null);
    const el = document.getElementById("snapshot-request-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    toast.success("Selected audit depth updated in the request form above.");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setUrlTouched(true);

    const urlValidation = normalizeAndValidateWebsiteUrl(websiteUrl);
    if (!urlValidation.valid) {
      setFormError(urlValidation.error || "Please enter a valid public website URL.");
      toast.error(urlValidation.error || "Invalid website URL.");
      return;
    }

    if (!fullName.trim() || !company.trim() || !isValidWorkEmail(email)) {
      const msg = "Please enter your full name, company/brand name, and a valid work email.";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    if (!dpaConsent) {
      const msg = "Please authorize Julisha Solutions to inspect your public website under Kenya DPA 2019.";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    if (competitorUrl.trim()) {
      const compValidation = normalizeAndValidateWebsiteUrl(competitorUrl);
      if (!compValidation.valid) {
        const msg = compValidation.error || "Optional competitor URL must be a valid public domain.";
        setFormError(msg);
        toast.error(msg);
        return;
      }
    }

    setSubmitting(true);
    try {
      const result = await submitDigitalHomeAuditRequest({
        websiteUrl,
        industryArchetype,
        auditTier,
        fullName,
        email,
        company,
        phone,
        jurisdictions,
        primaryGoal,
        competitorUrl,
        dpaConsent,
        sourcePath: "/brandwise/digital-home-snapshot",
        companyWebsiteFax,
        formOpenedAtMs: openedAtRef.current,
      });

      if (!result.ok) {
        setFormError(result.error || "Unable to queue audit request right now.");
        toast.error(result.error || "Submission failed. Please retry.");
        return;
      }

      setReceipt(result);
      toast.success(`Audit queued (${result.referenceId}). Expect your verified report within 24 hours.`);
      const formTop = document.getElementById("snapshot-request-form");
      if (formTop) {
        formTop.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForNewAudit = () => {
    setReceipt(null);
    setWebsiteUrl("");
    setCompetitorUrl("");
    setPrimaryGoal("");
    setUrlTouched(false);
    setFormError(null);
    openedAtRef.current = Date.now();
  };

  const copyReferenceId = () => {
    if (!receipt?.referenceId) return;
    navigator.clipboard.writeText(receipt.referenceId);
    toast.success("Reference ID copied to clipboard.");
  };

  return (
    <div className="min-h-screen enterprise-canvas text-white">
      <SEO
        title="BrandWise Digital Home Snapshot | 7-Pillar Website & AI Search Audit | Julisha Solutions"
        description="Request your verified 24-hour BrandWise Digital Home Snapshot across 7 pillars and 22 checks: Offer Architecture, CRO, Core Web Vitals, 2026 AI Search (GEO), and Trust Compliance."
        url="https://julishasolutions.com/brandwise/digital-home-snapshot"
      />

      {/* Section A: Executive Masthead & Sibling BrandWise Suite Switcher */}
      <section className="relative border-b border-white/10 overflow-hidden bg-[#060913]">
        <div className="absolute inset-0 enterprise-grid-bg pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 16% 20%, rgba(255, 215, 0, 0.12) 0%, transparent 45%), radial-gradient(circle at 86% 78%, rgba(56, 189, 248, 0.1) 0%, transparent 50%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 md:pt-14 md:pb-16 relative z-10">
          {/* Sibling Switcher Pill Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/15">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FFD700] text-slate-950 text-xs sm:text-sm font-bold min-h-[40px]">
                <IconAuditRadar className="w-4 h-4 shrink-0" />
                Digital Home Snapshot
              </span>
              <Link
                to="/service-recommendations"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-slate-300 hover:text-[#FFD700] hover:bg-white/[0.06] text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
              >
                <IconScopeDial className="w-4 h-4 shrink-0" />
                <span>Interactive Scope Estimator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-mono">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Phase 1 Hybrid QA · Sheets + Postgres Synced</span>
            </div>
          </div>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/15 text-[#FFD700] text-xs font-mono uppercase tracking-wider mb-4">
              <IconAuditRadar className="w-4 h-4 shrink-0" />
              <span>BrandWise™ Diagnostic Portal · Zero-Assumption Audit</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Is Your Website Losing{" "}
              <span className="text-[#FFD700]">Revenue &amp; AI Search Visibility?</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
              Submit your public URL for a verified 24-hour{" "}
              <strong className="text-white">BrandWise Digital Home Snapshot</strong>. We inspect desktop
              &amp; mobile UX, offer clarity, Core Web Vitals, 2026 AI Search bot posture{" "}
              <span className="text-slate-200 font-mono text-sm">
                (OAI-SearchBot · Claude-SearchBot · PerplexityBot)
              </span>
              , and compliance hygiene—with zero passwords required.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="#snapshot-request-form"
                className="btn-glass-gold inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm sm:text-base"
              >
                <span>Request Free Tier-0 Snapshot</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#value-ladder"
                className="btn-glass-dark inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm sm:text-base"
              >
                <span>Compare 5-Tier Value Ladder</span>
              </a>
            </div>
          </div>

          {/* 4-KPI Credibility Telemetry Bar */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {HERO_TELEMETRY.map((item) => (
              <div key={item.label} className="enterprise-panel p-4 sm:p-5">
                <div className="text-xl sm:text-2xl font-bold text-[#FFD700] font-mono">
                  {item.metric}
                </div>
                <div className="text-sm font-semibold text-white mt-1">{item.label}</div>
                <div className="text-xs text-slate-400 mt-1 leading-snug">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section B: Split-Column Request Workspace & Live Archetype Visualizer */}
      <section id="snapshot-request-form" className="py-12 md:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Enterprise Intake Form OR Verified Receipt */}
            <div className="lg:col-span-7">
              {receipt ? (
                <div className="enterprise-panel p-6 sm:p-8 border-[#FFD700]/45 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-6">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 shrink-0">
                        <IconVerifiedSeal className="w-7 h-7" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-emerald-300">
                          Audit Request Confirmed
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-0.5">
                          Queued for 24-Hour Verified Audit
                        </h2>
                        <p className="text-sm text-slate-300 mt-1">
                          Your Digital Home Snapshot request for{" "}
                          <span className="text-[#FFD700] font-mono">{receipt.domainNormalized}</span> has
                          been logged cleanly.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={copyReferenceId}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs sm:text-sm font-mono text-[#FFD700] min-h-[44px] transition-colors"
                    >
                      <span>{receipt.referenceId}</span>
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {receipt.duplicateWithin30Days && (
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-400/35 text-amber-200 text-sm">
                      <AlertTriangle className="w-5 h-5 shrink-0 text-amber-300 mt-0.5" />
                      <div>
                        <strong className="text-white block">30-Day Domain Scan Notice</strong>
                        Our intake ledger shows a scan request for{" "}
                        <span className="font-mono">{receipt.domainNormalized}</span> within the last 30
                        days. Our strategist will verify free Tier-0 eligibility or send a fast delta
                        update option for your review.
                      </div>
                    </div>
                  )}

                  {/* Sync Status Telemetry Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-3">
                      <FileSpreadsheet
                        className={`w-5 h-5 shrink-0 ${
                          receipt.sheetsSynced ? "text-emerald-400" : "text-amber-300"
                        }`}
                      />
                      <div>
                        <div className="text-xs text-slate-400">Google Sheets Backup</div>
                        <div className="text-sm font-semibold text-white">
                          {receipt.sheetsSynced
                            ? "Synced to Audit Queue"
                            : "Queued via Fail-Safe Bridge"}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-3">
                      <Database
                        className={`w-5 h-5 shrink-0 ${
                          receipt.dbSynced ? "text-emerald-400" : "text-slate-400"
                        }`}
                      />
                      <div>
                        <div className="text-xs text-slate-400">Encrypted Postgres Vault</div>
                        <div className="text-sm font-semibold text-white">
                          {receipt.dbSynced ? "Stored & Access-Controlled" : "Sheets Ledger Active"}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What Happens Over the Next 24 Hours */}
                  <div className="rounded-xl bg-slate-950/70 border border-white/10 p-5 space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFD700] font-mono">
                      What Happens Over the Next 24 Hours
                    </h3>
                    <ol className="space-y-2.5 text-sm text-slate-300">
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#FFD700]/20 text-[#FFD700] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          1
                        </span>
                        <span>
                          <strong className="text-white">Multi-Viewport Capture:</strong> Desktop (1440px)
                          &amp; mobile (390px) DOM, Core Web Vitals, `robots.txt` AI crawlers, and schema
                          graphs are collected.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#FFD700]/20 text-[#FFD700] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          2
                        </span>
                        <span>
                          <strong className="text-white">Tri-State Evidence Verification:</strong> Every
                          critical defect passes Factored Chain-of-Verification so zero false positives reach
                          your inbox.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#FFD700]/20 text-[#FFD700] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          3
                        </span>
                        <span>
                          <strong className="text-white">Delivery to {email}:</strong> Receive your Observable
                          Score (0-100), Coverage Badge, Top 3 FIX_NOW actions, and upgrade roadmap.
                        </span>
                      </li>
                    </ol>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/service-recommendations"
                      className="btn-glass-gold inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm"
                    >
                      <IconScopeDial className="w-4 h-4" />
                      <span>Estimate Remediation Investment</span>
                    </Link>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleResetForNewAudit}
                      className="btn-glass-dark min-h-[46px] px-5 text-sm"
                    >
                      Queue Another Website
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="enterprise-panel p-5 sm:p-8 space-y-7"
                >
                  <div className="border-b border-white/10 pb-5">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#FFD700]">
                      Step-by-Step Request Form · ~60 Seconds
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                      Request Your Digital Home Snapshot
                    </h2>
                    <p className="text-sm text-slate-300 mt-1.5">
                      Backed up securely in Google Sheets &amp; encrypted Postgres so no audit request is
                      ever dropped.
                    </p>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-rose-500/15 border border-rose-400/40 text-rose-200 text-sm flex items-start gap-2.5"
                    >
                      <AlertTriangle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Block 1: Target Website URL */}
                  <div className="space-y-2.5">
                    <Label htmlFor="websiteUrl" className="text-sm font-semibold text-white">
                      1. Target Website URL <span className="text-[#FFD700]">*</span>
                    </Label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <Input
                        id="websiteUrl"
                        type="url"
                        inputMode="url"
                        autoComplete="url"
                        placeholder="https://yourcompany.co.ke"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        onBlur={() => setUrlTouched(true)}
                        required
                        className="pl-10 min-h-[48px] bg-slate-950/80 border-white/20 text-white placeholder:text-slate-500 focus:border-[#FFD700]"
                      />
                    </div>
                    {liveUrlPreview && (
                      <div
                        className={`text-xs flex items-center gap-1.5 ${
                          liveUrlPreview.valid
                            ? "text-emerald-300"
                            : urlTouched
                            ? "text-rose-300"
                            : "text-slate-400"
                        }`}
                      >
                        {liveUrlPreview.valid ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              Normalized public domain:{" "}
                              <strong className="font-mono">{liveUrlPreview.domainNormalized}</strong>
                            </span>
                          </>
                        ) : urlTouched ? (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>{liveUrlPreview.error}</span>
                          </>
                        ) : null}
                      </div>
                    )}
                  </div>

                  {/* Block 2: Industry Archetype Selector */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Label className="text-sm font-semibold text-white">
                        2. Industry Archetype <span className="text-[#FFD700]">*</span>
                      </Label>
                      <span className="text-xs text-slate-400">
                        Dynamically adjusts the 7-pillar scoring weights
                      </span>
                    </div>

                    <div
                      role="radiogroup"
                      aria-label="Industry Archetype"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                    >
                      {INDUSTRY_ARCHETYPES.map((arch) => {
                        const selected = arch.id === industryArchetype;
                        return (
                          <button
                            key={arch.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setIndustryArchetype(arch.id)}
                            className={`text-left p-3.5 rounded-xl border transition-all min-h-[68px] flex flex-col justify-between ${
                              selected
                                ? "bg-[#FFD700]/12 border-[#FFD700] shadow-[0_0_24px_-8px_rgba(255,215,0,0.45)]"
                                : "bg-slate-950/60 border-white/12 hover:border-white/30"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-sm font-semibold ${
                                  selected ? "text-[#FFD700]" : "text-white"
                                }`}
                              >
                                {arch.shortLabel}
                              </span>
                              <span
                                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                  selected
                                    ? "bg-[#FFD700] border-[#FFD700] text-slate-950"
                                    : "border-white/30"
                                }`}
                              >
                                {selected && <Check className="w-3 h-3 stroke-[3]" />}
                              </span>
                            </div>
                            <span className="text-xs text-slate-400 mt-1 leading-snug">
                              {arch.idealFor}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Block 3: Contact Details */}
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold text-white block">
                      3. Recipient &amp; Organization Details
                    </Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="fullName" className="text-xs text-slate-300">
                          Full Name <span className="text-[#FFD700]">*</span>
                        </Label>
                        <Input
                          id="fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g., Wanjiku Mwangi"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          required
                          className="min-h-[46px] bg-slate-950/80 border-white/20 text-white placeholder:text-slate-500 focus:border-[#FFD700]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="workEmail" className="text-xs text-slate-300">
                          Work Email <span className="text-[#FFD700]">*</span>
                        </Label>
                        <Input
                          id="workEmail"
                          type="email"
                          autoComplete="email"
                          placeholder="name@company.co.ke"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="min-h-[46px] bg-slate-950/80 border-white/20 text-white placeholder:text-slate-500 focus:border-[#FFD700]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="companyName" className="text-xs text-slate-300">
                          Company / Brand Name <span className="text-[#FFD700]">*</span>
                        </Label>
                        <Input
                          id="companyName"
                          type="text"
                          autoComplete="organization"
                          placeholder="Organization Ltd."
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          required
                          className="min-h-[46px] bg-slate-950/80 border-white/20 text-white placeholder:text-slate-500 focus:border-[#FFD700]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="whatsappPhone" className="text-xs text-slate-300">
                          WhatsApp / Phone (Optional)
                        </Label>
                        <Input
                          id="whatsappPhone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+254 7XX XXX XXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="min-h-[46px] bg-slate-950/80 border-white/20 text-white placeholder:text-slate-500 focus:border-[#FFD700]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Block 4: Jurisdictions & Requested Depth Tier */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                    <div className="space-y-2.5">
                      <Label className="text-sm font-semibold text-white block">
                        4. Target Market Jurisdiction(s)
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {JURISDICTION_OPTIONS.map((opt) => {
                          const active = jurisdictions.includes(opt.code);
                          return (
                            <button
                              key={opt.code}
                              type="button"
                              onClick={() => toggleJurisdiction(opt.code)}
                              aria-pressed={active}
                              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors min-h-[44px] ${
                                active
                                  ? "bg-[#FFD700]/18 border-[#FFD700] text-[#FFD700]"
                                  : "bg-slate-950/70 border-white/15 text-slate-300 hover:border-white/35"
                              }`}
                            >
                              {active && <Check className="w-3.5 h-3.5" />}
                              <span>{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <Label htmlFor="auditTierSelect" className="text-sm font-semibold text-white block">
                        5. Requested Audit Depth
                      </Label>
                      <Select
                        value={auditTier}
                        onValueChange={(value) => setAuditTier(value as AuditTierId)}
                      >
                        <SelectTrigger
                          id="auditTierSelect"
                          className="min-h-[46px] bg-slate-950/80 border-white/20 text-white focus:ring-[#FFD700]"
                        >
                          <SelectValue placeholder="Choose audit depth" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-950 border-white/20 text-white">
                          {BRANDWISE_VALUE_LADDER.map((tier) => (
                            <SelectItem
                              key={tier.id}
                              value={tier.id}
                              className="focus:bg-white/10 focus:text-[#FFD700]"
                            >
                              {tier.name} ({tier.usdPrice})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Block 5: Optional Context */}
                  <div className="grid grid-cols-1 gap-4 pt-1">
                    <div className="space-y-1.5">
                      <Label htmlFor="primaryGoal" className="text-xs text-slate-300">
                        Primary Conversion Goal or Bottleneck (Optional)
                      </Label>
                      <Textarea
                        id="primaryGoal"
                        rows={3}
                        placeholder="e.g., Increase qualified B2B strategy calls, fix mobile checkout drop-off, or prepare for AI search citations."
                        value={primaryGoal}
                        onChange={(e) => setPrimaryGoal(e.target.value)}
                        className="bg-slate-950/80 border-white/20 text-white placeholder:text-slate-500 focus:border-[#FFD700]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="competitorUrl" className="text-xs text-slate-300">
                        Top Competitor URL for Context (Optional)
                      </Label>
                      <Input
                        id="competitorUrl"
                        type="url"
                        inputMode="url"
                        placeholder="https://competitor-benchmark.com"
                        value={competitorUrl}
                        onChange={(e) => setCompetitorUrl(e.target.value)}
                        className="min-h-[44px] bg-slate-950/80 border-white/20 text-white placeholder:text-slate-500 focus:border-[#FFD700]"
                      />
                    </div>
                  </div>

                  {/* Hidden Anti-Bot Honeypot */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="companyWebsiteFax">Leave blank if human</label>
                    <input
                      id="companyWebsiteFax"
                      name="companyWebsiteFax"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={companyWebsiteFax}
                      onChange={(e) => setCompanyWebsiteFax(e.target.value)}
                    />
                  </div>

                  {/* Block 6: Kenya DPA 2019 Authorization & Submit */}
                  <div className="pt-2 space-y-5 border-t border-white/10">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="dpaConsent"
                        checked={dpaConsent}
                        onCheckedChange={(checked) => setDpaConsent(Boolean(checked))}
                        className="mt-0.5 h-5 w-5 border-white/40 data-[state=checked]:bg-[#FFD700] data-[state=checked]:text-slate-950 data-[state=checked]:border-[#FFD700]"
                      />
                      <Label
                        htmlFor="dpaConsent"
                        className="text-xs sm:text-sm text-slate-300 leading-relaxed cursor-pointer font-normal"
                      >
                        I authorize Julisha Solutions to inspect public pages of the submitted domain and
                        process my audit contact record in accordance with the{" "}
                        <Link to="/privacy" className="text-[#FFD700] underline hover:text-[#FFE44D]">
                          Privacy Policy
                        </Link>
                        ,{" "}
                        <Link to="/dpa" className="text-[#FFD700] underline hover:text-[#FFE44D]">
                          Data Processing Agreement (Kenya DPA 2019)
                        </Link>
                        , and{" "}
                        <Link to="/ai-ethics" className="text-[#FFD700] underline hover:text-[#FFE44D]">
                          AI Ethics Charter
                        </Link>
                        .
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="btn-glass-gold w-full min-h-[52px] text-base font-bold"
                    >
                      {submitting ? (
                        <span className="inline-flex items-center gap-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Validating &amp; Backing Up Request...
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2">
                          <span>Queue My 24-Hour Digital Home Snapshot</span>
                          <ArrowRight className="w-5 h-5" />
                        </span>
                      )}
                    </Button>

                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-[#FFD700]" />
                        Zero credentials requested
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#FFD700]" />
                        24h executive SLA
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-[#FFD700]" />
                        Synced via encrypted server proxy
                      </span>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* RIGHT COLUMN: Dynamic Archetype Visualizer + Tier-0 Guarantees */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              {/* Live 7-Pillar Weight Visualizer */}
              <div className="enterprise-panel p-5 sm:p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#FFD700]">
                      Live Scoring Model Preview
                    </span>
                    <h3 className="text-lg font-bold text-white mt-0.5">{activeArchetype.label}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/15 text-xs font-mono text-slate-200 shrink-0">
                    Sum: 100%
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeArchetype.tagline}
                </p>

                <div className="space-y-3 pt-1">
                  {AUDIT_PILLARS.map((pillar) => {
                    const weight = activeArchetype.weights[pillar.code];
                    const isPrimary = weight >= 16;
                    return (
                      <div key={pillar.code} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-200">
                            <span className="font-mono text-[#FFD700] mr-1.5">{pillar.code}</span>
                            {pillar.shortName}
                          </span>
                          <span className="font-mono font-bold text-white">
                            {weight}%{" "}
                            <span className="text-slate-400 font-normal">
                              ({pillar.checkCount} checks)
                            </span>
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              isPrimary
                                ? "bg-gradient-to-r from-[#E6B800] to-[#FFD700]"
                                : "bg-sky-400/75"
                            }`}
                            style={{ width: `${Math.min(weight * 4, 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Included in Tier-0 Snapshot */}
              <div className="enterprise-panel p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <IconArchitectureCompass className="w-5 h-5 text-[#FFD700] shrink-0" />
                  <h3 className="text-base font-bold text-white">
                    Inside Your Free Tier-0 Snapshot
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {[
                    "Weighted Observable Score (0-100) + Coverage Tier badge",
                    "7-Pillar scorecard tailored to your exact industry archetype",
                    "Top 3 verified FIX_NOW defects (screen-checked at 1440px & 390px)",
                    "2026 AI Search Readiness Flag (OAI / Claude / Perplexity bots)",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tri-State Zero-Assumption Policy */}
              <div className="enterprise-panel p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <IconGovernanceShield className="w-5 h-5 text-[#FFD700] shrink-0" />
                  <h3 className="text-base font-bold text-white">
                    Tri-State Epistemic Integrity
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Unlike generic SEO tools that invent scores, every check resolves strictly into one
                  verifiable state:
                </p>
                <div className="grid grid-cols-1 gap-2 text-xs font-mono">
                  <div className="px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-400/25 text-emerald-300">
                    OBSERVED_PASS — Verified directly in live DOM / headers
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-rose-500/10 border border-rose-400/25 text-rose-300">
                    OBSERVED_FAIL — Confirmed defect via Factored CoVe check
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-white/[0.05] border border-white/15 text-slate-300">
                    UNVERIFIABLE — Gated / unobservable; never penalized blindly
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section C: BrandWise 5-Tier Monetization Ladder */}
      <section id="value-ladder" className="py-14 md:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-[#FFD700]">
                Transparent Progression
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1.5">
                The 5-Tier BrandWise Diagnostic &amp; Build Ladder
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-2">
                Start free with Tier 0 to establish your verifiable baseline, or step straight into
                full engineering ticket packs and executive briefings.
              </p>
            </div>

            <div className="inline-flex items-center rounded-xl bg-slate-900 border border-white/15 p-1 self-start">
              <button
                type="button"
                onClick={() => setLadderCurrency("USD")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold min-h-[40px] transition-colors ${
                  ladderCurrency === "USD" ? "bg-[#FFD700] text-slate-950" : "text-slate-300"
                }`}
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setLadderCurrency("KES")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold min-h-[40px] transition-colors ${
                  ladderCurrency === "KES" ? "bg-[#FFD700] text-slate-950" : "text-slate-300"
                }`}
              >
                KES (KSh)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {BRANDWISE_VALUE_LADDER.map((tier) => (
              <div
                key={tier.id}
                className={`enterprise-panel p-6 flex flex-col justify-between ${
                  tier.highlight ? "border-[#FFD700]/45" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#FFD700]">
                      {tier.tierBadge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                    <div className="text-2xl font-bold text-[#FFD700] mt-2 font-mono">
                      {ladderCurrency === "USD" ? tier.usdPrice : tier.kesPrice}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">{tier.cadence}</div>
                  </div>

                  {tier.creditNote && (
                    <div className="px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-400/30 text-xs font-semibold text-emerald-300">
                      {tier.creditNote}
                    </div>
                  )}

                  <p className="text-sm text-slate-300 leading-relaxed">{tier.summary}</p>

                  <ul className="space-y-2 pt-2 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                    {tier.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleSelectTierAndScroll(tier.id)}
                    className={`w-full min-h-[46px] text-sm font-semibold px-4 py-2.5 ${
                      tier.highlight ? "btn-glass-gold" : "btn-glass-dark"
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section D: Complete 7-Pillar · 22-Check Framework Inspector */}
      <section className="py-14 md:py-20 border-b border-white/10 bg-slate-950/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-[#FFD700]">
              Inspection Specification
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1.5">
              Inside All 7 Pillars &amp; 22 Binary Checks
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-2">
              Expand any pillar below to inspect exact evaluation checks and see which items ship free
              inside Tier 0 vs. full Tier-1+ packs.
            </p>
          </div>

          <Accordion type="single" collapsible defaultValue="P1" className="space-y-3">
            {AUDIT_PILLARS.map((pillar) => {
              const currentWeight = activeArchetype.weights[pillar.code];
              return (
                <AccordionItem
                  key={pillar.code}
                  value={pillar.code}
                  className="enterprise-panel border-white/10 px-5"
                >
                  <AccordionTrigger className="hover:no-underline py-4 text-left">
                    <div className="flex flex-wrap items-center gap-3 pr-4">
                      <span className="px-2.5 py-1 rounded-md bg-[#FFD700]/15 border border-[#FFD700]/35 text-[#FFD700] font-mono text-xs font-bold">
                        {pillar.code} · {currentWeight}%
                      </span>
                      <span className="text-base sm:text-lg font-semibold text-white">
                        {pillar.title}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        ({pillar.checkCount} checks)
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 space-y-4">
                    <p className="text-sm text-slate-300">{pillar.summary}</p>
                    <div className="grid grid-cols-1 gap-2.5">
                      {pillar.checks.map((chk) => (
                        <div
                          key={chk.id}
                          className="p-3 rounded-xl bg-slate-950/75 border border-white/10 flex flex-wrap items-center justify-between gap-2"
                        >
                          <div className="text-xs sm:text-sm text-slate-200">
                            <span className="font-mono text-[#FFD700] mr-2">{chk.id}</span>
                            {chk.title}
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
                              chk.tier0Included
                                ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                                : "bg-white/[0.06] text-slate-300 border border-white/15"
                            }`}
                          >
                            {chk.tier0Included ? "Free Tier-0 + Paid" : "Full Audit Tier 1+"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </section>

      {/* Section E: Executive FAQs & BrandWise Sibling Bridge */}
      <section className="py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-mono uppercase tracking-wider text-[#FFD700]">
                Executive Q&amp;A
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
                Frequently Asked Questions
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {AUDIT_FAQS.map((faq, idx) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${idx}`}
                  className="enterprise-panel border-white/10 px-5"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base font-semibold text-white hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-slate-300 leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Non-Interfering Cross-Link to BrandWise Interactive Scope Estimator */}
          <div className="enterprise-panel p-6 sm:p-10 border-[#FFD700]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FFD700]">
                <IconPlatformCore className="w-4 h-4" />
                <span>Need Software Scoping Instead of an Existing-Site Audit?</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Explore the BrandWise Interactive Scope Estimator
              </h3>
              <p className="text-sm text-slate-300">
                Calculate instant USD &amp; KES investment bands and generate a tailored 90-day AI &amp;
                custom engineering roadmap in 60 seconds.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/service-recommendations"
                className="btn-glass-gold inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm"
              >
                <IconScopeDial className="w-4 h-4" />
                <span>Open Scope Estimator</span>
              </Link>
              <Link
                to="/contact"
                className="btn-glass-dark inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm"
              >
                <span>Book Strategy Call</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
