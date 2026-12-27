import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KAGE_EASE } from "@/lib/motion-config";

let registered = false;

export function registerGsapPlugins(): void {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function revealClipMask(
  target: gsap.TweenTarget,
  options?: {
    direction?: "left" | "right" | "up" | "diagonal";
    duration?: number;
    delay?: number;
    trigger?: gsap.DOMTarget;
    start?: string;
  }
): gsap.core.Tween {
  registerGsapPlugins();
  const direction = options?.direction ?? "left";
  const fromClip =
    direction === "left"
      ? "inset(0 100% 0 0)"
      : direction === "right"
        ? "inset(0 0 0 100%)"
        : direction === "up"
          ? "inset(100% 0 0 0)"
          : "polygon(0 0, 0 0, 0 100%, 0 100%)";
  const toClip =
    direction === "diagonal"
      ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
      : "inset(0 0% 0 0%)";

  return gsap.fromTo(
    target,
    { clipPath: fromClip, opacity: 0.92 },
    {
      clipPath: toClip,
      opacity: 1,
      duration: options?.duration ?? 0.9,
      delay: options?.delay ?? 0,
      ease: KAGE_EASE.bladeOut,
      scrollTrigger: options?.trigger
        ? {
            trigger: options.trigger,
            start: options.start ?? "top 82%",
            once: true,
          }
        : undefined,
    }
  );
}

export function drawBrushPath(
  target: gsap.TweenTarget,
  options?: {
    duration?: number;
    delay?: number;
    trigger?: gsap.DOMTarget;
    start?: string;
  }
): gsap.core.Tween {
  registerGsapPlugins();
  return gsap.fromTo(
    target,
    { strokeDashoffset: 100 },
    {
      strokeDashoffset: 0,
      duration: options?.duration ?? 0.95,
      delay: options?.delay ?? 0,
      ease: KAGE_EASE.bladeOut,
      scrollTrigger: options?.trigger
        ? {
            trigger: options.trigger,
            start: options.start ?? "top 85%",
            once: true,
          }
        : undefined,
    }
  );
}

export { gsap, ScrollTrigger };
