"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { GitHubMark } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/types/portfolio";
import { JapaneseSeal } from "@/components/ui/JapaneseSeal";
import { KAGE_EASE } from "@/lib/motion-config";

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[140] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dossier-title"
        >
          {/* Scrim backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171512]/75"
            aria-hidden="true"
          />

          {/* Slide-over Manga Sheet */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: KAGE_EASE.framerEditorial }}
            className="relative z-10 flex h-full w-full max-w-[680px] flex-col overflow-y-auto border-l-[3px] border-[#171512] bg-[#F2E8D5] shadow-[-12px_0_0_rgba(23,22,19,0.28)]"
          >
            {/* Sticky Sheet Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b-[2.5px] border-[#171512] bg-[#171512] px-5 py-4 text-[#F2E8D5] sm:px-7">
              <div className="flex items-center gap-3">
                <span className="type-meta text-[#B99A62] kage-tabular">
                  {project.plateCode}
                </span>
                <span className="text-[#E6DAC4]/40">/</span>
                <span className="font-jp text-base font-black text-[#C8322B]">
                  {project.kanji}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project dossier"
                className="inline-flex h-10 w-10 items-center justify-center border-[2px] border-[#F2E8D5] bg-[#C8322B] text-[#F2E8D5] transition-colors hover:bg-[#8F2825]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Artwork */}
            <div className="relative aspect-[16/10] w-full shrink-0 border-b-[2.5px] border-[#171512] bg-[#171512]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 680px"
                className="object-cover"
              />
            </div>

            {/* Body */}
            <div className="flex flex-col gap-7 p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="type-meta text-[#8F2825]">
                    {project.category}
                  </span>
                  <JapaneseSeal
                    kanji={project.kanji}
                    size="sm"
                    variant="outline"
                  />
                </div>
                <h3
                  id="project-dossier-title"
                  className="mt-3 font-display text-[clamp(2.3rem,5.5vw,3.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.015em] text-[#171512]"
                >
                  {project.name}
                </h3>
                <p className="mt-2 font-editorial text-lg font-medium text-[#524B42]">
                  {project.subtitle}
                </p>
              </div>

              <div className="border-t border-[#171512]/25 pt-5">
                <h4 className="type-meta text-[#524B42]">OVERVIEW</h4>
                <p className="mt-2 type-body text-[#171512]">
                  {project.description}
                </p>
              </div>

              <div className="border-[2px] border-[#171512] bg-[#E6DAC4] p-5">
                <h4 className="type-meta text-[#171512]">CONTRIBUTION</h4>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#524B42]">
                  {project.contribution}
                </p>
              </div>

              <div>
                <h4 className="type-meta text-[#524B42]">KEY FOCUS AREAS</h4>
                <ul className="mt-3 divide-y divide-[#171512]/20 border-y-[1.5px] border-[#171512]">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 py-3 text-sm text-[#171512]"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#C8322B] kage-tabular">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="type-meta text-[#524B42]">STACK</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border-[1.5px] border-[#171512] bg-[#F2E8D5] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#171512]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verified Repository Metadata & Links */}
              {(project.repoName || project.primaryLanguage || project.updatedAt) && (
                <div className="flex flex-wrap items-center gap-4 border-t border-[#171512]/18 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#524B42] kage-tabular">
                  {project.repoName && <span>REPO · {project.repoName}</span>}
                  {project.primaryLanguage && (
                    <span>LANG · {project.primaryLanguage}</span>
                  )}
                  {project.updatedAt && <span>UPDATED · {project.updatedAt}</span>}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 border-t-[2px] border-[#171512] pt-6">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kage-btn kage-btn-secondary h-12 px-5 type-button"
                  >
                    <GitHubMark className="h-4 w-4" />
                    <span>SOURCE CODE</span>
                  </a>
                ) : (
                  <span className="inline-flex h-12 items-center gap-2 border-[1.5px] border-dashed border-[#171512]/45 bg-[#E6DAC4]/60 px-4 type-meta-micro text-[#524B42]">
                    <GitHubMark className="h-4 w-4" />
                    PRIVATE / NOT PUBLIC ON GITHUB
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kage-btn kage-btn-primary h-12 px-5 type-button"
                  >
                    <span>LIVE PREVIEW</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex h-12 items-center gap-2 border-[1.5px] border-dashed border-[#8F2825]/45 px-4 type-meta-micro text-[#8F2825]">
                    NO PUBLIC LIVE URL
                  </span>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
