import { describe, expect, it } from 'vitest';
import { kindOf, modelOf } from '../../src/shared/data/corpus.ts';
import { OWN_CONTENT } from '../../src/shared/data/content/index.ts';
import { MODEL_KINDS } from '../../src/shared/data/event-kit.ts';

const model = (zh: string, year: number) => modelOf(zh, kindOf(zh, year), year);
const ROWS = [...OWN_CONTENT.milestones, ...OWN_CONTENT.landmarks].map(m => ({ ...m, model: model(m.title.zh, m.year) }));

describe('chronicle headline models (modelOf)', () => {
  it('picks the right model for representative headlines, including known false positives', () => {
    const cases: [string, number, string | undefined, string?][] = [
      // ships: 淮海 is not a sea battle, 神舟 飞船 is a spacecraft, a modern navy is no wooden junk
      ['淮海战役，人民解放军歼灭国民党军主力五十五万余人', 1948, undefined],
      ['“神舟五号”载人飞船发射成功，杨利伟成为中国首位航天员', 2003, 'rocket', 'shenzhou'],
      ['中国第一颗人造地球卫星“东方红一号”发射成功', 1970, 'rocket', 'launch'],
      ['中国第一艘航空母舰辽宁舰交付海军', 2012, undefined],
      ['李鸿章创办轮船招商局', 1872, undefined],
      ['左宗棠创办福州船政局', 1866, 'factory', 'jiangnan'],
      ['北洋舰队正式成军', 1888, 'warship', 'jiawu'],
      ['刘仁轨在白江口击败倭国与百济水军，焚其船四百艘', 663, 'fireship'],
      ['王濬率楼船自益州顺江东下伐吴', 279, 'warship'],
      ['露梁海战，明朝与朝鲜水师围歼撤退的日军，邓子龙、李舜臣战死', 1598, 'junk'],
      ['通惠河凿成（郭守敬主持），大运河漕船可直抵大都', 1293, 'boat'],
      ['郑和率船队从刘家港出发，第一次下西洋', 1405, 'junk'],
      // bridges: 陈桥 and 瓦桥(关) are place names; the stone-arch default is pre-modern
      ['赵匡胤发动陈桥兵变，建立宋朝', 960, 'army'],
      ['后周世宗北伐契丹，收复瓦桥、益津、淤口三关', 959, 'gate'],
      ['工匠李春主持修建赵州桥，大拱两肩各开两个小拱', 595, 'bridge'],
      ['武汉长江大桥建成通车', 1957, undefined],
      ['七七事变，日军进攻卢沟桥，发动全面侵华战争，中国全民族抗战开始', 1937, 'bridge', 'lugou'],
      // passes: 关羽, 关中, 关东 are not gates
      ['吕蒙白衣渡江攻取荆州，关羽兵败被杀', 219, 'army'],
      ['李渊在晋阳起兵，西入关中攻取长安', 617, 'army'],
      ['关东诸侯起兵讨伐董卓', 190, 'army'],
      ['哥舒翰兵败灵宝，潼关失守', 756, 'gate'],
      // guns: the Qing cannon for Qing wars, a field gun after 1912, none before 1840
      ['英军再次攻陷定海，葛云飞等三总兵战死', 1841, 'cannon'],
      ['淞沪会战，中国军队在上海抗击日军三个月', 1937, 'cannon', 'field'],
      ['卫青、霍去病远征漠北，大破匈奴', -119, 'rider'],
      // rulers: a palace for a Qing accession; no 人民英雄纪念碑 for 1908, and diplomacy is a flag
      ['光绪帝、慈禧太后相继去世，溥仪即位', 1908, 'palace'],
      ['中美正式建立外交关系', 1979, 'flag'],
      // walls, temples, modern works
      ['蒙恬连接秦、赵、燕旧城墙，筑成万里长城', -214, 'wall'],
      ['长安大秦寺立《大秦景教流行中国碑》', 781, 'scroll'],
      ['唐胥铁路建成，开平煤矿的煤由此外运', 1881, 'train'],
      ['青藏铁路全线通车', 2006, 'train'], // no style: its year picks the diesel (trainVariant in rich2.ts)
      ['长江三峡水利枢纽工程正式开工', 1994, 'dam'],
      ['上海世界博览会举办', 2010, 'skyline'],
      ['“中国天眼”在贵州平塘落成启用，是世界最大的单口径射电天文望远镜', 2016, undefined],
    ];
    for (const [zh, year, kind, style] of cases) {
      const m = model(zh, year);
      expect(m?.kind, zh).toBe(kind);
      if (style) expect(m?.style, zh).toBe(style);
    }
  });

  it('classifies 香港 headlines as not economic (港 is a port only on its own)', () => {
    expect(kindOf('香港回归祖国，中国政府恢复对香港行使主权', 1997)).not.toBe('economy');
    expect(kindOf('中英两国政府签署关于香港问题的联合声明', 1984)).toBe('diplomacy');
  });

  it('gives no chronicle row a model from outside its age or an unknown kind', () => {
    const bad: string[] = [];
    for (const r of ROWS) {
      const m = r.model, zh = r.title.zh, y = r.year;
      if (!m) continue;
      const say = (why: string) => bad.push(`${r.id} ${y} ${m.kind}${m.style ? `/${String(m.style)}` : ''}: ${why} — ${zh}`);
      if (!(MODEL_KINDS as readonly string[]).includes(m.kind)) say('unknown model kind');
      if (['junk', 'fireship', 'boat'].includes(m.kind) && y >= 1840) say('wooden ship after 1840');
      if (m.kind === 'warship' && y >= 1840 && m.style !== 'jiawu') say('galley for a modern navy');
      if (m.kind === 'warship' && y >= 1950) say('no model for a modern warship');
      if (m.kind === 'cannon' && y < 1840) say('cannon before 1840');
      if (m.kind === 'train' && y < 1876) say('train before 1876');
      if (m.kind === 'train' && m.style) say('a train style fixed by keyword: the year picks steam, diesel or CRH');
      if (m.kind === 'rocket' && (y < 1960 || !/卫星|飞船|神舟|嫦娥|航天|火箭|探月|空间站/.test(zh))) say('rocket for a non-space event');
      if (m.kind === 'factory' && y < 1861) say('factory before the Self-Strengthening Movement');
      if (m.kind === 'wall' && !/长城|城墙|筑城/.test(zh)) say('wall for a non-wall event');
      if (m.kind === 'bridge' && !/桥/.test(zh)) say('bridge without a bridge');
      if (m.kind === 'bridge' && y >= 1840 && !m.style) say('the Sui stone arch for a modern bridge');
      if (m.kind === 'palace' && y >= 1912) say('imperial hall after 1912');
      if (m.kind === 'monument') say('人民英雄纪念碑 from a keyword');
      if (/淮海|飞船|神舟/.test(zh) && ['junk', 'warship', 'fireship', 'boat'].includes(m.kind)) say('ship from 淮海/飞船/神舟');
    }
    expect(bad).toEqual([]);
  });
});
