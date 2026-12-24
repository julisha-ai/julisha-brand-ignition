import { useFestiveTheme } from "@/context/festiveThemeContext";

interface Point {
  x: number;
  y: number;
}

function quadBezier(p0: Point, p1: Point, p2: Point, t: number): Point {
  const inv = 1 - t;
  return {
    x: Number((inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x).toFixed(2)),
    y: Number((inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y).toFixed(2)),
  };
}

const BAY_COUNT = 8;
const TWINKLE_DURATIONS = [2.1, 2.8, 3.7] as const;

const HOLIDAY_COLORS = [
  "#FFD700", // Julisha Gold
  "#FFF2B2", // Champagne
  "#4285F4", // Google Sapphire
  "#34A853", // Google Emerald
  "#FBBC05", // Google Amber
  "#EA4335", // Google Ruby
];

const NEW_YEAR_COLORS = [
  "#FFD700", // Champagne Gold
  "#FFFFFF", // Starlight White
  "#FBBC05", // Warm Amber
  "#60A5FA", // Ice Sapphire
];

// Seam-continuous quadratic Bezier control points for each 300x84 architectural bay.
const PRIMARY_P0: Point = { x: 0, y: 3 };
const PRIMARY_P1: Point = { x: 150, y: 82 };
const PRIMARY_P2: Point = { x: 300, y: 3 };

const UPPER_LEFT_P0: Point = { x: 0, y: 3 };
const UPPER_LEFT_P1: Point = { x: 75, y: 40 };
const UPPER_LEFT_P2: Point = { x: 150, y: 14 };

const UPPER_RIGHT_P0: Point = { x: 150, y: 14 };
const UPPER_RIGHT_P1: Point = { x: 225, y: 40 };
const UPPER_RIGHT_P2: Point = { x: 300, y: 3 };

const PRIMARY_SWAG_PATH = "M 0 3 Q 150 82 300 3";
const UPPER_SWAG_PATH = "M 0 3 Q 75 40 150 14 Q 225 40 300 3";

const PRIMARY_BULB_TS = [0.08, 0.18, 0.28, 0.39, 0.5, 0.61, 0.72, 0.82, 0.92];
const PRIMARY_BULBS = PRIMARY_BULB_TS.map((t, idx) => ({
  idx,
  ...quadBezier(PRIMARY_P0, PRIMARY_P1, PRIMARY_P2, t),
}));

const UPPER_FAIRY_LIGHTS = [
  ...[0.22, 0.48, 0.74, 0.94].map((t) =>
    quadBezier(UPPER_LEFT_P0, UPPER_LEFT_P1, UPPER_LEFT_P2, t)
  ),
  ...[0.06, 0.26, 0.52, 0.78].map((t) =>
    quadBezier(UPPER_RIGHT_P0, UPPER_RIGHT_P1, UPPER_RIGHT_P2, t)
  ),
].map((pt, idx) => ({ idx, ...pt }));

const LEFT_DROP_ANCHOR = quadBezier(PRIMARY_P0, PRIMARY_P1, PRIMARY_P2, 0.22);
const UPPER_TASSEL_ANCHOR = quadBezier(UPPER_LEFT_P0, UPPER_LEFT_P1, UPPER_LEFT_P2, 0.5);
const CENTER_DROP_ANCHOR = quadBezier(PRIMARY_P0, PRIMARY_P1, PRIMARY_P2, 0.5);
const RIGHT_DROP_ANCHOR = quadBezier(PRIMARY_P0, PRIMARY_P1, PRIMARY_P2, 0.78);

const STAR_FOUR_POINT = (r: number, innerRatio = 0.26) => {
  const k = Number((r * innerRatio).toFixed(2));
  return `M 0 ${-r} Q ${k} ${-k} ${r} 0 Q ${k} ${k} 0 ${r} Q ${-k} ${k} ${-r} 0 Q ${-k} ${-k} 0 ${-r} Z`;
};

const TEARDROP_BODY =
  "M 0 1.4 C 2.7 3.6 3.1 6.4 0 9.1 C -3.1 6.4 -2.7 3.6 0 1.4 Z";

const DIAMOND_CRYSTAL = (rx: number, ry: number) =>
  `M 0 ${-ry} L ${rx} 0 L 0 ${ry} L ${-rx} 0 Z`;

