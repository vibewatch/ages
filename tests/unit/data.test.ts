import { describe, expect, it } from 'vitest';
import { BOOKS, UNITS } from '../../src/shared/data/curriculum.ts';
import { ERAS, RULERS } from '../../src/shared/data/eras.ts';
import { MODEL_KINDS } from '../../src/shared/data/event-kit.ts';
import { EVENTS, hasStory, storyOf } from '../../src/shared/data/events.ts';
import { PLACE, PLACES, isCapital, mapName, placeExists, placeName, riverName } from '../../src/shared/data/places.ts';
import { JOURNEYS, PEOPLE, PERSON, RIVER_LABELS, WORKS, DYNASTIES, GONE, eraIdOfDyn, journeysOf, personNamed, pointGrid, reignAt } from '../../src/shared/data/corpus.ts';
import { FIGURES } from '../../src/shared/data/figures.ts';
import { OWN_CONTENT } from '../../src/shared/data/content/index.ts';
import { EXTRA_PEOPLE } from '../../src/shared/data/journeys.ts';
import { POLITY, POLITIES, polityMatches } from '../../src/shared/data/polities.ts';
import { STAGES } from '../../src/shared/data/stage.ts';
import { lifePlace, MAX_KEY, onLand, sceneryOf } from '../../src/shared/data/scenery.ts';
import { LIFE, lifeOf } from '../../src/shared/data/life.ts';
import { capitalModel } from '../../src/shared/data/heroes.ts';
import { STORIES, TRAVELLER, journeyStory } from '../../src/shared/data/stories.ts';
import { SNAPSHOTS, snapshotAt } from '../../src/shared/data/territories.ts';
import { formatArea, realmArea } from '../../src/shared/data/areas.ts';
import { decodeRing } from '../../src/shared/lib/rings.ts';
import { eraAt } from '../../src/shared/lib/timeline.ts';
import type { I18n, LonLat, Snapshot, StoryStep } from '../../src/shared/data/types.ts';
import { readFileSync } from 'node:fs';

/** Fills snapshots from public/data/atlas/shapes.json the way ShapeStore does in the browser (regions only). */
const SHAPES = JSON.parse(readFileSync(new URL('../../public/data/atlas/shapes.json', import.meta.url), 'utf8'));
// our own generated maps, merged as the client does
{
  const own = JSON.parse(readFileSync(new URL('../../public/data/atlas/own.json', import.meta.url), 'utf8'));
  const ro = SHAPES.rings.length;
  for (const [k, v] of Object.entries(own.snaps) as [string, { p: [string, unknown, unknown, unknown, number[]][] }][]) SHAPES.snaps[k] = { ...v, p: v.p.map(([p, c, r, l, rs]) => [p, c, r, l, rs.map(i => i + ro)]) };
  SHAPES.rings.push(...own.rings);
}
const hydrated = (s: Snapshot | null): Snapshot | null => {
  if (!s?.shapes || !SHAPES.snaps[s.shapes]) return s;
  return { ...s, regions: SHAPES.snaps[s.shapes].p.map(([polity, , , , rs]: [string, unknown, unknown, unknown, number[]]) => ({ polity, rings: rs.map(i => decodeRing(SHAPES.rings[i])) })) };
};

const B = STAGES.china.bounds;
const inStage = (lon: number, lat: number) => lon >= B.west && lon <= B.east && lat >= B.south && lat <= B.north;
const bilingual = (s: I18n | undefined, what: string) => {
  expect(s, what).toBeDefined();
  expect(s!.zh.trim(), `${what} zh`).not.toBe('');
  expect(s!.en.trim(), `${what} en`).not.toBe('');
};
const unique = (ids: string[]) => expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);

