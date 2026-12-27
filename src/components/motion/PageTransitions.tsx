"use client";

import { MotionConfig } from "framer-motion";
import { KAGE_EASE } from "@/lib/motion-config";

interface PageTransitionsProps {
  children: React.ReactNode;
}

/**
 * Provides unified reduced-motion aware Framer Motion context for the app.
 */
export function PageTransitions({ children }: PageTransitionsProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: KAGE_EASE.framerEditorial }}
    >
      {children}
    </MotionConfig>
  );
}
