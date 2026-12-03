import { expect } from 'vitest';
import { BOOKS, UNITS } from '../../src/shared/data/curriculum.ts';
import { EVENT } from '../../src/shared/data/events.ts';
import { PLACE } from '../../src/shared/data/places.ts';
import { POLITY } from '../../src/shared/data/polities.ts';
import type { I18n, Lesson } from '../../src/shared/data/types.ts';

const CJK = /[㐀-鿿]/;
/** English without Chinese characters, Chinese with them. */
export const bilingual = (s: I18n | undefined, where: string): void => {
  expect(s, where).toBeTruthy();
  expect(s!.zh, where).toMatch(CJK);
  expect(s!.en ?? '', where).not.toMatch(CJK);
  expect((s!.en ?? '').trim().length, where).toBeGreaterThan(1);
};

/** The content rules every lesson follows (docs/design/course.md). */
export function checkLesson(l: Lesson): void {
  expect(BOOKS[l.book], l.id).toBeTruthy();
  expect(UNITS.some(u => u.book === l.book && u.unit === l.unit), `${l.id} unit`).toBe(true);
  bilingual(l.title, l.id); bilingual(l.blurb, l.id);
  expect(l.minutes, l.id).toBeGreaterThan(0);
  expect(l.steps.length, l.id).toBeGreaterThanOrEqual(3);
  expect(l.checks.length, l.id).toBeGreaterThanOrEqual(3);
  expect(l.keys.length, l.id).toBeGreaterThanOrEqual(2);
  l.keys.forEach((k, i) => bilingual(k, `${l.id} key ${i}`));
  expect(l.steps.some(s => s.body), `${l.id} has a written step`).toBe(true);
  expect(l.checks.some(c => 'q' in c), `${l.id} has a written question`).toBe(true);
  l.steps.forEach((s, i) => {
    const w = `${l.id} step ${i}`;
    if (s.ev) expect(EVENT.get(s.ev), `${w} event ${s.ev}`).toBeTruthy();
    else { bilingual(s.title, w); bilingual(s.body, w); expect(s.year ?? null, w).not.toBeNull(); }
    if (s.title) bilingual(s.title, w);
    if (s.body) bilingual(s.body, w);
    if (s.polity) expect(POLITY.get(s.polity), `${w} polity ${s.polity}`).toBeTruthy();
    if (s.at) {
      const [lon, lat, d] = s.at;
      expect(lon, w).toBeGreaterThan(60); expect(lon, w).toBeLessThan(150);
      expect(lat, w).toBeGreaterThan(5); expect(lat, w).toBeLessThan(60);
      if (d != null) { expect(d, w).toBeGreaterThan(4); expect(d, w).toBeLessThan(200); }
    }
    expect(!!(s.ev || s.at || s.polity), `${w} frames nothing`).toBe(true);
  });
  l.checks.forEach((c, i) => {
    const w = `${l.id} check ${i}`;
    if ('q' in c) {
      bilingual(c.q, w); bilingual(c.why, w);
      expect(c.options.length, w).toBeGreaterThanOrEqual(3);
      expect(c.options.length, w).toBeLessThanOrEqual(5);
      c.options.forEach(o => bilingual(o, w));
      expect(new Set(c.options.map(o => o.zh)).size, w).toBe(c.options.length);
      expect(new Set(c.options.map(o => o.en)).size, w).toBe(c.options.length);
      expect(Number.isInteger(c.answer) && c.answer >= 0 && c.answer < c.options.length, w).toBe(true);
      if (c.ev) expect(EVENT.get(c.ev), `${w} event ${c.ev}`).toBeTruthy();
    } else if ('order' in c) {
      expect(c.order.length, w).toBeGreaterThanOrEqual(3);
      expect(c.order.length, w).toBeLessThanOrEqual(5);
      const evs = c.order.map(id => EVENT.get(id));
      evs.forEach((e, k) => expect(e, `${w} ${c.order[k]}`).toBeTruthy());
      expect(new Set(evs.map(e => e!.year)).size, `${w} distinct years`).toBe(c.order.length);
      if (c.why) bilingual(c.why, w);
    } else {
      expect(EVENT.get(c.where) ?? PLACE.get(c.where), `${w} where ${c.where}`).toBeTruthy();
      if (c.tol != null) { expect(c.tol, w).toBeGreaterThanOrEqual(100); expect(c.tol, w).toBeLessThanOrEqual(1000); }
      if (c.why) bilingual(c.why, w);
    }
  });
}

type Choice = { q: I18n; options: I18n[]; answer: number };
const longerBy = (c: Choice, l: 'zh' | 'en', margin: number) =>
  c.options.every((o, j) => j === c.answer || o[l].length + margin < c.options[c.answer][l].length);
const ratio = (c: Choice, l: 'zh' | 'en') =>
  c.options[c.answer][l].length / Math.max(...c.options.filter((_, j) => j !== c.answer).map(o => o[l].length));
/**
 * Written multiple-choice questions must not give the answer away by its length. With four options the right one is
 * the longest about a quarter of the time by chance; an authored set stays at or under `share` in Chinese (strictly
 * longest) and in English (longest by more than 3 characters), and no answer is over half as long again as every
 * wrong option in both languages at once.
 */
export function noLengthGiveaway(checks: Choice[], share: number): void {
  expect(checks.length).toBeGreaterThan(0);
  const zh = checks.filter(c => longerBy(c, 'zh', 0)).length / checks.length;
  const en = checks.filter(c => longerBy(c, 'en', 3)).length / checks.length;
  expect(zh, 'zh: answer strictly the longest').toBeLessThanOrEqual(share);
  expect(en, 'en: answer the longest by > 3 characters').toBeLessThanOrEqual(share);
  for (const c of checks) expect(Math.min(ratio(c, 'zh'), ratio(c, 'en')), c.q.zh).toBeLessThanOrEqual(1.5);
}
