"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, Menu, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { JapaneseSeal } from "@/components/ui/JapaneseSeal";
import { AudioControl } from "@/components/layout/AudioControl";
import { soundManager } from "@/lib/audio/SoundManager";
import type { AutoJourneyController } from "@/hooks/useAutoJourney";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

interface NavbarProps {
  visible?: boolean;
  journey?: AutoJourneyController;
}

export function Navbar({ visible = true, journey }: NavbarProps) {
  const { activeChapter, scrolled } = useScrollProgress();
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when mobile curtain drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const primaryChapters = PORTFOLIO.navChapters.filter(
    (chapter) => chapter.id !== "contact"
  );
  const contactActive = activeChapter === "contact";

  return (
    <motion.header
      initial={reduced ? { opacity: 1 } : { y: -16, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: -16, opacity: 0 }}
      transition={{
        duration: 0.48,
        delay: visible ? 0.08 : 0,
        ease: KAGE_EASE.framerEditorial,
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-[70] border-t-[3px] border-t-[#211C26] transition-[height,background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "h-[60px] border-b-[2px] border-b-[#211C26] bg-[#F7F0E8] shadow-[0_5px_0_rgba(33,28,38,0.14)]"
          : "h-[60px] border-b-[2px] border-b-[#211C26] bg-[#F7F0E8]/96 shadow-[0_3px_0_rgba(232,160,181,0.55)] lg:h-[68px]"
      )}
    >
      {/* Persistent warm washi-paper texture overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.24]"
        style={{
          backgroundImage: "url('/images/textures/paper-grain.webp')",
          backgroundSize: "240px 240px",
        }}
      />

      {/* Subtle halftone registration accent on far left & right edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-44 opacity-[0.09] sm:block"
        style={{
          backgroundImage: "url('/images/textures/halftone.webp')",
          backgroundSize: "10px 10px",
          maskImage: "linear-gradient(to left, black, transparent)",
          WebkitMaskImage: "linear-gradient(to left, black, transparent)",
        }}
      />

      {/* Architectural hairline ticks along top edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-0 h-2 w-px bg-[#7654A8]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-0 h-2 w-px bg-[#7654A8]"
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1540px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        {/* LEFT: Brand Identity — Hanko Seal + KAGE Wordmark + Japanese Edition Tag */}
        <a
          href="#top"
          onClick={() => {
            journey?.pause();
            soundManager.play("wood-click");
          }}
          className="group inline-flex shrink-0 items-center gap-3 focus-visible:outline-offset-4"
          aria-label="KAGE Home"
        >
          <motion.span
            initial={
              reduced ? { opacity: 1 } : { scale: 1.48, rotate: -10, opacity: 0 }
            }
            animate={
              visible
                ? { scale: 1, rotate: 0, opacity: 1 }
                : { scale: 1.48, rotate: -10, opacity: 0 }
            }
            transition={{
              duration: 0.44,
              delay: visible ? 0.14 : 0,
              ease: KAGE_EASE.framerEditorial,
            }}
            whileHover={reduced ? undefined : { rotate: -5, scale: 1.06 }}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            className="inline-flex shrink-0"
          >
            <JapaneseSeal
              kanji={PORTFOLIO.kanji}
              size="sm"
              variant="vermilion"
              className={cn(
                "transition-[width,height] duration-300 shadow-[2.5px_2.5px_0_#211C26]",
                scrolled ? "h-8 w-8 text-base" : "h-8 w-8 text-base lg:h-9 lg:w-9 lg:text-lg"
              )}
            />
          </motion.span>

          <span className="flex items-center gap-3">
            <span
              className={cn(
                "font-display uppercase leading-none tracking-[0.06em] text-[#211C26] transition-[font-size] duration-300",
                scrolled ? "text-[1.68rem]" : "text-[1.68rem] lg:text-[1.92rem]"
              )}
            >
              {PORTFOLIO.brand}
            </span>
            <span
              aria-hidden="true"
              className="hidden h-7 w-px bg-[#211C26]/22 xl:block"
            />
            <span
              aria-hidden="true"
              className="hidden flex-col leading-none xl:flex"
            >
              <span className="font-jp text-[11px] font-bold tracking-[0.18em] text-[#5B3D86]">
                影・目録
              </span>
              <span className="mt-0.5 font-ui text-[10px] font-semibold uppercase tracking-[0.16em] text-[#564959] kage-tabular">
                VOL. {PORTFOLIO.portfolioYear}
              </span>
            </span>
          </span>
        </a>

        {/* CENTER: Framed Editorial Navigation Rail */}
        <nav
          aria-label="Primary navigation"
          className="hidden h-full items-stretch border-x border-[#211C26]/18 lg:flex"
        >
          {primaryChapters.map((chapter, idx) => {
            const isActive = activeChapter === chapter.id;
            return (
              <motion.a
                key={chapter.id}
                href={chapter.href}
                onClick={() => {
                  journey?.pause();
                  soundManager.play("wood-click");
                }}
                aria-current={isActive ? "location" : undefined}
                initial={reduced ? { opacity: 1 } : { y: -8, opacity: 0 }}
                animate={visible ? { y: 0, opacity: 1 } : { y: -8, opacity: 0 }}
                transition={{
                  duration: 0.36,
                  delay: visible ? 0.18 + idx * 0.055 : 0,
                  ease: KAGE_EASE.framerEditorial,
                }}
                className={cn(
                  "group relative flex items-center gap-1.5 px-3.5 xl:px-5 type-nav whitespace-nowrap transition-colors duration-200",
                  idx > 0 && "border-l border-[#211C26]/12",
                  isActive
                    ? "bg-[#EFE5DB]/65 text-[#5B3D86]"
                    : "text-[#211C26]/88 hover:bg-[#EFE5DB]/40 hover:text-[#211C26]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-jp text-[12px] font-bold leading-none transition-colors duration-200",
                    isActive
                      ? "text-[#7654A8]"
                      : "text-[#5B3D86]/60 group-hover:text-[#7654A8]"
                  )}
                >
                  {chapter.kanji}
                </span>
                <span className="transition-transform duration-200 group-hover:translate-x-[2px]">
                  {chapter.label}
                </span>

                {/* Hover vermilion underline reveal */}
                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 bottom-0 h-[2.5px] origin-left scale-x-0 bg-[#7654A8] transition-transform duration-250 group-hover:scale-x-100"
                  />
                )}

                {/* Persistent active chapter indicator */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ duration: 0.32, ease: KAGE_EASE.framerEditorial }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#7654A8]"
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        {/* RIGHT: Auto-Scroll Control, Audio Controller, CONTACT CTA + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
          {journey && (
            <button
              type="button"
              onClick={journey.toggle}
              aria-pressed={journey.status === "on"}
              className={cn(
                "hidden h-[38px] items-center gap-1.5 border-[2px] border-[#302630] px-3 type-meta-micro shadow-[2.5px_2.5px_0_#302630] transition-[transform,background-color,color,box-shadow] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-[1px_1px_0_#302630] xl:inline-flex",
                journey.status === "on"
                  ? "bg-[#7654A8] text-[#F7F0E8]"
                  : journey.status === "paused"
                    ? "bg-[#E8A0B5] text-[#211C26]"
                    : "bg-[#EFE5DB] text-[#211C26] hover:bg-[#C8B5E2]"
              )}
            >
              <Compass className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {journey.status === "on"
                  ? "SCROLLING"
                  : journey.status === "paused"
                    ? "RESUME"
                    : "AUTO-SCROLL"}
              </span>
            </button>
          )}

          <div className="hidden md:flex">
            <AudioControl />
          </div>

          <a
            href="#contact"
            onClick={() => {
              journey?.pause();
              soundManager.play("wood-click");
            }}
            aria-current={contactActive ? "location" : undefined}
            className={cn(
              "kage-btn group hidden h-[38px] px-4 type-button shadow-[3px_3px_0_#211C26] md:inline-flex xl:px-4.5",
              contactActive ? "kage-btn-ink" : "kage-btn-primary"
            )}
          >
            <span>CONTACT</span>
            <ArrowRight
              className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-chapter-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-[40px] w-[40px] items-center justify-center border-[2px] border-[#211C26] bg-[#F7F0E8] text-[#211C26] shadow-[3px_3px_0_#211C26] transition-[transform,background-color,box-shadow] hover:bg-[#EFE5DB] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#211C26] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-screen Japanese Editorial Curtain Drawer (Mobile & Tablet) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-chapter-drawer"
            aria-label="Mobile navigation"
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0.96, clipPath: "inset(0 0 100% 0)" }
            }
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0.96, clipPath: "inset(0 0 100% 0)" }
            }
            transition={{ duration: 0.34, ease: KAGE_EASE.framerEditorial }}
            className="fixed inset-x-0 top-[60px] z-[69] flex h-[calc(100dvh-60px)] flex-col justify-between overflow-y-auto border-t-[2px] border-[#211C26] bg-[#F7F0E8] px-5 py-6 sm:px-8 lg:hidden"
          >
            {/* Washi grain + vermilion corner wash inside mobile drawer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.26]"
              style={{
                backgroundImage: "url('/images/textures/paper-grain.webp')",
                backgroundSize: "240px 240px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-10 h-[220px] w-[220px] rotate-180 opacity-[0.14]"
              style={{
                backgroundImage:
                  "url('/images/textures/vermilion-corner-wash.webp')",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
              }}
            />

            <div className="relative z-10">
              <div className="mb-4 flex items-center justify-between border-b border-[#211C26]/22 pb-3">
                <span className="type-meta-micro text-[#5B3D86]">
                  CHAPTER INDEX {"//"} 目録
                </span>
                <span className="type-meta-micro text-[#564959] kage-tabular">
                  {PORTFOLIO.locationLabel}
                </span>
              </div>

              <div className="divide-y divide-[#211C26]/18 border-b-[2px] border-[#211C26]">
                {PORTFOLIO.navChapters.map((chapter, idx) => {
                  const isActive = activeChapter === chapter.id;
                  return (
                    <motion.a
                      key={chapter.id}
                      href={chapter.href}
                      onClick={() => {
                        journey?.pause();
                        soundManager.play("wood-click");
                        setMenuOpen(false);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      initial={reduced ? undefined : { x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.08 + idx * 0.05,
                        ease: KAGE_EASE.framerEditorial,
                      }}
                      className={cn(
                        "group flex min-h-[68px] items-center justify-between py-4 transition-colors",
                        isActive ? "text-[#7654A8]" : "text-[#211C26]"
                      )}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="type-meta-micro text-[#5B3D86] kage-tabular">
                          {chapter.index}
                        </span>
                        <span className="font-display text-4xl uppercase leading-none tracking-[0.04em] transition-transform group-hover:translate-x-1">
                          {chapter.label}
                        </span>
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center border border-[#211C26]/25 bg-[#EFE5DB]/70 font-jp text-xl font-black text-[#5B3D86]">
                        {chapter.kanji}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mt-8 space-y-4">
              <div className="flex flex-col gap-3">
                {journey && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      journey.toggle();
                    }}
                    className={cn(
                      "inline-flex h-[42px] w-full items-center justify-center gap-2 border-[2px] border-[#302630] px-4 type-meta-micro shadow-[3px_3px_0_#302630]",
                      journey.status === "on"
                        ? "bg-[#7654A8] text-[#F7F0E8]"
                        : journey.status === "paused"
                          ? "bg-[#E8A0B5] text-[#211C26]"
                          : "bg-[#EFE5DB] text-[#211C26]"
                    )}
                  >
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {journey.status === "on"
                        ? "PAUSE AUTO-SCROLL"
                        : journey.status === "paused"
                          ? "RESUME AUTO-SCROLL"
                          : "AUTO-SCROLL"}
                    </span>
                  </button>
                )}
                <AudioControl compact />
              </div>

              <a
                href="#contact"
                onClick={() => {
                  journey?.pause();
                  soundManager.play("wood-click");
                  setMenuOpen(false);
                }}
                className="kage-btn kage-btn-primary h-13 w-full gap-3 text-[0.9rem]"
              >
                <span>OPEN CORRESPONDENCE</span>
                <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <div className="flex items-center justify-between border-t border-[#211C26]/18 pt-4">
                <div className="flex items-center gap-2.5">
                  <JapaneseSeal
                    kanji={PORTFOLIO.kanji}
                    size="sm"
                    variant="vermilion"
                    className="h-7 w-7 text-sm shadow-[2px_2px_0_#211C26]"
                  />
                  <span className="type-meta-micro text-[#211C26]">
                    KAGE · {PORTFOLIO.fullName.toUpperCase()}
                  </span>
                </div>
                <span className="type-meta-micro text-[#564959] kage-tabular">
                  {PORTFOLIO.portfolioYear}
                </span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
