import { describe, expect, it } from 'vitest';
import { snapPolities } from '../../src/shared/data/areas.ts';
import { SNAPSHOTS } from '../../src/shared/data/territories.ts';
import { POLITIES } from '../../src/shared/data/polities.ts';
import { makeMapQuiz, mapQuestionFromKey, MAP_ERAS } from '../../src/shared/lib/mapread.ts';
import { makeMistakeQuiz } from '../../src/shared/lib/quiz.ts';
import { phaseAt } from '../../src/shared/lib/chronicle.ts';
import { eraAt } from '../../src/shared/lib/timeline.ts';
import { EVENTS } from '../../src/shared/data/events.ts';

const HAN = /[㐀-鿿]/;

describe('读图题 (map-reading questions)', () => {
  const rounds = Array.from({ length: 40 }, (_, s) => makeMapQuiz({ seed: s + 1 }));

  it('makes full rounds that cycle the four kinds and end with drawing a border', () => {
    for (const qs of rounds) {
      expect(qs).toHaveLength(9);
      expect(new Set(qs.map(q => q.kind))).toEqual(new Set(['period', 'polity', 'first', 'change', 'draw']));
      expect(qs[qs.length - 1].kind).toBe('draw');
      expect(new Set(qs.map(q => q.key)).size).toBe(qs.length);
    }
  });

  it('is deterministic for a seed', () => {
    expect(makeMapQuiz({ seed: 42 })).toEqual(makeMapQuiz({ seed: 42 }));
  });

  it('has distinct, bilingual options with the answer among them', () => {
    for (const q of rounds.flat().filter(x => x.kind !== 'draw')) {
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(new Set(q.options.map(o => o.zh)).size).toBe(q.options.length);
      for (const s of [q.prompt, q.why, ...q.options]) {
        expect(s.zh.length).toBeGreaterThan(0);
        expect(s.en.length).toBeGreaterThan(0);
      }
      expect(HAN.test(q.prompt.en) || HAN.test(q.why.en.replace(/\(.*?\)/g, ''))).toBe(false);
    }
  });

  it('asks about the map that is shown', () => {
    for (const q of rounds.flat()) {
      const [snapId] = q.key.split(':').slice(2);
      const ph = phaseAt(q.years[0]);
      expect(ph?.snap.id).toBe(snapId);
      if (q.kind === 'period') expect(q.options[q.answer]).toEqual(eraAt(q.years[0], MAP_ERAS)!.name);
      if (q.kind === 'polity' || q.kind === 'draw') expect(snapPolities(snapId).map(([id]) => id)).toContain(q.polity);
      if (q.kind === 'draw') expect(q.options).toEqual([]);
      if (q.kind === 'first') {
        expect(q.years).toHaveLength(2);
        expect(q.answer).toBe(q.years[0] < q.years[1] ? 0 : 1);
        expect(Math.abs(q.years[0] - q.years[1])).toBeGreaterThanOrEqual(50);
      }
      if (q.kind === 'change') {
        // map A and the very next map B
        const [, , a, b] = q.key.split(':');
        expect(phaseAt(q.years[1])?.snap.id).toBe(b);
        expect(q.years[0]).toBeLessThan(q.years[1]);
        expect(a).not.toBe(b);
      }
    }
  });

  it('never offers as a wrong period an era the map also belongs to (隋 581–586 still has 陈: not 南北朝)', () => {
    let n = 0;
    for (const s of SNAPSHOTS) {
      for (let seed = 1; seed <= 5; seed++) {
        const q = mapQuestionFromKey(`map:period:${s.id}`, seed);
        if (!q) continue;
        n++;
        const ph = phaseAt(q.years[0])!;
        for (const [i, o] of q.options.entries()) {
          if (i === q.answer) continue;
          const e = MAP_ERAS.find(x => x.name.zh === o.zh)!;
          expect(e.start > ph.to || e.end < ph.from, `${s.id} ${ph.from}–${ph.to}: ${o.zh} ${e.start}–${e.end}`).toBe(true);
        }
      }
    }
    expect(n).toBeGreaterThan(100);
  });

  it('spreads the answer over the options', () => {
    const at = [0, 0, 0, 0];
    for (const q of rounds.flat()) if (q.kind !== 'first' && q.kind !== 'draw') at[q.answer]++;
    for (const n of at) expect(n).toBeGreaterThan(20);
  });

  it('meets every period with a map over a few rounds', () => {
    const seen = new Set(rounds.flat().filter(q => q.kind === 'period').map(q => q.options[q.answer].zh));
    expect(seen.size).toBeGreaterThanOrEqual(MAP_ERAS.length - 2);
  });

  it('keeps a chapter round within its years', () => {
    const qs = makeMapQuiz({ n: 6, seed: 5, range: [581, 907] });
    expect(qs.length).toBe(6);
    expect(qs[5].kind).toBe('draw');
    for (const q of qs.filter(x => x.kind === 'period' || x.kind === 'polity' || x.kind === 'draw')) {
      expect(q.years[0]).toBeGreaterThanOrEqual(581);
      expect(q.years[0]).toBeLessThanOrEqual(907);
    }
  });

  it('rebuilds a missed question from its key for mistake review', () => {
    for (const q of rounds[0]) {
      const again = mapQuestionFromKey(q.key, 9);
      expect(again?.key).toBe(q.key);
      expect(again?.options[again.answer]).toEqual(q.options[q.answer]);
    }
    const review = makeMistakeQuiz(EVENTS, rounds[0].map(q => q.key));
    expect(review).toHaveLength(9);
    expect(review.every(q => q.type === 'map' && q.prompt.zh.startsWith('【错题复习】'))).toBe(true);
    expect(mapQuestionFromKey('map:period:nope')).toBeNull();
  });

  it('only uses snapshots of Chinese history that exist', () => {
    const ids = new Set(SNAPSHOTS.map(s => s.id));
    for (const q of rounds.flat()) for (const id of q.key.split(':').slice(2, q.kind === 'first' || q.kind === 'change' ? 4 : 3)) expect(ids.has(id)).toBe(true);
  });

  it('asks what changed from a map to the next, and the answer is what the maps show', () => {
    const qs = rounds.flat().filter(q => q.kind === 'change');
    expect(new Set(qs.map(q => q.key)).size).toBeGreaterThan(20);
    for (const q of qs) {
      const [, , a, b] = q.key.split(':');
      const A = new Map(snapPolities(a)), B = new Map(snapPolities(b));
      const right = q.options[q.answer].zh;
      const p = [...POLITIES].find(x => right.startsWith(x.name.zh) && (A.has(x.id) || B.has(x.id)));
      expect(p, right).toBeTruthy();
      const ka = A.get(p!.id) ?? 0, kb = B.get(p!.id) ?? 0;
      if (right.endsWith('出现在地图上')) { expect(ka).toBe(0); expect(kb).toBeGreaterThan(0); }
      else if (right.endsWith('从地图上消失')) { expect(kb).toBe(0); expect(ka).toBeGreaterThan(0); }
      else if (right.endsWith('明显扩大')) expect(kb).toBeGreaterThanOrEqual(ka * 1.5);
      else expect(ka).toBeGreaterThanOrEqual(kb * 1.5);
      expect(q.why.zh.startsWith(right)).toBe(true);
    }
  });
});

describe('map question options', () => {
  it('never show two options with the same name in either language', () => {
    for (let seed = 1; seed <= 300; seed++) {
      for (const q of makeMapQuiz({ n: 9, seed })) {
        if (!('options' in q) || !q.options) continue;
        const opts = q.options as { zh: string; en: string }[];
        expect(new Set(opts.map(o => o.zh)).size, q.key).toBe(opts.length);
        expect(new Set(opts.map(o => o.en)).size, q.key).toBe(opts.length);
      }
    }
  });
});
