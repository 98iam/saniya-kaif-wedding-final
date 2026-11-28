/**
 * Lightweight Web Audio synthesizer for the wax-seal chime and warm
 * ambient harmonic pad. Starts only on explicit user interaction so
 * mobile browsers (iOS Safari, Android Chrome, WhatsApp) never block it.
 */
class WeddingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private loopTimer: number | null = null;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.25;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  public playOpenChime() {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    // Soft golden pentatonic arpeggio (D4, F#4, A4, D5)
    const notes = [293.66, 369.99, 440.0, 587.33];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      gain.gain.setValueAtTime(0.0001, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.11 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 1.4);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 1.5);
    });
  }

  private playAmbientPhrase() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const chord = [146.83, 220.0, 293.66, 369.99];
    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 1.2);
      gain.gain.linearRampToValueAtTime(0.0001, now + 4.8);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 5.0);
    });
  }

  public startAmbient() {
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playAmbientPhrase();
    this.loopTimer = window.setInterval(() => {
      this.playAmbientPhrase();
    }, 4600);
  }

  public stopAmbient() {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    }
    this.startAmbient();
    return true;
  }
}

export const weddingAudio = new WeddingAudioEngine();
