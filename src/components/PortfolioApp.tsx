"use client";

import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger, registerGsapPlugins } from "@/lib/animations";
import { PageTransitions } from "@/components/motion/PageTransitions";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { PageProgress } from "@/components/layout/PageProgress";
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

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  useEffect(() => {
    registerGsapPlugins();
    const refresh = () => ScrollTrigger.refresh();

    if (heroReady) {
      const t = window.setTimeout(refresh, 240);
      return () => window.clearTimeout(t);
    }

    if ("fonts" in document) {
      void document.fonts.ready.then(refresh);
    }
  }, [heroReady]);

  return (
    <PageTransitions>
      <SmoothScroll>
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
        <KageLoader
          onRevealStart={handleRevealStart}
          onComplete={handleLoaderComplete}
        />
        <Navbar visible={heroReady} />
        <PageProgress />

        <main id="main-content" className="relative z-10 flex-1 w-full">
          <HeroSection ready={heroReady} />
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
      </SmoothScroll>
    </PageTransitions>
  );
}
