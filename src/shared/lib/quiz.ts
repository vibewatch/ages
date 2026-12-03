import { formatArea, snapPolities } from '../data/areas.ts';
import { ERAS } from '../data/eras.ts';
import { LESSONS } from '../data/lessons/index.ts';
import { PLACE, mapName } from '../data/places.ts';
import { POLITY } from '../data/polities.ts';
import type { Book, HistEvent, I18n, Lang, Place, Snapshot, Year } from '../data/types.ts';
import { SNAPSHOTS } from '../data/territories.ts';
import { CHAPTERS, CHRONICLE, phaseAt, type Phase } from './chronicle.ts';
import { checkByKey } from './checkid.ts';
import { alike, mapQuestionFromKey, type MapQuestion } from './mapread.ts';
import { eraAt, formatYear, YEAR_MAX, YEAR_MIN } from './timeline.ts';

export type Question =
  | { type: 'when'; key?: string; event: string; prompt: I18n; options: number[]; answer: number }
  | { type: 'where'; key?: string; event: string; prompt: I18n; lon: number; lat: number }
  | { type: 'order'; key?: string; events: string[]; prompt: I18n; answer: string[] }
  | { type: 'choice'; key?: string; event?: string; prompt: I18n; options: I18n[]; answer: number; why: I18n }
  | { type: 'locate'; place: string; year: Year; name: I18n; prompt: I18n; hint?: I18n; lon: number; lat: number }
  | MapQuestion;

