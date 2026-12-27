"use client";

export type KageSoundId =
  | "wooden-click"
  | "temple-bell"
  | "wind-chime"
  | "bamboo-chime"
  | "sword-swish"
  | "paper-unfold"
  | "curtain-open"
  | "section-transition";

export interface OptionalAudioAsset {
  id: KageSoundId;
  path: string;
  available: boolean;
}

/**
 * Expected optional MP3 asset slots under `public/audio/`.
 * All entries remain `available: false` until real recorded files are placed
 * in `public/audio/`, preventing broken 404 requests while using refined Web
 * Audio API interactive SFX synthesis as the active fallback.
 */
export const OPTIONAL_AUDIO_ASSETS: readonly OptionalAudioAsset[] = [
  { id: "wooden-click", path: "/audio/interactions/wooden-click.mp3", available: false },
  { id: "temple-bell", path: "/audio/interactions/temple-bell.mp3", available: false },
  { id: "wind-chime", path: "/audio/interactions/wind-chime.mp3", available: false },
  { id: "bamboo-chime", path: "/audio/interactions/bamboo-chime.mp3", available: false },
  { id: "sword-swish", path: "/audio/interactions/sword-swish.mp3", available: false },
  { id: "paper-unfold", path: "/audio/interactions/paper-unfold.mp3", available: false },
  { id: "curtain-open", path: "/audio/transitions/curtain-open.mp3", available: false },
  { id: "section-transition", path: "/audio/transitions/section-transition.mp3", available: false },
] as const;

export interface SoundState {
  enabled: boolean;
  volume: number;
  usingFallbackSynth: boolean;
}

const STORAGE_KEY = "kage-audio-pref";
const DEBOUNCE_MS = 120;

/**
 * Refined interactive Japanese sound system (NO background music or drone loop).
 * - Strictly OFF until the visitor enables sound explicitly.
 * - Persists user preference in localStorage while safely waiting for a gesture
 *   to unlock the Web Audio API context.
 * - Ducking / voice cap prevents overlapping effects.
 */
class KageSoundManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private bufferCache = new Map<string, AudioBuffer>();
  private lastPlayed = new Map<string, number>();
  private lastAnyPlayed = 0;
  private listeners = new Set<() => void>();
  private enabled = false;
  private volume = 0.35;

  constructor() {
    if (typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SoundState>;
        if (typeof parsed.volume === "number") {
          this.volume = Math.max(0, Math.min(1, parsed.volume));
        }
        // Keep AudioContext locked OFF on fresh page load until a user gesture.
        this.enabled = false;
      }
    } catch {
      // Ignore storage errors
    }
  }

  private persist(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ enabled: this.enabled, volume: this.volume })
      );
    } catch {
      // Ignore storage errors
    }
  }

  private emit(): void {
    this.listeners.forEach((fn) => fn());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getState(): SoundState {
    return {
      enabled: this.enabled,
      volume: this.volume,
      usingFallbackSynth: !OPTIONAL_AUDIO_ASSETS.some((a) => a.available),
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 1;
      this.sfxBus.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, seconds = 0.5): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  public setEnabled(next: boolean): void {
    if (this.enabled === next) return;
    this.enabled = next;
    this.persist();

    if (next) {
      const ctx = this.ensureContext();
      if (ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.04);
      }
      this.play("wind-chime", true);
    } else if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
    }
    this.emit();
  }

  public toggle(): void {
    this.setEnabled(!this.enabled);
  }

  public setVolume(next: number): void {
    const clamped = Math.max(0, Math.min(1, next));
    this.volume = clamped;
    this.persist();
    if (this.ctx && this.masterGain && this.enabled) {
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.04);
    }
    this.emit();
  }

  private async tryPlayAsset(id: KageSoundId, ctx: AudioContext): Promise<boolean> {
    const entry = OPTIONAL_AUDIO_ASSETS.find((a) => a.id === id);
    if (!entry || !entry.available || !this.sfxBus) return false;
    try {
      let buffer = this.bufferCache.get(entry.path);
      if (!buffer) {
        const res = await fetch(entry.path);
        if (!res.ok) return false;
        const arr = await res.arrayBuffer();
        buffer = await ctx.decodeAudioData(arr);
        this.bufferCache.set(entry.path, buffer);
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(this.sfxBus);
      src.start();
      return true;
    } catch {
      return false;
    }
  }

  public play(id: KageSoundId, force = false): void {
    if (!this.enabled || typeof window === "undefined" || document.hidden) {
      return;
    }

    const nowMs = performance.now();
    const prev = this.lastPlayed.get(id) ?? 0;
    const minCooldown = id === "wooden-click" ? 150 : DEBOUNCE_MS;
    if (!force && (nowMs - prev < minCooldown || nowMs - this.lastAnyPlayed < 75)) {
      return;
    }
    this.lastPlayed.set(id, nowMs);
    this.lastAnyPlayed = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;

    const entry = OPTIONAL_AUDIO_ASSETS.find((a) => a.id === id);
    if (entry?.available) {
      void this.tryPlayAsset(id, ctx).then((ok) => {
        if (!ok) this.synthesize(id, ctx);
      });
      return;
    }

    this.synthesize(id, ctx);
  }

  private synthesize(id: KageSoundId, ctx: AudioContext): void {
    if (!this.sfxBus) return;
    const t = ctx.currentTime;

    switch (id) {
      case "wooden-click": {
        // Subtle traditional hyoshigi / hinoki wood tap
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(920, t);
        osc.frequency.exponentialRampToValueAtTime(380, t + 0.036);
        filter.type = "bandpass";
        filter.frequency.value = 1100;
        filter.Q.value = 3.6;
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.18, t + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxBus);
        osc.start(t);
        osc.stop(t + 0.06);
        break;
      }

      case "temple-bell": {
        // Soft orin singing-bowl harmonics on loading / journey accent
        const partials = [
          { freq: 396, amp: 0.19, dur: 1.9 },
          { freq: 798, amp: 0.085, dur: 1.3 },
          { freq: 1196, amp: 0.045, dur: 0.9 },
        ];
        partials.forEach((p) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(p.freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(p.amp, t + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.001, t + p.dur);
          osc.connect(gain);
          gain.connect(this.sfxBus!);
          osc.start(t);
          osc.stop(t + p.dur + 0.03);
        });
        break;
      }

      case "wind-chime":
      case "bamboo-chime":
      case "section-transition": {
        // Delicate Japanese glass furin wind-chime harmonic shimmer
        const notes = id === "bamboo-chime" ? [587.33] : [1174.66, 1567.98];
        notes.forEach((freq, i) => {
          const start = t + i * 0.07;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.001, start);
          gain.gain.linearRampToValueAtTime(0.11 / (i + 1), start + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.72);
          osc.connect(gain);
          gain.connect(this.sfxBus!);
          osc.start(start);
          osc.stop(start + 0.75);
        });
        break;
      }

      case "sword-swish": {
        // Restrained metallic katana whisper
        const noise = ctx.createBufferSource();
        noise.buffer = this.createNoiseBuffer(ctx, 0.3);
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(900, t);
        filter.frequency.exponentialRampToValueAtTime(4800, t + 0.12);
        filter.frequency.exponentialRampToValueAtTime(1600, t + 0.25);
        filter.Q.value = 3.2;
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.001, t);
        nGain.gain.linearRampToValueAtTime(0.16, t + 0.04);
        nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.sfxBus);
        noise.start(t);
        noise.stop(t + 0.28);

        const ring = ctx.createOscillator();
        const rGain = ctx.createGain();
        ring.type = "sine";
        ring.frequency.setValueAtTime(2640, t + 0.025);
        ring.frequency.exponentialRampToValueAtTime(1920, t + 0.3);
        rGain.gain.setValueAtTime(0.001, t + 0.025);
        rGain.gain.linearRampToValueAtTime(0.032, t + 0.05);
        rGain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        ring.connect(rGain);
        rGain.connect(this.sfxBus);
        ring.start(t + 0.025);
        ring.stop(t + 0.34);
        break;
      }

      case "paper-unfold":
      case "curtain-open": {
        // Crisp washi-paper unfolding rustle (filtered high-mid noise bursts)
        const noise = ctx.createBufferSource();
        noise.buffer = this.createNoiseBuffer(ctx, 0.45);
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1850, t);
        filter.frequency.exponentialRampToValueAtTime(3200, t + 0.16);
        filter.frequency.exponentialRampToValueAtTime(1250, t + 0.36);
        filter.Q.value = 1.4;
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.001, t);
        nGain.gain.linearRampToValueAtTime(0.14, t + 0.05);
        nGain.gain.exponentialRampToValueAtTime(0.03, t + 0.18);
        nGain.gain.linearRampToValueAtTime(0.12, t + 0.24);
        nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.sfxBus);
        noise.start(t);
        noise.stop(t + 0.42);
        if (id === "curtain-open") this.synthesize("temple-bell", ctx);
        break;
      }
    }
  }
}

export const soundManager = new KageSoundManager();
