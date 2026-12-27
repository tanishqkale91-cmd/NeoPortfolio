"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type LayerKind = "back" | "mid" | "front";
type ParticleKind = "petal" | "cluster" | "pollen";

interface SakuraParticle {
  layer: LayerKind;
  kind: ParticleKind;
  colorIdx: number;
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  flipPhase: number;
  flipSpeed: number;
  tiltPhase: number;
  tiltSpeed: number;
  opacity: number;
  scalePulse: number;
}

const SAKURA_COLORS = [
  "#F7DCE5", // Pale Sakura
  "#E8A0B5", // Cherry Blossom
  "#D77D9B", // Deep Sakura
  "#C76B8C", // Muted Rose
  "#C8B5E2", // Lavender Pink
  "#A88BC9", // Soft Violet
] as const;

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Draws a single curved, notched sakura petal onto an offscreen canvas ONCE
 * with subtle radial blush lighting, delicate center vein, and optional soft
 * depth-of-field blur halo (far cheaper than per-frame Canvas blur filters).
 */
function makePetalSprite(hex: string, blurred: boolean): HTMLCanvasElement {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  if (!ctx) return c;

  ctx.save();
  ctx.translate(s / 2, s / 2);

  if (blurred) {
    ctx.shadowColor = hex;
    ctx.shadowBlur = 9;
  }

  // Elongated, slightly curved sakura petal silhouette with authentic cleft tip
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.bezierCurveTo(-15, 10, -17, -12, -5.5, -21);
  ctx.lineTo(0, -13);
  ctx.lineTo(5.5, -21);
  ctx.bezierCurveTo(17, -12, 15, 10, 0, 20);
  ctx.closePath();

  const grad = ctx.createRadialGradient(-3, -6, 2, 0, 4, 24);
  grad.addColorStop(0, "rgba(255, 248, 251, 0.92)");
  grad.addColorStop(0.42, hex);
  grad.addColorStop(1, hex);
  ctx.fillStyle = grad;
  ctx.fill();

  if (!blurred) {
    ctx.strokeStyle = "rgba(48, 38, 48, 0.16)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Subtle mid-vein highlight for handcrafted illustration feel
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.quadraticCurveTo(1, 0, 0, -9);
    ctx.strokeStyle = "rgba(255, 250, 252, 0.55)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  ctx.restore();
  return c;
}

/**
 * Draws a five-petal cherry blossom flower cluster onto an offscreen canvas.
 */
function makeClusterSprite(hex: string): HTMLCanvasElement {
  const s = 96;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  if (!ctx) return c;

  ctx.save();
  ctx.translate(s / 2, s / 2);

  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 5);
    ctx.translate(0, -16);

    ctx.beginPath();
    ctx.moveTo(0, 13);
    ctx.bezierCurveTo(-11, 6, -12, -9, -4, -15);
    ctx.lineTo(0, -10);
    ctx.lineTo(4, -15);
    ctx.bezierCurveTo(12, -9, 11, 6, 0, 13);
    ctx.closePath();

    const grad = ctx.createRadialGradient(0, 4, 1, 0, -4, 18);
    grad.addColorStop(0, "rgba(255, 245, 249, 0.96)");
    grad.addColorStop(0.55, hex);
    grad.addColorStop(1, hex);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "rgba(48, 38, 48, 0.14)";
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }

  // Soft violet-gold stamen center dots
  ctx.fillStyle = "rgba(118, 84, 168, 0.58)";
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * 2 * i) / 6;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 5.2, Math.sin(a) * 5.2, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  return c;
}

/**
 * Draws a soft luminous pollen mote sprite (zero per-frame gradient allocs).
 */
