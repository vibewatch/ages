/**
 * Edge cases of pure helpers that had no direct test: quiz year options at the ends of the timeline and around the
 * BCE/CE line, order shuffles, titles that give their year away, option picking, the ring codec on bad input, saved
 * scores and mastery records from older versions, and mastery / report day boundaries (local days; TZ-independent).
 */
import { describe, expect, it } from 'vitest';
import { EVENTS } from '../../src/shared/data/events.ts';
import type { HistEvent, I18n } from '../../src/shared/data/types.ts';
import { alike } from '../../src/shared/lib/mapread.ts';
import { answered, dueToday, isMasteryRec, level, seen, type MasteryRec } from '../../src/shared/lib/mastery.ts';
import { makeMistakeQuiz, outOfOrder, rng, titleGivesYear } from '../../src/shared/lib/quiz.ts';
import { dayKey, makeReport } from '../../src/shared/lib/report.ts';
import { decodeRing, encodeRing } from '../../src/shared/lib/rings.ts';
import { cleanScores } from '../../src/shared/lib/saved.ts';
import { YEAR_MAX } from '../../src/shared/lib/timeline.ts';

const whenOptions = (id: string, seed: number): number[] => {
  const q = makeMistakeQuiz(EVENTS, [`when:${id}`], seed)[0];
  return q?.type === 'when' ? q.options : [];
};

describe('quiz year options', () => {
  it('never offer a year past the end of the timeline for a recent event', () => {
    const recent = EVENTS.filter(e => e.year >= 2010 && !titleGivesYear(e));
    expect(recent.length).toBeGreaterThan(0);
    for (const e of recent) for (let seed = 1; seed <= 30; seed++) {
      const o = whenOptions(e.id, seed);
      expect(o, `${e.id}/${seed}`).toHaveLength(4);
      expect(Math.max(...o), `${e.id}/${seed}: ${o}`).toBeLessThanOrEqual(YEAR_MAX);
    }
  });

  it('stay on the event’s side of the BCE/CE line, skip 0 and are distinct', () => {
    const nearZero = EVENTS.filter(e => Math.abs(e.year) <= 60 && !titleGivesYear(e));
    expect(nearZero.some(e => e.year < 0) && nearZero.some(e => e.year > 0)).toBe(true);
    for (const e of nearZero) for (let seed = 1; seed <= 20; seed++) {
      const o = whenOptions(e.id, seed);
      expect(new Set(o).size, `${e.id}/${seed}`).toBe(4);
      expect(o).toContain(e.year);
      for (const y of o) expect(y < 0, `${e.id}/${seed}: ${o}`).toBe(e.year < 0);
      expect(o).not.toContain(0);
    }
  });
});

describe('outOfOrder', () => {
  it('is a permutation that is never already in order, for two to five items', () => {
    for (let n = 2; n <= 5; n++) {
      const sorted = Array.from({ length: n }, (_, i) => `e${i}`);
      for (let seed = 1; seed <= 200; seed++) {
        const got = outOfOrder(sorted, sorted, rng(seed));
        expect(got.slice().sort()).toEqual(sorted);
        expect(got).not.toEqual(sorted);
      }
    }
  });

  it('leaves a single item (nothing to put out of order) and is reproducible by seed', () => {
    expect(outOfOrder(['a'], ['a'], rng(3))).toEqual(['a']);
    const s = ['a', 'b', 'c', 'd'];
    expect(outOfOrder(s, s, rng(42))).toEqual(outOfOrder(s, s, rng(42)));
  });
});

describe('titleGivesYear', () => {
  const ev = (year: number, zh: string, en: string) => ({ year, title: { zh, en } }) as HistEvent;
  it('spots the year as a whole number, BCE included, but not inside another number', () => {
    expect(titleGivesYear(ev(1954, '1954年宪法', 'The 1954 Constitution'))).toBe(true);
    expect(titleGivesYear(ev(-221, '前221年秦统一', 'Qin unifies China'))).toBe(true);
    expect(titleGivesYear(ev(1911, '辛亥革命', '1911 Revolution'))).toBe(true);
    expect(titleGivesYear(ev(21, '公元221年', 'AD 221'))).toBe(false);
    expect(titleGivesYear(ev(1919, '五四运动', 'May Fourth Movement'))).toBe(false);
  });
});

describe('alike (picking wrong options)', () => {
  const right: I18n = { zh: '唐', en: 'Tang' };
  const wrong: I18n[] = [
    { zh: '唐', en: 'Later Tang' }, { zh: '宋', en: 'Tang' }, { zh: '宋', en: 'Song' }, { zh: '宋', en: 'Northern Song' },
    { zh: '元', en: 'Yuan' }, { zh: '明', en: 'Ming' }, { zh: '清', en: 'Qing' },
  ];
  it('never repeats the answer’s wording or another option’s, in either language', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const got = alike(right, wrong, rng(seed));
      expect(got).toHaveLength(3);
      const zh = got.map(x => x.zh), en = got.map(x => x.en);
      expect(zh).not.toContain('唐');
      expect(en).not.toContain('Tang');
      expect(new Set(zh).size).toBe(3);
      expect(new Set(en).size).toBe(3);
    }
  });

  it('returns what there is when too few are distinct', () => {
    expect(alike(right, wrong.slice(0, 3), rng(1))).toEqual([{ zh: '宋', en: 'Song' }]);
  });
});

