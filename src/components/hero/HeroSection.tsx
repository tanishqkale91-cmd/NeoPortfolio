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

      // Connected manga-cover reveal sequence
      tl.fromTo(
        ".kage-hero-sun",
        { scale: 0.64, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.82, ease: "power3.out" },
        0
      )
        .fromTo(
          ".kage-hero-arch",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.72, ease: "power3.out" },
          0.08
        )
        .fromTo(
          ".kage-hero-halftone",
          { opacity: 0, x: -18 },
          { opacity: 0.24, x: 0, duration: 0.62 },
          0.1
        )
        .fromTo(
          ".kage-hero-rule",
          { scaleY: 0 },
          { scaleY: 1, duration: 0.56, ease: KAGE_EASE.panelInOut },
          0.06
        )
        .fromTo(
          ".kage-hero-art",
          { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 0.86,
            ease: KAGE_EASE.bladeOut,
          },
          0.12
        )
        .fromTo(
          ".kage-hero-arc-path",
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 0.92, stagger: 0.1, ease: "power3.out" },
          0.18
        )
        .fromTo(
          ".kage-hero-shadow",
          { opacity: 0, x: -12, y: -12 },
          { opacity: 1, x: 0, y: 0, duration: 0.48 },
          0.34
        )
        .fromTo(
          ".kage-hero-letter .kage-wordmark",
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.56, stagger: 0.05 },
          0.16
        )
        .fromTo(
          ".kage-hero-kanji",
          { scale: 1.5, opacity: 0, rotate: -8 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.44, ease: KAGE_EASE.stamp },
          0.38
        )
        .fromTo(
          ".kage-hero-sub p",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4 },
          0.36
        )
        .fromTo(
          ".kage-hero-brush path",
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 0.62, stagger: 0.08 },
          0.42
        )
        .fromTo(
          ".kage-hero-arrow-path",
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 0.6, ease: "power3.out" },
          0.46
        )
        .fromTo(
          ".kage-hero-role",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42 },
          0.44
        )
        .fromTo(
          ".kage-hero-intro",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42 },
          0.52
        )
        .fromTo(
          ".kage-hero-cta-primary",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36 },
          0.58
        )
        .fromTo(
          ".kage-hero-cta-secondary",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36 },
          0.65
        )
        .fromTo(
          ".kage-hero-panel",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.44 },
          0.62
        )
        .fromTo(
          ".kage-hero-leaves",
          { opacity: 0, x: -26, y: 14, rotate: -10 },
          { opacity: 1, x: 0, y: 0, rotate: 0, duration: 0.68, stagger: 0.1 },
          0.38
        )
        .fromTo(
          ".kage-hero-meta",
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.38, stagger: 0.045 },
          0.48
        )
        .fromTo(
          ".kage-hero-hline",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.68, ease: "power3.out" },
          0.64
        );

      // Scroll-triggered connected exit into Chapter 02
      gsap.to(".kage-hero-art-img", {
        yPercent: 7,
        scale: 1.09,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
        },
      });

      gsap.to(".kage-hero-sun", {
        yPercent: -12,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.75,
        },
      });

      gsap.to(".kage-hero-leaves-scroll", {
        y: -28,
        rotate: 6,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, [ready, reduced]);

  // Controlled mouse-follow parallax depth across cover layers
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
          duration: 0.68,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    const onLeave = () => {
      nodes.forEach((node) => {
        gsap.to(node, {
          x: 0,
          y: 0,
          duration: 0.75,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Hero — KAGE by Tanishq Kale"
      className="relative z-10 mt-[64px] min-h-[calc(100svh-64px)] overflow-x-clip border-b-[2px] border-[#171512]/22 bg-transparent"
    >
      <InkWashBackground variant="hero" />
      <JapaneseAmbientEffects preset="origin" />
      <FabricSway
        kanji="影・一"
        sublabel="CH.01"
        tone="vermilion"
        className="absolute right-5 top-5 z-20"
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-64px)] max-w-[1540px] grid-cols-1 items-center gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[minmax(350px,38%)_22px_minmax(0,1fr)] lg:gap-5 lg:px-12 lg:py-6">
        <HeroTypography />

        {/* Vertical center editorial hairline with kanji stamp */}
        <div
          aria-hidden="true"
          className="relative hidden h-[80%] items-center justify-center lg:flex"
        >
          <div className="kage-hero-rule h-full w-px origin-top bg-[#171512]/24" />
          <span className="kage-vertical-text absolute top-8 border border-[#171512]/18 bg-[#F2E8D5]/94 px-1 py-2.5 type-kanji-annotation text-[#8F2825]">
            影・第一章
          </span>
        </div>

        <SamuraiArtwork />
      </div>
    </section>
  );
}
