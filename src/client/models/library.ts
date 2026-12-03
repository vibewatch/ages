import * as THREE from 'three';
import type { ModelRecipe } from '../../shared/data/types.ts';
import { loadHeroesFor, parseHero } from './heroes/index.ts';
import { forgetGeometry, unpackModel, type PackedModel } from './pack.ts';

/**
 * Main-thread model library: models are built in a small Web Worker pool and cached as prototypes; `instance()`
 * returns cheap clones (geometry and materials are shared). Without workers the builder code is imported lazily and
 * runs on the main thread.
 *
 * Supports dynasty-by-dynasty priority scheduling, queue cancellation when switching eras, idle next-era prefetching,
 * and bounded LRU prototype eviction that spares prototypes still standing in a watched scene (`watchScene`).
 */
const MAX_PROTOS = 96;
const protos = new Map<string, THREE.Group>();
const waits = new Map<string, Promise<THREE.Group>>();
export const keyOf = (r: ModelRecipe) => JSON.stringify(r);

export interface BuildOpts {
  /** Higher builds first (e.g. 100 = capital/card, 85 = era level-1, 60 = level-2, 40 = level-3, 10 = prefetch). */
  priority?: number;
  /** Group tag (e.g. `era:qin`, `prefetch:whan`) so unstarted jobs from a superseded dynasty can be cancelled. */
  tag?: string;
}

interface Job {
  id: number;
  key: string;
  recipe: ModelRecipe;
  priority: number;
  /**
   * Who is still waiting: one tag per tagged requester, '' for any untagged one. Cancelling drops matching tags and
   * only cancels the job once nobody is left, so a card or battle request sharing a recipe with an era's queued
   * scenery is not cancelled along with that era.
   */
  tags: Set<string>;
  resolve: (g: THREE.Group) => void;
  reject: (e: Error) => void;
}
interface Slot { w: Worker; busy: Job | null }
const queue: Job[] = [];
let slots: Slot[] | null = null;
let nextId = 1;
let broken = typeof Worker === 'undefined';

function normOpts(opts?: boolean | BuildOpts): { priority: number; tag: string } {
  if (typeof opts === 'boolean') return { priority: opts ? 90 : 20, tag: '' };
  return { priority: opts?.priority ?? 50, tag: opts?.tag ?? '' };
}

function touchProto(key: string, g: THREE.Group): void {
  protos.delete(key);
  protos.set(key, g);
}

/**
 * How many cached prototypes use each geometry / material. Unpacked models share materials (one baked material
 * serves nearly every model) and primitive geometries, so evicting a prototype may only dispose what no other
 * prototype still uses.
 */
const holders = new Map<THREE.BufferGeometry | THREE.Material, number>();
function resourcesOf(g: THREE.Object3D): Set<THREE.BufferGeometry | THREE.Material> {
  const out = new Set<THREE.BufferGeometry | THREE.Material>();
  g.traverse(o => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    if (m.geometry) out.add(m.geometry);
    for (const x of Array.isArray(m.material) ? m.material : [m.material]) if (x) out.add(x);
  });
  return out;
}
function hold(g: THREE.Group): void {
  for (const r of resourcesOf(g)) holders.set(r, (holders.get(r) ?? 0) + 1);
}
function release(g: THREE.Group): void {
  for (const r of resourcesOf(g)) {
    const n = (holders.get(r) ?? 1) - 1;
    if (n > 0) { holders.set(r, n); continue; }
    holders.delete(r);
    r.dispose();
    if ((r as THREE.BufferGeometry).isBufferGeometry) forgetGeometry(r as THREE.BufferGeometry);
  }
}
function cacheProto(key: string, g: THREE.Group): void {
  const old = protos.get(key);
  if (old !== g) {
    hold(g);
    if (old) release(old);
  }
  touchProto(key, g);
}

