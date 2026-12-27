"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { KAGE_EASE } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HeroTypography } from "@/components/hero/HeroTypography";
import { SamuraiArtwork } from "@/components/hero/SamuraiArtwork";
import { InkWashBackground } from "@/components/effects/InkWashBackground";
import { JapaneseAmbientEffects } from "@/components/effects/JapaneseAmbientEffects";
import { FabricSway } from "@/components/effects/FabricSway";

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !ready || reduced) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: KAGE_EASE.bladeOut } });

      // Coordinated Scene 4 reveal right as the curtains part outward:
      // Sun & halftone backing -> Samurai artwork mask -> Typography stagger -> CTAs -> Hairline
      tl.fromTo(
        ".kage-hero-sun",
        { scale: 0.72, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.72, ease: "power3.out" },
        0
      )
        .fromTo(
          ".kage-hero-halftone",
          { opacity: 0, x: -16 },
          { opacity: 0.22, x: 0, duration: 0.6 },
          0.08
        )
        .fromTo(
          ".kage-hero-arc-path",
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 0.85, stagger: 0.12, ease: "power3.out" },
          0.1
        )
        .fromTo(
          ".kage-hero-rule",
          { scaleY: 0 },
          { scaleY: 1, duration: 0.55, ease: KAGE_EASE.panelInOut },
          0.05
        )
        .fromTo(
          ".kage-hero-art",
          { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 0.78,
            ease: KAGE_EASE.bladeOut,
          },
          0.12
        )
        .fromTo(
          ".kage-hero-shadow",
          { opacity: 0, x: -10, y: -10 },
          { opacity: 1, x: 0, y: 0, duration: 0.44 },
          0.32
        )
        .fromTo(
          ".kage-hero-leaves",
          { opacity: 0, x: -24, y: 12, rotate: -10 },
          { opacity: 1, x: 0, y: 0, rotate: 0, duration: 0.62 },
          0.36
        )
        .fromTo(
          ".kage-hero-letter .kage-wordmark",
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.52, stagger: 0.045 },
          0.18
        )
        .fromTo(
          ".kage-hero-kanji",
          { scale: 1.45, opacity: 0, rotate: -6 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.42, ease: KAGE_EASE.stamp },
          0.38
        )
        .fromTo(
          ".kage-hero-sub p",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.38 },
          0.38
        )
        .fromTo(
          ".kage-hero-brush path",
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 0.58, stagger: 0.08 },
          0.42
        )
        .fromTo(
          ".kage-hero-role",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42 },
          0.48
        )
        .fromTo(
          ".kage-hero-intro",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42 },
          0.56
        )
        .fromTo(
          ".kage-hero-cta-primary",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.34 },
          0.62
        )
        .fromTo(
          ".kage-hero-cta-secondary",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.34 },
          0.7
        )
        .fromTo(
          ".kage-hero-meta",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36, stagger: 0.05 },
          0.52
        )
        .fromTo(
          ".kage-hero-hline",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: "power3.out" },
          0.64
        );

      // Gentle scroll-linked parallax on the samurai plate
      gsap.to(".kage-hero-art-img", {
        yPercent: 6,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, [ready, reduced]);

  // Independent mouse-follow depth parallax across sun, halftone, foliage, and seal
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const nodes = hero.querySelectorAll<HTMLElement>("[data-hero-parallax]");
    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      nodes.forEach((node) => {
        const strength = Number(node.dataset.heroParallax ?? "14");
        gsap.to(node, {
          x: nx * strength,
          y: ny * strength,
          duration: 0.65,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    return () => hero.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Hero — KAGE by Tanishq Kale"
      className="relative z-10 mt-[64px] min-h-[calc(100svh-64px)] overflow-x-clip border-b border-[#171512]/18 bg-transparent"
    >
      <InkWashBackground variant="hero" />
      <JapaneseAmbientEffects preset="origin" />
      <FabricSway
        kanji="影・一"
        sublabel="CH.01"
        tone="vermilion"
        className="absolute right-6 top-6 z-20"
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-64px)] max-w-[1520px] grid-cols-1 items-center gap-6 px-5 py-4 sm:px-8 lg:grid-cols-[minmax(360px,43%)_28px_1fr] lg:gap-6 lg:px-12 lg:py-0">
        <HeroTypography />

        {/* Quiet vertical center editorial hairline */}
        <div
          aria-hidden="true"
          className="relative hidden h-[76%] items-center justify-center lg:flex"
        >
          <div className="kage-hero-rule h-full w-px origin-top bg-[#171512]/22" />
          <span className="kage-vertical-text absolute top-6 bg-[#F2E8D5]/88 py-2 font-jp text-[11px] font-bold tracking-[0.28em] text-[#524B42]">
            影・一
          </span>
        </div>

        <SamuraiArtwork />
      </div>
    </section>
  );
}
