# 历史课堂 · Course design and lesson authoring

The course turns the atlas into a classroom: **one lesson per textbook unit** (八上 unit 2 has two: g8a-2b, formerly g8a-8, holds the economy, schooling and publishing that the 2025 edition folded into that unit from the old unit 8; 八下 unit 1 has two: g8b-1, the founding and consolidation of 1949–1953, and g8b-1b, the First Five-Year Plan, the 1954 Constitution and the socialist transformation to 1956) of the 统编版 middle-school books
(七上 → 八下; 八下 follows the 2026 edition, whose seven units run in time order) and the high-school 《中外历史纲要（上）》 (revised edition: eleven units, unit 11 the new era from 2012), each told in steps on the map and checked with 随堂检测.
It is modelled on pocket-planet's geography classroom (lesson → steps that drive the globe → quiz → score and take-aways
→ next lesson).

## Where things live

| What | Where |
|---|---|
| Types (`Lesson`, `LessonStep`, `Check`) | `src/shared/data/types.ts` |
| Lessons, one file per book | `src/shared/data/lessons/{g7a,g7b,g8a,g8b,hs1}.ts`, gathered in `lessons/index.ts` |
| Learning-path lessons for chapters 2–7 | `src/shared/data/lessons/ch{2..7}.ts` (`PATH_LESSONS`; not in the textbook course) |
| Learning-path rules | `tests/unit/path-lessons.test.ts`, shared rules in `tests/unit/lesson-rules.ts` |
| Questions, unit test, course order | `src/shared/lib/course.ts` |
| Course picker (历史课堂 dialog) | `src/client/ui/learn.ts` |
| Lesson player and unit test | `src/client/ui/lesson.ts` |
| Content invariants | `tests/unit/course.test.ts` |

## Flow

1. **Course picker**: 课本 (the learning path) → 练习与复习 → 按教材学 opens the 历史课堂 dialog: book tabs, then every unit of the book with its lesson
   (minutes, blurb, best score) and its 单元测验; a ✓ marks a passed unit. Picking one closes the dialog.
2. **Lesson scene**: the lesson runs as a view of the column, over the annals, until it ends. The step card says one thing at a time; the map shows it (year, camera, the event's model,
   a polity's area). Steps about an event offer **看动画** (its story) and **详情** (its card, stacked over the lesson in the column).
   The map stays free to explore.
3. **随堂检测**: the lesson's checks, one at a time. Each answer locks and shows right/wrong and *why*; the next
   question unlocks only after answering.
4. **Score**: right answers, the take-aways (本课要点), what to review (the missed questions' events) and the next lesson.
5. **单元测验**: the unit's lesson checks, plus "when" questions on its core events and questions on its map phases
   (`periodQuestion`), shuffled. Generated choices (these and the 读图题 map questions) take their wrong options from
   `alike()` in `shared/lib/mapread.ts`: about as long as the answer in both languages and of its form, with the answer's
   rank by length drawn by seed, so length gives nothing away.

Progress (best score per lesson and unit test) is kept in localStorage. `#lesson=<id>` opens a lesson directly (the old
`#lesson=g8a-8` opens g8a-2b, `RENAMED` in `lessons/index.ts`).

## Learning-path lessons

The learning path (`docs/design/learning-redesign.md`) teaches chapters 2–7 with its own short lessons, `ch<n>-1` …: 2–4
per chapter, 5–9 steps and 3–5 checks each, at most 10 minutes, in time order, never repeating an event within the
chapter, and together teaching every event the chapter lists to know. They follow the same rules as textbook lessons;
`book`/`unit` name the closest textbook unit. In the player, every third step is followed by an unscored quick recall
("when did …?") about a step just read. Every step carries `src`, a short bilingual citation of where its content
comes from (the 统编版 textbook unit and/or a primary or standard reference), shown under the step.

## Writing a lesson

```ts
{
  id: 'g7a-3', book: 'g7a', unit: 3, minutes: 12,
  title: { zh: '…', en: '…' }, blurb: { zh: '…', en: '…' },
  steps: [
    { year: -230, at: [110, 34, 60], title: {…}, body: {…} },   // a written step: a year and a camera target
    { ev: 'qin_unify', polity: 'qin', body: {…} },              // an event step, its text rewritten for the lesson
    { ev: 'dazexiang' },                                       // an event step using the event's own title and summary
  ],
  checks: [
    { q: {…}, options: [{…}, {…}, {…}, {…}], answer: 1, why: {…}, ev: 'qin_unify' },
    { order: ['qin_unify', 'dazexiang', 'han_found'] },        // put in time order (by the events' years)
    { where: 'zhangqian', tol: 500 },                          // find it on the map (event or place id)
  ],
  keys: [{…}, {…}],
}
```

Rules (enforced by `tests/unit/course.test.ts` where they can be):

- **Bilingual**: every learner-facing string is `{ zh, en }`; English has no Chinese characters.
- **Textbook first**: follow the unit's 统编版 content and wording (课标要点); do not invent facts. Keep each step body
  to 1–3 sentences (about 40–90 Chinese characters).
- **Steps**: 3–8 per lesson, in story order. Open with a written step that sets the scene (year + `at`), then event
  steps. At least one step has its own `body`. Only reference events that exist (`src/shared/data/events-*.ts`) and
  polities that exist (`src/shared/data/polities.ts`); a `polity` must be on that year's map to be highlighted.
- **Camera**: `at: [lon, lat, dist]`; dist ≈ 25 for a region, 40–60 for China, 80+ for Eurasia.
- **Checks**: 3–5 per lesson, at least one written multiple-choice question (`q`), usually one `order` and one `where`.
  Options: 3–5 distinct, plausible and drawn from the same period's vocabulary; spread the right answer's position; the right one must not stand out by length (`noLengthGiveaway`: strictly the
  longest in at most 20 % of lesson checks per language, never 1.5× longer than every wrong option in both);
  `why` explains the answer in one or two sentences. `order` uses 3–5 events with different years.
- **Take-aways**: 2–4 `keys`, the sentences a student should be able to write in an exam.

## Rewording a check

A student's saved mistake on a written check is keyed by a hash of the check's Chinese question (`checkId` in
`src/shared/lib/checkid.ts`; punctuation, spacing and full-width forms are ignored, a changed word is not). Load and import
(`shared/lib/saved.ts`) drop a mistake whose id no longer finds a question, so rewording a question would silently lose
every student's mistake for it. `tests/unit/check-ids.json` registers every current check (lesson, `id`, the first
version-2 builds' `raw` id, the question), and `tests/unit/check-ids.test.ts` guards it:

- **A registered id is gone** (the question was reworded, or a punctuation edit changed its `raw` id): the test prints
  the lines to add to `RENAMED_CHECKS` in `checkid.ts`, old id → new id (it guesses the new id when the lesson has
  exactly one new question). `checkByKey` reads an old id as its successor (chains are followed), so load and import
  rewrite the saved mistake to the new key and the review asks the new wording. Never remove an alias.
- **A question was truly retired**: delete its entry from `check-ids.json` by hand (regenerating keeps it, so a
  question is never dropped without a decision).
- **A check is new or moved to another lesson**: run `npm run checks:registry` (the test with `UPDATE_CHECK_IDS=1`)
  and commit the file.
