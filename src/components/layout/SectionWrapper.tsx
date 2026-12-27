"use client";

import { ScrollChapter } from "@/components/motion/ScrollChapter";
import {
  InkWashBackground,
  type InkWashVariant,
} from "@/components/effects/InkWashBackground";
import { JapaneseAmbientEffects } from "@/components/effects/JapaneseAmbientEffects";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  ariaLabel: string;
  inkVariant: InkWashVariant;
  ambientPreset?: "origin" | "margin" | "closing";
  borderTop?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable section shell pairing ScrollChapter choreography with a unique
 * Sumi-e InkWashBackground composition and optional restrained ambient dust.
 */
export function SectionWrapper({
  id,
  ariaLabel,
  inkVariant,
  ambientPreset,
  borderTop = false,
  className,
  children,
}: SectionWrapperProps) {
  return (
    <ScrollChapter
      id={id}
      ariaLabel={ariaLabel}
      borderTop={borderTop}
      className={cn("relative z-10 overflow-x-clip", className)}
    >
      <InkWashBackground variant={inkVariant} />
      {ambientPreset && <JapaneseAmbientEffects preset={ambientPreset} />}
      {children}
    </ScrollChapter>
  );
}
