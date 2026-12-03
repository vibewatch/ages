# Content guide

All content is bilingual TypeScript data in `src/shared/data`. After editing, run `npm test`: the data tests check ids, references, coordinates, translations, curriculum tags and stories, and `tests/unit/text.test.ts` checks every string (Chinese with full-width punctuation and curly quotes “”, English with curly quotes and no Chinese, balanced brackets, no doubled words, sentences with a capital and a stop).

## Add an event
Add an `ev({...})` entry to the file for its period (`events-early.ts` up to the Han, `events-middle.ts` up to the Qing, `events-modern.ts` after 1840):
```ts
ev({ id: 'zhenghe', y: 1405, end: 1433, k: 'diplomacy', at: 'nanjing', w: 1, m: 'junk', c: 'g7b.3 hs1.4',
  who: [['郑和', 'Zheng He']],
  t: ['郑和下西洋', 'Voyages of Zheng He'],
  s: ['1405年至1433年，郑和率船队七次远航……', 'Between 1405 and 1433 Zheng He led seven voyages…'],
  p: [['1405—1433年七次', 'seven voyages, 1405–1433']],
  wiki: ['郑和下西洋', 'Ming treasure voyages'] }),
```
| Field | Meaning |
|---|---|
| `id` | unique, snake_case; used in links (`#e=zhenghe`) |
| `y`, `end` | years; negative = BCE (−221 = 221 BCE) |
| `k` | prehistory, politics, war, reform, culture, science, economy, diplomacy, revolution |
| `at` | a place id from `places.ts` or `[lon, lat]` |
| `w` | importance: 1 = textbook headline (pin visible at every zoom), 2 = key, 3 = supporting (pin only when zoomed in) |
| `c` | textbook units: `g7a` 七上, `g7b` 七下, `g8a` 八上, `g8b` 八下, `hs1` 纲要上, then `.unit`; see `curriculum.ts` |
| `m` | model kind (see `MODEL_KINDS` in `event-kit.ts`) or a recipe like `{ kind: 'flag', color: '#c0392b' }` |
| `t`, `s`, `p`, `who` | title, one-paragraph summary, key points (考点), people as `[zh, en]` pairs |
| `aka` | other names search should find, in either language (e.g. `['党的十八大', '18th Congress']`) |
| `wiki` | article titles on zh / en Wikipedia (either may be empty; the reader follows interlanguage links) |

People, chronicle entries and places link to the article of their own name. Where that is no article or only a disambiguation page, add the right title to `PERSON_WIKI` (`corpus.ts`) or to the headline / place tables in `wiki-titles.ts`, checked against the live wiki.

Keep summaries to two or three sentences in textbook terms. Key points should be the facts an exam would ask about.

A new curated event hides any chronicle entry (`content/events-*.ts`) within ±1 year and 1.5°, so check that it does not hide one an episode links to.

## Add an episode
See [episodes](design/episodes.md): one file per textbook block in `episodes/`, modelled on `qin-unify.ts`; `tests/unit/episodes.test.ts` checks event refs, causes/leads and checks.

## Add a story
Add an entry keyed by the event id to `STORIES` in `stories.ts`. Use the helpers `fly()`, `year()`, `cap()`, `lbl()`, `title()`, `banner()`, `wipe()` and `orbit()` and the step types listed in [architecture](architecture/architecture.md#story-dsl). Tips:
* Start with `year()`, `title()` and `fly()`, and alternate action steps with short captions (one idea each).
* Show, don't tell: march an `army` or stage a `clash` (with `label`s), raise a `banner` where a city falls, and use `wipe()` from the victor's capital when the map changes hands.
* Use `par: true` to run an army and a caption together.
* Draw no line across the sea: mark a `route` or `army` leg over water `sea: true` (a journey stop takes `sea` too); the ship or traveller still sails it, and `tests/unit/no-sea-lines.test.ts` checks drawn lines against open-sea boxes.
* Keep a story under about 40 s at 1×, and end on the outcome caption.

## Add or fix a territory snapshot
After adding or changing a snapshot, run `npm run data:areas` to refresh the territory areas; a unit test fails while any snapshot lacks one.

Snapshots in `territories.ts` are listed in time order. `year` is when the map starts to apply, and `title` names the year the outline depicts. Regions paint in order, so put large polities first and carve neighbours after them. Use `hatch: true` for occupied areas and a `label` point when the centroid falls in a bad place. Borders are drawn crisply at close zoom, so trace outlines from a textbook map with enough points to follow rivers and ridges (roughly 40–150 per state), and let neighbouring states share one border chain so they meet without gaps. Sea-side vertices may sit a little offshore (the land mask trims them). A curated snapshot can also name precise geometry in the shape store with `shapes` (the modern maps use Natural Earth's outlines, built by `scripts/build-basemap.ts`); its own regions are then only the fallback while shapes load.

## Places
`places.ts` defines cities and sites with period names (`names: [[from, to, zh, en]]`) and capital periods (`capital: [[from, to]]`). Labels pick the name valid in the current year.

## Models
Builders live in `src/client/models/rich.ts` and `rich2.ts` (detailed one-off models in the hero packs under `src/client/models/heroes/`). A builder receives a root `THREE.Group` and the recipe, and composes primitives from `kit.ts`. To animate a part, name its node `spin`, `flap`, `sway`, `bob`, `flicker` or `smoke`. Register the kind in `MODEL_KINDS` (`src/shared/data/event-kit.ts`) and its builder in the `RICH` map. The model unit test builds every kind.

## Sensitive content
Follow the textbook framing. Borders are schematic and the disclaimer must stay visible. Do not add contemporary political leaders to the year readout.
