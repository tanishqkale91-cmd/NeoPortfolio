"use client";

import { motion } from "framer-motion";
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
  const reduced = useReducedMotion();

  if (reduced) {
    const StaticTag = as;
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  const MotionTag =
    as === "span" ? motion.span : as === "p" ? motion.p : motion.div;

  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.52,
        delay,
        ease: KAGE_EASE.framerEditorial,
      }}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  );
}
