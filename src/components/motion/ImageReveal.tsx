"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { KAGE_EASE } from "@/lib/motion-config";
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
  immediate = false,
}: ImageRevealProps) {
  const reduced = useReducedMotion();

  if (reduced || immediate || direction === "none") {
    return <div className={cn("overflow-hidden", className)}>{children}</div>;
  }

  const initialOffset =
    direction === "left"
      ? { x: -18, y: 0 }
      : direction === "right"
        ? { x: 18, y: 0 }
        : { x: 0, y: 18 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.65,
        delay,
        ease: KAGE_EASE.framerEditorial,
      }}
      className={cn("overflow-hidden", className)}
    >
      <div className="h-full w-full">{children}</div>
    </motion.div>
  );
}
