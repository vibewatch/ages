import type { Era, HistEvent, I18n, Place } from '../data/types.ts';

export type Hit =
  | { type: 'year'; id: string; label: I18n; year: number; score: number }
  | { type: 'event'; id: string; label: I18n; year: number; score: number }
  | { type: 'era'; id: string; label: I18n; year: number; score: number }
  | { type: 'place'; id: string; label: I18n; score: number; sub?: I18n }
  | { type: 'person'; id: string; label: I18n; score: number; sub?: I18n }
  | { type: 'journey'; id: string; label: I18n; score: number }
  | { type: 'life'; id: string; label: I18n; score: number; sub?: I18n }
  | { type: 'lesson'; id: string; label: I18n; score: number; sub?: I18n }
  | { type: 'trail'; id: string; label: I18n; score: number; sub?: I18n }
  | { type: 'episode'; id: string; label: I18n; year: number; score: number };

interface SearchPerson { id: string; name: I18n; title: I18n; aliases: string[] }
interface SearchJourney { id: string; title: I18n; short: I18n }
interface SearchLife { id: string; name: I18n; desc: I18n }
/** `unitTitle`: the title of the textbook unit the lesson teaches (中华人民共和国成立和社会主义制度建立), when it differs from the lesson's */
interface SearchLesson { id: string; title: I18n; blurb: I18n; sub?: I18n; unitTitle?: I18n }
interface SearchTrail { id: string; title: I18n; subtitle: I18n }
interface SearchEpisode { id: string; title: I18n; question: I18n; span: [number, number]; terms?: { term: I18n }[] }

/**
 * Traditional → simplified for the characters a learner is likely to type in a history query (漢朝, 鴉片戰爭, 長安,
 * 孫中山…). Pairs; only one-to-one mappings (乾, 著, 隻 and the like are left alone). Applied to both sides, so a
 * character the index itself happens to use still matches.
 */
const TRAD_PAIRS =
  '漢汉國国東东開开戰战爭争齊齐趙赵韓韩晉晋遼辽華华鴉鸦亂乱變变運运動动義义會会黨党軍军長长張张劉刘陳陈楊杨鄭郑孫孙鄧邓蔣蒋嶽岳飛飞關关諸诸馬马莊庄吳吴備备權权時时號号稱称後后興兴隸隶書书詩诗詞词畫画經经學学歷历曆历紀纪傳传記记錄录誌志論论語语說说讀读寫写筆笔紙纸術术藥药醫医農农業业稅税錢钱銀银鐵铁銅铜舊旧條条約约與与於于為为這这個个們们來来從从對对將将獨独衛卫護护鬥斗監监門门問问間间閉闭闖闯陽阳陰阴陸陆隊队際际階阶雙双雜杂難难雲云電电靈灵頭头題题顏颜風风餘余館馆驛驿騎骑體体髮发發发鳳凤鳥鸟鹽盐麗丽黃黄龍龙龜龟萬万葉叶蘇苏薩萨蘭兰處处蠻蛮見见規规親亲覺觉觀观計计訂订討讨訓训許许設设詔诏試试誠诚調调談谈請请謀谋謝谢證证識识議议讓让豐丰貢贡財财貨货貴贵貿贸賀贺資资賦赋賢贤賣卖賞赏質质贊赞軌轨載载輕轻輔辅輪轮輸输轉转辦办辭辞進进遠远遷迁選选遺遗邊边鄉乡鄰邻釋释鈔钞錦锦鍾钟鐘钟鑄铸鑑鉴鑒鉴閩闽闕阙陣阵陝陕隴陇險险雖虽離离靜静響响順顺須须領领頒颁顯显養养駐驻驅驱驗验魯鲁鮮鲜鴻鸿麥麦齋斋寧宁實实寶宝審审專专尋寻導导屬属島岛峽峡嶺岭帥帅帶带幣币廣广廟庙廢废彈弹復复複复徵征恆恒惡恶愛爱慶庆憲宪應应懷怀戲戏擊击據据擴扩敗败敵敌數数斷断極极樂乐樓楼樞枢樹树橋桥機机歐欧歸归殘残殺杀氣气決决沒没滅灭滬沪滿满濟济澤泽灣湾災灾烏乌無无熱热營营獄狱獻献現现環环產产畢毕當当盡尽盧卢眾众礦矿禮礼禪禅種种窮穷競竞築筑範范簡简糧粮紅红級级納纳紡纺終终組组結结絕绝絲丝統统綠绿維维綱纲網网線线編编縣县總总織织繼继續续羅罗習习聖圣聯联聲声職职肅肃艦舰藝艺虛虚衝冲裝装製制襲袭覽览觸触訪访話话認认課课講讲譯译費费賓宾購购車车輩辈遊游過过達达違违還还鎮镇閣阁隨随隱隐項项預预顧顾類类飲饮驚惊鳴鸣團团啟启凱凯釗钊騫骞倫伦愷恺煬炀綢绸圓圆園园廈厦瀋沈內内嚴严則则鄲郸鄴邺賈贾協协參参區区單单圍围圖图報报場场奧奥屢屡憑凭攜携殲歼滄沧節节紂纣綏绥繡绣聶聂臺台颱台蕭萧薊蓟譚谭軻轲轅辕閻阎闔阖閭闾韜韬頡颉駿骏驍骁鯤鲲鵬鹏鸞鸾龕龛僅仅優优傑杰價价億亿儀仪偉伟債债僑侨兒儿兩两冊册剛刚劃划劇剧劍剑勝胜勞劳勢势勸劝匯汇卻却厲厉縱纵呂吕員员喪丧堯尧墳坟壇坛壩坝壓压壯壮壽寿夢梦奪夺奮奋婦妇宮宫寬宽寵宠廬庐強强徹彻懲惩擁拥擔担斬斩曉晓棄弃榮荣構构槍枪歡欢毀毁漁渔溫温煙烟爾尔犧牺獲获璽玺瓊琼盜盗礙碍禍祸禦御積积竊窃籌筹粵粤紛纷給给緊紧罷罢膠胶臨临舉举蓮莲藍蓝蠶蚕衆众裏里訴诉誕诞諫谏諭谕譽誉豬猪貫贯貪贪賜赐賴赖贏赢跡迹踐践躍跃較较輝辉轄辖轟轰辯辩遞递邁迈醜丑錯错鎖锁閒闲閑闲闊阔霧雾韋韦頌颂顆颗餅饼饑饥馮冯駕驾騰腾驟骤鬆松鬍胡魚鱼鶴鹤點点齡龄龔龚壘垒滯滞瀾澜濤涛濱滨灘滩爐炉牆墙獎奖療疗確确碼码穩稳紹绍絡络綜综縮缩繩绳繪绘纖纤膽胆臉脸艙舱蒼苍蘆芦蝦虾蟲虫誘诱謠谣豈岂賠赔趨趋軟软鈴铃銳锐鋪铺錫锡鍋锅閘闸闡阐雋隽韻韵頓顿頻频飄飘飽饱駁驳駱骆騷骚鯨鲸鴿鸽鶯莺鷹鹰麵面黴霉';
