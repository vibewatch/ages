import { describe, expect, it } from 'vitest';
import { JOURNEYS, WORKS } from '../../src/shared/data/corpus.ts';
import { STORIES, drawnLine, journeyLegs, journeyStory } from '../../src/shared/data/stories.ts';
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

/** The open-sea box a line passes through, if any (sampled every ~0.02°). */
function crossesSea(pts: LonLat[]): string | null {
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.02));
    for (let k = 0; k <= n; k++) {
      const x = a[0] + ((b[0] - a[0]) * k) / n, y = a[1] + ((b[1] - a[1]) * k) / n;
      const box = OPEN_SEA.find(([, x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);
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
    // the junk still sails to Nara: the sea leg is a step with its model, only undrawn
    const jz = STORIES.jianzhen.filter(s => s.do === 'route');
    expect(jz.some(s => s.do === 'route' && s.sea && s.model?.kind === 'junk' && s.pts.at(-1)![0] === 135.8)).toBe(true);
    expect(STORIES.zhenghe.some(s => s.do === 'fleet' && !s.river)).toBe(true);
  });
  it('for the known voyages', () => {
    // 法显 home by sea; 鉴真 to Hainan and to Japan; 马可·波罗 home by sea; 郑和 every voyage leg
    for (const zh of ['师子国', '牢山']) expect(stop('faxian', zh).every(r => r.sea), zh).toBe(true);
    for (const zh of ['明州', '振州', '阿儿奈波岛', '秋妻屋浦', '奈良']) expect(stop('jianzhen', zh).every(r => r.sea), zh).toBe(true);
    expect(stop('jianzhen', '端州').map(r => r.sea)).toEqual([false, true, false]);
    for (const zh of ['苏门答剌', '忽鲁模思']) expect(stop('marcopolo', zh).every(r => r.sea), zh).toBe(true);
    for (const zh of ['长乐太平港', '占城', '满剌加', '锡兰山', '古里', '忽鲁谟斯']) expect(stop('zhenghe', zh).every(r => r.sea), zh).toBe(true);
    // back up the Yangtze to Nanjing on the river
    expect(stop('zhenghe', '南京').map(r => r.sea)).toEqual([true, false]);
    // 苏轼 crosses the Qiongzhou Strait; 文天祥 sails from Tongzhou; 孙中山 to Tokyo; 邓小平 Shekou → Zhuhai
    expect(stop('sushi', '儋州').map(r => r.sea)).toEqual([false, true, false]);
    expect(stop('wentianxiang', '温州').map(r => r.sea)).toEqual([false, true]);
    expect(stop('sunzhongshan', '东京').every(r => r.sea)).toBe(true);
    expect(stop('dengxiaoping_south', '珠海').map(r => r.sea)).toEqual([false, true]);
    // a sea run is still travelled: the journey story keeps a step for it, with the traveller
    const fx = journeyStory(JOURNEYS.find(j => j.id === 'faxian')!);
    expect(fx.some(s => s.do === 'route' && s.sea && s.model?.kind === 'traveller')).toBe(true);
  });
  it('labels a journey on a leg that is drawn', () => {
    for (const j of JOURNEYS) {
      const labelled = journeyStory(j).filter(s => (s.do === 'route' || s.do === 'army') && s.label);
      expect(labelled.length, j.id).toBe(1);
      expect('sea' in labelled[0] && labelled[0].sea, j.id).toBeFalsy();
    }
  });
});
