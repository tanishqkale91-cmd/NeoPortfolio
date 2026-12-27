import type {
  ActivityDay,
  ActivityLevel,
  ActivityMonthLabel,
  ActivityStats,
  ActivityWeek,
} from "@/lib/activity/types";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const ONE_DAY_MS = 86_400_000;

export function toUtcDateKey(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseUtcDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

export function addUtcDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * ONE_DAY_MS);
}

/**
 * Returns rolling 12-month UTC window ending today, or full calendar year
 * (Jan 1 – Dec 31, clamped to today if it is the current year).
 */
export function resolveDateWindow(year: number | null): {
  start: string;
  end: string;
} {
  const now = new Date();
  const todayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );

  if (year === null) {
    // 52 complete weeks + current partial week matching GitHub's calendar window
    const startDate = addUtcDays(todayUtc, -364);
    return {
      start: toUtcDateKey(startDate),
      end: toUtcDateKey(todayUtc),
    };
  }

  const startDate = new Date(Date.UTC(year, 0, 1));
  const yearEnd = new Date(Date.UTC(year, 11, 31));
  const endDate =
    year === todayUtc.getUTCFullYear() && yearEnd > todayUtc
      ? todayUtc
      : yearEnd;

  return {
    start: toUtcDateKey(startDate),
    end: toUtcDateKey(endDate),
  };
}

/**
 * Computes natural 0–4 intensity thresholds relative to positive submission
 * counts for platforms (like LeetCode) that do not emit pre-bucketed levels.
 */
export function computeLevelFromCount(
  count: number,
  maxPositive: number
): ActivityLevel {
  if (count <= 0) return 0;
  if (maxPositive <= 4) {
    return Math.min(4, count) as ActivityLevel;
  }
  const ratio = count / maxPositive;
  if (ratio <= 0.2) return 1;
  if (ratio <= 0.45) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

/**
 * Computes exact streaks directly from ordered in-range days without fabricating
 * any counts.
 */
export function computeStreaks(days: ActivityDay[]): {
  longestStreak: number;
  currentStreak: number;
} {
  let longest = 0;
  let running = 0;

  for (const day of days) {
    if (!day.inRange) continue;
    if (day.count > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  // Current streak: walk backwards from the last in-range day, allowing today
  // to be 0 if yesterday was active.
  let current = 0;
  let idx = days.length - 1;
  while (idx >= 0 && !days[idx].inRange) idx -= 1;
  if (idx >= 0 && days[idx].count === 0) idx -= 1;
  while (idx >= 0 && days[idx].inRange && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }

  return { longestStreak: longest, currentStreak: current };
}

export interface RawDayEntry {
  date: string;
  count: number;
  level?: ActivityLevel;
}

/**
 * Builds a complete Sunday-to-Saturday week matrix covering [rangeStart, rangeEnd],
 * filling missing days honestly with count 0 / level 0.
 */
export function buildNormalizedCalendar(params: {
  entries: Map<string, RawDayEntry>;
  rangeStart: string;
  rangeEnd: string;
  totalCountOverride?: number | null;
  activeDaysOverride?: number | null;
  currentStreakOverride?: number | null;
  useProvidedLevels?: boolean;
}): {
  weeks: ActivityWeek[];
  monthLabels: ActivityMonthLabel[];
  stats: ActivityStats;
} {
  const startDate = parseUtcDateKey(params.rangeStart);
  const endDate = parseUtcDateKey(params.rangeEnd);

  // Pad backward to Sunday and forward to Saturday
  const gridStart = addUtcDays(startDate, -startDate.getUTCDay());
  const gridEnd = addUtcDays(endDate, 6 - endDate.getUTCDay());

  let maxPositive = 0;
  params.entries.forEach((entry) => {
    if (
      entry.date >= params.rangeStart &&
      entry.date <= params.rangeEnd &&
      entry.count > maxPositive
    ) {
      maxPositive = entry.count;
    }
  });

  const flatDays: ActivityDay[] = [];
  const weeks: ActivityWeek[] = [];
  let currentWeek: ActivityDay[] = [];
  let totalCount = 0;
  let activeDays = 0;
  let maxDayCount = 0;
  let maxDayDate: string | null = null;

  for (
    let cursor = new Date(gridStart);
    cursor <= gridEnd;
    cursor = addUtcDays(cursor, 1)
  ) {
    const key = toUtcDateKey(cursor);
    const inRange = key >= params.rangeStart && key <= params.rangeEnd;
    const raw = params.entries.get(key);
    const count = inRange && raw ? Math.max(0, Math.floor(raw.count)) : 0;

    let level: ActivityLevel = 0;
    if (inRange && count > 0) {
      level =
        params.useProvidedLevels && raw?.level !== undefined
          ? raw.level
          : computeLevelFromCount(count, maxPositive);
      totalCount += count;
      activeDays += 1;
      if (count > maxDayCount) {
        maxDayCount = count;
        maxDayDate = key;
      }
    }

    const day: ActivityDay = {
      date: key,
      count,
      level,
      weekday: cursor.getUTCDay(),
      inRange,
    };

    flatDays.push(day);
    currentWeek.push(day);

    if (currentWeek.length === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
  }

  // Month labels placed at the first week column containing the 1st of a month
  // (or week 0 if no month clashes immediately beside it).
  const monthLabels: ActivityMonthLabel[] = [];
  let lastMonth = -1;
  let lastWeekIdx = -3;

  weeks.forEach((week, weekIndex) => {
    const firstInRange = week.days.find((d) => d.inRange);
    if (!firstInRange) return;

    const firstOfMonth = week.days.find((d) => d.inRange && d.date.endsWith("-01"));
    const targetDay = firstOfMonth ?? (weekIndex === 0 ? firstInRange : null);
    if (!targetDay) return;

    const monthIdx = parseUtcDateKey(targetDay.date).getUTCMonth();
    if (monthIdx !== lastMonth && weekIndex - lastWeekIdx >= 2) {
      monthLabels.push({
        label: MONTH_NAMES[monthIdx],
        weekIndex,
      });
      lastMonth = monthIdx;
      lastWeekIdx = weekIndex;
    }
  });

  const computedStreaks = computeStreaks(flatDays);

  const stats: ActivityStats = {
    totalCount:
      typeof params.totalCountOverride === "number"
        ? params.totalCountOverride
        : totalCount,
    activeDays:
      typeof params.activeDaysOverride === "number"
        ? params.activeDaysOverride
        : activeDays,
    currentStreak:
      typeof params.currentStreakOverride === "number"
        ? params.currentStreakOverride
        : computedStreaks.currentStreak,
    longestStreak: computedStreaks.longestStreak,
    maxDayCount,
    maxDayDate,
  };

  return { weeks, monthLabels, stats };
}

export function formatReadableDate(isoDate: string): string {
  const date = parseUtcDateKey(isoDate);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const INTENSITY_LABELS: Record<
  ActivityLevel,
  { kanji: string; label: string }
> = {
  0: { kanji: "休", label: "Rest" },
  1: { kanji: "少", label: "Light" },
  2: { kanji: "中", label: "Steady" },
  3: { kanji: "多", label: "Focused" },
  4: { kanji: "極", label: "Peak" },
};
