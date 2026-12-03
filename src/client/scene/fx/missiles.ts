import * as THREE from 'three';
import { updateRange } from './particles.ts';

interface Missile { a: THREE.Vector3; b: THREE.Vector3; h: number; t: number; T: number; s: number; stone: boolean; hit?: () => void }

/** Arrows and stones in flight on parabolic arcs (instanced; arrows point along their velocity). */
export class Missiles {
  readonly arrows: THREE.InstancedMesh;
  readonly stones: THREE.InstancedMesh;
  private list: Missile[] = [];
  private dirty = false;

  constructor() {
    const ag = new THREE.CylinderGeometry(0.012, 0.012, 1, 3).rotateX(Math.PI / 2);
    this.arrows = new THREE.InstancedMesh(ag, new THREE.MeshBasicMaterial({ color: '#efe4c8' }), 400);
    this.stones = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: '#4a4540', roughness: 0.9, flatShading: true }), 40);
    for (const m of [this.arrows, this.stones]) {
      m.count = 0; m.visible = false; m.frustumCulled = false; m.matrixAutoUpdate = false;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    }
  }

  fire(kind: 'arrow' | 'stone', a: THREE.Vector3, b: THREE.Vector3, h: number, T: number, s: number, hit?: () => void): void {
    const stone = kind === 'stone';
    if (this.list.filter(m => m.stone === stone).length >= (stone ? 40 : 400)) return;
    this.list.push({ a: a.clone(), b: b.clone(), h, t: 0, T, s, stone, hit });
    this.dirty = true;
  }

  clear(): void {
    this.list = [];
    this.arrows.count = this.stones.count = 0;
    this.arrows.visible = this.stones.visible = false;
    this.dirty = false;
  }

  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private p = new THREE.Vector3(); private d = new THREE.Vector3(); private sc = new THREE.Vector3();
  private fwd = new THREE.Vector3(0, 0, 1);

  step(dt: number): void {
    if (!this.list.length || (!dt && !this.dirty)) return;
    this.dirty = false;
    let na = 0, ns = 0;
    for (const m of this.list.slice()) {
      m.t += dt;
      const u = Math.min(1, m.t / m.T);
      if (u >= 1) { this.list.splice(this.list.indexOf(m), 1); m.hit?.(); continue; }
      this.p.lerpVectors(m.a, m.b, u);
      this.p.y += 4 * m.h * u * (1 - u);
      if (m.stone) {
        this.m4.compose(this.p, this.q.identity(), this.sc.setScalar(m.s * 0.05));
        this.stones.setMatrixAt(ns++, this.m4);
      } else {
        this.d.subVectors(m.b, m.a);
        this.d.y += 4 * m.h * (1 - 2 * u);
        this.q.setFromUnitVectors(this.fwd, this.d.normalize());
        this.m4.compose(this.p, this.q, this.sc.set(m.s, m.s, m.s * 0.22));
        this.arrows.setMatrixAt(na++, this.m4);
      }
    }
    this.arrows.count = na;
    this.stones.count = ns;
    this.arrows.visible = na > 0;
    this.stones.visible = ns > 0;
    if (na) updateRange(this.arrows.instanceMatrix, 0, na * 16);
    if (ns) updateRange(this.stones.instanceMatrix, 0, ns * 16);
  }
}
