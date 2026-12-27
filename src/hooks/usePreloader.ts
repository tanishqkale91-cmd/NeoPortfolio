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
  "/images/hero/tanishq-samurai.webp",
  "/images/hero/hero-video-poster.webp",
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
 * Authoritative asset-readiness hook checking critical fonts, personal samurai
 * portrait, hero video poster, textures, hero video metadata, and initial layout.
 * Never blocks indefinitely if autoplay/video fails.
 */
export function usePreloader(videoReady = false): PreloaderState {
  const [skipped] = useState(() => loaderCompletedThisLoad);
  // +3: document.fonts.ready + initial layout paint + hero video metadata/fallback
  const totalCount = CRITICAL_ASSETS.length + 3;
  const [staticLoadedCount, setStaticLoadedCount] = useState(() =>
    loaderCompletedThisLoad ? CRITICAL_ASSETS.length + 2 : 0
  );
  const [staticReady, setStaticReady] = useState(() => loaderCompletedThisLoad);
  const [failedAssets, setFailedAssets] = useState<string[]>([]);
  const [videoFallbackReady, setVideoFallbackReady] = useState(
    () => loaderCompletedThisLoad
  );

  useEffect(() => {
    if (skipped) return;

    let cancelled = false;
    let completed = 0;
    const failed: string[] = [];

    const bump = () => {
      if (cancelled) return;
      completed += 1;
      setStaticLoadedCount((prev) =>
        Math.max(prev, Math.min(completed, CRITICAL_ASSETS.length + 2))
      );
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
      setStaticLoadedCount(CRITICAL_ASSETS.length + 2);
      setStaticReady(true);
    };

    void run();

    // Dead-network failsafe only: prevents hanging indefinitely if an upstream
    // font/video/image emits neither load nor error.
    const safety = window.setTimeout(() => {
      if (!cancelled) {
        setStaticLoadedCount(CRITICAL_ASSETS.length + 2);
        setStaticReady(true);
        setVideoFallbackReady(true);
      }
    }, 8000);

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, [skipped]);

  const effectiveVideoReady = videoReady || videoFallbackReady || skipped;
  const loadedCount = staticLoadedCount + (effectiveVideoReady ? 1 : 0);
  const assetsReady = skipped || (staticReady && effectiveVideoReady);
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
