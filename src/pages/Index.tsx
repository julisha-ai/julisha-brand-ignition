
import HeroSection from "@/components/HeroSection";
import ServicesGrid from "@/components/ServicesGrid";
import PortfolioSection from "@/components/PortfolioSection";
import CTASection from "@/components/CTASection";
import SEO from "@/components/SEO";

const Index = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Julisha Solutions",
    "description": "Enterprise AI Systems, Proprietary Platforms (JURE POS), and Strategic Brand Architecture for East African and Global Organizations",
    "url": "https://julishasolutions.com/",
    "logo": "https://res.cloudinary.com/dx6zxdlts/image/upload/v1749648708/julisha-solutions-logo-2_syjxlj.png",
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+254-797-886-393",
        "email": "info@julishasolutions.com",
        "contactType": "customer service",
        "hoursAvailable": "Mo-Fr 08:00-17:00",
        "availableLanguage": ["English", "Swahili"]
      },
      {
        "@type": "ContactPoint",
        "telephone": "+254-797-886-393",
        "email": "marketing@julishasolutions.com",
        "contactType": "sales",
        "hoursAvailable": "Mo-Fr 08:00-17:00",
        "availableLanguage": ["English", "Swahili"]
      },
      {
        "@type": "ContactPoint",
        "email": "julishasolutions@gmail.com",
        "contactType": "legal",
        "availableLanguage": ["English"]
      }
    ],
    "sameAs": [
      "https://www.facebook.com/profile.php?id=61560274963428",
      "https://www.instagram.com/julisha.ai/",
      "https://x.com/JulishaSol",
      "https://www.linkedin.com/in/julisha-solutions/",
      "https://www.youtube.com/@JulishaAi"
    ],
    "foundingDate": "2023",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Nairobi",
      "addressCountry": "KE"
    },
    "serviceArea": ["Kenya", "East Africa", "Global"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "AI, Platforms & Brand Architecture Services",
      "itemListElement": [
        {
          "@type": "Service",
          "name": "Smart Agents",
          "description": "Autonomous AI workflow agents that automate operations, triage leads, and sync business systems 24/7"
        },
        {
          "@type": "Service", 
          "name": "Conversational AI",
          "description": "Intelligent WhatsApp, web, and voice assistants engineered for lead qualification and instant support"
        },
        {
          "@type": "Service",
          "name": "Brand Management", 
          "description": "Executive brand positioning, digital PR, and multi-channel authority systems"
        },
        {
          "@type": "Service",
          "name": "AI Consulting & Discovery Sprints",
          "description": "2-week AI readiness audits, ROI architecture blueprints, and EU AI Act / Kenya DPA governance advisory"
        },
        {
          "@type": "Service",
          "name": "Web & Application Development",
          "description": "High-conversion B2B web platforms, custom client portals, and progressive web applications"
        },
        {
          "@type": "Service",
          "name": "Proprietary Platforms & JURE POS",
          "description": "Turnkey multi-branch point-of-sale (JURE POS), enterprise operational portals, and governed AI platforms"
        }
      ]
    }
  };

  return (
    <main className="min-h-screen">
      <SEO
        title="Julisha Solutions - AI Innovation & Brand Management"
        description="Transform your business with our AI-powered Smart Agents, Conversational AI, and comprehensive brand management services. Get 24/7 automation, intelligent customer engagement, and strategic brand optimization."
        keywords="AI solutions, Smart Agents, Conversational AI, Brand Management, Web Development, AI Consulting, Business Automation, Digital Marketing, Customer Service AI"
        url="/"
        structuredData={organizationSchema}
      />
      <HeroSection />
      <ServicesGrid />
      <PortfolioSection />
      <CTASection />
    </main>
  );
};

export default Index;
