import { NextResponse } from "next/server";
import {
  getGitHubActivity,
  GitHubActivityError,
} from "@/lib/activity/github";
import type { ActivityApiResponse } from "@/lib/activity/types";

function parseYearParam(raw: string | null): number | null | "invalid" {
  if (!raw || raw === "rolling" || raw === "recent") return null;
  if (!/^\d{4}$/.test(raw)) return "invalid";
  const year = Number(raw);
  const currentYear = new Date().getUTCFullYear();
  if (year < 2010 || year > currentYear) return "invalid";
  return year;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const year = parseYearParam(searchParams.get("year"));

  if (year === "invalid") {
    const body: ActivityApiResponse = {
      ok: false,
      platform: "github",
      code: "INVALID_YEAR",
      message: "Requested year is outside the supported range.",
    };
    return NextResponse.json(body, { status: 400 });
  }

  try {
    const data = await getGitHubActivity(year);
    const body: ActivityApiResponse = { ok: true, data };
    return NextResponse.json(body, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    if (err instanceof GitHubActivityError) {
      const status =
        err.code === "USER_NOT_FOUND"
          ? 404
          : err.code === "RATE_LIMITED"
            ? 429
            : 502;
      const body: ActivityApiResponse = {
        ok: false,
        platform: "github",
        code: err.code,
        message: err.message,
      };
      return NextResponse.json(body, { status });
    }

    const body: ActivityApiResponse = {
      ok: false,
      platform: "github",
      code: "UPSTREAM_ERROR",
      message: "Unable to load GitHub chronicle right now.",
    };
    return NextResponse.json(body, { status: 502 });
  }
}
