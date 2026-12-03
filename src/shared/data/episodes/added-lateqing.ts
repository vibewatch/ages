import { ev } from '../event-kit.ts';
import type { HistEvent } from '../types.ts';

/** Core late-Qing textbook events the episodes name that had no event of their own (八上 units 1–2, 纲要上 unit 5). */
export const ADDED_LATEQING: HistEvent[] = [
  ev({ id: 'ep-zizheng', y: 1859, k: 'reform', at: [118.78, 32.05], w: 2, m: 'scroll', c: 'g8a.1 hs1.5', who: [['洪仁玕', 'Hong Rengan']],
    t: ['洪仁玕提出《资政新篇》', 'Hong Rengan’s New Treatise on Government'],
    s: ['1859年，洪仁玕到天京后提出《资政新篇》，主张学习西方，兴办铁路、轮船、银行和工矿企业。这是近代中国第一个发展资本主义的方案，但因战事紧迫，没有能够实施。',
      'In 1859 Hong Rengan, newly arrived in Tianjing, put forward the New Treatise on Government: learn from the West and build railways, steamships, banks, mines and factories. It was modern China’s first plan for capitalist development, but war kept it from being carried out.'],
    p: [['1859年 · 天京', '1859 · Tianjing'], ['主张学习西方、发展资本主义', 'learn from the West, develop capitalism'], ['未能实施', 'never carried out']],
    wiki: ['资政新篇', 'A New Treatise on Aids to Administration'] }),
  ev({ id: 'ep-tongwenguan', y: 1862, k: 'culture', at: [116.4, 39.91], w: 2, m: 'scroll', c: 'g8a.2 hs1.5',
    t: ['京师同文馆创办', 'The Tongwen Guan school founded'],
    s: ['1862年，清政府在北京设立京师同文馆，起初培养外语翻译人才，后来又增设天文、算学等课程。它是洋务派创办的第一所新式学堂。',
      'In 1862 the Qing government opened the Tongwen Guan in Beijing, first to train interpreters, later adding astronomy and mathematics. It was the first new-style school of the Self-Strengthening reformers.'],
    p: [['1862年 · 北京', '1862 · Beijing'], ['培养翻译人才', 'trained interpreters'], ['第一所新式学堂', 'first new-style school']],
    wiki: ['京师同文馆', 'Tongwen Guan'] }),
  ev({ id: 'ep-yihetuan', y: 1899, k: 'revolution', at: [116.43, 37.17], w: 2, m: 'flag', c: 'g8a.2 hs1.5',
    t: ['义和团运动兴起', 'Rise of the Boxer movement'],
    aka: ['义和团运动', 'Boxer Rebellion', 'Boxer Uprising'],
    s: ['甲午战争后，外国教会势力深入内地，民教冲突不断。山东、直隶一带的民间组织义和拳发展为义和团，1899年前后提出“扶清灭洋”的口号，1900年大批进入京津地区。',
      'After 1895 foreign missions spread deep inland and clashes with converts multiplied. In Shandong and Zhili the Yihequan societies grew into the Boxers (Yihetuan), who around 1899 raised the slogan “Support the Qing, destroy the foreign” and in 1900 poured into Beijing and Tianjin.'],
    p: [['山东、直隶', 'Shandong and Zhili'], ['“扶清灭洋”', '“Support the Qing, destroy the foreign”'], ['1900年进入京津', 'into Beijing and Tianjin, 1900']],
    wiki: ['义和团运动', 'Boxer Rebellion'] }),
  ev({ id: 'ep-xinchou', y: 1901, k: 'diplomacy', at: [116.4, 39.9], w: 2, m: 'scroll', c: 'g8a.2 hs1.5', who: [['李鸿章', 'Li Hongzhang']],
    t: ['《辛丑条约》签订', 'The Boxer Protocol signed'],
    s: ['1901年9月，清政府与十一国在北京签订《辛丑条约》：赔款白银4.5亿两，分39年还清；划定北京东交民巷为使馆界，由各国驻兵保护；拆毁大沽炮台，允许列强在北京到山海关铁路沿线要地驻兵；严禁中国人成立或参加反帝组织。',
      'In September 1901 the Qing signed the Boxer Protocol with eleven powers in Beijing: an indemnity of 450 million taels over 39 years; a Legation Quarter in Dongjiaomin Lane guarded by foreign troops; the Dagu forts razed and foreign garrisons along the Beijing–Shanhaiguan railway; and Chinese forbidden to form or join anti-imperialist groups.'],
    p: [['赔款4.5亿两', '450 million taels'], ['使馆界与驻兵', 'Legation Quarter and garrisons'], ['拆毁大沽炮台', 'Dagu forts razed']],
    wiki: ['辛丑条约', 'Boxer Protocol'] }),
];
