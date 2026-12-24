import { useEffect, useRef } from "react";
import { useFestiveTheme } from "@/context/festiveThemeContext";

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  kind: "mote" | "dot" | "star";
  phaseOffset: number;
}

const HOLIDAY_COLORS = ["#FFD700", "#FFE66D", "#4285F4", "#34A853", "#FBBC05", "#EA4335"];
const NEW_YEAR_COLORS = ["#FFD700", "#FFE66D", "#F8FAFC", "#FBBC05", "#4285F4"];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number
) {
  const inner = radius * 0.28;
  ctx.beginPath();
  ctx.moveTo(x, y - radius);
  ctx.quadraticCurveTo(x + inner, y - inner, x + radius, y);
  ctx.quadraticCurveTo(x + inner, y + inner, x, y + radius);
  ctx.quadraticCurveTo(x - inner, y + inner, x - radius, y);
  ctx.quadraticCurveTo(x - inner, y - inner, x, y - radius);
  ctx.closePath();
  ctx.fill();
}

/**
 * Lightweight ambient Hero particle backdrop (gold bokeh motes, starlight dots,
 * and 4-point geometric Google-inspired stars). Pauses automatically when offscreen,
 * tab-hidden, or under `prefers-reduced-motion: reduce`.
 */
export function FestiveHeroBackdrop() {
  const { isActive, phase, reducedMotion } = useFestiveTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isActive || reducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const palette = phase === "newyear" ? NEW_YEAR_COLORS : HOLIDAY_COLORS;
    let width = 0;
    let height = 0;
    let particles: AmbientParticle[] = [];
    let rafId: number | null = null;
    let isIntersecting = true;
    let isPageVisible = document.visibilityState === "visible";

    const createParticles = (targetWidth: number, targetHeight: number): AmbientParticle[] => {
      const count = targetWidth >= 768 ? 38 : 20;
      return Array.from({ length: count }, (_, idx) => {
        const roll = idx % 5;
        const kind: AmbientParticle["kind"] =
          roll === 0 ? "star" : roll <= 2 ? "mote" : "dot";
        const isGoldBias = idx % 2 === 0;
        const color = isGoldBias
          ? palette[0]
          : palette[(idx + 1) % palette.length];
        return {
          x: Math.random() * targetWidth,
          y: Math.random() * targetHeight,
          vx: (Math.random() - 0.5) * 0.22,
          vy: 0.14 + Math.random() * 0.32,
          size: kind === "star" ? 3.5 + Math.random() * 3.5 : kind === "mote" ? 2.6 + Math.random() * 3.2 : 1.1 + Math.random() * 1.4,
          alpha: 0.18 + Math.random() * 0.34,
          color,
          kind,
          phaseOffset: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const renderFrame = (timeMs: number) => {
      if (!isIntersecting || !isPageVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.0012;

      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phaseOffset) * 0.12;
        p.y += p.vy;

        if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) {
          p.x = width + 12;
        } else if (p.x > width + 12) {
          p.x = -12;
        }

        const twinkle = 0.72 + 0.28 * Math.sin(t * 2.1 + p.phaseOffset);
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;

        if (p.kind === "star") {
          drawFourPointStar(ctx, p.x, p.y, p.size);
        } else if (p.kind === "mote") {
          ctx.globalAlpha = p.alpha * twinkle * 0.35;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.9, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = p.alpha * twinkle;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.72, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === null && isIntersecting && isPageVisible && width > 0 && height > 0) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    startLoop();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        resize();
        startLoop();
      });
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isIntersecting = entries[0]?.isIntersecting ?? true;
          if (isIntersecting) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(canvas);
    }

    const handleVisibility = () => {
      isPageVisible = document.visibilityState === "visible";
      if (isPageVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      if (!resizeObserver) {
        window.removeEventListener("resize", resize);
      }
      intersectionObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isActive, phase, reducedMotion]);

  if (!isActive || reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full z-[15] pointer-events-none"
    />
  );
}
