import { PERSONALIZE } from "../data/personalize";

/**
 * Dual-mode audio engine:
 * 1. Tries to load and play the user's real song (e.g. /music/cancion.mp3) with smooth fade-in.
 * 2. If no custom audio file exists or fails to load, seamlessly plays a warm,
 *    multi-voice Web Audio romantic piano / music-box song.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMusicPlaying = false;
    this.loopTimer = null;
    this.stepIndex = 0;

    this.audioEl = null;
    this.customAudioStatus = "unknown"; // "unknown" | "ready" | "unavailable"
    this.fadeInterval = null;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  _notify() {
    const snapshot = this.getState();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  getState() {
    return {
      isPlaying: this.isMusicPlaying,
      mode: this.customAudioStatus === "ready" ? "custom" : "synth",
      title:
        this.customAudioStatus === "ready"
          ? PERSONALIZE.music.title
          : PERSONALIZE.music.subtitle,
    };
  }

  _ensureContext() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _playTone(freq, duration = 1.4, volume = 0.045, type = "sine", delay = 0) {
    try {
      const ctx = this._ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1750, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.06);
    } catch {
      // Ignore audio errors
    }
  }

  async _tryCustomAudio() {
    if (typeof window === "undefined" || !PERSONALIZE.music?.src) {
      this.customAudioStatus = "unavailable";
      return false;
    }

    if (this.customAudioStatus === "unavailable") {
      return false;
    }

    if (!this.audioEl) {
      try {
        const check = await fetch(PERSONALIZE.music.src, { method: "HEAD" });
        const contentType = check.headers.get("content-type") || "";
        if (!check.ok || contentType.includes("text/html")) {
          this.customAudioStatus = "unavailable";
          return false;
        }
      } catch {
        this.customAudioStatus = "unavailable";
        return false;
      }

      const audio = new Audio(PERSONALIZE.music.src);
      audio.loop = true;
      audio.volume = 0;
      audio.preload = "auto";
      this.audioEl = audio;
    }

    try {
      await this.audioEl.play();
      this.customAudioStatus = "ready";
      this._fadeAudioVolume(0.55);
      return true;
    } catch {
      return false;
    }
  }

  _fadeAudioVolume(target) {
    if (!this.audioEl) return;
    if (this.fadeInterval) clearInterval(this.fadeInterval);

    this.fadeInterval = window.setInterval(() => {
      if (!this.audioEl) {
        clearInterval(this.fadeInterval);
        return;
      }
      const diff = target - this.audioEl.volume;
      if (Math.abs(diff) <= 0.04) {
        this.audioEl.volume = target;
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
        if (target === 0 && !this.isMusicPlaying) {
          this.audioEl.pause();
        }
      } else {
        this.audioEl.volume = Math.max(
          0,
          Math.min(1, this.audioEl.volume + (diff > 0 ? 0.04 : -0.04))
        );
      }
    }, 55);
  }

  _startSynthLoop() {
    this._ensureContext();

    // Rich romantic progression: Fmaj7 -> G6 -> Em7 -> Am9 -> Dm9 -> G13 -> Cmaj9
    const bars = [
      { bass: 174.61, arp: [261.63, 329.63, 440.0, 523.25], melody: 659.25 },
      { bass: 196.0, arp: [293.66, 329.63, 493.88, 587.33], melody: 659.25 },
      { bass: 164.81, arp: [246.94, 329.63, 392.0, 493.88], melody: 587.33 },
      { bass: 220.0, arp: [261.63, 329.63, 493.88, 523.25], melody: 783.99 },
      { bass: 146.83, arp: [261.63, 329.63, 440.0, 523.25], melody: 698.46 },
      { bass: 196.0, arp: [293.66, 349.23, 440.0, 493.88], melody: 587.33 },
      { bass: 130.81, arp: [261.63, 329.63, 392.0, 587.33], melody: 659.25 },
      { bass: 130.81, arp: [246.94, 329.63, 392.0, 493.88], melody: 523.25 },
    ];

    const playBar = () => {
      if (!this.isMusicPlaying || this.customAudioStatus === "ready") return;
      const bar = bars[this.stepIndex % bars.length];

      // Warm bass pad
      this._playTone(bar.bass, 2.7, 0.028, "sine", 0);
      // Broken arpeggio
      bar.arp.forEach((freq, idx) => {
        this._playTone(freq, 2.0, 0.024, "triangle", idx * 0.36);
      });
      // Delicate top melody note
      this._playTone(bar.melody, 2.1, 0.017, "sine", 1.15);

      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(playBar, 2500);
    };

    playBar();
  }

  async startMusic() {
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this._notify();

    const playedCustom = await this._tryCustomAudio();
    if (!playedCustom && this.isMusicPlaying) {
      this._startSynthLoop();
    }
    this._notify();
  }

  stopMusic() {
    this.isMusicPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.audioEl) {
      this._fadeAudioVolume(0);
    }
    this._notify();
  }

  async toggleMusic() {
    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    }
    await this.startMusic();
    return true;
  }

  playPaperFlip() {
    this._playTone(392.0, 0.45, 0.02, "sine", 0);
    this._playTone(523.25, 0.65, 0.022, "triangle", 0.07);
  }

  playSparkle(index = 0) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0];
    const note = scale[index % scale.length];
    this._playTone(note, 0.85, 0.028, "sine", 0);
    this._playTone(note * 1.5, 0.7, 0.014, "triangle", 0.06);
  }

  playCelebration() {
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      this._playTone(freq, 1.8, 0.032, "triangle", i * 0.09);
    });
  }
}

export const soundEngine = new SoundEngine();
