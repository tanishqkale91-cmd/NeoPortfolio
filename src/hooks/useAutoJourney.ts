"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { soundManager } from "@/lib/audio/SoundManager";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type AutoScrollStatus = "off" | "on" | "paused";
export type AutoScrollSpeed = "slow" | "normal" | "fast";

export const AUTO_SCROLL_SPEEDS: Record<AutoScrollSpeed, { label: string; pxPerSec: number }> = {
  slow: { label: "SLOW", pxPerSec: 25 },
  normal: { label: "NORMAL", pxPerSec: 45 },
  fast: { label: "FAST", pxPerSec: 70 },
};

const SPEED_STORAGE_KEY = "kage-autoscroll-speed";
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

export interface AutoJourneyController {
  status: AutoScrollStatus;
  speed: AutoScrollSpeed;
  speedPxPerSec: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  toggle: () => void;
  stop: () => void;
  setSpeed: (speed: AutoScrollSpeed) => void;
}

/**
 * Single authoritative continuous auto-scroll controller.
 * - Uses one elapsed-time requestAnimationFrame loop with floating-point
 *   accumulation so Slow (25 px/s), Normal (45 px/s), and Fast (70 px/s) all
 *   glide smoothly across every section boundary without pauses or jumps.
 * - Persists preferred speed in localStorage; NEVER auto-starts on refresh.
 * - Immediately PAUSES on any manual wheel, trackpad, touch, keyboard, or nav
 *   input so clicking resume continues naturally from the current position.
 */
export function useAutoJourney(): AutoJourneyController {
  const reduced = useReducedMotion();
  const [status, setStatus] = useState<AutoScrollStatus>("off");
  const [speed, setSpeedState] = useState<AutoScrollSpeed>(() => {
    if (typeof window === "undefined") return "normal";
    try {
      const saved = window.localStorage.getItem(SPEED_STORAGE_KEY);
      if (saved === "slow" || saved === "normal" || saved === "fast") {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return "normal";
  });

  const statusRef = useRef<AutoScrollStatus>("off");
  const targetSpeedRef = useRef<number>(AUTO_SCROLL_SPEEDS[speed].pxPerSec);
  const currentSpeedRef = useRef<number>(0);
  const posRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number>(0);

  useEffect(() => {
    targetSpeedRef.current = AUTO_SCROLL_SPEEDS[speed].pxPerSec;
  }, [speed]);

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const setSyncedStatus = useCallback((next: AutoScrollStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const setSpeed = useCallback((next: AutoScrollSpeed) => {
    setSpeedState(next);
    targetSpeedRef.current = AUTO_SCROLL_SPEEDS[next].pxPerSec;
    try {
      window.localStorage.setItem(SPEED_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const startLoop = useCallback(() => {
    stopRaf();
    posRef.current = window.scrollY;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      if (statusRef.current !== "on") {
        rafRef.current = null;
        return;
      }

      if (document.hidden) {
        lastTsRef.current = now;
        rafRef.current = window.requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min((now - lastTsRef.current) / 1000, 0.05);
      lastTsRef.current = now;

      // Smoothly ramp velocity toward target speed without resetting position
      const target = targetSpeedRef.current;
      const lerpAlpha = Math.min(1, dt * 6.5);
      currentSpeedRef.current += (target - currentSpeedRef.current) * lerpAlpha;

      const maxY = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      posRef.current += currentSpeedRef.current * dt;

      if (posRef.current >= maxY - 0.5) {
        window.scrollTo({ top: maxY, behavior: "instant" as ScrollBehavior });
        currentSpeedRef.current = 0;
        rafRef.current = null;
        setSyncedStatus("off");
        return;
      }

      window.scrollTo({ top: posRef.current, behavior: "instant" as ScrollBehavior });
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [stopRaf, setSyncedStatus]);

  const start = useCallback(() => {
    if (reduced) return;
    soundManager.play("koto-note");
    currentSpeedRef.current = 0;
    setSyncedStatus("on");
    startLoop();
  }, [reduced, setSyncedStatus, startLoop]);

  const resume = useCallback(() => {
    if (reduced) return;
    soundManager.play("koto-note");
    setSyncedStatus("on");
    startLoop();
  }, [reduced, setSyncedStatus, startLoop]);

  const pause = useCallback(() => {
    if (statusRef.current !== "on") return;
    stopRaf();
    currentSpeedRef.current = 0;
    setSyncedStatus("paused");
  }, [stopRaf, setSyncedStatus]);

  const stop = useCallback(() => {
    stopRaf();
    currentSpeedRef.current = 0;
    setSyncedStatus("off");
  }, [stopRaf, setSyncedStatus]);

  const toggle = useCallback(() => {
    if (statusRef.current === "on") pause();
    else if (statusRef.current === "paused") resume();
    else start();
  }, [pause, resume, start]);

  // Immediately pause auto-scroll on any manual scroll, touch, or keyboard input
  useEffect(() => {
    if (status !== "on") return;

    const onManualInput = () => {
      pause();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (CANCEL_KEYS.has(e.key)) pause();
    };

    const onVisibility = () => {
      if (document.hidden) pause();
    };

    window.addEventListener("wheel", onManualInput, { passive: true });
    window.addEventListener("touchstart", onManualInput, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("wheel", onManualInput);
      window.removeEventListener("touchstart", onManualInput);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [status, pause]);

  // Cleanup rAF on unmount
  useEffect(() => stopRaf, [stopRaf]);

  return {
    status,
    speed,
    speedPxPerSec: AUTO_SCROLL_SPEEDS[speed].pxPerSec,
    start,
    pause,
    resume,
    toggle,
    stop,
    setSpeed,
  };
}
