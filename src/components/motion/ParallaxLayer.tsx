"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { KAGE_EASE } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

/**
 * Lightweight passive entrance wrapper (no scroll-scrub hijacking).
 * Preserves existing prop signature for clean section composition.
 */
export function ParallaxLayer({
  children,
  className,
}: ParallaxLayerProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, ease: KAGE_EASE.framerEditorial }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
