"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type SceneVariant = "hero" | "study";

interface LivingSamuraiSceneProps {
  src: string;
  alt: string;
  variant: SceneVariant;
  priority?: boolean;
  sizes: string;
  imageClassName?: string;
  className?: string;
}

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

const HERO_MOTES = [
  { left: "26%", top: "62%", dur: "8.2s", delay: "0s" },
  { left: "48%", top: "44%", dur: "9.8s", delay: "1.9s" },
  { left: "72%", top: "52%", dur: "10.6s", delay: "3.4s" },
] as const;

/**
 * 2.5D living character wrapper over intact original samurai ink artwork.
 *
 * Uses pixel-locked feathered anatomical mask planes (torso breathe, kasa head
 * micro-nod, lower cloak wind sway, canopy rustle) over the untouched base image
 * so there are zero cutout halos, missing background patches, or ghost edges.
 *
 * Automatically pauses all ambient CSS loops via IntersectionObserver when off-screen
 * and respects prefers-reduced-motion.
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
  const isHero = variant === "hero";
  const imgBaseClass = cn("object-cover object-center", imageClassName);

  return (
    <div
      ref={containerRef}
      data-scene-active={active ? "true" : "false"}
      className={cn("relative h-full w-full overflow-hidden", className)}
    >
      {/* Layer 0: 100% intact original illustration (always pixel-complete base) */}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={imgBaseClass}
      />

      {!reduced && isHero && (
        <>
          {/* Layer 1: Subtle painted-sun ambient breathing pulse aligned to hero sun */}
          <div
            aria-hidden="true"
            className="kage-sun-pulse pointer-events-none absolute left-[86.5%] top-[42.5%] h-[22%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(200,50,43,0.52) 0%, rgba(200,50,43,0.16) 46%, transparent 74%)",
            }}
          />

          {/* Layer 2: Soft wind rustle on crimson maple canopy along upper frame */}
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
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className={imgBaseClass}
            />
          </div>

          {/* Layer 3: Samurai lower robe / hakama wind-reactive cloth micro-sway */}
          <div
            aria-hidden="true"
            className="kage-samurai-cloak pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "16% 42%",
              maskImage:
                "radial-gradient(ellipse 14% 16% at 13.5% 58%, black 38%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 14% 16% at 13.5% 58%, black 38%, transparent 92%)",
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className={imgBaseClass}
            />
          </div>

          {/* Layer 4: Samurai torso & shoulder breathing micro-plane (waist-anchored) */}
          <div
            aria-hidden="true"
            className="kage-samurai-breathe pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "16.5% 52%",
              maskImage:
                "radial-gradient(ellipse 12% 18% at 16.5% 36%, black 42%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 12% 18% at 16.5% 36%, black 42%, transparent 92%)",
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className={imgBaseClass}
            />
          </div>

          {/* Layer 5: Samurai kasa hat / head contemplative micro-nod (neck-anchored) */}
          <div
            aria-hidden="true"
            className="kage-samurai-head pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "16% 24%",
              maskImage:
                "radial-gradient(ellipse 9.5% 8.5% at 15.5% 17%, black 44%, transparent 94%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 9.5% 8.5% at 15.5% 17%, black 44%, transparent 94%)",
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className={imgBaseClass}
            />
          </div>

          {/* Layer 6: Subtle specular glint sweeping along drawn katana edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[21%] top-[47%] h-[10%] w-[20%] overflow-hidden"
            style={{ transform: "rotate(11deg)" }}
          >
            <span
              className="kage-blade-glint block h-[2px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(242,232,213,0.92) 48%, transparent 100%)",
              }}
            />
          </div>

          {/* Layer 7: Dappled canopy shadow/sunlight drift across bridge & robes */}
          <div
            aria-hidden="true"
            className="kage-canopy-dapple pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(112deg, transparent 18%, rgba(23,21,18,0.22) 34%, transparent 48%, rgba(242,232,213,0.26) 62%, transparent 78%)",
            }}
          />

          {/* Layer 8: Independent floating ink dust motes inside the scene */}
          {HERO_MOTES.map((mote) => (
            <span
              key={`${mote.left}-${mote.top}`}
              aria-hidden="true"
              className="kage-scene-mote pointer-events-none absolute h-1 w-1 rounded-full bg-[#F2E8D5]/70"
              style={{
                left: mote.left,
                top: mote.top,
                animationDuration: mote.dur,
                animationDelay: mote.delay,
              }}
            />
          ))}

          {/* Layer 9: Real maple leaves passing directly IN FRONT of the samurai */}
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
                className="h-auto w-full select-none drop-shadow-[1px_2px_0_rgba(23,21,18,0.24)]"
              />
            </div>
          ))}
        </>
      )}

      {!reduced && !isHero && (
        <>
          {/* Study Variant: gentle crimson maple branch rustle through veranda */}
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
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className={imgBaseClass}
            />
          </div>

          {/* Study Variant: calm seated torso/shoulder breathing (seat-anchored) */}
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
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className={imgBaseClass}
            />
          </div>

          {/* Study Variant: quiet kasa hat micro-nod while reading scrolls */}
          <div
            aria-hidden="true"
            className="kage-samurai-head-slow pointer-events-none absolute inset-0 will-change-transform"
            style={{
              transformOrigin: "75% 51%",
              maskImage:
                "radial-gradient(ellipse 12% 11% at 75.5% 42%, black 42%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 12% 11% at 75.5% 42%, black 42%, transparent 92%)",
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes={sizes}
              className={imgBaseClass}
            />
          </div>

          {/* Study Variant: warm dappled autumn window sunlight shift */}
          <div
            aria-hidden="true"
            className="kage-canopy-dapple pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, transparent 10%, rgba(242,232,213,0.24) 32%, transparent 56%)",
            }}
          />

          {/* Study Variant: drifting autumn maple leaves passing across veranda */}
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
