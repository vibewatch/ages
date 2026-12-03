import * as THREE from 'three';
import type { Formation, LonLat, ModelRecipe, Shot, Troops } from '../../shared/data/types.ts';
import { defaultFormation } from '../../shared/data/era.ts';
import { deploy } from './formation.ts';
import { instance, watchScene } from '../models/library.ts';
import { animate, rig } from './animate.ts';
import type { Geo } from './geo.ts';
import type { Label, Labels } from './labels.ts';
import type { View } from './view.ts';
import { INK, ink, inkRing } from './ink.ts';
import { FADE, FIG, GAP, HOLD, RISE, WORK, easeBack, easeOut, lessMotion, mapScale, scaleFor, setModelLod, swapEase, tag, blobTexture, type FxKind } from './fx/common.ts';
import { bow, pathAt, ribbon, terrainPath, type Path } from './fx/path.ts';
import { trailArrow, type Arrow, type StrokeOpts } from './fx/trail.ts';
import { battlefield, troopFormation } from './fx/troops.ts';
import { Particles, type Emitter } from './fx/particles.ts';
import { Missiles } from './fx/missiles.ts';

/** story: the playing animation · event: the selected event's model · base: the capital · scenery: the dynasty's landmarks and people · works */
type Layer = 'story' | 'event' | 'base' | 'scenery' | 'works';
interface ArmyOpts { trail?: boolean; from?: LonLat; to?: LonLat; pts?: LonLat[]; color: string; dur: number; count?: number; unit?: Troops; formation?: Formation; label?: string; follow?: boolean; keep?: boolean; retreat?: boolean; sea?: boolean }
interface ClashOpts { lon: number; lat: number; a: string; b: string; winner?: 'a' | 'b'; angle?: number; dur?: number; count?: number; labels?: [string?, string?]; units?: [Troops?, Troops?]; formations?: [Formation?, Formation?]; siege?: boolean; cam?: boolean }
interface FleetOpts { pts: LonLat[]; dur: number; color?: string; count?: number; model?: 'junk' | 'warship' | 'frigate' | 'fireship' | 'boat' | 'redboat'; style?: 'ironclad' | 'paddle'; label?: string; follow?: boolean; keep?: boolean; river?: boolean }

/** Live state of a spawned model (in its group's userData), read by the atlas for hover picking and highlights. */
export interface SpawnState {
  boost: number;
  k: number;
  top: number;
  rad: number;
  shown: boolean;
  model?: THREE.Object3D;
  baseR?: number;
  z?: number;
  baseZ?: number;
  grow?: number;
}

interface Item {
  layer: Layer;
  obj: THREE.Object3D;
  /** per-item resources disposed on removal (never shared library geometry) */
  own: { dispose(): void }[];
  label?: Label;
  /** dt and t run on the story clock for story items (frozen while paused); rdt is real time (hover easing) */
  update?: (dt: number, t: number, s: number, rdt: number) => void;
  /** 0..1 visibility used for fades */
  fade?: (k: number) => void;
}

interface Tween { dur: number; t: number; fn: (k: number) => void; done: () => void }

/**
 * Everything the story player draws on the map: animated routes and arrows, walls/canals/railways that build
 * themselves, marching armies, spawned 3D models, particles (battle sparks, fire, smoke, fireworks) and glow rings.
 * All animation runs on a story clock that can be paused or sped up.
 */
export class Fx {
  readonly root = new THREE.Group();
  private items: Item[] = [];
  private tweens: Tween[] = [];
  private particles: Particles;
  private missiles = new Missiles();
  private shadowTex = blobTexture();
  private shadowGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  // drawn double-sided in one pass like the field textures (the ground blob is only ever seen from above), so both
  // share one shader program
  private shadowMat = new THREE.MeshBasicMaterial({
    map: this.shadowTex, transparent: true, depthWrite: false, opacity: 0.55, side: THREE.DoubleSide, forceSinglePass: true,
  });
  private ringMats = new Map<string, THREE.MeshBasicMaterial>();
  /** shared geometry of the base rings map items stand in (no normals; see inkRing) */
  private baseRing = inkRing(0.92, 1, 64);
  /** the story year: troops are equipped for its period */
  year = 1000;
  speed = 1;
  paused = false;
  /** current model scale: models stay readable at every zoom */
  s = 1;
  /** camera distance to the orbit target (drives `s` and models' `maxD`) */
  dist = 30;
  /** true when any spawned model changed its scale/rise/visibility on the most recent frame */
  boundsDirty = true;
  /** models still rising into place (the map renders at full rate meanwhile) */
  rising = 0;
  private farLod = false;
  private clock = 0;
  /**
   * the journey traveller currently on the map (one per journey, handed from leg to leg): its model, the figure it shows
   * (kind and mount: a land figure or a vessel) and how to make it shrink away when the next leg brings another figure
   */
  private traveller: { m: THREE.Object3D; look: string; leave: () => void } | null = null;

  private view: View;
  private geo: Geo;
  private labels: Labels;
  constructor(view: View, geo: Geo, labels: Labels) {
    this.view = view;
    this.geo = geo;
    this.labels = labels;
    this.root.name = 'fx';
    this.root.matrixAutoUpdate = false;
    view.scene.add(this.root);
    watchScene(view.scene);
    this.particles = new Particles();
    this.root.add(this.particles.add, this.particles.norm, this.missiles.arrows, this.missiles.stones);
    view.onFrame((dt, t) => this.frame(dt, t));
  }

  private frame(dt: number, t: number): void {
    this.dist = this.view.camera.position.distanceTo(this.view.controls.target);
    this.s = scaleFor(this.dist);
    const far = this.dist > 32;
    if (far !== this.farLod) {
      this.farLod = far;
      for (const it of this.items) {
        const mdl = (it.obj.userData as SpawnState | undefined)?.model;
        if (mdl) setModelLod(mdl, far);
      }
    }
    const sdt = this.paused ? 0 : dt * this.speed;
    this.clock += sdt;
    if (this.tweens.length) {
      for (const tw of this.tweens.slice()) {
        tw.t = Math.min(tw.dur, tw.t + sdt);
        tw.fn(tw.dur > 0 ? tw.t / tw.dur : 1);
        if (tw.t >= tw.dur) { this.tweens.splice(this.tweens.indexOf(tw), 1); tw.done(); }
      }
    }
    for (const it of this.items) it.update?.(sdt, it.layer === 'story' ? this.clock : t, this.s, dt);
    this.stepFollow(sdt);
    this.missiles.step(sdt);
    this.particles.step(sdt, this.view.renderer.getPixelRatio() * this.view.canvas.clientHeight * 0.5 * this.view.camera.projectionMatrix.elements[5]);
  }

  /** Runs fn(k) for k in 0..1 over `dur` story-seconds. Resolves early if the layer is cleared. */
  tween(dur: number, fn: (k: number) => void = () => {}): Promise<void> {
    return new Promise(done => {
      if (dur <= 0) { fn(1); done(); return; }
      this.tweens.push({ dur, t: 0, fn, done });
    });
  }
  wait(dur: number): Promise<void> { return this.tween(dur); }

