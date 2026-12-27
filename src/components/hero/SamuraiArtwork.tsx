"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { PORTFOLIO } from "@/data/portfolio";
import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DESKTOP_VIDEO_SRC = "/videos/hero-samurai.mp4";
const MOBILE_VIDEO_SRC = "/videos/hero-samurai-mobile.mp4";
const POSTER_SRC = "/images/hero/hero-video-poster.webp";

interface SamuraiArtworkProps {
  ready?: boolean;
  scrollTargetRef?: RefObject<HTMLElement | null>;
  onVideoReady?: () => void;
}

export function SamuraiArtwork({
  ready = true,
  scrollTargetRef,
  onVideoReady,
}: SamuraiArtworkProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const notifiedRef = useRef(false);
  const targetProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const pendingSeekRef = useRef(false);
  const reduced = useReducedMotion();

  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const notifyOnce = () => {
    if (notifiedRef.current) return;
    notifiedRef.current = true;
    onVideoReady?.();
  };

  // Pick viewport-appropriate MP4 strictly on client so mobile never downloads desktop HD
  useEffect(() => {
    if (reduced) {
      notifyOnce();
      return;
    }
    const mq = window.matchMedia("(max-width: 767px)");
    const select = () => {
      setVideoSrc(mq.matches ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC);
    };
    select();
    mq.addEventListener("change", select);
    return () => mq.removeEventListener("change", select);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // Enforce strictly scroll-controlled playback: never autoplay or loop
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc || reduced || videoFailed) return;
    video.autoplay = false;
    video.loop = false;
    video.muted = true;
    video.pause();
  }, [videoSrc, reduced, videoFailed]);

  // Single authoritative GSAP ScrollTrigger synchronizing video.currentTime via rAF
  useEffect(() => {
    const hero = scrollTargetRef?.current;
    const video = videoRef.current;
    if (!hero || !video || !videoReady || reduced || videoFailed || !ready) {
      return;
    }

    registerGsapPlugins();

    const applySeek = () => {
      rafRef.current = null;
      const el = videoRef.current;
      if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;

      const maxTime = Math.max(0, el.duration - 0.04);
      const targetTime = Math.max(
        0,
        Math.min(maxTime, targetProgressRef.current * maxTime)
      );

      el.dataset.videoProgress = targetProgressRef.current.toFixed(3);
      if (Math.abs(el.currentTime - targetTime) < 0.015) return;

      if (el.seeking) {
        pendingSeekRef.current = true;
        return;
      }

      try {
        el.currentTime = targetTime;
      } catch {
        // Ignore seek error while metadata settles
      }
    };

    const scheduleSeek = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(applySeek);
    };

    const onSeeked = () => {
      if (pendingSeekRef.current) {
        pendingSeekRef.current = false;
        scheduleSeek();
      }
    };

    video.addEventListener("seeked", onSeeked);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: hero,
        start: () => `top ${window.innerWidth >= 1024 ? 68 : 60}`,
        end: () =>
          `+=${Math.round(
            window.innerHeight * (window.innerWidth >= 1024 ? 1.15 : 0.65)
          )}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;
          scheduleSeek();
        },
        onRefresh: (self) => {
          targetProgressRef.current = self.progress;
          scheduleSeek();
        },
      });
    }, hero);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      video.removeEventListener("seeked", onSeeked);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      pendingSeekRef.current = false;
    };
  }, [scrollTargetRef, videoReady, ready, reduced, videoFailed, videoSrc]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) {
      video.autoplay = false;
      video.loop = false;
      video.muted = true;
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Ignore early seek before buffer is ready
      }
      video.dataset.videoProgress = "0.000";
    }
    setVideoReady(true);
    notifyOnce();
  };

  const handleVideoError = () => {
    setVideoFailed(true);
    notifyOnce();
  };
  return (
    <div className="relative flex flex-col justify-center py-4 lg:py-8">
      {/* Layer 1: Dominant vermilion Japanese sun-disc breaking well beyond artwork frame */}
      <div
        aria-hidden="true"
        data-hero-parallax="-16"
        className="kage-hero-sun pointer-events-none absolute -right-6 -top-4 z-0 h-[230px] w-[230px] rounded-full bg-[#C8322B] sm:-right-8 sm:-top-6 sm:h-[310px] sm:w-[310px] lg:-right-10 lg:-top-8 lg:h-[370px] lg:w-[370px]"
      >
        <span className="absolute -inset-3 rounded-full border border-[#171512]/30" />
        <span className="absolute -inset-7 hidden rounded-full border border-dashed border-[#8F2825]/32 sm:block" />
        {/* Subtle inner woodblock highlight arc */}
        <span className="absolute inset-5 rounded-full border border-[#F2E8D5]/18" />
      </div>

      {/* Layer 2: Japanese architectural torii & mountain ridge line-art illustration */}
      <svg
        viewBox="0 0 680 220"
        fill="none"
        aria-hidden="true"
        data-hero-parallax="-10"
        className="kage-hero-arch pointer-events-none absolute -left-8 -top-12 z-0 hidden h-[180px] w-[78%] opacity-[0.2] lg:block"
      >
        {/* Distant ridge lines */}
        <path
          d="M0 198 L95 142 L180 176 L290 112 L410 166 L525 128 L660 192"
          stroke="#171512"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Minimalist traditional torii roofline accent */}
        <path
          d="M110 74 Q220 58 330 74"
          stroke="#171512"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M132 94 H308"
          stroke="#8F2825"
          strokeWidth="2.8"
          strokeLinecap="square"
        />
        <path
          d="M162 74 V168 M278 74 V168"
          stroke="#171512"
          strokeWidth="3.2"
        />
        {/* Faint sun ray markers */}
        <line
          x1="460"
          y1="38"
          x2="510"
          y2="38"
          stroke="#8F2825"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Layer 3: Halftone manga comic print backing offset behind lower-left */}
      <div
        aria-hidden="true"
        data-hero-parallax="-8"
        className="kage-hero-halftone pointer-events-none absolute bottom-12 -left-6 z-0 hidden h-[60%] w-[54%] opacity-[0.24] sm:block"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "13px 13px",
        }}
      />

      {/* Layer 4: Sweeping Japanese ink-brush strokes extending past both frame edges */}
      <svg
        viewBox="0 0 760 180"
        fill="none"
        aria-hidden="true"
        className="kage-hero-arc pointer-events-none absolute -left-20 bottom-10 z-0 hidden h-36 w-[124%] overflow-visible opacity-85 lg:block"
      >
        <path
          d="M8 148 C185 60, 465 18, 748 82"
          stroke="#171512"
          strokeWidth="14"
          strokeLinecap="round"
          pathLength="100"
          className="kage-hero-arc-path"
        />
        <path
          d="M42 162 C230 82, 480 46, 720 102"
          stroke="#C8322B"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="100"
          className="kage-hero-arc-path"
        />
      </svg>

      {/* Upper-right expressive ink splash breaking outside sun edge */}
      <svg
        viewBox="0 0 260 90"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-24 z-20 hidden h-16 w-48 overflow-visible opacity-85 xl:block"
      >
        <path
          d="M12 68 C78 24, 156 14, 248 28"
          stroke="#171512"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength="100"
          className="kage-hero-arc-path"
        />
      </svg>

      {/* Layer 5: Authentic vermilion ink wash corner stain */}
      <div
        aria-hidden="true"
        data-hero-parallax="-12"
        className="pointer-events-none absolute -right-10 -top-10 z-0 h-[280px] w-[280px] opacity-[0.36] sm:h-[360px] sm:w-[360px]"
        style={{
          backgroundImage: "url('/images/textures/vermilion-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "top right",
        }}
      />

      {/* Top plate editorial indexing & architectural hairlines */}
      <div className="kage-hero-meta relative z-20 mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#171512]/28 pb-2 type-meta-micro text-[#524B42]">
        <span className="bg-[#F2E8D5]/94 px-2 py-0.5 kage-tabular">
          {PORTFOLIO.coordinatesLabel} ·{" "}
          <span className="text-[#8F2825]">FIG. 01</span>
        </span>
        <span className="bg-[#F2E8D5]/94 px-2 py-0.5">
          COVER 01 {"//"} THE WANDERING SAMURAI{" "}
          <span className="ml-1.5 font-jp text-sm font-black text-[#C8322B]">
            武士
          </span>
        </span>
      </div>

      {/* Main dominant layered samurai cover plate with subtle editorial perspective */}
      <div className="kage-frame-float relative z-10 flex items-stretch gap-3.5">
        <div
          className="relative flex-1 transition-transform duration-500 ease-out hover:[transform:perspective(1400px)_rotateY(0deg)_rotateX(0deg)]"
          style={{
            transform: "perspective(1400px) rotateY(-1.6deg) rotateX(0.7deg)",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Outer fine architectural registration border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 hidden border border-[#171512]/24 sm:block"
          />

          {/* Offset antique-gold neo-brutalist plate backing */}
          <div
            aria-hidden="true"
            data-hero-parallax="-7"
            className="kage-hero-shadow pointer-events-none absolute -bottom-3.5 -right-3.5 h-full w-full border-[2.5px] border-[#171512] bg-[#B99A62] md:-bottom-4 md:-right-4"
          />

          {/* Samurai Illustration Frame — original plate housing the looping samurai environment video */}
          <div
            ref={frameRef}
            className="kage-hero-art kage-deckle-shadow relative aspect-[1400/1010] w-full overflow-hidden border-[3px] border-[#171512] bg-[#E6DAC4]"
          >
            <div
              data-hero-parallax="4"
              className="kage-hero-art-img relative h-full w-full scale-[1.03]"
            >
              {/* Crisp poster fallback ALWAYS mounted underneath to prevent layout shift or blank frame */}
              <Image
                src={POSTER_SRC}
                alt="Japanese neo-samurai standing on a weathered bridge under crimson autumn maple trees overlooking a turquoise river and red sun"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-[50%_center]"
              />

              {/* Scroll-synchronized samurai environment video strictly inside the illustration frame */}
              {!reduced && videoSrc && !videoFailed && (
                <video
                  ref={videoRef}
                  key={videoSrc}
                  src={videoSrc}
                  poster={POSTER_SRC}
                  muted
                  playsInline
                  preload="auto"
                  data-video-progress="0.000"
                  onLoadedMetadata={handleLoadedMetadata}
                  onError={handleVideoError}
                  aria-label="Scroll-controlled Japanese samurai animation walking across an autumn bridge toward a torii gate and glowing red sun"
                  className={`absolute inset-0 h-full w-full object-cover object-[50%_center] transition-opacity duration-500 ${
                    videoReady ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}
            </div>

            {/* Subtle woodblock ink texture glaze */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.09] mix-blend-multiply"
              style={{
                backgroundImage: "url('/images/textures/ink-texture.webp')",
                backgroundSize: "320px 320px",
              }}
            />

            {/* Subtle bottom vignette band for editorial plate caption (clear of corner leaves & stamp) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#171512]/55 to-transparent"
            />
            <div className="pointer-events-none absolute bottom-3 left-24 right-4 hidden items-center justify-end gap-3 text-[#F2E8D5] sm:left-32 sm:flex md:right-20">
              <span className="type-meta-micro tracking-[0.18em] text-[#F2E8D5]/95">
                CH. 01 · AUTUMN CROSSING
              </span>
              <span aria-hidden="true" className="h-3 w-px bg-[#F2E8D5]/55" />
              <span className="font-jp text-xs font-bold tracking-[0.22em] text-[#F2E8D5]/95">
                影の始まり
              </span>
            </div>

            {/* Corner manga crop marks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l-[2px] border-t-[2px] border-[#F2E8D5]/90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r-[2px] border-t-[2px] border-[#F2E8D5]/90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-[2px] border-l-[2px] border-[#F2E8D5]/90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-[2px] border-r-[2px] border-[#F2E8D5]/90"
            />
          </div>

          {/* Prominent rotating Japanese hanko mon seal overlapping upper-left */}
          <div
            aria-hidden="true"
            data-hero-parallax="14"
            className="kage-hero-meta pointer-events-none absolute -left-5 -top-5 z-20 hidden h-16 w-16 items-center justify-center rounded-full border-[2.5px] border-[#171512] bg-[#F2E8D5] shadow-[4px_4px_0_#C8322B] sm:flex lg:-left-7 lg:-top-7 lg:h-[78px] lg:w-[78px]"
          >
            <svg
              viewBox="0 0 80 80"
              className="kage-seal-spin absolute inset-0 h-full w-full"
            >
              <circle
                cx="40"
                cy="40"
                r="33"
                fill="none"
                stroke="#C8322B"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
            <span className="font-jp text-xl font-black text-[#C8322B] lg:text-2xl">
              影
            </span>
          </div>

          {/* Secondary square vermilion hanko stamp tucked lower-right of frame */}
          <div
            aria-hidden="true"
            data-hero-parallax="10"
            className="kage-hero-meta pointer-events-none absolute -bottom-3 right-6 z-20 hidden h-11 w-11 items-center justify-center border-[2px] border-[#171512] bg-[#C8322B] font-jp text-lg font-black text-[#F2E8D5] shadow-[3px_3px_0_#171512] md:flex"
          >
            印
          </div>

          {/* Independent Foreground Maple Leaf Cluster — lower-left */}
          <div
            data-hero-parallax="22"
            className="kage-hero-leaves kage-hero-leaves-scroll pointer-events-none absolute -bottom-7 -left-8 z-20 w-[112px] sm:-bottom-9 sm:-left-11 sm:w-[148px] lg:-left-14 lg:w-[172px]"
          >
            <Image
              src="/images/hero/maple-leaves.webp"
              alt=""
              width={556}
              height={612}
              aria-hidden="true"
              className="kage-leaf-breeze h-auto w-full select-none drop-shadow-[3px_5px_0_rgba(23,21,18,0.28)]"
            />
          </div>

          {/* Independent Drifting Maple Leaf — upper-right */}
          <div
            data-hero-parallax="28"
            className="kage-hero-leaves pointer-events-none absolute -right-5 top-8 z-20 hidden w-10 md:block lg:w-12"
          >
            <Image
              src="/images/hero/maple-leaf-single.webp"
              alt=""
              width={180}
              height={173}
              aria-hidden="true"
              className="kage-leaf-breeze-alt h-auto w-full rotate-[18deg] opacity-95 drop-shadow-[2px_3px_0_rgba(23,21,18,0.24)]"
            />
          </div>

          {/* Independent Small Maple Leaf — upper-center frame break */}
          <div
            data-hero-parallax="18"
            className="kage-hero-leaves pointer-events-none absolute -top-5 right-[26%] z-20 hidden w-8 lg:block"
          >
            <Image
              src="/images/hero/maple-leaf-single.webp"
              alt=""
              width={180}
              height={173}
              aria-hidden="true"
              className="kage-float-slow h-auto w-full -rotate-[32deg] opacity-85 drop-shadow-[2px_3px_0_rgba(23,21,18,0.2)]"
            />
          </div>
        </div>

        {/* Right vertical Japanese editorial annotation strip */}
        <div
          aria-hidden="true"
          className="hidden w-8 shrink-0 flex-col items-center justify-between py-2 sm:flex"
        >
          <div className="flex flex-col items-center gap-3">
            <span className="kage-vertical-text inline-flex h-[74px] w-7 items-center justify-center border-[1.5px] border-[#C8322B] bg-[#F2E8D5] type-kanji-annotation text-[#C8322B]">
              影の道
            </span>
            <span className="kage-vertical-text type-kanji-annotation text-[#524B42]">
              秋風と刃
            </span>
          </div>
          <span className="kage-vertical-text type-meta-micro text-[#524B42] kage-tabular">
            ED. {PORTFOLIO.portfolioYear}
          </span>
        </div>
      </div>

      {/* Bottom coordinate & archive index line */}
      <div className="kage-hero-meta relative z-10 mt-6 flex items-center justify-between border-t border-[#171512]/24 pt-2.5 type-meta-micro text-[#524B42]">
        <span>INK, WASH &amp; VERMILION ARCHIVE · VOL. 01</span>
        <span className="text-[#8F2825] kage-tabular">
          影 / {PORTFOLIO.portfolioYear}
        </span>
      </div>
    </div>
  );
}
