"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Seamless global washi paper surface & ambient sumi-e depth washes.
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
          y: -52,
          x: -16,
          opacity: 0.14,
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
          y: 48,
          x: 16,
          opacity: 0.2,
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
          yPercent: -18,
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
            "radial-gradient(ellipse 76% 64% at 18% 12%, rgba(232,221,200,0.68), transparent 72%), radial-gradient(ellipse 68% 58% at 88% 82%, rgba(223,209,184,0.6), transparent 70%), radial-gradient(circle at 50% 48%, rgba(242,235,221,0.35), rgba(168,155,135,0.14) 100%)",
        }}
      />

      {/* Layer 2: Ultra-fine organic washi grain (zero rectangular grid seams) */}
      <div
        className="absolute inset-0 bg-repeat opacity-[0.26]"
        style={{
          backgroundImage: "url('/images/textures/paper-grain.webp')",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Layer 3: Alpha-transparent sumi-e corner ink washes */}
      <div
        ref={washTopRef}
        className="absolute -left-6 -top-6 h-[380px] w-[380px] opacity-[0.2] will-change-transform md:h-[520px] md:w-[520px]"
        style={{
          backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top left",
        }}
      />
      <div
        ref={washBottomRef}
        className="absolute -bottom-8 -right-8 h-[340px] w-[340px] rotate-180 opacity-[0.15] will-change-transform md:h-[480px] md:w-[480px]"
        style={{
          backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top left",
        }}
      />

      {/* Layer 4: Subtle vertical calligraphic watermark depth layer */}
      <div
        ref={glyphRef}
        className="absolute right-[3%] top-[24%] hidden select-none flex-col items-center gap-24 font-jp text-[10rem] font-black leading-none text-[#A89B87]/[0.045] will-change-transform lg:flex"
      >
        <span>影</span>
        <span>匠</span>
        <span>道</span>
      </div>

      {/* Layer 5: Whisper-soft halftone texture along right paper edge only */}
      <div
        className="absolute inset-y-0 right-0 w-[26%] opacity-[0.055]"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(to left, black, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent)",
        }}
      />
    </div>
  );
}
