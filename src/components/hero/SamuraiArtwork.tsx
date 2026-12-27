"use client";

import Image from "next/image";
import { PORTFOLIO } from "@/data/portfolio";

export function SamuraiArtwork() {
  return (
    <div className="relative flex flex-col justify-center py-6 lg:py-10">
      {/* Layer 1: Prominent circular vermilion Japanese sun-disc behind artwork */}
      <div
        aria-hidden="true"
        data-hero-parallax="-14"
        className="kage-hero-sun pointer-events-none absolute -right-4 top-2 z-0 h-[190px] w-[190px] rounded-full bg-[#C8322B] sm:-right-6 sm:top-0 sm:h-[260px] sm:w-[260px] lg:-right-8 lg:top-2 lg:h-[300px] lg:w-[300px]"
      >
        <span className="absolute -inset-3 rounded-full border border-[#171512]/28" />
        <span className="absolute -inset-6 hidden rounded-full border border-dashed border-[#8F2825]/28 sm:block" />
      </div>

      {/* Layer 2: Halftone manga comic print backing offset behind lower-right */}
      <div
        aria-hidden="true"
        data-hero-parallax="-8"
        className="kage-hero-halftone pointer-events-none absolute bottom-10 -left-4 z-0 hidden h-[58%] w-[52%] opacity-[0.22] sm:block"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Layer 3: Sweeping Japanese ink-brush stroke crossing behind plate */}
      <svg
        viewBox="0 0 640 160"
        fill="none"
        aria-hidden="true"
        className="kage-hero-arc pointer-events-none absolute -left-16 bottom-12 z-0 hidden h-32 w-[118%] overflow-visible opacity-80 lg:block"
      >
        <path
          d="M12 128 C160 54, 410 18, 628 74"
          stroke="#171512"
          strokeWidth="12"
          strokeLinecap="round"
          pathLength="100"
          className="kage-hero-arc-path"
        />
        <path
          d="M36 142 C210 72, 430 42, 608 92"
          stroke="#C8322B"
          strokeWidth="3.5"
          strokeLinecap="round"
          pathLength="100"
          className="kage-hero-arc-path"
        />
      </svg>

      {/* Layer 4: Subtle authentic vermilion ink splash upper-right edge */}
      <div
        aria-hidden="true"
        data-hero-parallax="-10"
        className="pointer-events-none absolute -right-8 -top-8 z-0 h-[260px] w-[260px] opacity-[0.34] sm:h-[340px] sm:w-[340px]"
        style={{
          backgroundImage: "url('/images/textures/vermilion-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top right",
        }}
      />

      {/* Top plate editorial indexing & architectural hairlines */}
      <div className="kage-hero-meta relative z-10 mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#171512]/25 pb-2 type-meta-micro text-[#524B42]">
        <span className="kage-tabular">
          {PORTFOLIO.coordinatesLabel} · <span className="text-[#8F2825]">FIG. 01</span>
        </span>
        <span>
          PLATE 01 {"//"} THE WANDERING ARCHITECT{" "}
          <span className="ml-1 font-jp text-xs font-black text-[#C8322B]">
            武士
          </span>
        </span>
      </div>

      {/* Main layered samurai cover plate */}
      <div className="kage-frame-float relative z-10 flex items-stretch gap-3">
        <div className="relative flex-1">
          {/* Fine outer architectural registration border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 hidden border border-[#171512]/22 sm:block"
          />

          {/* Offset antique-gold neo-brutalist plate shadow */}
          <div
            aria-hidden="true"
            data-hero-parallax="-6"
            className="kage-hero-shadow pointer-events-none absolute -bottom-3 -right-3 h-full w-full border-[2px] border-[#171512] bg-[#B99A62] md:-bottom-4 md:-right-4"
          />

          {/* Samurai Illustration Frame */}
          <div className="kage-hero-art kage-deckle-shadow relative aspect-[1400/1010] w-full overflow-hidden border-[3px] border-[#171512] bg-[#E6DAC4]">
            <Image
              src="/images/hero/samurai-hero.webp"
              alt="Japanese neo-samurai ink illustration standing on a weathered bridge under crimson autumn maple trees overlooking a turquoise river and red sun"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="kage-hero-art-img object-cover object-left scale-[1.03]"
            />
            {/* Corner manga crop marks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-[2px] border-t-[2px] border-[#F2E8D5]/88"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-[2px] border-t-[2px] border-[#F2E8D5]/88"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-[2px] border-l-[2px] border-[#F2E8D5]/88"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-[2px] border-r-[2px] border-[#F2E8D5]/88"
            />
          </div>

          {/* Slowly rotating Japanese editorial mon / hanko seal at upper-left corner */}
          <div
            aria-hidden="true"
            data-hero-parallax="12"
            className="kage-hero-meta pointer-events-none absolute -left-5 -top-5 z-20 hidden h-16 w-16 items-center justify-center rounded-full border-[2px] border-[#171512] bg-[#F2E8D5] shadow-[3px_3px_0_#C8322B] sm:flex lg:-left-7 lg:-top-7 lg:h-[74px] lg:w-[74px]"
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
                stroke="#C8322B"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
            <span className="font-jp text-lg font-black text-[#C8322B] lg:text-xl">
              影
            </span>
          </div>

          {/* Foreground maple foliage bursting past lower-left edge */}
          <div
            data-hero-parallax="20"
            className="kage-hero-leaves pointer-events-none absolute -bottom-6 -left-7 z-20 w-[104px] sm:-bottom-8 sm:-left-10 sm:w-[138px] lg:-left-12 lg:w-[156px]"
          >
            <Image
              src="/images/hero/maple-leaves.webp"
              alt=""
              width={556}
              height={612}
              aria-hidden="true"
              className="kage-float-slow h-auto w-full select-none drop-shadow-[3px_5px_0_rgba(23,21,18,0.28)]"
            />
          </div>

          {/* Drifting foreground maple leaf echoing upper-right */}
          <div
            data-hero-parallax="26"
            className="pointer-events-none absolute -right-4 top-8 z-20 hidden w-9 md:block lg:w-11"
          >
            <Image
              src="/images/hero/maple-leaf-single.webp"
              alt=""
              width={180}
              height={173}
              aria-hidden="true"
              className="kage-float-slow h-auto w-full rotate-[18deg] opacity-90 drop-shadow-[2px_3px_0_rgba(23,21,18,0.22)]"
            />
          </div>
        </div>

        {/* Right vertical Japanese editorial annotation strip */}
        <div
          aria-hidden="true"
          className="hidden w-7 shrink-0 flex-col items-center justify-between py-2 sm:flex"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="kage-vertical-text inline-flex h-16 w-6 items-center justify-center border-[1.5px] border-[#C8322B] bg-[#F2E8D5] font-jp text-[11px] font-black tracking-[0.2em] text-[#C8322B]">
              影の道
            </span>
            <span className="kage-vertical-text font-jp text-[10px] font-bold tracking-[0.24em] text-[#524B42]">
              秋風と刃
            </span>
          </div>
          <span className="kage-vertical-text type-meta-micro text-[#524B42]">
            ED. {PORTFOLIO.portfolioYear}
          </span>
        </div>
      </div>

      {/* Bottom coordinate & archive index line */}
      <div className="kage-hero-meta relative z-10 mt-7 flex items-center justify-between border-t border-[#171512]/22 pt-2.5 type-meta-micro text-[#524B42]">
        <span>INK, WASH &amp; VERMILION ARCHIVE</span>
        <span className="text-[#8F2825] kage-tabular">
          影 / {PORTFOLIO.portfolioYear}
        </span>
      </div>
    </div>
  );
}
