import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";
import { liveProjects } from "@/lib/portfolio";
import NotFound from "../NotFound";
import SEO from "@/components/SEO";
import {
  IconVerifiedSeal,
  IconPlatformCore,
} from "@/components/icons/JulishaIcons";

const ServicePage = () => {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return <NotFound />;
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.longDescription || service.description,
    provider: {
      "@type": "Organization",
      name: "Julisha Solutions",
    },
    offers: service.pricing
      ? {
          "@type": "Offer",
          price: service.pricing.starting,
          priceCurrency: "USD",
          description: service.pricing.description,
        }
      : undefined,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <SEO
        title={`${service.title} | Julisha Solutions`}
        description={service.longDescription || service.description}
        keywords={`${service.title}, AI solutions, ${service.features.slice(0, 3).join(", ")}`}
        url={`/services/${service.slug}`}
        structuredData={serviceSchema}
      />

      {/* Glassmorphic Dark Hero Section */}
      <div className="bg-slate-950 text-white pt-16 pb-20 border-b border-white/10 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 20% 25%, rgba(255, 215, 0, 0.12) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(29, 78, 216, 0.16) 0%, transparent 50%)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-card-dark inline-flex rounded-2xl p-4 mb-6 text-[#FFD700]">
              <service.icon className="w-12 h-12 text-[#FFD700]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              {service.longDescription || service.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-glass-gold px-8 min-h-[48px]">
                <Link to="/contact">Book Strategy Call</Link>
              </Button>
              <Button asChild size="lg" className="btn-glass-dark px-8 min-h-[48px]">
                <Link to="/portfolio">Explore 16 Live Case Studies</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Live Production Ecosystem Strip (Showcases Full Julisha Portfolio) */}
      <div className="bg-slate-900 border-b border-slate-800 py-8 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-6xl mx-auto mb-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#FFD700]">
              <IconPlatformCore className="w-4 h-4 text-[#FFD700]" />
              <span>Proven Across 16 Live Julisha Solutions Production Deployments</span>
            </div>
            <Link
              to="/portfolio"
              className="text-xs font-semibold text-[#FFD700] hover:underline"
            >
              View Full Portfolio &amp; 16 Case Studies →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-6xl mx-auto">
            {liveProjects.slice(0, 6).map((proj) => (
              <Link
                key={proj.id}
                to="/portfolio"
                className="px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-white/10 hover:border-[#FFD700]/50 transition-colors"
              >
                <div className="text-xs font-bold text-[#FFD700] truncate">
                  {proj.title}
                </div>
                <div className="text-[11px] text-slate-300 truncate mt-0.5">
                  {proj.category}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Features */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center text-slate-900">
              Architectural Capabilities
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {service.features.map((feature, index) => (
                <div
                  key={index}
                  className="glass-card-light p-6 flex items-start gap-3.5"
                >
                  <div className="bg-slate-900 text-[#FFD700] rounded-lg p-1.5 shrink-0 mt-0.5">
                    <IconVerifiedSeal className="w-4 h-4" />
                  </div>
                  <span className="text-slate-700 flex-1 text-sm md:text-base leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          {service.benefits && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center text-slate-900">
                Measurable Business Outcomes
              </h2>
              <div className="glass-card-light p-8 border-2 border-[#D97706]/30">
                <div className="grid md:grid-cols-2 gap-6">
                  {service.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-slate-900 text-[#FFD700] rounded-full p-1.5 shrink-0 mt-0.5">
                        <IconVerifiedSeal className="w-4 h-4" />
                      </div>
                      <span className="text-slate-800 font-medium text-sm md:text-base">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Pricing */}
          {service.pricing && (
            <div className="mb-16">
              <div className="bg-slate-950 text-white p-8 md:p-10 rounded-2xl border border-white/15 shadow-2xl text-center">
                <h2 className="text-2xl font-bold mb-3">Investment Anchor</h2>
                <div className="text-3xl md:text-4xl font-bold text-[#FFD700] mb-2">
                  {service.pricing.starting}
                </div>
                <p className="text-slate-300 mb-6">{service.pricing.description}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="btn-glass-gold px-8 min-h-[48px]">
                    <Link to="/pricing">Compare USD &amp; KES Tracks</Link>
                  </Button>
                  <Button asChild size="lg" className="btn-glass-dark px-8 min-h-[48px]">
                    <Link to="/contact">Book Strategy Call</Link>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Case Study */}
          {service.caseStudy && (
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center text-slate-900">
                Deployment Case Study
              </h2>
              <div className="glass-card-light p-8">
                <h3 className="text-2xl font-bold mb-6 text-center text-slate-900">
                  {service.caseStudy.title}
                </h3>
                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-bold text-red-700 mb-3 uppercase text-xs font-mono tracking-wider">
                      Challenge
                    </h4>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      {service.caseStudy.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-800 mb-3 uppercase text-xs font-mono tracking-wider">
                      Architecture &amp; Solution
                    </h4>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      {service.caseStudy.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-800 mb-3 uppercase text-xs font-mono tracking-wider">
                      Verified Results
                    </h4>
                    <ul className="space-y-2">
                      {service.caseStudy.results.map((result, index) => (
                        <li
                          key={index}
                          className="text-slate-700 text-sm flex items-start gap-2"
                        >
                          <IconVerifiedSeal className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Testimonial */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center text-slate-900">
              Partner Feedback
            </h2>
            <div className="glass-card-light p-8 max-w-4xl mx-auto">
              <blockquote className="text-xl text-slate-700 italic mb-6 text-center leading-relaxed">
                &ldquo;{service.testimonial.quote}&rdquo;
              </blockquote>
              <div className="text-center">
                <div className="font-bold text-slate-900">
                  {service.testimonial.author}
                </div>
                <div className="text-slate-600 text-sm">
                  {service.testimonial.role || ""}
                </div>
                <div className="text-[#92400E] font-semibold mt-0.5">
                  {service.testimonial.company}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="bg-slate-950 text-white p-10 md:p-12 rounded-2xl border border-white/15 shadow-2xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to deploy {service.title}?
            </h2>
            <p className="mb-8 text-slate-300 max-w-2xl mx-auto">
              Start with a 2-week Discovery Sprint, configure a managed retainer, or inspect our 16 live production deployments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-glass-gold px-8 min-h-[48px]">
                <Link to="/contact">Book Strategy Call</Link>
              </Button>
              <Button asChild size="lg" className="btn-glass-dark px-8 min-h-[48px]">
                <Link to="/portfolio">Explore 16 Live Case Studies</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicePage;