describe('ring codec on bad input', () => {
  it('round-trips negative, zero and large steps', () => {
    const ring: [number, number][] = [[-179.99, -89.5], [0, 0], [0, 0], [179.99, 89.99], [73.5, 18.25]];
    expect(decodeRing(encodeRing(ring))).toEqual(ring);
    expect(decodeRing('')).toEqual([]);
  });

  it('throws on a cut-off string or a character outside its alphabet instead of decoding zeros', () => {
    const good = encodeRing([[116.4, 39.9], [121.47, 31.23]]);
    expect(() => decodeRing(good.slice(0, -1))).toThrow(/bad ring/);
    expect(() => decodeRing('A')).toThrow(/bad ring/); // a longitude with no latitude
    expect(() => decodeRing('g')).toThrow(/bad ring/); // a continuation digit with nothing after it
    expect(() => decodeRing('中中')).toThrow(/bad ring/);
    expect(() => decodeRing('A=')).toThrow(/bad ring/);
  });
});

describe('saved scores and mastery records', () => {
  it('a version-1 save drops the scores of the reused 八下 lessons and their unit tests; version 2 keeps everything', () => {
    const scores = { 'g8b-1': [1, 2], 'test:g8b-6': [3, 4], 'g8b-7': [5, 5], 'g8b-10': [1, 1], 'test:g8b-7': [2, 2], 'chapter:qin': [1, 1] };
    expect(Object.keys(cleanScores(scores, 1)).sort()).toEqual(['chapter:qin', 'g8b-10', 'g8b-7', 'test:g8b-7']);
    expect(cleanScores(scores, 2)).toBe(scores);
  });

  it('isMasteryRec accepts only whole non-negative counts and finite times', () => {
    expect(isMasteryRec({ r: 0 })).toBe(true);
    expect(isMasteryRec({ r: 2, s: 1, l: 2, m: 3, d: '2026-11-02' })).toBe(true);
    for (const bad of [null, [], 'x', { r: 1.5 }, { r: '1' }, {}, { r: 1, s: Number.NaN }, { r: 1, m: Infinity }, { r: 1, d: 20261102 }])
      expect(isMasteryRec(bad), JSON.stringify(bad)).toBe(false);
  });
});

describe('mastery day boundaries (local days)', () => {
  const at = (d: number, h: number, m = 0) => new Date(2026, 10, d, h, m).getTime();

  it('a right answer just before and just after local midnight counts as two days', () => {
    const x = answered(answered(undefined, true, at(10, 23, 59)), true, at(11, 0, 1));
    expect(x.r).toBe(2);
    expect(x.d).toBe('2026-11-11');
    expect(level(x, at(11, 0, 1))).toBe('mastered');
  });

  it('two right answers in one local day count once, however far apart', () => {
    const x = answered(answered(undefined, true, at(10, 0, 1)), true, at(10, 23, 59));
    expect(x.r).toBe(1);
    expect(level(x, at(10, 23, 59))).toBe('practised');
  });

  it('a miss after a right answer in the same millisecond is weak; seen keeps the first sighting', () => {
    const t = at(10, 9);
    expect(level(answered(answered(undefined, true, t), false, t), t)).toBe('weak');
    const s = seen(undefined, t);
    expect(seen(s, t + 1000)).toBe(s);
  });

  it('review lists weak items before due ones, oldest right answer first, a never-right miss at the front', () => {
    const t = at(20, 12);
    const recs: Record<string, MasteryRec> = {
      late: answered(answered(undefined, true, at(15, 9)), false, at(19, 9)),
      early: answered(answered(undefined, true, at(12, 9)), false, at(19, 9)),
      never: answered(undefined, false, at(19, 9)),
      due: answered(undefined, true, at(1, 9)),
      fresh: answered(undefined, true, at(19, 9)),
    };
    expect(dueToday(Object.keys(recs), recs, t)).toEqual(['never', 'early', 'late', 'due']);
  });
});

describe('weekly report across month and year ends', () => {
  it('a week ending 1 March of a leap year runs from 24 February through 29 February', () => {
    const now = new Date(2028, 2, 1, 0, 30).getTime();
    const r = makeReport({ mastery: {}, days: { '2028-02-29': 2, '2028-02-28': 1, '2028-02-26': 4 }, scores: {}, now });
    expect(r.week.map(([k]) => k)).toEqual(['2028-02-24', '2028-02-25', '2028-02-26', '2028-02-27', '2028-02-28', '2028-02-29', '2028-03-01']);
    expect(r.answers).toBe(7);
    // nothing yet today: the streak runs back from yesterday
    expect(r.streak).toBe(2);
  });

  it('the week before reaches back over New Year, late in the evening of 2 January', () => {
    const now = new Date(2027, 0, 2, 23, 59).getTime();
    expect(dayKey(now)).toBe('2027-01-02');
    const r = makeReport({ mastery: {}, days: { '2027-01-02': 1, '2027-01-01': 1, '2026-12-31': 1, '2026-12-27': 5, '2026-12-26': 3, '2026-12-19': 9 }, scores: {}, now });
    expect(r.week[0][0]).toBe('2026-12-27');
    expect(r.answers).toBe(8);
    expect(r.answersPrev).toBe(3);
    expect(r.streak).toBe(3);
  });
});
