import { describe, expect, it } from 'vitest';
import {
  PORTFOLIO_CONFIG,
  getFeaturedWorks,
  getModuleById,
  getWorkById,
  getWorksByModule,
  resolveWorkCover,
} from '../src/data/portfolio';

describe('PORTFOLIO_CONFIG integrity', () => {
  it('defines exactly 4 distinct modules with required IDs', () => {
    expect(PORTFOLIO_CONFIG.modules.map((m) => m.id)).toEqual([
      'visual',
      'motion',
      'code',
      'strategy',
    ]);
  });

  it('has unique work IDs, valid module references, and >=3 works per module', () => {
    const ids = new Set<string>();
    for (const work of PORTFOLIO_CONFIG.works) {
      expect(ids.has(work.id)).toBe(false);
      ids.add(work.id);
      expect(getModuleById(work.moduleId)).toBeDefined();
      expect(work.sections.length).toBeGreaterThanOrEqual(2);
      expect(resolveWorkCover(work)).toMatch(/^data:image\/svg\+xml|^(\.\/|\/|https?:)/);
    }
    for (const mod of PORTFOLIO_CONFIG.modules) {
      expect(getWorksByModule(mod.id).length).toBeGreaterThanOrEqual(3);
    }
  });

  it('flags 8 featured works for the 3D starfield and resolves by ID', () => {
    const featured = getFeaturedWorks();
    expect(featured.length).toBe(8);
    expect(getWorkById(featured[0].id)?.title).toBe(featured[0].title);
  });

  it('defines 12 genesisCodeLines without any Christmas tree references', () => {
    expect(PORTFOLIO_CONFIG.genesisCodeLines.length).toBe(12);
    expect(PORTFOLIO_CONFIG.genesisCodeLines.join('\n')).not.toMatch(/christmas|pine|noel/i);
  });
});
