import * as THREE from 'three';
import type { ModelRecipe } from '../../shared/data/types.ts';
import { outdoorEnvironment } from '../models/environment.ts';
import { instance, watchScene } from '../models/library.ts';

/**
 * The turntable at the top of the info panel: the subject's 3D model (landmark, figure, army …) on its own base,
 * slowly turning; drag to spin it. One small renderer, shared by every card and only running while visible.
 */
/** Idle turntable speed (rad/s). */
const SPIN = 0.3;
/** Intro: the camera glides in from INTRO_FAR × the resting distance and INTRO_RISE rad higher while the model turns INTRO_YAW into place. */
const INTRO_MS = 750, INTRO_FAR = 1.25, INTRO_RISE = 0.16, INTRO_YAW = 0.45;

export class Preview {
  readonly canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(28, 2, 0.05, 100);
  private turn = new THREE.Group();
  private model: THREE.Object3D | null = null;
  private key = '';
  private req = 0;
  private spin = SPIN;
  private angle = -0.5;
  /** Final framing (orbit distance, elevation, look-at height) and the intro start time (−1: on the next frame, Infinity: done). */
  private pose = { d: 4, e: 0.3, y: 0.5 };
  private introAt = Infinity;
  private last = 0;
  private dirty = true;
  private inView = true;
  private _active = false;
  get active(): boolean { return this._active; }
  set active(on: boolean) {
    if (on === this._active) return;
    this._active = on;
    if (on) {
      this.dirty = true;
      this.last = 0;
      this.renderer?.setAnimationLoop(t => this.frame(t));
    } else {
      this.renderer?.setAnimationLoop(null);
    }
  }

  private sizeVec = new THREE.Vector2();

