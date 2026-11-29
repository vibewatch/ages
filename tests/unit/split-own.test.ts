import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { splitOwn, type RawStore } from '../../scripts/split-own.ts';
import { chapterAt } from '../../src/shared/data/chapters.ts';
import { SNAPSHOTS } from '../../src/shared/data/territories.ts';

describe('own maps split per chapter (build)', () => {
  const raw = JSON.parse(readFileSync('public/data/atlas/own.json', 'utf8')) as RawStore;
  const yearOf = new Map(SNAPSHOTS.filter(s => s.shapes).map(s => [s.shapes!, s.year]));
  const { index, files } = splitOwn(raw, k => (yearOf.has(k) ? chapterAt(yearOf.get(k)!).id : 'other'));

  it('every phase lands in exactly one file, listed in the index', () => {
    expect(Object.keys(index.snaps).sort()).toEqual(Object.keys(raw.snaps).sort());
    for (const [k, g] of Object.entries(index.snaps)) expect(files[g].snaps[k], k).toBeTruthy();
    expect(Object.keys(files).length).toBeGreaterThan(3);
  });

  it('keeps every ring and name of a phase (renumbered within its file)', () => {
    for (const [k, g] of Object.entries(index.snaps)) {
      const a = raw.snaps[k], b = files[g].snaps[k], f = files[g];
      expect(b.p.length).toBe(a.p.length);
      a.p.forEach((row, i) => {
        expect(b.p[i].slice(0, 4)).toEqual(row.slice(0, 4));
        expect(b.p[i][4].map(j => f.rings[j])).toEqual(row[4].map(j => raw.rings[j]));
      });
      for (const key of ['g', 'f'] as const) {
        const la = a[key], lb = b[key];
        if (typeof la === 'string') { expect(lb).toBe(la); continue; }
        (lb as typeof la).forEach(([n, c, at, rs], i) => {
          expect([f.names[n * 2], f.names[c * 2 + 1], at]).toEqual([raw.names[la[i][0] * 2], raw.names[la[i][1] * 2 + 1], la[i][2]]);
          expect(rs.map(j => f.rings[j])).toEqual(la[i][3].map(j => raw.rings[j]));
        });
      }
    }
  });

  it('is much smaller to open on than the whole store', () => {
    const whole = JSON.stringify(raw).length;
    for (const f of Object.values(files)) expect(JSON.stringify(f).length).toBeLessThan(whole * 0.5);
  });
});
