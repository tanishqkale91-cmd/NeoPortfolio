"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ScrollChapterProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  borderTop?: boolean;
  ariaLabel?: string;
}

/**
 * Manga chapter wrapper: handles border-draw top rule & brush stroke reveals.
 */
export function ScrollChapter({
  id,
  children,
  className,
  borderTop = true,
  ariaLabel,
}: ScrollChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const rule = ruleRef.current;
    if (!section || reduced) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      if (rule) {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: KAGE_EASE.panelInOut,
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      const brushPaths = section.querySelectorAll(".kage-brush-path");
      if (brushPaths.length > 0) {
        gsap.fromTo(
          brushPaths,
          { strokeDashoffset: 100 },
          {
            strokeDashoffset: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: KAGE_EASE.bladeOut,
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label={ariaLabel}
      className={cn("relative scroll-mt-[64px]", className)}
    >
      {borderTop && (
        <div
          ref={ruleRef}
          aria-hidden="true"
          className="h-[2.5px] w-full origin-left bg-[#211C26]"
        />
      )}
      {children}
    </section>
  );
}
