"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { FabricSway } from "@/components/effects/FabricSway";
import { JapaneseEnvelope } from "@/components/contact/JapaneseEnvelope";
import { ContactLetter } from "@/components/contact/ContactLetter";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { soundManager } from "@/lib/audio/SoundManager";
import { KAGE_EASE } from "@/lib/motion-config";

export function ContactSection() {
  const { contact } = PORTFOLIO;
  const reduced = useReducedMotion();
  const [letterState, setLetterState] = useState<"closed" | "opening" | "open">(
    "closed"
  );

  const handleOpenLetter = () => {
    if (letterState !== "closed") return;
    soundManager.play("wooden-click");
    soundManager.play("section-transition");
    if (reduced) {
      setLetterState("open");
      return;
    }
    setLetterState("opening");
    window.setTimeout(() => {
      setLetterState("open");
    }, 340);
  };

  const handleFoldLetter = () => {
    setLetterState("closed");
  };

  const isOpen = letterState === "open";

  return (
    <SectionWrapper
      id="contact"
      ariaLabel="Chapter 07 — The Final Letter"
      inkVariant="contact"
      ambientPreset="closing"
      className="bg-transparent py-20 md:py-28 lg:py-32"
    >
      {/* Subtle swaying traditional Japanese fabric banner on desktop margin */}
      <FabricSway
        kanji="最終章・文"
        sublabel="CH.07"
        tone="vermilion"
        className="absolute right-8 top-12 z-10"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EditorialHeading
            chapterIndex={contact.chapterIndex}
            chapterName="THE FINAL LETTER · 書簡"
            kanji={contact.kanji}
            lines={contact.headline}
            subtitle={contact.subtitle}
          />
          <ParallaxLayer
            speed={14}
            className="hidden shrink-0 flex-col items-end pb-2 lg:flex"
          >
            <span className="type-kanji-annotation mb-1 text-[#8F2825]">
              手紙を書く
            </span>
            <span
              aria-hidden="true"
              className="select-none font-display text-[7.6rem] leading-[0.78] tracking-[-0.02em] text-[#A89B87]/34 kage-tabular"
            >
              07
            </span>
          </ParallaxLayer>
        </div>

        {/* Animated vermilion ink-brush line beneath the contact heading */}
        <svg
          viewBox="0 0 800 18"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="my-10 h-4 w-full overflow-visible md:my-12"
        >
          <motion.path
            d="M2 10C140 4 280 13 440 8C590 3 700 12 798 7"
            stroke="#C8322B"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.35 }}
            animate={{ pathLength: isOpen ? 1 : 0.35 }}
            transition={{ duration: 0.72, ease: KAGE_EASE.framerEditorial }}
          />
          <path
            d="M640 13C700 11 752 14 794 11"
            stroke="#171512"
            strokeWidth="1.5"
            strokeLinecap="square"
            opacity={isOpen ? 0.9 : 0.35}
          />
        </svg>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Physical Japanese Correspondence Desk */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isOpen ? (
                <JapaneseEnvelope
                  key="envelope"
                  opening={letterState === "opening"}
                  onOpen={handleOpenLetter}
                  reduced={reduced}
                />
              ) : (
                <ContactLetter
                  key="letter"
                  onFold={handleFoldLetter}
                  reduced={reduced}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Right Availability & Direct Quick-Access Dossier */}
          <div className="flex flex-col justify-between gap-9 lg:col-span-5">
            <div className="border-[2px] border-[#171512] bg-[#F2E8D5]/92 p-6 shadow-[6px_6px_0_#171512]">
              <div className="flex items-center justify-between gap-3 border-b border-[#171512]/20 pb-3.5">
                <div className="flex items-center gap-2.5 type-meta text-[#171512]">
                  <span
                    aria-hidden="true"
                    className="kage-pulse-dot h-2.5 w-2.5 rounded-full bg-[#C8322B]"
                  />
                  <span>{PORTFOLIO.availabilityLabel}</span>
                </div>
                <span className="font-jp text-lg font-black text-[#C8322B]">
                  縁
                </span>
              </div>
              <p className="mt-4 type-editorial-quote text-[#171512]">
                {contact.availabilityNote}
              </p>
              <p className="mt-3 type-meta-micro text-[#524B42] kage-tabular">
                {PORTFOLIO.locationLabel} · {PORTFOLIO.coordinatesLabel}
              </p>
            </div>

            <div>
              <p className="mb-3 flex items-center gap-2 type-meta text-[#524B42]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-5 bg-[#C8322B]"
                />
                <span>VERIFIED PROFILES {"//"} QUICK ACCESS</span>
              </p>
              <ContactLinks compact stagger={false} />
            </div>

            <div className="flex items-center gap-4 border-[2px] border-[#171512] bg-[#E6DAC4]/85 px-5 py-4 shadow-[4px_4px_0_#B99A62]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-[1.5px] border-[#171512] bg-[#F2E8D5] text-[#C8322B]">
                <Mail className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="type-meta-micro text-[#524B42]">DIRECT EMAIL</p>
                <a
                  href="mailto:tanishqkale91@gmail.com"
                  className="mt-0.5 block truncate type-data-inline font-semibold text-[#171512] underline decoration-[#C8322B] underline-offset-4 transition-colors hover:text-[#C8322B]"
                >
                  tanishqkale91@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expressive ink-brush edge transition into the dark Afterword footer */}
      <div className="relative z-10 mx-auto mt-20 max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <BrushStroke variant="divider" color="#C8322B" strokeWidth={5} />
      </div>
    </SectionWrapper>
  );
}
