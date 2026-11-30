# Episodes (篇章)

Status: sample — 秦汉 (8 episodes), 2026-11-30. The annals (docs/design/annals.md) stay the way to browse time;
episodes are the way to *learn* it.

## Why

The annals made time readable but not understandable. Events are single facts (a chronicle line is ~34 characters), so
reading row after row gives dots without lines, and a map that follows every row jumps across the country while the
reader is trying to read. The data had two levels — era (28) and event (945 in China) — and nothing in between that
answers *why*.

## The structure

```
时代 Era (≈28)               the frame: what the age was like
  └ 篇章 Episode (≈150–200)  one stretch of time, one question — the learning unit
       └ 事件 Event (945+)   facts, hung under episodes as evidence
threads: 人物 people · 地点 places · 专题 themes (THEMES in src/shared/data/episodes/index.ts)
```

An episode (`Episode` in src/shared/data/types.ts) has:

- a **question** (核心问题) and a short **answer** (结论, folded until the reader asks for it);
- our own **text** in three parts — background (why), course (what happened), impact (why it mattered) — of a few
  paragraphs each. Events are named inline as `[[event-id|words]]`;
- **one map**: a camera frame (`at`) and one to three map states (`maps`, e.g. before/after); a paragraph may set the
  map's year (`year`), the camera never moves while reading;
- its **events** in teaching order — the numbers on the map and in the text;
- **sources** (史料): a short primary-source quote, where it comes from, and what it says in plain words;
- people, key terms, three checks, the episodes it follows from and leads to (`causes`/`leads`, both ways), the
  textbook units that teach it and its themes.

The textbook is a mapping onto episodes (`textbook`), not the structure.

## The page

The episode is a view of the column (over the annals, under the card): head (era · number, span, title, question,
map states), then the reading. The paragraph at the reading line (a third down) is marked; its first event's pin is
marked on the map; a paragraph with a `year` changes the borders after a short pause. Clicking an event link marks it;
clicking it again opens its card. Then: sources, the answer, people, terms, the numbered events (card, ▶ story),
checks, follows-from / leads-to, textbook and theme tags; previous / next episode at the foot.

Ways in: an era's opening in the annals lists its episodes; `#ep=<id>` links.

## Writing

Model: src/shared/data/episodes/qin-unify.ts. Rules (checked by tests/unit/episodes.test.ts):

- facts from the 统编版 textbook and the standard histories; never invent; when unsure, leave it out;
- our own words, for a 13–16-year-old; each paragraph explains why/how and connects cause → effect;
- 2 background, 2–3 course, 2 impact paragraphs of ~70–140 characters; the last hands on to the next question;
- zh and en name the same events in the same order; every named event is in `events`;
- sources only when the exact wording is certain; checks test understanding, not only recall.

## Next

- the other eras' episodes;
- the 课本 / 专题 / 人物 tabs as filters over episodes;
- an event card's "本篇" link back to its episode; episodes in search.
