import { describe, expect, it } from 'vitest';
import type { I18n } from '../../src/shared/data/types.ts';
import { decodeRing, encodeRing } from '../../src/shared/lib/rings.ts';
import { ERAS } from '../../src/shared/data/eras.ts';
import { EPISODES } from '../../src/shared/data/episodes/index.ts';
import { EVENTS } from '../../src/shared/data/events.ts';
import { JOURNEYS, PEOPLE } from '../../src/shared/data/corpus.ts';
import { PLACES } from '../../src/shared/data/places.ts';
import { distKm, gradeWhere, locatePoints, makeLocateQuiz, makeMistakeQuiz, makeQuiz, periodQuestion, rankOf, titleGivesYear } from '../../src/shared/lib/quiz.ts';
import { recallQuestion, unitTest } from '../../src/shared/lib/course.ts';
import { UNITS, unitOf } from '../../src/shared/data/curriculum.ts';
import { CHRONICLE, CORE_CHRONICLE, chapterAt, currentEntry, phaseAt, previousSnap, stepStop } from '../../src/shared/lib/chronicle.ts';
import { SNAPSHOTS } from '../../src/shared/data/territories.ts';
import { snapPolities } from '../../src/shared/data/areas.ts';
import { makeMapQuiz, mapQuestionFromKey } from '../../src/shared/lib/mapread.ts';
import { eventSources, snapshotSources } from '../../src/shared/data/sources.ts';
import { LIFE } from '../../src/shared/data/life.ts';
import { LESSON, LESSONS } from '../../src/shared/data/lessons/index.ts';
import { choiceKey } from '../../src/shared/lib/checkid.ts';
import { EVENT } from '../../src/shared/data/events.ts';
import { PLACE } from '../../src/shared/data/places.ts';
import { TRAIL, TRAILS, trailsForEvent, trailsForPlace } from '../../src/shared/data/trails.ts';
import { WORLD_MILESTONES, eventWorldLink, worldForRange } from '../../src/shared/data/world-sync.ts';
import { norm, parseYearQuery, search } from '../../src/shared/lib/search.ts';
import { addYears, ANCHORS, clampYear, eraAt, formatYear, personYears, rulerAt, tToYear, ticks, yearToT } from '../../src/shared/lib/timeline.ts';

describe('timeline', () => {
  it('maps years monotonically onto [0,1] and back', () => {
    let last = -1;
    for (let y = -1_700_000; y <= 2025; y += y < -10_000 ? 50_000 : 7) {
      const t = yearToT(y);
      expect(t).toBeGreaterThanOrEqual(last);
      last = t;
    }
    for (const [y, t] of ANCHORS) { expect(yearToT(y)).toBeCloseTo(t); expect(tToYear(t)).toBe(y); }
    for (const y of [-1046, -221, 220, 960, 1644, 1911, 1978]) expect(Math.abs(tToYear(yearToT(y)) - y)).toBeLessThanOrEqual(1);
  });
  it('clamps external years to the timeline and avoids year zero', () => {
    expect(clampYear(-2_000_000)).toBe(-1_700_000);
    expect(clampYear(3000)).toBe(2025);
    expect(clampYear(0)).toBe(1);
    expect(clampYear(-0.2)).toBe(1);
    expect(clampYear(0.2)).toBe(1);
  });
  it('finds eras and rulers', () => {
    expect(eraAt(-221)?.id).toBe('qin');
    expect(eraAt(700)?.id).toBe('tang');
    expect(eraAt(1700)?.id).toBe('qing');
    expect(rulerAt(-221)?.name.zh).toContain('秦始皇');
  });
  it('formats years in both languages', () => {
    expect(formatYear(-221, 'zh')).toBe('前221年');
    expect(formatYear(-221, 'en')).toBe('221 BCE');
    expect(formatYear(1949, 'zh')).toBe('1949年');
    expect(formatYear(1949, 'en')).toBe('1949');
    expect(formatYear(25, 'en')).toBe('25 CE');
    expect(formatYear(-1_700_000, 'zh')).toBe('约170万年前');
    expect(formatYear(-1_700_000, 'en')).toBe('c. 1.7 million years ago');
    expect(formatYear(0, 'zh')).toBe('1年');
  });
  it('shows a person card\'s years, and none for a figure of legend', () => {
    expect(personYears({ span: [-551, -479] }, 'zh')).toBe('前551 – 前479');
    expect(personYears({ span: [-551, -479] }, 'en')).toBe('551 BCE – 479 BCE');
    expect(personYears({ span: [1965, 2025], alive: true }, 'zh')).toBe('1965 –');
    expect(personYears({ span: [-4000, -3000], legend: true }, 'zh')).toBe('传说时代');
    expect(personYears({ span: [-4000, -3000], legend: true }, 'en')).toBe('Legendary age');
  });
  it('spaces ticks', () => {
    const t = ticks(1000).map(yearToT);
    for (let i = 1; i < t.length; i++) expect((t[i] - t[i - 1]) * 1000).toBeGreaterThanOrEqual(46);
  });
});

