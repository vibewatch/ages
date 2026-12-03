import type { EventKind, HistEvent, I18n, LonLat, ModelRecipe, Place, Polity, Snapshot, Wiki, Year } from './types.ts';
import { EXTRA_JOURNEYS, EXTRA_PEOPLE } from './journeys.ts';
import { FIGURES } from './figures.ts';
import { OWN_REPLACES } from './own.ts';
import { OWN_CONTENT } from './content/index.ts';
import { chronicleWiki } from './wiki-titles.ts';

/**
 * The chronicle content (src/shared/data/content/, our own; see docs/data/content.md): chronicle events, settlements
 * with period names, passes, city lore, people, journeys, reign eras (年号), walls / canals / routes and river labels.
 * This module normalises the records into the app's content model; curated data (events.ts, places.ts,
 * territories.ts) is merged with it and always wins on conflicts.
 */
interface Raw {
  source: { repo: string; sha: string; license: string };
  dynasties: { id: string; name: I18n; short: I18n; start: Year; end: Year; color: string; seat: I18n; summary: I18n }[];
  timeline: { id: string; dyn: string; start: Year; end: Year; title: I18n; note?: I18n }[];
  polities: { id: string; name: I18n; color: string | null; role: string }[];
  milestones: { id: string; dyn: string; year: Year; title: I18n; site: I18n; lon: number; lat: number; map?: boolean }[];
  landmarks: { id: string; dyn: string; year: Year; title: I18n; site: I18n; lon: number; lat: number }[];
  settlements: { dyn: string; name: I18n; modern: I18n; lon: number; lat: number; from: Year; to: Year; capital?: boolean; minor?: boolean; note?: I18n }[];
  passes: { id: string; name: I18n; modern: I18n; lon: number; lat: number; from?: Year; to?: Year; focus?: Year; range: I18n; desc: I18n }[];
  cities: { modern: I18n; lon: number; lat: number; tag: I18n; desc: I18n }[];
  gazetteer: { name: I18n; aliases: string[]; modern: I18n; lon: number; lat: number }[];
  people: Person[];
  journeys: Journey[];
  reigns: [Year, string, number, string, string, string][];
  regional: { regime: I18n; polities: string[]; until: Year; spans: [Year, string, number, string, string, string][] }[];
  works: Work[];
  rivers: RiverLabel[];
  music: { name: I18n; mp3: string; ogg: string }[];
}
// every list is our own now; the imported territorial phases and their polities are gone
const J: Raw = { source: { repo: 'own', sha: '', license: 'GPL-3.0' }, timeline: [], polities: [], ...OWN_CONTENT };

/**
 * A stop of a journey. The leg into it runs from the previous stop (or `from`) through `via`; `sea` marks the leg, or
 * the listed segments of [start, ...via, stop] (0 = start → first point), as going by sea: no line is drawn there.
 */
export interface JourneyStop {
  year: Year; era: I18n; name: I18n; modern: I18n; lon: number; lat: number; via?: LonLat[]; from?: LonLat; sea?: true | number[];
  title: I18n; desc: I18n; quote?: I18n;
}
/** A historical journey (秦始皇东巡, 张骞通西域, 玄奘西行 …) told stop by stop; `person` (default: `id`) is its traveller. */
export interface Journey { id: string; dyn: string; color: string; short: I18n; title: I18n; span: I18n; stops: JourneyStop[]; person?: string }
/** A great work: wall, canal, road or route, drawn as a line through its active years (never a sea lane: no maritime lines). */
export interface Work { id: string; kind: 'wall' | 'canal' | 'road' | 'route' | string; name: I18n; span: [Year, Year]; summary: I18n; label: LonLat | null; lines: LonLat[][] }
/**
 * A historical figure; `fl` marks a span that is only their active period, `alive` a living person (span ends today),
 * `legend` a figure of the 传说时代 (炎帝, 黄帝, 尧, 舜, 禹 …): the span only places them on the timeline (the textbook's
 * 距今五六千年 / 四千多年) and the card shows 传说时代 instead of years.
 */
