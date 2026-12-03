import { formatArea, realmArea, snapPolities } from '../data/areas.ts';
import { POLITY } from '../data/polities.ts';
import { SNAPSHOTS } from '../data/territories.ts';
import type { Era, I18n, Polity, Snapshot, Year } from '../data/types.ts';
import { CHAPTERS, phaseAt } from './chronicle.ts';
import { eraAt, formatYear } from './timeline.ts';

/**
 * 读图题 — map-reading questions (时空观念). The map is shown without its names (headline, year, timeline, polity and
 * place labels, models), and the learner reads it:
 * - `period`: which period is this map?
 * - `polity`: which polity is highlighted? (the year is given)
 * - `first`: which of two maps, A or B, is earlier?
 * - `change`: from map A to the next map B, what changed? (a polity appears, is gone, grows or shrinks)
 * - `draw` (画疆域): the territories are hidden too, and the learner outlines a polity from memory (scored by overlap,
 *   src/shared/lib/draw.ts); it has no options.
 * Every question is generated from the territory snapshots, so it is always true to the map shown.
 */
type MapKind = 'period' | 'polity' | 'first' | 'change' | 'draw';
export interface MapQuestion {
  type: 'map';
  kind: MapKind;
  /** mistake key: `map:<kind>:<snap>[:<polity or second snap>]` */
  key: string;
  /** the year(s) to show: one map, or maps A and B */
  years: Year[];
  /** the polity to highlight (`polity` questions) or to draw (`draw`) */
  polity?: string;
  prompt: I18n;
  options: I18n[];
  answer: number;
  why: I18n;
}

const both = (f: (l: 'zh' | 'en') => string): I18n => ({ zh: f('zh'), en: f('en') });

