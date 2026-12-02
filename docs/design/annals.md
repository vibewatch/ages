# Annals layout

Status: the app's layout (`src/client/ui/annals.ts`, `src/client/app/shell.ts`). The previous layout (masthead, toolbar, bottom timeline, left panel) is kept on branch `legacy/v1`, and the first prototype on `proto/annals`.

## Idea

The content is a chronicle: our own entries, written year by year. So the interface *is* the chronicle. There is one
column beside the map, and reading down it moves through time while the map follows. Three surfaces become one: the
timeline, the card and the period panel. The column has three parts:

- **Head**: brand, search, settings, language. It replaces the top toolbar.
- **Now**: the era, the year, the reign and the realm's area at the "now" line, with ⏮ ▶ ⏭, speed and 全部纪事 / 只看大事.
  It replaces the masthead card.
- **Tabs**: 编年 (the annals) · 课本 (the learning path) · 专题 (themes, journeys and trails) · 本时期 (period details).
- **Body**:
  - **Dynasty ruler**: a slim strip on the column's edge. It is the whole span at a glance, drawn to the stream's
    proportions. Press or drag it for long jumps. It replaces the bottom timeline.
  - **Stream**: era chapters, each with its entries. Curated events are set large; chronicle entries are one line.
    Clicking an entry opens it in place (key points, people), and 详情 opens its full card. Over the stream sit the pages
    (本时期, 专题, settings) and the stack of views (path ▸ lesson ▸ quiz ▸ episode ▸ card), each with a way back.

The map carries nothing but the map.

## Reading moves time

A fixed "now" line sits at `--line-n`% of the stream's height (30% on desktop, 24% on phones). The row crossing it is
the entry on the map. Between two rows the year is interpolated, so borders change as you read, not only at the
entries. When the reader pauses (420 ms), the camera glides to the entry at a reading distance — only if the entry is not
already well inside the free part of the map, so reading along one region keeps the map still.

Space per period follows the amount of history, not the calendar. Busy centuries are long, quiet ones short. This is
the non-linear axis the old timeline needed its lens for.

## Episodes

An era's opening lists its episodes (篇章, docs/design/episodes.md): the annals are for browsing time, episodes for
learning it. An episode opens as a view of the column over the stream.

## Lenses and modes

The textbook path, lessons, quizzes, trails, journeys, stories and the classroom keep their own views and drive the
annals through the old timeline interface (`set`, `step`, `setPlaying`, `select`, `setChapter`). The learning path's
chapters are numbered beside the ruler; the chapter being learned is marked there. Play scrolls the stream, and the map
and camera follow.

## Phone

The same column becomes a bottom sheet with three heights on its grip: peek, half and full. Peek shows the "now" line
only. The ruler stays on the sheet's edge.

## Open questions

- Lenses as filters of the stream itself (a chapter, a theme, a person's life), instead of separate views.
- Virtualising the stream: all ~1 000 entries are in the DOM today.
