import { afterEach, describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import { readLink } from '../../src/client/lib/link.ts';
import { speak } from '../../src/client/lib/speech.ts';
import { Progress, load, save } from '../../src/client/lib/storage.ts';
import { articleUrl, parseExtract, thumbOf } from '../../src/client/lib/wikipedia.ts';
import { hashSubject, linkSubjects, linkYear } from '../../src/client/app/router.ts';
import { decodePlaylist } from '../../src/shared/lib/playlist.ts';
import { checksSig } from '../../src/shared/lib/checkid.ts';
import { LESSON } from '../../src/shared/data/lessons/index.ts';
import { bakeStaticMeshes } from '../../src/client/models/pp-kit.ts';
import { packModel, unpackModel } from '../../src/client/models/pack.ts';
import { animate, rig } from '../../src/client/scene/animate.ts';
import { deploy, shape } from '../../src/client/scene/formation.ts';
import { Geo } from '../../src/client/scene/geo.ts';
import { declutter, type LayoutItem } from '../../src/client/scene/layout.ts';
import { growthField } from '../../src/client/scene/morph.ts';
import { buildTerrain } from '../../src/client/scene/terrain.ts';
import { STAGES } from '../../src/shared/data/stage.ts';

describe('shared map layout', () => {
  const item = (owner: string, x: number, prio = 10): LayoutItem => ({
    owner, prio, bounds: { left: x, right: x + 30, top: 0, bottom: 30 },
  });

  it('protects model footprints from unrelated text but keeps an attached name and keyboard target', () => {
    const model = item('site', 0);
    const otherText = item('city', 10, 80);
    const name = { ...item('site', 5), model };
    const hit = { ...item('site', 0), model, passive: true };
    declutter([model], [otherText, name, hit]);
    expect([model.shown, otherText.shown, name.shown, hit.shown]).toEqual([true, false, true, true]);
  });

  it('removes a crowded lower-priority model and its attached labels, not just its name', () => {
    const main = item('capital', 0, 90), detail = item('food', 20);
    const name = { ...item('food', 60), model: detail };
    declutter([detail, main], [name]);
    expect([main.shown, detail.shown, name.shown]).toEqual([true, false, false]);
    detail.bounds.left = 40; detail.bounds.right = 70;
    declutter([detail, main], [name]);
    expect([detail.shown, name.shown]).toEqual([true, true]);
  });

  it('keeps selected models or compact markers ahead of higher-ranked content', () => {
    const main = item('capital', 0, 90), selected = { ...item('food', 20), pinned: true };
    declutter([main, selected], []);
    expect([main.shown, selected.shown]).toEqual([false, true]);
    const badge = { ...item('event', 0), pinned: true };
    declutter([main], [badge]);
    expect([main.shown, badge.shown]).toEqual([false, true]);
  });

  it('keeps the main territory readable unless the selected object needs that space', () => {
    const model = item('person', 0, 64), territory = { ...item('polity', 10, 40), primary: true };
    declutter([model], [territory]);
    expect([model.shown, territory.shown]).toEqual([false, true]);
    model.pinned = true;
    declutter([model], [territory]);
    expect([model.shown, territory.shown]).toEqual([true, false]);
  });
});

describe('wikipedia extract parsing', () => {
  it('splits lead and sections and drops reference-style sections with their subsections', () => {
    const text = [
      'Lead one.', '', 'Lead two.',
      '== History ==', 'Para A.',
      '=== Early ===', 'Para B.',
      '== Empty ==',
      '== References ==', 'Ref 1.',
      '=== Notes ===', 'Ref 2.',
      '== 参考文献 ==', '文献。',
      '== Legacy ==', 'Para C.',
    ].join('\n');
    const { lead, sections } = parseExtract(text);
    expect(lead).toEqual(['Lead one.', 'Lead two.']);
    expect(sections.map(s => [s.title, s.level, s.paras])).toEqual([
      ['History', 2, ['Para A.']],
      ['Early', 3, ['Para B.']],
      ['Legacy', 2, ['Para C.']],
    ]);
  });

  it('keeps a heading whose only content is in its subsections', () => {
    const { sections } = parseExtract('== Parent ==\n=== Child ===\nText.');
    expect(sections.map(s => s.title)).toEqual(['Parent', 'Child']);
  });

  it('builds article URLs with the simplified-Chinese variant', () => {
    expect(articleUrl('zh', '郑和下西洋')).toBe('https://zh.wikipedia.org/wiki/%E9%83%91%E5%92%8C%E4%B8%8B%E8%A5%BF%E6%B4%8B?variant=zh-cn');
    expect(articleUrl('en', 'Ming treasure voyages')).toBe('https://en.wikipedia.org/wiki/Ming_treasure_voyages');
  });
});

describe('deep links', () => {
  it('reads event, year, compare year and language and ignores invalid values', () => {
    expect(readLink('#e=zhenghe&lang=zh')).toEqual({ event: 'zhenghe', lang: 'zh' });
    expect(readLink('#y=-221&cmp=750&lang=en')).toEqual({ year: -221, compare: 750, lang: 'en' });
    expect(readLink('#y=12abc&cmp=bad&lang=fr')).toEqual({});
    expect(readLink('')).toEqual({});
    expect(readLink('#ep=qin-unify')).toEqual({ episode: 'qin-unify' });
  });

  it('reads places, people, trails and journeys, from the hash or the query string', () => {
    expect(readLink('#p=kaifeng&y=1100', '')).toEqual({ place: 'kaifeng', year: 1100 });
    expect(readLink('#person=sushi', '')).toEqual({ person: 'sushi' });
    expect(readLink('#e=pangeng&trail=capitals&ts=1&lang=zh', '')).toEqual({ event: 'pangeng', trail: 'capitals', trailStop: 1, lang: 'zh' });
    expect(readLink('', '?j=xuanzang&lang=en')).toEqual({ journey: 'xuanzang', lang: 'en' });
    expect(readLink('#e=chibi', '?year=208')).toEqual({ event: 'chibi', year: 208 });
  });

  it('lets a hash subject or year replace a different legacy query subject', () => {
    expect(readLink('#p=kaifeng&y=1100&lang=en', '?event=qin_unify&lang=zh')).toEqual({
      place: 'kaifeng', year: 1100, lang: 'en',
    });
    expect(readLink('#person=sushi', '?place=kaifeng&year=1100')).toEqual({ person: 'sushi', year: 1100 });
    expect(readLink('#era=tang&y=669&cmp=-221', '?event=qin_unify')).toEqual({ era: 'tang', year: 669, compare: -221 });
    expect(readLink('#y=1405', '?event=qin_unify')).toEqual({ year: 1405 });
    expect(readLink('#lang=en', '?event=qin_unify')).toEqual({ event: 'qin_unify', lang: 'en' });
  });

  it('ignores years outside the safe integer range', () => {
    expect(readLink(`#y=${'9'.repeat(400)}`, '')).toEqual({});
    expect(readLink('#y=9007199254740992', '')).toEqual({});
  });
});

describe('storage fallback', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reads in-memory values when localStorage is unavailable', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('storage blocked'); },
      setItem: () => { throw new Error('storage blocked'); },
    });
    save('blocked-storage-test', { count: 2 });
    expect(load('blocked-storage-test', { count: 0 })).toEqual({ count: 2 });
  });

  it('prefers an unsaved value when a full store still contains an older value', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => JSON.stringify('old'),
      setItem: () => { throw new Error('quota exceeded'); },
    });
    save('quota-storage-test', 'new');
    expect(load('quota-storage-test', 'default')).toBe('new');
  });

  it('reads changes from storage after a successful write', () => {
    const data = new Map<string, string>();
    let readable = true;
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => {
        if (!readable) throw new Error('storage blocked');
        return data.get(key) ?? null;
      },
      setItem: (key: string, value: string) => data.set(key, value),
    });
    save('shared-storage-test', 'first');
    data.set('ages:shared-storage-test', JSON.stringify('from another tab'));
    expect(load('shared-storage-test', '')).toBe('from another tab');
    readable = false;
    expect(load('shared-storage-test', '')).toBe('from another tab');
    readable = true;
    data.delete('ages:shared-storage-test');
    expect(load('shared-storage-test', 'default')).toBe('default');
    readable = false;
    expect(load('shared-storage-test', 'default')).toBe('default');
  });

  it('tracks mistakes, lesson resumption, and versioned JSON export/import/reset on Progress', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => store.set(k, v),
    });
    const p = new Progress();
    p.toggleLearned('qin_unify');
    p.watch('chibi');
    p.addMistake('zhenguan');
    p.saveLessonStep('g7a-3', 'steps', 2);
    p.score('g7a-01-early-humans', 4, 5);
    p.quiz(80);

    const exported = p.exportData();
    const parsed = JSON.parse(exported);
    expect(parsed.version).toBe(2);
    expect(parsed.mistakes).toEqual(['zhenguan']);
    expect(parsed.lastLesson).toEqual({ id: 'g7a-3', phase: 'steps', step: 2 });

    p.resolveMistake('zhenguan');
    expect(p.mistakes.has('zhenguan')).toBe(false);

    p.reset();
    expect(p.learned.size).toBe(0);
    expect(p.watched.size).toBe(0);
    expect(p.mistakes.size).toBe(0);
    expect(p.lastLesson).toBeNull();
    expect(p.best).toBe(0);

    // Rejects invalid JSON or invalid schema
    expect(p.importData('not-json')).toBe(false);
    expect(p.importData(JSON.stringify({ version: 99 }))).toBe(false);

    // Restores valid backup
    expect(p.importData(exported)).toBe(true);
    expect(p.learned.has('qin_unify')).toBe(true);
    expect(p.watched.has('chibi')).toBe(true);
    expect(p.mistakes.has('zhenguan')).toBe(true);
    expect(p.lastLesson).toEqual({ id: 'g7a-3', phase: 'steps', step: 2 });
    expect(p.scores['g7a-01-early-humans']).toEqual([4, 5]);
    expect(p.best).toBe(80);

    // Check-phase lesson state (got + seed) and skill-typed mistakes round-trip cleanly
    const sig = checksSig(LESSON.get('g7a-3')!);
    p.saveLessonStep('g7a-3', 'check', 1, [true, null, null, null], 777, sig);
    p.addMistake('qin_unify');
    p.addMistake('where:qin_unify');
    p.resolveMistake('when:qin_unify');
    expect(p.mistakes.has('qin_unify')).toBe(false);
    expect(p.mistakes.has('where:qin_unify')).toBe(true);
    const snap = p.exportData();
    p.reset();
    expect(p.importData(snap)).toBe(true);
    expect(p.lastLesson).toEqual({ id: 'g7a-3', phase: 'check', step: 1, got: [true, null, null, null], seed: 777, sig });
    expect(p.mistakes.has('where:qin_unify')).toBe(true);
  });
});

