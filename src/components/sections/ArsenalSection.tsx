"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

export function ArsenalSection() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  const isSingleView = selectedId !== "all";

  return (
    <SectionWrapper
      id="arsenal"
      ariaLabel="Chapter 03 — The Arsenal"
      inkVariant="arsenal"
      className="bg-[#E6DAC4]/62 py-20 md:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EditorialHeading
            chapterIndex="03"
            chapterName="THE ARSENAL"
            kanji="具"
            lines={["EVERY CRAFT", "NEEDS ITS TOOLS."]}
            subtitle="Structured across programming languages, development & design tools, frameworks & libraries, and backend & databases — preserving real technologies without arbitrary percentages."
          />
          <ParallaxLayer speed={14} className="hidden shrink-0 pb-2 lg:block">
            <span
              aria-hidden="true"
              className="select-none font-display text-[7rem] font-bold leading-[0.8] tracking-[-0.03em] text-[#A89B87]/32 kage-tabular"
            >
              03
            </span>
          </ParallaxLayer>
        </div>

        <BrushStroke variant="divider" color="#171512" className="my-10 md:my-12" />

        {/* Streamlined Category Filter Tabs — horizontally scrollable on narrow mobile */}
        <div
          role="tablist"
          aria-label="Filter technical arsenal by category"
          className="mb-10 flex flex-nowrap gap-x-6 overflow-x-auto border-b border-[#171512]/25 pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:overflow-visible"
        >
          {[
            { id: "all", label: "ALL DISCIPLINES", kanji: "全" },
            ...SKILL_CATEGORIES.map((c) => ({
              id: c.id,
              label: c.title.toUpperCase(),
              kanji: c.kanji,
            })),
          ].map((tab) => {
            const active = selectedId === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(tab.id)}
                className={cn(
                  "relative flex shrink-0 items-center gap-2 whitespace-nowrap pb-3 font-display text-[0.96rem] font-semibold tracking-[0.07em] transition-colors",
                  active
                    ? "text-[#8F2825]"
                    : "text-[#524B42]/80 hover:text-[#171512]"
                )}
              >
                <span className="font-jp text-sm font-black">{tab.kanji}</span>
                <span>{tab.label}</span>
                {active && (
                  <motion.span
                    layoutId="arsenalTabBar"
                    transition={{ duration: 0.3, ease: KAGE_EASE.framerEditorial }}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C8322B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 2x2 Manga-Inspired Editorial Discipline Panels */}
        <div
          className={cn(
            "grid grid-cols-1 gap-6 lg:gap-8",
            !isSingleView && "lg:grid-cols-2"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease: KAGE_EASE.framerEditorial }}
                className="flex flex-col border-[2px] border-[#171512] bg-[#F2E8D5]/88 p-6 shadow-[6px_6px_0_#171512] sm:p-7"
              >
                {/* Panel header */}
                <div className="flex items-start justify-between gap-4 border-b-[2px] border-[#171512] pb-5">
                  <div>
                    <p className="type-meta-micro text-[#524B42] kage-tabular">
                      {category.index} {"//"} {category.disciplineLabel}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold uppercase leading-[0.96] tracking-[0.01em] text-[#171512]">
                      {category.title}
                    </h3>
                    <p className="mt-2 max-w-[46ch] font-body text-sm leading-relaxed text-[#524B42]">
                      {category.summary}
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-[2px] border-[#C8322B] bg-[#C8322B] font-jp text-2xl font-black text-[#F2E8D5] shadow-[3px_3px_0_#171512]">
                    {category.kanji}
                  </span>
                </div>

                {/* Clean editorial skill rows */}
                <ul
                  className={cn(
                    "mt-3 divide-y divide-[#171512]/18",
                    isSingleView && "grid grid-cols-1 gap-x-8 md:grid-cols-2 md:divide-y-0"
                  )}
                >
                  {category.tools.map((tool, index) => (
                    <li
                      key={`${category.id}-${tool.name}`}
                      className={cn(
                        "group relative flex items-center justify-between gap-4 px-2.5 py-3.5 transition-colors duration-200 hover:bg-[#171512] hover:text-[#F2E8D5]",
                        isSingleView && "border-b border-[#171512]/18"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[3px] origin-bottom scale-y-0 bg-[#C8322B] transition-transform duration-200 group-hover:scale-y-100"
                      />
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] font-semibold text-[#524B42] transition-colors group-hover:text-[#B99A62] kage-tabular">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[1.22rem] font-semibold leading-none tracking-[0.03em]">
                          {tool.name}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "text-right font-mono text-[10px] uppercase tracking-[0.08em] transition-colors",
                          tool.confirmed
                            ? "text-[#524B42] group-hover:text-[#E6DAC4]"
                            : "text-[#8F2825] group-hover:text-[#B99A62]"
                        )}
                      >
                        {tool.confirmed ? tool.note : `EDIT // ${tool.note}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-7 type-meta-micro text-[#524B42]">
          NOTE {"//"} Entries marked{" "}
          <span className="font-bold text-[#8F2825]">EDIT</span> are configurable
          slots in{" "}
          <code className="border border-[#171512]/30 bg-[#F2E8D5] px-1.5 py-0.5 text-[#171512]">
            src/data/skills.ts
          </code>
          .
        </p>
      </div>
    </SectionWrapper>
  );
}
