import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Loader2,
  Save,
  Copy,
  Download,
  Users,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import {
  IconScopeDial,
  IconAuditRadar,
  IconVerifiedSeal,
  IconArchitectureCompass,
  IconDealPipeline,
  IconBrandCrest,
  IconAutonomousNodes,
} from "@/components/icons/JulishaIcons";
import { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import SEO from "@/components/SEO";

type Currency = "USD" | "KES";

interface ScopeEstimate {
  trackBadge: string;
  trackTitle: string;
  rangeUSD: string;
  rangeKES: string;
  recommendedServices: string[];
  firstMilestone: string;
  deliveryWindow: string;
}

function computeScopeEstimate(
  businessSize: string,
  budgetRange: string,
  timeline: string,
  primaryTrack: string
): ScopeEstimate {
  if (
    primaryTrack === "enterprise" ||
    businessSize === "large" ||
    budgetRange === "25k-50k" ||
    budgetRange === "50k-100k" ||
    budgetRange === "over-100k"
  ) {
    return {
      trackBadge: "Track 3 · Enterprise Systems & Platforms",
      trackTitle: "Enterprise AI Orchestration / JURE POS Deployment",
      rangeUSD: "$4,500 – $25,000+ (or from $450/mo SaaS SLA)",
      rangeKES: "KES 585,000 – KES 3.25M+ (or from KES 58,500/mo)",
      recommendedServices: [
        "Proprietary Platforms & JURE POS",
        "AI Consulting & Governance Ladder Audit",
        "Custom Smart Agents & ERP/CRM Integration",
      ],
      firstMilestone: "2-Week Enterprise Architecture & Governance Discovery Sprint ($1,500 / KES 195,000)",
      deliveryWindow: timeline === "immediate" ? "4–6 weeks phased rollout" : "6–12 weeks enterprise rollout",
    };
  }

  if (
    primaryTrack === "diagnostic" ||
    businessSize === "medium" ||
    budgetRange === "10k-25k"
  ) {
    return {
      trackBadge: "Track 2 · Fixed-Scope Sprints & Custom Builds",
      trackTitle: "2-Week Discovery Sprint + Custom Implementation Build",
      rangeUSD: "$1,500 Discovery Sprint → $4,500 – $12,000 Full Build",
      rangeKES: "KES 195,000 Sprint → KES 585,000 – KES 1.56M Full Build",
      recommendedServices: [
        "AI Consulting & 2-Week Discovery Sprint (100% credited to build)",
        "Web & Application Development",
        "Strategic Brand Architecture & Digital PR",
      ],
      firstMilestone: "2-Week AI & Brand Architecture Discovery Sprint (100% credited toward build)",
      deliveryWindow: "14 days for Discovery Blueprint · 4–6 weeks for custom build",
    };
  }

  return {
    trackBadge: "Track 1 · Productized AI & Brand Growth",
    trackTitle: "Managed Conversational AI, Smart Agents & Brand Retainer",
    rangeUSD: "$350 – $750 / month (+ $500 one-time onboarding setup)",
    rangeKES: "KES 45,500 – KES 97,500 / month (+ KES 65,000 setup)",
    recommendedServices: [
      "Conversational AI (24/7 WhatsApp & Web Assistant)",
      "Smart Agents (Automated Lead Qualification & CRM Sync)",
      "Monthly Brand Management & Content Execution",
    ],
    firstMilestone: "7–14 Day Channel Onboarding & Knowledge-Base Setup",
    deliveryWindow: "Live in 7–14 business days",
  };
}

const BrandWise = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState<1 | 2>(1);
  const [currency, setCurrency] = useState<Currency>("USD");
  const [primaryTrack, setPrimaryTrack] = useState<string>("growth");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "technology",
    customIndustry: "",
    businessSize: "small",
    currentChallenges: "",
    goals: "",
    budgetRange: "under-10k",
    specificBudget: "",
    timeline: "immediate",
    additionalInfo: "",
  });

  const [recommendations, setRecommendations] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSaveOptions, setShowSaveOptions] = useState(false);
  const [showProModal, setShowProModal] = useState(false);

  useEffect(() => {
    const trackParam = searchParams.get("track");
    if (trackParam === "enterprise") {
      setPrimaryTrack("enterprise");
      setFormData((prev) => ({ ...prev, businessSize: "large", budgetRange: "25k-50k" }));
    } else if (trackParam === "diagnostic") {
      setPrimaryTrack("diagnostic");
      setFormData((prev) => ({ ...prev, businessSize: "medium", budgetRange: "10k-25k" }));
    } else if (trackParam === "growth") {
      setPrimaryTrack("growth");
    }
  }, [searchParams]);

  const liveEstimate = useMemo(
    () =>
      computeScopeEstimate(
        formData.businessSize,
        formData.budgetRange,
        formData.timeline,
        primaryTrack
      ),
    [formData.businessSize, formData.budgetRange, formData.timeline, primaryTrack]
  );

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      toast.error("Please fill in your name and work email to unlock your full AI roadmap.");
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("service-recommendations", {
        body: formData,
      });

      if (error) throw error;

      setRecommendations(data.recommendations);
      toast.success("BrandWise AI roadmap generated!");
      setShowSaveOptions(true);
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to generate AI roadmap. Please try again or book a strategy call directly.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyRecommendations = () => {
    navigator.clipboard.writeText(recommendations);
    toast.success("Recommendations copied to clipboard!");
  };

  const handleDownloadRecommendations = () => {
    const element = document.createElement("a");
    const file = new Blob([recommendations], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "julisha-brandwise-roadmap.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("Roadmap downloaded!");
  };

  const handleSaveRecommendations = () => {
    setShowProModal(true);
  };

  // BUG-02 Remediation: High-contrast #92400E headings on light surface
  const formatRecommendations = (text: string) => {
    return text.split("\n").map((line, index) => {
      if (line.startsWith("# ")) {
        return (
          <h2 key={index} className="text-2xl font-bold mt-6 mb-3 text-slate-900">
            {line.substring(2)}
          </h2>
        );
      }
      if (line.startsWith("## ")) {
        return (
          <h3 key={index} className="text-xl font-bold mt-5 mb-2 text-[#92400E]">
            {line.substring(3)}
          </h3>
        );
      }
      if (line.startsWith("### ")) {
        return (
          <h4 key={index} className="text-lg font-semibold mt-4 mb-2 text-slate-900">
            {line.substring(4)}
          </h4>
        );
      }
      if (line.includes("**")) {
        const parts = line.split("**");
        return (
          <p key={index} className="mb-2 text-slate-700">
            {parts.map((part, i) =>
              i % 2 === 1 ? (
                <strong key={i} className="font-semibold text-slate-900">
                  {part}
                </strong>
              ) : (
                part
              )
            )}
          </p>
        );
      }
      if (line.startsWith("- ") || line.startsWith("• ")) {
        return (
          <li key={index} className="ml-4 mb-1.5 text-slate-700">
            {line.substring(2)}
          </li>
        );
      }
      if (line.trim() === "") {
        return <br key={index} />;
      }
      return (
        <p key={index} className="mb-2 leading-relaxed text-slate-700">
          {line}
        </p>
      );
    });
  };

  const proAgents = [
    {
      name: "Product Market Fit Companion",
      icon: IconArchitectureCompass,
      description: "Deep dive into market validation, customer discovery, and product positioning strategies",
      specialization: "Market Research & Product Strategy",
      features: ["Market analysis", "Customer interviews", "Product-market fit assessment", "Positioning strategy"],
    },
    {
      name: "Strategy Companion",
      icon: IconDealPipeline,
      description: "Comprehensive business strategy, competitive analysis, and sustainable growth planning",
      specialization: "Strategic Planning & Business Development",
      features: ["Strategic planning", "Competitive analysis", "Growth strategies", "Business model optimization"],
    },
    {
      name: "Marketing Companion",
      icon: IconBrandCrest,
      description: "Digital marketing strategies, brand development, and customer acquisition optimization",
      specialization: "Marketing & Brand Development",
      features: ["Digital marketing", "Brand positioning", "Customer acquisition", "Campaign optimization"],
    },
    {
      name: "Team Building Companion",
      icon: Users,
      description: "Organizational design, hiring strategies, and team performance optimization",
      specialization: "Human Resources & Team Development",
      features: ["Organizational design", "Hiring strategies", "Team optimization", "Performance management"],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <SEO
        title="BrandWise 2-Step AI Scope Estimator | Julisha Solutions"
        description="Calculate an instant USD/KES investment ballpark and generate a customized 90-day AI & brand implementation roadmap with BrandWise."
        url="https://julishasolutions.com/service-recommendations"
      />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header with WCAG AAA Contrast */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-[#FFD700]">
              <IconScopeDial className="h-4 w-4 text-[#FFD700]" />
              <span className="text-sm font-bold tracking-wide uppercase">
                BrandWise Interactive Scope Estimator
              </span>
            </div>
            <div>
              <Link
                to="/brandwise/digital-home-snapshot"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#92400E]/45 text-xs sm:text-sm font-semibold text-slate-800 hover:text-[#92400E] shadow-sm transition-colors min-h-[44px]"
              >
                <IconAuditRadar className="w-4 h-4 text-[#92400E]" />
                <span>Looking to audit an existing website first? Request a Free Digital Home Snapshot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900">
              Scope Your AI &amp; Brand Investment in{" "}
              <span className="text-[#92400E]">60 Seconds</span>
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
              Step 1 gives you an instant USD &amp; KES investment ballpark with zero email required. Step 2 generates a custom 90-day AI implementation roadmap for your team.
            </p>

            {/* Step Indicator & Currency Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <div className="inline-flex items-center rounded-xl bg-white border border-slate-200 p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors min-h-[40px] ${
                    step === 1 ? "bg-slate-900 text-[#FFD700]" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  1. Instant Ballpark Calculator
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors min-h-[40px] ${
                    step === 2 ? "bg-slate-900 text-[#FFD700]" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  2. Custom AI Roadmap Generator
                </button>
              </div>

              <div className="inline-flex items-center rounded-xl bg-slate-900 p-1 text-white">
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] ${
                    currency === "USD" ? "bg-[#FFD700] text-black" : "text-slate-300"
                  }`}
                >
                  USD ($)
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("KES")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[36px] ${
                    currency === "KES" ? "bg-[#FFD700] text-black" : "text-slate-300"
                  }`}
                >
                  KES (KSh)
                </button>
              </div>
            </div>
          </div>

          {/* STEP 1: Instant Ballpark Scope Estimator (BUG-04 CSS Grid Aligned) */}
          {step === 1 && (
            <div className="space-y-6">
              <Card className="glass-card-light border-2 border-slate-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-900">
                    <IconScopeDial className="w-5 h-5 text-[#92400E]" />
                    Step 1: Configure Your Operational Profile
                  </CardTitle>
                  <CardDescription>
                    Select four quick parameters below—your ballpark investment band updates automatically below.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* BUG-04 Remediation: Every grid column uses space-y-2 and items-start for exact horizontal alignment */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="space-y-2">
                      <Label htmlFor="primaryTrack" className="text-slate-900 font-semibold">
                        Primary Solution Track
                      </Label>
                      <Select value={primaryTrack} onValueChange={setPrimaryTrack}>
                        <SelectTrigger id="primaryTrack" className="min-h-[44px]">
                          <SelectValue placeholder="Select solution track" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="growth">
                            Track 1: Conversational AI, Smart Agents &amp; Brand Growth
                          </SelectItem>
                          <SelectItem value="diagnostic">
                            Track 2: 2-Week Discovery Sprint &amp; Custom Web/AI Build
                          </SelectItem>
                          <SelectItem value="enterprise">
                            Track 3: Enterprise AI Systems &amp; JURE POS Platform
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="businessSize" className="text-slate-900 font-semibold">
                        Organization Size
                      </Label>
                      <Select
                        value={formData.businessSize}
                        onValueChange={(value) => handleInputChange("businessSize", value)}
                      >
                        <SelectTrigger id="businessSize" className="min-h-[44px]">
                          <SelectValue placeholder="Select organization size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="startup">Startup / SME (1–10 employees)</SelectItem>
                          <SelectItem value="small">Growth Team (11–50 employees)</SelectItem>
                          <SelectItem value="medium">Mid-Market (51–200 employees)</SelectItem>
                          <SelectItem value="large">Enterprise / Institution (200+ employees)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="space-y-2">
                      <Label htmlFor="industry" className="text-slate-900 font-semibold">
                        Industry Sector
                      </Label>
                      <Select
                        value={formData.industry}
                        onValueChange={(value) => handleInputChange("industry", value)}
                      >
                        <SelectTrigger id="industry" className="min-h-[44px]">
                          <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technology">Technology &amp; SaaS</SelectItem>
                          <SelectItem value="retail">Retail, Hospitality &amp; Commerce</SelectItem>
                          <SelectItem value="finance">Financial Services &amp; FinTech</SelectItem>
                          <SelectItem value="healthcare">Healthcare &amp; Life Sciences</SelectItem>
                          <SelectItem value="manufacturing">Manufacturing &amp; Logistics</SelectItem>
                          <SelectItem value="education">Education &amp; Training</SelectItem>
                          <SelectItem value="real-estate">Real Estate &amp; Construction</SelectItem>
                          <SelectItem value="consulting">Professional &amp; Advisory Services</SelectItem>
                          <SelectItem value="other">Other Sector</SelectItem>
                        </SelectContent>
                      </Select>
                      {formData.industry === "other" && (
                        <Input
                          placeholder="Please specify your industry"
                          value={formData.customIndustry}
                          onChange={(e) => handleInputChange("customIndustry", e.target.value)}
                          className="mt-2 min-h-[44px]"
                        />
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeline" className="text-slate-900 font-semibold">
                        Target Implementation Timeline
                      </Label>
                      <Select
                        value={formData.timeline}
                        onValueChange={(value) => handleInputChange("timeline", value)}
                      >
                        <SelectTrigger id="timeline" className="min-h-[44px]">
                          <SelectValue placeholder="Select target timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate (Start within 2–4 weeks)</SelectItem>
                          <SelectItem value="short-term">Quarter Priority (1–3 months)</SelectItem>
                          <SelectItem value="medium-term">Mid-Term Roadmap (3–6 months)</SelectItem>
                          <SelectItem value="long-term">Annual Strategic Planning (6–12 months)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Instant Live Ballpark Result Card (Endowment Effect) */}
              <Card className="bg-slate-950 text-white border-2 border-[#FFD700] shadow-2xl">
                <CardContent className="p-6 md:p-8 space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                    <div>
                      <span className="inline-block text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFD700]/15 text-[#FFD700] font-semibold mb-2">
                        {liveEstimate.trackBadge}
                      </span>
                      <h2 className="text-2xl font-bold text-white">{liveEstimate.trackTitle}</h2>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 md:text-right">
                      <div className="text-xs text-slate-400 uppercase font-mono">
                        Estimated Investment Band ({currency})
                      </div>
                      <div className="text-xl md:text-2xl font-bold text-[#FFD700] mt-1">
                        {currency === "USD" ? liveEstimate.rangeUSD : liveEstimate.rangeKES}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                        Recommended Capability Stack
                      </h3>
                      <ul className="space-y-2">
                        {liveEstimate.recommendedServices.map((srv) => (
                          <li key={srv} className="flex items-start gap-2 text-sm text-slate-200">
                            <IconVerifiedSeal className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                            <span>{srv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 bg-slate-900/70 p-4 rounded-xl border border-slate-800">
                      <div>
                        <div className="text-xs font-mono uppercase text-slate-400">
                          Recommended First Milestone
                        </div>
                        <div className="text-sm font-semibold text-white mt-0.5">
                          {liveEstimate.firstMilestone}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-mono uppercase text-slate-400">
                          Typical Delivery Window
                        </div>
                        <div className="text-sm text-slate-300 mt-0.5">{liveEstimate.deliveryWindow}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <Button
                      type="button"
                      size="lg"
                      onClick={() => setStep(2)}
                      className="flex-1 btn-glass-gold min-h-[48px]"
                    >
                      <IconAutonomousNodes className="w-4 h-4 mr-2" />
                      Step 2: Generate Custom 90-Day AI Roadmap →
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      className="btn-glass-dark min-h-[48px]"
                    >
                      <Link to={`/contact?track=${primaryTrack}`}>Book Strategy Call Now</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* STEP 2: Full AI Architecture Proposal Generator */}
          {step === 2 && (
            <Card className="border-2 border-slate-200 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <CardTitle className="text-2xl text-slate-900">
                      Step 2: Generate Your Tailored AI &amp; Brand Roadmap
                    </CardTitle>
                    <CardDescription>
                      Add your specific goals and contact details to generate a customized 700-word implementation proposal.
                    </CardDescription>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setStep(1)}
                    className="min-h-[40px]"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1.5" />
                    Back to Ballpark Calculator
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-slate-900 font-semibold">
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Your full name"
                        className="min-h-[44px]"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-slate-900 font-semibold">
                        Work Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="you@company.com"
                        className="min-h-[44px]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-slate-900 font-semibold">
                        Company / Organization
                      </Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => handleInputChange("company", e.target.value)}
                        placeholder="Your organization"
                        className="min-h-[44px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-slate-900 font-semibold">
                        Phone / WhatsApp (Optional)
                      </Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="+254 700 000 000"
                        className="min-h-[44px]"
                      />
                    </div>
                  </div>

                  {/* BUG-04 Remediation: Both columns use space-y-2 and items-start */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="space-y-2">
                      <Label htmlFor="budgetRange" className="text-slate-900 font-semibold">
                        Target Investment Range
                      </Label>
                      <Select
                        value={formData.budgetRange}
                        onValueChange={(value) => handleInputChange("budgetRange", value)}
                      >
                        <SelectTrigger id="budgetRange" className="min-h-[44px]">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-10k">
                            Under $10,000 (KES 45,500/mo – KES 1.3M)
                          </SelectItem>
                          <SelectItem value="10k-25k">
                            $10,000 – $25,000 (KES 1.3M – KES 3.25M)
                          </SelectItem>
                          <SelectItem value="25k-50k">
                            $25,000 – $50,000 (KES 3.25M – KES 6.5M)
                          </SelectItem>
                          <SelectItem value="50k-100k">$50,000 – $100,000</SelectItem>
                          <SelectItem value="over-100k">Over $100,000 (Enterprise Custom)</SelectItem>
                        </SelectContent>
                      </Select>
                      {formData.budgetRange === "under-10k" && (
                        <Input
                          placeholder="Optional target budget (e.g., $1,500 Sprint or $450/mo)"
                          value={formData.specificBudget}
                          onChange={(e) => handleInputChange("specificBudget", e.target.value)}
                          className="mt-2 min-h-[44px]"
                        />
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timelineStep2" className="text-slate-900 font-semibold">
                        Implementation Timeline
                      </Label>
                      <Select
                        value={formData.timeline}
                        onValueChange={(value) => handleInputChange("timeline", value)}
                      >
                        <SelectTrigger id="timelineStep2" className="min-h-[44px]">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate (1–3 months)</SelectItem>
                          <SelectItem value="short-term">Short-term (3–6 months)</SelectItem>
                          <SelectItem value="medium-term">Medium-term (6–12 months)</SelectItem>
                          <SelectItem value="long-term">Long-term (12+ months)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currentChallenges" className="text-slate-900 font-semibold">
                      Current Operational or Brand Challenges
                    </Label>
                    <Textarea
                      id="currentChallenges"
                      value={formData.currentChallenges}
                      onChange={(e) => handleInputChange("currentChallenges", e.target.value)}
                      placeholder="What bottlenecks, manual workflows, or brand positioning gaps are you solving?"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="goals" className="text-slate-900 font-semibold">
                      90-Day &amp; 12-Month Business Goals
                    </Label>
                    <Textarea
                      id="goals"
                      value={formData.goals}
                      onChange={(e) => handleInputChange("goals", e.target.value)}
                      placeholder="What measurable outcomes define success for this engagement?"
                      rows={3}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    size="lg"
                    className="w-full btn-glass-gold min-h-[48px]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Generating Custom BrandWise AI Roadmap...
                      </>
                    ) : (
                      <>
                        <IconScopeDial className="mr-2 h-5 w-5" />
                        Generate Custom AI &amp; Brand Roadmap
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {recommendations && (
            <Card className="glass-card-light border-2 border-slate-900 shadow-xl">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-slate-900">
                      <IconVerifiedSeal className="h-5 w-5 text-[#92400E]" />
                      Your Custom BrandWise Implementation Roadmap
                    </CardTitle>
                    <CardDescription>
                      Tailored recommendations anchored to Julisha Solutions&apos; 3-Track Hybrid Framework.
                    </CardDescription>
                  </div>
                  {showSaveOptions && (
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" onClick={handleCopyRecommendations} className="min-h-[40px]">
                        <Copy className="h-4 w-4 mr-1" />
                        Copy
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleDownloadRecommendations} className="min-h-[40px]">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSaveRecommendations}
                        className="bg-slate-900 hover:bg-slate-800 text-[#FFD700] font-semibold min-h-[40px]"
                      >
                        <Save className="h-4 w-4 mr-1" />
                        Save &amp; Book a Live Call
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none text-slate-800">
                  {formatRecommendations(recommendations)}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Pro Features Modal */}
          <Dialog open={showProModal} onOpenChange={setShowProModal}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-2xl text-slate-900">
                  <IconScopeDial className="h-6 w-6 text-[#92400E]" />
                  Save Roadmap &amp; Book an Executive Consultation
                </DialogTitle>
                <DialogDescription>
                  Take the next step and schedule a 1:1 architecture session with our specialists.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                <div className="bg-slate-100 p-6 rounded-lg border border-slate-200">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-900">
                    <IconVerifiedSeal className="h-5 w-5 text-[#92400E]" />
                    What You Get When You Book:
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <IconVerifiedSeal className="h-4 w-4 text-[#92400E]" />
                        1:1 executive architecture &amp; ROI consultation
                      </li>
                      <li className="flex items-center gap-2">
                        <IconVerifiedSeal className="h-4 w-4 text-[#92400E]" />
                        First month free BrandWisePro companion access
                      </li>
                      <li className="flex items-center gap-2">
                        <IconVerifiedSeal className="h-4 w-4 text-[#92400E]" />
                        Persistent access to your custom recommendations
                      </li>
                    </ul>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <IconVerifiedSeal className="h-4 w-4 text-[#92400E]" />
                        Priority technical scoping and SLA guidance
                      </li>
                      <li className="flex items-center gap-2">
                        <IconVerifiedSeal className="h-4 w-4 text-[#92400E]" />
                        100% fee credit toward your Discovery Sprint or Retainer
                      </li>
                      <li className="flex items-center gap-2">
                        <IconVerifiedSeal className="h-4 w-4 text-[#92400E]" />
                        Access to exclusive AI readiness scorecards
                      </li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-900">
                    <IconArchitectureCompass className="h-5 w-5 text-[#92400E]" />
                    Meet Your BrandWise Companions:
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {proAgents.map((agent, index) => (
                      <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="p-2 rounded-lg bg-slate-900 text-[#FFD700] shrink-0">
                              <agent.icon className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-sm text-slate-900">{agent.name}</h4>
                              <p className="text-xs text-[#92400E] font-medium mb-2">{agent.specialization}</p>
                              <p className="text-sm text-slate-600 mb-3">{agent.description}</p>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-slate-500">Key Features:</p>
                            <ul className="text-xs space-y-1 text-slate-700">
                              {agent.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-1">
                                  <ArrowRight className="h-3 w-3 text-[#92400E]" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <div className="text-center space-y-4">
                  <div className="bg-slate-900 text-white p-6 rounded-xl">
                    <div className="text-4xl font-bold text-[#FFD700] mb-2">
                      {currency === "USD" ? "$100" : "KES 13,000"}
                    </div>
                    <div className="text-sm text-slate-200 mb-1">
                      1:1 Live Architecture Session (100% credited toward any Track)
                    </div>
                    <div className="text-xs text-slate-400">
                      Includes first month free BrandWisePro subscription
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      className="flex-1 btn-glass-gold min-h-[48px]"
                      size="lg"
                      onClick={() =>
                        window.open(
                          "https://payment.intasend.com/pay/46132722-b089-4fdc-a73d-762ebfcb34ab/",
                          "_blank",
                          "noopener,noreferrer"
                        )
                      }
                    >
                      <IconScopeDial className="mr-2 h-4 w-4" />
                      Book Paid Architecture Session
                    </Button>
                    <Button asChild variant="outline" size="lg" className="flex-1 min-h-[48px]">
                      <Link to="/contact">Request Standard Discovery Call</Link>
                    </Button>
                  </div>

                  <p className="text-xs text-slate-600">
                    Secure checkout powered by IntaSend (supports M-Pesa &amp; Cards).
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default BrandWise;
