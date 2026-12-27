"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/animations";
import { markPreloaderFinished, usePreloader } from "@/hooks/usePreloader";
import { useReducedMotion } from "@/hooks/useReducedMotion";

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

/**
 * Authoritative single-instance Traditional Japanese Theatre Curtain loader.
 *
 * Frame 0 safety:
 * - Renders solid inline crimson curtain backing synchronously in SSR HTML at
 *   z-[9999] with 51% overlapping panels so zero homepage pixels can ever flash.
 * - Releases the homepage (`onRevealStart`) only AFTER the curtains have opened
 *   sufficiently (~40%), so the hero entrance unfolds as a single continuous
 *   reveal rather than firing prematurely behind a closed curtain.
 * - Unmounts completely (`return null`) once finished.
 */
export function KageLoader({ onRevealStart, onComplete }: KageLoaderProps) {
  const { progress, loadedCount, totalCount, assetsReady, skipped } =
    usePreloader();
  const reduced = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const centerGroupRef = useRef<HTMLDivElement>(null);
  const lightSeamRef = useRef<HTMLDivElement>(null);
  const brushRef = useRef<SVGPathElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const openStartedRef = useRef(false);
  const revealFiredRef = useRef(false);
  const completeFiredRef = useRef(false);

  const [introSettled, setIntroSettled] = useState(skipped);
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(skipped);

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
        ".kage-tc-seal",
        { scale: 1.18, opacity: 1 },
        { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" },
        0
      )
        .fromTo(
          ".kage-tc-title",
          { y: 10, opacity: 1 },
          { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
          0.08
        )
        .fromTo(
          brushRef.current,
          { strokeDashoffset: 100 },
          { strokeDashoffset: 0, duration: 0.62, ease: "power3.inOut" },
          0.16
        )
        .fromTo(
          ".kage-tc-sub",
          { y: 6, opacity: 1 },
          { y: 0, opacity: 1, duration: 0.36, ease: "power2.out" },
          0.26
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

      // Brief hold on fully closed curtain, then emblem dissolves cleanly
      tl.to(
        centerGroupRef.current,
        {
          scale: 1.06,
          opacity: 0,
          duration: 0.32,
          ease: "power2.in",
        },
        0.16
      )
        .to(
          frameRef.current,
          {
            opacity: 0,
            duration: 0.32,
            ease: "power2.out",
          },
          0.2
        )
        .fromTo(
          lightSeamRef.current,
          { opacity: 0, scaleX: 0.08 },
          {
            opacity: 0.9,
            scaleX: 2.3,
            duration: 0.42,
            ease: "power2.out",
          },
          0.24
        )
        // Part left & right curtains with layered physical weight
        .to(
          leftCurtainRef.current,
          {
            xPercent: -104,
            skewY: -1.4,
            duration: 1.06,
            ease: "power3.inOut",
          },
          0.32
        )
        .to(
          rightCurtainRef.current,
          {
            xPercent: 104,
            skewY: 1.4,
            duration: 1.06,
            ease: "power3.inOut",
          },
          0.32
        )
        // Synchronize Hero entrance once curtain has opened sufficiently (~40%)
        .call(triggerReveal, undefined, 0.72)
        .to(
          lightSeamRef.current,
          {
            opacity: 0,
            duration: 0.5,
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
      role="status"
      aria-live="polite"
      aria-label="Opening KAGE Japanese theatre curtains"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
      }}
      className={
        opening
          ? "pointer-events-none fixed inset-0 z-[9999] overflow-hidden bg-transparent"
          : "fixed inset-0 z-[9999] overflow-hidden bg-transparent"
      }
    >
      {/* Subtle warm ivory light emerging behind the parting curtain seam */}
      <div
        ref={lightSeamRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-[34vw] -translate-x-1/2 opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 50% 62% at 50% 50%, rgba(242,232,213,0.96) 0%, rgba(185,154,98,0.42) 48%, transparent 78%)",
        }}
      />

      {/* LEFT DEEP-CRIMSON FABRIC CURTAIN (51% guarantees zero center seam gap) */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        style={{ backgroundColor: "#7c1f1c" }}
        className="kage-theatre-fabric absolute inset-y-0 left-0 z-10 w-[51%] overflow-hidden border-r-[2px] border-[#B99A62]/30 shadow-[18px_0_42px_rgba(23,21,18,0.52)] will-change-transform"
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
                <g fill="none" stroke="#B99A62" strokeWidth="1.2">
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
                "linear-gradient(90deg, transparent, rgba(242,232,213,0.22), transparent)",
            }}
          />

          <div
            className="absolute inset-y-0 right-0 w-24"
            style={{
              background:
                "linear-gradient(to left, rgba(23,21,18,0.44), rgba(23,21,18,0.12) 45%, transparent)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 border-t border-[#B99A62]/45"
            style={{
              background:
                "linear-gradient(to top, rgba(23,21,18,0.58), transparent)",
            }}
          />
        </div>
      </div>

      {/* RIGHT DEEP-CRIMSON FABRIC CURTAIN */}
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        style={{ backgroundColor: "#7c1f1c" }}
        className="kage-theatre-fabric absolute inset-y-0 right-0 z-10 w-[51%] overflow-hidden border-l-[2px] border-[#B99A62]/30 shadow-[-18px_0_42px_rgba(23,21,18,0.52)] will-change-transform"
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
                <g fill="none" stroke="#B99A62" strokeWidth="1.2">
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
                "linear-gradient(90deg, transparent, rgba(242,232,213,0.22), transparent)",
              animationDelay: "1.4s",
            }}
          />

          <div
            className="absolute inset-y-0 left-0 w-24"
            style={{
              background:
                "linear-gradient(to right, rgba(23,21,18,0.44), rgba(23,21,18,0.12) 45%, transparent)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 border-t border-[#B99A62]/45"
            style={{
              background:
                "linear-gradient(to top, rgba(23,21,18,0.58), transparent)",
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
        <div className="absolute inset-4 border border-[#B99A62]/50 sm:inset-7">
          <span className="absolute -left-px -top-px h-5 w-5 border-l-[2.5px] border-t-[2.5px] border-[#F2E8D5]" />
          <span className="absolute -right-px -top-px h-5 w-5 border-r-[2.5px] border-t-[2.5px] border-[#F2E8D5]" />
          <span className="absolute -bottom-px -left-px h-5 w-5 border-b-[2.5px] border-l-[2.5px] border-[#F2E8D5]" />
          <span className="absolute -bottom-px -right-px h-5 w-5 border-b-[2.5px] border-r-[2.5px] border-[#F2E8D5]" />
        </div>

        {AMBIENT_SPECKS.map((s) => (
          <span
            key={`${s.left}-${s.top}`}
            className={`kage-ink-speck absolute rounded-full bg-[#F2E8D5]/45 ${s.size}`}
            style={{
              left: s.left,
              top: s.top,
              animationDuration: s.dur,
              animationDelay: s.delay,
            }}
          />
        ))}

        <Image
          src="/images/hero/maple-leaf-single.webp"
          alt=""
          width={180}
          height={173}
          className="kage-float-slow absolute left-[10%] top-[18%] h-auto w-9 rotate-[-24deg] opacity-75 drop-shadow-[2px_4px_0_rgba(23,21,18,0.45)] sm:w-12"
        />
        <Image
          src="/images/hero/maple-leaf-single.webp"
          alt=""
          width={180}
          height={173}
          className="kage-float-slow absolute bottom-[18%] right-[11%] hidden h-auto w-10 rotate-[32deg] opacity-70 drop-shadow-[2px_4px_0_rgba(23,21,18,0.45)] sm:block"
        />

        <div className="absolute inset-x-0 top-7 flex items-center justify-between px-8 sm:top-10 sm:px-12">
          <span className="font-ui text-xs font-semibold uppercase tracking-[0.22em] text-[#B99A62]">
            ACT I {"//"} CURTAIN
          </span>
          <span className="font-jp text-xs font-bold tracking-[0.3em] text-[#F2E8D5]/85">
            影の幕
          </span>
        </div>
      </div>

      {/* Central KAGE Seal, Identity, Brushstroke & Real Asset Progress */}
      <div
        ref={centerGroupRef}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center text-[#F2E8D5] will-change-transform"
      >
        <div className="kage-tc-seal relative flex h-24 w-24 items-center justify-center border-[3px] border-[#B99A62] bg-[#171512] shadow-[7px_7px_0_rgba(23,21,18,0.55)] sm:h-28 sm:w-28">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] border border-[#F2E8D5]/55"
          />
          <span className="font-jp text-5xl font-black leading-none text-[#F2E8D5] sm:text-6xl">
            影
          </span>
        </div>

        <p className="kage-tc-title mt-5 font-display text-[clamp(3.6rem,11vw,6.8rem)] leading-[0.86] tracking-[0.12em] pl-[0.12em] text-[#F2E8D5] drop-shadow-[0_6px_0_rgba(23,21,18,0.52)]">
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
            stroke="#B99A62"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset="100"
          />
        </svg>

        <div className="kage-tc-sub mt-3 space-y-1.5">
          <p className="font-ui text-base font-bold uppercase tracking-[0.34em] pl-[0.34em] text-[#F2E8D5] sm:text-lg">
            TANISHQ KALE
          </p>
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.22em] text-[#B99A62]">
            A JOURNEY IN CODE &amp; CREATIVITY
          </p>
        </div>

        <div className="mt-8 w-full max-w-[300px] sm:max-w-[360px]">
          <div className="h-[3px] w-full overflow-hidden bg-[#F2E8D5]/22">
            <div
              className="h-full origin-left bg-[#B99A62] transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-ui text-xs font-semibold tracking-[0.14em] text-[#F2E8D5]/88 kage-tabular">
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
