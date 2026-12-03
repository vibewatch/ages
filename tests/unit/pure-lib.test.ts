import { afterEach, describe, expect, it, vi } from 'vitest';
import { readLink, writeLink, shareUrl, type LinkState } from '../../src/client/lib/link.ts';
import { Progress, load, save } from '../../src/client/lib/storage.ts';
import { wikiLink } from '../../src/client/lib/wikipedia.ts';
import { cursorHome, stepCursor } from '../../src/client/scene/pickcursor.ts';
import { nextOpen } from '../../src/client/ui/dom.ts';
import { dict, kindName, setLang, t, type Key } from '../../src/client/lib/i18n.ts';
import { importedEvents, personNamed, shortTitle } from '../../src/shared/data/corpus.ts';
import { EVENTS } from '../../src/shared/data/events.ts';
import type { HistEvent, Snapshot } from '../../src/shared/data/types.ts';
import { SNAPSHOTS } from '../../src/shared/data/territories.ts';
import { mapQuestionFromKey } from '../../src/shared/lib/mapread.ts';

import { compareYearOf, snapEnd } from '../../src/shared/lib/chronicle.ts';
import { years } from '../../src/shared/lib/course.ts';
import { rng } from '../../src/shared/lib/quiz.ts';
import { parseYearQuery } from '../../src/shared/lib/search.ts';
import { addYears, clampYear, formatYear, normYear, YEAR_MAX, YEAR_MIN } from '../../src/shared/lib/timeline.ts';

/** review keys that still name live map questions, so a save holding them is not stale (and a record under one is
 * dropped only when the record itself is bad) */
const LIVE_MAP_KEYS = SNAPSHOTS.map(s => `map:period:${s.id}`).filter(k => mapQuestionFromKey(k));
const LIVE_MAP_KEY = LIVE_MAP_KEYS[0];

afterEach(() => vi.unstubAllGlobals());

describe('years without a year 0', () => {
  it('formatYear handles rounding, the BCE/CE line and the prehistory cut-over', () => {
    expect(formatYear(-0.6, 'en')).toBe('1 BCE');
    expect(formatYear(-0.4, 'en')).toBe('1 CE');
    expect(formatYear(-1, 'zh')).toBe('前1年');
    expect(formatYear(-221, 'zh', { short: true })).toBe('前221');
    expect(formatYear(-221, 'en', { short: true })).toBe('221 BCE');
    expect(formatYear(999, 'en')).toBe('999 CE');
    expect(formatYear(999, 'en', { short: true })).toBe('999');
    expect(formatYear(1000, 'en')).toBe('1000');
    expect(formatYear(618, 'zh', { short: true })).toBe('618');
    // -10 000 is still a calendar year; earlier reads "years ago"
    expect(formatYear(-10_000, 'en')).toBe('10000 BCE');
    expect(formatYear(-10_001, 'en')).toBe('c. 10,000 years ago');
    expect(formatYear(-15_000, 'zh')).toBe('约1.5万年前');
    expect(formatYear(-50_000, 'en')).toBe('c. 50,000 years ago');
    expect(formatYear(-700_000, 'zh')).toBe('约70万年前');
    expect(formatYear(-1_250_000, 'en')).toBe('c. 1.25 million years ago');
  });

  it('formatYear never prints "1000,000 years ago" just under a million', () => {
    for (const y of [-999_499, -999_500, -999_999]) expect(formatYear(y, 'en')).not.toMatch(/1000,000/);
    expect(formatYear(-999_999, 'en')).toBe('c. 1 million years ago');
  });

  it('addYears steps across the BCE/CE line and inverts itself', () => {
    expect(addYears(-5, 5)).toBe(1);
    expect(addYears(1, -5)).toBe(-5);
    expect(addYears(-1, -1)).toBe(-2);
    expect(addYears(-1, 0)).toBe(-1);
    expect(addYears(-100, 200)).toBe(101);
    for (const y of [-2070, -221, -2, -1, 1, 2, 9, 618, 1949]) {
      for (const n of [-300, -10, -1, 1, 10, 300]) {
        const z = addYears(y, n);
        expect(z, `${y}+${n}`).not.toBe(0);
        expect(addYears(z, -n), `${y}+${n}-${n}`).toBe(y);
      }
    }
  });

  it('normYear and clampYear never give 0', () => {
    expect(normYear(-0.49)).toBe(1);
    expect(normYear(-0.5)).toBe(1); // Math.round(-0.5) is -0
    expect(normYear(-0.51)).toBe(-1);
    expect(clampYear(-Infinity)).toBe(YEAR_MIN);
    expect(clampYear(Infinity)).toBe(YEAR_MAX);
    for (const y of [-0.4, 0, 0.4, YEAR_MIN - 1, YEAR_MAX + 1]) {
      const c = clampYear(y);
      expect(c).not.toBe(0);
      expect(c).toBeGreaterThanOrEqual(YEAR_MIN);
      expect(c).toBeLessThanOrEqual(YEAR_MAX);
    }
  });

  it('parseYearQuery rejects year 0 and out-of-range years in every notation', () => {
    for (const q of ['前0年', '0 BCE', '-0', '公元0年', '2026', '前1700001年', '1700001 bce', '']) expect(parseYearQuery(q), q).toBeNull();
    expect(parseYearQuery(' 1 bc ')).toBe(-1);
    expect(parseYearQuery('- 1700000')).toBe(-1_700_000);
    expect(parseYearQuery('公元 618')).toBe(618);
    expect(parseYearQuery('618 AD')).toBe(618);
  });

  it('course year options stay on the event’s side of the BCE/CE line, skip 0 and are distinct', () => {
    for (const y of [-5000, -1001, -1000, -60, -3, -1, 1, 3, 40, 1799, 1800, 1949]) {
      for (let seed = 1; seed <= 20; seed++) {
        const opts = years(y, rng(seed));
        expect(opts, `${y}/${seed}`).toContain(y);
        expect(new Set(opts).size).toBe(opts.length);
        expect(opts.length).toBe(4);
        for (const o of opts) {
          expect(o).not.toBe(0);
          expect(o < 0).toBe(y < 0);
        }
      }
    }
  });

  it('course year options for any event never lie past the end of the timeline', () => {
    for (const e of EVENTS.filter(e => e.year > 1990)) {
      for (let seed = 1; seed <= 10; seed++) for (const o of years(e.year, rng(seed))) expect(o, e.id).toBeLessThanOrEqual(YEAR_MAX);
    }
  });
});

