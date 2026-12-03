import * as React from "react";

export type JulishaIconProps = React.SVGProps<SVGSVGElement>;

/**
 * Bespoke Multi-Layered Architectural & Geometric SVG Icon Suite for Julisha Solutions.
 * Replaces generic AI-cliche icons (Sparkles, Zap, Lightbulb, Brain, Star) with
 * dual-tone precision isometric and vector glyphs.
 */

/** 1. Autonomous Nodes (Smart Agents & Workflow Orchestration) */
export const IconAutonomousNodes: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <polygon
      points="12 2.5 20.2 7.25 20.2 16.75 12 21.5 3.8 16.75 3.8 7.25"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M12 2.5V12M12 12L20.2 7.25M12 12L3.8 7.25M12 12V21.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeOpacity="0.7"
    />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    <circle cx="12" cy="2.5" r="1.5" fill="currentColor" />
    <circle cx="20.2" cy="7.25" r="1.5" fill="currentColor" />
    <circle cx="3.8" cy="7.25" r="1.5" fill="currentColor" />
    <circle cx="20.2" cy="16.75" r="1.5" fill="currentColor" />
    <circle cx="3.8" cy="16.75" r="1.5" fill="currentColor" />
  </svg>
);

/** 2. Dialogue Matrix (Conversational AI & Omnichannel Intelligence) */
export const IconDialogueMatrix: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <rect
      x="2.5"
      y="3.5"
      width="14.5"
      height="11"
      rx="3"
      fill="currentColor"
      fillOpacity="0.15"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <path
      d="M8.5 14.5V17.5C8.5 19.1569 9.84315 20.5 11.5 20.5H16.5L20.5 22.5V12.5C20.5 10.8431 19.1569 9.5 17.5 9.5H17"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.5 9H6.51M9.75 7.25V10.75M13 8V10"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/** 3. Brand Crest (Executive Brand Management & Digital PR) */
export const IconBrandCrest: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <polygon
      points="12 2.25 19.5 8.5 12 21.75 4.5 8.5"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M4.5 8.5H19.5M12 2.25L8.75 8.5L12 21.75L15.25 8.5L12 2.25Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="8.5" r="1.7" fill="currentColor" />
  </svg>
);

/** 4. Architecture Compass (AI Consulting & 2-Week Discovery Sprints) */
export const IconArchitectureCompass: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <circle
      cx="12"
      cy="12"
      r="9.25"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <polygon
      points="16.2 7.8 13.8 13.8 7.8 16.2 10.2 10.2"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M12 2.75V4.75M12 19.25V21.25M2.75 12H4.75M19.25 12H21.25"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
);

/** 5. Quantum Stack (Web & Application Engineering) */
export const IconQuantumStack: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <rect
      x="2.75"
      y="3.5"
      width="18.5"
      height="17"
      rx="3"
      fill="currentColor"
      fillOpacity="0.13"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <path d="M2.75 8.5H21.25" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="5.75" cy="6" r="0.9" fill="currentColor" />
    <circle cx="8.5" cy="6" r="0.9" fill="currentColor" />
    <path
      d="M8.75 12.25L6.25 14.5L8.75 16.75M15.25 12.25L17.75 14.5L15.25 16.75M13 11.5L11 17.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** 6. Platform Core (Proprietary SaaS Platforms & JURE POS) */
export const IconPlatformCore: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path
      d="M12 2.75L20.5 7.25L12 11.75L3.5 7.25L12 2.75Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M3.5 12L12 16.5L20.5 12"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.5 16.75L12 21.25L20.5 16.75"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="7.25" r="1.4" fill="currentColor" />
  </svg>
);

/** 7. Governance Shield (AI Governance Ladder, DPA & Compliance) */
export const IconGovernanceShield: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path
      d="M12 2.5L19.5 5.75V11.75C19.5 16.65 16.25 20.65 12 21.75C7.75 20.65 4.5 16.65 4.5 11.75V5.75L12 2.5Z"
      fill="currentColor"
      fillOpacity="0.15"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M9 12.25L11.1 14.35L15.35 9.85"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** 8. Scope Dial (BrandWise Scope Estimator & Precision Telemetry) */
