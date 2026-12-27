"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import {
  AUTO_SCROLL_SPEEDS,
  type AutoJourneyController,
  type AutoScrollSpeed,
} from "@/hooks/useAutoJourney";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface JourneyControlsProps {
  journey: AutoJourneyController;
}

const SPEED_OPTIONS: AutoScrollSpeed[] = ["slow", "normal", "fast"];

/**
 * Discreet bottom-right HUD shown while continuous Auto-Scroll is ON or PAUSED.
 * Offers smooth speed switching (25 / 45 / 70 px/s) without resetting position.
 */
export function JourneyControls({ journey }: JourneyControlsProps) {
  const visible = journey.status !== "off";

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key="autoscroll-hud"
          aria-label="Continuous auto-scroll controls"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 16, opacity: 0 }}
          transition={{ duration: 0.24, ease: KAGE_EASE.framerEditorial }}
          className="fixed bottom-5 right-5 z-[85] flex flex-wrap items-center gap-2 border-[2px] border-[#302630] bg-[#F7F0E8]/96 px-3 py-2 text-[#211C26] shadow-[5px_5px_0_#302630] sm:bottom-6 sm:right-6"
        >
          <div className="mr-1 flex items-center gap-2 border-r border-[#302630]/22 pr-2.5">
            <span
              aria-hidden="true"
              className={
                journey.status === "on"
                  ? "kage-pulse-dot h-2 w-2 rounded-full bg-[#7654A8]"
                  : "h-2 w-2 rounded-full bg-[#E8A0B5]"
              }
            />
            <span className="type-meta-micro text-[#5B3D86]">
              {journey.status === "on" ? "ON" : "PAUSED"}
            </span>
          </div>

          {journey.status === "on" ? (
            <button
              type="button"
              onClick={journey.pause}
              className="inline-flex h-7 items-center gap-1 border border-[#302630] bg-[#211C26] px-2.5 type-meta-micro text-[#F7F0E8] transition-colors hover:bg-[#5B3D86]"
            >
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>PAUSE</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={journey.resume}
              className="inline-flex h-7 items-center gap-1 border border-[#302630] bg-[#7654A8] px-2.5 type-meta-micro text-[#F7F0E8] transition-colors hover:bg-[#5B3D86]"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>RESUME</span>
            </button>
          )}

          {/* Smooth 3-step speed selector (25 / 45 / 70 px/s) */}
          <div
            role="group"
            aria-label="Auto-scroll speed"
            className="flex items-center border border-[#302630]/40 bg-[#EFE5DB]"
          >
            {SPEED_OPTIONS.map((opt) => {
              const active = journey.speed === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => journey.setSpeed(opt)}
                  aria-pressed={active}
                  title={`${AUTO_SCROLL_SPEEDS[opt].label} (${AUTO_SCROLL_SPEEDS[opt].pxPerSec} px/s)`}
                  className={cn(
                    "h-7 px-2 type-meta-micro transition-colors kage-tabular",
                    active
                      ? "bg-[#E8A0B5] text-[#211C26]"
                      : "text-[#564959] hover:bg-[#C8B5E2]/45 hover:text-[#211C26]"
                  )}
                >
                  {AUTO_SCROLL_SPEEDS[opt].label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={journey.stop}
            aria-label="Turn auto-scroll off"
            className="inline-flex h-7 items-center gap-1 border border-[#302630]/45 bg-[#EFE5DB] px-2 type-meta-micro text-[#211C26] transition-colors hover:border-[#7654A8] hover:text-[#7654A8]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>OFF</span>
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
