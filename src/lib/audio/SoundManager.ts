"use client";

export type KageSoundId =
  | "temple-bell"
  | "wood-click"
  | "shamisen-pluck"
  | "paper-unfold"
  | "koto-note";

export interface AudioState {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  volume: number;
  musicPlaying: boolean;
}

const MUSIC_SRC = "/audio/music/kage-garden.mp3";
const SFX_SRCS: Record<KageSoundId, string> = {
  "temple-bell": "/audio/sfx/temple-bell.mp3",
  "wood-click": "/audio/sfx/wood-click.mp3",
  "shamisen-pluck": "/audio/sfx/shamisen-pluck.mp3",
  "paper-unfold": "/audio/sfx/paper-unfold.mp3",
  "koto-note": "/audio/sfx/koto-note.mp3",
};

const STORAGE_KEY = "kage-audio-pref-v2";
const COOLDOWN_MS: Record<KageSoundId, number> = {
  "temple-bell": 800,
  "wood-click": 110,
  "shamisen-pluck": 180,
  "paper-unfold": 350,
  "koto-note": 250,
};

/**
 * Authoritative traditional Japanese audio controller.
 * - Plays original rendered koto + shakuhachi seamless loop (`kage-garden.mp3`)
 *   through ONE persistent HTMLAudioElement with smooth fade-in / fade-out.
 * - Plays acoustic-modeled MP3 SFX with zero oscillator beeps and zero overlap.
 * - Respects browser autoplay policies: audio starts only after explicit user gesture.
 */
class KageSoundManager {
  private musicEl: HTMLAudioElement | null = null;
  private sfxPool = new Map<KageSoundId, HTMLAudioElement>();
  private lastPlayed = new Map<KageSoundId, number>();
  private listeners = new Set<() => void>();
  private fadeRaf: number | null = null;
  private visibilityBound = false;
  private bellPlayedThisLoad = false;

  private musicEnabled = false;
  private sfxEnabled = false;
  private volume = 0.42;
  private musicPlaying = false;

  constructor() {
    if (typeof window === "undefined") return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AudioState>;
        if (typeof parsed.volume === "number") {
          this.volume = Math.max(0, Math.min(1, parsed.volume));
        }
        // Keep playback strictly OFF until user gesture unlocks autoplay.
        // Saved volume is restored immediately.
        this.musicEnabled = false;
        this.sfxEnabled = false;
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
        JSON.stringify({
          musicEnabled: this.musicEnabled,
          sfxEnabled: this.sfxEnabled,
          volume: this.volume,
        })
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

  public getState(): AudioState {
    return {
      musicEnabled: this.musicEnabled,
      sfxEnabled: this.sfxEnabled,
      volume: this.volume,
      musicPlaying: this.musicPlaying,
    };
  }

  private bindVisibility(): void {
    if (this.visibilityBound || typeof document === "undefined") return;
    this.visibilityBound = true;
    document.addEventListener("visibilitychange", () => {
      if (!this.musicEl || !this.musicEnabled) return;
      if (document.hidden) {
        this.fadeMusicTo(0, 320, () => {
          this.musicEl?.pause();
          this.musicPlaying = false;
          this.emit();
        });
      } else {
        void this.startMusicElement();
      }
    });
  }

  private ensureMusicEl(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.musicEl) {
      const el = new Audio(MUSIC_SRC);
      el.loop = true;
      el.preload = "none";
      el.volume = 0;
      this.musicEl = el;
      this.bindVisibility();
    }
    return this.musicEl;
  }

  private fadeMusicTo(target: number, durationMs: number, onDone?: () => void): void {
    const el = this.musicEl;
    if (!el) {
      onDone?.();
      return;
    }
    if (this.fadeRaf !== null) {
      window.cancelAnimationFrame(this.fadeRaf);
      this.fadeRaf = null;
    }
    const startVol = el.volume;
    const clampedTarget = Math.max(0, Math.min(1, target));
    const startTs = performance.now();

    const step = (now: number) => {
      const u = Math.min(1, (now - startTs) / Math.max(durationMs, 16));
      const eased = 1 - Math.pow(1 - u, 2.2);
      el.volume = Math.max(0, Math.min(1, startVol + (clampedTarget - startVol) * eased));
      if (u < 1) {
        this.fadeRaf = window.requestAnimationFrame(step);
      } else {
        this.fadeRaf = null;
        onDone?.();
      }
    };
    this.fadeRaf = window.requestAnimationFrame(step);
  }

  private async startMusicElement(): Promise<void> {
    const el = this.ensureMusicEl();
    if (!el || document.hidden) return;
    try {
      el.volume = Math.min(el.volume, this.volume * 0.65);
      await el.play();
      this.musicPlaying = true;
      this.emit();
      this.fadeMusicTo(this.volume * 0.72, 1100);
    } catch {
      this.musicPlaying = false;
      this.emit();
    }
  }

  public setMusicEnabled(next: boolean): void {
    if (this.musicEnabled === next) return;
    this.musicEnabled = next;
    this.persist();

    if (next) {
      void this.startMusicElement();
    } else if (this.musicEl) {
      this.fadeMusicTo(0, 420, () => {
        this.musicEl?.pause();
        this.musicPlaying = false;
        this.emit();
      });
    }
    this.emit();
  }

  public setSfxEnabled(next: boolean): void {
    if (this.sfxEnabled === next) return;
    this.sfxEnabled = next;
    this.persist();
    if (next) {
      this.play("koto-note");
    }
    this.emit();
  }

  public setVolume(next: number): void {
    const clamped = Math.max(0, Math.min(1, next));
    this.volume = clamped;
    this.persist();
    if (this.musicEl && this.musicEnabled && !document.hidden) {
      this.fadeMusicTo(clamped * 0.72, 160);
    }
    this.sfxPool.forEach((el) => {
      el.volume = Math.min(1, clamped * 0.85);
    });
    this.emit();
  }

  public playLoadingBellOnce(): void {
    if (this.bellPlayedThisLoad) return;
    this.bellPlayedThisLoad = true;
    this.play("temple-bell");
  }

  public play(id: KageSoundId): void {
    if (!this.sfxEnabled || typeof window === "undefined" || document.hidden) {
      return;
    }

    const nowMs = performance.now();
    const prev = this.lastPlayed.get(id) ?? 0;
    if (nowMs - prev < COOLDOWN_MS[id]) return;
    this.lastPlayed.set(id, nowMs);

    let el = this.sfxPool.get(id);
    if (!el) {
      el = new Audio(SFX_SRCS[id]);
      el.preload = "auto";
      this.sfxPool.set(id, el);
    }

    el.volume = Math.max(0, Math.min(1, this.volume * 0.82));
    try {
      el.currentTime = 0;
    } catch {
      // Ignore seek before buffer initializes
    }
    void el.play().catch(() => undefined);
  }
}

export const soundManager = new KageSoundManager();
