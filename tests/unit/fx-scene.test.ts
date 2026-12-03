import * as THREE from 'three';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

/**
 * A golden record of what the story effects draw: a representative story (journey legs on land and at sea, armies,
 * fleets, two battles, works being built, permanent works, banners, models, particles, rings, camera moves) runs
 * through Fx against a stub map with a seeded Math.random and a fake clock, and the scene graph is summarised at
 * several moments (object names/types/counts, rounded positions and scales, draw ranges, instance and buffer sums,
 * uniforms, labels, particle and missile pools). A change to how any effect looks or moves shows up here; refactors
 * of fx.ts must leave it unchanged. Update with `npx vitest run tests/unit/fx-scene.test.ts -u` only for an
 * intended visual change.
 */

// library models stand in as a small group with an animated node, so rigs and model sizes are exercised
vi.mock('../../src/client/models/library.ts', () => ({
  watchScene: () => {},
  instance: async (r: { kind: string }) => {
    const g = new THREE.Group();
    g.name = `model:${r.kind}`;
    const body = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());
    const flap = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());
    flap.name = 'flap';
    flap.position.set(0, 0.5, 0);
    g.add(body, flap);
    g.userData.radius = 0.4;
    g.userData.height = 0.9;
    return g;
  },
}));

function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let now = 0;
const rafs: FrameRequestCallback[] = [];

