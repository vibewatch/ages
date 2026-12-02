import * as THREE from 'three';
import type { View } from './view.ts';
import { declutter, type LayoutItem } from './layout.ts';

/**
 * HTML label overlay: world-anchored labels positioned each frame, hidden when off-screen, outside their zoom range
 * or overlapping a higher-priority label. Elements are plain DOM, so text stays crisp and accessible, and clicks work.
 */
export interface Label {
  el: HTMLElement;
  pos: THREE.Vector3;
  /** higher wins collisions */
  prio: number;
  /** visible only while the camera distance is in [minD, maxD] */
  minD?: number;
  maxD?: number;
  /** never hidden by collisions (e.g. the selected event) */
  pinned?: boolean;
  primary?: boolean;
  /** label sits above the point (pins) rather than centred on it */
  anchor?: 'center' | 'above' | 'beside';
  group: string;
  w?: number;
  h?: number;
  markerX?: number;
  shown?: boolean;
  /** hidden regardless of zoom (e.g. a place that does not exist in the current year) */
  off?: boolean;
  owner?: string;
  /** Shared layout entry of the model this label belongs to, when it is in model form. */
  model?: LayoutItem;
  /** Transparent, keyboard-accessible model target; it uses the model's projected bounds. */
  modelHit?: boolean;
  screen?: { x: number; y: number };
  tx?: number;
  ty?: number;
  tw?: number;
  th?: number;
  px?: number;
  py?: number;
  pz?: number;
  camEpoch?: number;
  posX?: number;
  posY?: number;
  posZ?: number;
}

export class Labels {
  readonly root: HTMLElement;
  private items: Label[] = [];
  private tmp = new THREE.Vector3();
  private hidden = new Set<string>();
  private lz = 1;
  dirtySize = true;
  dirty = true;

  private view: View;
  constructor(view: View, host: HTMLElement) {
    this.view = view;
    this.root = document.createElement('div');
    this.root.className = 'labels';
    host.append(this.root);
    window.addEventListener('resize', () => { this.dirtySize = true; this.dirty = true; });
  }

  add(l: Label): Label {
    l.w = undefined;
    this.items.push(l);
    this.root.append(l.el);
    l.el.style.visibility = 'hidden';
    this.dirty = true;
    return l;
  }

  remove(l: Label): void {
    const i = this.items.indexOf(l);
    if (i >= 0) {
      this.items.splice(i, 1);
      this.dirty = true;
    }
    l.el.remove();
  }

  clear(group: string): void {
    for (const l of this.items.filter(x => x.group === group)) this.remove(l);
  }

  private masked = new Set<string>();
  /** Hides these groups over whatever their own visibility is (a map-reading question hides the names); [] lifts it. */
  mask(groups: string[]): void {
    this.masked = new Set(groups);
    this.dirty = true;
  }

  setGroupVisible(group: string, on: boolean): void {
    const wasHidden = this.hidden.has(group);
    if (on) this.hidden.delete(group); else this.hidden.add(group);
    if (wasHidden === on) this.dirty = true;
  }

  /** Call after label text changes (sizes are cached). */
  remeasure(l?: Label): void {
    if (l) l.w = undefined;
    else this.dirtySize = true;
    this.dirty = true;
  }

  layout(models: LayoutItem[] = []): void {
    this.dirty = false;
    const v = this.view;
    const W = v.canvas.clientWidth, H = v.canvas.clientHeight;
    const dist = v.camera.position.distanceTo(v.controls.target);
    // map text grows a little as the camera closes in (×0.9 far out … ×1.3 up close), in steps so sizes rarely re-measure
    const lz = Math.round(Math.min(1.3, Math.max(0.9, (24 / dist) ** 0.18)) * 20) / 20;
    if (lz !== this.lz) {
      this.lz = lz;
      this.root.style.setProperty('--lz', String(lz));
      this.dirtySize = true;
    }
    if (this.dirtySize) {
      for (const l of this.items) l.w = undefined;
      this.dirtySize = false;
    }
    const candidates = new Map<Label, LayoutItem>();
    const epoch = v.camEpoch;
    for (const l of this.items) {
      let show = !l.off && !this.hidden.has(l.group) && !this.masked.has(l.group) && (!!l.model || !!l.pinned || (dist >= (l.minD ?? 0) && dist <= (l.maxD ?? Infinity)));
      let x = 0, y = 0;
      if (show && !(l.modelHit && l.model)) {
        if (l.camEpoch !== epoch || l.posX !== l.pos.x || l.posY !== l.pos.y || l.posZ !== l.pos.z) {
          const p = v.project(l.pos, this.tmp);
          l.px = p.x; l.py = p.y; l.pz = p.z;
          l.camEpoch = epoch;
          l.posX = l.pos.x; l.posY = l.pos.y; l.posZ = l.pos.z;
        }
        x = l.screen?.x ?? l.px!; y = l.screen?.y ?? l.py!;
        const pz = l.pz!;
        if (pz < -1 || pz > 1 || x < -40 || y < -40 || x > W + 40 || y > H + 40) show = false;
      }
      if (show && !(l.modelHit && l.model) && l.w === undefined) {
        l.w = l.el.offsetWidth; l.h = l.el.offsetHeight;
        const marker = l.el.querySelector<HTMLElement>('.b');
        l.markerX = marker ? marker.offsetLeft + marker.offsetWidth / 2 : l.w / 2;
      }
      const w = l.w ?? 0, h = l.h ?? 0;
      const rw = l.group === 'places' && l.anchor === 'beside' ? Math.max(w, Math.round(56 * this.lz)) : w;
      const left = x - (l.anchor === 'beside' ? l.markerX ?? w / 2 : w / 2), top = l.anchor === 'above' ? y - h : y - h / 2;
      if (show) {
        const bounds = l.modelHit && l.model ? l.model.bounds : { left, top, right: left + rw, bottom: top + h };
        candidates.set(l, { bounds, prio: l.prio, pinned: l.pinned, primary: l.primary, owner: l.owner, model: l.model, passive: l.modelHit });
      }
    }
    declutter(models, [...candidates.values()]);
    for (const l of this.items) {
      const item = candidates.get(l);
      const show = !!item?.shown;
      if (show) {
        const b = item!.bounds;
        const lx = Math.round(b.left * 10) / 10, ly = Math.round(b.top * 10) / 10;
        if (l.tx !== lx || l.ty !== ly) {
          l.tx = lx; l.ty = ly;
          l.el.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
        }
        if (l.modelHit) {
          const lw = b.right - b.left, lh = b.bottom - b.top;
          if (l.tw !== lw || l.th !== lh) {
            l.tw = lw; l.th = lh;
            l.el.style.width = `${lw}px`;
            l.el.style.height = `${lh}px`;
          }
        }
      }
      if (show !== l.shown) {
        l.shown = show;
        l.el.style.visibility = show ? 'visible' : 'hidden';
        l.el.classList.toggle('on', show);
      }
    }
  }
}
