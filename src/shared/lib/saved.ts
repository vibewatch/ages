import { EVENT } from '../data/events.ts';
import { LESSONS, liveLesson } from '../data/lessons/index.ts';
import { PLACE } from '../data/places.ts';
import { checkByKey, checksSig, homeKey, sameChecks } from './checkid.ts';
import { mapQuestionFromKey } from './mapread.ts';
import { V1_CHECKS } from './v1checks.ts';

/**
 * Saved learning progress checked against the lessons as they are now. Lessons change under saved progress: a lesson
 * retired (g8a-8 → g8a-2b), ids reused for other content (八下 2026: g8b-1…6), checks added and reordered. What a saved
 * reference can no longer mean is dropped on load, so it never shows the wrong question, resumes past the end or counts.
 *
 * Version 2 (2026-12): checks are keyed by their question's hash and a saved check phase carries its lesson's checks'
 * signature; version-1 data is migrated once.
 */
export const SAVE_VERSION = 2;

/** Lesson ids the 2026 八下 edition reused for other content: a version-1 score, unit test or resume point under them
 * was earned on a lesson that is gone. */
const REUSED = new Set(['g8b-1', 'g8b-2', 'g8b-3', 'g8b-4', 'g8b-5', 'g8b-6']);
const reusedScore = (k: string): boolean => REUSED.has(k) || REUSED.has(k.replace(/^test:/, ''));

/**
 * A saved mistake key as it should be now, or null when it no longer names a question. A version-1 key naming a lesson
 * check by index (`choice:<lesson>:<n>`) becomes the hash key of the question that index named when it was written
 * (v1checks.ts) — also for a lesson since retired (g8a-8) or reused (g8b-1…6), when that question is still asked; an
 * index that named different questions over time is dropped. A hash key the first version-2 builds wrote (the question
 * as written, before its id read only its wording) becomes the key the question has now, as does the old id of a
 * reworded question (`RENAMED_CHECKS`, checkid.ts). Each is keyed under the lesson that asks the question now
 * (`homeKey`). Running it again changes nothing.
 */
export function migrateMistakeKey(key: string): string | null {
  const h = /^choice:([^#]+)#([0-9a-z]+)$/.exec(key);
  if (h) {
    const c = checkByKey(key);
    return c ? homeKey(h[1], c) : key;
  }
  const m = /^choice:([^:#]+):(\d+)$/.exec(key);
  if (!m) return key;
  // what the index meant when it was written (v1checks.ts), not what the lesson holds at that index now
  const id = Object.hasOwn(V1_CHECKS, m[1]) ? V1_CHECKS[m[1]].split(' ')[Number(m[2])] : undefined;
  const c = id && id !== '-' ? checkByKey(`choice:${m[1]}#${id}`) : undefined;
  return c ? homeKey(m[1], c) : null;
}

/** Whether a mistake key can still make a review question (a map-reading key: its map and the realm it asks about are
 * still drawn), so the mistakes count shown is what the review offers. */
export function liveMistake(key: string): boolean {
  if (key.startsWith('choice:')) {
    const rest = key.slice(7);
    if (rest.includes('#')) return !!checkByKey(key);
    if (rest.includes(':')) return false;
    return EVENT.has(rest) || LESSONS.some(l => l.checks.some(c => 'q' in c && c.ev === rest));
  }
  if (key.startsWith('when:')) return EVENT.has(key.slice(5));
  if (key.startsWith('where:')) return EVENT.has(key.slice(6)) || PLACE.has(key.slice(6));
  if (key.startsWith('order:')) return key.slice(6).split(',').some(id => EVENT.has(id.trim()));
  if (key.startsWith('map:')) return !!mapQuestionFromKey(key);
  return EVENT.has(key);
}

/** The mistake keys as they should be now: migrated, still askable, distinct. */
export const cleanMistakes = (keys: Iterable<string>): string[] =>
  [...new Set([...keys].map(migrateMistakeKey).filter((k): k is string => !!k && liveMistake(k)))];

/** A record keyed by mistake keys (the spaced review schedule), migrated and with dead keys dropped. */
export function cleanKeyed<T>(rec: Record<string, T>): Record<string, T> {
  const out = new Map<string, T>();
  for (const [k, v] of Object.entries(rec)) {
    const n = migrateMistakeKey(k);
    if (n && liveMistake(n) && !out.has(n)) out.set(n, v);
  }
  // (built from entries: a key such as `__proto__` stays plain data)
  return Object.fromEntries(out);
}

/** Best scores; version-1 scores of a lesson or unit test whose id was reused are dropped. */
export function cleanScores<T>(scores: Record<string, T>, version: number): Record<string, T> {
  return version >= 2 ? scores : Object.fromEntries(Object.entries(scores).filter(([k]) => !reusedScore(k)));
}

export interface SavedLesson { id: string; phase: 'steps' | 'check'; step: number; got?: (boolean | null)[]; seed?: number; sig?: string }

/**
 * The lesson to resume, or null when it is gone. A step past the end is clamped to the last; a check phase saved
 * against other checks (another signature, or none: version 1) starts over at its first question, keeping no answers.
 */
export function cleanLastLesson(x: SavedLesson | null, version: number): SavedLesson | null {
  if (!x) return null;
  const l = liveLesson(x.id);
  if (!l || (version < 2 && REUSED.has(x.id))) return null;
  if (x.phase === 'check') {
    if (!l.checks.length) return { id: x.id, phase: 'steps', step: Math.max(0, l.steps.length - 1) };
    const sig = checksSig(l);
    if (!sameChecks(l, x.sig)) return { id: x.id, phase: 'check', step: 0, sig };
    const got = x.got?.slice(0, l.checks.length);
    return { ...x, step: Math.min(x.step, l.checks.length - 1), ...(got ? { got } : {}), sig };
  }
  return x.step < l.steps.length ? x : { ...x, step: Math.max(0, l.steps.length - 1) };
}