describe('deep links: writeLink → readLink', () => {
  const stubLocation = () => {
    const loc = { hash: '', search: '', pathname: '/ages/', href: 'https://x.test/ages/' };
    vi.stubGlobal('location', loc);
    vi.stubGlobal('history', {
      replaceState: (_: unknown, __: string, url: string) => {
        const u = new URL(url, 'https://x.test' + loc.pathname + loc.search);
        loc.hash = u.hash;
        loc.search = u.search;
        loc.href = u.href;
      },
    });
    return loc;
  };
  const roundTrip = (s: LinkState): LinkState => { const loc = stubLocation(); writeLink(s); return readLink(loc.hash, loc.search); };

  it('round-trips each kind of subject with year, compare, trail and language', () => {
    const cases: LinkState[] = [
      { event: 'qin_unify', lang: 'zh' },
      { episode: 'qin-unify' },
      { lesson: 'g7a-1', lang: 'en' },
      { era: 'tang', year: 669 },
      { place: 'kaifeng', year: -221 },
      { person: 'sushi' },
      { life: 'polo' },
      { journey: 'xuanzang' },
      { year: -1, compare: 1 },
      { year: -1_700_000 },
      { event: 'pangeng', trail: 'capitals', trailStop: 2, lang: 'zh' },
      { trail: 'capitals' },
      { event: 'a b&c=d#e' },
    ];
    for (const s of cases) expect(roundTrip(s), JSON.stringify(s)).toEqual(s);
  });

  it('keeps only the strongest subject and drops a leading trail stop', () => {
    expect(roundTrip({ lesson: 'l', episode: 'ep', event: 'e', place: 'p', year: 5 })).toEqual({ lesson: 'l' });
    expect(roundTrip({ event: 'e', year: 100 })).toEqual({ event: 'e' });
    expect(roundTrip({ trail: 't', trailStop: 0 })).toEqual({ trail: 't' });
    expect(roundTrip({ year: 220.6 })).toEqual({ year: 221 });
    expect(roundTrip({ year: 5, compare: NaN })).toEqual({ year: 5 });
  });

  it('an empty state clears the hash; shareUrl drops device-only flags', () => {
    const loc = stubLocation();
    loc.hash = '#e=x';
    loc.search = '?lowfx=1';
    writeLink({});
    expect(loc.hash).toBe('');
    expect(loc.search).toBe('?lowfx=1');
    loc.href = 'https://x.test/ages/?lowfx=1&a=2#e=chibi';
    expect(shareUrl()).toBe('https://x.test/ages/?a=2#e=chibi');
  });
});