export interface Person { id: string; name: I18n; title: I18n; dyn: string; span: [Year, Year]; aliases: string[]; tokens: string[]; fl?: boolean; alive?: boolean; legend?: boolean; bio?: I18n }
interface Dynasty { id: string; name: I18n; short: I18n; start: Year; end: Year; color: string; seat: I18n; summary: I18n }

export const DYNASTIES: Dynasty[] = J.dynasties;
/** Imported dynasty ids that differ from the app's era ids. */
const DYN_ERA: Record<string, string> = { xihan: 'whan', donghan: 'ehan', xijin: 'wjin', dongjin: 'ejin', beisong: 'bsong', nansong: 'nsong' };
/** The era band (ERAS id) a person's or journey's `dyn` belongs to. */
export const eraIdOfDyn = (dyn: string): string => DYN_ERA[dyn] ?? dyn;
/** Imported and curated journeys, oldest first. */
export const JOURNEYS: Journey[] = [...J.journeys, ...EXTRA_JOURNEYS].sort((a, b) => a.stops[0].year - b.stops[0].year);
export const journeysOf = (personId: string): Journey[] => JOURNEYS.filter(j => (j.person ?? j.id) === personId);
export const WORKS: Work[] = J.works;
// 王莽 founded his own dynasty, the 新 era band
export const PEOPLE: Person[] = [...J.people.map(p => p.id === 'wangmang' ? { ...p, dyn: 'xin' } : p), ...EXTRA_PEOPLE, ...FIGURES];
/** A river or lake name on the map; `from` / `to` bound the years its course or water existed. */
export interface RiverLabel { name: I18n; lon: number; lat: number; kind: string; from?: Year; to?: Year }
export const RIVER_LABELS: RiverLabel[] = J.rivers;
export const MUSIC = J.music;
export const PERSON = new Map(PEOPLE.map(p => [p.id, p]));
/**
 * Wikipedia titles for people whose bare name is a disambiguation page (or no page) there; null: no article in that
 * language (the reader then finds one through the other language's interlanguage link, if any).
 */
const PERSON_WIKI: Record<string, { zh?: string; en?: string | null }> = {
  pekingman: { zh: '北京猿人' }, yao: { en: 'Emperor Yao' }, shun: { en: 'Emperor Shun' }, houji: { zh: '后稷 (人物)' },
  likui: { en: 'Li Kui (legalist)' }, zhuangzi: { en: 'Zhuang Zhou' }, xunzi: { en: 'Xunzi (philosopher)' },
  libing: { en: 'Li Bing (Qin)' }, wangjian: { en: 'Wang Jian (Qin)' }, zhangliang: { en: 'Zhang Liang (Western Han)' },
  luxun: { en: 'Lu Xun (Eastern Wu)' }, huhanye: { en: 'Huhanye' }, mayuan: { en: 'Ma Yuan (Han dynasty)' }, wangjun: { en: 'Wang Jun (Jin dynasty)' },
  liuyuan: { en: 'Liu Yuan (Han-Zhao)' }, wangmeng: { en: 'Wang Meng (Former Qin)' }, fujian: { en: 'Fu Jian (337–385)' },
  liuyu: { en: 'Emperor Wu of Song' }, yangjian: { en: 'Emperor Wen of Sui' }, lichun: { zh: '李春 (隋朝)', en: null },
  'wangbo-sui': { en: null }, limi: { zh: '李密 (隋朝)', en: 'Li Mi (Sui dynasty)' }, lijing: { en: 'Li Jing (Tang dynasty)' },
  wangbo: { en: 'Wang Bo (poet)' }, jianzhen: { en: 'Jianzhen' }, yixing: { en: 'Yi Xing' }, liyu_nt: { en: 'Li Yu (Southern Tang)' },
  liuyong: { en: 'Liu Yong (Song dynasty)' }, zhangzai: { zh: '张载 (北宋)' }, chengyi: { en: 'Cheng Yi (philosopher)' },
  ligang: { en: 'Li Gang (Song dynasty)' }, mengyuanlao: { en: 'Dongjing Meng Hua Lu' }, sabanzhida: { zh: '萨迦·班智达' },
  tuotuo: { en: "Toqto'a (Yuan dynasty)" }, liuji: { zh: '刘伯温', en: 'Liu Bowen' }, songli: { zh: '宋礼 (尚书)', en: null },
  lizhi: { en: 'Li Zhi (philosopher)' }, yixin: { en: 'Prince Gong' }, zhangjian: { en: 'Zhang Jian (businessman)' },
  wangzhen: { zh: '王祯 (元朝)', en: 'Wang Zhen (inventor)' }, chenyi: { en: 'Chen Yi (marshal)' },
};
/** The Wikipedia article on a person: their name, unless that is ambiguous there. */
export function personWiki(p: Person): Wiki {
  const o = PERSON_WIKI[p.id];
  const pick = (v: string | null | undefined, name: string) => v === null ? undefined : v ?? name;
  return { zh: pick(o?.zh, p.name.zh), en: pick(o?.en, p.name.en) };
}
const BY_NAME = new Map<string, Person>();
for (const p of PEOPLE) BY_NAME.set(p.name.zh, p);
for (const p of PEOPLE) for (const a of p.aliases) if (!BY_NAME.has(a)) BY_NAME.set(a, p);
const NAME_KEYS = [...BY_NAME.keys()].filter(k => k.length >= 2 && /^[\u4e00-\u9fff·]+$/.test(k)).sort((a, b) => b.length - a.length);
/**
 * The person a Chinese name refers to: the name itself or an alias, either part of 「朱元璋（明太祖）」, or a known
 * name that opens or closes a longer label (隋文帝杨坚 → 杨坚, 唐太宗李世民 → 唐太宗).
 */
