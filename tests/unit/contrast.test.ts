import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { AA, MAP_HALO, PANEL_DARK, PANEL_LIGHT, contrast, fillUnderWhite, inkVars, over, polityInk, readableOn, textOnFill } from '../../src/client/lib/contrast.ts';
import { POLITIES } from '../../src/shared/data/polities.ts';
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

  it('a chip or band in any era colour carries a label that reads', () => {
    for (const e of ERAS) {
      expect(contrast('#ffffff', fillUnderWhite(e.color)), e.id).toBeGreaterThanOrEqual(AA);
      for (const p of [...PANEL_LIGHT, PANEL_DARK]) {
        const band = over(e.color, p, 0.8);
        expect(contrast(textOnFill(e.color, [p], 0.8), band), `${e.id} band on ${p}`).toBeGreaterThanOrEqual(AA);
      }
    }
    // a band white already reads on keeps white
    expect(textOnFill('#7a1f1a', PANEL_LIGHT, 0.8)).toBe('#ffffff');
  });

  it('every polity name reads against the map halo on the light styles', () => {
    for (const p of POLITIES) expect(contrast(polityInk(p.color), MAP_HALO), p.id).toBeGreaterThanOrEqual(AA);
  });
});

/**
 * The colour tokens in styles.css, read statically: each theme's text tokens on each of its surfaces (the panel, the
 * solid panel, the two wells and the vermilion tint), white on the kind colours (the card's type chip), and the focus
 * ring against the panel (WCAG 1.4.11, 3:1).
 */
describe('style tokens', () => {
  const css = readFileSync(new URL('../../src/client/styles.css', import.meta.url), 'utf8');
  const tokens = (theme: '' | 'ink' | 'plain') => {
    const out: Record<string, string> = {};
    for (const m of css.matchAll(/^:root(?:\[data-map=(\w+)\])?\s*\{([^}]*)\}/gm)) {
      if ((m[1] ?? '') !== '' && m[1] !== theme) continue;
      for (const d of m[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[d[1]] = d[2].trim();
    }
    return out;
  };
  /** a token's colour (hex or rgba()) over a hex background */
  const on = (v: string, bg: string): string => {
    const m = /^rgba\(([^)]+)\)$/.exec(v);
    if (!m) return v;
    const [r, g, b, a] = m[1].split(',').map(Number);
    const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    return over(hex, bg, a);
  };
  for (const theme of ['', 'ink', 'plain'] as const) {
    const k = tokens(theme), name = theme || 'paper/atlas';
    const solid = k['--panel-solid'], panel = on(k['--panel'], solid);
    const surfaces: Record<string, string> = {
      panel, solid, well: on(k['--well'], panel), 'well-2': on(k['--well-2'], panel), 'zhu-fill': on(k['--zhu-fill'], panel),
      // the selected chip (filter chips, capitals, .sw.on) on a solid card: the tint over --panel-solid
      'zhu-fill/solid': on(k['--zhu-fill'], solid),
    };
    // a wrong answer (.opt.no): the vermilion at 16% over a well, with its text in --zhu-ink
    const wrong = over(k['--zhu'], on(k['--well'], panel), 0.16);
    it(`${name}: text tokens reach AA on every surface`, () => {
      for (const t of ['--ink', '--ink-2', '--ink-3', '--link', '--ok-ink', '--zhu-ink', '--gold-ink']) {
        for (const [s, bg] of Object.entries(surfaces)) expect(contrast(k[t], bg), `${t} ${k[t]} on ${s} ${bg}`).toBeGreaterThanOrEqual(AA);
      }
      expect(contrast(k['--zhu-ink'], wrong)).toBeGreaterThanOrEqual(AA);
    });
    it(`${name}: the focus ring and the primary button`, () => {
      // (the ring sits on the panel, or inside a control on its well: .btn:focus-visible draws it at -2px)
      const ring = k[/^var\((--[\w-]+)\)$/.exec(k['--focus'])![1]];
      for (const [s, bg] of Object.entries(surfaces)) expect(contrast(ring, bg), `focus ${ring} on ${s}`).toBeGreaterThanOrEqual(3);
      expect(contrast('#ffffff', k['--zhu'])).toBeGreaterThanOrEqual(AA);
    });
  }
  it('white reads on every kind colour (the type chip)', () => {
    const k = tokens('');
    for (const [t, v] of Object.entries(k).filter(([t]) => t.startsWith('--k-'))) expect(contrast('#ffffff', v), `${t} ${v}`).toBeGreaterThanOrEqual(AA);
  });
});
