"use client";

import { useEffect, useState } from "react";
import type { ChapterId } from "@/types/portfolio";

export interface ActiveNavigationState {
  activeChapter: ChapterId | null;
  scrolled: boolean;
}

const CHAPTER_ORDER: ChapterId[] = [
  "about",
  "arsenal",
  "projects",
  "activity",
  "experience",
  "contact",
];

/**
 * Tracks active chapter using IntersectionObserver (no pixel-by-pixel scroll
 * state updates) and a single boolean threshold for compact sticky header state.
 */
export function useScrollProgress(): ActiveNavigationState {
  const [activeChapter, setActiveChapter] = useState<ChapterId | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const visibleRatios = new Map<ChapterId, number>();

    const updateActive = () => {
      if (window.scrollY < 180) {
        setActiveChapter((prev) => (prev === null ? prev : null));
        return;
      }

      let bestId: ChapterId | null = null;
      let bestRatio = 0;

      for (const id of CHAPTER_ORDER) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId !== null) {
        setActiveChapter(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as ChapterId;
          if (!CHAPTER_ORDER.includes(id)) continue;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        updateActive();
      },
      {
        rootMargin: "-22% 0px -38% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    for (const id of CHAPTER_ORDER) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const onScroll = () => {
      const nextScrolled = window.scrollY > 36;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      if (window.scrollY < 180) {
        setActiveChapter((prev) => (prev === null ? prev : null));
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return { activeChapter, scrolled };
}
