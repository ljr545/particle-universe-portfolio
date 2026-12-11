import { describe, expect, it, vi } from 'vitest';
import { HandTracker } from '../src/interaction/handTracker';

describe('HandTracker lifecycle', () => {
  it('cleans up landmarker and stream if stop() is called during async startup', async () => {
    const closeSpy = vi.fn();
    const trackStopSpy = vi.fn();
    let resolveLoad!: (val: {
      detectForVideo: () => { landmarks: never[] };
      close: () => void;
    }) => void;

    const tracker = new HandTracker({
      loadLandmarker: () =>
        new Promise((r) => {
          resolveLoad = r;
        }),
      getUserMedia: async () =>
        ({
          getTracks: () => [{ stop: trackStopSpy }],
        }) as unknown as MediaStream,
    });

    const video = document.createElement('video');
    const startPromise = tracker.start(video);
    tracker.stop();
    resolveLoad({ detectForVideo: () => ({ landmarks: [] }), close: closeSpy });

    expect(await startPromise).toBe(false);
    expect(closeSpy).toHaveBeenCalledTimes(1);
    expect(tracker.getStatus().status).toBe('idle');
  });
});