describe('storage with corrupt or foreign data', () => {
  const stubStore = (data: Record<string, string>) => {
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => (k in data ? data[k] : null),
      setItem: (k: string, v: string) => { data[k] = v; },
    });
    return data;
  };

  it('load falls back to the default for unparsable or mistyped values', () => {
    stubStore({
      'ages:bad-json': '{not json', 'ages:arr': '[1,2]', 'ages:obj': '{"a":1}', 'ages:str': '"x"', 'ages:null': 'null',
      'ages:inf': '1e999', 'ages:num': '7', 'ages:empty': '',
    });
    expect(load('bad-json', { a: 0 })).toEqual({ a: 0 });
    expect(load('arr', { a: 0 })).toEqual({ a: 0 }); // array where an object is expected
    expect(load<number[]>('obj', [])).toEqual([]); // object where an array is expected
    expect(load('str', 3)).toBe(3);
    expect(load('null', { a: 0 })).toEqual({ a: 0 });
    expect(load('inf', 0)).toBe(0);
    expect(load('num', 0)).toBe(7);
    expect(load('empty', 'd')).toBe('d');
    expect(load('missing', 'd')).toBe('d');
    // a null default accepts any parsed value; a validator decides when given
    expect(load<unknown>('obj', null)).toEqual({ a: 1 });
    expect(load<string | null>('str', null, v => v === 'zh' || v === 'en')).toBeNull();
  });

  it('Progress keeps the good entries of a damaged save and ignores the rest', () => {
    stubStore({
      'ages:watched': '["a", 3, null, "b"]',
      'ages:learned': '{"oops":true}',
      'ages:mistakes': 'garbage',
      'ages:quizBest': '"12"',
      'ages:lessons': '{"ok":[2,3],"neg":[-1,3],"zero":[0,0],"over":[4,3],"short":[1],"str":"x"}',
      'ages:spaced': JSON.stringify({ [LIVE_MAP_KEY]: { box: 1, due: null }, [LIVE_MAP_KEYS[1]]: { box: -1, due: null }, [LIVE_MAP_KEYS[2]]: { box: 0.5, due: 1 }, [LIVE_MAP_KEYS[3]]: { box: 0, due: 'x' } }),
      'ages:lastLesson': '{"id":"","phase":"steps","step":0}',
      'ages:days': '[1,2]',
      'ages:mastery': '"x"',
    });
    const p = new Progress();
    expect([...p.watched]).toEqual(['a', 'b']);
    expect(p.learned.size).toBe(0);
    expect(p.mistakes.size).toBe(0);
    expect(p.best).toBe(0);
    expect(p.scores).toEqual({ ok: [2, 3] });
    expect(p.spaced).toEqual({ [LIVE_MAP_KEY]: { box: 1, due: null } });
    expect(p.lastLesson).toBeNull();
    expect(p.days).toEqual({});
    expect(p.mastery).toEqual({});
  });

  it('importData rejects malformed backups without touching state', () => {
    stubStore({});
    const p = new Progress();
    p.watch('kept');
    const base = { version: 1, exportedAt: '', watched: [], learned: [], quizBest: 0, lessons: {}, mistakes: [], lastLesson: null };
    for (const bad of ['', 'null', '[]', '{}', JSON.stringify({ ...base, version: 3 }), JSON.stringify({ ...base, watched: [1] }),
      JSON.stringify({ ...base, quizBest: -1 }), JSON.stringify({ ...base, lessons: [] }), JSON.stringify({ ...base, lastLesson: { id: 'x', phase: 'nope', step: 0 } })]) {
      expect(p.importData(bad), bad).toBe(false);
    }
    expect([...p.watched]).toEqual(['kept']);
    expect(p.importData(JSON.stringify({ ...base, lessons: { a: [1, 2], b: 'x' } }))).toBe(true);
    expect(p.scores).toEqual({ a: [1, 2] });
    expect(p.watched.size).toBe(0);
  });

  it('importData restores an older backup whole: parts it lacks (spaced, mastery, days) come back empty', () => {
    const data = stubStore({});
    const p = new Progress();
    p.answer('when:qin_unify', false, ['qin_unify']);
    expect(Object.keys(p.days).length).toBe(1);
    const old = { version: 1, exportedAt: '', watched: ['chibi'], learned: [], quizBest: 3, lessons: {}, mistakes: ['x'], lastLesson: null };
    expect(p.importData(JSON.stringify(old))).toBe(true);
    expect([p.days, p.mastery, p.spaced]).toEqual([{}, {}, {}]);
    expect(data['ages:days']).toBe('{}');
    // a days part of the wrong kind is refused like the other maps, with nothing applied
    expect(p.importData(JSON.stringify({ ...old, watched: [], days: [1] }))).toBe(false);
    expect([...p.watched]).toEqual(['chibi']);
  });

  it('importData puts the earlier progress back when storage takes only part of a backup', () => {
    const data: Record<string, string> = {};
    let room = true;
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => (k in data ? data[k] : null),
      setItem: (k: string, v: string) => { if (!room && v.length > 50) throw new Error('quota'); data[k] = v; },
    });
    const p = new Progress();
    p.watch('kept');
    room = false;
    const big = { version: 1, exportedAt: '', watched: Array.from({ length: 20 }, (_, i) => `event-${i}`), learned: [], quizBest: 1, lessons: {} };
    expect(p.importData(JSON.stringify(big))).toBe(false);
    expect(p.importFull).toBe(true);
    expect([...p.watched]).toEqual(['kept']);
    expect(p.best).toBe(0);
    expect([data['ages:watched'], data['ages:quizBest']]).toEqual(['["kept"]', '0']);
    room = true;
    expect(p.importData(JSON.stringify(big))).toBe(true);
    expect(p.importFull).toBe(false);
    expect(p.watched.size).toBe(20);
  });

  it('importData holds for the visit when storage is blocked altogether', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('blocked'); },
    });
    const p = new Progress();
    expect(p.importData(JSON.stringify({ version: 1, exportedAt: '', watched: ['a'], learned: [], quizBest: 0, lessons: {} }))).toBe(true);
    expect([...p.watched]).toEqual(['a']);
  });

  it('save then load round-trips through the store', () => {
    const data = stubStore({});
    save('rt', { a: [1, 'b'] });
    expect(data['ages:rt']).toBe('{"a":[1,"b"]}');
    expect(load('rt', {})).toEqual({ a: [1, 'b'] });
  });
});

