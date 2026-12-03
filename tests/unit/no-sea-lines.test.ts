import { describe, expect, it } from 'vitest';
import { JOURNEYS, WORKS } from '../../src/shared/data/corpus.ts';
import type { JourneyStop } from '../../src/shared/data/corpus.ts';
import { STORIES, TRAVELLER, drawnLine, journeyLegs, journeyStory, legPoints, runDurations, seaCraft, travellerModel } from '../../src/shared/data/stories.ts';
import type { LonLat, StoryStep } from '../../src/shared/data/types.ts';

/**
 * No maritime lines (owner's rule, for every map: territory maps, works, stories and journeys). Sea legs are flagged
 * in the data (`sea` on route/army steps and journey stops; fleets draw only on rivers) and are travelled without a
 * line. This is no coastline model: a handful of boxes lie wholly in open water, and no drawn line may pass through
 * one; the known voyages must keep their sea legs flagged.
 */
const OPEN_SEA: [string, number, number, number, number][] = [
  // name, lon min, lat min, lon max, lat max
  ['Bohai', 119.3, 38.4, 120.5, 39.4],
  ['Yellow Sea', 121.5, 33.5, 124.5, 36.4],
  ['East China Sea', 123.0, 27.5, 127.0, 31.0],
  ['Taiwan Strait', 119.4, 24.0, 120.3, 25.0],
  ['South China Sea', 112.0, 14.0, 118.0, 20.0],
  ['Gulf of Tonkin', 107.2, 18.5, 108.4, 20.5],
  ['Hangzhou Bay', 121.0, 30.35, 121.8, 30.55],
  ['Lingding Sea', 113.65, 22.28, 113.75, 22.42],
  ['Strait of Malacca', 99.5, 3.8, 100.3, 4.6],
  ['Bay of Bengal', 84.0, 10.0, 92.0, 18.0],
  ['Arabian Sea', 60.0, 12.0, 70.0, 20.0],
  ['off Shikoku', 132.0, 31.5, 135.0, 32.8],
];

/** Boxes wholly on land, which a ship at sea (a sea leg, or a fleet off the rivers) must not sail through. */
const INLAND: [string, number, number, number, number][] = [
  ['Malay Peninsula', 101.5, 3.5, 102.8, 5.0],
  ['Fujian', 116.5, 25.0, 118.4, 27.0],
  ['Zhejiang', 119.0, 28.0, 120.4, 29.9],
  ['Guangdong', 111.0, 23.6, 115.0, 25.0],
  ['Guangxi', 106.5, 22.5, 110.0, 24.5],
  ['Jiangsu', 118.0, 32.5, 120.0, 34.0],
  ['Shandong', 117.0, 35.5, 119.0, 37.0],
  ['Korea', 126.8, 35.5, 128.5, 37.5],
  ['Kyushu', 130.6, 32.2, 131.3, 33.2],
  ['Shikoku', 133.0, 33.4, 134.0, 33.9],
  ['Sri Lanka', 80.3, 6.8, 81.3, 8.0],
  ['South India', 77.0, 9.0, 78.5, 11.0],
];

/** The open-sea box a line passes through, if any (sampled every ~0.02°). */
function crossesSea(pts: LonLat[], boxes = OPEN_SEA): string | null {
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.02));
    for (let k = 0; k <= n; k++) {
      const x = a[0] + ((b[0] - a[0]) * k) / n, y = a[1] + ((b[1] - a[1]) * k) / n;
      const box = boxes.find(([, x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);
      if (box) return `${box[0]} at ${x.toFixed(2)},${y.toFixed(2)}`;
    }
  }
  return null;
}

const lines = (steps: StoryStep[]): LonLat[][] => steps.map(drawnLine).filter((l): l is LonLat[] => !!l);
const stop = (id: string, zh: string) => {
  const j = JOURNEYS.find(x => x.id === id)!;
  const i = j.stops.findLastIndex(s => s.name.zh === zh);
  expect(i, `${id} ${zh}`).toBeGreaterThan(0);
  return journeyLegs(j.stops[i - 1], j.stops[i]);
};

