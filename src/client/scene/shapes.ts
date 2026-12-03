import type { AdminUnit, I18n, LonLat, Region, Snapshot, Year } from '../../shared/data/types.ts';
import { ownFile } from '../../shared/data/own-files.ts';
import { decodeRing } from '../../shared/lib/rings.ts';
import { backoff } from '../lib/retry.ts';

/** attempts at a chapter's file while the map waits for it, before waiting for the network to come back */
const PART_TRIES = 4;

/** Admin entry: [name index, category index, anchor, ring indices]. */
type RawAdmin = [number, number, LonLat | null, number[]];
interface RawShapes {
  rings: string[];
  /** flat [zh, en, zh, en, …] */
  names: string[];
  snaps: Record<string, { p: [string, string | null, string | null, LonLat | null, number[]][]; g: RawAdmin[] | string; f: RawAdmin[] | string }>;
  provinces: [number, LonLat | null, number[]][];
  lakes: [string, number, Year | null, Year | null, number[]][];
}

/** Appends `b`'s rings, names and snapshots to `a`, in place (indices shifted). */
function merge(a: RawShapes, b: RawShapes): void {
  const ro = a.rings.length, no = a.names.length / 2;
  const adm = (l: RawAdmin[] | string): RawAdmin[] | string => (typeof l === 'string' ? l : l.map(([n, c, at, rs]) => [n + no, c + no, at, rs.map(i => i + ro)]));
  for (const [k, s] of Object.entries(b.snaps)) a.snaps[k] = { p: s.p.map(([p, c, r, l, rs]) => [p, c, r, l, rs.map(i => i + ro)]), g: adm(s.g), f: adm(s.f) };
  for (const r of b.rings) a.rings.push(r);
  for (const n of b.names) a.names.push(n);
}

export interface Lake { name: string; rank: number; from: Year; to: Year; rings: LonLat[][] }

/**
 * The shape store (public/data/atlas/shapes.json: modern outlines and lakes, scripts/build-basemap.ts; own.json — in the
 * built app split per chapter into own/*.json — our maps), loaded by chapter and decoded lazily:
 * fills a snapshot's polity regions and administrative units the first time it is shown.
 */
export class ShapeStore {
  private cache = new Map<number, LonLat[]>();
  /** built app: our own maps come one file per chapter (scripts/split-own.ts); shape key → file, and loads in flight */
  private index: { base: string; files: Record<string, string>; snaps: Record<string, string> } | null = null;
  private parts = new Map<string, Promise<void>>();
  /** a chapter's maps arrived: the atlas repaints if it was waiting for them */
  onPart: () => void = () => {};
  private raw: RawShapes;
  private constructor(raw: RawShapes) {
    this.raw = raw;
  }

