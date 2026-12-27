"use client";

import { useEffect, useRef } from "react";
import { revealClipMask, gsap } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ImageRevealProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "diagonal" | "none";
  className?: string;
  delay?: number;
  parallax?: number;
  immediate?: boolean;
}

export function ImageReveal({
  children,
  direction = "left",
  className,
  delay = 0,
  parallax = 0,
  immediate = false,
}: ImageRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || reduced) return;

    const ctx = gsap.context(() => {
      if (!immediate && direction !== "none") {
        revealClipMask(outer, {
          direction,
          delay,
          duration: 0.95,
          trigger: outer,
          start: "top 86%",
        });
      }

      if (parallax !== 0) {
        gsap.fromTo(
          inner,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }
    }, outer);

    return () => ctx.revert();
  }, [direction, delay, parallax, reduced, immediate]);

  return (
    <div ref={outerRef} className={cn("overflow-hidden", className)}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