describe('battle formations', () => {
  const count = (sl: { t: string }[], t: string) => sl.filter(o => o.t === t).length;

  it('shapes a wedge point-first with ranks two wider and keeps the front rank at z = 0', () => {
    const sl = shape('wedge', 9);
    expect(sl).toHaveLength(9);
    expect(Math.min(...sl.map(o => o.z))).toBe(0);
    expect(sl.filter(o => o.z === 0)).toHaveLength(1);
    expect(new Set(sl.map(o => o.z)).size).toBe(3);
  });

  it('faces a circle outward', () => {
    const sl = shape('circle', 12);
    expect(sl[0].face).toBe(0);
    expect(sl[6].face).toBeCloseTo(Math.PI);
  });

  it('equips troops for the period', () => {
    // Zhou: chariots lead the infantry
    const zhou = deploy('line', 'mixed', 30, -1046);
    expect(count(zhou, 'chariot')).toBeGreaterThan(0);
    expect(count(zhou, 'horse')).toBe(0);
    // Tang combined arms: cavalry on the wings, archers in the rear ranks
    const tang = deploy('wings', 'mixed', 30, 750);
    expect(count(tang, 'horse')).toBe(9);
    expect(count(tang, 'archer')).toBe(6);
    const wing = Math.max(...tang.map(o => Math.abs(o.x)));
    expect(tang.find(o => Math.abs(o.x) === wing)!.t).toBe('horse');
    // after 1840 rifles replace spears and bows
    const late = deploy('line', 'foot', 20, 1911);
    expect(count(late, 'gun')).toBe(20);
  });
});

