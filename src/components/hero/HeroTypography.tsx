"use client";

import { ArrowRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { InkButton } from "@/components/ui/InkButton";

const EDITORIAL_PANEL_ITEMS = [
  { label: "CURRENT CHAPTER", value: "01" },
  { label: "ROLE", value: "SOFTWARE DEVELOPER" },
  { label: "SPECIALTY", value: "ENGINEERING & DESIGN" },
  { label: "STATUS", value: "BUILDING THE NEXT CHAPTER" },
] as const;

export function HeroTypography() {
  const letters = PORTFOLIO.brand.split("");

  return (
    <div className="relative z-20 flex flex-col justify-between py-2 lg:py-6 lg:pr-4">
      <div className="flex flex-col items-start">
        {/* Location & edition annotation */}
        <p className="kage-hero-meta mb-3 flex items-center gap-2.5 type-meta-micro text-[#524B42] kage-tabular">
          <span
            className="inline-block h-[2px] w-7 bg-[#C8322B]"
            aria-hidden="true"
          />
          <span>
            {PORTFOLIO.locationLabel}{" "}
            <span className="mx-1.5 text-[#C8322B]">•</span> ISSUE{" "}
            {PORTFOLIO.portfolioYear}
          </span>
        </p>

        {/* Oversized manga cover title + vermilion kanji brush lettering + directional arrow */}
        <div className="relative inline-flex items-end gap-2.5 sm:inline-block">
          <h1
            className="type-hero relative flex select-none text-[#171512]"
            aria-label={`${PORTFOLIO.brand} — ${PORTFOLIO.fullName}`}
          >
            {letters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="kage-hero-letter relative inline-block overflow-hidden pr-[0.03em] pb-[0.06em]"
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

          {/* Bold Japanese brush kanji stamp anchoring title */}
          <span
            aria-hidden="true"
            className="kage-hero-kanji pointer-events-none relative shrink-0 pb-2 font-jp text-[clamp(2.3rem,4vw,3.6rem)] font-black leading-none text-[#8F2825] sm:absolute sm:bottom-2 sm:-right-14 sm:pb-0 lg:-right-16"
          >
            {PORTFOLIO.kanji}
          </span>

          {/* Hand-drawn directional arrow pulling eye into the samurai centerpiece */}
          <svg
            viewBox="0 0 96 32"
            fill="none"
            aria-hidden="true"
            className="kage-hero-meta pointer-events-none absolute -right-28 top-5 hidden h-7 w-24 xl:block"
          >
            <path
              d="M2 22 C28 6, 60 6, 88 15"
              stroke="#C8322B"
              strokeWidth="2.4"
              strokeLinecap="round"
              pathLength="100"
              className="kage-hero-arrow-path"
            />
            <path
              d="M78 7 L91 15 L79 24"
              stroke="#171512"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Name backed by expressive vermilion brushstroke */}
        <div className="kage-hero-sub relative mt-3.5 inline-flex flex-col items-start">
          <p className="relative z-10 font-condensed text-[clamp(2rem,3.1vw,2.75rem)] uppercase leading-none tracking-[0.06em] text-[#171512]">
            {PORTFOLIO.fullName}
          </p>
          <div className="-mt-1 w-[210px] opacity-90 sm:w-[265px]">
            <BrushStroke
              variant="underline"
              color="#C8322B"
              strokeWidth={10}
              className="kage-hero-brush h-4"
            />
          </div>
        </div>

        {/* Antique gold editorial role designation plaque */}
        <div className="kage-hero-role mt-4 max-w-[460px] border-[2px] border-[#171512] bg-[#B99A62] px-4 py-2.5 shadow-[4px_4px_0_#171512]">
          <p className="font-condensed text-[clamp(1.18rem,1.7vw,1.42rem)] uppercase leading-tight tracking-[0.08em] text-[#171512]">
            {PORTFOLIO.roleTitle}
          </p>
          <p className="mt-0.5 type-meta-micro text-[#171512]/90">
            {PORTFOLIO.roleSubtitle}
          </p>
        </div>

        {/* Readable editorial serif statement */}
        <div className="kage-hero-intro mt-4 space-y-0.5 type-editorial-quote text-[#171512]">
          <p>{PORTFOLIO.heroStatements[0]}</p>
          <p className="text-[#524B42]">{PORTFOLIO.heroStatements[1]}</p>
        </div>

        {/* Primary & Secondary CTAs sharing unified button system */}
        <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-3.5">
          <span className="kage-hero-cta-primary inline-block">
            <InkButton
              href="#projects"
              variant="primary"
              magnetic
              className="h-[48px] px-6 sm:h-[52px] sm:px-7"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowRight className="h-4.5 w-4.5 stroke-[2.2]" aria-hidden="true" />
            </InkButton>
          </span>
          <span className="kage-hero-cta-secondary inline-block">
            <InkButton
              href="#experience"
              variant="secondary"
              magnetic
              className="h-[48px] px-6 sm:h-[52px] sm:px-7"
            >
              <span>DISCOVER MY STORY</span>
            </InkButton>
          </span>
        </div>

        {/* Compact Editorial Information Panel (verified identity metadata) */}
        <dl className="kage-hero-panel mt-6 grid w-full max-w-[490px] grid-cols-2 border-[2px] border-[#171512] bg-[#F2E8D5]/92 shadow-[4px_4px_0_#171512]">
          {EDITORIAL_PANEL_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className={[
                "px-3.5 py-2.5",
                idx % 2 === 0 ? "border-r border-[#171512]/22" : "",
                idx < 2 ? "border-b border-[#171512]/22" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <dt className="type-meta-micro text-[#8F2825]">{item.label}</dt>
              <dd className="mt-0.5 font-condensed text-[1rem] leading-tight tracking-[0.06em] text-[#171512] kage-tabular">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Horizontal sweeping ink-line + grounded scroll cue */}
      <div className="kage-hero-meta mt-6 pt-3">
        <div
          aria-hidden="true"
          className="kage-hero-hline mb-3.5 h-[1.5px] w-full origin-left bg-[#171512]/28"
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
            <span className="leading-[1.2]">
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
