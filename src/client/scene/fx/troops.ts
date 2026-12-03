import * as THREE from 'three';
import type { Troops } from '../../../shared/data/types.ts';
import { eraOf } from '../../../shared/data/era.ts';
import type { Slot } from '../formation.ts';
import type { Geo } from '../geo.ts';
import { INK, ink } from '../ink.ts';
import { troopMaterial, unitGeometry, type UnitType } from '../troops.ts';

/** Instanced troops of one deployment (see troopFormation). */
export type TroopFormation = ReturnType<typeof troopFormation>;

/**
 * Instanced troops of a deployment: one InstancedMesh per unit type (kit of the period of `year`), sharing a
 * team-tinted material. `xs`/`zs` are the file and rank spacings in GAP units (cavalry need more room); `place`
 * positions slot i.
 */
export function troopFormation(slots: Slot[], color: string, unit: Troops, year: number) {
  const era = eraOf(year);
  const mat = troopMaterial();
  const count = new Map<UnitType, number>(), idx = new Int32Array(slots.length);
  slots.forEach((sl, i) => { const c = count.get(sl.t) ?? 0; idx[i] = c; count.set(sl.t, c + 1); });
  const meshes = new Map<UnitType, THREE.InstancedMesh>();
  for (const [t, c] of count) {
    const m = new THREE.InstancedMesh(unitGeometry(t, era), mat, c);
    m.frustumCulled = false;
    meshes.set(t, m);
  }
  const col = new THREE.Color(color), tc = new THREE.Color();
  slots.forEach((sl, i) => meshes.get(sl.t)!.setColorAt(idx[i], tc.copy(col).offsetHSL(0, 0, (i % 3) * 0.05 - 0.05)));
  const jit = new Float32Array(slots.length * 2).map(() => Math.random() - 0.5);
  const m4 = new THREE.Matrix4();
  const horse = unit === 'horse' || unit === 'chariot';
  return {
    meshes: [...meshes.values()],
    // the baked unit geometry is shared; the instance buffers are not
    own: [mat, ...meshes.values()],
    jit,
    slots,
    xs: horse ? 1.3 : 1,
    zs: horse ? 1.7 : 1.3,
    depth: Math.max(0, ...slots.map(sl => sl.z)),
    width: Math.max(1, ...slots.map(sl => Math.abs(sl.x))),
    place(fn: (i: number, sl: Slot, out: THREE.Matrix4) => void) {
      slots.forEach((sl, i) => { fn(i, sl, m4); meshes.get(sl.t)!.setMatrixAt(idx[i], m4); });
      for (const m of meshes.values()) m.instanceMatrix.needsUpdate = true;
    },
    fade(a: number) { mat.opacity = a; },
  };
}

/**
 * A patch of trampled earth draped over the terrain at `c`, `len` along the battle axis `ax` and `wid` across each way
 * (`side`). It starts invisible; `show` fades it in to `alpha` over a tween run by `tween`.
 */
export function battlefield(geo: Geo, c: THREE.Vector3, ax: THREE.Vector3, side: THREE.Vector3, len: number, wid: number, tween: (dur: number, fn: (k: number) => void) => Promise<void>) {
  const N = 20, pg = new THREE.PlaneGeometry(1, 1, N, N);
  const P = pg.getAttribute('position') as THREE.BufferAttribute, v = new THREE.Vector3();
  for (let i = 0; i < P.count; i++) {
    const u = P.getX(i) * 2, w = P.getY(i) * 2;
    v.copy(c).addScaledVector(ax, u * len).addScaledVector(side, w * wid);
    v.y = Math.max(0, geo.height(geo.lon(v.x), geo.lat(v.z))) + 0.006;
    P.setXYZ(i, v.x, v.y, v.z);
  }
  pg.computeVertexNormals();
  const alpha = 0.7;
  const mat = ink(new THREE.MeshBasicMaterial({ map: fieldTexture(), opacity: 0, side: THREE.DoubleSide }));
  const mesh = new THREE.Mesh(pg, mat);
  mesh.renderOrder = INK.field;
  return { mesh, mat, alpha, show: (dur: number) => { void tween(dur, x => { mat.opacity = alpha * x; }); } };
}

let fieldTex: THREE.Texture | null = null;
/** Trampled, scuffed earth fading out at the edges. */
function fieldTexture(): THREE.Texture {
  if (fieldTex) return fieldTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d')!;
  const gr = x.createRadialGradient(128, 128, 20, 128, 128, 128);
  gr.addColorStop(0, 'rgba(120,96,64,0.7)');
  gr.addColorStop(0.65, 'rgba(120,96,64,0.45)');
  gr.addColorStop(1, 'rgba(120,96,64,0)');
  x.fillStyle = gr;
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 118;
    x.fillStyle = `rgba(${Math.random() < 0.5 ? '70,56,40' : '160,136,98'},${0.12 + Math.random() * 0.2})`;
    x.fillRect(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 2 + Math.random() * 5, 1 + Math.random() * 2);
  }
  fieldTex = new THREE.CanvasTexture(c);
  fieldTex.colorSpace = THREE.SRGBColorSpace;
  return fieldTex;
}
