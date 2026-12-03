import { afterEach, describe, expect, it, vi } from 'vitest';
import { Progress } from '../../src/client/lib/storage.ts';
import { LESSON, LESSONS, PATH_LESSONS } from '../../src/shared/data/lessons/index.ts';
import type { Check } from '../../src/shared/data/types.ts';
import { checkByKey, checkId, checksSig, choiceKey } from '../../src/shared/lib/checkid.ts';
import { lessonQuestions } from '../../src/shared/lib/course.ts';
import { makeMistakeQuiz } from '../../src/shared/lib/quiz.ts';
import { EVENTS } from '../../src/shared/data/events.ts';
import { cleanLastLesson, cleanMistakes, migrateMistakeKey } from '../../src/shared/lib/saved.ts';

/** A device whose storage holds `data` (under the app's `ages:` keys); returns the store. */
function device(data: Record<string, unknown>): Map<string, string> {
  const store = new Map(Object.entries(data).map(([k, v]) => [`ages:${k}`, JSON.stringify(v)]));
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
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
