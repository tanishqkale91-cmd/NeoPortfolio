"use client";

import { ArrowUp } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { JapaneseSeal } from "@/components/ui/JapaneseSeal";

export function Footer() {
  const {
    afterword,
    navChapters,
    socials,
    fullName,
    brand,
    kanji,
    portfolioYear,
  } = PORTFOLIO;

  return (
    <footer className="relative z-10 overflow-hidden border-t-[3px] border-[#211C26] bg-[#211C26] text-[#F7F0E8]">
      {/* Subtle vermilion ink accent wash in bottom-right corner of afterword */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 h-[280px] w-[280px] rotate-180 opacity-[0.14]"
        style={{
          backgroundImage: "url('/images/textures/vermilion-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F7F0E8]/18 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <JapaneseSeal
                kanji={kanji}
                size="md"
                variant="vermilion"
                className="shadow-[4px_4px_0_#E8A0B5]"
              />
              <span className="type-meta text-[#E8A0B5]">
                FINAL CHAPTER {"//"} THE AFTERWORD • 終
              </span>
            </div>
            <p className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5.2rem)] uppercase leading-[0.88] tracking-[-0.02em]">
              {brand} <span className="text-[#7654A8]">/</span>{" "}
              {fullName.toUpperCase()}
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="font-editorial text-[clamp(1.2rem,2.1vw,1.65rem)] font-medium leading-relaxed text-[#F7F0E8]">
              {afterword.tagline[0]}
              <br />
              <span className="text-[#E8A0B5]">{afterword.tagline[1]}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-10 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-8 gap-y-3 lg:col-span-7"
          >
            {navChapters.map((chapter) => (
              <a
                key={chapter.id}
                href={chapter.href}
                className="kage-ink-underline type-nav text-[#EFE5DB] transition-colors hover:text-[#F7F0E8]"
              >
                {chapter.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            {socials.map((item) =>
              item.url ? (
                <a
                  key={item.platform}
                  href={item.url}
                  target={item.platform === "email" ? undefined : "_blank"}
                  rel={
                    item.platform === "email" ? undefined : "noopener noreferrer"
                  }
                  className="border border-[#EFE5DB]/40 px-3 py-1.5 type-meta-micro text-[#EFE5DB] transition-colors hover:border-[#7654A8] hover:bg-[#7654A8] hover:text-[#F7F0E8]"
                >
                  {item.label}
                </a>
              ) : (
                <span
                  key={item.platform}
                  className="border border-[#9B8DA3]/30 px-3 py-1.5 type-meta-micro text-[#9B8DA3]"
                >
                  {item.label}
                </span>
              )
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F0E8]/18 pt-8">
          <p className="type-meta text-[#EFE5DB]/75 kage-tabular">
            © {portfolioYear} {afterword.copyrightName} — KAGE ({kanji})
          </p>

          <a
            href="#top"
            className="kage-btn inline-flex h-11 items-center gap-2 border-[#F7F0E8] bg-[#7654A8] px-5 type-button text-[#F7F0E8] shadow-[3px_3px_0_#E8A0B5] hover:bg-[#5B3D86]"
          >
            <span>RETURN TO TOP</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
