import { cn } from "@/lib/utils";

interface MangaFrameProps {
  children: React.ReactNode;
  shadow?: "ink" | "gold" | "vermilion" | "none";
  className?: string;
  thick?: boolean;
  caption?: string;
  kanjiStamp?: string;
}

export function MangaFrame({
  children,
  shadow = "ink",
  className,
  thick = false,
  caption,
  kanjiStamp,
}: MangaFrameProps) {
  return (
    <div
      className={cn(
        "relative border-[#211C26] bg-[#EFE5DB]",
        thick ? "border-[3px]" : "border-[2px]",
        shadow === "ink" && "shadow-[8px_8px_0_#211C26]",
        shadow === "gold" &&
          "shadow-[10px_10px_0_#E8A0B5,10px_10px_0_2px_#211C26]",
        shadow === "vermilion" && "shadow-[8px_8px_0_#7654A8]",
        className
      )}
    >
      {children}
      {(caption || kanjiStamp) && (
        <div className="flex items-center justify-between border-t-[2px] border-[#211C26] bg-[#F7F0E8] px-3 py-1.5 type-meta-micro text-[#211C26]">
          <span>{caption ?? ""}</span>
          {kanjiStamp && (
            <span className="font-jp text-xs font-black text-[#7654A8]">
              {kanjiStamp}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
