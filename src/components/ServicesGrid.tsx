import { Link } from "react-router-dom";
import { services } from "@/lib/services";
import { IconPlatformCore } from "@/components/icons/JulishaIcons";

const ServicesGrid = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-100 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-[#FFD700] text-xs font-semibold uppercase tracking-wider mb-4">
            <IconPlatformCore className="w-4 h-4 text-[#FFD700]" />
            <span>Core Capabilities &amp; Solutions</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Enterprise AI, Platforms &amp; Brand Architecture
          </h2>
          <p className="text-lg text-slate-600">
            Six integrated disciplines engineered to automate operations, command market authority, and scale revenue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="block group"
            >
              <div className="glass-card-light p-7 h-full border-t-4 border-t-[#FFD700] flex flex-col">
                <div className="w-13 h-13 p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-5 shadow-md group-hover:scale-105 transition-transform">
                  <service.icon className="w-7 h-7 text-[#FFD700]" />
                </div>
                <h3 className="text-xl font-bold mb-2.5 text-slate-900 group-hover:text-[#92400E] transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6 flex-1 leading-relaxed text-sm md:text-base">
                  {service.description}
                </p>
                <span className="text-sm font-semibold text-[#92400E] inline-flex items-center group-hover:translate-x-1 transition-transform">
                  Explore solution architecture →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
