import { describe, expect, it } from 'vitest';
import { PLACES } from '../../src/shared/data/places.ts';
import { PLACE_WIKI_KEYS } from '../../src/shared/data/wiki-titles.ts';

describe('wiki title tables', () => {
  it('every place entry still names a place on the map (a renamed place would silently lose its article)', () => {
    const names = new Set(PLACES.map(p => p.name.zh));
    expect(PLACE_WIKI_KEYS.filter(k => !names.has(k))).toEqual([]);
  });
});
