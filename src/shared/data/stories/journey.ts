import type { Journey, JourneyStop } from '../corpus.ts';
import type { I18n, LonLat, ModelRecipe, StoryStep, Troops } from '../types.ts';

/**
 * Who travels on a journey: marching armies for campaigns, otherwise one traveller dressed for the period (the
 * `traveller` model takes its costume from the role and the stop's year): Zhang Qian as a Han envoy holding the 节 with
 * a pack camel, Xuanzang as a pilgrim monk on foot under a bamboo 笈, Li Bai in 软脚幞头 with sword and wine gourd, Su
 * Shi in a tall 东坡巾 on a donkey, Wang Yangming in a Ming scholar's 四方平定巾.
 */
export const TRAVELLER: Record<string, 'army' | { army: Troops } | Omit<ModelRecipe, 'kind'>> = {
  qinshihuang: { role: 'ruler', mount: 'horse', coat: '#1e1c1a', robe: '#1c1b20', trim: '#b83226', gear: 'sword' },
  zhugeliang: 'army',
  zhangqian: { role: 'scholar', mount: 'horse', coat: '#8a5a32', gear: 'jie', pack: true },
  xuanzang: { role: 'monk', mount: 'foot', gear: 'ji', robe: '#7a5c3e', trim: '#9b3a22' },
  libai: { role: 'scholar', mount: 'horse', coat: '#e6dccb', robe: '#ece6d6', trim: '#5b6472', gear: 'sword' },
  sushi: { role: 'scholar', mount: 'donkey', robe: '#5a4a3a', trim: '#2f3b45', hat: 'fangjin', gear: 'scroll' },
  wangyangming: { role: 'scholar', mount: 'horse', coat: '#5a3a22', robe: '#2f4a6b', trim: '#1f2937', hat: 'fangjin' },
  // curated journeys (journeys.ts): Peking Man with a firebrand, Yu with his spade, Fu Hao's war chariot with the 钺,
  // Liu Xiu on the ox he first rode to war, Jianzhen's ship, Marco Polo's camel, the Long March's rifle columns …
  paleo_trail: { role: 'scholar', mount: 'foot', gear: 'torch', person: '北京人', year: -500_000 },
  huangdi: { role: 'ruler', mount: 'chariot', gear: 'axe', person: '黄帝', year: -3000 },
  dayu: { role: 'ruler', mount: 'foot', gear: 'spade', person: '大禹', year: -2100 },
  fuhao: { role: 'general', mount: 'chariot', gear: 'axe', person: '妇好', female: true, year: -1200 },
  zhougong: { role: 'scholar', mount: 'chariot', gear: 'scroll', person: '周公', year: -1040 },
  kongzi: { role: 'scholar', mount: 'chariot', coat: '#7a5a3c', person: '孔子', year: -500 },
  chonger: { role: 'ruler', mount: 'chariot', gear: 'spear', person: '晋文公', year: -636 },
  quyuan: { role: 'scholar', mount: 'foot', robe: '#2f4f3a', trim: '#a3b18a', hat: 'tongtian', person: '屈原' },
  qinshihuang_east: { role: 'ruler', mount: 'chariot', coat: '#1e1c1a', trim: '#b83226', person: '秦始皇' },
  huoqubing: { army: 'horse' },
  simaqian: { role: 'scholar', mount: 'horse', gear: 'scroll', person: '司马迁', year: -110 },
  liuxiu: { role: 'ruler', mount: 'ox', person: '刘秀', year: 23 },
  banchao: { role: 'general', mount: 'horse', gear: 'jie', person: '班超' },
  caocao: { role: 'ruler', mount: 'horse', gear: 'sword', person: '曹操', year: 200 },
  wangjun: { role: 'general', mount: 'boat', gear: 'sword', person: '王濬' },
  faxian: { role: 'monk', mount: 'foot', gear: 'ji', robe: '#8a5a2e', person: '法显' },
  xiaowendi: { role: 'ruler', mount: 'horse', person: '北魏孝文帝', year: 494 },
  yangdi: { role: 'ruler', mount: 'boat', person: '隋炀帝' },
  jianzhen: { role: 'monk', mount: 'boat', person: '鉴真' },
  chairong: { role: 'ruler', mount: 'horse', gear: 'sword', person: '柴荣' },
  fanzhongyan: { role: 'scholar', mount: 'horse', gear: 'scroll', person: '范仲淹' },
  yuefei: { role: 'general', mount: 'horse', gear: 'spear', person: '岳飞' },
  wentianxiang: { role: 'scholar', mount: 'horse', gear: 'sword', person: '文天祥', year: 1270 },
  abaoji: { role: 'ruler', mount: 'horse', gear: 'sword', eth: 'steppe', person: '耶律阿保机' },
  xiaochuo: { role: 'ruler', mount: 'horse', female: true, eth: 'steppe', person: '萧绰' },
  yuanhao: { role: 'ruler', mount: 'camel', person: '李元昊' },
  aguda: { role: 'ruler', mount: 'horse', gear: 'spear', person: '完颜阿骨打' },
  qiuchuji: { role: 'scholar', mount: 'horse', coat: '#d6cfc2', person: '丘处机', year: 1222 },
  marcopolo: { role: 'scholar', mount: 'camel', hat: 'beret', robe: '#7f1d1d', trim: '#d6b25e', pack: true, person: '马可·波罗' },
  zhenghe: { role: 'scholar', mount: 'boat', person: '郑和' },
  xuxiake: { role: 'scholar', mount: 'foot', person: '徐霞客' },
  linzexu: { role: 'scholar', mount: 'horse', gear: 'scroll', person: '林则徐' },
  zuozongtang: { role: 'general', mount: 'horse', gear: 'sword', person: '左宗棠' },
  sunzhongshan: { role: 'ruler', mount: 'foot', person: '孙中山', year: 1912 },
  changzheng: { army: 'gun' },
  dengxiaoping_south: { role: 'ruler', mount: 'foot', person: '邓小平', year: 1992 },
};

