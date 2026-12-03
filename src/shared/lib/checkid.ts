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

/**
 * A question's wording as its id reads it: compatibility forms folded (full-width ／ half-width, NFKC), whitespace,
 * punctuation and symbols left out — a review that only fixes punctuation (，→、, quotation marks, a full stop) or spacing
 * must not orphan the mistakes saved against the question. A changed word is another question.
 */
export const wording = (s: string): string => s.normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu, '');

/** What a check asks, as text: its Chinese question (its wording, or as written: `raw`), the events to order or the
 * place to find. */
const checkText = (c: Check, raw = false): string =>
  ('q' in c ? `q:${raw ? c.q.zh : wording(c.q.zh)}` : 'order' in c ? `o:${c.order.join(',')}` : `w:${c.where}`);

const ids = new WeakMap<Check, string>();
/** A written check's own id: the hash of its question's wording (stays when other checks are added or reordered, or
 * its punctuation is edited). */
export function checkId(c: Check): string {
  let id = ids.get(c);
  if (id === undefined) { id = hash(checkText(c)); ids.set(c, id); }
  return id;
}
const rawIds = new WeakMap<Check, string>();
/** The id the first version-2 builds (2026-12-03) gave a check: the hash of its question exactly as written. Keys
 * saved by them are still read, and rewritten to `checkId` on load (shared/lib/saved.ts). */
export function rawCheckId(c: Check): string {
  let id = rawIds.get(c);
  if (id === undefined) { id = hash(checkText(c, true)); rawIds.set(c, id); }
  return id;
}

/** The saved key of a written choice check of lesson `lessonId`. */
export const choiceKey = (lessonId: string, c: Check): string => `choice:${lessonId}#${checkId(c)}`;

/** The signature of a lesson's checks, in order: a saved check phase belongs to this lesson only if it matches. */
export const checksSig = (l: Lesson): string => hash(l.checks.map(c => checkText(c)).join('|'));
/** Whether a saved check phase's signature names this lesson's checks (also as the first version-2 builds signed them). */
export const sameChecks = (l: Lesson, sig: string | undefined): boolean =>
  sig !== undefined && (sig === checksSig(l) || sig === hash(l.checks.map(c => checkText(c, true)).join('|')));

const ALL = [...LESSONS, ...PATH_LESSONS];

/**
 * Reworded questions: the id a question had (`checkId`, or `rawCheckId` of the first version-2 builds) → the id of the
 * question that replaced it. A changed word gives a question another id, and a mistake saved under the old one would be
 * dropped on load; an entry here makes `checkByKey` read the old id as the new question, so load and import
 * (shared/lib/saved.ts) rewrite the mistake to it. Chains are followed (a → b, then b reworded again: b → c). Never remove
 * an entry. tests/unit/check-ids.test.ts asks for one whenever a registered question's id disappears
 * (docs/design/course.md, "Rewording a check").
 */
export const RENAMED_CHECKS: Record<string, string> = {
};

/** The id a reworded question's old id now reads as, following `RENAMED_CHECKS`; undefined when it was not renamed. */
export function renamedCheck(id: string): string | undefined {
  let to: string | undefined;
  for (let n = id, i = 0; i < 32 && Object.hasOwn(RENAMED_CHECKS, n); i++) n = to = RENAMED_CHECKS[n];
  return to;
}

/**
 * The choice check a `choice:<lesson>#<hash>` key names: looked for in its lesson (a retired id reads its successor —
 * the hash makes sure it is the same question), then in every lesson (the question moved); by its id or by the id the
 * first version-2 builds gave it, else by the id a reworded question's old id was renamed to (`RENAMED_CHECKS`).
 * Undefined when no lesson asks it any more.
 */
export function checkByKey(key: string): Extract<Check, { q: unknown }> | undefined {
  const m = /^choice:([^#]+)#([0-9a-z]+)$/.exec(key);
  if (!m) return undefined;
  const find = (id: string) => {
    const isIt = (c: Check): c is Extract<Check, { q: unknown }> => 'q' in c && (checkId(c) === id || rawCheckId(c) === id);
    return LESSON.get(m[1])?.checks.find(isIt) ?? ALL.flatMap(l => l.checks).find(isIt);
  };
  const to = renamedCheck(m[2]);
  return find(m[2]) ?? (to === undefined ? undefined : find(to));
}

/**
 * The key a lesson asks check `c` under now: `choice:<lessonId>#…` while that lesson (by its own id, not a retired one)
 * still asks it, otherwise under the first lesson that does — so a mistake saved against a retired or reshuffled lesson
 * is the same mistake the student meets, answers and clears there, not a second copy.
 */
export function homeKey(lessonId: string, c: Check): string {
  const id = checkId(c), asks = (l: Lesson) => l.checks.some(x => 'q' in x && checkId(x) === id);
  const own = LESSON.get(lessonId);
  if (own?.id === lessonId && asks(own)) return choiceKey(lessonId, c);
  const home = ALL.find(asks);
  return choiceKey(home ? home.id : lessonId, c);
}
