"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { cn } from "@/lib/utils";

interface ProjectFrameProps {
  project: ProjectItem;
  aspectClass?: string;
  direction?: "left" | "right" | "up" | "diagonal" | "none";
  onOpen: (project: ProjectItem) => void;
  priority?: boolean;
  className?: string;
}

export function ProjectFrame({
  project,
  aspectClass = "aspect-[4/3]",
  direction = "diagonal",
  onOpen,
  priority = false,
  className,
}: ProjectFrameProps) {
  const frameRef = useRef<HTMLButtonElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !frameRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    frameRef.current.style.transform = `perspective(1100px) rotateY(${px * 3.5}deg) rotateX(${py * -2.8}deg)`;
  };

  const handleLeave = () => {
    if (!frameRef.current) return;
    frameRef.current.style.transform =
      "perspective(1100px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <button
      ref={frameRef}
      type="button"
      onClick={() => onOpen(project)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      data-cursor="hover"
      aria-label={`Inspect project dossier for ${project.name}`}
      className={cn(
        "group relative block w-full border-[3px] border-[#171512] bg-[#E6DAC4] text-left shadow-[10px_10px_0_#171512] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[12px_12px_0_#C8322B]",
        className
      )}
    >
      <ImageReveal
        direction={direction}
        parallax={4}
        immediate={direction === "none"}
        className={cn("relative w-full bg-[#E6DAC4]", aspectClass)}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="scale-[1.05] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.09]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between border-t-[2px] border-[#171512] bg-[#171512]/95 px-4 py-2.5 text-[#F2E8D5] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
          <span className="type-meta-micro">{project.category}</span>
          <span className="inline-flex items-center gap-1 font-display text-sm font-semibold tracking-[0.08em] text-[#B99A62]">
            OPEN DOSSIER
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </ImageReveal>

      <div className="flex items-center justify-between border-t-[2px] border-[#171512] bg-[#F2E8D5] px-4 py-2 type-meta-micro text-[#171512]">
        <span className="kage-tabular">{project.plateCode}</span>
        <span className="flex items-center gap-2">
          <span className="hidden text-[#524B42] sm:inline">{project.year}</span>
          <span className="font-jp text-sm font-black text-[#C8322B]">
            {project.kanji}
          </span>
        </span>
      </div>
    </button>
  );
}