  private add(it: Item): Item {
    this.items.push(it);
    this.root.add(it.obj);
    if (this.hidden.has(it.layer)) it.obj.visible = false;
    return it;
  }

  private hidden = new Set<Layer>();
  /** Shows or hides a whole layer (models and their labels) without rebuilding it. */
  showLayer(layer: Layer, on: boolean): void {
    if (on) this.hidden.delete(layer); else this.hidden.add(layer);
    for (const it of this.items) if (it.layer === layer) it.obj.visible = on;
    this.labels.setGroupVisible(layer, on);
  }

  private remove(it: Item): void {
    const i = this.items.indexOf(it);
    if (i >= 0) this.items.splice(i, 1);
    it.obj.removeFromParent();
    for (const o of it.own) o.dispose();
    if (it.label) this.labels.remove(it.label);
    this.boundsDirty = true;
  }

  /** Removes a single spawned group (used when swapping dynasty models atomically). */
  removeGroup(obj: THREE.Object3D): void {
    const it = this.items.find(x => x.obj === obj);
    if (it) this.remove(it);
  }

  /** Removes a layer (and, for 'story', finishes pending tweens so awaiting scripts unwind). */
  clear(layer: Layer): void {
    for (const it of this.items.filter(x => x.layer === layer)) this.remove(it);
    if (layer === 'story') {
      this.epoch++;
      this.follow = null;
      this.traveller = null;
      const tw = this.tweens.splice(0);
      for (const x of tw) x.done();
      this.particles.clear();
      this.missiles.clear();
    }
  }

  /** Completes all running tweens at once (story "skip"). */
  finishTweens(): void {
    for (const x of this.tweens.splice(0)) { x.fn(1); x.done(); }
  }

  /** Bumped whenever the story layer is cleared, so multi-step effects stop after an awaited step unwinds. */
  private epoch = 0;
  /** A story effect that read `ep` before an awaited step was cleared meanwhile (effects on other layers carry on). */
  private cleared(layer: Layer, ep: number): boolean { return layer === 'story' && ep !== this.epoch; }

  count(layer: Layer): number { return this.items.filter(x => x.layer === layer).length; }

  // ---------------------------------------------------------------- paths

  /** Dense path on the terrain surface (so lines climb mountains), with cumulative lengths. */
  path(pts: LonLat[], lift: number): Path { return terrainPath(this.geo, pts, lift); }

  /** The one route stroke (see trailArrow), laid at the current model scale and flowing on the story clock. */
  private trailArrow(path: Path, color: string, v: StrokeOpts = {}): Arrow {
    return trailArrow(this.geo, path, color, v, this.s, () => this.clock);
  }

  /**
   * Animated route: the route stroke grows along the path, optionally carrying a model at its head. A sea leg (`sea`)
   * paints no stroke — no line is drawn across the sea — and its label rides with the model.
   */
  async route(o: { pts: LonLat[]; dur: number; color?: string; model?: ModelRecipe; label?: string; dashed?: boolean; keep?: boolean; trail?: boolean; sea?: boolean }, layer: Layer = 'story'): Promise<void> {
    const color = o.color ?? '#c0392b';
    const path = this.path(o.pts, 0.03);
    const line = this.trailArrow(path, color, { dashed: o.dashed, weight: o.trail ? 1 : 0.8 });
    line.obj.visible = !o.sea;
    const g = new THREE.Group();
    g.add(line.obj);
    const it = this.add({ layer, obj: g, own: line.own });
    let carrier: THREE.Object3D | null = null;
    let rigs: ReturnType<typeof rig> = [];
    // a journey traveller changing figure (boarding a vessel for a sea run, or landing) grows in from the stop as the
    // last one shrinks away there, over SWAP seconds of story time, instead of popping
    let shown = -Infinity, left = Infinity;
    if (o.model) {
      const recipe = o.model, look = `${recipe.kind}:${String(recipe.mount ?? '')}`;
      instance(recipe, true).then(m => {
        if (!this.items.includes(it)) return;
        carrier = m;
        rigs = rig(m);
        g.add(m);
        // a journey has one traveller: it walks on from the stop where the last leg left it
        if (o.trail) {
          const prev = this.traveller;
          if (prev && prev.look !== look) { prev.leave(); shown = this.clock; }
          else prev?.m.removeFromParent();
          this.traveller = { m, look, leave: () => { left = Math.min(left, this.clock); } };
        }
      }).catch(() => {});
    }
    // the route's name (a journey's title) outranks the map's place names, capitals (80) included: its midpoint often
    // sits among the names of its own ends, and the stops get banners of their own
    if (o.label) it.label = this.labels.add({ el: tag(o.label, 'route'), pos: path.p[Math.floor(path.p.length / 2)].clone().setY(path.p[Math.floor(path.p.length / 2)].y + 0.2), prio: 82, group: 'story' });
    const tmp = new THREE.Vector3();
    let k = 0;
    it.update = (_dt, t, sc) => {
      // a hidden stroke (a sea leg) needs no re-laying or head placement
      if (!o.sea) line.frame(k, sc, !!carrier);
      const seaLabel = o.sea && k < 1 ? it.label : undefined;
      if (!carrier && !seaLabel) return;
      const a = pathAt(path, k, tmp);
      if (seaLabel) { seaLabel.pos.copy(a.pos).setY(1.3 * sc); this.boundsDirty = true; }
      if (carrier) {
        // swapping figures: the newcomer grows from nothing, the one handed over shrinks away and is then dropped
        const vis = Math.min(swapEase(this.clock - shown), 1 - swapEase(this.clock - left));
        if (vis <= 0 && left < Infinity) { carrier.removeFromParent(); carrier = null; this.boundsDirty = true; return; }
        carrier.position.copy(a.pos);
        carrier.position.y = Math.max(a.pos.y - 0.03, -0.02);
        carrier.rotation.y = Math.atan2(a.dir.x, a.dir.z);
        carrier.scale.setScalar(Math.max(0.001, sc * (o.trail ? 1.2 : 0.75) * vis));
        if (vis < 1) this.boundsDirty = true;
        animate(rigs, t);
      }
    };
    const ep = this.epoch;
    await this.tween(o.dur, x => { k = easeOut(x) * 0.15 + x * 0.85; line.reveal(k); });
    // the story was cleared meanwhile: nothing of this route is left to finish
    if (this.cleared(layer, ep)) return;
    k = 1;
    line.reveal(1);
    if (!o.keep && layer === 'story') {
      this.tween(HOLD).then(() => this.tween(FADE, x => line.fade(x))).then(() => { if (!carrier) this.remove(it); });
    }
  }