function stubDom() {
  const ctx = new Proxy({}, { get: (_t, k) => (k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
  const el = (): Record<string, unknown> => ({
    style: { setProperty() {} }, classList: { add() {}, remove() {}, toggle() {} }, className: '', textContent: '',
    append() {}, remove() {}, setAttribute() {}, getContext: () => ctx, width: 0, height: 0,
  });
  vi.stubGlobal('document', { createElement: el });
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => { rafs.push(f); return rafs.length; });
  vi.spyOn(performance, 'now').mockImplementation(() => now);
  vi.spyOn(Math, 'random').mockImplementation(seeded(173));
}

function stage() {
  const scene = new THREE.Scene();
  const frames: ((dt: number, t: number) => void)[] = [];
  const camera = new THREE.PerspectiveCamera(40, 1.5, 0.1, 500);
  camera.position.set(0, 20, 20);
  camera.updateProjectionMatrix();
  const view = {
    scene, camera, controls: { target: new THREE.Vector3(), minDistance: 2, maxDistance: 120 },
    renderer: { getPixelRatio: () => 1 }, canvas: { clientHeight: 800 }, goalDist: 28, flying: false,
    onFrame: (f: (dt: number, t: number) => void) => { frames.push(f); return () => {}; },
    pose: () => ({ lon: 110, lat: 34, dist: 28, tilt: 0.8, heading: 0 }),
    flyTo: () => Promise.resolve(), constrain() {}, shake() {},
  };
  // uneven ground and a coast at 118°E, so strokes, heads, troops and ships follow the terrain
  const geo = {
    kx: 0.85,
    pos: (lon: number, lat: number, lift = 0) => new THREE.Vector3(lon - 110, 0.1 + 0.05 * Math.sin(lon) * Math.cos(lat) + lift, 34 - lat),
    height: (lon: number, lat: number) => (lon > 118 ? -0.05 : 0.1 + 0.05 * Math.sin(lon) * Math.cos(lat)),
    lon: (x: number) => x + 110, lat: (z: number) => 34 - z, isLand: (lon: number) => lon <= 118,
  };
  const live: { el: { textContent: string }; pos: THREE.Vector3; prio: number; group: string; off?: boolean }[] = [];
  const labels = {
    live,
    add(l: (typeof live)[number]) { live.push(l); return l; },
    remove(l: (typeof live)[number]) { const i = live.indexOf(l); if (i >= 0) live.splice(i, 1); },
    setGroupVisible() {},
  };
  let t = 0;
  const tick = async (sec: number, step = 0.1) => {
    for (let s = 0; s < sec - 1e-9; s += step) {
      t += step;
      now += step * 1000;
      for (const f of rafs.splice(0)) f(now);
      for (const f of frames) f(step, t);
      for (let i = 0; i < 4; i++) await Promise.resolve();
    }
  };
  return { view, geo, labels, tick, camera };
}

const r = (x: number) => Math.round(x * 1e4) / 1e4;
const v3 = (v: THREE.Vector3 | THREE.Euler) => [r(v.x), r(v.y), r(v.z)];
const sum = (a: ArrayLike<number>, n = a.length) => { let s = 0, w = 0; for (let i = 0; i < n; i++) { s += a[i]; w += a[i] * ((i % 7) + 1); } return [r(s), r(w)]; };

function summarise(root: THREE.Object3D): string[] {
  const out: string[] = [];
  const walk = (o: THREE.Object3D, depth: number) => {
    const m = o as THREE.Mesh & THREE.InstancedMesh & THREE.Points;
    const parts = [`${' '.repeat(depth)}${o.type}${o.name ? `(${o.name})` : ''}`, o.visible ? 'v' : 'h', `p${v3(o.position)}`, `r${v3(o.rotation)}`, `s${v3(o.scale)}`, `o${o.renderOrder}`];
    if (m.geometry) {
      const g = m.geometry;
      parts.push(`dr${g.drawRange.start},${g.drawRange.count}`);
      const pos = g.getAttribute('position');
      if (pos) parts.push(`P${sum(pos.array as ArrayLike<number>)}`);
      for (const name of ['aSize', 'aColor']) { const a = g.getAttribute(name); if (a) parts.push(`${name}${sum(a.array as ArrayLike<number>)}`); }
      for (const mat of [m.material as THREE.Material].flat()) {
        parts.push(`${mat.type}:${r(mat.opacity)}:${mat.transparent ? 't' : ''}${mat.visible ? '' : 'h'}`);
        const u = (mat as THREE.ShaderMaterial).uniforms;
        if (u) for (const [k, x] of Object.entries(u)) { const val = x.value as unknown; parts.push(`${k}=${typeof val === 'number' ? r(val) : val instanceof THREE.Vector3 ? v3(val) : '?'}`); }
        const c = (mat as THREE.MeshBasicMaterial).color;
        if (c) parts.push(`#${c.getHexString()}`);
      }
      if (m.isInstancedMesh) {
        parts.push(`n${m.count}`, `M${sum(m.instanceMatrix.array, m.count * 16)}`);
        if (m.instanceColor) parts.push(`C${sum(m.instanceColor.array, m.count * 3)}`);
      }
    }
    out.push(parts.join(' '));
    for (const c of o.children) walk(c, depth + 1);
  };
  walk(root, 0);
  return out;
}

describe('the story effects draw the same scene', () => {
  let Fx: typeof import('../../src/client/scene/fx.ts').Fx;
  beforeAll(async () => {
    stubDom();
    ({ Fx } = await import('../../src/client/scene/fx.ts'));
  });
  afterAll(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  it('a representative story matches its recorded scene graph', async () => {
    const { view, geo, labels, tick, camera } = stage();
    const fx = new Fx(view as never, geo as never, labels as never);
    const land: [number, number][] = [[104, 30], [108, 34], [112, 35], [116, 33]];
    const sea: [number, number][] = [[116, 33], [119, 32], [122, 30]];
    const snap = (when: string) => ({
      when,
      dist: r(fx.dist), s: r(fx.s), story: fx.count('story'), rising: fx.rising, dirty: fx.boundsDirty,
      cam: [...v3(camera.position), ...v3(view.controls.target)],
      labels: labels.live.map(l => `${l.el.textContent}|${l.prio}|${l.group}|${v3(l.pos)}|${l.off ? 'off' : ''}`),
      scene: summarise(fx.root),
    });
    const shots: ReturnType<typeof snap>[] = [];

    fx.year = 200;
    // a journey: a land leg on foot, then a sea leg by boat (the traveller changes figure at the port)
    const journey = (async () => {
      await fx.route({ pts: land, dur: 3, color: '#8e44ad', model: { kind: 'traveller' } as never, label: 'journey', trail: true, keep: true });
      await fx.route({ pts: sea, dur: 2, color: '#8e44ad', model: { kind: 'boat' } as never, label: 'sea leg', trail: true, keep: true, sea: true });
      await fx.route({ pts: [[112, 35], [114, 38]], dur: 1.5, dashed: true });
    })();
    void fx.army({ from: [106, 31], to: [111, 36], color: '#2e86de', dur: 3, label: 'army', count: 20, unit: 'horse', formation: 'wedge', follow: true });
    void fx.army({ pts: land.slice(1), color: '#7f8c8d', dur: 2.5, retreat: true, count: 9 });
    void fx.army({ from: [117, 33], to: [121, 31], color: '#c0392b', dur: 2, count: 6, trail: true });
    void fx.clash({ lon: 109, lat: 33, a: '#c00', b: '#00c', winner: 'b', angle: 30, units: ['mixed', 'archer'], formations: ['wings', undefined], labels: ['A', 'B'], dur: 4, count: 24 });
    void fx.build({ pts: land, dur: 2, kind: 'wall' });
    void fx.build({ pts: land.slice(0, 3), dur: 2, kind: 'canal' });
    void fx.work({ lines: [land, [[100, 40], [101, 40.5]]], kind: 'wall', label: 'Great Wall', labelAt: [108, 34] });
    void fx.work({ lines: [land.slice(1)], kind: 'canal', label: 'canal', labelAt: [112, 35] });
    void fx.banner({ lon: 110, lat: 34, text: 'banner', sub: 'sub', color: '#a00', dur: 2 });
    void fx.spawn({ lon: 110, lat: 34, model: { kind: 'palace' } as never, label: 'palace', ring: '#ccc', yaw: 0.3 }, 'base');
    void fx.spawn({ lon: 113, lat: 36, model: { kind: 'pagoda' } as never, label: 'pagoda', maxD: 20, scale: 0.8 }, 'scenery');
    void fx.spawn({ lon: 120, lat: 31, model: { kind: 'flag' }, label: 'at sea' });
    void fx.fx({ lon: 110, lat: 34, fx: 'fire', dur: 2 });
    void fx.fx({ lon: 111, lat: 34, fx: 'smoke', dur: 2 });
    void fx.fx({ lon: 112, lat: 34, fx: 'firework', color: '#ff0', dur: 2 });
    void fx.fx({ lon: 113, lat: 34, fx: 'glow', dur: 2 });
    void fx.fx({ lon: 114, lat: 34, fx: 'flag', dur: 2 });
    fx.dustOfAges(110, 34, 6, 0.5);
    void fx.orbit(40, 2);
    await tick(1);
    shots.push(snap('1s'));
    await tick(2);
    shots.push(snap('3s'));

    fx.year = 1650;
    void fx.clash({ lon: 112, lat: 35, a: '#930', b: '#039', winner: 'a', units: ['gun', 'foot'], siege: true, labels: ['Qing', 'Ming'], dur: 3, count: 16 });
    void fx.fleet({ pts: sea, dur: 3, label: 'fleet', model: 'warship', count: 5, follow: true });
    void fx.fleet({ pts: [[112, 30], [115, 31]], dur: 2, river: true, model: 'frigate', style: 'paddle', count: 3, color: '#333' });
    void fx.build({ pts: [[108, 34], [112, 36]], dur: 1.5, kind: 'rail' });
    void fx.shot({ shot: 'wide', dur: 1 });
    void fx.shot({ shot: 'shake', dur: 0.5 });
    fx.showLayer('scenery', false);
    await tick(1.5);
    shots.push(snap('4.5s'));
    fx.showLayer('scenery', true);
    fx.speed = 2;
    await tick(2);
    shots.push(snap('6.5s'));
    fx.speed = 1;
    fx.paused = true;
    await tick(0.5);
    fx.paused = false;
    await tick(5);
    shots.push(snap('12s'));
    await journey;
    await tick(15);
    shots.push(snap('27s'));
    fx.clear('story');
    await tick(0.5);
    shots.push(snap('cleared'));

    expect(shots).toMatchSnapshot();
  });
});
