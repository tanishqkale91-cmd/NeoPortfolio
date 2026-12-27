"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { fetchGitHubRepos, matchCuratedRepo } from "@/lib/github-api";
import { ProjectFrame } from "@/components/projects/ProjectFrame";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { TextReveal } from "@/components/motion/TextReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { soundManager } from "@/lib/audio/SoundManager";
import { KAGE_EASE } from "@/lib/motion-config";

interface ProjectShowcaseProps {
  projects: ProjectItem[];
}

function InkChapterDivider({ color = "#7654A8", reduced }: { color?: string; reduced: boolean }) {
  return (
    <svg
      viewBox="0 0 1000 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="h-4 w-full overflow-visible"
    >
      <motion.path
        d="M2 10 C180 3, 420 15, 690 7 C820 4, 920 12, 998 8"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.85, ease: KAGE_EASE.framerEditorial }}
      />
      <motion.path
        d="M720 14 C820 12, 910 15, 985 11"
        stroke="#211C26"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, delay: 0.14, ease: KAGE_EASE.framerEditorial }}
      />
    </svg>
  );
}

const PROJECT_ACCENTS: Record<string, string> = {
  threadhub: "#7654A8",
  geekstober: "#E8A0B5",
  bhashini: "#5B3D86",
  "emergency-route": "#D88FA8",
  "faculty-platform": "#211C26",
};

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [enrichedProjects, setEnrichedProjects] =
    useState<ProjectItem[]>(projects);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const featuredRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const handleOpenProject = (project: ProjectItem) => {
    soundManager.play("shamisen-pluck");
    setActiveProject(project);
  };

  // Passive scroll-linked depth offset between featured plate artwork & numeral
  const { scrollYProgress: featProgress } = useScroll({
    target: featuredRef,
    offset: ["start end", "end start"],
  });
  const featNumX = useTransform(featProgress, [0, 1], [-14, 18]);

  // Enrich curated works once per mount via cached GitHub API helper
  useEffect(() => {
    let active = true;
    void fetchGitHubRepos().then((repos) => {
      if (!active || repos.length === 0) return;
      setEnrichedProjects((prev) =>
        prev.map((proj) => {
          const match = matchCuratedRepo(repos, proj.id);
          if (!match) return proj;
          return {
            ...proj,
            githubUrl: match.htmlUrl || proj.githubUrl,
            liveUrl: match.homepage || proj.liveUrl,
            repoName: match.name || proj.repoName,
            primaryLanguage: match.language || proj.primaryLanguage,
            updatedAt: match.updatedAt || proj.updatedAt,
            stars: match.stars,
            forks: match.forks,
          };
        })
      );
    });
    return () => {
      active = false;
    };
  }, []);

  const wideFeature = enrichedProjects.find((p) => p.layout === "feature-wide");
  const splitLeft = enrichedProjects.find((p) => p.layout === "split-left");
  const splitRight = enrichedProjects.find((p) => p.layout === "split-right");
  const archiveProjects = enrichedProjects.filter(
    (p) => p.layout === "editorial-horizontal"
  );

  return (
    <div className="relative z-10 w-full">
      <div className="mx-auto max-w-[1440px] space-y-24 px-5 pb-20 sm:px-8 lg:space-y-32 lg:px-12 lg:pb-24">
        {/* Featured Full-Width Manga Plate 01 */}
        {wideFeature && (
          <article ref={featuredRef} className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-14 -top-12 hidden h-[300px] w-[300px] -scale-x-100 opacity-[0.22] lg:block"
              style={{
                backgroundImage:
                  "url('/images/textures/vermilion-corner-wash.webp')",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
              }}
            />
            <div className="relative">
              <motion.div
                style={reduced ? undefined : { x: featNumX }}
                className="pointer-events-none absolute -top-14 right-2 z-0 hidden select-none lg:block"
              >
                <span className="font-display text-[10.5rem] leading-none text-[#9B8DA3]/28 kage-tabular">
                  {wideFeature.number}
                </span>
              </motion.div>
              <div className="relative z-10">
                <ProjectFrame
                  project={wideFeature}
                  aspectClass="aspect-[16/9]"
                  direction="diagonal"
                  accentColor={PROJECT_ACCENTS[wideFeature.id] ?? "#7654A8"}
                  onOpen={handleOpenProject}
                  priority={true}
                />
              </div>
            </div>

            <TextReveal className="mt-8 grid grid-cols-1 gap-8 pb-10 lg:grid-cols-[110px_1fr] lg:items-start">
              <motion.div
                initial={reduced ? undefined : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, ease: KAGE_EASE.framerEditorial }}
                className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-1"
              >
                <span className="font-display text-5xl leading-none text-[#7654A8] kage-tabular">
                  {wideFeature.number}
                </span>
                <span className="font-jp text-2xl font-black text-[#211C26]">
                  {wideFeature.kanji}
                </span>
              </motion.div>
              <ProjectCard project={wideFeature} onOpen={handleOpenProject} />
            </TextReveal>
            <InkChapterDivider color={PROJECT_ACCENTS[wideFeature.id] ?? "#7654A8"} reduced={reduced} />
          </article>
        )}

        {/* Split Manga Plate 02 */}
        {splitLeft && (
          <article className="relative space-y-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="relative lg:col-span-7">
                <motion.span
                  aria-hidden="true"
                  initial={reduced ? undefined : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55, ease: KAGE_EASE.framerEditorial }}
                  className="pointer-events-none absolute -left-4 -top-11 z-0 hidden select-none font-display text-[7.5rem] leading-none text-[#E8A0B5]/38 sm:block kage-tabular"
                >
                  {splitLeft.number}
                </motion.span>
                <div className="relative z-10">
                  <ProjectFrame
                    project={splitLeft}
                    aspectClass="aspect-[4/3]"
                    direction="left"
                    delay={0.08}
                    accentColor={PROJECT_ACCENTS[splitLeft.id] ?? "#E8A0B5"}
                    onOpen={handleOpenProject}
                  />
                </div>
              </div>
              <TextReveal delay={0.12} className="lg:col-span-5">
                <ProjectCard project={splitLeft} onOpen={handleOpenProject} />
              </TextReveal>
            </div>
            <InkChapterDivider color={PROJECT_ACCENTS[splitLeft.id] ?? "#E8A0B5"} reduced={reduced} />
          </article>
        )}

        {/* Split Manga Plate 03 */}
        {splitRight && (
          <article className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <TextReveal delay={0.12} className="order-2 lg:order-1 lg:col-span-5">
              <ProjectCard
                project={splitRight}
                onOpen={handleOpenProject}
                align="right"
              />
            </TextReveal>
            <div className="relative order-1 lg:order-2 lg:col-span-7">
              <motion.span
                aria-hidden="true"
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, ease: KAGE_EASE.framerEditorial }}
                className="pointer-events-none absolute -right-4 -top-11 z-0 hidden select-none font-display text-[7.5rem] leading-none text-[#7654A8]/24 sm:block kage-tabular"
              >
                {splitRight.number}
              </motion.span>
              <div className="relative z-10">
                <ProjectFrame
                  project={splitRight}
                  aspectClass="aspect-[4/3]"
                  direction="right"
                  delay={0.08}
                  accentColor={PROJECT_ACCENTS[splitRight.id] ?? "#5B3D86"}
                  onOpen={handleOpenProject}
                />
              </div>
            </div>
          </article>
        )}
      </div>

      {/* Natural Vertical Exhibition Band for Plates 04 & 05 (zero scroll hijacking) */}
      {archiveProjects.length > 0 && (
        <div className="relative z-10 w-full border-y-[2px] border-[#211C26] bg-[#EFE5DB]/88 py-14 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#211C26]/22 pb-4">
              <span className="type-meta text-[#211C26]">
                ARCHIVE PLATES {"//"} 04 — 05
              </span>
              <span className="type-meta-micro text-[#5B3D86]">
                SELECTED BUILDS · 鍛
              </span>
            </div>

            <div className="space-y-16 lg:space-y-20">
              {archiveProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={
                      idx % 2 === 1
                        ? "lg:order-2 lg:col-span-7"
                        : "lg:col-span-7"
                    }
                  >
                    <ProjectFrame
                      project={project}
                      aspectClass="aspect-[16/10]"
                      direction={idx % 2 === 1 ? "right" : "left"}
                      delay={0.06}
                      accentColor={PROJECT_ACCENTS[project.id] ?? "#7654A8"}
                      onOpen={handleOpenProject}
                    />
                  </div>
                  <TextReveal
                    delay={0.12}
                    className={
                      idx % 2 === 1
                        ? "flex flex-col gap-5 lg:order-1 lg:col-span-5"
                        : "flex flex-col gap-5 lg:col-span-5"
                    }
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-6xl leading-none text-[#7654A8] kage-tabular">
                        {project.number}
                      </span>
                      <span className="font-jp text-2xl font-black text-[#211C26]">
                        {project.kanji}
                      </span>
                    </div>
                    <ProjectCard
                      project={project}
                      onOpen={handleOpenProject}
                      compact
                    />
                  </TextReveal>
                </article>
              ))}
            </div>

            <div className="mt-16 flex flex-col items-start justify-between gap-6 border-[2px] border-[#211C26] bg-[#211C26] p-7 text-[#F7F0E8] sm:flex-row sm:items-center sm:p-9">
              <div>
                <span className="type-meta text-[#E8A0B5]">
                  END OF FORGE {"//"} 鍛
                </span>
                <p className="mt-2 font-display text-3xl uppercase leading-[0.95] text-[#F7F0E8] sm:text-4xl">
                  MORE BUILDS IN PROGRESS.
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#EFE5DB]/85">
                  Explore all public repositories on{" "}
                  <a
                    href="https://github.com/tanishqkale91-cmd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E8A0B5] underline underline-offset-4 hover:text-[#F7F0E8]"
                  >
                    github.com/tanishqkale91-cmd
                  </a>
                  .
                </p>
              </div>
              <a
                href="#activity"
                className="group inline-flex shrink-0 items-center gap-2 type-button text-[#7654A8] transition-colors hover:text-[#F7F0E8]"
              >
                <span>CONTINUE TO ACTIVITY</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      )}

      <ProjectDetails
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
