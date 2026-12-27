"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { KAGE_SPRING } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

type InkButtonVariant = "primary" | "secondary" | "ink";

interface BaseProps {
  variant?: InkButtonVariant;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

type AnchorProps = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type ButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type InkButtonProps = AnchorProps | ButtonProps;

const VARIANT_MAP: Record<InkButtonVariant, string> = {
  primary: "kage-btn kage-btn-primary",
  secondary: "kage-btn kage-btn-secondary",
  ink: "kage-btn kage-btn-ink",
};

/**
 * Unified Neo-Brutalist tactile button/link with optional subtle magnetic hover.
 */
export function InkButton(props: InkButtonProps) {
  const { variant = "primary", magnetic = false, className, children } = props;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, KAGE_SPRING.magnetic);
  const sy = useSpring(y, KAGE_SPRING.magnetic);
  const elRef = useRef<HTMLElement | null>(null);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!magnetic || e.pointerType !== "mouse" || !elRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = elRef.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.11);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.14);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const mergedClass = cn(VARIANT_MAP[variant], "h-12 px-6 type-button", className);

  if (typeof props.href === "string") {
    const { href, onClick, target, rel, ...rest } = props;
    // Strip non-motion props safely
    void rest;
    return (
      <motion.a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        style={magnetic ? { x: sx, y: sy } : undefined}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={mergedClass}
      >
        {children}
      </motion.a>
    );
  }

  const { type = "button", disabled, onClick, "aria-label": ariaLabel } = props;
  return (
    <motion.button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      style={magnetic ? { x: sx, y: sy } : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={mergedClass}
    >
      {children}
    </motion.button>
  );
}
