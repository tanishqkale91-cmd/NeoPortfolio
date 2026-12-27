import { cn } from "@/lib/utils";
import { SectionStamp } from "@/components/ui/SectionStamp";
import { BrushstrokeReveal } from "@/components/effects/BrushstrokeReveal";

interface EditorialHeadingProps {
  chapterIndex: string;
  chapterName: string;
  kanji: string;
  lines: [string, string];
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function EditorialHeading({
  chapterIndex,
  chapterName,
  kanji,
  lines,
  subtitle,
  className,
  align = "left",
  tone = "light",
}: EditorialHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "relative",
        align === "center" && "flex flex-col items-center text-center",
        className
      )}
    >
      <SectionStamp
        index={chapterIndex}
        label={chapterName}
        kanji={kanji}
        tone={tone}
        align={align}
        className="mb-5"
      />

      <BrushstrokeReveal direction="left" duration={0.8}>
        <h2
          className={cn(
            "type-section-heading",
            isDark ? "text-[#F2E8D5]" : "text-[#171512]"
          )}
          data-kage-heading
        >
          <span className="block">{lines[0]}</span>
          <span className="block text-[#C8322B]">{lines[1]}</span>
        </h2>
      </BrushstrokeReveal>

      {subtitle && (
        <p
          className={cn(
            "mt-5 type-section-subtitle",
            align === "center" && "mx-auto",
            isDark ? "text-[#E6DAC4]/88" : "text-[#524B42]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
