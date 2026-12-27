"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/animations";
import { soundManager } from "@/lib/audio/SoundManager";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type JourneyStatus = "idle" | "playing" | "paused";

interface JourneyStop {
  id: string;
  label: string;
  index: string;
  dwellMs: number;
  scrollDuration: number;
  ease: string;
}

const JOURNEY_STOPS: readonly JourneyStop[] = [
  { id: "hero-scrub-end", label: "THE WANDERING SAMURAI", index: "01", dwellMs: 900, scrollDuration: 5.2, ease: "power1.inOut" },
  { id: "about", label: "THE PHILOSOPHY", index: "02", dwellMs: 3200, scrollDuration: 1.5, ease: "power2.inOut" },
  { id: "arsenal", label: "THE ARSENAL", index: "03", dwellMs: 3200, scrollDuration: 1.6, ease: "power2.inOut" },
  { id: "projects", label: "THE FORGE", index: "04", dwellMs: 3600, scrollDuration: 1.7, ease: "power2.inOut" },
  { id: "activity", label: "KEIKO · 稽古", index: "05", dwellMs: 2800, scrollDuration: 1.5, ease: "power2.inOut" },
  { id: "experience", label: "THE JOURNEY", index: "06", dwellMs: 3200, scrollDuration: 1.6, ease: "power2.inOut" },
  { id: "contact", label: "THE FINAL LETTER", index: "07", dwellMs: 1400, scrollDuration: 1.5, ease: "power2.inOut" },
] as const;

export interface AutoJourneyController {
  status: JourneyStatus;
  currentIndex: string;
  currentLabel: string;
  start: () => void;
  pause: () => void;
  resume: () => void;
  exit: () => void;
}

const CANCEL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
  "Escape",
]);

/**
 * Optional guided portfolio tour driving native `window.scrollTo` through one
 * cancelable GSAP tween (zero competing smooth-scroll library or lock-in).
 * Stops immediately on any manual scroll, wheel, touch, or keyboard action.
 */
export function useAutoJourney(): AutoJourneyController {
  const reduced = useReducedMotion();
  const [status, setStatus] = useState<JourneyStatus>("idle");
  const [stepIdx, setStepIdx] = useState(0);

  const statusRef = useRef<JourneyStatus>("idle");
  const stepIdxRef = useRef(0);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const dwellTimerRef = useRef<number | null>(null);
  const runStepRef = useRef<(index: number) => void>(() => undefined);

  const setSyncedStatus = useCallback((next: JourneyStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const clearTimers = useCallback(() => {
    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }
    if (dwellTimerRef.current !== null) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
  }, []);

  const exit = useCallback(() => {
    clearTimers();
    setSyncedStatus("idle");
  }, [clearTimers, setSyncedStatus]);

  const computeTargetY = (stop: JourneyStop): number => {
    const navOffset = window.innerWidth >= 1024 ? 68 : 60;
    const maxY = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );

    if (stop.id === "hero-scrub-end") {
      const hero = document.getElementById("top");
      const heroHeight = hero ? hero.offsetHeight : window.innerHeight;
      const scrubDistance =
        window.innerWidth >= 1024
          ? Math.round(window.innerHeight * 1.15)
          : Math.round(window.innerHeight * 0.65);
      // Scroll cleanly across the hero video pin distance
      return Math.min(maxY, Math.max(heroHeight * 0.5, scrubDistance));
    }

    const el = document.getElementById(stop.id);
    if (!el) return window.scrollY;
    const rect = el.getBoundingClientRect();
    return Math.max(0, Math.min(maxY, Math.round(window.scrollY + rect.top - navOffset)));
  };

  useEffect(() => {
    runStepRef.current = (index: number) => {
      if (statusRef.current !== "playing") return;
      if (index >= JOURNEY_STOPS.length) {
        clearTimers();
        setSyncedStatus("idle");
        soundManager.play("temple-bell");
        return;
      }

      const stop = JOURNEY_STOPS[index];
      stepIdxRef.current = index;
      setStepIdx(index);

      const isMobile = window.innerWidth < 768;
      const targetY = computeTargetY(stop);
      const proxy = { y: window.scrollY };
      const dist = Math.abs(targetY - proxy.y);

      if (reduced || dist < 12) {
        window.scrollTo({ top: targetY, behavior: "auto" });
        if (index > 0) soundManager.play("bamboo-chime");
        dwellTimerRef.current = window.setTimeout(
          () => runStepRef.current(index + 1),
          reduced ? 900 : isMobile ? Math.round(stop.dwellMs * 0.65) : stop.dwellMs
        );
        return;
      }

      const duration = isMobile
        ? Math.max(0.85, stop.scrollDuration * 0.72)
        : stop.scrollDuration;

      tweenRef.current = gsap.to(proxy, {
        y: targetY,
        duration,
        ease: stop.ease,
        onUpdate: () => {
          window.scrollTo(0, proxy.y);
        },
        onComplete: () => {
          tweenRef.current = null;
          if (statusRef.current !== "playing") return;
          if (index > 0) soundManager.play("bamboo-chime");
          dwellTimerRef.current = window.setTimeout(
            () => runStepRef.current(index + 1),
            isMobile ? Math.round(stop.dwellMs * 0.65) : stop.dwellMs
          );
        },
      });
    };
  }, [clearTimers, reduced, setSyncedStatus]);

  const start = useCallback(() => {
    clearTimers();
    soundManager.play("temple-bell");
    setSyncedStatus("playing");
    window.scrollTo({ top: 0, behavior: "auto" });
    stepIdxRef.current = 0;
    setStepIdx(0);
    // Start smoothly on next frame after snapping cleanly to hero frame 0
    window.requestAnimationFrame(() => {
      if (statusRef.current === "playing") {
        runStepRef.current(0);
      }
    });
  }, [clearTimers, setSyncedStatus]);

  const pause = useCallback(() => {
    if (statusRef.current !== "playing") return;
    clearTimers();
    setSyncedStatus("paused");
  }, [clearTimers, setSyncedStatus]);

  const resume = useCallback(() => {
    if (statusRef.current !== "paused") return;
    setSyncedStatus("playing");
    runStepRef.current(stepIdxRef.current);
  }, [setSyncedStatus]);

  // Cancel immediately on any manual scroll input, keyboard nav, or tab switch
  useEffect(() => {
    if (status !== "playing") return;

    const cancelOnInput = () => {
      clearTimers();
      setSyncedStatus("idle");
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (CANCEL_KEYS.has(e.key)) cancelOnInput();
    };

    const onVisibility = () => {
      if (document.hidden) {
        clearTimers();
        setSyncedStatus("paused");
      }
    };

    window.addEventListener("wheel", cancelOnInput, { passive: true });
    window.addEventListener("touchstart", cancelOnInput, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("wheel", cancelOnInput);
      window.removeEventListener("touchstart", cancelOnInput);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [status, clearTimers, setSyncedStatus]);

  // Cleanup on unmount
  useEffect(() => clearTimers, [clearTimers]);

  const activeStop = JOURNEY_STOPS[stepIdx] ?? JOURNEY_STOPS[0];
  return {
    status,
    currentIndex: activeStop.index,
    currentLabel: activeStop.label,
    start,
    pause,
    resume,
    exit,
  };
}