export const IconScopeDial: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path
      d="M4.2 17.5C3.28 15.9 2.75 14.02 2.75 12C2.75 6.89 6.89 2.75 12 2.75C17.11 2.75 21.25 6.89 21.25 12C21.25 14.02 20.72 15.9 19.8 17.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
    <circle
      cx="12"
      cy="13"
      r="3.25"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <path
      d="M14.2 10.8L17.5 7.5M6.5 17.5H17.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

/** 9. Spatial Map (Julisha Estates & Ukulima Gardens Cadastral GIS) */
export const IconSpatialMap: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <polygon
      points="3.5 6 9.25 3.75 14.75 6 20.5 3.75 20.5 18 14.75 20.25 9.25 18 3.5 20.25"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path d="M9.25 3.75V18M14.75 6V20.25" stroke="currentColor" strokeWidth="1.45" />
    <circle cx="14.75" cy="11.5" r="2" fill="currentColor" />
  </svg>
);

/** 10. Academic Crest (Schools & University Graduation Portals) */
export const IconAcademicCrest: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <polygon
      points="12 3.25 21.25 8 12 12.75 2.75 8"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M6.25 10.25V15.75C6.25 17.8 8.85 19.5 12 19.5C15.15 19.5 17.75 17.8 17.75 15.75V10.25M20.25 8.75V15.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

/** 11. Hospitality Vessel (Luxury Hospitality & AI Guest Concierge) */
export const IconHospitalityVessel: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path
      d="M5.5 4.5H18.5L16.8 11.8C16.3 14.1 14.3 15.75 12 15.75C9.7 15.75 7.7 14.1 7.2 11.8L5.5 4.5Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M12 15.75V20.5M8.25 20.5H15.75M9.5 8.25H14.5"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    />
  </svg>
);

/** 12. Verified Seal (Precision B2B Verification & Deliverables) */
export const IconVerifiedSeal: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <polygon
      points="12 2.25 14.9 4.4 18.5 4.2 19.8 7.6 22 10.5 20.3 13.7 20.8 17.3 17.6 19 15.2 21.75 12 20.3 8.8 21.75 6.4 19 3.2 17.3 3.7 13.7 2 10.5 4.2 7.6 5.5 4.2 9.1 4.4"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinejoin="round"
    />
    <path
      d="M8.8 12.2L11 14.4L15.4 9.8"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** 13. Deal Pipeline (JVS Acquisition Platform & Venture Ecosystem) */
export const IconDealPipeline: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <rect
      x="3"
      y="13.5"
      width="4.5"
      height="7"
      rx="1.2"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <rect
      x="9.75"
      y="9.5"
      width="4.5"
      height="11"
      rx="1.2"
      fill="currentColor"
      fillOpacity="0.24"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <rect
      x="16.5"
      y="4.5"
      width="4.5"
      height="16"
      rx="1.2"
      fill="currentColor"
      fillOpacity="0.32"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M4.5 9.5L10.5 5.5L15 3.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

/** 14. Eco Canopy (Climate Action, ESG & Green Community Tech) */
export const IconEcoCanopy: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path
      d="M19.5 4.5C12.2 4.5 6.2 8.2 5.2 15.2C5 16.6 5.4 18 6.4 19C7.4 19.6 8.8 19.8 10.2 19.6C17.2 18.6 20 12.6 19.5 4.5Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path
      d="M5.5 19.5L14.5 10.5M10.5 14.5H14.5M12.5 12.5V9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** 15. Botanical Prism (Dermocosmetics & Evidence-Led Skincare R&D) */
export const IconBotanicalPrism: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <path
      d="M12 2.75C12 2.75 18.5 9.5 18.5 14.25C18.5 17.98 15.59 21 12 21C8.41 21 5.5 17.98 5.5 14.25C5.5 9.5 12 2.75 12 2.75Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <polygon
      points="12 8.75 15.25 14 12 17.5 8.75 14"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

/** 16. Audit Radar (BrandWise Digital Home Snapshot Diagnostic) */
export const IconAuditRadar: React.FC<JulishaIconProps> = ({ className = "w-6 h-6", ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} {...props}>
    <circle
      cx="12"
      cy="12"
      r="9.25"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <circle
      cx="12"
      cy="12"
      r="5.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeDasharray="2.5 2.5"
      strokeOpacity="0.8"
    />
    <path
      d="M12 12L17.8 6.2M12 2.75V5.25M12 18.75V21.25M2.75 12H5.25M18.75 12H21.25"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="12" cy="12" r="2.1" fill="currentColor" />
  </svg>
);
