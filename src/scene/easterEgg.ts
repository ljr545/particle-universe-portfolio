export type EasterEggPhase = 'idle' | 'burst' | 'mini-galaxies' | 'vortex' | 'reassemble';

export interface EasterEggState {
  active: boolean;
  phase: EasterEggPhase;
  elapsed: number;
  phaseProgress: number;
  flash: number;
  /** Continuous visibility factor [0..1] for planets, crystals, and Polaroids so nothing pops */
  sceneFade: number;
}

const BURST_END = 1.0;
const MINI_END = 3.4;
const VORTEX_END = 4.6;
const TOTAL_DURATION = 6.2;

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function smootherstep(t: number): number {
  const x = clamp01(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

export class EasterEggController {
  private active = false;
  private elapsed = 0;

  trigger(): boolean {
    if (this.active) {
      return false;
    }
    this.active = true;
    this.elapsed = 0;
    return true;
  }

  cancel(): EasterEggState {
    this.active = false;
    this.elapsed = 0;
    return this.getState();
  }

  update(dt: number): EasterEggState {
    if (!this.active) {
      return this.getState();
    }
    if (Number.isFinite(dt) && dt > 0) {
      this.elapsed += dt;
    }
    if (this.elapsed >= TOTAL_DURATION) {
      this.active = false;
      this.elapsed = 0;
    }
    return this.getState();
  }

  getState(): EasterEggState {
    if (!this.active) {
      return {
        active: false,
        phase: 'idle',
        elapsed: 0,
        phaseProgress: 0,
        flash: 0,
        sceneFade: 1,
      };
    }

    const t = this.elapsed;
    if (t < BURST_END) {
      const p = clamp01(t / BURST_END);
      return {
        active: true,
        phase: 'burst',
        elapsed: t,
        phaseProgress: p,
        flash: Math.sin(p * Math.PI) * 0.62,
        sceneFade: 1 - smootherstep(p / 0.78),
      };
    }
    if (t < MINI_END) {
      return {
        active: true,
        phase: 'mini-galaxies',
        elapsed: t,
        phaseProgress: clamp01((t - BURST_END) / (MINI_END - BURST_END)),
        flash: 0,
        sceneFade: 0,
      };
    }
    if (t < VORTEX_END) {
      const p = clamp01((t - MINI_END) / (VORTEX_END - MINI_END));
      return {
        active: true,
        phase: 'vortex',
        elapsed: t,
        phaseProgress: p,
        flash: smootherstep((p - 0.65) / 0.35) * 0.25,
        sceneFade: smootherstep((p - 0.72) / 0.28) * 0.12,
      };
    }

    const p = clamp01((t - VORTEX_END) / (TOTAL_DURATION - VORTEX_END));
    // Peak flash softly near start of reassemble and decay to exact 0.0 at p=1
    const flash = Math.sin(clamp01(p * 1.45) * Math.PI) * 0.65 * (1 - p);
    return {
      active: true,
      phase: 'reassemble',
      elapsed: t,
      phaseProgress: p,
      flash,
      sceneFade: 0.12 + 0.88 * smootherstep(p),
    };
  }
}
