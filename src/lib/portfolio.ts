import * as React from "react";
import {
  IconPlatformCore,
  IconSpatialMap,
  IconGovernanceShield,
  IconScopeDial,
  IconAcademicCrest,
  IconDealPipeline,
  IconAutonomousNodes,
  IconHospitalityVessel,
  IconBrandCrest,
  IconArchitectureCompass,
  IconEcoCanopy,
  IconBotanicalPrism,
  type JulishaIconProps,
} from "@/components/icons/JulishaIcons";

export type PortfolioCategory =
  | "All"
  | "SaaS & Platforms"
  | "Enterprise & Institutional"
  | "Hospitality & Impact";

export interface LiveProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<PortfolioCategory, "All">;
  statusBadge: string;
  icon: React.FC<JulishaIconProps>;
  summary: string;
  capabilities: string[];
  techStack: string[];
  impactMetric: string;
  liveUrl?: string;
  internalRoute?: string;
  ctaLabel: string;
}

export const liveProjects: LiveProject[] = [
  {
    id: "jure-pos",
    title: "JURE POS",
    subtitle: "Offline-First Retail & Hospitality Operating System",
    category: "SaaS & Platforms",
    statusBadge: "Live SaaS · Kenya & East Africa",
    icon: IconPlatformCore,
    summary:
      "M-Pesa-native Point-of-Sale and Retail Operating System engineered for supermarkets, restaurants, pharmacies, and retail chains across East Africa.",
    capabilities: [
      "Automated M-Pesa STK Push, cash, card & customer credit ledger reconciliation",
      "Offline-first PWA checkout with multi-branch real-time inventory synchronization",
      "Bilingual English/Swahili cashier interface & heuristic catalog bulk import",
    ],
    techStack: ["React 19 PWA", "TypeScript", "Supabase RLS", "M-Pesa Daraja / IntaSend"],
    impactMetric: "55% faster daily branch financial reconciliation",
    liveUrl: "https://www.jurepos.com",
    internalRoute: "/services/custom-platforms",
    ctaLabel: "Explore JURE POS",
  },
  {
    id: "julisha-estates-ukulima",
    title: "Julisha Estates & Ukulima Gardens",
    subtitle: "Multi-Tenant Spatial Real Estate & Cadastral GIS SaaS",
    category: "SaaS & Platforms",
    statusBadge: "Live PropTech GIS · EN / FR",
    icon: IconSpatialMap,
    summary:
      "White-label spatial real estate platform combining 19-point GCP rectified boundaries, GPS walk-to-peg beacons, 3D tower floorplates, and CBK-compliant split-rail escrow.",
    capabilities: [
      "Interactive Arc 1960 / UTM survey beacons with mobile GPS walk-to-peg navigation",
      "CBK-compliant split-rail escrow (M-Pesa STK, PesaLink/RTGS, PAPSS & SWIFT)",
      "Statutory distressed auctions (Kenya Land Act Sec. 90/96) & WebCrypto sealed-bid tenders",
    ],
    techStack: ["Next.js 16", "PostGIS / GeoJSON", "WebCrypto SHA-256", "Multi-Tenant White-Label"],
    impactMetric: "100% cryptographic title & escrow auditability",
    liveUrl: "https://ukulimagardens.netlify.app",
    internalRoute: "/services/custom-platforms",
    ctaLabel: "Launch Live GIS Platform",
  },
  {
    id: "ai-decision-confidence-governance",
    title: "AI Decision Confidence & Governance Ladder",
    subtitle: "Enterprise AI Accountability & A–Z AI Dictionary SaaS",
    category: "SaaS & Platforms",
    statusBadge: "Live Governance SaaS",
    icon: IconGovernanceShield,
    summary:
      "Human-led decision governance and enterprise AI literacy platform engineered to prevent silent delegation and produce defensible compliance evidence.",
    capabilities: [
      "AI Governance Ladder risk classification aligned with EU AI Act & Kenya DPA 2019",
      "A–Z AI Dictionary with white-label team licensing & semantic policy search",
      "Immutable human-in-the-loop sign-off trails for regulated enterprise decisions",
    ],
    techStack: ["React + TypeScript", "Gemini Enterprise API", "EU AI Act / Kenya DPA Matrix"],
    impactMetric: "Defensible executive accountability across AI workflows",
    liveUrl: "https://governance.julishasolutions.com/",
    internalRoute: "/ai-ethics",
    ctaLabel: "Launch Governance Ladder",
  },
  {
    id: "brandwise-ai",
    title: "BrandWise AI Strategy & Scope Engine",
    subtitle: "Interactive B2B Strategy Visualizer & Scope Estimator",
    category: "SaaS & Platforms",
    statusBadge: "Live Native Platform",
    icon: IconScopeDial,
    summary:
      "Bridges the gap between disconnected AI experiments and board-ready AI strategy with instant USD/KES scope sizing and specialized growth companions.",
    capabilities: [
      "2-Step interactive USD/KES investment ballpark calculator & track matcher",
      "Automated 700-word AI & brand roadmap generation with DualView IPI isolation",
      "4 specialized executive companions (Product-Market Fit, Strategy, Marketing, Team)",
    ],
    techStack: ["React 18", "Supabase Edge Functions", "DualView Security", "IntaSend Checkout"],
    impactMetric: "60-second executive scope & ROI blueprinting",
    internalRoute: "/service-recommendations",
    ctaLabel: "Launch BrandWise Engine",
  },
  {
    id: "graduation-portals",
    title: "Schools & University Graduation Portals",
    subtitle: "Institutional Convocation Hubs & AI Student Concierges",
    category: "Enterprise & Institutional",
    statusBadge: "Live Institutional Portal",
    icon: IconAcademicCrest,
    summary:
      "Official high-concurrency academic informational portal for graduation ceremonies with automated student and parent guidance.",
    capabilities: [
      "Real-time senate & administrative notices, searchable graduation lists & clearance downloads",
      "Embedded conversational AI student & parent concierge for convocation logistics",
      "Mobile-first low-bandwidth optimization for thousands of concurrent graduands and guests",
    ],
    techStack: ["React + Vite", "Conversational AI Concierge", "Document Workflow Engine"],
    impactMetric: "90% autonomous resolution of graduand inquiries",
    internalRoute: "/services/conversational-ai",
    ctaLabel: "Explore Institutional AI",
  },
  {
    id: "jvs-acquisition-platform",
    title: "JVS Acquisition Platform",
    subtitle: "Enterprise B2B Deal Flow & Client Acquisition Engine",
    category: "Enterprise & Institutional",
    statusBadge: "Live Enterprise System · JVS LLC",
    icon: IconDealPipeline,
    summary:
      "Custom enterprise acquisition and deal-pipeline intelligence platform built for JVS LLC, automating prospect qualification and executive outreach.",
    capabilities: [
      "Server-side AI prospect scoring, enrichment & automated qualification workflows",
      "Real-time deal velocity telemetry and multi-stage conversion tracking",
      "LinkedIn Service Optimizer integration for executive authority positioning",
    ],
    techStack: ["TypeScript", "Server-Side Gemini API", "Automated Pipeline Telemetry"],
    impactMetric: "3x qualified B2B pipeline velocity",
    liveUrl: "https://jvsacquisitionplatform.netlify.app/",
    internalRoute: "/services/smart-agents",
    ctaLabel: "Explore Live Platform",
  },
  {
    id: "events-and-festivals",
    title: "Events & Festivals",
    subtitle: "Summit Hubs, Community Festivals & Delegate AI Concierges",
    category: "Enterprise & Institutional",
    statusBadge: "Live Ecosystem Platform",
    icon: IconAutonomousNodes,
    summary:
      "High-conversion digital flagships for summits, corporate events, and community festivals—connecting attendees, speakers, and sponsors with an embedded AI event concierge.",
    capabilities: [
      "Dynamic event schedules, speaker showcases, inter-court leaderboards & matchmaking flows",
      "Embedded 24/7 conversational AI assistant for attendees, delegates & exhibitors",
      "Mobile-responsive sponsor attribution, live sheet sync & ticket conversion funnels",
    ],
    techStack: ["React + Tailwind", "Conversational AI", "Event Conversion Architecture"],
    impactMetric: "24/7 automated attendee & sponsor onboarding",
    internalRoute: "/services/web-development",
    ctaLabel: "Explore Web Engineering",
  },
  {
    id: "luxury-hospitality-ai-concierge",
    title: "Luxury Hospitality & AI Guest Concierge Intelligence",
    subtitle: "Sensory Menus, Culinary Pairing & VIP Guest Concierge Systems",
    category: "Hospitality & Impact",
    statusBadge: "Live Hospitality Platforms",
    icon: IconHospitalityVessel,
    summary:
      "Immersive digital hospitality platforms blending interactive sensory menus, curated beverage and culinary pairings, and real-time AI guest concierge intelligence.",
    capabilities: [
      "Interactive sensory food & cocktail menus with curated audio, tasting & dietary pairing",
      "AI-powered hospitality concierge for menu recommendations, allergens, bookings & VIP service",
      "Luxury glassmorphic mobile interface tailored for on-premise QR & concierge guests",
    ],
    techStack: ["Interactive UI", "Server-Side Gemini Concierge", "Hospitality Intelligence"],
    impactMetric: "Elevated guest dwell time & premium order value",
    internalRoute: "/services/brand-management",
    ctaLabel: "Explore Brand & Experience",
  },
  {
    id: "jiwe-kwa-jiwe-foundation",
    title: "Jiwe Kwa Jiwe & Abba's Heart Systems",
    subtitle: "Transparent Philanthropy & Community Registration Platforms",
    category: "Hospitality & Impact",
    statusBadge: "Live Social Impact Platforms",
    icon: IconBrandCrest,
    summary:
      "Transparent brick-by-brick fundraising platform for the Gladys Erude Foundation alongside automated family check-in systems for community institutions.",
    capabilities: [
      "Real-time brick-by-brick donation telemetry with corporate matching multipliers",
      "Geolocation-enabled run-to-earn community participation mechanics",
      "Automated Karibu Table check-in, consent & emergency registration workflows",
    ],
    techStack: ["Geolocation API", "Real-Time Impact Ledger", "Apps Script Automation"],
    impactMetric: "100% transparent donor & community impact tracking",
    internalRoute: "/contact",
    ctaLabel: "Partner With Julisha",
  },
];

