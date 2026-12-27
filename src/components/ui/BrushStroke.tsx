import { cn } from "@/lib/utils";

interface BrushStrokeProps {
  className?: string;
  color?: string;
  variant?: "slash" | "underline" | "divider";
  animated?: boolean;
  strokeWidth?: number;
}

/**
 * Crisp geometric SVG ink brush strokes (path stroke-draw animations).
 */
export function BrushStroke({
  className,
  color = "#C8322B",
  variant = "slash",
  animated = true,
  strokeWidth,
}: BrushStrokeProps) {
  if (variant === "divider") {
    return (
      <svg
        viewBox="0 0 800 18"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn("h-4 w-full overflow-visible", className)}
      >
        <path
          d="M2 10C120 5 260 13 410 8C560 3 690 12 798 7"
          stroke={color}
          strokeWidth={strokeWidth ?? 3}
          strokeLinecap="square"
          pathLength="100"
          className={cn(animated && "kage-brush-path")}
        />
        <path
          d="M640 13C700 11 752 14 794 11"
          stroke="#171512"
          strokeWidth="1.5"
          strokeLinecap="square"
          pathLength="100"
          className={cn(animated && "kage-brush-path")}
        />
      </svg>
    );
  }

  if (variant === "underline") {
    return (
      <svg
        viewBox="0 0 360 28"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={cn("h-6 w-full overflow-visible", className)}
      >
        <path
          d="M4 18C90 10 215 21 354 8"
          stroke={color}
          strokeWidth={strokeWidth ?? 9}
          strokeLinecap="round"
          pathLength="100"
          className={cn(animated && "kage-brush-path")}
        />
        <path
          d="M28 23C112 18 242 24 338 15"
          stroke="#171512"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength="100"
          className={cn(animated && "kage-brush-path")}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 68"
      fill="none"
      aria-hidden="true"
      className={cn("w-full overflow-visible", className)}
    >
      <path
        d="M8 52C76 34 190 22 312 10"
        stroke={color}
        strokeWidth={strokeWidth ?? 14}
        strokeLinecap="round"
        pathLength="100"
        className={cn(animated && "kage-brush-path")}
      />
      <path
        d="M36 44C122 28 206 20 286 14"
        stroke="#171512"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength="100"
        className={cn(animated && "kage-brush-path")}
      />
    </svg>
  );
}
