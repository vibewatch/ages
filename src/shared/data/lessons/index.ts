/** The history course: one lesson per textbook unit (two in 八上 unit 2 and 八下 unit 1) (统编版初中 and 高中纲要上). Authoring guide: docs/design/course.md. */
import type { Book, Lesson } from '../types.ts';
import { G7A } from './g7a.ts';
import { G7B } from './g7b.ts';
import { G8A } from './g8a.ts';
import { G8B } from './g8b.ts';
import { HS1 } from './hs1.ts';
import { CH2 } from './ch2.ts';
import { CH3 } from './ch3.ts';
import { CH4 } from './ch4.ts';
import { CH5 } from './ch5.ts';
import { CH6 } from './ch6.ts';
import { CH7 } from './ch7.ts';

export const LESSONS: Lesson[] = [...G7A, ...G7B, ...G8A, ...G8B, ...HS1];
/**
 * The learning path's own lessons for chapters 2–7 (`ch<n>-<k>`): the textbook gives the 2,000 imperial years one unit
 * per era, so the path splits each era into short lessons. They are not part of the textbook course; `book`/`unit`
 * name the closest textbook unit.
 */
export const PATH_LESSONS: Lesson[] = [...CH2, ...CH3, ...CH4, ...CH5, ...CH6, ...CH7];
/** every lesson, textbook and path */
const ALL_LESSONS: Lesson[] = [...LESSONS, ...PATH_LESSONS];
/** retired lesson ids that old links (#lesson=…) may still carry → the lesson that took over their material */
const RENAMED: Record<string, string> = { 'g8a-8': 'g8a-2b' };
export const LESSON = new Map(ALL_LESSONS.map(l => [l.id, l]));
for (const [from, to] of Object.entries(RENAMED)) LESSON.set(from, LESSON.get(to)!);
/**
 * A lesson by its own id only, not by a retired one: saved progress that names a step or a check by index (the lesson
 * to resume, a missed question) belongs to the retired lesson and must not be read against its successor.
 */
export const liveLesson = (id: string): Lesson | undefined => { const l = LESSON.get(id); return l?.id === id ? l : undefined; };
/** the lessons of a unit, in order */
export const unitLessons = (book: Book, unit: number): Lesson[] => LESSONS.filter(l => l.book === book && l.unit === unit);
