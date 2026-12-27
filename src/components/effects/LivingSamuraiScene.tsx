"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type SceneVariant = "hero" | "portrait" | "study";

interface LivingSamuraiSceneProps {
  src: string;
  alt: string;
  variant: SceneVariant;
  priority?: boolean;
  sizes: string;
  imageClassName?: string;
  className?: string;
}

const PORTRAIT_LEAVES = [
  { left: "-4%", top: "16%", size: "w-6 sm:w-7", dur: "10.8s", delay: "-0.8s" },
  { left: "26%", top: "2%", size: "w-5 sm:w-6", dur: "12.6s", delay: "-4.6s" },
  { left: "62%", top: "10%", size: "w-5", dur: "13.8s", delay: "-8.1s" },
] as const;

const HERO_LEAVES = [
  { left: "4%", top: "14%", size: "w-6 sm:w-7", dur: "11.5s", delay: "0s" },
  { left: "18%", top: "4%", size: "w-5 sm:w-6", dur: "13.2s", delay: "-3.8s" },
  { left: "42%", top: "8%", size: "w-5", dur: "12.4s", delay: "-7.2s" },
  { left: "64%", top: "18%", size: "w-4 sm:w-5", dur: "14.5s", delay: "-5.1s" },
] as const;

const STUDY_LEAVES = [
  { left: "16%", top: "18%", size: "w-4 sm:w-5", dur: "12.8s", delay: "-1.2s" },
  { left: "34%", top: "12%", size: "w-4", dur: "14.6s", delay: "-6.4s" },
  { left: "48%", top: "24%", size: "w-3.5", dur: "13.4s", delay: "-9.1s" },
] as const;

const PORTRAIT_MOTES = [
  { left: "18%", top: "68%", dur: "8.4s", delay: "0s" },
  { left: "78%", top: "44%", dur: "9.6s", delay: "1.7s" },
  { left: "66%", top: "76%", dur: "10.2s", delay: "3.1s" },
] as const;

/**
 * 2.5D living character wrapper over intact original samurai ink artwork.
 *
 * For `variant="portrait"` (Tanishq's personal samurai illustration), the face,
 * glasses, and head remain 100% untouched on the base layer — zero facial
 * deformation — while the armor torso/shoulders breathe subtly, foliage rustles,
 * the red sun softly pulses, and real maple leaves drift in front of the scene.
 *
 * Pauses automatically via IntersectionObserver when off-screen and honors
 * prefers-reduced-motion.
 */
