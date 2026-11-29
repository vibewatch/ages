/**
 * Splits our own territory maps (public/data/atlas/own.json, one store for every phase) into one file per chapter of
 * the learning path for the build, so a visitor downloads the chapter they open first and the rest in the background:
 *
 *   data/atlas/own/index.json   { files: { <chapter>: "<chapter>.json" }, snaps: { <shape key>: <chapter> } }
 *   data/atlas/own/<chapter>.json   a self-contained store (its own rings and names, indices renumbered)
 *
 * Used by vite.config.ts after the bundle is written; the dev server keeps serving the single own.json.
 */
type RawAdmin = [number, number, unknown, number[]];
export interface RawStore {
  source?: unknown;
  rings: string[];
  names: string[];
  snaps: Record<string, { p: [string, string | null, string | null, unknown, number[]][]; g: RawAdmin[] | string; f: RawAdmin[] | string }>;
  provinces: unknown[];
  lakes: unknown[];
}

export function splitOwn(raw: RawStore, groupOf: (key: string) => string): { index: { files: Record<string, string>; snaps: Record<string, string> }; files: Record<string, RawStore> } {
  const groups = new Map<string, string[]>();
  for (const k of Object.keys(raw.snaps)) {
    const g = groupOf(k);
    (groups.get(g) ?? groups.set(g, []).get(g)!).push(k);
  }
  // an admin list may point at another phase's list by key: keep such phases in the same file as the one they borrow from
  for (const [g, keys] of groups) {
    for (const k of keys) for (const l of [raw.snaps[k].g, raw.snaps[k].f]) {
      if (typeof l === 'string' && !keys.includes(l)) throw new Error(`own.json: ${k} borrows ${l} from another chapter (${g})`);
    }
  }
  const files: Record<string, RawStore> = {};
  const index = { files: {} as Record<string, string>, snaps: {} as Record<string, string> };
  for (const [g, keys] of groups) {
    const rings: string[] = [], names: string[] = [];
    const ringMap = new Map<number, number>(), nameMap = new Map<number, number>();
    const ring = (i: number) => { let j = ringMap.get(i); if (j === undefined) { j = rings.length; rings.push(raw.rings[i]); ringMap.set(i, j); } return j; };
    const name = (i: number) => { let j = nameMap.get(i); if (j === undefined) { j = names.length / 2; names.push(raw.names[i * 2], raw.names[i * 2 + 1]); nameMap.set(i, j); } return j; };
    const adm = (l: RawAdmin[] | string): RawAdmin[] | string => (typeof l === 'string' ? l : l.map(([n, c, at, rs]) => [name(n), name(c), at, rs.map(ring)]));
    const snaps: RawStore['snaps'] = {};
    for (const k of keys) {
      const s = raw.snaps[k];
      snaps[k] = { p: s.p.map(([p, c, r, l, rs]) => [p, c, r, l, rs.map(ring)]), g: adm(s.g), f: adm(s.f) };
      index.snaps[k] = g;
    }
    files[g] = { source: raw.source, rings, names, snaps, provinces: [], lakes: [] };
    index.files[g] = `${g}.json`;
  }
  return { index, files };
}
