"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { KAGE_EASE } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface BrushstrokeRevealProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "diagonal";
  delay?: number;
  duration?: number;
  withAccentStroke?: boolean;
  accentColor?: string;
  className?: string;
}

/**
 * Scroll-linked organic ink-mask reveal for headings, stamps, and panels.
 * Optionally draws a crisp vermilion brushstroke underline alongside completion.
 */
export function BrushstrokeReveal({
  children,
  direction = "left",
  delay = 0,
  duration = 0.82,
  withAccentStroke = false,
  accentColor = "#7654A8",
  className,
}: BrushstrokeRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const strokeRef = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const content = contentRef.current;
    if (!wrap || !content || reduced) return;
    registerGsapPlugins();

    const fromClip =
      direction === "left"
        ? "inset(0 100% 0 0)"
        : direction === "right"
          ? "inset(0 0 0 100%)"
          : direction === "up"
            ? "inset(100% 0 0 0)"
            : "polygon(0 0, 10% 0, 0 100%, 0 100%)";

    const toClip =
      direction === "diagonal"
        ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
        : "inset(0 0% 0 0%)";

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { clipPath: fromClip, opacity: 0.88, y: direction === "up" ? 16 : 0 },
        {
          clipPath: toClip,
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: KAGE_EASE.bladeOut,
          scrollTrigger: {
            trigger: wrap,
            start: "top 88%",
            once: true,
          },
        }
      );

      if (strokeRef.current) {
        gsap.fromTo(
          strokeRef.current,
          { strokeDashoffset: 100 },
          {
            strokeDashoffset: 0,
            duration: 0.72,
            delay: delay + 0.18,
            ease: KAGE_EASE.bladeOut,
            scrollTrigger: {
              trigger: wrap,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    }, wrap);

    return () => ctx.revert();
  }, [direction, delay, duration, reduced]);

  return (
    <div ref={wrapRef} className={cn("relative", className)}>
      <div
        ref={contentRef}
        className="will-change-[clip-path,transform]"
      >
        {children}
      </div>
      {withAccentStroke && (
        <svg
          viewBox="0 0 360 16"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="mt-2 h-3 w-full max-w-[260px] overflow-visible"
        >
          <path
            ref={strokeRef}
            d="M2 10C96 4 218 13 356 6"
            stroke={accentColor}
            strokeWidth="5"
            strokeLinecap="round"
            pathLength="100"
            className="kage-brush-path"
          />
        </svg>
      )}
    </div>
  );
}
