import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, HelpCircle } from "lucide-react";
import {
  IconAutonomousNodes,
  IconGovernanceShield,
  IconPlatformCore,
  IconVerifiedSeal,
} from "@/components/icons/JulishaIcons";
import SEO from "@/components/SEO";

type Currency = "USD" | "KES";

const TRACKS = [
  {
    id: "growth",
    badge: "Track 1 · SMEs & Growing Teams",
    title: "Productized AI & Brand Growth",
    icon: IconAutonomousNodes,
    priceUSD: "From $350 / mo",
    priceKES: "From KES 45,500 / mo",
    setupUSD: "+ $500 one-time onboarding & knowledge-base setup",
    setupKES: "+ KES 65,000 one-time onboarding & knowledge-base setup",
    summary: "Managed Conversational AI, WhatsApp/Web Smart Agents, and monthly digital brand execution.",
    deliverables: [
      "24/7 WhatsApp & Web Conversational AI Assistant",
      "Custom knowledge-base ingestion & CRM lead capture",
      "Monthly brand content calendar & reputation monitoring",
      "Bi-weekly performance telemetry & prompt tuning",
      "Dedicated Slack / WhatsApp support channel"
    ],
    ctaText: "Estimate Growth Retainer",
    ctaHref: "/service-recommendations?track=growth",
    featured: false,
  },
  {
    id: "diagnostic",
    badge: "Track 2 · Most Popular Starting Point",
    title: "Fixed-Scope Sprints & Custom Builds",
    icon: IconGovernanceShield,
    priceUSD: "$1,500 Discovery Sprint",
    priceKES: "KES 195,000 Discovery Sprint",
    setupUSD: "Custom implementation builds from $4,500+ (100% sprint credit applied)",
    setupKES: "Custom implementation builds from KES 585,000+ (100% sprint credit applied)",
    summary: "De-risk your roadmap with a 2-week AI Readiness, Brand Architecture & Technical Blueprint before full build.",
    deliverables: [
      "2-week executive AI & workflow audit across departments",
      "System architecture blueprint, ROI model & fixed-price build quote",
      "Complete brand positioning & digital conversion redesign",
      "Custom web application or multi-agent workflow deployment",
      "100% of Discovery Sprint fee credited toward full implementation"
    ],
    ctaText: "Book 2-Week Discovery Sprint",
    ctaHref: "/contact?track=diagnostic",
    featured: true,
  },
  {
    id: "enterprise",
    badge: "Track 3 · Institutions & Multi-Branch",
    title: "Enterprise Systems & Proprietary SaaS",
    icon: IconPlatformCore,
    priceUSD: "From $450 / mo or Custom SLA",
    priceKES: "From KES 58,500 / mo or Custom SLA",
    setupUSD: "Milestone-based deployment + annual SLA or per-branch licensing",
    setupKES: "Milestone-based deployment + annual SLA or per-branch licensing",
    summary: "Proprietary platforms (JURE POS, Julisha Estates GIS, AI Decision Confidence), private LLM orchestration, and EU AI Act / Kenya DPA governance.",
    deliverables: [
      "JURE POS & Julisha Estates GIS multi-branch / white-label deployment",
      "Private tenant AI agents with DualView security isolation",
      "AI Governance Ladder audit, DPA execution & staff certification",
      "Custom ERP / core-banking / webhook integrations",
      "99.9% uptime SLA with dedicated solutions architect"
    ],
    ctaText: "Request Enterprise Proposal",
    ctaHref: "/contact?track=enterprise",
    featured: false,
  }
];

