import * as THREE from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type JobMessage = { id: number; recipe: { kind: string } };

class TestWorker {
  static instances: TestWorker[] = [];
  onmessage: ((event: { data: { id: number; ok: boolean; model: object } }) => void) | null = null;
  onerror: ((event: { preventDefault(): void; message: string }) => void) | null = null;
  onmessageerror: (() => void) | null = null;
  messages: JobMessage[] = [];
  terminated = false;

  constructor() { TestWorker.instances.push(this); }
  postMessage(message: JobMessage): void { this.messages.push(message); }
  terminate(): void { this.terminated = true; }
  complete(): void {
    const job = this.messages.shift();
    if (!job) throw new Error('no worker job to complete');
    this.onmessage?.({ data: { id: job.id, ok: true, model: {} } });
  }
}

describe('model worker pool', () => {
  beforeEach(() => {
    TestWorker.instances = [];
    vi.resetModules();
    vi.stubGlobal('navigator', { hardwareConcurrency: 2 });
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.doMock('../../src/client/models/pack.ts', () => ({ unpackModel: () => new THREE.Group(), forgetGeometry: () => {} }));
    vi.doMock('../../src/client/models/kit.ts', () => ({
      whenModelReady: async () => {},
      buildFresh: () => new THREE.Group(),
    }));
    vi.doMock('../../src/client/models/heroes/index.ts', () => ({
      parseHero: (ref: unknown) => typeof ref === 'string' && ref.includes('/')
        ? { pack: ref.split('/')[0], name: ref.split('/')[1] } : null,
      loadHeroesFor: async () => {},
      whenHeroReady: async () => {},
      heroBuilder: () => undefined,
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.doUnmock('../../src/client/models/pack.ts');
    vi.doUnmock('../../src/client/models/kit.ts');
    vi.doUnmock('../../src/client/models/heroes/index.ts');
  });

  it('falls back to the main thread if creating the worker pool fails partway through', async () => {
    vi.stubGlobal('navigator', { hardwareConcurrency: 3 });
    class PartiallyBlockedWorker extends TestWorker {
      constructor() {
        if (TestWorker.instances.length) throw new Error('workers blocked');
        super();
      }
    }
    vi.stubGlobal('Worker', PartiallyBlockedWorker);
    const library = await import('../../src/client/models/library.ts');

    expect(() => library.warmHeroes(['people-a/example'])).not.toThrow();
    expect(TestWorker.instances[0].terminated).toBe(true);
    await expect(library.prototype({ kind: 'hut' })).resolves.toBeInstanceOf(THREE.Group);
  });

  it('falls back for every active and queued job if a worker crashes', async () => {
    vi.stubGlobal('navigator', { hardwareConcurrency: 3 });
    vi.stubGlobal('Worker', TestWorker);
    const library = await import('../../src/client/models/library.ts');
    const jobs = ['hut', 'palace', 'army'].map(kind => library.prototype({ kind }));
    TestWorker.instances[0].onerror?.({ preventDefault() {}, message: 'worker crashed' });

    // A stranded job never settles, so the test's own timeout catches it; no wall-clock race needed.
    const result = await Promise.all(jobs);
    expect(result).toHaveLength(3);
    expect(TestWorker.instances.every(worker => worker.terminated)).toBe(true);
  });

  it('does not strand later jobs if posting to a worker throws', async () => {
    class PostBlockedWorker extends TestWorker {
      override postMessage(): void { throw new Error('posting blocked'); }
    }
    vi.stubGlobal('Worker', PostBlockedWorker);
    const library = await import('../../src/client/models/library.ts');
    const result = await Promise.all([library.prototype({ kind: 'hut' }), library.prototype({ kind: 'palace' })]);
    expect(result).toHaveLength(2);
    expect(TestWorker.instances[0].terminated).toBe(true);
  });

  it('falls back if a worker response cannot be decoded', async () => {
    vi.stubGlobal('Worker', TestWorker);
    const library = await import('../../src/client/models/library.ts');
    const job = library.prototype({ kind: 'hut' });
    TestWorker.instances[0].onmessageerror?.();
    await expect(job).resolves.toBeInstanceOf(THREE.Group);
    expect(TestWorker.instances[0].terminated).toBe(true);
  });

  it('warms each requested hero pack only once', async () => {
    vi.stubGlobal('Worker', TestWorker);
    const library = await import('../../src/client/models/library.ts');
    library.warmHeroes(['people-a/one', 'people-a/two', 'places/three']);
    library.warmHeroes(['people-a/four']);
    expect(TestWorker.instances[0].messages).toEqual([{ warm: ['people-a/one', 'places/three'] }]);
  });

  it('keeps a replacement request deduplicated after cancelling the old queued request', async () => {
    vi.stubGlobal('Worker', TestWorker);
    const library = await import('../../src/client/models/library.ts');
    const busy = library.prototype({ kind: 'hut' });
    const cancelled = library.prototype({ kind: 'palace' }, { tag: 'era:old' }).catch(err => err);
    library.cancelByTag('era:old');
    const replacement = library.prototype({ kind: 'palace' }, { tag: 'era:new' });
    await cancelled;
    expect(library.prototype({ kind: 'palace' })).toBe(replacement);

    TestWorker.instances[0].complete();
    TestWorker.instances[0].complete();
    await Promise.all([busy, replacement]);
  });

  it('does not cancel an untagged request that joined a queued era job', async () => {
    vi.stubGlobal('Worker', TestWorker);
    const library = await import('../../src/client/models/library.ts');
    const busy = library.prototype({ kind: 'hut' });
    const era = library.prototype({ kind: 'flag', color: '#c00' }, { priority: 85, tag: 'era:qin' }).catch(err => err);
    const card = library.prototype({ kind: 'flag', color: '#c00' }, true);
    library.cancelByTag('era:');
    library.cancelByTag('prefetch:');
    TestWorker.instances[0].complete();
    TestWorker.instances[0].complete();
    await expect(card).resolves.toBeInstanceOf(THREE.Group);
    await busy;
    expect(await era).toBeInstanceOf(THREE.Group);
  });

  it('keeps a job another era still wants and cancels it once nobody does', async () => {
    vi.stubGlobal('Worker', TestWorker);
    const library = await import('../../src/client/models/library.ts');
    const busy = library.prototype({ kind: 'hut' });
    const old = library.prototype({ kind: 'tree' }, { tag: 'era:qin' }).catch(err => err);
    const prefetched = library.prototype({ kind: 'tree' }, { priority: 10, tag: 'prefetch:whan' }).catch(err => err);
    library.cancelByTag('era:', 'era:whan');
    expect(TestWorker.instances[0].messages).toHaveLength(1);
    library.cancelByTag('prefetch:');
    expect((await old as Error).message).toBe('cancelled');
    expect((await prefetched as Error).message).toBe('cancelled');
    TestWorker.instances[0].complete();
    await busy;
    expect(TestWorker.instances[0].messages).toHaveLength(0);
  });

  it('evicting a prototype disposes only what no cached prototype still uses', async () => {
    const shared = new THREE.MeshStandardMaterial();
    const box = new THREE.BoxGeometry();
    const own: THREE.BufferGeometry[] = [];
    vi.doMock('../../src/client/models/kit.ts', () => ({
      whenModelReady: async () => {},
      buildFresh: () => {
        const g = new THREE.Group();
        const geo = new THREE.BufferGeometry();
        own.push(geo);
        g.add(new THREE.Mesh(geo, shared), new THREE.Mesh(box, shared));
        return g;
      },
    }));
    const library = await import('../../src/client/models/library.ts');
    const disposedMat = vi.fn(), disposedBox = vi.fn();
    shared.addEventListener('dispose', disposedMat);
    box.addEventListener('dispose', disposedBox);
    const recipes = Array.from({ length: 100 }, (_, i) => ({ kind: 'hut', color: `#${(i + 16).toString(16)}0000` }));
    for (const r of recipes) await library.prototype(r);
    const disposedOwn = own.map(g => { const f = vi.fn(); g.addEventListener('dispose', f); return f; });
    library.prunePrototypes(recipes.slice(0, 2));
    expect(recipes.filter(r => library.ready(r))).toHaveLength(96);
    expect(library.ready(recipes[0]) && library.ready(recipes[1])).toBe(true);
    expect(disposedOwn.filter(f => f.mock.calls.length)).toHaveLength(4);
    expect(disposedOwn[0]).not.toHaveBeenCalled();
    expect(disposedMat).not.toHaveBeenCalled();
    expect(disposedBox).not.toHaveBeenCalled();
  });

  it('never evicts a prototype whose instance is still standing in a watched scene', async () => {
    const own: THREE.BufferGeometry[] = [];
    vi.doMock('../../src/client/models/kit.ts', () => ({
      whenModelReady: async () => {},
      buildFresh: () => {
        const g = new THREE.Group(), geo = new THREE.BufferGeometry();
        own.push(geo);
        g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial()));
        return g;
      },
    }));
    const library = await import('../../src/client/models/library.ts');
    const scene = new THREE.Scene();
    library.watchScene(scene);
    const recipes = Array.from({ length: 100 }, (_, i) => ({ kind: 'hut', color: `#${(i + 16).toString(16)}0000` }));
    // the oldest (coldest) model is on the map, e.g. a story's banner, and stays there through an era switch
    const standing = await library.instance(recipes[0]);
    scene.add(standing);
    for (const r of recipes.slice(1)) await library.prototype(r);
    const disposed = vi.fn();
    own[0].addEventListener('dispose', disposed);
    library.prunePrototypes([]);
    expect(disposed).not.toHaveBeenCalled();
    expect(library.ready(recipes[0])).toBe(true);
    expect(recipes.filter(r => library.ready(r))).toHaveLength(96);
    // once it leaves the map it is evictable again
    standing.removeFromParent();
    await library.prototype({ kind: 'hut', color: '#ffffff' });
    library.prunePrototypes([]);
    expect(library.ready(recipes[0])).toBe(false);
    expect(disposed).toHaveBeenCalled();
  });
});

describe('hero pack loading', () => {
  it('does not retain a rejected load forever', async () => {
    vi.resetModules();
    const { loadPack } = await import('../../src/client/models/heroes/index.ts');
    const first = loadPack('__missing_pack__');
    await expect(first).rejects.toThrow();
    const retry = loadPack('__missing_pack__');
    expect(retry).not.toBe(first);
    await expect(retry).rejects.toThrow();
  });
});
