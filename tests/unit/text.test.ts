import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { STAGES } from '../../src/shared/data/stage.ts';

/**
 * Invariants over every bilingual string and every dated or placed record in src/shared/data, whatever module it lives
 * in: each exported value is walked once and every { zh, en } pair, year field and lon/lat pair is checked. A path names
 * each hit (file:EXPORT[id].field) so a failure points straight at the data.
 */
const DATA = new URL('../../src/shared/data/', import.meta.url);
const files = (readdirSync(DATA, { recursive: true }) as string[]).filter(f => f.endsWith('.ts')).sort();
type Pair = { path: string; zh: string; en: string };
const pairs: Pair[] = [];
const issues: string[] = []; // numeric problems found while walking
const B = STAGES.china.bounds;
const seen = new WeakSet<object>();
const visit = (v: unknown, path: string): void => {
  if (!v || typeof v !== 'object' || seen.has(v)) return;
  seen.add(v);
  if (v instanceof Map) { for (const [k, x] of v) visit(x, `${path}.${String(k)}`); return; }
  if (v instanceof Set || ArrayBuffer.isView(v)) return;
  if (Array.isArray(v)) { v.forEach((x, i) => visit(x, `${path}[${(x as { id?: string } | null)?.id ?? i}]`)); return; }
  const o = v as Record<string, unknown>;
  if (typeof o.zh === 'string' && typeof o.en === 'string') pairs.push({ path, zh: o.zh, en: o.en });
  // years are whole numbers and there is no year 0 (1 BCE is -1); a span never ends before it starts
  for (const k of ['year', 'start', 'end', 'from', 'to']) {
    const y = o[k];
    if (typeof y === 'number' && (!Number.isInteger(y) || y === 0)) issues.push(`${path}.${k} = ${y}`);
  }
  for (const [a, b] of [['start', 'end'], ['from', 'to'], ['year', 'end']]) {
    if (typeof o[a] === 'number' && typeof o[b] === 'number' && (o[b] as number) < (o[a] as number)) issues.push(`${path}: ${b} ${o[b]} < ${a} ${o[a]}`);
  }
  if (typeof o.lon === 'number' && typeof o.lat === 'number' && !(o.lon >= B.west && o.lon <= B.east && o.lat >= B.south && o.lat <= B.north)) {
    issues.push(`${path}: ${o.lon}, ${o.lat} is off the map`);
  }
  for (const k of Object.keys(o)) visit(o[k], `${path}.${k}`);
};
for (const f of files) {
  const mod = await import(new URL(f, DATA).href) as Record<string, unknown>;
  for (const [name, v] of Object.entries(mod)) visit(v, `${f}:${name}`);
}
// Wikipedia titles are the wikis' own spelling (zh titles disambiguate with half-width brackets: 王建 (前蜀))
const prose = pairs.filter(p => !p.path.endsWith('.wiki'));
// shortTitle() clips long headlines with "…", which may cut through a bracket or a word
const whole = (s: string) => !s.endsWith('…');
const bad = (test: (p: Pair) => boolean) => prose.filter(test).map(p => `${p.path} | ${p.zh} | ${p.en}`);

describe('text across all data', () => {
  it('walks the whole corpus', () => {
    expect(files.length).toBeGreaterThan(40);
    expect(pairs.length).toBeGreaterThan(20000);
  });

  it('is written in both languages, without stray whitespace', () => {
    expect(bad(p => !p.zh.trim() || !p.en.trim())).toEqual([]);
    expect(bad(p => p.zh !== p.zh.trim() || p.en !== p.en.trim() || / {2}/.test(p.zh + p.en))).toEqual([]);
  });

  it('keeps Chinese characters and full-width punctuation out of English', () => {
    // deliberate: the character is the point of the sentence
    const ALLOW = new Set([
      'corpus.ts:PEOPLE[zhantianyou].bio', // the “人”-shaped switchback at Qinglongqiao
      'life.ts:LIFE[jingtian].desc', // fields laid out like the character 井
    ]);
    expect(bad(p => !ALLOW.has(p.path) && /[　-〿㐀-鿿＀-￯]/.test(p.en))).toEqual([]);
  });

  it('punctuates Chinese with full-width marks and curly quotes', () => {
    // a half-width , ; : ? ! or bracket touching a Han character, or an ASCII double quote anywhere
    expect(bad(p => /\p{Script=Han}[,;:?!()]|[,;:?!()]\p{Script=Han}/u.test(p.zh) || p.zh.includes('"'))).toEqual([]);
    expect(bad(p => /\s[，。；：！？、]|[，。；：！？、] /.test(p.zh))).toEqual([]);
  });

  it('quotes English with curly double quotes', () => {
    expect(bad(p => p.en.includes('"'))).toEqual([]);
  });

  it('balances brackets and quotation marks in both languages', () => {
    const PAIRS = ['《》', '「」', '“”', '()', '（）', '[]'];
    const balanced = (s: string) => PAIRS.every(([a, b]) => {
      let d = 0;
      for (const c of s) if (c === a) d++; else if (c === b && --d < 0) return false;
      return d === 0;
    });
    expect(bad(p => (whole(p.zh) && !balanced(p.zh)) || (whole(p.en) && !balanced(p.en)))).toEqual([]);
  });

  it('has no doubled words or doubled punctuation', () => {
    const NAMES = new Set(['Cao Cao', 'Yan Yan']); // reduplicated given names, not slips
    const doubled = (s: string) => [...s.matchAll(/(?<!\p{L})(\p{L}+)\s+\1(?!\p{L})/giu)].some(m => !NAMES.has(m[0]));
    expect(bad(p => whole(p.en) && doubled(p.en))).toEqual([]);
    // (a full stop before a comma is fine in English: “et al.,” “3 p.m.,”)
    const punct = (s: string) => /([,;:!?，。；：！？、])\1|(?<!\.)\.\.(?!\.)|[,;，；][.。]|。[，；]/.test(s);
    expect(bad(p => punct(p.zh) || punct(p.en))).toEqual([]);
    expect(bad(p => /\s[,.;:!?](?![\d.])/.test(p.en))).toEqual([]);
  });

  it('ends descriptive sentences with a stop and starts them with a capital', () => {
    // fields that hold sentences (titles, names, labels and quotes do not); chronicle summaries and story captions are
    // generated in events.ts from headlines, so they are left out
    const SENTENCE = /\.(summary|desc|bio|note|why|answer|question|gloss|def|overview)$|\.text$/;
    const sentences = prose.filter(p => SENTENCE.test(p.path) && !p.path.startsWith('events.ts:') && !p.path.includes('.story['));
    expect(sentences.length).toBeGreaterThan(3000);
    const plain = (s: string) => s.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
    const off = sentences.filter(p => {
      const zh = plain(p.zh), en = plain(p.en);
      return !/[。！？…”」）》]$/.test(zh) || !/[.!?…][”’)]*$/.test(en) || !/^[\p{Lu}\d“‘(]/u.test(en);
    });
    expect(off.map(p => `${p.path} | ${p.zh.slice(-20)} | ${p.en.slice(0, 30)}…${p.en.slice(-30)}`)).toEqual([]);
  });

  it('dates with whole, non-zero years in order, and places everything on the map', () => {
    expect(issues).toEqual([]);
  });
});
