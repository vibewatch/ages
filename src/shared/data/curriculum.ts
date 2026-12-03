import type { Book, I18n, Unit } from './types.ts';

/**
 * Textbooks (统编版). Unit-level tags are used because lesson numbers differ between printings. Unit titles follow the
 * current editions (七上 2024, 七下 2025, 八上 2025, 八下 2026, 《纲要》上 revised 2025). 八上 2025 has seven units and 22 lessons:
 * the old unit 8 (近代经济、社会生活与教育文化事业的发展) was folded into the narrative — national capitalism and Zhang Jian
 * into lesson 5, the Tongwen Guan into lesson 4, the Imperial University and the end of the examinations into lesson 6
 * (all unit 2), the Nanjing government's new customs into lesson 9 and the "brief spring" into lesson 10 (unit 3). So its
 * events are tagged g8a.2 / g8a.3; the Beijing–Zhangjiakou railway (1909), whose new place we could not confirm, goes by date
 * to unit 3.
 * 八下 2026 (first used spring 2026) drops the old six topic units and tells the PRC's history in time order in seven
 * units: 1–2 socialist revolution and construction, 3–5 reform and opening-up, 6–7 the new era. Material the old topic
 * units held (ethnic autonomy, Hong Kong and Macao, defence, diplomacy, science, daily life) sits in the unit of its years.
 * 《纲要》上, revised edition (on the national smart-education platform since September 2025): eleven units and 30 lessons.
 * The Liao–Song–Xia–Jin–Yuan economy, society and culture are one lesson (11), and a new unit 11, 中国特色社会主义新时代
 * (lessons 29–30), takes the years from the 18th Party Congress (2012) to the 20th (2022) out of unit 10, which now runs
 * 1976–2012. Unit 1 says 秦汉统一多民族封建国家 and unit 10 改革开放和社会主义现代化建设新时期, as the book does.
 * A unit's `range` is the years it teaches; a book's ranges leave no gap, and a tagged event lies inside its unit's range
 * unless tests/unit/curriculum.test.ts lists it as a deliberate exception (Humen 1839 opens 八上 unit 1).
 */
export const BOOKS: Record<Book, { name: I18n; level: 'middle' | 'high' }> = {
  g7a: { name: { zh: '七年级上册', en: 'Grade 7, Vol. 1' }, level: 'middle' },
  g7b: { name: { zh: '七年级下册', en: 'Grade 7, Vol. 2' }, level: 'middle' },
  g8a: { name: { zh: '八年级上册', en: 'Grade 8, Vol. 1' }, level: 'middle' },
  g8b: { name: { zh: '八年级下册', en: 'Grade 8, Vol. 2' }, level: 'middle' },
  hs1: { name: { zh: '高中《中外历史纲要（上）》', en: 'High school: Outline of Chinese & World History I' }, level: 'high' },
};

const U = (book: Book, unit: number, zh: string, en: string, range: [number, number]): Unit => ({ book, unit, title: { zh, en }, range });

