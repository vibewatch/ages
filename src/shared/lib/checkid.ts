import { LESSON, LESSONS, PATH_LESSONS } from '../data/lessons/index.ts';
import type { Check, Lesson } from '../data/types.ts';

/**
 * Stable names for saved references to a lesson's checks. Saved progress used to name a written check by its index
 * (`choice:<lesson>:<index>`), which points at another question once a lesson's checks are reordered, added or its id is
 * reused; a check is now named by a hash of its question (`choice:<lesson>#<hash>`), and a resumed check phase carries a
 * signature of the lesson's checks so answers saved against other checks are not shown against these.
 */

/** FNV-1a, 32-bit, in base 36: short and stable across builds. */
export function hash(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}

/** What a check asks, as text: its Chinese question, the events to order or the place to find. */
const checkText = (c: Check): string => ('q' in c ? `q:${c.q.zh}` : 'order' in c ? `o:${c.order.join(',')}` : `w:${c.where}`);

/** A written check's own id: the hash of its question (stays when other checks are added or reordered). */
export const checkId = (c: Check): string => hash(checkText(c));

/** The saved key of a written choice check of lesson `lessonId`. */
export const choiceKey = (lessonId: string, c: Check): string => `choice:${lessonId}#${checkId(c)}`;

/** The signature of a lesson's checks, in order: a saved check phase belongs to this lesson only if it matches. */
export const checksSig = (l: Lesson): string => hash(l.checks.map(checkText).join('|'));

const ALL = [...LESSONS, ...PATH_LESSONS];

/**
 * The choice check a `choice:<lesson>#<hash>` key names: looked for in its lesson (a retired id reads its successor —
 * the hash makes sure it is the same question), then in every lesson (the question moved). Undefined when no lesson
 * asks it any more.
 */
export function checkByKey(key: string): Extract<Check, { q: unknown }> | undefined {
  const m = /^choice:([^#]+)#([0-9a-z]+)$/.exec(key);
  if (!m) return undefined;
  const isIt = (c: Check): c is Extract<Check, { q: unknown }> => 'q' in c && checkId(c) === m[2];
  return LESSON.get(m[1])?.checks.find(isIt) ?? ALL.flatMap(l => l.checks).find(isIt);
}