const TRAD = new Map<string, string>();
for (let i = 0; i + 1 < TRAD_PAIRS.length; i += 2) if (TRAD_PAIRS[i] !== TRAD_PAIRS[i + 1]) TRAD.set(TRAD_PAIRS[i], TRAD_PAIRS[i + 1]);
const TRAD_RE = new RegExp(`[${[...TRAD.keys()].join('')}]`, 'g');

/**
 * Lower case, no diacritics (Lü → lu), simplified characters, American -ization (modernisation = modernization), and no
 * spaces, punctuation or symbols (Xi’an = Xian, 《史记》 = 史记).
 */
export const norm = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(TRAD_RE, c => TRAD.get(c) ?? c).replace(/isation/g, 'ization').replace(/[\s\p{P}\p{S}]/gu, '');

/** Parses a year query such as "-221", "前221年", "公元前221", "221 BCE", "755", or "1405年". */
export function parseYearQuery(raw: string): number | null {
  const s = raw.trim();
  if (!s) return null;
  let m = /^(?:公元)?前\s*(\d{1,7})\s*年?$/i.exec(s);
  if (m) {
    const n = -Number(m[1]);
    return n >= -1_700_000 && n < 0 ? n : null;
  }
  m = /^(\d{1,7})\s*(?:bce|bc)$/i.exec(s);
  if (m) {
    const n = -Number(m[1]);
    return n >= -1_700_000 && n < 0 ? n : null;
  }
  m = /^-\s*(\d{1,7})$/.exec(s);
  if (m) {
    const n = -Number(m[1]);
    return n >= -1_700_000 && n < 0 ? n : null;
  }
  m = /^(?:公元\s*)?(\d{1,4})\s*(?:年|ce|ad)?$/i.exec(s);
  if (m) {
    const n = Number(m[1]);
    return n >= 1 && n <= 2025 ? n : null;
  }
  return null;
}

/**
 * Scores a text against a query: exact 4, prefix 3, word-prefix 2, substring 1. A query that starts at a word and runs
 * to the end ("Red Cliffs" in "Battle of Red Cliffs", 史记 in 司马迁与《史记》) is the head of the name, so counts as a prefix;
 * so does one right after a leading "The" ("18th Party" in "The 18th Party Congress").
 */