describe('search', () => {
  const src = { events: EVENTS, eras: ERAS, places: PLACES };
  it('matches Chinese and English, events and places', () => {
    expect(search('赤壁', src)[0]).toMatchObject({ type: 'event', id: 'chibi' });
    expect(search('red cliffs', src)[0]).toMatchObject({ type: 'event', id: 'chibi' });
    expect(search('长安', src).some(h => h.type === 'place' && h.id === 'xian')).toBe(true);
    expect(search('tang', src).some(h => h.type === 'era' && h.id === 'tang')).toBe(true);
    expect(search('', src)).toEqual([]);
  });
  it('finds episodes by title and by question, and the episode over a year', () => {
    const all = { ...src, episodes: EPISODES };
    expect(search('秦灭六国', all)[0]).toMatchObject({ type: 'episode', id: 'qin-unify' });
    expect(search('偏居西方', all).some(h => h.type === 'episode' && h.id === 'qin-unify')).toBe(true);
    expect(search('前225年', all).some(h => h.type === 'episode' && h.id === 'qin-unify')).toBe(true);
  });
  it('finds people (by alias), journeys and places by their old names', () => {
    const all = { ...src, people: PEOPLE, journeys: JOURNEYS };
    expect(search('苏东坡', all).some(h => h.type === 'person' && h.id === 'sushi')).toBe(true);
    expect(search('Xuanzang', all).some(h => h.type === 'journey' && h.id === 'xuanzang')).toBe(true);
    const old = search('汴梁', all).find(h => h.type === 'place');
    expect(old && 'sub' in old && old.sub?.zh).toBe('汴梁');
  });
  it('parses year queries and indexes everyday life items and lessons', () => {
    expect(parseYearQuery('-221')).toBe(-221);
    expect(parseYearQuery('前221年')).toBe(-221);
    expect(parseYearQuery('公元前138')).toBe(-138);
    expect(parseYearQuery('221 BCE')).toBe(-221);
    expect(parseYearQuery('1405')).toBe(1405);
    expect(parseYearQuery('755年')).toBe(755);
    expect(parseYearQuery('0')).toBeNull();
    expect(parseYearQuery('abc')).toBeNull();

    const full = { ...src, people: PEOPLE, journeys: JOURNEYS, life: LIFE.filter(l => !l.person), lessons: LESSONS, trails: TRAILS };
    const yHits = search('-221', full);
    expect(yHits[0]).toMatchObject({ type: 'year', year: -221 });
    expect(yHits.some(h => h.type === 'event' && h.id === 'qin_unify')).toBe(true);

    expect(search('马球', full).some(h => h.type === 'life' && h.id === 'polo')).toBe(true);
    expect(search('繁荣与开放', full).some(h => h.type === 'lesson' && h.id === 'g7b-1')).toBe(true);
    expect(search('丝路驼铃', full).some(h => h.type === 'trail' && h.id === 'silk-maritime')).toBe(true);
    expect(search('Imperial Capitals', full).some(h => h.type === 'trail' && h.id === 'capitals')).toBe(true);
  });

  describe('learner queries', () => {
    const all = { ...src, people: PEOPLE, journeys: JOURNEYS, life: LIFE.filter(l => !l.person), lessons: LESSONS, trails: TRAILS, episodes: EPISODES };
    const top = (q: string, n = 1) => search(q, all, 8).slice(0, n).map(h => `${h.type}:${h.id}`);

    it('normalises case, diacritics, apostrophes, spaces and book-title marks', () => {
      expect(norm("Xi'an")).toBe('xian');
      expect(norm('Xi’an')).toBe('xian');
      expect(norm('XI AN')).toBe('xian');
      expect(norm('Lǚ')).toBe('lu');
      expect(norm('《史记》')).toBe('史记');
      expect(norm('Sun Yat-sen')).toBe(norm('Sun Yatsen'));
      expect(norm('漢朝')).toBe('汉朝');
      expect(norm('鴉片戰爭')).toBe('鸦片战争');
      expect(norm('孫中山')).toBe('孙中山');
    });

    it('puts the era first for a dynasty name, with or without 朝/代/dynasty', () => {
      for (const q of ['唐', '唐朝', '唐代', 'Tang', 'tang dynasty']) expect(top(q), q).toEqual(['era:tang']);
      for (const q of ['明朝', 'Ming']) expect(top(q), q).toEqual(['era:ming']);
      for (const q of ['清朝', 'Qing']) expect(top(q), q).toEqual(['era:qing']);
      // a split dynasty: both halves, whichever the learner meant (and traditional 漢)
      for (const q of ['汉', '汉朝', '漢朝', 'Han', 'Han dynasty']) expect(top(q, 2).sort(), q).toEqual(['era:ehan', 'era:whan']);
      for (const q of ['宋', '宋朝', 'Song']) expect(top(q, 2).sort(), q).toEqual(['era:bsong', 'era:nsong']);
      // an exact era name beats the family match: 夏 is Xia before Western Xia
      expect(top('夏', 2)).toEqual(['era:xia', 'era:xixia']);
    });

    it('puts a person card first for their name, alias or English name', () => {
      for (const q of ['秦始皇', '嬴政', 'Qin Shi Huang', 'qinshihuang']) expect(top(q), q).toEqual(['person:qinshihuang']);
      for (const q of ['孙中山', '孫中山', 'Sun Yat-sen', 'sun yatsen']) expect(top(q), q).toEqual(['person:sunzhongshan']);
      // …above an event whose title starts with the name (商鞅 → 商鞅变法 second), whichever language or alias
      for (const q of ['孔子', 'Confucius']) expect(top(q, 2), q).toEqual(['person:kongzi', 'event:confucius']);
      for (const q of ['商鞅', 'Shang Yang']) expect(top(q, 2), q).toEqual(['person:shangyang', 'event:shangyang']);
      for (const q of ['张骞', 'Zhang Qian']) expect(top(q), q).toEqual(['person:zhangqian']);
      for (const q of ['岳飞', '成吉思汗', '郑和', '武则天', '玄奘', '鲁迅', '邓小平']) expect(top(q)[0], q).toMatch(/^person:/);
      for (const q of ['Empress Wu', '王守仁', '明成祖']) expect(top(q)[0], q).toMatch(/^person:/);
      // a prefix of a person's English name: their card, above the events that merely name them
      expect(top('Kangxi')).toEqual(['person:kangxi']);
      expect(top('Mao')).toEqual(['person:maozedong']);
      // two people of one English name: the one a textbook event names (鲁迅 before 陆逊)
      expect(top('Lu Xun', 2)).toEqual(['person:lu_xun', 'person:luxun']);
    });

    it('finds events, places, terms and years', () => {
      expect(top('赤壁', 2)).toEqual(['event:chibi', 'place:chibi']);
      for (const q of ['鸦片战争', '鴉片戰爭']) expect(top(q, 2).sort(), q).toEqual(['episode:opium-war', 'event:opium_war']);
      expect(top('Opium War')).toEqual(['event:opium_war']);
      for (const q of ['长安', '長安']) expect(top(q), q).toEqual(['place:xian']);
      // a city's name typed in full is the city, ahead of events whose titles start with it (西安事变, 北京人, 香港回归) and
      // people whose pinyin merely starts with xian (Xiang Yu, Xianfeng); an old name too (长安, 汴梁), today's name first
      for (const q of ['西安', "Xi'an", 'Xi’an', 'Xian', 'XI AN']) expect(top(q, 2), q).toEqual(['place:xian', 'event:xian_incident']);
      for (const q of ['北京', 'Beijing']) expect(top(q), q).toEqual(['place:beijing']);
      for (const q of ['南京', 'Nanjing']) expect(top(q), q).toEqual(['place:nanjing']);
      for (const q of ['洛阳', 'Luoyang']) expect(top(q), q).toEqual(['place:luoyang']);
      for (const q of ['开封', '汴梁', 'Kaifeng']) expect(top(q), q).toEqual(['place:kaifeng']);
      for (const q of ['杭州', '临安', 'Hangzhou']) expect(top(q), q).toEqual(['place:hangzhou']);
      // an old name only: the event named after it comes first (武昌起义 before Wuhan)
      expect(top('武昌')[0]).toBe('event:wuchang');
      for (const q of ['上海', '香港', '南昌', '遵义']) expect(top(q, 2)[0], q).toMatch(/^place:/);
      // …but a site (赤壁) stays under its event, and a one-character old name (吴, 鲁) is a state's as much as a city's
      expect(top('吴')[0]).not.toMatch(/^place:/);
      expect(top('科举')).toEqual(['event:keju']);
      expect(top('科舉')).toEqual(['event:keju']);
      // a textbook term the episode teaches (its key-term list), though no title carries it
      expect(top('三省六部')).toEqual(['episode:sui-unify']);
      expect(top('史记')).toEqual(['event:shiji']);
      expect(top('《史记》')).toEqual(['event:shiji']);
      expect(top('天工开物')).toEqual(['event:ming_science']);
      expect(top('辛亥革命')).toEqual(['episode:xinhai']);
      // common names of textbook events that their titles don't carry (aliases)
      expect(top('长城')).toEqual(['event:qin_wall']);
      expect(top('甲午战争', 2)).toEqual(['event:jiawu', 'episode:sino-japanese']);
      for (const q of ['印刷术', 'printing']) expect(top(q), q).toEqual(['event:bisheng']);
      expect(top('新中国成立')).toEqual(['event:founding']);
      const en: [string, string][] = [['Xinhai Revolution', 'wuchang'], ['Taiping Rebellion', 'taiping'], ['Boxer Rebellion', 'ep-yihetuan'],
        ['Treaty of Nanjing', 'opium_war'], ['Korean War', 'kangmei'], ['Hong Kong handover', 'hk_return'], ['founding of the PRC', 'founding'],
        ['great wall', 'qin_wall'], ['Confucianism', 'confucius'], ['first sino-japanese war', 'jiawu']];
      for (const [q, id] of en) expect(top(q), q).toEqual([`event:${id}`]);
      // a place found by an old name inside its own (上京 in 辽上京), not only by one it doesn't contain
      expect(search('上京', all, 8).some(h => h.type === 'place' && h.id === 'shangjing')).toBe(true);
      for (const q of ['1840', '前221', '221 BC', '221BC', '公元前221年']) expect(search(q, all, 8)[0].type, q).toBe('year');
      expect(top('前221', 2)).toEqual(['year:-221', 'event:qin_unify']);
      expect(top('1840', 2)).toEqual(['year:1840', 'event:opium_war']);
    });

    it('finds the new era and the re-homed late-Qing material first', () => {
      const lessons = LESSONS.map(l => ({ ...l, unitTitle: unitOf(l.book, l.unit)?.title }));
      const top2 = (q: string, n = 1) => search(q, { ...all, lessons }, 8).slice(0, n).map(h => `${h.type}:${h.id}`);
      // party congresses by number, with or without 党的 / 中共, and in English
      for (const q of ['十八大', '党的十八大', '中共十八大', '18th Congress', '18th Party Congress', 'the 18th Party', '18th National Congress']) expect(top2(q), q).toEqual(['event:cpc18']);
      for (const q of ['十九大', '党的十九大', '19th Party Congress']) expect(top2(q), q).toEqual(['event:cpc19']);
      for (const q of ['二十大', '党的二十大', '20th Congress']) expect(top2(q), q).toEqual(['event:cpc20']);
      // the bridge: Chinese, the short form, English with hyphens or dashes, Macao or Macau
      for (const q of ['港珠澳大桥', '港珠澳', 'Hong Kong-Zhuhai-Macao bridge', 'Hong Kong–Zhuhai–Macao Bridge', 'Hong Kong-Zhuhai-Macau Bridge', 'hong kong zhuhai macau', 'HZMB']) expect(top2(q), q).toEqual(['event:hzmb']);
      // the space station, also as 天宫 / Tiangong (ahead of the Tiangong Kaiwu)
      for (const q of ['空间站', '中国空间站', '天宫', 'space station', 'Tiangong']) expect(top2(q), q).toEqual(['event:css']);
      for (const q of ['废科举', '废除科举', 'abolition of the imperial examination']) expect(top2(q), q).toEqual(['event:keju_end']);
      expect(top2('京师大学堂')).toEqual(['event:jingshi_dxt']);
      expect(top2('张謇', 2).sort()).toEqual(['event:zhang_jian', 'person:zhangjian']);
      expect(top2('实业救国', 2)).toEqual(['lesson:g8a-2b', 'event:zhang_jian']);
      expect(top2('改革开放')).toEqual(['episode:reform-opening']);
      expect(top2('新时代', 2)).toEqual(['episode:xin-shidai', 'lesson:g8b-6']);
      // a term from the summary, British or American spelling: the episode that defines it, then the congress that set it out
      for (const q of ['中国式现代化', 'Chinese modernisation', 'Chinese modernization']) expect(top2(q, 2), q).toEqual(['episode:xin-shidai', 'event:cpc20']);
      expect(top2('王安石变法')).toEqual(['event:wanganshi']);
      expect(top2('Wang Anshi', 2)).toEqual(['person:wanganshi', 'event:wanganshi']);
      // a textbook unit's title finds its lessons, whether they carry it or not (八下 unit 1 has two lessons with their own titles)
      expect(top2('中华人民共和国成立和社会主义制度建立', 2).sort()).toEqual(['lesson:g8b-1', 'lesson:g8b-1b']);
      expect(top2('早期现代化的初步探索和民族危机加剧', 2)).toEqual(['lesson:g8a-2', 'lesson:g8a-2b']);
      for (const u of UNITS.filter(x => x.book === 'g8b')) expect(top2(u.title.zh)[0], u.title.zh).toMatch(new RegExp(`^lesson:g8b-${u.unit}`));
      expect(top2('隋唐时期')).toEqual(['lesson:g7b-1']);
    });

    it('returns no duplicate hits', () => {
      for (const q of ['唐', '汉', '秦始皇', '鸦片战争', '长安', 'Xian', '科举', '1840']) {
        const keys = search(q, all, 50).map(h => `${h.type}:${h.id}`);
        expect(new Set(keys).size, q).toBe(keys.length);
      }
    });
  });
});

