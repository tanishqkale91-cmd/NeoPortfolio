/**
 * Centralized motion language for KAGE.
 *
 * GSAP owns scroll-linked timelines, clip-path reveals, and pinned choreography.
 * Framer Motion owns interactive hover/tap springs, stateful sheets, and UI transitions.
 * CSS owns lightweight ambient drifts and texture shifts.
 */
export const KAGE_EASE = {
  /** Aggressive crisp ink-slash deceleration */
  bladeOut: "power4.out",
  /** Controlled manga panel settle */
  panelInOut: "power3.inOut",
  /** Tactile seal stamp bounce */
  stamp: "back.out(1.6)",
  /** Framer Motion editorial exponential ease-out */
  framerEditorial: [0.16, 1, 0.3, 1] as const,
  /** Framer Motion sharp snap */
  framerSnap: [0.22, 1, 0.36, 1] as const,
};

export const KAGE_SPRING = {
  magnetic: { type: "spring" as const, stiffness: 260, damping: 20, mass: 0.5 },
  seal: { type: "spring" as const, stiffness: 420, damping: 26, mass: 0.7 },
  sheet: { type: "spring" as const, stiffness: 210, damping: 28, mass: 0.9 },
};

export const KAGE_DURATION = {
  fast: 0.25,
  normal: 0.55,
  panel: 0.85,
  heroStagger: 0.065,
};