describe('i18n', () => {
  it('every string has both languages with the same placeholders', () => {
    for (const [k, v] of Object.entries(dict) as [Key, { zh: string; en: string }][]) {
      expect(v.zh, k).toBeTruthy();
      expect(v.en, k).toBeTruthy();
      const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
      expect(vars(v.zh), k).toEqual(vars(v.en));
    }
  });

  it('t fills placeholders in the current language and setLang switches it', () => {
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => {} });
    vi.stubGlobal('document', { documentElement: { lang: '' } });
    const key = (Object.keys(dict) as Key[]).find(k => /\{\w+\}/.test(dict[k].en))!;
    expect(key).toBeTruthy();
    const names = [...dict[key].en.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
    const vars = Object.fromEntries(names.map((n, i) => [n, `V${i}`]));
    for (const l of ['zh', 'en'] as const) {
      setLang(l);
      expect(document.documentElement.lang).toBe(l === 'zh' ? 'zh-CN' : 'en');
      const s = t(key, vars);
      expect(s).not.toMatch(/\{\w+\}/);
      for (const v of Object.values(vars)) expect(s).toContain(v);
      expect(t(key)).toBe(dict[key][l]); // missing vars leave the template alone
      expect(kindName('war')).toBe(l === 'zh' ? '战争' : 'War');
    }
  });
});