describe('world synchronism & thematic trails', () => {
  it('provides bilingual world milestones and event global context across all eras', () => {
    expect(WORLD_MILESTONES.length).toBeGreaterThanOrEqual(18);
    for (const era of ERAS) {
      const list = worldForRange(era.start, era.end, 3);
      expect(list.length, era.id).toBeGreaterThan(0);
      for (const m of list) {
        expect(m.title.zh).toBeTruthy();
        expect(m.title.en).toBeTruthy();
        expect(m.summary.zh).toBeTruthy();
        expect(m.summary.en).toBeTruthy();
      }
    }
    const qinWorld = eventWorldLink('qin_unify', -221);
    expect(qinWorld.title.zh).toContain('布匿战争');
    const fallbackWorld = eventWorldLink('nonexistent_event', 750);
    expect(fallbackWorld.title.zh).toBeTruthy();
    expect(fallbackWorld.note.en).toBeTruthy();
  });

  it('validates all cross-dynasty thematic trails and stop references', () => {
    expect(TRAILS.length).toBeGreaterThanOrEqual(5);
    for (const tr of TRAILS) {
      expect(TRAIL.get(tr.id)).toBe(tr);
      expect(tr.title.zh).toBeTruthy();
      expect(tr.title.en).toBeTruthy();
      expect(tr.stops.length).toBeGreaterThanOrEqual(6);
      let prevYear = -Infinity;
      for (const s of tr.stops) {
        expect(s.year).toBeGreaterThanOrEqual(prevYear);
        prevYear = s.year;
        if (s.event) expect(EVENT.has(s.event), `${tr.id}:${s.event}`).toBe(true);
        if (s.place) expect(PLACE.has(s.place), `${tr.id}:${s.place}`).toBe(true);
      }
    }
    const qinTrails = trailsForEvent('qin_unify');
    expect(qinTrails.map(t => t.trail.id)).toEqual(expect.arrayContaining(['capitals', 'reforms']));
    const xianTrails = trailsForPlace('xian', id => EVENT.get(id)?.place);
    expect(xianTrails.map(t => t.trail.id)).toEqual(expect.arrayContaining(['capitals', 'silk-maritime']));
  });
});

