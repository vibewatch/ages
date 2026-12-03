import * as THREE from 'three';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';

/**
 * A classroom leaves the app open all day: every story and journey must give back what it put on the map. These run
 * the story effects against a stub view/geo and check that clearing the story (or letting it end) leaves nothing
 * behind — no items, scene nodes, labels, tweens or emitters — and disposes every geometry and material made for it.
 */

// library models stand in as one mesh whose geometry/material are marked shared (the library owns them, not Fx)
vi.mock('../../src/client/models/library.ts', () => ({
  watchScene: () => {},
  instance: async () => {
    const geo = new THREE.BoxGeometry(), mat = new THREE.MeshBasicMaterial();
    geo.userData.shared = true;
    mat.userData.shared = true;
    const g = new THREE.Group();
    g.add(new THREE.Mesh(geo, mat));
    return g;
  },
}));

/** Just enough DOM for Fx: canvases with a 2D context and label elements. */
function stubDom() {
  const ctx = new Proxy({}, { get: (_t, k) => (k === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
  const el = (): Record<string, unknown> => {
    const node: Record<string, unknown> = {
      style: { setProperty() {} }, classList: { add() {}, remove() {}, toggle() {} }, className: '', textContent: '',
      append() {}, remove() {}, setAttribute() {}, getContext: () => ctx, width: 0, height: 0,
    };
    return node;
  };
  vi.stubGlobal('document', { createElement: el });
  vi.stubGlobal('requestAnimationFrame', () => 0);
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
  const geo = {
    kx: 1,
    pos: (lon: number, lat: number, lift = 0) => new THREE.Vector3(lon - 110, lift, 34 - lat),
    height: () => 0.1, lon: (x: number) => x + 110, lat: (z: number) => 34 - z, isLand: () => true,
  };
  const live = new Set<object>();
  const labels = {
    live,
    add(l: object) { live.add(l); return l; },
    remove(l: object) { live.delete(l); },
    setGroupVisible() {},
  };
  let t = 0;
  const tick = async (sec: number, step = 0.1) => {
    for (let s = 0; s < sec; s += step) {
      t += step;
      for (const f of frames) f(step, t);
      for (let i = 0; i < 4; i++) await Promise.resolve();
    }
  };
  return { view, geo, labels, tick };
}

/** Every geometry and material under `root` that Fx made for an item (not the library's, the troops' baked
 * geometry, or Fx's own shared shadow/ring resources), each with a flag set when it is disposed. */
function owned(root: THREE.Object3D, keep: Set<object>): Map<object, boolean> {
  // base-ring materials are shared per colour (a handful in all)
  const rings = new Set<object>((root.userData.fx as { ringMats: Map<string, object> }).ringMats.values());
  const out = new Map<object, boolean>();
  root.traverse(o => {
    const m = o as THREE.Mesh;
    if (!m.geometry) return;
    const res: (THREE.BufferGeometry | THREE.Material)[] = [m.material as THREE.Material].flat();
    // instanced troops share their baked unit geometry; the instance buffers go with the InstancedMesh
    if (!(m as THREE.InstancedMesh).isInstancedMesh) res.push(m.geometry);
    for (const r of res) {
      if (keep.has(r) || rings.has(r) || r.userData.shared || out.has(r)) continue;
      out.set(r, false);
      r.addEventListener('dispose', () => out.set(r, true));
    }
  });
  return out;
}

describe('story effects leave nothing behind', () => {
  let Fx: typeof import('../../src/client/scene/fx.ts').Fx;
  beforeAll(async () => {
    stubDom();
    ({ Fx } = await import('../../src/client/scene/fx.ts'));
  });
  afterAll(() => { vi.unstubAllGlobals(); });

  const setup = () => {
    const s = stage();
    const fx = new Fx(s.view as never, s.geo as never, s.labels as never);
    const keep = new Set<object>();
    fx.root.traverse(o => { const m = o as THREE.Mesh; if (m.geometry) { keep.add(m.geometry); keep.add(m.material as THREE.Material); } });
    fx.root.userData.fx = fx;
    const priv = fx as unknown as { shadowGeo: object; shadowMat: object; baseRing: object; ringMats: Map<string, object>; tweens: unknown[]; particles: { emitters: unknown[] }; items: unknown[] };
    keep.add(priv.shadowGeo); keep.add(priv.shadowMat); keep.add(priv.baseRing);
    return { ...s, fx, keep, priv, base: fx.root.children.length };
  };

  const play = (fx: InstanceType<typeof Fx>) => {
    const pts: [number, number][] = [[108, 34], [112, 35], [116, 33]];
    void fx.route({ pts, dur: 3, color: '#c0392b', model: { kind: 'rider' }, label: 'route', trail: true, keep: true });
    void fx.army({ pts, color: '#2e86de', dur: 3, label: 'army', count: 12 });
    void fx.fleet({ pts, dur: 3, label: 'fleet', river: true, count: 3 });
    void fx.clash({ lon: 110, lat: 34, a: '#c00', b: '#00c', winner: 'a', labels: ['A', 'B'], siege: true, dur: 3, count: 10 });
    void fx.build({ pts, dur: 2, kind: 'wall' });
    void fx.build({ pts, dur: 2, kind: 'canal' });
    void fx.banner({ lon: 110, lat: 34, text: 'banner', dur: 2 });
    void fx.spawn({ lon: 110, lat: 34, model: { kind: 'flag' }, label: 'spawn', ring: '#ccc' });
    void fx.fx({ lon: 110, lat: 34, fx: 'battle', dur: 2 });
    fx.ring(new THREE.Vector3(), '#fff', 2);
  };

  it('clearing a story mid-play frees its items, labels, tweens, emitters and GPU resources', async () => {
    const { fx, labels, tick, keep, priv, base } = setup();
    play(fx);
    await tick(1.5);
    expect(fx.count('story')).toBeGreaterThan(5);
    expect(labels.live.size).toBeGreaterThan(3);
    const res = owned(fx.root, keep);
    expect(res.size).toBeGreaterThan(10);
    fx.clear('story');
    await tick(1);
    expect(fx.count('story')).toBe(0);
    expect(priv.items).toHaveLength(0);
    expect(fx.root.children).toHaveLength(base);
    expect(labels.live.size).toBe(0);
    expect(priv.tweens).toHaveLength(0);
    expect(priv.particles.emitters).toHaveLength(0);
    expect([...res.values()].filter(d => !d)).toHaveLength(0);
  });

  it('a story left to finish removes everything but what it keeps, and clearing then frees the rest', async () => {
    const { fx, labels, tick, keep, priv, base } = setup();
    play(fx);
    await tick(1.5);
    const res = owned(fx.root, keep);
    await tick(20);
    // what stands until the story is cleared: the kept journey route (with its traveller), the two works built and the
    // spawned model; armies, fleets, battles, banners and rings have faded out and gone
    expect(fx.count('story')).toBe(4);
    expect(priv.tweens).toHaveLength(0);
    expect(priv.particles.emitters).toHaveLength(0);
    fx.clear('story');
    await tick(0.5);
    expect(fx.root.children).toHaveLength(base);
    expect(labels.live.size).toBe(0);
    expect([...res.values()].filter(d => !d)).toHaveLength(0);
  });
});
