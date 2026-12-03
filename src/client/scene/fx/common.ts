import * as THREE from 'three';

/** Point effects a story can call for (see Fx.fx). */
export type FxKind = 'battle' | 'fire' | 'glow' | 'flag' | 'smoke' | 'firework';

/**
 * Sand-table miniatures: figure scale and file spacing relative to the screen-constant model scale `s`, so soldiers
 * stand about 20 px tall at every zoom and read as real 3D figures rather than specks.
 */
export const FIG = 0.7, GAP = 0.5;
/** Animation timing standard (seconds): models rise in RISE, story marks hold HOLD after they finish, then fade over FADE. */
export const RISE = 0.7, HOLD = 3, FADE = 0.8;
/** One style per kind of great work, shared by the build animation and the permanent works layer (widths are world units). */
export const WORK = {
  wall: { w: 0, c: '#a8916a', a: 1 },
  canal: { w: 0.075, c: '#2f7fc4', a: 0.9 },
  road: { w: 0.05, c: '#8a5a2b', a: 0.75 },
  rail: { w: 0.05, c: '#3d3229', a: 0.9 },
  /** a learner's outline (画疆域) */
  sketch: { w: 0.07, c: '#c8372d', a: 0.95 },
} as const;

/** Model scale for a viewing distance. */
export const scaleFor = (d: number) => THREE.MathUtils.clamp(d * 0.028, 0.09, 1.5);
/** Map models (scenery, capital, event models) also grow on screen as the camera closes in: ~1.7× at 10, ~2.3× at 5. */
export const mapScale = (d: number) => (d >= 40 ? scaleFor(d) : 1.12 * (d / 40) ** 0.6);

export const easeOut = (k: number) => 1 - Math.pow(1 - k, 3);
/** seconds a journey traveller takes to change figure (land figure ↔ vessel) at a leg boundary */
const SWAP = 0.45;
/** 0 → 1 over SWAP seconds after a swap began `t` seconds ago (smoothstep; 0 before it, 1 long after) */
export const swapEase = (t: number) => THREE.MathUtils.smoothstep(t, 0, SWAP);
export const easeBack = (k: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };

/** The user asks for less motion (prefers-reduced-motion): no decorative swirls or camera swings. */
export const lessMotion = (): boolean => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Switches a library model between its far (reduced) and near draw ranges. */
export function setModelLod(obj: THREE.Object3D, far: boolean): void {
  obj.traverse(o => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (mesh.userData.lodHide) mesh.visible = !far;
    const ud = mesh.geometry.userData as { lod?: [number, number]; near?: [number, number] };
    const range = far ? ud.lod : ud.near;
    if (range) mesh.geometry.setDrawRange(range[0], range[1]);
  });
}

/** A map label element: `tag tag-<cls>`, tinted by `color` (--c). */
export function tag(text: string, cls: string, color?: string): HTMLElement {
  const el = document.createElement('div');
  el.className = `tag tag-${cls}`;
  if (color) el.style.setProperty('--c', color);
  el.textContent = text;
  return el;
}

/** A soft round contact shadow for models standing on the map. */
export function blobTexture(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d')!;
  const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32);
  gr.addColorStop(0, 'rgba(30,20,10,0.75)');
  gr.addColorStop(0.6, 'rgba(30,20,10,0.25)');
  gr.addColorStop(1, 'rgba(30,20,10,0)');
  x.fillStyle = gr;
  x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
