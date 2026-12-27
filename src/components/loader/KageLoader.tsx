"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/animations";
import { markPreloaderFinished, usePreloader } from "@/hooks/usePreloader";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { soundManager } from "@/lib/audio/SoundManager";

interface KageLoaderProps {
  onRevealStart?: () => void;
  onComplete?: () => void;
}

const AMBIENT_SPECKS = [
  { left: "14%", top: "24%", size: "h-1.5 w-1.5", dur: "5.2s", delay: "0s" },
  { left: "82%", top: "20%", size: "h-1.5 w-1.5", dur: "6.0s", delay: "0.7s" },
  { left: "24%", top: "76%", size: "h-1 w-1", dur: "4.8s", delay: "1.1s" },
  { left: "76%", top: "72%", size: "h-1.5 w-1.5", dur: "5.6s", delay: "0.4s" },
  { left: "48%", top: "14%", size: "h-1 w-1", dur: "5.4s", delay: "1.4s" },
];

const CURTAIN_LEAVES = [
  { left: "7%", width: "w-8 sm:w-10", dur: "9.2s", delay: "-1.2s", rot: "-18deg" },
  { left: "22%", width: "w-6 sm:w-8", dur: "11.4s", delay: "-5.1s", rot: "28deg" },
  { left: "74%", width: "w-7 sm:w-9", dur: "10.6s", delay: "-3.4s", rot: "-32deg" },
  { left: "88%", width: "w-8 sm:w-10", dur: "12.0s", delay: "-7.2s", rot: "22deg" },
] as const;

/**
 * Authoritative single-instance Traditional Japanese Theatre Curtain loader.
 *
 * Frame 0 safety:
 * - Renders inline-positioned solid crimson curtain halves (51.5% each) plus
 *   a solid backing layer synchronously in SSR HTML at z-[9999], ensuring zero
 *   homepage or blank flash even before external stylesheets parse.
 * - Releases the underlying portfolio (`onRevealStart`) strictly BEFORE the
 *   panels separate so the real hero is immediately visible behind the seam
 *   with zero blank vertical gap.
 * - Unmounts completely (`return null`) once finished.
 */
