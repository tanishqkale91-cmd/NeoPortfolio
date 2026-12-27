import { cn } from "@/lib/utils";

interface HalftoneOverlayProps {
  className?: string;
  opacity?: "subtle" | "medium" | "strong";
}

export function HalftoneOverlay({
  className,
  opacity = "subtle",
}: HalftoneOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none bg-repeat",
        opacity === "subtle" && "opacity-35",
        opacity === "medium" && "opacity-55",
        opacity === "strong" && "opacity-80",
        className
      )}
      style={{
        backgroundImage: "url('/images/textures/halftone.webp')",
        backgroundSize: "18px 18px",
      }}
    />
  );
}