describe('quiz', () => {
  it('is deterministic per seed and well-formed', () => {
    const a = makeQuiz(EVENTS, { seed: 42, n: 9 });
    expect(makeQuiz(EVENTS, { seed: 42, n: 9 })).toEqual(a);
    expect(a).toHaveLength(9);
    for (const q of a) {
      if (q.type === 'when') { expect(q.options).toContain(q.answer); expect(new Set(q.options).size).toBe(q.options.length); }
      if (q.type === 'order') expect([...q.answer].sort()).toEqual([...q.events].sort());
    }
  });
  it('never asks to order events from the same few years', () => {
    for (let seed = 1; seed <= 40; seed++) for (const q of makeQuiz(EVENTS, { seed, n: 9 })) {
      if (q.type !== 'order') continue;
      const ys = q.answer.map(id => EVENTS.find(e => e.id === id)!.year);
      for (let k = 1; k < ys.length; k++) expect(ys[k] - ys[k - 1]).toBeGreaterThan(3);
    }
  });
  it('filters by textbook and by dynasty/era (including parallel lanes and prehistory)', () => {
    const q = makeQuiz(EVENTS, { seed: 1, n: 6, book: 'g8b' });
    const ids = q.flatMap(x => ('event' in x ? [x.event] : []));
    for (const id of ids) expect(EVENTS.find(e => e.id === id)!.curriculum.some(c => c.book === 'g8b')).toBe(true);

    for (const era of ERAS.filter(e => e.scope === 'china')) {
      const eq = makeQuiz(EVENTS, { seed: 7, n: 6, era: era.id });
      expect(eq.length, `quiz for era ${era.id}`).toBeGreaterThan(0);
      for (const item of eq) {
        if ('event' in item && item.event) {
          const ev = EVENTS.find(e => e.id === item.event)!;
          expect(ev.year, `${era.id}:${ev.id}`).toBeGreaterThanOrEqual(era.start);
          expect(ev.year, `${era.id}:${ev.id}`).toBeLessThanOrEqual(era.end);
        }
      }
    }
  });
  it('never asks "when" about an event whose title names its year (“The 1954 Constitution”)', () => {
    const leaky = EVENTS.filter(titleGivesYear);
    expect(leaky.map(e => e.id)).toContain('constitution54');
    const ids = new Set(leaky.map(e => e.id));
    const pool = EVENTS.filter(e => ids.has(e.id) || e.weight <= 2);
    for (let seed = 1; seed <= 30; seed++) for (const q of makeQuiz(pool, { seed, n: 30, prefer: [...ids] })) {
      if (q.type === 'when') expect(ids.has(q.event), q.event).toBe(false);
    }
    for (const q of makeMistakeQuiz(EVENTS, leaky.map(e => `when:${e.id}`), 1)) expect(q.type).toBe('where');
    for (const e of leaky) expect(recallQuestion(e.id, 3)).toBeNull();
    const whens = UNITS.flatMap(u => unitTest(u.book, u.unit, 5)).flatMap(q => (q.key?.startsWith('when:') ? [q.key.slice(5)] : []));
    for (const id of whens) expect(ids.has(id), id).toBe(false);
  });
  it('grades distances', () => {
    expect(distKm([116.4, 39.9], [121.47, 31.23])).toBeGreaterThan(1000);
    expect(gradeWhere(120)).toBe('correct');
    expect(gradeWhere(500)).toBe('close');
    expect(gradeWhere(2000)).toBe('wrong');
  });
});

