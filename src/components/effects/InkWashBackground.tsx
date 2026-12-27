"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export type InkWashVariant =
  | "hero"
  | "about"
  | "arsenal"
  | "projects"
  | "activity"
  | "experience"
  | "contact";

interface InkWashBackgroundProps {
  variant: InkWashVariant;
  className?: string;
}

/**
 * Per-section Japanese editorial environment layer.
 * Every chapter carries its own lightweight SVG line-art, woodblock motif,
 * halftone band, and sumi-e ink wash so no section sits on bare empty ivory.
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
          {/* Autumn forest atmospheric warm & vermilion washes */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 68% 58% at 78% 32%, rgba(200,50,43,0.085), transparent 72%), radial-gradient(ellipse 52% 48% at 14% 82%, rgba(185,154,98,0.14), transparent 68%)",
            }}
          />
          {/* Subtle woodblock autumn maple branch silhouette arching top-left */}
          <svg
            viewBox="0 0 420 180"
            fill="none"
            className="absolute -left-6 top-0 hidden h-40 w-80 opacity-[0.09] lg:block"
          >
            <path
              d="M-10 18 C72 28, 152 62, 238 42 C292 30, 342 54, 392 86"
              stroke="#171512"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M118 42 C142 18, 178 12, 210 16"
              stroke="#171512"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M238 42 C260 66, 276 86, 294 114"
              stroke="#8F2825"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          {/* Faint distant mountain silhouette anchoring bottom horizon */}
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-x-0 bottom-0 h-28 w-full opacity-[0.075] md:h-36"
          >
            <path
              d="M0 160 L0 124 L140 82 L280 116 L470 52 L650 110 L830 68 L1040 118 L1240 60 L1440 108 L1440 160 Z"
              fill="#524B42"
            />
            <path
              d="M0 160 L0 138 L220 102 L420 132 L680 86 L940 136 L1190 96 L1440 128 L1440 160 Z"
              fill="#171512"
              fillOpacity="0.45"
            />
          </svg>
          {/* Subtle Seigaiha wave margin patch lower-left */}
          <svg
            className="absolute -bottom-8 -left-10 h-[340px] w-[440px] opacity-[0.06]"
            style={{
              maskImage:
                "radial-gradient(ellipse at 25% 80%, black 22%, transparent 74%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 25% 80%, black 22%, transparent 74%)",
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
        </>
      )}

      {variant === "about" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 62% 55% at 82% 28%, rgba(232,221,200,0.74), transparent 72%), radial-gradient(ellipse 50% 42% at 10% 76%, rgba(168,155,135,0.18), transparent 70%)",
            }}
          />
          {/* Subtle architectural compass / drafting arcs */}
          <svg
            viewBox="0 0 600 600"
            fill="none"
            className="kage-wash-drift absolute -left-24 top-12 hidden h-[520px] w-[520px] opacity-[0.075] lg:block"
          >
            <circle cx="300" cy="300" r="220" stroke="#171512" strokeWidth="1.4" />
            <circle
              cx="300"
              cy="300"
              r="160"
              stroke="#8F2825"
              strokeWidth="1.1"
              strokeDasharray="6 6"
            />
            <line x1="60" y1="300" x2="540" y2="300" stroke="#171512" strokeWidth="0.9" />
            <line x1="300" y1="60" x2="300" y2="540" stroke="#171512" strokeWidth="0.9" />
          </svg>
          {/* Vermilion ink splash peeking upper-right */}
          <div
            className="kage-wash-drift absolute -right-12 top-6 h-[380px] w-[380px] opacity-[0.24] md:h-[480px] md:w-[480px]"
            style={{
              backgroundImage:
                "url('/images/textures/vermilion-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "top right",
            }}
          />
          {/* Asanoha geometric lattice behind right column */}
          <svg
            className="absolute bottom-8 right-0 h-[460px] w-[440px] opacity-[0.055]"
            style={{
              maskImage:
                "radial-gradient(ellipse at 85% 60%, black 20%, transparent 74%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 85% 60%, black 20%, transparent 74%)",
            }}
          >
            <defs>
              <pattern
                id={`asanoha-${uid}`}
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <g fill="none" stroke="#171512" strokeWidth="0.95">
                  <path d="M24 0L48 24L24 48L0 24Z" />
                  <path d="M24 0V48M0 24H48M0 0L48 48M48 0L0 48" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#asanoha-${uid})`} />
          </svg>
          <span className="absolute bottom-12 left-6 hidden border border-[#8F2825]/35 px-1.5 py-2 type-kanji-annotation text-[#8F2825]/50 kage-vertical-text xl:inline-flex">
            志・構想
          </span>
        </>
      )}

      {variant === "arsenal" && (
        <>
          {/* Japanese archival technical-document atmosphere */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 72% 56% at 15% 22%, rgba(242,232,213,0.62), transparent 72%), radial-gradient(ellipse 60% 48% at 90% 80%, rgba(168,155,135,0.22), transparent 70%)",
            }}
          />
          {/* Faint archival horizontal ruling lines */}
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(23,21,18,0.045) 1px, transparent 1px)",
              backgroundSize: "100% 56px",
            }}
          />
          {/* Sumi ink stain along lower-left corner */}
          <div
            className="kage-wash-drift absolute -bottom-10 -left-10 h-[380px] w-[380px] -scale-y-100 opacity-[0.2] md:h-[480px] md:w-[480px]"
            style={{
              backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
          {/* Kikko hexagon geometric lattice tucked at top-right */}
          <svg
            className="absolute right-0 top-0 h-[420px] w-[460px] opacity-[0.06]"
            style={{
              maskImage:
                "radial-gradient(ellipse at 85% 22%, black 24%, transparent 74%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 85% 22%, black 24%, transparent 74%)",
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
                  strokeWidth="1.05"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#kikko-${uid})`} />
          </svg>
          {/* Technical corner registration brackets */}
          <div className="absolute left-6 top-8 hidden h-8 w-8 border-l-2 border-t-2 border-[#171512]/22 xl:block" />
          <div className="absolute bottom-8 right-6 hidden h-8 w-8 border-b-2 border-r-2 border-[#8F2825]/30 xl:block" />
          <span className="absolute bottom-14 right-8 hidden font-jp text-[9rem] font-black leading-none text-[#A89B87]/14 xl:block">
            具
          </span>
        </>
      )}

      {variant === "projects" && (
        <>
          {/* Manga exhibition gallery atmosphere */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 56% 36% at 86% 18%, rgba(200,50,43,0.068), transparent 72%), radial-gradient(ellipse 58% 34% at 14% 58%, rgba(185,154,98,0.12), transparent 70%), radial-gradient(ellipse 50% 30% at 80% 82%, rgba(23,21,19,0.055), transparent 72%)",
            }}
          />
          {/* Faint gallery panel framing rules */}
          <div className="absolute inset-y-12 left-[4%] hidden w-[92%] border-x border-[#171512]/[0.055] lg:block" />
          {/* Diagonal manga screentone halftone band */}
          <div
            className="absolute right-0 top-[34%] h-[360px] w-[38%] opacity-[0.075]"
            style={{
              backgroundImage: "url('/images/textures/halftone.webp')",
              backgroundSize: "14px 14px",
              maskImage:
                "linear-gradient(125deg, transparent 20%, black 75%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(125deg, transparent 20%, black 75%, transparent 100%)",
            }}
          />
          {/* Faint sumi-e ink wash upper-left */}
          <div
            className="absolute -left-12 top-24 h-[360px] w-[360px] opacity-[0.16] md:h-[460px] md:w-[460px]"
            style={{
              backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
          {/* Vertical Seigaiha rib along right edge */}
          <svg
            className="absolute right-0 top-[20%] h-[680px] w-[280px] opacity-[0.048]"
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
                <g fill="none" stroke="#171512" strokeWidth="1.15">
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

      {variant === "activity" && (
        <>
          {/* Japanese training-journal archival backdrop */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 68% 52% at 22% 24%, rgba(241,231,211,0.72), transparent 72%), radial-gradient(ellipse 58% 48% at 86% 78%, rgba(185,154,96,0.16), transparent 70%)",
            }}
          />
          {/* Faint bamboo silhouette stems along left edge */}
          <svg
            viewBox="0 0 180 620"
            fill="none"
            className="absolute left-0 top-0 hidden h-full w-40 opacity-[0.065] lg:block"
          >
            <path d="M46 0 L38 620" stroke="#171512" strokeWidth="5" />
            <path d="M36 120 L52 120 M34 260 L50 260 M32 400 L48 400 M30 530 L46 530" stroke="#171512" strokeWidth="2.5" />
            <path d="M44 120 C76 104, 108 98, 134 106" stroke="#171512" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M42 260 C72 246, 102 252, 128 268" stroke="#B8322A" strokeWidth="2" strokeLinecap="round" />
            <path d="M92 0 L102 620" stroke="#756B5D" strokeWidth="3.2" />
            <path d="M88 180 L104 180 M92 340 L108 340 M96 490 L112 490" stroke="#756B5D" strokeWidth="2" />
          </svg>
          {/* Large muted training kanji watermark */}
          <span className="absolute -bottom-8 right-[4%] hidden select-none font-jp text-[clamp(11rem,17vw,17rem)] font-black leading-none text-[#171512]/[0.038] lg:block">
            稽古
          </span>
          {/* Subtle gold hairline archive ticks */}
          <div className="absolute inset-x-0 top-12 hidden h-px bg-[#B99A60]/25 lg:block" />
          <div className="absolute inset-x-0 bottom-12 hidden h-px bg-[#B99A60]/25 lg:block" />
        </>
      )}

      {variant === "experience" && (
        <>
          {/* Historical record & mountain journey atmosphere */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 68% 42% at 50% 62%, rgba(242,232,213,0.48), transparent 72%), radial-gradient(ellipse 46% 32% at 12% 84%, rgba(200,50,43,0.068), transparent 72%)",
            }}
          />
          {/* Mid-page faint woodblock mountain silhouettes */}
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-x-0 bottom-0 h-52 w-full opacity-[0.075]"
          >
            <path
              d="M0 240 L0 180 L190 94 L390 164 L620 64 L850 154 L1090 78 L1310 150 L1440 112 L1440 240 Z"
              fill="#524B42"
            />
            <path
              d="M0 240 L180 148 L430 198 L720 112 L1010 188 L1280 126 L1440 174 L1440 240 Z"
              fill="#171512"
              fillOpacity="0.4"
            />
          </svg>
          {/* Quiet vermilion wash lower-right anchoring timeline end */}
          <div
            className="absolute -right-10 bottom-8 h-[340px] w-[340px] rotate-90 opacity-[0.2] md:h-[420px] md:w-[420px]"
            style={{
              backgroundImage:
                "url('/images/textures/vermilion-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
          <span className="absolute left-6 top-[46%] hidden font-jp text-[8rem] font-black leading-none text-[#A89B87]/12 xl:block">
            道
          </span>
        </>
      )}

      {variant === "contact" && (
        <>
          {/* Traditional Japanese correspondence desk atmosphere */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 65% 58% at 24% 40%, rgba(185,154,98,0.14), transparent 70%), radial-gradient(ellipse 52% 48% at 88% 72%, rgba(200,50,43,0.075), transparent 72%)",
            }}
          />
          {/* Subtle horizontal correspondence paper ruling lines */}
          <div
            className="absolute inset-0 opacity-[0.3]"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(143,40,37,0.06) 1px, transparent 1px)",
              backgroundSize: "100% 42px",
            }}
          />
          {/* Large muted Japanese character representing correspondence */}
          <span className="absolute -bottom-8 left-[3%] hidden select-none font-jp text-[clamp(14rem,22vw,22rem)] font-black leading-none text-[#171512]/[0.04] lg:block">
            文
          </span>
          {/* Architectural Enso ring anchoring closing chapter */}
          <svg
            viewBox="0 0 420 420"
            fill="none"
            className="kage-wash-drift absolute -right-24 top-8 h-[390px] w-[390px] opacity-[0.1] md:h-[540px] md:w-[540px]"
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
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="240 810"
              transform="rotate(24 210 210)"
              opacity="0.78"
            />
          </svg>
          {/* Corner sumi-e ink bleed bottom-left */}
          <div
            className="absolute -left-10 bottom-0 h-[360px] w-[360px] -scale-y-100 opacity-[0.22] md:h-[460px] md:w-[460px]"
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
