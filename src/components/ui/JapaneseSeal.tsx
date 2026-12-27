import { cn } from "@/lib/utils";

interface JapaneseSealProps {
  kanji: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "vermilion" | "ink" | "outline";
  className?: string;
  label?: string;
}

const SIZE_MAP = {
  sm: "w-9 h-9 text-lg border-[2px]",
  md: "w-12 h-12 text-2xl border-[2px]",
  lg: "w-20 h-20 text-4xl border-[3px]",
  xl: "w-28 h-28 md:w-32 md:h-32 text-6xl md:text-7xl border-[4px]",
};

export function JapaneseSeal({
  kanji,
  size = "md",
  variant = "vermilion",
  className,
  label,
}: JapaneseSealProps) {
  return (
    <span
      role="img"
      aria-label={label ?? `Seal ${kanji}`}
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center font-jp font-black leading-none",
        SIZE_MAP[size],
        variant === "vermilion" &&
          "border-[#C8322B] bg-[#C8322B] text-[#F2E8D5] shadow-[3px_3px_0_#171512]",
        variant === "ink" &&
          "border-[#171512] bg-[#171512] text-[#F2E8D5] shadow-[3px_3px_0_#C8322B]",
        variant === "outline" &&
          "border-[#C8322B] bg-transparent text-[#C8322B] ring-1 ring-inset ring-[#C8322B]/45",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] border border-current opacity-50"
      />
      <span className="relative translate-y-[-0.02em]">{kanji}</span>
    </span>
  );
}
