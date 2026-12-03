import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  deployedCaseStudies,
  type CaseStudyIndustry,
  type DeployedCaseStudy,
} from "@/lib/portfolio";
import {
  IconVerifiedSeal,
  IconPlatformCore,
} from "@/components/icons/JulishaIcons";
import {
  ArrowUpRight,
  Search,
  X,
  LayoutGrid,
  Table2,
  FileText,
} from "lucide-react";

const INDUSTRIES: CaseStudyIndustry[] = [
  "All Industries",
  "Retail, PropTech & FinTech",
  "AI Governance & Enterprise Advisory",
  "Education & Graduation Portals",
  "Luxury Hospitality & AI Concierge",
  "Events, Civic & Climate Impact",
  "Consumer Brands & Beauty R&D",
];

interface CaseStudiesDirectoryProps {
  previewLimit?: number;
  embedded?: boolean;
}

export default function CaseStudiesDirectory({
  previewLimit,
  embedded = false,
}: CaseStudiesDirectoryProps) {
  const [selectedIndustry, setSelectedIndustry] =
    useState<CaseStudyIndustry>("All Industries");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [activeBrief, setActiveBrief] = useState<DeployedCaseStudy | null>(null);

  const filteredStudies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return deployedCaseStudies.filter((study) => {
      const matchesIndustry =
        selectedIndustry === "All Industries" ||
        study.industry === selectedIndustry;
      const matchesSearch =
        !q ||
        study.title.toLowerCase().includes(q) ||
        study.industry.toLowerCase().includes(q) ||
        study.spaceTag.toLowerCase().includes(q) ||
        study.description.toLowerCase().includes(q) ||
        study.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesIndustry && matchesSearch;
    });
  }, [selectedIndustry, searchQuery]);

  const isFiltered =
    selectedIndustry !== "All Industries" || searchQuery.trim().length > 0;
  const displayedStudies =
    previewLimit && !showAll && !isFiltered
      ? filteredStudies.slice(0, previewLimit)
      : filteredStudies;

  const getIndexLabel = (id: string) => {
    const idx = deployedCaseStudies.findIndex((item) => item.id === id);
    return String(idx >= 0 ? idx + 1 : 1).padStart(2, "0");
  };

  return (
    <div
      id="case-studies"
      className={
        embedded
          ? "pt-16 mt-16 border-t border-white/10 scroll-mt-32"
          : "scroll-mt-36"
      }
    >
      {/* Editorial Left-Aligned Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFD700] mb-2.5">
            <IconPlatformCore className="w-4 h-4 text-[#FFD700] shrink-0" />
            <span>
              LIVE PRODUCTION REGISTRY · {deployedCaseStudies.length} DEPLOYMENTS
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            Industry Case Studies &amp;{" "}
            <span className="text-[#FFD700]">Live Deployments</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
            Inspect verified Julisha Solutions builds deployed across Retail FinTech, PropTech GIS, AI Governance, Education, Luxury Hospitality, Climate Action, and Consumer Brands.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-400 tabular-nums shrink-0">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
          <span>
            Showing {displayedStudies.length} of {deployedCaseStudies.length}{" "}
            deployments
          </span>
        </div>
      </div>

      {/* Unified Responsive Control Bar */}
      <div className="enterprise-panel p-3.5 sm:p-4 mb-6 space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input with Clear Button */}
          <div className="relative w-full md:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search deployments by industry, capability, or name..."
              aria-label="Search live deployments"
              className="pl-10 pr-10 bg-slate-950/80 border-white/10 text-white placeholder:text-slate-400 rounded-xl min-h-[44px] focus-visible:ring-[#FFD700]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Result Count Pill + Tablet/Desktop View Switcher */}
          <div className="flex items-center justify-between md:justify-end gap-3">
            <span className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-white/10 font-mono text-xs text-slate-300 tabular-nums">
              {filteredStudies.length} matched
            </span>

            <div
              role="group"
              aria-label="Switch deployment layout"
              className="hidden md:inline-flex items-center bg-slate-950/90 border border-white/10 rounded-xl p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[38px] transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#FFD700] text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold min-h-[38px] transition-colors ${
                  viewMode === "table"
                    ? "bg-[#FFD700] text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>Matrix</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Horizontal Snap-Scroll Industry Filter Rail */}
        <div
          role="tablist"
          aria-label="Filter case studies by industry"
          className="flex overflow-x-auto lg:flex-wrap snap-x snap-mandatory gap-2 pb-1 -mx-1 px-1 no-scrollbar"
        >
          {INDUSTRIES.map((industry) => {
            const count =
              industry === "All Industries"
                ? deployedCaseStudies.length
                : deployedCaseStudies.filter((s) => s.industry === industry)
                    .length;
            const isActive = selectedIndustry === industry;
            return (
              <button
                key={industry}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedIndustry(industry)}
                className={`shrink-0 whitespace-nowrap snap-start px-3.5 py-2 rounded-lg text-xs font-semibold min-h-[40px] transition-all ${
                  isActive
                    ? "bg-[#FFD700] text-slate-950 shadow-sm"
                    : "bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 border border-white/10"
                }`}
              >
                <span>{industry}</span>
                <span className="tabular-nums opacity-75 ml-1.5">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Filter State */}
      {displayedStudies.length === 0 ? (
        <div className="enterprise-panel p-8 sm:p-10 text-center max-w-xl mx-auto">
          <p className="text-slate-300 mb-4 text-sm sm:text-base">
            No deployments match &ldquo;{searchQuery}&rdquo; in {selectedIndustry}.
          </p>
          <Button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedIndustry("All Industries");
            }}
            className="btn-glass-gold min-h-[44px] px-6"
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <>
          {/* Enterprise Executive Matrix Table View (md+ screens when Matrix selected) */}
          {viewMode === "table" && (
            <div className="hidden md:block enterprise-panel overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-slate-950/70 text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 px-4 w-12">#</th>
                      <th className="py-3.5 px-4">Deployment &amp; Space</th>
                      <th className="py-3.5 px-4">Industry</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 hidden xl:table-cell">
                        Core Capabilities
                      </th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07]">
                    {displayedStudies.map((study) => (
                      <tr
                        key={study.id}
                        className="hover:bg-white/[0.03] transition-colors"
                      >
                        <td className="py-4 px-4 font-mono text-xs text-slate-500 tabular-nums align-top">
                          {getIndexLabel(study.id)}
                        </td>
                        <td className="py-4 px-4 align-top max-w-xs">
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#FFD700] shrink-0 mt-0.5">
                              <study.icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-white leading-snug">
                                {study.title}
                              </div>
                              <div className="text-[11px] font-mono text-[#FFD700]/85 mt-0.5">
                                {study.spaceTag}
                              </div>
                              <div className="text-[11px] font-mono text-slate-400 truncate mt-1">
                                {study.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 align-top text-xs text-slate-300 whitespace-nowrap">
                          {study.industry}
                        </td>
                        <td className="py-4 px-4 align-top whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border ${
                              study.isUnderConstruction
                                ? "bg-amber-500/15 border-amber-400/45 text-amber-200"
                                : "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                study.isUnderConstruction
                                  ? "bg-amber-400"
                                  : "bg-emerald-400"
                              }`}
                            />
                            {study.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 align-top hidden xl:table-cell">
                          <ul className="space-y-1 text-xs text-slate-300">
                            {study.highlights.map((item) => (
                              <li key={item} className="flex items-center gap-1.5">
                                <IconVerifiedSeal className="w-3.5 h-3.5 text-[#FFD700] shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => setActiveBrief(study)}
                              className="btn-glass-dark min-h-[38px] px-3 text-xs"
                            >
                              <FileText className="w-3.5 h-3.5 mr-1.5" />
                              Brief
                            </Button>
                            <Button
                              asChild
                              size="sm"
                              className="btn-glass-gold min-h-[38px] px-3.5 text-xs"
                            >
                              <a
                                href={study.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Launch
                                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                              </a>
                            </Button>
                            {study.secondaryUrl && (
                              <Button
                                asChild
                                size="sm"
                                className="btn-glass-dark min-h-[38px] px-3 text-xs"
                              >
                                <a
                                  href={study.secondaryUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {study.secondaryLabel || "Portal"}
                                  <ArrowUpRight className="w-3 h-3 ml-1" />
                                </a>
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Enterprise Card Grid View (always visible on < md, visible on md+ when Cards selected) */}
          <div
            className={
              viewMode === "table"
                ? "grid grid-cols-1 gap-5 md:hidden"
                : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6"
            }
          >
            {displayedStudies.map((study) => (
              <article
                key={study.id}
                className="enterprise-panel p-5 sm:p-6 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Metadata Row */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {getIndexLabel(study.id)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border ${
                          study.isUnderConstruction
                            ? "bg-amber-500/15 border-amber-400/45 text-amber-200"
                            : "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            study.isUnderConstruction
                              ? "bg-amber-400"
                              : "bg-emerald-400"
                          }`}
                        />
                        {study.status}
                      </span>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#FFD700] shrink-0 group-hover:scale-105 group-hover:border-[#FFD700]/45 transition-all">
                      <study.icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Space Tag, Title & Clamped Description */}
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#FFD700]/90 mb-1">
                    {study.spaceTag}
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#FFD700] transition-colors mb-2.5 leading-snug">
                    {study.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4 line-clamp-3">
                    {study.description}
                  </p>

                  {/* Core Highlights */}
                  <ul className="space-y-1.5 mb-5 pt-3.5 border-t border-white/[0.08]">
                    {study.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-200"
                      >
                        <IconVerifiedSeal className="w-3.5 h-3.5 text-[#FFD700] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                    <span className="truncate flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          study.isUnderConstruction
                            ? "bg-amber-400"
                            : "bg-emerald-400"
                        }`}
                      />
                      {study.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>
                    {study.secondaryUrl && (
                      <a
                        href={study.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#FFD700] hover:underline shrink-0"
                      >
                        {study.secondaryLabel || "Portal"} ↗
                      </a>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Button
                      asChild
                      size="sm"
                      className="btn-glass-gold min-h-[44px] w-full"
                    >
                      <a
                        href={study.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Launch Live
                        <ArrowUpRight className="w-4 h-4 ml-1.5" />
                      </a>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => setActiveBrief(study)}
                      className="btn-glass-dark min-h-[44px] w-full"
                    >
                      <FileText className="w-4 h-4 mr-1.5 text-[#FFD700]" />
                      Case Brief
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {/* Preview Pagination Controls (when embedded on Homepage) */}
      {previewLimit && !isFiltered && filteredStudies.length > previewLimit && (
        <div className="mt-10 text-center flex flex-col sm:flex-row gap-3.5 justify-center">
          <Button
            type="button"
            size="lg"
            onClick={() => setShowAll((prev) => !prev)}
            className="btn-glass-dark px-8 min-h-[48px] w-full sm:w-auto"
          >
            {showAll
              ? "Show Fewer Highlights"
              : `Show All ${filteredStudies.length} Live Industry Case Studies`}
          </Button>
          <Button
            asChild
            size="lg"
            className="btn-glass-gold px-8 min-h-[48px] w-full sm:w-auto"
          >
            <Link to="/portfolio">Open Dedicated Portfolio Directory →</Link>
          </Button>
        </div>
      )}

      {/* Executive Case Brief Dialog Modal */}
      <Dialog
        open={Boolean(activeBrief)}
        onOpenChange={(open) => {
          if (!open) setActiveBrief(null);
        }}
      >
        <DialogContent className="bg-[#0B1120] border border-white/15 text-white max-w-2xl w-[calc(100vw-2rem)] rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto [&>button]:text-slate-300 [&>button]:hover:text-white">
          {activeBrief && (
            <>
              <DialogHeader className="text-left space-y-3">
                <div className="flex items-center justify-between gap-3 pr-8">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border ${
                      activeBrief.isUnderConstruction
                        ? "bg-amber-500/15 border-amber-400/45 text-amber-200"
                        : "bg-emerald-500/15 border-emerald-400/35 text-emerald-300"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        activeBrief.isUnderConstruction
                          ? "bg-amber-400"
                          : "bg-emerald-400"
                      }`}
                    />
                    {activeBrief.status}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#FFD700] shrink-0">
                    <activeBrief.icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="text-xs font-mono uppercase tracking-wider text-[#FFD700]">
                  {activeBrief.industry} · {activeBrief.spaceTag}
                </div>
                <DialogTitle className="text-2xl font-bold text-white leading-snug">
                  {activeBrief.title}
                </DialogTitle>
                <DialogDescription className="text-sm sm:text-base text-slate-300 leading-relaxed pt-1">
                  {activeBrief.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 pt-4 border-t border-white/10">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Verified Architectural Capabilities
                  </h4>
                  <ul className="space-y-2.5">
                    {activeBrief.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <IconVerifiedSeal className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/90 border border-white/10 space-y-1">
                  <div className="text-[11px] font-mono uppercase text-slate-400">
                    Production Endpoint
                  </div>
                  <div className="text-xs sm:text-sm font-mono text-[#FFD700] break-all">
                    {activeBrief.url}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Button
                    asChild
                    size="lg"
                    className="btn-glass-gold flex-1 min-h-[46px]"
                  >
                    <a
                      href={activeBrief.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Inspect Live Deployment
                      <ArrowUpRight className="w-4 h-4 ml-1.5" />
                    </a>
                  </Button>
                  {activeBrief.secondaryUrl && (
                    <Button
                      asChild
                      size="lg"
                      className="btn-glass-dark min-h-[46px] px-5"
                    >
                      <a
                        href={activeBrief.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {activeBrief.secondaryLabel || "Secondary Portal"}
                        <ArrowUpRight className="w-4 h-4 ml-1.5" />
                      </a>
                    </Button>
                  )}
                  <Button
                    asChild
                    size="lg"
                    className="btn-glass-dark min-h-[46px] px-5"
                  >
                    <Link to="/contact">Commission Similar System</Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
