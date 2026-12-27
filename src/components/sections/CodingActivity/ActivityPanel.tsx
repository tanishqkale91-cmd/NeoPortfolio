"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, RefreshCw } from "lucide-react";
import type {
  ActivityApiResponse,
  ActivityCalendarData,
  ActivityPlatform,
} from "@/lib/activity/types";
import { ActivityBrandSeal } from "@/components/sections/CodingActivity/ActivityBrandSeal";
import { ActivityStats } from "@/components/sections/CodingActivity/ActivityStats";
import { ContributionHeatmap } from "@/components/sections/CodingActivity/ContributionHeatmap";
import { HeatmapLegend } from "@/components/sections/CodingActivity/HeatmapLegend";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface ActivityPanelProps {
  platform: ActivityPlatform;
  username: string;
  profileUrl: string;
  heading: string;
  subtitleJp: string;
  recordCode: string;
  sealKanji: string;
  indexDelay?: number;
}

function BrushstrokeLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[210px] flex-col items-center justify-center gap-4 border border-dashed border-[#E8A0B5]/70 bg-[#E2D6DC]/24 px-6 py-8"
    >
      <svg
        viewBox="0 0 220 26"
        fill="none"
        aria-hidden="true"
        className="h-6 w-52 overflow-visible"
      >
        <motion.path
          d="M4 15 C54 6, 114 21, 168 10 C186 7, 202 12, 216 10"
          stroke="#7654A8"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: [0, 1, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M16 21 C76 15, 146 22, 206 16"
          stroke="#211C26"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.12,
          }}
        />
      </svg>
      <p className="type-meta-micro text-[#564959]">
        INSCRIBING ARCHIVAL RECORD…
      </p>
    </div>
  );
}