describe('border morph', () => {
  it('grows a conquering polity outward from its old border', () => {
    // 8×1 strip: red holds x < 2 and takes everything up to x < 6 from blue
    const w = 8, px = (red: number) => Array.from({ length: w }, (_, x) => (x < red ? [200, 0, 0, 255] : [0, 0, 200, 255])).flat();
    const f = growthField(new Uint8ClampedArray(px(2)), new Uint8ClampedArray(px(6)), w, 1);
    expect([f[0], f[1], f[6], f[7]]).toEqual([0, 0, 0, 0]);
    expect(f[2]).toBeLessThan(f[3]);
    expect(f[4]).toBeLessThan(f[5]);
    expect(f[5]).toBe(1);
  });
});

describe('3D scene-graph baking and static matrix freezing', () => {
  it('merges nested static emissive meshes, marks tiny detail meshes for LOD hide, prunes empty groups, and freezes child matrices', () => {
    const root = new THREE.Group();
    const inner = new THREE.Group();
    inner.scale.setScalar(1.4);
    root.add(inner);

    const baseMat = new THREE.MeshStandardMaterial({ color: '#886644' });
    const glowMat = new THREE.MeshStandardMaterial({ color: '#ffaa22', emissive: '#ff8800', emissiveIntensity: 0.6 });
    const tinyMat = new THREE.MeshStandardMaterial({ color: '#22aaff', transparent: true, opacity: 0.5 });

    const sub = new THREE.Group();
    inner.add(sub);
    sub.add(new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), baseMat));
    sub.add(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), glowMat));
    const glow2 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), glowMat);
    glow2.position.set(0.5, 0, 0);
    sub.add(glow2);
    const tiny = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.01, 0.01), tinyMat);
    inner.add(tiny);

    bakeStaticMeshes(root);

    // Empty sub-group was pruned after its static and emissive meshes were merged into root
    expect(inner.children).not.toContain(sub);
    // Tiny unmerged transparent detail mesh is tagged for far-LOD hiding
    expect(tiny.userData.lodHide).toBe(true);
    // The two nested glowMat meshes were merged into a single mesh
    let glowCount = 0;
    root.traverse(o => {
      if ((o as THREE.Mesh).isMesh && (o as THREE.Mesh).material === glowMat) glowCount++;
      if (o !== root) expect(o.matrixAutoUpdate).toBe(false);
    });
    expect(glowCount).toBe(1);

    const unpacked = unpackModel(packModel(root).model);
    unpacked.traverse(o => {
      if (o !== unpacked) expect(o.matrixAutoUpdate).toBe(false);
    });
  });

  it('updates local matrices on animated rig parts when matrixAutoUpdate is false', () => {
    const root = new THREE.Group();
    const spin = new THREE.Group();
    spin.name = 'spin';
    spin.matrixAutoUpdate = false;
    root.add(spin);

    const rigs = rig(root);
    expect(rigs).toHaveLength(1);
    spin.matrixWorldNeedsUpdate = false;
    animate(rigs, 1.5, 0);
    expect(spin.rotation.x).toBeCloseTo(1.5 * 2);
    expect(spin.matrixWorldNeedsUpdate).toBe(true);
  });

  it('chunks terrain into a 6x4 spatial grid with frozen matrices and seamless tile boundaries', () => {
    const geo = new Geo(STAGES.china);
    const w = 16, h = 12;
    const rgba = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      rgba[i * 4] = 45;
      rgba[i * 4 + 1] = (i * 17) & 255;
      rgba[i * 4 + 2] = i % 5 === 0 ? 255 : 0;
      rgba[i * 4 + 3] = 255;
    }
    geo.setHeightmap(rgba, w, h);
    const terrain = buildTerrain(geo, true);
    expect(terrain.mesh.matrixAutoUpdate).toBe(false);
    expect(terrain.mesh.children).toHaveLength(24);
    for (const tile of terrain.mesh.children) {
      expect(tile.matrixAutoUpdate).toBe(false);
      expect((tile as THREE.Mesh).geometry.boundingSphere).not.toBeNull();
    }
    // Check that the right edge of tile (0,0) matches the left edge of tile (1,0) exactly
    const t0 = (terrain.mesh.children[0] as THREE.Mesh).geometry.getAttribute('position') as THREE.BufferAttribute;
    const t1 = (terrain.mesh.children[1] as THREE.Mesh).geometry.getAttribute('position') as THREE.BufferAttribute;
    const sx = 320, x1 = Math.round(sx / 6);
    expect(t0.getX(x1)).toBe(t1.getX(0));
    expect(t0.getY(x1)).toBe(t1.getY(0));
    expect(t0.getZ(x1)).toBe(t1.getZ(0));
  });
});


