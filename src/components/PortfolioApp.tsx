"use client";

import { useCallback, useState } from "react";
import { PageTransitions } from "@/components/motion/PageTransitions";
import { Navbar } from "@/components/layout/Navbar";
import { JourneyControls } from "@/components/layout/JourneyControls";
import { PageProgress } from "@/components/layout/PageProgress";
import { useAutoJourney } from "@/hooks/useAutoJourney";
import { Footer } from "@/components/layout/Footer";
import { KageLoader } from "@/components/loader/KageLoader";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ArsenalSection } from "@/components/sections/ArsenalSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CodingActivity } from "@/components/sections/CodingActivity/CodingActivity";
import { JourneySection } from "@/components/sections/JourneySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PaperTexture } from "@/components/effects/PaperTexture";
import { GlobalLeafSystem } from "@/components/effects/GlobalLeafSystem";
import { FloatingPetals } from "@/components/effects/FloatingPetals";
import { MangaTransition } from "@/components/effects/MangaTransition";

export function PortfolioApp() {
  const [heroReady, setHeroReady] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const journey = useAutoJourney();

  const handleVideoReady = useCallback(() => {
    setVideoReady(true);
  }, []);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <PageTransitions>
      {/* Authoritative single curtain loader — rendered first at z-[9999] with
          solid inline crimson backing so frame 0 is always concealed. */}
      <KageLoader
        videoReady={videoReady}
        onRevealStart={handleRevealStart}
        onComplete={handleLoaderComplete}
      />

      {/* Concealed SSR-safe shell: stays mounted so fonts & hero poster/video
          initialize immediately behind the curtain with zero flash or focus leak. */}
      <div
        data-kage-shell
        data-revealed={heroReady ? "true" : "false"}
        aria-hidden={!heroReady}
        style={
          !heroReady
            ? { opacity: 0, visibility: "hidden", pointerEvents: "none" }
            : undefined
        }
        className={
          heroReady
            ? "contents opacity-100"
            : "pointer-events-none invisible select-none opacity-0"
        }
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:border-[2px] focus:border-[#171512] focus:bg-[#C8322B] focus:px-4 focus:py-2 focus:type-meta focus:text-[#F2E8D5]"
        >
          Skip to main content
        </a>

        {/* Global base washi paper surface & ambient sumi-e corner depth */}
        <PaperTexture />

        {/* Persistent multi-depth falling autumn maple leaf & sakura petal environment */}
        <GlobalLeafSystem active={heroReady} />
        <FloatingPetals />

        <CustomCursor />
        <Navbar visible={heroReady} journey={journey} />
        <JourneyControls journey={journey} />
        <PageProgress />

        <main id="main-content" className="relative z-10 flex-1 w-full">
          <HeroSection ready={heroReady} onVideoReady={handleVideoReady} />
          <MangaTransition
            label="CHAPTER 02 // THE PHILOSOPHY"
            kanji="志"
            showAccumulatedLeaves
            leafSide="right"
          />
          <AboutSection />
          <MangaTransition
            label="CHAPTER 03 // THE ARSENAL"
            kanji="具"
            showAccumulatedLeaves
            leafSide="left"
          />
          <ArsenalSection />
          <MangaTransition label="CHAPTER 04 // THE FORGE" kanji="鍛" />
          <ProjectsSection />
          <MangaTransition
            label="CHAPTER 05 // KEIKO · 稽古"
            kanji="稽"
            showAccumulatedLeaves
            leafSide="left"
          />
          <CodingActivity />
          <MangaTransition
            label="CHAPTER 06 // THE JOURNEY"
            kanji="道"
            showAccumulatedLeaves
            leafSide="right"
          />
          <JourneySection />
          <MangaTransition label="CHAPTER 07 // THE FINAL LETTER" kanji="文" />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </PageTransitions>
  );
}
