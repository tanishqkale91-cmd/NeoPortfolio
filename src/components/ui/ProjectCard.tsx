"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GitHubMark } from "@/components/ui/BrandIcons";
import { InkButton } from "@/components/ui/InkButton";
import type { ProjectItem } from "@/types/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
  align?: "left" | "right";
  compact?: boolean;
  className?: string;
}

/**
 * Editorial project metadata & actions panel with staggered tech stack reveal
 * and expressive hover accents.
 */
export function ProjectCard({
  project,
  onOpen,
  align = "left",
  compact = false,
  className,
}: ProjectCardProps) {
  const reduced = useReducedMotion();

  return (
    <div
      className={cn(
        "group/card flex flex-col justify-between",
        compact ? "gap-4" : "gap-6",
        align === "right" && "lg:items-end lg:text-right",
        className
      )}
    >
      <div>
        <div
          className={cn(
            "flex items-center gap-3 type-meta text-[#5B3D86]",
            align === "right" && "lg:flex-row-reverse"
          )}
        >
          <span
            className="inline-block h-[2px] w-6 bg-[#7654A8] transition-all duration-300 group-hover/card:w-10"
            aria-hidden="true"
          />
          <span>{project.category}</span>
        </div>

        <h3
          className={cn(
            "mt-3 text-[#211C26] transition-colors duration-200 group-hover/card:text-[#5B3D86]",
            compact
              ? "font-display uppercase leading-[0.94] tracking-[-0.015em] text-[clamp(1.75rem,3vw,2.65rem)] text-balance"
              : "type-project-title"
          )}
        >
          {project.name}
        </h3>
        <p className="mt-2 font-editorial text-lg font-medium text-[#564959]">
          {project.subtitle}
        </p>

        <p
          className={cn(
            "mt-5 type-body text-[#564959] max-w-[54ch]",
            align === "right" && "lg:ml-auto"
          )}
        >
          {project.summary}
        </p>

        <ul
          className={cn(
            "mt-5 flex flex-wrap gap-2",
            align === "right" && "lg:justify-end"
          )}
        >
          {project.stack.map((tech, idx) => (
            <motion.li
              key={`${project.id}-${tech}`}
              initial={reduced ? undefined : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.32,
                delay: idx * 0.045,
                ease: KAGE_EASE.framerEditorial,
              }}
              className="border border-[#211C26]/55 bg-[#EFE5DB]/85 px-2.5 py-1 type-project-meta text-[#211C26] transition-[transform,border-color,background-color,color] duration-200 hover:-translate-y-0.5 hover:border-[#7654A8] hover:bg-[#211C26] hover:text-[#F7F0E8]"
            >
              {tech}
            </motion.li>
          ))}
          {project.repoName && project.updatedAt && (
            <li className="border border-[#E8A0B5]/70 bg-[#F7F0E8] px-2.5 py-1 type-project-meta text-[#564959] kage-tabular">
              GITHUB · {project.updatedAt}
            </li>
          )}
        </ul>
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center gap-3 pt-2",
          align === "right" && "lg:justify-end"
        )}
      >
        <InkButton
          variant="primary"
          onClick={() => onOpen(project)}
          className="group h-12 px-5"
        >
          <span>INSPECT DOSSIER</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </InkButton>

        {project.githubUrl && (
          <InkButton
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="h-12 px-4"
          >
            <GitHubMark className="h-4 w-4" />
            <span>CODE</span>
          </InkButton>
        )}

        {project.liveUrl && (
          <InkButton
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="h-12 px-4"
          >
            <span>LIVE</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </InkButton>
        )}
      </div>
    </div>
  );
}
