import { ev } from '../event-kit.ts';
import type { HistEvent } from '../types.ts';

/** Events the 明清 episodes need that the corpus lacks (no chronicle event lies within ±1 year and 1.5° of either). */
export const ADDED_MINGQING: HistEvent[] = [
  ev({ id: 'ep-ming-shangbang', y: 1550, end: 1644, k: 'economy', at: [118.44, 29.87], w: 2, c: 'g7b.3 hs1.4',
    t: ['徽商、晋商与商帮', 'Huizhou and Shanxi merchants: the merchant groups'],
    s: ['明朝中后期商品经济活跃，出现了以地域和乡亲关系结成的商人群体——商帮。其中徽州的徽商和山西的晋商实力最强，他们的生意遍及全国各地。',
      'As trade grew in the mid and late Ming, merchants from the same region banded together into merchant groups (shangbang). The strongest were the Huizhou merchants and the Shanxi merchants, whose business reached across the whole country.'],
    p: [['明朝中后期', 'mid and late Ming'], ['以地域、乡亲关系结成', 'bound by home region and kinship'], ['徽商与晋商最著名', 'Huizhou and Shanxi merchants the best known']],
    wiki: ['徽商', 'Huizhou merchants'] }),
  ev({ id: 'ep-ming-yangming', y: 1508, k: 'culture', at: [106.59, 26.84], w: 2, m: 'scroll', c: 'hs1.4', who: [['王守仁', 'Wang Shouren']],
    t: ['王守仁龙场悟道', 'Wang Shouren’s awakening at Longchang'],
    s: ['王守仁（王阳明）被贬到贵州龙场做驿丞，在困境中领悟到“心即理”。他主张“致良知”“知行合一”，发展了心学，在明朝中后期影响很大。',
      'Exiled to a post station at Longchang in Guizhou, Wang Shouren (Wang Yangming) came to see that principle lies in the mind itself. He taught “extending innate knowing” and “the unity of knowing and acting”, developing the School of Mind, which became very influential in the later Ming.'],
    p: [['贬谪贵州龙场', 'exiled to Longchang, Guizhou'], ['心学', 'School of Mind'], ['致良知、知行合一', 'innate knowing; unity of knowing and acting']],
    wiki: ['王守仁', 'Wang Yangming'] }),
];
