# 长河 Ages · 3D Atlas of Chinese History

**Live:** https://ages.genisisiq.com/

A bilingual (中文 / English), animated 3D atlas for learning Chinese history at middle-school and high-school level. Read down the chronicle beside the map, from the Stone Age to today, and the territory map repaints itself on a real terrain relief. Tap an event to read its key points and the textbook units it belongs to. Press **Play** to watch the event unfold: armies march, walls and canals build themselves, and fleets sail across the map. Procedural 3D models (palaces, chariots, treasure ships, steam trains, rockets) mark each event, and Wikipedia sits one click away for background reading.

It is an original 3D re-imagining inspired by [jiangshan-map](https://github.com/DeanChensj/jiangshan-map) and does not reuse its code. **Phase 1** covers Chinese history; **phase 2** will add world history (see [docs/product/roadmap.md](docs/product/roadmap.md)).

| Desktop | Story animation | Journey | Mobile |
|---|---|---|---|
| ![home](docs/assets/screenshots/desktop-home-zh.jpg) | ![story](docs/assets/screenshots/desktop-story-qin.jpg) | ![journey](docs/assets/screenshots/desktop-journey.jpg) | ![mobile](docs/assets/screenshots/mobile-event.jpg) |

## Features
* **Learning path (学习路线)**: the app opens on Chinese history told in ten chapters, from the first humans to today. Each chapter has a one-line big idea, its episodes (篇章) first, the events to know (each opens on the map, ▶ marks a 3D story) and its map lessons with progress. A **Continue** button resumes where you stopped, and practice (quiz, mistake review, textbook units) sits at the foot. It is the **课本** tab of the column. See [docs/design/learning-redesign.md](docs/design/learning-redesign.md).
* **Episodes (篇章)**: 81 learning units from the first humans to today, each one question answered in our own text (background, course, impact) over one still map, with numbered events, primary-source quotes, people, three checks and the episodes it follows from and leads to. Six themes (专题) gather them across the eras. See [docs/design/episodes.md](docs/design/episodes.md).
* **3D terrain relief** of East Asia, generated from open elevation data, with rivers and coastlines, in atlas, relief, ink or plain styles. Zoom in close and finer relief (down to ~40 m per pixel) streams in for the area in view; models and labels grow as you zoom.
* **Annals (编年)** spanning about 1 million years: every era with its entries in one stream, curated events set large and chronicle entries one line. Reading down the stream moves the year, a slim dynasty ruler on its edge takes long jumps, and play scrolls it (see [docs/design/annals.md](docs/design/annals.md)). Space follows the amount of history, so dense periods get more room. **205 territory snapshots** (Xia → PRC; from 403 BCE to 1949 our own maps, generated from sourced seat holdings) crossfade as the year changes (borders stay crisp when you zoom in), and capitals, period place names (长安 / 西安, 汴京 / 开封 …), polity labels, walls, canals and routes follow the year. The "now" readout at the top of the column shows the era, the year, the reign era (年号, e.g. 宋神宗 · 元丰八年, with rival regimes' eras on hover) and the realm's area.
* **Full-screen map**: the 3D terrain fills the window and the one column floats over its right side (a bottom sheet on phones).
* **979 events**: 225 curated events plus 754 chronicle entries of our own. Each curriculum event has a bilingual summary, key points (考点), people, location and its units in the textbooks (七年级上/下, 八年级上/下, 高中《中外历史纲要（上）》), plus a procedural 3D model.
* **111 scripted story animations, acted out in 3D**: sand-table miniatures act it out on the map — foot and horse formations led by a mounted general march and clash under their standards (troop types — chariots, archers, cavalry, firearms — equipped by era, and named formations such as 锋矢阵 wedge, 鹤翼阵 wings and 圆阵 circle on a battlefield with camps, arrow volleys, trebuchets or cannon), people dressed in their era's costume, cinematic camera shots (low, push-in, crane, shake), defenders hold the gate in sieges and the victor's flag goes up over it, fleets sail with wakes, conquests spread across the map as a glowing front, banners rise over captured cities, and the camera follows, orbits and cuts to cinematic title cards. Walls, canals, railways and fireworks round them out. They have bilingual captions, optional narration (Web Speech), pause / skip / speed controls, and the playhead drives the year. All other events get an automatic mini-story staged by kind (a battle for wars, a model and orbit otherwise).
* **43 journeys**, at least one in each of the 28 periods (from 北京人 and 黄帝 through 秦始皇东巡, 张骞通西域, 玄奘西行, 鉴真东渡, 郑和下西洋 and 徐霞客 to 长征): the traveller, dressed for their period, crosses the map stop by stop on foot, horseback, chariot, ox cart or boat, with what happened there and a quote from the sources. Period cards list their journeys and person cards list everyone's own.
* **Places and people**: click a place for its names through the ages, capital years, lore and nearby events. 374 historical figures (statesmen, generals, thinkers, writers, scientists) have cards linking to their events, journeys and episodes, and each period card has an overview and key figures. Search finds old names (汴梁 → 开封), aliases (苏东坡), events by their other names (党的十八大, HZMB), journeys and episodes (also by their key terms) and lessons by their textbook unit's title. An exact name ranks above partial matches, and a city typed in full comes before events whose titles start with it (西安 before 西安事变; an old name such as 武昌 still puts 武昌起义 first); 唐朝 / 明代 / Han dynasty find the era, 汉 / 宋 find both halves (西汉 · 东汉), traditional characters fold to simplified (漢朝, 長安) and punctuation is ignored (《史记》, Xi’an).
* **Hover and select on the map**: the dynasty's people, buildings, customs and foods, the capital and event models stand on the map without name plates, and events show as small kind-glyph badges. Point at any of them for a tooltip (name and subtitle), a 3D grow and a glowing ground ring; click to open its card; the map flies there and a ring marks what is selected. With the administrative layer on, pointing at open land names the prefecture in the same tooltip. That is all: one behaviour for every object, no duplicate badge where a model already stands for an event, and one card per person (a figure standing on the map carries their lifespan, journey and events on that card). Routes, trails and rings are painted on the map as unbroken lines and perfect circles that hills never cut.
* **42 procedural 3D models** built from primitives in Web Workers, with simple rigs (flags flap, wheels spin, smoke rises).
* **Wikipedia reader** in Chinese (简体) or English, unfolding beside the card: lead and every section as plain paragraphs (nothing folded), image, reading time and a link to the full article. It falls back through interlanguage links and works offline gracefully.
* **History course (历史课堂)**: 34 lessons, one per textbook unit (七上 to 八下 and 高中《中外历史纲要》上, whose revised edition has eleven units with 中国特色社会主义新时代 as unit 11; 八上 follows the 2025 edition’s seven units and its unit 2 has two lessons; 八下 follows the 2026 edition’s seven units, in time order, and its unit 1 has two lessons), in the style of a geography classroom. Each lesson walks through 4–16 steps that drive the map (year, camera, highlighted polity, event model, ▶ watch), then a 随堂检测 with multiple-choice, time-order and find-it-on-the-map questions, explanations after each answer, a score, take-aways, review links and the next lesson. Each unit also has a unit test, progress is saved locally, and lessons have `#lesson=<id>` links. See [docs/design/course.md](docs/design/course.md).
* **读图题 — Read the map**: a quiz mode that hides every name, the year, the annals and the models, leaving only borders and relief. Learners tell the period of a map, name a highlighted polity (the year is given) pick the earlier of two maps A/B, say what changed from one map to the next (a polity appears, is gone, grows or shrinks), and end each round by drawing a border from memory on the bare relief (画疆域, scored by overlap with the real territory); answering brings the names back on the same map and explains it. Questions are generated from the territory snapshots, so they are always true to the map shown, and missed ones go to mistake review. This trains 时空观念, the skill a chat model cannot show or grade (see [docs/product/monetization.md](docs/product/monetization.md)).
* **Mastery and weekly report**: every answer, lesson step, card and story updates a per-event mastery level (new → seen → practised → mastered on a second day; due again after 3, 14 or 30 days; weak after a miss). The learning path shows *What I know* with a bar and per-chapter hairlines, colours the events to know by mastery and offers *Today's review* (missed questions plus events falling due). *My map* puts every event to know on the map, marked by mastery. The weekly report (学习周报) shows the streak, days and answers against last week, mastery per chapter and what to review next, and saves as a 1080×1350 image or shares as text, from local progress only.
* **Classroom (课堂演示) for teachers**: build a playlist from event cards, journeys and episodes (*Add to classroom*) or a whole chapter (*Present this chapter*, which asks before replacing items of the teacher's own list), reorder it and give it a title; it is saved on the device. *Present* turns the screen into a projector view — no side panel or toolbar, one event at a time with a large caption, its year and summary, the map flying to it — stepped with the arrow keys or a clicker's Page Up / Down, `P` to play the event's 3D story, `Esc` to leave. *Copy link* shares it as `#show=e.qin_unify~j.<journey>~p.<episode>…&st=<title>` (an episode is presented as its question over its map) (at most 40 known items), which opens the same playlist for students or colleagues. A shared playlist can be presented as it is but never replaces the teacher's own saved list: edits to it stay unsaved, *Save as my list* keeps it, *Back to my list* returns to theirs.
* **Quiz** in two modes. *History questions* has three types: *when* (pick the year), *where* (click the map; graded by distance) and *order* (sort events). *Ancient places* (古地名定位) asks where a period name was (五代十国时期的「祯州」在哪里？): place names are hidden, you click the map, score up to 100 by distance and earn an official rank (书院童生 → 太史令 · 舆图大家). Every answer is revealed on the map.
* **Chronicle (本时期大事)**: the period details list every event of the dynasty in view, not just the textbook ones, with a 全部 / 课本 filter, ◆ for map-changing events and ▶ for scripted stories. It follows the year and highlights the current entry.
* **Period details (本时期)**: the 本时期 tab names the territorial phase (e.g. 明 · 06 / 10), with bars to step between phases, its years, capital and area, every coexisting polity with its area (click to fly there, hover to highlight) and a note on what changed; a line key for borders, walls, canals and roads sits on the map's lower left. The previous phase's borders show as a dashed red **ghost line**, and moving to the next phase **grows** the new borders out of the old ones, so expansion and loss stand out.
* **Event beam**: the open event stands under a soft light beam rising from its selection ring, so it can be found from far away.
* **Year controls**: ⏮ ▶ ⏭ under the "now" readout step to the previous / next event or phase and play the annals, with a speed button and 全部纪事 / 只看大事 (every entry or the key events only). The arrow keys step too (Shift = ±10 years), and search takes a year (1415, -221, 前221, 221 BC). Realm areas are precomputed by `npm run data:areas`.
* **Guqin music (雅乐)**: optional background guqin tracks from the settings menu.
* **One column beside the map** (see [docs/design/annals.md](docs/design/annals.md)): the head (brand, search, settings, **EN / 中**), the "now" readout with its controls, the tabs **编年 · 课本 · 专题 · 本时期**, and the body: the annals stream with its ruler, under the pages (本时期; 专题 with themes, journeys and trails; settings: 01 map style, 02 layers, 03 sound & display, help) and the stack of views (path ▸ lesson ▸ quiz ▸ episode ▸ card), each with a way back. The card's W button unfolds the Wikipedia article. The map carries only the map, the line key bottom left and, while they run, the story caption and the trail bar. On phones the column is a bottom sheet with three heights (peek, half, full), and the camera keeps the selected subject above it.
* **No anachronistic names**: the map only prints a place name in the years it was actually used (e.g. 西安 only from 1369, 上海 from 1292, 北京 from 1403); before that it shows the period name (长安, 汴京, 燕京 …) or nothing.
* **Map styles**: atlas (default), relief (paper), ink (dark) and plain.
* **Shareable deep links**: `#e=<event>`, `#y=<year>`, `#p=<place>`, `#person=<id>`, `#life=<id>`, `#j=<journey>` (kept in the address bar while the journey plays), `#lesson=<id>`, `#ep=<episode>`, `#era=<id>`, `#trail=<id>`, `&lang=zh|en` (followed for that visit only; it does not change the saved language). The same keys also work in the query string (`?year=1415`). Every card has a share button: the system share sheet on phones, a copied link elsewhere.
* **Installable and offline**: a web app manifest and a service worker (`src/client/sw.js`, versioned per build) let the app be installed. Once its complete offline cache has installed, it reloads without a network; only Wikipedia, finer terrain and music need one. An incomplete update leaves the previous offline version in place. A deployed update never reloads a page in use: it takes over at once only if the visitor has not touched the page yet and no other app tab is open; otherwise a small notice (held back while presenting) offers *Reload* (which tells the waiting worker to take over) or *Later*, and the update also applies once every app tab is closed.
* **Quality setting**: Settings › 03 offers 高画质 / 省电流畅 (battery saver: coarser terrain, DPR 1, no antialiasing), remembered on the device; the renderer also lowers its resolution on its own when the frame rate drops.

## Quick start
```bash
npm install
npm run dev            # http://localhost:5174
npm run build          # typecheck (app config) + production build → dist/
npm run preview        # serve dist/ on http://localhost:4173
```
The app is fully static: deploy `dist/` to any static host. `.github/workflows/ci.yml` typechecks, unit-tests, builds and runs the Playwright suite on every push and pull request. When CI passes on `main`, `.github/workflows/pages.yml` (run by `workflow_run`) publishes that commit to GitHub Pages (`https://ages.genisisiq.com/`) if it is newer than the live site, whose `commit.txt` names the tested commit it was built from; a failing commit is never deployed. Pushes to `main` do not cancel each other's CI, so every pushed commit gets a finished run. Wikipedia, fine terrain tiles and music require network access; Wikipedia calls the public MediaWiki API directly from the browser.

`index.html` sets a strict Content-Security-Policy (the site itself, the Wikipedia API, Wikimedia images and recordings, the terrain tiles; no eval, no plugins, no inline script but the boot script, allowed by its hash) and `no-referrer`. A new outside host must be added there. If you edit the inline boot script, replace its `sha256-…` in `script-src` too: `tests/unit/csp.test.ts` fails and prints the value it expected, or compute it from the exact text between `<script>` and `</script>`:
```bash
node -e "const s=require('fs').readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];console.log(require('crypto').createHash('sha256').update(s).digest('base64'))"
```

## URL flags
| Flag | Effect |
|---|---|
| `?lowfx=1` | low-cost rendering (DPR 1, no antialiasing) for this visit, whatever the saved quality setting. Without a saved setting, low cost is already the default on devices with two cores or fewer and under a software renderer (SwiftShader, llvmpipe, Microsoft Basic Render Driver) |
| `?map=atlas\|paper\|ink\|plain` | map style for this visit (otherwise the saved choice, else atlas) |
| `#e=<event id>` | open an event, e.g. `#e=zhenghe`, `#e=qin_unify` |
| `#y=<year>` | jump to a year (negative = BCE), e.g. `#y=-221`, `#y=1405` |
| `&lang=zh\|en` | UI and content language for this visit, without changing the saved choice (otherwise the saved choice or the browser language) |

## Keyboard
`/` search · `Space` play/pause (story or annals) · `←`/`→` previous / next event (with nothing open, step the annals; `Shift` = ±10 years) · `[`/`]` previous / next trail stop · `R` reset view · `Esc` close or stop.

## Tests
```bash
npm run typecheck      # both tsconfigs: tsconfig.json (app) and tsconfig.node.json (scripts, tests)
npm test               # Vitest, 447 tests: data integrity, textbook tags, text invariants, no lines across the sea, timeline/search/quiz logic, CSP, model builders
npm run test:e2e       # Playwright, 33 tests (desktop + mobile); see below for headless Linux
npm run test:all
```
Both configs are strict with `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `noImplicitOverride` and `noFallthroughCasesInSwitch`. The node config also sets `erasableSyntaxOnly` (Node runs the TypeScript directly), and the tests pull client code (scene classes, the speech stub) into it, so anything a test imports may not use constructor parameter properties, enums or namespaces; write fields instead.

`tests/unit/text.test.ts` walks every export in `src/shared/data` and checks each `{ zh, en }` pair: non-empty and trimmed, no Chinese in English, full-width punctuation and curly quotes in Chinese, curly double quotes in English, balanced brackets and quotes, no doubled words or punctuation, sentences that start with a capital and end with a stop, whole non-zero years in order and coordinates on the map. `tests/unit/episodes.test.ts` and `tests/unit/course.test.ts` also fail if the right answer gives itself away by length: it may be the longest option in at most 12 % of episode checks and 20 % of lesson checks per language, and never 1.5× longer than every wrong option in both languages.
WebGL in containers needs a display and SwiftShader. Run `xvfb-run -a npx playwright test`. The e2e suite saves screenshots in `docs/assets/screenshots/`; set `AGES_SCREENSHOTS_DIR` to write them elsewhere.

## Project layout
```
src/shared/data     content: eras, polities, territories, places, events, episodes, people, stories, lessons, curriculum (all bilingual)
src/shared/lib      pure logic: timeline axis, search, quiz and map-reading questions, mastery, course, report
src/client/scene    three.js: view/camera, terrain, territory painter, labels, fx & particles, atlas composition
src/client/models   procedural model kit, builders, Web Worker baking
src/client/story    story player (runs StoryStep scripts)
src/client/app      app wiring: the shell (map + column), navigation, deep-link routing, learning focus
src/client/ui       DOM components (annals, episode, path, lesson, card, reader, period, quiz, menus, caption)
src/client/lib      i18n, Wikipedia client, storage, deep links, speech, plan
scripts/            fetch-terrain.ts (terrain heightmap), build-territories.ts (our territory maps), build-basemap.ts (Natural Earth outlines), compute-areas.ts (territory areas), split-own.ts / prune-shapes.ts (build-time data split)
docs/               product spec, roadmap, architecture & ADRs, design notes, data sources, content guide
```
See [docs/README.md](docs/README.md).

## Content and accuracy
The territory maps from 403 BCE to 1949 are our own, generated from sourced seat holdings over the relief ([docs/data/territories.md](docs/data/territories.md)); earlier periods, 1937–1945 and the PRC are our own schematic simplifications of the textbook maps. All boundaries are for teaching, not authoritative. The app says so in its help dialog. Textbook events follow the national middle-school (统编版) and high-school curricula; 749 further chronicle entries are our own, written from the standard histories (docs/data/content.md). Corrections are welcome. See [docs/content-guide.md](docs/content-guide.md).

## Credits
* Elevation: [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen), derived from SRTM, GMTED2010, ETOPO1 and other public-domain sources.
* Background reading: [Wikipedia](https://www.wikipedia.org/), text under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), fetched live and attributed in the reader.
* Chronicle events, settlements, people, journeys, reign eras and great works: our own ([docs/data/content.md](docs/data/content.md)); modern outlines and lakes from Natural Earth (public domain). See [NOTICE.md](NOTICE.md).
* Architecture patterns and the low-poly model kit (figures, timber buildings, ships, animals): adapted from the pocket-planet (Terrastra) project.
* Fonts: [Geist / Geist Mono](https://vercel.com/font) (Vercel) under the SIL Open Font License 1.1; Chinese uses the system CJK sans.

## License
GPL-3.0 (see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md)).