/** Small seeded PRNG so a quiz can be reproduced from its seed (and tested deterministically). */
export function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
export function shuffle<T>(a: readonly T[], r: () => number): T[] {
  const out = a.slice();
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
export const both = (f: (l: Lang) => string): I18n => ({ zh: f('zh'), en: f('en') });

/** Before this, years are prehistory: too far back for "when" or "order" questions. */
export const PREHISTORY = -10_000;
const QUIZ_SIZE = 8;
const LOCATE_SIZE = 10;
/** An order question puts this many events in time order, every pair more than ORDER_GAP years apart (never a tie). */
const ORDER_SIZE = 4;
const ORDER_GAP = 3;
const WRONG_YEARS = 3;

/** `items` shuffled, but never already in the order `sorted` (a shuffle that came out in order is rotated). */
export function outOfOrder<T>(items: readonly T[], sorted: readonly T[], r: () => number): T[] {
  const set = shuffle(items, r);
  return set.length > 1 && set.every((x, i) => x === sorted[i]) ? [...set.slice(1), set[0]] : set;
}
/** `first` and up to ORDER_SIZE - 1 more events from `pool`, every pair more than ORDER_GAP years apart. */
function spreadOut(first: HistEvent[], pool: HistEvent[], r: () => number): HistEvent[] {
  const chosen = first.slice();
  for (const x of shuffle(pool, r)) {
    if (chosen.length >= ORDER_SIZE) break;
    if (chosen.every(c => Math.abs(c.year - x.year) > ORDER_GAP)) chosen.push(x);
  }
  return chosen;
}

const REVIEW: I18n = { zh: '【错题复习】', en: '[Review] ' };
const prompt = (review: boolean, zh: string, en: string): I18n => (review ? { zh: REVIEW.zh + zh, en: REVIEW.en + en } : { zh, en });
const whereQ = (e: HistEvent, review = false, key?: string): Question => ({ type: 'where', ...(key ? { key } : {}), event: e.id, lon: e.lon, lat: e.lat,
  prompt: prompt(review, `在地图上找到「${e.title.zh}」的发生地`, `Find where “${e.title.en}” happened`) });
const whenQ = (e: HistEvent, r: () => number, review = false, key?: string): Question => ({ type: 'when', ...(key ? { key } : {}), event: e.id, answer: e.year,
  options: shuffle([e.year, ...distractors(e.year, r)], r), prompt: prompt(review, `「${e.title.zh}」发生在哪一年？`, `When did “${e.title.en}” happen?`) });
const orderQ = (chosen: HistEvent[], r: () => number, review = false, key?: string): Question => {
  const answer = chosen.slice().sort((a, b) => a.year - b.year).map(x => x.id);
  return { type: 'order', ...(key ? { key } : {}), events: outOfOrder(chosen.map(x => x.id), answer, r), answer,
    prompt: prompt(review, '按时间先后排列这些事件', 'Put these events in time order') };
};

/** Plausible wrong years: nearby, distinct, on the same side of the BCE/CE line and on the timeline (no year after
 * YEAR_MAX: a future year is plainly wrong). */
function distractors(y: number, r: () => number): number[] {
  const span = y <= -10000 ? Math.max(5000, Math.round(Math.abs(y) * 0.4)) : y < -1000 ? 300 : y < 0 ? 120 : y < 1800 ? 90 : 12;
  const out = new Set<number>();
  let guard = 0;
  while (out.size < WRONG_YEARS && guard++ < 100) {
    let d = Math.round((r() * 2 - 1) * span);
    if (Math.abs(d) < span / 8) continue;
    if (span >= 5000) d = Math.round(d / 1000) * 1000 || 1000;
    else if (span > 50) d = Math.round(d / 5) * 5 || 5;
    const c = y + d;
    // distinct as shown, too: far back, labels round (1.7 million years ago ≈ "c. 1.7 million")
    const shown = (v: number) => `${formatYear(v, 'zh')}|${formatYear(v, 'en')}`;
    const taken = [y, ...out].map(shown);
    if (c !== y && c !== 0 && c >= YEAR_MIN && c <= YEAR_MAX && (y < 0) === (c < 0) && !taken.some(t => t.split('|').some(x => shown(c).split('|').includes(x)))) out.add(c);
  }
  return [...out];
}

/** The event's title carries its own year ("The 1954 Constitution", "1911 Revolution"): a "when" question would give
 * the answer away. */
export function titleGivesYear(e: HistEvent): boolean {
  const re = new RegExp(`(^|\\D)${Math.abs(e.year)}(\\D|$)`);
  return re.test(e.title.zh) || re.test(e.title.en);
}

/** A lane era (Liao, Western Xia, Jin) shares its years with Song: its events are the ones that name it. */
export const LANE_ERA_RE: Record<string, RegExp> = {
  liao: /契丹|辽|耶律|澶渊|燕云/,
  xixia: /西夏|党项|元昊|兴庆/,
  jin: /女真|金朝|金军|完颜|阿骨打|靖康|岳飞|绍兴和议/,
};

/** Builds a quiz from curriculum events (optionally restricted to a textbook or dynasty/era), mixing question types. */
export interface QuizOpts { n?: number; seed?: number; book?: Book; era?: string; range?: [Year, Year]; prefer?: string[] }

/** The events a quiz draws on: a learning-path chapter's years, or the textbook's / era's key events (any china event
 * when an era has too few). */
function quizPool(events: HistEvent[], opts: QuizOpts): HistEvent[] {
  if (opts.range) {
    const [a, b] = opts.range;
    return events.filter(e => e.scope === 'china' && e.weight <= 2 && e.year >= a && e.year <= b);
  }
  const eraObj = opts.era ? ERAS.find(x => x.id === opts.era) : undefined;
  const minYear = eraObj ? eraObj.start : PREHISTORY + 1;
  const inBook = (e: HistEvent) => !opts.book || e.curriculum.some(c => c.book === opts.book);
  const inEra = (e: HistEvent) => !eraObj || (
    e.year >= eraObj.start &&
    e.year <= eraObj.end &&
    (!eraObj.lane || (LANE_ERA_RE[eraObj.id]?.test(e.title.zh + e.summary.zh) ?? true))
  );
  let pool = events.filter(e => e.weight <= 2 && e.year >= minYear && inBook(e) && inEra(e));
  if (eraObj && pool.length < 3) pool = events.filter(e => e.scope === 'china' && e.year >= minYear && inBook(e) && inEra(e));
  if (!pool.length && opts.book && eraObj) pool = events.filter(e => e.scope === 'china' && e.year >= minYear && inEra(e));
  return pool;
}

/** Builds a quiz from curriculum events (optionally restricted to a textbook or dynasty/era), mixing question types:
 * when, where, order in turn. */
export function makeQuiz(events: HistEvent[], opts: QuizOpts = {}): Question[] {
  const r = rng(opts.seed ?? Date.now());
  const pool = quizPool(events, opts);
  const prefer = new Set(opts.prefer ?? []);
  const mixed = shuffle(pool, r);
  const picks = [...mixed.filter(e => prefer.has(e.id)), ...mixed.filter(e => !prefer.has(e.id))].slice(0, opts.n ?? QUIZ_SIZE);
  return picks.map((e, i): Question => {
    const kind = i % 3;
    if (kind === 1) return whereQ(e);
    if (kind === 2) {
      const chosen = spreadOut([e], pool, r);
      if (chosen.length === ORDER_SIZE) return orderQ(chosen, r);
    }
    // a title that names its year would hand out the answer: asked where instead
    return titleGivesYear(e) ? whereQ(e) : whenQ(e, r);
  });
}

/** Today's review as asked: the missed questions (at most 8 when events are due, so those get asked too), then the
 * due events, at most 12 in all. The path's count of today's review is the length of this round, not of the queues. */
export const reviewRound = <T>(missed: readonly T[], due: readonly T[]): T[] => [...missed.slice(0, due.length ? 8 : 12), ...due].slice(0, 12);

/** Builds a targeted mistake-review quiz from missed question keys (`when:`, `where:`, `order:`, `choice:` or legacy event IDs) without inflating normal quiz/lesson scores. */
export function makeMistakeQuiz(events: HistEvent[], mistakeIds: Iterable<string>, seed = Date.now()): Question[] {
  const r = rng(seed);
  const byId = new Map(events.map(e => [e.id, e]));
  const orderPool = events.filter(e => e.weight <= 2 && e.year > PREHISTORY);
  const out: Question[] = [];

  for (const raw of mistakeIds) {
    if (!raw) continue;
    if (raw.startsWith('where:')) {
      const id = raw.slice(6);
      const e = byId.get(id), p = e ? undefined : PLACE.get(id);
      if (e) out.push(whereQ(e, true, raw));
      else if (p) out.push({ type: 'where', key: raw, event: p.id, lon: p.lon, lat: p.lat, prompt: prompt(true, `在地图上找到「${p.name.zh}」的位置`, `Find “${p.name.en}” on the map`) });
      continue;
    }

    if (raw.startsWith('map:')) {
      const q = mapQuestionFromKey(raw, seed);
      if (q) out.push({ ...q, prompt: prompt(true, q.prompt.zh, q.prompt.en) });
      continue;
    }

    if (raw.startsWith('order:')) {
      const ids = raw.slice(6).split(',').map(s => s.trim()).filter(Boolean);
      let chosen = ids.map(id => byId.get(id)).filter((x): x is HistEvent => !!x);
      // a single event left (the others gone from the data): new partners
      if (chosen.length === 1) chosen = spreadOut(chosen, orderPool, r);
      if (chosen.length >= 2) out.push(orderQ(chosen, r, true, raw));
      continue;
    }

    if (raw.startsWith('choice:')) {
      const rest = raw.slice(7);
      // a lesson's check, by its question's hash; a key naming a check by index (`<lesson>:<n>`, before 2026-12) is
      // migrated on load and never read here: the index may now point at another question
      let check = checkByKey(raw);
      if (!check && !/[#:]/.test(rest)) {
        for (const l of LESSONS) {
          const found = l.checks.find(c => 'q' in c && c.ev === rest);
          if (found && 'q' in found) { check = found; break; }
        }
      }
      if (check) {
        out.push({ type: 'choice', key: raw, event: check.ev, prompt: prompt(true, check.q.zh, check.q.en), options: check.options, answer: check.answer, why: check.why });
        continue;
      }
      if (/[#:]/.test(rest)) continue;
    }

    const id = raw.startsWith('when:') ? raw.slice(5) : raw.startsWith('choice:') ? raw.slice(7) : raw;
    const e = byId.get(id);
    if (!e) continue;
    out.push(titleGivesYear(e) ? whereQ(e, true, raw) : whenQ(e, r, true, raw));
  }

  return out;
}

/** Great-circle distance in km, used to grade "where" answers (within 300 km is correct, 800 km is close). */
export function distKm(a: [number, number], b: [number, number]): number {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b[1] - a[1]) * rad, dLon = (b[0] - a[0]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export const gradeWhere = (km: number): 'correct' | 'close' | 'wrong' => (km <= 300 ? 'correct' : km <= 800 ? 'close' : 'wrong');

/**
 * The place-finding challenge (古地名定位): an ancient name in its period, e.g. "唐代的「益州」在哪里？", answered by a
 * click on the map. Modern names are never given away; a period note (唐都 · 百万人口国际都会) is the only hint.
 */
export function makeLocateQuiz(places: Place[], opts: { n?: number; seed?: number } = {}): Question[] {
  const r = rng(opts.seed ?? Date.now());
  const pool: Question[] = [];
  for (const p of places) {
    if (p.scope !== 'china' || p.kind !== 'city') continue;
    const modern = p.modern?.zh ?? p.name.zh;
    const periods = [...(p.names ?? []), ...(p.periods ?? [])].filter(n => n.name.zh && n.name.zh !== modern && !modern.startsWith(n.name.zh) && !n.name.zh.includes(modern) && n.from > -800);
    if (!periods.length || !(p.capital?.length || p.notes?.length || p.tier <= 2)) continue;
    const n = periods[Math.floor(r() * periods.length)];
    const year = Math.round((n.from + Math.min(n.to, 1911)) / 2);
    const era = eraAt(year);
    if (!era) continue;
    const note = p.notes?.find(x => year >= x.from && year <= x.to && !x.text.zh.includes(modern))?.text;
    pool.push({
      type: 'locate', place: p.id, year, name: n.name, lon: p.lon, lat: p.lat, hint: note,
      prompt: { zh: `${era.name.zh}时期的「${n.name.zh}」在哪里？`, en: `Where was ${n.name.en} in the ${era.name.en}?` },
    });
  }
  return shuffle(pool, r).slice(0, opts.n ?? LOCATE_SIZE);
}

/** Points for a locate answer: full marks within 50 km, nothing beyond 650 km. */
export const locatePoints = (km: number): number => Math.max(0, Math.min(100, Math.round(100 - (km - 50) / 6)));

/** The official title a locate score earns (out of 100 per question). */
const RANKS: { min: number; name: I18n }[] = [
  { min: 0.9, name: { zh: '太史令 · 舆图大家', en: 'Grand Historian & Master Cartographer' } },
  { min: 0.75, name: { zh: '职方郎中', en: 'Director of the Bureau of Operations' } },
  { min: 0.55, name: { zh: '州郡从事', en: 'Prefectural Retainer' } },
  { min: 0.35, name: { zh: '县学生员', en: 'County Scholar' } },
  { min: 0, name: { zh: '书院童生', en: 'Academy Novice' } },
];
export const rankOf = (score: number, max: number): I18n => RANKS.find(x => score >= x.min * max)!.name;

/** One multiple-choice question about a territorial phase (随堂检测): four options, the answer's index and why. */
export interface PeriodQuestion { snap: string; prompt: I18n; options: I18n[]; answer: number; why: I18n }

const hash = (s: string): number => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const span = (ph: Phase, l: Lang) => `${formatYear(ph.from, l)} – ${formatYear(ph.to, l)}`;

/**
 * The question for one phase of the map, always the same for that phase: the capital (first phase of a dynasty with
 * one), a polity on the map at the time, or an event of the phase, with three wrong options from other times.
 */
export function periodQuestion(snap: Snapshot): PeriodQuestion | null {
  const ph = phaseAt(snap.year);
  if (!ph || ph.snap !== snap) return null;
  const r = rng(hash(snap.id));
  const era = eraAt(snap.year);
  const make = (prompt: I18n, right: I18n, wrong: I18n[], why: I18n): PeriodQuestion | null => {
    // about as long as the answer and of its form, so neither gives it away
    const picks = alike(right, shuffle(wrong, r), r);
    if (picks.length < 3) return null;
    const options = shuffle([right, ...picks], r);
    return { snap: snap.id, prompt, options, answer: options.indexOf(right), why };
  };

  const capital = era?.capital ? PLACE.get(era.capital) : undefined;
  if (era && capital && ph.index === 0) {
    const name = (id: string | undefined, y: Year) => { const p = id ? PLACE.get(id) : undefined; return p ? mapName(p, y) ?? p.name : null; };
    const right = name(era.capital, era.start)!;
    // one option per city (洛邑 and 洛阳 are the same place)
    const cities = new Map(CHAPTERS.filter(e => e.capital && e.capital !== era.capital).map(e => [e.capital!, name(e.capital, e.start)]));
    const wrong = [...cities.values()].filter((n): n is I18n => !!n);
    const q = make(both(l => (l === 'zh' ? `${era.name.zh}的都城是？` : `Where was the capital of ${era.name.en}?`)), right, wrong,
      both(l => (l === 'zh' ? `${era.name.zh}定都${right.zh}${right.zh === capital.name.zh ? '' : `（今${capital.name.zh}）`}。` : `${era.name.en} ruled from ${right.en}${right.en === capital.name.en ? '' : ` (today's ${capital.name.en})`}.`)));
    if (q) return q;
  }

  const inPhase = (y: Year) => y >= ph.from && y <= ph.to;
  const events = CHRONICLE.filter(e => e.year >= -2070);
  const key = events.filter(e => e.weight <= 2);
  const all = key.some(e => inPhase(e.year)) ? key.filter(e => inPhase(e.year)) : events.filter(e => inPhase(e.year));
  // a headline cut short (…) would stand out among whole titles
  const whole = all.filter(e => !/…/.test(e.title.zh + e.title.en));
  const mine = whole.length ? whole : all;
  const here = new Map(snapPolities(snap.id).map(([id, k]) => [id, k]));
  const named = [...here.keys()].map(id => POLITY.get(id)).filter(p => !!p);
  const useEvent = mine.length > 0 && (named.length < 2 || r() < 0.6);

  if (useEvent) {
    const e = mine[Math.floor(r() * mine.length)];
    // wrong options of the answer's own kind: key events for a key event, else chronicle headlines for a headline (or
    // curated titles for a curated one), so the answer's wording does not set it apart
    const kin = (x: HistEvent) => (e.weight <= 2 ? x.weight <= 2 : x.source === e.source);
    const far = events.filter(x => kin(x) && Math.abs(x.year - e.year) > 40 && !inPhase(x.year) && Math.abs(x.year - e.year) < 900);
    const q = make(both(l => (l === 'zh' ? '下列哪件事发生在这一时期？' : 'Which of these happened in this period?')), e.title, far.map(x => x.title),
      both(l => (l === 'zh' ? `${e.title.zh}发生于${formatYear(e.year, l)}，在本时期（${span(ph, l)}）之内。` : `${e.title.en} took place in ${formatYear(e.year, l)}, within this period (${span(ph, l)}).`)));
    if (q) return q;
  }

  // a polity on this map and three that were not on any map within two centuries
  const near = new Set<string>();
  for (const s of SNAPSHOTS) if (Math.abs(s.year - snap.year) < 200) for (const [id] of snapPolities(s.id)) near.add(POLITY.get(id)?.name.zh ?? id);
  // the polities of Chinese history rather than distant neighbours, on both sides of the question
  const ours = (x: { role: string }) => x.role !== 'neighbor';
  const pool = named.some(ours) ? named.filter(ours) : named;
  const sorted = pool.slice().sort((a, b) => (here.get(b.id) ?? 0) - (here.get(a.id) ?? 0));
  if (!sorted.length) return null;
  const p = sorted[Math.floor(r() * Math.min(4, sorted.length))];
  const away = [...POLITY.values()].filter(x => !near.has(x.name.zh));
  const others = away.filter(ours).length >= 3 ? away.filter(ours) : away;
  const k = here.get(p.id) ?? 0;
  return make(both(l => (l === 'zh' ? '下列哪个政权出现在这一时期的地图上？' : 'Which of these polities is on the map in this period?')), p.name, others.map(x => x.name),
    both(l => (l === 'zh' ? `${p.name.zh}在本时期（${span(ph, l)}）的地图上${k ? `，${formatArea(k, l)}` : ''}；其余三个都不在前后二百年的地图上。` : `${p.name.en} is on the map in this period (${span(ph, l)})${k ? `, ${formatArea(k, l)}` : ''}; the other three are on no map within two centuries.`)));
}