export function LivingSamuraiScene({
  src,
  alt,
  variant,
  priority = false,
  sizes,
  imageClassName,
  className,
}: LivingSamuraiSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const active = inView && !reduced;
  const imgBaseClass = cn("object-cover object-top", imageClassName);

  return (
    <div
      ref={containerRef}
      data-scene-active={active ? "true" : "false"}
      className={cn("relative h-full w-full overflow-hidden", className)}
    >
      {/* Layer 0: 100% intact original illustration (face/glasses/armor always razor-sharp) */}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={imgBaseClass}
      />

      {!reduced && variant === "portrait" && (
        <>
          {/* Subtle breathing radial aura aligned over the painted vermilion halftone sun */}
          <div
            aria-hidden="true"
            className="kage-sun-pulse pointer-events-none absolute left-[49%] top-[24.5%] h-[42%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(118,84,168,0.28) 0%, rgba(232,160,181,0.12) 48%, transparent 74%)",
            }}
          />

          {/* Gentle wind sway strictly on upper-left & upper-right bamboo foliage */}
          <div
            aria-hidden="true"
            className="kage-samurai-canopy pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "18% 4%",
              maskImage:
                "radial-gradient(ellipse 28% 22% at 15% 18%, black 38%, transparent 90%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 28% 22% at 15% 18%, black 38%, transparent 90%)",
            }}
          >
            <Image src={src} alt="" fill sizes={sizes} className={imgBaseClass} />
          </div>

          <div
            aria-hidden="true"
            className="kage-samurai-canopy pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "82% 4%",
              animationDelay: "-3.4s",
              maskImage:
                "radial-gradient(ellipse 24% 28% at 84% 26%, black 38%, transparent 90%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 24% 28% at 84% 26%, black 38%, transparent 90%)",
            }}
          >
            <Image src={src} alt="" fill sizes={sizes} className={imgBaseClass} />
          </div>

          {/* Subtle torso/armor breathing micro-plane — strictly BELOW neck/glasses (y > 46%) */}
          <div
            aria-hidden="true"
            className="kage-samurai-breathe-slow pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "50% 76%",
              maskImage:
                "radial-gradient(ellipse 24% 16% at 50% 60%, black 42%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 24% 16% at 50% 60%, black 42%, transparent 92%)",
            }}
          >
            <Image src={src} alt="" fill sizes={sizes} className={imgBaseClass} />
          </div>

          {/* Lower-left palm foliage gentle breeze rustle */}
          <div
            aria-hidden="true"
            className="kage-samurai-cloak pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "6% 72%",
              maskImage:
                "radial-gradient(ellipse 18% 22% at 10% 56%, black 36%, transparent 90%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 18% 22% at 10% 56%, black 36%, transparent 90%)",
            }}
          >
            <Image src={src} alt="" fill sizes={sizes} className={imgBaseClass} />
          </div>

          {/* Restrained specular sheen gliding across the katana tsuba & hilt */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[46%] top-[62%] h-[18%] w-[24%] overflow-hidden"
            style={{ transform: "rotate(42deg)" }}
          >
            <span
              className="kage-blade-glint block h-[2px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(247,240,232,0.88) 50%, transparent 100%)",
              }}
            />
          </div>

          {/* Subtle dappled autumn sunlight sweep */}
          <div
            aria-hidden="true"
            className="kage-canopy-dapple pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(118deg, transparent 22%, rgba(247,240,232,0.18) 44%, transparent 66%)",
            }}
          />

          {/* Floating warm dust & ink motes inside frame */}
          {PORTRAIT_MOTES.map((mote) => (
            <span
              key={`${mote.left}-${mote.top}`}
              aria-hidden="true"
              className="kage-scene-mote pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#F7F0E8]/75"
              style={{
                left: mote.left,
                top: mote.top,
                animationDuration: mote.dur,
                animationDelay: mote.delay,
              }}
            />
          ))}

          {/* Real crimson maple leaves drifting across the foreground of the portrait */}
          {PORTRAIT_LEAVES.map((leaf) => (
            <div
              key={`${leaf.left}-${leaf.top}`}
              aria-hidden="true"
              className={cn(
                "kage-scene-leaf pointer-events-none absolute z-10 will-change-transform",
                leaf.size
              )}
              style={{
                left: leaf.left,
                top: leaf.top,
                animationDuration: leaf.dur,
                animationDelay: leaf.delay,
              }}
            >
              <Image
                src="/images/hero/maple-leaf-single.webp"
                alt=""
                width={180}
                height={173}
                className="h-auto w-full select-none drop-shadow-[1px_2px_0_rgba(33,28,38,0.28)]"
              />
            </div>
          ))}
        </>
      )}

      {!reduced && variant === "hero" && (
        <>
          <div
            aria-hidden="true"
            className="kage-sun-pulse pointer-events-none absolute left-[86.5%] top-[42.5%] h-[22%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(118,84,168,0.52) 0%, rgba(118,84,168,0.16) 46%, transparent 74%)",
            }}
          />
          <div
            aria-hidden="true"
            className="kage-samurai-canopy pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "48% 4%",
              maskImage:
                "radial-gradient(ellipse 62% 28% at 50% 10%, black 42%, transparent 94%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 62% 28% at 50% 10%, black 42%, transparent 94%)",
            }}
          >
            <Image src={src} alt="" fill sizes={sizes} className={imgBaseClass} />
          </div>
          {HERO_LEAVES.map((leaf) => (
            <div
              key={`${leaf.left}-${leaf.top}`}
              aria-hidden="true"
              className={cn(
                "kage-scene-leaf pointer-events-none absolute z-10 will-change-transform",
                leaf.size
              )}
              style={{
                left: leaf.left,
                top: leaf.top,
                animationDuration: leaf.dur,
                animationDelay: leaf.delay,
              }}
            >
              <Image
                src="/images/hero/maple-leaf-single.webp"
                alt=""
                width={180}
                height={173}
                className="h-auto w-full select-none"
              />
            </div>
          ))}
        </>
      )}

      {!reduced && variant === "study" && (
        <>
          <div
            aria-hidden="true"
            className="kage-samurai-canopy pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "82% 24%",
              maskImage:
                "radial-gradient(ellipse 32% 22% at 62% 28%, black 40%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 32% 22% at 62% 28%, black 40%, transparent 92%)",
            }}
          >
            <Image src={src} alt="" fill sizes={sizes} className="object-cover object-center" />
          </div>

          <div
            aria-hidden="true"
            className="kage-samurai-breathe-slow pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "78% 82%",
              maskImage:
                "radial-gradient(ellipse 14% 19% at 79% 63%, black 40%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 14% 19% at 79% 63%, black 40%, transparent 92%)",
            }}
          >
            <Image src={src} alt="" fill sizes={sizes} className="object-cover object-center" />
          </div>

          <div
            aria-hidden="true"
            className="kage-canopy-dapple pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, transparent 10%, rgba(247,240,232,0.24) 32%, transparent 56%)",
            }}
          />

          {STUDY_LEAVES.map((leaf) => (
            <div
              key={`${leaf.left}-${leaf.top}`}
              aria-hidden="true"
              className={cn(
                "kage-scene-leaf pointer-events-none absolute z-10 will-change-transform",
                leaf.size
              )}
              style={{
                left: leaf.left,
                top: leaf.top,
                animationDuration: leaf.dur,
                animationDelay: leaf.delay,
              }}
            >
              <Image
                src="/images/hero/maple-leaf-single.webp"
                alt=""
                width={180}
                height={173}
                className="h-auto w-full select-none opacity-85"
              />
            </div>
          ))}
        </>
      )}
    </div>
  );
}