export function personNamed(zh: string): Person | undefined {
  const hit = BY_NAME.get(zh);
  if (hit) return hit;
  const m = /^(.+?)[（(](.+?)[）)]$/.exec(zh.trim());
  if (m) return personNamed(m[1].trim()) ?? personNamed(m[2].trim());
  for (const k of NAME_KEYS) if (zh.length >= k.length + 2 && (zh.startsWith(k) || zh.endsWith(k))) return BY_NAME.get(k);
  return undefined;
}
/** The imported dynasty record for an era band (matched by its Chinese name). */
export const dynastyOfEra = (nameZh: string): Dynasty | undefined => DYNASTIES.find(d => d.name.zh === nameZh);

// ------------------------------------------------------------------ polities and snapshots

/** Polities without a tint (neighbours) are drawn in a neutral earth tone. */
const NEIGHBOR_TINT = '#a87a4c';
export const IMPORTED_POLITIES: Polity[] = J.polities.map(p => ({ id: p.id, name: p.name, color: p.color ?? NEIGHBOR_TINT, role: p.role as Polity['role'] }));

/** Dated phases from 403 BCE to 1949; `regions` are filled from the shape store when it has loaded. */
// eras with our own maps (own.ts) drop the imported phases
export const IMPORTED_SNAPSHOTS: Snapshot[] = J.timeline.filter(t => !OWN_REPLACES.has(t.dyn)).map(t => ({
  id: t.id, scope: 'china', year: t.start, end: t.end, dyn: t.dyn, title: t.title, note: t.note, regions: [], shapes: t.id,
}));
// a dynasty's last phase and the next dynasty's first can share their boundary year: the new dynasty takes the next year
for (let i = 1; i < IMPORTED_SNAPSHOTS.length; i++) {
  const a = IMPORTED_SNAPSHOTS[i - 1], b = IMPORTED_SNAPSHOTS[i];
  if (b.year <= a.year) b.year = a.year + 1;
}

// ------------------------------------------------------------------ reign eras

