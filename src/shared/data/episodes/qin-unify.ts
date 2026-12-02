import type { Episode } from '../types.ts';

/** 秦灭六国 — the model episode (docs/design/episodes.md § Writing). */
export const QIN_UNIFY: Episode = {
  id: 'qin-unify',
  era: 'zhanguo',
  title: { zh: '秦灭六国', en: 'Qin conquers the six states' },
  span: [-230, -221],
  question: {
    zh: '战国七雄并立两百多年，为什么最后是偏居西方的秦统一了天下？',
    en: 'Seven great states stood side by side for more than two centuries. Why was it Qin, out on the western edge, that united them?',
  },
  answer: {
    zh: '变法让秦把每一户的耕作和兵役都组织进国家；水利让关中和成都平原成了粮仓；不问出身地任用各国人才。几代人积累的国力，使秦能在十年里把六国各个击破。',
    en: 'Reform let Qin organise every household’s farming and soldiering for the state; irrigation turned the Guanzhong plain and the Chengdu plain into granaries; and Qin employed talent from every state regardless of origin. Strength built up over generations let it defeat the six states one by one within ten years.',
  },
  maps: [
    { year: -230, label: { zh: '前230年 · 七国并立', en: '230 BCE · seven states' } },
    { year: -221, label: { zh: '前221年 · 秦一统', en: '221 BCE · Qin unites' } },
  ],
  at: [113.5, 34.2, 46],
  background: [
    {
      year: -230,
      text: {
        zh: '公元前4世纪中期，[[shangyang|商鞅变法]]在秦推行：废除井田、奖励耕战、按军功授爵、普遍设县。从此，秦的每一户人力和粮食都被组织进国家。公元前260年[[changping|长平之战]]，秦击溃赵军主力，此后东方再没有一个国家能单独与秦抗衡。',
        en: 'In the mid-4th century BCE [[shangyang|Shang Yang’s reforms]] remade Qin: the well-field system was abolished, farming and fighting were rewarded, ranks were granted for merit in war, and counties were set up across the state. From then on the labour and grain of every Qin household were organised by the state. At [[changping|Changping]] in 260 BCE Qin destroyed the main army of Zhao; after that no eastern state could stand against Qin alone.',
      },
    },
    {
      text: {
        zh: '国力还来自水利和人才。李冰主持修建[[dujiangyan|都江堰]]，成都平原从此“水旱从人”（旱涝都能由人控制）；韩国水工郑国主持开凿的[[l-zhanguo-22|郑国渠]]灌溉了关中。秦王嬴政亲政后，听从李斯[[l-zhanguo-26|《谏逐客书》]]的劝谏，没有驱逐来自各国的客卿，东方的人才继续为秦所用。',
        en: 'Strength also came from water and from people. Li Bing’s [[dujiangyan|Dujiangyan]] made the Chengdu plain proof against flood and drought, and the [[l-zhanguo-22|Zhengguo Canal]], dug under Zheng Guo, an engineer from the state of Han, watered Guanzhong. When King Zheng took power he heeded Li Si’s [[l-zhanguo-26|Memorial against Expelling Guest Ministers]] and did not expel the advisers who had come from other states, so talent from the east went on serving Qin.',
      },
    },
  ],
  course: [
    {
      year: -230,
      text: {
        zh: '公元前230年，秦首先[[m-zhanguo--230|灭韩]]，两年后[[m-zhanguo--228|攻破赵都邯郸]]。燕太子丹派[[l-zhanguo-28|荆轲刺杀秦王]]，没有成功，反而让秦有了攻燕的理由。',
        en: 'In 230 BCE Qin [[m-zhanguo--230|destroyed Han]] first; two years later it [[m-zhanguo--228|took Handan, the capital of Zhao]]. Crown Prince Dan of Yan sent [[l-zhanguo-28|Jing Ke to assassinate the king of Qin]]; the attempt failed and gave Qin its reason to attack Yan.',
      },
    },
    {
      text: {
        zh: '公元前225年，王贲[[m-zhanguo--225|引黄河水灌大梁]]，魏国灭亡；王翦率六十万大军[[m-zhanguo--223|攻灭楚国]]；随后秦军[[m-zhanguo--222|攻入辽东]]，俘虏燕王喜。',
        en: 'In 225 BCE Wang Ben [[m-zhanguo--225|flooded Daliang with the Yellow River]] and Wei fell; Wang Jian led six hundred thousand men to [[m-zhanguo--223|conquer Chu]]; then Qin armies [[m-zhanguo--222|pushed into Liaodong]] and captured King Xi of Yan.',
      },
    },
    {
      year: -221,
      text: {
        zh: '公元前221年，秦军南下，齐国不战而降，[[m-qin--221|齐国灭亡]]。从灭韩到灭齐只用了十年。秦王嬴政[[qin_unify|统一六国]]，建立起中国历史上第一个统一的中央集权国家。',
        en: 'In 221 BCE Qin armies came down on Qi, which surrendered without a fight, and [[m-qin--221|Qi was gone]]. From Han to Qi had taken just ten years. King Zheng of Qin had [[qin_unify|united the six states]], founding the first unified, centrally governed state in Chinese history.',
      },
    },
  ],
  impact: [
    {
      year: -221,
      text: {
        zh: '秦的统一结束了春秋战国以来五百多年的诸侯割据，各地之间的往来与交流变得容易。“大一统”从此成为后世王朝反复追求的目标，奠定了统一多民族国家的基本格局。',
        en: 'Unification ended more than five centuries of rival lords since the Spring and Autumn period and made contact between regions far easier. “Great unity” became the goal that later dynasties pursued again and again, setting the basic shape of a unified multi-ethnic state.',
      },
    },
    {
      text: {
        zh: '但统一是靠长年战争打下来的。怎样治理这片从未统一过的广大土地，是秦接下来必须回答的问题。',
        en: 'But unity had been won by years of war. How to govern a vast land that had never been one was the question Qin now had to answer.',
      },
    },
  ],
  events: ['shangyang', 'changping', 'dujiangyan', 'l-zhanguo-22', 'l-zhanguo-26', 'm-zhanguo--230', 'm-zhanguo--228', 'l-zhanguo-28', 'm-zhanguo--225', 'm-zhanguo--223', 'm-zhanguo--222', 'm-qin--221', 'qin_unify'],
  people: [
    { name: { zh: '嬴政', en: 'Ying Zheng' }, role: { zh: '秦王，统一后称始皇帝', en: 'King of Qin, then the First Emperor' }, person: 'qinshihuang' },
    { name: { zh: '李斯', en: 'Li Si' }, role: { zh: '楚国人，入秦为客卿，后任丞相', en: 'A man of Chu who came to Qin as a guest minister; later chancellor' }, person: 'lisi' },
    { name: { zh: '王翦', en: 'Wang Jian' }, role: { zh: '秦将，灭赵、灭楚', en: 'Qin general who conquered Zhao and Chu' }, person: 'wangjian' },
    { name: { zh: '李冰', en: 'Li Bing' }, role: { zh: '秦蜀郡守，主持修建都江堰', en: 'Qin governor of Shu who built Dujiangyan' }, person: 'libing' },
  ],
  terms: [
    { term: { zh: '变法', en: 'Reform (bianfa)' }, def: { zh: '战国时各国改革旧制度、富国强兵的运动，以秦国商鞅变法最为彻底。', en: 'The Warring States’ reforms of old institutions to enrich the state and strengthen its army; Shang Yang’s in Qin went furthest.' } },
    { term: { zh: '客卿', en: 'Guest minister' }, def: { zh: '在本国任高官的外国人。秦的许多重臣，如商鞅、李斯，都是客卿。', en: 'A foreigner holding high office. Many of Qin’s great ministers, Shang Yang and Li Si among them, came from other states.' } },
    { term: { zh: '中央集权', en: 'Centralised rule' }, def: { zh: '国家权力集中于中央朝廷，地方官由中央任免，听命于中央。', en: 'Power held by the court at the centre, with local officials appointed and removed by it.' } },
  ],
  sources: [
    {
      quote: { zh: '及至始皇，奋六世之余烈，振长策而御宇内，吞二周而亡诸侯。', en: 'Then came the First Emperor, who carried on the achievements of six generations, cracked his long whip to drive the world before him, swallowed the two Zhou and destroyed the lords.' },
      cite: { zh: '贾谊《过秦论》（西汉）', en: 'Jia Yi, The Faults of Qin (Western Han)' },
      gloss: { zh: '“奋六世之余烈”：统一不是秦始皇一人之功，而是秦六代君主积累国力的结果。', en: '“Six generations”: unification was not one man’s work but the fruit of strength gathered by six Qin rulers.' },
    },
    {
      quote: { zh: '泰山不让土壤，故能成其大；河海不择细流，故能就其深。', en: 'Mount Tai refuses no soil, and so it is great; the rivers and seas reject no stream, and so they are deep.' },
      cite: { zh: '李斯《谏逐客书》（前237年）', en: 'Li Si, Memorial against Expelling Guest Ministers (237 BCE)' },
      gloss: { zh: '李斯用山海作比：秦要成就大业，就必须广纳各国人才。', en: 'Li Si’s image of mountain and sea: to do great things Qin had to welcome talent from everywhere.' },
    },
  ],
  causes: ['zhanguo-change', 'hundred-schools'],
  leads: ['qin-rule'],
  textbook: [{ book: 'g7a', unit: 3 }, { book: 'hs1', unit: 1 }],
  themes: ['unity'],
  checks: [
    {
      q: { zh: '下列哪一项不是秦能统一六国的原因？', en: 'Which of these was NOT a reason Qin could unite the six states?' },
      options: [
        { zh: '商鞅变法后秦国国力日益强盛', en: 'Its steadily growing strength after Shang Yang’s reforms' },
        { zh: '兴修水利，粮食充足', en: 'Irrigation works and plentiful grain' },
        { zh: '广泛任用各国人才', en: 'Employing talent from every state' },
        { zh: '六国共同推举秦王为天子', en: 'The six states chose Qin’s king as Son of Heaven' },
      ],
      answer: 3,
      why: { zh: '六国是被秦逐一攻灭的，并没有推举秦王。其余三项都是秦强大的原因。', en: 'Qin conquered the six states one by one; none chose its king. The other three are all reasons for Qin’s strength.' },
    },
    {
      q: { zh: '秦灭六国，最后一个灭亡的是哪一国？', en: 'Which of the six states fell last?' },
      options: [{ zh: '韩', en: 'Han' }, { zh: '赵', en: 'Zhao' }, { zh: '楚', en: 'Chu' }, { zh: '齐', en: 'Qi' }],
      answer: 3,
      why: { zh: '前230年灭韩最早，前221年齐国投降最晚，统一由此完成。', en: 'Han fell first in 230 BCE; Qi surrendered last in 221 BCE, completing unification.' },
    },
    {
      q: { zh: '贾谊说秦始皇“奋六世之余烈”，这说明了什么？', en: 'Jia Yi says the First Emperor “carried on the achievements of six generations”. What does this show?' },
      options: [
        { zh: '秦始皇统治了六十年', en: 'The First Emperor ruled for sixty years' },
        { zh: '统一是几代人积累国力的结果', en: 'Unification rested on strength built up over generations' },
        { zh: '秦先后经历了六次大规模变法', en: 'Qin went through six great reforms in turn' },
        { zh: '秦灭六国用了六年', en: 'Qin took six years to conquer the six states' },
      ],
      answer: 1,
      why: { zh: '“六世”指秦孝公以来的六代君主，统一建立在他们长期积累的基础上。', en: '“Six generations” are the six rulers since Duke Xiao; unification stood on what they had built.' },
    },
  ],
};
