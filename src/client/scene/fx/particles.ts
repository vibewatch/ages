import * as THREE from 'three';
import type { FxKind } from './common.ts';

/** Keep pending edits together even when a hidden object has not uploaded its buffer yet. */
export function updateRange(attribute: THREE.BufferAttribute, start: number, count: number): void {
  let end = start + count;
  for (const range of attribute.updateRanges) {
    start = Math.min(start, range.start);
    end = Math.max(end, range.start + range.count);
  }
  attribute.clearUpdateRanges();
  attribute.addUpdateRange(start, end - start);
  attribute.needsUpdate = true;
}

export type EmitKind = Exclude<FxKind, 'flag' | 'glow'> | 'dust' | 'wake';
export interface Emitter { kind: EmitKind; p: THREE.Vector3; scale: () => number; color?: string; acc: number; k: number; stop: boolean; age: number }

const PVERT = /* glsl */ `
attribute float aSize;
attribute vec4 aColor;
uniform float uPx;
varying vec4 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(aSize * uPx / -mv.z, 0.0, 160.0);
  gl_Position = projectionMatrix * mv;
}`;
const PFRAG = /* glsl */ `
varying vec4 vColor;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  if (r > 1.0) discard;
  gl_FragColor = vec4(vColor.rgb, vColor.a * smoothstep(1.0, 0.25, r));
}`;

/** Two CPU-simulated point pools: additive (sparks, flames, fireworks) and normal-blended (smoke). */
export class Particles {
  readonly add: THREE.Points;
  readonly norm: THREE.Points;
  private pools: Pool[];
  private emitters: Emitter[] = [];

  constructor() {
    const a = new Pool(1600, true), n = new Pool(700, false);
    this.pools = [a, n];
    this.add = a.points;
    this.norm = n.points;
  }

  emitter(kind: FxKind | EmitKind, p: THREE.Vector3, scale: () => number, color?: string): Emitter {
    const e: Emitter = { kind: kind as EmitKind, p: p.clone(), scale, color, acc: 0, k: kind === 'dust' || kind === 'wake' ? 1 : 0, stop: false, age: 0 };
    this.emitters.push(e);
    return e;
  }

  clear(): void {
    this.emitters = [];
    for (const p of this.pools) p.clear();
  }

  /** One-off bursts: a musket/cannon muzzle flash with powder smoke, or a stone striking (flame, dust and smoke). */
  burst(kind: 'muzzle' | 'boom', p: THREE.Vector3, s: number): void {
    const [A, N] = this.pools;
    const r = () => (Math.random() - 0.5) * 2;
    if (kind === 'muzzle') {
      for (let i = 0; i < 3; i++) A.spawn(p.x, p.y, p.z, r() * 0.15 * s, r() * 0.15 * s, r() * 0.15 * s, 0.18, 0.08 * s, [1, 0.8, 0.35], 0);
      N.spawn(p.x, p.y, p.z, r() * 0.06 * s, 0.08 * s, r() * 0.06 * s, 1.8, 0.16 * s, [0.86, 0.84, 0.8], -0.02, 0.5);
    } else {
      for (let i = 0; i < 14; i++) A.spawn(p.x, p.y, p.z, r() * 0.7 * s, Math.random() * 0.9 * s, r() * 0.7 * s, 0.5, 0.1 * s, Math.random() < 0.5 ? [1, 0.6, 0.15] : [1, 0.85, 0.4], 1.6);
      for (let i = 0; i < 5; i++) N.spawn(p.x + r() * 0.1 * s, p.y, p.z + r() * 0.1 * s, r() * 0.12 * s, 0.25 * s, r() * 0.12 * s, 2.4, 0.3 * s, i < 2 ? [0.62, 0.52, 0.4] : [0.3, 0.28, 0.27], -0.04, 0.55);
    }
  }

