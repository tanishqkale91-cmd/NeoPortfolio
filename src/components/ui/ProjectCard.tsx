"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GitHubMark } from "@/components/ui/BrandIcons";
import { InkButton } from "@/components/ui/InkButton";
import type { ProjectItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
  align?: "left" | "right";
  compact?: boolean;
  className?: string;
}

/**
 * Reusable editorial project metadata & actions panel pairing cleanly with ProjectFrame.
 */
export function ProjectCard({
  project,
  onOpen,
  align = "left",
  compact = false,
  className,
}: ProjectCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between",
        compact ? "gap-4" : "gap-6",
        align === "right" && "lg:items-end lg:text-right",
        className
      )}
    >
      <div>
        <div
          className={cn(
            "flex items-center gap-3 type-meta text-[#8F2825]",
            align === "right" && "lg:flex-row-reverse"
          )}
        >
          <span className="inline-block h-[1.5px] w-5 bg-[#C8322B]" aria-hidden="true" />
          <span>{project.category}</span>
        </div>

        <h3
          className={cn(
            "mt-3 text-[#171512]",
            compact
              ? "font-display font-bold uppercase leading-[0.94] tracking-[-0.015em] text-[clamp(1.75rem,3vw,2.65rem)] text-balance"
              : "type-project-title"
          )}
        >
          {project.name}
        </h3>
        <p className="mt-2 font-editorial text-lg font-medium text-[#524B42]">
          {project.subtitle}
        </p>

        <p
          className={cn(
            "mt-5 type-body text-[#524B42] max-w-[54ch]",
            align === "right" && "lg:ml-auto"
          )}
        >
          {project.summary}
        </p>

        <div
          className={cn(
            "mt-5 flex flex-wrap gap-2",
            align === "right" && "lg:justify-end"
          )}
        >
          {project.stack.map((tech) => (
            <span
              key={`${project.id}-${tech}`}
              className="border border-[#171512]/55 bg-[#E6DAC4]/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#171512]"
            >
              {tech}
            </span>
          ))}
          {project.repoName && project.updatedAt && (
            <span className="border border-[#B99A62]/70 bg-[#F2E8D5] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#524B42] kage-tabular">
              GITHUB · {project.updatedAt}
            </span>
          )}
        </div>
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
          className="h-12 px-5"
        >
          <span>INSPECT DOSSIER</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