describe('no line is drawn across the sea', () => {
  it('in any story', () => {
    for (const [id, steps] of Object.entries(STORIES)) for (const l of lines(steps)) expect(crossesSea(l), id).toBeNull();
  });
  it('in any journey', () => {
    for (const j of JOURNEYS) for (const l of lines(journeyStory(j))) expect(crossesSea(l), j.id).toBeNull();
  });
  it('among the great works (no sea lanes)', () => {
    for (const w of WORKS) {
      expect(w.kind, w.id).not.toBe('sea');
      for (const l of w.lines) expect(crossesSea(l), w.id).toBeNull();
    }
  });
  it('fleets draw only on rivers; sea legs keep the traveller moving', () => {
    expect(drawnLine({ do: 'fleet', pts: [[121, 31], [122, 30]], dur: 1 })).toBeNull();
    expect(drawnLine({ do: 'fleet', pts: [[114, 30.4], [113.9, 29.9]], dur: 1, river: true })).not.toBeNull();
    expect(drawnLine({ do: 'route', pts: [[121, 31], [122, 30]], dur: 1, sea: true })).toBeNull();
    // the junk still sails to the landing in Kyushu and through the Inland Sea: sea legs are steps with their model, only
    // undrawn; Nara is reached overland from 难波津
    const jz = STORIES.jianzhen.filter(s => s.do === 'route');
    expect(jz.some(s => s.do === 'route' && s.sea && s.model?.kind === 'junk' && s.pts.at(-1)![0] === 130.2)).toBe(true);
    expect(jz.some(s => s.do === 'route' && !s.sea && s.pts.at(-1)![0] === 135.8)).toBe(true);
    expect(STORIES.zhenghe.some(s => s.do === 'fleet' && !s.river)).toBe(true);
  });
  it('for the known voyages', () => {
    // 法显 home by sea; 鉴真 to Hainan and to Japan; 马可·波罗 home by sea; 郑和 every voyage leg
    expect(stop('faxian', '师子国').every(r => r.sea)).toBe(true);
    expect(stop('faxian', '牢山').map(r => r.sea)).toEqual([false, true]);
    for (const zh of ['振州', '阿儿奈波岛', '秋妻屋浦']) expect(stop('jianzhen', zh).every(r => r.sea), zh).toBe(true);
    // down the Yangtze to the sea; overland from the landing to 太宰府, then (per the 东征传: 太宰府 → 难波 → 平城京) by
    // sea through the Seto Inland Sea and overland from 难波津 to Nara. The Inland Sea is sea, not land, though the coarse
    // terrain land mask (scenery.ts) may fill parts of it in: no box here covers it either way.
    expect(stop('jianzhen', '明州').map(r => r.sea)).toEqual([false, true]);
    expect(stop('jianzhen', '太宰府').map(r => r.sea)).toEqual([false]);
    expect(stop('jianzhen', '奈良').map(r => r.sea)).toEqual([false, true, false]);
    expect(stop('jianzhen', '端州').map(r => r.sea)).toEqual([false, true, false]);
    for (const zh of ['苏门答剌', '忽鲁模思']) expect(stop('marcopolo', zh).every(r => r.sea), zh).toBe(true);
    for (const zh of ['长乐太平港', '占城', '满剌加', '锡兰山', '古里', '忽鲁谟斯']) expect(stop('zhenghe', zh).every(r => r.sea), zh).toBe(true);
    // back up the Yangtze to Nanjing on the river
    expect(stop('zhenghe', '南京').map(r => r.sea)).toEqual([true, false]);
    // 苏轼 crosses the Qiongzhou Strait; 文天祥 sails from Tongzhou; 孙中山 to Tokyo; 邓小平 Shekou → Zhuhai
    expect(stop('sushi', '儋州').map(r => r.sea)).toEqual([false, true, false]);
    expect(stop('wentianxiang', '温州').map(r => r.sea)).toEqual([false, true]);
    expect(stop('sunzhongshan', '东京').every(r => r.sea)).toBe(true);
    // 1924: by sea from Canton through Shanghai and Kobe to Tianjin, then to Beijing
    expect(stop('sunzhongshan', '北京').map(r => r.sea)).toEqual([true, false]);
    expect(stop('dengxiaoping_south', '珠海').map(r => r.sea)).toEqual([false, true]);
    // a sea run is still travelled: the journey story keeps a step for it, with the traveller (in a boat)
    const fx = journeyStory(JOURNEYS.find(j => j.id === 'faxian')!);
    expect(fx.some(s => s.do === 'route' && s.sea && s.model?.kind === 'traveller' && s.model.mount === 'boat')).toBe(true);
  });
  it('a traveller crosses the sea in a vessel, never on a land mount', () => {
    const marco = TRAVELLER.marcopolo as Exclude<(typeof TRAVELLER)[string], 'army' | { army: unknown }>;
    // on land the journey's own figure: the camel
    expect(travellerModel(marco, 1275, false)).toEqual({ kind: 'traveller', year: 1275, ...marco });
    // Song to the Opium War: an ocean-going junk flying the journey's colour
    expect(travellerModel(marco, 1291, true, '#1e8449')).toEqual({ kind: 'junk', color: '#1e8449' });
    expect(seaCraft(marco, 960).kind).toBe('junk');
    // before (法显, 鉴真's era) and after: the same figure in the same dress, standing in a small boat, no pack camel
    const early = seaCraft(marco, 412);
    expect(early).toMatchObject({ kind: 'traveller', year: 412, mount: 'boat', robe: marco.robe, person: '马可·波罗' });
    expect('pack' in early).toBe(false);
    expect(seaCraft({ role: 'ruler', mount: 'foot', person: '孙中山', year: 1912 }, 1895)).toMatchObject({ kind: 'traveller', mount: 'boat', year: 1912 });
    // a traveller who already goes by boat keeps it
    const jz = TRAVELLER.jianzhen as Exclude<(typeof TRAVELLER)[string], 'army' | { army: unknown }>;
    expect(seaCraft(jz, 753)).toEqual({ kind: 'traveller', year: 753, ...jz });
    // every journey: sea runs ride a vessel, land runs the journey's figure
    const vessel = (m: { kind: string; mount?: unknown }) => m.kind === 'junk' || m.mount === 'boat';
    for (const j of JOURNEYS) {
      for (const s of journeyStory(j)) {
        if (s.do === 'army') expect(s.sea, `${j.id}: an army journey has no sea run`).toBeFalsy();
        if (s.do !== 'route' || !s.model) continue;
        if (s.sea) expect(vessel(s.model), `${j.id} sea run`).toBe(true);
        else expect(s.model.kind, j.id).toBe('traveller');
      }
    }
  });
  it('sails no ship across the land', () => {
    for (const [id, steps] of Object.entries(STORIES)) for (const s of steps) {
      if ((s.do === 'route' || s.do === 'army') && s.sea && s.pts) expect(crossesSea(s.pts, INLAND), id).toBeNull();
      if (s.do === 'fleet' && !s.river) expect(crossesSea(s.pts, INLAND), id).toBeNull();
    }
    for (const j of JOURNEYS) j.stops.forEach((s, i) => {
      if (i) for (const r of journeyLegs(j.stops[i - 1], s)) if (r.sea) expect(crossesSea(r.pts, INLAND), `${j.id} ${s.name.zh}`).toBeNull();
    });
  });
  it('labels a journey on a leg that is drawn', () => {
    for (const j of JOURNEYS) {
      const labelled = journeyStory(j).filter(s => (s.do === 'route' || s.do === 'army') && s.label);
      expect(labelled.length, j.id).toBe(1);
      expect('sea' in labelled[0] && labelled[0].sea, j.id).toBeFalsy();
    }
  });
});