const CN = '〇一二三四五六七八九';
function cnNum(n: number): string {
  if (n === 1) return '元';
  if (n < 10) return CN[n];
  if (n < 20) return '十' + (n % 10 ? CN[n % 10] : '');
  if (n < 100) return CN[Math.floor(n / 10)] + '十' + (n % 10 ? CN[n % 10] : '');
  return String(n);
}
interface Reign { era: string; eraEn: string; year: number; ruler: I18n; label: I18n }
const mkReign = (s: Raw['reigns'][number], y: Year): Reign => {
  const n = s[2] + (y - s[0]) - (s[0] < 0 && y > 0 ? 1 : 0);
  const era = s[1];
  return {
    era, eraEn: s[5], year: n, ruler: { zh: s[3], en: s[4] },
    label: { zh: `${s[3]} · ${era}${cnNum(n)}年`, en: `${s[4]} · ${s[5] ? `${s[5]} ${n}` : `reign year ${n}`}` },
  };
};
/** The orthodox reign era (年号) in force in a year, e.g. 汉武帝 · 元狩二年; undefined before 841 BCE gaps or after 1912. */
export function reignAt(y: Year): Reign | undefined {
  const R = J.reigns;
  if (!R.length || y < R[0][0] || y > 1911) return undefined;
  let lo = 0, hi = R.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (R[m][0] <= y) lo = m; else hi = m - 1; }
  return mkReign(R[lo], y);
}
/** Reign eras of rival regimes in force in a year (蜀汉, 孙吴, 辽, 金, 西夏 …). */
export function regionalReignsAt(y: Year): { regime: I18n; reign: Reign }[] {
  const out: { regime: I18n; reign: Reign }[] = [];
  for (const t of J.regional) {
    if (y > t.until || !t.spans.length || y < t.spans[0][0]) continue;
    let s = t.spans[0];
    for (const x of t.spans) if (x[0] <= y) s = x;
    out.push({ regime: t.regime, reign: mkReign(s, y) });
  }
  return out;
}

// ------------------------------------------------------------------ events

const near = (a: { lon: number; lat: number }, b: { lon: number; lat: number }, d: number) => Math.abs(a.lon - b.lon) < d && Math.abs(a.lat - b.lat) < d;

/** Classifies a chronicle headline. */
export function kindOf(zh: string, year: Year): EventKind {
  if (year >= 1840 && /革命|起义|运动|共产党|红军|长征|解放|武装/.test(zh)) return 'revolution';
  if (/之战|战役|之役|大战|会战|攻|伐|破|围|灭|征|叛|起兵|兵变|兵败|陷落|屠城|击败|入侵|反击|北伐|南征|西征|东征|平定|讨/.test(zh)) return 'war';
  if (/变法|改革|新政|改制|均田|两税|一条鞭|摊丁|科举|废除|推行|颁布|颁行|律|制度|改土归流|设.{0,4}(都护|行省|郡县)/.test(zh)) return 'reform';
  if (/历法|算|天文|发明|印刷|造纸|火药|指南|地动|医|本草|农书|天工|水运仪|测量|卫星|航天|飞船|火箭|探月|射电|望远镜|原子弹|氢弹|核试验|杂交水稻/.test(zh)) return 'science';
  if (/和亲|出使|使团|结盟|会盟|和议|和约|朝贡|册封|条约|互市|通好|遣使|求和|入贡|外交关系|建交|联合声明/.test(zh)) return 'diplomacy';
  if (/运河|漕|盐|铁|丝路|商|贸|市舶|钱|币|茶|屯田|开垦|水利|堰|渠|(?<!香)港/.test(zh)) return 'economy'; // a port, not 香港
  if (/著|撰|编|诗|书法|画|佛|道教|儒|寺|石窟|经|学|书院|戏|乐|史记|典|文/.test(zh)) return 'culture';
  return 'politics';
}

/**
 * The model for a chronicle headline. Keyword rules carry year guards so no model appears before its age (no stone-arch
 * bridge for a 1957 steel bridge, no wooden galley for an aircraft carrier, no 人民英雄纪念碑 for a Qing accession) and
 * skip names that merely contain a keyword (淮海战役, 神舟 飞船, 陈桥/瓦桥, 关羽/关中/关东, 大秦寺).
 */