const SERVICE_BENCHMARKS = [
  {
    service: "Conversational AI (WhatsApp & Web)",
    track: "Track 1 · Productized Growth",
    usd: "From $350/mo + $500 setup",
    kes: "From KES 45,500/mo + KES 65,000 setup",
    timeline: "7–14 days to live launch",
  },
  {
    service: "Smart Agents (Workflow Automation)",
    track: "Track 1 · Productized Growth",
    usd: "From $350–$750/mo + setup",
    kes: "From KES 45,500–97,500/mo + setup",
    timeline: "2–3 weeks integration",
  },
  {
    service: "Brand Management & Executive PR",
    track: "Track 1 / Track 2 Hybrid",
    usd: "From $499/mo or $2,500 Brand Sprint",
    kes: "From KES 64,900/mo or KES 325,000 Sprint",
    timeline: "Ongoing or 3-week sprint",
  },
  {
    service: "AI Consulting & 2-Week Discovery Sprint",
    track: "Track 2 · Fixed-Scope Diagnostic",
    usd: "$1,500 fixed (credited to build)",
    kes: "KES 195,000 fixed (credited to build)",
    timeline: "14-day executive delivery",
  },
  {
    service: "Custom Web & Portal Development",
    track: "Track 2 · Fixed-Scope Build",
    usd: "From $4,500 / project",
    kes: "From KES 585,000 / project",
    timeline: "4–8 weeks milestone build",
  },
  {
    service: "Proprietary Platforms & JURE POS",
    track: "Track 3 · Enterprise & Retail Core",
    usd: "From $450/mo or Custom Enterprise License",
    kes: "From KES 58,500/mo or Custom License",
    timeline: "48-hour branch rollout to custom SLA",
  },
];

