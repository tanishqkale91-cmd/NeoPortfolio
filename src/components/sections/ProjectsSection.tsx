"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { KAGE_EASE } from "@/lib/motion-config";

export function ProjectsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Passive scroll-linked depth shift on decorative chapter numeral (never hijacks scroll)
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start end", "end start"],
  });
  const numeralY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <SectionWrapper
      id="projects"
      ariaLabel="Chapter 04 — The Forge"
      inkVariant="projects"
      className="bg-transparent pt-20 md:pt-28 lg:pt-32"
    >
      <div
        ref={headerRef}
        className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EditorialHeading
            chapterIndex="04"
            chapterName="THE FORGE"
            kanji="鍛"
            lines={["BUILT THROUGH", "EXPERIMENTATION."]}
            subtitle="Five selected engineering works presented as manga editorial plates — click any frame or dossier button to inspect scope, focus areas, and verified repository links."
          />
          <motion.div
            style={reduced ? undefined : { y: numeralY }}
            className="hidden shrink-0 pb-2 lg:block"
          >
            <span
              aria-hidden="true"
              className="select-none font-display text-[7.4rem] leading-[0.8] tracking-[-0.02em] text-[#A89B87]/36 kage-tabular"
            >
              04
            </span>
          </motion.div>
        </div>

        {/* Sweeping animated Japanese ink brushstroke travelling across entrance */}
        <svg
          viewBox="0 0 1200 26"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="my-10 h-6 w-full overflow-visible md:my-14"
        >
          <motion.path
            d="M2 15 C220 4, 480 22, 760 10 C960 3, 1090 18, 1198 11"
            stroke="#C8322B"
            strokeWidth="5.5"
            strokeLinecap="round"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.95, ease: KAGE_EASE.framerEditorial }}
          />
          <motion.path
            d="M120 22 C420 15, 780 24, 1140 16"
            stroke="#171512"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.85,
              delay: 0.16,
              ease: KAGE_EASE.framerEditorial,
            }}
          />
        </svg>
      </div>

      <ProjectShowcase projects={PROJECTS} />
    </SectionWrapper>
  );
}
