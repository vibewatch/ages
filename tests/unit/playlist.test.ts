import { describe, expect, it } from 'vitest';
import { CHAPTERS } from '../../src/shared/data/chapters.ts';
import { JOURNEYS } from '../../src/shared/data/corpus.ts';
import { chapterPlaylist, cleanTitle, decodePlaylist, encodePlaylist, isPlaylist, MAX_ITEMS, move, PlaylistSlots, type Playlist } from '../../src/shared/lib/playlist.ts';

describe('classroom playlist', () => {
  const j = JOURNEYS[0].id;

  it('round-trips through its link form', () => {
    const items = [{ k: 'e' as const, id: 'qin_unify' }, { k: 'j' as const, id: j }, { k: 'e' as const, id: 'zhangqian' }];
    const s = encodePlaylist(items);
    expect(s).toBe(`e.qin_unify~j.${j}~e.zhangqian`);
    expect(decodePlaylist(s)).toEqual(items);
  });

  it('drops unknown, malformed and repeated items and caps the length', () => {
    expect(decodePlaylist('e.qin_unify~e.nope~x.qin_unify~e.qin_unify~j.~e.<script>~e')).toEqual([{ k: 'e', id: 'qin_unify' }]);
    const many = Array.from({ length: 80 }, () => 'e.qin_unify').join('~') + '~' + CHAPTERS.flatMap(c => c.keys).map(id => `e.${id}`).join('~');
    expect(decodePlaylist(many).length).toBeLessThanOrEqual(MAX_ITEMS);
    expect(decodePlaylist(null)).toEqual([]);
  });

  it('keeps the rest of a shared list, in order, when some of its items were removed since', () => {
    expect(decodePlaylist(`e.gone_event~e.qin_unify~j.gone_journey~j.${j}~e.zhangqian~e.also-gone`))
      .toEqual([{ k: 'e', id: 'qin_unify' }, { k: 'j', id: j }, { k: 'e', id: 'zhangqian' }]);
    expect(encodePlaylist([{ k: 'e', id: 'gone_event' }, { k: 'e', id: 'zhangqian' }])).toBe('e.zhangqian');
  });

  it('makes a chapter into a playlist of its events to know', () => {
    const c = CHAPTERS[4];
    const p = chapterPlaylist(c, 'Ch 5');
    expect(p.items.map(x => x.id)).toEqual(c.keys);
    expect(isPlaylist(p)).toBe(true);
  });

  it('cleans titles and moves items', () => {
    expect(cleanTitle('  a\\u0007b '.replace('\\u0007', '\u0007'))).toBe('ab');
    expect(cleanTitle('x'.repeat(100))).toHaveLength(60);
    expect(move([1, 2, 3], 0, 1)).toEqual([2, 1, 3]);
    expect(move([1, 2, 3], 0, -1)).toEqual([1, 2, 3]);
    expect(isPlaylist({ title: 1, items: [] })).toBe(false);
  });
});

describe('a playlist opened from a link beside the teacher\'s own', () => {
  const mine: Playlist = { title: 'Mine', items: [{ k: 'e', id: 'qin_unify' }] };
  const theirs: Playlist = { title: 'Theirs', items: [{ k: 'e', id: 'zhangqian' }] };

  it('shows the shared list but never returns it to save while it is only presented or edited', () => {
    const s = new PlaylistSlots(mine);
    s.openShared(theirs);
    expect(s.list).toBe(theirs);
    const edited = { ...theirs, title: 'Theirs, reordered' };
    expect(s.edit(edited)).toBeNull();
    expect(s.list).toBe(edited);
    expect(s.own).toBe(mine);
    s.dropShared();
    expect(s.list).toBe(mine);
  });

  it('saves the shared list over the teacher\'s own only when kept', () => {
    const s = new PlaylistSlots(mine);
    expect(s.keep()).toBeNull();
    s.openShared(theirs);
    expect(s.keep()).toBe(theirs);
    expect(s.own).toBe(theirs);
    expect(s.shared).toBeNull();
    const next = { ...theirs, items: [] };
    expect(s.edit(next)).toBe(next);
  });

  it('edits the teacher\'s own list when nothing is shared; a chapter replaces it and leaves the shared one', () => {
    const s = new PlaylistSlots(mine);
    const next = { ...mine, title: 'Renamed' };
    expect(s.edit(next)).toBe(next);
    s.openShared(theirs);
    const ch = { title: 'Chapter', items: [] };
    expect(s.replaceOwn(ch)).toBe(ch);
    expect(s.list).toBe(ch);
  });

  it('adds from a card to the teacher\'s own list while a shared one is held, leaving the shared one as it was', () => {
    const s = new PlaylistSlots(mine);
    s.openShared(theirs);
    const added = { ...mine, items: [...mine.items, { k: 'e' as const, id: 'zhangqian' }] };
    expect(s.editOwn(added)).toBe(added);
    expect(s.own).toBe(added);
    expect(s.shared).toBe(theirs);
    expect(s.list).toBe(theirs);
    s.dropShared();
    expect(s.list).toBe(added);
  });

  it('counts what keeping the shared list would take out of the teacher\'s own, so the dialog can ask first', () => {
    const s = new PlaylistSlots(mine);
    expect(s.keepLoses()).toBe(0);
    s.openShared(theirs);
    expect(s.keepLoses()).toBe(1);
    // everything of the teacher's is also in the shared list (or theirs is empty): nothing is lost, no question
    s.openShared({ title: 'Theirs', items: [{ k: 'e', id: 'zhangqian' }, { k: 'e', id: 'qin_unify' }] });
    expect(s.keepLoses()).toBe(0);
    const empty = new PlaylistSlots({ title: '', items: [] });
    empty.openShared(theirs);
    expect(empty.keepLoses()).toBe(0);
    // an event and a journey with the same id are different items
    const k = new PlaylistSlots({ title: '', items: [{ k: 'j', id: 'qin_unify' }] });
    k.openShared(mine);
    expect(k.keepLoses()).toBe(1);
  });
});
