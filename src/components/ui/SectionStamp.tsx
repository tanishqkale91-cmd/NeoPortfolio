import { cn } from "@/lib/utils";
import { HankoStamp } from "@/components/effects/HankoStamp";

interface SectionStampProps {
  index: string;
  label: string;
  kanji: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

/**
 * Compact Japanese hanko seal & chapter index metadata marker with
 * scroll-activated stamp impact choreography.
 */
export function SectionStamp({
  index,
  label,
  kanji,
  tone = "light",
  align = "left",
  className,
}: SectionStampProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3 type-meta",
        align === "center" && "justify-center",
        isDark ? "text-[#E6DAC4]" : "text-[#524B42]",
        className
      )}
    >
      <HankoStamp
        kanji={kanji}
        size="sm"
        variant="vermilion"
        className="h-8 w-8 text-base shadow-[2px_2px_0_#171512]"
      />
      <span
        className="inline-block h-[1.5px] w-7 bg-[#C8322B]"
        aria-hidden="true"
      />
      <span className="kage-tabular">
        {index} {"//"} {label}
      </span>
    </div>
  );
}
