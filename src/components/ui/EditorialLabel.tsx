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
        tone === "ink" && "bg-[#211C26] px-2.5 py-1.5 text-[#F7F0E8]",
        tone === "gold" &&
          "border-[1.5px] border-[#211C26] bg-[#E8A0B5] px-2.5 py-1.5 text-[#211C26]",
        tone === "vermilion" &&
          "border-[1.5px] border-[#211C26] bg-[#7654A8] px-2.5 py-1.5 text-[#F7F0E8]",
        tone === "paper" &&
          "border border-[#211C26]/65 bg-[#EFE5DB]/85 px-2.5 py-1.5 text-[#211C26]",
        className
      )}
    >
      {bracketed ? `[ ${children} ]` : children}
    </span>
  );
}
