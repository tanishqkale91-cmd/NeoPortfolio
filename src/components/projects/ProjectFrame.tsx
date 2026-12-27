"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { KAGE_EASE, KAGE_SPRING } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface ProjectFrameProps {
  project: ProjectItem;
  aspectClass?: string;
  direction?: "left" | "right" | "up" | "diagonal" | "none";
  onOpen: (project: ProjectItem) => void;
  priority?: boolean;
  delay?: number;
  accentColor?: string;
  className?: string;
}

const CLIP_FROM: Record<NonNullable<ProjectFrameProps["direction"]>, string> = {
  diagonal: "polygon(0 0, 14% 0, 0 100%, 0 100%)",
  left: "polygon(0 0, 0 0, 0 100%, 0 100%)",
  right: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
  up: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
  none: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
};

export function ProjectFrame({
  project,
  aspectClass = "aspect-[4/3]",
  direction = "diagonal",
  onOpen,
  priority = false,
  delay = 0,
  accentColor = "#C8322B",
  className,
}: ProjectFrameProps) {
  const frameRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  // Silky spring-based 3D tilt + reactive offset brutalist shadow
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(
    useTransform(px, [-0.5, 0.5], [-5.2, 5.2]),
    KAGE_SPRING.magnetic
  );
  const rotateX = useSpring(
    useTransform(py, [-0.5, 0.5], [4.2, -4.2]),
    KAGE_SPRING.magnetic
  );
  const shadowX = useSpring(
    useTransform(px, [-0.5, 0.5], [14, 6]),
    KAGE_SPRING.magnetic
  );
  const shadowY = useSpring(
    useTransform(py, [-0.5, 0.5], [14, 6]),
    KAGE_SPRING.magnetic
  );
  const boxShadow = useTransform(
    [shadowX, shadowY],
    ([sx, sy]) => `${sx}px ${sy}px 0 #171512`
  );

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduced || e.pointerType !== "mouse" || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      initial={
        reduced || direction === "none"
          ? { opacity: 1 }
          : { clipPath: CLIP_FROM[direction], opacity: 0.45, y: 18 }
      }
      whileInView={{
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.78,
        delay,
        ease: KAGE_EASE.framerEditorial,
      }}
      className={cn("relative", className)}
    >
      <motion.button
        ref={frameRef}
        type="button"
        onClick={() => onOpen(project)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        data-cursor="hover"
        aria-label={`Inspect project dossier for ${project.name}`}
        style={
          reduced
            ? undefined
            : {
                perspective: 1150,
                rotateX,
                rotateY,
                boxShadow,
                transformStyle: "preserve-3d",
              }
        }
        className="group relative block w-full border-[3px] border-[#171512] bg-[#E6DAC4] text-left shadow-[10px_10px_0_#171512] transition-colors duration-200 hover:border-[#C8322B] focus-visible:outline-offset-4"
      >
        <div className={cn("relative w-full overflow-hidden bg-[#E6DAC4]", aspectClass)}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="scale-[1.03] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.09]"
          />

          {/* Dynamic ink-spread wash expanding on hover */}
          <span
            aria-hidden="true"
            style={{ backgroundColor: `${accentColor}38` }}
            className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 scale-0 rounded-full transition-transform duration-500 ease-out group-hover:scale-[2.2]"
          />

          {/* Animated manga corner slash strokes on hover */}
          <span
            aria-hidden="true"
            style={{ backgroundColor: accentColor }}
            className="pointer-events-none absolute left-3 top-3 h-[2.5px] w-10 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
          />
          <span
            aria-hidden="true"
            style={{ backgroundColor: accentColor }}
            className="pointer-events-none absolute left-3 top-3 h-10 w-[2.5px] origin-top scale-y-0 transition-transform duration-300 delay-75 group-hover:scale-y-100"
          />

          {/* Floating kanji stamp at raised depth plane */}
          <span
            aria-hidden="true"
            style={reduced ? undefined : { transform: "translateZ(26px)" }}
            className="pointer-events-none absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center border-[2px] border-[#171512] bg-[#F2E8D5]/94 font-jp text-lg font-black text-[#C8322B] shadow-[3px_3px_0_#171512] transition-[transform,background-color,color] duration-250 group-hover:bg-[#C8322B] group-hover:text-[#F2E8D5]"
          >
            {project.kanji}
          </span>

          {/* Sliding dossier inspection ribbon */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between border-t-[2px] border-[#171512] bg-[#171512]/95 px-4 py-3 text-[#F2E8D5] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
            <span className="type-meta-micro text-[#E6DAC4]">{project.category}</span>
            <span className="inline-flex items-center gap-1.5 type-button text-[0.74rem] text-[#B99A62]">
              OPEN DOSSIER
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Plate index footer bar */}
        <div className="flex items-center justify-between border-t-[2px] border-[#171512] bg-[#F2E8D5] px-4 py-2.5 type-meta-micro text-[#171512] transition-colors group-hover:bg-[#171512] group-hover:text-[#F2E8D5]">
          <span className="kage-tabular">{project.plateCode}</span>
          <span className="flex items-center gap-2.5">
            <span className="hidden text-[#524B42] transition-colors group-hover:text-[#B99A62] sm:inline">
              {project.year}
            </span>
            <span className="font-jp text-sm font-black text-[#C8322B] transition-colors group-hover:text-[#F2E8D5]">
              {project.kanji}
            </span>
          </span>
        </div>
      </motion.button>
    </motion.div>
  );
}
