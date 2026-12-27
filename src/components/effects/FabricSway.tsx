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
      <span className="block h-[3px] w-11 rounded-full bg-[#171512] shadow-[0_2px_4px_rgba(23,23,19,0.2)]" />
      {/* Swaying fabric pennant */}
      <div
        className={cn(
          "kage-fabric-sway kage-fabric-weave relative -mt-px flex w-9 flex-col items-center justify-between gap-2 border-x border-b-[2px] border-[#171512]/70 px-1 py-3 shadow-[3px_6px_0_rgba(23,23,19,0.14)]",
          tone === "vermilion" && "bg-[#C8322B] text-[#F2E8D5]",
          tone === "ink" && "bg-[#171512] text-[#F2E8D5]",
          tone === "gold" && "bg-[#B99A62] text-[#171512]"
        )}
      >
        <span className="kage-vertical-text font-jp text-xs font-black tracking-[0.26em]">
          {kanji}
        </span>
        {sublabel && (
          <span className="kage-vertical-text font-mono text-[8px] font-bold uppercase tracking-[0.2em] opacity-80">
            {sublabel}
          </span>
        )}
        {/* Subtle bottom stitched hem */}
        <span className="block h-[1px] w-5 border-b border-dashed border-current opacity-60" />
      </div>
    </div>
  );
}
