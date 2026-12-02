import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="relative py-24 text-white bg-slate-950 border-t border-white/10 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/75 z-10"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dx6zxdlts/image/upload/v1745498789/julisha-banner_wxnraa.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-4xl mx-auto glass-card-dark p-8 md:p-14 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-5 tracking-tight">
            Ready to Deploy High-ROI{" "}
            <span className="text-[#FFD700]">AI &amp; Brand Systems?</span>
          </h2>
          <p className="text-lg md:text-xl mb-9 text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Explore our 16 live production deployments across 6 industries, calculate an instant project scope estimate, or book a strategy call with our Nairobi team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="btn-glass-gold text-base md:text-lg px-8 min-h-[50px]"
            >
              <Link to="/contact">Book Strategy Call</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="btn-glass-dark text-base md:text-lg px-8 min-h-[50px]"
            >
              <Link to="/portfolio">Explore 16 Live Case Studies</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="btn-glass-dark text-base md:text-lg px-8 min-h-[50px]"
            >
              <Link to="/pricing">View USD &amp; KES Pricing</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
