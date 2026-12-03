import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { MODEL_KINDS } from '../../src/shared/data/event-kit.ts';
import { BUILDERS, buildFresh, postSpot } from '../../src/client/models/kit.ts';
import { lujiazuiStage, shenzhenStage, trainVariant } from '../../src/client/models/rich2.ts';
import { packModel, unpackModel } from '../../src/client/models/pack.ts';
import { loadPack, PACK_IDS, parseHero } from '../../src/client/models/heroes/index.ts';
import { LIFE } from '../../src/shared/data/life.ts';
import { ERAS } from '../../src/shared/data/eras.ts';
import { PLACES } from '../../src/shared/data/places.ts';
import { JOURNEYS, PEOPLE } from '../../src/shared/data/corpus.ts';
import * as HEROES from '../../src/shared/data/heroes.ts';
import { personLook } from '../../src/client/models/costume.ts';
import { EVENTS } from '../../src/shared/data/events.ts';
import { STORIES, TRAVELLER } from '../../src/shared/data/stories.ts';
import { sceneryOf } from '../../src/shared/data/scenery.ts';
import { cancelByTag, instance, prefetchEraModels, prototype, prunePrototypes, ready } from '../../src/client/models/library.ts';

const { capitalModel, placeModel, personModel } = HEROES;

const stats = (o: THREE.Object3D) => {
  let meshes = 0, tris = 0;
  o.traverse(x => {
    const m = x as THREE.Mesh;
    if (m.isMesh) { meshes++; tris += (m.geometry.index?.count ?? m.geometry.getAttribute('position').count) / 3; }
  });
  return { meshes, tris };
};

describe('procedural models', () => {
  it('has a builder for every model kind the content uses', () => {
    for (const k of MODEL_KINDS) expect(BUILDERS[k], k).toBeTypeOf('function');
  });
  for (const kind of MODEL_KINDS) {
    it(`builds, bakes and round-trips "${kind}"`, () => {
      const g = buildFresh({ kind });
      const s = stats(g);
      expect(s.tris, kind).toBeGreaterThan(20);
      expect(s.tris, kind).toBeLessThan(60_000);
      expect(s.meshes, kind).toBeLessThan(60);
      const h = g.userData.height as number;
      expect(h, kind).toBeGreaterThan(0.05);
      expect(h, kind).toBeLessThan(2.2);
      const back = unpackModel(packModel(g).model);
      expect(stats(back)).toEqual(s);
    });
  }
});

describe('dynasty life models', () => {
  it('every life item points at an existing hero builder and builds', async () => {
    for (const l of LIFE) {
      const ref = parseHero(l.model.hero);
      if (ref) expect((await loadPack(ref.pack))[ref.name], `${l.id} → ${l.model.hero}`).toBeTypeOf('function');
      const g = buildFresh(l.model);
      const s = stats(g);
      expect(s.tris, l.id).toBeGreaterThan(20);
      expect(s.tris, l.id).toBeLessThan(130_000);
      expect(g.userData.height as number, l.id).toBeGreaterThan(0.05);
    }
  }, 120_000);
});

describe('hero models', () => {
  it('every hero the events, stories and hero tables name exists and builds within budget', async () => {
    const refs = new Map<string, { kind: string; hero: string; style?: string }>();
    const walk = (v: unknown): void => {
      if (!v || typeof v !== 'object') return;
      const o = v as Record<string, unknown>;
      if (typeof o.hero === 'string' && o.hero.includes('/')) {
        const r = { kind: String(o.kind ?? 'gate'), hero: o.hero, style: o.style as string | undefined };
        refs.set(`${r.hero}:${r.style ?? ''}`, r);
      }
      for (const x of Object.values(o)) walk(x);
    };
    walk([EVENTS, STORIES, TRAVELLER, HEROES]);
    expect(refs.size).toBeGreaterThan(20);
    for (const [key, r] of refs) {
      const ref = parseHero(r.hero)!;
      expect((await loadPack(ref.pack))[ref.name], key).toBeTypeOf('function');
      expect(stats(buildFresh(r)).tris, key).toBeLessThan(130_000);
    }
  }, 300_000);
});

