import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LESSONS, PATH_LESSONS } from '../../src/shared/data/lessons/index.ts';
import { checkByKey, checkId, rawCheckId, RENAMED_CHECKS } from '../../src/shared/lib/checkid.ts';

/**
 * The registry of lesson check ids (check-ids.json): every written choice check's lesson, id (`checkId`), first-version-2
 * id (`rawCheckId`) and Chinese question. Saved mistakes are keyed by these ids, so a question whose id disappears (its
 * wording changed) would silently drop every student's mistake for it. See docs/design/course.md, "Rewording a check".
 * Regenerate with `npm run checks:registry` (UPDATE_CHECK_IDS=1).
 */
interface Entry { lesson: string; id: string; raw: string; q: string }
const FILE = new URL('./check-ids.json', import.meta.url);
const REGEN = 'npm run checks:registry';

const now: Entry[] = [...LESSONS, ...PATH_LESSONS].flatMap(l =>
  l.checks.flatMap(c => ('q' in c ? [{ lesson: l.id, id: checkId(c), raw: rawCheckId(c), q: c.q.zh }] : [])));
const read = (): Entry[] => (existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) as Entry[] : []);
let committed = read();

/** whether a saved key under this id still finds a question (in any lesson, or through RENAMED_CHECKS) */
const resolves = (id: string) => !!checkByKey(`choice:-#${id}`);
/** registered questions whose saved mistakes would now be dropped: their id or first-version-2 id no longer resolves */
const gone = committed.filter(e => !resolves(e.id) || !resolves(e.raw));
const key = (e: Entry) => `${e.lesson}#${e.id}`;
const write = (entries: Entry[]) =>
  writeFileSync(FILE, `[\n${entries.map(e => `  ${JSON.stringify(e)}`).join(',\n')}\n]\n`);

// regenerating keeps the entries that are gone and have no alias: removing one is a deliberate edit by hand
if (process.env.UPDATE_CHECK_IDS) { write([...now, ...gone.filter(g => !now.some(e => key(e) === key(g)))]); committed = read(); }

describe('check id registry (tests/unit/check-ids.json)', () => {
  it('every registered question still exists, or its old id is renamed to the question that replaced it', () => {
    const fresh = now.filter(e => !committed.some(c => c.id === e.id));
    const lines = gone.map(g => {
      // the likely successor: the one new question of the same lesson
      const cands = fresh.filter(e => e.lesson === g.lesson);
      const to = resolves(g.id) ? g.id : cands.length === 1 ? cands[0].id : '<new id>';
      return [
        `  ${g.lesson}「${g.q}」`,
        ...(resolves(g.id) ? [] : [`    '${g.id}': '${to}',`]),
        ...(resolves(g.raw) ? [] : [`    '${g.raw}': '${to}',`]),
      ].join('\n');
    });
    expect(gone, gone.length ? [
      `${gone.length} registered check question(s) no longer exist, so every saved mistake for them would be dropped on load:`,
      ...lines,
      'If the question was reworded: add the lines above to RENAMED_CHECKS in src/shared/lib/checkid.ts (old id → new id;',
      `the new ids are in the failure of the next test), then run \`${REGEN}\`.`,
      'If the question was truly retired: delete its entry from tests/unit/check-ids.json by hand.',
    ].join('\n') : '').toEqual([]);
  });

  it(`the registry lists every current check (regenerate with \`${REGEN}\`)`, () => {
    const live = committed.filter(e => !gone.includes(e));
    const missing = now.filter(e => !live.some(c => key(c) === key(e) && c.raw === e.raw && c.q === e.q));
    const stale = live.filter(c => !now.some(e => key(c) === key(e)));
    expect({ missing, stale }, [
      `tests/unit/check-ids.json is out of date: ${missing.length} check(s) not registered, ${stale.length} entry(ies) no longer`,
      `under their lesson (moved, or renamed in RENAMED_CHECKS). Run \`${REGEN}\` and commit the file.`,
      ...missing.map(e => `  new: ${e.lesson} ${e.id}「${e.q}」`),
    ].join('\n')).toEqual({ missing: [], stale: [] });
  });

  it('every RENAMED_CHECKS entry leads to a question still asked', () => {
    const dead = Object.keys(RENAMED_CHECKS).filter(id => !resolves(id));
    expect(dead, `RENAMED_CHECKS entries that lead to no question (rename their target too): ${dead.join(', ')}`).toEqual([]);
  });
});