describe('ring codec', () => {
  it('round-trips rings at 0.01° precision, including negative and repeated deltas', () => {
    const ring: [number, number][] = [[105.12, 34.56], [105.12, 34.56], [-3.5, -6.01], [159.99, 63.98], [100, 0]];
    const back = decodeRing(encodeRing(ring));
    expect(back).toHaveLength(ring.length);
    back.forEach(([x, y], i) => { expect(x).toBeCloseTo(ring[i][0], 2); expect(y).toBeCloseTo(ring[i][1], 2); });
    expect(encodeRing(ring)).toMatch(/^[A-Za-z0-9_-]+$/);
  });
});

describe('chronicle & phases', () => {
  it('lists the events of the dynasty in view and finds the current entry', () => {
    const { era, events } = chapterAt(1415);
    expect(era?.name.zh).toBe('明');
    expect(events.length).toBeGreaterThan(20);
    expect(events.every(e => e.year >= era!.start && e.year <= era!.end)).toBe(true);
    const cur = currentEntry(1415, events)!;
    expect(cur.year).toBeLessThanOrEqual(1415);
    expect(events.find(e => e.year > cur.year && e.year <= 1415)).toBeUndefined();
    expect(CHRONICLE.some(e => e.weight === 3)).toBe(true);
  });

  it('caches a chapter per list and era: the core list is the textbook entries, filtered once', () => {
    expect(CORE_CHRONICLE.length).toBeGreaterThan(0);
    expect(CORE_CHRONICLE.every(e => e.weight <= 2)).toBe(true);
    expect(CORE_CHRONICLE.length).toBe(CHRONICLE.filter(e => e.weight <= 2).length);
    const all = chapterAt(1415), core = chapterAt(1415, CORE_CHRONICLE);
    // the same array again for the same list and era (another year of the dynasty included), a separate one per list
    expect(chapterAt(1500).events).toBe(all.events);
    expect(chapterAt(1415, CORE_CHRONICLE).events).toBe(core.events);
    expect(core.events).not.toBe(all.events);
    expect(core.events).toEqual(all.events.filter(e => e.weight <= 2));
    // any other list is filtered on its own
    const one = [all.events[0]];
    expect(chapterAt(1415, one).events).toEqual(one);
    expect(chapterAt(-5_000_000).events).toEqual([]);
  });

  it('places a year in its territorial phase and links the previous one', () => {
    const ph = phaseAt(1415)!;
    expect(ph.group.length).toBeGreaterThan(1);
    expect(ph.group[ph.index]).toBe(ph.snap);
    expect(ph.from).toBeLessThanOrEqual(1415);
    expect(ph.to).toBeGreaterThanOrEqual(1415);
    const prev = previousSnap(ph.snap)!;
    expect(prev.year).toBeLessThan(ph.snap.year);
  });

  it('steps between event and phase years', () => {
    const next = stepStop(1405, 1);
    expect(next).toBeGreaterThan(1405);
    expect(stepStop(next, -1)).toBe(1405);
    expect(stepStop(-221, -1)).toBeLessThan(-221);
  });
});