function enqueue(job: Job): void {
  // Insert in descending priority order, preserving FIFO within the same priority
  let idx = queue.findIndex(j => j.priority < job.priority);
  if (idx < 0) idx = queue.length;
  queue.splice(idx, 0, job);
}

function disableWorkers(reason: unknown): void {
  if (broken) return;
  broken = true;
  console.warn('Model workers unavailable; building models on the main thread.', reason);
  const jobs = queue.splice(0);
  for (const slot of slots ?? []) {
    if (slot.busy) jobs.push(slot.busy);
    slot.busy = null;
    slot.w.terminate();
  }
  slots = [];
  for (const job of jobs) job.reject(new Error('worker failed', { cause: reason }));
}

function pool(): Slot[] {
  if (slots) return slots;
  if (broken) return [];
  const n = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1));
  slots = [];
  try {
    for (let i = 0; i < n; i++) {
      const slot: Slot = { w: new Worker(new URL('./build.worker.ts', import.meta.url), { type: 'module' }), busy: null };
      slot.w.onmessage = (e: MessageEvent<{ id: number; ok: boolean; model?: PackedModel; err?: string }>) => {
        const job = slot.busy;
        if (!job || job.id !== e.data.id) return;
        slot.busy = null;
        if (e.data.ok) { try { job.resolve(unpackModel(e.data.model!)); } catch (err) { job.reject(err as Error); } } else job.reject(new Error(e.data.err));
        pump();
      };
      slot.w.onerror = ev => {
        ev.preventDefault();
        disableWorkers(new Error(ev.message || 'model worker crashed'));
      };
      slot.w.onmessageerror = () => disableWorkers(new Error('model worker message could not be decoded'));
      slots.push(slot);
    }
  } catch (err) {
    disableWorkers(err);
  }
  return slots;
}
function pump() {
  for (const s of pool()) {
    if (s.busy || !queue.length) continue;
    s.busy = queue.shift()!;
    try { s.w.postMessage({ id: s.busy.id, recipe: s.busy.recipe }); } catch (err) { disableWorkers(err); break; }
  }
}
const viaWorker = (key: string, recipe: ModelRecipe, priority: number, tag: string) => new Promise<THREE.Group>((resolve, reject) => {
  enqueue({ id: nextId++, key, recipe, priority, tags: new Set([tag]), resolve, reject });
  pump();
});
const onMain = async (recipe: ModelRecipe) => { const k = await import('./kit.ts'); await k.whenModelReady(recipe); return k.buildFresh(recipe); };

/** Resolves with the cached prototype of a recipe, building it first if needed. */
export function prototype(recipe: ModelRecipe, opts: boolean | BuildOpts = false): Promise<THREE.Group> {
  const key = keyOf(recipe);
  const have = protos.get(key);
  if (have) {
    touchProto(key, have);
    return Promise.resolve(have);
  }
  const { priority, tag } = normOpts(opts);
  const existingJob = queue.find(j => j.key === key);
  if (existingJob) {
    existingJob.tags.add(tag);
    if (priority > existingJob.priority) {
      queue.splice(queue.indexOf(existingJob), 1);
      existingJob.priority = priority;
      enqueue(existingJob);
    }
  }
  let p = waits.get(key);
  if (!p) {
    p = (broken ? Promise.reject(new Error('no workers')) : viaWorker(key, recipe, priority, tag))
      .catch(err => {
        if ((err as Error)?.message === 'cancelled') throw err;
        if (!broken) console.warn('Model worker build failed; building on the main thread.', err);
        return onMain(recipe);
      })
      .then(g => { cacheProto(key, g); if (waits.get(key) === p) waits.delete(key); return g; })
      .catch(err => { if (waits.get(key) === p) waits.delete(key); throw err; });
    waits.set(key, p);
  }
  return p;
}