function score(text: string, q: string): number {
  const t = norm(text);
  if (!q || !t) return 0;
  if (t === q) return 4;
  if (t.startsWith(q)) return 3;
  if (!t.includes(q)) return 0;
  // does the query start at a word boundary? (norm drops exactly the separators, so offsets add up)
  let at = 0;
  for (const w of text.split(/[\s\p{P}\p{S}]+/u)) {
    if (t.startsWith(q, at)) return at + q.length === t.length || (at === 3 && /^the\s/i.test(text)) ? 3 : 2;
    at += norm(w).length;
  }
  return 1;
}
const best = (q: string, ...texts: (string | undefined)[]) => Math.max(0, ...texts.map(t => (t ? score(t, q) : 0)));
/** As `best`, but an exact match counts only as a prefix: for fields that mention a name rather than being it. */
const near = (q: string, ...texts: (string | undefined)[]) => Math.min(3, best(q, ...texts));

/** 唐朝 / 明代 / "Han dynasty" → 唐 / 明 / han: the dynasty a query names, for matching eras. */
const dynastyOf = (q: string) => q.replace(/(?:王朝|朝|代|dynasty|dynasties)$/, '') || q;
/** 汉 for 西汉/东汉, song for Northern/Southern Song: the family name a split dynasty shares. */
const eraFamily = (name: string) => {
  const n = norm(name.replace(/^(?:[东西南北]|(?:western|eastern|northern|southern|[wens]\.)\s*)/i, ''));
  return n === norm(name) ? '' : n;
};

const NAMED = new WeakMap<HistEvent[], Set<string>>();
/** The (normalised) Chinese names of the people the curated events name. */
const curatedNames = (events: HistEvent[]) => {
  let set = NAMED.get(events);
  if (!set) {
    set = new Set(events.filter(e => e.source !== 'chronicle').flatMap(e => (e.people ?? []).map(p => norm(p.zh))));
    NAMED.set(events, set);
  }
  return set;
};

