export type ActivityPlatform = "github" | "leetcode";

export type ActivityLevel = 0 | 1 | 2 | 3 | 4;

export interface ActivityDay {
  /** ISO calendar date (UTC), YYYY-MM-DD */
  date: string;
  count: number;
  level: ActivityLevel;
  /** 0 = Sunday .. 6 = Saturday */
  weekday: number;
  /** True when the cell is padding outside the requested range */
  inRange: boolean;
}

export interface ActivityWeek {
  days: ActivityDay[];
}

export interface ActivityMonthLabel {
  label: string;
  /** Zero-based week column index where this month begins */
  weekIndex: number;
}

export interface ActivityStats {
  totalCount: number;
  activeDays: number;
  /** Verified streak from upstream API when provided (LeetCode) or computed from consecutive active days */
  currentStreak: number | null;
  longestStreak: number | null;
  maxDayCount: number;
  maxDayDate: string | null;
}

export interface ActivityCalendarData {
  platform: ActivityPlatform;
  username: string;
  profileUrl: string;
  source: "graphql" | "public-calendar";
  /** Selected calendar year, or null for rolling last 12 months */
  selectedYear: number | null;
  /** Available historical years returned by the platform */
  availableYears: number[];
  rangeStart: string;
  rangeEnd: string;
  weeks: ActivityWeek[];
  monthLabels: ActivityMonthLabel[];
  stats: ActivityStats;
  fetchedAt: string;
}

export interface ActivityApiError {
  ok: false;
  platform: ActivityPlatform;
  code:
    | "INVALID_YEAR"
    | "USER_NOT_FOUND"
    | "RATE_LIMITED"
    | "UPSTREAM_ERROR"
    | "PARSE_ERROR";
  message: string;
}

export type ActivityApiResponse =
  | { ok: true; data: ActivityCalendarData }
  | ActivityApiError;
