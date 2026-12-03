import { afterEach, describe, expect, it, vi } from 'vitest';
import { Progress } from '../../src/client/lib/storage.ts';
import { LESSON, LESSONS, PATH_LESSONS, liveLesson } from '../../src/shared/data/lessons/index.ts';
import type { Check } from '../../src/shared/data/types.ts';
import { checkByKey, checkId, checksSig, choiceKey, hash, homeKey, rawCheckId, RENAMED_CHECKS, renamedCheck, sameChecks, wording } from '../../src/shared/lib/checkid.ts';
import { V1_CHECKS } from '../../src/shared/lib/v1checks.ts';
import { makeMapQuiz } from '../../src/shared/lib/mapread.ts';
import { SNAPSHOTS } from '../../src/shared/data/territories.ts';
import { lessonQuestions } from '../../src/shared/lib/course.ts';
import { makeMistakeQuiz, reviewRound } from '../../src/shared/lib/quiz.ts';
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
/** the choice check of lesson `l` whose question contains `words` */
const zh = (l: string, words: string): Check => LESSON.get(l)!.checks.find(c => 'q' in c && c.q.zh.includes(words))!;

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
    // retired g8a-8 and reused g8b-2: the question the index named then, under the lesson that asks it now (round 186)
    expect(migrateMistakeKey('choice:g8a-8:0')).toBe(choiceKey('g8a-2b', zh('g8a-2b', '张謇创办大生纱厂')));
    expect(migrateMistakeKey('choice:g8b-2:0')).toBe(choiceKey('g8b-1b', zh('g8b-1b', '三大改造基本完成')));
    expect(migrateMistakeKey('choice:g8b-2:1')).toBeNull(); // named two questions over time: cannot be told apart
    expect(migrateMistakeKey('when:qin_unify')).toBe('when:qin_unify');
    expect(cleanMistakes(['when:qin_unify', 'when:no-such-event', 'where:no-such-place', 'order:x,y', 'choice:g7a-1#zzzzzz', 'qin_unify', 'when:qin_unify']))
      .toEqual(['when:qin_unify', 'qin_unify']);
  });

  it('cleans a version-1 device on load: mistakes, their schedule, scores and the resume point', () => {
    const migrated = choiceKey('g7a-1', g7a1.checks[qIdx]);
    const stale = ['choice:g8b-2:1', 'choice:g8b-6:0', 'choice:g7a-1:99', 'when:no-such-event'];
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
    // g8b-1's index 0 named the same question in every version-1 build, and it is still asked there
    const k0 = choiceKey('g8b-1', LESSON.get('g8b-1')!.checks[0]);
    expect([...p.mistakes]).toEqual([k0, choiceKey('g7a-1', g7a1.checks[qIdx])]);
    expect(p.spaced).toEqual({ [k0]: { box: 1, due: 5 } });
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

  it('every index key migrates to the question it named when it was written (v1checks.ts), never another', () => {
    const all = [...LESSONS, ...PATH_LESSONS];
    for (const [lesson, row] of Object.entries(V1_CHECKS)) {
      row.split(' ').forEach((id, i) => {
        const k = migrateMistakeKey(`choice:${lesson}:${i}`);
        if (id === '-') { expect(k, `${lesson}:${i}`).toBeNull(); return; }
        const c = checkByKey(k ?? '');
        // every question a version-1 build asked is still asked today (or was reworded: RENAMED_CHECKS); its key is that
        // of a lesson asking it now
        const asked = all.some(l => l.checks.some(x => 'q' in x && checkId(x) === id));
        id = asked ? id : renamedCheck(id) ?? id;
        expect(c && checkId(c), `${lesson}:${i}`).toBe(id);
        const home = k!.slice(7).split('#')[0];
        expect(liveLesson(home)?.checks.some(x => checkId(x) === id), `${lesson}:${i} → ${home}`).toBe(true);
        if (liveLesson(lesson)?.checks.some(x => checkId(x) === id)) expect(home).toBe(lesson);
        expect(liveMistake(k!)).toBe(true);
      });
    }
    // past the end of what any version-1 build had, or a lesson that had none: dropped
    expect(migrateMistakeKey('choice:g7a-1:3')).toBeNull();
    expect(migrateMistakeKey('choice:no-such-lesson:0')).toBeNull();
    expect(migrateMistakeKey('choice:__proto__:0')).toBeNull();
    expect(migrateMistakeKey('choice:constructor:1')).toBeNull();
    // lessons whose checks have not moved since: the index still names the question at that index
    for (const l of all.filter(x => !/^g8b-[1-6]$/.test(x.id))) {
      l.checks.forEach((c, i) => {
        if (!('q' in c) || V1_CHECKS[l.id]?.split(' ')[i] !== checkId(c)) return;
        expect(migrateMistakeKey(`choice:${l.id}:${i}`)).toBe(choiceKey(l.id, c));
      });
    }
  });

  it('a mistake keyed under a lesson that no longer asks its question moves to the lesson that does', () => {
    const c = zh('g8a-3', '第一条铁路干线');
    expect(homeKey('g8a-8', c)).toBe(choiceKey('g8a-3', c));
    expect(homeKey('g8a-3', c)).toBe(choiceKey('g8a-3', c));
    expect(migrateMistakeKey(choiceKey('g8a-8', c))).toBe(choiceKey('g8a-3', c));
    // one question in two lessons: each keeps its own
    const both = zh('hs1-10', '农村经济体制改革');
    expect(homeKey('g8b-3', both)).toBe(choiceKey('g8b-3', both));
    expect(homeKey('hs1-10', both)).toBe(choiceKey('hs1-10', both));
    // answering it where it is asked now clears the migrated mistake
    device({ mistakes: ['choice:g8a-8:1'] });
    const p = new Progress();
    expect([...p.mistakes]).toEqual([choiceKey('g8a-3', c)]);
    const asked = lessonQuestions(LESSON.get('g8a-3')!, 1).find(q => q.kind === 'choice' && q.prompt.zh === (c as { q: { zh: string } }).q.zh)!;
    p.answer(asked.key!, true);
    expect(p.mistakes.size).toBe(0);
  });

  it('a map-reading mistake whose map is gone is not counted, so the count is what the review offers', () => {
    expect(liveMistake('map:period:nope')).toBe(false);
    const snap = SNAPSHOTS[0].id;
    expect(liveMistake(`map:period:${snap}`)).toBe(true);
    device({ mistakes: ['map:period:nope', `map:period:${snap}`, 'when:qin_unify'], saveVer: 2 });
    const p = new Progress();
    expect(p.mistakes.size).toBe(2);
    expect(makeMistakeQuiz(EVENTS, p.mistakes, 1).length).toBe(p.mistakes.size);
    // every key a round of 读图题 writes is kept
    for (let seed = 1; seed <= 40; seed++) for (const q of makeMapQuiz({ n: 9, seed })) expect(liveMistake(q.key), q.key).toBe(true);
  });

  it('today’s review asks at most 8 missed questions when events are due, 12 in all; the path counts that round', () => {
    const n = (m: number, d: number) => reviewRound(Array(m).fill('m'), Array(d).fill('d')).length;
    expect(n(10, 1)).toBe(9);
    expect(n(10, 0)).toBe(10);
    expect(n(15, 0)).toBe(12);
    expect(n(3, 2)).toBe(5);
    expect(n(0, 20)).toBe(12);
    expect(n(20, 20)).toBe(12);
    expect(reviewRound(['a', 'b'], ['x'])).toEqual(['a', 'b', 'x']);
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
    const data = { mistakes: [`choice:g7a-1:${qIdx}`, 'choice:g8b-2:1'], lessons: { 'g8b-1': [5, 5], 'g7a-1': [1, 2] } };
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
    p.answer(`map:period:${SNAPSHOTS[0].id}`, false, [], 4000);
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

  it('a mistake saved under a reworded question’s old id survives load and import as the new question (RENAMED_CHECKS)', () => {
    // two rewordings: zzold0 → zzold1 → the question as it reads now
    const old = 'choice:g7a-1#zzold0', mid = 'choice:g8a-8#zzold1', now = choiceKey('g7a-1', q0);
    expect(migrateMistakeKey(old)).toBe(old);
    expect(liveMistake(old)).toBe(false);
    expect(cleanMistakes([old])).toEqual([]); // without an alias the mistake is lost
    RENAMED_CHECKS.zzold0 = 'zzold1'; RENAMED_CHECKS.zzold1 = checkId(q0);
    try {
      expect(renamedCheck('zzold0')).toBe(checkId(q0));
      expect(renamedCheck(checkId(q0))).toBeUndefined();
      expect(checkByKey(old)).toBe(q0);
      expect(migrateMistakeKey(old)).toBe(now);
      expect(migrateMistakeKey(mid)).toBe(now); // under a retired lesson: keyed under the lesson asking it now
      expect(cleanMistakes([old, mid, now])).toEqual([now]);
      expect(cleanKeyed({ [old]: { box: 1, due: 7 } })).toEqual({ [now]: { box: 1, due: 7 } });

      const store = device({ mistakes: [old, 'when:qin_unify'], spaced: { [old]: { box: 2, due: 9 } }, saveVer: 2 });
      const p = new Progress();
      expect([...p.mistakes]).toEqual([now, 'when:qin_unify']);
      expect(p.spaced).toEqual({ [now]: { box: 2, due: 9 } });
      expect(read(store, 'mistakes')).toEqual([now, 'when:qin_unify']);
      // the review asks the question as it reads now
      const q = makeMistakeQuiz(EVENTS, p.mistakes, 1).find(x => 'key' in x && x.key === now)!;
      expect(q.type === 'choice' && q.prompt.zh).toContain(q0.q.zh);

      device({ saveVer: 2 });
      const r = new Progress();
      expect(r.importData(JSON.stringify({ version: 2, watched: [], learned: [], quizBest: 0, lessons: {}, mistakes: [mid], spaced: { [mid]: { box: 0, due: null } } }))).toBe(true);
      expect([...r.mistakes]).toEqual([now]);
      expect(r.spaced).toEqual({ [now]: { box: 0, due: null } });
    } finally {
      delete RENAMED_CHECKS.zzold0; delete RENAMED_CHECKS.zzold1;
    }
  });
});