export function modelOf(zh: string, kind: EventKind, year: Year): ModelRecipe | undefined {
  const k = (kind2: string, style?: string): ModelRecipe => (style ? { kind: kind2, year, style } : { kind: kind2, year });
  // space flight first (神舟 contains 舟, 飞船 contains 船); the Long March 1 for 1970, the 2F otherwise
  if (year >= 1960 && /神舟|嫦娥|飞船|卫星|航天|火箭|探月|空间站/.test(zh)) return k('rocket', /神舟|载人/.test(zh) ? 'shenzhou' : year < 1990 ? 'launch' : 'cz2f');
  if (year >= 1861 && /船政局|制造局|制造总局|军械所|机器局/.test(zh)) return k('factory', 'jiangnan'); // Qing arsenals and shipyards
  if (year >= 1950 && /汽车/.test(zh)) return k('factory', 'faw');
  if (year >= 1950 && /油田/.test(zh)) return k('factory', 'daqing');
  if (year >= 1876 && /铁路/.test(zh)) return k('train'); // its year picks steam, a 东风 diesel or CRH (trainVariant in rich2.ts)
  if (year >= 1950 && /水利枢纽|大坝|水电站/.test(zh)) return k('dam');
  if (year >= 1950 && /奥运/.test(zh)) return k('stadium');
  if (year >= 1979 && /世博会|博览会|经济特区|浦东/.test(zh)) return k('skyline', /深圳|经济特区/.test(zh) ? 'shenzhen' : undefined);
  if (/水师|舰|(?<!淮)海战|海军|(?<!飞)船|(?<!神)舟|下西洋|航海|出海|市舶/.test(zh)) {
    // every ship model is wooden (楼船 galley, fire ship, 福船 junk, river boat): an ironclad navy (1860s–1940s) borrows
    // the 甲午 galley with steam funnels; nothing for a modern navy (辽宁舰) or a steamship company (招商局)
    if (year >= 1840) return year < 1950 && /舰队|水师|海战|海军/.test(zh) ? k('warship', 'jiawu') : undefined;
    if (kind === 'war') return k(/焚|火/.test(zh) ? 'fireship' : year < 1100 ? 'warship' : 'junk');
    return k(/漕|渡江|渡河/.test(zh) ? 'boat' : 'junk');
  }
  if (/长城|筑城|城墙/.test(zh)) return k('wall');
  if (/卢沟桥/.test(zh)) return k('bridge', 'lugou');
  if (year < 1840 && /(?<![陈瓦])桥/.test(zh)) return k('bridge'); // the 赵州桥 stone arch; 陈桥(驿) and 瓦桥(关) are place names
  if (/运河|渠|堰/.test(zh)) return k('weir');
  if (/(?<!大秦)寺|佛|塔|石窟/.test(zh)) return k('pagoda'); // 大秦寺 was a Nestorian church
  if (kind === 'war' && /(?<![海机])关(?![中东西羽系税])|瓦桥/.test(zh)) return k('gate'); // a pass, not 关中/关东/关羽/海关
  if (kind === 'war') {
    if (year >= 1912) return k('cannon', 'field'); // a modern field gun, not the Qing 红衣大炮
    return k(year >= 1840 ? 'cannon' : /骑|匈奴|突厥|蒙古|契丹|女真/.test(zh) ? 'rider' : 'army');
  }
  if (kind !== 'diplomacy' && /称帝|即位|建立|建国|定都|迁都|登基|立国|开国/.test(zh)) return year < 1912 ? k('palace') : undefined;
  if (kind === 'culture' || kind === 'reform' || (kind === 'science' && year < 1900)) return k('scroll');
  if (/丝路|西域|商队/.test(zh)) return k('camel');
  if (kind === 'diplomacy') return k('flag');
  return undefined;
}

/** A short title: the clause before the first colon / semicolon (or the headline when it is already short). */
export function shortTitle(s: I18n): I18n {
  const cut = (t: string, seps: RegExp, max: number) => {
    const head = t.split(seps)[0].trim();
    if (head && head.length <= max) return head;
    return t.length <= max ? t : t.slice(0, max - 1).replace(/[，,、\s]+$/, '') + '…';
  };
  return { zh: cut(s.zh, /[：:；;，]/, 18), en: cut(s.en, /[:;]| — | – /, 64) };
}

