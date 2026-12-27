"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { fetchGitHubRepos, matchCuratedRepo } from "@/lib/github-api";
import { ProjectFrame } from "@/components/projects/ProjectFrame";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { TextReveal } from "@/components/motion/TextReveal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";

interface ProjectShowcaseProps {
  projects: ProjectItem[];
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [enrichedProjects, setEnrichedProjects] =
    useState<ProjectItem[]>(projects);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // Enrich curated works once per mount via cached GitHub API helper (static fallback if unavailable)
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
        {wideFeature && (
          <article className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-14 -top-12 hidden h-[300px] w-[300px] -scale-x-100 opacity-[0.2] lg:block"
              style={{
                backgroundImage:
                  "url('/images/textures/vermilion-corner-wash.webp')",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
              }}
            />
            <div className="relative">
              <ParallaxLayer
                speed={20}
                className="pointer-events-none absolute -top-12 right-2 z-0 hidden select-none lg:block"
              >
                <span className="font-display text-[10rem] leading-none text-[#A89B87]/26 kage-tabular">
                  {wideFeature.number}
                </span>
              </ParallaxLayer>
              <div className="relative z-10">
                <ProjectFrame
                  project={wideFeature}
                  aspectClass="aspect-[16/9]"
                  direction="diagonal"
                  onOpen={setActiveProject}
                  priority={false}
                />
              </div>
            </div>

            <TextReveal className="mt-8 grid grid-cols-1 gap-8 border-b border-[#171512]/25 pb-12 lg:grid-cols-[110px_1fr] lg:items-start">
              <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-1">
                <span className="font-display text-5xl leading-none text-[#C8322B] kage-tabular">
                  {wideFeature.number}
                </span>
                <span className="font-jp text-2xl font-black text-[#171512]">
                  {wideFeature.kanji}
                </span>
              </div>
              <ProjectCard project={wideFeature} onOpen={setActiveProject} />
            </TextReveal>
          </article>
        )}

        {splitLeft && (
          <article className="relative grid grid-cols-1 items-center gap-10 border-b border-[#171512]/25 pb-16 lg:grid-cols-12 lg:gap-12">
            <div className="relative lg:col-span-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-4 -top-10 z-0 hidden select-none font-display text-[7rem] leading-none text-[#B99A62]/36 sm:block kage-tabular"
              >
                {splitLeft.number}
              </span>
              <div className="relative z-10">
                <ProjectFrame
                  project={splitLeft}
                  aspectClass="aspect-[4/3]"
                  direction="left"
                  onOpen={setActiveProject}
                />
              </div>
            </div>
            <TextReveal className="lg:col-span-5">
              <ProjectCard project={splitLeft} onOpen={setActiveProject} />
            </TextReveal>
          </article>
        )}

        {splitRight && (
          <article className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <TextReveal className="order-2 lg:order-1 lg:col-span-5">
              <ProjectCard
                project={splitRight}
                onOpen={setActiveProject}
                align="right"
              />
            </TextReveal>
            <div className="relative order-1 lg:order-2 lg:col-span-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-10 z-0 hidden select-none font-display text-[7rem] leading-none text-[#C8322B]/22 sm:block kage-tabular"
              >
                {splitRight.number}
              </span>
              <div className="relative z-10">
                <ProjectFrame
                  project={splitRight}
                  aspectClass="aspect-[4/3]"
                  direction="right"
                  onOpen={setActiveProject}
                />
              </div>
            </div>
          </article>
        )}
      </div>

      {/* Natural Vertical Exhibition Band for Plates 04 & 05 (no scroll pinning/hijacking) */}
      {archiveProjects.length > 0 && (
        <div className="relative z-10 w-full border-y-[2px] border-[#171512] bg-[#E6DAC4]/88 py-14 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#171512]/22 pb-4">
              <span className="type-meta text-[#171512]">
                ARCHIVE PLATES {"//"} 04 — 05
              </span>
              <span className="type-meta-micro text-[#8F2825]">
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
                      onOpen={setActiveProject}
                    />
                  </div>
                  <TextReveal
                    className={
                      idx % 2 === 1
                        ? "flex flex-col gap-5 lg:order-1 lg:col-span-5"
                        : "flex flex-col gap-5 lg:col-span-5"
                    }
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-6xl leading-none text-[#C8322B] kage-tabular">
                        {project.number}
                      </span>
                      <span className="font-jp text-2xl font-black text-[#171512]">
                        {project.kanji}
                      </span>
                    </div>
                    <ProjectCard
                      project={project}
                      onOpen={setActiveProject}
                      compact
                    />
                  </TextReveal>
                </article>
              ))}
            </div>

            <div className="mt-16 flex flex-col items-start justify-between gap-6 border-[2px] border-[#171512] bg-[#171512] p-7 text-[#F2E8D5] sm:flex-row sm:items-center sm:p-9">
              <div>
                <span className="type-meta text-[#B99A62]">
                  END OF FORGE {"//"} 鍛
                </span>
                <p className="mt-2 font-display text-3xl uppercase leading-[0.95] text-[#F2E8D5] sm:text-4xl">
                  MORE BUILDS IN PROGRESS.
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#E6DAC4]/85">
                  Explore all public repositories on{" "}
                  <a
                    href="https://github.com/tanishqkale91-cmd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B99A62] underline underline-offset-4 hover:text-[#F2E8D5]"
                  >
                    github.com/tanishqkale91-cmd
                  </a>
                  .
                </p>
              </div>
              <a
                href="#activity"
                className="inline-flex shrink-0 items-center gap-2 type-button text-[#C8322B] transition-colors hover:text-[#F2E8D5]"
              >
                <span>CONTINUE TO ACTIVITY</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
