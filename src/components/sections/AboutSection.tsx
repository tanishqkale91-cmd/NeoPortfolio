"use client";

import { PORTFOLIO } from "@/data/portfolio";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { MangaFrame } from "@/components/ui/MangaFrame";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { LivingSamuraiScene } from "@/components/effects/LivingSamuraiScene";
import { cn } from "@/lib/utils";

export function AboutSection() {
  const { about } = PORTFOLIO;

  return (
    <SectionWrapper
      id="about"
      ariaLabel="Chapter 02 — The Philosophy"
      inkVariant="about"
      ambientPreset="margin"
      className="bg-transparent py-20 md:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EditorialHeading
            chapterIndex={about.chapterIndex}
            chapterName="THE PHILOSOPHY"
            kanji={about.kanji}
            lines={about.headline}
          />
          <ParallaxLayer speed={16} className="hidden shrink-0 pb-2 lg:block">
            <span
              aria-hidden="true"
              className="select-none font-display text-[7rem] leading-[0.8] tracking-[-0.02em] text-[#9B8DA3]/32 kage-tabular"
            >
              02
            </span>
          </ParallaxLayer>
        </div>

        <BrushStroke variant="divider" color="#7654A8" className="my-10 md:my-12" />

        {/* Asymmetric Editorial Biography & Education Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Highlighted Intro, Biography & Guiding Principles */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <TextReveal>
              <blockquote className="relative border-l-[3px] border-[#7654A8] pl-6 md:pl-8">
                <p className="type-editorial-quote text-[#211C26]">
                  “{about.leadQuote}”
                </p>
              </blockquote>
            </TextReveal>

            <div className="space-y-5">
              <div className="flex items-center gap-3 type-meta text-[#5B3D86]">
                <span className="inline-block h-[1.5px] w-5 bg-[#7654A8]" aria-hidden="true" />
                <span>BIOGRAPHY {"//"} ORIGIN</span>
              </div>
              {about.paragraphs.map((paragraph, index) => (
                <TextReveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
                  <p className="type-body text-[#564959]">{paragraph}</p>
                </TextReveal>
              ))}
            </div>

            {/* Guiding principles open editorial ledger */}
            <div className="border-t-[2px] border-[#211C26]">
              {about.principles.map((principle, idx) => (
                <TextReveal key={principle.code} delay={idx * 0.06}>
                  <div className="group grid grid-cols-1 gap-3 border-b border-[#211C26]/25 px-2 py-6 transition-colors hover:bg-[#EFE5DB]/55 sm:grid-cols-[72px_1fr] sm:items-start">
                    <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1">
                      <span className="type-meta-micro text-[#564959] kage-tabular">
                        {principle.code} {"//"}
                      </span>
                      <span className="font-jp text-2xl font-black leading-none text-[#7654A8] transition-transform duration-200 group-hover:translate-x-1">
                        {principle.kanji}
                      </span>
                    </div>
                    <div>
                      <h3 className="type-subheading text-[#211C26]">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 max-w-[58ch] font-body text-sm leading-relaxed text-[#564959] md:text-[0.95rem]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </TextReveal>
              ))}
            </div>
          </div>

          {/* Right column: Study Illustration + Separated Education & Practice Timeline */}
          <div className="flex flex-col gap-10 lg:col-span-5">
            <MangaFrame
              thick
              shadow="gold"
              caption="PLATE 02 // THE ARCHITECT'S STUDY"
              kanjiStamp="構想"
              className="bg-[#EFE5DB]"
            >
              <ImageReveal
                direction="diagonal"
                parallax={5}
                className="aspect-[4/3] w-full bg-[#EFE5DB]"
              >
                <div className="h-full w-full scale-[1.04]">
                  <LivingSamuraiScene
                    src="/images/about/architect-study.webp"
                    alt="Contemplative wandering samurai-architect seated at a low wooden drafting desk with rolled scrolls and katana, looking out at crimson autumn maple branches"
                    variant="study"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </ImageReveal>
            </MangaFrame>

            {/* Clearly separated Education & Practice Timeline */}
            <TextReveal delay={0.1}>
              <div className="border-[2px] border-[#211C26] bg-[#F7F0E8]/88 p-5 shadow-[6px_6px_0_#211C26] sm:p-6">
                <div className="flex items-center justify-between border-b-[2px] border-[#211C26] pb-3">
                  <span className="type-meta text-[#211C26]">
                    EDUCATION &amp; PRACTICE
                  </span>
                  <span className="font-jp text-base font-black text-[#7654A8]">
                    学・歴
                  </span>
                </div>

                <ol className="relative mt-5 space-y-6 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-[1.5px] before:bg-[#211C26]/22">
                  {about.education.map((entry) => (
                    <li
                      key={entry.stage}
                      className="relative grid grid-cols-[32px_1fr] gap-4"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "relative z-10 flex h-8 w-8 items-center justify-center border-[1.5px] font-jp text-sm font-black leading-none",
                          entry.editable
                            ? "border-[#5B3D86]/50 bg-[#EFE5DB] text-[#5B3D86]"
                            : "border-[#211C26] bg-[#7654A8] text-[#F7F0E8]"
                        )}
                      >
                        {entry.kanji}
                      </span>
                      <div>
                        <p className="type-meta-micro text-[#564959]">
                          {entry.stage}
                        </p>
                        <h3
                          className={cn(
                            "mt-1 font-ui text-[1rem] font-bold uppercase leading-snug tracking-[0.03em]",
                            entry.editable
                              ? "text-[#5B3D86]"
                              : "text-[#211C26]"
                          )}
                        >
                          {entry.title}
                        </h3>
                        <p className="mt-0.5 type-data-inline text-[0.8rem] text-[#564959]">
                          {entry.institution}
                        </p>
                        <p className="mt-1.5 font-body text-xs leading-relaxed text-[#564959]">
                          {entry.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </TextReveal>

            {/* Quick Identity Reference Strip */}
            <TextReveal delay={0.14}>
              <dl className="divide-y divide-[#211C26]/18 border-y border-[#211C26]/40">
                {about.dossier.slice(0, 4).map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-[120px_1fr] gap-3 py-2.5 text-sm sm:grid-cols-[136px_1fr]"
                  >
                    <dt className="self-center type-meta-micro text-[#564959]">
                      {item.label}
                    </dt>
                    <dd className="font-body text-[0.9rem] font-medium text-[#211C26]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </TextReveal>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
