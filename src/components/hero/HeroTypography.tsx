"use client";

import { ArrowRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { InkButton } from "@/components/ui/InkButton";

export function HeroTypography() {
  const letters = PORTFOLIO.brand.split("");

  return (
    <div className="relative z-10 flex flex-col justify-between py-5 lg:py-8 lg:pr-8">
      <div>
        {/* Location & edition annotation */}
        <p className="kage-hero-meta mb-3 flex items-center gap-2.5 type-meta-micro text-[#524B42] kage-tabular">
          <span className="inline-block h-[1.5px] w-6 bg-[#C8322B]" aria-hidden="true" />
          <span>
            {PORTFOLIO.locationLabel}{" "}
            <span className="mx-1.5 text-[#C8322B]">•</span> ISSUE{" "}
            {PORTFOLIO.portfolioYear}
          </span>
        </p>

        {/* Massive display title + crimson kanji seal + hand-drawn directional arrow */}
        <div className="relative inline-flex items-end gap-2.5 sm:inline-block">
          <h1
            className="type-hero relative flex select-none text-[#171512]"
            aria-label={`${PORTFOLIO.brand} — ${PORTFOLIO.fullName}`}
          >
            {letters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="kage-hero-letter relative inline-block overflow-hidden pr-[0.03em]"
              >
                <span className="kage-wordmark relative inline-block">
                  {char}
                  <span
                    aria-hidden="true"
                    className="kage-wordmark-texture absolute inset-0"
                  />
                </span>
              </span>
            ))}
          </h1>

          <span
            aria-hidden="true"
            className="kage-hero-kanji pointer-events-none relative shrink-0 pb-1 font-jp text-[clamp(2.2rem,4.2vw,3.7rem)] font-black leading-none text-[#8F2825] sm:absolute sm:bottom-1 sm:-right-14 sm:pb-0 lg:-right-16"
          >
            {PORTFOLIO.kanji}
          </span>

          {/* Hand-drawn editorial directional arrow pointing toward the Samurai plate */}
          <svg
            viewBox="0 0 88 28"
            fill="none"
            aria-hidden="true"
            className="kage-hero-meta pointer-events-none absolute -right-28 top-6 hidden h-6 w-20 xl:block"
          >
            <path
              d="M2 18 C26 6, 54 6, 82 14"
              stroke="#C8322B"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength="100"
              className="kage-hero-brush-line"
            />
            <path
              d="M72 7 L84 14 L73 22"
              stroke="#171512"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Name backed by animated vermilion brushstroke */}
        <div className="kage-hero-sub relative mt-4 inline-flex flex-col items-start">
          <p className="relative z-10 font-condensed text-[clamp(2rem,3.4vw,3rem)] uppercase leading-none tracking-[0.06em] text-[#171512]">
            {PORTFOLIO.fullName}
          </p>
          <div className="-mt-1 w-[215px] sm:w-[275px] opacity-90">
            <BrushStroke
              variant="underline"
              color="#C8322B"
              strokeWidth={10}
              className="kage-hero-brush h-4"
            />
          </div>
        </div>

        {/* Antique gold editorial role designation plaque */}
        <div className="kage-hero-role mt-5 max-w-[490px] border-[2px] border-[#171512] bg-[#B99A62] px-4 py-3 shadow-[4px_4px_0_#171512]">
          <p className="font-condensed text-[clamp(1.2rem,1.85vw,1.45rem)] uppercase leading-tight tracking-[0.08em] text-[#171512]">
            {PORTFOLIO.roleTitle}
          </p>
          <p className="mt-0.5 type-meta-micro text-[#171512]/90">
            {PORTFOLIO.roleSubtitle}
          </p>
        </div>

        {/* Readable serif introductory statement */}
        <div className="kage-hero-intro mt-5 space-y-1 type-editorial-quote text-[#171512]">
          <p>{PORTFOLIO.heroStatements[0]}</p>
          <p className="text-[#524B42]">{PORTFOLIO.heroStatements[1]}</p>
        </div>

        {/* Separate animated Primary & Secondary CTAs */}
        <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
          <span className="kage-hero-cta-primary inline-block">
            <InkButton
              href="#projects"
              variant="primary"
              magnetic
              className="h-[48px] px-6 text-[1.15rem] sm:h-[52px] sm:px-7"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowRight className="h-5 w-5 stroke-[2.2]" aria-hidden="true" />
            </InkButton>
          </span>
          <span className="kage-hero-cta-secondary inline-block">
            <InkButton
              href="#experience"
              variant="secondary"
              magnetic
              className="h-[48px] px-6 text-[1.15rem] sm:h-[52px] sm:px-7"
            >
              <span>DISCOVER MY STORY</span>
            </InkButton>
          </span>
        </div>
      </div>

      {/* Horizontal sweeping ink-line + grounded scroll cue */}
      <div className="kage-hero-meta mt-8 pt-4">
        <div
          aria-hidden="true"
          className="kage-hero-hline mb-4 h-[1.5px] w-full origin-left bg-[#171512]/28"
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 type-meta-micro text-[#171512]"
          >
            <svg
              viewBox="0 0 24 38"
              fill="none"
              aria-hidden="true"
              className="h-8 w-5 shrink-0 transition-transform duration-300 group-hover:translate-y-1"
            >
              <path
                d="M14 2C6 12 6 22 12 34"
                stroke="#C8322B"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M6 27L12 35L18 27"
                stroke="#171512"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="leading-[1.25]">
              SCROLL {"//"}
              <br />
              TO UNCOVER
            </span>
          </a>

          <p className="type-meta-micro text-[#524B42]">
            {PORTFOLIO.heroStackTags.join("  •  ")}
          </p>
        </div>
      </div>
    </div>
  );
}
