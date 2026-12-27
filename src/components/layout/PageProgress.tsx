"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

export function PageProgress() {
  const { progress } = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-[64px] z-[65] h-[2px] w-full bg-[#171512]/[0.06]"
    >
      <div
        className="h-full w-full origin-left bg-[#C8322B] transition-transform duration-75 will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