describe('content is bilingual and well-formed', () => {
  it('eras', () => {
    unique(ERAS.map(e => e.id));
    for (const e of ERAS) {
      bilingual(e.name, e.id); bilingual(e.short, e.id); bilingual(e.summary, e.id);
      expect(e.start, e.id).toBeLessThan(e.end);
      if (e.capital) expect(PLACE.has(e.capital), `${e.id} capital ${e.capital}`).toBe(true);
    }
    for (const r of RULERS) {
      bilingual(r.name, r.era);
      expect(ERAS.some(e => e.id === r.era), r.name.zh).toBe(true);
      expect(r.start).toBeLessThanOrEqual(r.end);
    }
  });

  it('places', () => {
    unique(PLACES.map(p => p.id));
    for (const p of PLACES) {
      bilingual(p.name, p.id);
      for (const n of p.names ?? []) bilingual(n.name, p.id);
      expect(inStage(p.lon, p.lat), p.id).toBe(true);
    }
  });

  it('a place is not printed centuries after its last recorded name (Karakorum, the Liao Upper Capital)', () => {
    for (const p of PLACES) {
      const spans = [...(p.names ?? []), ...(p.periods ?? [])];
      if (!p.periodOnly || !p.gone || !spans.length) continue;
      const last = Math.max(...spans.map(s => s.to));
      for (let y = last + 130; y < 1912; y += 50) expect(mapName(p, y), `${p.id} in ${y}`).toBeNull();
    }
    // the ruins are named, and a living city whose Qing name is unrecorded keeps its last one (许州 in 1800)
    // every name on the list of abandoned sites still matches a place (a renamed site would otherwise linger silently)
    for (const n of GONE) expect(PLACES.some(p => p.gone && (p.modern?.zh === n || p.name.zh === n)), n).toBe(true);
    expect(mapName(PLACES.find(p => p.names?.some(n => n.name.zh === '许州') && p.periodOnly)!, 1800)?.zh).toBe('许州');
    for (const p of PLACES.filter(p => p.kind === 'site' && p.capital?.length)) {
      const end = Math.max(...p.capital!.map(c => c[1]));
      if (end + 130 < 1912) expect(mapName(p, end + 130), p.id).toBeNull();
    }
  });

  it('polities', () => {
    unique(POLITIES.map(p => p.id));
    for (const p of POLITIES) { bilingual(p.name, p.id); expect(p.color).toMatch(/^#[0-9a-f]{6}$/i); }
  });

  it('curriculum units', () => {
    for (const u of UNITS) { bilingual(u.title, `${u.book}.${u.unit}`); expect(BOOKS[u.book]).toBeDefined(); }
  });

  it('events', () => {
    unique(EVENTS.map(e => e.id));
    // chronicle ids come from dynasty + year (m-qin--207): two rows that collide would be told apart only while one is hidden
    unique([...OWN_CONTENT.milestones, ...OWN_CONTENT.landmarks].map(m => m.id));
    for (let i = 1; i < EVENTS.length; i++) expect(EVENTS[i].year).toBeGreaterThanOrEqual(EVENTS[i - 1].year);
    for (const e of EVENTS) {
      bilingual(e.title, e.id); bilingual(e.summary, e.id);
      for (const p of e.points) bilingual(p, e.id);
      for (const p of e.people ?? []) bilingual(p, e.id);
      expect(inStage(e.lon, e.lat), e.id).toBe(true);
      // textbook events map to curriculum units; imported chronicle entries need not
      if (e.source !== 'chronicle') expect(e.curriculum.length, e.id).toBeGreaterThan(0);
      for (const c of e.curriculum) expect(UNITS.some(u => u.book === c.book && u.unit === c.unit), `${e.id} ${c.book}.${c.unit}`).toBe(true);
      if (e.model) expect(MODEL_KINDS, e.id).toContain(e.model.kind);
      if (e.end !== undefined) expect(e.end, e.id).toBeGreaterThanOrEqual(e.year);
      if (e.source !== 'chronicle') expect(e.wiki?.zh || e.wiki?.en, `${e.id} wiki`).toBeTruthy();
    }
  });
});

describe('territorial snapshots', () => {
  it('have precomputed areas (npm run data:areas after editing territories)', () => {
    for (const s of SNAPSHOTS) expect(realmArea(s.id), s.id).toBeGreaterThan(0);
    const at = (y: number) => realmArea(snapshotAt(y)!.id);
    expect(at(2000)).toBeGreaterThan(9300);
    expect(at(2000)).toBeLessThan(9800);
    expect(at(1760)).toBeGreaterThan(at(1450));
    expect(formatArea(at(2000), 'zh')).toMatch(/^约 9\d\d 万平方千米$/);
  });
  it('are sorted, reference known polities and stay on stage', () => {
    unique(SNAPSHOTS.map(s => s.id));
    for (let i = 1; i < SNAPSHOTS.length; i++) expect(SNAPSHOTS[i].year).toBeGreaterThan(SNAPSHOTS[i - 1].year);
    for (const s0 of SNAPSHOTS) {
      const s = hydrated(s0)!;
      bilingual(s.title, s.id);
      expect(s.regions.length, s.id).toBeGreaterThan(0);
      for (const r of s.regions) {
        expect(POLITY.has(r.polity), `${s.id}: ${r.polity}`).toBe(true);
        for (const ring of r.rings) {
          expect(ring.length, `${s.id}/${r.polity}`).toBeGreaterThanOrEqual(3);
          if (!s.shapes) for (const [lon, lat] of ring) expect(lon >= B.west - 2 && lon <= B.east + 2 && lat >= B.south - 2 && lat <= B.north + 2, `${s.id}/${r.polity} ${lon},${lat}`).toBe(true);
        }
      }
    }
  });

  it('modern maps use the precise provincial outlines, with neighbours clipped to them', () => {
    const inside = (rings: LonLat[][], [x, y]: LonLat) => {
      let c = false;
      for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
        if ((r[i][1] > y) !== (r[j][1] > y) && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c;
      }
      return c;
    };
    const region = (id: string, polity: string) => hydrated(SNAPSHOTS.find(s => s.id === id)!)!.regions.find(r => r.polity === polity)!.rings;
    const beijing: LonLat = [116.4, 39.9], hk: LonLat = [114.17, 22.3], chongqing: LonLat = [106.5, 29.6], wuhan: LonLat = [114.3, 30.6];
    const prc = region('prc2000', 'prc');
    expect(prc.reduce((n, r) => n + r.length, 0)).toBeGreaterThan(3000);
    expect(inside(prc, beijing) && inside(prc, hk)).toBe(true);
    expect(inside(region('prc1950', 'prc'), hk)).toBe(false);
    expect(inside(region('prc1950', 'colony_uk'), hk)).toBe(true);
    expect(inside(region('prc2000', 'mongolia'), [106.9, 47.9])).toBe(true);
    // the war years: our own Republic map (or the curated textbook map)
    const occ = region(snapshotAt(1940)!.id, 'jp_occ');
    expect(inside(occ, beijing) && inside(occ, wuhan)).toBe(true);
    expect(inside(occ, chongqing)).toBe(false);
  });

  it('snapshotAt picks the latest snapshot not after the year', () => {
    expect(snapshotAt(-5000)).toBeNull();
    expect(snapshotAt(-221)?.id).toBe('o_qin_1');
    expect(snapshotAt(-222)?.id).toMatch(/^o_zhanguo/);
    expect(snapshotAt(-100)?.id).toMatch(/^o_xihan/);
    expect(snapshotAt(742)?.id).toMatch(/^[os]_tang/);
    expect(snapshotAt(1405)?.id).toMatch(/^[os]_ming/);
    expect(snapshotAt(1948)?.id).toMatch(/^[os]_roc/);
    expect(snapshotAt(1949)?.id).toBe('prc1950');
    expect(snapshotAt(2020)?.id).toBe('prc2000');
  });
});

describe('places through time', () => {
  it('uses period names and capital spans', () => {
    const xian = PLACE.get('xian')!;
    expect(placeName(xian, 700).zh).toBe('长安');
    expect(placeName(xian, 2000).zh).toBe('西安');
    expect(isCapital(xian, 700)).toBe(true);
    expect(isCapital(xian, 1500)).toBe(false);
  });

  it('never prints a modern name on the map before it was in use', () => {
    const at = (id: string, y: number) => mapName(PLACE.get(id)!, y)?.zh ?? null;
    expect(at('shanghai', -221)).toBeNull();
    expect(at('hongkong', 1500)).toBeNull();
    expect(at('kaifeng', -300)).toBe('大梁');
    expect(at('kaifeng', 750)).toBe('汴州');
    expect(at('shanghai', 2000)).toBe('上海');
    expect(at('banpo', -4000)).toBe('半坡');
    expect(at('banpo', 1500)).toBeNull();
    expect(at('everest', 700)).toBeNull();
    expect(at('yungang', 500)).toBe('武州山石窟寺');
    for (const p of PLACES) for (const y of [-221, 750, 1100]) {
      const n = mapName(p, y);
      if (n && n === p.name && p.since != null) expect(y).toBeGreaterThanOrEqual(p.since);
    }
  });

  it('prints one name entry per site and year, the same in Chinese and English', () => {
    const years = [...new Set([...ERAS.filter(e => e.start > -5000).map(e => Math.round((e.start + Math.min(e.end, 2026)) / 2)), 1900, 1950, 2000])];
    const cjk = /[㐀-鿿]/;
    // the lake site and the city it lies in are both today's names (嘉兴南湖, 嘉兴)
    const apart = new Set(['jiaxing']);
    const bad: string[] = [];
    for (const y of years) {
      const shown = PLACES.flatMap(p => { const n = mapName(p, y); return n ? [{ p, n }] : []; }).sort((a, b) => a.p.lon - b.p.lon);
      for (const { p, n } of shown) {
        // the English label is the Chinese label's own entry, not a fallback or another period's name
        const entries = [p.name, ...(p.modern ? [p.modern] : []), ...[...(p.names ?? []), ...(p.periods ?? [])].map(x => x.name)];
        if (!n.en || n.en === n.zh || cjk.test(n.en) || !entries.some(e => e.zh === n.zh && e.en === n.en)) bad.push(`${p.id} @ ${y}: ${n.zh} / ${n.en}`);
      }
      // two labels at one site would leave it to the decluttering (which measures each language's text) which of the
      // two prints: 辽上京 in English but 内蒙古巴林左旗 in Chinese
      for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length && shown[j].p.lon - shown[i].p.lon < 0.04; j++) {
        const a = shown[i], b = shown[j];
        if (apart.has(a.p.id) || apart.has(b.p.id)) continue;
        if (Math.hypot(a.p.lon - b.p.lon, a.p.lat - b.p.lat) < 0.04) bad.push(`${y}: ${a.p.id} ${a.n.zh} / ${b.p.id} ${b.n.zh}`);
      }
    }
    expect(bad).toEqual([]);
    const at = (id: string, y: number) => mapName(PLACE.get(id)!, y)?.en ?? null;
    expect(at('shangjing', 1000)).toBe('Supreme Capital Linhuang');
    expect(at('shangjing', 1800)).toBeNull();
    expect(at('shangjing', 2000)).toBe('Liao Supreme Capital');
    expect(at('huining', 1130)).toBe('Supreme Capital Huining');
  });

  it('names rivers and lakes by period and only while their course existed', () => {
    const at = (zh: string, y: number) => riverName(RIVER_LABELS.find(r => r.name.zh === zh)!, y)?.zh ?? null;
    expect(at('黄河', -500)).toBe('河水');
    expect(at('黄河', 700)).toBe('黄河');
    expect(at('长江', 100)).toBe('江水');
    expect(at('彭蠡·鄱阳', 1000)).toBe('鄱阳湖');
    expect(at('塔里木河', 700)).toBeNull();
    expect(at('黄河（夺淮故道）', 1000)).toBeNull();
    expect(at('黄河（夺淮故道）', 1500)).toBe('黄河（夺淮故道）');
    expect(at('梁山泊', 1100)).toBe('梁山泊');
    expect(at('梁山泊', 1400)).toBeNull();
  });
});

describe('stories', () => {
  const points = (s: StoryStep): LonLat[] => {
    switch (s.do) {
      case 'fly': case 'spawn': case 'fx': case 'clash': case 'banner': case 'wipe': return [[s.lon, s.lat]];
      case 'route': case 'build': case 'fleet': return s.pts;
      case 'army': return [...(s.pts ?? []), ...(s.from ? [s.from] : []), ...(s.to ? [s.to] : [])];
      default: return [];
    }
  };
  it('reference real events, polities, models and on-stage points', () => {
    for (const [id, steps] of Object.entries(STORIES)) {
      expect(EVENTS.some(e => e.id === id), id).toBe(true);
      let at = EVENTS.find(e => e.id === id)?.year ?? 0;
      for (const s of steps) {
        if (s.do === 'year' || s.do === 'wipe') at = s.year;
        if (s.do === 'army') expect(!!s.pts?.length || (!!s.from && !!s.to), `${id} army route`).toBe(true);
        if (s.do === 'title' || s.do === 'banner') bilingual(s.text, id);
        if (s.do === 'clash' && s.labels) for (const l of s.labels) bilingual(l, id);
        for (const [lon, lat] of points(s)) expect(inStage(lon, lat), `${id} ${s.do} ${lon},${lat}`).toBe(true);
        if (s.do === 'highlight') {
          expect(POLITY.has(s.polity), `${id} ${s.polity}`).toBe(true);
          // the highlighted polity must exist on the map at the story's year (curated id or an imported alias)
          const snap = hydrated(snapshotAt(at));
          expect(snap?.regions.some(r => polityMatches(r.polity, s.polity)), `${id} ${s.polity} @${snap?.id}`).toBe(true);
        }
        if ((s.do === 'spawn' || s.do === 'route') && s.model) expect(MODEL_KINDS, id).toContain(s.model.kind);
        if (s.do === 'caption') bilingual(s.text, id);
        if (s.do === 'route' || s.do === 'build') expect(s.pts.length, id).toBeGreaterThanOrEqual(2);
      }
    }
  });
  it('every event can play a story', () => {
    for (const e of EVENTS) expect(storyOf(e).length, e.id).toBeGreaterThan(0);
  });
  it('turn every journey into an on-stage story', () => {
    expect(JOURNEYS.length).toBe(43);
    expect(new Set(JOURNEYS.map(j => j.id)).size).toBe(JOURNEYS.length);
    for (const j of JOURNEYS) {
      expect(PERSON.has(j.person ?? j.id), `${j.id} traveller`).toBe(true);
      expect(TRAVELLER[j.id], `${j.id} costume`).toBeDefined();
      for (let i = 1; i < j.stops.length; i++) expect(j.stops[i].year, `${j.id} stop ${i}`).toBeGreaterThanOrEqual(j.stops[i - 1].year);
      const steps = journeyStory(j);
      expect(steps.filter(s => s.do === 'banner').length, j.id).toBe(j.stops.length);
      for (const s of steps) for (const [lon, lat] of points(s)) expect(inStage(lon, lat), `${j.id} ${s.do} ${lon},${lat}`).toBe(true);
    }
  });
  it('give every curriculum event figure a person card', () => {
    expect(new Set(PEOPLE.map(p => p.id)).size).toBe(PEOPLE.length);
    expect(new Set(PEOPLE.map(p => p.name.zh)).size).toBe(PEOPLE.length);
    for (const p of PEOPLE) {
      expect(ERAS.some(e => e.id === eraIdOfDyn(p.dyn)), `${p.id} era`).toBe(true);
      expect(p.span[0], p.id).toBeLessThanOrEqual(p.span[1]);
    }
    for (const e of EVENTS.filter(x => x.scope === 'china')) {
      for (const n of e.people ?? []) expect(personNamed(n.zh), `${e.id}: ${n.zh}`).toBeDefined();
    }
    expect(personNamed('隋文帝杨坚')?.id).toBe('yangjian');
    expect(personNamed('唐太宗李世民')?.id).toBe('lishimin');
    expect(personNamed('朱元璋（明太祖）')?.id).toBe('zhuyuanzhang');
    expect(personNamed('明成祖')?.id).toBe('zhudi');
    expect(personNamed('花木兰')).toBeUndefined();
  });
  it('keep people, era bands and rulers consistent with one another', () => {
    // a person's life overlaps the era band their card names (鲁肃, d. 217, is 东汉 like 周瑜, not 三国)
    for (const p of PEOPLE) {
      const era = ERAS.find(e => e.id === eraIdOfDyn(p.dyn))!;
      expect(p.span[1] >= era.start - 1 && p.span[0] <= era.end + 1, `${p.id} ${p.span} vs ${era.id}`).toBe(true);
    }
    // no name or alias belongs to two people, so personNamed() cannot pick the wrong one
    const owner = new Map<string, string>();
    for (const p of PEOPLE) for (const k of new Set([p.name.zh, ...p.aliases])) {
      expect(owner.get(k) ?? p.id, `${k}: ${owner.get(k)} and ${p.id}`).toBe(p.id);
      owner.set(k, p.id);
    }
    // a ruler's reign on the timeline lies within the life (or active span) of the person card it names
    for (const r of RULERS.filter(x => !x.name.zh.includes('·'))) {
      for (const n of r.name.zh.replace(/[（(].*?[）)]/g, ' ').split(/\s+/).filter(Boolean)) {
        const p = personNamed(n);
        if (p) expect(r.start >= p.span[0] && r.end <= p.span[1], `${r.name.zh} ${r.start}–${r.end} vs ${p.id} ${p.span}`).toBe(true);
      }
    }
  });
  it('mark the figures of legend and keep their spans in the textbook\'s bands', () => {
    // 七上 2024: 炎帝、黄帝 距今五六千年 (before 2000 → -4000…-3000); 尧舜禹 距今四千多年; 禹 founds 夏 c. -2070
    const legend = PEOPLE.filter(p => p.legend).map(p => p.id).sort();
    expect(legend).toEqual(['chiyou', 'dayu', 'houji', 'huangdi', 'shennong', 'shun', 'yandi', 'yao']);
    for (const id of ['shennong', 'yandi', 'huangdi', 'chiyou']) expect(PERSON.get(id)!.span, id).toEqual([-4000, -3000]);
    for (const id of ['yao', 'shun', 'houji', 'dayu']) {
      const [a, b] = PERSON.get(id)!.span;
      expect(a >= -2300 && b <= -2000, `${id} ${a}–${b}`).toBe(true);
    }
    expect(PERSON.get('dayu')!.span[0] < -2070 && PERSON.get('dayu')!.span[1] > -2070).toBe(true);
    // their journeys stay inside the span and print no precise years
    const legendJourneys = legend.flatMap(id => journeysOf(id));
    expect(legendJourneys.map(j => j.id).sort()).toEqual(['dayu', 'huangdi']);
    for (const j of legendJourneys) {
      const [a, b] = PERSON.get(j.person ?? j.id)!.span;
      for (const st of j.stops) expect(st.year >= a && st.year <= b, `${j.id} ${st.year}`).toBe(true);
      expect(j.span.zh, j.id).toMatch(/传说时代/);
      expect(j.span.zh, j.id).not.toMatch(/前\d/);
    }
  });
  it('follow at least one traveller through every era band', () => {
    for (const e of ERAS.filter(x => x.scope === 'china')) {
      expect(JOURNEYS.some(j => eraIdOfDyn(j.dyn) === e.id), e.id).toBe(true);
    }
  });
  it('sail the Western fleets of 1840–1860 as Western sailing warships, not Chinese galleys', () => {
    // a Western fleet is named British / French / Anglo-… in its label; an unlabelled fleet in a colour such a fleet
    // already used is the same fleet sailing on (the opium_war Yangtze leg)
    const western = /British|French|Anglo|English|American|Russian/;
    let seen = 0;
    for (const [id, steps] of Object.entries(STORIES)) {
      let y = 0;
      const colours = new Set<string>();
      for (const st of steps) {
        if (st.do === 'year') y = st.year;
        if (st.do !== 'fleet') continue;
        const isWest = st.label ? western.test(st.label.en) : !!st.color && colours.has(st.color);
        if (!isWest) continue;
        if (st.color) colours.add(st.color);
        if (y < 1840 || y > 1860) continue;
        seen++;
        expect(st.model, `${id} ${y}`).toBe('frigate');
        expect(st.style ?? 'sail', `${id} ${y}`).not.toBe('ironclad');
      }
    }
    expect(seen).toBeGreaterThanOrEqual(5);
    // the Second Opium War: the allies sail north to Dagu (at sea, undrawn), and gunboats steam up the Hai River
    const ymy = STORIES.yuanmingyuan;
    expect(ymy.some(s => s.do === 'fleet' && s.model === 'frigate' && !s.river && s.pts.at(-1)![1] > 38.5)).toBe(true);
    expect(ymy.some(s => s.do === 'fleet' && s.style === 'paddle' && s.river)).toBe(true);
  });

    it('open with a title, and unscripted wars stage a battle', () => {
    for (const [id, steps] of Object.entries(STORIES)) expect(steps.some(s => s.do === 'title'), id).toBe(true);
    const war = EVENTS.find(e => e.kind === 'war' && !e.story)!;
    const auto = storyOf(war);
    expect(auto.map(s => s.do)).toEqual(expect.arrayContaining(['title', 'army', 'clash', 'banner', 'caption']));
    const culture = storyOf(EVENTS.find(e => e.kind === 'culture' && !e.story)!);
    expect(culture.some(s => s.do === 'orbit')).toBe(true);
  });
  it('offer Play only for scripted stories and ones that move something on the map', () => {
    expect(EVENTS.filter(e => e.story).every(hasStory)).toBe(true);
    expect(EVENTS.filter(e => e.kind === 'war').every(hasStory)).toBe(true);
    expect(hasStory(EVENTS.find(e => e.kind === 'culture' && !e.story)!)).toBe(false);
  });
});

describe('dynasty scenery', () => {
  it('joins geographical landmarks to their map entry, but not nearby people or city-wide scenes', () => {
    expect(lifePlace(LIFE.find(l => l.id === 'taishan-tang')!)?.id).toBe('taishan');
    const bridge = LIFE.find(l => l.name.zh === '赵州桥')!;
    expect(lifePlace(bridge)?.id).toBe('zhaozhou');
    for (const l of LIFE.filter(l => l.kind === 'person')) expect(lifePlace(l)).toBeUndefined();
    expect(lifePlace({ ...bridge, lon: bridge.lon + 1 })).toBeUndefined();
    expect(mapName(PLACE.get('taishan')!, 700)?.zh).toBe('泰山');
    expect(placeName(PLACE.get('taishan')!, 700).en).toBe('Mount Tai');
    expect(PLACES.some(p => p.kind === 'city' && mapName(p, 700)?.zh.startsWith('乾封'))).toBe(true);
  });
  it('stands life items, landmarks and period-dressed people on the map, spaced apart and clear of the capital', () => {
    let total = 0;
    for (const era of ERAS.filter(x => x.scope === 'china')) {
      const items = sceneryOf(era);
      total += items.length;
      const cap = era.capital ? PLACE.get(era.capital) : undefined;
      const pts: { lon: number; lat: number; life?: unknown }[] = cap ? [...items, { ...cap, life: true }] : items;
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const gap = pts[i].life && pts[j].life ? 1.1 : 1.5;
        expect(Math.hypot(pts[i].lon - pts[j].lon, pts[i].lat - pts[j].lat), `${era.id} ${i}/${j}`).toBeGreaterThanOrEqual(gap - 1e-9);
      }
      for (const it of items) {
        if (it.life) {
          expect(it.life.era).toBe(era.id);
          if (it.lon !== it.life.lon || it.lat !== it.life.lat) expect(onLand(it.lon, it.lat), `${era.id} ${it.life.id}`).toBe(true);
          continue;
        }
        const e = EVENTS.find(x => x.id === it.event)!;
        if (it.lon !== e.lon || it.lat !== e.lat) expect(onLand(it.lon, it.lat), `${era.id} ${it.event}`).toBe(true);
        if (it.kind === 'landmark') expect(e.kind === 'war' || ['flag', 'army'].includes(it.model.kind), it.event).toBe(false);
        else expect(it.model.kind === 'person' && !!it.name?.zh, it.event).toBe(true);
      }
      const names = items.filter(i => i.kind === 'person').map(i => i.name!.zh);
      expect(new Set(names).size, era.id).toBe(names.length);
    }
    expect(total).toBeGreaterThan(200);
    const tang = sceneryOf(ERAS.find(x => x.id === 'tang')!);
    // 玄奘 stands once, as his journey's landmark, not again beside it
    expect(tang.filter(i => i.name?.zh === '玄奘' || i.event === 'xuanzang').length).toBe(1);
  });

  it('gives every subject its own model: one model never stands for two places or things', () => {
    const key = (m: { kind: string; hero?: unknown; style?: unknown }) => `${m.hero ?? m.kind}:${m.style ?? ''}`;
    const subjects = new Map<string, Set<string>>();
    const story = new Map<string, Set<string>>();
    const use = (to: Map<string, Set<string>>, m: { kind: string }, subject: string) => to.set(key(m), (to.get(key(m)) ?? new Set()).add(subject));
    for (const era of ERAS.filter(x => x.scope === 'china')) {
      const items = sceneryOf(era).filter(i => i.kind !== 'person' || i.model.hero);
      const keys = items.map(i => key(i.model));
      expect(new Set(keys).size, era.id).toBe(keys.length);
      for (const i of items) use(subjects, i.model, i.life?.name.zh ?? EVENTS.find(e => e.id === i.event)!.title.zh);
      if (era.capital) use(subjects, capitalModel(era), `capital ${era.capital}`);
    }
    for (const steps of Object.values(STORIES)) for (const st of steps) {
      if (st.do === 'spawn' && st.label && !['flag', 'scroll', 'army'].includes(st.model.kind)) use(story, st.model, st.label.zh);
    }
    const shared = (m: Map<string, Set<string>>) => [...m].filter(([, s]) => s.size > 1).map(([k, s]) => `${k} ← ${[...s].join(' / ')}`);
    expect(shared(subjects)).toEqual([]);
    expect(shared(story)).toEqual([]);
  });

  it('ranks each dynasty into a few key items, notable ones and details', () => {
    for (const era of ERAS.filter(x => x.scope === 'china')) {
      const items = sceneryOf(era);
      const key = items.filter(i => i.level === 1);
      expect(key.length, era.id).toBeLessThanOrEqual(MAX_KEY);
      expect(key.length, era.id).toBeGreaterThan(0);
      for (const i of key) expect(i.kind === 'person' || i.kind === 'building' || i.kind === 'landmark', era.id).toBe(true);
      // details: the curated tier-2 pieces and the people beside lesser events never lead
      for (const i of items) {
        const minor = !i.life && i.kind === 'person' && EVENTS.find(e => e.id === i.event)!.weight > 1;
        if (i.life?.tier === 2 || minor) expect(i.level, `${era.id} ${i.name?.zh}`).toBe(3);
      }
    }
    const tang = sceneryOf(ERAS.find(x => x.id === 'tang')!);
    expect(tang.filter(i => i.level === 1).length).toBe(MAX_KEY);
    expect(tang.some(i => i.level === 2) && tang.some(i => i.level === 3)).toBe(true);
    expect(sceneryOf(ERAS.find(x => x.id === 'qin')!).find(i => i.name?.zh === '秦始皇')?.level).toBe(1);
  });

  it('curates people, buildings and customs or foods for every China dynasty', () => {
    const ids = new Set<string>();
    for (const l of LIFE) {
      expect(ids.has(l.id), l.id).toBe(false);
      ids.add(l.id);
      expect(ERAS.some(e => e.id === l.era), l.id).toBe(true);
      expect(!!(l.name.zh && l.name.en && l.desc.zh && l.desc.en && l.wiki.zh && l.wiki.en), l.id).toBe(true);
      expect(l.lon > 70 && l.lon < 140 && l.lat > 15 && l.lat < 55, l.id).toBe(true);
    }
    for (const era of ERAS.filter(e => e.scope === 'china' && !e.lane)) {
      const kinds = new Set(lifeOf(era.id).map(l => l.kind));
      expect(kinds.has('person') && kinds.has('building') && (kinds.has('custom') || kinds.has('food')), era.id).toBe(true);
      expect(sceneryOf(era).filter(i => i.life).length, era.id).toBe(lifeOf(era.id).length);
    }
  });

  it('stands Mount Tai on its own spot in the dynasties of the feng-shan rites', () => {
    for (const id of ['qin', 'whan', 'tang', 'bsong']) {
      const t = sceneryOf(ERAS.find(e => e.id === id)!).find(i => i.life?.id === `taishan-${id}`);
      expect(t && [t.lon, t.lat], id).toEqual([117.1, 36.25]);
    }
  });
});

