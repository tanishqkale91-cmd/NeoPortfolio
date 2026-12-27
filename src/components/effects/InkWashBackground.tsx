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
 * Per-section Cherry Blossom Pink & Deep Violet Japanese editorial environment.
 * Lightweight SVG cherry-blossom branches, cloud ribbons, halftone bands, and
 * rose-violet ink washes keep every section rich without competing with copy.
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
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 68% 58% at 78% 30%, rgba(232,160,181,0.22), transparent 72%), radial-gradient(ellipse 52% 48% at 14% 82%, rgba(200,181,226,0.24), transparent 68%)",
            }}
          />
          {/* Distant cherry blossom branch arching from upper-left */}
          <svg
            viewBox="0 0 460 190"
            fill="none"
            className="absolute -left-6 top-0 hidden h-44 w-96 opacity-[0.22] lg:block"
          >
            <path
              d="M-12 22 C74 30, 160 66, 248 44 C308 30, 356 54, 420 90"
              stroke="#302630"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M122 44 C148 20, 184 14, 218 18"
              stroke="#302630"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M248 44 C272 70, 286 92, 306 120"
              stroke="#7654A8"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Minimalist cherry blossoms along branch */}
            <circle cx="96" cy="36" r="10" fill="#E8A0B5" fillOpacity="0.85" />
            <circle cx="112" cy="52" r="7" fill="#C8B5E2" fillOpacity="0.85" />
            <circle cx="182" cy="18" r="9" fill="#E8A0B5" fillOpacity="0.9" />
            <circle cx="246" cy="42" r="12" fill="#D88FA8" fillOpacity="0.82" />
            <circle cx="278" cy="64" r="8" fill="#E8A0B5" fillOpacity="0.85" />
            <circle cx="348" cy="56" r="10" fill="#C8B5E2" fillOpacity="0.8" />
          </svg>
          {/* Faint distant mountain silhouette anchoring bottom horizon */}
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-x-0 bottom-0 h-28 w-full opacity-[0.09] md:h-36"
          >
            <path
              d="M0 160 L0 124 L140 82 L280 116 L470 52 L650 110 L830 68 L1040 118 L1240 60 L1440 108 L1440 160 Z"
              fill="#7654A8"
            />
            <path
              d="M0 160 L0 138 L220 102 L420 132 L680 86 L940 136 L1190 96 L1440 128 L1440 160 Z"
              fill="#211C26"
              fillOpacity="0.45"
            />
          </svg>
          {/* Subtle Seigaiha wave margin patch lower-left */}
          <svg
            className="absolute -bottom-8 -left-10 h-[340px] w-[440px] opacity-[0.07]"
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
                <g fill="none" stroke="#7654A8" strokeWidth="1.2">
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
                "radial-gradient(ellipse 62% 55% at 82% 28%, rgba(232,160,181,0.16), transparent 72%), radial-gradient(ellipse 50% 42% at 10% 76%, rgba(200,181,226,0.22), transparent 70%)",
            }}
          />
          <svg
            viewBox="0 0 600 600"
            fill="none"
            className="kage-wash-drift absolute -left-24 top-12 hidden h-[520px] w-[520px] opacity-[0.09] lg:block"
          >
            <circle cx="300" cy="300" r="220" stroke="#302630" strokeWidth="1.4" />
            <circle
              cx="300"
              cy="300"
              r="160"
              stroke="#7654A8"
              strokeWidth="1.2"
              strokeDasharray="6 6"
            />
            <line x1="60" y1="300" x2="540" y2="300" stroke="#302630" strokeWidth="0.9" />
            <line x1="300" y1="60" x2="300" y2="540" stroke="#302630" strokeWidth="0.9" />
          </svg>
          <div
            className="kage-wash-drift kage-sakura-wash absolute -right-12 top-6 h-[380px] w-[380px] opacity-[0.22] md:h-[480px] md:w-[480px]"
            style={{
              backgroundImage:
                "url('/images/textures/vermilion-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "top right",
            }}
          />
          <svg
            className="absolute bottom-8 right-0 h-[460px] w-[440px] opacity-[0.06]"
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
                <g fill="none" stroke="#5B3D86" strokeWidth="0.95">
                  <path d="M24 0L48 24L24 48L0 24Z" />
                  <path d="M24 0V48M0 24H48M0 0L48 48M48 0L0 48" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#asanoha-${uid})`} />
          </svg>
          <span className="absolute bottom-12 left-6 hidden border border-[#7654A8]/40 px-1.5 py-2 type-kanji-annotation text-[#7654A8]/60 kage-vertical-text xl:inline-flex">
            志・桜構
          </span>
        </>
      )}

      {variant === "arsenal" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 72% 56% at 15% 22%, rgba(200,181,226,0.22), transparent 72%), radial-gradient(ellipse 60% 48% at 90% 80%, rgba(232,160,181,0.18), transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(48,38,48,0.045) 1px, transparent 1px)",
              backgroundSize: "100% 56px",
            }}
          />
          <div
            className="kage-wash-drift absolute -bottom-10 -left-10 h-[380px] w-[380px] -scale-y-100 opacity-[0.18] md:h-[480px] md:w-[480px]"
            style={{
              backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              filter: "hue-rotate(270deg) saturate(0.45)",
            }}
          />
          <svg
            className="absolute right-0 top-0 h-[420px] w-[460px] opacity-[0.065]"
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
                  stroke="#5B3D86"
                  strokeWidth="1.05"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#kikko-${uid})`} />
          </svg>
          <div className="absolute left-6 top-8 hidden h-8 w-8 border-l-2 border-t-2 border-[#302630]/24 xl:block" />
          <div className="absolute bottom-8 right-6 hidden h-8 w-8 border-b-2 border-r-2 border-[#7654A8]/35 xl:block" />
          <span className="absolute bottom-14 right-8 hidden font-jp text-[9rem] font-black leading-none text-[#7654A8]/10 xl:block">
            具
          </span>
        </>
      )}

      {variant === "projects" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 56% 36% at 86% 18%, rgba(232,160,181,0.16), transparent 72%), radial-gradient(ellipse 58% 34% at 14% 58%, rgba(200,181,226,0.2), transparent 70%), radial-gradient(ellipse 50% 30% at 80% 82%, rgba(118,84,168,0.09), transparent 72%)",
            }}
          />
          <div className="absolute inset-y-12 left-[4%] hidden w-[92%] border-x border-[#302630]/[0.06] lg:block" />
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
          <div
            className="absolute -left-12 top-24 h-[360px] w-[360px] opacity-[0.14] md:h-[460px] md:w-[460px]"
            style={{
              backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              filter: "hue-rotate(270deg) saturate(0.45)",
            }}
          />
          <svg
            className="absolute right-0 top-[20%] h-[680px] w-[280px] opacity-[0.055]"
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
                <g fill="none" stroke="#7654A8" strokeWidth="1.15">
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
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 68% 52% at 22% 24%, rgba(232,160,181,0.16), transparent 72%), radial-gradient(ellipse 58% 48% at 86% 78%, rgba(200,181,226,0.2), transparent 70%)",
            }}
          />
          <svg
            viewBox="0 0 180 620"
            fill="none"
            className="kage-bamboo-sway absolute left-0 top-0 hidden h-full w-40 opacity-[0.095] lg:block"
          >
            <path d="M46 0 L38 620" stroke="#302630" strokeWidth="5" />
            <path d="M36 120 L52 120 M34 260 L50 260 M32 400 L48 400 M30 530 L46 530" stroke="#302630" strokeWidth="2.5" />
            <path d="M44 120 C76 104, 108 98, 134 106" stroke="#302630" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M42 260 C72 246, 102 252, 128 268" stroke="#7654A8" strokeWidth="2" strokeLinecap="round" />
            <path d="M92 0 L102 620" stroke="#564959" strokeWidth="3.2" />
            <path d="M88 180 L104 180 M92 340 L108 340 M96 490 L112 490" stroke="#564959" strokeWidth="2" />
          </svg>
          <span className="absolute -bottom-8 right-[4%] hidden select-none font-jp text-[clamp(11rem,17vw,17rem)] font-black leading-none text-[#7654A8]/[0.045] lg:block">
            稽古
          </span>
          <div className="absolute inset-x-0 top-12 hidden h-px bg-[#7654A8]/22 lg:block" />
          <div className="absolute inset-x-0 bottom-12 hidden h-px bg-[#E8A0B5]/35 lg:block" />
        </>
      )}

      {variant === "experience" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 68% 42% at 50% 62%, rgba(247,240,232,0.5), transparent 72%), radial-gradient(ellipse 46% 32% at 12% 84%, rgba(232,160,181,0.16), transparent 72%)",
            }}
          />
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            fill="none"
            className="absolute inset-x-0 bottom-0 h-52 w-full opacity-[0.09]"
          >
            <path
              d="M0 240 L0 180 L190 94 L390 164 L620 64 L850 154 L1090 78 L1310 150 L1440 112 L1440 240 Z"
              fill="#7654A8"
            />
            <path
              d="M0 240 L180 148 L430 198 L720 112 L1010 188 L1280 126 L1440 174 L1440 240 Z"
              fill="#211C26"
              fillOpacity="0.4"
            />
          </svg>
          <div
            className="kage-sakura-wash absolute -right-10 bottom-8 h-[340px] w-[340px] rotate-90 opacity-[0.2] md:h-[420px] md:w-[420px]"
            style={{
              backgroundImage:
                "url('/images/textures/vermilion-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
            }}
          />
          <span className="absolute left-6 top-[46%] hidden font-jp text-[8rem] font-black leading-none text-[#7654A8]/10 xl:block">
            道
          </span>
        </>
      )}

      {variant === "contact" && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 65% 58% at 24% 40%, rgba(232,160,181,0.18), transparent 70%), radial-gradient(ellipse 52% 48% at 88% 72%, rgba(200,181,226,0.22), transparent 72%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.3]"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(118,84,168,0.06) 1px, transparent 1px)",
              backgroundSize: "100% 42px",
            }}
          />
          <span className="absolute -bottom-8 left-[3%] hidden select-none font-jp text-[clamp(14rem,22vw,22rem)] font-black leading-none text-[#211C26]/[0.04] lg:block">
            文
          </span>
          <svg
            viewBox="0 0 420 420"
            fill="none"
            className="kage-wash-drift absolute -right-24 top-8 h-[390px] w-[390px] opacity-[0.14] md:h-[540px] md:w-[540px]"
          >
            <circle
              cx="210"
              cy="210"
              r="164"
              stroke="#302630"
              strokeWidth="22"
              strokeLinecap="round"
              strokeDasharray="860 190"
              transform="rotate(-38 210 210)"
            />
            <circle
              cx="210"
              cy="210"
              r="164"
              stroke="#E8A0B5"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="260 790"
              transform="rotate(24 210 210)"
              opacity="0.88"
            />
          </svg>
          <div
            className="absolute -left-10 bottom-0 h-[360px] w-[360px] -scale-y-100 opacity-[0.18] md:h-[460px] md:w-[460px]"
            style={{
              backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "top left",
              filter: "hue-rotate(270deg) saturate(0.45)",
            }}
          />
        </>
      )}
    </div>
  );
}
