"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Seamless global washi paper surface, architectural editorial margin borders,
 * and scroll-linked ambient sumi-e depth washes.
 * Individual sections layer their own distinct InkWashBackground motif on top.
 */
export function PaperTexture() {
  const layerRef = useRef<HTMLDivElement>(null);
  const washTopRef = useRef<HTMLDivElement>(null);
  const washBottomRef = useRef<HTMLDivElement>(null);
  const glyphRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = layerRef.current;
    if (!root || reduced) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      if (washTopRef.current) {
        gsap.to(washTopRef.current, {
          y: -58,
          x: -18,
          opacity: 0.16,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.9,
          },
        });
      }

      if (washBottomRef.current) {
        gsap.to(washBottomRef.current, {
          y: 52,
          x: 18,
          opacity: 0.22,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.0,
          },
        });
      }

      if (glyphRef.current) {
        gsap.to(glyphRef.current, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.7,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F2E8D5]"
    >
      {/* Layer 1: Warm non-tiled washi paper discoloration gradients */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 76% 64% at 18% 12%, rgba(230,218,196,0.72), transparent 72%), radial-gradient(ellipse 68% 58% at 88% 82%, rgba(215,203,182,0.68), transparent 70%), radial-gradient(circle at 50% 48%, rgba(242,232,213,0.38), rgba(168,155,135,0.18) 100%)",
        }}
      />

      {/* Layer 2: Organic washi fiber grain (zero grid seams) */}
      <div
        className="absolute inset-0 bg-repeat opacity-[0.3]"
        style={{
          backgroundImage: "url('/images/textures/paper-grain.webp')",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Layer 3: Subtle decorative editorial page-margin borders on desktop */}
      <div className="absolute inset-y-0 left-3 hidden w-px bg-[#171512]/[0.07] lg:block" />
      <div className="absolute inset-y-0 right-3 hidden w-px bg-[#171512]/[0.07] lg:block" />
      <div className="absolute inset-y-0 left-[22px] hidden w-px border-l border-dashed border-[#8F2825]/[0.08] xl:block" />
      <div className="absolute inset-y-0 right-[22px] hidden w-px border-r border-dashed border-[#8F2825]/[0.08] xl:block" />

      {/* Layer 4: Alpha-transparent sumi-e corner ink washes */}
      <div
        ref={washTopRef}
        className="absolute -left-6 -top-6 h-[400px] w-[400px] opacity-[0.22] will-change-transform md:h-[540px] md:w-[540px]"
        style={{
          backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top left",
        }}
      />
      <div
        ref={washBottomRef}
        className="absolute -bottom-8 -right-8 h-[360px] w-[360px] rotate-180 opacity-[0.18] will-change-transform md:h-[500px] md:w-[500px]"
        style={{
          backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top left",
        }}
      />

      {/* Layer 5: Subtle vertical calligraphic watermark depth layer */}
      <div
        ref={glyphRef}
        className="absolute right-[3%] top-[20%] hidden select-none flex-col items-center gap-24 font-jp text-[10rem] font-black leading-none text-[#A89B87]/[0.055] will-change-transform lg:flex"
      >
        <span>影</span>
        <span>匠</span>
        <span>道</span>
      </div>

      {/* Layer 6: Soft manga halftone veil along outer edges */}
      <div
        className="absolute inset-y-0 right-0 w-[28%] opacity-[0.065]"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "16px 16px",
          maskImage: "linear-gradient(to left, black, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent)",
        }}
      />
      <div
        className="absolute inset-y-0 left-0 w-[16%] opacity-[0.045]"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(to right, black, transparent)",
          WebkitMaskImage: "linear-gradient(to right, black, transparent)",
        }}
      />
    </div>
  );
}
