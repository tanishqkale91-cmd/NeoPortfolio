"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { InkButton } from "@/components/ui/InkButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { KAGE_EASE } from "@/lib/motion-config";

const EDITORIAL_PANEL_ITEMS = [
  { label: "CURRENT CHAPTER", value: "01" },
  { label: "ROLE", value: "Software Developer" },
  { label: "SPECIALTY", value: "Engineering & Design" },
  { label: "STATUS", value: "Building the next chapter" },
] as const;

interface HeroTypographyProps {
  ready?: boolean;
}

export function HeroTypography({ ready = true }: HeroTypographyProps) {
  const letters = PORTFOLIO.brand.split("");
  const reduced = useReducedMotion();
  const active = ready || reduced;

  return (
    <div className="relative z-20 flex flex-col justify-between py-2 lg:py-5 lg:pr-4">
      <div className="flex flex-col items-start">
        {/* Location & edition annotation */}
        <motion.p
          initial={reduced ? { opacity: 1 } : { y: 8, opacity: 0 }}
          animate={active ? { y: 0, opacity: 1 } : { y: 8, opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: KAGE_EASE.framerEditorial }}
          className="mb-4 flex items-center gap-2.5 type-meta-micro text-[#564959] kage-tabular"
        >
          <span
            className="inline-block h-[2px] w-7 bg-[#7654A8]"
            aria-hidden="true"
          />
          <span>
            {PORTFOLIO.locationLabel}{" "}
            <span className="mx-1.5 text-[#7654A8]">•</span> ISSUE{" "}
            {PORTFOLIO.portfolioYear}
          </span>
        </motion.p>

        {/* INTEGRATED MASTHEAD: KAGE + 影 red hanko stamp + restrained red sun motif */}
        <div className="relative inline-flex items-end gap-3.5 sm:gap-4">
          {/* Restrained vermilion sun-disc motif peeking behind masthead */}
          <motion.span
            aria-hidden="true"
            initial={reduced ? { opacity: 0.18 } : { scale: 0.65, opacity: 0 }}
            animate={
              active ? { scale: 1, opacity: 0.18 } : { scale: 0.65, opacity: 0 }
            }
            transition={{ duration: 0.72, delay: 0.06, ease: KAGE_EASE.framerEditorial }}
            className="pointer-events-none absolute -left-5 -top-5 -z-10 h-20 w-20 rounded-full bg-[#7654A8] sm:h-24 sm:w-24"
          />

          {/* Subtle ink registration bracket top-left */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2.5 -top-2 h-3.5 w-3.5 border-l-[2px] border-t-[2px] border-[#211C26]/55"
          />

          <h1
            className="type-hero relative flex select-none text-[#211C26]"
            aria-label={`${PORTFOLIO.brand} — ${PORTFOLIO.fullName}`}
          >
            {letters.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="relative inline-block overflow-hidden pr-[0.03em] pb-[0.08em]"
              >
                <motion.span
                  initial={reduced ? { opacity: 1 } : { y: "106%", opacity: 0 }}
                  animate={
                    active ? { y: "0%", opacity: 1 } : { y: "106%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.56,
                    delay: 0.14 + idx * 0.065,
                    ease: KAGE_EASE.framerEditorial,
                  }}
                  className="kage-wordmark relative inline-block"
                >
                  {char}
                  <span
                    aria-hidden="true"
                    className="kage-wordmark-texture absolute inset-0"
                  />
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Integrated Japanese Seal (影) aligned directly with KAGE lockup */}
          <motion.span
            aria-hidden="true"
            initial={
              reduced ? { opacity: 1 } : { scale: 1.5, rotate: -10, opacity: 0 }
            }
            animate={
              active
                ? { scale: 1, rotate: -2, opacity: 1 }
                : { scale: 1.5, rotate: -10, opacity: 0 }
            }
            transition={{
              duration: 0.44,
              delay: 0.42,
              ease: KAGE_EASE.framerEditorial,
            }}
            className="relative mb-2.5 inline-flex h-[48px] w-[48px] shrink-0 select-none items-center justify-center border-[2.5px] border-[#211C26] bg-[#7654A8] font-jp text-[1.7rem] font-black leading-none text-[#F7F0E8] shadow-[3px_3px_0_#211C26] sm:mb-3.5 sm:h-[58px] sm:w-[58px] sm:text-[2.1rem]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3.5px] border border-[#F7F0E8]/55"
            />
            <span className="translate-y-[-0.02em]">{PORTFOLIO.kanji}</span>
          </motion.span>

          {/* Subtle ink-brush directional arrow linking title to samurai artwork */}
          <svg
            viewBox="0 0 88 28"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-4 hidden h-6 w-20 xl:block"
          >
            <motion.path
              d="M2 20 C26 6, 56 6, 80 14"
              stroke="#7654A8"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={active ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.6, delay: 0.56, ease: KAGE_EASE.framerEditorial }}
            />
            <motion.path
              d="M71 7 L83 14 L72 22"
              stroke="#211C26"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduced ? { opacity: 1 } : { opacity: 0 }}
              animate={active ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.25, delay: 0.88 }}
            />
          </svg>
        </div>

        {/* SECONDARY HIERARCHY: TANISHQ KALE with animated SVG brushstroke */}
        <div className="relative mt-3 inline-flex flex-col items-start">
          <div className="overflow-hidden">
            <motion.p
              initial={reduced ? { opacity: 1 } : { y: "100%", opacity: 0 }}
              animate={
                active ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
              }
              transition={{ duration: 0.48, delay: 0.34, ease: KAGE_EASE.framerEditorial }}
              className="type-hero-name text-[#211C26]"
            >
              {PORTFOLIO.fullName}
            </motion.p>
          </div>
          <svg
            viewBox="0 0 280 16"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="mt-0.5 h-3.5 w-[220px] sm:w-[270px]"
          >
            <motion.path
              d="M2 10C78 4 176 13 276 6"
              stroke="#7654A8"
              strokeWidth="5"
              strokeLinecap="round"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={active ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.68, delay: 0.46, ease: KAGE_EASE.framerEditorial }}
            />
            <motion.path
              d="M28 14C108 11 198 14 260 11"
              stroke="#211C26"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={active ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.56, delay: 0.58, ease: KAGE_EASE.framerEditorial }}
            />
          </svg>
        </div>

        {/* INTEGRATED EDITORIAL DESIGNATION LABEL (replaces heavy gold slab) */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { y: 12, opacity: 0 }}
          animate={active ? { y: 0, opacity: 1 } : { y: 12, opacity: 0 }}
          transition={{ duration: 0.44, delay: 0.48, ease: KAGE_EASE.framerEditorial }}
          className="mt-4 w-full max-w-[465px] border-y border-[#211C26]/28 py-2.5"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center border border-[#211C26] bg-[#E8A0B5] px-2 py-0.5 font-ui text-[10px] font-bold tracking-[0.14em] text-[#211C26] kage-tabular">
              CH.01
            </span>
            <p className="type-hero-role text-[#211C26]">
              {PORTFOLIO.roleTitle}
            </p>
          </div>
          <p className="mt-1 pl-[1px] type-meta-micro text-[#5B3D86]">
            {PORTFOLIO.roleSubtitle}
          </p>
        </motion.div>

        {/* DESCRIPTIVE STATEMENT: unified interface typography, sequential line reveal */}
        <div className="mt-4 space-y-1 type-hero-tagline">
          <div className="overflow-hidden">
            <motion.p
              initial={reduced ? { opacity: 1 } : { y: "100%", opacity: 0 }}
              animate={
                active ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
              }
              transition={{ duration: 0.46, delay: 0.56, ease: KAGE_EASE.framerEditorial }}
              className="text-[#211C26]"
            >
              {PORTFOLIO.heroStatements[0]}
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={reduced ? { opacity: 1 } : { y: "100%", opacity: 0 }}
              animate={
                active ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
              }
              transition={{ duration: 0.46, delay: 0.65, ease: KAGE_EASE.framerEditorial }}
              className="text-[#564959]"
            >
              {PORTFOLIO.heroStatements[1]}
            </motion.p>
          </div>
        </div>

        {/* Primary & Secondary CTAs sharing unified Interface button system */}
        <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-3.5">
          <motion.span
            initial={reduced ? { opacity: 1 } : { y: 12, opacity: 0 }}
            animate={active ? { y: 0, opacity: 1 } : { y: 12, opacity: 0 }}
            transition={{ duration: 0.38, delay: 0.72, ease: KAGE_EASE.framerEditorial }}
            className="inline-block"
          >
            <InkButton
              href="#projects"
              variant="primary"
              magnetic
              className="group h-[46px] px-5.5 sm:h-[48px] sm:px-6"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowRight
                className="h-4 w-4 stroke-[2.3] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </InkButton>
          </motion.span>
          <motion.span
            initial={reduced ? { opacity: 1 } : { y: 12, opacity: 0 }}
            animate={active ? { y: 0, opacity: 1 } : { y: 12, opacity: 0 }}
            transition={{ duration: 0.38, delay: 0.79, ease: KAGE_EASE.framerEditorial }}
            className="inline-block"
          >
            <InkButton
              href="#experience"
              variant="secondary"
              magnetic
              className="h-[46px] px-5.5 sm:h-[48px] sm:px-6"
            >
              <span>DISCOVER MY STORY</span>
            </InkButton>
          </motion.span>
        </div>

        {/* Compact Editorial Dossier Panel (crisp IBM Plex Sans hierarchy) */}
        <motion.dl
          initial={reduced ? { opacity: 1 } : { y: 14, opacity: 0 }}
          animate={active ? { y: 0, opacity: 1 } : { y: 14, opacity: 0 }}
          transition={{ duration: 0.44, delay: 0.84, ease: KAGE_EASE.framerEditorial }}
          className="mt-6 grid w-full max-w-[465px] grid-cols-2 border-[2px] border-[#211C26] bg-[#F7F0E8]/94 shadow-[4px_4px_0_#211C26]"
        >
          {EDITORIAL_PANEL_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className={[
                "px-3.5 py-2.5",
                idx % 2 === 0 ? "border-r border-[#211C26]/18" : "",
                idx < 2 ? "border-b border-[#211C26]/18" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <dt className="font-ui text-[10px] font-bold uppercase tracking-[0.14em] text-[#5B3D86]">
                {item.label}
              </dt>
              <dd className="mt-0.5 font-ui text-[0.82rem] font-semibold leading-snug text-[#211C26] kage-tabular">
                {item.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Horizontal sweeping ink-line + grounded scroll cue */}
      <motion.div
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.44, delay: 0.9, ease: KAGE_EASE.framerEditorial }}
        className="mt-6 pt-3"
      >
        <div
          aria-hidden="true"
          className="kage-hero-hline mb-3.5 h-[1.5px] w-full origin-left bg-[#211C26]/28"
        />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 type-meta-micro text-[#211C26]"
          >
            <svg
              viewBox="0 0 24 38"
              fill="none"
              aria-hidden="true"
              className="h-8 w-5 shrink-0 transition-transform duration-300 group-hover:translate-y-1"
            >
              <path
                d="M14 2C6 12 6 22 12 34"
                stroke="#7654A8"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M6 27L12 35L18 27"
                stroke="#211C26"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="leading-[1.3]">
              SCROLL {"//"}
              <br />
              TO UNCOVER
            </span>
          </a>

          <p className="type-meta-micro text-[#564959]">
            {PORTFOLIO.heroStackTags.join("  •  ")}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
