"use client";

import { PROJECTS } from "@/data/projects";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";

export function ProjectsSection() {
  return (
    <SectionWrapper
      id="projects"
      ariaLabel="Chapter 04 — The Forge"
      inkVariant="projects"
      className="bg-transparent pt-20 md:pt-28 lg:pt-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EditorialHeading
            chapterIndex="04"
            chapterName="THE FORGE"
            kanji="鍛"
            lines={["BUILT THROUGH", "EXPERIMENTATION."]}
            subtitle="Five selected engineering works presented as manga editorial plates — click any frame or dossier button to inspect scope, focus areas, and editable repository links."
          />
          <ParallaxLayer speed={14} className="hidden shrink-0 pb-2 lg:block">
            <span
              aria-hidden="true"
              className="select-none font-display text-[7rem] font-bold leading-[0.8] tracking-[-0.03em] text-[#A89B87]/28 kage-tabular"
            >
              04
            </span>
          </ParallaxLayer>
        </div>

        <BrushStroke variant="divider" color="#C8322B" className="my-10 md:my-14" />
      </div>

      <ProjectShowcase projects={PROJECTS} />
    </SectionWrapper>
  );
}
