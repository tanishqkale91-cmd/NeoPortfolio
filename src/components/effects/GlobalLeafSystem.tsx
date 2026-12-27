"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type MotionPattern = "float" | "wind" | "gust" | "tumble";
type LeafVariant = 0 | 1 | 2; // 0: original vermilion, 1: deep crimson, 2: muted autumn gold

interface LeafParticle {
  layer: "back" | "front";
  pattern: MotionPattern;
  variant: LeafVariant;
  isPetal: boolean;
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rotation: number;
  vRot: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  flipPhase: number;
  flipSpeed: number;
  opacity: number;
}

const LEAF_SRC = "/images/hero/maple-leaf-single.webp";

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/**
 * Generates tinted offscreen leaf sprites so every particle uses the real
 * illustrated maple leaf asset with subtle palette-locked color variation.
 */
function buildLeafSprites(img: HTMLImageElement): HTMLCanvasElement[] {
  const tints: Array<{ color: string; alpha: number }> = [
    { color: "#C8322B", alpha: 0.0 },
    { color: "#8F2825", alpha: 0.42 },
    { color: "#B99A62", alpha: 0.34 },
  ];

  const baseW = 96;
  const baseH = Math.round((img.naturalHeight / img.naturalWidth) * baseW) || 92;

  return tints.map(({ color, alpha }) => {
    const c = document.createElement("canvas");
    c.width = baseW;
    c.height = baseH;
    const ctx = c.getContext("2d");
    if (!ctx) return c;

    ctx.drawImage(img, 0, 0, baseW, baseH);
    if (alpha > 0) {
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.fillRect(0, 0, baseW, baseH);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }
    return c;
  });
}

function createLeaf(
  layer: "back" | "front",
  width: number,
  height: number,
  initialScatter: boolean
): LeafParticle {
  const isFront = layer === "front";
  const r = Math.random();
  const pattern: MotionPattern = isFront
    ? r < 0.5
      ? "float"
      : "wind"
    : r < 0.36
      ? "float"
      : r < 0.64
        ? "wind"
        : r < 0.84
          ? "tumble"
          : "gust";

  // Petals appear sparsely in the back depth layer for atmospheric nuance
  const isPetal = !isFront && Math.random() < 0.16;
  const variant = (Math.floor(Math.random() * 3) as LeafVariant) ?? 0;

  let x = 0;
  let y = 0;

  if (isFront) {
    // Strictly bias foreground leaves to narrow outer viewport gutters so text stays 100% clear
    const gutter = Math.min(62, Math.max(36, width * 0.045));
    const onLeft = Math.random() < 0.38;
    x = onLeft ? rand(-12, gutter) : rand(width - gutter, width + 12);
    y = initialScatter ? rand(height * 0.14, height * 0.92) : rand(-64, -24);
  } else if (initialScatter) {
    x = rand(-40, width + 40);
    y = rand(-40, height + 40);
  } else {
    // Enter from top, top-left, or right/left edges organically
    const edge = Math.random();
    if (edge < 0.66) {
      x = rand(-30, width + 30);
      y = rand(-72, -24);
    } else if (edge < 0.84) {
      x = -48;
      y = rand(-20, height * 0.68);
    } else {
      x = width + 48;
      y = rand(-20, height * 0.55);
    }
  }

  const size = isPetal
    ? rand(7, 11)
    : isFront
      ? rand(26, 38)
      : rand(14, 28);

  const speedScale =
    pattern === "gust"
      ? 1.55
      : pattern === "wind"
        ? 1.18
        : pattern === "tumble"
          ? 0.92
          : 0.68;

  const baseVx =
    pattern === "wind" || pattern === "gust"
      ? rand(18, 42) * (Math.random() < 0.22 ? -0.75 : 1)
      : rand(-8, 12);

  return {
    layer,
    pattern,
    variant,
    isPetal,
    x,
    y,
    size,
    vx: baseVx * speedScale,
    vy: (isFront ? rand(24, 42) : rand(16, 34)) * speedScale,
    rotation: rand(0, Math.PI * 2),
    vRot: rand(-1.05, 1.05) * (pattern === "tumble" ? 1.7 : 0.8),
    swayAmp: pattern === "float" ? rand(18, 34) : rand(10, 22),
    swayFreq: rand(0.45, 1.15),
    swayPhase: rand(0, Math.PI * 2),
    flipPhase: rand(0, Math.PI * 2),
    flipSpeed: pattern === "tumble" ? rand(1.6, 2.8) : rand(0.5, 1.2),
    opacity: isPetal
      ? rand(0.16, 0.28)
      : isFront
        ? rand(0.32, 0.52)
        : rand(0.18, 0.38),
  };
}