export type CaseStudyIndustry =
  | "All Industries"
  | "Retail, PropTech & FinTech"
  | "AI Governance & Enterprise Advisory"
  | "Education & Graduation Portals"
  | "Luxury Hospitality & AI Concierge"
  | "Events, Civic & Climate Impact"
  | "Consumer Brands & Beauty R&D";

export interface DeployedCaseStudy {
  id: string;
  title: string;
  industry: Exclude<CaseStudyIndustry, "All Industries">;
  spaceTag: string;
  status: string;
  isUnderConstruction?: boolean;
  icon: React.FC<JulishaIconProps>;
  url: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  description: string;
  highlights: string[];
}

export const deployedCaseStudies: DeployedCaseStudy[] = [
  {
    id: "jure-pos",
    title: "JURE POS (Unified Retail Engine)",
    industry: "Retail, PropTech & FinTech",
    spaceTag: "Retail Commerce & FinTech",
    status: "Live Production",
    icon: IconPlatformCore,
    url: "https://www.jurepos.com/",
    description:
      "Offline-first, M-Pesa-native Point-of-Sale and Retail Operating System engineered for supermarkets, restaurants, pharmacies, and multi-branch retailers—featuring IndexedDB offline checkout, Daraja STK Push reconciliation, cashier PIN hot-swap, and bilingual EN/SW workflows.",
    highlights: ["Offline-first PWA checkout", "M-Pesa STK & credit ledger", "Multi-branch inventory sync"],
  },
  {
    id: "ukulima-gardens",
    title: "Ukulima Gardens Spatial GIS Platform",
    industry: "Retail, PropTech & FinTech",
    spaceTag: "PropTech & Cadastral GIS",
    status: "Live Production",
    icon: IconSpatialMap,
    url: "https://ukulimagardens.netlify.app/",
    description:
      "Interactive spatial real estate and land syndication platform combining 19-point GCP-rectified parcel boundaries, Arc 1960 / UTM survey beacons with mobile GPS walk-to-peg navigation, 3D parcel flyovers, and real-time plot availability.",
    highlights: ["GPS walk-to-peg beacons", "19-point GCP parcel GIS", "Interactive masterplan lookup"],
  },
  {
    id: "julisha-ai-governance",
    title: "Julisha AI Governance — The AI Intelligence Engine",
    industry: "AI Governance & Enterprise Advisory",
    spaceTag: "Enterprise AI Governance",
    status: "Live SaaS",
    icon: IconGovernanceShield,
    url: "https://julishaaigovernance.netlify.app/",
    secondaryUrl: "https://governance.julishasolutions.com/",
    secondaryLabel: "AI Governance Ladder",
    description:
      "Standardized enterprise AI literacy, automated governance frameworks, semantic policy search, and strategic risk auditing aligned with the EU AI Act, ISO/IEC 42001, and Kenya Data Protection Act for global executive leadership.",
    highlights: ["Automated governance frameworks", "Standardized AI literacy", "Strategic enterprise risk auditing"],
  },
  {
    id: "web3clubs-intelligence-portal",
    title: "Web3Clubs × Homeboyz Venture Intelligence Portal",
    industry: "AI Governance & Enterprise Advisory",
    spaceTag: "Venture & Ecosystem Intelligence",
    status: "Live Executive Portal",
    icon: IconAutonomousNodes,
    url: "https://web3clubsintelligenceportal.netlify.app/",
    description:
      "Evidence-grounded venture intelligence platform designed for Myke Rabar and the Homeboyz Entertainment PLC leadership team to explore 65 early-stage venture records across DeFi, AI, and IoT, interrogate verified claims conversationally, and invite builder submissions.",
    highlights: ["65 verified venture dossiers", "Evidence-grounded AI interrogation", "Live builder submission intake"],
  },
  {
    id: "jvs-acquisition-platform",
    title: "JVS Acquisition Platform",
    industry: "AI Governance & Enterprise Advisory",
    spaceTag: "B2B Deal Flow & Remote BPO",
    status: "Live Enterprise System",
    icon: IconDealPipeline,
    url: "https://jvsacquisitionplatform.netlify.app/",
    description:
      "Enterprise client acquisition, remote BPO workforce onboarding, and partner deal-flow platform built for JVS LLC—featuring AI-assisted prospect qualification, automated multi-party revenue-split modeling, and SOP governance.",
    highlights: ["Automated partner acquisition", "Multi-tier revenue-split engine", "Server-side AI qualification"],
  },
  {
    id: "owe-consulting",
    title: "Owe Consulting Executive Platform",
    industry: "AI Governance & Enterprise Advisory",
    spaceTag: "Executive Portfolio & Advisory",
    status: "Live Executive Platform",
    icon: IconArchitectureCompass,
    url: "https://oweconsulting.netlify.app/",
    description:
      "High-authority executive portfolio and management consulting platform designed to showcase strategic leadership credentials, transformation engagements, and direct C-suite advisory booking workflows.",
    highlights: ["Executive authority positioning", "Advisory engagement showcase", "Conversion-focused consultation flow"],
  },
  {
    id: "mksu-11th-graduation",
    title: "Machakos University 11th Graduation Portal",
    industry: "Education & Graduation Portals",
    spaceTag: "Higher Education Convocation",
    status: "Live University Portal",
    icon: IconAcademicCrest,
    url: "https://mksu-11th-graduation.netlify.app/",
    description:
      "Official high-concurrency academic informational portal for Machakos University's 11th Graduation Ceremony—delivering senate notices, searchable graduation lists, active clearance downloads, campus documentary media, and a 24/7 AI concierge.",
    highlights: ["High-concurrency graduand search", "Official clearance & form hub", "24/7 AI convocation concierge"],
  },
  {
    id: "goodsteps-ceremony",
    title: "Good Steps Junior Academy Ceremony Platform",
    industry: "Education & Graduation Portals",
    spaceTag: "Primary Education & EdTech",
    status: "Live School Portal",
    icon: IconAcademicCrest,
    url: "https://goodsteps-ceremony.netlify.app/",
    description:
      "AI-powered primary school graduation and parent engagement platform featuring interactive ceremony schedules, learner milestone showcases, bilingual English/Kiswahili guidance, and real-time guest support.",
    highlights: ["AI parent & guest assistant", "Digital ceremony programme", "Mobile-first family access"],
  },
  {
    id: "fairmont-heritage-concierge",
    title: "Fairmont Heritage AI Hospitality & Menu Concierge",
    industry: "Luxury Hospitality & AI Concierge",
    spaceTag: "5-Star Hotel & Dining AI",
    status: "Live Hospitality AI",
    icon: IconHospitalityVessel,
    url: "https://fairmontheritageconcierge.netlify.app/",
    description:
      "AI-powered luxury hospitality and fine-dining menu concierge delivering personalized culinary recommendations, dietary and allergen intelligence, and seamless VIP guest service automation.",
    highlights: ["Cognitive menu & wine pairing", "Dietary & allergen intelligence", "VIP guest request routing"],
  },
  {
    id: "coffee-club-concierge-kenya",
    title: "The Coffee Club Concierge Kenya",
    industry: "Luxury Hospitality & AI Concierge",
    spaceTag: "Specialty Cafe & Menu AI",
    status: "Live Hospitality AI",
    icon: IconHospitalityVessel,
    url: "https://the-coffee-club-concierge-kenya.netlify.app/",
    description:
      "AI-powered café menu and guest concierge engineered with server-side Gemini pairing logic, interactive cart building, and real-time menu recommendations tailored to guest mood and taste.",
    highlights: ["AI coffee & food pairing", "Interactive smart menu cart", "Real-time guest concierge"],
  },
  {
    id: "house-of-asunta-menu",
    title: "House of Asunta — Afro-Soul Dining Sanctuary",
    industry: "Luxury Hospitality & AI Concierge",
    spaceTag: "Coastal Fine Dining",
    status: "Live Dining Experience",
    icon: IconHospitalityVessel,
    url: "https://houseofasuntamenu.netlify.app/",
    description:
      "Immersive digital culinary menu blending West African Afro-Soul gastronomy with coastal hospitality storytelling, dish provenance, and direct WhatsApp table reservation handoffs.",
    highlights: ["Sensory culinary storytelling", "QR mobile-first guest UX", "Direct reservation handoff"],
  },
  {
    id: "house-of-asunta-bar-menu",
    title: "House of Asunta — Afro-Soul Bar & Lounge",
    industry: "Luxury Hospitality & AI Concierge",
    spaceTag: "Craft Mixology & Lounge",
    status: "Live Lounge Experience",
    icon: IconHospitalityVessel,
    url: "https://houseofasuntabarmenu.netlify.app/",
    description:
      "Interactive craft cocktail and lounge experience pairing signature West African-inspired libations with curated Afrobeats sonic moods, tasting profiles, and VIP lounge rituals.",
    highlights: ["Afrobeats mood & drink pairing", "Tasting notes & sensory rituals", "Luxury dark-glass mobile UI"],
  },
  {
    id: "pine-city-festive-hub",
    title: "Pine City Estate Festive Hub",
    industry: "Events, Civic & Climate Impact",
    spaceTag: "Community Events & Phygital Hub",
    status: "Live Community Hub",
    icon: IconAutonomousNodes,
    url: "https://pinecityfestivehub.netlify.app/",
    description:
      "Interactive residential community festival hub for Pine City Estate (77+ homes, Athi River) featuring serverless Google Sheets inter-court leaderboards, sponsor directories, event scheduling, and a 2027 Scratch-a-Fact fundraiser.",
    highlights: ["Live cross-device sheet sync", "Inter-court live leaderboard", "Phygital fundraiser & sponsor hub"],
  },
  {
    id: "green-community-initiative",
    title: "Green Community Initiative (GCI) Kenya",
    industry: "Events, Civic & Climate Impact",
    spaceTag: "Climate Action & ESG Tech",
    status: "Live Climate Pilot",
    icon: IconEcoCanopy,
    url: "https://greencommunityke.netlify.app/",
    description:
      "Nairobi urban climate-action and community cleanup platform mobilizing volunteers with QR check-in passes, a purpose-driven Green Shop (40% community youth share), and audit-ready corporate ESG impact dashboards.",
    highlights: ["Volunteer QR pass & badges", "Audit-ready corporate ESG metrics", "Purpose-driven Green Shop"],
  },
  {
    id: "matende-27",
    title: "Matende 2027 Civic Campaign Platform",
    industry: "Events, Civic & Climate Impact",
    spaceTag: "Civic Campaign & Mobilization",
    status: "Live Campaign Build",
    icon: IconBrandCrest,
    url: "https://matende27.netlify.app/en",
    description:
      "Multilingual civic campaign, grassroots volunteer coordination, and constituency engagement web application engineered for high mobile accessibility, policy communication, and structured supporter mobilization.",
    highlights: ["Multilingual (/en & /sw) routing", "Grassroots volunteer intake", "Mobile-first civic engagement"],
  },
  {
    id: "melanin-and-me",
    title: "Melanin & Me — Beauty & Skincare Platform",
    industry: "Consumer Brands & Beauty R&D",
    spaceTag: "Dermocosmetics & Skincare",
    status: "Under Construction · R&D Preview",
    isUnderConstruction: true,
    icon: IconBotanicalPrism,
    url: "https://melaninandme.netlify.app/",
    description:
      "Personal beauty and evidence-led skincare platform formulated around melanin-rich skin barrier health—currently under active construction alongside GMP formulation due diligence and regulatory compliance engineering.",
    highlights: ["Melanin-rich barrier R&D", "Multi-market regulatory engine", "Active storefront build in progress"],
  },
];

