/**
 * The episodes (篇章): the history told as one question at a time (docs/design/episodes.md). Each era's episodes are in
 * order; an era without episodes yet is read in the annals only.
 */
import type { Episode, I18n } from '../types.ts';
import { QIN_UNIFY } from './qin-unify.ts';
import { QINHAN } from './qinhan.ts';
import { PREHISTORY_ZHOU } from './prehistory-zhou.ts';
import { WEIJIN } from './weijin.ts';
import { SUITANG } from './suitang.ts';
import { SONGYUAN } from './songyuan.ts';
import { MINGQING } from './mingqing.ts';
import { LATEQING } from './lateqing.ts';
import { ROC } from './roc.ts';
import { PRC } from './prc.ts';

/** Cross-era threads an episode can belong to (专题). */
export const THEMES: { id: string; name: I18n }[] = [
  { id: 'unity', name: { zh: '大一统与国家治理', en: 'Unity and governing the state' } },
  { id: 'frontier', name: { zh: '民族关系与边疆', en: 'Peoples and frontiers' } },
  { id: 'exchange', name: { zh: '中外交流', en: 'China and the world' } },
  { id: 'society', name: { zh: '经济与社会', en: 'Economy and society' } },
  { id: 'culture', name: { zh: '思想、科技与文化', en: 'Thought, science and culture' } },
  { id: 'change', name: { zh: '起义与王朝更替', en: 'Uprisings and the fall of dynasties' } },
];
export const THEME = new Map(THEMES.map(t => [t.id, t]));

/**
 * The right answer at place `at`: the options are turned round (their order otherwise kept), so that across the
 * episodes the answers fall evenly on A–D and no letter can be guessed.
 */
function balanced(c: Episode['checks'][number], at: number): Episode['checks'][number] {
  const n = c.options.length, shift = (c.answer - at + n) % n;
  return { ...c, options: c.options.map((_, j) => c.options[(j + shift) % n]), answer: at };
}

/** Every episode, in the order of the history (and so of ← → between them). */
export const EPISODES: Episode[] = [...PREHISTORY_ZHOU, QIN_UNIFY, ...QINHAN, ...WEIJIN, ...SUITANG, ...SONGYUAN, ...MINGQING, ...LATEQING, ...ROC, ...PRC]
  .map((e, i) => ({ ...e, checks: e.checks.map((c, k) => balanced(c, (i * 3 + k) % c.options.length)) }));
export const EPISODE = new Map(EPISODES.map(e => [e.id, e]));

/** The episodes of an era, in order. */
export const eraEpisodes = (era: string): Episode[] => EPISODES.filter(e => e.era === era);

/** The `[[id|words]]` references of a text, in order. */
export const refsOf = (text: string): { id: string; words: string }[] =>
  [...text.matchAll(/\[\[([^|\]]+)\|([^\]]+)\]\]/g)].map(m => ({ id: m[1], words: m[2] }));

/** A text with its references reduced to their words (for search, speech and summaries). */
export const plainText = (text: string): string => text.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');

/** Every paragraph of an episode, in reading order, with its section. */
export const beatsOf = (e: Episode) => [
  ...e.background.map(b => ({ part: 'background' as const, ...b })),
  ...e.course.map(b => ({ part: 'course' as const, ...b })),
  ...e.impact.map(b => ({ part: 'impact' as const, ...b })),
];

/** The episodes that tell an event (most events belong to one), in order. */
const BY_EVENT = new Map<string, Episode[]>();
for (const e of EPISODES) for (const id of e.events) BY_EVENT.set(id, [...(BY_EVENT.get(id) ?? []), e]);
export const episodesOf = (eventId: string): Episode[] => BY_EVENT.get(eventId) ?? [];

/** The episodes a person appears in (their `people`), in order. */
export const personEpisodes = (personId: string): Episode[] => EPISODES.filter(e => e.people.some(p => p.person === personId));

/** A theme's episodes across the eras, in order (专题). */
export const themeEpisodes = (theme: string): Episode[] => EPISODES.filter(e => e.themes.includes(theme));