describe('journey legs split into land and sea runs', () => {
  const at = (lon: number, lat: number, more: Partial<JourneyStop> = {}) => ({ lon, lat, ...more }) as JourneyStop;
  const A = at(110, 30);

  it('splits [start, ...via, stop] by segment, runs sharing their joining point', () => {
    const s = at(116, 30, { via: [[112, 30], [113, 30], [114, 30]], sea: [1, 2] });
    expect(journeyLegs(A, s)).toEqual([
      { pts: [[110, 30], [112, 30]], sea: false },
      { pts: [[112, 30], [113, 30], [114, 30]], sea: true },
      { pts: [[114, 30], [116, 30]], sea: false },
    ]);
    expect(journeyLegs(A, at(116, 30, { via: [[112, 30]], sea: true }))).toEqual([{ pts: [[110, 30], [112, 30], [116, 30]], sea: true }]);
    expect(journeyLegs(A, at(116, 30, { via: [[112, 30]] }))).toEqual([{ pts: [[110, 30], [112, 30], [116, 30]], sea: false }]);
    // the last segment alone; `from` replaces the previous stop as the start
    expect(journeyLegs(A, at(116, 30, { from: [111, 31], via: [[112, 30]], sea: [1] }))).toEqual([
      { pts: [[111, 31], [112, 30]], sea: false },
      { pts: [[112, 30], [116, 30]], sea: true },
    ]);
  });

  it('flags only segments that exist', () => {
    for (const j of JOURNEYS) j.stops.forEach((s, i) => {
      if (i === 0 || !Array.isArray(s.sea)) return;
      const segs = legPoints(j.stops[i - 1], s).length - 1;
      expect(s.sea.length, `${j.id} ${s.name.zh}`).toBeGreaterThan(0);
      for (const k of s.sea) expect(Number.isInteger(k) && k >= 0 && k < segs, `${j.id} ${s.name.zh} segment ${k} of ${segs}`).toBe(true);
    });
  });

  it('shares a leg’s time by length, with a short beat at least, adding up to the whole', () => {
    const sum = (xs: number[]) => xs.reduce((a, x) => a + x, 0);
    expect(runDurations([{ pts: [[0, 0], [5, 0]] }], 4)).toEqual([4]);
    // a narrow strait between two long land runs still gets its beat, and the total is unchanged
    const d = runDurations([{ pts: [[0, 0], [6, 0]] }, { pts: [[6, 0], [6.1, 0]] }, { pts: [[6.1, 0], [10, 0]] }], 7);
    expect(sum(d)).toBeCloseTo(7, 9);
    expect(d[1]).toBeGreaterThanOrEqual(0.8);
    expect(d[0]).toBeGreaterThan(d[2]);
    // many runs in a short leg: the beat shrinks rather than overrunning the leg
    const many = runDurations(Array.from({ length: 5 }, (_, i) => ({ pts: [[i, 0], [i + 0.01, 0]] as LonLat[] })), 2.5);
    expect(sum(many)).toBeCloseTo(2.5, 9);
    for (const x of many) expect(x).toBeGreaterThan(0);
    // zero-length runs: an even split, never NaN
    expect(runDurations([{ pts: [[1, 1], [1, 1]] }, { pts: [[1, 1], [1, 1]] }], 3)).toEqual([1.5, 1.5]);
  });

  it('a journey story travels every run in order, each with a finite time', () => {
    for (const j of JOURNEYS) {
      const moves = journeyStory(j).filter(s => s.do === 'route' || s.do === 'army');
      const runs = j.stops.slice(1).flatMap((s, i) => journeyLegs(j.stops[i], s));
      expect(moves.length, j.id).toBe(runs.length);
      moves.forEach((m, i) => {
        expect(m.do === 'route' || m.do === 'army' ? m.pts : null, j.id).toEqual(runs[i].pts);
        expect(!!('sea' in m && m.sea), `${j.id} run ${i}`).toBe(runs[i].sea);
        expect(m.do === 'route' || m.do === 'army' ? Number.isFinite(m.dur) && m.dur > 0 : false, j.id).toBe(true);
      });
    }
  });
});
