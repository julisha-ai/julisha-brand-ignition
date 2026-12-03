import { Link } from "react-router-dom";
import { services } from "@/lib/services";
import PortfolioSection from "@/components/PortfolioSection";
import SEO from "@/components/SEO";
import { IconPlatformCore } from "@/components/icons/JulishaIcons";

const Services = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <SEO
        title="Services & Proprietary Platforms | Julisha Solutions"
        description="Explore Julisha Solutions' 6 core capabilities—Smart Agents, Conversational AI, Brand Management, AI Consulting & Discovery Sprints, Web Engineering, and 16 live production deployments across 6 industries."
        url="https://julishasolutions.com/services"
      />
      {/* Hero section */}
      <div className="bg-slate-950 text-white py-20 border-b border-white/10">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-pill-dark text-[#FFD700] text-xs font-semibold uppercase tracking-wider mb-6">
            <IconPlatformCore className="w-4 h-4 text-[#FFD700]" />
            <span>Integrated AI, Software &amp; Brand Practice</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our Services &amp;{" "}
            <span className="text-[#FFD700]">Platforms</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Discover how our autonomous AI agents, proprietary SaaS platforms, and executive brand architecture transform operations and market authority.
          </p>
        </div>
      </div>

      {/* 6-Card Glassmorphic Services Grid */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link key={service.slug} to={`/services/${service.slug}`} className="flex group">
              <div className="glass-card-light p-7 cursor-pointer h-full border-t-4 border-t-[#FFD700] flex flex-col w-full">
                <div className="bg-slate-950 rounded-2xl p-3.5 w-14 h-14 flex items-center justify-center mb-5 shadow-md group-hover:scale-105 transition-transform">
                  <service.icon className="w-7 h-7 text-[#FFD700]" />
                </div>
                <h2 className="text-xl font-bold mb-2.5 text-slate-900 group-hover:text-[#92400E] transition-colors">
                  {service.title}
                </h2>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                <div className="mt-auto flex items-center text-sm font-semibold text-[#92400E] group-hover:translate-x-1 transition-transform">
                  Explore capabilities →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Full 9-Project Live Portfolio Showcase */}
      <PortfolioSection />
    </div>
  );
};

export default Services;