describe('period capitals', () => {
  it('gives each capital city its own palace, built from an existing hero, with no duplicates across eras', async () => {
    const at = (id: string) => capitalModel(ERAS.find(e => e.id === id)!);
    expect(at('shang').hero).toBe('capitals/cap_yinxu');
    expect(at('whan').hero).toBe('capitals/cap_qinhan');
    expect(at('xin').hero).toBe('capitals/cap_xin');
    expect(at('sui').hero).toBe('capitals/cap_sui');
    expect(at('wudai').hero).toBe('capitals/cap_wudai');
    expect(at('jin').hero).toBe('capitals/cap_jin');
    expect(at('nsong').hero).toBe('capitals/cap_linan');
    expect(at('ming').hero).toBe('capitals/cap_ming');
    expect(at('qing').hero).toBe('capitals/cap_qing');
    expect(at('prc').hero).toBe('capitals/cap_prc');
    const capKeys = ERAS.map(e => {
      const m = capitalModel(e);
      return `${m.hero ?? m.kind}:${m.style ?? ''}`;
    });
    expect(new Set(capKeys).size).toBe(ERAS.length);
    for (const e of ERAS) {
      const ref = parseHero(capitalModel(e).hero);
      if (!ref) continue;
      expect((await loadPack(ref.pack))[ref.name], `${e.id}`).toBeTypeOf('function');
      expect(stats(buildFresh(capitalModel(e))).tris, e.id).toBeLessThan(130_000);
    }
  }, 120_000);
});

describe('zero model reuse across events, life items, and travellers', () => {
  it('gives every event in EVENTS, every item in LIFE, and every traveller in TRAVELLER a unique model recipe', () => {
    const evKeys = new Map<string, string>();
    for (const e of EVENTS) {
      const m = e.model!;
      const k = `${m.hero ?? m.kind}:${m.style ?? ''}`;
      expect(evKeys.get(k), `${e.id} shares event model key ${k}`).toBeUndefined();
      evKeys.set(k, e.id);
    }
    expect(evKeys.size).toBe(EVENTS.length);

    const lifeKeys = new Map<string, string>();
    for (const l of LIFE) {
      const m = l.model;
      const k = `${m.hero ?? m.kind}:${m.style ?? ''}:${m.person ?? ''}:${m.year ?? ''}:${m.role ?? ''}`;
      expect(lifeKeys.get(k), `${l.id} shares life model key ${k}`).toBeUndefined();
      lifeKeys.set(k, l.id);
    }
    expect(lifeKeys.size).toBe(LIFE.length);

    const travKeys = new Set(Object.values(TRAVELLER).map(v => JSON.stringify(v)));
    expect(travKeys.size).toBe(Object.keys(TRAVELLER).length);
  });
});

describe('journey travellers', () => {
  it('builds every journey traveller (foot, horse, ox, donkey, camel, chariot, boat) at each end of the journey', () => {
    for (const j of JOURNEYS) {
      const who = TRAVELLER[j.id];
      if (who === 'army' || 'army' in who) continue;
      for (const s of [j.stops[0], j.stops[j.stops.length - 1]]) {
        const t = stats(buildFresh({ kind: 'traveller', year: s.year, ...who })).tris;
        expect(t, `${j.id}@${s.year}`).toBeGreaterThan(200);
        expect(t, `${j.id}@${s.year}`).toBeLessThan(60_000);
      }
    }
  }, 120_000);
});

describe('place landmark models', () => {
  it('gives every place in PLACES its own unique 3D landmark model with zero duplicates', async () => {
    const keys = new Map<string, string>();
    for (const p of PLACES) {
      const r = placeModel(p);
      const k = `${r.hero ?? r.kind}:${r.style ?? ''}`;
      expect(keys.get(k), `${p.id} (${p.name.zh}) shares model ${k}`).toBeUndefined();
      keys.set(k, p.id);
      const ref = parseHero(r.hero);
      expect(ref, `${p.id} (${p.name.zh}) must have a hero builder`).not.toBeNull();
      expect((await loadPack(ref!.pack))[ref!.name], `${p.id} → ${r.hero}`).toBeTypeOf('function');
      const g = buildFresh(r);
      const s = stats(g);
      expect(s.tris, p.id).toBeGreaterThan(80);
      expect(s.tris, p.id).toBeLessThan(130_000);
      expect(g.userData.height as number, p.id).toBeGreaterThan(0.05);
      expect(g.userData.height as number, p.id).toBeLessThan(2.2);
    }
    expect(keys.size).toBe(PLACES.length);
  }, 180_000);
});

