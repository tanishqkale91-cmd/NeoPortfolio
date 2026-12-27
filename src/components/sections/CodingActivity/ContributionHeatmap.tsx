"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { formatReadableDate, INTENSITY_LABELS } from "@/lib/activity/normalize";
import type {
  ActivityCalendarData,
  ActivityDay,
} from "@/lib/activity/types";
import { HEATMAP_LEVEL_COLORS } from "@/components/sections/CodingActivity/HeatmapLegend";
import { HeatmapTooltip } from "@/components/sections/CodingActivity/HeatmapTooltip";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface ContributionHeatmapProps {
  data: ActivityCalendarData;
}

const WEEKDAY_LABELS = [
  { idx: 1, label: "Mon" },
  { idx: 3, label: "Wed" },
  { idx: 5, label: "Fri" },
];

export function ContributionHeatmap({ data }: ContributionHeatmapProps) {
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState<{
    day: ActivityDay;
    x: number;
    y: number;
  } | null>(null);

  const unit = data.platform === "github" ? "contribution" : "submission";
  const weekCount = data.weeks.length;

  const activateDay = (
    day: ActivityDay,
    target: HTMLElement
  ) => {
    const wrap = scrollWrapRef.current;
    if (!wrap || !day.inRange) return;
    const wrapRect = wrap.getBoundingClientRect();
    const cellRect = target.getBoundingClientRect();
    const centerX = cellRect.left - wrapRect.left + cellRect.width / 2;
    const topY = cellRect.top - wrapRect.top;
    const xPct = (centerX / Math.max(wrapRect.width, 1)) * 100;
    setHovered({ day, x: xPct, y: topY });
  };

  return (
    <div
      ref={scrollWrapRef}
      className="relative"
      onMouseLeave={() => setHovered(null)}
    >
      {/* Floating custom Japanese tooltip */}
      <HeatmapTooltip
        day={hovered?.day ?? null}
        platform={data.platform}
        anchorX={hovered?.x ?? 50}
        anchorY={hovered?.y ?? 0}
      />

      {/* Horizontal scroll container ONLY on narrow screens so desktop fits all 53 weeks cleanly */}
      <div className="overflow-x-auto pb-2 pt-1 xl:overflow-visible [scrollbar-width:thin]">
        <div className="min-w-[520px] xl:min-w-0">
          {/* Month labels row */}
          <div className="mb-1.5 grid grid-cols-[24px_1fr] items-end gap-1.5">
            <span aria-hidden="true" />
            <div
              className="relative grid"
              style={{
                gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`,
              }}
            >
              {data.monthLabels.map((month) => (
                <span
                  key={`${month.label}-${month.weekIndex}`}
                  style={{ gridColumnStart: month.weekIndex + 1 }}
                  className="col-span-3 truncate font-ui text-[9.5px] font-semibold uppercase tracking-[0.04em] text-[#564959]"
                >
                  {month.label}
                </span>
              ))}
            </div>
          </div>

          {/* Weekday axis + 53-week archival ink grid */}
          <div className="grid grid-cols-[24px_1fr] gap-1.5">
            {/* Weekday labels */}
            <div className="grid grid-rows-7 gap-[2px] pr-0.5 text-right font-ui text-[9.5px] font-semibold text-[#564959]">
              {Array.from({ length: 7 }, (_, rowIdx) => {
                const match = WEEKDAY_LABELS.find((w) => w.idx === rowIdx);
                return (
                  <span
                    key={rowIdx}
                    className="flex items-center justify-end leading-none"
                  >
                    {match?.label ?? ""}
                  </span>
                );
              })}
            </div>

            {/* Week columns with progressive left-to-right staggered reveal */}
            <div
              role="grid"
              aria-label={`${data.platform === "github" ? "GitHub" : "LeetCode"} activity heatmap`}
              className="grid gap-[2px]"
              style={{
                gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`,
              }}
              onBlur={() => setHovered(null)}
            >
              {data.weeks.map((week, weekIdx) => (
                <motion.div
                  key={`${data.selectedYear ?? "rolling"}-${weekIdx}`}
                  role="row"
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduced
                      ? undefined
                      : {
                          duration: 0.28,
                          delay: Math.min(weekIdx * 0.011, 0.52),
                          ease: [0.16, 1, 0.3, 1],
                        }
                  }
                  className="grid grid-rows-7 gap-[2px]"
                >
                  {week.days.map((day) => {
                    if (!day.inRange) {
                      return (
                        <span
                          key={day.date}
                          aria-hidden="true"
                          className="aspect-square w-full bg-transparent"
                        />
                      );
                    }

                    const isSelected = hovered?.day.date === day.date;
                    const ariaText = `${day.count} ${unit}${day.count === 1 ? "" : "s"} on ${formatReadableDate(day.date)} — ${INTENSITY_LABELS[day.level].label}`;

                    return (
                      <button
                        key={day.date}
                        type="button"
                        role="gridcell"
                        aria-label={ariaText}
                        onMouseEnter={(e) => activateDay(day, e.currentTarget)}
                        onFocus={(e) => activateDay(day, e.currentTarget)}
                        onClick={(e) => activateDay(day, e.currentTarget)}
                        style={{
                          backgroundColor: HEATMAP_LEVEL_COLORS[day.level],
                        }}
                        className={cn(
                          "aspect-square w-full border transition-[transform,border-color,box-shadow] duration-150 focus-visible:z-20 focus-visible:outline-none",
                          isSelected
                            ? "z-20 scale-[1.28] border-[#211C26] shadow-[0_0_0_1px_#F7F0E8]"
                            : day.level === 0
                              ? "border-[#211C26]/10 hover:z-10 hover:scale-[1.22] hover:border-[#211C26]"
                              : "border-[#211C26]/22 hover:z-10 hover:scale-[1.22] hover:border-[#211C26]"
                        )}
                      />
                    );
                  })}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected date summary strip for comfortable touch inspection on mobile */}
      <div className="mt-2 flex min-h-[20px] items-center justify-between gap-2 text-[#564959] sm:hidden">
        <span className="font-ui text-[10px] font-medium">
          {hovered?.day
            ? `${formatReadableDate(hovered.day.date)} · ${hovered.day.count} ${unit}${hovered.day.count === 1 ? "" : "s"}`
            : "Tap any square to inspect date"}
        </span>
        {hovered?.day && (
          <span className="font-jp text-[11px] font-bold text-[#7654A8]">
            {INTENSITY_LABELS[hovered.day.level].kanji}
          </span>
        )}
      </div>
    </div>
  );
}