/**
 * Persistent full-viewport falling autumn maple leaf & petal system.
 * Uses two lightweight fixed canvases (back depth behind content, sparse
 * margin-biased foreground leaves) driven by one requestAnimationFrame loop
 * with zero React re-renders per frame.
 */
export function GlobalLeafSystem({ active = true }: { active?: boolean }) {
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!backCanvas || !frontCanvas) return;

    const backCtx = backCanvas.getContext("2d");
    const frontCtx = frontCanvas.getContext("2d");
    if (!backCtx || !frontCtx) return;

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

    const isMobile = width < 768;
    const backCount = isMobile ? 8 : 18;
    const frontCount = isMobile ? 0 : 4;

    const leaves: LeafParticle[] = [
      ...Array.from({ length: backCount }, () =>
        createLeaf("back", width, height, true)
      ),
      ...Array.from({ length: frontCount }, () =>
        createLeaf("front", width, height, true)
      ),
    ];

    let sprites: HTMLCanvasElement[] | null = null;
    const img = new Image();
    img.src = LEAF_SRC;
    img.onload = () => {
      sprites = buildLeafSprites(img);
      if (reduced) renderFrame(0, 0);
    };

    const drawLeaf = (ctx: CanvasRenderingContext2D, p: LeafParticle, t: number) => {
      const flip = 0.28 + Math.abs(Math.cos(p.flipPhase)) * 0.72;
      const swayTilt = Math.sin(t * p.swayFreq + p.swayPhase) * 0.18;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation + swayTilt);
      ctx.scale(flip, 1);
      ctx.globalAlpha = p.opacity;

      if (p.isPetal) {
        // Crisp vermilion/gold ink petal shape (simple exact geometry)
        ctx.fillStyle = p.variant === 2 ? "#B99A62" : p.variant === 1 ? "#8F2825" : "#C8322B";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.52, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (sprites && sprites[p.variant]) {
        const sprite = sprites[p.variant];
        const h = p.size * (sprite.height / Math.max(sprite.width, 1));
        ctx.drawImage(sprite, -p.size / 2, -h / 2, p.size, h);
      } else {
        // Minimal fallback silhouette before sprite finishes decoding
        ctx.fillStyle = p.variant === 2 ? "#B99A62" : "#C8322B";
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.55);
        ctx.lineTo(p.size * 0.42, 0);
        ctx.lineTo(0, p.size * 0.55);
        ctx.lineTo(-p.size * 0.42, 0);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    };

    const renderFrame = (t: number, windForce: number) => {
      backCtx.clearRect(0, 0, width, height);
      frontCtx.clearRect(0, 0, width, height);

      for (const p of leaves) {
        const ctx = p.layer === "front" ? frontCtx : backCtx;
        drawLeaf(ctx, p, t);
      }
      // Subtle atmospheric ink dust & floating warm-washi paper fragments
      if (windForce >= -99 && !reduced) {
        backCtx.save();
        backCtx.fillStyle = "#171512";
        const speckCount = isMobile ? 4 : 9;
        for (let i = 0; i < speckCount; i++) {
          const mx = ((i * 197.3 + t * (4 + (i % 3) * 2) + windForce * 0.6) % (width + 60) + (width + 60)) % (width + 60) - 30;
          const my =
            ((i * 131.7 + Math.sin(t * 0.35 + i) * 32 - t * 3) % (height + 40) +
              (height + 40)) %
              (height + 40) -
            20;
          backCtx.globalAlpha = 0.09 + (i % 3) * 0.03;
          backCtx.beginPath();
          backCtx.arc(mx, my, i % 2 === 0 ? 1.6 : 1.1, 0, Math.PI * 2);
          backCtx.fill();
        }

        // Sparse floating ivory washi paper flecks (lightweight rotated rects)
        const fleckCount = isMobile ? 2 : 5;
        for (let i = 0; i < fleckCount; i++) {
          const fx =
            ((i * 273.1 + t * (9 + (i % 2) * 4) + windForce * 1.1) % (width + 80) + (width + 80)) %
              (width + 80) -
            40;
          const fy =
            ((i * 189.4 + t * (12 + (i % 3) * 3) + Math.sin(t * 0.55 + i) * 18) % (height + 60) +
              (height + 60)) %
              (height + 60) -
            30;
          backCtx.save();
          backCtx.translate(fx, fy);
          backCtx.rotate(t * (0.35 + (i % 3) * 0.14) + i);
          backCtx.globalAlpha = 0.22;
          backCtx.fillStyle = i % 2 === 0 ? "#E6DAC4" : "#B99A62";
          backCtx.strokeStyle = "rgba(23,21,18,0.22)";
          backCtx.lineWidth = 0.6;
          backCtx.fillRect(-3.5, -2, 7, 4);
          backCtx.strokeRect(-3.5, -2, 7, 4);
          backCtx.restore();
        }
        backCtx.restore();
      }
    };

    if (reduced) {
      // Static calm scatter respecting prefers-reduced-motion
      renderFrame(0, 0);
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Gentle scroll-velocity coupling so leaves react to scrolling without restarting
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      scrollVelocity += (scrollDelta * 0.35 - scrollVelocity) * 0.1;

      // Periodic smooth wind gust wave (calm breezes with occasional autumn gusts)
      const gustWave = Math.max(0, Math.sin(elapsed * 0.24) - 0.52) * 2.1;
      const globalWind = Math.sin(elapsed * 0.17) * 9 + gustWave * 28;

      for (let i = 0; i < leaves.length; i++) {
        const p = leaves[i];
        const depthFactor = p.layer === "front" ? 1.15 : 0.78;
        const swayX = Math.sin(elapsed * p.swayFreq + p.swayPhase) * p.swayAmp;
        const gustBoost = p.pattern === "gust" ? gustWave * 36 : gustWave * 10;

        p.x += (p.vx + (globalWind + gustBoost) * 0.55 + swayX * 0.45) * dt * depthFactor;
        p.y += p.vy * dt - scrollVelocity * (p.layer === "front" ? 0.24 : 0.09);
        p.rotation += (p.vRot + gustWave * 0.35) * dt;
        p.flipPhase += p.flipSpeed * dt;

        // Gently keep foreground leaves inside narrow outer gutters away from center text
        if (p.layer === "front" && p.x > 74 && p.x < width - 74) {
          p.opacity = Math.max(0.08, p.opacity * 0.94);
        }

        // Respawn gently when drifting out of viewport bounds
        const outBottom = p.y > height + 68;
        const outTop = p.y < -120;
        const outSide = p.x < -90 || p.x > width + 90;
        if (outBottom || outTop || outSide) {
          const next = createLeaf(p.layer, width, height, false);
          if (outTop) {
            next.y = height + rand(12, 48);
          }
          leaves[i] = next;
        }
      }

      renderFrame(elapsed, globalWind);
    };

    rafId = window.requestAnimationFrame(tick);

    const onResize = () => {
      resize();
      // Keep leaves comfortably distributed inside updated bounds
      for (let i = 0; i < leaves.length; i++) {
        if (leaves[i].x > width + 80) leaves[i].x = rand(0, width);
        if (leaves[i].y > height + 80) leaves[i].y = rand(0, height);
      }
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced, active]);

  return (
    <>
      {/* Back atmospheric depth — glides behind content, frames, and text */}
      <canvas
        ref={backCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[6]"
      />
      {/* Sparse edge-biased foreground leaves — never block center copy or nav */}
      <canvas
        ref={frontCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[32]"
      />
    </>
  );
}
