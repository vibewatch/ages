import { describe, expect, it } from 'vitest';
import { AA, PANEL_DARK, PANEL_LIGHT, contrast, inkVars, readableOn } from '../../src/client/lib/contrast.ts';
import { ERAS } from '../../src/shared/data/eras.ts';

describe('contrast', () => {
  it('matches the WCAG reference values', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
    expect(contrast('#abc', '#aabbcc')).toBeCloseTo(1, 5);
  });

  it('leaves a colour that already reads unchanged', () => {
    expect(readableOn('#2c3e50', PANEL_LIGHT)).toBe('#2c3e50');
  });

  it('every era colour, as text, reaches AA on the light panels and on the dark one', () => {
    for (const e of ERAS) {
      for (const bg of PANEL_LIGHT) expect(contrast(readableOn(e.color, PANEL_LIGHT), bg), `${e.id} on ${bg}`).toBeGreaterThanOrEqual(AA);
      expect(contrast(readableOn(e.color, [PANEL_DARK]), PANEL_DARK), `${e.id} on dark`).toBeGreaterThanOrEqual(AA);
    }
  });

  it('keeps the hue: 清 purple stays purple, only darker', () => {
    const q = ERAS.find(e => e.id === 'qing')!;
    expect(contrast(q.color, PANEL_LIGHT[0])).toBeLessThan(AA);
    const tx = readableOn(q.color, PANEL_LIGHT);
    const [r, g, b] = [1, 3, 5].map(i => parseInt(tx.slice(i, i + 2), 16));
    expect(r).toBeGreaterThan(g);
    expect(b).toBeGreaterThan(g);
    expect(inkVars(q.color)).toMatch(/^--c-tx:#[0-9a-f]{6};--c-tx-d:#[0-9a-f]{6}$/);
  });
});
