import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  IconPlatformCore,
  IconSpatialMap,
  IconGovernanceShield,
  IconScopeDial,
  IconAcademicCrest,
} from "@/components/icons/JulishaIcons";
import { FestiveHeroBackdrop } from "./festive/FestiveHeroBackdrop";
import { FestiveHeroPill } from "./festive/FestiveHeroPill";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] bg-black text-white flex items-center overflow-hidden border-b border-white/10">
      {/* Restored Hero Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 scale-[1.01]"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src="https://res.cloudinary.com/dx6zxdlts/video/upload/v1714847232/bg_wtolgr.mp4"
          type="video/mp4"
        />
      </video>

      {/* Calibrated Multi-Layer Glassmorphic Vignette over Video */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(2, 6, 23, 0.55) 0%, rgba(2, 6, 23, 0.85) 85%), linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(2,6,23,0.45) 50%, rgba(2,6,23,0.92) 100%)",
        }}
      />
      <FestiveHeroBackdrop />

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Frosted Glass Executive Pill */}
          <div className="flex flex-col items-center gap-2.5 mb-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 glass-pill-dark text-[#FFD700] text-xs md:text-sm font-medium">
              <IconPlatformCore className="w-4 h-4 text-[#FFD700] shrink-0" />
              <span className="text-slate-100">
                AI Systems · Proprietary SaaS Platforms · Strategic Brand Architecture
              </span>
            </div>
            <FestiveHeroPill />
          </div>

          <img
            src="https://res.cloudinary.com/dx6zxdlts/image/upload/v1749648708/julisha-solutions-logo-2_syjxlj.png"
            alt="Julisha Solutions"
            className="h-16 md:h-20 mx-auto mb-6 drop-shadow-[0_4px_20px_rgba(255,215,0,0.25)]"
          />

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-tight drop-shadow-sm">
            <span className="text-[#FFD700]">Simplify AI.</span>{" "}
            <span className="text-white">Amplify Your Brand.</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl mb-10 text-slate-200 max-w-3xl mx-auto leading-relaxed">
            We engineer autonomous AI agents, production SaaS platforms, and institutional brand systems for East African and global organizations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto btn-glass-gold text-base md:text-lg px-8 min-h-[50px]"
            >
              <Link to="/contact">Book Strategy Call</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto btn-glass-dark text-base md:text-lg px-8 min-h-[50px]"
            >
              <Link to="/portfolio">Explore Live Portfolio (16)</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto btn-glass-dark text-base md:text-lg px-7 min-h-[50px]"
            >
              <Link to="/service-recommendations">
                <IconScopeDial className="w-4 h-4 mr-2 text-[#FFD700]" />
                Estimate Scope
              </Link>
            </Button>
          </div>

          {/* Glassmorphic Live Ecosystem Showcase Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 max-w-4xl mx-auto text-left">
            <Link
              to="/portfolio"
              className="glass-card-dark p-4 flex items-start gap-3 group"
            >
              <div className="p-2 rounded-xl bg-[#FFD700]/15 border border-[#FFD700]/30 text-[#FFD700] shrink-0">
                <IconPlatformCore className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-[#FFD700]">Retail FinTech</div>
                <div className="text-sm font-bold text-white group-hover:text-[#FFD700] transition-colors">
                  JURE POS OS
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Offline-first M-Pesa &amp; multi-branch POS
                </div>
              </div>
            </Link>

            <Link
              to="/portfolio"
              className="glass-card-dark p-4 flex items-start gap-3 group"
            >
              <div className="p-2 rounded-xl bg-[#FFD700]/15 border border-[#FFD700]/30 text-[#FFD700] shrink-0">
                <IconSpatialMap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-[#FFD700]">PropTech GIS</div>
                <div className="text-sm font-bold text-white group-hover:text-[#FFD700] transition-colors">
                  Julisha Estates &amp; Ukulima
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Cadastral beacons &amp; split-rail escrow
                </div>
              </div>
            </Link>

            <Link
              to="/portfolio"
              className="glass-card-dark p-4 flex items-start gap-3 group"
            >
              <div className="p-2 rounded-xl bg-[#FFD700]/15 border border-[#FFD700]/30 text-[#FFD700] shrink-0">
                <IconGovernanceShield className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-[#FFD700]">AI Accountability</div>
                <div className="text-sm font-bold text-white group-hover:text-[#FFD700] transition-colors">
                  Decision Confidence SaaS
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Governance Ladder &amp; A–Z AI Dictionary
                </div>
              </div>
            </Link>

            <Link
              to="/portfolio"
              className="glass-card-dark p-4 flex items-start gap-3 group"
            >
              <div className="p-2 rounded-xl bg-[#FFD700]/15 border border-[#FFD700]/30 text-[#FFD700] shrink-0">
                <IconAcademicCrest className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-[#FFD700]">Enterprise Portals</div>
                <div className="text-sm font-bold text-white group-hover:text-[#FFD700] transition-colors">
                  Graduation Portals &amp; JVS LLC
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Academic, venture &amp; hospitality systems
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
