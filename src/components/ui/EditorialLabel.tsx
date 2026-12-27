import { cn } from "@/lib/utils";

interface EditorialLabelProps {
  children: React.ReactNode;
  tone?: "ink" | "gold" | "vermilion" | "paper";
  className?: string;
  bracketed?: boolean;
}

export function EditorialLabel({
  children,
  tone = "paper",
  className,
  bracketed = false,
}: EditorialLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 type-label",
        tone === "ink" && "bg-[#171512] px-2.5 py-1.5 text-[#F2E8D5]",
        tone === "gold" &&
          "border-[1.5px] border-[#171512] bg-[#B99A62] px-2.5 py-1.5 text-[#171512]",
        tone === "vermilion" &&
          "border-[1.5px] border-[#171512] bg-[#C8322B] px-2.5 py-1.5 text-[#F2E8D5]",
        tone === "paper" &&
          "border border-[#171512]/65 bg-[#E6DAC4]/85 px-2.5 py-1.5 text-[#171512]",
        className
      )}
    >
      {bracketed ? `[ ${children} ]` : children}
    </span>
  );
}
