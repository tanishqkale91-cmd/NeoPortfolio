"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { JOURNEY_MILESTONES } from "@/data/experience";
import type { JourneyMilestone } from "@/types/portfolio";
import { gsap, registerGsapPlugins } from "@/lib/animations";
import { KAGE_EASE } from "@/lib/motion-config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { FabricSway } from "@/components/effects/FabricSway";
import { cn } from "@/lib/utils";

const TYPE_STYLES: Record<
  JourneyMilestone["entryType"],
  {
    badge: string;
    card: string;
    stamp: string;
    legend: string;
    dot: string;
  }
> = {
  organization: {
    badge: "border-[#171512] bg-[#C8322B] text-[#F2E8D5]",
    card: "border-[2.5px] border-[#171512] bg-[#F2E8D5] p-6 sm:p-7 shadow-[8px_8px_0_#C8322B] hover:-translate-y-1 hover:shadow-[10px_10px_0_#171512]",
    stamp: "border-[#B99A62] bg-[#171512] text-[#F2E8D5] shadow-[4px_4px_0_#C8322B]",
    legend: "ORGANIZATIONAL INVOLVEMENT",
    dot: "bg-[#C8322B]",
  },
  education: {
    badge: "border-[#171512] bg-[#B99A62] text-[#171512]",
    card: "border-[2px] border-[#171512] border-t-[5px] border-t-[#B99A62] bg-[#F2E8D5]/92 p-6 shadow-[6px_6px_0_#171512] hover:-translate-y-1 hover:shadow-[8px_8px_0_#B99A62]",
    stamp: "border-[#171512] bg-[#B99A62] text-[#171512] shadow-[3px_3px_0_#171512]",
    legend: "EDUCATION",
    dot: "bg-[#B99A62]",
  },
  professional: {
    badge: "border-[#171512] bg-[#8F2825] text-[#F2E8D5]",
    card: "border-[2px] border-[#171512] bg-[#E6DAC4]/92 p-6 shadow-[6px_6px_0_#8F2825] hover:-translate-y-1 hover:shadow-[8px_8px_0_#171512]",
    stamp: "border-[#171512] bg-[#8F2825] text-[#F2E8D5] shadow-[3px_3px_0_#171512]",
    legend: "PROFESSIONAL EXPERIENCE",
    dot: "bg-[#8F2825]",
  },
  technical: {
    badge: "border-[#171512]/55 bg-[#F2E8D5] text-[#171512]",
    card: "border-t-[2.5px] border-b border-x border-[#171512] bg-[#F2E8D5]/78 p-6 shadow-[5px_5px_0_#D7CBB6] hover:-translate-y-0.5 hover:bg-[#F2E8D5] hover:shadow-[6px_6px_0_#171512]",
    stamp: "border-[#171512] bg-[#C8322B] text-[#F2E8D5] shadow-[3px_3px_0_#171512]",
    legend: "TECHNICAL DEVELOPMENT",
    dot: "bg-[#171512]",
  },
};

