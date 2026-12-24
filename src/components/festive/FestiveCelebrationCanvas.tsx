import { useEffect, useRef, useState } from "react";
import { useFestiveTheme } from "@/context/festiveThemeContext";

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  color: string;
  alpha: number;
  decay: number;
  shape: "star" | "diamond" | "ribbon" | "spark";
}

const HOLIDAY_PALETTE = ["#FFD700", "#FFE66D", "#4285F4", "#34A853", "#FBBC05", "#EA4335"];
const NEW_YEAR_PALETTE = ["#FFD700", "#FFE66D", "#F8FAFC", "#FBBC05", "#4285F4"];
const MAX_BURST_MS = 2800;

function drawStar(ctx: CanvasRenderingContext2D, r: number) {
  const inner = r * 0.3;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(inner, -inner, r, 0);
  ctx.quadraticCurveTo(inner, inner, 0, r);
  ctx.quadraticCurveTo(-inner, inner, -r, 0);
  ctx.quadraticCurveTo(-inner, -inner, 0, -r);
  ctx.closePath();
  ctx.fill();
}

/**
 * On-demand Google Search-style geometric celebration burst.
 * Mounts `<canvas>` strictly during the ~2.6s animation and unmounts completely
 * when idle — zero persistent RAF loops and z-[45] (below ChatWidget & CookieConsent).
 */
export function FestiveCelebrationCanvas() {
  const { celebrationBurstId, isActive, phase, reducedMotion } = useFestiveTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeBurstId, setActiveBurstId] = useState<number>(0);

  useEffect(() => {
    if (celebrationBurstId > 0 && isActive && !reducedMotion) {
      setActiveBurstId(celebrationBurstId);
    } else if (!isActive || reducedMotion) {
      setActiveBurstId(0);
    }
  }, [celebrationBurstId, isActive, reducedMotion]);

  useEffect(() => {
    if (activeBurstId === 0 || !isActive || reducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setActiveBurstId(0);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = width * 0.5;
    const originY = Math.min(height * 0.28, 240);
    const palette = phase === "newyear" ? NEW_YEAR_PALETTE : HOLIDAY_PALETTE;
    const shapes: BurstParticle["shape"][] = ["star", "diamond", "ribbon", "spark"];

    const particles: BurstParticle[] = Array.from({ length: 56 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 56 + (Math.random() - 0.5) * 0.25;
      const speed = 2.6 + Math.random() * 6.8;
      return {
        x: originX + (Math.random() - 0.5) * 24,
        y: originY + (Math.random() - 0.5) * 16,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: 4 + Math.random() * 5,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.22,
        color: palette[idx % palette.length],
        alpha: 1,
        decay: 0.0085 + Math.random() * 0.0055,
        shape: shapes[idx % shapes.length],
      };
    });

    const startTime = performance.now();
    let rafId: number | null = null;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      let aliveCount = 0;
      for (const p of particles) {
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + 0.14;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.alpha = Math.max(0, p.alpha - p.decay);

        if (p.alpha <= 0.01) {
          continue;
        }
        aliveCount += 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.shape === "star") {
          drawStar(ctx, p.size * 1.1);
        } else if (p.shape === "diamond") {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.65, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.65, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === "ribbon") {
          ctx.fillRect(-p.size, -p.size * 0.3, p.size * 2, p.size * 0.6);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (aliveCount > 0 && elapsed < MAX_BURST_MS) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafId = null;
        setActiveBurstId(0);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [activeBurstId, isActive, phase, reducedMotion]);

  if (activeBurstId === 0 || !isActive || reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[45]"
    />
  );
}