  private static async json<T>(url: string, quiet = false): Promise<T | null> {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`${url}: ${r.status}`);
      return await r.json() as T;
    } catch (e) {
      if (!quiet) console.warn('territory shapes unavailable', e);
      return null;
    }
  }

  /**
   * Loads the imported shapes (shapes.json) and our own maps: in the built app the chapter holding `first` (the shape
   * key shown at start) before resolving, then the other chapters one by one in the background; on the dev server, which
   * has no split, the single own.json.
   */
  static async load(base: string, first?: string): Promise<ShapeStore | null> {
    // the opening chapter's file is named by its chapter, so it is fetched alongside the index, not after it
    const g0 = first ? ownFile(first) : undefined;
    const [imported, index, early] = await Promise.all([
      ShapeStore.json<RawShapes>(base + 'shapes.json'),
      ShapeStore.json<{ files: Record<string, string>; snaps: Record<string, string> }>(base + 'own/index.json', true),
      g0 ? ShapeStore.json<RawShapes>(base + `own/${g0}.json`, true) : null,
    ]);
    const empty: RawShapes = { rings: [], names: [], snaps: {}, provinces: [], lakes: [] };
    const store = new ShapeStore(imported ?? empty);
    if (!index) {
      const own = await ShapeStore.json<RawShapes>(base + 'own.json');
      if (own) merge(store.raw, own);
      return imported || own ? store : null;
    }
    store.index = { base: base + 'own/', ...index };
    store.watchOnline();
    const g = first ? index.snaps[first] : undefined;
    if (g && g === g0 && early) { merge(store.raw, early); store.parts.set(g, Promise.resolve()); }
    else if (g) { store.wanted.add(g); await store.part(g); }
    setTimeout(() => void store.rest(), 1500);
    return store;
  }

  /**
   * Loads one chapter's file (once). A failure is retried: by itself a few times with growing pauses while the map waits
   * for that chapter (flaky Wi-Fi), and again when the browser comes back online or the chapter is asked for anew —
   * but a scrub across a chapter that keeps failing does not refetch it on every frame (`force`: a caller awaiting it).
   */
  private part(g: string, force = false): Promise<void> {
    let p = this.parts.get(g);
    if (p || !this.index) return p ?? Promise.resolve();
    const r = this.retry.get(g);
    if (r && !force && performance.now() < r.at) {
      // pausing after a failure: one try when the pause ends, if the map is waiting for it and tries are left
      if (!r.timer && this.wanted.has(g) && r.n < PART_TRIES) {
        r.timer = setTimeout(() => { r.timer = undefined; if (this.wanted.has(g)) void this.part(g); }, r.at - performance.now());
      }
      return Promise.resolve();
    }
    p = ShapeStore.json<RawShapes>(this.index.base + this.index.files[g]).then(raw => {
      if (!raw) {
        this.parts.delete(g);
        const was = this.retry.get(g);
        clearTimeout(was?.timer);
        const n = (was?.n ?? 0) + 1;
        this.retry.set(g, { n, at: performance.now() + backoff(n, 2000, 30_000) });
        // (schedules the next try while the map waits for this chapter)
        if (this.wanted.has(g)) void this.part(g);
        return;
      }
      this.retry.delete(g);
      this.wanted.delete(g);
      merge(this.raw, raw);
      this.onPart();
    });
    this.parts.set(g, p);
    return p;
  }
  /** failed chapters: attempts so far and when the next may start */
  private retry = new Map<string, { n: number; at: number; timer?: ReturnType<typeof setTimeout> }>();
  /** chapters the map is waiting for (a snapshot on screen needs them) */
  private wanted = new Set<string>();
  private watchOnline(): void {
    addEventListener('online', () => {
      for (const r of this.retry.values()) clearTimeout(r.timer);
      this.retry.clear();
      for (const g of this.wanted) void this.part(g);
    });
  }

  /** The remaining chapters, one at a time, so they never compete with what the visitor is looking at. */
  private async rest(): Promise<void> {
    for (const g of Object.keys(this.index?.files ?? {})) await this.part(g);
  }

  private ring(i: number): LonLat[] {
    let r = this.cache.get(i);
    if (!r) { r = decodeRing(this.raw.rings[i]); this.cache.set(i, r); }
    return r;
  }
  private name(i: number): I18n { return { zh: this.raw.names[i * 2], en: this.raw.names[i * 2 + 1] }; }

  private admin(list: RawAdmin[] | string | undefined, level: 1 | 2): AdminUnit[] {
    const l = typeof list === 'string' ? (level === 1 ? this.raw.snaps[list]?.g : this.raw.snaps[list]?.f) : list;
    if (!Array.isArray(l)) return [];
    return l.map(([n, c, a, rs]) => ({ name: this.name(n), category: this.name(c), anchor: a ?? undefined, rings: rs.map(i => this.ring(i)), level }));
  }

  private done = new WeakSet<Snapshot>();

  /**
   * Fills `regions` and `admin` of a snapshot that names stored geometry: imported phases, and our modern maps whose
   * schematic regions are replaced by precise ones (no-op otherwise or when already done).
   */
  hydrate(s: Snapshot | null): boolean {
    if (!s?.shapes || this.done.has(s)) return true;
    const raw = this.raw.snaps[s.shapes];
    if (!raw) {
      // its chapter's file is not here yet: fetch it now (onPart fires when it lands)
      const g = this.index?.snaps[s.shapes];
      if (g === undefined) return true;
      this.wanted.add(g);
      void this.part(g);
      return false;
    }
    this.done.add(s);
    s.regions = raw.p.map(([polity, color, role, label, rs]): Region => ({
      polity, color: color ?? undefined, role: (role ?? undefined) as Region["role"], label: label ?? undefined, rings: rs.map(i => this.ring(i)), evenodd: true,
    }));
    s.admin = [...this.admin(raw.g, 1), ...this.admin(raw.f, 2)];
    return true;
  }

  /** Resolves once a snapshot's shapes are filled in (true), or when its chapter could not be fetched (false). */
  async ensure(s: Snapshot | null): Promise<boolean> {
    if (this.hydrate(s)) return true;
    const g = this.index?.snaps[s!.shapes!];
    if (g !== undefined) await this.part(g, true);
    return this.hydrate(s);
  }

  /** Modern provincial boundaries (reference overlay). */
  provinces(): AdminUnit[] {
    return this.raw.provinces.map(([n, hub, rs]) => ({ name: this.name(n), category: { zh: '省级行政区', en: 'province' }, anchor: hub ?? undefined, rings: rs.map(i => this.ring(i)), level: 1 }));
  }

  /** Lakes present in a year (historic lakes such as 云梦泽 and 巨野泽 come and go). */
  lakes(year: Year): Lake[] {
    return this.raw.lakes
      .filter(([, , a, v]) => (a ?? -9999) <= year && year <= (v ?? 9999))
      .map(([name, rank, a, v, rs]) => ({ name, rank, from: a ?? -9999, to: v ?? 9999, rings: rs.map(i => this.ring(i)) }));
  }
}