/** A fresh instance of a recipe's model (shares GPU buffers with the prototype). */
export async function instance(recipe: ModelRecipe, opts: boolean | BuildOpts = false): Promise<THREE.Group> {
  const g = (await prototype(recipe, opts)).clone(true);
  return g;
}

/**
 * Cancels all unstarted worker jobs whose tag starts with `prefix` (except `keepTag` when provided) so the worker pool
 * immediately focuses on the newly active dynasty without dropping its own queued capital or upgraded jobs. A job some
 * other requester (untagged, or under another tag) still waits for keeps running for that requester.
 */
export function cancelByTag(prefix: string, keepTag?: string): void {
  for (let i = queue.length - 1; i >= 0; i--) {
    const tags = queue[i].tags;
    for (const t of tags) if (t && t.startsWith(prefix) && t !== keepTag) tags.delete(t);
    if (!tags.size) {
      const [job] = queue.splice(i, 1);
      waits.delete(job.key);
      job.reject(new Error('cancelled'));
    }
  }
}

/** Scenes whose standing models pin their prototypes (the map, the card's turntable). */
const watched = new Set<THREE.Object3D>();
/**
 * Registers a scene: a prototype with an instance standing in it is not evicted, since evicting it disposes buffers
 * the instance still draws with — the renderer then uploads them again and nothing ever frees that copy.
 */
export function watchScene(root: THREE.Object3D): void { watched.add(root); }

/**
 * Evicts cold prototypes beyond `MAX_PROTOS` while preserving any recipe in `keep` (the active and adjacent dynasties)
 * and any whose own resources a model in a watched scene still uses (a story's banner across an era switch).
 */
export function prunePrototypes(keep: Iterable<ModelRecipe> = []): void {
  if (protos.size <= MAX_PROTOS) return;
  const protectedKeys = new Set<string>();
  for (const r of keep) protectedKeys.add(keyOf(r));
  const live = new Set<THREE.BufferGeometry | THREE.Material>();
  for (const root of watched) for (const r of resourcesOf(root)) live.add(r);
  // only what eviction would dispose matters: resources other cached prototypes hold stay anyway
  const standing = (g: THREE.Group) => [...resourcesOf(g)].some(r => (holders.get(r) ?? 1) <= 1 && live.has(r));
  for (const [k, g] of protos) {
    if (protos.size <= MAX_PROTOS) break;
    if (protectedKeys.has(k) || standing(g)) continue;
    protos.delete(k);
    release(g);
  }
}

const warmed = new Set<string>();
/**
 * Fetches the hero packs these refs need where the models get built: in every worker (each has its own copy), or on
 * the main thread only when there are no workers.
 */
export function warmHeroes(refs: Iterable<unknown>): void {
  const fresh: string[] = [];
  for (const ref of refs) {
    if (typeof ref !== 'string') continue;
    const hero = parseHero(ref);
    if (!hero || warmed.has(hero.pack)) continue;
    warmed.add(hero.pack);
    fresh.push(ref);
  }
  if (!fresh.length) return;
  if (broken) { void loadHeroesFor(fresh); return; }
  const workers = pool();
  if (broken) { void loadHeroesFor(fresh); return; }
  for (const s of workers) {
    try { s.w.postMessage({ warm: fresh }); } catch (err) { disableWorkers(err); void loadHeroesFor(fresh); break; }
  }
}

/**
 * Low-priority background pre-warmer for an upcoming dynasty: fetches its lazy hero chunks first, then queues its
 * primary models at lowest priority only if not already cached.
 */
export async function prefetchEraModels(recipes: ModelRecipe[], eraId: string): Promise<void> {
  const tag = `prefetch:${eraId}`;
  warmHeroes(recipes.map(r => r.hero));
  for (const r of recipes) {
    if (ready(r)) continue;
    try {
      await prototype(r, { priority: 10, tag });
    } catch {
      return;
    }
  }
}

export const ready = (recipe: ModelRecipe): boolean => protos.has(keyOf(recipe));