/**
 * The line a step paints on the map, if any: routes and armies unless they go by sea, fleets only on a river, and
 * works being built. (An army given only `from`/`to` is a short bowed arrow between them.)
 */
export function drawnLine(st: StoryStep): LonLat[] | null {
  switch (st.do) {
    case 'route': return st.sea ? null : st.pts;
    case 'army': return st.sea ? null : st.pts && st.pts.length >= 2 ? st.pts : [st.from ?? st.pts![0], st.to ?? st.pts![st.pts!.length - 1]];
    case 'fleet': return st.river ? st.pts : null;
    case 'build': return st.pts;
    default: return null;
  }
}

const pathLength = (pts: LonLat[]): number => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

/** The points of the leg into stop `s`: from the previous stop (or `s.from`) through `s.via` to `s`. */
export const legPoints = (prev: JourneyStop, s: JourneyStop): LonLat[] => [s.from ?? [prev.lon, prev.lat], ...(s.via ?? []), [s.lon, s.lat]];

/**
 * The leg from `prev` to stop `s`, as [start, ...via, stop], split into runs over land and by sea (`s.sea`: the whole
 * leg, or the listed segments). Sea runs are travelled without a line: no line is drawn across the sea. Consecutive
 * runs share their joining point.
 */
export function journeyLegs(prev: JourneyStop, s: JourneyStop): { pts: LonLat[]; sea: boolean }[] {
  const pts = legPoints(prev, s);
  const atSea = (k: number) => s.sea === true || (Array.isArray(s.sea) && s.sea.includes(k));
  const runs: { pts: LonLat[]; sea: boolean }[] = [];
  for (let k = 0; k < pts.length - 1; k++) {
    const last = runs[runs.length - 1];
    if (last && last.sea === atSea(k)) last.pts.push(pts[k + 1]);
    else runs.push({ pts: [pts[k], pts[k + 1]], sea: atSea(k) });
  }
  return runs;
}

/**
 * A leg's time (`dur` seconds) shared among its runs by length, each run getting at least a short beat (0.8 s, less when
 * there are many runs) so a narrow strait is still seen being crossed; the shares always add up to `dur`.
 */
export function runDurations(runs: { pts: LonLat[] }[], dur: number): number[] {
  const n = runs.length, floor = Math.min(0.8, dur / (2 * n));
  const lens = runs.map(r => pathLength(r.pts)), total = lens.reduce((a, l) => a + l, 0);
  return lens.map(l => floor + (dur - n * floor) * (total > 0 ? l / total : 1 / n));
}

/** Ocean-going 福船-type junks (the `junk` model) carry sea crossings from the Song to the Opium War. */
const JUNK_YEARS: [number, number] = [960, 1840];

/**
 * What a journey's traveller (`who`, a `traveller` recipe without its kind) rides on a sea run in `year`: a traveller who
 * already goes by boat keeps it; from the Song to the Opium War an ocean-going junk (pennant in the journey's `color`);
 * otherwise the same figure, in the same dress, standing in a small sailing boat. Never a land mount on the water.
 */
export function seaCraft(who: Omit<ModelRecipe, 'kind'>, year: number, color?: string): ModelRecipe {
  if (who.mount === 'boat') return { kind: 'traveller', year, ...who };
  if (year >= JUNK_YEARS[0] && year < JUNK_YEARS[1]) return { kind: 'junk', ...(color ? { color } : {}) };
  // a boat has no room for the pack camel
  const { pack: _pack, ...rest } = who;
  return { kind: 'traveller', year, ...rest, mount: 'boat' };
}

