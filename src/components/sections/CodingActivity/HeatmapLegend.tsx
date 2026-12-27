import type { ActivityLevel } from "@/lib/activity/types";
import { INTENSITY_LABELS } from "@/lib/activity/normalize";

export const HEATMAP_LEVEL_COLORS: Record<ActivityLevel, string> = {
  0: "#E5DAC4", // faded parchment
  1: "#D7C4A0", // light beige
  2: "#B99A60", // muted antique gold
  3: "#B8322A", // deep vermilion
  4: "#7E1E1B", // rich crimson
};

const LEVELS: ActivityLevel[] = [0, 1, 2, 3, 4];

export function HeatmapLegend() {
  return (
    <div
      className="flex flex-wrap items-center gap-2 text-[#756B5D]"
      aria-label="Activity intensity legend"
    >
      <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.14em]">
        Less <span className="ml-0.5 font-jp font-bold text-[#756B5D]">少</span>
      </span>
      <ul className="flex items-center gap-1" role="list">
        {LEVELS.map((level) => (
          <li
            key={level}
            title={`${INTENSITY_LABELS[level].label} (${INTENSITY_LABELS[level].kanji})`}
            className="h-3 w-3 border border-[#171512]/28"
            style={{ backgroundColor: HEATMAP_LEVEL_COLORS[level] }}
          />
        ))}
      </ul>
      <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.14em]">
        <span className="mr-0.5 font-jp font-bold text-[#B8322A]">極</span> More
      </span>
    </div>
  );
}
