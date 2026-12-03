import * as THREE from 'three';
import type { LonLat } from '../../../shared/data/types.ts';
import type { Geo } from '../geo.ts';
import { INK, ink } from '../ink.ts';

/** A dense polyline on the terrain with cumulative lengths (`total` is never 0). */
export type Path = { p: THREE.Vector3[]; len: number[]; total: number };

/** A gently bowed route between two points (opposing arrows don't overlap). */
export function bow(a: LonLat, b: LonLat): LonLat[] {
  const mid: LonLat = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.12, (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.12];
  const pts: LonLat[] = [];
  for (let i = 0; i <= 12; i++) {
    const u = i / 12;
    pts.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * mid[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * mid[1] + u * u * b[1]]);
  }
  return pts;
}

/** Dense path on the terrain surface (so lines climb mountains), with cumulative lengths. */
export function terrainPath(geo: Geo, pts: LonLat[], lift: number): Path {
  const p: THREE.Vector3[] = [];
  for (let i = 0; i < pts.length; i++) {
    const [a, b] = pts[i];
    if (i === 0) { p.push(geo.pos(a, b, lift)); continue; }
    const [pa, pb] = pts[i - 1];
    const n = Math.max(1, Math.ceil(Math.hypot((a - pa) * geo.kx, b - pb) / 0.2));
    for (let k = 1; k <= n; k++) {
      const u = k / n;
      // a slight bow so straight arrows read as movement rather than borders
      p.push(geo.pos(pa + (a - pa) * u, pb + (b - pb) * u, lift));
    }
  }
  const len = [0];
  for (let i = 1; i < p.length; i++) len.push(len[i - 1] + p[i].distanceTo(p[i - 1]));
  return { p, len, total: len[len.length - 1] || 1e-6 };
}

/** The point a fraction `k` (0..1) along a path (written into `out`), the level heading there and the segment index. */
export function pathAt(path: Path, k: number, out = new THREE.Vector3()): { pos: THREE.Vector3; dir: THREE.Vector3; i: number } {
  const d = THREE.MathUtils.clamp(k, 0, 1) * path.total;
  let i = 1;
  while (i < path.len.length - 1 && path.len[i] < d) i++;
  const a = path.p[i - 1] ?? path.p[0], b = path.p[i] ?? a;
  const seg = path.len[i] - path.len[i - 1] || 1;
  const u = THREE.MathUtils.clamp((d - path.len[i - 1]) / seg, 0, 1);
  out.lerpVectors(a, b, u);
  return { pos: out, dir: b.clone().sub(a).setY(0).normalize(), i };
}

/** Index of a quad strip along `n` path points (two vertices per point). */
export function stripIndex(n: number): number[] {
  const idx: number[] = [];
  for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  return idx;
}

/** Reveals a quad strip along `path` up to fraction `k` via its draw range. */
export function revealer(path: Path, g: THREE.BufferGeometry): (k: number) => void {
  const n = path.p.length;
  return (k: number) => {
    const d = k * path.total;
    let i = 0;
    while (i < n - 1 && path.len[i + 1] <= d) i++;
    g.setDrawRange(0, Math.max(0, i) * 6);
  };
}

/** A flat ribbon along a path (optionally tapering), revealed progressively via drawRange; `setWidth` re-lays it. */
export function ribbon(geo: Geo, path: Path, width: number, color: string, opacity: number, taper = false): { mesh: THREE.Mesh; reveal: (k: number) => void; mat: THREE.MeshBasicMaterial; setWidth: (w: number) => void } {
  const n = path.p.length;
  const pos = new Float32Array(n * 2 * 3);
  const attr = new THREE.BufferAttribute(pos, 3);
  const side = new THREE.Vector3(), dir = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  const lay = (width: number) => {
    for (let i = 0; i < n; i++) {
      const a = path.p[Math.max(0, i - 1)], b = path.p[Math.min(n - 1, i + 1)];
      dir.copy(b).sub(a).setY(0).normalize();
      side.crossVectors(up, dir).normalize();
      const w = (width / 2) * (taper ? 0.45 + 0.55 * (path.len[i] / path.total) : 1);
      for (let s = 0; s < 2; s++) {
        const sx = path.p[i].x + side.x * w * (s ? -1 : 1), sz = path.p[i].z + side.z * w * (s ? -1 : 1);
        const y = Math.max(path.p[i].y, Math.max(0, geo.height(geo.lon(sx), geo.lat(sz))) + 0.02);
        pos.set([sx, y, sz], (i * 2 + s) * 3);
      }
    }
    attr.needsUpdate = true;
    g.boundingSphere = null;
  };
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', attr);
  g.setIndex(stripIndex(n));
  lay(width);
  const mat = ink(new THREE.MeshBasicMaterial({ color, opacity, side: THREE.DoubleSide }));
  const mesh = new THREE.Mesh(g, mat);
  mesh.renderOrder = INK.ribbon;
  const reveal = revealer(path, g);
  reveal(0);
  return { mesh, reveal, mat, setWidth: lay };
}
