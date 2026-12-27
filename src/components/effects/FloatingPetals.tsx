"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SakuraPetal {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  tint: string;
}

const PETAL_TINTS = [
  "rgba(200, 50, 41, 0.24)",   // soft vermilion wash petal
  "rgba(229, 178, 172, 0.42)", // pale sakura blush
  "rgba(243, 235, 221, 0.55)", // ivory washi petal
];

function createPetal(width: number, height: number, scatter: boolean): SakuraPetal {
  return {
    x: scatter ? Math.random() * width : -30 - Math.random() * 60,
    y: scatter ? Math.random() * height : Math.random() * height * 0.72,
    size: 5 + Math.random() * 5,
    vx: 10 + Math.random() * 14,
    vy: 14 + Math.random() * 18,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 1.4,
    swayAmp: 8 + Math.random() * 14,
    swayFreq: 0.6 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.35 + Math.random() * 0.3,
    tint: PETAL_TINTS[Math.floor(Math.random() * PETAL_TINTS.length)],
  };
}

/**
 * Secondary sakura-style drifting petal layer at intentionally lower density
 * than GlobalLeafSystem. Single lightweight canvas paused when tab is hidden.
 */
export function FloatingPetals() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = w < 768 ? 5 : 9;
    const petals = Array.from({ length: count }, () => createPetal(w, h, true));

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        const sway = Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp;
        p.x += (p.vx + sway * 0.45) * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;

        if (p.y > h + 28 || p.x > w + 48) {
          petals[i] = createPetal(w, h, false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.tint;
        // Notched sakura petal geometry
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(
          p.size * 0.85,
          -p.size * 0.55,
          p.size * 0.8,
          p.size * 0.7,
          0,
          p.size * 0.9
        );
        ctx.bezierCurveTo(
          -p.size * 0.8,
          p.size * 0.7,
          -p.size * 0.85,
          -p.size * 0.55,
          0,
          -p.size
        );
        ctx.fill();
        ctx.restore();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[7]"
    />
  );
}
