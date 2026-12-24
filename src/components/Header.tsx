import { Button } from "./ui/button";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { services } from "@/lib/services";
import {
  IconGovernanceShield,
  IconScopeDial,
  IconPlatformCore,
  IconAuditRadar,
} from "@/components/icons/JulishaIcons";
import { ChevronDown } from "lucide-react";
import {
  FestiveHeaderGarland,
  FestiveLogoAccent,
} from "./festive/FestiveHeaderGarland";

const primaryLinksBeforeBrandWise = [
  { name: "Live Projects", href: "/portfolio" },
  { name: "Pricing", href: "/pricing" },
];

const brandWiseTools = [
  {
    name: "Digital Home Snapshot",
    badge: "FREE 24H AUDIT",
    description: "7-pillar website UX, CRO & AI search (GEO) audit request",
    href: "/brandwise/digital-home-snapshot",
    icon: IconAuditRadar,
  },
  {
    name: "Interactive Scope Estimator",
    badge: "60-SEC ESTIMATE",
    description: "USD/KES investment calculator & 90-day AI build roadmap",
    href: "/service-recommendations",
    icon: IconScopeDial,
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      role="banner"
      className="bg-black/85 backdrop-blur-xl text-white border-b border-white/10 sticky top-0 z-40"
    >
      <div className="container mx-auto px-4 py-3.5">
        <div className="flex items-center justify-between">
          <Link to="/" className="relative flex items-center">
            <img
              src="https://res.cloudinary.com/dx6zxdlts/image/upload/v1749648708/julisha-solutions-logo-2_syjxlj.png"
              alt="Julisha Solutions"
              className="h-11 md:h-13"
            />
            <FestiveLogoAccent />
          </Link>

          {/* 5-item Navigation Bar (Services & Platforms + 4 direct routes) */}
          <nav aria-label="Main Navigation" className="hidden md:flex space-x-7 items-center">
            <NavigationMenu key={location.pathname} className="relative z-50">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-white hover:text-[#FFD700] transition-colors text-sm lg:text-base bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:text-[#FFD700] px-2">
                    Services &amp; Platforms
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="!bg-slate-950/95 !backdrop-blur-2xl !border !border-white/15 !shadow-2xl min-w-[460px] !z-50 !absolute !rounded-2xl">
                    <ul className="grid w-[460px] gap-1 p-4 text-white">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={`/services/${service.slug}`}
                              className="flex items-center gap-3.5 p-3 hover:bg-white/10 rounded-xl transition-colors text-white hover:text-[#FFD700] group"
                            >
                              <div className="p-2 rounded-lg bg-[#FFD700]/15 border border-[#FFD700]/30 text-[#FFD700] shrink-0 group-hover:scale-110 transition-transform">
                                <service.icon className="w-5 h-5" />
                              </div>
                              <div className="flex flex-col">
                                <span className="font-semibold text-sm">{service.title}</span>
                                <span className="text-xs text-slate-400 group-hover:text-slate-200 line-clamp-1">
                                  {service.description}
                                </span>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                      <li className="border-t border-white/10 pt-2.5 mt-2 flex flex-wrap items-center justify-between gap-2">
                        <NavigationMenuLink asChild>
                          <Link
                            to="/portfolio"
                            className="flex items-center gap-1.5 px-3 py-2 hover:bg-white/10 rounded-lg transition-colors text-xs text-slate-200 hover:text-[#FFD700]"
                          >
                            <IconPlatformCore className="w-4 h-4 text-[#FFD700]" />
                            <span>Portfolio &amp; 16 Case Studies</span>
                          </Link>
                        </NavigationMenuLink>
                        <a
                          href="https://governance.julishasolutions.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-2 hover:bg-white/10 rounded-lg transition-colors text-xs text-slate-200 hover:text-[#FFD700]"
                        >
                          <IconGovernanceShield className="w-4 h-4 text-[#FFD700]" />
                          <span>AI Governance Ladder ↗</span>
                        </a>
                        <NavigationMenuLink asChild>
                          <Link
                            to="/services"
                            className="flex items-center gap-1 px-3 py-2 hover:bg-white/10 rounded-lg transition-colors text-xs text-[#FFD700] hover:text-[#FFE44D] font-semibold"
                          >
                            <span>View All 6 Solutions →</span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {primaryLinksBeforeBrandWise.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="transition-colors text-sm lg:text-base text-white hover:text-[#FFD700]"
              >
                {item.name}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className="text-[#FFD700] hover:text-[#FFE44D] font-semibold flex items-center gap-1.5 text-sm lg:text-base outline-none focus-visible:ring-2 focus-visible:ring-[#FFD700]/60 rounded-lg px-2 py-1.5 transition-colors">
                <IconScopeDial className="w-4 h-4 text-[#FFD700]" />
                <span>BrandWise</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-80" />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={10}
                className="w-[340px] sm:w-[360px] bg-slate-950/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-2.5 text-white shadow-2xl z-50"
              >
                <DropdownMenuLabel className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-2.5 py-1.5">
                  BrandWise™ Diagnostic &amp; Scoping Suite
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/10 my-1" />
                {brandWiseTools.map((tool) => (
                  <DropdownMenuItem key={tool.href} asChild className="p-0 focus:bg-transparent">
                    <Link
                      to={tool.href}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/10 focus:bg-white/10 transition-colors group w-full cursor-pointer"
                    >
                      <div className="p-2 rounded-lg bg-[#FFD700]/15 border border-[#FFD700]/30 text-[#FFD700] shrink-0 group-hover:scale-105 transition-transform">
                        <tool.icon className="w-5 h-5" />
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-sm text-white group-hover:text-[#FFD700] transition-colors">
                            {tool.name}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-[#FFD700]/15 border border-[#FFD700]/35 text-[10px] font-mono text-[#FFD700]">
                            {tool.badge}
                          </span>
                        </div>
                        <span className="text-xs text-slate-400 group-hover:text-slate-200 leading-snug">
                          {tool.description}
                        </span>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/about"
              className="transition-colors text-sm lg:text-base text-white hover:text-[#FFD700]"
            >
              About
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              asChild
              size="lg"
              className="btn-glass-gold min-h-[44px] px-6"
            >
              <Link to="/contact">Book Strategy Call</Link>
            </Button>
          </div>

          <Button
            variant="outline"
            size="icon"
            className="btn-glass-dark text-[#FFD700] md:hidden min-h-[44px] min-w-[44px]"
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </Button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <nav className="flex flex-col space-y-2.5">
              {primaryLinksBeforeBrandWise.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="py-2 text-white hover:text-[#FFD700] transition-colors min-h-[44px] flex items-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <Link
                to="/about"
                className="py-2 text-white hover:text-[#FFD700] transition-colors min-h-[44px] flex items-center"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>

              <Link
                to="/contact"
                className="py-2 text-white hover:text-[#FFD700] transition-colors min-h-[44px] flex items-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>

              <div className="py-2.5 border-t border-white/10">
                <div className="font-semibold text-xs text-[#FFD700] uppercase tracking-wider mb-2">
                  BrandWise™ Diagnostic &amp; Scoping Suite
                </div>
                <ul className="pl-1 space-y-2">
                  {brandWiseTools.map((tool) => (
                    <li key={tool.href}>
                      <Link
                        to={tool.href}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/10 text-white hover:text-[#FFD700] transition-colors min-h-[44px]"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <tool.icon className="w-4 h-4 text-[#FFD700] shrink-0 mt-0.5" />
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold">{tool.name}</span>
                          <span className="text-[11px] text-slate-400">{tool.badge}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="py-2 border-t border-white/10">
                <div className="font-semibold text-xs text-slate-400 uppercase tracking-wider mb-2.5">
                  Services &amp; Platforms
                </div>
                <ul className="pl-2 space-y-2.5">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to={`/services/${service.slug}`}
                        className="flex items-center gap-2.5 text-slate-200 hover:text-[#FFD700] py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <service.icon className="w-4 h-4 text-[#FFD700] shrink-0" />
                        <span>{service.title}</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a
                      href="https://governance.julishasolutions.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 text-[#FFD700] hover:text-[#FFE44D] py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <IconGovernanceShield className="w-4 h-4 text-[#FFD700] shrink-0" />
                      <span>AI Governance Ladder ↗</span>
                    </a>
                  </li>
                  <li>
                    <Link
                      to="/ai-ethics"
                      className="flex items-center gap-2.5 text-slate-300 hover:text-[#FFD700] py-1"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <IconGovernanceShield className="w-4 h-4 text-[#FFD700] shrink-0" />
                      <span>AI Use &amp; Ethics Policy</span>
                    </Link>
                  </li>
                </ul>
              </div>

              <Button
                asChild
                size="default"
                className="btn-glass-gold w-full min-h-[46px]"
              >
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                  Book Strategy Call
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
      <FestiveHeaderGarland />
    </header>
  );
}
