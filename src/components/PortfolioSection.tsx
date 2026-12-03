import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  liveProjects,
  type PortfolioCategory,
} from "@/lib/portfolio";
import {
  IconVerifiedSeal,
  IconPlatformCore,
} from "@/components/icons/JulishaIcons";
import CaseStudiesDirectory from "@/components/CaseStudiesDirectory";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const CATEGORIES: PortfolioCategory[] = [
  "All",
  "SaaS & Platforms",
  "Enterprise & Institutional",
  "Hospitality & Impact",
];

interface PortfolioSectionProps {
  showViewAllButton?: boolean;
  showCaseStudies?: boolean;
  caseStudiesPreviewLimit?: number;
  compactHeader?: boolean;
}

export default function PortfolioSection({
  showViewAllButton = true,
  showCaseStudies = true,
  caseStudiesPreviewLimit = 6,
  compactHeader = false,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? liveProjects
      : liveProjects.filter((p) => p.category === activeCategory);

  return (
    <section
      id={compactHeader ? "architectures" : "portfolio"}
      className={
        compactHeader
          ? "py-14 lg:py-20 bg-[#060913] text-white relative overflow-hidden border-t border-white/10 scroll-mt-32"
          : "py-24 bg-[#060913] text-white relative overflow-hidden border-t border-slate-800"
      }
    >
      {/* Ambient Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at 15% 15%, rgba(255, 215, 0, 0.08) 0%, transparent 40%), radial-gradient(circle at 85% 80%, rgba(29, 78, 216, 0.12) 0%, transparent 45%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {compactHeader ? (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFD700] mb-2.5">
                <IconPlatformCore className="w-4 h-4 text-[#FFD700] shrink-0" />
                <span>
                  REUSABLE BLUEPRINTS · {liveProjects.length} FLAGSHIP SOLUTION ARCHITECTURES
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Core Solution{" "}
                <span className="text-[#FFD700]">Architectures &amp; Platforms</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
                Repeatable platform blueprints powering Julisha Solutions&apos; commercial, institutional, and AI governance engagements.
              </p>
            </div>
            <div className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
              {filteredProjects.length} of {liveProjects.length} architectures
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-pill-dark text-[#FFD700] text-xs font-semibold uppercase tracking-wider mb-4">
              <IconPlatformCore className="w-4 h-4 text-[#FFD700]" />
              <span>Production Ecosystem · 9 Flagship Solution Architectures</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Engineered &amp; Deployed by{" "}
              <span className="text-[#FFD700]">Julisha Solutions</span>
            </h2>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              From offline-first retail FinTech (JURE POS) and spatial real estate GIS (Julisha Estates &amp; Ukulima Gardens) to enterprise AI governance, graduation portals, events &amp; festivals, and luxury hospitality AI concierge intelligence.
            </p>
          </div>
        )}

        {/* Mobile/Tablet Horizontal Snap-Scroll Category Rail */}
        <div
          role="tablist"
          aria-label="Filter flagship solution architectures by sector"
          className={`flex overflow-x-auto md:flex-wrap snap-x snap-mandatory gap-2 pb-2 -mx-4 px-4 md:mx-0 md:px-0 mb-8 lg:mb-10 no-scrollbar ${
            compactHeader ? "md:justify-start" : "md:justify-center"
          }`}
        >
          {CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? liveProjects.length
                : liveProjects.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 whitespace-nowrap snap-start px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 min-h-[42px] ${
                  isActive
                    ? "btn-glass-gold"
                    : "btn-glass-dark text-slate-200"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Tablet-Spacious (2-col) & Desktop (3-col) Capability Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="enterprise-panel p-5 sm:p-6 lg:p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Top Badge & Bespoke Icon */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#FFD700]/15 border border-[#FFD700]/35 text-[#FFD700] text-xs font-mono font-medium">
                    {project.statusBadge}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#FFD700] shrink-0 group-hover:scale-105 group-hover:border-[#FFD700]/50 transition-all">
                    <project.icon className="w-6 h-6" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#FFD700] transition-colors mb-1 leading-snug">
                  {project.title}
                </h3>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  {project.subtitle}
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  {project.summary}
                </p>

                {/* Key Capabilities */}
                <ul className="space-y-2 mb-6 border-t border-white/10 pt-4">
                  {project.capabilities.map((cap, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed"
                    >
                      <IconVerifiedSeal className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 text-[11px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Verified Outcome */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-[11px] font-mono uppercase text-slate-400">
                    Verified Impact
                  </div>
                  <div className="text-xs font-bold text-[#FFD700] mt-0.5">
                    {project.impactMetric}
                  </div>
                </div>

                {project.liveUrl ? (
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <Button
                      asChild
                      size="sm"
                      className="flex-1 btn-glass-gold min-h-[44px]"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.ctaLabel}
                        <ArrowUpRight className="w-4 h-4 ml-1.5" />
                      </a>
                    </Button>
                    {project.internalRoute && (
                      <Button
                        asChild
                        size="sm"
                        className="btn-glass-dark min-h-[44px] px-4"
                      >
                        <Link to={project.internalRoute}>Architecture</Link>
                      </Button>
                    )}
                  </div>
                ) : (
                  <Button
                    asChild
                    size="sm"
                    className="w-full btn-glass-dark min-h-[44px]"
                  >
                    <Link to={project.internalRoute || "/contact"}>
                      {project.ctaLabel}
                      <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 16 Verified Live Deployments & Industry Case Studies Directory */}
        {showCaseStudies && (
          <CaseStudiesDirectory
            previewLimit={showViewAllButton ? caseStudiesPreviewLimit : undefined}
            embedded
          />
        )}

        {showViewAllButton && (
          <div className="mt-14 text-center flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="btn-glass-gold px-8 min-h-[48px] w-full sm:w-auto"
            >
              <Link to="/contact">Commission a Custom Platform or AI System</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="btn-glass-dark px-8 min-h-[48px] w-full sm:w-auto"
            >
              <Link to="/pricing">Compare USD &amp; KES Investment Tracks</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
