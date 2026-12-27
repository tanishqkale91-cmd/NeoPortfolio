"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { soundManager, type AudioState } from "@/lib/audio/SoundManager";
import { cn } from "@/lib/utils";

interface AudioControlProps {
  compact?: boolean;
}

/**
 * Compact Cherry Blossom / Deep Violet Neo-Brutalist audio controller.
 * Separate controls for Traditional Japanese Music (koto + shakuhachi) and
 * subtle interaction sound effects, plus smooth volume slider.
 */
export function AudioControl({ compact = false }: AudioControlProps) {
  const [state, setState] = useState<AudioState>(() => soundManager.getState());
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return soundManager.subscribe(() => setState(soundManager.getState()));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const anyOn = state.musicEnabled || state.sfxEnabled;

  if (compact) {
    return (
      <div className="flex w-full flex-col gap-2.5 border-[2px] border-[#302630] bg-[#EFE5DB] p-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => soundManager.setMusicEnabled(!state.musicEnabled)}
            aria-pressed={state.musicEnabled}
            className={cn(
              "inline-flex h-9 flex-1 items-center justify-center gap-1.5 border border-[#302630] px-2.5 type-meta-micro transition-colors",
              state.musicEnabled
                ? "bg-[#7654A8] text-[#F7F0E8]"
                : "bg-[#F7F0E8] text-[#211C26]"
            )}
          >
            <Music className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{state.musicEnabled ? "MUSIC ON" : "MUSIC OFF"}</span>
          </button>
          <button
            type="button"
            onClick={() => soundManager.setSfxEnabled(!state.sfxEnabled)}
            aria-pressed={state.sfxEnabled}
            className={cn(
              "inline-flex h-9 flex-1 items-center justify-center gap-1.5 border border-[#302630] px-2.5 type-meta-micro transition-colors",
              state.sfxEnabled
                ? "bg-[#E8A0B5] text-[#211C26]"
                : "bg-[#F7F0E8] text-[#211C26]"
            )}
          >
            {state.sfxEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{state.sfxEnabled ? "SFX ON" : "SFX OFF"}</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <span className="type-meta-micro text-[#564959]">VOL</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(state.volume * 100)}
            onChange={(e) => soundManager.setVolume(Number(e.target.value) / 100)}
            aria-label="Audio volume"
            className="h-1.5 flex-1 cursor-pointer appearance-none bg-[#E2D6DC] accent-[#7654A8]"
          />
          <span className="type-meta-micro text-[#5B3D86] kage-tabular">
            {Math.round(state.volume * 100)}%
          </span>
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="relative flex items-center">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={anyOn ? "Open audio controls (sound active)" : "Open Japanese music and sound controls"}
        title="Japanese Music & Sound"
        className={cn(
          "inline-flex h-[38px] w-[38px] items-center justify-center border-[2px] border-[#302630] shadow-[2.5px_2.5px_0_#302630] transition-[transform,background-color,color,box-shadow] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-[1px_1px_0_#302630]",
          anyOn
            ? "bg-[#211C26] text-[#E8A0B5] hover:bg-[#7654A8] hover:text-[#F7F0E8]"
            : "bg-[#F7F0E8] text-[#211C26] hover:bg-[#EFE5DB]"
        )}
      >
        {anyOn ? (
          <Music className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Japanese audio controls"
          className="absolute right-0 top-[calc(100%+10px)] z-[90] w-64 border-[2px] border-[#302630] bg-[#F7F0E8] p-4 shadow-[5px_5px_0_#302630]"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[#302630]/18 pb-2">
            <span className="type-meta-micro text-[#211C26]">
              GARDEN AUDIO · 音
            </span>
            <span className="font-jp text-xs font-bold text-[#7654A8]">琴</span>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => soundManager.setMusicEnabled(!state.musicEnabled)}
              aria-pressed={state.musicEnabled}
              className={cn(
                "flex h-9 w-full items-center justify-between border border-[#302630] px-3 type-meta-micro transition-colors",
                state.musicEnabled
                  ? "bg-[#7654A8] text-[#F7F0E8]"
                  : "bg-[#EFE5DB] text-[#211C26] hover:bg-[#E8A0B5]/55"
              )}
            >
              <span>KOTO &amp; SHAKUHACHI</span>
              <span>{state.musicEnabled ? "ON" : "OFF"}</span>
            </button>

            <button
              type="button"
              onClick={() => soundManager.setSfxEnabled(!state.sfxEnabled)}
              aria-pressed={state.sfxEnabled}
              className={cn(
                "flex h-9 w-full items-center justify-between border border-[#302630] px-3 type-meta-micro transition-colors",
                state.sfxEnabled
                  ? "bg-[#E8A0B5] text-[#211C26]"
                  : "bg-[#EFE5DB] text-[#211C26] hover:bg-[#C8B5E2]/55"
              )}
            >
              <span>INTERACTION SFX</span>
              <span>{state.sfxEnabled ? "ON" : "OFF"}</span>
            </button>
          </div>

          <div className="mt-3.5 border-t border-[#302630]/18 pt-3">
            <div className="flex items-center justify-between type-meta-micro text-[#564959]">
              <span>VOLUME</span>
              <span className="text-[#5B3D86] kage-tabular">
                {Math.round(state.volume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(state.volume * 100)}
              onChange={(e) => soundManager.setVolume(Number(e.target.value) / 100)}
              aria-label="Audio volume"
              className="mt-2 h-1.5 w-full cursor-pointer appearance-none bg-[#E2D6DC] accent-[#7654A8]"
            />
            <p className="mt-2 font-body text-[10.5px] leading-snug text-[#564959]">
              Original synthesized koto &amp; bamboo flute arrangement (64s seamless loop).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
