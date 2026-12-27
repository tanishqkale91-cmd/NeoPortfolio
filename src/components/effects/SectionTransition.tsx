"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { KAGE_EASE } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SectionTransitionProps {
  kanji?: string;
  label?: string;
  tone?: "light" | "dark";
  showAccumulatedLeaves?: boolean;
  leafSide?: "left" | "right";
  className?: string;
}

/**
 * Sumi-e ink-brush boundary transition between chapters, optionally accented
 * with subtle resting autumn maple leaves along the seam edge.
 */
export function SectionTransition({
  kanji,
  label,
  tone = "light",
  showAccumulatedLeaves = false,
  leafSide = "right",
  className,
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const rule = el.querySelector(".kage-transition-rule");
      const accent = el.querySelector(".kage-transition-accent");
      const leaves = el.querySelectorAll(".kage-seam-leaf");

      if (rule) {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: KAGE_EASE.panelInOut,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        );
      }

      if (accent) {
        gsap.fromTo(
          accent,
          { x: -14, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            delay: 0.22,
            ease: KAGE_EASE.bladeOut,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        );
      }

      if (leaves.length > 0) {
        gsap.fromTo(
          leaves,
          { y: -12, opacity: 0 },
          {
            y: 0,
            opacity: 0.85,
            duration: 0.7,
            stagger: 0.14,
            delay: 0.3,
            ease: KAGE_EASE.bladeOut,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  const isDark = tone === "dark";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("relative z-10 w-full overflow-x-clip", className)}
    >
      <div
        className={cn(
          "kage-transition-rule h-[2px] w-full origin-left",
          isDark ? "bg-[#F2E8D5]/20" : "bg-[#171512]"
        )}
      />

      {showAccumulatedLeaves && (
        <div
          className={cn(
            "pointer-events-none absolute -top-4 z-20 hidden items-end gap-1 sm:flex",
            leafSide === "right" ? "right-12 lg:right-24" : "left-12 lg:left-24"
          )}
        >
          <Image
            src="/images/hero/maple-leaf-single.webp"
            alt=""
            width={180}
            height={173}
            className="kage-seam-leaf h-auto w-7 -rotate-[24deg] opacity-80"
          />
          <Image
            src="/images/hero/maple-leaf-single.webp"
            alt=""
            width={180}
            height={173}
            className="kage-seam-leaf -ml-2 h-auto w-5 rotate-[48deg] opacity-70"
          />
        </div>
      )}

      {(kanji || label) && (
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2.5 sm:px-8 lg:px-12">
          <div className="kage-transition-accent flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#524B42]">
            <span className="inline-block h-[2px] w-7 bg-[#C8322B]" />
            {label && <span>{label}</span>}
          </div>
          {kanji && (
            <span className="font-jp text-sm font-black text-[#8F2825]/80">
              {kanji}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
