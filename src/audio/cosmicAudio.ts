/**
 * Zero-asset Web Audio synthesizer for gentle cosmic ambience and subtle UI chimes.
 * Muted by default; AudioContext initializes strictly on explicit user toggle.
 */
export class CosmicAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padOscillators: OscillatorNode[] = [];
  private lfoOsc: OscillatorNode | null = null;
  private enabled = false;

  isEnabled(): boolean {
    return this.enabled;
  }

  toggle(): boolean {
    if (this.enabled) {
      this.disable();
      return false;
    }
    this.enable();
    return this.enabled;
  }

  private enable(): void {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
      this.setupAmbientPad();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.055, now, 0.45);
    }

    this.enabled = true;
    this.playChime('module');
  }

  private disable(): void {
    this.enabled = false;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    }
  }

  private setupAmbientPad(): void {
    if (!this.ctx || !this.masterGain) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 540;
    filter.Q.value = 0.7;

    const padGain = this.ctx.createGain();
    padGain.gain.value = 0.42;
    filter.connect(padGain);
    padGain.connect(this.masterGain);

    // Warm airy D-major9 drone
    const freqs = [146.83, 220.0, 293.66, 369.99];
    for (const freq of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = freq < 200 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (Math.random() - 0.5) * 6;
      const voiceGain = this.ctx.createGain();
      voiceGain.gain.value = freq < 200 ? 0.32 : 0.16;
      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start();
      this.padOscillators.push(osc);
    }

    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    this.lfoOsc = lfo;
  }

  playChime(kind: 'star' | 'card' | 'module'): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const notes =
      kind === 'star'
        ? [587.33, 880.0, 1174.66, 1479.98]
        : kind === 'card'
          ? [659.25, 987.77]
          : [523.25, 783.99];

    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const start = now + idx * 0.065;
      const decay = kind === 'star' ? 1.15 : 0.55;
      env.gain.setValueAtTime(0.0001, start);
      env.gain.exponentialRampToValueAtTime(kind === 'star' ? 0.34 : 0.24, start + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, start + decay);

      osc.connect(env);
      env.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + decay + 0.05);
    });
  }

  dispose(): void {
    this.enabled = false;
    for (const osc of this.padOscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    }
    this.padOscillators = [];
    if (this.lfoOsc) {
      try {
        this.lfoOsc.stop();
        this.lfoOsc.disconnect();
      } catch {
        // ignore
      }
      this.lfoOsc = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
