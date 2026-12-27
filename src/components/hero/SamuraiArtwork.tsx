"use client";

import Image from "next/image";
import { PORTFOLIO } from "@/data/portfolio";
import { LivingSamuraiScene } from "@/components/effects/LivingSamuraiScene";

/**
 * Restored original Gemini-generated Hero samurai illustration inside the
 * Neo-Brutalist manga cover plate with Sakura Pink & Deep Violet framing.
 * Zero video elements, zero scroll-linked pinning — subtle independent idle
 * breathing, parallax, and living character depth only.
 */
export function SamuraiArtwork() {
  return (
    <div className="relative flex flex-col justify-center py-4 lg:py-8">
      {/* Layer 1: Dominant Cherry Blossom Pink Japanese sun-disc breaking beyond artwork frame */}
      <div
        aria-hidden="true"
        data-hero-parallax="-16"
        className="kage-hero-sun pointer-events-none absolute -right-6 -top-4 z-0 h-[230px] w-[230px] rounded-full bg-[#E8A0B5] sm:-right-8 sm:-top-6 sm:h-[310px] sm:w-[310px] lg:-right-10 lg:-top-8 lg:h-[370px] lg:w-[370px]"
      >
        <span className="absolute -inset-3 rounded-full border border-[#302630]/32" />
        <span className="absolute -inset-7 hidden rounded-full border border-dashed border-[#7654A8]/45 sm:block" />
        <span className="absolute inset-5 rounded-full border border-[#F7F0E8]/35" />
      </div>

      {/* Layer 2: Japanese architectural torii & mountain ridge line-art illustration */}
      <svg
        viewBox="0 0 680 220"
        fill="none"
        aria-hidden="true"
        data-hero-parallax="-10"
        className="kage-hero-arch pointer-events-none absolute -left-8 -top-12 z-0 hidden h-[180px] w-[78%] opacity-[0.2] lg:block"
      >
        <path
          d="M0 198 L95 142 L180 176 L290 112 L410 166 L525 128 L660 192"
          stroke="#211C26"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M110 74 Q220 58 330 74"
          stroke="#211C26"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M132 94 H308"
          stroke="#5B3D86"
          strokeWidth="2.8"
          strokeLinecap="square"
        />
        <path
          d="M162 74 V168 M278 74 V168"
          stroke="#211C26"
          strokeWidth="3.2"
        />
        <line
          x1="460"
          y1="38"
          x2="510"
          y2="38"
          stroke="#5B3D86"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Layer 3: Halftone manga comic print backing offset behind lower-left */}
      <div
        aria-hidden="true"
        data-hero-parallax="-8"
        className="kage-hero-halftone pointer-events-none absolute bottom-12 -left-6 z-0 hidden h-[60%] w-[54%] opacity-[0.24] sm:block"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "13px 13px",
        }}
      />

      {/* Layer 4: Sweeping Japanese ink-brush strokes extending past both frame edges */}
      <svg
        viewBox="0 0 760 180"
        fill="none"
        aria-hidden="true"
        className="kage-hero-arc pointer-events-none absolute -left-20 bottom-10 z-0 hidden h-36 w-[124%] overflow-visible opacity-85 lg:block"
      >
        <path
          d="M8 148 C185 60, 465 18, 748 82"
          stroke="#211C26"
          strokeWidth="14"
          strokeLinecap="round"
          pathLength="100"
          className="kage-hero-arc-path"
        />
        <path
          d="M42 162 C230 82, 480 46, 720 102"
          stroke="#7654A8"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="100"
          className="kage-hero-arc-path"
        />
      </svg>

      {/* Upper-right expressive ink splash breaking outside sun edge */}
      <svg
        viewBox="0 0 260 90"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-24 z-20 hidden h-16 w-48 overflow-visible opacity-85 xl:block"
      >
        <path
          d="M12 68 C78 24, 156 14, 248 28"
          stroke="#211C26"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength="100"
          className="kage-hero-arc-path"
        />
      </svg>

      {/* Layer 5: Sakura rose-violet ink wash corner stain */}
      <div
        aria-hidden="true"
        data-hero-parallax="-12"
        className="kage-sakura-wash pointer-events-none absolute -right-10 -top-10 z-0 h-[280px] w-[280px] opacity-[0.34] sm:h-[360px] sm:w-[360px]"
        style={{
          backgroundImage: "url('/images/textures/vermilion-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top right",
        }}
      />

      {/* Top plate editorial indexing & architectural hairlines (padded clear of right pennant) */}
      <div className="kage-hero-meta relative z-20 mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#302630]/28 pb-2 pr-12 type-meta-micro text-[#564959] xl:pr-14">
        <span className="bg-[#F7F0E8]/94 px-2 py-0.5 kage-tabular">
          {PORTFOLIO.coordinatesLabel} ·{" "}
          <span className="text-[#5B3D86]">FIG. 01</span>
        </span>
        <span className="bg-[#F7F0E8]/94 px-2 py-0.5">
          COVER 01 {"//"} THE WANDERING SAMURAI{" "}
          <span className="ml-1.5 font-jp text-sm font-black text-[#7654A8]">
            武士
          </span>
        </span>
      </div>

      {/* Main dominant layered samurai cover plate with subtle editorial perspective */}
      <div className="kage-frame-float relative z-10 flex items-stretch gap-3.5">
        <div
          className="relative flex-1 transition-transform duration-500 ease-out hover:[transform:perspective(1400px)_rotateY(0deg)_rotateX(0deg)]"
          style={{
            transform: "perspective(1400px) rotateY(-1.6deg) rotateX(0.7deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Outer fine architectural registration border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 hidden border border-[#211C26]/24 sm:block"
          />

          {/* Offset soft lavender neo-brutalist plate backing */}
          <div
            aria-hidden="true"
            data-hero-parallax="-7"
            className="kage-hero-shadow pointer-events-none absolute -bottom-3.5 -right-3.5 h-full w-full border-[2.5px] border-[#302630] bg-[#C8B5E2] md:-bottom-4 md:-right-4"
          />

          {/* Restored Original Samurai Hero Illustration Frame */}
          <div className="kage-hero-art kage-deckle-shadow relative aspect-[1400/1010] w-full overflow-hidden border-[3px] border-[#211C26] bg-[#EFE5DB]">
            <div
              data-hero-parallax="5"
              className="kage-hero-art-img kage-hero-img-breathe relative h-full w-full"
            >
              <LivingSamuraiScene
                src="/images/hero/samurai-hero.webp"
                alt="Japanese neo-samurai ink illustration standing on a weathered bridge under maple trees overlooking a turquoise river and sun"
                variant="hero"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>

            {/* Subtle woodblock ink texture glaze */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.09] mix-blend-multiply"
              style={{
                backgroundImage: "url('/images/textures/ink-texture.webp')",
                backgroundSize: "320px 320px",
              }}
            />

            {/* Subtle bottom vignette band for editorial plate caption */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#211C26]/55 to-transparent"
            />
            <div className="pointer-events-none absolute bottom-3 left-24 right-4 hidden items-center justify-end gap-3 text-[#F7F0E8] sm:left-32 sm:flex md:right-20">
              <span className="type-meta-micro tracking-[0.18em] text-[#F7F0E8]/95">
                CH. 01 · SAKURA CROSSING
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-[#F7F0E8]/55" />
              <span className="font-jp text-xs font-bold tracking-[0.22em] text-[#F7F0E8]/95">
                影の始まり
              </span>
            </div>

            {/* Corner manga crop marks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-[2px] border-t-[2px] border-[#F7F0E8]/90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-[2px] border-t-[2px] border-[#F7F0E8]/90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-[2px] border-l-[2px] border-[#F7F0E8]/90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-[2px] border-r-[2px] border-[#F7F0E8]/90"
            />
          </div>

          {/* Prominent rotating Japanese hanko mon seal overlapping upper-left */}
          <div
            aria-hidden="true"
            data-hero-parallax="14"
            className="kage-hero-meta pointer-events-none absolute -left-5 -top-5 z-20 hidden h-16 w-16 items-center justify-center rounded-full border-[2.5px] border-[#211C26] bg-[#F7F0E8] shadow-[4px_4px_0_#7654A8] sm:flex lg:-left-7 lg:-top-7 lg:h-[78px] lg:w-[78px]"
          >
            <svg
              viewBox="0 0 80 80"
              className="kage-seal-spin absolute inset-0 h-full w-full"
            >
              <circle
                cx="40"
                cy="40"
                r="33"
                fill="none"
                stroke="#7654A8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
            <span className="font-jp text-xl font-black text-[#7654A8] lg:text-2xl">
              影
            </span>
          </div>

          {/* Secondary square deep-violet hanko stamp tucked lower-right of frame */}
          <div
            aria-hidden="true"
            data-hero-parallax="10"
            className="kage-hero-meta pointer-events-none absolute -bottom-3 right-6 z-20 hidden h-11 w-11 items-center justify-center border-[2px] border-[#211C26] bg-[#7654A8] font-jp text-lg font-black text-[#F7F0E8] shadow-[3px_3px_0_#211C26] md:flex"
          >
            印
          </div>

          {/* Independent Foreground Hue-Shifted Blossom Cluster — lower-left */}
          <div
            data-hero-parallax="22"
            className="kage-hero-leaves kage-hero-leaves-scroll pointer-events-none absolute -bottom-7 -left-8 z-20 w-[112px] sm:-bottom-9 sm:-left-11 sm:w-[148px] lg:-left-14 lg:w-[172px]"
          >
            <Image
              src="/images/hero/maple-leaves.webp"
              alt=""
              width={556}
              height={612}
              aria-hidden="true"
              className="kage-leaf-breeze kage-sakura-wash h-auto w-full select-none drop-shadow-[3px_5px_0_rgba(33,28,38,0.28)]"
            />
          </div>

          {/* Independent Drifting Sakura Accent — upper-right */}
          <div
            data-hero-parallax="28"
            className="kage-hero-leaves pointer-events-none absolute -right-5 top-8 z-20 hidden w-10 md:block lg:w-12"
          >
            <Image
              src="/images/hero/maple-leaf-single.webp"
              alt=""
              width={180}
              height={173}
              aria-hidden="true"
              className="kage-leaf-breeze-alt kage-sakura-wash h-auto w-full rotate-[18deg] opacity-95 drop-shadow-[2px_3px_0_rgba(33,28,38,0.24)]"
            />
          </div>

          {/* Independent Small Accent — upper-center frame break */}
          <div
            data-hero-parallax="18"
            className="kage-hero-leaves pointer-events-none absolute -top-5 right-[26%] z-20 hidden w-8 lg:block"
          >
            <Image
              src="/images/hero/maple-leaf-single.webp"
              alt=""
              width={180}
              height={173}
              aria-hidden="true"
              className="kage-float-slow kage-sakura-wash h-auto w-full -rotate-[32deg] opacity-85 drop-shadow-[2px_3px_0_rgba(33,28,38,0.2)]"
            />
          </div>
        </div>

        {/* Right vertical Japanese editorial annotation strip */}
        <div
          aria-hidden="true"
          className="hidden w-8 shrink-0 flex-col items-center justify-between py-2 sm:flex"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="kage-vertical-text inline-flex h-[74px] w-7 items-center justify-center border-[1.5px] border-[#7654A8] bg-[#F7F0E8] type-kanji-annotation text-[#7654A8]">
              影の道
            </span>
            <span className="kage-vertical-text type-kanji-annotation text-[#564959]">
              桜風と刃
            </span>
          </div>
          <span className="kage-vertical-text type-meta-micro text-[#564959] kage-tabular">
            ED. {PORTFOLIO.portfolioYear}
          </span>
        </div>
      </div>

      {/* Bottom coordinate & archive index line */}
      <div className="kage-hero-meta relative z-10 mt-6 flex items-center justify-between border-t border-[#302630]/24 pt-2.5 type-meta-micro text-[#564959]">
        <span>INK, WASH &amp; SAKURA ARCHIVE · VOL. 01</span>
        <span className="text-[#5B3D86] kage-tabular">
          影 / {PORTFOLIO.portfolioYear}
        </span>
      </div>
    </div>
  );
}
