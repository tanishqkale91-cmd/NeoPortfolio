"use client";

import Image from "next/image";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { SectionStamp } from "@/components/ui/SectionStamp";
import { BrushstrokeReveal } from "@/components/effects/BrushstrokeReveal";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ActivityPanel } from "@/components/sections/CodingActivity/ActivityPanel";
import { GITHUB_PROFILE_URL, GITHUB_USERNAME } from "@/lib/activity/github";
import { LEETCODE_PROFILE_URL, LEETCODE_USERNAME } from "@/lib/activity/leetcode";

export function CodingActivity() {
  return (
    <SectionWrapper
      id="activity"
      ariaLabel="Chapter 05 — Keiko: The Discipline of Consistency"
      inkVariant="activity"
      ambientPreset="margin"
      className="bg-[#E2D6DC]/28 py-20 md:py-28 lg:py-32"
    >
      {/* Subtle decorative autumn maple edge motif framing the journal */}
      <Image
        src="/images/hero/maple-leaf-single.webp"
        alt=""
        width={180}
        height={173}
        aria-hidden="true"
        className="kage-float-slow kage-sakura-wash pointer-events-none absolute right-6 top-16 z-0 hidden h-auto w-11 rotate-[26deg] opacity-45 lg:block"
      />
      <Image
        src="/images/hero/maple-leaf-single.webp"
        alt=""
        width={180}
        height={173}
        aria-hidden="true"
        className="kage-float-slow kage-sakura-wash pointer-events-none absolute bottom-14 left-5 z-0 hidden h-auto w-9 -rotate-[18deg] opacity-40 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-10">
        {/* Chapter Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="relative">
            <SectionStamp
              index="05"
              label="ACTIVITY · 稽古"
              kanji="稽"
              className="mb-5"
            />
            <BrushstrokeReveal direction="left" duration={0.8}>
              <h2
                className="flex flex-col items-start gap-2.5 sm:gap-3"
                data-kage-heading
              >
                <span className="font-jp text-[clamp(2.4rem,4.6vw,4.1rem)] font-black leading-[1.12] tracking-[0.06em] text-[#211C26]">
                  「稽古」
                </span>
                <span className="type-section-heading text-[#7654A8]">
                  THE DISCIPLINE OF CONSISTENCY
                </span>
              </h2>
            </BrushstrokeReveal>
            <p className="mt-5 type-section-subtitle text-[#564959]">
              Every commit, every submission, every problem solved. Progress is built through repetition.
            </p>
          </div>

          <ParallaxLayer
            speed={14}
            className="hidden shrink-0 flex-col items-end pb-2 lg:flex"
          >
            <span className="type-kanji-annotation mb-1 text-[#7654A8]">
              日々の積み重ね
            </span>
            <span
              aria-hidden="true"
              className="select-none font-display text-[7.6rem] leading-[0.78] tracking-[-0.02em] text-[#E8A0B5]/40 kage-tabular"
            >
              05
            </span>
          </ParallaxLayer>
        </div>

        <BrushStroke variant="divider" color="#7654A8" className="my-10 md:my-12" />

        {/* Two Side-by-Side Traditional Japanese Archival Records */}
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2 xl:gap-9">
          <ActivityPanel
            platform="github"
            username={GITHUB_USERNAME}
            profileUrl={GITHUB_PROFILE_URL}
            heading="GITHUB CHRONICLE"
            subtitleJp="継続の記録"
            recordCode="ARCHIVE I"
            sealKanji="録"
            indexDelay={0}
          />

          <ActivityPanel
            platform="leetcode"
            username={LEETCODE_USERNAME}
            profileUrl={LEETCODE_PROFILE_URL}
            heading="TRAINING RECORD"
            subtitleJp="日々の鍛錬"
            recordCode="ARCHIVE II"
            sealKanji="鍛"
            indexDelay={0.12}
          />
        </div>

        {/* Restrained archival provenance note */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8A0B5]/60 pt-4 text-[#564959]">
          <p className="font-ui text-[11px] font-medium">
            Live public activity fetched via server-side API routes with 30-minute caching. Zero simulated counts.
          </p>
          <span className="font-jp text-xs font-bold tracking-[0.22em] text-[#7654A8]/80">
            継続は力なり
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
