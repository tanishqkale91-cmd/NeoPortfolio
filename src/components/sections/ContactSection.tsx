"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { BrushStroke } from "@/components/ui/BrushStroke";
import { FabricSway } from "@/components/effects/FabricSway";
import { JapaneseEnvelope } from "@/components/contact/JapaneseEnvelope";
import { ContactLetter } from "@/components/contact/ContactLetter";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { KAGE_EASE } from "@/lib/motion-config";

export function ContactSection() {
  const { contact } = PORTFOLIO;
  const reduced = useReducedMotion();
  const [letterState, setLetterState] = useState<"closed" | "opening" | "open">(
    "closed"
  );

  const handleOpenLetter = () => {
    if (letterState !== "closed") return;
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
      ariaLabel="Chapter 06 — The Final Letter"
      inkVariant="contact"
      ambientPreset="closing"
      className="bg-transparent py-20 md:py-28 lg:py-32"
    >
      {/* Subtle swaying traditional Japanese fabric banner on desktop margin */}
      <FabricSway
        kanji="最終章・文"
        sublabel="CH.06"
        tone="vermilion"
        className="absolute right-8 top-12 z-10"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <EditorialHeading
          chapterIndex={contact.chapterIndex}
          chapterName="THE FINAL LETTER"
          kanji={contact.kanji}
          lines={contact.headline}
          subtitle={contact.subtitle}
        />

        {/* Single animated vermilion ink-brush line beneath the contact heading */}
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
          {/* Interactive Physical Japanese Correspondence Experience */}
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

          {/* Right Availability & Direct Quick-Access Summary */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="border-t-[2px] border-[#171512] pt-6">
              <div className="flex items-center gap-2.5 type-meta text-[#171512]">
                <span
                  aria-hidden="true"
                  className="kage-pulse-dot h-2.5 w-2.5 rounded-full bg-[#C8322B]"
                />
                <span>{PORTFOLIO.availabilityLabel}</span>
              </div>
              <p className="mt-4 type-editorial-quote text-[#171512]">
                {contact.availabilityNote}
              </p>
              <p className="mt-3 type-meta text-[#524B42] kage-tabular">
                {PORTFOLIO.locationLabel} · {PORTFOLIO.coordinatesLabel}
              </p>
            </div>

            <div>
              <p className="mb-3 type-meta text-[#524B42]">
                VERIFIED PROFILES {"//"} QUICK ACCESS
              </p>
              <ContactLinks compact stagger={false} />
            </div>

            <div className="border-l-[2px] border-[#B99A62] pl-4">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#524B42]">
                DIRECT EMAIL
              </p>
              <a
                href="mailto:tanishqkale91@gmail.com"
                className="mt-1 inline-block font-body text-sm font-semibold text-[#171512] underline decoration-[#C8322B] underline-offset-4 transition-colors hover:text-[#C8322B]"
              >
                tanishqkale91@gmail.com
              </a>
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