describe('ancient place quiz', () => {
  it('asks for old names only and is reproducible', () => {
    const a = makeLocateQuiz(PLACES, { n: 10, seed: 7 });
    expect(a).toHaveLength(10);
    expect(makeLocateQuiz(PLACES, { n: 10, seed: 7 })).toEqual(a);
    for (const q of a) {
      if (q.type !== 'locate') throw new Error('locate expected');
      const p = PLACES.find(x => x.id === q.place)!;
      expect(q.name.zh).not.toBe(p.modern?.zh ?? p.name.zh);
      expect(q.prompt.zh).toContain(q.name.zh);
      expect(q.prompt.zh).not.toContain(p.modern?.zh ?? p.name.zh);
    }
    for (const q of makeLocateQuiz(PLACES, { n: 1000, seed: 1 })) {
      const p = q.type === 'locate' ? PLACES.find(x => x.id === q.place)! : null;
      if (p && q.type === 'locate' && q.hint) expect(q.hint.zh).not.toContain(p.modern?.zh ?? p.name.zh);
    }
  });

  it('scores by distance and awards ranks', () => {
    expect(locatePoints(10)).toBe(100);
    expect(locatePoints(350)).toBe(50);
    expect(locatePoints(900)).toBe(0);
    expect(rankOf(950, 1000).zh).toContain('太史令');
    expect(rankOf(0, 1000).zh).toBe('书院童生');
  });
});

