import { describe, expect, it } from 'vitest';
import {
  UniverseGestureController,
  computeHandOpenness,
  computePinchRatio,
  type Landmark3D,
} from '../src/interaction/gestureMath';

function makeHand(opts: {
  opennessDist: number;
  pinchDist: number;
  cx?: number;
  cy?: number;
}): Landmark3D[] {
  const cx = opts.cx ?? 0.5;
  const cy = opts.cy ?? 0.5;
  const lms: Landmark3D[] = Array.from({ length: 21 }, () => ({ x: cx, y: cy, z: 0 }));
  lms[0] = { x: cx, y: cy + 0.05, z: 0 }; // wrist
  lms[9] = { x: cx, y: cy - 0.05, z: 0 }; // middle MCP -> palmLength = 0.10
  for (const tip of [4, 8, 12, 16, 20]) {
    lms[tip] = { x: cx, y: cy - opts.opennessDist, z: 0 };
  }
  lms[4] = { x: cx - opts.pinchDist * 0.5, y: cy - opts.opennessDist, z: 0 };
  lms[8] = { x: cx + opts.pinchDist * 0.5, y: cy - opts.opennessDist, z: 0 };
  return lms;
}

describe('UniverseGestureController', () => {
  it('computes openness and pinch ratio accurately', () => {
    const open = makeHand({ opennessDist: 0.21, pinchDist: 0.08 });
    const fist = makeHand({ opennessDist: 0.08, pinchDist: 0.06 });
    expect(computeHandOpenness(open)).toBeGreaterThan(0.9);
    expect(computeHandOpenness(fist)).toBeLessThan(0.1);
    expect(computePinchRatio(makeHand({ opennessDist: 0.14, pinchDist: 0.025 }))).toBeCloseTo(
      0.25,
      2
    );
  });

  it('engages pinch below 0.34, releases above 0.46, and freezes disperse while pinching', () => {
    const ctrl = new UniverseGestureController();
    const open = makeHand({ opennessDist: 0.21, pinchDist: 0.08 });
    for (let i = 0; i < 30; i++) ctrl.updateFromLandmarks(open, 0.05);
    const beforePinch = ctrl.getState().disperse;
    expect(beforePinch).toBeGreaterThan(0.85);

    const pinched = makeHand({ opennessDist: 0.09, pinchDist: 0.028 });
    const s1 = ctrl.updateFromLandmarks(pinched, 0.2);
    expect(s1.isPinching).toBe(true);
    expect(s1.modeLabel).toBe('捏住作品');
    expect(s1.disperse).toBeCloseTo(beforePinch, 3);

    const mid = makeHand({ opennessDist: 0.12, pinchDist: 0.04 });
    expect(ctrl.updateFromLandmarks(mid, 0.05).isPinching).toBe(true);

    const released = makeHand({ opennessDist: 0.21, pinchDist: 0.055 });
    expect(ctrl.updateFromLandmarks(released, 0.05).isPinching).toBe(false);
  });

  it('handles NaN / null landmarks safely without throwing', () => {
    const ctrl = new UniverseGestureController();
    const bad = makeHand({ opennessDist: 0.2, pinchDist: 0.05 });
    bad[8] = { x: Number.NaN, y: 0, z: 0 };
    expect(computeHandOpenness(bad)).toBe(0);
    expect(ctrl.updateFromLandmarks(bad, 0.016).hasHand).toBe(false);
    expect(ctrl.updateFromLandmarks(null, 0.016).modeLabel).toBe('待机');
  });
});
