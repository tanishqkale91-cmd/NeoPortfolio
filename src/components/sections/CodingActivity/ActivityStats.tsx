import type { ActivityPlatform, ActivityStats as Stats } from "@/lib/activity/types";

interface ActivityStatsProps {
  platform: ActivityPlatform;
  stats: Stats;
}

export function ActivityStats({ platform, stats }: ActivityStatsProps) {
  const isGitHub = platform === "github";

  const items = isGitHub
    ? [
        {
          label: "CONTRIBUTIONS",
          value: stats.totalCount.toLocaleString(),
          kanji: "総",
        },
        {
          label: "ACTIVE DAYS",
          value: stats.activeDays.toLocaleString(),
          kanji: "日",
        },
        {
          label: "BEST STREAK",
          value:
            stats.longestStreak !== null ? `${stats.longestStreak}d` : "—",
          kanji: "続",
        },
      ]
    : [
        {
          label: "SUBMISSIONS",
          value: stats.totalCount.toLocaleString(),
          kanji: "総",
        },
        {
          label: "ACTIVE DAYS",
          value: stats.activeDays.toLocaleString(),
          kanji: "日",
        },
        {
          label: "STREAK",
          value:
            stats.currentStreak !== null ? `${stats.currentStreak}d` : "—",
          kanji: "連",
        },
      ];

  return (
    <dl className="grid grid-cols-3 border-y border-[#E8A0B5]/70 bg-[#E2D6DC]/36">
      {items.map((item, idx) => (
        <div
          key={item.label}
          className={[
            "px-2 py-3 sm:px-4",
            idx < items.length - 1 ? "border-r border-[#211C26]/16" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <dt className="flex items-center justify-between gap-1 font-ui text-[9px] font-bold uppercase tracking-[0.04em] text-[#564959] sm:text-[10px] sm:tracking-[0.12em]">
            <span>{item.label}</span>
            <span
              aria-hidden="true"
              className="hidden font-jp text-[11px] font-bold text-[#7654A8]/80 sm:inline"
            >
              {item.kanji}
            </span>
          </dt>
          <dd className="mt-1 font-display text-[clamp(1.5rem,2.4vw,2.05rem)] leading-none tracking-[0.01em] text-[#211C26] kage-tabular">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
