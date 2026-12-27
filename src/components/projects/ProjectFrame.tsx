"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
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
  accentColor = "#7654A8",
  className,
}: ProjectFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  // Passive layered image parallax responding to scroll forward & backward
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const stampY = useTransform(scrollYProgress, [0, 1], [10, -10]);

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
    ([sx, sy]) => `${sx}px ${sy}px 0 #211C26`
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
    <div ref={wrapRef} className={cn("relative", className)}>
      <motion.div
        initial={
          reduced || direction === "none"
            ? { opacity: 1 }
            : { clipPath: CLIP_FROM[direction], opacity: 0.72, y: 16 }
        }
        whileInView={{
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.72,
          delay,
          ease: KAGE_EASE.framerEditorial,
        }}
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
        className="group relative block w-full border-[3px] border-[#211C26] bg-[#EFE5DB] text-left shadow-[10px_10px_0_#211C26] transition-colors duration-200 hover:border-[#7654A8] focus-visible:outline-offset-4"
      >
        <div className={cn("relative w-full overflow-hidden bg-[#EFE5DB]", aspectClass)}>
          <motion.div
            style={reduced ? undefined : { y: imageY }}
            className="absolute -inset-y-[6%] inset-x-0"
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority={priority}
              loading={priority ? "eager" : "lazy"}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="scale-[1.04] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.1]"
            />
          </motion.div>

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

          {/* Floating kanji stamp at raised depth plane with passive scroll drift */}
          <motion.span
            aria-hidden="true"
            style={reduced ? undefined : { transform: "translateZ(26px)", y: stampY }}
            className="pointer-events-none absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center border-[2px] border-[#211C26] bg-[#F7F0E8]/94 font-jp text-lg font-black text-[#7654A8] shadow-[3px_3px_0_#211C26] transition-[background-color,color] duration-250 group-hover:bg-[#7654A8] group-hover:text-[#F7F0E8]"
          >
            {project.kanji}
          </motion.span>

          {/* Sliding dossier inspection ribbon */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between border-t-[2px] border-[#211C26] bg-[#211C26]/95 px-4 py-3 text-[#F7F0E8] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
            <span className="type-meta-micro text-[#EFE5DB]">{project.category}</span>
            <span className="inline-flex items-center gap-1.5 type-button text-[0.74rem] text-[#E8A0B5]">
              OPEN DOSSIER
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Plate index footer bar */}
        <div className="flex items-center justify-between border-t-[2px] border-[#211C26] bg-[#F7F0E8] px-4 py-2.5 type-meta-micro text-[#211C26] transition-colors group-hover:bg-[#211C26] group-hover:text-[#F7F0E8]">
          <span className="kage-tabular">{project.plateCode}</span>
          <span className="flex items-center gap-2.5">
            <span className="hidden text-[#564959] transition-colors group-hover:text-[#E8A0B5] sm:inline">
              {project.year}
            </span>
            <span className="font-jp text-sm font-black text-[#7654A8] transition-colors group-hover:text-[#F7F0E8]">
              {project.kanji}
            </span>
          </span>
        </div>
      </motion.button>
      </motion.div>
    </div>
  );
}
