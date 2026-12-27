import { GITHUB_USERNAME } from "@/data/social-links";

export interface GitHubRepoSummary {
  name: string;
  htmlUrl: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string;
  fork: boolean;
}

export interface GitHubProfileSnapshot {
  login: string;
  name: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  htmlUrl: string;
  updatedAt: string;
}

/**
 * Verified static fallback snapshot retrieved from api.github.com on 2026-12-27.
 * Used immediately when offline, rate-limited, or inside sandboxed builds.
 */
export const STATIC_GITHUB_PROFILE: GitHubProfileSnapshot = {
  login: GITHUB_USERNAME,
  name: "Tanishq Kale",
  bio: "Surviving The Crashouts",
  publicRepos: 23,
  followers: 14,
  following: 21,
  htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
  updatedAt: "2026-12-24",
};

export const STATIC_GITHUB_REPOS: Record<string, GitHubRepoSummary> = {
  threadhub: {
    name: "threadhub",
    htmlUrl: "https://github.com/tanishqkale91-cmd/threadhub",
    homepage: "https://threadhub-silk.vercel.app",
    description: null,
    language: "Java",
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: "2026-10-10",
    fork: false,
  },
  geekstober: {
    name: "GFG-HactoberFest",
    htmlUrl: "https://github.com/tanishqkale91-cmd/GFG-HactoberFest",
    homepage: null,
    description: null,
    language: "JavaScript",
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: "2026-10-01",
    fork: false,
  },
  "emergency-route-management": {
    name: "Emergency-Route-Predection",
    htmlUrl: "https://github.com/tanishqkale91-cmd/Emergency-Route-Predection",
    homepage: "https://gfg-internal-hackathon.vercel.app",
    description: null,
    language: "JavaScript",
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-17",
    fork: false,
  },
  "faculty-upgradation-platform": {
    name: "faculty-upgradation-platform",
    htmlUrl: "https://github.com/tanishqkale91-cmd/faculty-upgradation-platform",
    homepage: "https://faculty-upgradation-platform.vercel.app",
    description: null,
    language: "JavaScript",
    topics: [],
    stars: 0,
    forks: 0,
    updatedAt: "2026-10-10",
    fork: false,
  },
};

const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour in-memory cache
let cachedRepos: { data: GitHubRepoSummary[]; fetchedAt: number } | null = null;
let cachedProfile: { data: GitHubProfileSnapshot; fetchedAt: number } | null =
  null;

interface RawGitHubRepo {
  name?: string;
  html_url?: string;
  homepage?: string | null;
  description?: string | null;
  language?: string | null;
  topics?: string[];
  stargazers_count?: number;
  forks_count?: number;
  updated_at?: string;
  fork?: boolean;
}

/**
 * Fetches public GitHub profile with 1-hour in-memory cache & static fallback.
 * Never throws or spams the API on component re-renders.
 */
export async function fetchGitHubProfile(): Promise<GitHubProfileSnapshot> {
  if (cachedProfile && Date.now() - cachedProfile.fetchedAt < CACHE_TTL_MS) {
    return cachedProfile.data;
  }

  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return STATIC_GITHUB_PROFILE;
    const raw = (await res.json()) as {
      login?: string;
      name?: string | null;
      bio?: string | null;
      public_repos?: number;
      followers?: number;
      following?: number;
      html_url?: string;
      updated_at?: string;
    };
    const data: GitHubProfileSnapshot = {
      login: raw.login ?? GITHUB_USERNAME,
      name: raw.name ?? "Tanishq Kale",
      bio: raw.bio?.trim() || null,
      publicRepos: raw.public_repos ?? STATIC_GITHUB_PROFILE.publicRepos,
      followers: raw.followers ?? STATIC_GITHUB_PROFILE.followers,
      following: raw.following ?? STATIC_GITHUB_PROFILE.following,
      htmlUrl: raw.html_url ?? STATIC_GITHUB_PROFILE.htmlUrl,
      updatedAt: (raw.updated_at ?? STATIC_GITHUB_PROFILE.updatedAt).slice(0, 10),
    };
    cachedProfile = { data, fetchedAt: Date.now() };
    return data;
  } catch {
    return STATIC_GITHUB_PROFILE;
  }
}

/**
 * Fetches public GitHub repositories with caching and safe fallback.
 */
export async function fetchGitHubRepos(): Promise<GitHubRepoSummary[]> {
  if (cachedRepos && Date.now() - cachedRepos.fetchedAt < CACHE_TTL_MS) {
    return cachedRepos.data;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return Object.values(STATIC_GITHUB_REPOS);
    const list = (await res.json()) as RawGitHubRepo[];
    if (!Array.isArray(list)) return Object.values(STATIC_GITHUB_REPOS);

    const parsed: GitHubRepoSummary[] = list
      .filter((r) => typeof r.name === "string" && typeof r.html_url === "string")
      .map((r) => ({
        name: r.name!,
        htmlUrl: r.html_url!,
        homepage: r.homepage && r.homepage.trim() ? r.homepage.trim() : null,
        description: r.description ?? null,
        language: r.language ?? null,
        topics: Array.isArray(r.topics) ? r.topics : [],
        stars: r.stargazers_count ?? 0,
        forks: r.forks_count ?? 0,
        updatedAt: (r.updated_at ?? "").slice(0, 10),
        fork: Boolean(r.fork),
      }));

    cachedRepos = { data: parsed, fetchedAt: Date.now() };
    return parsed;
  } catch {
    return Object.values(STATIC_GITHUB_REPOS);
  }
}

export function matchCuratedRepo(
  repos: GitHubRepoSummary[],
  projectId: string
): GitHubRepoSummary | null {
  const staticMatch = STATIC_GITHUB_REPOS[projectId];
  const matcher =
    projectId === "threadhub"
      ? (r: GitHubRepoSummary) => r.name.toLowerCase() === "threadhub"
      : projectId === "geekstober"
        ? (r: GitHubRepoSummary) =>
            r.name.toLowerCase().includes("hactober") ||
            r.name.toLowerCase().includes("geekstober")
        : projectId === "emergency-route-management"
          ? (r: GitHubRepoSummary) =>
              r.name.toLowerCase().includes("emergency-route")
          : projectId === "faculty-upgradation-platform"
            ? (r: GitHubRepoSummary) =>
                r.name.toLowerCase() === "faculty-upgradation-platform"
            : () => false;

  return repos.find(matcher) ?? staticMatch ?? null;
}
