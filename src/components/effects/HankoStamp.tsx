"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { KAGE_EASE } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { JapaneseSeal } from "@/components/ui/JapaneseSeal";

interface HankoStampProps {
  kanji: string;
  size?: "sm" | "md" | "lg";
  variant?: "vermilion" | "ink" | "outline";
  delay?: number;
  label?: string;
  className?: string;
}

/**
 * Scroll-activated Japanese hanko stamp that lands with a tactile vermilion
 * impact settle whenever a chapter or milestone scrolls into view.
 */
export function HankoStamp({
  kanji,
  size = "sm",
  variant = "vermilion",
  delay = 0,
  label,
  className,
}: HankoStampProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 1.55, opacity: 0.2, rotate: -10 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.48,
          delay,
          ease: KAGE_EASE.stamp,
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, reduced]);

  return (
    <span ref={ref} className="inline-flex shrink-0 will-change-transform">
      <JapaneseSeal
        kanji={kanji}
        size={size}
        variant={variant}
        label={label}
        className={className}
      />
    </span>
  );
}