describe('period-dressed figures', () => {
  it('builds dynasty-authentic ruler, scholar, general, woman and steppe outfits across eras', () => {
    const years = [-1500, -150, 400, 700, 1060, 1290, 1500, 1750, 1925, 1980];
    for (const year of years) {
      for (const role of ['ruler', 'scholar', 'general', 'woman']) {
        const g = buildFresh({ kind: 'person', role, year });
        const s = stats(g);
        expect(s.tris, `${role}@${year}`).toBeGreaterThan(200);
        expect(s.tris, `${role}@${year}`).toBeLessThan(30_000);
      }
    }
    const steppe = buildFresh({ kind: 'person', role: 'ruler', year: 1038, eth: 'steppe', prop: 'sword' });
    expect(stats(steppe).tris).toBeGreaterThan(200);
  }, 30_000);

  it('gives named historical figures distinct character-specific portraits, props and vignettes', () => {
    expect(personLook('ruler', 'xianqin', { person: '大禹' }).hat).toBe('douli');
    expect(personLook('scholar', 'weijin', { person: '诸葛亮' }).hat).toBe('guanjin');
    expect(personLook('scholar', 'song', { person: '包拯' }).crescent).toBe(true);
    expect(personLook('scholar', 'suitang', { person: '鉴真' }).blind).toBe(true);
    expect(personLook('scholar', 'song', { person: '苏轼' }).hat).toBe('dongpo');
    expect(personLook('ruler', 'qing', { person: '洪秀全' }).hat).toBe('taiping');
    expect(personLook('scholar', 'modern', { person: '袁隆平' }).hat).toBe('straw');
    expect(personLook('scholar', 'qing', { person: '曹雪芹' }).badge).toBeUndefined();
    expect(personLook('general', 'qinhan', { person: '项羽' }).armor).not.toBe(
      personLook('general', 'weijin', { person: '吕布' }).armor,
    );

    for (const p of PEOPLE) {
      const r = personModel(p);
      const s = stats(buildFresh(r));
      expect(s.tris, p.id).toBeGreaterThan(200);
      if (r.hero) {
        expect(s.tris, p.id).toBeLessThan(130_000);
      } else {
        expect(r.person, p.id).toBe(p.name.zh);
        expect(s.tris, p.id).toBeLessThan(30_000);
      }
    }
  }, 300_000);

  it('supports dynasty-by-dynasty priority loading, prefetching, cancellation and LRU pruning', async () => {
    const qinEra = ERAS.find(e => e.id === 'qin')!;
    const qinCap = capitalModel(qinEra);
    const g = await instance(qinCap, { priority: 100, tag: 'era:qin' });
    expect(g.children.length).toBeGreaterThan(0);
    expect(ready(qinCap)).toBe(true);

    const whanEra = ERAS.find(e => e.id === 'whan')!;
    const whanPrimary = [capitalModel(whanEra), ...sceneryOf(whanEra).filter(s => s.level === 1).map(s => s.model)];
    await prefetchEraModels(whanPrimary.slice(0, 2), 'whan');
    expect(ready(whanPrimary[0])).toBe(true);

    cancelByTag('era:old');
    prunePrototypes([qinCap, ...whanPrimary]);
    expect(ready(qinCap)).toBe(true);
    const cached = await prototype(qinCap);
    expect(cached).toBeDefined();
  }, 60_000);

  it('registers all hero packs via import.meta.glob and gives each place era-differentiated 3D models', async () => {
    expect(PACK_IDS.length).toBeGreaterThanOrEqual(16);
    await loadPack('capitals');
    await loadPack('places-cities');
    await loadPack('places-sites');
    await loadPack('places-atlas');

    // No duplicate entries for merged passes/sites (嘉峪关, 山海关, 赤壁, 雅克萨, 巨鹿)
    for (const landmark of ['嘉峪关', '山海关', '赤壁', '雅克萨', '巨鹿']) {
      expect(PLACES.filter(p => p.name.zh === landmark).length, landmark).toBe(1);
    }

    // All places have unique recipes both without year and within any era year
    const keysAtTang = new Set<string>();
    for (const p of PLACES) {
      const r = placeModel(p, 720);
      const k = `${r.hero ?? r.kind}:${r.style ?? ''}`;
      expect(keysAtTang.has(k), `duplicate recipe at 720 for ${p.id}`).toBe(false);
      keysAtTang.add(k);
    }

    // Jiayuguan and Dunhuang have completely different models in any era
    const jyg = PLACES.find(p => p.id === 'jiayuguan')!;
    const dh = PLACES.find(p => p.id === 'dunhuang')!;
    const jygMing = buildFresh(placeModel(jyg, 1500));
    const dhMing = buildFresh(placeModel(dh, 1500));
    expect(stats(jygMing).tris).not.toBe(stats(dhMing).tris);

    // Same place across different eras produces distinct recipes and distinct 3D geometry
    for (const id of ['xian', 'luoyang', 'beijing', 'dunhuang', 'jiayuguan', 'nanjing', 'kaifeng', 'j0']) {
      const p = PLACES.find(x => x.id === id)!;
      const sampleYears = [-150, 720, 1080, 1500, 1780, 1980];
      const trisByEra = new Set<number>();
      for (const y of sampleYears) {
        const r = placeModel(p, y);
        const s = stats(buildFresh(r));
        expect(s.tris, `${id}@${y}`).toBeGreaterThan(500);
        trisByEra.add(s.tris);
      }
      expect(trisByEra.size, `${id} distinct geometry across 6 eras`).toBe(sampleYears.length);
    }
  }, 60_000);
});

