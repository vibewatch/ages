import { afterEach, describe, expect, it, vi } from 'vitest';
import { Progress } from '../../src/client/lib/storage.ts';
import { LESSON, LESSONS, PATH_LESSONS } from '../../src/shared/data/lessons/index.ts';
import type { Check } from '../../src/shared/data/types.ts';
import { checkByKey, checkId, checksSig, choiceKey, hash, rawCheckId, sameChecks, wording } from '../../src/shared/lib/checkid.ts';
import { lessonQuestions } from '../../src/shared/lib/course.ts';
import { makeMistakeQuiz } from '../../src/shared/lib/quiz.ts';
import { EVENTS } from '../../src/shared/data/events.ts';
import { cleanKeyed, cleanLastLesson, cleanMistakes, liveMistake, migrateMistakeKey } from '../../src/shared/lib/saved.ts';

/** A device whose storage holds `data` (under the app's `ages:` keys; `raw` values are stored as they are); returns the
 * store. `refuse`: keys whose writes the storage throws on. `writes` collects the keys written. */
function device(data: Record<string, unknown>, refuse = new Set<string>(), writes: string[] = [], raw: Record<string, string> = {}): Map<string, string> {
  const store = new Map([
    ...Object.entries(data).map(([k, v]): [string, string] => [`ages:${k}`, JSON.stringify(v)]),
    ...Object.entries(raw).map(([k, v]): [string, string] => [`ages:${k}`, v]),
  ]);
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => { if (refuse.has(k.slice(5))) throw new Error('QuotaExceededError'); writes.push(k.slice(5)); store.set(k, v); },
  });
  return store;
}
const read = (store: Map<string, string>, k: string): unknown => JSON.parse(store.get(`ages:${k}`) ?? 'null');

const g7a1 = LESSON.get('g7a-1')!;
const qIdx = g7a1.checks.findIndex(c => 'q' in c);
const otherIdx = g7a1.checks.findIndex(c => !('q' in c));
const g7a3 = LESSON.get('g7a-3')!;

afterEach(() => vi.unstubAllGlobals());

describe('check ids', () => {
  it('every written choice check has an id of its own within its lesson, and its key finds it again', () => {
    for (const l of [...LESSONS, ...PATH_LESSONS]) {
      const ids = l.checks.map(checkId);
      expect(new Set(ids).size, l.id).toBe(ids.length);
      for (const c of l.checks) if ('q' in c) expect(checkByKey(choiceKey(l.id, c)), l.id).toBe(c);
    }
  });

  it('a lesson question keeps its key when the lesson’s checks are reordered or one is added before it', () => {
    const key = (checks: Check[]) => lessonQuestions({ ...g7a1, checks }, 1).find(q => q.kind === 'choice' && q.prompt.zh === (g7a1.checks[qIdx] as { q: { zh: string } }).q.zh)!.key;
    const before = key(g7a1.checks);
    expect(key([{ where: 'qin_unify' }, ...g7a1.checks.slice().reverse()])).toBe(before);
    expect(checksSig({ ...g7a1, checks: g7a1.checks.slice().reverse() })).not.toBe(checksSig(g7a1));
  });

  it('a check moved to another lesson is still found by its key', () => {
    const c = g7a1.checks[qIdx];
    expect(checkByKey(choiceKey('g8b-3', c))).toBe(c);
    expect(checkByKey('choice:g7a-1#zzzzzz')).toBeUndefined();
  });
});