// people's name tokens (2+ characters) by their first character, for peopleIn (one pass over a headline, not every token)
let tokensByChar: Map<string, { t: string; i: number }[]> | undefined;
/** People whose tokens the headline names, in PEOPLE order (at most 4); nobody born after the event counts (永乐城 in 1082
 * is not 朱棣's 永乐). */
function peopleIn(zh: string, year: Year): Person[] | undefined {
  if (!tokensByChar) {
    tokensByChar = new Map();
    PEOPLE.forEach((p, i) => { for (const t of p.tokens) if (t.length > 1) { const l = tokensByChar!.get(t[0]); if (l) l.push({ t, i }); else tokensByChar!.set(t[0], [{ t, i }]); } });
  }
  const hit = new Set<number>();
  for (let k = 0; k < zh.length; k++) for (const x of tokensByChar.get(zh[k]) ?? []) if (zh.startsWith(x.t, k) && year >= PEOPLE[x.i].span[0] - (PEOPLE[x.i].fl || PEOPLE[x.i].legend ? 40 : 0)) hit.add(x.i);
  return hit.size ? [...hit].sort((a, b) => a - b).slice(0, 4).map(i => PEOPLE[i]) : undefined;
}

/** Chronicle milestones and landmark events, minus those already told by a curated event (same year ±1, nearby). */
export function importedEvents(curated: HistEvent[]): HistEvent[] {
  const all = [...J.milestones, ...J.landmarks];
  const kept: typeof all = [];
  // (filed by year, so an entry is checked only against those of its own and the neighbouring years)
  const keptIn = new Map<Year, typeof all>(), curatedIn = new Map<Year, HistEvent[]>();
  for (const c of curated) { const y = Math.floor(c.year), l = curatedIn.get(y); if (l) l.push(c); else curatedIn.set(y, [c]); }
  const told = (m: (typeof all)[number]) => {
    const y = Math.floor(m.year);
    for (let d = -1; d <= 1; d++) if (curatedIn.get(y + d)?.some(c => Math.abs(c.year - m.year) <= 1 && near(c, m, 1.5))) return true;
    return false;
  };
  for (const m of all) {
    if (keptIn.get(m.year)?.some(k => near(k, m, 0.5))) continue;
    if (told(m)) continue;
    kept.push(m);
    const l = keptIn.get(m.year);
    if (l) l.push(m); else keptIn.set(m.year, [m]);
  }
  return kept.map(m => {
    const kind = kindOf(m.title.zh, m.year);
    const site = m.site.zh ? m.site : undefined;
    const title = shortTitle(m.title);
    const who = peopleIn(m.title.zh, m.year);
    const people = who?.map(p => p.name);
    // an article on the event itself where one is listed (a headline is rarely a title), else the first person named
    const wiki = chronicleWiki(m.title.zh) ?? (who ? personWiki(who[0]) : undefined);
    return {
      id: m.id, scope: 'china', year: m.year, kind, lon: m.lon, lat: m.lat, weight: 3,
      title,
      summary: site ? { zh: `${m.title.zh}（${site.zh}）`, en: `${m.title.en} (${site.en})` } : m.title,
      points: site ? [site] : [], curriculum: [], model: modelOf(m.title.zh, kind, m.year), people,
      wiki, source: 'chronicle', site, headline: m.title, mapChange: ('map' in m && m.map === true) || undefined,
    } satisfies HistEvent;
  });
}

// ------------------------------------------------------------------ places

/**
 * Sites abandoned after their last recorded name (by modern site, or a pass's name): ruined capitals and forts. A living
 * city keeps its last recorded name until 1912 when its later name is not in the records; these do not.
 */
export const GONE = new Set([
  '蒙古国哈拉和林', '内蒙古正蓝旗', '内蒙古宁城', '黑龙江宁安渤海镇', '陕西靖边',
  '重庆合川钓鱼城', '内蒙古额济纳', '阳关', '萧关',
]);

/**
 * Points filed in square cells, so a lookup within `d` of a point reads only the cells around it (importedPlaces ran
 * ~2,200 settlements against every group and place found so far: a quarter of a second at startup on a slow phone).
 * Answers are those of a scan of the whole list in the order the points were added.
 */
