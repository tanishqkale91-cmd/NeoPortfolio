"use client";

/**
 * Seamless global Warm Sakura Ivory paper surface, architectural editorial
 * margin borders, distant cherry blossom branches, subtle clouds, and sumi-e
 * depth washes. Lightweight & static so scrolling remains 100% responsive.
 */
export function PaperTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F7F0E8]"
    >
      {/* Layer 1: Warm Sakura Ivory + soft breathing violet atmospheric gradients */}
      <div
        className="kage-violet-aura absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 76% 62% at 16% 12%, rgba(232,160,181,0.18), transparent 72%), radial-gradient(ellipse 68% 58% at 88% 82%, rgba(200,181,226,0.26), transparent 70%), radial-gradient(circle at 50% 48%, rgba(247,240,232,0.44), rgba(155,141,163,0.14) 100%)",
        }}
      />

      {/* Layer 2: Organic washi fiber grain (zero grid seams) */}
      <div
        className="absolute inset-0 bg-repeat opacity-[0.28]"
        style={{
          backgroundImage: "url('/images/textures/paper-grain.webp')",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Layer 3: Subtle decorative editorial page-margin borders on desktop */}
      <div className="absolute inset-y-0 left-3 hidden w-px bg-[#302630]/[0.08] lg:block" />
      <div className="absolute inset-y-0 right-3 hidden w-px bg-[#302630]/[0.08] lg:block" />
      <div className="absolute inset-y-0 left-[22px] hidden w-px border-l border-dashed border-[#7654A8]/[0.14] xl:block" />
      <div className="absolute inset-y-0 right-[22px] hidden w-px border-r border-dashed border-[#7654A8]/[0.14] xl:block" />

      {/* Layer 4: Slowly drifting Japanese cloud (kumo) silhouette ribbons */}
      <svg
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        className="kage-cloud-drift absolute inset-x-0 top-12 h-36 w-[106%] -left-[3%] opacity-[0.18]"
      >
        <path
          d="M-20 82 H180 C215 82 215 48 180 48 H118 C92 48 92 22 128 22 H242"
          stroke="#7654A8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M1120 130 H1340 C1382 130 1382 92 1340 92 H1228 C1190 92 1190 60 1236 60 H1450"
          stroke="#E8A0B5"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Layer 5: Alpha-transparent sumi-e corner ink washes */}
      <div
        className="absolute -left-6 -top-6 h-[400px] w-[400px] opacity-[0.2] md:h-[540px] md:w-[540px]"
        style={{
          backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top left",
          filter: "hue-rotate(270deg) saturate(0.45)",
        }}
      />
      <div
        className="kage-sakura-wash absolute -bottom-8 -right-8 h-[360px] w-[360px] rotate-180 opacity-[0.18] md:h-[500px] md:w-[500px]"
        style={{
          backgroundImage: "url('/images/textures/vermilion-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top left",
        }}
      />

      {/* Layer 6: Subtle vertical calligraphic watermark depth layer */}
      <div className="absolute right-[3%] top-[20%] hidden select-none flex-col items-center gap-24 font-jp text-[10rem] font-black leading-none text-[#7654A8]/[0.05] lg:flex">
        <span>影</span>
        <span>桜</span>
        <span>道</span>
      </div>

      {/* Layer 7: Soft manga halftone veil along outer edges */}
      <div
        className="absolute inset-y-0 right-0 w-[28%] opacity-[0.06]"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "16px 16px",
          maskImage: "linear-gradient(to left, black, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent)",
        }}
      />
      <div
        className="absolute inset-y-0 left-0 w-[16%] opacity-[0.04]"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "18px 18px",
          maskImage: "linear-gradient(to right, black, transparent)",
          WebkitMaskImage: "linear-gradient(to right, black, transparent)",
        }}
      />
    </div>
  );
}