/** Bilingual search across years, events, eras, places, people, journeys, everyday life items and lessons. */
export function search(
  query: string,
  src: {
    events: HistEvent[];
    eras: Era[];
    places: Place[];
    people?: SearchPerson[];
    journeys?: SearchJourney[];
    life?: SearchLife[];
    lessons?: SearchLesson[];
    trails?: SearchTrail[];
    episodes?: SearchEpisode[];
  },
  limit = 12,
): Hit[] {
  const raw = query.trim();
  const q = norm(raw);
  if (!q) return [];
  const hits: Hit[] = [];
  const yr = parseYearQuery(raw);
  if (yr !== null) {
    hits.push({
      type: 'year',
      id: String(yr),
      label: {
        zh: `跳转至 ${yr < 0 ? `前${-yr}年` : `${yr}年`}`,
        en: `Jump to ${yr < 0 ? `${-yr} BCE` : `${yr} CE`}`,
      },
      year: yr,
      score: 20,
    });
  }
  for (const e of src.events) {
    // the title, or another name a learner may type (党的十八大, 天宫空间站, HZMB); curated textbook events rank above
    // imported chronicle entries
    let s = best(q, e.title.zh, e.title.en, ...(e.aliases ?? [])) * (e.source === 'chronicle' ? 2 : 3);
    // a person named in the event: their own card ranks above it (Kangxi → the Kangxi Emperor's card)
    s = Math.max(s, near(q, ...(e.people ?? []).flatMap(p => [p.zh, p.en])) * 1.8);
    if (!s) s = best(q, e.summary.zh, e.summary.en) > 0 ? 1 : 0;
    if (yr !== null) {
      if (e.year === yr) s = Math.max(s, e.source === 'chronicle' ? 8 : 12);
      else if (e.end && yr >= e.year && yr <= e.end) s = Math.max(s, 7);
    }
    if (s) hits.push({ type: 'event', id: e.id, label: e.title, year: e.year, score: s + (4 - e.weight) * 0.3 });
  }
  for (const e of src.eras) {
    const dq = dynastyOf(q);
    let s = Math.max(best(q, e.name.zh, e.name.en, e.short.zh, e.short.en), best(dq, e.name.zh, e.name.en, e.short.zh, e.short.en)) * 3;
    // 汉 / 汉朝 / Han → 西汉 and 东汉, just under an era of that exact name (夏 → 夏 before 西夏)
    if ([e.name.zh, e.name.en, e.short.zh, e.short.en].some(n => eraFamily(n) === dq)) s = Math.max(s, 3.5 * 3);
    if (yr !== null && yr >= e.start && yr <= e.end && !e.lane) s = Math.max(s, 6);
    if (s) hits.push({ type: 'era', id: e.id, label: e.name, year: e.start, score: s + 0.5 });
  }
  for (const p of src.places) {
    let s = best(q, p.name.zh, p.name.en, p.modern?.zh, p.modern?.en) * 2;
    // matched better by a historical name / alias (上京 inside 辽上京, 合肥 inside 安徽合肥): show which one
    let via: I18n | undefined;
    if (s < 8) {
      const olds = [...(p.names ?? []), ...(p.periods ?? [])].map(n => n.name).concat((p.aliases ?? []).map(a => ({ zh: a, en: a })));
      for (const n of olds) {
        const v = best(q, n.zh, n.en) * 1.6;
        if (v > s) { s = v; via = n; }
      }
    }
    // a city's name typed in full, today's (西安, Xi'an, 北京) or an old one (长安, 汴梁): the city itself, above the events
    // whose titles merely start with it (西安事变, 北京人), though under an event, era or episode of exactly that name.
    // Today's name first (南京 is Nanjing before Beijing, Liao's 南京); an old name stays under an event that starts with it
    // (武昌 is the uprising before the city once called 武昌); a one-character old name (吴, 鲁) is a state's too
    const is = (n?: I18n) => !!n && (norm(n.zh) === q || norm(n.en) === q);
    if (p.kind === 'city' && s) {
      if (is(p.name)) s = 10.5;
      else if (is(via) && q.length > (/[a-z]/.test(q) ? 3 : 1)) s = 9.3;
    }
    if (s) hits.push({ type: 'place', id: p.id, label: p.name, sub: via, score: s + (3 - p.tier) * 0.2 });
  }
  for (const p of src.people ?? []) {
    // their exact name or alias: the card, above an event whose title starts with it (商鞅 before 商鞅变法), though
    // under an event, era or episode of exactly that name; of two people with one name (Lu Xun: 陆逊, 鲁迅), the one
    // a textbook event names first
    const b = best(q, p.name.zh, p.name.en, ...p.aliases);
    const s = b === 4 ? 10 + (curatedNames(src.events).has(norm(p.name.zh)) ? 0.05 : 0) : b * 2;
    if (s) hits.push({ type: 'person', id: p.id, label: p.name, sub: p.title, score: s + 0.4 });
  }
  for (const j of src.journeys ?? []) {
    const s = best(q, j.title.zh, j.title.en, j.short.zh, j.short.en) * 2;
    if (s) hits.push({ type: 'journey', id: j.id, label: j.title, score: s + 0.3 });
  }
  for (const l of src.life ?? []) {
    const s = best(q, l.name.zh, l.name.en) * 2.2 || (best(q, l.desc.zh, l.desc.en) > 0 ? 1 : 0);
    if (s) hits.push({ type: 'life', id: l.id, label: l.name, score: s + 0.25 });
  }
  for (const ls of src.lessons ?? []) {
    // the textbook unit's title finds every lesson of the unit, just under a lesson of that name
    const s = best(q, ls.title.zh, ls.title.en) * 2.2 || near(q, ls.unitTitle?.zh, ls.unitTitle?.en) * 2.2
      || (best(q, ls.blurb.zh, ls.blurb.en) > 0 ? 0.9 : 0);
    if (s) hits.push({ type: 'lesson', id: ls.id, label: ls.title, sub: ls.sub, score: s + 0.2 });
  }
  for (const tr of src.trails ?? []) {
    const s = best(q, tr.title.zh, tr.title.en) * 2.4 || (best(q, tr.subtitle.zh, tr.subtitle.en) > 0 ? 1.1 : 0);
    if (s) hits.push({ type: 'trail', id: tr.id, label: tr.title, score: s + 0.35 });
  }
  for (const ep of src.episodes ?? []) {
    // an episode ranks just under a curated event of the same name, above the chronicle
    // …then one whose key terms (三省六部制, 科举制) start with the query, then one whose question mentions it
    let s = best(q, ep.title.zh, ep.title.en) * 2.8
      || (near(q, ...(ep.terms ?? []).flatMap(t => [t.term.zh, t.term.en])) >= 2 ? 2.5 : 0)
      || (best(q, ep.question.zh, ep.question.en) > 0 ? 1.2 : 0);
    if (yr !== null && yr >= ep.span[0] && yr <= ep.span[1]) s = Math.max(s, 6.5);
    if (s) hits.push({ type: 'episode', id: ep.id, label: ep.title, year: ep.span[0], score: s + 0.6 });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