export const UNITS: Unit[] = [
  U('g7a', 1, '史前时期：原始社会与中华文明的起源', 'Prehistory: primitive society and the origins of Chinese civilisation', [-1_700_000, -2070]),
  U('g7a', 2, '夏商周时期：奴隶制王朝的更替和向封建社会的过渡', 'Xia, Shang and Zhou: the succession of slave-owning dynasties and the transition to feudal society', [-2070, -221]),
  U('g7a', 3, '秦汉时期：统一多民族封建国家的建立和巩固', 'Qin and Han: founding and consolidating a unified multi-ethnic feudal state', [-221, 220]),
  U('g7a', 4, '三国两晋南北朝时期：政权分立与民族交融', 'Three Kingdoms to Northern & Southern Dynasties: division and integration', [220, 589]),
  U('g7b', 1, '隋唐时期：繁荣与开放的时代', 'Sui and Tang: an age of prosperity and openness', [581, 907]),
  U('g7b', 2, '辽宋夏金元时期：民族关系发展和社会变化', 'Liao, Song, Xia, Jin and Yuan: ethnic relations and social change', [907, 1368]),
  U('g7b', 3, '明清时期（至鸦片战争前）：统一多民族封建国家的巩固与发展', 'Ming and Qing (to the Opium War): consolidating and developing the unified multi-ethnic feudal state', [1368, 1840]),
  U('g8a', 1, '中国开始沦为半殖民地半封建社会', 'China begins to become semi-colonial and semi-feudal', [1840, 1864]),
  U('g8a', 2, '早期现代化的初步探索和民族危机加剧', 'First steps towards modernisation and a deepening national crisis', [1861, 1901]),
  U('g8a', 3, '资产阶级民主革命与中华民国的建立', 'The bourgeois democratic revolution and the Republic of China', [1894, 1916]),
  U('g8a', 4, '新民主主义革命的兴起', 'The rise of the New Democratic Revolution', [1915, 1922]),
  U('g8a', 5, '从国共合作到农村革命根据地的建立', 'From KMT–CPC cooperation to the rural revolutionary base areas', [1923, 1936]),
  U('g8a', 6, '中华民族的抗日战争', 'The Chinese nation’s War of Resistance against Japanese Aggression', [1931, 1945]),
  U('g8a', 7, '人民解放战争', 'The War of Liberation', [1945, 1949]),
  U('g8b', 1, '中华人民共和国成立和社会主义制度建立', 'The founding of the People’s Republic and the establishment of the socialist system', [1949, 1956]),
  U('g8b', 2, '社会主义建设道路的探索', 'Exploring the road of socialist construction', [1956, 1976]),
  U('g8b', 3, '改革开放与中国特色社会主义的开创', 'Reform and opening-up: socialism with Chinese characteristics begins', [1976, 1992]),
  U('g8b', 4, '中国特色社会主义迈向21世纪', 'Socialism with Chinese characteristics into the 21st century', [1992, 2002]),
  U('g8b', 5, '在新形势下坚持和发展中国特色社会主义', 'Upholding and developing socialism with Chinese characteristics in new conditions', [2002, 2012]),
  U('g8b', 6, '中国特色社会主义进入新时代', 'Socialism with Chinese characteristics enters a new era', [2012, 2021]),
  U('g8b', 7, '全面建设社会主义现代化国家', 'Building a modern socialist country in all respects', [2021, 2025]),
  U('hs1', 1, '从中华文明起源到秦汉统一多民族封建国家的建立与巩固', 'From the origins of Chinese civilisation to the founding and consolidation of the unified multi-ethnic Qin–Han feudal state', [-1_700_000, 220]),
  U('hs1', 2, '三国两晋南北朝的民族交融与隋唐统一多民族封建国家的发展', 'Ethnic integration (220–589) and the Sui–Tang empire', [220, 907]),
  U('hs1', 3, '辽宋夏金多民族政权的并立与元朝的统一', 'Coexisting regimes of Liao, Song, Xia and Jin; Yuan unification', [907, 1368]),
  U('hs1', 4, '明清中国版图的奠定与面临的挑战', 'Ming and Qing: shaping China’s territory and facing new challenges', [1368, 1840]),
  U('hs1', 5, '晚清时期的内忧外患与救亡图存', 'Late Qing: crises at home and abroad, and the struggle for survival', [1840, 1901]),
  U('hs1', 6, '辛亥革命与中华民国的建立', 'The 1911 Revolution and the Republic of China', [1901, 1919]),
  U('hs1', 7, '中国共产党成立与新民主主义革命兴起', 'The founding of the CPC and the rise of the New Democratic Revolution', [1915, 1937]),
  U('hs1', 8, '中华民族的抗日战争和人民解放战争', 'The War of Resistance against Japan and the War of Liberation', [1931, 1949]),
  U('hs1', 9, '中华人民共和国成立和社会主义革命与建设', 'Founding of the PRC; socialist revolution and construction', [1949, 1976]),
  U('hs1', 10, '改革开放和社会主义现代化建设新时期', 'Reform and opening-up and the new period of socialist modernisation', [1976, 2012]),
  U('hs1', 11, '中国特色社会主义新时代', 'Socialism with Chinese characteristics in the new era', [2012, 2025]),
];

export const unitOf = (book: Book, unit: number): Unit | undefined => UNITS.find(u => u.book === book && u.unit === unit);
