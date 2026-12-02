import * as THREE from 'three';
import type { ModelRecipe } from '../../shared/data/types.ts';

/**
 * Modelling primitives. Convention: a model is ~1 unit tall (or long), base at y = 0, front facing +z.
 * Static parts are merged by bakeStaticMeshes (pp-kit.ts).
 */
export type Builder = (root: THREE.Group, r: ModelRecipe) => void;

export const C = {
  vermilion: '#b03a2e', red: '#c0392b', wood: '#8b5a2b', darkwood: '#5d3a1a', thatch: '#c8a96a', tile: '#3f4f5a',
  gold: '#d4a017', glaze: '#d9a520', stone: '#b3aba0', grey: '#8e9196', earth: '#a0825a', bronze: '#4f8a76', bronzeGold: '#b08d57',
  jade: '#7fb59a', paper: '#efe3c4', ink: '#2b2b2b', white: '#f2efe6', iron: '#4a4f55', steel: '#9aa3ab', sail: '#d8c7a0', water: '#4f86a6',
  skin: '#e0b48a', terracotta: '#a86b47', black: '#26262a', green: '#3f7d4e', blue: '#2e5f8a', smoke: '#d8d8d8',
} as const;

const mats = new Map<string, THREE.Material>();
interface MatOpts { emissive?: boolean; opacity?: number; metal?: number; rough?: number; smooth?: boolean }
function mat(color: string, o: MatOpts = {}): THREE.MeshStandardMaterial {
  const k = color + JSON.stringify(o);
  let m = mats.get(k) as THREE.MeshStandardMaterial | undefined;
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.75, metalness: o.metal ?? 0.05, flatShading: !o.smooth });
    if (o.emissive) { m.emissive = new THREE.Color(color); m.emissiveIntensity = 1; m.toneMapped = false; }
    if (o.opacity !== undefined) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; }
    mats.set(k, m);
  }
  return m;
}

const geos = new Map<string, THREE.BufferGeometry>();
function geo<T extends THREE.BufferGeometry>(key: string, make: () => T): T {
  let g = geos.get(key) as T | undefined;
  if (!g) geos.set(key, (g = make()));
  return g;
}
const BOX = () => geo('box', () => new THREE.BoxGeometry(1, 1, 1));
const CONE = (s: number) => geo('cone' + s, () => new THREE.ConeGeometry(0.5, 1, s));

function place(p: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, sx: number, sy: number, sz: number, ry = 0, rx = 0, rz = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(g, m);
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  mesh.rotation.set(rx, ry, rz);
  p.add(mesh);
  return mesh;
}

/** Axis-aligned box resting on y (its base is at y). */
export const box = (p: THREE.Object3D, c: string, x: number, y: number, z: number, sx: number, sy: number, sz: number, ry = 0, o?: MatOpts) =>
  place(p, BOX(), mat(c, o), x, y + sy / 2, z, sx, sy, sz, ry);
export const cone = (p: THREE.Object3D, c: string, x: number, y: number, z: number, r: number, h: number, s = 10, o?: MatOpts) =>
  place(p, CONE(s), mat(c, o), x, y + h / 2, z, r * 2, h, r * 2);

/** Extruded 2D outline (x, y) with depth d along z, centred on z. */
export function slab(p: THREE.Object3D, c: string, outline: [number, number][], d: number, x = 0, y = 0, z = 0, ry = 0, holes: [number, number][][] = [], o?: MatOpts): THREE.Mesh {
  const key = 'slab' + d + JSON.stringify(outline) + JSON.stringify(holes);
  const g = geo(key, () => {
    const s = new THREE.Shape(outline.map(([a, b]) => new THREE.Vector2(a, b)));
    for (const h of holes) s.holes.push(new THREE.Path(h.map(([a, b]) => new THREE.Vector2(a, b))));
    const eg = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 });
    eg.translate(0, 0, -d / 2);
    return eg;
  });
  return place(p, g, mat(c, o), x, y, z, 1, 1, 1, ry);
}