  /** Something being built along a path: a Great Wall, a canal (with a boat) or a railway (with a train). */
  async build(o: { pts: LonLat[]; dur: number; kind: 'wall' | 'canal' | 'rail'; color?: string }, layer: Layer = 'story'): Promise<void> {
    const s = Math.min(this.s, 0.8);
    const path = this.path(o.pts, o.kind === 'wall' ? 0 : 0.015);
    const g = new THREE.Group();
    const it = this.add({ layer, obj: g, own: [] });
    if (o.kind === 'wall') {
      const step = 0.16 * s;
      const n = Math.max(2, Math.floor(path.total / step));
      const seg = new THREE.BoxGeometry(step * 1.05, 0.1 * s, 0.07 * s).translate(0, 0.05 * s, 0);
      const tower = new THREE.BoxGeometry(0.11 * s, 0.17 * s, 0.11 * s).translate(0, 0.085 * s, 0);
      const mat = new THREE.MeshStandardMaterial({ color: o.color ?? WORK.wall.c, roughness: 0.9, flatShading: true });
      const segs = new THREE.InstancedMesh(seg, mat, n), towers = new THREE.InstancedMesh(tower, mat, Math.ceil(n / 6) + 1);
      const mats: THREE.Matrix4[] = [], tmats: THREE.Matrix4[] = [];
      const q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < n; i++) {
        const a = pathAt(path, (i + 0.5) / n, v);
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(a.dir.x, a.dir.z) + Math.PI / 2);
        mats.push(new THREE.Matrix4().compose(a.pos.clone(), q.clone(), one));
        if (i % 6 === 0) tmats.push(new THREE.Matrix4().compose(a.pos.clone(), q.clone(), one));
      }
      segs.count = 0; towers.count = 0;
      g.add(segs, towers);
      it.own.push(seg, tower, mat, segs, towers);
      const m = new THREE.Matrix4(), sc = new THREE.Vector3(), p = new THREE.Vector3(), qq = new THREE.Quaternion();
      await this.tween(o.dur, k => {
        const shown = Math.floor(k * n);
        segs.count = Math.min(n, shown + 1);
        for (let i = 0; i < segs.count; i++) {
          const rise = THREE.MathUtils.clamp((k * n - i) / 3, 0.05, 1);
          mats[i].decompose(p, qq, sc);
          segs.setMatrixAt(i, m.compose(p, qq, sc.set(1, rise, 1)));
        }
        towers.count = Math.min(tmats.length, Math.floor(shown / 6) + 1);
        for (let i = 0; i < towers.count; i++) towers.setMatrixAt(i, tmats[i]);
        segs.instanceMatrix.needsUpdate = true;
        towers.instanceMatrix.needsUpdate = true;
      });
      return;
    }
    const canal = o.kind === 'canal';
    const st = WORK[o.kind];
    const rb = ribbon(this.geo, path, st.w, o.color ?? st.c, st.a);
    g.add(rb.mesh);
    it.own.push(rb.mesh.geometry, rb.mat);
    let mover: THREE.Object3D | null = null, rigs: ReturnType<typeof rig> = [];
    instance(canal ? { kind: 'boat' } : { kind: 'train', year: this.year }, true).then(m => {
      if (!this.items.includes(it)) return;
      mover = m; rigs = rig(m); g.add(m);
    }).catch(() => {});
    let k = 0;
    const tmp = new THREE.Vector3();
    it.update = (_dt, t, sc) => {
      if (!mover) return;
      const a = pathAt(path, k, tmp);
      mover.position.copy(a.pos);
      mover.rotation.y = Math.atan2(a.dir.x, a.dir.z);
      mover.scale.setScalar(Math.min(sc, 0.8) * 0.55);
      animate(rigs, t);
    };
    await this.tween(o.dur, x => { k = x; rb.reveal(x); });
    rb.reveal(1);
  }

  /** A permanent great work drawn at a fixed scale: wall (3D ramparts with towers), canal or road (never a sea lane). */
  work(o: { lines: LonLat[][]; kind: string; label?: string; labelAt?: LonLat | null }, layer: Layer = 'works'): void {
    const g = new THREE.Group();
    g.matrixAutoUpdate = false;
    const it = this.add({ layer, obj: g, own: [] });
    const s = 0.55;
    for (const line of o.lines) {
      if (line.length < 2) continue;
      if (o.kind === 'wall') {
        const path = this.path(line, 0);
        const step = 0.16 * s, n = Math.max(2, Math.floor(path.total / step));
        const seg = new THREE.BoxGeometry(step * 1.05, 0.12 * s, 0.08 * s).translate(0, 0.06 * s, 0);
        const tower = new THREE.BoxGeometry(0.12 * s, 0.22 * s, 0.12 * s).translate(0, 0.11 * s, 0);
        const mat = new THREE.MeshStandardMaterial({ color: WORK.wall.c, roughness: 0.9, flatShading: true });
        const segs = new THREE.InstancedMesh(seg, mat, n), towers = new THREE.InstancedMesh(tower, mat, Math.ceil(n / 5));
        segs.matrixAutoUpdate = false;
        towers.matrixAutoUpdate = false;
        const q = new THREE.Quaternion(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), m = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0);
        let ti = 0;
        for (let i = 0; i < n; i++) {
          const a = pathAt(path, (i + 0.5) / n, v);
          q.setFromAxisAngle(up, Math.atan2(a.dir.x, a.dir.z) + Math.PI / 2);
          m.compose(a.pos, q, one);
          segs.setMatrixAt(i, m);
          if (i % 5 === 0 && ti < towers.count) towers.setMatrixAt(ti++, m);
        }
        towers.count = ti;
        segs.computeBoundingSphere();
        if (ti > 0) towers.computeBoundingSphere();
        g.add(segs, towers);
        it.own.push(seg, tower, mat, segs, towers);
      } else {
        const path = this.path(line, 0.012);
        const style = WORK[o.kind as keyof typeof WORK] ?? WORK.road;
        const rb = ribbon(this.geo, path, style.w, style.c, style.a);
        rb.reveal(1);
        rb.mesh.matrixAutoUpdate = false;
        g.add(rb.mesh);
        it.own.push(rb.mesh.geometry, rb.mat);
      }
    }
    if (o.label && o.labelAt) {
      const el = Object.assign(document.createElement('div'), { className: `work k-${o.kind}`, textContent: o.label });
      it.label = this.labels.add({ el, pos: this.geo.pos(o.labelAt[0], o.labelAt[1], 0.12), prio: 26, group: 'works', maxD: 70 });
    }
  }

  /**
   * A marching army: a campaign arrow along the route and the troops in formation (a column by default) behind a mounted
   * general and a war banner, kicking up dust. `follow` makes the camera ride along.
   */
  async army(o: ArmyOpts, layer: Layer = 'story'): Promise<void> {
    const s = scaleFor(this.view.goalDist);
    const bowed = !(o.pts && o.pts.length >= 2);
    const pts = bowed ? bow(o.from ?? o.pts![0], o.to ?? o.pts![o.pts!.length - 1]) : o.pts!;
    const path = this.path(pts, 0.035);
    const line = this.trailArrow(path, o.color, { dim: o.retreat, weight: o.trail ? 1 : 1.15 });
    // no line across the sea: a sea leg, or a short approach arrow (from → to) whose bow runs over water (the land
    // mask is loaded before any Fx exists; without it isLand says land, so the arrow would be drawn)
    const drawn = !o.sea && !(bowed && pts.slice(1, -1).some(([lon, lat]) => !this.geo.isLand(lon, lat)));
    line.obj.visible = drawn;
    const n = Math.min(48, o.count ?? 30);
    const unit = o.unit ?? 'foot';
    const troops = troopFormation(deploy(o.formation ?? 'column', unit, n, this.year), o.color, unit, this.year);
    const g = new THREE.Group();
    g.add(line.obj, ...troops.meshes);
    const it = this.add({ layer, obj: g, own: [...line.own, ...troops.own] });
    let banner: THREE.Object3D | null = null, rigs: ReturnType<typeof rig> = [];
    let general: THREE.Object3D | null = null, grigs: ReturnType<typeof rig> = [], fk = 1;
    instance({ kind: 'flag', color: o.color }, true).then(m => { if (this.items.includes(it)) { banner = m; rigs = rig(m); g.add(m); } }).catch(() => {});
    if (!o.retreat) instance({ kind: 'rider', color: o.color }, true).then(m => { if (this.items.includes(it)) { general = m; grigs = rig(m); g.add(m); } }).catch(() => {});
    if (o.label) it.label = this.labels.add({ el: tag(o.label, 'army', o.color), pos: new THREE.Vector3(), prio: 70, group: 'story', anchor: 'above' });
    const dust = this.particles.emitter('dust', new THREE.Vector3(), () => this.s);
    let k = 0, moving = true;
    const q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), sc = new THREE.Vector3(), tmp = new THREE.Vector3();
    it.update = (_dt, t, scale) => {
      const z = Math.min(scale, s * 1.5);
      if (drawn) line.frame(k, scale, false);
      const hd = pathAt(path, k, tmp);
      const yaw = Math.atan2(hd.dir.x, hd.dir.z);
      q.setFromAxisAngle(up, yaw);
      const side = new THREE.Vector3().crossVectors(up, hd.dir).normalize();
      const gap = GAP * z;
      troops.place((i, sl, out) => {
        const back = (sl.z * troops.zs + 2) * gap + troops.jit[i * 2] * gap * 0.3;
        const p = pathAt(path, Math.max(0, k - back / path.total), v).pos;
        p.addScaledVector(side, (sl.x * troops.xs + troops.jit[i * 2 + 1] * 0.25) * gap);
        p.y = Math.max(0, this.geo.height(this.geo.lon(p.x), this.geo.lat(p.z))) + (moving ? Math.abs(Math.sin(t * 9 + i * 1.7)) * 0.012 * z : 0);
        out.compose(p, q, sc.setScalar(z * FIG));
      });
      const rear = pathAt(path, Math.max(0, k - (troops.depth * troops.zs + 2) * gap / path.total), v).pos;
      dust.p.copy(rear);
      dust.k = moving ? 1 : 0;
      if (general) {
        general.position.copy(hd.pos).addScaledVector(hd.dir, -gap * 0.6);
        general.position.y = Math.max(0, hd.pos.y) + (moving ? Math.abs(Math.sin(t * 7)) * 0.02 * z : 0);
        general.scale.setScalar(Math.max(0.001, z * 0.95 * fk));
        general.rotation.y = yaw;
        animate(grigs, t);
      }
      if (banner) {
        banner.position.copy(hd.pos).addScaledVector(hd.dir, -gap * 1.5).addScaledVector(side, gap * 0.9);
        banner.scale.setScalar(Math.max(0.001, z * 1.1 * fk));
        banner.rotation.y = yaw - Math.PI / 2;
        animate(rigs, t);
      }
      if (it.label) {
        it.label.pos.copy(hd.pos).setY(hd.pos.y + 1.3 * z);
        if (moving) this.boundsDirty = true;
      }
    };
    if (o.follow) this.followWith(() => tmp);
    const ep = this.epoch;
    await this.tween(o.dur, x => { k = 0.7 * x + 0.3 * x * x * (3 - 2 * x); line.reveal(k); });
    // cleared meanwhile: leave the next story's camera follow and clock alone
    if (this.cleared(layer, ep)) return;
    k = 1; moving = false;
    line.reveal(1);
    dust.stop = true;
    if (o.follow) this.followWith(null);
    if (layer === 'story' && !o.keep) this.tween(HOLD).then(() => this.tween(FADE, x => { line.fade(x); troops.fade(1 - x); fk = 1 - x; })).then(() => this.remove(it));
  }

  /**
   * A pitched battle at a point, staged on a trampled battlefield with each side's camp behind it. Side A and side B
   * advance in their formations from opposite directions (`angle`: the direction A comes from, degrees clockwise from
   * west); square and circle formations stand their ground. Archers halt and loose volleys, riflemen fire, cavalry on
   * the wings ride round the enemy flanks; in a siege the attackers' trebuchets (cannon from the Ming) bombard the gate.
   * Then the loser routs, leaving fires behind. On the story layer the camera cuts from a low shot behind the advancing
   * line to a push-in with shake at contact and a crane up over the rout (`cam: false` keeps it still).
   */
  async clash(o: ClashOpts, layer: Layer = 'story'): Promise<void> {
    // sized for where the camera is heading (a parallel fly step may have just started)
    const dur = o.dur ?? 6, s = scaleFor(this.view.goalDist), n = Math.min(40, o.count ?? 28);
    const c = this.geo.pos(o.lon, o.lat, 0);
    const th = ((o.angle ?? 0) * Math.PI) / 180;
    const ax = new THREE.Vector3(Math.cos(th), 0, Math.sin(th)); // from A towards B (x east, z south)
    const up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3().crossVectors(up, ax).normalize();
    const ground = (p: THREE.Vector3, lift = 0) => { p.y = Math.max(0, this.geo.height(this.geo.lon(p.x), this.geo.lat(p.z))) + lift; return p; };
    const g = new THREE.Group();
    const it = this.add({ layer, obj: g, own: [] });
    const D = 3.2 * s, gap = GAP * s;
    const forms = ([0, 1] as const).map(si => o.formations?.[si] ?? (o.siege && si ? 'line' : defaultFormation(o.units?.[si] ?? 'foot')));
    const holds = forms.map(f => f === 'square' || f === 'circle');
    const sides = (['a', 'b'] as const).map((id, si) => {
      const color = si ? o.b : o.a;
      const unit = o.units?.[si] ?? 'foot';
      const f = troopFormation(deploy(forms[si], unit, n, this.year), color, unit, this.year);
      g.add(...f.meshes);
      it.own.push(...f.own);
      const dir = si ? ax.clone().negate() : ax.clone();
      const label = o.labels?.[si] ? this.labels.add({ el: tag(o.labels[si]!, 'army', color), pos: new THREE.Vector3(), prio: 72, group: 'story', anchor: 'above' }) : undefined;
      const fall = new Float32Array(f.slots.length).map(() => Math.random());
      const pos = f.slots.map(() => new THREE.Vector3());
      const archers = f.slots.flatMap((sl, i) => (sl.t === 'archer' ? [i] : []));
      const guns = f.slots.flatMap((sl, i) => (sl.t === 'gun' ? [i] : []));
      // a square or circle holds its ground unless both sides do
      const hold = holds[si] && !holds[1 - si];
      const sd = { id, color, unit, f, dir, label, fall, pos, archers, guns, hold, vol: Math.random() * 0.5, yaw: Math.atan2(dir.x, dir.z), flag: null as THREE.Object3D | null, rigs: [] as ReturnType<typeof rig> };
      instance({ kind: 'flag', color }, true).then(m => { if (this.items.includes(it)) { sd.flag = m; sd.rigs = rig(m); g.add(m); } }).catch(() => {});
      return sd;
    });
    // in a siege the defenders hold the ground just before their gate and the attackers charge from further out
    const start = (sd: typeof sides[number]) => (sd.hold ? gap * 0.6 : o.siege ? (sd.id === 'b' ? D * 0.3 : D * 1.15) : D);
    const rear = (sd: typeof sides[number]) => start(sd) + sd.f.depth * sd.f.zs * gap;
    const at = (sd: typeof sides[number], back: number, lat: number, out = new THREE.Vector3()) => out.copy(c).addScaledVector(sd.dir, -back).addScaledVector(side, lat);

    // the battlefield: trampled earth under both armies, camps behind them, siege engines and the city gate
    const field = battlefield(this.geo, c, ax, side, Math.max(rear(sides[0]), rear(sides[1])) + gap * 3, Math.max(sides[0].f.width * sides[0].f.xs, sides[1].f.width * sides[1].f.xs) * gap + gap * 5, (d, fn) => this.tween(d, fn));
    g.add(field.mesh);
    it.own.push(field.mesh.geometry, field.mat);
    const props: { m: THREE.Object3D; k: number }[] = [];
    const prop = (r: ModelRecipe, p: THREE.Vector3, yaw: number, k: number) => instance(r, true).then(m => {
      if (!this.items.includes(it)) return null;
      m.position.copy(ground(p));
      m.rotation.y = yaw;
      m.scale.setScalar(s * k);
      g.add(m);
      props.push({ m, k });
      return m;
    }).catch(() => null);
    for (const sd of sides) {
      if (o.siege && sd.id === 'b') continue;
      for (const sx of [-1, 1]) void prop({ kind: 'tent' }, at(sd, rear(sd) + gap * 3.5, sx * (sd.f.width * sd.f.xs * 0.5 + 2) * gap), sd.yaw + sx * 0.3, 0.85);
    }
    const gatePos = ground(at(sides[1], rear(sides[1]) + gap * 1.5, 0));
    const engines: THREE.Vector3[] = [];
    const cannon = this.year >= 1350;
    if (o.siege) {
      void prop({ kind: 'gate', color: o.b }, gatePos.clone(), sides[1].yaw + Math.PI, 1.25);
      for (const sx of [-1, 1]) {
        const p = ground(at(sides[0], rear(sides[0]) + gap * 1.5, sx * (sides[0].f.width * sides[0].f.xs * 0.5 + 1) * gap));
        engines.push(p);
        void prop({ kind: cannon ? 'cannon' : 'trebuchet', color: o.a }, p.clone(), sides[0].yaw, 0.8);
      }
    }
    let fk = 1;
    let k = 0;
    const loser = o.winner === 'a' ? 'b' : o.winner === 'b' ? 'a' : null;
    const q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), e = new THREE.Euler(), w = new THREE.Vector3();
    let battle: Emitter | null = null;
    const fires: Emitter[] = [];
    let shell = 0;
    it.update = (dt, t) => {
      const charge = Math.min(1, k / 0.35), fight = THREE.MathUtils.clamp((k - 0.35) / 0.35, 0, 1), rout = THREE.MathUtils.clamp((k - 0.7) / 0.3, 0, 1);
      for (const sd of sides) {
        const lost = sd.id === loser, won = loser !== null && !lost;
        const s0 = start(sd);
        // the front line: far away -> touching -> pushed back (loser) / forward (winner)
        let front = sd.hold ? s0 : THREE.MathUtils.lerp(s0, gap * 0.6, charge * charge);
        if (won) front -= rout * D * 0.35;
        if (lost) front += rout * rout * D * 1.4;
        const melee = fight * (1 - rout) * 0.5;
        sd.f.place((i, sl, out) => {
          const scatter = lost ? rout * (0.6 + sd.fall[i]) : 0;
          let fr = front, lat = sl.x * sd.f.xs, turn = sl.face;
          if (sl.t === 'archer' && !sd.hold) fr = Math.max(front, THREE.MathUtils.lerp(s0, s0 * 0.5, charge));
          else if (sl.t === 'gun' && !sd.hold) fr = Math.max(front, THREE.MathUtils.lerp(s0, gap * 3, charge));
          else if (sl.t === 'horse' && sd.unit === 'mixed' && !lost && Math.abs(sl.x) > 1.5) {
            // cavalry on the wings ride round the enemy's flank
            fr = THREE.MathUtils.lerp(s0, gap * 0.6, Math.min(1, charge * 1.25) ** 2) - fight * D * 0.3;
            lat *= 1 - 0.35 * fight;
            turn -= Math.sign(sl.x) * 0.8 * fight;
          }
          const jx = sd.f.jit[i * 2], jz = sd.f.jit[i * 2 + 1];
          const mel = sl.t === 'archer' || sl.t === 'gun' ? melee * 0.2 : melee;
          at(sd, fr + sl.z * sd.f.zs * gap + scatter * gap * 2 * jx, (lat + jz * (0.3 + mel + scatter * 3)) * gap, v);
          v.x += Math.sin(t * 13 + i) * mel * gap * 0.4;
          ground(v, k < 0.35 || scatter ? Math.abs(Math.sin(t * 10 + i * 1.3)) * 0.01 * s : 0);
          sd.pos[i].copy(v);
          const down = lost && sd.fall[i] < 0.35 ? Math.min(1, rout * 3) : 0;
          const flee = lost && rout > 0.1 && sd.fall[i] >= 0.35;
          e.set(down * Math.PI / 2, sd.yaw + (flee ? Math.PI : turn), 0, 'YXZ');
          q.setFromEuler(e);
          out.compose(v, q, sc.setScalar(s * FIG));
        });
        if (lost) sd.f.fade(1 - Math.max(0, rout - 0.6) / 0.4);
        if (sd.flag) {
          const down = lost ? Math.min(1, rout * 2) : 0;
          ground(at(sd, front + sd.f.depth * sd.f.zs * gap + gap, gap * 2.5, sd.flag.position));
          sd.flag.rotation.set(0, sd.yaw - Math.PI / 2, down * 1.3);
          sd.flag.scale.setScalar(Math.max(0.001, s * 1.1 * fk * (1 - (lost ? Math.max(0, rout - 0.7) / 0.3 : 0))));
          animate(sd.rigs, t);
        }
        if (sd.label) {
          at(sd, front + gap * 3, 0, sd.label.pos).setY(c.y + 0.5 * s);
          this.boundsDirty = true;
        }
        // archers loose volleys while the lines close; riflemen fire by ranks
        const foe = sd === sides[0] ? sides[1] : sides[0];
        sd.vol -= dt;
        if (sd.vol <= 0 && k > 0.04 && k < 0.66 && !lost && fk > 0.5) {
          if (sd.archers.length) {
            sd.vol = 0.55;
            for (let j = 0; j < Math.min(14, sd.archers.length); j++) {
              const a = sd.pos[sd.archers[Math.floor(Math.random() * sd.archers.length)]];
              const b = foe.pos[Math.floor(Math.random() * foe.pos.length)];
              const d = a.distanceTo(b);
              this.missiles.fire('arrow', w.copy(a).setY(a.y + 0.55 * s * FIG), b, d * 0.35 + 0.2 * s, 0.6 + d / (D * 3) + Math.random() * 0.2, s);
            }
          } else if (sd.guns.length && k > 0.15) {
            sd.vol = 0.3;
            for (let j = 0; j < Math.min(6, sd.guns.length); j++) {
              const a = sd.pos[sd.guns[Math.floor(Math.random() * sd.guns.length)]];
              this.particles.burst('muzzle', w.copy(a).addScaledVector(sd.dir, 0.3 * s * FIG).setY(a.y + 0.45 * s * FIG), s);
            }
          } else sd.vol = 1;
        }
      }
      // siege engines bombard the gate
      shell -= dt;
      if (engines.length && shell <= 0 && k > 0.05 && k < 0.75 && fk > 0.5) {
        shell = cannon ? 0.7 : 1.2;
        const a = engines[Math.floor(Math.random() * engines.length)];
        const from = w.copy(a).setY(a.y + (cannon ? 0.2 : 0.75) * s);
        if (cannon) this.particles.burst('muzzle', from.clone().addScaledVector(ax, 0.3 * s), s * 2);
        const to = gatePos.clone().addScaledVector(side, (Math.random() - 0.5) * gap * 4).setY(gatePos.y + Math.random() * 0.4 * s);
        this.missiles.fire('stone', from, to, cannon ? from.distanceTo(to) * 0.12 : from.distanceTo(to) * 0.45, cannon ? 0.5 : 1.3, s, () => this.particles.burst('boom', to, s));
      }
    };
    const ep = this.epoch;
    const gone = () => {
      if (this.items.includes(it) && !this.cleared(layer, ep)) return false;
      for (const sd of sides) if (sd.label) { this.labels.remove(sd.label); sd.label = undefined; }
      return true;
    };
    // the camera: smooth framing over the battlefield without whip-pans or shake
    const cam = layer === 'story' && o.cam !== false;
    const p0 = this.view.pose(), base = this.view.goalDist, sp = Math.max(0.25, this.speed);
    const shot = (p: THREE.Vector3, dist: number, tilt: number, yawDelta: number, t: number) => {
      if (!cam || gone()) return;
      const dd = THREE.MathUtils.clamp(base * dist, this.view.controls.minDistance, this.view.controls.maxDistance);
      void this.view.flyTo({ lon: this.geo.lon(p.x), lat: this.geo.lat(p.z), dist: dd, tilt, heading: p0.heading + yawDelta }, t / sp);
    };
    shot(c, 0.72, 0.9, 0.1, dur * 0.45);
    field.show(0.6);
    await this.tween(dur * 0.35, x => { k = x * 0.35; });
    if (gone()) return;
    battle = this.particles.emitter('battle', c.clone().setY(c.y + 0.02), () => this.s);
    this.ring(c.clone().setY(c.y + 0.02), '#ff5a36', dur * 0.4, layer, 0.8);
    await this.tween(dur * 0.35, x => { k = 0.35 + x * 0.35; });
    battle.stop = true;
    if (gone()) return;
    const ls = sides.find(sd => sd.id === loser);
    if (ls) {
      fires.push(this.particles.emitter('smoke', c.clone(), () => this.s));
      // the loser's ground burns behind the rout
      for (let j = 0; j < 3; j++) fires.push(this.particles.emitter('fire', ground(at(ls, D * (0.3 + Math.random() * 0.5), (Math.random() - 0.5) * D * 0.8)), () => this.s * 0.6));
      for (const f of fires) f.k = 1;
    }
    shot(c, 0.88, 0.82, 0.24, dur * 0.3);
    await this.tween(dur * 0.3, x => { k = 0.7 + x * 0.3; });
    if (gone()) return;
    for (const sd of sides) if (sd.label && sd.id === loser) { this.labels.remove(sd.label); sd.label = undefined; }
    if (o.siege && loser === 'b') {
      const top = gatePos.clone();
      top.y += s * 1.25 * 0.55;
      instance({ kind: 'flag', color: o.a }, true).then(m => {
        if (!this.items.includes(it)) return;
        const r = rig(m);
        m.position.copy(top);
        m.rotation.y = sides[0].yaw - Math.PI / 2;
        g.add(m);
        const start = this.clock;
        const prev = it.update;
        it.update = (dt, t, sc, rdt) => { prev?.(dt, t, sc, rdt); m.scale.setScalar(Math.max(0.001, s * 1.2 * fk * Math.min(1, (this.clock - start) / 0.6))); animate(r, t); };
      }).catch(() => {});
    }
    if (layer === 'story') this.tween(HOLD + 1).then(() => this.tween(FADE, x => {
      fk = 1 - x;
      field.mat.opacity = field.alpha * (1 - x);
      for (const p of props) p.m.scale.setScalar(Math.max(0.001, s * p.k * (1 - x)));
      for (const sd of sides) sd.f.fade(1 - x);
    })).then(() => {
      for (const f of fires) f.stop = true;
      for (const sd of sides) if (sd.label) this.labels.remove(sd.label);
      this.remove(it);
    });
  }

  /**
   * A camera shot around a point (default: the current target): `wide` establishing view, `low` angle near the
   * ground, `close` push-in, `top` overhead, `side` swing 90°, or `shake`. `heading` (degrees, 0 = looking north) fixes
   * the direction. Shots run on real time scaled by the story speed.
   */
  shot(o: { shot: Shot; lon?: number; lat?: number; heading?: number; dur?: number }): Promise<void> {
    const v = this.view, p = v.pose(), dur = (o.dur ?? 2) / Math.max(0.25, this.speed);
    if (o.shot === 'shake') { v.shake(0.008, dur); return this.wait(o.dur ?? 2); }
    const [k, tilt, turn] = ({ wide: [1.7, 0.72, 0], low: [0.65, 1.2, 0], close: [0.42, 1.02, 0], top: [1.1, 0.12, 0], side: [0.8, 1.05, Math.PI / 2] } as const)[o.shot];
    const heading = o.heading !== undefined ? (o.heading * Math.PI) / 180 : p.heading + turn;
    const dist = THREE.MathUtils.clamp(p.dist * k, v.controls.minDistance, v.controls.maxDistance);
    return v.flyTo({ lon: o.lon ?? p.lon, lat: o.lat ?? p.lat, dist, tilt, heading }, dur);
  }

  /** A fleet sailing in V formation, leaving wakes; its route stroke is drawn on a river only (no line across the sea). */
  async fleet(o: FleetOpts, layer: Layer = 'story'): Promise<void> {
    const s = this.s, n = Math.min(9, o.count ?? 5);
    const path = this.path(o.pts, 0.02);
    const line = this.trailArrow(path, o.color ?? '#1f5f8b');
    line.obj.visible = !!o.river;
    const g = new THREE.Group();
    g.add(line.obj);
    const it = this.add({ layer, obj: g, own: line.own });
    const ships: { m: THREE.Object3D; rigs: ReturnType<typeof rig>; wake: Emitter }[] = [];
    for (let i = 0; i < n; i++) {
      instance({ kind: o.model ?? 'junk', color: o.color, ...(o.style ? { style: o.style } : {}) }, true).then(m => {
        if (!this.items.includes(it)) return;
        g.add(m);
        ships[i] = { m, rigs: rig(m), wake: this.particles.emitter('wake', new THREE.Vector3(), () => this.s) };
      }).catch(() => {});
    }
    if (o.label) it.label = this.labels.add({ el: tag(o.label, 'army', o.color ?? '#1f5f8b'), pos: new THREE.Vector3(), prio: 70, group: 'story', anchor: 'above' });
    let k = 0, sailing = true;
    const up = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3(), v = new THREE.Vector3();
    it.update = (_dt, t, scale) => {
      if (o.river) line.frame(k, scale, true);
      const z = Math.min(scale, s * 1.4), gap = 0.75 * z;
      const hd = pathAt(path, k, tmp);
      const sideV = new THREE.Vector3().crossVectors(up, hd.dir).normalize();
      ships.forEach((sh, i) => {
        if (!sh) return;
        const rank = Math.ceil(i / 2), lr = i % 2 ? 1 : -1;
        const a = pathAt(path, Math.max(0, k - (rank * gap) / path.total), v);
        sh.m.position.copy(a.pos).addScaledVector(sideV, lr * rank * gap * 0.7);
        // inland rivers sit above sea level
        sh.m.position.y = Math.max(0, this.geo.height(this.geo.lon(sh.m.position.x), this.geo.lat(sh.m.position.z))) + 0.01 + Math.sin(t * 2 + i) * 0.006 * z;
        sh.m.rotation.set(Math.sin(t * 1.7 + i) * 0.04, Math.atan2(a.dir.x, a.dir.z), Math.sin(t * 1.3 + i) * 0.05);
        sh.m.scale.setScalar(z * 1.35);
        animate(sh.rigs, t);
        sh.wake.p.copy(sh.m.position).addScaledVector(a.dir, -0.55 * z);
        sh.wake.k = sailing ? 1 : 0.2;
      });
      if (it.label) {
        it.label.pos.copy(hd.pos).setY(1.3 * z);
        if (sailing) this.boundsDirty = true;
      }
    };
    if (o.follow) this.followWith(() => tmp);
    const ep = this.epoch;
    await this.tween(o.dur, x => { k = x; line.reveal(x); });
    if (this.cleared(layer, ep)) return;
    sailing = false;
    if (o.follow) this.followWith(null);
    if (layer === 'story' && !o.keep) this.tween(HOLD).then(() => { for (const sh of ships) if (sh) sh.wake.stop = true; return this.tween(FADE, x => line.fade(x)); }).then(() => this.remove(it));
  }

  /** A large banner caption standing over a point (battle names, new dynasties). */
  async banner(o: { lon: number; lat: number; text: string; sub?: string; color?: string; dur?: number }, layer: Layer = 'story'): Promise<void> {
    const el = document.createElement('div');
    el.className = 'tag tag-banner';
    if (o.color) el.style.setProperty('--c', o.color);
    el.append(Object.assign(document.createElement('b'), { textContent: o.text }));
    if (o.sub) el.append(Object.assign(document.createElement('small'), { textContent: o.sub }));
    const g = new THREE.Group();
    const it = this.add({ layer, obj: g, own: [] });
    it.label = this.labels.add({ el, pos: this.geo.pos(o.lon, o.lat, 0.35), prio: 96, group: 'story', anchor: 'above', pinned: true });
    const dur = o.dur ?? 4, ep = this.epoch;
    this.tween(dur).then(() => { if (!this.cleared(layer, ep)) { el.classList.add('out'); return this.tween(0.6); } return undefined; }).then(() => this.remove(it));
    await this.wait(0.8);
  }

  /** Swings the camera around its target by `deg` degrees. */
  orbit(deg: number, dur: number): Promise<void> {
    // users who ask for less motion keep the camera still (the story waits the same time)
    if (lessMotion()) return this.wait(dur);
    const v = this.view, t = v.controls.target, up = new THREE.Vector3(0, 1, 0);
    let last = 0;
    return this.tween(dur, k => {
      const e = k * k * (3 - 2 * k);
      const off = v.camera.position.clone().sub(t).applyAxisAngle(up, ((e - last) * deg * Math.PI) / 180);
      last = e;
      v.camera.position.copy(t).add(off);
      v.camera.lookAt(t);
    });
  }

  private follow: (() => THREE.Vector3) | null = null;
  private followVec = new THREE.Vector3();
  /** While set, the camera target glides after the given point (marching armies, fleets). */
  followWith(get: (() => THREE.Vector3) | null): void { this.follow = get; }
  private stepFollow(dt: number): void {
    if (!this.follow || this.paused || this.view.flying) return;
    const p = this.follow(), t = this.view.controls.target;
    const d = this.followVec.set(p.x - t.x, 0, p.z - t.z).multiplyScalar(1 - Math.exp(-dt * 1.8));
    t.add(d);
    this.view.camera.position.add(d);
    this.view.constrain();
  }

  /** Spawns a model rising out of the ground with a blob shadow and an optional label. */
  async spawn(o: {
    lon: number; lat: number; model: ModelRecipe; scale?: number; yaw?: number;
    label?: string | HTMLElement; labelClass?: string; labelMaxD?: number;
    /** shown only while the camera is within this distance (minor scenery appears as you zoom in) */
    maxD?: number;
    /** colour of the thin base ring every map item stands in (its type colour, see docs/design/map-design.md) */
    ring?: string;
    /** build queue priority and dynasty tag for per-era scheduling */
    priority?: number;
    tag?: string;
  }, layer: Layer = 'story'): Promise<THREE.Object3D | null> {
    const g = new THREE.Group();
    // Neither the shadow nor the unscaled base ring should appear while the model is still loading.
    g.visible = false;
    const base = this.geo.pos(o.lon, o.lat, 0);
    if (!this.geo.isLand(o.lon, o.lat)) base.y = Math.max(-0.02, this.geo.height(o.lon, o.lat));
    g.position.copy(base);
    g.updateMatrix();
    g.matrixAutoUpdate = false;
    const sh = new THREE.Mesh(this.shadowGeo, this.shadowMat);
    sh.position.y = 0.006;
    sh.renderOrder = 2;
    sh.visible = false;
    sh.updateMatrix();
    sh.matrixAutoUpdate = false;
    g.add(sh);
    const it = this.add({ layer, obj: g, own: [] });
    let base0: THREE.Mesh | null = null;
    if (o.ring) {
      let rmat = this.ringMats.get(o.ring);
      if (!rmat) {
        rmat = ink(new THREE.MeshBasicMaterial({ color: o.ring, opacity: 0.65, side: THREE.DoubleSide }));
        this.ringMats.set(o.ring, rmat);
      }
      base0 = new THREE.Mesh(this.baseRing, rmat);
      base0.renderOrder = INK.ring;
      base0.visible = false;
      base0.updateMatrix();
      base0.matrixAutoUpdate = false;
      g.add(base0);
    }
    if (o.label) {
      const el = typeof o.label === 'string' ? tag(o.label, o.labelClass ?? 'model') : o.label;
      it.label = this.labels.add({ el, pos: base.clone(), prio: layer === 'scenery' ? 44 : 80, group: layer === 'story' || layer === 'event' ? 'story' : layer, anchor: 'above', maxD: o.labelMaxD });
      it.label.off = true;
    }
    let m: THREE.Group;
    try { m = await instance(o.model, { priority: o.priority ?? 90, tag: o.tag }); } catch { this.remove(it); return null; }
    if (!this.items.includes(it)) return null;
    g.visible = !this.hidden.has(layer);
    m.rotation.y = o.yaw ?? (Math.random() - 0.5) * 0.6;
    m.updateMatrix();
    m.matrixAutoUpdate = false;
    setModelLod(m, this.farLod);
    g.add(m);
    const rigs = rig(m);
    const seed = Math.random() * 10;
    const r = (m.userData.radius as number | undefined) ?? 0.5, h = (m.userData.height as number | undefined) ?? 1;
    const baseR = Math.max(r * 1.3, base0 ? THREE.MathUtils.clamp(r, 0.22, 0.5) * 1.15 : 0);
    let grow = 0, lastZ = -1, lastBaseZ = -1, lastGrow = -1, lastVis = true;
    const k0 = o.scale ?? 1;
    // hover / pick state shared with the atlas: `boost` is the wanted size bump (1 = none), `top` and `rad` the model's
    // current height and footprint radius in world units, `shown` whether it is standing at this zoom
    const ud = g.userData as SpawnState;
    ud.boost = 1; ud.k = 1; ud.top = 0; ud.rad = 0; ud.shown = true; ud.model = m; ud.baseR = baseR; ud.z = 1;
    this.boundsDirty = true;
    it.update = (_dt, t, sc, rdt) => {
      if (Math.abs(ud.boost - ud.k) > 1e-4) {
        ud.k += (ud.boost - ud.k) * Math.min(1, rdt * 14);
        if (Math.abs(ud.boost - ud.k) <= 1e-4) ud.k = ud.boost;
      }
      const baseZ = (layer === 'story' ? sc : mapScale(this.dist)) * k0 * (layer === 'base' || layer === 'scenery' ? 0.7 : 1);
      const z = baseZ * ud.k;
      const vis = o.maxD === undefined || this.dist <= o.maxD;
      if (Math.abs(z - lastZ) > 1e-5 || grow !== lastGrow || vis !== lastVis) {
        if (Math.abs(baseZ - lastBaseZ) > 1e-5 || vis !== lastVis) {
          lastBaseZ = baseZ;
          this.boundsDirty = true;
        }
        lastZ = z; lastGrow = grow; lastVis = vis;
        const e = layer === 'base' || layer === 'scenery' ? easeOut(grow) : easeBack(grow);
        const ge = Math.max(0.001, e);
        m.scale.setScalar(z * ge);
        m.updateMatrix();
        sh.scale.setScalar(Math.max(0.001, z * r * 2.6 * Math.min(1, grow * 2)));
        sh.updateMatrix();
        if (base0) {
          base0.scale.setScalar(Math.max(0.001, z * THREE.MathUtils.clamp(r, 0.22, 0.5) * 1.15 * Math.min(1, grow * 2)));
          base0.updateMatrix();
        }
        m.visible = sh.visible = vis;
        if (base0) base0.visible = vis;
        ud.top = h * z * ge; ud.rad = r * z; ud.shown = vis; ud.z = z; ud.baseZ = baseZ; ud.grow = ge;
        // the name clears the model's far rim too (wide dioramas would otherwise wear it on their back half)
        if (it.label) { it.label.pos.set(base.x, base.y + (h * ge + r * 0.5 + 0.05) * z, base.z); it.label.off = !g.visible || !vis; }
      } else if (it.label) {
        it.label.off = !g.visible || !vis;
      }
      if (rigs.length && vis && g.visible) animate(rigs, t, seed);
    };
    it.update(0, 0, this.s, 0);
    // the rise uses real time when paused so selected-event models still appear
    const start = performance.now();
    this.rising++;
    const step = () => {
      grow = Math.min(1, (performance.now() - start) / (RISE * 1000));
      // the name tag rides up with the model
      if (it.label) this.boundsDirty = true;
      if (grow < 1 && this.items.includes(it)) requestAnimationFrame(step);
      else this.rising--;
    };
    requestAnimationFrame(step);
    return g;
  }

  /** Effects at a point. Resolves after `dur`. */
  async fx(o: { lon: number; lat: number; fx: FxKind; color?: string; dur?: number }, layer: Layer = 'story'): Promise<void> {
    const dur = o.dur ?? 3;
    const p = this.geo.pos(o.lon, o.lat, 0.02);
    if (o.fx === 'flag') {
      await this.spawn({ lon: o.lon, lat: o.lat, model: { kind: 'flag', color: o.color ?? '#d22' }, scale: 0.8 }, layer);
      await this.wait(Math.min(dur, 1));
      return;
    }
    if (o.fx === 'glow') {
      this.ring(p, o.color ?? '#ffd76a', dur, layer);
      this.particles.dustAges(p, Math.max(0.45, this.s), 1.6 * Math.max(0.5, this.s), 0.75);
      await this.wait(dur);
      return;
    }
    const em = this.particles.emitter(o.fx, p, () => this.s, o.color);
    if (o.fx === 'battle') this.ring(p, '#ff5a36', dur, layer, 0.9);
    await this.tween(dur, k => { em.k = k; });
    em.stop = true;
  }

  /**
   * Releases a swirling veil of golden-bronze, amber and cinnabar historical dust motes ("历史的尘埃") over the map
   * around (lon, lat), used when the atlas first opens and when awakening a new dynasty.
   */
  dustOfAges(lon: number, lat: number, span = 14, intensity = 1): void {
    // decorative: none for users who ask for less motion
    if (lessMotion()) return;
    const c = this.geo.pos(lon, lat, 0.12);
    this.particles.dustAges(c, Math.max(0.45, this.s), span, intensity);
  }

  /** Expanding glow rings on the ground. */
  ring(p: THREE.Vector3, color: string, dur: number, layer: Layer = 'story', period = 1.3): void {
    const geo = inkRing(0.82, 1, 48);
    const mats: THREE.MeshBasicMaterial[] = [];
    const g = new THREE.Group();
    g.position.copy(p);
    for (let i = 0; i < 3; i++) {
      const mat = ink(new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }), true);
      const m = new THREE.Mesh(geo, mat);
      m.renderOrder = INK.ring;
      mats.push(mat);
      g.add(m);
    }
    const it = this.add({ layer, obj: g, own: [geo, ...mats] });
    let age = 0;
    it.update = (dt, _t, sc) => {
      age += dt;
      g.children.forEach((c, i) => {
        const k = ((age / period + i / 3) % 1);
        const alive = age < dur || k > (age - dur) / period;
        c.scale.setScalar(Math.max(0.001, sc * (0.15 + k * 1.3)));
        mats[i].opacity = alive && age < dur + period ? (1 - k) * 0.9 : 0;
      });
      if (age > dur + period) this.remove(it);
    };
  }
}