export function pointGrid<T extends { lon: number; lat: number }>(cell: number, items: T[] = []) {
  type Entry = { p: T; i: number };
  const cells = new Map<number, Entry[]>();
  let n = 0;
  // (one number per cell: column and row offset into a range far wider than the globe at any cell size used here)
  const key = (x: number, y: number) => (x + 1e6) * 4e6 + (y + 1e6);
  const add = (p: T) => {
    const k = key(Math.floor(p.lon / cell), Math.floor(p.lat / cell)), l = cells.get(k), e = { p, i: n++ };
    if (l) l.push(e); else cells.set(k, [e]);
  };
  /** visits every point that might lie within `d` (a cell's margin on each side, so rounding at a cell edge loses none) */
  const around = (lon: number, lat: number, d: number, visit: (e: Entry) => void) => {
    const x0 = Math.floor((lon - d) / cell) - 1, x1 = Math.floor((lon + d) / cell) + 1;
    const y0 = Math.floor((lat - d) / cell) - 1, y1 = Math.floor((lat + d) / cell) + 1;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      const l = cells.get(key(x, y));
      if (l) for (const e of l) visit(e);
    }
  };
  for (const p of items) add(p);
  return {
    add,
    /** the first point added that lies within `d` on both axes (as list.find(x => near(x, at, d))) */
    first(at: { lon: number; lat: number }, d: number): T | undefined {
      let best: Entry | undefined;
      around(at.lon, at.lat, d, e => { if ((!best || e.i < best.i) && near(e.p, at, d)) best = e; });
      return best?.p;
    },
    /** the nearest point closer than `d` (the first added of equally near ones) */
    nearest(lon: number, lat: number, d: number): T | undefined {
      let best: Entry | undefined, bd = d * d;
      around(lon, lat, d, e => {
        const dd = (e.p.lon - lon) ** 2 + (e.p.lat - lat) ** 2;
        if (dd < bd || (dd === bd && best && e.i < best.i)) { bd = dd; best = e; }
      });
      return best?.p;
    },
  };
}

/**
 * Settlements grouped by location, each with its names by period (from the dynasty records), capital years and notes;
 * strategic passes; city lore. A settlement near a curated place enriches it instead of adding a duplicate label.
 */