const FAQS = [
  {
    q: "How does the 100% Discovery Sprint credit work?",
    a: "For custom AI systems, web platforms, or enterprise brand overhauls, we start with a 2-week Discovery Sprint ($1,500 / KES 195,000) to map your architecture, compliance requirements, and fixed build quote. When you proceed to full implementation within 60 days, 100% of that sprint fee is credited toward your build invoice."
  },
  {
    q: "Can East African organizations pay in KES via M-Pesa or local bank transfer?",
    a: "Yes. We support invoices and automated payments in both USD and KES via M-Pesa, corporate bank transfer, and cards (powered by IntaSend and regional banking partners), complete with tax-compliant documentation."
  },
  {
    q: "How do you protect proprietary company data in AI deployments?",
    a: "Every engagement is governed by our Data Processing Agreement (DPA) and AI Governance Ladder, aligned with the Kenya Data Protection Act and EU GDPR/AI Act. We isolate untrusted inputs via DualView guardrails and never sell or expose client data."
  },
  {
    q: "Not sure which track fits your scope?",
    a: "Use our 2-step BrandWise Scope Estimator to select your industry, team size, and timeline for an instant USD/KES investment band and tailored AI architecture roadmap."
  }
];

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>("USD");

  return (
    <div className="min-h-screen bg-slate-50">
      <SEO
        title="Pricing & Investment Tracks | Julisha Solutions"
        description="Transparent USD and KES pricing anchors for managed AI agents, 2-week discovery sprints, custom software builds, and enterprise JURE POS licensing."
        url="https://julishasolutions.com/pricing"
      />

      {/* Hero Section */}
      <section className="bg-slate-950 text-white py-20 border-b border-slate-800">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-pill-dark text-[#FFD700] text-xs font-semibold uppercase tracking-wider mb-6">
            <IconPlatformCore className="w-4 h-4 text-[#FFD700]" />
            <span>Transparent B2B Investment Framework</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Predictable Pricing Anchored to{" "}
            <span className="text-[#FFD700]">Measurable ROI.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Launch a managed monthly AI &amp; brand retainer, de-risk a custom build with a 2-week Discovery Sprint, or deploy enterprise platforms like JURE POS.
          </p>

          {/* Currency Switcher */}
          <div
            role="group"
            aria-label="Select display currency"
            className="inline-flex items-center bg-slate-900 p-1.5 rounded-xl border border-slate-700"
          >
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
                currency === "USD" ? "bg-[#FFD700] text-black" : "text-slate-300 hover:text-white"
              }`}
            >
              USD ($) · Global
            </button>
            <button
              type="button"
              onClick={() => setCurrency("KES")}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
                currency === "KES" ? "bg-[#FFD700] text-black" : "text-slate-300 hover:text-white"
              }`}
            >
              KES (KSh) · East Africa
            </button>
          </div>
        </div>
      </section>

      {/* 3-Track Hybrid Pricing Cards */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
          {TRACKS.map((track) => (
            <Card
              key={track.id}
              className={`flex flex-col justify-between bg-white border-2 transition-shadow ${
                track.featured
                  ? "border-slate-900 shadow-2xl ring-2 ring-[#FFD700]"
                  : "border-slate-200 shadow-md hover:shadow-xl"
              }`}
            >
              <CardHeader className="p-8 pb-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#92400E] font-bold">
                    {track.badge}
                  </span>
                  <div className="p-2 rounded-lg bg-slate-900 text-[#FFD700]">
                    <track.icon className="w-5 h-5" />
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold text-slate-900 mb-4">
                  {track.title}
                </CardTitle>
                <div className="p-4 rounded-xl bg-slate-900 text-white mb-4">
                  <div className="text-2xl md:text-3xl font-bold text-[#FFD700]">
                    {currency === "USD" ? track.priceUSD : track.priceKES}
                  </div>
                  <div className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {currency === "USD" ? track.setupUSD : track.setupKES}
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{track.summary}</p>
              </CardHeader>

              <CardContent className="p-8 pt-2 flex-1 flex flex-col justify-between">
                <ul className="space-y-3 mb-8">
                  {track.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <IconVerifiedSeal className="w-4 h-4 text-[#92400E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  className={`w-full font-semibold min-h-[48px] ${
                    track.featured
                      ? "btn-glass-gold"
                      : "bg-slate-900 hover:bg-slate-800 text-[#FFD700] rounded-xl"
                  }`}
                >
                  <Link to={track.ctaHref}>
                    {track.ctaText}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Capability-by-Capability Reference Matrix */}
      <section className="py-12 container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-10">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
              Service-by-Service Investment Benchmarks ({currency})
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Clear starting anchors across all six Julisha Solutions capabilities so your team can budget with confidence.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-slate-900 text-slate-600 font-mono text-xs uppercase">
                  <th className="py-3 pr-4">Capability / Platform</th>
                  <th className="py-3 pr-4">Buying Track</th>
                  <th className="py-3 pr-4">Starting Anchor ({currency})</th>
                  <th className="py-3">Typical Delivery Window</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SERVICE_BENCHMARKS.map((row) => (
                  <tr key={row.service} className="hover:bg-slate-50">
                    <td className="py-4 pr-4 font-semibold text-slate-900">{row.service}</td>
                    <td className="py-4 pr-4 text-[#92400E] font-medium">{row.track}</td>
                    <td className="py-4 pr-4 font-mono font-semibold text-slate-900">
                      {currency === "USD" ? row.usd : row.kes}
                    </td>
                    <td className="py-4 text-slate-600">{row.timeline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Procurement & Scope FAQs */}
      <section className="py-16 container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-10">
            Executive Procurement &amp; Scoping FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQS.map((faq) => (
              <Card key={faq.q} className="bg-white border border-slate-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-2">
                    <HelpCircle className="w-5 h-5 text-[#92400E] shrink-0 mt-0.5" />
                    <h3 className="font-bold text-slate-900 text-base">{faq.q}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed pl-8">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 bg-slate-900 text-white rounded-2xl p-8 md:p-10 text-center">
            <h3 className="text-2xl font-bold mb-3">
              Want an Instant Custom Ballpark Before Booking a Call?
            </h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Run our 2-step BrandWise Scope Estimator to receive an immediate USD/KES investment band and an AI-generated 90-day implementation roadmap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-[#FFD700] hover:bg-[#FFE44D] text-black font-semibold min-h-[48px]"
              >
                <Link to="/service-recommendations">Launch 2-Step Scope Estimator</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-black bg-transparent font-semibold min-h-[48px]"
              >
                <Link to="/contact">Talk to Our Nairobi Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
