# Annals layout (prototype)

Status: prototype on branch `proto/annals`, page `annals.html` (src/client/annals/). The app on `main` is unchanged.

## Idea

The content is a chronicle: our own entries, written year by year. So the interface *is* the chronicle. There is one
column beside the map, and reading down it moves through time while the map follows. Three surfaces become one: the
timeline, the card and the period panel. The column has three parts:

- **Head**: brand, search, language. It replaces the top toolbar.
- **Now**: the era, the year, the reign and the realm's area at the "now" line. It replaces the masthead card.
- **Body**:
  - **Dynasty ruler**: a slim strip on the column's edge. It is the whole span at a glance, drawn to the stream's
    proportions. Press or drag it for long jumps. It replaces the bottom timeline.
  - **Stream**: era chapters, each with its entries. Curated events are set large; chronicle entries are one line.
    Clicking an entry opens it in place (key points, people, where). Clicking a place opens a drill-in page with a back
    link.

The map carries nothing but the map.

## Reading moves time

A fixed "now" line sits at `--line-n`% of the stream's height (30% on desktop, 26% on phones). The row crossing it is
the entry on the map. Between two rows the year is interpolated, so borders change as you read, not only at the
entries. When the reader pauses (450 ms), the camera glides to the entry at a reading distance.

Space per period follows the amount of history, not the calendar. Busy centuries are long, quiet ones short. This is
the non-linear axis the old timeline needed its lens for.

## Lenses, not modes

Textbook, themes (here: reforms), and later people, quizzes and the classroom are filters and orderings over the same
stream. Changing the lens keeps the moment in history. Play scrolls the stream, and the map and camera follow; this is
what stories and tours become.

## Phone

The same column becomes a bottom sheet with three heights on its grip: peek, half and full. Peek shows the "now" line
only. The ruler stays on the sheet's edge.

## Open questions for the full version

- Long jumps across all of history (prehistory to today): the ruler, plus chapter links in the head.
- Story animations, quizzes, the classroom and lesson progress as lenses.
- Virtualising the stream once it holds all ~3 000 entries.
- Keyboard: ↑/↓ (j/k) step through entries now; the ruler needs a keyboard equivalent.
