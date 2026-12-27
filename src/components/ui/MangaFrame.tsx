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
        "relative border-[#171512] bg-[#E6DAC4]",
        thick ? "border-[3px]" : "border-[2px]",
        shadow === "ink" && "shadow-[8px_8px_0_#171512]",
        shadow === "gold" &&
          "shadow-[10px_10px_0_#B99A62,10px_10px_0_2px_#171512]",
        shadow === "vermilion" && "shadow-[8px_8px_0_#C8322B]",
        className
      )}
    >
      {children}
      {(caption || kanjiStamp) && (
        <div className="flex items-center justify-between border-t-[2px] border-[#171512] bg-[#F2E8D5] px-3 py-1.5 type-meta-micro text-[#171512]">
          <span>{caption ?? ""}</span>
          {kanjiStamp && (
            <span className="font-jp text-xs font-black text-[#C8322B]">
              {kanjiStamp}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
