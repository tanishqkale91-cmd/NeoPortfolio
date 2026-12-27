"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export type InkWashVariant =
  | "hero"
  | "about"
  | "arsenal"
  | "projects"
  | "experience"
  | "contact";

interface InkWashBackgroundProps {
  variant: InkWashVariant;
  className?: string;
}

/**
 * Reusable per-section Japanese Sumi-e ink-wash & geometric motif layer.
 * Every section receives its own distinct composition — zero repeated templates
 * and whisper-subtle opacity so content contrast stays crisp.
 */
export function InkWashBackground({
  variant,
  className,
}: InkWashBackgroundProps) {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-0 overflow-hidden select-none",
        className
      )}
    >
      {variant === "hero" && (
        <>
          {/* Soft warm paper discoloration wash */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 68% 58% at 78% 36%, rgba(184,154,96,0.14), transparent 70%), radial-gradient(ellipse 52% 48% at 14% 82%, rgba(200,50,41,0.06), transparent 68%)",
            }}
          />
          {/* Subtle Seigaiha geometric wave patch on lower-left margin */}
          <svg
            className="absolute -bottom-8 -left-10 h-[340px] w-[420px] opacity-[0.045]"
            style={{
              maskImage:
                "radial-gradient(ellipse at 25% 80%, black 20%, transparent 72%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 25% 80%, black 20%, transparent 72%)",
            }}
          >
            <defs>
              <pattern
                id={`seigaiha-${uid}`}
                width="48"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <g fill="none" stroke="#171512" strokeWidth="1.2">
                  <circle cx="24" cy="24" r="22" />
                  <circle cx="24" cy="24" r="15" />
                  <circle cx="24" cy="24" r="8" />
                  <circle cx="0" cy="12" r="22" />
                  <circle cx="0" cy="12" r="15" />
                  <circle cx="0" cy="12" r="8" />
                  <circle cx="48" cy="12" r="22" />
                  <circle cx="48" cy="12" r="15" />
                  <circle cx="48" cy="12" r="8" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#seigaiha-${uid})`} />
          </svg>
          {/* Faint sumi-e brushstroke arc anchoring hero left edge */}
          <svg
            viewBox="0 0 260 20"
            fill="none"
            className="absolute left-4 top-[18%] hidden h-4 w-56 opacity-[0.09] lg:block"
          >
            <path
              d="M4 12C70 4 170 15 256 7"
              stroke="#171512"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </>
      )}

      {variant === "about" && (
        <>
          {/* Irregular warm discoloration wash behind study side */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 62% 55% at 82% 28%, rgba(232,221,200,0.72), transparent 72%), radial-gradient(ellipse 50% 42% at 10% 76%, rgba(168,155,135,0.14), transparent 70%)",
            }}
          />
          {/* Vermilion ink splash peeking upper-right */}
          <div
            className="kage-wash-drift absolute -right-12 top-6 h-[360px] w-[360px] opacity-[0.22] md:h-[460px] md:w-[460px]"
            style={{
              backgroundImage:
                "url('/images/textures/vermilion-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "top right",
            }}
          />
          {/* Subtle Asanoha geometric lattice behind right column */}
          <svg
            className="absolute bottom-8 right-0 h-[440px] w-[420px] opacity-[0.042]"
            style={{
              maskImage:
                "radial-gradient(ellipse at 85% 60%, black 18%, transparent 72%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 85% 60%, black 18%, transparent 72%)",
            }}
          >
            <defs>
              <pattern
                id={`asanoha-${uid}`}
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <g fill="none" stroke="#171512" strokeWidth="0.9">
                  <path d="M24 0L48 24L24 48L0 24Z" />
                  <path d="M24 0V48M0 24H48M0 0L48 48M48 0L0 48" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#asanoha-${uid})`} />
          </svg>
          {/* Quiet vermilion editorial margin seal */}
          <span className="absolute bottom-12 left-6 hidden border border-[#8F2825]/30 px-1.5 py-2 font-jp text-xs font-bold text-[#8F2825]/40 kage-vertical-text tracking-[0.26em] xl:inline-flex">
            志・構想
          </span>
        </>
      )}

      {variant === "arsenal" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 70% 55% at 15% 22%, rgba(242,235,221,0.58), transparent 72%), radial-gradient(ellipse 60% 48% at 90% 80%, rgba(168,155,135,0.16), transparent 70%)",
            }}
          />
          {/* Sumi ink stain along lower-left corner */}
          <div
            className="kage-wash-drift absolute -bottom-10 -left-10 h-[360px] w-[360px] -scale-y-100 opacity-[0.18] md:h-[460px] md:w-[460px]"
            style={{
              backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
          {/* Kikko hexagon geometric lattice tucked softly at top-right */}
          <svg
            className="absolute right-0 top-0 h-[380px] w-[420px] opacity-[0.045]"
            style={{
              maskImage:
                "radial-gradient(ellipse at 85% 22%, black 22%, transparent 72%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 85% 22%, black 22%, transparent 72%)",
            }}
          >
            <defs>
              <pattern
                id={`kikko-${uid}`}
                width="40"
                height="34.64"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M20 0L40 10V24.64L20 34.64L0 24.64V10Z"
                  fill="none"
                  stroke="#524B42"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#kikko-${uid})`} />
          </svg>
          {/* Subtle vertical margin kanji */}
          <span className="absolute right-5 bottom-16 hidden font-jp text-7xl font-black text-[#A89B87]/12 xl:block">
            鍛
          </span>
        </>
      )}

      {variant === "projects" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 56% 36% at 86% 18%, rgba(200,50,41,0.055), transparent 72%), radial-gradient(ellipse 58% 34% at 14% 58%, rgba(184,154,96,0.09), transparent 70%), radial-gradient(ellipse 50% 30% at 80% 82%, rgba(23,22,19,0.04), transparent 72%)",
            }}
          />
          {/* Faint sumi-e ink wash upper-left */}
          <div
            className="absolute -left-12 top-24 h-[340px] w-[340px] opacity-[0.14] md:h-[440px] md:w-[440px]"
            style={{
              backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
          {/* Subtle vertical Seigaiha rib along right edge */}
          <svg
            className="absolute right-0 top-[22%] h-[600px] w-[260px] opacity-[0.036]"
            style={{
              maskImage: "linear-gradient(to left, black, transparent)",
              WebkitMaskImage: "linear-gradient(to left, black, transparent)",
            }}
          >
            <defs>
              <pattern
                id={`proj-seigaiha-${uid}`}
                width="48"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <g fill="none" stroke="#171512" strokeWidth="1.1">
                  <circle cx="24" cy="24" r="22" />
                  <circle cx="24" cy="24" r="14" />
                  <circle cx="0" cy="12" r="22" />
                  <circle cx="48" cy="12" r="22" />
                </g>
              </pattern>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill={`url(#proj-seigaiha-${uid})`}
            />
          </svg>
        </>
      )}

      {variant === "experience" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 68% 42% at 50% 62%, rgba(242,235,221,0.45), transparent 72%), radial-gradient(ellipse 46% 32% at 12% 84%, rgba(200,50,41,0.055), transparent 72%)",
            }}
          />
          {/* Quiet vermilion wash lower-right anchoring end of timeline */}
          <div
            className="absolute -right-10 bottom-8 h-[320px] w-[320px] rotate-90 opacity-[0.18] md:h-[400px] md:w-[400px]"
            style={{
              backgroundImage:
                "url('/images/textures/vermilion-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
        </>
      )}

      {variant === "contact" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 65% 58% at 24% 40%, rgba(184,154,96,0.11), transparent 70%), radial-gradient(ellipse 52% 48% at 88% 72%, rgba(200,50,41,0.06), transparent 72%)",
            }}
          />
          {/* Architectural Enso ring (crisp incomplete ink circle) anchoring closing chapter */}
          <svg
            viewBox="0 0 420 420"
            fill="none"
            className="kage-wash-drift absolute -right-24 top-10 h-[380px] w-[380px] opacity-[0.08] md:h-[520px] md:w-[520px]"
          >
            <circle
              cx="210"
              cy="210"
              r="164"
              stroke="#171512"
              strokeWidth="22"
              strokeLinecap="round"
              strokeDasharray="860 190"
              transform="rotate(-38 210 210)"
            />
            <circle
              cx="210"
              cy="210"
              r="164"
              stroke="#C8322B"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="240 810"
              transform="rotate(24 210 210)"
              opacity="0.7"
            />
          </svg>
          {/* Corner sumi-e ink bleed bottom-left */}
          <div
            className="absolute -left-10 bottom-0 h-[340px] w-[340px] -scale-y-100 opacity-[0.2] md:h-[440px] md:w-[440px]"
            style={{
              backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "top left",
            }}
          />
        </>
      )}
    </div>
  );
}
