"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { soundManager, type SoundState } from "@/lib/audio/SoundManager";
import { cn } from "@/lib/utils";

interface AudioControlProps {
  compact?: boolean;
}

/**
 * Discreet Neo-Brutalist sound toggle + session volume control.
 * Sound is strictly OFF by default until the visitor explicitly clicks.
 */
export function AudioControl({ compact = false }: AudioControlProps) {
  const [state, setState] = useState<SoundState>(() => soundManager.getState());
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

  const handleToggle = () => {
    const next = !state.enabled;
    soundManager.setEnabled(next);
    setOpen(next);
  };

  return (
    <div ref={wrapRef} className="relative flex items-center">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={state.enabled}
        aria-label={state.enabled ? "Mute portfolio sound" : "Enable Japanese ambient sound"}
        title={state.enabled ? "Sound ON — click to mute" : "Sound OFF — click to enable"}
        className={cn(
          "inline-flex items-center justify-center border-[2px] border-[#211C26] shadow-[2.5px_2.5px_0_#211C26] transition-[transform,background-color,color,box-shadow] active:translate-x-[1.5px] active:translate-y-[1.5px] active:shadow-[1px_1px_0_#211C26]",
          compact ? "h-[38px] gap-2 px-3 type-meta-micro" : "h-[38px] w-[38px]",
          state.enabled
            ? "bg-[#211C26] text-[#E8A0B5] hover:bg-[#7654A8] hover:text-[#F7F0E8]"
            : "bg-[#F7F0E8] text-[#211C26] hover:bg-[#EFE5DB]"
        )}
      >
        {state.enabled ? (
          <Volume2 className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
        )}
        {compact && <span>{state.enabled ? "SOUND ON" : "SOUND OFF"}</span>}
      </button>

      {state.enabled && !compact && open && (
        <div
          role="dialog"
          aria-label="Sound volume controls"
          className="absolute right-0 top-[calc(100%+10px)] z-[90] w-56 border-[2px] border-[#211C26] bg-[#F7F0E8] p-3.5 shadow-[5px_5px_0_#211C26]"
        >
          <div className="flex items-center justify-between type-meta-micro text-[#211C26]">
            <span>SOUND SFX · 音</span>
            <span className="kage-tabular text-[#5B3D86]">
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
            className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none bg-[#E2D6DC] accent-[#7654A8]"
          />
          {state.usingFallbackSynth && (
            <p className="mt-2 font-body text-[11px] leading-snug text-[#564959]">
              Interactive synthesized chimes &amp; wood taps (no music loop).
            </p>
          )}
        </div>
      )}
    </div>
  );
}
