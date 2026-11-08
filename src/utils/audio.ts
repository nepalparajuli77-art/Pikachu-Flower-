/**
 * Lightweight procedural Web Audio synthesizer for dreamy wind chimes and floral bloom acoustics.
 * Zero external audio assets required; runs instantaneously and responds to touch/click/scroll.
 */

class ChimeSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private pentatonicScale = [
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    880.0,  // A5
    1046.5, // C6
    1174.66,// D6
    1318.51 // E6
  ];

  constructor() {
    // Check localStorage preference
    try {
      const saved = localStorage.getItem('flower_sound_muted');
      if (saved !== null) {
        this.isMuted = saved === 'true';
      }
    } catch {
      // Ignore storage errors in sandboxed contexts
    }
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem('flower_sound_muted', String(this.isMuted));
    } catch {
      // Ignore
    }
    if (!this.isMuted) {
      this.playNote(783.99, 0.15, 'triangle');
    }
    return this.isMuted;
  }

  public playSingleChime(scaleIndex?: number) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const idx = scaleIndex !== undefined ? scaleIndex % this.pentatonicScale.length : Math.floor(Math.random() * this.pentatonicScale.length);
    const freq = this.pentatonicScale[idx];
    this.playNote(freq, 0.08, 'sine');
    // Add subtle octave harmonic for bell realism
    setTimeout(() => {
      this.playNote(freq * 2, 0.03, 'sine', 0.8);
    }, 40);
  }

  public playBloomChord() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      setTimeout(() => {
        this.playNote(freq, 0.07, 'sine', 1.8);
      }, i * 90);
    });
  }

  public playPlantSeedChime() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const randFreq = this.pentatonicScale[Math.floor(Math.random() * this.pentatonicScale.length)];
    this.playNote(randFreq, 0.09, 'triangle', 1.2);
    setTimeout(() => {
      this.playNote(randFreq * 1.5, 0.04, 'sine', 0.6);
    }, 60);
  }

  public playAcceptCelebration() {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const melody = [523.25, 659.25, 783.99, 880.0, 1046.5, 1318.51];
    melody.forEach((freq, idx) => {
      setTimeout(() => {
        this.playNote(freq, 0.1, 'sine', 2.2);
        this.playNote(freq * 0.5, 0.06, 'triangle', 2.5);
      }, idx * 110);
    });
  }

  private playNote(freq: number, gainValue: number, type: OscillatorType = 'sine', duration: number = 1.4) {
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainValue, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    } catch {
      // AudioContext error handling
    }
  }
}

export const chimeSynthesizer = new ChimeSynthesizer();
