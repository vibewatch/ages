/**
 * Textbook tags (统编版 book + unit) wherever they appear — curated events (`c: 'g8a.2 hs1.5'`), episodes' `textbook`,
 * lessons (textbook and path), chapters, a step's cited source — name units that exist, sit in the unit's years and
 * agree with each other. Guards the re-tagging of 八上 (2025: seven units) and 八下 (2026: seven units in time order).
 */
import { describe, expect, it } from 'vitest';
import { BOOKS, UNITS, unitOf } from '../../src/shared/data/curriculum.ts';
import { CHAPTERS } from '../../src/shared/data/chapters.ts';
import { EVENT, EVENTS } from '../../src/shared/data/events.ts';
import { EPISODES } from '../../src/shared/data/episodes/index.ts';
import { LESSON, LESSONS, PATH_LESSONS, liveLesson, unitLessons } from '../../src/shared/data/lessons/index.ts';
import { courseLessons, unitTest } from '../../src/shared/lib/course.ts';
import type { Book, CurriculumRef, HistEvent } from '../../src/shared/data/types.ts';

const tag = (c: CurriculumRef) => `${c.book}.${c.unit}`;
const has = (e: HistEvent, book: Book, unit: number) => e.curriculum.some(c => c.book === book && c.unit === unit);

/** Events taught in a unit whose years lie outside it, on purpose. */
const OUT_OF_RANGE: Record<string, string> = {
  'guandu g7a.4': 'the Three Kingdoms lesson opens with Guandu (200), before the unit’s 220',
  'guandu hs1.2': 'as in 七上: 纲要 lesson 5 opens the Three Kingdoms with Guandu',
  'chibi g7a.4': 'the Three Kingdoms lesson tells Chibi (208), which fixed the three-way split',
  'chibi hs1.2': 'as in 七上: Chibi leads into the Three Kingdoms',
  'humen g8a.1': 'the Opium War lesson opens with the burning of opium at Humen (1839)',
  'humen hs1.5': 'as in 八上: Humen opens the Opium War',
  'keju_end g8a.2': '八上 2025 tells the end of the examinations (1905) in lesson 6 with the Imperial University',
  'neimenggu g8b.1': 'the Inner Mongolia Autonomous Region (1947) is where 八下 starts regional ethnic autonomy',
  'neimenggu hs1.9': 'as in 八下: the first autonomous region opens ethnic autonomy under the PRC',
};

/** Path-lesson steps on an event the event's tags do not put in the lesson's unit. */
const STEP_ELSEWHERE: Record<string, string> = {};

const CN_NUM = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一'];
const CITED: [RegExp, (m: RegExpMatchArray) => CurriculumRef][] = [
  [/统编版([七八])年级([上下])册第([一二三四五六七八九十]+)单元/g, m => ({ book: `g${m[1] === '七' ? 7 : 8}${m[2] === '上' ? 'a' : 'b'}` as Book, unit: CN_NUM.indexOf(m[3]) })],
  [/《中外历史纲要（上）》第([一二三四五六七八九十]+)单元/g, m => ({ book: 'hs1', unit: CN_NUM.indexOf(m[1]) })],
];