function getTwinkleStyle(bayIdx: number, itemIdx: number, reducedMotion: boolean) {
  if (reducedMotion) {
    return undefined;
  }
  const duration = TWINKLE_DURATIONS[(bayIdx + itemIdx) % TWINKLE_DURATIONS.length];
  const delay = Number((((bayIdx * 1.37 + itemIdx * 0.43) % duration)).toFixed(2));
  return {
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
  };
}

function getGlintStyle(bayIdx: number, itemIdx: number, reducedMotion: boolean) {
  if (reducedMotion) {
    return undefined;
  }
  const duration = TWINKLE_DURATIONS[(bayIdx * 2 + itemIdx + 1) % TWINKLE_DURATIONS.length] + 0.6;
  const delay = Number((((bayIdx * 1.19 + itemIdx * 0.71) % duration)).toFixed(2));
  return {
    animationDuration: `${duration.toFixed(1)}s`,
    animationDelay: `${delay}s`,
  };
}

function getSwayStyle(bayIdx: number, itemIdx: number, reducedMotion: boolean) {
  if (reducedMotion) {
    return undefined;
  }
  const duration = (5.4 + ((bayIdx + itemIdx) % 3) * 0.85).toFixed(2);
  const delay = (((bayIdx * 0.93 + itemIdx * 1.11) % 4.2)).toFixed(2);
  return {
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
  };
}

/**
 * Compact 4-point Gemini/Google-inspired geometric starlight accent beside the header logo.
 * Adds zero layout height and renders nothing when inactive.
 */
