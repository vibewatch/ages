/**
 * Content that tests/e2e/app.spec.ts still pins by name or position. A content edit that moves one of these fails here
 * in `npm test` (seconds) instead of in CI's e2e run (after the push). Each message names the e2e test to update.
 * Counts the e2e tests only step through (trail stops, lesson steps, chapter key events, journeys) are read from the
 * data at runtime there, so they need no pin.
 */
import { describe, expect, it } from 'vitest';
import { CHAPTER, CHAPTERS } from '../../src/shared/data/chapters.ts';
import { JOURNEYS } from '../../src/shared/data/corpus.ts';
import { EPISODE } from '../../src/shared/data/episodes/index.ts';
import { EVENT } from '../../src/shared/data/events.ts';
import { LESSON } from '../../src/shared/data/lessons/index.ts';
import { TRAIL } from '../../src/shared/data/trails.ts';
import { makeMapQuiz } from '../../src/shared/lib/mapread.ts';

describe('content pinned by the e2e tests', () => {
  it('learning path: ten chapters, chapter 5 is Sui–Tang, the Grand Canal has a next key event', () => {
    const at = 'e2e "learning path: opens on arrival…" and "learning focus: …"';
    expect(CHAPTERS.length, `${at} expect .pl toHaveCount(10)`).toBe(10);
    const ch = CHAPTER.get('sui-tang')!;
    expect(ch.n, `${at} expect "Chapter 5"`).toBe(5);
    expect(ch.lessons[0], `${at} clicks [data-lesson=ch5-1]`).toBe('ch5-1');
    const i = ch.keys.indexOf('grand_canal');
    expect(i, `${at} clicks .pl-key[data-ev=grand_canal], then ArrowRight to the next key`).toBeGreaterThanOrEqual(0);
    expect(i, `${at} ArrowRight from grand_canal`).toBeLessThan(ch.keys.length - 1);
    for (const k of ch.keys) expect(EVENT.has(k), `${at}: key event ${k} counts as a map pin`).toBe(true);
  });

  it('capitals trail starts at 夏朝建立 then 盘庚迁殷; the maritime trail is found by its English title', () => {
    const at = 'e2e trails ("6. Cross-Dynasty Thematic Trails")';
    const cap = TRAIL.get('capitals')!;
    expect(cap.stops.length, `${at} steps to stop 3`).toBeGreaterThanOrEqual(3);
    expect(EVENT.get(cap.stops[0].event!)?.title.zh, `${at} expects card h2 夏朝建立`).toContain('夏朝建立');
    expect(EVENT.get(cap.stops[1].event!)?.title.zh, `${at} expects card h2 盘庚迁殷`).toContain('盘庚迁殷');
    const silk = TRAIL.get('silk-maritime')!;
    expect(silk.stops.length, 'e2e "4. Omnibox trail search" steps to stop 2').toBeGreaterThanOrEqual(2);
    expect(silk.title.en, 'e2e searches "Maritime Silk Roads", expects "Silk Roads"').toContain('Maritime Silk Roads');
    expect(silk.title.zh, 'e2e expects .tb-title 丝路驼铃').toContain('丝路驼铃');
  });

  it('lesson g7a-3 has the steps and checks the e2e lesson tests walk through', () => {
    const ls = LESSON.get('g7a-3')!;
    expect(ls.steps.length, 'e2e "Lesson resumption" goes to step 3').toBeGreaterThanOrEqual(3);
    expect(ls.checks.length, 'e2e "history course runs a lesson…" answers its checks').toBeGreaterThan(0);
    expect(ls.checks.some(c => 'q' in c), 'e2e phone test checks a written question’s options are in view').toBe(true);
  });

  it('episodes and journeys the e2e tests open by id and title', () => {
    expect(EPISODE.get('qin-unify')?.title.zh, 'e2e expects .ep-title 秦灭六国').toBe('秦灭六国');
    expect(EPISODE.get('tang-ethnic')?.title.en, 'e2e expects .ep-title for tang-ethnic').toBe('The Tang and its neighbouring peoples');
    expect(JOURNEYS.some(j => j.id === 'sushi'), 'e2e clicks [data-journey=sushi]').toBe(true);
  });

  it('map-reading rounds fill their length (e2e expects 9 questions, and 6 for chapter 5)', () => {
    for (const seed of [1, 2, 3, 42, 2026]) {
      expect(makeMapQuiz({ n: 9, seed }), `e2e "读图题" total 9, seed ${seed}`).toHaveLength(9);
      expect(makeMapQuiz({ n: 6, seed, range: CHAPTER.get('sui-tang')!.span }), `e2e "读图题 by chapter" length 6, seed ${seed}`).toHaveLength(6);
    }
  });
});
