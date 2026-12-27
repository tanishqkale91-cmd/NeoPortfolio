"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { KAGE_EASE } from "@/lib/motion-config";

interface JapaneseEnvelopeProps {
  opening: boolean;
  onOpen: () => void;
  reduced: boolean;
}

/**
 * Physical-style folded Japanese correspondence envelope with diagonal flap
 * creases, washi grain, ink-brush flourishes, and a prominent clickable
 * vermilion hanko seal that performs a pressed stamp animation on click.
 */
export function JapaneseEnvelope({
  opening,
  onOpen,
  reduced,
}: JapaneseEnvelopeProps) {
  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0.92, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={
        reduced
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: -18,
              scale: 0.98,
              transition: { duration: 0.34, ease: KAGE_EASE.framerEditorial },
            }
      }
      className="relative overflow-hidden border-[2.5px] border-[#171512] bg-[#E6DAC4] shadow-[10px_10px_0_#171512]"
    >
      {/* Subtle organic washi grain & ink corner stain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.28]"
        style={{
          backgroundImage: "url('/images/textures/paper-grain.webp')",
          backgroundSize: "240px 240px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-8 h-[240px] w-[240px] opacity-[0.2]"
        style={{
          backgroundImage: "url('/images/textures/sumi-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 h-[240px] w-[240px] rotate-180 opacity-[0.22]"
        style={{
          backgroundImage: "url('/images/textures/vermilion-corner-wash.webp')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Envelope Top Header Band */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b-[2px] border-[#171512] bg-[#171512] px-5 py-3 text-[#F2E8D5] sm:px-7">
        <span className="truncate type-meta text-[#B99A62]">
          SEALED CORRESPONDENCE {"//"} LETTER 06
        </span>
        <span className="shrink-0 font-jp text-sm font-black text-[#C8322B]">
          封
        </span>
      </div>

      {/* Interactive Physical Folded Letter Surface */}
      <div className="relative z-10 flex min-h-[380px] flex-col items-center justify-center px-6 py-14 text-center sm:min-h-[430px] sm:px-10">
        {/* Envelope Diagonal Flap Geometry (crisp SVG lines) */}
        <motion.svg
          viewBox="0 0 800 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          animate={
            opening && !reduced
              ? { scaleY: 0.15, opacity: 0.35 }
              : { scaleY: 1, opacity: 1 }
          }
          transition={{ duration: 0.42, ease: KAGE_EASE.framerEditorial }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[160px] w-full origin-top sm:h-[195px]"
        >
          <path
            d="M0 0 L800 0 L400 185 Z"
            fill="#F2E8D5"
            fillOpacity="0.9"
            stroke="#171512"
            strokeWidth="2.5"
          />
          <path
            d="M12 6 L400 176 L788 6"
            fill="none"
            stroke="#B99A62"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.7"
          />
        </motion.svg>

        {/* Bottom envelope fold lines */}
        <svg
          viewBox="0 0 800 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] w-full opacity-35"
        >
          <path
            d="M0 220 L400 72 L800 220"
            fill="none"
            stroke="#171512"
            strokeWidth="1.5"
          />
        </svg>

        {/* Vertical Japanese recipient slip on left margin */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 border border-[#171512]/30 bg-[#F2E8D5]/85 px-2 py-3 sm:flex"
        >
          <span className="kage-vertical-text font-jp text-xs font-bold tracking-[0.26em] text-[#171512]">
            谷敷・影宛
          </span>
          <span className="h-[1px] w-3 bg-[#C8322B]" />
          <span className="font-mono text-[8px] font-bold text-[#524B42]">
            06
          </span>
        </div>

        {/* Pressed-seal resting maple accent */}
        <Image
          src="/images/hero/maple-leaf-single.webp"
          alt=""
          width={180}
          height={173}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-6 hidden h-auto w-12 rotate-[22deg] opacity-65 sm:block"
        />

        {/* Clickable Vermilion Wax / Hanko Seal */}
        <div className="relative z-20 flex flex-col items-center">
          <button
            type="button"
            onClick={onOpen}
            aria-expanded="false"
            aria-label="Break vermilion seal and open Tanishq Kale's correspondence letter"
            className="group relative flex flex-col items-center gap-5 focus-visible:outline-offset-8"
          >
            <motion.span
              whileHover={reduced ? undefined : { scale: 1.06, rotate: -2 }}
              whileTap={reduced ? undefined : { scale: 0.88, rotate: 2 }}
              animate={
                opening && !reduced
                  ? { scale: [1, 0.82, 1.12], opacity: [1, 1, 0] }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: opening ? 0.38 : 0.24 }}
              className="relative flex h-28 w-28 items-center justify-center border-[4px] border-[#171512] bg-[#C8322B] font-jp text-6xl font-black text-[#F2E8D5] shadow-[6px_6px_0_#171512] transition-colors group-hover:bg-[#8F2825] sm:h-32 sm:w-32 sm:text-7xl"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[6px] border-[1.5px] border-[#F2E8D5]/65"
              />
              文
            </motion.span>

            <div className="space-y-1.5">
              <p className="font-display text-3xl tracking-[0.09em] text-[#171512] sm:text-4xl">
                {opening ? "UNSEALING LETTER..." : "CLICK SEAL TO OPEN"}
              </p>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#8F2825]">
                TANISHQ KALE {"//"} EMAIL · GITHUB · LINKEDIN
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Brass-Gold Hairline Accent */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#171512]/25 bg-[#F2E8D5]/75 px-5 py-2.5 type-meta-micro text-[#524B42] sm:px-7">
        <span>WARM WASHI EDITION</span>
        <span className="font-jp text-xs font-bold text-[#8F2825]">
          手紙を開く
        </span>
      </div>
    </motion.div>
  );
}