describe('year-aware event models', () => {
  it('builds Lujiazui and Shenzhen as they stood in the event year (no Shanghai Tower at the 2010 Expo)', () => {
    const at = (y?: number) => lujiazuiStage(y);
    // 1990 (Pudong opened): no landmark yet, a low city
    expect(at(1990)).toMatchObject({ pearl: 0, jinmao: 0, swfc: 0, tower: 0 });
    expect(at(1990).city).toBeLessThan(0.5);
    // 1992 (Southern Tour): the Oriental Pearl rising
    expect(at(1992).pearl).toBeGreaterThan(0);
    expect(at(1992).pearl).toBeLessThan(1);
    expect(at(1994).pearl).toBe(1);
    expect(at(1997)).toMatchObject({ pearl: 1, swfc: 0, tower: 0 });
    expect(at(1997).jinmao).toBeLessThan(1);
    expect(at(1999).jinmao).toBe(1);
    expect(at(2005).swfc).toBeGreaterThan(0);
    expect(at(2005).swfc).toBeLessThan(1);
    // 2010 (Expo): three finished, the Shanghai Tower only a core
    expect(at(2010)).toMatchObject({ pearl: 1, jinmao: 1, swfc: 1, city: 1 });
    expect(at(2010).tower).toBeGreaterThan(0);
    expect(at(2010).tower).toBeLessThan(0.5);
    expect(at(2015).tower).toBe(1);
    expect(at()).toEqual({ pearl: 1, jinmao: 1, swfc: 1, tower: 1, city: 1 });
    // the builder follows the year
    const tris = (y?: number) => stats(buildFresh({ kind: 'skyline', ...(y ? { year: y } : {}) })).tris;
    expect(tris(2010)).toBeLessThan(tris());
    expect(tris(1990)).toBeLessThan(tris(2010));
    expect(tris(2015)).toBe(tris());
    // Shenzhen: no 国贸大厦 or Deng billboard at the 1980 founding of the zone; both by the 1992 Southern Tour
    expect(shenzhenStage(1980)).toEqual({ guomao: 0, city: 0.45, billboard: false });
    expect(shenzhenStage(1983).guomao).toBeGreaterThan(0);
    expect(shenzhenStage(1983).guomao).toBeLessThan(1);
    expect(shenzhenStage(1990)).toEqual({ guomao: 1, city: 1, billboard: false });
    expect(shenzhenStage(1992)).toEqual({ guomao: 1, city: 1, billboard: true });
    const sz = (y: number) => stats(buildFresh({ kind: 'skyline', style: 'shenzhen', year: y })).tris;
    expect(sz(1980)).toBeLessThan(sz(1992));
  });

  it('gives the curated and story Lujiazui models their own year', () => {
    expect(EVENTS.find(e => e.id === 'pudong')?.model?.year).toBe(1990);
    const spawn = STORIES.nanxun.find(s => s.do === 'spawn' && s.model.kind === 'skyline');
    expect(spawn?.do === 'spawn' ? spawn.model.year : undefined).toBe(1992);
  });

  it('dresses the steam train’s engineer for the year (Qing official dress only before 1912)', () => {
    expect(stats(buildFresh({ kind: 'train', year: 1881 })).tris).not.toBe(stats(buildFresh({ kind: 'train', year: 1952 })).tris);
  });

  it('picks the train for its year: steam before 1970, a 东风 diesel to 2006, CRH from 2007', () => {
    const cases: [number | undefined, string | undefined, string][] = [
      [undefined, undefined, 'steam'], [1881, undefined, 'steam'], [1909, undefined, 'steam'], [1952, undefined, 'steam'],
      [1958, undefined, 'steam'], [1969, undefined, 'steam'], [1970, undefined, 'diesel'], [1996, undefined, 'diesel'],
      [2006, undefined, 'diesel'], [2007, undefined, 'crh'], [2008, undefined, 'crh'],
      [1992, 'diesel', 'diesel'], [2013, 'crh', 'crh'], [2006, 'm-prc-2006', 'diesel'],
    ];
    for (const [y, s, v] of cases) expect(trainVariant(y, s), `${y} ${s}`).toBe(v);
    // three distinct scenes, the diesel within the steam and CRH budgets
    const tris = (y: number) => stats(buildFresh({ kind: 'train', year: y })).tris;
    const [st, di, hs] = [tris(1952), tris(1996), tris(2010)];
    expect(new Set([st, di, hs]).size).toBe(3);
    expect(di).toBeLessThan(Math.max(st, hs) * 1.2);
    // every train in an event, a life card or a story agrees with its year (a story step takes the story's year)
    const bad: string[] = [];
    const check = (where: string, m: { kind: string; style?: unknown; year?: unknown } | undefined, y: number | undefined) => {
      if (m?.kind !== 'train' || y === undefined) return;
      const v = trainVariant(m.year ?? y, m.style);
      if (v !== trainVariant(y)) bad.push(`${where} ${y}: ${v}`);
    };
    for (const e of EVENTS) check(e.id, e.model, e.year);
    for (const [id, steps] of Object.entries(STORIES)) {
      let y: number | undefined;
      for (const s of steps) {
        if (s.do === 'year') y = s.year;
        else if ((s.do === 'route' || s.do === 'spawn') && typeof s.model === 'object') check(`story ${id}`, s.model, y);
      }
    }
    expect(bad).toEqual([]);
    expect(EVENTS.filter(e => e.model?.kind === 'train').map(e => `${e.year}:${trainVariant(e.model?.year, e.model?.style)}`).sort())
      .toEqual(expect.arrayContaining(['1881:steam', '1909:steam', '2006:diesel']));
  });

  it('keeps an event’s marker post out of a ship’s hull or a train’s track', () => {
    const hull: [number, number, number, number] = [-0.12, -0.4, 0.12, 0.4];
    // clear spots stay where they are
    expect(postSpot(0.3, 0, 0.03, 0.02, [hull])).toEqual([0.3, 0]);
    expect(postSpot(0, 0.3, 0.03, 0.02, [])).toEqual([0, 0.3]);
    // every hashed spot on the rim ends up beside the hull (or is dropped), never on it, and stays on the base
    let moved = 0;
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2, r = 0.22 + (i % 5) * 0.03, w = 0.03, d = 0.02;
      const s = postSpot(Math.cos(a) * r, Math.sin(a) * r, w, d, [hull]);
      if (!s) continue;
      const [x, z] = s;
      if (x !== Math.cos(a) * r) moved++;
      const inside = x + w / 2 > hull[0] && x - w / 2 < hull[2] && z + d / 2 > hull[1] && z - d / 2 < hull[3];
      expect(inside, `angle ${i}`).toBe(false);
      expect(Math.hypot(x, z)).toBeLessThanOrEqual(0.42);
    }
    expect(moved).toBeGreaterThan(0);
  });
});
