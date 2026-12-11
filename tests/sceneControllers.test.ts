import { describe, expect, it } from 'vitest';
import { EasterEggController } from '../src/scene/easterEgg';
import { GenesisController } from '../src/scene/genesis';

describe('GenesisController', () => {
  it('advances smoothly over 6.5s, supports skip() and replay()', () => {
    const g = new GenesisController(12, 6.5);
    expect(g.getState().completed).toBe(false);
    g.update(3.25);
    expect(g.getState().visibleLines).toBeGreaterThanOrEqual(5);
    expect(g.getState().weights.arms).toBeGreaterThan(0);

    const skipped = g.skip();
    expect(skipped.completed).toBe(true);
    expect(skipped.visibleLines).toBe(12);
    expect(skipped.weights.planets).toBe(1);

    const replayed = g.replay();
    expect(replayed.completed).toBe(false);
    expect(replayed.progress).toBe(0);
  });
});

describe('EasterEggController', () => {
  it('steps through 4 phases over 6.2s with continuous sceneFade, ignores re-trigger, and resets on cancel()', () => {
    const egg = new EasterEggController();
    expect(egg.getState().sceneFade).toBe(1);
    expect(egg.trigger()).toBe(true);
    expect(egg.trigger()).toBe(false);

    const sBurst = egg.update(0.5);
    expect(sBurst.phase).toBe('burst');
    expect(sBurst.sceneFade).toBeLessThan(1);

    const sMini = egg.update(1.4); // elapsed 1.9
    expect(sMini.phase).toBe('mini-galaxies');
    expect(sMini.sceneFade).toBe(0);

    const sVortex = egg.update(2.1); // elapsed 4.0
    expect(sVortex.phase).toBe('vortex');

    const sReassembleMid = egg.update(1.4); // elapsed 5.4
    expect(sReassembleMid.phase).toBe('reassemble');
    expect(sReassembleMid.sceneFade).toBeGreaterThan(0.4);
    expect(sReassembleMid.sceneFade).toBeLessThan(1);

    const sReassembleNearEnd = egg.update(0.75); // elapsed 6.15
    expect(sReassembleNearEnd.phase).toBe('reassemble');
    expect(sReassembleNearEnd.sceneFade).toBeGreaterThan(0.95);
    expect(sReassembleNearEnd.flash).toBeLessThan(0.05);

    const done = egg.update(0.15); // elapsed 6.3 -> finished
    expect(done.active).toBe(false);
    expect(done.phase).toBe('idle');
    expect(done.sceneFade).toBe(1);

    expect(egg.trigger()).toBe(true);
    const cancelled = egg.cancel();
    expect(cancelled.active).toBe(false);
    expect(cancelled.phase).toBe('idle');
    expect(cancelled.sceneFade).toBe(1);
  });
});