describe('narration', () => {
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  /** An engine that never reports the end of an utterance (and stays 'speaking' until cancelled). */
  const stalled = () => {
    const synth = { paused: false, cancel: vi.fn(), speak: vi.fn(), getVoices: () => [{ lang: 'zh_CN' }, { lang: 'zh-HK' }] };
    vi.stubGlobal('window', { speechSynthesis: synth });
    vi.stubGlobal('speechSynthesis', synth);
    vi.stubGlobal('SpeechSynthesisUtterance', class { lang = ''; voice: unknown = null; rate = 1; onend: unknown; onerror: unknown; text: string; constructor(text: string) { this.text = text; } });
    return synth;
  };

  it('ends a stalled utterance at the safety timeout so later captions do not queue behind it', async () => {
    vi.useFakeTimers();
    const synth = stalled();
    let finished = false;
    void speak('天下', 'zh').then(() => { finished = true; });
    expect(synth.speak).toHaveBeenCalledOnce();
    expect((synth.speak.mock.calls[0][0] as { voice: { lang: string } }).voice.lang).toBe('zh_CN');
    await vi.advanceTimersByTimeAsync(20_000);
    expect(finished).toBe(true);
    expect(synth.cancel).toHaveBeenCalledOnce();
  });

  it('does not count time spent paused', async () => {
    vi.useFakeTimers();
    const synth = stalled();
    synth.paused = true;
    let finished = false;
    void speak('Qin unifies the realm.', 'en').then(() => { finished = true; });
    await vi.advanceTimersByTimeAsync(60_000);
    expect(finished).toBe(false);
    expect(synth.cancel).not.toHaveBeenCalled();
    synth.paused = false;
    await vi.advanceTimersByTimeAsync(20_000);
    expect(finished).toBe(true);
    expect(synth.cancel).toHaveBeenCalledOnce();
  });
});