function rng(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle<T>(a: T[], r: () => number): T[] {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const pick = <T>(a: T[], r: () => number): T => a[Math.floor(r() * a.length)];

/** The eras that have a territory map (夏 onwards), in order. */
export const MAP_ERAS: Era[] = CHAPTERS.filter(e => e.start >= -2070);

/** A snapshot that is the map of its own phase, with the phase's years. */
interface MapSnap { snap: Snapshot; era: Era; from: Year; to: Year; mid: Year }
const SNAPS: MapSnap[] = SNAPSHOTS.flatMap(s => {
  if (s.scope !== 'china') return [];
  const ph = phaseAt(s.year);
  const era = eraAt(s.year, CHAPTERS);
  if (!ph || ph.snap !== s || !era || era.start < -2070) return [];
  return [{ snap: s, era, from: ph.from, to: ph.to, mid: Math.round((ph.from + ph.to) / 2) }];
});
const SNAP = new Map(SNAPS.map(x => [x.snap.id, x]));
const byEra = (id: string) => SNAPS.filter(x => x.era.id === id);

const span = (x: MapSnap, l: 'zh' | 'en') => `${formatYear(x.from, l)} – ${formatYear(x.to, l)}`;

/** The polities of Chinese history on a map, largest first, big enough to see at a glance. */
function onMap(x: MapSnap): { p: Polity; k: number }[] {
  return snapPolities(x.snap.id)
    .map(([id, k]) => ({ p: POLITY.get(id)!, k }))
    .filter(o => o.p && o.p.role !== 'neighbor' && o.k >= 50)
    .sort((a, b) => b.k - a.k);
}

/** Brackets, digits or a cut-off (…) in an option: a form that would set the right one apart from options without it. */
const form = (s: I18n) => `${/[(（]/.test(s.zh + s.en)}${/\d/.test(s.zh + s.en)}${/…/.test(s.zh + s.en)}`;
const near = (a: string, b: string, min: number) => Math.abs(a.length - b.length) <= Math.max(min, Math.ceil(a.length * 0.3));
/** How far a wrong option is from looking like `right`: 0 when it is about as long in both languages and of the same form. */
const unlike = (right: I18n, w: I18n): number =>
  (near(right.zh, w.zh, 1) ? 0 : 1) + (near(right.en, w.en, 3) ? 0 : 1) + (form(w) === form(right) ? 0 : 1);
/**
 * `n` wrong options for `right`, no two worded the same in either language, so that neither length nor form gives the
 * answer away: the ones that look like it come first (about as long in both languages, the same form, plus any `cost`
 * of the caller's, e.g. how tempting a statement is), order kept within a level (shuffle or rank `wrong` before); and
 * the answer's place by length is drawn with `r` — how many options are shorter than it is 0 to `n` with equal chance,
 * so it is the longest about as often as any other.
 */
export function alike<T>(right: I18n, wrong: T[], r: () => number, text: (t: T) => I18n = t => t as I18n, cost: (t: T) => number = () => 0, n = 3): T[] {
  const seen = new Set([right.zh, `en:${right.en}`]);
  const distinct = wrong.filter(t => { const w = text(t); return !seen.has(w.zh) && !seen.has(`en:${w.en}`) && !!seen.add(w.zh).add(`en:${w.en}`); });
  const ranked = distinct.map((t, i) => ({ t, i, d: unlike(right, text(t)) + cost(t) })).sort((a, b) => a.d - b.d || a.i - b.i).map(x => x.t);
  const size = (w: I18n) => w.zh.length / Math.max(1, right.zh.length) + w.en.length / Math.max(1, right.en.length) - 2;
  let shorter = Math.floor(r() * (n + 1)), longer = n - shorter;
  const out: T[] = [];
  for (const t of ranked) {
    const s = size(text(t));
    const short = s < 0 || (s === 0 && shorter > 0);
    if (short ? shorter > 0 : longer > 0) {
      out.push(t);
      if (short) shorter--; else longer--;
    }
    if (out.length === n) return out;
  }
  // too few on one side: the most alike left over
  return [...out, ...ranked.filter(t => !out.includes(t))].slice(0, n);
}

/** Four options with `right` among them, no two with the same name. */
function options(right: I18n, wrong: I18n[], r: () => number): { options: I18n[]; answer: number } | null {
  const picks = alike(right, shuffle(wrong, r), r);
  if (picks.length < 3) return null;
  const opts = shuffle([right, ...picks], r);
  return { options: opts, answer: opts.indexOf(right) };
}

/** Which period is this map? Wrong options are eras near it in time, so the borders have to be read. */
function periodQuestion(x: MapSnap, r: () => number): MapQuestion | null {
  const i = MAP_ERAS.indexOf(x.era);
  // not an era the map's years also fall in (a 隋 map of 581–586 still shows 陈, so 南北朝 would be right too)
  const near = MAP_ERAS.filter((e, j) => j !== i && Math.abs(j - i) <= 4 && (e.start > x.to || e.end < x.from)).map(e => e.name);
  const o = options(x.era.name, near, r);
  if (!o) return null;
  const k = realmArea(x.snap.id);
  return {
    type: 'map', kind: 'period', key: `map:period:${x.snap.id}`, years: [x.mid], ...o,
    prompt: both(l => (l === 'zh' ? '读图：这幅地图表现的是哪个时期？' : 'Read the map: which period does it show?')),
    why: both(l => (l === 'zh'
      ? `这是${x.era.name.zh}时期的地图（${span(x, l)}）${k ? `，疆域${formatArea(k, l)}` : ''}。`
      : `This is the map of ${x.era.name.en} (${span(x, l)})${k ? `, ${formatArea(k, l)}` : ''}.`)),
  };
}

/** Which polity is highlighted? The year is given; wrong options are others on the same map, then from nearby times. */
function polityQuestion(x: MapSnap, r: () => number, polity?: string): MapQuestion | null {
  const here = onMap(x);
  const target = polity ? here.find(o => o.p.id === polity) : pick(here.slice(0, 4), r);
  if (!target) return null;
  const same = here.filter(o => o.p.id !== target.p.id).map(o => o.p.name);
  const nearby = SNAPS.filter(s => s !== x && Math.abs(s.mid - x.mid) <= 300).flatMap(s => onMap(s).map(o => o.p.name));
  // same-map names first (telling neighbours apart is the skill), among those alike in length and form
  const mates = new Set(same.map(w => w.zh));
  const picks = alike(target.p.name, [...shuffle(same, r), ...shuffle(nearby, r)], r, undefined, w => (mates.has(w.zh) ? 0 : 1));
  if (picks.length < 3) return null;
  const opts = shuffle([target.p.name, ...picks], r);
  return {
    type: 'map', kind: 'polity', key: `map:polity:${x.snap.id}:${target.p.id}`, years: [x.mid], polity: target.p.id,
    options: opts, answer: opts.indexOf(target.p.name),
    prompt: both(l => (l === 'zh' ? `读图：${formatYear(x.mid, l)}的地图上，高亮的政权是？` : `Read the map: in ${formatYear(x.mid, l)}, which polity is highlighted?`)),
    why: both(l => (l === 'zh'
      ? `高亮的是${target.p.name.zh}，${formatArea(target.k, l)}（${x.era.name.zh}时期）。`
      : `It is ${target.p.name.en}, ${formatArea(target.k, l)} (${x.era.name.en}).`)),
  };
}

/** Which of two maps is earlier? Two different eras a few chapters apart. */
function firstQuestion(a: MapSnap, b: MapSnap): MapQuestion {
  const A = both(l => (l === 'zh' ? '地图 A 更早' : 'Map A is earlier'));
  const B = both(l => (l === 'zh' ? '地图 B 更早' : 'Map B is earlier'));
  return {
    type: 'map', kind: 'first', key: `map:first:${a.snap.id}:${b.snap.id}`, years: [a.mid, b.mid],
    options: [A, B], answer: a.mid < b.mid ? 0 : 1,
    prompt: both(l => (l === 'zh' ? '读图：比较地图 A 和 B，哪一幅更早？' : 'Read the maps: compare A and B — which is earlier?')),
    why: both(l => (l === 'zh'
      ? `A 是${a.era.name.zh}（${formatYear(a.mid, l)}），B 是${b.era.name.zh}（${formatYear(b.mid, l)}）。`
      : `A is ${a.era.name.en} (${formatYear(a.mid, l)}); B is ${b.era.name.en} (${formatYear(b.mid, l)}).`)),
  };
}

/** A change between two maps: one polity's appearing, going, growing or shrinking (areas in thousand km²). */
type ChangeKind = 'appear' | 'vanish' | 'grow' | 'shrink';
interface Change { c: ChangeKind; p: Polity; a: number; b: number }

/** The maps in time order, and each one's next. */
const ORDERED = SNAPS.slice().sort((x, y) => x.mid - y.mid);
const nextMap = (x: MapSnap): MapSnap | undefined => ORDERED[ORDERED.indexOf(x) + 1];

/** Each polity's first and last map (index in ORDERED): a polity "appears" only on its first map, "is gone" after its last. */
const LIFE = new Map<string, [number, number]>();
ORDERED.forEach((x, i) => { for (const [id] of snapPolities(x.snap.id)) { const l = LIFE.get(id); LIFE.set(id, l ? [l[0], i] : [i, i]); } });

/**
 * What really changed from `a` to `b` (largest first), and statements the two maps clearly contradict, most tempting
 * first (tier 0: the reverse of a real change; 1: growing or shrinking; 2: appearing or going while on both maps).
 */
function changes(a: MapSnap, b: MapSnap): { real: Change[]; fake: (Change & { tier: number })[] } {
  const area = (x: MapSnap) => new Map(snapPolities(x.snap.id));
  const A = area(a), B = area(b);
  const ia = ORDERED.indexOf(a), ib = ORDERED.indexOf(b);
  const shown = new Map<string, Polity>();
  for (const o of [...onMap(a), ...onMap(b)]) shown.set(o.p.id, o.p);
  // a polity renamed or carried on (曹操(兖豫) → 曹操(北方), 晋 → 东晋) neither appears nor goes
  const core = (p: Polity) => p.name.zh.split(/[（(]/)[0].trim();
  const names = (m: Map<string, number>) => [...m.keys()].map(id => POLITY.get(id)).filter((p): p is Polity => !!p).map(core);
  const NA = names(A), NB = names(B);
  const kin = (p: Polity, list: string[]) => { const c = core(p); return list.some(n => n !== '' && c !== '' && (n.includes(c) || c.includes(n))); };
  const real: Change[] = [], fake: (Change & { tier: number })[] = [];
  for (const p of shown.values()) {
    const ka = A.get(p.id) ?? 0, kb = B.get(p.id) ?? 0;
    const o = { p, a: ka, b: kb };
    const [first, last] = LIFE.get(p.id) ?? [ia, ib];
    const side = p.role === 'protectorate' ? 1 : 0;
    if (!ka) { if (kb >= 100 && first === ib && !kin(p, NA)) real.push({ ...o, c: 'appear' }); fake.push({ ...o, c: 'vanish', tier: side }); continue; }
    if (!kb) { if (ka >= 100 && last === ia && !kin(p, NB)) real.push({ ...o, c: 'vanish' }); fake.push({ ...o, c: 'appear', tier: side }); continue; }
    const grow = kb >= ka * 1.5 && kb - ka >= 200, shrink = ka >= kb * 1.5 && ka - kb >= 200;
    if (grow) real.push({ ...o, c: 'grow' });
    if (shrink) real.push({ ...o, c: 'shrink' });
    if (kb <= ka * 1.1) fake.push({ ...o, c: 'grow', tier: shrink ? 0 : 1 + side });
    if (kb >= ka * 0.9) fake.push({ ...o, c: 'shrink', tier: grow ? 0 : 1 + side });
    fake.push({ ...o, c: 'appear', tier: 2 + side }, { ...o, c: 'vanish', tier: 2 + side });
  }
  real.sort((x, y) => Math.max(y.a, y.b) - Math.max(x.a, x.b) || x.p.id.localeCompare(y.p.id));
  return { real, fake };
}

function changeText(x: Change): I18n {
  const n = x.p.name;
  return x.c === 'appear' ? both(l => (l === 'zh' ? `${n.zh}出现在地图上` : `${n.en} appears on the map`))
    : x.c === 'vanish' ? both(l => (l === 'zh' ? `${n.zh}从地图上消失` : `${n.en} drops off the map`))
    : x.c === 'grow' ? both(l => (l === 'zh' ? `${n.zh}的疆域明显扩大` : `${n.en} expands markedly`))
    : both(l => (l === 'zh' ? `${n.zh}的疆域明显缩小` : `${n.en} shrinks markedly`));
}

/**
 * From map A to the next map B, what changed? The right answer is the largest real change (so a missed question comes
 * back the same); the wrong ones are statements the two maps clearly contradict, about other polities where there are
 * two or more (else half about the answer's own).
 */
function changeQuestion(a: MapSnap, b: MapSnap, r: () => number): MapQuestion | null {
  const { real, fake } = changes(a, b);
  const right = real[0];
  if (!right) return null;
  // not about the answer's polity, nor one named like it (孙权(江东) next to 孙权(荆扬), two 奉系（张作霖）)
  const plain = right.p.name.zh.replace(/[\s·・()（）\d年起]/g, '');
  const pairs = Array.from({ length: Math.max(1, plain.length - 1) }, (_, i) => plain.slice(i, i + 2));
  const like = (p: Polity) => pairs.some(x => p.name.zh.includes(x));
  const byTier = (list: typeof fake) => shuffle(list, r).sort((x, y) => x.tier - y.tier);
  const pool = byTier(fake.filter(f => f.p.id !== right.p.id && !like(f.p)));
  const used = new Set<string>();
  // one statement per polity first, the most tempting first, and among those the ones worded about as long as the answer
  const each = pool.filter(f => !used.has(f.p.id) && !!used.add(f.p.id));
  const rt = changeText(right), tempting = (f: (typeof fake)[number]) => f.tier / 2;
  // one other polity or none: as many statements about the answer's polity as about the other, so that the answer is not
  // the one option about a different polity (安西都护府 among three about 唐)
  const own = byTier(fake.filter(f => f.p.id === right.p.id));
  const first = alike(rt, each, r, changeText, tempting, each.length > 1 ? 3 : 0);
  const other = [...first, ...alike(rt, pool.filter(f => !first.includes(f)), r, changeText, tempting, each.length > 1 ? 3 - first.length : 2 * each.length)];
  const picks = [...other, ...alike(rt, own, r, changeText, tempting, 3 - other.length)];
  if (picks.length < 3) return null;
  const opts = shuffle([right, ...picks], r).map(changeText);
  const o = { options: opts, answer: opts.findIndex(x => x.zh === changeText(right).zh) };
  const k = (n: number, l: 'zh' | 'en') => formatArea(n, l);
  return {
    type: 'map', kind: 'change', key: `map:change:${a.snap.id}:${b.snap.id}`, years: [a.mid, b.mid], ...o,
    prompt: both(l => (l === 'zh'
      ? `读图：从地图 A（${formatYear(a.mid, l)}）到地图 B（${formatYear(b.mid, l)}），发生了什么变化？`
      : `Read the maps: from map A (${formatYear(a.mid, l)}) to map B (${formatYear(b.mid, l)}), what changed?`)),
    why: both(l => {
      const t = changeText(right)[l];
      const d = right.c === 'appear' ? k(right.b, l) : right.c === 'vanish' ? k(right.a, l) : `${k(right.a, l)} → ${k(right.b, l)}`;
      return l === 'zh'
        ? `${t}（${d}）。A 是${a.era.name.zh}，B 是${b.era.name.zh}。`
        : `${t} (${d}). A is ${a.era.name.en}; B is ${b.era.name.en}.`;
    }),
  };
}

function firstPair(r: () => number, eras: Era[]): MapQuestion | null {
  for (let guard = 0; guard < 20; guard++) {
    const ea = pick(eras, r);
    const i = MAP_ERAS.indexOf(ea);
    const near = (list: Era[]) => list.filter(e => e !== ea && Math.abs(MAP_ERAS.indexOf(e) - i) <= 5 && byEra(e.id).length);
    // within the round's eras where it has more than one, else the neighbouring ones
    const others = near(eras).length ? near(eras) : near(MAP_ERAS);
    if (!others.length || !byEra(ea.id).length) continue;
    const a = pick(byEra(ea.id), r), b = pick(byEra(pick(others, r).id), r);
    if (Math.abs(a.mid - b.mid) < 50) continue;
    return firstQuestion(a, b);
  }
  return null;
}

/** Draw a polity's territory from memory: the largest of Chinese history on the map (or `polity`), big enough to draw. */
/** The polity to draw on a map: the era's own dynasty (唐 on a 唐 map) if it is there, else the largest main one (魏 before 曹操(北方)). */
function drawTarget(x: MapSnap): { p: Polity; k: number } | undefined {
  const here = onMap(x).filter(o => o.k >= 300);
  return here.find(o => o.p.name.zh === x.era.name.zh)
    ?? here.find(o => (o.p.role === 'main' || o.p.role === 'rival') && !/[(（]/.test(o.p.name.zh)) ?? here.find(o => o.p.role === 'main');
}

function drawQuestion(x: MapSnap, polity?: string): MapQuestion | null {
  const target = polity ? onMap(x).find(o => o.p.id === polity && o.k >= 300) : drawTarget(x);
  if (!target) return null;
  const n = target.p.name;
  return {
    type: 'map', kind: 'draw', key: `map:draw:${x.snap.id}:${target.p.id}`, years: [x.mid], polity: target.p.id,
    options: [], answer: -1,
    prompt: both(l => (l === 'zh'
      ? `画疆域：凭记忆在地图上圈出${formatYear(x.mid, l)}${n.zh}的疆域`
      : `Draw the border: outline ${n.en} in ${formatYear(x.mid, l)} from memory`)),
    why: both(l => {
      const when = n.zh === x.era.name.zh ? formatYear(x.mid, l) : `${x.era.name[l]}${l === 'zh' ? '，' : ', '}${formatYear(x.mid, l)}`;
      return l === 'zh'
        ? `${n.zh}（${when}）：${formatArea(target.k, l)}。高亮的是真实疆域，红线是你画的。`
        : `${n.en} (${when}): ${formatArea(target.k, l)}. The real territory is highlighted; the red line is yours.`;
    }),
  };
}

/** A change question on a map in the round's years and the one after it. */
function changePair(snaps: MapSnap[], r: () => number): MapQuestion | null {
  for (const x of shuffle(snaps, r)) {
    const y = nextMap(x);
    const q = y && changeQuestion(x, y, r);
    if (q) return q;
  }
  return null;
}

/**
 * A round of map-reading questions, cycling period → polity → first → change, one era at a time so every period is met
 * (optionally only the years `range`, for a chapter); a round of six or more ends with drawing a border.
 */
export function makeMapQuiz(opts: { n?: number; seed?: number; range?: [Year, Year] } = {}): MapQuestion[] {
  const r = rng(opts.seed ?? Date.now());
  const n = opts.n ?? 9;
  const [lo, hi] = opts.range ?? [-Infinity, Infinity];
  const eras = MAP_ERAS.filter(e => e.end >= lo && e.start <= hi && byEra(e.id).some(x => x.mid >= lo && x.mid <= hi));
  if (!eras.length) return [];
  const out: MapQuestion[] = [];
  const used = new Set<string>();
  let order = shuffle(eras, r);
  // drawn at each era's widest extent (the textbook map), not mid-conquest
  const widest = (e: Era) => byEra(e.id).filter(x => x.mid >= lo && x.mid <= hi)
    .map(x => ({ x, k: drawTarget(x)?.k ?? 0 })).filter(o => o.k).sort((a, b) => b.k - a.k)[0]?.x;
  const draws = shuffle(eras, r).map(widest).filter((x): x is MapSnap => !!x).map(x => drawQuestion(x)).filter((q): q is MapQuestion => !!q);
  const last = n >= 6 ? draws[0] : undefined;
  const m = last ? n - 1 : n;
  for (let i = 0, guard = 0; out.length < m && guard < n * 10; guard++) {
    if (!order.length) order = shuffle(eras, r);
    const era = order.pop()!;
    const snaps = byEra(era.id).filter(x => x.mid >= lo && x.mid <= hi);
    if (!snaps.length) continue;
    const x = pick(snaps, r);
    const kind: MapKind = (['period', 'polity', 'first', 'change'] as const)[i % 4];
    const q = kind === 'period' ? periodQuestion(x, r) : kind === 'polity' ? polityQuestion(x, r)
      : kind === 'first' ? firstPair(r, eras) : changePair(snaps, r);
    if (!q || used.has(q.key)) continue;
    used.add(q.key);
    out.push(q);
    i++;
  }
  if (last) out.push(last);
  return out;
}

/** Rebuilds a missed map question from its mistake key (`map:<kind>:<snap>[:<polity or snap>]`). */
export function mapQuestionFromKey(key: string, seed = 1): MapQuestion | null {
  const [tag, kind, a, b] = key.split(':');
  if (tag !== 'map') return null;
  const x = SNAP.get(a);
  if (!x) return null;
  const r = rng(seed);
  if (kind === 'period') return periodQuestion(x, r);
  if (kind === 'polity') return polityQuestion(x, r, b);
  if (kind === 'draw') return b ? drawQuestion(x, b) : null;
  const y = b ? SNAP.get(b) : undefined;
  if (!y) return null;
  return kind === 'first' ? firstQuestion(x, y) : kind === 'change' ? changeQuestion(x, y, r) : null;
}
