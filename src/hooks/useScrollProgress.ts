"use client";

import { useEffect, useState } from "react";
import type { ChapterId } from "@/types/portfolio";

export interface ScrollProgressState {
  progress: number;
  activeChapter: ChapterId | null;
  scrollY: number;
}

const CHAPTER_ORDER: ChapterId[] = [
  "about",
  "arsenal",
  "projects",
  "activity",
  "experience",
  "contact",
];

export function useScrollProgress(): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>({
    progress: 0,
    activeChapter: null,
    scrollY: 0,
  });

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      const viewportMid = window.innerHeight * 0.38;
      let activeChapter: ChapterId | null = null;

      for (const id of CHAPTER_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid && rect.bottom > viewportMid * 0.4) {
          activeChapter = id;
        }
      }

      if (scrollY < 180) {
        activeChapter = null;
      }

      setState((prev) => {
        if (
          Math.abs(prev.progress - progress) < 0.002 &&
          prev.activeChapter === activeChapter &&
          Math.abs(prev.scrollY - scrollY) < 4
        ) {
          return prev;
        }
        return { progress, activeChapter, scrollY };
      });
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return state;
}