export function JourneySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineFillRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const timeline = timelineRef.current;
    const spine = spineFillRef.current;
    const root = sectionRef.current;
    if (!timeline || !spine || !root || reduced) return;
    registerGsapPlugins();

    const ctx = gsap.context(() => {
      // Background ink artwork clip reveal
      gsap.fromTo(
        ".kage-journey-banner",
        { clipPath: "inset(0 100% 0 0)", opacity: 0.25 },
        {
          clipPath: "inset(0 0% 0 0)",
          opacity: 0.42,
          duration: 1.05,
          ease: KAGE_EASE.bladeOut,
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        }
      );

      // Passive ink-brush timeline spine reveal (no scroll scrubbing)
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.05,
          ease: KAGE_EASE.bladeOut,
          scrollTrigger: {
            trigger: timeline,
            start: "top 82%",
            once: true,
          },
        }
      );

      const items = timeline.querySelectorAll(".kage-milestone");
      items.forEach((item) => {
        const card = item.querySelector(".kage-milestone-entry");
        const margin = item.querySelector(".kage-milestone-margin");
        const stamp = item.querySelector(".kage-milestone-stamp");
        const dateHighlight = item.querySelector(".kage-date-rule");
        const isRight = item.getAttribute("data-side") === "right";

        if (stamp) {
          gsap.fromTo(
            stamp,
            { scale: 1.45, opacity: 0, rotate: -10 },
            {
              scale: 1,
              opacity: 1,
              rotate: 0,
              duration: 0.48,
              ease: KAGE_EASE.stamp,
              scrollTrigger: { trigger: item, start: "top 84%", once: true },
            }
          );
        }

        if (card) {
          gsap.fromTo(
            card,
            { x: isRight ? 30 : -30, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.72,
              ease: KAGE_EASE.bladeOut,
              scrollTrigger: { trigger: item, start: "top 86%", once: true },
            }
          );
        }

        if (margin) {
          gsap.fromTo(
            margin,
            { x: isRight ? -20 : 20, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.64,
              delay: 0.1,
              ease: KAGE_EASE.bladeOut,
              scrollTrigger: { trigger: item, start: "top 86%", once: true },
            }
          );
        }

        if (dateHighlight) {
          gsap.fromTo(
            dateHighlight,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.58,
              delay: 0.18,
              ease: "power3.out",
              scrollTrigger: { trigger: item, start: "top 84%", once: true },
            }
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <SectionWrapper
      id="experience"
      ariaLabel="Chapter 06 — The Journey"
      inkVariant="experience"
      className="bg-[#E6DAC4]/65 py-20 md:py-28 lg:py-32"
    >
      <div ref={sectionRef} className="relative">
        {/* Atmospheric Mountain Panorama Header Wash with clip reveal */}
        <div
          aria-hidden="true"
          className="kage-journey-banner pointer-events-none absolute inset-x-0 -top-20 z-0 h-[480px] overflow-hidden opacity-40 md:-top-28 md:h-[580px] lg:-top-32"
        >
          <Image
            src="/images/experience/mountain-path.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#E6DAC4]/24 via-[#E6DAC4]/68 to-[#E6DAC4]/96" />
        </div>

        {/* Swaying traditional banner anchoring chapter right edge */}
        <FabricSway
          kanji="修練・道"
          sublabel="CH.06"
          tone="ink"
          className="absolute right-8 top-0 z-10"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Strong Editorial Header with Number 05 & Japanese Subtitle */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <EditorialHeading
                chapterIndex="06"
                chapterName="THE JOURNEY · 修練の道"
                kanji="道"
                lines={["THE JOURNEY", "FORGED THROUGH DISCIPLINE."]}
                subtitle="A chronological archive uniting verified campus involvement, education, design practice, and technical development."
              />
            </div>

            <ParallaxLayer speed={14} className="hidden shrink-0 pb-2 lg:block">
              <span
                aria-hidden="true"
                className="select-none font-display text-[7.6rem] leading-[0.78] tracking-[-0.02em] text-[#A89B87]/38 kage-tabular"
              >
                06
              </span>
            </ParallaxLayer>
          </div>

          <BrushStroke variant="divider" color="#C8322B" className="my-10" />

          {/* Compact Visual Category Legend distinguishing the 4 milestone types */}
          <div className="mb-14 flex flex-wrap items-center gap-x-7 gap-y-3 border-y border-[#171512]/22 py-3.5">
            <span className="type-meta-micro text-[#524B42]">
              ARCHIVE KEY {"//"}
            </span>
            {(
              [
                "organization",
                "education",
                "professional",
                "technical",
              ] as const
            ).map((key) => (
              <span
                key={key}
                className="inline-flex items-center gap-2 type-meta-micro text-[#171512]"
              >
                <span
                  aria-hidden="true"
                  className={cn("h-2.5 w-2.5 border border-[#171512]/60", TYPE_STYLES[key].dot)}
                />
                <span>{TYPE_STYLES[key].legend}</span>
              </span>
            ))}
          </div>

          {/* Rich Alternating Archival Timeline (Zero empty half-columns!) */}
          <div ref={timelineRef} className="relative mx-auto max-w-6xl py-4">
            {/* Subtle base timeline track */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[22px] top-0 w-[2.5px] bg-[#171512]/18 lg:left-1/2 lg:-translate-x-1/2"
            />
            {/* Progressive GSAP vermilion ink-brush line */}
            <div
              ref={spineFillRef}
              aria-hidden="true"
              className="absolute bottom-0 left-[22px] top-0 w-[3px] origin-top bg-[#C8322B] lg:left-1/2 lg:-translate-x-1/2"
            />

            <ol className="space-y-12 md:space-y-16">
              {JOURNEY_MILESTONES.map((milestone) => {
                const isLeft = milestone.side === "left";
                const style = TYPE_STYLES[milestone.entryType];

                return (
                  <li
                    key={milestone.id}
                    data-side={milestone.side}
                    className="kage-milestone relative grid grid-cols-1 gap-5 pl-14 lg:grid-cols-2 lg:items-center lg:gap-20 lg:pl-0"
                  >
                    {/* Center spine hanko stamp marker */}
                    <div
                      className={cn(
                        "kage-milestone-stamp absolute left-0 top-2 z-10 flex h-12 w-12 items-center justify-center border-[2px] font-jp text-2xl font-black lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2",
                        style.stamp
                      )}
                      aria-hidden="true"
                    >
                      {milestone.kanji}
                    </div>

                    {/* Opposite-column Archival Margin Plate (fills the editorial rhythm) */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "kage-milestone-margin hidden lg:flex lg:flex-col lg:justify-center",
                        isLeft
                          ? "lg:col-start-2 lg:row-start-1 lg:items-start lg:pl-8"
                          : "lg:col-start-1 lg:row-start-1 lg:items-end lg:pr-8 lg:text-right"
                      )}
                    >
                      <div
                        className={cn(
                          "flex items-center gap-5",
                          !isLeft && "flex-row-reverse"
                        )}
                      >
                        <span
                          className={cn(
                            "select-none font-display text-[5.4rem] leading-[0.82] tracking-[-0.02em] kage-tabular",
                            milestone.highlighted
                              ? "text-[#C8322B]/32"
                              : "text-[#A89B87]/42"
                          )}
                        >
                          {milestone.index}
                        </span>

                        <div className="flex flex-col gap-1.5 border-l border-[#171512]/22 pl-4">
                          <span className="kage-vertical-text font-jp text-sm font-black tracking-[0.28em] text-[#8F2825]/70">
                            {milestone.verticalMotto}
                          </span>
                        </div>
                      </div>

                      <div
                        className={cn(
                          "mt-3 flex items-center gap-3 type-meta-micro text-[#524B42]",
                          !isLeft && "flex-row-reverse"
                        )}
                      >
                        <span className="inline-block h-px w-10 bg-[#171512]/35" />
                        <span>
                          {milestone.chapterCode} {"//"} {milestone.phase}
                        </span>
                      </div>
                    </div>

                    {/* Main Archival Content Panel */}
                    <div
                      className={cn(
                        "kage-milestone-entry relative",
                        isLeft
                          ? "lg:col-start-1 lg:row-start-1 lg:pr-4"
                          : "lg:col-start-2 lg:row-start-1 lg:pl-4"
                      )}
                    >
                      <article
                        className={cn(
                          "relative transition-[transform,box-shadow,background-color] duration-200",
                          style.card
                        )}
                      >
                        {/* Top metadata bar: index + type badge + duration */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171512]/18 pb-3">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 border px-2.5 py-1 type-meta-micro",
                              style.badge
                            )}
                          >
                            <span className="kage-tabular">#{milestone.index}</span>
                            <span>·</span>
                            <span>{milestone.category ?? milestone.phase}</span>
                          </span>
                          <span className="type-meta-micro text-[#524B42]">
                            {milestone.chapterCode}
                          </span>
                        </div>

                        {/* Highlighted Date / Duration with progressive underline */}
                        <div className="relative mt-4 inline-flex flex-col">
                          <span className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-none tracking-[0.02em] text-[#C8322B] kage-tabular">
                            {milestone.yearLabel}
                          </span>
                          <span
                            aria-hidden="true"
                            className="kage-date-rule mt-1 h-[2px] w-full origin-left bg-[#C8322B]"
                          />
                        </div>

                        {/* Role / Milestone Title */}
                        <h3 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] uppercase leading-[1.02] tracking-[0.01em] text-[#171512]">
                          {milestone.title}
                        </h3>

                        {/* Organization / Institution */}
                        <p className="mt-2 font-ui text-[0.84rem] font-semibold uppercase tracking-[0.06em] text-[#8F2825]">
                          {milestone.organization}
                          <span className="mx-2 text-[#A89B87]">•</span>
                          <span className="text-[#524B42]">
                            {milestone.location}
                          </span>
                        </p>

                        {/* Description */}
                        <p className="mt-3.5 font-body text-[0.94rem] leading-[1.7] text-[#171512]/88">
                          {milestone.summary}
                        </p>

                        {/* Supporting verified notes (never invented for GFG) */}
                        {milestone.details.length > 0 && (
                          <ul className="mt-4 space-y-1.5 border-t border-[#171512]/16 pt-3.5">
                            {milestone.details.map((detail) => (
                              <li
                                key={detail}
                                className="flex items-start gap-2.5 font-body text-[0.86rem] leading-relaxed text-[#524B42]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C8322B]"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Relevant skill tags */}
                        {milestone.skills.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2 pt-1">
                            {milestone.skills.map((skill) => (
                              <span
                                key={`${milestone.id}-${skill}`}
                                className="border border-[#171512]/30 bg-[#E6DAC4]/70 px-2.5 py-0.5 type-project-meta text-[#171512]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </article>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-14 flex justify-center">
            <div className="inline-flex items-center gap-3 border-y border-[#171512]/35 px-6 py-3 type-meta text-[#524B42]">
              <span className="font-jp text-lg font-black text-[#C8322B]">続</span>
              <span>ARCHIVE UPDATED · SEPTEMBER 2026</span>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
