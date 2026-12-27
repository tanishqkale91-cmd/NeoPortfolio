"use client";

import { useEffect, useRef } from "react";

/**
 * Direct DOM progress bar driven by a single passive scroll listener.
 * Never triggers React re-renders during scrolling.
 */
export function PageProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-[60px] z-[65] h-[2px] w-full bg-[#211C26]/[0.06]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-[#7654A8] will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