  /** Swirling golden-bronze embers and warm loess mist ("历史的尘埃") drifting across the stage. */
  dustAges(p: THREE.Vector3, s: number, span: number, intensity = 1): void {
    const [A, N] = this.pools;
    const countA = Math.min(220, Math.round(95 * intensity));
    const countN = Math.min(70, Math.round(32 * intensity));
    for (let i = 0; i < countA; i++) {
      const th = Math.random() * Math.PI * 2;
      const rad = Math.pow(Math.random(), 0.7) * span;
      const ox = Math.cos(th) * rad, oz = Math.sin(th) * rad * 0.72;
      const oy = Math.random() * 1.6 * s;
      // Tangential swirl + gentle upward drift
      const vx = (-Math.sin(th) * 0.45 + (Math.random() - 0.5) * 0.35) * s;
      const vz = (Math.cos(th) * 0.35 + (Math.random() - 0.5) * 0.35) * s;
      const vy = (0.18 + Math.random() * 0.42) * s;
      const palette = i % 5 === 0 ? [0.92, 0.34, 0.22] : i % 2 === 0 ? [0.98, 0.82, 0.42] : [0.86, 0.64, 0.32];
      A.spawn(p.x + ox, p.y + oy, p.z + oz, vx, vy, vz, 2.2 + Math.random() * 2.0, (0.07 + Math.random() * 0.11) * s, palette, -0.04, 0.85);
    }
    for (let i = 0; i < countN; i++) {
      const th = Math.random() * Math.PI * 2;
      const rad = Math.random() * span * 0.85;
      const ox = Math.cos(th) * rad, oz = Math.sin(th) * rad * 0.7;
      N.spawn(
        p.x + ox, p.y + 0.05 * s, p.z + oz,
        (Math.random() - 0.5) * 0.25 * s, (0.08 + Math.random() * 0.18) * s, (Math.random() - 0.5) * 0.25 * s,
        2.6 + Math.random() * 1.6, (0.28 + Math.random() * 0.32) * s, [0.76, 0.65, 0.48], -0.02, 0.32,
      );
    }
  }

  step(dt: number, px: number): void {
    const [A, N] = this.pools;
    if (this.emitters.length) {
      for (const e of this.emitters.slice()) {
        if (e.stop) { this.emitters.splice(this.emitters.indexOf(e), 1); continue; }
        e.age += dt;
        const s = e.scale();
        const r = () => (Math.random() - 0.5) * 2;
        e.acc += dt;
        switch (e.kind) {
          case 'battle':
            while (e.acc > 0.03) {
              e.acc -= 0.03;
              const ox = r() * 0.5 * s, oz = r() * 0.5 * s;
              for (let i = 0; i < 4; i++) A.spawn(e.p.x + ox, e.p.y + 0.05 * s, e.p.z + oz, r() * 0.6 * s, (0.5 + Math.random()) * 0.9 * s, r() * 0.6 * s, 0.5, 0.09 * s, Math.random() < 0.5 ? [1, 0.75, 0.2] : [1, 0.35, 0.1], 1.4);
              if (Math.random() < 0.5) N.spawn(e.p.x + ox, e.p.y + 0.05 * s, e.p.z + oz, r() * 0.05 * s, 0.25 * s, r() * 0.05 * s, 2.2, 0.35 * s, [0.35, 0.32, 0.3], -0.05, 0.55);
            }
            break;
          case 'fire':
            while (e.acc > 0.02) {
              e.acc -= 0.02;
              A.spawn(e.p.x + r() * 0.35 * s, e.p.y, e.p.z + r() * 0.35 * s, r() * 0.05 * s, (0.4 + Math.random() * 0.4) * s, r() * 0.05 * s, 0.9, 0.22 * s, Math.random() < 0.6 ? [1, 0.5, 0.1] : [1, 0.85, 0.3], -0.1);
              if (Math.random() < 0.25) N.spawn(e.p.x + r() * 0.2 * s, e.p.y + 0.3 * s, e.p.z + r() * 0.2 * s, r() * 0.06 * s, 0.35 * s, r() * 0.06 * s, 2.6, 0.4 * s, [0.25, 0.22, 0.2], -0.04, 0.5);
            }
            break;
          case 'smoke':
            while (e.acc > 0.06) {
              e.acc -= 0.06;
              N.spawn(e.p.x + r() * 0.25 * s, e.p.y, e.p.z + r() * 0.25 * s, r() * 0.06 * s, 0.3 * s, r() * 0.06 * s, 3.2, 0.45 * s, [0.45, 0.42, 0.4], -0.02, 0.5);
            }
            break;
          case 'dust':
            while (e.acc > 0.05) {
              e.acc -= 0.05;
              if (e.k <= 0) continue;
              N.spawn(e.p.x + r() * 0.25 * s, e.p.y + 0.02 * s, e.p.z + r() * 0.25 * s, r() * 0.08 * s, 0.12 * s, r() * 0.08 * s, 2.0, 0.42 * s, [0.72, 0.62, 0.46], -0.02, 0.42);
            }
            break;
          case 'wake':
            while (e.acc > 0.07) {
              e.acc -= 0.07;
              if (e.k <= 0.3 && Math.random() > e.k) continue;
              N.spawn(e.p.x + r() * 0.04 * s, e.p.y, e.p.z + r() * 0.04 * s, r() * 0.05 * s, 0, r() * 0.05 * s, 2.4, 0.16 * s, [0.97, 0.98, 1], 0, 0.6);
            }
            break;
          case 'firework':
            while (e.acc > 0.45) {
              e.acc -= 0.45;
              const c = new THREE.Color(e.color && Math.random() < 0.4 ? e.color : new THREE.Color().setHSL(Math.random(), 0.9, 0.6));
              const cx = e.p.x + r() * 0.8 * s, cy = e.p.y + (1.2 + Math.random() * 0.8) * s, cz = e.p.z + r() * 0.8 * s;
              for (let i = 0; i < 70; i++) {
                const th = Math.random() * Math.PI * 2, ph = Math.acos(r());
                const v = (0.7 + Math.random() * 0.3) * 0.9 * s;
                A.spawn(cx, cy, cz, Math.sin(ph) * Math.cos(th) * v, Math.cos(ph) * v, Math.sin(ph) * Math.sin(th) * v, 1.3, 0.09 * s, [c.r, c.g, c.b], 0.9);
              }
            }
            break;
        }
      }
    }
    for (const p of this.pools) p.step(dt, px);
  }
}