export function importedPlaces(curated: Place[]): Place[] {
  const out: Place[] = [];
  const all = [...curated];
  const curatedGrid = pointGrid(0.3, curated);
  // settlements → places
  const groups: { lon: number; lat: number; items: Raw['settlements'] }[] = [];
  const groupGrid = pointGrid<(typeof groups)[number]>(0.12);
  for (const s of J.settlements) {
    const g = groupGrid.first(s, 0.12);
    if (g) g.items.push(s);
    else { const ng = { lon: s.lon, lat: s.lat, items: [s] }; groups.push(ng); groupGrid.add(ng); }
  }
  let n = 0;
  for (const g of groups) {
    g.items.sort((a, b) => a.from - b.from);
    const names: NonNullable<Place['names']> = [];
    for (const s of g.items) {
      const last = names[names.length - 1];
      if (last && last.name.zh === s.name.zh && s.from <= last.to + 1) last.to = Math.max(last.to, s.to);
      else names.push({ from: s.from, to: s.to, name: s.name });
    }
    const capital = g.items.filter(s => s.capital).map(s => [s.from, s.to] as [Year, Year]);
    const notes = g.items.filter(s => s.note).map(s => ({ from: s.from, to: s.to, text: s.note! }));
    const first = g.items[0];
    const c = curatedGrid.nearest(g.lon, g.lat, 0.3);
    // the same place under a name the curated one gives (乌垒 for 轮台), or a town at the curated city's own site; a
    // neighbouring town (镇江 by 扬州, 邺 by 安阳, 基隆 by 台北) keeps its own label rather than lending its names
    const known = (zh: string) => !!c && (zh === c.name.zh || zh.startsWith(c.name.zh + '（') || !!c.names?.some(x => x.name.zh === zh || x.name.zh.startsWith(zh + '（')));
    const sameLandmark = c && (c.name.zh === first.modern.zh || names.some(s => known(s.name.zh)));
    if ((c?.kind === 'city' && near(c, g, 0.12)) || sameLandmark) {
      // enrich the curated place: periods it lacks, notes
      c.notes = [...(c.notes ?? []), ...notes];
      c.periods = [...(c.periods ?? []), ...names];
      // and the capital years it lacks (邺 under Northern Qi, 番禺 under Nanyue, 长安 under Western Wei): spans that do
      // not overlap one it already gives, abutting ones joined so one reign is one entry
      if (c.kind === 'city' && capital.length) {
        const own = c.capital ?? [];
        const extra = capital.filter(([a, b]) => !own.some(([x, y]) => a <= y && b >= x)).sort((x, y) => x[0] - y[0]);
        const joined: [Year, Year][] = [];
        for (const s of extra) {
          const last = joined[joined.length - 1];
          if (last && s[0] <= last[1] + 1) last[1] = Math.max(last[1], s[1]); else joined.push([s[0], s[1]]);
        }
        if (joined.length) c.capital = [...own, ...joined].sort((x, y) => x[0] - y[0]);
      }
      continue;
    }
    const p: Place = {
      // Keep existing j-IDs stable when separating a settlement previously merged into a nearby landmark.
      id: c ? `settlement-${g.lon}-${g.lat}` : `j${n++}`, scope: 'china', lon: g.lon, lat: g.lat, kind: 'city', name: first.modern.zh ? first.modern : first.name, names,
      capital: capital.length ? capital : undefined, tier: capital.length ? 2 : 3, minor: g.items.every(s => s.minor) || undefined,
      periodOnly: true, gone: GONE.has(first.modern.zh) || undefined, notes: notes.length ? notes : undefined, modern: first.modern,
    };
    out.push(p);
    all.push(p);
  }
  // passes
  const passGrid = pointGrid(0.15, curated.filter(x => x.kind === 'pass'));
  for (const ps of J.passes) {
    const p: Place = {
      id: `pass-${ps.id}`, scope: 'china', lon: ps.lon, lat: ps.lat, kind: 'pass', name: ps.name, tier: 3, modern: ps.modern,
      names: ps.from !== undefined ? [{ from: ps.from, to: ps.to ?? 2100, name: ps.name }] : undefined, periodOnly: ps.from !== undefined || undefined, gone: GONE.has(ps.name.zh) || undefined,
      lore: { tag: ps.range, desc: ps.desc },
    };
    const c = passGrid.nearest(ps.lon, ps.lat, 0.15);
    if (c) { c.lore ??= p.lore; continue; }
    out.push(p);
    all.push(p);
  }
  // city lore (a lore city added here is matched by the ones after it)
  const cityGrid = pointGrid(0.35, all.filter(p => p.kind === 'city'));
  for (const cl of J.cities) {
    const c = cityGrid.nearest(cl.lon, cl.lat, 0.35);
    const lore = { tag: cl.tag, desc: cl.desc };
    if (c) { c.lore ??= lore; c.modern ??= cl.modern; continue; }
    const p: Place = { id: `city-${out.length}`, scope: 'china', lon: cl.lon, lat: cl.lat, kind: 'city', name: cl.modern, tier: 3, lore, modern: cl.modern };
    out.push(p);
    all.push(p);
    cityGrid.add(p);
  }
  // gazetteer aliases (古称) for search, when the gazetteer entry names the same place
  const allGrid = pointGrid(0.3, all);
  for (const g of J.gazetteer) {
    const c = allGrid.nearest(g.lon, g.lat, 0.3);
    if (!c) continue;
    const known = new Set([c.name.zh, c.modern?.zh, ...(c.names ?? []).map(x => x.name.zh), ...(c.periods ?? []).map(x => x.name.zh)]);
    if ([g.name.zh, ...g.aliases].some(a => known.has(a))) c.aliases = [...new Set([...(c.aliases ?? []), g.name.zh, ...g.aliases])];
  }
  return out;
}