describe('chronicle content', () => {
  it('adds chronicle events, settlements and period-aware places', () => {
    expect(EVENTS.filter(e => e.source === 'chronicle').length).toBeGreaterThan(500);
    expect(PLACES.length).toBeGreaterThan(250);
    const j = PLACES.find(p => p.periodOnly && p.names?.length)!;
    expect(placeExists(j, j.names![0].from)).toBe(true);
    expect(placeExists(j, -3000)).toBe(false);
  });
  it('maps curated story polities onto imported regimes', () => {
    expect(polityMatches('qin', 'qin')).toBe(true);
    const tang = POLITIES.find(p => p.id.startsWith('j') && p.name.zh === '唐');
    if (tang) expect(polityMatches(tang.id, 'qin')).toBe(false);
    for (const [want, zh] of [['jin', '金'], ['qianqin', '前秦（苻坚一统北方）']]) {
      const r = POLITIES.find(p => /^j\d+$/.test(p.id) && p.name.zh === zh);
      if (r) expect(polityMatches(r.id, want), want).toBe(true);
    }
  });
  it('names reign eras in both languages', () => {
    expect(reignAt(627)?.label).toEqual({ zh: '唐太宗 · 贞观元年', en: 'Emp. Taizong · Zhenguan 1' });
    expect(reignAt(1662)?.label.zh).toBe('清圣祖 · 康熙元年');
    expect(reignAt(1950)).toBeUndefined();
  });
  it('dates great works and keeps them on stage', () => {
    expect(WORKS.some(w => w.kind === 'canal' && w.span[0] <= 610 && w.span[1] >= 610)).toBe(true);
    for (const w of WORKS) {
      bilingual(w.name, w.id);
      for (const l of w.lines) for (const [lon, lat] of l) expect(inStage(lon, lat), `${w.id} ${lon},${lat}`).toBe(true);
    }
  });
  it('provides rich lore for curated places, overview for eras, and biographies for curated figures', () => {
    for (const p of PLACES.filter(x => !/^(j\d+|settlement-|pass-)/.test(x.id))) {
      expect(p.lore, `place lore: ${p.id}`).toBeDefined();
      bilingual(p.lore!.tag, `place lore tag: ${p.id}`);
      bilingual(p.lore!.desc, `place lore desc: ${p.id}`);
    }
    for (const e of ERAS) {
      const text = e.overview ?? DYNASTIES.find(d => eraIdOfDyn(d.id) === e.id)?.summary;
      bilingual(text, `era overview: ${e.id}`);
    }
    for (const p of [...FIGURES, ...EXTRA_PEOPLE]) {
      bilingual(p.bio, `person bio: ${p.id}`);
    }
  });
  it('keeps place names, eras and city-adjacent scenery steady during timeline playback', () => {
    for (let y = -2070; y <= 2000; y++) {
      expect(eraAt(y), `eraAt(${y})`).toBeDefined();
    }
    for (const p of PLACES) {
      if (!p.names?.length) continue;
      let start = Infinity, end = -Infinity;
      for (const n of p.names) {
        if (n.from < start) start = n.from;
        if (n.to > end) end = n.to;
      }
      for (let y = Math.max(-2070, start); y <= Math.min(2000, end); y += 6) {
        expect(mapName(p, y), `${p.id} @ ${y}`).not.toBeNull();
      }
    }
    for (const era of ERAS.filter(e => e.scope === 'china')) {
      const cap = era.capital ? PLACE.get(era.capital) : undefined;
      for (const it of sceneryOf(era)) {
        expect(inStage(it.lon, it.lat), `${era.id} ${it.life?.id ?? it.event}`).toBe(true);
        if (cap) {
          expect(Math.hypot(it.lon - cap.lon, it.lat - cap.lat), `${era.id} ${it.life?.id ?? it.event} vs capital ${cap.id}`).toBeGreaterThanOrEqual(1.1 - 1e-9);
        }
        expect(onLand(it.lon, it.lat, 0.2), `${era.id} ${it.life?.id ?? it.event} footprint near water`).toBe(true);
      }
    }
  });
});