export function ActivityPanel({
  platform,
  username,
  profileUrl,
  heading,
  subtitleJp,
  recordCode,
  sealKanji,
  indexDelay = 0,
}: ActivityPanelProps) {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [retryTick, setRetryTick] = useState(0);
  const [data, setData] = useState<ActivityCalendarData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [availableYears, setAvailableYears] = useState<number[]>([]);

  const handleSelectYear = (year: number | null) => {
    if (year === selectedYear && !error) return;
    setLoading(true);
    setError(null);
    setSelectedYear(year);
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRetryTick((n) => n + 1);
  };

  useEffect(() => {
    const controller = new AbortController();
    const qs = selectedYear !== null ? `?year=${selectedYear}` : "";

    fetch(`/api/activity/${platform}${qs}`, { signal: controller.signal })
      .then(async (res) => {
        const json = (await res.json()) as ActivityApiResponse;
        if (controller.signal.aborted) return;

        if (!res.ok || !json.ok) {
          setData(null);
          setError(
            !json.ok
              ? json.message
              : "Unable to load archival activity right now."
          );
          return;
        }

        setData(json.data);
        setError(null);
        if (json.data.availableYears.length > 0) {
          setAvailableYears(json.data.availableYears);
        }
      })
      .catch((err: unknown) => {
        if ((err as Error)?.name === "AbortError" || controller.signal.aborted) {
          return;
        }
        setData(null);
        setError("Network interrupted while retrieving archival record.");
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [platform, selectedYear, retryTick]);

  const isEmpty =
    data !== null &&
    data.stats.totalCount === 0 &&
    data.stats.activeDays === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.62,
        delay: indexDelay,
        ease: KAGE_EASE.framerEditorial,
      }}
      className="relative flex min-w-0 flex-col overflow-hidden border-[2.5px] border-[#211C26] bg-[#F7F0E8] shadow-[8px_8px_0_#211C26]"
    >
      {/* Subtle organic washi paper grain inside panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.22]"
        style={{
          backgroundImage: "url('/images/textures/paper-grain.webp')",
          backgroundSize: "240px 240px",
        }}
      />

      {/* Corner registration ticks evoking traditional Japanese archival ledger */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-[#E8A0B5]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-[#E8A0B5]"
      />

      {/* Top Archival Band */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b-[2px] border-[#211C26] bg-[#211C26] px-4 py-2.5 text-[#F7F0E8] sm:px-6">
        <span className="font-ui text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#E8A0B5] kage-tabular">
          {recordCode} {"//"} @{username}
        </span>
        <span className="flex items-center gap-2 font-jp text-xs font-bold tracking-[0.2em] text-[#F7F0E8]/92">
          <span>{subtitleJp}</span>
          <span className="text-[#C8B5E2]">{sealKanji}</span>
        </span>
      </div>

      {/* Header with Emblem Seal + Year Switcher */}
      <div className="relative z-10 flex flex-col gap-4 p-5 pb-4 sm:flex-row sm:items-start sm:justify-between sm:p-6 sm:pb-5">
        <div className="flex items-start gap-4">
          <ActivityBrandSeal platform={platform} />
          <div>
            <h3 className="font-display text-[clamp(1.65rem,2.4vw,2.15rem)] uppercase leading-[0.94] tracking-[0.01em] text-[#211C26]">
              {heading}
            </h3>
            <p className="mt-1.5 flex items-center gap-2 font-jp text-xs font-bold tracking-[0.2em] text-[#7654A8]">
              <span>{subtitleJp}</span>
              <span aria-hidden="true" className="h-px w-5 bg-[#E8A0B5]" />
              <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#564959]">
                {selectedYear === null ? "LAST 12 MONTHS" : String(selectedYear)}
              </span>
            </p>
          </div>
        </div>

        {/* Year Selection Tabs */}
        <div
          role="tablist"
          aria-label={`${heading} year selection`}
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedYear === null}
            onClick={() => handleSelectYear(null)}
            className={cn(
              "border px-2.5 py-1 font-ui text-[10.5px] font-bold uppercase tracking-[0.1em] transition-colors kage-tabular",
              selectedYear === null
                ? "border-[#211C26] bg-[#211C26] text-[#F7F0E8]"
                : "border-[#211C26]/28 bg-[#E2D6DC]/45 text-[#211C26] hover:border-[#7654A8] hover:text-[#7654A8]"
            )}
          >
            12M
          </button>
          {availableYears.map((yr) => (
            <button
              key={yr}
              type="button"
              role="tab"
              aria-selected={selectedYear === yr}
              onClick={() => handleSelectYear(yr)}
              className={cn(
                "border px-2.5 py-1 font-ui text-[10.5px] font-bold uppercase tracking-[0.1em] transition-colors kage-tabular",
                selectedYear === yr
                  ? "border-[#211C26] bg-[#7654A8] text-[#F7F0E8]"
                  : "border-[#211C26]/28 bg-[#E2D6DC]/45 text-[#211C26] hover:border-[#7654A8] hover:text-[#7654A8]"
              )}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Strip (populated only from real fetched data) */}
      <div className="relative z-10 px-5 sm:px-6">
        {data ? (
          <ActivityStats platform={platform} stats={data.stats} />
        ) : (
          <div className="grid grid-cols-3 border-y border-[#E8A0B5]/70 bg-[#E2D6DC]/24">
            {["—", "—", "—"].map((dash, idx) => (
              <div
                key={idx}
                className={cn(
                  "px-3 py-3 sm:px-4",
                  idx < 2 && "border-r border-[#211C26]/16"
                )}
              >
                <span className="block font-ui text-[10px] font-bold uppercase tracking-[0.12em] text-[#564959]">
                  LOADING
                </span>
                <span className="mt-1 block font-display text-2xl leading-none text-[#564959]/50">
                  {dash}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Heatmap Body with Year Transition / Loading / Empty / Error States */}
      <div className="relative z-10 flex-1 px-5 py-5 sm:px-6 sm:py-6">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <BrushstrokeLoader />
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[210px] flex-col items-center justify-center gap-3 border border-[#7654A8]/45 bg-[#7654A8]/[0.06] px-6 py-8 text-center"
              role="alert"
            >
              <span className="font-jp text-2xl font-black text-[#7654A8]">
                中断
              </span>
              <div className="flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-[0.12em] text-[#7654A8]">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Archive Temporarily Unavailable</span>
              </div>
              <p className="max-w-[38ch] font-ui text-xs leading-relaxed text-[#564959]">
                {error}
              </p>
              <button
                type="button"
                onClick={handleRetry}
                className="kage-btn kage-btn-secondary mt-1 h-9 px-4 text-[0.7rem]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>RETRY</span>
              </button>
            </motion.div>
          ) : isEmpty ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[210px] flex-col items-center justify-center gap-2.5 border border-dashed border-[#E8A0B5] bg-[#E2D6DC]/24 px-6 py-8 text-center"
            >
              <span className="font-jp text-3xl font-black text-[#E8A0B5]">
                静
              </span>
              <p className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-[#211C26]">
                No recorded activity in this window
              </p>
              <p className="max-w-[34ch] font-ui text-xs text-[#564959]">
                Choose another year tab above to inspect archived training records.
              </p>
            </motion.div>
          ) : data ? (
            <motion.div
              key={`grid-${data.selectedYear ?? "rolling"}-${data.rangeEnd}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: KAGE_EASE.framerEditorial }}
            >
              <ContributionHeatmap data={data} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Footer: Legend + Verified Profile Link */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#211C26]/18 bg-[#E2D6DC]/38 px-5 py-3 sm:px-6">
        <HeatmapLegend />
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 font-ui text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#211C26] transition-colors hover:text-[#7654A8]"
        >
          <span>VIEW PROFILE</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.article>
  );
}
