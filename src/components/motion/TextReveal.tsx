"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { KAGE_EASE } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "span" | "p";
}

export function TextReveal({
  children,
  className,
  delay = 0,
  y = 18,
  as = "div",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y, opacity: 0.12 },
        {
          y: 0,
          opacity: 1,
          duration: 0.56,
          delay,
          ease: KAGE_EASE.bladeOut,
          scrollTrigger: {
            trigger: el,
            start: "top 96%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y, reduced]);

  const Component = as;
  return (
    <Component
      ref={ref as never}
      className={cn("will-change-transform", className)}
    >
      {children}
    </Component>
  );
}
