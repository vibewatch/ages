import { chapterAt } from './chapters.ts';
import { SNAPSHOTS } from './territories.ts';
import type { Year } from './types.ts';

let yearOf: Map<string, Year> | null = null;

/**
 * The file our own map of shape key `k` ships in, in the built app: the learning-path chapter of its phase ('other'
 * when no phase names it). The build splits own.json by it (vite.config.ts, scripts/split-own.ts) and the app uses it
 * to fetch the opening chapter's file without waiting for the index.
 */
export function ownFile(k: string): string {
  yearOf ??= new Map(SNAPSHOTS.filter(s => s.shapes).map(s => [s.shapes!, s.year]));
  const y = yearOf.get(k);
  return y === undefined ? 'other' : chapterAt(y).id;
}
