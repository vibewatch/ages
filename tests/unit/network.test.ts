import { afterEach, describe, expect, it, vi } from 'vitest';
import { backoff, httpError, retrying, transient } from '../../src/client/lib/retry.ts';
import { fetchArticle } from '../../src/client/lib/wikipedia.ts';
import { ShapeStore } from '../../src/client/scene/shapes.ts';
import type { Snapshot } from '../../src/shared/data/types.ts';

/** Flaky networks (round 129): bounded retries, and nothing retried that cannot get better by waiting. */
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('retry and backoff', () => {
  it('doubles the pause and caps it', () => {
    expect([1, 2, 3, 4, 5].map(n => backoff(n, 1000, 5000))).toEqual([1000, 2000, 4000, 5000, 5000]);
    expect(backoff(0)).toBe(1000);
  });

  it('retries only busy or failing servers', () => {
    expect(transient(httpError('x', 429))).toBe(true);
    expect(transient(httpError('x', 503))).toBe(true);
    expect(transient(httpError('x', 404))).toBe(false);
    // offline (fetch rejects with a TypeError) and timeouts are not retried
    expect(transient(new TypeError('Failed to fetch'))).toBe(false);
    expect(transient(new DOMException('timed out', 'TimeoutError'))).toBe(false);
    expect(transient(null)).toBe(false);
  });

  it('reads Retry-After in seconds and ignores dates or junk', () => {
    expect(httpError('x', 429, '3').retryAfter).toBe(3000);
    expect(httpError('x', 429, 'Wed, 21 Oct 2026 07:28:00 GMT').retryAfter).toBeUndefined();
    expect(httpError('x', 429, null).retryAfter).toBeUndefined();
  });

  it('stops after the given number of tries, with the pauses it was given', async () => {
    const waits: number[] = [];
    const sleep = async (ms: number) => { waits.push(ms); };
    let calls = 0;
    const fail = () => { calls++; return Promise.reject(httpError('x', 500)); };
    await expect(retrying(fail, { tries: 3, base: 100, sleep })).rejects.toMatchObject({ status: 500 });
    expect(calls).toBe(3);
    expect(waits).toEqual([100, 200]);
    // the server's own pause wins, but never beyond the cap
    waits.length = 0;
    calls = 0;
    const busy = () => { calls++; return calls < 2 ? Promise.reject(httpError('x', 429, '60')) : Promise.resolve('ok'); };
    await expect(retrying(busy, { tries: 2, cap: 4000, sleep })).resolves.toBe('ok');
    expect(waits).toEqual([4000]);
    // a failure that waiting cannot fix is thrown at once
    calls = 0;
    await expect(retrying(() => { calls++; return Promise.reject(new TypeError('offline')); }, { tries: 5, sleep })).rejects.toThrow('offline');
    expect(calls).toBe(1);
  });
});

describe('wikipedia under a flaky network', () => {
  const page = (title: string) => ({ query: { pages: [{ title, extract: `${title} text.` }] } });

  it('tries once more after a 429, and gives up after the second', async () => {
    vi.useFakeTimers();
    const statuses = [429, 200];
    const fetch = vi.fn(async (u: string) => {
      const s = statuses.shift() ?? 429;
      const title = new URL(u).searchParams.get('titles')!;
      return new Response(s === 200 ? JSON.stringify(page(title)) : '', { status: s });
    });
    vi.stubGlobal('fetch', fetch);
    const ok = fetchArticle({ en: 'Retry Once' }, 'en');
    await vi.advanceTimersByTimeAsync(2000);
    await expect(ok).resolves.toMatchObject({ title: 'Retry Once' });
    expect(fetch).toHaveBeenCalledTimes(2);

    fetch.mockClear();
    const busy = fetchArticle({ en: 'Always Busy' }, 'en');
    const seen = expect(busy).rejects.toMatchObject({ status: 429 });
    await vi.advanceTimersByTimeAsync(10_000);
    await seen;
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('does not retry offline, and a failure is not cached', async () => {
    let online = false;
    const fetch = vi.fn(async (u: string) => {
      if (!online) throw new TypeError('Failed to fetch');
      return new Response(JSON.stringify(page(new URL(u).searchParams.get('titles')!)));
    });
    vi.stubGlobal('fetch', fetch);
    await expect(fetchArticle({ en: 'Offline Then Back' }, 'en')).rejects.toThrow('Failed to fetch');
    expect(fetch).toHaveBeenCalledTimes(1);
    online = true;
    await expect(fetchArticle({ en: 'Offline Then Back' }, 'en')).resolves.toMatchObject({ title: 'Offline Then Back' });
  });
});

describe('territory chapters under a flaky network', () => {
  const empty = { rings: [], names: [], snaps: {}, provinces: [], lakes: [] };
  const chapter = { rings: [], names: [], snaps: { k1: { p: [], g: [], f: [] } }, provinces: [], lakes: [] };
  const snap = { id: 's1', year: 0, shapes: 'k1', regions: [] } as unknown as Snapshot;

  /** A store whose one chapter file ('a', holding shape key k1) answers by `ok(attempt)`. */
  async function setup(ok: (n: number) => boolean) {
    vi.useFakeTimers();
    let onlineHandler: (() => void) | null = null;
    vi.stubGlobal('addEventListener', (t: string, f: () => void) => { if (t === 'online') onlineHandler = f; });
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    let tries = 0;
    const fetch = vi.fn(async (u: string) => {
      if (u.endsWith('shapes.json')) return new Response(JSON.stringify(empty));
      if (u.endsWith('own/index.json')) return new Response(JSON.stringify({ files: { a: 'a.json' }, snaps: { k1: 'a' } }));
      if (u.endsWith('own/a.json')) {
        tries++;
        if (ok(tries)) return new Response(JSON.stringify(chapter));
        throw new TypeError('Failed to fetch');
      }
      return new Response('', { status: 404 });
    });
    vi.stubGlobal('fetch', fetch);
    const store = (await ShapeStore.load('/d/', 'k1'))!;
    const parts = vi.fn();
    store.onPart = parts;
    return { store, parts, tries: () => tries, online: () => onlineHandler!() };
  }

  it('retries the chapter the map waits for a few times, then waits for the network', async () => {
    const s = await setup(() => false);
    expect(s.store.hydrate(snap)).toBe(false);
    await vi.advanceTimersByTimeAsync(120_000);
    expect(s.tries()).toBe(4);
    // many repaints (a scrub) while it keeps failing do not refetch it each time
    for (let i = 0; i < 50; i++) s.store.hydrate(snap);
    await vi.advanceTimersByTimeAsync(1000);
    expect(s.tries()).toBeLessThanOrEqual(5);
    const before = s.tries();
    s.online();
    await vi.advanceTimersByTimeAsync(0);
    expect(s.tries()).toBe(before + 1);
  });

  it('repaints once a retry gets through', async () => {
    const s = await setup(n => n >= 3);
    expect(s.store.hydrate(snap)).toBe(false);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(s.tries()).toBe(3);
    expect(s.parts).toHaveBeenCalledTimes(1);
    expect(s.store.hydrate(snap)).toBe(true);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(s.tries()).toBe(3);
  });
});
