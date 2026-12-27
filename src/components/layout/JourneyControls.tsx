"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, X } from "lucide-react";
import type { AutoJourneyController } from "@/hooks/useAutoJourney";
import { KAGE_EASE } from "@/lib/motion-config";

interface JourneyControlsProps {
  journey: AutoJourneyController;
}

/**
 * Discreet bottom-right HUD shown exclusively while Auto Journey is active.
 */
export function JourneyControls({ journey }: JourneyControlsProps) {
  const active = journey.status !== "idle";

  return (
    <AnimatePresence>
      {active && (
        <motion.aside
          key="journey-hud"
          aria-label="Auto Journey playback controls"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 16, opacity: 0 }}
          transition={{ duration: 0.28, ease: KAGE_EASE.framerEditorial }}
          className="fixed bottom-5 right-5 z-[85] flex flex-wrap items-center gap-2.5 border-[2px] border-[#171512] bg-[#F2E8D5]/96 px-3.5 py-2.5 text-[#171512] shadow-[5px_5px_0_#171512] sm:bottom-6 sm:right-6"
        >
          <div className="mr-1.5 flex items-center gap-2 border-r border-[#171512]/22 pr-3">
            <span
              aria-hidden="true"
              className={
                journey.status === "playing"
                  ? "kage-pulse-dot h-2 w-2 rounded-full bg-[#C8322B]"
                  : "h-2 w-2 rounded-full bg-[#B99A62]"
              }
            />
            <span className="type-meta-micro text-[#8F2825] kage-tabular">
              CH.{journey.currentIndex}
            </span>
            <span className="hidden type-meta-micro text-[#171512] sm:inline">
              {journey.currentLabel}
            </span>
          </div>

          {journey.status === "playing" ? (
            <button
              type="button"
              onClick={journey.pause}
              className="inline-flex h-8 items-center gap-1.5 border border-[#171512] bg-[#171512] px-2.5 type-meta-micro text-[#F2E8D5] transition-colors hover:bg-[#8F2825]"
            >
              <Pause className="h-3 w-3" aria-hidden="true" />
              <span>PAUSE</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={journey.resume}
              className="inline-flex h-8 items-center gap-1.5 border border-[#171512] bg-[#C8322B] px-2.5 type-meta-micro text-[#F2E8D5] transition-colors hover:bg-[#8F2825]"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>RESUME</span>
            </button>
          )}

          <button
            type="button"
            onClick={journey.exit}
            aria-label="Exit automatic portfolio journey"
            className="inline-flex h-8 items-center gap-1 border border-[#171512]/45 bg-[#E6DAC4] px-2.5 type-meta-micro text-[#171512] transition-colors hover:border-[#C8322B] hover:bg-[#F2E8D5] hover:text-[#C8322B]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>EXIT</span>
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