describe('hostile input', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('a link naming prototype keys or unknown ids opens nothing', () => {
    for (const id of ['__proto__', 'constructor', 'toString', 'hasOwnProperty', 'x'.repeat(5000)]) {
      const l = readLink(`#e=${id}&era=${id}&p=${id}&person=${id}&life=${id}&j=${id}&lesson=${id}&ep=${id}&trail=${id}`, '');
      expect(linkSubjects(l)).toEqual([]);
      expect(hashSubject(l)).toBeNull();
      expect(linkYear(l)).toBeUndefined();
    }
    expect(readLink('#lang=__proto__&y=1e9&ts=-1&cmp=0x10', '')).toEqual({});
  });

  it('a shared playlist keeps only real, distinct items', () => {
    expect(decodePlaylist('e.__proto__~e.constructor~j.toString~x.qin_unify~e.~.~~e.<img src=x>')).toEqual([]);
    expect(decodePlaylist(Array(10_000).fill('e.qin_unify').join('~'))).toEqual([{ k: 'e', id: 'qin_unify' }]);
  });

  it('paused (the teacher presenting), Progress records nothing; resumed, it records again', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
    const p = new Progress();
    p.addMistake('when:chibi');
    p.toggleLearned('chibi');
    const before = new Map(store);
    let repaints = 0;
    p.onMastery = () => { repaints++; };
    p.paused = true;
    p.see('qin_unify');
    p.answer('when:zhenguan', false, ['zhenguan']);
    p.answer('when:chibi', true, ['chibi']);
    p.watch('qin_unify');
    expect(p.toggleLearned('chibi')).toBe(true);
    expect(p.toggleLearned('qin_unify')).toBe(false);
    p.addMistake('zhenguan');
    p.resolveMistake('when:chibi');
    p.saveLessonStep('g7a-3', 'check', 1, [true]);
    p.clearLessonStep();
    p.score('g7a-01-early-humans', 5, 5);
    p.quiz(90);
    // nothing changed, in memory or on the device, and the map was not told to repaint
    expect(store).toEqual(before);
    expect(repaints).toBe(0);
    expect(p.mastery).toEqual({});
    expect(p.days).toEqual({});
    expect([...p.watched]).toEqual([]);
    expect([...p.learned]).toEqual(['chibi']);
    expect([...p.mistakes]).toEqual(['when:chibi']);
    expect(p.lastLesson).toBeNull();
    expect(p.scores).toEqual({});
    expect(p.best).toBe(0);
    // the presentation over: the same actions count again
    p.paused = false;
    p.see('qin_unify');
    p.answer('when:chibi', true, ['chibi']);
    p.watch('qin_unify');
    p.quiz(90);
    expect(p.mastery.qin_unify?.s).toBeTypeOf('number');
    expect(p.mastery.chibi).toBeDefined();
    expect(p.mistakes.has('when:chibi')).toBe(false);
    expect(p.watched.has('qin_unify')).toBe(true);
    expect(p.best).toBe(90);
    expect(repaints).toBe(2);
  });

  it('a hand-made backup cannot pollute prototypes or smuggle in bad entries', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) });
    const p = new Progress();
    const raw = '{"version":1,"watched":[],"learned":["__proto__"],"quizBest":1,"mistakes":["constructor"],'
      + '"lessons":{"__proto__":[1,2],"constructor":[1,2],"bad":[3,2],"x":"y"},"spaced":{"__proto__":{"box":0,"due":null},"z":{"box":-1}},'
      + '"mastery":{"__proto__":{"polluted":true}},"days":{"__proto__":5,"2026-01-01":"x"},"lastLesson":null}';
    expect(p.importData(raw)).toBe(true);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(Object.getPrototypeOf(p.scores)).toBe(Object.prototype);
    expect(Object.keys(p.scores).sort()).toEqual(['__proto__', 'constructor']);
    // (spaced and mistake keys that name no question are dropped as stale)
    expect(Object.keys(p.spaced)).toEqual([]);
    expect(p.mistakes.size).toBe(0);
    expect(Object.keys(p.days)).toEqual(['__proto__']);
    expect(p.chapterPassed('x')).toBe(false);
    // the backup round-trips through storage as plain data
    expect(new Progress().scores).toEqual(p.scores);
    expect(p.importData('{"version":1,"watched":[1],"learned":[],"quizBest":0,"lessons":{}}')).toBe(false);
    expect(p.importData('[]')).toBe(false);
    expect(p.importData('null')).toBe(false);
  });

  it('a Wikipedia lead image is used only from upload.wikimedia.org over https', () => {
    const ok = { source: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/X.jpg/800px-X.jpg', width: 800, height: 600 };
    expect(thumbOf(ok)).toEqual({ src: ok.source, width: 800, height: 600 });
    for (const source of ['javascript:alert(1)', 'http://upload.wikimedia.org/a.jpg', 'https://evil.example/a.jpg', 'https://upload.wikimedia.org.evil.example/a.jpg',
      'https://user@upload.wikimedia.org/a.jpg', 'data:image/png;base64,AAAA', '//upload.wikimedia.org/a.jpg', 'not a url']) expect(thumbOf({ ...ok, source })).toBeUndefined();
    expect(thumbOf({ ...ok, source: 5 })).toBeUndefined();
    expect(thumbOf({ ...ok, width: -1 })).toBeUndefined();
    expect(thumbOf({ ...ok, height: '600' })).toBeUndefined();
    expect(thumbOf(undefined)).toBeUndefined();
  });
});

describe('wikipedia titles', () => {
  it('turns the data’s curly apostrophes into the straight one article titles use', () => {
    expect(articleUrl('en', 'Xi’an Incident')).toBe('https://en.wikipedia.org/wiki/Xi\'an_Incident');
  });
});
