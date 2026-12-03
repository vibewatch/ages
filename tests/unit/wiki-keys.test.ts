import { describe, expect, it } from 'vitest';
import { EVENTS } from '../../src/shared/data/events.ts';
import { PLACES } from '../../src/shared/data/places.ts';
import { CHRONICLE_WIKI_KEYS, PLACE_WIKI_KEYS } from '../../src/shared/data/wiki-titles.ts';

describe('wiki title tables', () => {
  it('every place entry still names a place on the map (a renamed place would silently lose its article)', () => {
    const names = new Set(PLACES.map(p => p.name.zh));
    expect(PLACE_WIKI_KEYS.filter(k => !names.has(k))).toEqual([]);
  });

  it('every chronicle entry still names a headline shown on the map (not edited, nor hidden by a curated event)', () => {
    const live = new Set(EVENTS.filter(e => e.source === 'chronicle').map(e => e.headline?.zh));
    expect(CHRONICLE_WIKI_KEYS.filter(k => !live.has(k))).toEqual([]);
  });
});
