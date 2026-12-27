"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface JapaneseAmbientEffectsProps {
  preset?: "origin" | "margin" | "closing";
  className?: string;
}

const SPECKS_BY_PRESET = {
  origin: [
    { left: "12%", top: "26%", size: "h-1.5 w-1.5", dur: "11s", delay: "0s" },
    { left: "44%", top: "74%", size: "h-1 w-1", dur: "14s", delay: "2.2s" },
    { left: "89%", top: "22%", size: "h-1.5 w-1.5", dur: "12s", delay: "1.1s" },
  ],
  margin: [
    { left: "6%", top: "28%", size: "h-1 w-1", dur: "13s", delay: "0.8s" },
    { left: "94%", top: "62%", size: "h-1.5 w-1.5", dur: "15s", delay: "2.8s" },
  ],
  closing: [
    { left: "16%", top: "32%", size: "h-1.5 w-1.5", dur: "12s", delay: "0.4s" },
    { left: "78%", top: "20%", size: "h-1 w-1", dur: "14s", delay: "1.9s" },
    { left: "84%", top: "76%", size: "h-1.5 w-1.5", dur: "13s", delay: "3.2s" },
  ],
};

/**
 * Selective Japanese atmospheric accents — tiny drifting ink dust, subtle
 * maple silhouette stamps, and restrained vermilion stroke marks placed in
 * non-reading margins for depth without visual noise.
 */
export function JapaneseAmbientEffects({
  preset = "margin",
  className,
}: JapaneseAmbientEffectsProps) {
  const specks = SPECKS_BY_PRESET[preset];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none",
        className
      )}
    >
      {specks.map((speck) => (
        <span
          key={`${preset}-${speck.left}-${speck.top}`}
          className={cn(
            "kage-ink-speck absolute hidden rounded-full bg-[#211C26]/40 sm:block",
            speck.size
          )}
          style={{
            left: speck.left,
            top: speck.top,
            animationDuration: speck.dur,
            animationDelay: speck.delay,
          }}
        />
      ))}

      {preset === "origin" && (
        <Image
          src="/images/hero/maple-leaf-single.webp"
          alt=""
          width={180}
          height={173}
          className="kage-float-slow kage-sakura-wash absolute right-[3%] top-[14%] hidden h-auto w-8 rotate-[28deg] opacity-[0.18] lg:block"
        />
      )}

      {preset === "closing" && (
        <Image
          src="/images/hero/maple-leaf-single.webp"
          alt=""
          width={180}
          height={173}
          className="kage-float-slow kage-sakura-wash absolute bottom-16 right-[8%] hidden h-auto w-12 -rotate-[18deg] opacity-[0.22] md:block"
        />
      )}
    </div>
  );
}
