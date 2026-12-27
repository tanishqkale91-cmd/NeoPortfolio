import {
  buildNormalizedCalendar,
  resolveDateWindow,
  toUtcDateKey,
  type RawDayEntry,
} from "@/lib/activity/normalize";
import type { ActivityCalendarData } from "@/lib/activity/types";

export const LEETCODE_USERNAME = "Tann_ishq";
export const LEETCODE_PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

const CACHE_TTL_MS = 30 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;

interface CacheEntry {
  data: ActivityCalendarData;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry>();

export class LeetCodeActivityError extends Error {
  constructor(
    message: string,
    public readonly code:
      | "USER_NOT_FOUND"
      | "RATE_LIMITED"
      | "UPSTREAM_ERROR"
      | "PARSE_ERROR"
  ) {
    super(message);
    this.name = "LeetCodeActivityError";
  }
}

interface LeetCodeGraphQLResponse {
  data?: {
    matchedUser?: {
      userCalendar?: {
        activeYears?: number[];
        streak?: number;
        totalActiveDays?: number;
        submissionCalendar?: string;
      } | null;
    } | null;
  };
  errors?: Array<{ message?: string }>;
}

const CALENDAR_QUERY = `
  query userProfileCalendar($username: String!, $year: Int) {
    matchedUser(username: $username) {
      userCalendar(year: $year) {
        activeYears
        streak
        totalActiveDays
        submissionCalendar
      }
    }
  }
`;

/**
 * Parses LeetCode's JSON-encoded submissionCalendar mapping Unix seconds -> count
 * into UTC YYYY-MM-DD entries.
 */
function parseSubmissionCalendar(raw: string | undefined): Map<string, RawDayEntry> {
  const entries = new Map<string, RawDayEntry>();
  if (!raw || typeof raw !== "string") return entries;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new LeetCodeActivityError(
      "LeetCode submissionCalendar format could not be parsed.",
      "PARSE_ERROR"
    );
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return entries;
  }

  for (const [tsKey, value] of Object.entries(parsed as Record<string, unknown>)) {
    const seconds = Number(tsKey);
    const count = Number(value);
    if (!Number.isFinite(seconds) || !Number.isFinite(count) || count <= 0) {
      continue;
    }
    const dateKey = toUtcDateKey(new Date(seconds * 1000));
    const existing = entries.get(dateKey);
    entries.set(dateKey, {
      date: dateKey,
      count: (existing?.count ?? 0) + Math.floor(count),
    });
  }

  return entries;
}

export async function getLeetCodeActivity(
  year: number | null
): Promise<ActivityCalendarData> {
  const cacheKey = year === null ? "rolling" : String(year);
  const cached = memoryCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Referer: LEETCODE_PROFILE_URL,
        "User-Agent": "KAGE-Portfolio",
      },
      body: JSON.stringify({
        query: CALENDAR_QUERY,
        variables:
          year !== null
            ? { username: LEETCODE_USERNAME, year }
            : { username: LEETCODE_USERNAME },
      }),
      cache: "no-store",
      signal: controller.signal,
    });
  } catch {
    throw new LeetCodeActivityError(
      "Unable to reach LeetCode archive right now. Please try again.",
      "UPSTREAM_ERROR"
    );
  } finally {
    clearTimeout(timer);
  }

  if (res.status === 429) {
    throw new LeetCodeActivityError(
      "LeetCode rate limit reached. Please retry in a moment.",
      "RATE_LIMITED"
    );
  }
  if (!res.ok) {
    throw new LeetCodeActivityError(
      `LeetCode returned HTTP ${res.status}.`,
      "UPSTREAM_ERROR"
    );
  }

  let json: LeetCodeGraphQLResponse;
  try {
    json = (await res.json()) as LeetCodeGraphQLResponse;
  } catch {
    throw new LeetCodeActivityError(
      "Received malformed JSON from LeetCode.",
      "PARSE_ERROR"
    );
  }

  if (json.errors?.length && !json.data?.matchedUser) {
    throw new LeetCodeActivityError(
      json.errors[0].message || "LeetCode GraphQL returned an error.",
      "UPSTREAM_ERROR"
    );
  }

  const matchedUser = json.data?.matchedUser;
  if (!matchedUser) {
    throw new LeetCodeActivityError(
      `LeetCode account "${LEETCODE_USERNAME}" was not found.`,
      "USER_NOT_FOUND"
    );
  }

  const calendar = matchedUser.userCalendar;
  if (!calendar) {
    throw new LeetCodeActivityError(
      "LeetCode calendar data is unavailable for this account.",
      "PARSE_ERROR"
    );
  }

  const entries = parseSubmissionCalendar(calendar.submissionCalendar);
  const window = resolveDateWindow(year);
  const availableYears = [...(calendar.activeYears ?? [])]
    .filter((y) => Number.isInteger(y))
    .sort((a, b) => b - a);

  const normalized = buildNormalizedCalendar({
    entries,
    rangeStart: window.start,
    rangeEnd: window.end,
    activeDaysOverride:
      typeof calendar.totalActiveDays === "number"
        ? calendar.totalActiveDays
        : null,
    currentStreakOverride:
      typeof calendar.streak === "number" ? calendar.streak : null,
    useProvidedLevels: false,
  });

  const data: ActivityCalendarData = {
    platform: "leetcode",
    username: LEETCODE_USERNAME,
    profileUrl: LEETCODE_PROFILE_URL,
    source: "graphql",
    selectedYear: year,
    availableYears,
    rangeStart: window.start,
    rangeEnd: window.end,
    weeks: normalized.weeks,
    monthLabels: normalized.monthLabels,
    stats: normalized.stats,
    fetchedAt: new Date().toISOString(),
  };

  memoryCache.set(cacheKey, { data, expiresAt: Date.now() + CACHE_TTL_MS });
  return data;
}