describe('saved progress against changed lessons', () => {
  it('migrates index keys of unchanged lessons and drops those of retired, reused or out-of-range checks', () => {
    expect(migrateMistakeKey(`choice:g7a-1:${qIdx}`)).toBe(choiceKey('g7a-1', g7a1.checks[qIdx]));
    expect(migrateMistakeKey(`choice:g7a-1:${otherIdx}`)).toBeNull(); // an order/where check was never a choice
    expect(migrateMistakeKey('choice:g7a-1:99')).toBeNull();
    expect(migrateMistakeKey('choice:g8a-8:0')).toBeNull(); // retired: its successor's index 0 is another question
    expect(migrateMistakeKey('choice:g8b-2:0')).toBeNull(); // id reused by the 2026 八下 edition
    expect(migrateMistakeKey('when:qin_unify')).toBe('when:qin_unify');
    expect(cleanMistakes(['when:qin_unify', 'when:no-such-event', 'where:no-such-place', 'order:x,y', 'choice:g7a-1#zzzzzz', 'qin_unify', 'when:qin_unify']))
      .toEqual(['when:qin_unify', 'qin_unify']);
  });

  it('cleans a version-1 device on load: mistakes, their schedule, scores and the resume point', () => {
    const migrated = choiceKey('g7a-1', g7a1.checks[qIdx]);
    const stale = ['choice:g8b-2:0', 'choice:g8a-8:1', 'choice:g7a-1:99', 'when:no-such-event'];
    const store = device({
      mistakes: [`choice:g7a-1:${qIdx}`, 'when:qin_unify', ...stale],
      spaced: { [`choice:g7a-1:${qIdx}`]: { box: 0, due: null }, 'choice:g8b-4:2': { box: 1, due: 5 }, 'when:qin_unify': { box: 0, due: null } },
      lessons: { 'g7a-1': [4, 5], 'g8b-2': [5, 5], 'test:g8b-3': [3, 4], 'g8b-7': [2, 3], 'chapter:qinhan': [4, 5] },
      lastLesson: { id: 'g7a-3', phase: 'steps', step: 999 },
    });
    const p = new Progress();
    expect([...p.mistakes].sort()).toEqual([migrated, 'when:qin_unify'].sort());
    expect(p.mistakes.size).toBe(2); // the count no longer includes questions that cannot be asked
    expect(Object.keys(p.spaced).sort()).toEqual([migrated, 'when:qin_unify'].sort());
    expect(p.scheduled).toBe(0);
    expect(p.scores).toEqual({ 'g7a-1': [4, 5], 'g8b-7': [2, 3], 'chapter:qinhan': [4, 5] });
    expect(p.lastLesson).toEqual({ id: 'g7a-3', phase: 'steps', step: g7a3.steps.length - 1 });
    // stored, and stored as version 2
    expect(read(store, 'mistakes')).toEqual([...p.mistakes]);
    expect(read(store, 'lessons')).toEqual(p.scores);
    expect(read(store, 'saveVer')).toBe(2);
    // the review asks the migrated question itself
    const q = makeMistakeQuiz(EVENTS, p.mistakes, 1).find(x => 'key' in x && x.key === migrated)!;
    expect(q.type === 'choice' && q.prompt.zh).toContain((g7a1.checks[qIdx] as { q: { zh: string } }).q.zh);

    // a score earned on the new g8b-2 after the migration stays
    p.score('g8b-2', 4, 5);
    expect(new Progress().scores['g8b-2']).toEqual([4, 5]);
  });

  it('a check phase saved against other checks starts over; a retired or reused lesson is not resumed', () => {
    device({ lastLesson: { id: 'g7a-3', phase: 'check', step: 3, got: [true, false, true, null], seed: 9 } });
    expect(new Progress().lastLesson).toEqual({ id: 'g7a-3', phase: 'check', step: 0, sig: checksSig(g7a3) });
    const sig = checksSig(g7a3);
    device({ lastLesson: { id: 'g7a-3', phase: 'check', step: 999, got: Array(40).fill(true), seed: 9, sig }, saveVer: 2 });
    const p = new Progress();
    expect(p.lastLesson!.step).toBe(g7a3.checks.length - 1);
    expect(p.lastLesson!.got!.length).toBe(g7a3.checks.length);
    expect(cleanLastLesson({ id: 'g8a-8', phase: 'steps', step: 2 }, 2)).toBeNull();
    expect(cleanLastLesson({ id: 'g8b-2', phase: 'steps', step: 2 }, 1)).toBeNull();
    expect(cleanLastLesson({ id: 'g8b-2', phase: 'steps', step: 2 }, 2)).toEqual({ id: 'g8b-2', phase: 'steps', step: 2 });
    expect(cleanLastLesson({ id: 'no-such-lesson', phase: 'steps', step: 0 }, 2)).toBeNull();
  });

  it('a version-1 backup is cleaned the same way on import', () => {
    device({ saveVer: 2 });
    const p = new Progress();
    expect(p.importData(JSON.stringify({
      version: 1, watched: [], learned: [], quizBest: 0,
      lessons: { 'g8b-1': [5, 5], 'g7a-1': [3, 5] },
      mistakes: ['choice:g8b-1:0', `choice:g7a-1:${qIdx}`],
      spaced: { 'choice:g8b-1:0': { box: 1, due: 5 } },
      lastLesson: { id: 'g8b-1', phase: 'check', step: 2, got: [true, true, null] },
    }))).toBe(true);
    expect(p.scores).toEqual({ 'g7a-1': [3, 5] });
    expect([...p.mistakes]).toEqual([choiceKey('g7a-1', g7a1.checks[qIdx])]);
    expect(p.spaced).toEqual({});
    expect(p.lastLesson).toBeNull();
  });
});