describe('data helpers', () => {
  it('shortTitle cuts at the first clause and truncates long heads', () => {
    expect(shortTitle({ zh: '秦灭六国：统一中国', en: 'Qin unifies China: the end of the Warring States' })).toEqual({ zh: '秦灭六国', en: 'Qin unifies China' });
    expect(shortTitle({ zh: '短', en: 'Short' })).toEqual({ zh: '短', en: 'Short' });
    expect(shortTitle({ zh: '甲 — 乙', en: 'War begins — the north falls' }).en).toBe('War begins');
    const long = shortTitle({ zh: '一二三四五六七八九十一二三四五六、七八九十一二三四五', en: 'x'.repeat(80) });
    expect(long.zh).toBe('一二三四五六七八九十一二三四五六…'); // the dangling 、 is dropped
    expect(long.zh.endsWith('…')).toBe(true);
    expect(long.zh).not.toMatch(/[，,、\s]…$/);
    expect(long.en.length).toBe(64);
    // a leading separator leaves an empty head: the whole text is used
    expect(shortTitle({ zh: '：后文', en: ': rest' })).toEqual({ zh: '：后文', en: ': rest' });
  });

  it('personNamed resolves names, aliases, parenthesised forms and title-plus-name labels', () => {
    const p = personNamed('朱元璋');
    expect(p).toBeDefined();
    expect(personNamed('朱元璋（明太祖）')).toBe(p);
    expect(personNamed('明太祖(朱元璋)')).toBe(p);
    expect(personNamed('不存在的人')).toBeUndefined();
    expect(personNamed('')).toBeUndefined();
  });

  it('importedEvents hides a chronicle entry told by a nearby curated event within a year', () => {
    const all = importedEvents([]);
    const m = all.find(e => e.year < 0 && e.year > -1000)!;
    const curated = (dy: number, dlon: number): HistEvent => ({ ...m, id: 'c', year: m.year + dy, lon: m.lon + dlon, source: undefined });
    const has = (c: HistEvent) => importedEvents([c]).some(e => e.id === m.id);
    expect(has(curated(0, 0))).toBe(false);
    expect(has(curated(1, 1.4))).toBe(false);
    expect(has(curated(-1, 0))).toBe(false);
    expect(has(curated(2, 0))).toBe(true);
    expect(has(curated(0, 3))).toBe(true);
  });

  it('compareYearOf keeps a comparable year, folds year 0 to 1 CE and drops years no territorial phase covers', () => {
    expect(compareYearOf(-221)).toBe(-221);
    expect(compareYearOf(0)).toBe(1);
    expect(compareYearOf(-2070)).toBe(-2070);
    expect(compareYearOf(-5000)).toBeNull();
    expect(compareYearOf(YEAR_MIN - 1)).toBeNull();
    expect(compareYearOf(YEAR_MAX + 50)).toBe(YEAR_MAX);
    expect(compareYearOf(null)).toBeNull();
    expect(compareYearOf(undefined)).toBeNull();
    expect(compareYearOf(Number.NaN)).toBeNull();
  });

  it('snapEnd stops at its own end, the year before the next phase, or the end of the timeline', () => {
    const s = (id: string, year: number, end?: number) => ({ id, year, end, name: { zh: id, en: id }, regions: [] }) as unknown as Snapshot;
    const a = s('a', -221), b = s('b', -206, -100), c = s('c', 1949);
    const list = [a, b, c];
    expect(snapEnd(a, list)).toBe(-207);
    expect(snapEnd(b, list)).toBe(-100);
    expect(snapEnd(c, list)).toBe(2025);
  });

  it('wikiLink falls back to the other language, then to the home page', () => {
    expect(wikiLink({ zh: '赤壁之战' }, 'zh')).toContain('zh.wikipedia.org');
    expect(wikiLink({ zh: '赤壁之战' }, 'en')).toContain('zh.wikipedia.org');
    expect(wikiLink({ en: 'Battle of Red Cliffs' }, 'zh')).toContain('en.wikipedia.org');
    expect(wikiLink({}, 'en')).toMatch(/^https:\/\/en\.wikipedia\.org\/$/);
  });
});

describe('keyboard answers on the map and in ordering questions', () => {
  const box = { w: 800, h: 600 };

  it('starts the map pointer in the middle of the free map and moves it by arrows, further with Shift', () => {
    const at = cursorHome(box);
    expect(at).toEqual({ x: 400, y: 300 });
    expect(stepCursor(at, 'ArrowRight', false, box)).toEqual({ x: 412, y: 300 });
    expect(stepCursor(at, 'ArrowUp', true, box)).toEqual({ x: 400, y: 240 });
    expect(stepCursor(at, 'Enter', false, box)).toBeNull();
    expect(stepCursor(at, 'a', false, box)).toBeNull();
  });

  it('keeps the map pointer inside the free part of the map (never under the column)', () => {
    expect(stepCursor({ x: 795, y: 5 }, 'ArrowRight', true, box)).toEqual({ x: 790, y: 10 });
    expect(stepCursor({ x: 12, y: 590 }, 'ArrowDown', true, box)).toEqual({ x: 12, y: 590 });
    expect(stepCursor({ x: 12, y: 300 }, 'ArrowLeft', true, box)).toEqual({ x: 10, y: 300 });
    // a tiny free area: the pointer stays at its inner edge rather than going negative
    expect(stepCursor({ x: 10, y: 10 }, 'ArrowRight', false, { w: 8, h: 8 })).toEqual({ x: 10, y: 10 });
  });

  it('passes focus to the next item still to place, wrapping, and to none once all are placed', () => {
    expect(nextOpen([false, true, true], 0)).toBe(1);
    expect(nextOpen([true, false, false], 2)).toBe(0);
    expect(nextOpen([false, false, true, false], 3)).toBe(2);
    expect(nextOpen([false, false, false], 1)).toBe(-1);
    expect(nextOpen([], 0)).toBe(-1);
  });
});
