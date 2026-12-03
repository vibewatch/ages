import type { Chapter } from '../data/chapters.ts';
import { EVENT } from '../data/events.ts';
import { JOURNEYS } from '../data/corpus.ts';
import { EPISODE } from '../data/episodes/index.ts';

/**
 * 课堂演示 — a teacher's playlist: an ordered list of events (each shown on the map, with its 3D story when it has one),
 * journeys and episodes (篇章: their question over their map), with a title. It is saved on the device and shared as a
 * short, bounded link: `#show=e.qin_unify~e.zhangqian~j.xuanzang~p.qin-unify&st=<title>`.
 */
export type PlayKind = 'e' | 'j' | 'p';
export interface PlayItem { k: PlayKind; id: string }
export interface Playlist { title: string; items: PlayItem[] }

export const MAX_ITEMS = 40;
const MAX_TITLE = 60;
const ID = /^[\w-]{1,64}$/;

const isKind = (k: unknown): k is PlayKind => k === 'e' || k === 'j' || k === 'p';
const itemExists = (x: PlayItem): boolean => (x.k === 'e' ? EVENT.has(x.id) : x.k === 'p' ? EPISODE.has(x.id) : JOURNEYS.some(j => j.id === x.id));

/** Keeps known, distinct items, at most MAX_ITEMS. */
export function cleanItems(items: PlayItem[]): PlayItem[] {
  const seen = new Set<string>();
  return items.filter(x => isKind(x.k) && ID.test(x.id) && itemExists(x) && !seen.has(x.k + x.id) && !!seen.add(x.k + x.id)).slice(0, MAX_ITEMS);
}

export const cleanTitle = (s: string): string => s.replace(/[\u0000-\u001f]/g, '').trim().slice(0, MAX_TITLE);

export function encodePlaylist(items: PlayItem[]): string {
  return cleanItems(items).map(x => `${x.k}.${x.id}`).join('~');
}

export function decodePlaylist(s: string | null | undefined): PlayItem[] {
  if (!s) return [];
  return cleanItems(s.split('~').slice(0, MAX_ITEMS * 2).map(part => {
    const dot = part.indexOf('.');
    return { k: part.slice(0, dot) as PlayItem['k'], id: part.slice(dot + 1) };
  }));
}

/** A chapter as a playlist: its events to know, in order. */
export function chapterPlaylist(c: Chapter, title: string): Playlist {
  return { title: cleanTitle(title), items: cleanItems(c.keys.map(id => ({ k: 'e', id }))) };
}

export const isPlaylist = (v: unknown): v is Playlist =>
  !!v && typeof v === 'object' && !Array.isArray(v) && typeof (v as Playlist).title === 'string' && Array.isArray((v as Playlist).items)
  && (v as Playlist).items.every(x => !!x && typeof x === 'object' && isKind(x.k) && typeof x.id === 'string');

/** How many items of `own` a list replacing it would take out (those not also in `next`). */
export const loses = (own: Playlist, next: Playlist): number => own.items.filter(x => !next.items.some(y => y.k === x.k && y.id === x.id)).length;

export function move<T>(a: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (i < 0 || i >= a.length || j < 0 || j >= a.length) return a;
  const b = a.slice();
  [b[i], b[j]] = [b[j], b[i]];
  return b;
}

/**
 * The teacher's own playlist and, beside it, one opened from someone else's link. The shared one is shown (and can be
 * edited and presented) but is never written over the teacher's own unless they keep it; `edit` and `keep` return the
 * list to save, or null when nothing on the device should change.
 */
export class PlaylistSlots {
  own: Playlist;
  shared: Playlist | null = null;
  constructor(own: Playlist) { this.own = own; }
  /** the list on show */
  get list(): Playlist { return this.shared ?? this.own; }
  openShared(p: Playlist): void { this.shared = p; }
  /** Changes the list on show; returns the teacher's list to save, or null while a shared list is on show. */
  edit(p: Playlist): Playlist | null {
    if (this.shared) { this.shared = p; return null; }
    this.own = p;
    return p;
  }
  /**
   * Changes the teacher's own list whatever is on show (an event added from its card, a journey): a shared list opened
   * from a link stays as it was; returns the list to save.
   */
  editOwn(p: Playlist): Playlist { this.own = p; return p; }
  /** Replaces the teacher's own list (a chapter made into a playlist), leaving any shared one. */
  replaceOwn(p: Playlist): Playlist { this.shared = null; this.own = p; return p; }
  /**
   * How many items of the teacher's own list keeping the shared one would lose (those not also in it): when this is
   * more than none, the dialog asks before keeping, rather than silently dropping what the teacher had added.
   */
  keepLoses(): number { return this.shared ? loses(this.own, this.shared) : 0; }
  /** How many items of the teacher's own list replacing it with `p` (a chapter) would lose: the dialog asks first. */
  replaceLoses(p: Playlist): number { return loses(this.own, p); }
  /** Keeps the shared list as the teacher's own; returns it to save. */
  keep(): Playlist | null {
    if (!this.shared) return null;
    this.own = this.shared;
    this.shared = null;
    return this.own;
  }
  /** Leaves the shared list for the teacher's own. */
  dropShared(): void { this.shared = null; }
}