export function FestiveLogoAccent() {
  const { isActive, reducedMotion } = useFestiveTheme();

  if (!isActive) {
    return null;
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -top-1 -right-2.5 w-3.5 h-3.5 text-[#FFD700] drop-shadow-[0_0_6px_rgba(255,215,0,0.65)] ${
        reducedMotion ? "" : "festive-star-accent"
      }`}
    >
      <path
        d="M12 1.5C12.9 7.3 16.7 11.1 22.5 12C16.7 12.9 12.9 16.7 12 22.5C11.1 16.7 7.3 12.9 1.5 12C7.3 11.1 11.1 7.3 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Architectural mall-style draped festive light canopy suspended below `<header>`.
 * Uses 8 seamless fixed-aspect-ratio (300x84) bays tiled edge-to-edge so bulbs,
 * fairy lights, and crystal star pendants remain crisp and undistorted on every screen width.
 * Strictly `pointer-events-none`, zero header height impact, and z-30 (below Radix z-50 menus).
 */
export function FestiveHeaderGarland() {
  const { isActive, phase, reducedMotion } = useFestiveTheme();

  if (!isActive) {
    return null;
  }

  const palette = phase === "newyear" ? NEW_YEAR_COLORS : HOLIDAY_COLORS;
  const goldAccent = phase === "newyear" ? "#FFF2B2" : "#FFD700";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full h-[66px] md:h-[92px] overflow-hidden z-30 select-none"
    >
      <div className="festive-prismatic-line" />
      <div className="w-full flex flex-nowrap justify-center overflow-hidden">
        {Array.from({ length: BAY_COUNT }, (_, bayIdx) => {
          const seamColor = palette[(bayIdx * 2) % palette.length];
          const leftDropColor = palette[(bayIdx * 3 + 1) % palette.length];
          const rightDropColor = palette[(bayIdx * 3 + 4) % palette.length];
          const centerStarColor = phase === "newyear" ? "#FFD700" : palette[(bayIdx * 2) % 2 === 0 ? 0 : 2];

          return (
            <svg
              key={`bay-${bayIdx}`}
              viewBox="0 0 300 84"
              className="shrink-0 w-[220px] h-[58px] md:w-[300px] md:h-[84px] block overflow-visible"
            >
              {/* Soft metallic drop-shadow wire backing for depth over dark/light pages */}
              <path
                d={PRIMARY_SWAG_PATH}
                fill="none"
                stroke="rgba(2, 6, 23, 0.55)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d={UPPER_SWAG_PATH}
                fill="none"
                stroke="rgba(2, 6, 23, 0.42)"
                strokeWidth="1.9"
                strokeLinecap="round"
              />

              {/* Primary Grand Catenary Wire */}
              <path
                d={PRIMARY_SWAG_PATH}
                fill="none"
                stroke="rgba(255, 215, 0, 0.42)"
                strokeWidth="1.35"
                strokeLinecap="round"
              />

              {/* Upper Double-Scallop Secondary Wire */}
              <path
                d={UPPER_SWAG_PATH}
                fill="none"
                stroke="rgba(255, 242, 178, 0.34)"
                strokeWidth="0.95"
                strokeLinecap="round"
              />

              {/* 1. Seam Rosette & Mini Vertical Crystal Drop (x=0 only to stitch seamlessly) */}
              <g transform="translate(0, 3)">
                <g
                  className={reducedMotion ? undefined : "festive-pendant"}
                  style={getSwayStyle(bayIdx, 0, reducedMotion)}
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="27"
                    stroke="rgba(255, 215, 0, 0.45)"
                    strokeWidth="0.8"
                  />
                  <g transform="translate(0, 27)">
                    <g
                      className={reducedMotion ? undefined : "festive-bulb"}
                      style={getTwinkleStyle(bayIdx, 19, reducedMotion)}
                    >
                      <circle r="5.5" fill={seamColor} fillOpacity="0.2" />
                      <path
                        d={DIAMOND_CRYSTAL(2.4, 3.8)}
                        fill={seamColor}
                        stroke="rgba(255, 255, 255, 0.65)"
                        strokeWidth="0.4"
                      />
                      <circle r="0.95" fill="#FFFFFF" fillOpacity="0.9" />
                    </g>
                  </g>
                </g>

                {/* Pin Rosette Knot */}
                <circle r="4.8" fill={goldAccent} fillOpacity="0.2" />
                <path
                  d={STAR_FOUR_POINT(4.1, 0.32)}
                  fill={goldAccent}
                  className={reducedMotion ? undefined : "festive-glint"}
                  style={getGlintStyle(bayIdx, 20, reducedMotion)}
                />
                <circle r="1.45" fill="#FFFFFF" fillOpacity="0.92" />
              </g>

              {/* 2. Left-Quarter Curtain Drop (t=0.22 -> x=66, y=30.11 -> y=58) */}
              <g transform={`translate(${LEFT_DROP_ANCHOR.x}, ${LEFT_DROP_ANCHOR.y})`}>
                <g
                  className={reducedMotion ? undefined : "festive-pendant"}
                  style={getSwayStyle(bayIdx, 1, reducedMotion)}
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2={58 - LEFT_DROP_ANCHOR.y}
                    stroke="rgba(255, 215, 0, 0.42)"
                    strokeWidth="0.75"
                  />
                  <g transform={`translate(0, ${((58 - LEFT_DROP_ANCHOR.y) * 0.48).toFixed(2)})`}>
                    <circle
                      r="2.8"
                      fill={goldAccent}
                      fillOpacity="0.28"
                      className={reducedMotion ? undefined : "festive-fairy"}
                      style={getTwinkleStyle(bayIdx, 21, reducedMotion)}
                    />
                    <circle r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
                  </g>
                  <g transform={`translate(0, ${(58 - LEFT_DROP_ANCHOR.y).toFixed(2)})`}>
                    <g
                      className={reducedMotion ? undefined : "festive-bulb"}
                      style={getTwinkleStyle(bayIdx, 22, reducedMotion)}
                    >
                      <circle r="6.8" fill={leftDropColor} fillOpacity="0.18" />
                      <circle r="4.1" fill={leftDropColor} fillOpacity="0.32" />
                      <path
                        d="M 0 -3.2 C 2.6 -0.4 3.2 2.2 0 4.6 C -3.2 2.2 -2.6 -0.4 0 -3.2 Z"
                        fill={leftDropColor}
                        stroke="rgba(255, 255, 255, 0.65)"
                        strokeWidth="0.35"
                      />
                      <circle cy="0.8" r="0.95" fill="#FFFFFF" fillOpacity="0.95" />
                    </g>
                    <path
                      d={STAR_FOUR_POINT(4.5, 0.18)}
                      fill="#FFFFFF"
                      className={reducedMotion ? undefined : "festive-glint"}
                      style={getGlintStyle(bayIdx, 23, reducedMotion)}
                    />
                  </g>
                </g>
              </g>

              {/* 3. Upper-Left Arch Mini Tassel (x=75, y=24.25 -> y=39) */}
              <g transform={`translate(${UPPER_TASSEL_ANCHOR.x}, ${UPPER_TASSEL_ANCHOR.y})`}>
                <g
                  className={reducedMotion ? undefined : "festive-pendant"}
                  style={getSwayStyle(bayIdx, 2, reducedMotion)}
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2={39 - UPPER_TASSEL_ANCHOR.y}
                    stroke="rgba(255, 242, 178, 0.4)"
                    strokeWidth="0.7"
                  />
                  <g transform={`translate(0, ${(39 - UPPER_TASSEL_ANCHOR.y).toFixed(2)})`}>
                    <g
                      className={reducedMotion ? undefined : "festive-fairy"}
                      style={getTwinkleStyle(bayIdx, 24, reducedMotion)}
                    >
                      <circle r="4.2" fill={goldAccent} fillOpacity="0.28" />
                      <circle r="1.75" fill="#FFF2B2" />
                      <circle r="0.75" fill="#FFFFFF" />
                    </g>
                  </g>
                </g>
              </g>

              {/* 4. Centerpiece Grand Crystal Star Pendant (t=0.5 -> x=150, y=42.5 -> y=74) */}
              <g transform={`translate(${CENTER_DROP_ANCHOR.x}, ${CENTER_DROP_ANCHOR.y})`}>
                <g
                  className={reducedMotion ? undefined : "festive-pendant"}
                  style={getSwayStyle(bayIdx, 3, reducedMotion)}
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2={74 - CENTER_DROP_ANCHOR.y}
                    stroke="rgba(255, 215, 0, 0.56)"
                    strokeWidth="0.9"
                  />
                  {[10.5, 21].map((offsetY, beadIdx) => (
                    <g key={`bead-${beadIdx}`} transform={`translate(0, ${offsetY})`}>
                      <g
                        className={reducedMotion ? undefined : "festive-fairy"}
                        style={getTwinkleStyle(bayIdx, 25 + beadIdx, reducedMotion)}
                      >
                        <circle r="3.4" fill={goldAccent} fillOpacity="0.3" />
                        <circle r="1.25" fill="#FFF2B2" />
                        <circle r="0.6" fill="#FFFFFF" />
                      </g>
                    </g>
                  ))}
                  <g transform={`translate(0, ${(74 - CENTER_DROP_ANCHOR.y).toFixed(2)})`}>
                    <g
                      className={reducedMotion ? undefined : "festive-bulb"}
                      style={getTwinkleStyle(bayIdx, 27, reducedMotion)}
                    >
                      <circle r="10" fill={centerStarColor} fillOpacity="0.16" />
                      <circle r="6.6" fill={centerStarColor} fillOpacity="0.28" />
                      <path
                        d={STAR_FOUR_POINT(6.4, 0.28)}
                        fill={centerStarColor}
                        stroke="rgba(255, 255, 255, 0.72)"
                        strokeWidth="0.45"
                      />
                      <path d={STAR_FOUR_POINT(2.8, 0.34)} fill="#FFFFFF" fillOpacity="0.92" />
                    </g>
                    <path
                      d={STAR_FOUR_POINT(8.2, 0.14)}
                      fill="#FFFFFF"
                      className={reducedMotion ? undefined : "festive-glint"}
                      style={getGlintStyle(bayIdx, 28, reducedMotion)}
                    />
                  </g>
                </g>
              </g>

              {/* 5. Right-Quarter Curtain Drop (t=0.78 -> x=234, y=30.11 -> y=61) */}
              <g transform={`translate(${RIGHT_DROP_ANCHOR.x}, ${RIGHT_DROP_ANCHOR.y})`}>
                <g
                  className={reducedMotion ? undefined : "festive-pendant"}
                  style={getSwayStyle(bayIdx, 4, reducedMotion)}
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2={61 - RIGHT_DROP_ANCHOR.y}
                    stroke="rgba(255, 215, 0, 0.42)"
                    strokeWidth="0.75"
                  />
                  <g transform={`translate(0, ${((61 - RIGHT_DROP_ANCHOR.y) * 0.46).toFixed(2)})`}>
                    <circle
                      r="2.8"
                      fill={goldAccent}
                      fillOpacity="0.28"
                      className={reducedMotion ? undefined : "festive-fairy"}
                      style={getTwinkleStyle(bayIdx, 29, reducedMotion)}
                    />
                    <circle r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
                  </g>
                  <g transform={`translate(0, ${(61 - RIGHT_DROP_ANCHOR.y).toFixed(2)})`}>
                    <g
                      className={reducedMotion ? undefined : "festive-bulb"}
                      style={getTwinkleStyle(bayIdx, 30, reducedMotion)}
                    >
                      <circle r="6.8" fill={rightDropColor} fillOpacity="0.18" />
                      <circle r="4.1" fill={rightDropColor} fillOpacity="0.32" />
                      <path
                        d={DIAMOND_CRYSTAL(3.1, 4.7)}
                        fill={rightDropColor}
                        stroke="rgba(255, 255, 255, 0.65)"
                        strokeWidth="0.35"
                      />
                      <circle r="0.95" fill="#FFFFFF" fillOpacity="0.95" />
                    </g>
                    <path
                      d={STAR_FOUR_POINT(4.6, 0.18)}
                      fill="#FFFFFF"
                      className={reducedMotion ? undefined : "festive-glint"}
                      style={getGlintStyle(bayIdx, 31, reducedMotion)}
                    />
                  </g>
                </g>
              </g>

              {/* 8 Upper Double-Scallop Fairy Micro-Lights */}
              {UPPER_FAIRY_LIGHTS.map((light) => {
                const fairyColor =
                  light.idx % 2 === 0 ? "#FFF2B2" : phase === "newyear" ? "#FFFFFF" : "#FFD700";
                return (
                  <g key={`fairy-${light.idx}`} transform={`translate(${light.x}, ${light.y})`}>
                    <g
                      className={reducedMotion ? undefined : "festive-fairy"}
                      style={getTwinkleStyle(bayIdx, 10 + light.idx, reducedMotion)}
                    >
                      <circle r="4.6" fill={fairyColor} fillOpacity="0.24" />
                      <circle r="1.55" fill={fairyColor} />
                      <circle r="0.7" fill="#FFFFFF" fillOpacity="0.96" />
                    </g>
                  </g>
                );
              })}

              {/* 9 Primary Catenary Faceted Socketed Bulbs */}
              {PRIMARY_BULBS.map((bulb) => {
                const color = palette[(bayIdx + bulb.idx) % palette.length];
                return (
                  <g key={`bulb-${bulb.idx}`} transform={`translate(${bulb.x}, ${bulb.y})`}>
                    {/* Metallic socket cap seated flush on cable */}
                    <rect
                      x="-2.1"
                      y="-1.3"
                      width="4.2"
                      height="2.9"
                      rx="0.8"
                      fill="#475569"
                      stroke="#B45309"
                      strokeWidth="0.45"
                    />
                    <g
                      className={reducedMotion ? undefined : "festive-bulb"}
                      style={getTwinkleStyle(bayIdx, bulb.idx, reducedMotion)}
                    >
                      {/* Dual-ring volumetric glow halo (pure circles, zero SVG blur thrash) */}
                      <circle cy="4.8" r="9.5" fill={color} fillOpacity="0.14" />
                      <circle cy="4.8" r="5.8" fill={color} fillOpacity="0.28" />
                      {/* Sleek teardrop glass body */}
                      <path
                        d={TEARDROP_BODY}
                        fill={color}
                        stroke="rgba(255, 255, 255, 0.55)"
                        strokeWidth="0.35"
                      />
                      {/* Bright white-hot filament core */}
                      <circle cy="5.1" r="1.05" fill="#FFFFFF" fillOpacity="0.92" />
                    </g>
                    {/* Specular 4-point cross-glint */}
                    <g transform="translate(0, 5.1)">
                      <path
                        d={STAR_FOUR_POINT(4.4, 0.16)}
                        fill="#FFFFFF"
                        className={reducedMotion ? undefined : "festive-glint"}
                        style={getGlintStyle(bayIdx, bulb.idx, reducedMotion)}
                      />
                    </g>
                  </g>
                );
              })}
            </svg>
          );
        })}
      </div>
    </div>
  );
}
