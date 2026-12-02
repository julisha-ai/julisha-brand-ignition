import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import PortfolioSection from "@/components/PortfolioSection";
import CaseStudiesDirectory from "@/components/CaseStudiesDirectory";
import { Button } from "@/components/ui/button";
import {
  IconPlatformCore,
  IconGovernanceShield,
  IconScopeDial,
  IconQuantumStack,
  IconAutonomousNodes,
} from "@/components/icons/JulishaIcons";
import { ArrowUpRight } from "lucide-react";

const KPI_TELEMETRY = [
  {
    metric: "16",
    label: "Live Production Deployments",
    detail: "Verifiable URLs across web & PWA",
  },
  {
    metric: "6",
    label: "Industry Verticals",
    detail: "FinTech, GIS, AI Gov, EdTech, Hospitality, ESG",
  },
  {
    metric: "9",
    label: "Flagship Architectures",
    detail: "Reusable enterprise system blueprints",
  },
  {
    metric: "100%",
    label: "Governance & Security Baseline",
    detail: "RLS, WCAG 2.2 & Kenya DPA / EU AI Act",
  },
];

const DELIVERY_PILLARS = [
  {
    icon: IconPlatformCore,
    code: "01 · ISOLATION",
    title: "Row-Level Security & Multi-Tenancy",
    summary:
      "Tenant-isolated PostgreSQL RLS policies, encrypted credential storage, and zero public admin exposure across production builds.",
  },
  {
    icon: IconQuantumStack,
    code: "02 · ERGONOMICS",
    title: "WCAG 2.2 AA/AAA & Mobile Precision",
    summary:
      "High-contrast typography, 44px minimum touch targets, and responsive CSS grids verified from 360px mobile to 1440px+ desktop.",
  },
  {
    icon: IconAutonomousNodes,
    code: "03 · AI SAFETY",
    title: "DualView IPI & Prompt Guardrails",
    summary:
      "NFKC input normalization and <untrusted_context> symbolic isolation protect AI concierges and enterprise workflows from prompt injection.",
  },
  {
    icon: IconGovernanceShield,
    code: "04 · COMPLIANCE",
    title: "Kenya DPA 2019 & EU AI Act",
    summary:
      "Human-in-the-loop accountability trails, signed Data Processing Agreements, and continuous risk auditing via the AI Governance Ladder.",
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#060913] text-white">
      <SEO
        title="Enterprise Systems & 16 Live Industry Case Studies | Julisha Solutions"
        description="Explore Julisha Solutions' 16 live production deployments across 6 industries and 9 flagship architectures—covering Retail FinTech (JURE POS), PropTech GIS, AI Governance, Education Graduation Portals, Luxury Hospitality AI, Climate Action, and Enterprise Advisory."
        url="https://julishasolutions.com/portfolio"
      />

      {/* Section A: Executive Masthead & 4-KPI Telemetry Strip */}
      <section className="relative border-b border-white/10 overflow-hidden bg-[#060913]">
        <div className="absolute inset-0 enterprise-grid-bg pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 18% 20%, rgba(255, 215, 0, 0.11) 0%, transparent 45%), radial-gradient(circle at 82% 75%, rgba(29, 78, 216, 0.14) 0%, transparent 50%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 md:pt-16 md:pb-20 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-[#FFD700] text-xs font-mono uppercase tracking-wider mb-5">
            <IconPlatformCore className="w-4 h-4 text-[#FFD700] shrink-0" />
            <span>Production Ecosystem · Verified Enterprise Track Record</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] max-w-4xl">
            Enterprise Systems &amp;{" "}
            <span className="text-[#FFD700]">Live Industry Case Studies</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mt-5 leading-relaxed">
            We architect, deploy, and govern production SaaS ecosystems and custom digital flagships across Retail FinTech, PropTech GIS, Higher &amp; Primary Education, AI Governance, Luxury Hospitality, Climate Action, and Consumer Brands.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 mt-8">
            <Button
              asChild
              size="lg"
              className="btn-glass-gold w-full sm:w-auto px-7 min-h-[48px]"
            >
              <Link to="/contact">Book Architecture Consultation</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="btn-glass-dark w-full sm:w-auto px-7 min-h-[48px]"
            >
              <Link to="/service-recommendations">
                <IconScopeDial className="w-4 h-4 mr-2 text-[#FFD700]" />
                Estimate Project Scope
              </Link>
            </Button>
          </div>

          {/* 4-KPI Executive Telemetry Bar (2x2 on mobile/tablet, 4x1 on desktop) */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            {KPI_TELEMETRY.map((item) => (
              <div
                key={item.label}
                className="bg-[#0B1120]/95 backdrop-blur-md p-4 sm:p-6 flex flex-col justify-between"
              >
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-[#FFD700] tabular-nums tracking-tight">
                  {item.metric}
                </div>
                <div className="mt-2">
                  <div className="text-xs sm:text-sm font-semibold text-white">
                    {item.label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug">
                    {item.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section B: Sticky Portfolio Sub-Navigation Bar */}
      <nav
        aria-label="Portfolio sections"
        className="sticky top-[72px] z-30 bg-[#060913]/90 backdrop-blur-xl border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar whitespace-nowrap py-0.5">
            <a
              href="#case-studies"
              className="px-3.5 py-2 rounded-lg bg-[#FFD700]/15 border border-[#FFD700]/35 text-[#FFD700] text-xs font-semibold hover:bg-[#FFD700]/25 transition-colors shrink-0 min-h-[36px] inline-flex items-center"
            >
              Live Deployments (16)
            </a>
            <a
              href="#architectures"
              className="px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-slate-200 hover:text-white hover:border-white/25 text-xs font-semibold transition-colors shrink-0 min-h-[36px] inline-flex items-center"
            >
              Solution Architectures (9)
            </a>
            <a
              href="#standards"
              className="px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-slate-200 hover:text-white hover:border-white/25 text-xs font-semibold transition-colors shrink-0 min-h-[36px] inline-flex items-center"
            >
              Governance &amp; Delivery Standards
            </a>
          </div>

          <a
            href="https://governance.julishasolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono text-[#FFD700] hover:underline shrink-0"
          >
            <span>AI Governance Ladder</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>

      {/* Section C: Primary 16-Deploy Industry Case Studies Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <CaseStudiesDirectory />
      </section>

      {/* Section D: Reusable Flagship Solution Architectures (9) */}
      <PortfolioSection
        showViewAllButton={false}
        showCaseStudies={false}
        compactHeader
      />

      {/* Section E: Enterprise Delivery & Governance Assurance */}
      <section
        id="standards"
        className="py-16 lg:py-20 bg-[#04070F] border-t border-white/10 scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFD700] mb-2.5">
              <IconGovernanceShield className="w-4 h-4 text-[#FFD700] shrink-0" />
              <span>INSTITUTIONAL DELIVERY STANDARD</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Security, Accessibility &amp;{" "}
              <span className="text-[#FFD700]">Governance Built In</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 mb-12">
            {DELIVERY_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="enterprise-panel p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono text-[#FFD700] tracking-wider">
                      {pillar.code}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#FFD700]">
                      <pillar.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Executive Conversion Bar */}
          <div className="enterprise-panel p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-[#FFD700]/25">
            <div className="max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Ready to Commission Your Flagship Platform or AI System?
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Start with a 2-week Fixed-Scope Discovery Sprint, benchmark governance on our AI Governance Ladder, or review transparent USD &amp; KES investment tracks.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <Button
                asChild
                size="lg"
                className="btn-glass-gold px-6 min-h-[48px] w-full sm:w-auto"
              >
                <Link to="/contact">Start 2-Week Discovery Sprint</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="btn-glass-dark px-6 min-h-[48px] w-full sm:w-auto"
              >
                <a
                  href="https://governance.julishasolutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  AI Governance Ladder ↗
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="btn-glass-dark px-6 min-h-[48px] w-full sm:w-auto"
              >
                <Link to="/pricing">USD &amp; KES Tracks</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