describe('textbook tags', () => {
  it('every unit range is sound and a book’s units leave no gap in its years', () => {
    for (const b of Object.keys(BOOKS) as Book[]) {
      const us = UNITS.filter(u => u.book === b);
      expect(us.map(u => u.unit), b).toEqual(us.map((_, i) => i + 1));
      us.forEach((u, i) => {
        expect(u.range[0], tag(u)).toBeLessThan(u.range[1]);
        if (i > 0) expect(u.range[0], `${tag(u)} starts after ${tag(us[i - 1])} ends`).toBeLessThanOrEqual(us[i - 1].range[1] + 1);
      });
    }
    // 八上 2025 has seven units; 八下 2026 has seven
    expect(UNITS.filter(u => u.book === 'g8a').length).toBe(7);
    expect(UNITS.filter(u => u.book === 'g8b').length).toBe(7);
    // 《纲要》上, revised edition: eleven units, unit 11 the new era from 2012
    expect(UNITS.filter(u => u.book === 'hs1').length).toBe(11);
    expect(unitOf('hs1', 10)!.range[1]).toBe(2012);
  });

  it('an event’s tags name real units, and its years fall in each unit (or it is a listed exception)', () => {
    const used = new Set<string>();
    for (const e of EVENTS) for (const c of e.curriculum) {
      const u = unitOf(c.book, c.unit);
      expect(u, `${e.id} ${tag(c)}`).toBeTruthy();
      const inside = (e.end ?? e.year) >= u!.range[0] && e.year <= u!.range[1];
      const key = `${e.id} ${tag(c)}`;
      if (key in OUT_OF_RANGE) { used.add(key); expect(inside, `${key} is listed as an exception but now fits`).toBe(false); }
      else expect(inside, `${key}: ${e.year}${e.end ? '–' + e.end : ''} outside ${u!.range.join('–')}`).toBe(true);
    }
    expect(Object.keys(OUT_OF_RANGE).filter(k => !used.has(k)), 'stale exceptions').toEqual([]);
  });

  it('an episode’s textbook units exist and overlap its span', () => {
    for (const ep of EPISODES) {
      expect(ep.textbook.length, ep.id).toBeGreaterThan(0);
      expect(new Set(ep.textbook.map(tag)).size, ep.id).toBe(ep.textbook.length);
      for (const c of ep.textbook) {
        const u = unitOf(c.book, c.unit);
        expect(u, `${ep.id} ${tag(c)}`).toBeTruthy();
        expect(ep.span[1] >= u!.range[0] && ep.span[0] <= u!.range[1], `${ep.id} [${ep.span}] vs ${tag(c)} [${u!.range}]`).toBe(true);
      }
    }
  });

  it('every unit has a lesson, a unit test and a few tagged events; every tag can link to a lesson', () => {
    for (const u of UNITS) {
      const t = tag(u);
      expect(unitLessons(u.book, u.unit).length, t).toBeGreaterThanOrEqual(1);
      expect(unitTest(u.book, u.unit, 1).length, t).toBeGreaterThanOrEqual(3);
      const n = EVENTS.filter(e => has(e, u.book, u.unit)).length;
      expect(n, t).toBeGreaterThanOrEqual(3);
    }
  });

  it('lessons name their unit, and their event steps are tagged with it (chronicle entries carry no tags)', () => {
    const used = new Set<string>();
    for (const l of [...LESSONS, ...PATH_LESSONS]) {
      expect(unitOf(l.book, l.unit), l.id).toBeTruthy();
      if (LESSONS.includes(l)) expect(l.id, l.id).toMatch(new RegExp(`^${l.book}-${l.unit}[a-z]?$`));
      for (const s of l.steps) {
        const e = s.ev ? EVENT.get(s.ev) : undefined;
        if (!e || e.source === 'chronicle') continue;
        const key = `${l.id} ${e.id}`;
        if (key in STEP_ELSEWHERE) { used.add(key); continue; }
        expect(has(e, l.book, l.unit), `${key} tagged ${e.curriculum.map(tag).join(' ')}`).toBe(true);
      }
    }
    expect(Object.keys(STEP_ELSEWHERE).filter(k => !used.has(k)), 'stale exceptions').toEqual([]);
  });

  it('a step that cites a textbook unit cites a real one: its lesson’s or its event’s', () => {
    let n = 0;
    for (const l of [...LESSONS, ...PATH_LESSONS]) for (const s of l.steps) {
      if (!s.src) continue;
      for (const [re, ref] of CITED) for (const m of s.src.zh.matchAll(re)) {
        const c = ref(m); n++;
        const w = `${l.id}: ${m[0]}`;
        expect(unitOf(c.book, c.unit), w).toBeTruthy();
        const e = s.ev ? EVENT.get(s.ev) : undefined;
        expect((c.book === l.book && c.unit === l.unit) || (!!e && has(e, c.book, c.unit)), w).toBe(true);
        expect(s.src.en, w).toMatch(new RegExp(`unit ${c.unit}\\b`, 'i'));
        // the English names the same book: Grade 7/8 vol. 1/2 for 初中, Outline (纲要) for 高中
        const en = c.book === 'hs1' ? /Outline/i : new RegExp(`Grade ${c.book[1]} vol\\. ${c.book[2] === 'a' ? 1 : 2}, unit ${c.unit}\\b`);
        expect(s.src.en, w).toMatch(en);
      }
    }
    expect(n).toBeGreaterThan(50);
  });

  it('a step’s source names a textbook only in a form the check above reads', () => {
    // a citation like 第X课, 七下 or 纲要 alone, or an English "Grade 8 … unit 8" without its Chinese, would slip past the
    // unit check: every mention of a textbook must parse as one of the CITED forms, in both languages
    const book = /统编|纲要|[七八]年级|[七八][上下]册|第[一二三四五六七八九十\d]+[课单]/;
    for (const l of [...LESSONS, ...PATH_LESSONS]) for (const [i, s] of l.steps.entries()) {
      if (!s.src) continue;
      const w = `${l.id} step ${i + 1}: ${s.src.zh}`;
      const cited = CITED.reduce((k, [re]) => k + [...s.src!.zh.matchAll(re)].length, 0);
      const named = s.src.zh.split(/\s*·\s*/).filter(part => book.test(part)).length;
      expect(named, w).toBe(cited);
      const enUnits = s.src.en.match(/\b(Grade \d|unit \d+|lesson \d+|PEP)/gi) ?? [];
      expect(enUnits.length > 0, `${w} (en: ${s.src.en})`).toBe(cited > 0);
    }
  });

  it('chapters and old links reach live lessons; the course runs in unit order', () => {
    for (const c of CHAPTERS) for (const id of [...c.lessons, ...c.textbook]) expect(liveLesson(id), `${c.id}: ${id}`).toBeTruthy();
    // a retired id (old 八上 unit 8) still opens its successor from a link, but is not a lesson of its own
    expect(LESSON.get('g8a-8')?.id).toBe('g8a-2b');
    expect(liveLesson('g8a-8')).toBeUndefined();
    expect(LESSONS.some(l => l.book === 'g8a' && l.unit > 7)).toBe(false);
    const ids = courseLessons('middle').map(l => l.id);
    expect(ids.slice(ids.indexOf('g8a-1'), ids.indexOf('g8a-1') + 9)).toEqual(['g8a-1', 'g8a-2', 'g8a-2b', 'g8a-3', 'g8a-4', 'g8a-5', 'g8a-6', 'g8a-7', 'g8b-1']);
    expect(ids.slice(ids.indexOf('g8b-1'))).toEqual(['g8b-1', 'g8b-1b', 'g8b-2', 'g8b-3', 'g8b-4', 'g8b-5', 'g8b-6', 'g8b-7']);
  });
});
