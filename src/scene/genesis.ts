export interface GenesisWeights {
  stars: number;
  dust: number;
  arms: number;
  orbits: number;
  accents: number;
  aurora: number;
  core: number;
  planets: number;
  title: number;
}

export interface GenesisState {
  progress: number;
  visibleLines: number;
  completed: boolean;
  weights: GenesisWeights;
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function smoothWindow(t: number, start: number, end: number): number {
  if (end <= start) return t >= start ? 1 : 0;
  const u = clamp01((t - start) / (end - start));
  return u * u * (3 - 2 * u);
}

export class GenesisController {
  private readonly totalLines: number;
  private readonly durationSec: number;
  private elapsed = 0;

  constructor(totalLines = 12, durationSec = 6.5) {
    this.totalLines = Math.max(1, Math.floor(totalLines));
    this.durationSec = Math.max(0.1, durationSec);
  }

  update(dt: number): GenesisState {
    if (Number.isFinite(dt) && dt > 0) {
      this.elapsed = Math.min(this.durationSec, this.elapsed + dt);
    }
    return this.getState();
  }

  skip(): GenesisState {
    this.elapsed = this.durationSec;
    return this.getState();
  }

  replay(): GenesisState {
    this.elapsed = 0;
    return this.getState();
  }

  getState(): GenesisState {
    const p = clamp01(this.elapsed / this.durationSec);
    const completed = p >= 1;
    const visibleLines = completed
      ? this.totalLines
      : Math.min(this.totalLines, Math.max(1, Math.ceil(p * this.totalLines)));

    return {
      progress: p,
      visibleLines,
      completed,
      weights: {
        stars: smoothWindow(p, 0.0, 0.2),
        dust: smoothWindow(p, 0.08, 0.34),
        arms: smoothWindow(p, 0.2, 0.56),
        orbits: smoothWindow(p, 0.34, 0.66),
        accents: smoothWindow(p, 0.48, 0.76),
        aurora: smoothWindow(p, 0.58, 0.84),
        core: smoothWindow(p, 0.66, 0.88),
        planets: smoothWindow(p, 0.74, 0.96),
        title: smoothWindow(p, 0.84, 1.0),
      },
    };
  }
}