/** The traveller's model on one run of a journey leg into a stop of `year`: its land figure, or a vessel at sea. */
export const travellerModel = (who: Omit<ModelRecipe, 'kind'>, year: number, sea: boolean, color?: string): ModelRecipe =>
  sea ? seaCraft(who, year, color) : { kind: 'traveller', year, ...who };

/**
 * A journey (张骞通西域, 玄奘西行, 苏轼贬谪 …) as a 3D story: the traveller crosses the map stop by stop, leaving a
 * trail; each stop raises a banner, tells what happened there and quotes the sources.
 */
export function journeyStory(j: Journey): StoryStep[] {
  const who = TRAVELLER[j.id] ?? { role: 'scholar', mount: 'horse' };
  const st = j.stops;
  const read = (t: I18n, min = 4): number => Math.min(9, Math.max(min, t.zh.length / 15));
  const steps: StoryStep[] = [
    { do: 'year', year: st[0].year },
    { do: 'title', text: j.title, sub: j.span, dur: 3.6, par: true },
    { do: 'fly', lon: st[0].lon, lat: st[0].lat - 0.8, dist: 24, tilt: 0.86, dur: 2.6 },
  ];
  // far out, the stage's east edge stops the camera centring over Japan (it slides west and the Japanese end of the
  // leg falls off-screen), so a view reaching that far east stays closer in
  const far = (lons: number[], d: number): number => (Math.max(...lons) > 128 ? 40 : d);
  // the journey's name labels its first leg drawn on land (no line, so no label, at sea)
  const named = st.findIndex((s, i) => i > 0 && journeyLegs(st[i - 1], s).some(r => !r.sea));
  st.forEach((s, i) => {
    if (i > 0) {
      const prev = st[i - 1];
      const pts = legPoints(prev, s);
      const lons = pts.map(p => p[0]), lats = pts.map(p => p[1]);
      const span = Math.max((Math.max(...lons) - Math.min(...lons)) * 0.8, Math.max(...lats) - Math.min(...lats));
      const dur = Math.min(7, Math.max(2.5, span * 0.6));
      steps.push({ do: 'fly', lon: (Math.min(...lons) + Math.max(...lons)) / 2, lat: (Math.min(...lats) + Math.max(...lats)) / 2 - span * 0.12,
        dist: Math.min(far(lons, 56), Math.max(16, span * 2.2 + 10)), tilt: 0.85, dur: 2, par: true });
      if (s.year !== prev.year) steps.push({ do: 'year', year: s.year });
      // a leg in runs over land (drawn) and by sea (the traveller boards a vessel, no line), each taking its share of the time
      const runs = journeyLegs(prev, s), durs = runDurations(runs, dur);
      // the named leg carries the journey's name on its first run over land
      const lab = i === named ? runs.findIndex(r => !r.sea) : -1;
      runs.forEach((r, ri) => {
        const extra = { ...(r.sea ? { sea: true } : {}), ...(ri === lab ? { label: j.short } : {}) };
        steps.push(who === 'army' || 'army' in who
          ? { do: 'army', pts: r.pts, color: j.color, dur: durs[ri], count: 26, unit: who === 'army' ? 'mixed' : who.army as Troops, keep: true, trail: true, ...extra }
          : { do: 'route', pts: r.pts, color: j.color, dur: durs[ri], keep: true, trail: true, model: travellerModel(who, s.year, r.sea, j.color), ...extra });
      });
    }
    steps.push(
      { do: 'banner', lon: s.lon, lat: s.lat, text: s.name, sub: s.title, color: j.color, dur: 6 },
      { do: 'caption', text: s.desc, dur: read(s.desc, 5) },
    );
    if (s.quote) steps.push({ do: 'caption', text: s.quote, dur: read(s.quote) });
  });
  const lons = st.map(s => s.lon), lats = st.map(s => s.lat);
  const span = Math.max((Math.max(...lons) - Math.min(...lons)) * 0.8, Math.max(...lats) - Math.min(...lats));
  steps.push(
    { do: 'fly', lon: (Math.min(...lons) + Math.max(...lons)) / 2, lat: (Math.min(...lats) + Math.max(...lats)) / 2 - span * 0.12,
      dist: Math.min(far(lons, 58), Math.max(24, span * 1.9 + 12)), tilt: 0.84, dur: 2.6 },
    { do: 'orbit', deg: 25, dur: 5, par: true },
    { do: 'caption', text: j.title, dur: 4 },
  );
  return steps;
}
