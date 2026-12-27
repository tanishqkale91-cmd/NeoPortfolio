import type { ActivityLevel } from "@/lib/activity/types";
import { INTENSITY_LABELS } from "@/lib/activity/normalize";

export const HEATMAP_LEVEL_COLORS: Record<ActivityLevel, string> = {
  0: "#EFE5DB", // soft sakura paper
  1: "#F2CCD8", // light cherry blossom blush
  2: "#E8A0B5", // cherry blossom pink
  3: "#9B78CE", // soft royal violet
  4: "#5B3D86", // deep ink violet
};

const LEVELS: ActivityLevel[] = [0, 1, 2, 3, 4];

export function HeatmapLegend() {
  return (
    <div
      className="flex flex-wrap items-center gap-2 text-[#564959]"
      aria-label="Activity intensity legend"
    >
      <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.14em]">
        Less <span className="ml-0.5 font-jp font-bold text-[#564959]">少</span>
      </span>
      <ul className="flex items-center gap-1" role="list">
        {LEVELS.map((level) => (
          <li
            key={level}
            title={`${INTENSITY_LABELS[level].label} (${INTENSITY_LABELS[level].kanji})`}
            className="h-3 w-3 border border-[#302630]/32"
            style={{ backgroundColor: HEATMAP_LEVEL_COLORS[level] }}
          />
        ))}
      </ul>
      <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.14em]">
        <span className="mr-0.5 font-jp font-bold text-[#7654A8]">極</span> More
      </span>
    </div>
  );
}
