import {
  buildNormalizedCalendar,
  resolveDateWindow,
  type RawDayEntry,
} from "@/lib/activity/normalize";
import type {
  ActivityCalendarData,
  ActivityLevel,
} from "@/lib/activity/types";

export const GITHUB_USERNAME = "tanishqkale91-cmd";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

const CACHE_TTL_MS = 30 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;

interface CacheEntry {
  data: ActivityCalendarData;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry>();

export class GitHubActivityError extends Error {
  constructor(
    message: string,
    public readonly code:
      | "USER_NOT_FOUND"
      | "RATE_LIMITED"
      | "UPSTREAM_ERROR"
      | "PARSE_ERROR"
  ) {
    super(message);
    this.name = "GitHubActivityError";
  }
}

const GRAPHQL_LEVEL_MAP: Record<string, ActivityLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

interface GitHubGraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionYears?: number[];
        contributionCalendar?: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
              contributionLevel: string;
            }>;
          }>;
        };
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchViaGraphQL(
  year: number | null,
  token: string
): Promise<ActivityCalendarData> {
  const window = resolveDateWindow(year);
  const query = `
    query ($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        contributionsCollection(from: $from, to: $to) {
          contributionYears
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetchWithTimeout("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "KAGE-Portfolio",
    },
    body: JSON.stringify({
      query,
      variables: {
        login: GITHUB_USERNAME,
        from: `${window.start}T00:00:00Z`,
        to: `${window.end}T23:59:59Z`,
      },
    }),
    cache: "no-store",
  });

  if (res.status === 429 || res.status === 403) {
    throw new GitHubActivityError(
      "GitHub API rate limit reached. Please retry shortly.",
      "RATE_LIMITED"
    );
  }
  if (!res.ok) {
    throw new GitHubActivityError(
      `GitHub GraphQL returned HTTP ${res.status}.`,
      "UPSTREAM_ERROR"
    );
  }

  const json = (await res.json()) as GitHubGraphQLResponse;
  if (json.errors?.length) {
    throw new GitHubActivityError(
      json.errors[0].message || "GitHub GraphQL returned an error.",
      "UPSTREAM_ERROR"
    );
  }

  const user = json.data?.user;
  if (!user) {
    throw new GitHubActivityError(
      `GitHub account "${GITHUB_USERNAME}" was not found.`,
      "USER_NOT_FOUND"
    );
  }

  const collection = user.contributionsCollection;
  const calendar = collection?.contributionCalendar;
  if (!calendar) {
    throw new GitHubActivityError(
      "GitHub contribution calendar was missing from response.",
      "PARSE_ERROR"
    );
  }

  const entries = new Map<string, RawDayEntry>();
  for (const week of calendar.weeks) {
    for (const day of week.contributionDays) {
      entries.set(day.date, {
        date: day.date,
        count: day.contributionCount,
        level: GRAPHQL_LEVEL_MAP[day.contributionLevel] ?? 0,
      });
    }
  }

  const availableYears = [...(collection.contributionYears ?? [])].sort(
    (a, b) => b - a
  );
  const normalized = buildNormalizedCalendar({
    entries,
    rangeStart: window.start,
    rangeEnd: window.end,
    totalCountOverride: calendar.totalContributions,
    useProvidedLevels: true,
  });

  return {
    platform: "github",
    username: GITHUB_USERNAME,
    profileUrl: GITHUB_PROFILE_URL,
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
}

/**
 * Fallback parser for GitHub's official public contribution fragment endpoint:
 * https://github.com/users/<username>/contributions
 * Extracts real dates, data-level values, and tooltip counts with zero fabrication.
 */
async function fetchViaPublicFragment(
  year: number | null
): Promise<ActivityCalendarData> {
  const qs =
    year !== null ? `?from=${year}-01-01&to=${year}-12-31` : "";
  const url = `https://github.com/users/${encodeURIComponent(
    GITHUB_USERNAME
  )}/contributions${qs}`;

  const res = await fetchWithTimeout(url, {
    headers: {
      "User-Agent": "KAGE-Portfolio",
      Accept: "text/html",
    },
    cache: "no-store",
  });

  if (res.status === 404) {
    throw new GitHubActivityError(
      `GitHub account "${GITHUB_USERNAME}" was not found.`,
      "USER_NOT_FOUND"
    );
  }
  if (res.status === 429) {
    throw new GitHubActivityError(
      "GitHub contribution archive is temporarily rate limited.",
      "RATE_LIMITED"
    );
  }
  if (!res.ok) {
    throw new GitHubActivityError(
      `GitHub returned HTTP ${res.status}.`,
      "UPSTREAM_ERROR"
    );
  }

  const html = await res.text();
  if (!html.includes("ContributionCalendar-day")) {
    throw new GitHubActivityError(
      "Unable to parse GitHub contribution calendar markup.",
      "PARSE_ERROR"
    );
  }

  // Extract tooltip counts keyed by component id (for="contribution-day-component-X-Y")
  const tooltipCounts = new Map<string, number>();
  const tooltipRe =
    /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;
  let ttMatch: RegExpExecArray | null;
  while ((ttMatch = tooltipRe.exec(html)) !== null) {
    const targetId = ttMatch[1];
    const text = ttMatch[2].replace(/\s+/g, " ").trim();
    if (/^No contributions/i.test(text)) {
      tooltipCounts.set(targetId, 0);
    } else {
      const numMatch = text.match(/([\d,]+)\s+contribution/i);
      if (numMatch) {
        tooltipCounts.set(targetId, Number(numMatch[1].replace(/,/g, "")));
      }
    }
  }

  // Extract contribution cells
  const entries = new Map<string, RawDayEntry>();
  const tdRe = /<td\b[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g;
  let tdMatch: RegExpExecArray | null;
  let minDate = "";
  let maxDate = "";

  while ((tdMatch = tdRe.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/data-level="([0-4])"/);
    const idMatch = tag.match(/id="([^"]+)"/);
    if (!dateMatch) continue;

    const date = dateMatch[1];
    const level = (Number(levelMatch?.[1] ?? "0") as ActivityLevel) || 0;
    const count = idMatch ? (tooltipCounts.get(idMatch[1]) ?? 0) : 0;

    entries.set(date, { date, count, level });
    if (!minDate || date < minDate) minDate = date;
    if (!maxDate || date > maxDate) maxDate = date;
  }

  if (entries.size === 0) {
    throw new GitHubActivityError(
      "No contribution days were found in GitHub response.",
      "PARSE_ERROR"
    );
  }

  // Extract exact total headline from GitHub fragment if present
  const totalMatch = html.match(
    /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s*contribution/i
  );
  const totalOverride = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : null;

  // Extract available historical years from year-link-YYYY anchors
  const yearSet = new Set<number>();
  const yearRe = /year-link-(\d{4})/g;
  let yMatch: RegExpExecArray | null;
  while ((yMatch = yearRe.exec(html)) !== null) {
    yearSet.add(Number(yMatch[1]));
  }
  const availableYears = [...yearSet].sort((a, b) => b - a);

  const window =
    year !== null
      ? resolveDateWindow(year)
      : { start: minDate, end: maxDate };

  const normalized = buildNormalizedCalendar({
    entries,
    rangeStart: window.start,
    rangeEnd: window.end,
    totalCountOverride: totalOverride,
    useProvidedLevels: true,
  });

  return {
    platform: "github",
    username: GITHUB_USERNAME,
    profileUrl: GITHUB_PROFILE_URL,
    source: "public-calendar",
    selectedYear: year,
    availableYears,
    rangeStart: window.start,
    rangeEnd: window.end,
    weeks: normalized.weeks,
    monthLabels: normalized.monthLabels,
    stats: normalized.stats,
    fetchedAt: new Date().toISOString(),
  };
}

export async function getGitHubActivity(
  year: number | null
): Promise<ActivityCalendarData> {
  const cacheKey = year === null ? "rolling" : String(year);
  const cached = memoryCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const token = process.env.GITHUB_TOKEN?.trim();
  let data: ActivityCalendarData;

  if (token) {
    try {
      data = await fetchViaGraphQL(year, token);
    } catch (err) {
      // Only fall back to public fragment on upstream auth/network issues, not missing user
      if (err instanceof GitHubActivityError && err.code === "USER_NOT_FOUND") {
        throw err;
      }
      data = await fetchViaPublicFragment(year);
    }
  } else {
    data = await fetchViaPublicFragment(year);
  }

  memoryCache.set(cacheKey, { data, expiresAt: Date.now() + CACHE_TTL_MS });
  return data;
}
