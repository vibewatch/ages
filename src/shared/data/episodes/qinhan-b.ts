import type { Episode } from '../types.ts';

/** 汉武帝 to the end of the Eastern Han: unity under Emperor Wu, the Silk Road, the fall of the Han, Qin–Han culture. */
export const QINHAN_B: Episode[] = [
  {
    id: 'han-wudi',
    era: 'whan',
    title: { zh: '汉武帝巩固大一统', en: 'Emperor Wu strengthens the unified empire' },
    span: [-141, -87],
    question: {
      zh: '汉初几十年休养生息，国家富了，诸侯王和匈奴却成了心腹大患。汉武帝是怎样把一个松散的帝国变成真正统一的国家的？',
      en: 'Decades of rest had made the early Han rich, but the princes and the Xiongnu were still deep threats. How did Emperor Wu turn a loose empire into a truly unified state?',
    },
    answer: {
      zh: '政治上用推恩令分小王国，把地方权力收归中央；思想上独尊儒术，用一套共同的道理统一人心；经济上把铸币和盐铁收归国家，充实国库；军事上北击匈奴、开拓南方和东北，扩大并巩固了疆域。',
      en: 'In politics the Edict of Grace broke the kingdoms into small pieces and drew power back to the centre; in thought Confucianism became the one official teaching; in the economy coinage, salt and iron passed to the state and filled the treasury; and in war Han armies drove back the Xiongnu and pushed south and north-east, widening and securing the empire.',
    },
    maps: [
      { year: -141, label: { zh: '前141年 · 武帝即位', en: '141 BCE · Emperor Wu takes the throne' } },
      { year: -100, label: { zh: '前100年 · 疆域大开', en: '100 BCE · the empire at its widest' } },
    ],
    at: [110, 35, 52],
    background: [
      {
        year: -141,
        text: {
          zh: '公元前141年汉武帝即位时，经过文景之治，国库里的钱粮多得用不完。但隐患也在积累：诸侯王的封国仍然很大，十几年前还发生过七国之乱；地方豪强兼并土地；北方的匈奴骑兵年年南下侵扰，汉朝只能靠和亲换取暂时的安宁。',
          en: 'When Emperor Wu came to the throne in 141 BCE, the years of Wen and Jing had left the treasuries overflowing with coin and grain. But dangers had built up too: the princes still held large kingdoms, and the revolt of the seven kingdoms was barely a dozen years past; local magnates were swallowing land; and Xiongnu horsemen raided from the north every year, held off only by marriage alliances.',
        },
      },
      {
        text: {
          zh: '汉初“无为而治”的办法，让百姓得以恢复生产，却管不住这些问题。国家已经有了足够的财力，年轻的汉武帝决心改变做法：由朝廷主动出手，把权力、思想和财富都集中到中央。',
          en: 'The early Han habit of “ruling by doing little” had let the people recover, but it could not deal with these problems. Now the state had the wealth to act, and the young emperor resolved to change course: the court itself would step in and gather power, ideas and wealth to the centre.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '对付诸侯王，汉武帝采纳主父偃的建议，[[l-xihan-9|颁布推恩令]]：诸侯王的封地可以分给所有儿子，建成一个个小侯国。王国越分越小，再也无力对抗朝廷。他还设刺史监察地方官和豪强。思想上，他采纳董仲舒的建议，[[hanwudi|“罢黜百家，独尊儒术”]]，在长安兴办太学，用儒家经典培养官员。',
          en: 'Against the princes, Emperor Wu took Zhufu Yan’s advice and [[l-xihan-9|issued the Edict of Grace]]: a prince’s land could be shared among all his sons as small marquisates. The kingdoms grew smaller with each generation and could no longer defy the court. Inspectors were sent out to watch officials and magnates. In thought, he followed Dong Zhongshu and [[hanwudi|made Confucianism the sole official teaching]], founding an Imperial Academy in Chang’an to train officials in the Confucian classics.',
        },
      },
      {
        text: {
          zh: '打仗和治国都需要钱。汉武帝任用桑弘羊等人[[l-xihan-11|实行盐铁官营]]，把利润最大的盐和铁收归国家经营；又把铸币权收归中央，[[l-xihan-12|统一铸造五铢钱]]。这样，富商和诸侯不能再靠煮盐、冶铁、私铸钱币发财，国家的财力大大增强。',
          en: 'War and government both cost money. Emperor Wu had Sang Hongyang and others [[l-xihan-11|put salt and iron under state management]], taking over the two most profitable trades; and he took minting for the centre, [[l-xihan-12|issuing the standard wuzhu coin]]. Merchants and princes could no longer grow rich by boiling salt, smelting iron or casting their own coins, and the state’s means grew greatly.',
        },
      },
      {
        year: -119,
        text: {
          zh: '有了钱粮，汉朝转守为攻。[[l-xihan-8|马邑之谋]]后汉匈战争全面展开：卫青[[m-xihan--127|收复河南地]]，霍去病[[m-xihan--121|夺取河西走廊]]，前119年两人[[l-xihan-10|远征漠北]]，匈奴主力远走。汉朝又向南[[m-xihan--111|攻灭南越]]、[[m-xihan--109|使滇王归附]]，向东北[[m-xihan--108|设乐浪等四郡]]，在新得的土地上设郡管理。',
          en: 'With money and grain in hand, the Han went over to the attack. After [[l-xihan-8|the ambush at Mayi]] full war with the Xiongnu began: Wei Qing [[m-xihan--127|recovered the lands south of the Yellow River bend]], Huo Qubing [[m-xihan--121|took the Hexi Corridor]], and in 119 BCE the two [[l-xihan-10|struck deep north of the Gobi]], driving the Xiongnu far away. To the south the Han [[m-xihan--111|conquered Nanyue]] and [[m-xihan--109|won the submission of the king of Dian]]; to the north-east it [[m-xihan--108|set up Lelang and three other commanderies]], bringing the new lands under commandery rule.',
        },
      },
    ],
    impact: [
      {
        year: -100,
        text: {
          zh: '汉武帝的措施从政治、思想、经济、军事各方面巩固了大一统，西汉进入鼎盛时期。儒家思想从此成为历代王朝的正统思想，影响了中国两千年。但连年征战也让百姓负担沉重，晚年的汉武帝[[l-xihan-19|下轮台诏]]，停止大规模用兵，转而重视农业生产。',
          en: 'Emperor Wu’s measures secured unity in politics, thought, economy and war, and the Western Han reached its height. Confucianism became the orthodox teaching of every later dynasty, shaping China for two thousand years. But constant war weighed heavily on the people, and in old age Emperor Wu [[l-xihan-19|issued the Luntai edict]], halting the great campaigns and turning back to farming.',
        },
      },
      {
        text: {
          zh: '这个强大的帝国留下了三条线索：为联络西方而开辟的道路怎样变成丝绸之路？鼎盛的汉朝后来为什么由盛转衰？统一安定的环境又孕育了怎样的科技与文化？',
          en: 'This powerful empire left three threads to follow. How did a road opened to find allies in the west become the Silk Road? Why did the Han, at its height, later decline? And what science and culture grew out of a united and settled land?',
        },
      },
    ],
    events: ['l-xihan-9', 'hanwudi', 'l-xihan-11', 'l-xihan-12', 'l-xihan-8', 'm-xihan--127', 'm-xihan--121', 'l-xihan-10', 'm-xihan--111', 'm-xihan--109', 'm-xihan--108', 'l-xihan-19'],
    people: [
      { name: { zh: '汉武帝刘彻', en: 'Emperor Wu (Liu Che)' }, role: { zh: '西汉皇帝，在位54年', en: 'Western Han emperor, reigned 54 years' }, person: 'hanwudi' },
      { name: { zh: '董仲舒', en: 'Dong Zhongshu' }, role: { zh: '儒家学者，建议独尊儒术', en: 'Confucian scholar who urged a single official teaching' }, person: 'dongzhongshu' },
      { name: { zh: '卫青', en: 'Wei Qing' }, role: { zh: '大将军，多次击败匈奴', en: 'Grand general who defeated the Xiongnu many times' }, person: 'weiqing' },
      { name: { zh: '霍去病', en: 'Huo Qubing' }, role: { zh: '骠骑将军，夺取河西、远征漠北', en: 'General who took Hexi and struck north of the Gobi' }, person: 'huoqubing' },
      { name: { zh: '桑弘羊', en: 'Sang Hongyang' }, role: { zh: '理财大臣，主持盐铁官营', en: 'Finance minister who ran the salt and iron monopolies' }, person: 'sanghongyang' },
    ],
    terms: [
      { term: { zh: '推恩令', en: 'Edict of Grace (tui’en ling)' }, def: { zh: '允许诸侯王把封地分给所有儿子的法令，表面施恩，实际让王国越分越小。', en: 'A law letting princes share their land among all their sons: a favour on the surface, a way to shrink the kingdoms in fact.' } },
      { term: { zh: '罢黜百家，独尊儒术', en: 'Honouring Confucianism alone' }, def: { zh: '汉武帝采纳董仲舒的建议，把儒学定为官方正统思想，以儒家经典选拔和培养官员。', en: 'Emperor Wu’s policy, on Dong Zhongshu’s advice, of making Confucianism the official teaching and choosing and training officials by its classics.' } },
      { term: { zh: '盐铁官营', en: 'Salt and iron monopolies' }, def: { zh: '由国家经营盐和铁的生产与买卖，禁止私人经营，利润归国家。', en: 'State control of making and selling salt and iron, with private trade banned and the profit going to the state.' } },
    ],
    sources: [
      {
        quote: { zh: '愿陛下令诸侯得推恩分子弟，以地侯之。彼人人喜得所愿，上以德施，实分其国，不削而稍弱矣。', en: 'Let Your Majesty allow the princes to extend their grace to all their sons and make them marquises with land. Each will be glad to get his wish; the throne will seem to bestow favour, yet in fact their kingdoms will be divided, and they will grow weaker without being cut down.' },
        cite: { zh: '《汉书·主父偃传》', en: 'History of the Han, Biography of Zhufu Yan' },
        gloss: { zh: '主父偃说出了推恩令的巧妙：不用强行削地，王国自己就会越分越弱。', en: 'Zhufu Yan explains the cleverness of the edict: without taking any land by force, the kingdoms would weaken themselves.' },
      },
      {
        quote: { zh: '《春秋》大一统者，天地之常经，古今之通谊也。', en: 'The great unity taught in the Spring and Autumn Annals is the constant rule of heaven and earth and the common principle of past and present.' },
        cite: { zh: '《汉书·董仲舒传》', en: 'History of the Han, Biography of Dong Zhongshu' },
        gloss: { zh: '董仲舒把“大一统”说成天经地义，为统一思想、加强中央提供了理论。', en: 'Dong Zhongshu makes “great unity” a law of nature, giving a reason to unite thought and strengthen the centre.' },
      },
    ],
    causes: ['han-recovery', 'hundred-schools'],
    leads: ['silk-road', 'han-decline', 'han-culture'],
    textbook: [{ book: 'g7a', unit: 3 }, { book: 'hs1', unit: 1 }],
    themes: ['unity', 'frontier'],
    checks: [
      {
        q: { zh: '推恩令为什么能削弱诸侯王，又不容易引起反抗？', en: 'Why could the Edict of Grace weaken the princes without easily provoking revolt?' },
        options: [
          { zh: '它直接收回王国封地，另给诸侯王俸禄', en: 'It took back the kingdoms’ land outright and paid the princes a salary' },
          { zh: '王国在子孙间越分越小，名义上却是施恩', en: 'Kingdoms shrank as the sons shared them, yet it looked like a favour' },
          { zh: '它把诸侯王迁到长安居住，便于朝廷监视', en: 'It moved the princes to Chang’an where the court could watch them' },
          { zh: '它允许诸侯王自己铸造钱币', en: 'It let the princes mint their own coins' },
        ],
        answer: 1,
        why: { zh: '推恩令不强行削地，而是让封地分给所有儿子，王国自然变小，诸侯子弟反而得到好处。', en: 'The edict took no land by force; sharing it among all the sons shrank the kingdoms naturally, and the sons even gained by it.' },
      },
      {
        q: { zh: '汉武帝实行盐铁官营、统一铸造五铢钱，主要目的是什么？', en: 'What was the main purpose of the salt and iron monopolies and the standard wuzhu coin?' },
        options: [
          { zh: '放开盐铁经营，鼓励商人自由经商', en: 'To open salt and iron to merchants and encourage free trade' },
          { zh: '减轻农民的赋税', en: 'To lower farmers’ taxes' },
          { zh: '把财权集中到中央，增强国家财力', en: 'To gather revenue at the centre and strengthen state finances' },
          { zh: '方便商人与西域各国交换货物', en: 'To make it easier for merchants to trade with the Western Regions' },
        ],
        answer: 2,
        why: { zh: '这两项措施把最赚钱的行业和铸币权收归中央，削弱了富商和诸侯，为北击匈奴等提供了财力。', en: 'Both took the most profitable trades and the right to mint for the centre, weakening merchants and princes and paying for wars such as those against the Xiongnu.' },
      },
      {
        q: { zh: '汉武帝能够转守为攻、大规模反击匈奴，最重要的前提是什么？', en: 'What made it possible for Emperor Wu to go over to the attack against the Xiongnu?' },
        options: [
          { zh: '汉初几十年积累的雄厚国力', en: 'The wealth built up over the early Han decades' },
          { zh: '匈奴主动请求和亲', en: 'The Xiongnu asking for a marriage alliance' },
          { zh: '张骞带回了西域的军队', en: 'Zhang Qian bringing back armies from the west' },
          { zh: '秦朝留下的长城完全挡住了匈奴', en: 'The Qin wall holding the Xiongnu off completely' },
        ],
        answer: 0,
        why: { zh: '文景之治积累的钱粮，加上盐铁官营增加的收入，使汉朝有能力发动长期战争。', en: 'Grain and coin stored up under Wen and Jing, plus the new monopoly revenue, let the Han wage long wars.' },
      },
    ],
  },
  {
    id: 'silk-road',
    era: 'whan',
    title: { zh: '张骞通西域与丝绸之路', en: 'Zhang Qian, the Western Regions and the Silk Road' },
    span: [-138, 166],
    question: {
      zh: '张骞出使西域本来是为了寻找对付匈奴的盟友，为什么结果却打通了一条连接东西方的大道？',
      en: 'Zhang Qian went west to find an ally against the Xiongnu. Why did his journey end up opening a great road between East and West?',
    },
    answer: {
      zh: '联盟没有结成，但张骞带回了西域各国的真实情况。汉朝随后夺取河西、在西域设立都护，使道路畅通安全；使者和商队往来不断，丝绸向西、物产和宗教向东，形成了丝绸之路，今新疆地区也从此归属中央管辖。',
      en: 'No alliance was made, but Zhang Qian brought back real knowledge of the western lands. The Han then took Hexi and set up a protectorate in the Western Regions, making the road open and safe. Envoys and caravans came and went, silk going west and goods and faiths coming east: this was the Silk Road, and from then on present-day Xinjiang was governed by the centre.',
    },
    maps: [
      { year: -138, label: { zh: '前138年 · 张骞出使', en: '138 BCE · Zhang Qian sets out' } },
      { year: -60, label: { zh: '前60年 · 设西域都护', en: '60 BCE · the Protectorate' } },
      { year: 91, label: { zh: '91年 · 班超任都护', en: '91 CE · Ban Chao as Protector' } },
    ],
    at: [92, 40, 70],
    background: [
      {
        year: -138,
        text: {
          zh: '汉代把玉门关、阳关以西的广大地区称为西域，那里有许多绿洲小国，当时大多受匈奴控制。汉武帝听说大月氏被匈奴打败、被迫西迁，对匈奴怀有仇恨，就想联合大月氏东西夹击匈奴，于是招募使者。',
          en: 'The Han called the lands west of the Yumen and Yang passes the Western Regions. They held many small oasis states, most of them then under the Xiongnu. Emperor Wu heard that the Yuezhi had been beaten by the Xiongnu and driven west, and that they hated their conquerors. Hoping to catch the Xiongnu between them, he looked for an envoy.',
        },
      },
      {
        text: {
          zh: '去西域必须穿过匈奴控制的河西走廊，危险极大。担任郎官的张骞应募，带领一百多人从长安出发。这条路在当时的中原人看来几乎是一片空白，没有人知道西边到底有哪些国家。',
          en: 'The way west ran through the Hexi Corridor, held by the Xiongnu, and was extremely dangerous. Zhang Qian, a palace attendant, volunteered and set out from Chang’an with over a hundred men. To people in the Central Plain the road was almost a blank; no one knew what lands lay to the west.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '公元前138年[[zhangqian|张骞出使西域]]，途中被匈奴扣留十多年，逃出后经大宛、康居到达大月氏。大月氏已经安居，不愿再战，张骞只得返回，前后历时十三年。联盟虽没结成，他却带回了西域山川、物产和各国的详细消息。',
          en: 'In 138 BCE [[zhangqian|Zhang Qian set out for the Western Regions]]. The Xiongnu held him for more than ten years; escaping, he passed through Dayuan and Kangju to the Yuezhi. But they had settled down and no longer wanted war, so he turned back, thirteen years after leaving. There was no alliance, but he brought home detailed news of the west’s lands, products and peoples.',
        },
      },
      {
        text: {
          zh: '此后汉朝打通了道路：霍去病[[m-xihan--121|夺取河西走廊]]，汉朝在那里设郡。张骞第二次出使联络乌孙，汉朝把[[l-xihan-13|细君公主嫁给乌孙王]]，又派李广利[[l-xihan-15|远征大宛]]，西域各国纷纷与汉交往。公元前60年，汉朝[[xiyu_duhu|设立西域都护]]，今新疆地区正式归属中央管辖。',
          en: 'The Han then cleared the road. Huo Qubing [[m-xihan--121|took the Hexi Corridor]], where the Han set up commanderies. Zhang Qian’s second journey sought out the Wusun, and the Han [[l-xihan-13|married Princess Xijun to the Wusun king]]; Li Guangli was sent [[l-xihan-15|against Dayuan]], and the western states one after another opened ties with the Han. In 60 BCE the Han [[xiyu_duhu|set up the Protectorate of the Western Regions]], bringing present-day Xinjiang formally under central rule.',
        },
      },
      {
        year: 91,
        text: {
          zh: '匈奴分裂衰落后，[[l-xihan-22|呼韩邪单于入朝称臣]]，汉元帝时[[zhaojun|王昭君出塞]]嫁给他，汉匈和好几十年。西汉末年，西域和中原又断了联系。东汉时[[m-donghan-73|班超出使西域]]，经营三十年，东汉[[m-donghan-91|重设西域都护]]，班超还派[[l-donghan-9|甘英出使大秦]]，一直走到西海边。',
          en: 'As the Xiongnu split and weakened, [[l-xihan-22|Chanyu Huhanye came to court as a vassal]], and under Emperor Yuan [[zhaojun|Wang Zhaojun went beyond the frontier]] to marry him; Han and Xiongnu stayed at peace for decades. At the end of the Western Han the link with the west broke again. Under the Eastern Han [[m-donghan-73|Ban Chao went to the Western Regions]] and worked there for thirty years; the Han [[m-donghan-91|restored the Protectorate]], and Gan Ying, whom Ban Chao [[l-donghan-9|sent towards Daqin]] (the Roman Empire), got as far as the shore of the Western Sea.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '从长安出发，经河西走廊、西域，通往西亚和欧洲的这条道路，因为大量运送中国丝绸，后来被称为丝绸之路。丝绸、漆器和冶铁技术向西传去，葡萄、苜蓿、石榴、良马等传入中原，后来佛教也沿着这条路传来。东汉时，[[l-donghan-17|大秦的使者]]还从海路到达汉朝。',
          en: 'The road from Chang’an through the Hexi Corridor and the Western Regions to West Asia and Europe carried so much Chinese silk that it was later named the Silk Road. Silk, lacquer and iron-working went west; grapes, alfalfa, pomegranates and fine horses came east, and later Buddhism came by the same road. In the Eastern Han [[l-donghan-17|envoys from Daqin]] even reached China by sea.',
        },
      },
      {
        text: {
          zh: '一次失败的结盟之旅，最终改变了东西方的交往。丝绸之路让中国与世界相互认识，西域都护的设立则让今新疆地区成为统一多民族国家的一部分，这两点影响一直延续到今天。',
          en: 'A journey that failed in its purpose changed contact between East and West. The Silk Road let China and the wider world come to know each other, and the Protectorate made present-day Xinjiang part of a unified multi-ethnic state; both legacies last to this day.',
        },
      },
    ],
    events: ['zhangqian', 'm-xihan--121', 'l-xihan-13', 'l-xihan-15', 'xiyu_duhu', 'l-xihan-22', 'zhaojun', 'm-donghan-73', 'm-donghan-91', 'l-donghan-9', 'l-donghan-17'],
    people: [
      { name: { zh: '张骞', en: 'Zhang Qian' }, role: { zh: '两次出使西域，被封为博望侯', en: 'Twice envoy to the Western Regions, made Marquis of Bowang' }, person: 'zhangqian' },
      { name: { zh: '汉武帝', en: 'Emperor Wu' }, role: { zh: '派张骞出使，经营西域', en: 'Sent Zhang Qian west and drew the region into Han affairs' }, person: 'hanwudi' },
      { name: { zh: '王昭君', en: 'Wang Zhaojun' }, role: { zh: '汉元帝时出塞，嫁给呼韩邪单于', en: 'Married Chanyu Huhanye under Emperor Yuan' }, person: 'wangzhaojun' },
      { name: { zh: '班超', en: 'Ban Chao' }, role: { zh: '东汉将领，经营西域三十年', en: 'Eastern Han general who held the Western Regions for thirty years' }, person: 'banchao' },
      { name: { zh: '甘英', en: 'Gan Ying' }, role: { zh: '班超的部下，出使大秦，到达条支西海边', en: 'Ban Chao’s officer, sent towards Daqin; reached the Western Sea at Tiaozhi' }, person: 'ganying' },
    ],
    terms: [
      { term: { zh: '西域', en: 'Western Regions' }, def: { zh: '汉代对玉门关、阳关以西地区的总称，狭义上主要指今新疆一带。', en: 'The Han name for the lands west of the Yumen and Yang passes; in the narrow sense, mainly present-day Xinjiang.' } },
      { term: { zh: '丝绸之路', en: 'Silk Road' }, def: { zh: '从长安经河西走廊、西域通往西亚和欧洲的陆上交通要道，因运送丝绸而得名。', en: 'The overland route from Chang’an through the Hexi Corridor and the Western Regions to West Asia and Europe, named for the silk it carried.' } },
      { term: { zh: '西域都护', en: 'Protector-General of the Western Regions' }, def: { zh: '西汉公元前60年设立的管理西域的最高长官，治所在乌垒城。', en: 'The chief official governing the Western Regions, first appointed by the Western Han in 60 BCE with a seat at Wulei.' } },
    ],
    sources: [
      {
        quote: { zh: '然张骞凿空，其后使往者皆称博望侯，以为质于外国，外国由此信之。', en: 'Zhang Qian had cut open the way. The envoys who went after him all invoked the Marquis of Bowang as their pledge to foreign lands, and the foreigners trusted them for it.' },
        cite: { zh: '《史记·大宛列传》', en: 'Records of the Grand Historian, Account of Dayuan' },
        gloss: { zh: '司马迁用“凿空”形容张骞的功劳：他在没有路的地方开出了路，后来的使者都靠他的名声取得信任。', en: 'Sima Qian’s word “cut open” sums up Zhang Qian’s deed: he made a road where there was none, and later envoys relied on his name.' },
      },
      {
        quote: { zh: '不入虎穴，不得虎子。', en: 'If you do not enter the tiger’s den, you cannot catch its cub.' },
        cite: { zh: '《后汉书·班超传》', en: 'History of the Later Han, Biography of Ban Chao' },
        gloss: { zh: '班超在鄯善说这句话后夜袭匈奴使者，使鄯善归附汉朝，可见经营西域要冒极大风险。', en: 'Ban Chao said this in Shanshan before a night attack on the Xiongnu envoys that won Shanshan over: holding the west took great risks.' },
      },
    ],
    causes: ['han-wudi'],
    leads: [],
    textbook: [{ book: 'g7a', unit: 3 }, { book: 'hs1', unit: 1 }],
    themes: ['exchange', 'frontier'],
    checks: [
      {
        q: { zh: '汉武帝第一次派张骞出使西域，原本的目的是什么？', en: 'What was the original aim of Zhang Qian’s first mission?' },
        options: [
          { zh: '向西方出售丝绸', en: 'To sell silk to the west' },
          { zh: '联合大月氏夹击匈奴', en: 'To ally with the Yuezhi against the Xiongnu' },
          { zh: '把佛教引入中原', en: 'To bring Buddhism to China' },
          { zh: '在西域设立都护府，管辖当地', en: 'To set up a protectorate governing the Western Regions' },
        ],
        answer: 1,
        why: { zh: '张骞出使是为了军事联盟；丝绸贸易和文化交流是后来才出现的结果。', en: 'The mission was for a military alliance; trade and cultural exchange came later as results.' },
      },
      {
        q: { zh: '今新疆地区正式归属中央政权管辖，是从哪一件事开始的？', en: 'Which event marks the start of central rule over present-day Xinjiang?' },
        options: [
          { zh: '张骞第一次出使西域', en: 'Zhang Qian’s first journey' },
          { zh: '昭君出塞', en: 'Wang Zhaojun’s marriage to the chanyu' },
          { zh: '前60年设立西域都护', en: 'The Protectorate of 60 BCE' },
          { zh: '甘英出使大秦', en: 'Gan Ying’s journey towards Daqin' },
        ],
        answer: 2,
        why: { zh: '出使和和亲是外交往来；设立西域都护才是中央在当地设官管辖。', en: 'Journeys and marriages were diplomacy; the Protectorate put central officials in charge there.' },
      },
      {
        q: { zh: '关于丝绸之路，下列说法正确的是', en: 'Which statement about the Silk Road is correct?' },
        options: [
          { zh: '它只把中国的商品运往西方', en: 'It only carried Chinese goods westward' },
          { zh: '它是张骞出发以前就早已全线畅通的商路', en: 'It was already open from end to end long before Zhang Qian set out' },
          { zh: '它是东西方物产和文化双向交流的通道', en: 'It carried goods and culture both ways between East and West' },
          { zh: '它在东汉时被完全废弃', en: 'It was wholly abandoned in the Eastern Han' },
        ],
        answer: 2,
        why: { zh: '丝绸等向西传，葡萄、苜蓿和佛教向东传；东汉时班超又重新打通了它。', en: 'Silk went west while grapes, alfalfa and Buddhism came east; in the Eastern Han Ban Chao reopened it.' },
      },
    ],
  },
  {
    id: 'han-decline',
    era: 'ehan',
    title: { zh: '从王莽改制到东汉的兴衰', en: 'From Wang Mang to the rise and fall of the Eastern Han' },
    span: [9, 220],
    question: {
      zh: '强大的汉朝两度陷入大乱：王莽改制失败，东汉中兴后又走向崩溃。是什么让一个王朝由盛转衰？',
      en: 'The mighty Han fell into chaos twice: Wang Mang’s reforms failed, and the Eastern Han, after its revival, collapsed in turn. What turns a dynasty from strength to decline?',
    },
    answer: {
      zh: '土地兼并让农民失去生计，权力落入外戚、宦官之手，朝政腐败、正直的士人遭到打击。百姓活不下去就会起义；当中央无力控制地方，掌握军队的豪强就会割据，统一随之瓦解。',
      en: 'When magnates swallow the land, farmers lose their living; when power falls to empresses’ kin and eunuchs, government rots and honest scholars are crushed. People who cannot survive rise in revolt, and when the centre loses its grip, men with armies carve up the land and unity falls apart.',
    },
    maps: [
      { year: 9, label: { zh: '9年 · 王莽建新', en: '9 CE · Wang Mang’s Xin' } },
      { year: 100, label: { zh: '100年 · 东汉盛时', en: '100 CE · the Eastern Han at its height' } },
      { year: 196, label: { zh: '196年 · 群雄割据', en: '196 CE · rival warlords' } },
    ],
    at: [113, 33, 45],
    background: [
      {
        year: 9,
        text: {
          zh: '西汉后期，土地兼并十分严重：豪强大量占有土地，许多农民失去田地，沦为佃农甚至奴婢；皇帝多年幼或无能，外戚掌握大权。外戚王莽以恭俭博得名声，逐步控制朝政，公元9年[[wangmang_xin|夺取皇位，改国号为“新”]]。',
          en: 'In the late Western Han land engrossment grew severe: magnates swallowed land on a huge scale; many farmers lost their fields and became tenants or even slaves. Emperors were often children or weak, and the empresses’ kin held power. One of them, Wang Mang, won a name for modesty and thrift, took control of the court step by step, and in 9 CE [[wangmang_xin|seized the throne and named his dynasty Xin]].',
        },
      },
      {
        text: {
          zh: '王莽想照古书恢复理想制度：天下土地称“王田”，不许买卖；奴婢改称“私属”；又多次改变币制。这些改革脱离实际、朝令夕改，豪强和农民都受害，又遇上连年灾荒，社会矛盾反而更尖锐了。',
          en: 'Wang Mang tried to revive an ideal order from the ancient books: all land became “the king’s fields” and could not be sold; slaves were renamed “private dependants”; the coinage was changed again and again. The reforms ignored reality and kept shifting, hurting magnates and farmers alike; with years of famine on top, tensions grew worse, not better.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '走投无路的农民纷纷起义：王匡、王凤[[l-xihan-29|聚众绿林山]]，樊崇[[l-xihan-30|在莒县起兵]]，部众用红色涂眉，号称赤眉。公元23年，刘秀在[[l-xihan-31|昆阳之战]]中以少胜多，击溃王莽大军；同年[[m-xihan-23|绿林军攻入长安]]，王莽被杀，新朝灭亡。',
          en: 'Farmers with nowhere to turn rose up: Wang Kuang and Wang Feng [[l-xihan-29|gathered followers on Mount Lülin]], and Fan Chong [[l-xihan-30|rose at Ju]], whose men painted their eyebrows red and were called the Red Eyebrows. In 23 CE Liu Xiu won [[l-xihan-31|the battle of Kunyang]] against far larger numbers and broke Wang Mang’s army; the same year [[m-xihan-23|the Lülin army took Chang’an]], Wang Mang was killed and Xin ended.',
        },
      },
      {
        year: 36,
        text: {
          zh: '汉朝宗室刘秀在混战中壮大，公元25年称帝，定都洛阳，[[guangwu|建立东汉]]，到[[m-donghan-36|攻破成都]]时统一全国。他吸取教训，多次下令释放奴婢，减轻赋税和刑罚，合并郡县、精简官吏，社会逐渐安定，史称“光武中兴”。',
          en: 'Liu Xiu, a member of the Han royal house, grew strong in the fighting. In 25 CE he took the throne and [[guangwu|founded the Eastern Han]] with its capital at Luoyang, and with [[m-donghan-36|the fall of Chengdu]] he reunited the country. Learning from the past, he freed slaves by repeated decrees, lightened taxes and punishments, and merged counties and cut officials. Order slowly returned: the “Restoration of Guangwu”.',
        },
      },
      {
        text: {
          zh: '东汉中期以后，皇帝多是幼年即位，太后临朝，外戚掌权；皇帝长大后又依靠宦官夺回权力，于是外戚、宦官交替专权。汉桓帝依靠宦官[[l-donghan-15|诛杀外戚梁冀]]，宦官却更加专横。士人批评朝政，遭到[[l-donghan-16|党锢之祸]]的打击。公元184年，张角领导[[huangjin|黄巾起义]]，席卷各地。',
          en: 'From the middle of the Eastern Han most emperors came to the throne as children, empresses dowager ruled for them and their kin held power; grown emperors then used eunuchs to win it back, so kin and eunuchs ruled by turns. Emperor Huan used eunuchs to [[l-donghan-15|destroy Liang Ji, the empress’s brother]], but the eunuchs became more overbearing still. Scholars who criticised the court were struck down in [[l-donghan-16|the Proscription of the Factions]]. In 184 Zhang Jue led [[huangjin|the Yellow Turban rising]], which swept across the land.',
        },
      },
    ],
    impact: [
      {
        year: 196,
        text: {
          zh: '为镇压起义，朝廷让州郡长官自行招兵，地方势力从此拥兵自重。公元189年，[[m-donghan-189|董卓率兵进入洛阳]]，废立皇帝；[[l-donghan-19|关东诸侯起兵讨伐董卓]]，却各怀打算，互相混战。[[m-donghan-196|曹操把汉献帝迎到许县]]，东汉朝廷已经名存实亡。',
          en: 'To crush the rising, the court let governors raise their own troops, and local powers now held armies of their own. In 189 [[m-donghan-189|Dong Zhuo marched into Luoyang]], deposed the emperor and set up another; [[l-donghan-19|the eastern lords rose against him]], but each had his own aims and they fell to fighting one another. When [[m-donghan-196|Cao Cao brought Emperor Xian to Xu]], the Eastern Han court survived in name only.',
        },
      },
      {
        year: 220,
        text: {
          zh: '公元220年，曹操之子曹丕废汉献帝称帝，东汉灭亡，[[sanguo|三国鼎立]]的局面随之形成。从王莽到黄巾，两次大乱都说明：土地问题和腐败的政治让百姓无法生存时，再强大的王朝也会崩塌。',
          en: 'In 220 Cao Cao’s son Cao Pi deposed Emperor Xian and took the throne himself. The Eastern Han was over, and [[sanguo|the Three Kingdoms]] took shape. From Wang Mang to the Yellow Turbans, both great collapses show that when the land problem and corrupt government leave people no way to live, even the strongest dynasty falls.',
        },
      },
    ],
    events: ['wangmang_xin', 'l-xihan-29', 'l-xihan-30', 'l-xihan-31', 'm-xihan-23', 'guangwu', 'm-donghan-36', 'l-donghan-15', 'l-donghan-16', 'huangjin', 'm-donghan-189', 'l-donghan-19', 'm-donghan-196', 'sanguo'],
    people: [
      { name: { zh: '王莽', en: 'Wang Mang' }, role: { zh: '外戚，建立新朝并推行改制', en: 'Empress’s kinsman and regent who founded Xin and launched its reforms' }, person: 'wangmang' },
      { name: { zh: '刘秀', en: 'Liu Xiu' }, role: { zh: '东汉开国皇帝（汉光武帝）', en: 'Founding emperor of the Eastern Han (Emperor Guangwu)' }, person: 'liuxiu' },
      { name: { zh: '张角', en: 'Zhang Jue' }, role: { zh: '太平道首领，领导黄巾起义', en: 'Leader of the Way of Great Peace and of the Yellow Turbans' }, person: 'zhangjue' },
      { name: { zh: '曹操', en: 'Cao Cao' }, role: { zh: '迎汉献帝迁许，“挟天子以令诸侯”', en: 'Brought Emperor Xian to Xu and ruled in his name' }, person: 'caocao' },
    ],
    terms: [
      { term: { zh: '土地兼并', en: 'Land engrossment' }, def: { zh: '豪强地主通过购买、强占等手段吞并大量土地，使农民失去田地。', en: 'Magnates gathering huge estates by purchase or force, leaving farmers without land.' } },
      { term: { zh: '外戚', en: 'Consort kin (waiqi)' }, def: { zh: '皇帝的母族或妻族。东汉时外戚常借太后临朝掌握朝政。', en: 'The emperor’s mother’s or wife’s family; in the Eastern Han they often ruled through an empress dowager.' } },
      { term: { zh: '宦官', en: 'Eunuchs' }, def: { zh: '在宫中侍奉皇帝的阉人。东汉时他们帮助皇帝对付外戚，进而把持朝政。', en: 'Castrated palace servants of the emperor; in the Eastern Han they helped emperors against the consort kin and then seized power themselves.' } },
      { term: { zh: '党锢之祸', en: 'Proscription of the Factions' }, def: { zh: '东汉后期宦官以“结党”为罪名，逮捕、禁锢批评朝政的士人的事件。', en: 'The late Eastern Han purges in which eunuchs arrested and barred from office the scholars who criticised the court, charging them with forming factions.' } },
    ],
    sources: [
      {
        quote: { zh: '苍天已死，黄天当立，岁在甲子，天下大吉。', en: 'The blue heaven is dead; the yellow heaven shall rise. In the year jiazi [184 CE], all under heaven will have great fortune.' },
        cite: { zh: '《后汉书·皇甫嵩传》', en: 'History of the Later Han, Biography of Huangfu Song' },
        gloss: { zh: '黄巾军的口号宣告汉朝的天命已尽，说明百姓已对东汉统治彻底失望。', en: 'The Yellow Turbans’ slogan declared the Han mandate finished: the people had given up on the dynasty.' },
      },
      {
        quote: { zh: '亲贤臣，远小人，此先汉所以兴隆也；亲小人，远贤臣，此后汉所以倾颓也。', en: 'Drawing worthy ministers close and keeping petty men away: that is why the Former Han flourished. Drawing petty men close and keeping worthy ministers away: that is why the Later Han fell.' },
        cite: { zh: '诸葛亮《出师表》（227年）', en: 'Zhuge Liang, Memorial on Sending Out the Army (227 CE)' },
        gloss: { zh: '三国时的诸葛亮把东汉衰亡归结为用人不当，即宦官等“小人”当道。', en: 'In the Three Kingdoms age, Zhuge Liang blamed the fall of the Later (Eastern) Han on trusting the wrong men, such as the eunuchs.' },
      },
    ],
    causes: ['han-wudi'],
    leads: ['sanguo-rise'],
    textbook: [{ book: 'g7a', unit: 3 }, { book: 'hs1', unit: 1 }],
    themes: ['change', 'society'],
    checks: [
      {
        q: { zh: '王莽改制失败的主要原因是什么？', en: 'Why did Wang Mang’s reforms fail?' },
        options: [
          { zh: '匈奴趁乱大举入侵，打断了改革', en: 'A great Xiongnu invasion cut the reforms short' },
          { zh: '照搬古制、脱离实际，加剧了社会矛盾', en: 'They copied ancient models, ignored reality and worsened tensions' },
          { zh: '改革只在长安一地推行，没有推广到全国', en: 'They were tried only in Chang’an and never reached the provinces' },
          { zh: '刘秀在改革开始时就推翻了新朝', en: 'Liu Xiu overthrew Xin as soon as they began' },
        ],
        answer: 1,
        why: { zh: '王田、私属和多次改币都不切实际，豪强和农民都受损，最终引发绿林、赤眉起义。', en: 'The king’s fields, the renamed slaves and constant new coins were unworkable, hurt magnates and farmers alike and led to the Lülin and Red Eyebrows risings.' },
      },
      {
        q: { zh: '东汉中后期外戚、宦官交替专权，根本原因在于', en: 'Why did consort kin and eunuchs take turns ruling in the later Eastern Han?' },
        options: [
          { zh: '皇帝多幼年即位，皇权需要依靠身边的人', en: 'Emperors were often children and depended on those around them' },
          { zh: '儒家经典规定由外戚执政', en: 'The Confucian classics said consort kin should rule' },
          { zh: '各地诸侯王的势力过于强大，朝廷无力控制', en: 'The princes were too powerful for the court to control any longer' },
          { zh: '宦官都通过科举考试进入朝廷', en: 'Eunuchs entered the court through the civil examinations' },
        ],
        answer: 0,
        why: { zh: '幼帝即位时太后和外戚掌权，皇帝长大后只能借宦官夺权，这样循环往复。', en: 'With a child on the throne the dowager and her kin ruled; the grown emperor could only win power back through eunuchs, and the cycle repeated.' },
      },
      {
        q: { zh: '黄巾起义后东汉名存实亡，主要是因为', en: 'Why was the Eastern Han a dynasty in name only after the Yellow Turban rising?' },
        options: [
          { zh: '黄巾军攻占洛阳，建立了新的王朝', en: 'The Yellow Turbans took Luoyang and founded a new dynasty' },
          { zh: '外族军队乘乱南下，占领了都城洛阳', en: 'Foreign armies swept south in the chaos and took Luoyang' },
          { zh: '地方长官和豪强拥兵割据，朝廷失去控制', en: 'Armed governors and magnates broke away from the court' },
          { zh: '汉献帝主动让出了皇位', en: 'Emperor Xian willingly gave up the throne' },
        ],
        answer: 2,
        why: { zh: '镇压起义时地方获得了兵权，此后董卓、曹操等相继控制朝廷，皇帝成了傀儡。', en: 'Putting down the rising gave local powers armies; Dong Zhuo, Cao Cao and others then controlled the court, and the emperor became a puppet.' },
      },
    ],
  },
  {
    id: 'han-culture',
    era: 'ehan',
    title: { zh: '秦汉的科技与文化', en: 'Science and culture under the Qin and Han' },
    span: [-134, 205],
    question: {
      zh: '纸、地动仪、《史记》都出现在汉代。为什么统一的秦汉时期能产生这么多影响后世的科技和文化成就？',
      en: 'Paper, the seismoscope and the Records of the Grand Historian all appeared under the Han. Why did the unified Qin–Han age produce so many achievements that shaped later times?',
    },
    answer: {
      zh: '统一和长期安定让文字、知识得以在全国流通；国家重视儒学和教育，需要大量读书人，也需要历法、医药等实用知识；丝绸之路又带来了新的思想。生产和社会的需要，加上一代代学者的探索，造就了这些成就。',
      en: 'Unity and long peace let writing and knowledge circulate across the country; the state prized Confucian learning and schooling and needed many educated men, as well as practical knowledge like calendars and medicine; and the Silk Road brought new ideas. These needs, together with the work of generations of scholars, produced the achievements.',
    },
    maps: [
      { year: -91, label: { zh: '前91年 · 西汉', en: '91 BCE · Western Han' } },
      { year: 132, label: { zh: '132年 · 东汉', en: '132 CE · Eastern Han' } },
    ],
    at: [112, 34, 40],
    background: [
      {
        year: -91,
        text: {
          zh: '秦统一文字，汉朝延续了统一和安定，全国的读书人用同一种文字交流。汉武帝[[hanwudi|独尊儒术、兴办太学]]，朝廷用儒家经典选拔官员，读书、注经、著书的人越来越多，对书写材料和知识的需求也越来越大。',
          en: 'Qin had unified the script, and the Han kept the land united and at peace, so scholars everywhere wrote in one script. Emperor Wu [[hanwudi|made Confucianism official and founded the Imperial Academy]], and the court chose officials by the classics. More and more people read, explained the classics and wrote books, and the need for writing materials and knowledge kept growing.',
        },
      },
      {
        text: {
          zh: '农业是国家的根本，耕种需要准确的历法。汉武帝时改用落下闳等人制定的[[l-xihan-14|太初历]]，第一次把二十四节气编入历法。但当时书写主要用竹简和缣帛，竹简笨重，缣帛昂贵，都不便普及。',
          en: 'Farming was the base of the state, and farming needed an accurate calendar. Under Emperor Wu the Han adopted the [[l-xihan-14|Taichu calendar]] drawn up by Luoxia Hong and others, the first to build the twenty-four solar terms into the calendar. But writing still went on bamboo slips or silk: slips were heavy and silk was costly, and neither could spread widely.',
        },
      },
    ],
    course: [
      {
        year: 105,
        text: {
          zh: '西汉时已经出现了用麻做的纸，但比较粗糙。东汉时[[cailun|蔡伦改进造纸术]]，用树皮、麻头、破布和旧渔网做原料，造出了便宜、轻便又好写字的纸，人称“蔡侯纸”。纸逐渐代替竹简和缣帛，书籍和知识传播得更快更广。',
          en: 'Hemp paper existed in the Western Han but was coarse. In the Eastern Han [[cailun|Cai Lun improved papermaking]], using bark, hemp ends, rags and old fishing nets to make paper that was cheap, light and good to write on: “Marquis Cai’s paper”. Paper slowly replaced slips and silk, and books and knowledge spread faster and further.',
        },
      },
      {
        year: 132,
        text: {
          zh: '科学和医学也有很大进步。张衡发明[[zhangheng|地动仪]]，能测出地震发生的方向。东汉末年疫病流行，张仲景[[l-donghan-23|著《伤寒杂病论》]]，总结出看病先辨明病情再治疗的方法，被尊为“医圣”；华佗用“麻沸散”麻醉病人做手术。数学著作《九章算术》也在这一时期成书。',
          en: 'Science and medicine advanced too. Zhang Heng built a [[zhangheng|seismoscope]] that showed the direction of an earthquake. When epidemics swept the late Eastern Han, Zhang Zhongjing [[l-donghan-23|wrote the Treatise on Cold Damage and Miscellaneous Disorders]], teaching doctors to judge the illness before treating it; he is honoured as the “Sage of Medicine”. Hua Tuo used his mafeisan powder to put patients under for surgery. The mathematical classic Nine Chapters on the Mathematical Art also took shape in this age.',
        },
      },
      {
        text: {
          zh: '在史学和学术上，司马迁写成[[shiji|《史记》]]，以人物传记为中心记述从黄帝到汉武帝的历史；班固[[l-donghan-7|撰写《汉书》]]，专记西汉一代。许慎[[l-donghan-10|编成《说文解字》]]，按部首分析汉字的形和义；蔡邕等人[[l-donghan-18|刻成熹平石经]]，为读书人提供标准的经书文本。',
          en: 'In history and scholarship, Sima Qian completed [[shiji|the Records of the Grand Historian]], telling history from the Yellow Emperor to Emperor Wu through the lives of people; Ban Gu [[l-donghan-7|wrote the History of the Han]], covering the Western Han alone. Xu Shen [[l-donghan-10|compiled the Shuowen Jiezi]], explaining the form and meaning of characters by their radicals; Cai Yong and others [[l-donghan-18|carved the Xiping Stone Classics]], giving scholars a standard text of the classics.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '与外界的交往也带来了新的思想。西汉末年，佛教经西域传入中原，[[l-xihan-26|大月氏使者口授佛经]]；东汉在洛阳修建[[baimasi|白马寺]]。同一时期，本土的道教也逐渐形成。此后儒、佛、道相互影响，共同塑造了中国人的思想世界。',
          en: 'Contact with the outside world brought new ideas too. At the end of the Western Han Buddhism reached the Central Plain through the Western Regions, when [[l-xihan-26|a Yuezhi envoy recited a Buddhist scripture]]; the Eastern Han built the [[baimasi|White Horse Temple]] at Luoyang. In the same age the native Daoist religion took shape. From then on Confucianism, Buddhism and Daoism shaped one another and the Chinese world of ideas.',
        },
      },
      {
        text: {
          zh: '这些成就影响深远：造纸术后来传到朝鲜、日本，又经阿拉伯传到欧洲，改变了世界文化的传播方式；《史记》开创的纪传体成为后世正史的体例，《汉书》开创了断代史。秦汉奠定的统一局面，也为这些文化提供了共同的土壤。',
          en: 'Their influence was deep. Papermaking later spread to Korea and Japan and, through the Arab world, to Europe, changing how culture travelled everywhere. The biographical form of the Records became the model for the official histories that followed, and the History of the Han was the first history of a single dynasty. The unity founded by Qin and Han gave all this culture a common ground.',
        },
      },
    ],
    events: ['hanwudi', 'l-xihan-14', 'cailun', 'zhangheng', 'l-donghan-23', 'shiji', 'l-donghan-7', 'l-donghan-10', 'l-donghan-18', 'l-xihan-26', 'baimasi'],
    people: [
      { name: { zh: '司马迁', en: 'Sima Qian' }, role: { zh: '西汉史学家，著《史记》', en: 'Western Han historian, author of the Records' }, person: 'simaqian' },
      { name: { zh: '蔡伦', en: 'Cai Lun' }, role: { zh: '东汉宦官，改进造纸术', en: 'Eastern Han eunuch who improved papermaking' }, person: 'cailun' },
      { name: { zh: '张衡', en: 'Zhang Heng' }, role: { zh: '东汉科学家，发明地动仪', en: 'Eastern Han scientist who built the seismoscope' }, person: 'zhangheng' },
      { name: { zh: '张仲景', en: 'Zhang Zhongjing' }, role: { zh: '东汉医学家，被尊为“医圣”', en: 'Eastern Han physician, the “Sage of Medicine”' }, person: 'zhangzhongjing' },
      { name: { zh: '班固', en: 'Ban Gu' }, role: { zh: '东汉史学家，著《汉书》', en: 'Eastern Han historian, author of the History of the Han' }, person: 'bangu' },
      { name: { zh: '许慎', en: 'Xu Shen' }, role: { zh: '东汉文字学家，编成《说文解字》', en: 'Eastern Han philologist who compiled the Shuowen Jiezi' }, person: 'xushen' },
    ],
    terms: [
      { term: { zh: '纪传体', en: 'Annals-and-biographies form' }, def: { zh: '以人物传记为中心记述历史的体裁，由《史记》开创。', en: 'A way of writing history built around the lives of people, begun by the Records of the Grand Historian.' } },
      { term: { zh: '断代史', en: 'Dynastic history' }, def: { zh: '只记述一个朝代历史的史书，《汉书》是第一部纪传体断代史。', en: 'A history covering a single dynasty; the History of the Han was the first in biographical form.' } },
      { term: { zh: '二十四节气', en: 'Twenty-four solar terms' }, def: { zh: '根据太阳一年中的位置划分的二十四个时段，用来指导农时。', en: 'Twenty-four divisions of the year by the sun’s position, used to time farm work.' } },
    ],
    sources: [
      {
        quote: { zh: '亦欲以究天人之际，通古今之变，成一家之言。', en: 'I wished to search out the bounds between heaven and man, to understand the changes of past and present, and to form a teaching of my own.' },
        cite: { zh: '司马迁《报任安书》（见《汉书·司马迁传》）', en: 'Sima Qian, Letter to Ren An (in History of the Han, Biography of Sima Qian)' },
        gloss: { zh: '司马迁写史不只是记事，而是要弄清历史变化的道理，这正是《史记》伟大的原因。', en: 'Sima Qian wrote history not just to record events but to understand why things change, which is what makes the Records great.' },
      },
      {
        quote: { zh: '缣贵而简重，并不便于人。伦乃造意，用树肤、麻头及敝布、鱼网以为纸。', en: 'Silk was dear and slips were heavy; neither suited people. So Cai Lun had the idea of making paper from tree bark, hemp ends, old rags and fishing nets.' },
        cite: { zh: '《后汉书·蔡伦传》', en: 'History of the Later Han, Biography of Cai Lun' },
        gloss: { zh: '史书点明了改进造纸的原因：旧的书写材料又贵又重，社会需要更便宜方便的纸。', en: 'The history names the reason for better paper: the old materials were costly and heavy, and people needed something cheap and handy.' },
      },
    ],
    causes: ['han-wudi'],
    leads: ['six-culture'],
    textbook: [{ book: 'g7a', unit: 3 }, { book: 'hs1', unit: 1 }],
    themes: ['culture', 'exchange'],
    checks: [
      {
        q: { zh: '蔡伦改进造纸术，最直接的原因是', en: 'What most directly led Cai Lun to improve papermaking?' },
        options: [
          { zh: '朝廷禁止使用竹简', en: 'The court had banned the use of bamboo slips' },
          { zh: '竹简笨重、缣帛昂贵，书写很不方便', en: 'Slips were heavy and silk dear, so writing was awkward' },
          { zh: '西域传来了造纸的方法', en: 'Papermaking arrived from the Western Regions' },
          { zh: '雕版印刷术已经发明，印书需要大量用纸', en: 'Block printing had been invented and printing books needed paper' },
        ],
        answer: 1,
        why: { zh: '《后汉书》说“缣贵而简重，并不便于人”；纸是中国人自己发明的，印刷术要到隋唐才出现。', en: 'The History of the Later Han says silk was dear and slips heavy; paper was a Chinese invention, and printing came only in Sui–Tang times.' },
      },
      {
        q: { zh: '《史记》在史学上的重要地位在于', en: 'Why does the Records of the Grand Historian matter so much in historical writing?' },
        options: [
          { zh: '它是第一部只记一个朝代的史书，开创了断代史', en: 'It was the first single-dynasty history, founding that form' },
          { zh: '它是第一部纪传体通史，为后世正史所效法', en: 'It was the first biographical general history, a model for later ones' },
          { zh: '它是用纸写成的第一本书', en: 'It was the first book written on paper' },
          { zh: '它详细记录了佛教从西域传入中原的经过', en: 'It told in detail how Buddhism came from the west into China' },
        ],
        answer: 1,
        why: { zh: '只记一个朝代的是班固的《汉书》；《史记》贯通古今，开创了纪传体。', en: 'The single-dynasty history is Ban Gu’s History of the Han; the Records spans the ages and began the biographical form.' },
      },
      {
        q: { zh: '佛教在两汉之际传入中原，主要得益于', en: 'What chiefly made it possible for Buddhism to reach China between the Western and Eastern Han?' },
        options: [
          { zh: '丝绸之路使中原与西域往来频繁', en: 'The Silk Road brought frequent contact with the Western Regions' },
          { zh: '汉武帝下令独尊佛教', en: 'Emperor Wu made Buddhism the sole official teaching' },
          { zh: '秦始皇曾派人远赴印度求取佛教经典', en: 'The First Emperor had sent men all the way to India for Buddhist scriptures' },
          { zh: '蔡侯纸让佛经得以印刷', en: 'Marquis Cai’s paper let scriptures be printed' },
        ],
        answer: 0,
        why: { zh: '佛教经西域传来，大月氏使者口授佛经就是例证；汉武帝独尊的是儒术。', en: 'Buddhism came through the Western Regions, as the Yuezhi envoy’s recitation shows; Emperor Wu honoured Confucianism, not Buddhism.' },
      },
    ],
  },
];