function makePollenSprite(): HTMLCanvasElement {
  const s = 24;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  const g = ctx.createRadialGradient(12, 12, 1, 12, 12, 11);
  g.addColorStop(0, "rgba(247, 220, 229, 0.92)");
  g.addColorStop(0.45, "rgba(200, 181, 226, 0.42)");
  g.addColorStop(1, "rgba(200, 181, 226, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return c;
}

function createParticle(
  layer: LayerKind,
  kind: ParticleKind,
  width: number,
  height: number,
  scatter: boolean
): SakuraParticle {
  const colorIdx = Math.floor(Math.random() * SAKURA_COLORS.length);
  const edge = Math.random();

  let x = 0;
  let y = 0;
  if (scatter) {
    x = rand(-40, width + 40);
    y = rand(-40, height + 40);
  } else if (edge < 0.62) {
    x = rand(-60, width + 60);
    y = rand(-90, -24);
  } else if (edge < 0.84) {
    x = -64;
    y = rand(-20, height * 0.68);
  } else {
    x = width + 64;
    y = rand(-20, height * 0.55);
  }

  if (kind === "pollen") {
    return {
      layer: "back",
      kind,
      colorIdx,
      x,
      y,
      size: rand(5, 11),
      vx: rand(-6, 12),
      vy: rand(-9, 6),
      rot: 0,
      vRot: 0,
      swayAmp: rand(12, 26),
      swayFreq: rand(0.35, 0.75),
      swayPhase: rand(0, Math.PI * 2),
      flipPhase: rand(0, Math.PI * 2),
      flipSpeed: rand(0.5, 1.1),
      tiltPhase: 0,
      tiltSpeed: 0,
      opacity: rand(0.28, 0.58),
      scalePulse: rand(0.08, 0.2),
    };
  }

  if (kind === "cluster") {
    return {
      layer: "mid",
      kind,
      colorIdx: Math.random() < 0.7 ? Math.floor(Math.random() * 3) : 4,
      x,
      y,
      size: rand(24, 38),
      vx: rand(10, 26),
      vy: rand(18, 30),
      rot: rand(0, Math.PI * 2),
      vRot: rand(-0.6, 0.6),
      swayAmp: rand(18, 36),
      swayFreq: rand(0.45, 0.85),
      swayPhase: rand(0, Math.PI * 2),
      flipPhase: rand(0, Math.PI * 2),
      flipSpeed: rand(0.35, 0.7),
      tiltPhase: rand(0, Math.PI * 2),
      tiltSpeed: rand(0.4, 0.8),
      opacity: rand(0.52, 0.78),
      scalePulse: rand(0.03, 0.07),
    };
  }

  // Individual sakura petal tuned strictly per depth layer
  if (layer === "back") {
    return {
      layer,
      kind,
      colorIdx,
      x,
      y,
      size: rand(8, 13.5),
      vx: rand(6, 18),
      vy: rand(11, 22),
      rot: rand(0, Math.PI * 2),
      vRot: rand(-0.8, 0.8),
      swayAmp: rand(12, 26),
      swayFreq: rand(0.35, 0.8),
      swayPhase: rand(0, Math.PI * 2),
      flipPhase: rand(0, Math.PI * 2),
      flipSpeed: rand(0.55, 1.35),
      tiltPhase: rand(0, Math.PI * 2),
      tiltSpeed: rand(0.3, 0.75),
      opacity: rand(0.26, 0.44),
      scalePulse: rand(0.02, 0.06),
    };
  }

  if (layer === "mid") {
    return {
      layer,
      kind,
      colorIdx,
      x,
      y,
      size: rand(13.5, 22),
      vx: rand(12, 28),
      vy: rand(20, 36),
      rot: rand(0, Math.PI * 2),
      vRot: rand(-1.35, 1.35),
      swayAmp: rand(20, 42),
      swayFreq: rand(0.5, 1.05),
      swayPhase: rand(0, Math.PI * 2),
      flipPhase: rand(0, Math.PI * 2),
      flipSpeed: rand(0.9, 2.0),
      tiltPhase: rand(0, Math.PI * 2),
      tiltSpeed: rand(0.5, 1.2),
      opacity: rand(0.46, 0.74),
      scalePulse: rand(0.03, 0.07),
    };
  }

  // Layer 3 — Foreground macro depth-of-field petals
  return {
    layer: "front",
    kind,
    colorIdx: Math.random() < 0.72 ? Math.floor(Math.random() * 4) : 4 + (Math.random() < 0.5 ? 0 : 1),
    x,
    y,
    size: rand(25, 42),
    vx: rand(22, 44),
    vy: rand(34, 58),
    rot: rand(0, Math.PI * 2),
    vRot: rand(-1.85, 1.85),
    swayAmp: rand(28, 56),
    swayFreq: rand(0.55, 1.15),
    swayPhase: rand(0, Math.PI * 2),
    flipPhase: rand(0, Math.PI * 2),
    flipSpeed: rand(1.1, 2.4),
    tiltPhase: rand(0, Math.PI * 2),
    tiltSpeed: rand(0.65, 1.45),
    opacity: rand(0.32, 0.56),
    scalePulse: rand(0.04, 0.08),
  };
}

/**
 * Persistent 3-layer Japanese Sakura particle atmosphere spanning the entire
 * portfolio (Hero → About → Arsenal → Projects → Activity → Experience →
 * Contact → Footer).
 *
 * Uses pre-rendered offscreen Canvas sprites + 1 shared rAF loop across just
 * 2 fixed <canvas> layers for smooth 60 FPS even on modest laptops.
 */
export function GlobalLeafSystem({ active = true }: { active?: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    const wrap = wrapRef.current;
    if (!backCanvas || !frontCanvas) return;

    const backCtx = backCanvas.getContext("2d");
    const frontCtx = frontCanvas.getContext("2d");
    if (!backCtx || !frontCtx) return;

    // Pre-render offscreen gradient sprites once per session
    const backSprites = SAKURA_COLORS.map((hex) => makePetalSprite(hex, true));
    const midSprites = SAKURA_COLORS.map((hex) => makePetalSprite(hex, false));
    const frontSprites = SAKURA_COLORS.map((hex) => makePetalSprite(hex, true));
    const clusterSprites = SAKURA_COLORS.map((hex) => makeClusterSprite(hex));
    const pollenSprite = makePollenSprite();

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      for (const [canvas, ctx] of [
        [backCanvas, backCtx],
        [frontCanvas, frontCtx],
      ] as const) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resize();

    const tier =
      width >= 1200 ? "desktop" : width >= 768 ? "tablet" : "mobile";

    const counts =
      tier === "desktop"
        ? { back: 70, mid: 48, front: 18, cluster: 10, pollen: 18 }
        : tier === "tablet"
          ? { back: 44, mid: 34, front: 10, cluster: 6, pollen: 12 }
          : { back: 22, mid: 16, front: 4, cluster: 3, pollen: 8 };

    const particles: SakuraParticle[] = [
      ...Array.from({ length: counts.pollen }, () =>
        createParticle("back", "pollen", width, height, true)
      ),
      ...Array.from({ length: counts.back }, () =>
        createParticle("back", "petal", width, height, true)
      ),
      ...Array.from({ length: counts.mid }, () =>
        createParticle("mid", "petal", width, height, true)
      ),
      ...Array.from({ length: counts.cluster }, () =>
        createParticle("mid", "cluster", width, height, true)
      ),
      ...Array.from({ length: counts.front }, () =>
        createParticle("front", "petal", width, height, true)
      ),
    ];

    if (wrap) {
      wrap.dataset.sakuraCount = String(particles.length);
      wrap.dataset.sakuraLayers = "3";
    }

    // Track gentle section-aware density multiplier without React state updates
    let densityBoost = 1;
    const syncDensity = () => {
      const y = window.scrollY;
      const docH = Math.max(document.documentElement.scrollHeight - height, 1);
      const ratio = y / docH;
      // Richest inside Hero (top) and Contact (near bottom); slightly calmer over dense text
      if (y < height * 0.85) densityBoost = 1.0;
      else if (ratio > 0.78) densityBoost = 0.94;
      else densityBoost = 0.76;
    };
    syncDensity();
    window.addEventListener("scroll", syncDensity, { passive: true });

    const drawParticle = (
      ctx: CanvasRenderingContext2D,
      p: SakuraParticle,
      t: number
    ) => {
      let alpha = p.opacity * densityBoost;

      // Soften foreground macro petals gently across the middle reading band
      if (p.layer === "front") {
        const edgeDist = Math.min(p.x, width - p.x) / Math.max(width, 1);
        if (edgeDist > 0.16 && window.scrollY > height * 0.65) {
          alpha *= 0.42;
        }
      }

      if (alpha < 0.02) return;

      const scaleX = 0.34 + Math.abs(Math.cos(p.flipPhase)) * 0.66;
      const scaleY = 0.74 + Math.abs(Math.sin(p.tiltPhase || 0.8)) * 0.26;
      const pulse = 1 + Math.sin(t * 0.9 + p.swayPhase) * p.scalePulse;
      const drawSize = p.size * pulse;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = Math.min(1, alpha);

      if (p.kind === "pollen") {
        ctx.drawImage(pollenSprite, -drawSize, -drawSize, drawSize * 2, drawSize * 2);
      } else if (p.kind === "cluster") {
        ctx.rotate(p.rot);
        ctx.scale(0.84 + scaleX * 0.16, 0.84 + scaleY * 0.16);
        const sp = clusterSprites[p.colorIdx] ?? clusterSprites[0];
        ctx.drawImage(sp, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
      } else {
        ctx.rotate(p.rot + Math.sin(t * p.swayFreq + p.swayPhase) * 0.24);
        ctx.scale(scaleX, scaleY);
        const bank =
          p.layer === "back"
            ? backSprites
            : p.layer === "front"
              ? frontSprites
              : midSprites;
        const sp = bank[p.colorIdx] ?? bank[0];
        ctx.drawImage(sp, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
      }

      ctx.restore();
    };

    const renderFrame = (t: number) => {
      backCtx.clearRect(0, 0, width, height);
      frontCtx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        drawParticle(p.layer === "front" ? frontCtx : backCtx, p, t);
      }
    };

    if (reduced) {
      if (wrap) wrap.dataset.sakuraMode = "static-reduced";
      renderFrame(0);
      const onResizeReduced = () => {
        resize();
        renderFrame(0);
      };
      window.addEventListener("resize", onResizeReduced);
      return () => {
        window.removeEventListener("scroll", syncDensity);
        window.removeEventListener("resize", onResizeReduced);
      };
    }

    if (wrap) wrap.dataset.sakuraMode = "animated";

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let fpsFrames = 0;
    let fpsWindowStart = performance.now();

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) {
        lastTime = now;
        fpsWindowStart = now;
        fpsFrames = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Occasional wind direction shifts & calm spring gusts
      const breeze = Math.sin(elapsed * 0.16) * 18;
      const gust = Math.max(0, Math.sin(elapsed * 0.27) - 0.56) * 44;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const depthMult =
          p.layer === "front" ? 1.45 : p.layer === "mid" ? 1.0 : 0.62;
        const swayX = Math.sin(elapsed * p.swayFreq + p.swayPhase) * p.swayAmp;

        p.x += (p.vx + (breeze + gust) * depthMult * 0.58 + swayX * 0.42) * dt;
        p.y += p.vy * dt;
        p.rot += (p.vRot + gust * 0.012) * dt;
        p.flipPhase += p.flipSpeed * dt;
        p.tiltPhase += p.tiltSpeed * dt;

        if (
          p.y > height + 84 ||
          p.y < -120 ||
          p.x < -110 ||
          p.x > width + 110
        ) {
          const next = createParticle(p.layer, p.kind, width, height, false);
          if (p.kind === "pollen" && p.y < -20) next.y = height + 20;
          particles[i] = next;
        }
      }

      renderFrame(elapsed);

      fpsFrames += 1;
      const fpsSpan = now - fpsWindowStart;
      if (fpsSpan >= 1200 && wrap) {
        wrap.dataset.sakuraFps = String(Math.round((fpsFrames * 1000) / fpsSpan));
        fpsFrames = 0;
        fpsWindowStart = now;
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const onResize = () => {
      resize();
      for (let i = 0; i < particles.length; i++) {
        if (particles[i].x > width + 80) particles[i].x = rand(0, width);
        if (particles[i].y > height + 80) particles[i].y = rand(0, height);
      }
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", syncDensity);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced, active]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      data-sakura-system="true"
      data-sakura-layers="3"
      className="pointer-events-none fixed inset-0 z-0"
    >
      {/* Layer 1 & 2 (Background + Midground petals, clusters, pollen) behind page content */}
      <canvas
        ref={backCanvasRef}
        className="pointer-events-none fixed inset-0 z-[5]"
      />
      {/* Layer 3 (Foreground soft-DOF macro petals) gently crossing viewport */}
      <canvas
        ref={frontCanvasRef}
        className="pointer-events-none fixed inset-0 z-[32]"
      />
    </div>
  );
}