class Pool {
  readonly points: THREE.Points;
  private pos: Float32Array;
  private vel: Float32Array;
  private col: Float32Array;
  private size: Float32Array;
  private life: Float32Array;
  private max: Float32Array;
  private base: Float32Array;
  private grav: Float32Array;
  private alpha: Float32Array;
  private next = 0;
  private live = 0;
  private dirty = false;
  private mat: THREE.ShaderMaterial;

  private n: number;
  constructor(n: number, additive: boolean) {
    this.n = n;
    this.pos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.col = new Float32Array(n * 4);
    this.size = new Float32Array(n);
    this.life = new Float32Array(n);
    this.max = new Float32Array(n);
    this.base = new Float32Array(n);
    this.grav = new Float32Array(n);
    this.alpha = new Float32Array(n);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setDrawRange(0, 0);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: PVERT, fragmentShader: PFRAG, uniforms: { uPx: { value: 500 } },
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.visible = false;
    this.points.frustumCulled = false;
    this.points.matrixAutoUpdate = false;
    this.points.renderOrder = additive ? 7 : 6;
  }

  spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, rgb: number[], grav: number, alpha = 1): void {
    const i = this.next;
    this.next = (this.next + 1) % this.n;
    if (this.life[i] <= 0) this.live++;
    this.pos.set([x, y, z], i * 3);
    this.vel.set([vx, vy, vz], i * 3);
    this.col.set([rgb[0], rgb[1], rgb[2], alpha], i * 4);
    this.life[i] = life;
    this.max[i] = life;
    this.base[i] = size;
    this.grav[i] = grav;
    this.alpha[i] = alpha;
    this.dirty = true;
  }

  clear(): void {
    this.life.fill(0);
    this.size.fill(0);
    this.next = 0;
    this.live = 0;
    this.dirty = false;
    this.points.visible = false;
    this.points.geometry.setDrawRange(0, 0);
    // Cleared slots may fall inside a later draw range after the ring buffer wraps.
    updateRange(this.points.geometry.getAttribute('aSize') as THREE.BufferAttribute, 0, this.n);
  }

  step(dt: number, px: number): void {
    this.mat.uniforms.uPx.value = px;
    if (!this.live || (!dt && !this.dirty)) return;
    this.dirty = false;
    let first = this.n, end = 0, drawFirst = this.n, drawEnd = 0;
    const drag = Math.pow(0.35, dt);
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) continue;
      first = Math.min(first, i); end = i + 1;
      this.life[i] -= dt;
      if (this.life[i] <= 0) { this.size[i] = 0; this.live--; continue; }
      drawFirst = Math.min(drawFirst, i); drawEnd = i + 1;
      const k = 1 - Math.max(0, this.life[i]) / this.max[i];
      this.vel[i * 3 + 1] -= this.grav[i] * dt;
      this.vel[i * 3] *= drag; this.vel[i * 3 + 1] *= drag; this.vel[i * 3 + 2] *= drag;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      const smoke = this.grav[i] < 0 && this.alpha[i] < 0.9;
      this.size[i] = this.base[i] * (smoke ? 0.6 + k * 1.6 : 1 - k * 0.6);
      this.col[i * 4 + 3] = this.alpha[i] * (k < 0.1 ? k / 0.1 : 1 - k);
    }
    const g = this.points.geometry;
    this.points.visible = this.live > 0;
    g.setDrawRange(this.live ? drawFirst : 0, this.live ? drawEnd - drawFirst : 0);
    if (end > first) {
      updateRange(g.getAttribute('position') as THREE.BufferAttribute, first * 3, (end - first) * 3);
      updateRange(g.getAttribute('aColor') as THREE.BufferAttribute, first * 4, (end - first) * 4);
      updateRange(g.getAttribute('aSize') as THREE.BufferAttribute, first, end - first);
    }
  }
}