describe('saved progress: edges of the version-2 migration (round 158)', () => {
  type Choice = Extract<Check, { q: unknown }>;
  const q0 = g7a1.checks[qIdx] as Choice;
  /** the key the first version-2 builds (2026-12-03, deployed) wrote: the hash of the question as written */
  const firstV2Key = (l: string, c: Choice) => `choice:${l}#${hash(`q:${c.q.zh}`)}`;

  it('a question keeps its id through punctuation, spacing, full-width and English edits, not through a changed word', () => {
    const edit = (zh: string, en = q0.q.en): Check => ({ ...q0, q: { zh, en } });
    const id = checkId(q0);
    expect(checkId(edit(q0.q.zh.replace(/？$/, '?')))).toBe(id);
    expect(checkId(edit(q0.q.zh.replace(/？$/, '')))).toBe(id);
    expect(checkId(edit(q0.q.zh.replace('、', '，')))).toBe(id);
    expect(checkId(edit(` ${q0.q.zh.replace('、', ' 、 ')}\n`))).toBe(id);
    expect(checkId(edit(q0.q.zh, 'Something else entirely?'))).toBe(id);
    expect(checkId(edit(q0.q.zh.replace('远古', '古代')))).not.toBe(id);
    expect(wording('“卧薪尝胆”的故事？')).toBe(wording('"卧薪尝胆"的故事?'));
    expect(wording('１９５３年')).toBe('1953年');
  });

  it('keys and resume points written by the first version-2 builds are still read, and rewritten to the current id', () => {
    const legacy = firstV2Key('g7a-1', q0);
    expect(rawCheckId(q0)).toBe(legacy.split('#')[1]);
    expect(checkByKey(legacy)).toBe(q0);
    expect(migrateMistakeKey(legacy)).toBe(choiceKey('g7a-1', q0));
    expect(migrateMistakeKey(choiceKey('g7a-1', q0))).toBe(choiceKey('g7a-1', q0));
    // the same question saved under both keys is one mistake
    expect(cleanMistakes([legacy, choiceKey('g7a-1', q0)])).toEqual([choiceKey('g7a-1', q0)]);
    expect(cleanKeyed({ [legacy]: { box: 2, due: 9 } })).toEqual({ [choiceKey('g7a-1', q0)]: { box: 2, due: 9 } });
    const legacySig = hash(g7a3.checks.map(c => ('q' in c ? `q:${c.q.zh}` : 'order' in c ? `o:${c.order.join(',')}` : `w:${c.where}`)).join('|'));
    expect(sameChecks(g7a3, legacySig)).toBe(true);
    expect(sameChecks(g7a3, undefined)).toBe(false);
    expect(cleanLastLesson({ id: 'g7a-3', phase: 'check', step: 1, got: [true, null], seed: 3, sig: legacySig }, 2))
      .toEqual({ id: 'g7a-3', phase: 'check', step: 1, got: [true, null], seed: 3, sig: checksSig(g7a3) });
  });

  it('every index key of every lesson still taught migrates to the question at that index', () => {
    const reused = /^g8b-[1-6]$/;
    for (const l of [...LESSONS, ...PATH_LESSONS]) {
      l.checks.forEach((c, i) => {
        const k = migrateMistakeKey(`choice:${l.id}:${i}`);
        if (reused.test(l.id) || !('q' in c)) expect(k, `${l.id}:${i}`).toBeNull();
        else { expect(k, `${l.id}:${i}`).toBe(choiceKey(l.id, c)); expect(checkByKey(k!)).toBe(c); expect(liveMistake(k!)).toBe(true); }
      });
    }
  });

  it('loading twice changes nothing the second time, and index keys an older open tab writes back are migrated again', () => {
    const writes: string[] = [];
    const store = device({
      mistakes: [`choice:g7a-1:${qIdx}`, firstV2Key('g7a-3', g7a3.checks.find(c => 'q' in c) as Choice), 'choice:g8b-2:1', 'when:qin_unify'],
      spaced: { [`choice:g7a-1:${qIdx}`]: { box: 1, due: 5 } },
      lessons: { 'g8b-2': [5, 5], 'g7a-1': [1, 2] },
      lastLesson: { id: 'g7a-3', phase: 'check', step: 1, got: [false], seed: 4 },
    }, new Set(), writes);
    const a = new Progress();
    expect(a.mistakes.size).toBe(3);
    const after = new Map(store);
    writes.length = 0;
    const b = new Progress();
    expect(writes).toEqual([]);
    expect(new Map(store)).toEqual(after);
    expect([...b.mistakes]).toEqual([...a.mistakes]);
    expect(b.scores).toEqual({ 'g7a-1': [1, 2] });

    // a tab of a version-1 build, open since before, writes its index keys back over the migrated ones
    store.set('ages:mistakes', JSON.stringify([`choice:g7a-1:${qIdx}`, 'when:qin_unify']));
    const c = new Progress();
    expect([...c.mistakes].sort()).toEqual([choiceKey('g7a-1', q0), 'when:qin_unify'].sort());
    expect(read(store, 'saveVer')).toBe(2);
  });

  it('a save from before any versioning (event-keyed mistakes, no saveVer) keeps everything still askable', () => {
    const ev = LESSONS.flatMap(l => l.checks).find(c => 'q' in c && c.ev) as Choice;
    const store = device({
      watched: ['qin_unify'], learned: ['chibi'], quizBest: 7,
      mistakes: ['qin_unify', `choice:${ev.ev}`, 'where:qin_unify', 'when:chibi'],
      lessons: { 'g7a-1': [2, 3] },
    });
    const p = new Progress();
    expect([...p.mistakes]).toEqual(['qin_unify', `choice:${ev.ev}`, 'where:qin_unify', 'when:chibi']);
    expect(p.scores).toEqual({ 'g7a-1': [2, 3] });
    expect(p.best).toBe(7);
    expect(read(store, 'saveVer')).toBe(2);
    expect(makeMistakeQuiz(EVENTS, p.mistakes, 1).length).toBe(4);
  });

  it('partly corrupt saved data loads: bad entries are dropped, the rest kept', () => {
    device({
      mistakes: ['when:qin_unify', 3, null, { a: 1 }, `choice:g7a-1:${qIdx}`],
      spaced: { 'when:qin_unify': { box: 1, due: 5 }, 'when:chibi': { box: -1, due: 'x' }, [`choice:g7a-1:${qIdx}`]: 'junk' },
      lessons: { 'g7a-1': [3, 2], 'g7a-3': [1, 2] },
      lastLesson: { id: 'g7a-3', phase: 'check', step: -1 },
      saveVer: 'two',
    }, new Set(), [], { mastery: '{not json' });
    const p = new Progress();
    expect([...p.mistakes]).toEqual(['when:qin_unify', choiceKey('g7a-1', q0)]);
    expect(p.spaced).toEqual({ 'when:qin_unify': { box: 1, due: 5 } });
    expect(p.scores).toEqual({ 'g7a-3': [1, 2] });
    expect(p.lastLesson).toBeNull();
    expect(p.mastery).toEqual({});
    device({ saveVer: 2 }, new Set(), [], { mistakes: '{"broken', lessons: '[1,2]' });
    const q = new Progress();
    expect(q.mistakes.size).toBe(0);
    expect(q.scores).toEqual({});
  });

  it('a migration cut short (a write refused) is not marked done, and finishes on the next visit', () => {
    const data = { mistakes: [`choice:g7a-1:${qIdx}`, 'choice:g8b-1:0'], lessons: { 'g8b-1': [5, 5], 'g7a-1': [1, 2] } };
    const store = device(data, new Set(['lessons']));
    new Progress();
    expect(store.has('ages:saveVer')).toBe(false);
    expect(read(store, 'lessons')).toEqual(data.lessons);
    expect(read(store, 'mistakes')).toEqual([choiceKey('g7a-1', q0)]);
    // the next visit, storage takes it: the old 八下 score goes now, the migrated mistake stays as it is
    const again = device(Object.fromEntries([...store].map(([k, v]) => [k.slice(5), JSON.parse(v)])));
    const p = new Progress();
    expect(p.scores).toEqual({ 'g7a-1': [1, 2] });
    expect([...p.mistakes]).toEqual([choiceKey('g7a-1', q0)]);
    expect(read(again, 'saveVer')).toBe(2);
  });

  it('exportData → importData → exportData gives the same backup, on this device and another', () => {
    device({ saveVer: 2 });
    const p = new Progress();
    p.watch('qin_unify'); p.toggleLearned('chibi'); p.quiz(9);
    p.score('g7a-1', 3, 5); p.score('test:g7a-1', 7, 9); p.score('chapter:qinhan', 4, 5);
    p.answer(choiceKey('g7a-1', q0), false, [q0.ev], 1000);
    p.answer('when:qin_unify', false, ['qin_unify'], 2000);
    p.answer('when:qin_unify', true, ['qin_unify'], 3000);
    p.answer('map:period:nope', false, [], 4000);
    p.see('chibi', 5000);
    p.saveLessonStep('g7a-3', 'check', 2, [true, false, null], 42, checksSig(g7a3));
    const strip = (s: string) => { const o = JSON.parse(s); delete o.exportedAt; return o; };
    const first = p.exportData();
    p.reset();
    expect(p.importData(first)).toBe(true);
    expect(strip(p.exportData())).toEqual(strip(first));
    device({});
    const q = new Progress();
    expect(q.importData(first)).toBe(true);
    expect(strip(q.exportData())).toEqual(strip(first));
    expect(strip(new Progress().exportData())).toEqual(strip(first));
  });
});
