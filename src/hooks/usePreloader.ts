"use client";

import { useEffect, useState } from "react";

export interface PreloaderState {
  progress: number;
  loadedCount: number;
  totalCount: number;
  assetsReady: boolean;
  skipped: boolean;
  failedAssets: string[];
}

const CRITICAL_ASSETS = [
  "/images/hero/samurai-hero.webp",
  "/images/hero/maple-leaves.webp",
  "/images/hero/maple-leaf-single.webp",
  "/images/textures/paper-grain.webp",
  "/images/textures/sumi-corner-wash.webp",
  "/images/textures/vermilion-corner-wash.webp",
  "/images/textures/halftone.webp",
];

// Single in-memory flag: executes once per full document load/refresh and
// never replays on client navigation or scrolling.
let loaderCompletedThisLoad = false;

export function markPreloaderFinished(): void {
  loaderCompletedThisLoad = true;
}

function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    const timer = window.setTimeout(() => resolve(false), 7000);
    img.onload = () => {
      window.clearTimeout(timer);
      if (typeof img.decode === "function") {
        void img
          .decode()
          .catch(() => undefined)
          .finally(() => resolve(true));
      } else {
        resolve(true);
      }
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(false);
    };
    img.src = src;
  });
}

function waitForInitialLayout(): Promise<boolean> {
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => resolve(true));
    });
  });
}

/**
 * Authoritative asset-readiness hook checking critical fonts, hero imagery,
 * textures, and initial layout mount. Never relies on arbitrary fixed delays
 * to decide readiness; includes a safety timeout only to prevent hanging when
 * an upstream asset fails or stalls.
 */
export function usePreloader(): PreloaderState {
  const [skipped] = useState(() => loaderCompletedThisLoad);
  // +2: document.fonts.ready + initial layout paint confirmation
  const totalCount = CRITICAL_ASSETS.length + 2;
  const [loadedCount, setLoadedCount] = useState(() =>
    loaderCompletedThisLoad ? totalCount : 0
  );
  const [assetsReady, setAssetsReady] = useState(() => loaderCompletedThisLoad);
  const [failedAssets, setFailedAssets] = useState<string[]>([]);

  useEffect(() => {
    if (skipped) return;

    let cancelled = false;
    let completed = 0;
    const failed: string[] = [];

    const bump = () => {
      if (cancelled) return;
      completed += 1;
      setLoadedCount((prev) => Math.max(prev, Math.min(completed, totalCount)));
    };

    const run = async () => {
      const fontPromise =
        "fonts" in document
          ? document.fonts.ready.then(() => true).catch(() => true)
          : Promise.resolve(true);

      const layoutPromise = waitForInitialLayout();

      const assetPromises = CRITICAL_ASSETS.map(async (src) => {
        const ok = await preloadImage(src);
        if (!ok) failed.push(src);
        bump();
      });

      await fontPromise;
      bump();
      await layoutPromise;
      bump();
      await Promise.all(assetPromises);

      if (cancelled) return;
      setFailedAssets(failed);
      setLoadedCount(totalCount);
      setAssetsReady(true);
    };

    void run();

    // Error failsafe only: prevents infinite lock if a font/CDN hangs indefinitely
    const safety = window.setTimeout(() => {
      if (!cancelled) {
        setLoadedCount(totalCount);
        setAssetsReady(true);
      }
    }, 8500);

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, [skipped, totalCount]);

  const progress = Math.min(100, Math.round((loadedCount / totalCount) * 100));

  return {
    progress,
    loadedCount,
    totalCount,
    assetsReady,
    skipped,
    failedAssets,
  };
}
