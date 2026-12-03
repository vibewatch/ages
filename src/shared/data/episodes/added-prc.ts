import { ev } from '../event-kit.ts';
import type { HistEvent } from '../types.ts';

/** Events the PRC episodes (prc.ts) name that the curated set lacked. */
export const ADDED_PRC: HistEvent[] = [
  ev({ id: 'ep-bada', y: 1956, k: 'politics', at: 'beijing', w: 2, c: 'g8b.2 hs1.9',
    t: ['中共八大', 'The Eighth Party Congress'],
    s: ['1956年9月，中国共产党第八次全国代表大会在北京召开。大会指出，社会主义制度在我国已经基本建立，国内的主要矛盾已经是人民对于经济文化迅速发展的需要同当前经济文化不能满足人民需要的状况之间的矛盾，党和人民的主要任务是集中力量发展社会生产力。',
      'In September 1956 the Communist Party of China held its Eighth National Congress in Beijing. It judged that the socialist system was basically in place, that the main contradiction at home was now between the people’s need for rapid economic and cultural growth and the inability of the present economy and culture to meet it, and that the chief task was to concentrate on developing the productive forces.'],
    p: [['1956年9月', 'September 1956'], ['国内主要矛盾的新判断', 'a new view of the main contradiction'], ['集中力量发展社会生产力', 'concentrate on developing production']],
    wiki: ['中国共产党第八次全国代表大会', '8th National Congress of the Chinese Communist Party'] }),
  ev({ id: 'ep-poverty', y: 2021, k: 'economy', at: 'beijing', w: 2, c: 'g8b.7 hs1.11',
    t: ['脱贫攻坚与全面建成小康社会', 'Ending absolute poverty; a moderately prosperous society'],
    s: ['2021年2月，我国宣告脱贫攻坚战取得全面胜利，现行标准下农村贫困人口全部脱贫，贫困县全部摘帽，困扰中华民族几千年的绝对贫困问题得到历史性解决。同年7月1日，我国宣告全面建成小康社会。',
      'In February 2021 China declared complete victory in its campaign against poverty: by the current standard every rural poor person had left poverty and every poor county had been lifted out, and absolute poverty, which had troubled the Chinese nation for thousands of years, was eliminated — a historic achievement. On 1 July that year it declared a moderately prosperous society built in all respects.'],
    p: [['2021年2月 · 脱贫攻坚战全面胜利', 'February 2021: poverty campaign won'], ['绝对贫困问题历史性解决', 'absolute poverty ended'], ['2021年7月1日 · 全面建成小康社会', '1 July 2021: moderate prosperity']],
    wiki: ['脱贫攻坚', 'Poverty alleviation in China'] }),
];