describe('pointGrid (importedPlaces at startup)', () => {
  // a seeded set of points over the stage, with repeats and points exactly a radius apart (ties and cell edges)
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  type P = { lon: number; lat: number };
  const pts: P[] = Array.from({ length: 3000 }, (_, i) => i % 50 === 0 ? { lon: 110, lat: 30 + (i % 3) * 0.12 } : { lon: 60 + rnd() * 90, lat: rnd() * 60 });
  const near = (a: P, b: P, d: number) => Math.abs(a.lon - b.lon) < d && Math.abs(a.lat - b.lat) < d;
  const scanNearest = (list: P[], lon: number, lat: number, d: number) => {
    let best: P | undefined, bd = d * d;
    for (const p of list) { const dd = (p.lon - lon) ** 2 + (p.lat - lat) ** 2; if (dd < bd) { bd = dd; best = p; } }
    return best;
  };

  it('answers as a scan of the list in the order the points were added', () => {
    const grid = pointGrid<P>(0.12);
    const added: P[] = [];
    for (const p of pts) {
      // (the grid grows while it is asked, as the settlement groups do)
      expect(grid.first(p, 0.12)).toBe(added.find(x => near(x, p, 0.12)));
      for (const d of [0.12, 0.3, 1]) expect(grid.nearest(p.lon + 0.05, p.lat - 0.05, d)).toBe(scanNearest(added, p.lon + 0.05, p.lat - 0.05, d));
      grid.add(p);
      added.push(p);
    }
  });

  it('reads only the points around a lookup, not the whole list', () => {
    let reads = 0;
    const counted = pts.map(p => ({ get lon() { reads++; return p.lon; }, lat: p.lat }));
    const grid = pointGrid(0.3, counted);
    reads = 0;
    for (const p of pts) grid.nearest(p.lon, p.lat, 0.3);
    // a scan reads every point for every lookup (3,000 × 3,000 = 9 million); the cells around a point hold a handful
    expect(reads).toBeLessThan(pts.length * 60);
  });
});
