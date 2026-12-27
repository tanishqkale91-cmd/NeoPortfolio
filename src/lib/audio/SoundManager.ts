"use client";

export type KageSoundId =
  | "wooden-click"
  | "temple-bell"
  | "bamboo-chime"
  | "sword-swish"
  | "curtain-open"
  | "section-transition";

export interface OptionalAudioAsset {
  id: KageSoundId | "japanese-wind" | "temple-atmosphere";
  path: string;
  available: boolean;
}

/**
 * Expected optional MP3 asset slots under `public/audio/`.
 * All entries remain `available: false` until real recorded files are placed
 * in `public/audio/`, preventing broken 404 requests while using clean Web
 * Audio API procedural Japanese tonal synthesis as the active fallback.
 */
export const OPTIONAL_AUDIO_ASSETS: readonly OptionalAudioAsset[] = [
  { id: "japanese-wind", path: "/audio/ambience/japanese-wind.mp3", available: false },
  { id: "temple-atmosphere", path: "/audio/ambience/temple-atmosphere.mp3", available: false },
  { id: "wooden-click", path: "/audio/interactions/wooden-click.mp3", available: false },
  { id: "temple-bell", path: "/audio/interactions/temple-bell.mp3", available: false },
  { id: "bamboo-chime", path: "/audio/interactions/bamboo-chime.mp3", available: false },
  { id: "sword-swish", path: "/audio/interactions/sword-swish.mp3", available: false },
  { id: "curtain-open", path: "/audio/transitions/curtain-open.mp3", available: false },
  { id: "section-transition", path: "/audio/transitions/section-transition.mp3", available: false },
] as const;

export interface SoundState {
  enabled: boolean;
  volume: number;
  usingFallbackSynth: boolean;
}

const STORAGE_KEY = "kage-audio-pref";
const DEBOUNCE_MS = 95;

class KageSoundManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambienceGain: GainNode | null = null;
  private ambienceSource: AudioBufferSourceNode | null = null;
  private bufferCache = new Map<string, AudioBuffer>();
  private lastPlayed = new Map<string, number>();
  private listeners = new Set<() => void>();
  private visibilityBound = false;
  private enabled = false;
  private volume = 0.45;

  constructor() {
    if (typeof window === "undefined") return;
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SoundState>;
        if (typeof parsed.volume === "number") {
          this.volume = Math.max(0, Math.min(1, parsed.volume));
        }
        // Keep audio OFF until user interaction unlocks AudioContext cleanly.
        if (parsed.enabled === true) {
          this.enabled = false;
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }

  private persist(): void {
    if (typeof window === "undefined") return;
    try {
      window.sessionStorage.setItem(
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

  private bindVisibility(): void {
    if (this.visibilityBound || typeof document === "undefined") return;
    this.visibilityBound = true;
    document.addEventListener("visibilitychange", () => {
      if (!this.ctx || !this.ambienceGain) return;
      const now = this.ctx.currentTime;
      if (document.hidden || !this.enabled) {
        this.ambienceGain.gain.cancelScheduledValues(now);
        this.ambienceGain.gain.setTargetAtTime(0, now, 0.08);
      } else {
        this.ambienceGain.gain.cancelScheduledValues(now);
        this.ambienceGain.gain.setTargetAtTime(0.055 * this.volume, now, 0.25);
      }
    });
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
      this.masterGain.connect(this.ctx.destination);
      this.bindVisibility();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      // Soft brown-pink curve resembling distant wind rather than harsh static
      data[i] = (lastOut + 0.025 * white) / 1.025;
      lastOut = data[i];
      data[i] *= 2.4;
    }
    return buf;
  }

  private startAmbience(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.ambienceSource || document.hidden) {
      return;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer(ctx, 4);
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 340;
    filter.Q.value = 1.6;

    // Gentle LFO swaying wind frequency
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 120;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.setTargetAtTime(0.055, ctx.currentTime, 0.85);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();

    this.ambienceSource = noise;
    this.ambienceGain = gain;
  }

  private stopAmbience(): void {
    if (this.ambienceSource && this.ctx && this.ambienceGain) {
      const now = this.ctx.currentTime;
      this.ambienceGain.gain.cancelScheduledValues(now);
      this.ambienceGain.gain.setTargetAtTime(0, now, 0.06);
      const src = this.ambienceSource;
      this.ambienceSource = null;
      this.ambienceGain = null;
      window.setTimeout(() => {
        try {
          src.stop();
          src.disconnect();
        } catch {
          // Already stopped
        }
      }, 220);
    }
  }

  public setEnabled(next: boolean): void {
    if (this.enabled === next) return;
    this.enabled = next;
    this.persist();

    if (next) {
      const ctx = this.ensureContext();
      if (ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.05);
      }
      this.startAmbience();
      this.play("bamboo-chime");
    } else {
      this.stopAmbience();
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
      }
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
    if (!entry || !entry.available || !this.masterGain) return false;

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
      src.connect(this.masterGain);
      src.start();
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Plays a restrained Japanese-inspired sound effect strictly when the user
   * has explicitly enabled sound and the tab is visible.
   */
  public play(id: KageSoundId): void {
    if (!this.enabled || typeof window === "undefined" || document.hidden) {
      return;
    }

    const nowMs = performance.now();
    const prev = this.lastPlayed.get(id) ?? 0;
    if (nowMs - prev < DEBOUNCE_MS) return;
    this.lastPlayed.set(id, nowMs);

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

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
    if (!this.masterGain) return;
    const t = ctx.currentTime;

    switch (id) {
      case "wooden-click": {
        // Warm hyoshigi / wooden clack transient
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(980, t);
        osc.frequency.exponentialRampToValueAtTime(420, t + 0.045);
        filter.type = "bandpass";
        filter.frequency.value = 1150;
        filter.Q.value = 3.2;
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.28, t + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.07);
        break;
      }

      case "temple-bell": {
        // Soft inharmonic orin singing-bowl harmonics
        const partials = [
          { freq: 392, amp: 0.22, dur: 2.1 },
          { freq: 794, amp: 0.1, dur: 1.5 },
          { freq: 1188, amp: 0.06, dur: 1.0 },
        ];
        partials.forEach((p) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(p.freq, t);
          gain.gain.setValueAtTime(0.001, t);
          gain.gain.linearRampToValueAtTime(p.amp, t + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, t + p.dur);
          osc.connect(gain);
          gain.connect(this.masterGain!);
          osc.start(t);
          osc.stop(t + p.dur + 0.04);
        });
        break;
      }

      case "bamboo-chime": {
        // Delicate pentatonic bamboo note (D5)
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, t);
        osc.frequency.exponentialRampToValueAtTime(578, t + 0.42);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.2, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.58);
        break;
      }

      case "sword-swish": {
        // Restrained metallic shing + filtered air sweep
        const noise = ctx.createBufferSource();
        noise.buffer = this.createNoiseBuffer(ctx, 0.35);
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(600, t);
        filter.frequency.exponentialRampToValueAtTime(4200, t + 0.14);
        filter.frequency.exponentialRampToValueAtTime(1400, t + 0.28);
        filter.Q.value = 2.6;
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.001, t);
        nGain.gain.linearRampToValueAtTime(0.24, t + 0.05);
        nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.masterGain);
        noise.start(t);
        noise.stop(t + 0.32);

        const ring = ctx.createOscillator();
        const rGain = ctx.createGain();
        ring.type = "triangle";
        ring.frequency.setValueAtTime(2480, t + 0.03);
        ring.frequency.exponentialRampToValueAtTime(1820, t + 0.34);
        rGain.gain.setValueAtTime(0.001, t + 0.03);
        rGain.gain.linearRampToValueAtTime(0.045, t + 0.06);
        rGain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
        ring.connect(rGain);
        rGain.connect(this.masterGain);
        ring.start(t + 0.03);
        ring.stop(t + 0.38);
        break;
      }

      case "curtain-open": {
        // Low cloth glide + soft harmonic bell
        const noise = ctx.createBufferSource();
        noise.buffer = this.createNoiseBuffer(ctx, 0.9);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(520, t);
        filter.frequency.exponentialRampToValueAtTime(180, t + 0.78);
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.001, t);
        nGain.gain.linearRampToValueAtTime(0.2, t + 0.14);
        nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.82);
        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.masterGain);
        noise.start(t);
        noise.stop(t + 0.85);
        this.synthesize("temple-bell", ctx);
        break;
      }

      case "section-transition": {
        // Soft brush breeze + gentle pentatonic fifth
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.11, t + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.48);
        break;
      }
    }
  }
}

export const soundManager = new KageSoundManager();