describe('period check (随堂检测)', () => {
  it('asks one stable four-option question per phase, with events taken from inside the phase', () => {
    for (const s of SNAPSHOTS) {
      const q = periodQuestion(s)!;
      expect(q, s.id).toBeTruthy();
      expect(new Set(q.options.map(o => o.zh)).size).toBe(4);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(periodQuestion(s)).toEqual(q);
      if (q.prompt.zh.startsWith('下列哪件事')) {
        const ph = phaseAt(s.year)!;
        const e = CHRONICLE.find(x => x.title.zh === q.options[q.answer].zh && x.year >= ph.from && x.year <= ph.to);
        expect(e, s.id).toBeTruthy();
      }
    }
  });
});

type Generated = { options: I18n[]; answer: number };
/**
 * A generated multiple-choice question must not give its answer away: over all its inputs, the answer is strictly the
 * longest (or the shortest) option not much more often than chance (a quarter with four options), it is rarely the only
 * option of its form (brackets, digits, a cut-off headline), and no two options read the same in either language.
 */
function noGiveaway(name: string, qs: Generated[]): void {
  expect(qs.length, name).toBeGreaterThan(20);
  const share = (p: (q: Generated) => boolean) => qs.filter(p).length / qs.length;
  const others = (q: Generated) => q.options.filter((_, j) => j !== q.answer);
  const form = (s: I18n) => [/[(（]/, /\d/, /…/].map(re => re.test(s.zh + s.en)).join();
  for (const l of ['zh', 'en'] as const) {
    const len = (q: Generated) => q.options[q.answer][l].length;
    expect(share(q => others(q).every(o => o[l].length < len(q))), `${name} ${l}: answer strictly the longest`).toBeLessThanOrEqual(0.3);
    expect(share(q => others(q).every(o => o[l].length > len(q))), `${name} ${l}: answer strictly the shortest`).toBeLessThanOrEqual(0.35);
  }
  expect(share(q => others(q).every(o => form(o) !== form(q.options[q.answer]))), `${name}: answer alone in its form`).toBeLessThanOrEqual(0.15);
  for (const q of qs) for (const l of ['zh', 'en'] as const) expect(new Set(q.options.map(o => o[l])).size, `${name} ${q.options[q.answer].zh}`).toBe(q.options.length);
}

describe('generated questions do not give the answer away', () => {
  it('period checks (随堂检测, unit tests): capital, event and polity questions', () => {
    const qs = SNAPSHOTS.map(s => periodQuestion(s)).filter((q): q is NonNullable<typeof q> => !!q);
    noGiveaway('period check', qs);
    noGiveaway('period check: events', qs.filter(q => q.prompt.zh.startsWith('下列哪件事')));
    noGiveaway('period check: polities', qs.filter(q => q.prompt.zh.startsWith('下列哪个政权')));
  });

  it('map reading (读图): period and polity on every map, changes from many rounds', () => {
    const period = SNAPSHOTS.map(s => mapQuestionFromKey(`map:period:${s.id}`, 3)).filter(q => !!q);
    noGiveaway('map period', period);
    const polity = SNAPSHOTS.flatMap(s => snapPolities(s.id).map(([id]) => mapQuestionFromKey(`map:polity:${s.id}:${id}`, 3))).filter(q => !!q);
    noGiveaway('map polity', polity);
    const change = new Map(Array.from({ length: 120 }, (_, i) => makeMapQuiz({ seed: i + 1 })).flat().filter(q => q.kind === 'change').map(q => [q.key, q]));
    noGiveaway('map change', [...change.values()]);
  });

  it('"when" questions (quiz, mistake review, lesson recall) on every event', () => {
    const shown = (ys: number[]) => ys.map(y => ({ zh: formatYear(y, 'zh'), en: formatYear(y, 'en') }));
    const quiz = makeMistakeQuiz(EVENTS, EVENTS.map(e => `when:${e.id}`), 7).flatMap(q => (q.type === 'when' ? [{ options: shown(q.options), answer: q.options.indexOf(q.answer) }] : []));
    noGiveaway('quiz when', quiz);
    noGiveaway('recall when', EVENTS.map(e => recallQuestion(e.id, 7)).flatMap(q => (q?.kind === 'choice' ? [q] : [])));
  });
});

describe('historical sources & uncertainty notes', () => {
  it('provides provenance and classical or scholarly citations for every event and territorial snapshot', () => {
    for (const e of EVENTS) {
      const src = eventSources(e);
      expect(['curated', 'imported']).toContain(src.kind);
      expect(src.provenance.zh).toBeTruthy();
      expect(src.provenance.en).toBeTruthy();
      expect(src.classics.length).toBeGreaterThan(0);
      if (e.year < -841) {
        expect(src.uncertainty?.zh).toBeTruthy();
        expect(src.uncertainty?.en).toBeTruthy();
      }
    }
    const qinSrc = eventSources(EVENTS.find(e => e.id === 'qin_unify')!);
    expect(qinSrc.classics[0].zh).toContain('秦始皇本纪');
    expect(qinSrc.uncertainty?.zh).toContain('前221年');
    expect(qinSrc.provenance.zh).toContain('核校');

    // Lower/Middle Paleolithic sites (-1.7 Ma, -700 ka) use paleomagnetic / cosmogenic dating, not calibrated ¹⁴C
    const yuanmouSrc = eventSources(EVENTS.find(e => e.id === 'yuanmou')!);
    expect(yuanmouSrc.classics[0].zh).toContain('旧石器时代');
    expect(yuanmouSrc.uncertainty?.zh).toContain('古地磁');
    const pekingSrc = eventSources(EVENTS.find(e => e.id === 'peking_man')!);
    expect(pekingSrc.uncertainty?.zh).toContain('²⁶Al/¹⁰Be');

    for (const s of SNAPSHOTS) {
      const src = snapshotSources(s);
      expect(['curated', 'imported', 'schematic', 'own']).toContain(src.kind);
      expect(src.badge.zh).toBeTruthy();
      expect(src.source.zh).toBeTruthy();
      expect(src.uncertainty.zh).toBeTruthy();
      expect(src.uncertainty.en).toBeTruthy();
    }
  });
});

describe('mistake review quiz', () => {
  it('generates questions targeting the user mistake event IDs and preserves question skills', () => {
    const q = makeMistakeQuiz(EVENTS, ['qin_unify', 'chibi', 'zhenguan'], 42);
    expect(q.length).toBe(3);
    const ids = new Set(q.map(x => 'event' in x ? x.event : ''));
    expect(ids).toEqual(new Set(['qin_unify', 'chibi', 'zhenguan']));

    const key = choiceKey('g7a-1', LESSON.get('g7a-1')!.checks[0]);
    const typed = makeMistakeQuiz(EVENTS, ['when:qin_unify', 'where:chibi', 'order:qin_unify,chibi,zhenguan', key], 42);
    expect(typed.map(x => x.type).sort()).toEqual(['choice', 'order', 'when', 'where']);
    const whereQ = typed.find(x => x.type === 'where')!;
    expect(whereQ.key).toBe('where:chibi');
    const orderQ = typed.find(x => x.type === 'order')!;
    expect(orderQ.key).toBe('order:qin_unify,chibi,zhenguan');
    const choiceQ = typed.find(x => x.type === 'choice')!;
    expect(choiceQ.key).toBe(key);
    expect(choiceQ.type === 'choice' && choiceQ.prompt.zh).toContain((LESSON.get('g7a-1')!.checks[0] as { q: { zh: string } }).q.zh);
    // a key naming a check by index (before 2026-12) is never read: the index may now point at another question
    expect(makeMistakeQuiz(EVENTS, ['choice:g7a-1:0'], 42)).toEqual([]);
  });
});


describe('addYears', () => {
  it('steps across the missing year 0', () => {
    expect(addYears(5, -10)).toBe(-6);
    expect(addYears(-1, 1)).toBe(1);
    expect(addYears(1, -1)).toBe(-1);
    expect(addYears(-221, 10)).toBe(-211);
    expect(addYears(1900, 10)).toBe(1910);
  });
});
