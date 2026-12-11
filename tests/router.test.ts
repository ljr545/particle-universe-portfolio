import { describe, expect, it } from 'vitest';
import { formatRoute, parseRoute } from '../src/router';
import { PORTFOLIO_CONFIG } from '../src/data/portfolio';

describe('hash router', () => {
  const sampleWork = PORTFOLIO_CONFIG.works[0];

  it('parses root, module, and work hashes cleanly', () => {
    expect(parseRoute('')).toEqual({ view: 'universe' });
    expect(parseRoute('#/')).toEqual({ view: 'universe' });
    expect(parseRoute('#/module/visual')).toEqual({ view: 'module', moduleId: 'visual' });
    expect(parseRoute(`#/module/${sampleWork.moduleId}/${sampleWork.id}`)).toEqual({
      view: 'work',
      moduleId: sampleWork.moduleId,
      workId: sampleWork.id,
    });
  });

  it('falls back safely on unknown module or missing work IDs', () => {
    expect(parseRoute('#/module/nonexistent')).toEqual({ view: 'universe' });
    expect(parseRoute('#/module/visual/deleted-id')).toEqual({ view: 'module', moduleId: 'visual' });
    expect(parseRoute('#/garbage/path')).toEqual({ view: 'universe' });
  });

  it('formats routes symmetrically', () => {
    expect(formatRoute({ view: 'universe' })).toBe('#/');
    expect(formatRoute({ view: 'module', moduleId: 'code' })).toBe('#/module/code');
    expect(formatRoute({ view: 'work', moduleId: 'code', workId: 'c1' })).toBe('#/module/code/c1');
  });
});