  constructor(private still: boolean) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'pv-gl';
    this.scene.matrixAutoUpdate = false;
    this.turn.matrixAutoUpdate = false;
    this.scene.add(this.turn);
    watchScene(this.scene);
    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(entries => {
        const vis = entries[0]?.isIntersecting ?? true;
        if (vis !== this.inView) {
          this.inView = vis;
          if (vis) this.dirty = true;
        }
      }).observe(this.canvas);
    }
    // pocket-planet's 3-point studio rig: warm key (casts the shadow), cool fill, golden rim, dim sky/ground bounce
    const key = new THREE.DirectionalLight('#fffbeb', 3.0);
    key.position.set(2.8, 4.2, 3.4);
    key.castShadow = !still;
    key.shadow.mapSize.set(512, 512);
    const c = key.shadow.camera;
    c.left = c.bottom = -2.2; c.right = c.top = 2.2; c.near = 1; c.far = 12;
    key.shadow.normalBias = 0.01;
    key.shadow.intensity = 0.8;
    const fill = new THREE.DirectionalLight('#c7d2fe', 0.9);
    fill.position.set(-3.2, 1.8, -2.0);
    const rim = new THREE.DirectionalLight('#fde68a', 0.9);
    rim.position.set(0.5, 2.5, -3.5);
    const hemi = new THREE.HemisphereLight('#e0f2fe', '#2a2219', 0.35);
    this.scene.add(key, fill, rim, hemi);
    // models bring their own base; an invisible floor only catches a soft contact shadow
    const floor = new THREE.Mesh(new THREE.CircleGeometry(2.4, 48).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.18 }));
    floor.receiveShadow = !still;
    this.scene.add(floor);
    for (const o of [key, fill, rim, hemi, floor]) { o.updateMatrix(); o.matrixAutoUpdate = false; }
    this.bindDrag();
  }

  private ensure(): THREE.WebGLRenderer | null {
    if (this.renderer) return this.renderer;
    try {
      const r = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: !this.still, alpha: true, powerPreference: this.still ? 'low-power' : 'default' });
      r.setPixelRatio(this.still ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      r.debug.checkShaderErrors = import.meta.env.DEV;
      r.outputColorSpace = THREE.SRGBColorSpace;
      r.toneMapping = THREE.NeutralToneMapping;
      r.toneMappingExposure = 0.95;
      r.shadowMap.enabled = !this.still;
      r.shadowMap.type = THREE.PCFShadowMap;
      r.shadowMap.autoUpdate = false;
      this.scene.environment = outdoorEnvironment(r);
      this.scene.environmentIntensity = 0.55;
      this.renderer = r;
      if (this._active) r.setAnimationLoop(t => this.frame(t));
    } catch { this.renderer = null; }
    return this.renderer;
  }

  /** Takes a model off the stand, freeing the geometry copies made for it (the shared library keeps its own). */
  private drop(m: THREE.Object3D): void {
    this.turn.remove(m);
    m.traverse(o => { const g = (o as THREE.Mesh).geometry; if (g?.userData.ownClone) g.dispose(); });
  }

  /** Shows a model (built off-thread through the shared library). */
  async show(recipe: ModelRecipe | null): Promise<void> {
    const key = recipe ? JSON.stringify(recipe) : '';
    if (key === this.key) return;
    this.key = key;
    const id = ++this.req;
    if (this.model) { this.drop(this.model); this.model = null; }
    this.canvas.parentElement?.classList.add('pv-loading');
    this.dirty = true;
    // nothing to show, or it failed (e.g. offline): drop the spinner, and forget the key so reopening retries
    const fail = () => { if (id !== this.req) return; this.canvas.parentElement?.classList.remove('pv-loading'); this.key = ''; };
    if (!recipe || !this.ensure()) return fail();
    let g: THREE.Group;
    try { g = await instance(recipe, true); } catch { return fail(); }
    if (id !== this.req) return;
    g.traverse(o => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const near = mesh.geometry.userData.near as [number, number] | undefined;
      if (near && mesh.geometry.userData.lod) {
        mesh.geometry = mesh.geometry.clone();
        mesh.geometry.userData.ownClone = true;
        mesh.geometry.setDrawRange(near[0], near[1]);
      }
    });
    // frame the model tightly inside the compact hero strip so there is minimal dead space around it
    const box = new THREE.Box3().setFromObject(g);
    const size = box.getSize(new THREE.Vector3());
    const k = 2.0 / Math.max(size.x, size.z, size.y * 0.85, 0.01);
    g.scale.multiplyScalar(k);
    g.position.set(-(box.min.x + box.max.x) / 2 * k, -box.min.y * k, -(box.min.z + box.max.z) / 2 * k);
    g.updateMatrix();
    g.matrixAutoUpdate = false;
    this.model = g;
    this.turn.add(g);
    const h = size.y * k, R = (Math.hypot(size.x, size.z) * k) / 2;
    // the model turns: fit the cylinder it sweeps (radius R, height h), seen from a little above, with the perspective
    // of the real camera — the near rim looks bigger — in the space under the strip's buttons
    const el = 0.25;
    const ch = this.canvas.clientHeight || 1, cw = this.canvas.clientWidth || ch * 2.3;
    const pad = this.padTop(), avail = Math.max(0.5, (ch - pad) / ch);
    const fits = (d: number, y: number): number => {
      const cam = new THREE.PerspectiveCamera(this.cam.fov, cw / ch, 0.01, 100);
      cam.position.set(0, y + d * Math.sin(el), d * Math.cos(el));
      cam.lookAt(0, y, 0);
      cam.updateMatrixWorld();
      let lo = Infinity, hi = -Infinity, side = 0;
      const v = new THREE.Vector3();
      for (let a = 0; a < 16; a++) for (const yy of [0, h]) {
        const t = (a / 16) * Math.PI * 2;
        v.set(Math.cos(t) * R, yy, Math.sin(t) * R).project(cam);
        lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); side = Math.max(side, Math.abs(v.x));
      }
      // vertical room: the view is offset under the buttons, so the picture must span at most 2·avail of NDC; a margin
      mid = (lo + hi) / 2;
      return Math.max((hi - lo) / (2 * avail * 0.9), side / 0.92);
    };
    let mid = 0;
    // step the distance out until it fits, then aim at the middle of the picture (and fit again)
    let ly = h * 0.45, d = 1.8;
    for (let pass = 0; pass < 3; pass++) {
      for (let it = 0; it < 40 && fits(d, ly) > 1; it++) d *= 1.08;
      fits(d, ly);
      ly += mid * d * Math.tan(THREE.MathUtils.degToRad(this.cam.fov * 0.5));
    }
    for (let it = 0; it < 40 && fits(d, ly) > 1; it++) d *= 1.08;
    const dv = d, dh = d;    this.pose = { d: Math.max(1.8, dv, dh), e: el, y: ly };
    this.angle = -0.5;
    this.introAt = this.still || matchMedia('(prefers-reduced-motion: reduce)').matches ? Infinity : -1;
    this.place(1);
    this.dirty = true;
    this.canvas.parentElement?.classList.remove('pv-loading');
  }

  /** Pixels covered by buttons at the top of the strip (CSS --pv-pad on the hero), 0 where they are hidden. */
  private padTop(): number {
    const el = this.canvas.parentElement;
    return el ? parseFloat(getComputedStyle(el).getPropertyValue('--pv-pad')) || 0 : 0;
  }

  /** Camera on its intro path: k = 0 far and a little higher, k = 1 the resting framing. */
  private place(k: number): void {
    const { d, e, y } = this.pose;
    const dist = d * (INTRO_FAR + (1 - INTRO_FAR) * k), el = e + INTRO_RISE * (1 - k);
    this.cam.position.set(0, y + dist * Math.sin(el), dist * Math.cos(el));
    this.cam.lookAt(0, y, 0);
  }

  private bindDrag(): void {
    let x0 = -1;
    this.canvas.addEventListener('pointerdown', e => { x0 = e.clientX; this.canvas.setPointerCapture(e.pointerId); this.spin = 0; });
    this.canvas.addEventListener('pointermove', e => {
      if (x0 < 0) return;
      this.angle += (e.clientX - x0) * 0.012;
      x0 = e.clientX;
      this.dirty = true;
    });
    const up = () => { x0 = -1; this.spin = SPIN; };
    this.canvas.addEventListener('pointerup', up);
    this.canvas.addEventListener('pointercancel', up);
  }

  private frame(now: number): void {
    const dt = Math.min(0.1, (now - (this.last || now)) / 1000);
    if (this.model && this.active && this.introAt < 0) this.introAt = now;
    const intro = this.introAt < Infinity;
    const spinning = !this.still && this.spin !== 0;
    // cap at ~24 fps outside the intro; idle (hidden card, scrolled off-screen, background tab, paused drag, low-end) costs nothing
    if (!this.active || !this.inView || !this.model || document.hidden || (!this.dirty && !intro && (!spinning || now - this.last < 40))) {
      if (!this.active) this.last = now;
      return;
    }
    this.last = now;
    if (spinning) this.angle += dt * this.spin;
    let yaw = 0;
    if (intro) {
      const t = Math.min(1, (now - this.introAt) / INTRO_MS), k = 1 - (1 - t) ** 3;
      this.place(k);
      yaw = -INTRO_YAW * (1 - k);
      if (t >= 1) this.introAt = Infinity;
    }
    const nextYaw = this.angle + yaw;
    if (this.turn.rotation.y !== nextYaw || this.dirty) {
      this.turn.rotation.y = nextYaw;
      this.turn.updateMatrix();
      if (!this.still && this.renderer) this.renderer.shadowMap.needsUpdate = true;
    }
    const r = this.renderer!;
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    const s = r.getSize(this.sizeVec);
    if (s.x !== w || s.y !== h) {
      r.setSize(w, h, false);
      this.cam.aspect = w / h;
      // the buttons over the strip's top: the picture sits in the space below them
      const pad = this.padTop();
      if (pad) this.cam.setViewOffset(w, h, 0, -pad / 2, w, h); else this.cam.clearViewOffset();
      this.cam.updateProjectionMatrix();
    }
    r.render(this.scene, this.cam);
    this.dirty = false;
  }
}
