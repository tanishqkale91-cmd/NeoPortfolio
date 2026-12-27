"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { JapaneseSeal } from "@/components/ui/JapaneseSeal";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { KAGE_EASE } from "@/lib/motion-config";
import { cn } from "@/lib/utils";

export function Navbar({ visible = true }: { visible?: boolean }) {
  const { activeChapter, scrollY } = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = scrollY > 36;

  // Simplified nav: KAGE logo + About + Arsenal + Projects + Experience + 1 Contact CTA
  const primaryChapters = PORTFOLIO.navChapters.filter(
    (chapter) => chapter.id !== "contact"
  );
  const contactActive = activeChapter === "contact";

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
      transition={{
        duration: 0.55,
        delay: visible ? 0.35 : 0,
        ease: KAGE_EASE.framerEditorial,
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-[70] h-[64px] transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-b border-[#171512]/25 bg-[#F2E8D5] shadow-[0_3px_18px_rgba(23,23,19,0.06)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {/* Ultra-subtle washi texture overlay inside navbar when scrolled */}
      {scrolled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.18]"
          style={{
            backgroundImage: "url('/images/textures/paper-grain.webp')",
            backgroundSize: "220px 220px",
          }}
        />
      )}

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1520px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Clean compact KAGE logo */}
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-offset-4"
          aria-label="KAGE Home"
        >
          <JapaneseSeal
            kanji={PORTFOLIO.kanji}
            size="sm"
            variant="vermilion"
            className="h-8 w-8 text-base shadow-[2px_2px_0_#171512]"
          />
          <span className="font-display text-[1.9rem] leading-none tracking-[0.06em] text-[#171512]">
            {PORTFOLIO.brand}
          </span>
        </a>

        {/* Clean uncluttered desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 lg:flex"
        >
          {primaryChapters.map((chapter) => {
            const isActive = activeChapter === chapter.id;
            return (
              <a
                key={chapter.id}
                href={chapter.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "kage-ink-underline relative py-1 type-nav transition-colors duration-200",
                  isActive
                    ? "text-[#8F2825]"
                    : "text-[#171512]/82 hover:text-[#171512]"
                )}
              >
                <span>{chapter.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ duration: 0.34, ease: KAGE_EASE.framerEditorial }}
                    className="absolute inset-x-0 -bottom-[4px] h-[2px] bg-[#C8322B]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Single Contact CTA + accessible mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            aria-current={contactActive ? "location" : undefined}
            className={cn(
              "kage-btn hidden h-[40px] px-5 type-button text-[1.08rem] shadow-[3px_3px_0_#171512] md:inline-flex",
              contactActive ? "kage-btn-ink" : "kage-btn-primary"
            )}
          >
            <span>CONTACT</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.3]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-chapter-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-[42px] w-[42px] items-center justify-center border-[2px] border-[#171512] bg-[#F2E8D5] text-[#171512] shadow-[3px_3px_0_#171512] transition-colors hover:bg-[#E6DAC4] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full accessible mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-chapter-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.3, ease: KAGE_EASE.framerEditorial }}
            className="fixed inset-x-0 bottom-0 top-[64px] z-[69] flex flex-col justify-between overflow-y-auto border-t-[2px] border-[#171512] bg-[#F2E8D5] px-6 py-8 lg:hidden"
          >
            <div className="divide-y divide-[#171512]/18 border-y border-[#171512]/25">
              {PORTFOLIO.navChapters.map((chapter) => {
                const isActive = activeChapter === chapter.id;
                return (
                  <a
                    key={chapter.id}
                    href={chapter.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex min-h-[64px] items-center justify-between py-4 transition-colors",
                      isActive ? "text-[#C8322B]" : "text-[#171512]"
                    )}
                  >
                    <span className="font-display text-4xl tracking-[0.06em]">
                      {chapter.label}
                    </span>
                    <span className="font-jp text-2xl font-black text-[#8F2825]">
                      {chapter.kanji}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="mt-8 space-y-4">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="kage-btn kage-btn-primary h-14 w-full text-2xl"
              >
                <span>OPEN LETTER</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <p className="text-center font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#524B42]">
                KAGE (影) · TANISHQ KALE
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
