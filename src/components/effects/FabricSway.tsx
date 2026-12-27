"use client";

import { cn } from "@/lib/utils";

interface FabricSwayProps {
  kanji: string;
  sublabel?: string;
  tone?: "vermilion" | "ink" | "gold";
  className?: string;
}

/**
 * Subtle hanging Japanese fabric banner (nobori/noren accent) pinned at the
 * top with pure GPU CSS sway. Placed sparingly in non-reading margins.
 */
export function FabricSway({
  kanji,
  sublabel,
  tone = "vermilion",
  className,
}: FabricSwayProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none hidden select-none flex-col items-center xl:flex",
        className
      )}
    >
      {/* Tiny wooden mounting dowel */}
      <span className="block h-[3px] w-11 rounded-full bg-[#211C26] shadow-[0_2px_4px_rgba(23,23,19,0.2)]" />
      {/* Swaying fabric pennant */}
      <div
        className={cn(
          "kage-fabric-sway kage-fabric-weave relative -mt-px flex w-9 flex-col items-center justify-between gap-2 border-x border-b-[2px] border-[#211C26]/70 px-1 py-3 shadow-[3px_6px_0_rgba(23,23,19,0.14)]",
          tone === "vermilion" && "bg-[#7654A8] text-[#F7F0E8]",
          tone === "ink" && "bg-[#211C26] text-[#F7F0E8]",
          tone === "gold" && "bg-[#E8A0B5] text-[#211C26]"
        )}
      >
        <span className="kage-vertical-text font-jp text-xs font-black tracking-[0.26em]">
          {kanji}
        </span>
        {sublabel && (
          <span className="kage-vertical-text type-meta-micro text-[0.72rem] tracking-[0.16em] opacity-88">
            {sublabel}
          </span>
        )}
        {/* Subtle bottom stitched hem */}
        <span className="block h-[1px] w-5 border-b border-dashed border-current opacity-60" />
      </div>
    </div>
  );
}