export function KageLoader({
  onRevealStart,
  onComplete,
}: KageLoaderProps) {
  const { progress, loadedCount, totalCount, assetsReady, skipped } =
    usePreloader();
  const reduced = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const backingRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const centerGroupRef = useRef<HTMLDivElement>(null);
  const lightSeamRef = useRef<HTMLDivElement>(null);
  const brushRef = useRef<SVGPathElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  const openStartedRef = useRef(false);
  const revealFiredRef = useRef(false);
  const completeFiredRef = useRef(false);

  const [introSettled, setIntroSettled] = useState(skipped);
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(skipped);
  const [tabHidden, setTabHidden] = useState(false);

  // Pause curtain decorative loops automatically when browser tab is hidden
  useEffect(() => {
    if (done) return;
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [done]);

  // Immediately release app if loader already completed on this document load
  useEffect(() => {
    if (!skipped) return;
    if (!revealFiredRef.current) {
      revealFiredRef.current = true;
      onRevealStart?.();
    }
    if (!completeFiredRef.current) {
      completeFiredRef.current = true;
      onComplete?.();
    }
  }, [skipped, onRevealStart, onComplete]);

  // Lock body scroll strictly while curtains are closed; unlock immediately when opening
  useEffect(() => {
    if (done || opening) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done, opening]);

  // Anti-flicker minimum visual beat for the closed emblem entrance (Strict-Mode safe)
  useEffect(() => {
    if (skipped || done || !rootRef.current) return;

    if (reduced) {
      const id = window.requestAnimationFrame(() => setIntroSettled(true));
      return () => window.cancelAnimationFrame(id);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setIntroSettled(true),
      });

      tl.fromTo(
        portraitRef.current,
        { clipPath: "circle(0% at 50% 50%)", scale: 1.08, opacity: 1 },
        {
          clipPath: "circle(74% at 50% 50%)",
          scale: 1,
          opacity: 1,
          duration: 0.72,
          ease: "power3.out",
        },
        0.04
      )
        .fromTo(
          ".kage-tc-seal",
          { scale: 1.35, rotate: -10, opacity: 1 },
          { scale: 1, rotate: -3, opacity: 1, duration: 0.42, ease: "back.out(1.6)" },
          0.32
        )
        .fromTo(
          ".kage-tc-title",
          { y: 12, opacity: 1 },
          { y: 0, opacity: 1, duration: 0.44, ease: "power3.out" },
          0.14
        )
        .fromTo(
          brushRef.current,
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 0.62, ease: "power3.inOut" },
          0.24
        )
        .fromTo(
          ".kage-tc-sub",
          { y: 6, opacity: 1 },
          { y: 0, opacity: 1, duration: 0.36, ease: "power2.out" },
          0.3
        );
    }, rootRef);

    return () => ctx.revert();
  }, [skipped, done, reduced]);

  // Curtain opening choreography once real assets AND brief intro beat are ready
  useEffect(() => {
    if (skipped || done || !assetsReady || !introSettled) return;
    if (openStartedRef.current || !rootRef.current) return;
    openStartedRef.current = true;
    const rafOpening = window.requestAnimationFrame(() => setOpening(true));

    const triggerReveal = () => {
      if (revealFiredRef.current) return;
      revealFiredRef.current = true;
      onRevealStart?.();
    };

    const finish = () => {
      if (completeFiredRef.current) return;
      completeFiredRef.current = true;
      triggerReveal();
      markPreloaderFinished();
      setDone(true);
      onComplete?.();
    };

    if (reduced) {
      triggerReveal();
      const ctx = gsap.context(() => {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.25,
          ease: "power2.out",
          onComplete: finish,
        });
      }, rootRef);
      return () => {
        window.cancelAnimationFrame(rafOpening);
        ctx.revert();
      };
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });

      // Brief hold on fully closed curtain, then reveal real portfolio UNDER
      // the seam strictly BEFORE panels slide outward — zero blank gap.
      tl.to(
        centerGroupRef.current,
        {
          scale: 1.05,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        },
        0.12
      )
        .to(
          frameRef.current,
          {
            opacity: 0,
            duration: 0.28,
            ease: "power2.out",
          },
          0.16
        )
        .call(triggerReveal, undefined, 0.22)
        .call(() => soundManager.playLoadingBellOnce(), undefined, 0.34)
        .set(backingRef.current, { opacity: 0, visibility: "hidden" }, 0.32)
        .fromTo(
          lightSeamRef.current,
          { opacity: 0, scaleX: 0.1 },
          {
            opacity: 0.55,
            scaleX: 2.1,
            duration: 0.38,
            ease: "power2.out",
          },
          0.32
        )
        // Part left & right heavy curtains with perspective depth completely past viewport edges
        .to(
          leftCurtainRef.current,
          {
            xPercent: -104,
            rotateY: 7,
            skewY: -1.2,
            duration: 1.12,
            ease: "power3.inOut",
          },
          0.34
        )
        .to(
          rightCurtainRef.current,
          {
            xPercent: 104,
            rotateY: -7,
            skewY: 1.2,
            duration: 1.12,
            ease: "power3.inOut",
          },
          0.34
        )
        .to(
          lightSeamRef.current,
          {
            opacity: 0,
            duration: 0.48,
            ease: "power2.out",
          },
          0.74
        );
    }, rootRef);

    return () => {
      window.cancelAnimationFrame(rafOpening);
      ctx.revert();
    };
  }, [skipped, done, assetsReady, introSettled, reduced, onRevealStart, onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      data-kage-loader="true"
      data-loader-paused={tabHidden ? "true" : "false"}
      role="status"
      aria-live="polite"
      aria-label="Opening KAGE Japanese theatre curtains"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        overflow: "hidden",
        perspective: "1400px",
      }}
      className={
        opening
          ? "pointer-events-none fixed inset-0 z-[9999] overflow-hidden bg-transparent"
          : "fixed inset-0 z-[9999] overflow-hidden bg-transparent"
      }
    >
      {/* Solid inline Frame-0 crimson backing — hidden strictly before curtains split */}
      <div
        ref={backingRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#3B2659",
          zIndex: 1,
        }}
      />

      {/* Subtle warm ivory light emerging behind the parting curtain seam */}
      <div
        ref={lightSeamRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-[2] w-[34vw] -translate-x-1/2 opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 50% 62% at 50% 50%, rgba(247,240,232,0.9) 0%, rgba(232,160,181,0.34) 48%, transparent 78%)",
        }}
      />

      {/* LEFT DEEP-CRIMSON FABRIC CURTAIN (51.5% + inline layout guarantees zero seam/flash) */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: "51.5%",
          height: "100%",
          backgroundColor: "#3B2659",
          transformOrigin: "left center",
        }}
        className="kage-theatre-fabric absolute inset-y-0 left-0 z-10 w-[51.5%] overflow-hidden border-r-[2px] border-[#E8A0B5]/30 shadow-[18px_0_42px_rgba(33,28,38,0.52)] will-change-transform"
      >
        <div className="kage-theatre-breathe-left absolute inset-0">
          <svg className="absolute inset-0 h-full w-full opacity-[0.11]">
            <defs>
              <pattern
                id="kage-curtain-left-seigaiha"
                width="64"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <g fill="none" stroke="#E8A0B5" strokeWidth="1.2">
                  <circle cx="32" cy="32" r="28" />
                  <circle cx="32" cy="32" r="19" />
                  <circle cx="32" cy="32" r="10" />
                  <circle cx="0" cy="16" r="28" />
                  <circle cx="0" cy="16" r="19" />
                  <circle cx="64" cy="16" r="28" />
                  <circle cx="64" cy="16" r="19" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#kage-curtain-left-seigaiha)" />
          </svg>

          {/* Restrained warm light sweep across fabric folds */}
          <div
            className="kage-curtain-sheen absolute inset-y-0 left-0 w-44"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(247,240,232,0.22), transparent)",
            }}
          />

          <div
            className="absolute inset-y-0 right-0 w-24"
            style={{
              background:
                "linear-gradient(to left, rgba(33,28,38,0.44), rgba(33,28,38,0.12) 45%, transparent)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 border-t border-[#E8A0B5]/45"
            style={{
              background:
                "linear-gradient(to top, rgba(33,28,38,0.58), transparent)",
            }}
          />
        </div>
      </div>

      {/* RIGHT DEEP-CRIMSON FABRIC CURTAIN */}
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: "51.5%",
          height: "100%",
          backgroundColor: "#3B2659",
          transformOrigin: "right center",
        }}
        className="kage-theatre-fabric absolute inset-y-0 right-0 z-10 w-[51.5%] overflow-hidden border-l-[2px] border-[#E8A0B5]/30 shadow-[-18px_0_42px_rgba(33,28,38,0.52)] will-change-transform"
      >
        <div className="kage-theatre-breathe-right absolute inset-0">
          <svg className="absolute inset-0 h-full w-full opacity-[0.11]">
            <defs>
              <pattern
                id="kage-curtain-right-seigaiha"
                width="64"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <g fill="none" stroke="#E8A0B5" strokeWidth="1.2">
                  <circle cx="32" cy="32" r="28" />
                  <circle cx="32" cy="32" r="19" />
                  <circle cx="32" cy="32" r="10" />
                  <circle cx="0" cy="16" r="28" />
                  <circle cx="0" cy="16" r="19" />
                  <circle cx="64" cy="16" r="28" />
                  <circle cx="64" cy="16" r="19" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#kage-curtain-right-seigaiha)" />
          </svg>

          <div
            className="kage-curtain-sheen absolute inset-y-0 left-0 w-44"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(247,240,232,0.22), transparent)",
              animationDelay: "1.4s",
            }}
          />

          <div
            className="absolute inset-y-0 left-0 w-24"
            style={{
              background:
                "linear-gradient(to right, rgba(33,28,38,0.44), rgba(33,28,38,0.12) 45%, transparent)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 border-t border-[#E8A0B5]/45"
            style={{
              background:
                "linear-gradient(to top, rgba(33,28,38,0.58), transparent)",
            }}
          />
        </div>
      </div>

      {/* Ornamental Japanese Border Frame & Ambient Maple Accents */}
      <div
        ref={frameRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
      >
        <div className="absolute inset-4 border border-[#E8A0B5]/50 sm:inset-7">
          <span className="absolute -left-px -top-px h-5 w-5 border-l-[2.5px] border-t-[2.5px] border-[#F7F0E8]" />
          <span className="absolute -right-px -top-px h-5 w-5 border-r-[2.5px] border-t-[2.5px] border-[#F7F0E8]" />
          <span className="absolute -bottom-px -left-px h-5 w-5 border-b-[2.5px] border-l-[2.5px] border-[#F7F0E8]" />
          <span className="absolute -bottom-px -right-px h-5 w-5 border-b-[2.5px] border-r-[2.5px] border-[#F7F0E8]" />
        </div>

        {AMBIENT_SPECKS.map((s) => (
          <span
            key={`${s.left}-${s.top}`}
            className={`kage-ink-speck absolute rounded-full bg-[#F7F0E8]/45 ${s.size}`}
            style={{
              left: s.left,
              top: s.top,
              animationDuration: s.dur,
              animationDelay: s.delay,
            }}
          />
        ))}

        {/* Delicate resting sakura petal accents matching the pink & violet curtains */}
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="kage-float-slow absolute left-[10%] top-[18%] h-8 w-8 rotate-[-24deg] opacity-85 drop-shadow-[2px_3px_0_rgba(33,28,38,0.45)] sm:h-10 sm:w-10"
        >
          <path
            d="M16 30 C4 22, 2 8, 12 2 L16 8 L20 2 C30 8, 28 22, 16 30 Z"
            fill="#E8A0B5"
            stroke="#211C26"
            strokeWidth="1.2"
          />
        </svg>
        <svg
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="kage-float-slow absolute bottom-[18%] right-[11%] hidden h-9 w-9 rotate-[32deg] opacity-80 drop-shadow-[2px_3px_0_rgba(33,28,38,0.45)] sm:block"
        >
          <path
            d="M16 30 C4 22, 2 8, 12 2 L16 8 L20 2 C30 8, 28 22, 16 30 Z"
            fill="#C8B5E2"
            stroke="#211C26"
            strokeWidth="1.2"
          />
        </svg>

        {/* Foreground drifting sakura petals kept clear of centered portrait */}
        {CURTAIN_LEAVES.map((leaf, idx) => (
          <div
            key={`${leaf.left}-${leaf.delay}`}
            className={`kage-curtain-leaf pointer-events-none absolute top-0 ${leaf.width}`}
            style={{
              left: leaf.left,
              animationDuration: leaf.dur,
              animationDelay: leaf.delay,
            }}
          >
            <svg
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="h-auto w-full opacity-85 drop-shadow-[2px_3px_0_rgba(33,28,38,0.4)]"
              style={{ transform: `rotate(${leaf.rot})` }}
            >
              <path
                d="M16 30 C4 22, 2 8, 12 2 L16 8 L20 2 C30 8, 28 22, 16 30 Z"
                fill={idx % 2 === 0 ? "#E8A0B5" : "#C8B5E2"}
                stroke="#302630"
                strokeWidth="1"
              />
            </svg>
          </div>
        ))}

        <div className="absolute inset-x-0 top-7 flex items-center justify-between px-8 sm:top-10 sm:px-12">
          <span className="font-ui text-xs font-semibold uppercase tracking-[0.22em] text-[#E8A0B5]">
            ACT I {"//"} CURTAIN
          </span>
          <span className="font-jp text-xs font-bold tracking-[0.3em] text-[#F7F0E8]/85">
            影の幕
          </span>
        </div>
      </div>

      {/* Central Samurai Portrait Emblem, KAGE Typography & Real Progress */}
      <div
        ref={centerGroupRef}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center text-[#F7F0E8] will-change-transform"
      >
        {/* Ink-brush framed personal samurai portrait medallion */}
        <div className="relative flex items-center justify-center">
          <div
            ref={portraitRef}
            className="relative h-32 w-32 overflow-hidden rounded-full border-[3px] border-[#E8A0B5] bg-[#211C26] shadow-[0_0_0_4px_rgba(33,28,38,0.58),0_12px_28px_rgba(33,28,38,0.5)] sm:h-40 sm:w-40"
          >
            <Image
              src="/images/hero/tanishq-samurai.webp"
              alt="Tanishq Kale — KAGE Samurai Emblem"
              fill
              priority
              sizes="160px"
              className="object-cover object-top scale-[1.08]"
            />
          </div>

          {/* Small hanko seal anchored to lower-right corner of medallion */}
          <div className="kage-tc-seal absolute -bottom-1 -right-2 flex h-11 w-11 items-center justify-center border-[2px] border-[#E8A0B5] bg-[#211C26] shadow-[4px_4px_0_rgba(33,28,38,0.55)] sm:h-12 sm:w-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2.5px] border border-[#F7F0E8]/50"
            />
            <span className="font-jp text-xl font-black leading-none text-[#F7F0E8] sm:text-2xl">
              影
            </span>
          </div>
        </div>

        <p className="kage-tc-title mt-5 font-display text-[clamp(3.3rem,10vw,6rem)] leading-[0.86] tracking-[0.12em] pl-[0.12em] text-[#F7F0E8] drop-shadow-[0_6px_0_rgba(33,28,38,0.52)]">
          KAGE
        </p>

        <svg
          viewBox="0 0 360 18"
          fill="none"
          aria-hidden="true"
          className="mt-1 h-4 w-56 overflow-visible sm:w-72"
        >
          <path
            ref={brushRef}
            d="M6 10C96 3 238 14 354 7"
            stroke="#E8A0B5"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset="100"
          />
        </svg>

        <div className="kage-tc-sub mt-3 space-y-1.5">
          <p className="font-ui text-base font-bold uppercase tracking-[0.34em] pl-[0.34em] text-[#F7F0E8] sm:text-lg">
            TANISHQ KALE
          </p>
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.22em] text-[#E8A0B5]">
            A JOURNEY IN CODE &amp; CREATIVITY
          </p>
        </div>

        <div className="mt-8 w-full max-w-[300px] sm:max-w-[360px]">
          <div className="h-[3px] w-full overflow-hidden bg-[#F7F0E8]/22">
            <div
              className="h-full origin-left bg-[#E8A0B5] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-ui text-xs font-semibold tracking-[0.14em] text-[#F7F0E8]/88 kage-tabular">
            <span className="font-jp text-xs tracking-[0.24em]">
              {assetsReady ? "開演" : "読み込み中"}
            </span>
            <span>
              {loadedCount}/{totalCount} · {progress}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
