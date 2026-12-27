"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  formatReadableDate,
  INTENSITY_LABELS,
} from "@/lib/activity/normalize";
import type { ActivityDay, ActivityPlatform } from "@/lib/activity/types";
import { KAGE_EASE } from "@/lib/motion-config";

interface HeatmapTooltipProps {
  day: ActivityDay | null;
  platform: ActivityPlatform;
  /** Percentage X coordinate (0–100) within the heatmap container */
  anchorX: number;
  /** Pixel Y coordinate relative to the heatmap container */
  anchorY: number;
}

export function HeatmapTooltip({
  day,
  platform,
  anchorX,
  anchorY,
}: HeatmapTooltipProps) {
  const unit = platform === "github" ? "contribution" : "submission";

  return (
    <AnimatePresence>
      {day && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, y: 4, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 2, scale: 0.96 }}
          transition={{ duration: 0.16, ease: KAGE_EASE.framerEditorial }}
          className="pointer-events-none absolute z-30 hidden min-w-[180px] border-[2px] border-[#211C26] bg-[#211C26] px-3 py-2 text-[#F7F0E8] shadow-[4px_4px_0_#7654A8] sm:block"
          style={{
            left: `${Math.min(Math.max(anchorX, 16), 84)}%`,
            top: Math.max(0, anchorY - 62),
            transform: "translateX(-50%)",
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-ui text-[0.78rem] font-bold tracking-[0.02em] text-[#F7F0E8] kage-tabular">
              {day.count === 0
                ? `No ${unit}s`
                : `${day.count} ${unit}${day.count === 1 ? "" : "s"}`}
            </span>
            <span className="border border-[#E8A0B5]/55 px-1.5 py-0.5 font-jp text-[10px] font-bold leading-none text-[#E8A0B5]">
              {INTENSITY_LABELS[day.level].kanji}
            </span>
          </div>
          <p className="mt-1 font-ui text-[10px] font-medium tracking-[0.04em] text-[#E2D6DC]">
            {formatReadableDate(day.date)}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
