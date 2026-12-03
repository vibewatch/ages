import type { Episode } from '../types.ts';

/** 史前·夏商周 — from the first humans to the Hundred Schools (七上 第一、二单元 / 纲要上 第一单元). */
export const PREHISTORY_ZHOU: Episode[] = [
  // ---------------------------------------------------------------- 远古人类
  {
    id: 'early-humans',
    era: 'paleo',
    title: { zh: '远古人类', en: 'Early humans' },
    span: [-1_700_000, -10_000],
    question: {
      zh: '那时还没有文字，我们怎样知道一百多万年前中国境内就有人类？他们又是怎样一步步变得更像我们的？',
      en: 'There was no writing then. How do we know people lived in China over a million years ago, and how did they become, step by step, more like us?',
    },
    answer: {
      zh: '化石、石器和用火的遗迹告诉我们：元谋人距今约170万年；北京人会打制石器、使用并保存天然火；山顶洞人外貌已与现代人相同，会缝衣、佩戴装饰品、埋葬死者。工具、用火和社会生活的进步，让人类越来越能适应自然。',
      en: 'Fossils, stone tools and traces of fire tell us: Yuanmou Man lived about 1.7 million years ago; Peking Man chipped stone tools and used and kept natural fire; Upper Cave people looked like us and sewed clothes, wore ornaments and buried their dead. Better tools, fire and social life let humans cope ever better with nature.',
    },
    maps: [
      { year: -1_700_000, label: { zh: '约170万年前 · 元谋人', en: 'c. 1.7 million years ago · Yuanmou Man' } },
      { year: -30_000, label: { zh: '约3万年前 · 山顶洞人', en: 'c. 30,000 years ago · Upper Cave' } },
    ],
    at: [110, 32, 48],
    background: [
      {
        year: -1_700_000,
        text: {
          zh: '文字出现以前的几百万年没有任何记载，要了解那时的人，只能依靠考古：埋在地层里的人骨化石、石器和用火的灰烬。地层越深，年代一般越早。云南元谋发现的两颗牙齿化石属于[[yuanmou|元谋人]]，距今约170万年，是我国境内目前已确认的最早的古人类。',
          en: 'The millions of years before writing left no records, so we know those people only through archaeology: fossil bones, stone tools and the ash of old fires buried in the layers of the earth, the deeper usually the older. Two fossil teeth found at Yuanmou in Yunnan belong to [[yuanmou|Yuanmou Man]], about 1.7 million years old, the earliest confirmed early human in China.',
        },
      },
      {
        text: {
          zh: '怎样判断一块化石属于“人”而不是猿？关键看会不会制造工具。元谋人的化石附近发现了粗糙的石器，还有炭屑，有学者认为他们可能已经会用火。我国境内的古人类遗址数量多、分布广，从南到北都有发现。',
          en: 'What makes a fossil “human” rather than ape? Above all, the making of tools. Rough stone tools were found near the Yuanmou fossils, along with bits of charcoal that lead some scholars to think these people may already have used fire. Early-human sites in China are many and spread from south to north.',
        },
      },
    ],
    course: [
      {
        year: -700_000,
        text: {
          zh: '北京周口店龙骨山的洞穴里，生活过距今约70万—20万年的[[peking_man|北京人]]。他们还保留着前额低平、眉骨粗大等猿的特征，但已能直立行走。他们用石块打制出砍砸器、刮削器，靠采集和狩猎为生，过着群居生活，因为一个人很难单独活下来。1929年，考古学家裴文中在这里发掘出第一个比较完整的北京人头盖骨。',
          en: 'In the caves of Dragon Bone Hill at Zhoukoudian near Beijing lived [[peking_man|Peking Man]], 700,000 to 200,000 years ago. They still had ape-like low foreheads and heavy brows, but walked upright. They chipped stones into choppers and scrapers, lived by gathering and hunting, and lived in groups, because no one could survive alone. In 1929 the archaeologist Pei Wenzhong dug up the first fairly complete Peking Man skullcap here.',
        },
      },
      {
        text: {
          zh: '北京人的洞里留下了很厚的灰烬层，里面有烧过的石头和骨头，说明他们会使用天然火，并能长期保存火种。火可以烤熟食物、取暖照明、驱赶野兽。吃熟食更容易消化，有利于身体和大脑的发育。',
          en: 'Peking Man’s cave holds thick layers of ash with burnt stones and bones, showing that they used natural fire and kept it alight for long periods. Fire cooked food, gave warmth and light and kept beasts away. Cooked food is easier to digest, which helped the body and brain to grow.',
        },
      },
      {
        year: -30_000,
        text: {
          zh: '约3万年前，同在龙骨山的山顶洞里生活着[[shandingdong|山顶洞人]]，外貌已和现代人基本相同。他们会磨光和钻孔，用骨针缝制兽皮衣服，用穿孔的兽牙、贝壳做装饰品，还会埋葬死者，在死者身旁撒赤铁矿粉。这说明他们开始有了爱美的观念和精神生活。',
          en: 'About 30,000 years ago, in the Upper Cave on the same hill, lived [[shandingdong|Upper Cave people]] who looked much like people today. They polished and drilled, sewed hide clothing with bone needles, wore ornaments of pierced teeth and shells, and buried their dead with red ochre scattered around them: signs of a sense of beauty and an inner life.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '从元谋人到山顶洞人，经过了一百多万年。工具越做越精，从使用天然火到长期保存火种，从赤身到缝制衣服，人类适应自然的能力不断增强，群体生活也越来越有组织。这些进步都是一代代人在漫长岁月里慢慢积累起来的。',
          en: 'From Yuanmou Man to the Upper Cave lay over a million years. Tools grew finer, fire went from chance to something kept, bare skin gave way to sewn clothes; people grew ever better at living with nature, and group life grew more organised. Each gain was built up slowly over countless generations.',
        },
      },
      {
        text: {
          zh: '不过，他们仍然靠采集和狩猎为生，食物来源很不稳定，常常要随着猎物迁移。大约一万年前，人们开始种植庄稼、饲养家畜。人类是怎样从“找食物”走向“种食物”，并定居下来的？',
          en: 'Yet they still lived by gathering and hunting, with no steady supply of food, often moving after their prey. About ten thousand years ago people began to grow crops and keep animals. How did humans move from finding food to growing it, and settle down?',
        },
      },
    ],
    events: ['yuanmou', 'peking_man', 'shandingdong'],
    people: [
      { name: { zh: '北京人', en: 'Peking Man' }, role: { zh: '生活在周口店的古人类，会使用天然火', en: 'Early humans of Zhoukoudian who used natural fire' }, person: 'pekingman' },
      { name: { zh: '裴文中', en: 'Pei Wenzhong' }, role: { zh: '考古学家，1929年在周口店发现第一个北京人头盖骨', en: 'Archaeologist who found the first Peking Man skullcap at Zhoukoudian in 1929' }, person: 'peiwenzhong' },
    ],
    terms: [
      { term: { zh: '化石', en: 'Fossil' }, def: { zh: '埋在地层中、经过漫长岁月变成石头一样的古代生物遗体或遗迹。', en: 'Remains or traces of ancient life buried in the earth and turned to stone over ages.' } },
      { term: { zh: '打制石器', en: 'Chipped stone tool' }, def: { zh: '用石块相互敲打制成的粗糙工具，是旧石器时代的主要工具。', en: 'A rough tool made by knocking stones together; the main tool of the Old Stone Age.' } },
      { term: { zh: '考古', en: 'Archaeology' }, def: { zh: '通过发掘和研究古代遗址、遗物来认识过去的学问，是了解史前历史的主要途径。', en: 'Learning about the past by digging up and studying ancient sites and objects; the main way we know prehistory.' } },
    ],
    sources: [
      {
        quote: { zh: '民食果蓏蚌蛤，腥臊恶臭而伤害腹胃，民多疾病。有圣人作，钻燧取火以化腥臊。', en: 'The people ate fruit, gourds and shellfish, rank and foul, which harmed their stomachs, and many fell ill. Then a sage arose who drilled wood to make fire and cooked away the rankness.' },
        cite: { zh: '《韩非子·五蠹》（战国）', en: 'Han Feizi, “The Five Vermin” (Warring States)' },
        gloss: { zh: '这是两千多年前人们对远古的传说，并非记录；但它说出了火的重要：熟食减少疾病。考古发现的用火遗迹，正好说明火对远古人类有多么重要。', en: 'A legend about the distant past told over two thousand years ago, not a record; but it grasps why fire mattered: cooked food meant less sickness, as the ash of ancient hearths confirms.' },
      },
    ],
    causes: [],
    leads: ['neo-farming'],
    textbook: [{ book: 'g7a', unit: 1 }, { book: 'hs1', unit: 1 }],
    themes: ['society'],
    checks: [
      {
        q: { zh: '我们了解北京人的生活，主要依靠什么？', en: 'How do we mainly know about the life of Peking Man?' },
        options: [
          { zh: '商周史书中关于他们的记载', en: 'What Shang and Zhou histories recorded of them' },
          { zh: '化石、石器、灰烬等考古发现', en: 'Archaeological finds: fossils, stone tools, ash' },
          { zh: '北京人在洞壁上刻下的象形文字', en: 'Pictographic writing Peking Man carved on the cave walls' },
          { zh: '代代相传的歌谣', en: 'Songs handed down the generations' },
        ],
        answer: 1,
        why: { zh: '北京人生活在文字出现以前几十万年，只能靠考古发现来了解。', en: 'Peking Man lived hundreds of thousands of years before writing, so only archaeology can tell us about them.' },
      },
      {
        q: { zh: '北京人洞穴中厚厚的灰烬层说明了什么？', en: 'What do the thick ash layers in Peking Man’s cave show?' },
        options: [
          { zh: '他们已会钻木、击石人工取火', en: 'They could already make fire by drilling wood or striking stone' },
          { zh: '他们能长期保存天然火种', en: 'They kept natural fire alight for long periods' },
          { zh: '周口店曾经发生火山爆发', en: 'A volcano once erupted at Zhoukoudian' },
          { zh: '他们会烧制陶器', en: 'They fired pottery' },
        ],
        answer: 1,
        why: { zh: '灰烬层很厚，说明火在洞中长期燃烧，被人有意保存；北京人还不会烧陶，陶器是新石器时代才出现的。', en: 'Thick ash means fire burned there for a long time, deliberately kept; pottery came only in the New Stone Age.' },
      },
      {
        q: { zh: '山顶洞人佩戴装饰品、埋葬死者，这反映了什么变化？', en: 'Upper Cave people wore ornaments and buried their dead. What change does this show?' },
        options: [
          { zh: '他们已经开始种植庄稼', en: 'They had already begun to grow crops' },
          { zh: '他们建立了国家', en: 'They had founded a state' },
          { zh: '他们有了爱美观念和精神生活', en: 'They had a sense of beauty and an inner life' },
          { zh: '他们已经学会了冶炼和铸造青铜器', en: 'They had already learned to smelt and cast bronze' },
        ],
        answer: 2,
        why: { zh: '装饰品和葬俗与吃饱穿暖无关，说明人们开始追求美、思考生死。农耕、国家和青铜都出现得晚得多。', en: 'Ornaments and burials do nothing for food or warmth: they show people caring about beauty and death. Farming, states and bronze came much later.' },
      },
    ],
  },

  // ---------------------------------------------------------------- 原始农耕
  {
    id: 'neo-farming',
    era: 'neo',
    title: { zh: '原始农耕', en: 'The first farmers' },
    span: [-7000, -3000],
    question: {
      zh: '人们为什么从采集狩猎转向种植庄稼？为什么南方种稻、北方种粟？农耕又怎样改变了人们的生活？',
      en: 'Why did people turn from gathering and hunting to growing crops? Why rice in the south and millet in the north? And how did farming change their lives?',
    },
    answer: {
      zh: '种植能提供比采集狩猎稳定得多的食物。南方温暖湿润适合水稻，北方黄土地带较干旱适合粟，于是形成“南稻北粟”。农耕让人们定居成村，粮食有了剩余，人口增加，也逐渐出现了贫富分化。',
      en: 'Farming gave far steadier food than gathering and hunting. The warm, wet south suited rice; the drier loess north suited millet: hence “rice in the south, millet in the north”. Farming made people settle in villages, produced surplus grain and more people, and in time divided rich from poor.',
    },
    maps: [
      { year: -5000, label: { zh: '约7000年前 · 河姆渡', en: 'c. 7,000 years ago · Hemudu' } },
      { year: -3000, label: { zh: '约5000年前 · 大汶口晚期', en: 'c. 5,000 years ago · late Dawenkou' } },
    ],
    at: [115, 33, 36],
    background: [
      {
        year: -5000,
        text: {
          zh: '大约一万年前，我国进入新石器时代：人们学会把石器磨得光滑锋利，开始烧制陶器。在长期采集中，人们发现掉在地上的种子会发芽长大，就试着自己播种。种植比采集狩猎可靠，收获的粮食可以储存，人们不必再四处奔波。古人传说是神农氏教人耕种、后稷擅长种庄稼，其实农业是无数先民在长期劳动中共同摸索出来的。',
          en: 'About ten thousand years ago China entered the New Stone Age: people ground their stone tools smooth and sharp and began to fire pottery. Long years of gathering showed them that dropped seeds sprouted and grew, so they tried sowing seeds themselves. Growing food was more reliable than finding it, grain could be stored, and people no longer had to keep moving. Legend says Shennong taught people to farm and Hou Ji was a master grower, but farming was in truth worked out by countless people over long ages.',
        },
      },
      {
        text: {
          zh: '种什么，取决于当地的自然条件。长江流域温暖多雨、水田多，适合种植水稻；黄河流域的黄土土质疏松，气候较干旱，适合耐旱的粟。我国是世界上最早种植水稻和粟的国家之一。',
          en: 'What people grew depended on the land. The Yangtze valley, warm and rainy with wet fields, suited rice; the loose loess soil and drier climate of the Yellow River valley suited hardy millet. China was among the first places in the world to grow both rice and millet.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '浙江余姚的[[hemudu|河姆渡]]遗址距今约7000年，出土了大量稻谷遗存和翻土用的骨耜。当地潮湿多水，居民住在干栏式房屋里：用木桩把房子架离地面，可以防潮，也能防虫蛇野兽。他们还饲养猪、狗、水牛，制作黑陶。',
          en: 'The [[hemudu|Hemudu]] site at Yuyao, Zhejiang, about 7,000 years old, has yielded masses of rice remains and bone spades for turning the soil. In that wet land people lived in stilt houses, raised on posts above the damp and out of reach of snakes and beasts. They kept pigs, dogs and water buffalo and made black pottery.',
        },
      },
      {
        text: {
          zh: '陕西西安的[[banpo|半坡]]遗址距今约6000年，居民种植粟，使用磨制石器。北方冬季寒冷，他们住半地穴式房屋，一半在地下，保暖又挡风。村落四周挖有壕沟，村外有公共墓地。他们制作的彩陶上画着鱼纹、人面鱼纹，十分精美。',
          en: 'At [[banpo|Banpo]] near Xi’an, about 6,000 years old, villagers grew millet with ground stone tools. Against the cold northern winter they lived in half-sunken houses, warm and sheltered from the wind. A ditch ringed the village and a shared cemetery lay outside it. Their painted pottery bears fine fish and human-faced fish designs.',
        },
      },
      {
        year: -3000,
        text: {
          zh: '在今山东一带的[[ep-dawenkou|大汶口文化]]中，变化出现了：晚期墓葬大小悬殊，少数大墓里有玉器、象牙器和成堆的陶器，多数小墓却几乎什么也没有。粮食和财物有了剩余，就有人占有得多、有人占有得少，贫富分化由此产生。',
          en: 'In the [[ep-dawenkou|Dawenkou culture]] of today’s Shandong something changed: later graves differ sharply, a few large tombs holding jade, ivory and heaps of pots while most small ones hold almost nothing. Once grain and goods were left over, some held much and others little, and rich and poor emerged.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '农耕让人们定居下来，形成村落。粮食比较稳定，人口逐渐增加；制陶、纺织等手工业发展起来。南方的稻作和北方的粟作各具特色，奠定了此后几千年“南稻北粟”的农业格局。',
          en: 'Farming settled people in villages. With steadier food, numbers grew, and crafts such as pottery and weaving developed. Southern rice and northern millet, each with its own way of life, set the pattern of Chinese farming for thousands of years.',
        },
      },
      {
        text: {
          zh: '有了剩余产品和贫富差别，一些人掌握了更多财富和权力，村落之间也开始争夺土地和财物。在这样的变化中，各地出现了更大的聚落、城墙和祭祀中心。文明是怎样在中华大地上出现的？',
          en: 'With surplus and inequality, some people gained more wealth and power, and villages began to fight over land and goods. Out of these changes came larger settlements, walls and ritual centres. How did civilisation dawn across China?',
        },
      },
    ],
    events: ['hemudu', 'banpo', 'ep-dawenkou'],
    people: [
      { name: { zh: '神农氏', en: 'Shennong' }, role: { zh: '传说中发明农具、教人耕种的首领', en: 'Legendary chief said to have invented farm tools and taught farming' }, person: 'shennong' },
      { name: { zh: '后稷', en: 'Hou Ji' }, role: { zh: '传说中周人的始祖，擅长种植庄稼', en: 'Legendary ancestor of the Zhou, skilled at growing crops' }, person: 'houji' },
    ],
    terms: [
      { term: { zh: '新石器时代', en: 'New Stone Age' }, def: { zh: '以使用磨制石器、出现陶器和原始农业为特征的时代，我国约从一万年前开始。', en: 'The age of ground stone tools, pottery and early farming; in China from about ten thousand years ago.' } },
      { term: { zh: '南稻北粟', en: 'Rice south, millet north' }, def: { zh: '长江流域以种水稻为主、黄河流域以种粟为主的原始农业格局。', en: 'The early farming pattern: mainly rice in the Yangtze valley, mainly millet in the Yellow River valley.' } },
      { term: { zh: '贫富分化', en: 'Rich and poor' }, def: { zh: '财富集中到少数人手中，社会成员之间出现贫富差别。', en: 'Wealth gathering in a few hands, so that members of a community become rich and poor.' } },
    ],
    sources: [
      {
        quote: { zh: '神农氏作，斫木为耜，揉木为耒，耒耨之利，以教天下。', en: 'Shennong arose; he cut wood into a spade and bent wood into a plough handle, and taught all under heaven the use of the plough and hoe.' },
        cite: { zh: '《周易·系辞下》', en: 'Book of Changes, Appended Words II' },
        gloss: { zh: '古人把农具的发明归功于传说中的神农氏；河姆渡出土的骨耜说明，翻土的耜确实很早就出现了，只是它是无数劳动者的创造。', en: 'Later Chinese credited the legendary Shennong with farm tools; Hemudu’s bone spades show the spade was indeed very old, though it was the work of countless farmers.' },
      },
    ],
    causes: ['early-humans'],
    leads: ['neo-civilization'],
    textbook: [{ book: 'g7a', unit: 1 }, { book: 'hs1', unit: 1 }],
    themes: ['society'],
    checks: [
      {
        q: { zh: '河姆渡居民住干栏式房屋，半坡居民住半地穴式房屋，主要原因是什么？', en: 'Hemudu people lived in stilt houses and Banpo people in half-sunken ones. Why, mainly?' },
        options: [
          { zh: '两地的自然环境不同', en: 'Their natural surroundings differed' },
          { zh: '两地的统治者不同', en: 'They had different rulers' },
          { zh: '半坡的人更富有', en: 'Banpo people were richer' },
          { zh: '河姆渡的人不会挖土', en: 'Hemudu people did not know how to dig' },
        ],
        answer: 0,
        why: { zh: '南方潮湿多水，房子架高可防潮；北方寒冷干燥，半地穴可保暖。人们的居住方式适应了当地环境。', en: 'The wet south called for raised houses, the cold dry north for sunken warm ones: dwellings suited the land.' },
      },
      {
        q: { zh: '“南稻北粟”格局形成的主要原因是：', en: '“Rice south, millet north” arose mainly because:' },
        options: [
          { zh: '朝廷的规定', en: 'A government ordered it' },
          { zh: '南北气候和土壤条件不同', en: 'North and south differ in climate and soil' },
          { zh: '南北分别从不同国家传入种子', en: 'North and south got their seeds from different foreign lands' },
          { zh: '南方人不喜欢吃粟', en: 'Southerners disliked millet' },
        ],
        answer: 1,
        why: { zh: '那时还没有国家；水稻需要温暖多水，粟耐旱，各地选择了适合本地的作物。', en: 'There was no state yet; rice needs warmth and water, millet tolerates drought, so each region grew what suited it.' },
      },
      {
        q: { zh: '大汶口文化晚期墓葬大小悬殊，说明了什么？', en: 'What do the very unequal later Dawenkou graves show?' },
        options: [
          { zh: '那时已经出现了文字', en: 'Writing had appeared' },
          { zh: '那时人们已不再种田', en: 'By then people had stopped farming' },
          { zh: '社会出现了贫富分化', en: 'Society had divided into rich and poor' },
          { zh: '那里发生过一场大地震', en: 'A great earthquake had struck the area' },
        ],
        answer: 2,
        why: { zh: '随葬品的多少反映了生前财富的多少。农业有了剩余，财富开始集中到少数人手中。', en: 'Grave goods reflect wealth in life. Farming made surplus, and wealth began to gather in a few hands.' },
      },
    ],
  },

  // ---------------------------------------------------------------- 文明的曙光
  {
    id: 'neo-civilization',
    era: 'neo',
    title: { zh: '文明的曙光', en: 'The dawn of civilisation' },
    span: [-3300, -2070],
    question: {
      zh: '五千多年前，中华大地上的文明是从一个地方发源，还是在许多地方同时出现？它们又怎样走向一体？',
      en: 'Five thousand years ago, did civilisation in China spring from one place or appear in many at once? And how did they come together?',
    },
    answer: {
      zh: '辽河、长江、黄河流域都出现了城址、大墓、礼器和祭祀中心，文明像“满天星斗”一样多处发源。各地相互交流，中原地区吸收四方文化，逐渐成为汇聚的中心，形成多元一体的格局。炎黄、尧舜禹的传说，反映了这一时期部落联盟的发展。',
      en: 'Walled towns, great tombs, ritual objects and sacred sites appeared along the Liao, the Yangtze and the Yellow River: civilisation arose in many places, “like stars across the sky”. Through contact, the Central Plain absorbed what came from all around and became the meeting point, giving a pattern of many sources forming one whole. The legends of the Yan and Yellow Emperors and of Yao, Shun and Yu reflect the growth of tribal alliances in this age.',
    },
    maps: [
      { year: -3300, label: { zh: '约5300年前 · 良渚', en: 'c. 5,300 years ago · Liangzhu' } },
      { year: -2300, label: { zh: '约4300年前 · 陶寺', en: 'c. 4,300 years ago · Taosi' } },
    ],
    at: [115, 34, 40],
    background: [
      {
        year: -3500,
        text: {
          zh: '农业发展后，粮食有了剩余，一部分人可以不种地，专门从事制玉、祭祀或管理。掌握财富和祭祀的人地位越来越高。辽西的[[hongshan|红山文化]]牛河梁遗址有大型祭坛、女神庙和积石冢，出土玉猪龙等玉器，能组织这么多人力修建祭祀场所，说明已出现了很有权威的首领。',
          en: 'Once farming made surplus grain, some people could stop farming and work jade, lead rites or manage affairs, and those who held wealth and rites rose high. At Niuheliang in western Liaoning the [[hongshan|Hongshan culture]] built altars, a goddess temple and stone-piled tombs and carved jade pig-dragons; marshalling so much labour for sacred places shows powerful leaders had appeared.',
        },
      },
      {
        text: {
          zh: '考古学家把城墙、宫殿、大型墓葬、礼器和文字看作文明出现的重要标志。五千年前后，这些标志在辽河、长江、黄河流域的许多地方相继出现，各有特色，好像“满天星斗”。',
          en: 'Archaeologists look for walls, palaces, great tombs, ritual objects and writing as signs that a civilisation has arisen. Around five thousand years ago these signs appeared at many places along the Liao, the Yangtze and the Yellow River, each with its own character, like stars scattered across the sky.',
        },
      },
    ],
    course: [
      {
        year: -3300,
        text: {
          zh: '长江下游的[[liangzhu|良渚古城]]距今约5300—4300年，有宫殿区、城墙和由水坝组成的大型水利系统，修建这些工程需要成千上万人长期协作。墓葬等级分明，玉琮、玉钺等礼器代表神权和王权，显示出早期国家的形态。良渚是中华五千多年文明史的实证。',
          en: 'On the lower Yangtze, [[liangzhu|Liangzhu]] (5,300–4,300 years ago) had a palace district, walls and a great system of dams, works that needed thousands of people labouring together for years. Graves were sharply ranked, and jade cong (ritual tubes) and axes stood for sacred and royal power: the shape of an early state. Liangzhu is evidence of over five thousand years of Chinese civilisation.',
        },
      },
      {
        year: -2300,
        text: {
          zh: '黄河中游的[[taosi|陶寺遗址]]距今约4300—3900年，有大型城址、宫殿区和观测天象、确定农时的古观象台，大墓与小墓相差悬殊。中原地区处在各地文化交流的中间，不断吸收四方的玉器、陶器和习俗，逐渐成为文明汇聚的中心。',
          en: 'On the middle Yellow River, [[taosi|Taosi]] (4,300–3,900 years ago) had a great walled town, palaces and an observatory for watching the sky and fixing the farming seasons; its large and small graves differ enormously. The Central Plain sat amid all these cultures, kept absorbing jades, pottery and customs from every side, and became the place where civilisation gathered.',
        },
      },
      {
        text: {
          zh: '这一时期也留下了许多传说，它们不是文字记录，却反映了部落联盟的形成。传说[[huangdi|炎帝和黄帝]]的部落联合起来，在涿鹿打败蚩尤，逐渐形成华夏族。后来的[[shanrang|尧、舜、禹]]通过“禅让”推选贤能的人做首领，禹因治水有功而被推举。',
          en: 'This age also left many legends: not written records, but reflections of growing tribal alliances. The tribes of the [[huangdi|Yan and Yellow Emperors]] are said to have joined, defeated Chiyou at Zhuolu and grown into the Huaxia people. Later [[shanrang|Yao, Shun and Yu]] are said to have passed leadership to the worthiest by “abdication”, Yu being chosen for taming the floods.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '各地文明多元起源，又在交流中相互融合，形成了中华文明“多元一体”的格局：既有丰富多样的地方特色，又逐渐有了共同的核心。后人尊炎帝、黄帝为“人文初祖”，自称“炎黄子孙”，这种认同把各地的人们联系在一起。',
          en: 'Civilisation arose in many places and blended through contact, giving Chinese civilisation its pattern of “many sources, one whole”: rich local variety around a growing common core. Later generations honoured the Yan and Yellow Emperors as first ancestors and called themselves their descendants, a shared identity that bound people together.',
        },
      },
      {
        text: {
          zh: '部落联盟越来越大，首领手中的权力也越来越重。禹治水成功后威望极高，他的地位已不同于从前的首领。首领的位置，还会像禅让那样交给贤人吗？',
          en: 'As alliances grew, so did their leaders’ power. After taming the floods Yu enjoyed enormous prestige, standing higher than any chief before him. Would leadership still pass to the worthiest by abdication?',
        },
      },
    ],
    events: ['hongshan', 'liangzhu', 'taosi', 'huangdi', 'shanrang'],
    people: [
      { name: { zh: '黄帝', en: 'Yellow Emperor' }, role: { zh: '传说中的部落联盟首领，被尊为人文初祖', en: 'Legendary alliance leader honoured as a first ancestor' }, person: 'huangdi' },
      { name: { zh: '炎帝', en: 'Yan Emperor' }, role: { zh: '传说中与黄帝联合的部落首领', en: 'Legendary chief who allied with the Yellow Emperor' }, person: 'yandi' },
      { name: { zh: '蚩尤', en: 'Chiyou' }, role: { zh: '传说中的九黎首领，在涿鹿被炎黄联盟打败', en: 'Legendary Jiuli chief, beaten by the Yan–Huang alliance at Zhuolu' }, person: 'chiyou' },
      { name: { zh: '尧', en: 'Yao' }, role: { zh: '传说中的部落联盟首领，禅让给舜', en: 'Legendary leader who abdicated to Shun' }, person: 'yao' },
      { name: { zh: '舜', en: 'Shun' }, role: { zh: '传说中的部落联盟首领，禅让给禹', en: 'Legendary leader who abdicated to Yu' }, person: 'shun' },
    ],
    terms: [
      { term: { zh: '多元一体', en: 'Many sources, one whole' }, def: { zh: '中华文明由各地多种文化起源，在交流融合中形成统一整体的格局。', en: 'The pattern of Chinese civilisation: many regional origins that merged through contact into one whole.' } },
      { term: { zh: '禅让', en: 'Abdication (shanrang)' }, def: { zh: '传说中部落联盟首领把位置让给推选出的贤能者的做法。', en: 'The legendary practice of a chief handing leadership to a chosen worthy man.' } },
      { term: { zh: '华夏族', en: 'Huaxia' }, def: { zh: '以炎黄部落为核心逐渐形成的民族，是汉族的前身。', en: 'The people formed around the Yan and Yellow tribes, forerunners of the Han Chinese.' } },
    ],
    sources: [
      {
        quote: { zh: '蚩尤作乱，不用帝命。于是黄帝乃征师诸侯，与蚩尤战于涿鹿之野，遂禽杀蚩尤。', en: 'Chiyou rebelled and would not obey. So the Yellow Emperor called up troops from the lords, fought Chiyou in the wilds of Zhuolu, and captured and killed him.' },
        cite: { zh: '《史记·五帝本纪》', en: 'Records of the Grand Historian, Annals of the Five Emperors' },
        gloss: { zh: '司马迁记下的是两千多年前流传的传说，不能当作确切史实，但它反映了部落之间的冲突与联合。', en: 'Sima Qian wrote down legends current in his day; they are not certain fact, but they reflect conflict and alliance among tribes.' },
      },
      {
        quote: { zh: '大道之行也，天下为公，选贤与能。', en: 'When the great Way prevailed, the world was shared by all, and the worthy and able were chosen to lead.' },
        cite: { zh: '《礼记·礼运》', en: 'Book of Rites, “The Conveyance of Rites”' },
        gloss: { zh: '后来的儒家把禅让时代想象成“天下为公”的理想社会。', en: 'Later Confucians pictured the age of abdication as an ideal world “shared by all”.' },
      },
    ],
    causes: ['neo-farming'],
    leads: ['xia-state'],
    textbook: [{ book: 'g7a', unit: 1 }, { book: 'hs1', unit: 1 }],
    themes: ['unity', 'culture'],
    checks: [
      {
        q: { zh: '良渚、红山、陶寺等遗址分布在不同地区，说明中华文明起源的特点是：', en: 'Liangzhu, Hongshan and Taosi lie in different regions. This shows Chinese civilisation began:' },
        options: [
          { zh: '只起源于黄河流域', en: 'Only in the Yellow River valley' },
          { zh: '多元起源，相互交流，逐步走向一体', en: 'In many places, which interacted and came together' },
          { zh: '从国外传入', en: 'By coming in from abroad' },
          { zh: '只起源于长江流域，再从那里传到北方', en: 'Only in the Yangtze valley, and from there it spread north' },
        ],
        answer: 1,
        why: { zh: '辽河、长江、黄河流域都有早期文明，它们在交流中融合，这就是“多元一体”。', en: 'Early civilisations grew along the Liao, Yangtze and Yellow rivers and merged through contact: “many sources, one whole”.' },
      },
      {
        q: { zh: '良渚古城的大型水利系统，最能说明什么？', en: 'What does Liangzhu’s great system of dams best show?' },
        options: [
          { zh: '已能长期组织大量人力，出现了强大的权力', en: 'Strong authority could organise huge labour for years' },
          { zh: '当时人们已经使用铁器', en: 'People already used iron' },
          { zh: '当时已经实行禅让', en: 'Abdication was already practised' },
          { zh: '当时人们以捕鱼为主，修坝是为了围湖养鱼', en: 'People lived mainly by fishing and dammed lakes to farm fish' },
        ],
        answer: 0,
        why: { zh: '大工程要有人规划、指挥和调动人力，这正是早期国家形态的表现；铁农具要到春秋时期才出现。', en: 'Great works need planning, command and labour: the mark of an early state. Iron tools came only in the Spring and Autumn period.' },
      },
      {
        q: { zh: '对炎帝、黄帝和尧舜禹的故事，正确的看法是：', en: 'How should we treat the stories of the Yan and Yellow Emperors and of Yao, Shun and Yu?' },
        options: [
          { zh: '都是当时用文字记录下来的确切历史', en: 'As exact history written down at the time' },
          { zh: '完全是后人编造的，对了解历史毫无价值', en: 'As pure later invention, of no use for knowing the past' },
          { zh: '是传说，但反映了部落联盟发展的一些情况', en: 'As legends that still reflect how tribal alliances grew' },
          { zh: '是外国人写下的', en: 'As stories written by foreigners' },
        ],
        answer: 2,
        why: { zh: '那时还没有文字，故事是后人记下的传说；但它们和考古发现一起，帮助我们了解那个时代。', en: 'There was no writing then; the stories are legends recorded later, yet together with archaeology they help us understand the age.' },
      },
    ],
  },

  // ---------------------------------------------------------------- 夏
  {
    id: 'xia-state',
    era: 'xia',
    title: { zh: '夏朝：从禅让到世袭', en: 'Xia: from abdication to inheritance' },
    span: [-2070, -1600],
    question: {
      zh: '首领的位置为什么从“让给贤人”变成了“传给儿子”？夏朝作为第一个王朝，和从前的部落联盟有什么不同？',
      en: 'Why did leadership change from passing to the worthiest to passing from father to son? As the first dynasty, how was Xia different from the tribal alliances before it?',
    },
    answer: {
      zh: '禹治水后权力和威望空前，他死后儿子启继位，王位世袭制取代了禅让制，“公天下”变成“家天下”。夏朝有了王、官吏、军队、刑罚和监狱，是凌驾于部落之上的国家，标志着我国早期国家的产生。',
      en: 'Yu’s flood control gave him unprecedented power and prestige; when he died his son Qi took the throne, and hereditary kingship replaced abdication: the world “shared by all” became the world “of one family”. Xia had a king, officials, an army, punishments and prisons, a state standing above the tribes, marking the birth of early statehood in China.',
    },
    maps: [
      { year: -2070, label: { zh: '约前2070年 · 夏朝建立', en: 'c. 2070 BCE · Xia founded' } },
      { year: -1600, label: { zh: '约前1600年 · 商汤灭夏', en: 'c. 1600 BCE · Tang overthrows Xia' } },
    ],
    at: [112.5, 35, 22],
    background: [
      {
        year: -2200,
        text: {
          zh: '传说尧舜时洪水泛滥，禹继承父亲鲧的事业治水。鲧用堵的办法失败了，禹改用疏导，带领民众开渠排水，“三过家门而不入”，十几年后终于治水成功。舜通过[[shanrang|禅让]]把首领的位置交给了禹。',
          en: 'Legend says floods raged in the time of Yao and Shun, and Yu took up the work his father Gun had failed at. Gun had tried to dam the waters; Yu instead led the people to dig channels and drain them away, passing his own door three times without going in, until after more than a decade the floods were tamed. By [[shanrang|abdication]] Shun handed leadership to Yu.',
        },
      },
      {
        text: {
          zh: '治水需要调动各部落的大量人力，长期统一指挥，禹的权力因此变得很大，威望也远远超过从前的首领。随着私有财产的增加，首领们也越来越想把权力和财富留给自己的子孙。',
          en: 'Taming the floods meant commanding huge numbers from many tribes for years under one leader, so Yu’s power grew great and his prestige far beyond any chief before him. As private wealth grew, chiefs also wished more and more to leave their power and riches to their own sons.',
        },
      },
    ],
    course: [
      {
        year: -2070,
        text: {
          zh: '约公元前2070年，禹建立[[xia_found|夏朝]]，这是我国历史上第一个王朝。禹死后，他的儿子启继承了王位，王位世袭制代替了禅让制。有扈氏不服，启在甘地打败了他们，世袭的王位从此稳固下来。',
          en: 'Around 2070 BCE Yu founded [[xia_found|the Xia dynasty]], the first dynasty in Chinese history. When Yu died his son Qi took the throne, and hereditary kingship replaced abdication. The Youhu clan refused to accept it; Qi defeated them at Gan, and inherited kingship held firm.',
        },
      },
      {
        year: -1750,
        text: {
          zh: '夏朝的统治中心在今河南西部和山西南部。夏王之下有官吏，还建立了军队，制定刑罚、设置监狱，用来维护统治。河南偃师的[[ep-erlitou|二里头遗址]]有大型宫殿基址、铸铜作坊和青铜礼器，许多学者认为它与夏朝晚期的都城有关。',
          en: 'Xia’s heartland lay in today’s western Henan and southern Shanxi. Below the king were officials; there was an army, and punishments and prisons to uphold the king’s rule. The [[ep-erlitou|Erlitou site]] near Yanshi, Henan, with its great palace foundations, bronze workshops and bronze ritual vessels, is linked by many scholars with a late Xia capital.',
        },
      },
      {
        year: -1600,
        text: {
          zh: '夏朝传了四百多年。最后一个王桀暴虐无道，百姓怨恨。东方的商部落逐渐强大，首领汤起兵讨伐，约公元前1600年在鸣条打败夏军，[[shang_found|商汤灭夏]]，建立商朝。',
          en: 'Xia lasted more than four centuries. Its last king, Jie, was cruel, and the people hated him. In the east the Shang grew strong; their leader Tang rose against Jie, defeated the Xia army at Mingtiao around 1600 BCE, [[shang_found|overthrew Xia]] and founded the Shang dynasty.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '从禅让到世袭，是一次深刻的变化。夏朝有了世袭的王，有了官吏、军队和刑罚，权力不再来自部落成员的推举，而由一个家族掌握。这标志着我国早期国家的产生，此后几千年王朝都实行王位世袭。',
          en: 'From abdication to inheritance was a deep change. Xia had a hereditary king, officials, an army and punishments; power no longer came from the choice of tribesmen but belonged to one family. This marked the birth of the early state in China, and for thousands of years afterwards dynasties passed the throne by inheritance.',
        },
      },
      {
        text: {
          zh: '夏桀的灭亡也告诉后人：王位虽然世袭，但失去民心的统治同样会被推翻。取代夏的商朝统治了更大的地域，还留下了刻在甲骨上的文字和精美的青铜器。商朝的文明达到了怎样的高度？',
          en: 'Jie’s fall also taught later ages that even a hereditary throne could be overthrown once it lost the people. The Shang who replaced Xia ruled a wider land and left writing carved on bones and magnificent bronzes. How high did Shang civilisation rise?',
        },
      },
    ],
    events: ['shanrang', 'xia_found', 'ep-erlitou', 'shang_found'],
    people: [
      { name: { zh: '禹', en: 'Yu' }, role: { zh: '传说中治水的英雄，夏朝的建立者', en: 'Legendary tamer of the floods, founder of Xia' }, person: 'dayu' },
      { name: { zh: '启', en: 'Qi' }, role: { zh: '禹的儿子，继承王位，开始王位世袭', en: 'Son of Yu, whose succession began hereditary kingship' }, person: 'xiaqi' },
      { name: { zh: '桀', en: 'Jie' }, role: { zh: '夏朝最后一个王，以暴虐著称', en: 'Last king of Xia, remembered for cruelty' }, person: 'xiajie' },
      { name: { zh: '商汤', en: 'Tang of Shang' }, role: { zh: '商部落首领，灭夏建立商朝', en: 'Shang leader who overthrew Xia and founded Shang' }, person: 'shangtang' },
    ],
    terms: [
      { term: { zh: '王位世袭制', en: 'Hereditary kingship' }, def: { zh: '王位在一个家族内部代代相传的制度，从夏朝开始。', en: 'The throne passing down within one family, from Xia onwards.' } },
      { term: { zh: '家天下', en: '“The world of one family”' }, def: { zh: '国家权力由一家一姓世代掌握，与禅让时的“公天下”相对。', en: 'State power held by one family for generations, the opposite of the “shared” world of abdication.' } },
      { term: { zh: '二里头遗址', en: 'Erlitou site' }, def: { zh: '河南偃师的大型都邑遗址，许多学者认为与夏朝晚期都城有关。', en: 'A great early capital site near Yanshi, Henan, linked by many scholars with late Xia.' } },
    ],
    sources: [
      {
        quote: { zh: '今大道既隐，天下为家，各亲其亲，各子其子。', en: 'Now the great Way is hidden, and the world belongs to families; each loves only his own kin and cares only for his own children.' },
        cite: { zh: '《礼记·礼运》', en: 'Book of Rites, “The Conveyance of Rites”' },
        gloss: { zh: '“天下为家”说的正是从禅让到世袭的变化：天下成了一家一姓的产业。', en: '“The world belongs to families” names exactly the change from abdication to inheritance: the realm became one family’s possession.' },
      },
      {
        quote: { zh: '时日曷丧？予及汝皆亡！', en: 'When will this sun perish? We will die together with you!' },
        cite: { zh: '《尚书·汤誓》', en: 'Book of Documents, “Tang’s Oath”' },
        gloss: { zh: '商汤起兵时引用百姓诅咒夏桀的话：桀自比太阳，百姓宁愿与他同归于尽，可见夏末已失去民心。', en: 'Tang quoted the people cursing Jie, who likened himself to the sun: they would rather die with him, so far had Xia lost the people.' },
      },
    ],
    causes: ['neo-civilization'],
    leads: ['shang-culture'],
    textbook: [{ book: 'g7a', unit: 2 }, { book: 'hs1', unit: 1 }],
    themes: ['unity', 'change'],
    checks: [
      {
        q: { zh: '禹死后启继承王位，这一变化的实质是：', en: 'Qi succeeded his father Yu. In essence this meant:' },
        options: [
          { zh: '禅让制更加完善，首领仍由推举产生', en: 'Abdication was perfected, leaders still chosen' },
          { zh: '王位世袭制代替了禅让制', en: 'Hereditary kingship replaced abdication' },
          { zh: '部落联盟解散，各部落各自为政', en: 'The tribal alliance broke up into separate tribes' },
          { zh: '实行了郡县制', en: 'Commanderies and counties were set up' },
        ],
        answer: 1,
        why: { zh: '启继位意味着权力在一个家族中传承，“公天下”变为“家天下”；郡县制是很久以后才有的。', en: 'Qi’s succession kept power within one family; counties came very much later.' },
      },
      {
        q: { zh: '下列哪一项最能说明夏朝已经是国家，而不只是部落联盟？', en: 'Which best shows Xia was a state, not just a tribal alliance?' },
        options: [
          { zh: '夏人已经会种植粟、黍等农作物', en: 'Xia people already grew millet and other crops' },
          { zh: '夏朝有官吏、军队、刑罚和监狱', en: 'Xia had officials, an army, punishments and prisons' },
          { zh: '禹曾经带领各部落治理洪水', en: 'Yu had led the tribes in taming the floods' },
          { zh: '夏人住在房屋里', en: 'Xia people lived in houses' },
        ],
        answer: 1,
        why: { zh: '官吏、军队、刑罚和监狱是维护统治的机构，是国家的标志；种粟、住房屋在原始农耕时就有了。', en: 'Officials, army, punishments and prisons are the machinery of rule that mark a state; millet and houses long predate it.' },
      },
      {
        q: { zh: '“时日曷丧？予及汝皆亡！”反映了夏朝灭亡的什么原因？', en: '“When will this sun perish? We will die together with you!” What cause of Xia’s fall does this show?' },
        options: [
          { zh: '夏桀暴虐，失去民心', en: 'Jie was cruel and had lost the people' },
          { zh: '发生了大洪水', en: 'A great flood struck' },
          { zh: '外国军队入侵', en: 'Foreign armies invaded' },
          { zh: '夏朝实行禅让，政局混乱', en: 'Xia practised abdication and fell into disorder' },
        ],
        answer: 0,
        why: { zh: '百姓宁愿与自比太阳的桀同归于尽，说明对他的统治怨恨极深，商汤正是利用了这一点。', en: 'The people would rather perish with the “sun” than bear him longer; Tang drew on that hatred.' },
      },
    ],
  },

  // ---------------------------------------------------------------- 商
  {
    id: 'shang-culture',
    era: 'shang',
    title: { zh: '商朝：甲骨文与青铜', en: 'Shang: oracle bones and bronze' },
    span: [-1600, -1046],
    question: {
      zh: '商朝留下的甲骨文和青铜器，告诉了我们什么？为什么说商朝是我国有文字可考的历史的开端？',
      en: 'What do the oracle bones and bronzes of the Shang tell us? Why is Shang said to begin the history we can read in China’s own writing?',
    },
    answer: {
      zh: '盘庚迁殷后商朝稳定下来，殷墟出土的甲骨文是商王占卜的记录，已是比较成熟的文字，让历史第一次有了当时人亲手写下的证据。后母戊鼎等青铜器显示了高超的铸造技术和森严的等级、频繁的祭祀；三星堆则显示出长江上游独特而又与中原相联系的文明。',
      en: 'After Pangeng moved to Yin, Shang grew stable. The oracle bones of Yinxu, records of royal divination in an already mature script, are the first history written by people of the time. Bronzes such as the Houmuwu ding show superb casting, strict rank and constant rites; Sanxingdui shows a distinctive civilisation on the upper Yangtze with ties to the Central Plain.',
    },
    maps: [
      { year: -1600, label: { zh: '约前1600年 · 商朝建立', en: 'c. 1600 BCE · Shang founded' } },
      { year: -1300, label: { zh: '约前1300年 · 盘庚迁殷', en: 'c. 1300 BCE · Pangeng moves to Yin' } },
    ],
    at: [110, 33, 38],
    background: [
      {
        year: -1600,
        text: {
          zh: '约公元前1600年[[shang_found|商汤灭夏]]，在贤臣伊尹的辅佐下建立商朝。商汤吸取夏桀灭亡的教训，对民众比较宽厚。商朝统治的地域比夏更大，但前期政局动荡，都城多次迁移。',
          en: 'Around 1600 BCE [[shang_found|Tang overthrew Xia]] and, with his able minister Yi Yin, founded the Shang. Learning from Jie’s fall, Tang treated the people with some leniency. Shang ruled a wider land than Xia, but its early politics were unsettled, and the capital moved again and again.',
        },
      },
      {
        year: -1300,
        text: {
          zh: '约公元前1300年，商王[[pangeng|盘庚迁都到殷]]（今河南安阳）。此后二百多年，商朝没有再迁都，统治趋于稳定，经济和文化有了很大发展。所以商朝又被称为殷朝，殷都的遗址就是殷墟。',
          en: 'Around 1300 BCE King [[pangeng|Pangeng moved the capital to Yin]] (modern Anyang, Henan). For over two hundred years after that Shang did not move again; its rule steadied and its economy and culture flourished. That is why Shang is also called Yin, and the ruins of its capital are called Yinxu.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '商人非常敬重鬼神，商王遇到战争、祭祀、农业收成甚至天气，都要占卜：在龟甲或兽骨上钻孔烧灼，看裂纹判断吉凶，再把问的事和结果刻在甲骨上。这就是甲骨文。殷墟出土的甲骨文已是比较成熟的文字，是汉字的源头。',
          en: 'The Shang revered spirits and ancestors. Before war, sacrifice or harvest, even about the weather, the king divined: holes were drilled in turtle shell or bone and heated, the cracks read as good or bad, and the question and outcome carved on the bone. This is oracle-bone script. Found at Yinxu, it is already a mature writing system and the root of Chinese characters.',
        },
      },
      {
        year: -1200,
        text: {
          zh: '商朝的青铜铸造技术高超。[[houmuwu|后母戊鼎]]重832.84千克，是世界上已发现的最重的青铜器之一，铸造它需要大批工匠密切配合。青铜器多是祭祀用的礼器和兵器，只有王和贵族才能使用。武丁的王后妇好墓里就有大量青铜器和玉器，甲骨文记载她曾经带兵出征。',
          en: 'Shang bronze casting was superb. The [[houmuwu|Houmuwu ding]], a four-legged bronze cauldron, weighs 832.84 kg, among the heaviest ancient bronzes ever found, and casting it took many craftsmen working closely together. Bronzes were mostly ritual vessels and weapons for the king and nobles only. The tomb of Fu Hao, King Wu Ding’s consort, held masses of bronze and jade, and oracle bones record her leading armies.',
        },
      },
      {
        text: {
          zh: '在远离殷都的四川广汉，[[ep-sanxingdui|三星堆]]出土了青铜大立人像、纵目面具和青铜神树，造型奇特，与中原风格很不相同；但那里也有和中原相似的玉器与青铜器。这说明长江上游有自己独特的文明，同时又与中原有交流。',
          en: 'Far from Yin, at Guanghan in Sichuan, [[ep-sanxingdui|Sanxingdui]] has yielded a great standing bronze figure, masks with protruding eyes and bronze trees, strange and quite unlike the Central Plain; yet it also holds jades and bronzes like those of the Shang. The upper Yangtze had a civilisation of its own that was still in touch with the Central Plain.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '甲骨文让我们第一次读到商朝人自己写下的记录，《史记》中记载的商王世系也被甲骨文证实。从此，中国历史从传说进入了有文字可考的时代。青铜礼器和频繁的祭祀则说明，商王靠神权和等级来巩固王权。',
          en: 'Oracle bones let us read, for the first time, what the Shang wrote themselves, and they confirm the line of Shang kings given in the Records of the Grand Historian. From here Chinese history moves from legend into a time we can check against writing. The ritual bronzes and endless sacrifices show Shang kings using the spirits and rank to shore up royal power.',
        },
      },
      {
        text: {
          zh: '商朝末年，纣王残暴，大兴土木，加重刑罚，诸侯和百姓纷纷离心。这时，西方渭水流域的周逐渐强大起来。周灭商以后，要统治比商更广阔的土地，它会用什么办法？',
          en: 'In the last years of Shang, King Zhou of Shang was cruel, built lavishly and harshened punishments, and lords and people turned away. Meanwhile, in the Wei valley to the west, the Zhou grew strong. Once Zhou overthrew Shang, how would it govern an even wider land?',
        },
      },
    ],
    events: ['shang_found', 'pangeng', 'houmuwu', 'ep-sanxingdui'],
    people: [
      { name: { zh: '商汤', en: 'Tang of Shang' }, role: { zh: '商朝的建立者', en: 'Founder of the Shang dynasty' }, person: 'shangtang' },
      { name: { zh: '伊尹', en: 'Yi Yin' }, role: { zh: '辅佐商汤灭夏的贤臣', en: 'Able minister who helped Tang overthrow Xia' }, person: 'yiyin' },
      { name: { zh: '盘庚', en: 'Pangeng' }, role: { zh: '商王，迁都殷', en: 'Shang king who moved the capital to Yin' }, person: 'pangeng' },
      { name: { zh: '妇好', en: 'Fu Hao' }, role: { zh: '商王武丁的王后，曾带兵出征', en: 'Consort of King Wu Ding who led armies' }, person: 'fuhao' },
    ],
    terms: [
      { term: { zh: '甲骨文', en: 'Oracle-bone script' }, def: { zh: '商朝刻在龟甲和兽骨上的占卜文字，是已知最早的成熟汉字。', en: 'Shang divination records carved on shell and bone; the earliest known mature Chinese writing.' } },
      { term: { zh: '殷墟', en: 'Yinxu' }, def: { zh: '商朝后期都城殷的遗址，在今河南安阳。', en: 'The ruins of Yin, the late Shang capital, at modern Anyang, Henan.' } },
      { term: { zh: '青铜礼器', en: 'Ritual bronze' }, def: { zh: '用于祭祀和礼仪的青铜器，使用的多少代表贵族等级的高低。', en: 'Bronze vessels for sacrifice and ceremony; how many one could use showed one’s rank.' } },
    ],
    sources: [
      {
        quote: { zh: '国之大事，在祀与戎。', en: 'The great affairs of a state are sacrifice and war.' },
        cite: { zh: '《左传·成公十三年》', en: 'Zuo Tradition, 13th year of Duke Cheng' },
        gloss: { zh: '这句话出自春秋时人之口，却正好解释了商朝青铜器为什么大多是礼器和兵器：祭祀和战争是国家头等大事。', en: 'Spoken in the Spring and Autumn period, it explains why Shang bronzes are mostly ritual vessels and weapons: sacrifice and war came first.' },
      },
      {
        quote: { zh: '天命玄鸟，降而生商，宅殷土芒芒。', en: 'Heaven bade the dark bird descend and give birth to Shang, who dwelt in the vast land of Yin.' },
        cite: { zh: '《诗经·商颂·玄鸟》', en: 'Book of Songs, Hymns of Shang, “The Dark Bird”' },
        gloss: { zh: '商人认为自己的祖先是上天降生的，王权来自天命，这与他们频繁祭祀、占卜的做法一致。', en: 'The Shang held that heaven gave birth to their ancestor and royal power came from heaven, fitting their constant sacrifice and divination.' },
      },
    ],
    causes: ['xia-state'],
    leads: ['wzhou-fengjian'],
    textbook: [{ book: 'g7a', unit: 2 }, { book: 'hs1', unit: 1 }],
    themes: ['culture', 'change'],
    checks: [
      {
        q: { zh: '为什么说甲骨文的发现意义重大？', en: 'Why does the discovery of oracle bones matter so much?' },
        options: [
          { zh: '它是商代文字记录，让商史有据可查', en: 'It is a Shang record, so Shang history can be checked' },
          { zh: '它完整记录了夏朝四百多年的历史', en: 'It records the whole four centuries of Xia history' },
          { zh: '它是用毛笔写在纸上的', en: 'It was written with brush on paper' },
          { zh: '它证明了商朝时已经普遍使用铁制农具', en: 'It proves the Shang already used iron farm tools widely' },
        ],
        answer: 0,
        why: { zh: '甲骨文是商朝当时的文字，证实了商王世系，历史从此有了当时人的记录。纸到汉代才发明。', en: 'Oracle bones are the Shang’s own records and confirm the line of kings. Paper came only in the Han.' },
      },
      {
        q: { zh: '盘庚迁殷的主要作用是：', en: 'The main effect of Pangeng’s move to Yin was:' },
        options: [
          { zh: '商朝从此衰落，不久就灭亡了', en: 'Shang declined from then and soon fell' },
          { zh: '商朝政局稳定，此后不再迁都', en: 'Shang rule steadied and the capital moved no more' },
          { zh: '商朝从此开始实行分封制', en: 'Shang began to enfeoff lords from then' },
          { zh: '商朝借此统一了整个长江流域', en: 'Shang went on to unite the whole Yangtze valley' },
        ],
        answer: 1,
        why: { zh: '迁殷之后商朝不再迁都，政局稳定，经济文化发展，殷墟由此形成。分封制是西周的制度。', en: 'After the move the capital stayed and Shang flourished; enfeoffment was a Zhou system.' },
      },
      {
        q: { zh: '三星堆青铜器与中原风格很不相同，又有相似之处，说明了什么？', en: 'Sanxingdui bronzes differ greatly from those of the Central Plain yet share some features. What does this show?' },
        options: [
          { zh: '三星堆是商朝的都城', en: 'Sanxingdui was the capital of the Shang kings' },
          { zh: '长江上游有独特的文明，并与中原有交流', en: 'The upper Yangtze had its own civilisation, linked to the Plain' },
          { zh: '三星堆青铜器是外国传入的', en: 'The bronzes were brought in from foreign lands' },
          { zh: '中原地区的青铜铸造技术是从三星堆学来的', en: 'The Central Plain peoples learned their bronze casting from Sanxingdui' },
        ],
        answer: 1,
        why: { zh: '独特的造型说明它有自己的文明，相似的礼器说明它与中原有往来，这也是“多元一体”的体现。商都在殷。', en: 'Its distinct forms show a culture of its own, the shared vessels show contact: “many sources, one whole”. The Shang capital was Yin.' },
      },
    ],
  },

  // ---------------------------------------------------------------- 西周
  {
    id: 'wzhou-fengjian',
    era: 'wzhou',
    title: { zh: '西周：分封与宗法', en: 'Western Zhou: enfeoffment and the lineage system' },
    span: [-1046, -771],
    question: {
      zh: '周灭商后，用什么办法统治比商朝更广阔的土地？这种办法为什么起初有效，后来却让王室衰落？',
      en: 'After overthrowing Shang, how did Zhou govern a land wider than Shang’s? Why did its method work at first, yet later leave the royal house weak?',
    },
    answer: {
      zh: '周王把土地和人民分封给亲族和功臣，让诸侯拱卫王室；又用宗法制按血缘亲疏确定继承和等级，用礼乐制度维护秩序。起初这巩固了统治、扩大了疆域；但诸侯有自己的土地和军队，血缘关系又一代代疏远，王室一旦衰弱，诸侯就不再听命。',
      en: 'The Zhou king granted land and people to kinsmen and allies as lords to guard the royal house; the lineage system fixed succession and rank by closeness of kinship, and rites and music kept order. At first this secured rule and widened the realm; but the lords had their own land and armies, kinship thinned with each generation, and once the royal house weakened the lords stopped obeying.',
    },
    maps: [
      { year: -1046, label: { zh: '前1046年 · 西周建立', en: '1046 BCE · Western Zhou founded' } },
      { year: -771, label: { zh: '前771年 · 西周灭亡', en: '771 BCE · Western Zhou falls' } },
    ],
    at: [112, 35, 30],
    background: [
      {
        year: -1046,
        text: {
          zh: '周原来是渭水流域的一个部落，周文王时发展壮大。公元前1046年，周武王联合各部落进攻商朝，在[[muye|牧野之战]]中，商军许多士兵倒戈，纣王自焚，商朝灭亡。周朝建立，定都镐京，史称西周。',
          en: 'Zhou began as a people of the Wei valley and grew strong under King Wen. In 1046 BCE King Wu led many peoples against Shang; at [[muye|Muye]] many Shang soldiers turned their weapons around, King Zhou of Shang burned himself to death, and Shang fell. The Zhou dynasty was founded with its capital at Hao: the Western Zhou.',
        },
      },
      {
        text: {
          zh: '周是一个“小邦”，一下子要统治原来商朝的广大土地，交通不便，商的遗民也不服。武王去世后，成王年幼，商纣王的儿子武庚就联合周的贵族管叔、蔡叔起兵叛乱。',
          en: 'Zhou, a “small state”, suddenly had to rule all the lands of Shang, with poor roads and a Shang people who had not submitted. When King Wu died and the young King Cheng took the throne, Wugeng, son of the last Shang king, rose in revolt with the Zhou nobles Guan Shu and Cai Shu.',
        },
      },
    ],
    course: [
      {
        year: -1042,
        text: {
          zh: '辅佐成王的周公率军东征，平定了叛乱，又营建东都洛邑，以便控制东方。[[ep-zhougong|周公东征]]让周人认识到：只靠镐京遥控远方是不够的，必须在各地派驻可靠的人。',
          en: 'The Duke of Zhou, regent for King Cheng, marched east, crushed the revolt and built an eastern capital at Luoyi to hold the east. [[ep-zhougong|The eastern campaign]] taught the Zhou that ruling distant lands from Hao alone was not enough: trusted men had to be stationed everywhere.',
        },
      },
      {
        year: -1040,
        text: {
          zh: '于是周大规模推行[[fenfeng|分封制]]：把土地和人民分给王族、功臣和古代帝王的后代，封他们为诸侯，建立诸侯国，如鲁、齐、燕、晋。诸侯在封国内可以再分封卿大夫，但必须服从周王，定期朝见、交纳贡赋、带兵随王作战。',
          en: 'So Zhou practised [[fenfeng|enfeoffment]] on a large scale: land and people were granted to royal kin, allies who had served, and descendants of earlier rulers, who became lords of states such as Lu, Qi, Yan and Jin. A lord could grant land in turn to his own nobles, but he had to obey the king, attend court, send tribute and lead troops at the king’s call.',
        },
      },
      {
        text: {
          zh: '和分封相配合的是宗法制：天子、诸侯、卿大夫的位置由嫡长子（正妻所生的长子）继承，其他儿子另外分封，按血缘亲疏排定尊卑。周公还“制礼作乐”，规定不同等级在祭祀、宴会、丧葬中使用的礼器和音乐，不许越级。血缘和礼制把整个统治集团连成一张网。',
          en: 'Working with enfeoffment was the lineage system: the places of king, lords and nobles passed to the eldest son of the principal wife, other sons were granted lands of their own, and rank followed closeness of kin. The Duke of Zhou also “made the rites and music”, fixing what vessels and music each rank could use in sacrifice, feasts and funerals, with no overstepping. Kinship and ritual bound the ruling class into one web.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '分封制和宗法制使西周的统治延伸到很远的地方，诸侯在各地开发土地，传播周的文化，华夏的认同不断扩大。但诸侯有自己的土地、人民和军队，几代之后与王室的血缘越来越远，分封也埋下了分裂的隐患。',
          en: 'Enfeoffment and the lineage system carried Zhou rule far afield; the lords opened up land and spread Zhou culture, and the sense of being Huaxia widened. But the lords had their own land, people and armies, and a few generations on their kinship with the king grew thin: enfeoffment also sowed the seeds of division.',
        },
      },
      {
        year: -771,
        text: {
          zh: '西周后期，周厉王独占山林川泽之利，又禁止人们议论，公元前841年爆发[[ep-guoren|国人暴动]]。公元前771年，犬戎攻破镐京，西周灭亡，次年[[pingwang|周平王迁都洛邑]]。王室从此衰微，诸侯还会听天子的话吗？',
          en: 'In late Western Zhou, King Li seized the yield of forests and waters and forbade people to criticise him; in 841 BCE [[ep-guoren|the people of the capital rose]] against him. In 771 BCE the Quanrong sacked Hao and Western Zhou fell; the next year [[pingwang|King Ping moved the capital to Luoyi]]. With the royal house in decline, would the lords still obey the Son of Heaven?',
        },
      },
    ],
    events: ['muye', 'ep-zhougong', 'fenfeng', 'ep-guoren', 'pingwang'],
    people: [
      { name: { zh: '周武王', en: 'King Wu of Zhou' }, role: { zh: '牧野之战灭商，建立西周', en: 'Overthrew Shang at Muye and founded Western Zhou' }, person: 'zhouwuwang' },
      { name: { zh: '商纣王', en: 'King Zhou of Shang' }, role: { zh: '商朝最后一个王，牧野战败后自焚', en: 'Last king of Shang, who burned himself after Muye' }, person: 'dixin' },
      { name: { zh: '周公', en: 'Duke of Zhou' }, role: { zh: '辅佐成王，东征平叛，制礼作乐', en: 'Regent for King Cheng; crushed the revolt, made the rites and music' }, person: 'zhougong' },
      { name: { zh: '周厉王', en: 'King Li of Zhou' }, role: { zh: '因暴政被国人驱逐', en: 'Driven out by his people for his tyranny' }, person: 'zhouliwang' },
      { name: { zh: '周平王', en: 'King Ping of Zhou' }, role: { zh: '迁都洛邑，东周开始', en: 'Moved the capital to Luoyi, beginning Eastern Zhou' }, person: 'zhoupingwang' },
    ],
    terms: [
      { term: { zh: '分封制', en: 'Enfeoffment' }, def: { zh: '西周把土地和人民分封给王族、功臣等，建立诸侯国以拱卫王室的制度。', en: 'The Western Zhou system of granting land and people to kin and allies as lords to guard the royal house.' } },
      { term: { zh: '宗法制', en: 'Lineage system' }, def: { zh: '按血缘亲疏确定继承和等级的制度，核心是嫡长子继承。', en: 'Succession and rank fixed by closeness of kinship, centred on the eldest son of the principal wife.' } },
      { term: { zh: '礼乐制度', en: 'Rites and music' }, def: { zh: '规定各等级在礼仪和音乐上的区别、不许僭越的制度，用来维护等级秩序。', en: 'Rules setting each rank’s ceremonies and music, forbidding any to overstep, to keep the order of rank.' } },
    ],
    sources: [
      {
        quote: { zh: '溥天之下，莫非王土；率土之滨，莫非王臣。', en: 'Under all of heaven there is no land that is not the king’s; to the edges of the land there is no one who is not the king’s subject.' },
        cite: { zh: '《诗经·小雅·北山》', en: 'Book of Songs, Lesser Odes, “North Mountain”' },
        gloss: { zh: '在周人观念中，天下土地人民都属于周王，所以周王才能把它们分封给诸侯。', en: 'In Zhou thinking all land and people belonged to the king, which is why he could grant them to the lords.' },
      },
      {
        quote: { zh: '防民之口，甚于防川。', en: 'Stopping the mouths of the people is worse than damming a river.' },
        cite: { zh: '《国语·周语上》', en: 'Discourses of the States, Zhou I' },
        gloss: { zh: '大臣劝周厉王不要禁止百姓议论，厉王不听，三年后就被国人赶走，正如堵住的河水终会决口。', en: 'A minister warned King Li not to silence the people; he would not listen, and three years later he was driven out, like a dammed river bursting.' },
      },
    ],
    causes: ['shang-culture'],
    leads: ['chunqiu-hegemony'],
    textbook: [{ book: 'g7a', unit: 2 }, { book: 'hs1', unit: 1 }],
    themes: ['unity', 'society'],
    checks: [
      {
        q: { zh: '西周实行分封制的主要目的是：', en: 'The main purpose of Western Zhou enfeoffment was:' },
        options: [
          { zh: '让诸侯各自独立建国，不再听命周王', en: 'To let the lords found countries free of the king' },
          { zh: '巩固周王对广大地区的统治', en: 'To secure the king’s rule over a wide land' },
          { zh: '废除王位世袭', en: 'To end hereditary kingship' },
          { zh: '发展与周边各族的贸易往来', en: 'To develop trade with the surrounding peoples' },
        ],
        answer: 1,
        why: { zh: '周无法从镐京直接控制远方，就分派亲族和功臣去镇守各地，拱卫王室。', en: 'Zhou could not rule distant lands directly from Hao, so it sent kin and allies to hold them for the king.' },
      },
      {
        q: { zh: '宗法制的核心是：', en: 'The heart of the lineage system was:' },
        options: [
          { zh: '嫡长子继承', en: 'Succession by the principal wife’s eldest son' },
          { zh: '选贤任能', en: 'Choosing the worthiest and ablest as heir' },
          { zh: '按军功授爵', en: 'Noble ranks granted for merit in war' },
          { zh: '科举考试', en: 'Selection by civil examinations' },
        ],
        answer: 0,
        why: { zh: '宗法制按血缘确定继承，嫡长子继承最重要；按军功授爵是商鞅变法的内容，科举出现在隋朝。', en: 'Kinship fixed succession through the eldest son; merit ranks came with Shang Yang, examinations with the Sui.' },
      },
      {
        q: { zh: '分封制后来为什么会导致王室衰落？', en: 'Why did enfeoffment in the end weaken the royal house?' },
        options: [
          { zh: '受封的诸侯都是与周无关的外族人', en: 'The lords enfeoffed were all outsiders unrelated to Zhou' },
          { zh: '诸侯拥有土地和军队，血缘关系又日益疏远', en: 'The lords had land and armies, and kinship grew thin' },
          { zh: '周王不允许诸侯拥有军队，诸侯无力拱卫王室', en: 'The king forbade the lords armies, so they could not defend him' },
          { zh: '分封制只实行了一年', en: 'Enfeoffment lasted only a year' },
        ],
        answer: 1,
        why: { zh: '诸侯实力增长、亲情变淡，王室一旦衰弱，诸侯就不再听命，春秋争霸由此开始。', en: 'As the lords grew stronger and kinship weaker, a weakened court lost their obedience, and the contest for hegemony began.' },
      },
    ],
  },

  // ---------------------------------------------------------------- 春秋
  {
    id: 'chunqiu-hegemony',
    era: 'chunqiu',
    title: { zh: '春秋争霸', en: 'The contest of the hegemons' },
    span: [-770, -476],
    question: {
      zh: '周王室衰微以后，诸侯为什么要争当“霸主”？争霸带来了怎样的变化？',
      en: 'Once the Zhou court declined, why did the lords compete to be hegemon? What changes did the contest bring?',
    },
    answer: {
      zh: '东迁后周天子无力号令天下，强大的诸侯打着“尊王攘夷”的旗号，用武力和会盟让别国服从，争当霸主。争霸使小国被兼并，地区逐渐走向统一；楚、秦、吴、越等原被视为“蛮夷”的国家融入华夏，促进了民族交融。',
      en: 'After the move east the Son of Heaven could no longer command; strong lords, under the banner of “honour the king, repel the barbarians”, used war and covenants to make others obey and become hegemon. The contest swallowed small states and drew regions together, and states once seen as “barbarian”, Chu, Qin, Wu and Yue, joined the Huaxia world, mingling peoples.',
    },
    maps: [
      { year: -651, label: { zh: '前651年 · 葵丘会盟', en: '651 BCE · Kuiqiu covenant' } },
      { year: -494, label: { zh: '前494年 · 吴越争霸', en: '494 BCE · Wu and Yue' } },
    ],
    at: [115, 33.5, 38],
    background: [
      {
        year: -770,
        text: {
          zh: '公元前770年[[pingwang|周平王东迁洛邑]]，东周开始，前期称为春秋。王室直接控制的土地越来越小，要依靠诸侯保护，诸侯也不再按时朝贡。周天子名义上仍是天下共主，实际上已无力号令诸侯。',
          en: 'In 770 BCE [[pingwang|King Ping moved the capital east to Luoyi]], beginning the Eastern Zhou, whose first part is the Spring and Autumn period. The king’s own lands kept shrinking; he depended on the lords for protection, and they stopped sending tribute on time. The Son of Heaven was still lord of all in name, but could no longer command.',
        },
      },
      {
        text: {
          zh: '诸侯国大小强弱不一，大国开垦荒地、发展经济，不断吞并小国。同时，周边的戎、狄等部族常常袭扰中原诸侯。谁能召集各国、抵御外敌，谁就能成为诸侯之长，即“霸主”。',
          en: 'The states varied in size and strength; the big ones opened new land, grew rich and kept swallowing the small. Meanwhile the Rong and Di peoples raided the lords of the Central Plain. Whoever could gather the states and fend off enemies would be first among the lords: the hegemon.',
        },
      },
    ],
    course: [
      {
        year: -651,
        text: {
          zh: '齐国最先强大。齐桓公任用管仲改革，发展农业、渔盐和商业，国力大增。齐以“尊王攘夷”为号召，帮助燕国抵御山戎，救援受狄人进攻的邢、卫两国。公元前651年，齐桓公在[[kuiqiu|葵丘会盟]]诸侯，成为春秋时期第一个霸主。',
          en: 'Qi rose first. Duke Huan of Qi had Guan Zhong reform the state, building up farming, fish, salt and trade until Qi was strong. Under the banner “honour the king, repel the barbarians” Qi helped Yan against the Shan Rong and rescued Xing and Wey from the Di. In 651 BCE Duke Huan held [[kuiqiu|the covenant at Kuiqiu]] and became the first hegemon of the age.',
        },
      },
      {
        year: -632,
        text: {
          zh: '齐国衰落后，晋文公在[[chengpu|城濮之战]]中“退避三舍”（主动后撤九十里），以退为进大败楚军，成为新的霸主。西方的[[ep-qinmu|秦穆公]]兼并众多戎人部落，称霸西戎。南方的楚庄王陈兵周境，打听象征天子权力的九鼎有多重（“问鼎”），又在[[ep-chuzhuang|邲之战]]中打败晋军，称霸中原。',
          en: 'As Qi faded, Duke Wen of Jin “withdrew three days’ march” before Chu at [[chengpu|Chengpu]], then turned and crushed it to become the new hegemon. In the west [[ep-qinmu|Duke Mu of Qin]] absorbed many Rong peoples and dominated the western Rong. In the south King Zhuang of Chu paraded troops on the Zhou border and asked how heavy the Nine Cauldrons, symbols of royal power, were (“asking about the cauldrons”), and then beat Jin at [[ep-chuzhuang|Bi]] to dominate the Central Plain.',
        },
      },
      {
        year: -494,
        text: {
          zh: '春秋后期，长江下游的吴、越兴起。公元前494年吴王夫差打败越国，越王[[goujian|勾践卧薪尝胆]]（睡柴草、尝苦胆，提醒自己不忘亡国之耻），发愤图强，经过多年积蓄，终于在公元前473年灭掉吴国，随后北上会盟，也成为霸主。',
          en: 'Late in the period Wu and Yue rose on the lower Yangtze. In 494 BCE King Fuchai of Wu defeated Yue; King [[goujian|Goujian of Yue slept on brushwood and tasted gall]] to keep his resolve, built up his strength for years, destroyed Wu in 473 BCE and went north to hold covenants as a hegemon too.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '争霸战争给百姓带来苦难，但大国兼并小国，使一个个地区逐渐统一起来。楚、秦、吴、越本来被中原视为“蛮夷”，在争霸中与中原频繁交往，接受华夏文化；许多戎狄部族也融入华夏，民族交融不断加深。',
          en: 'The wars brought suffering, but as great states swallowed small ones, region after region was drawn together. Chu, Qin, Wu and Yue, once looked on as “barbarians”, dealt constantly with the Central Plain and took up Huaxia culture; many Rong and Di peoples merged into the Huaxia too, deepening the mingling of peoples.',
        },
      },
      {
        text: {
          zh: '到春秋末年，诸侯国已从上百个减少到几十个。不少国家内部，卿大夫的势力超过了国君，铁农具也开始出现。社会正在发生深刻的变化：在更加激烈的兼并中，各国要怎样才能生存和强大？',
          en: 'By the end of the period the states had fallen from over a hundred to a few dozen. Within many of them, great nobles had grown stronger than their rulers, and iron tools were appearing. Society was changing deeply: in ever fiercer conquest, how could a state survive and grow strong?',
        },
      },
    ],
    events: ['pingwang', 'kuiqiu', 'chengpu', 'ep-qinmu', 'ep-chuzhuang', 'goujian'],
    people: [
      { name: { zh: '齐桓公', en: 'Duke Huan of Qi' }, role: { zh: '春秋第一个霸主', en: 'First hegemon of the Spring and Autumn period' }, person: 'qihuangong' },
      { name: { zh: '管仲', en: 'Guan Zhong' }, role: { zh: '齐国国相，主持改革', en: 'Chancellor of Qi who led its reforms' }, person: 'guanzhong' },
      { name: { zh: '晋文公', en: 'Duke Wen of Jin' }, role: { zh: '城濮之战败楚，成为霸主', en: 'Defeated Chu at Chengpu and became hegemon' }, person: 'chonger' },
      { name: { zh: '楚庄王', en: 'King Zhuang of Chu' }, role: { zh: '问鼎中原，邲之战败晋', en: 'Asked about the cauldrons; beat Jin at Bi' }, person: 'chuzhuangwang' },
      { name: { zh: '勾践', en: 'Goujian' }, role: { zh: '越王，卧薪尝胆，灭吴称霸', en: 'King of Yue who slept on brushwood and tasted gall, destroyed Wu and became hegemon' }, person: 'goujian' },
    ],
    terms: [
      { term: { zh: '霸主', en: 'Hegemon' }, def: { zh: '春秋时期凭实力召集诸侯会盟、号令诸侯的强国国君。', en: 'In the Spring and Autumn period, the ruler strong enough to call the lords to covenant and command them.' } },
      { term: { zh: '尊王攘夷', en: 'Honour the king, repel the barbarians' }, def: { zh: '尊奉周天子、抵御戎狄的口号，霸主借此号令诸侯。', en: 'The slogan of upholding the Zhou king and fending off the Rong and Di, which hegemons used to command the lords.' } },
      { term: { zh: '会盟', en: 'Covenant' }, def: { zh: '诸侯聚会结盟，霸主在会上确立自己的地位。', en: 'A gathering of lords to swear alliance, where a hegemon confirmed his standing.' } },
    ],
    sources: [
      {
        quote: { zh: '管仲相桓公，霸诸侯，一匡天下，民到于今受其赐。微管仲，吾其被发左衽矣。', en: 'Guan Zhong served Duke Huan as chancellor, made him leader of the lords and set the whole world right; the people still enjoy his gifts today. But for Guan Zhong we would be wearing our hair loose and our robes fastened on the left.' },
        cite: { zh: '《论语·宪问》', en: 'Analects, Xian Wen' },
        gloss: { zh: '孔子称赞管仲帮助齐桓公抵御戎狄，保住了中原的华夏文化，这就是“攘夷”的意义。', en: 'Confucius praised Guan Zhong for helping Duke Huan hold off the Rong and Di and preserve Huaxia ways: the point of “repelling the barbarians”.' },
      },
      {
        quote: { zh: '楚子问鼎之大小轻重焉。对曰：“在德不在鼎。”', en: 'The lord of Chu asked how large and heavy the cauldrons were. The reply: “It lies in virtue, not in the cauldrons.”' },
        cite: { zh: '《左传·宣公三年》', en: 'Zuo Tradition, 3rd year of Duke Xuan' },
        gloss: { zh: '九鼎象征天子的权力，楚庄王问鼎，表明强大的诸侯已不把周王放在眼里。', en: 'The Nine Cauldrons stood for royal power; by asking about them King Zhuang showed that strong lords no longer respected the Zhou king.' },
      },
    ],
    causes: ['wzhou-fengjian'],
    leads: ['zhanguo-change'],
    textbook: [{ book: 'g7a', unit: 2 }, { book: 'hs1', unit: 1 }],
    themes: ['frontier', 'change'],
    checks: [
      {
        q: { zh: '齐桓公提出“尊王攘夷”，主要是为了：', en: 'Duke Huan proclaimed “honour the king, repel the barbarians” mainly to:' },
        options: [
          { zh: '真心恢复周天子号令天下的实际权力', en: 'To truly restore the Zhou king’s real power over the realm' },
          { zh: '借天子名义号令诸侯，争当霸主', en: 'Command the lords in the king’s name and become hegemon' },
          { zh: '把中原周边的戎狄全部消灭', en: 'To wipe out every Rong and Di people around the Plain' },
          { zh: '推翻周王室', en: 'Overthrow the Zhou' },
        ],
        answer: 1,
        why: { zh: '“尊王”只是旗号，周王并没有因此重新强大；霸主借这个名义使诸侯服从。', en: '“Honour the king” was a banner; the king grew no stronger, but the hegemon used his name to win obedience.' },
      },
      {
        q: { zh: '春秋争霸对民族关系的积极影响是：', en: 'A positive effect of the contest for hegemony on relations between peoples was:' },
        options: [
          { zh: '华夏与戎狄等各族从此完全隔绝', en: 'Huaxia and the Rong and Di were cut off from each other' },
          { zh: '各诸侯国交往频繁，促进了民族交融', en: 'Close contact among the states furthered the mingling of peoples' },
          { zh: '周王室借助各国霸主的力量重新统一了天下', en: 'The Zhou court reunited the realm with the help of the hegemon states' },
          { zh: '诸侯国数量增加', en: 'The number of states rose' },
        ],
        answer: 1,
        why: { zh: '争霸中各国频繁交往，原被视为“蛮夷”的国家和部族融入华夏；诸侯国的数量其实是减少了。', en: 'Constant dealings drew “barbarian” states and peoples into the Huaxia world; the number of states actually fell.' },
      },
      {
        q: { zh: '楚庄王“问鼎”反映了当时怎样的局面？', en: 'What does King Zhuang’s “asking about the cauldrons” reveal?' },
        options: [
          { zh: '周王室衰微，强大诸侯野心膨胀', en: 'Royal authority had faded and strong lords grew ambitious' },
          { zh: '楚国想学习铸造青铜器', en: 'Chu wanted to learn how to cast great bronze vessels' },
          { zh: '周王把九鼎送给了楚国', en: 'The king gave Chu the cauldrons' },
          { zh: '楚国是周王室最忠诚、最恭顺的诸侯', en: 'Chu was the most loyal and obedient of the Zhou king’s lords' },
        ],
        answer: 0,
        why: { zh: '九鼎是天子权力的象征，打听它的轻重，暗含取而代之的意思。', en: 'The cauldrons symbolised royal power; asking their weight hinted at taking it.' },
      },
    ],
  },

  // ---------------------------------------------------------------- 战国变革
  {
    id: 'zhanguo-change',
    era: 'zhanguo',
    title: { zh: '战国的社会变革', en: 'Change in the Warring States' },
    span: [-475, -355],
    question: {
      zh: '战国时期各国为什么纷纷变法？铁农具和牛耕与这场变革有什么关系？',
      en: 'Why did the Warring States one after another reform themselves? What did iron tools and the ox-drawn plough have to do with it?',
    },
    answer: {
      zh: '铁农具和牛耕提高了生产力，个体农户能独立耕种，井田制瓦解，新兴势力要求改变旧制度；兼并战争日益激烈，各国必须富国强兵。于是魏、楚、秦、韩等国先后变法，打破贵族世袭特权，奖励耕战，按功劳和才能用人，变法越彻底的国家越强大。',
      en: 'Iron tools and ox ploughs raised output, single households could farm alone, the well-field system broke down and new forces demanded change; meanwhile ever fiercer wars forced every state to grow rich and strong. So Wei, Chu, Qin and Han reformed in turn, breaking the nobles’ hereditary privileges, rewarding farming and fighting and employing men by merit; the more thorough the reform, the stronger the state.',
    },
    maps: [
      { year: -403, label: { zh: '前403年 · 三家分晋', en: '403 BCE · Jin partitioned' } },
      { year: -356, label: { zh: '前356年 · 商鞅变法', en: '356 BCE · Shang Yang’s reforms' } },
    ],
    at: [113, 34.5, 36],
    background: [
      {
        year: -500,
        text: {
          zh: '春秋时期出现了[[tieli|铁农具和牛耕]]，到战国时期逐渐推广。铁犁比石器、木器坚固锋利，牛拉犁比人力省力得多，荒地被大量开垦，一家一户就能耕种自己的土地。私田越来越多，原来集体耕作的井田制逐渐瓦解。',
          en: '[[tieli|Iron tools and the ox-drawn plough]] appeared in the Spring and Autumn period and spread in the Warring States. Iron ploughs were harder and sharper than stone or wood, oxen did far more than human hands, much waste land was opened, and a single family could farm its own fields. Private fields multiplied and the old collective well-field system broke down.',
        },
      },
      {
        year: -403,
        text: {
          zh: '经济变化动摇了旧贵族的统治。在晋国，韩、赵、魏三家卿大夫瓜分了晋国，公元前403年被周天子承认为诸侯，即[[sanjia|三家分晋]]；在齐国，大夫田氏取代了国君，[[m-zhanguo--386|田氏代齐]]。齐、楚、燕、韩、赵、魏、秦七个大国并立，史称“战国七雄”。',
          en: 'Economic change shook the old nobility. In Jin the Han, Zhao and Wei families carved up the state and in 403 BCE were recognised as lords by the Zhou king: [[sanjia|the partition of Jin]]. In Qi the Tian family displaced the ruling house: [[m-zhanguo--386|the Tian take Qi]]. Seven great states now stood side by side, Qi, Chu, Yan, Han, Zhao, Wei and Qin: the “Seven Warring States”.',
        },
      },
    ],
    course: [
      {
        year: -422,
        text: {
          zh: '七国之间的兼并战争比春秋时更加激烈，谁不改革就可能被消灭。魏国最先行动：魏文侯任用[[ep-likui|李悝变法]]，取消贵族世代享有的俸禄，按功劳和才能选用官吏，鼓励农民尽力耕作，由国家平抑粮价。魏国因此成为战国初期最强的国家。',
          en: 'The wars among the seven were fiercer than any before, and a state that did not change might be destroyed. Wei moved first: Marquis Wen had [[ep-likui|Li Kui reform the state]], ending nobles’ hereditary stipends, choosing officials for merit and ability, urging farmers to work the land to the full and having the state steady grain prices. Wei became the strongest state of the early Warring States.',
        },
      },
      {
        year: -382,
        text: {
          zh: '楚悼王任用[[l-zhanguo-1|吴起变法]]，裁减多余的官员，削减疏远贵族的特权，把节省下来的财力用于供养军队，楚国一度强盛。但楚悼王一死，吴起就被旧贵族杀害，变法半途而废。韩国的[[l-zhanguo-3|申不害]]则帮助韩昭侯整顿吏治、加强君主对官吏的控制。',
          en: 'King Dao of Chu had [[l-zhanguo-1|Wu Qi reform Chu]]: needless officials were cut, distant nobles lost their privileges, and the savings went to the army, and Chu grew strong for a time. But when King Dao died the old nobles killed Wu Qi and the reform was left half done. In Han, [[l-zhanguo-3|Shen Buhai]] helped Marquis Zhao bring officials under the ruler’s firm control.',
        },
      },
      {
        year: -356,
        text: {
          zh: '最彻底的是秦国。公元前356年起，秦孝公任用[[shangyang|商鞅变法]]，废除井田、奖励耕战、按军功授爵、普遍设县，秦国从西方的落后国家一跃成为七国中最强的国家。',
          en: 'The most thorough was Qin. From 356 BCE Duke Xiao had [[shangyang|Shang Yang reform Qin]]: the well fields were abolished, farming and fighting rewarded, ranks given for merit in war and counties set up everywhere, and Qin leapt from backward western state to the strongest of the seven.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '各国变法打破了贵族凭血缘世代掌权的旧制度，官吏由国君任免，按功劳和才能选拔；国家直接管理一家一户的农民，向他们征收赋税、征发兵役。以分封和宗法为基础的旧秩序瓦解，一种新的国家形态出现了。',
          en: 'The reforms broke the old order in which nobles ruled by birth: officials were appointed and dismissed by the ruler and chosen for merit and ability, and the state governed farming households directly, taxing them and calling them to arms. The old order of enfeoffment and lineage gave way to a new kind of state.',
        },
      },
      {
        text: {
          zh: '变法是否彻底，决定了各国的强弱，也决定了最后谁能统一天下。同时，剧烈的社会变革需要新的答案：怎样治国？怎样做人？思想家们纷纷提出自己的主张，百家争鸣由此兴起。',
          en: 'How thorough a state’s reform was decided its strength, and in the end who would unite the realm. And such upheaval called for new answers: how to govern, how to live? Thinkers put forward their own answers, and the Hundred Schools of Thought arose.',
        },
      },
    ],
    events: ['tieli', 'sanjia', 'm-zhanguo--386', 'ep-likui', 'l-zhanguo-1', 'l-zhanguo-3', 'shangyang'],
    people: [
      { name: { zh: '李悝', en: 'Li Kui' }, role: { zh: '在魏国主持变法', en: 'Led the reforms in Wei' }, person: 'likui' },
      { name: { zh: '魏文侯', en: 'Marquis Wen of Wei' }, role: { zh: '魏国国君，任用李悝变法', en: 'Ruler of Wei who employed Li Kui' }, person: 'weiwenhou' },
      { name: { zh: '吴起', en: 'Wu Qi' }, role: { zh: '在楚国主持变法，后被旧贵族杀害', en: 'Led reforms in Chu; killed by the old nobles' }, person: 'wuqi' },
      { name: { zh: '商鞅', en: 'Shang Yang' }, role: { zh: '在秦国主持变法', en: 'Led the reforms in Qin' }, person: 'shangyang' },
    ],
    terms: [
      { term: { zh: '铁犁牛耕', en: 'Iron plough and ox' }, def: { zh: '用铁制犁铧、以牛牵引的耕作方式，春秋出现，战国推广。', en: 'Ploughing with iron shares drawn by oxen; it appeared in the Spring and Autumn period and spread in the Warring States.' } },
      { term: { zh: '井田制', en: 'Well-field system' }, def: { zh: '西周以来土地归国家所有、分配给农民集体耕种的土地制度，战国时期瓦解。', en: 'The land system since the Western Zhou in which the state owned the land and farmers worked it in common; it broke down in the Warring States.' } },
      { term: { zh: '战国七雄', en: 'Seven Warring States' }, def: { zh: '战国时期的齐、楚、燕、韩、赵、魏、秦七个大国。', en: 'Qi, Chu, Yan, Han, Zhao, Wei and Qin, the seven great states of the period.' } },
    ],
    sources: [
      {
        quote: { zh: '明法审令，捐不急之官，废公族疏远者，以抚养战斗之士。', en: 'He made the laws clear and the orders exact, cut needless offices, removed the distant branches of the ruling clan, and used the savings to support fighting men.' },
        cite: { zh: '《史记·孙子吴起列传》', en: 'Records of the Grand Historian, Biographies of Sunzi and Wu Qi' },
        gloss: { zh: '吴起变法的要点：把养活旧贵族的财力转用于军队，这正触犯了旧贵族的利益，所以他后来被杀。', en: 'The core of Wu Qi’s reform: money that fed the old nobles went to the army, which is exactly why they later killed him.' },
      },
      {
        quote: { zh: '行之十年，秦民大说，道不拾遗，山无盗贼，家给人足。', en: 'After ten years of the new laws the people of Qin were greatly pleased; no one picked up what was dropped on the road, there were no bandits in the hills, and every household had enough.' },
        cite: { zh: '《史记·商君列传》', en: 'Records of the Grand Historian, Biography of Lord Shang' },
        gloss: { zh: '司马迁记下了商鞅变法十年后的效果，说明彻底的变法让秦国富强起来。', en: 'Sima Qian records Qin ten years on: thorough reform had made it rich and strong.' },
      },
    ],
    causes: ['chunqiu-hegemony'],
    leads: ['qin-unify', 'hundred-schools'],
    textbook: [{ book: 'g7a', unit: 2 }, { book: 'hs1', unit: 1 }],
    themes: ['change', 'society'],
    checks: [
      {
        q: { zh: '铁农具和牛耕的推广，最直接的影响是：', en: 'The most direct effect of spreading iron tools and ox ploughs was:' },
        options: [
          { zh: '提高了生产力，个体农户可以独立耕种', en: 'Output rose and single households could farm alone' },
          { zh: '周王室重新强大，恢复了对诸侯的控制', en: 'The Zhou court regained strength and control of the lords' },
          { zh: '井田制和分封制更加稳固', en: 'Well fields and enfeoffment grew firmer' },
          { zh: '人们不再需要耕种', en: 'People no longer needed to farm' },
        ],
        answer: 0,
        why: { zh: '工具进步首先提高了生产力，一家一户能耕种土地，进而推动井田制瓦解；它削弱而不是巩固了旧制度。', en: 'Better tools first raised output and let families farm alone, which then broke the well fields; they weakened the old order rather than strengthening it.' },
      },
      {
        q: { zh: '战国时期各国变法的共同目的是：', en: 'The common aim of the Warring States reforms was:' },
        options: [
          { zh: '恢复西周的分封制和井田制', en: 'To restore Western Zhou enfeoffment and well fields' },
          { zh: '富国强兵，在兼并战争中生存和壮大', en: 'To grow rich and strong and survive the wars of conquest' },
          { zh: '扩大旧贵族的特权，维护世卿世禄', en: 'To widen the old nobles’ privileges and hereditary posts' },
          { zh: '废除国君', en: 'To abolish rulers' },
        ],
        answer: 1,
        why: { zh: '战争激烈，各国都想富国强兵，所以都削弱旧贵族特权、奖励耕战。', en: 'With war so fierce, every state sought wealth and strength, cutting noble privilege and rewarding farming and fighting.' },
      },
      {
        q: { zh: '吴起在楚国的变法失败了，商鞅在秦国的变法却坚持下来，这说明了什么？', en: 'Wu Qi’s reform in Chu failed, while Shang Yang’s in Qin was kept up. What does this suggest?' },
        options: [
          { zh: '变法成败与国君是否支持没有关系', en: 'Whether the ruler backed reform made no difference' },
          { zh: '变法能否坚持到底，决定了国家强弱', en: 'Whether reform is carried through decides a state’s strength' },
          { zh: '楚国比秦国更强大', en: 'Chu was stronger than Qin' },
          { zh: '旧贵族普遍支持变法，变法容易成功', en: 'The old nobles generally backed reform, so it came easily' },
        ],
        answer: 1,
        why: { zh: '吴起因楚悼王去世、旧贵族反扑而失败；秦国坚持推行新法，国力最终超过各国。', en: 'Wu Qi fell when his king died and the nobles struck back; Qin kept the new laws and outgrew every rival.' },
      },
    ],
  },

  // ---------------------------------------------------------------- 百家争鸣
  {
    id: 'hundred-schools',
    era: 'zhanguo',
    title: { zh: '百家争鸣', en: 'The Hundred Schools of Thought' },
    span: [-551, -233],
    question: {
      zh: '为什么在春秋战国这个动荡的时代，思想反而空前活跃？各家各派想要回答的是什么问题？',
      en: 'Why, in the turmoil of the Spring and Autumn and Warring States periods, did thought flourish as never before? What questions were the schools trying to answer?',
    },
    answer: {
      zh: '旧秩序崩溃，各国急需治国良策，竞相招揽人才；私学兴起，学问不再被贵族垄断，“士”阶层活跃起来。面对“天下怎样才能安定”这个共同问题，儒家主张仁和德治，道家主张无为，墨家主张兼爱非攻，法家主张以法治国，相互辩论，形成百家争鸣。',
      en: 'The old order was collapsing; states needed ways to govern and competed for talent; private schools spread learning beyond the nobility, and the shi, men of learning, came into their own. On the shared question of how to bring order to the world, Confucians urged benevolence and rule by virtue, Daoists non-action, Mohists universal love and no aggression, Legalists rule by law; their debates made the Hundred Schools.',
    },
    maps: [
      { year: -500, label: { zh: '前500年 · 春秋晚期', en: '500 BCE · late Spring and Autumn' } },
      { year: -319, label: { zh: '前319年 · 稷下学宫兴盛', en: '319 BCE · the Jixia Academy at its height' } },
    ],
    at: [115, 35, 28],
    background: [
      {
        year: -500,
        text: {
          zh: '春秋战国时，分封和宗法的旧秩序逐渐崩溃，周礼不再被遵守，战争频繁。各国君主急需富国强兵、安定天下的办法，不问出身地招揽有才能的人。原来学问由贵族垄断，“学在官府”，这时私人开始办学，平民也有了读书的机会。',
          en: 'In these centuries the old order of enfeoffment and lineage was collapsing, the Zhou rites were ignored and wars were constant. Rulers urgently needed ways to grow strong and settle the world, and sought able men whatever their birth. Learning, once kept by the nobles in official hands, now passed to private teachers, and commoners too could study.',
        },
      },
      {
        text: {
          zh: '于是出现了一批以知识为生的“士”。他们来自不同阶层，对社会变化有不同的看法，奔走于各国之间宣传自己的主张，形成了许多学派，彼此辩论。这就是百家争鸣。',
          en: 'So there arose the shi, men who lived by their learning. Coming from different walks of life and seeing the changes differently, they travelled from state to state urging their ideas, formed many schools and argued with one another: the Hundred Schools of Thought.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '春秋晚期，[[ep-laozi|老子]]创立道家，认为事物都有对立面，并会相互转化，主张统治者“无为”，不要过多干预百姓。[[confucius|孔子]]创立儒家，主张“仁”，即爱人，希望统治者以德治国；他兴办私学，提出“有教无类”（不论贵贱都可以来学）、“因材施教”（按学生的特点来教），弟子把他的言行编成《论语》。',
          en: 'In the late Spring and Autumn period [[ep-laozi|Laozi]] founded Daoism: everything has its opposite and opposites turn into one another, so rulers should practise “non-action” and leave the people be. [[confucius|Confucius]] founded Confucianism: he taught ren, benevolence, which is loving others, and wanted rulers to govern by virtue. He opened a private school, taught “all without distinction”, taking students of any birth, and “each according to his gifts”, suiting the teaching to the student, and his disciples gathered his words as the Analects.',
        },
      },
      {
        year: -319,
        text: {
          zh: '战国初期，[[ep-mozi|墨子]]创立墨家，主张“兼爱”“非攻”，反对掠夺战争，要求任用贤能不论贵贱。到了战国中期，[[baijia|百家争鸣]]进入高潮：孟子主张“仁政”和“民贵君轻”，庄子追求精神自由，稍后的荀子认为人要靠学习和礼法来改造。齐国的[[l-zhanguo-8|稷下学宫]]聚集了各派学者，自由讲学辩论。',
          en: 'Early in the Warring States [[ep-mozi|Mozi]] founded Mohism: universal love, no wars of aggression, and the worthy employed whatever their birth. By the middle of the period [[baijia|the Hundred Schools]] were at their height: Mencius urged “benevolent government” and held the people above the ruler, Zhuangzi sought freedom of the spirit, and, a little later, Xunzi taught that people must be shaped by learning, rites and law. At Qi’s [[l-zhanguo-8|Jixia Academy]] scholars of every school gathered to teach and debate freely.',
        },
      },
      {
        year: -233,
        text: {
          zh: '战国末年，韩非集法家思想之大成，主张以法治国，加强君主集权，用严刑峻法和赏罚治理国家。秦王嬴政读了他的文章十分赞赏。公元前233年[[l-zhanguo-27|韩非出使秦国]]，不久死在秦国，但他的主张被秦采用。',
          en: 'At the end of the Warring States, Han Fei brought Legalist thought together: govern by law, concentrate power in the ruler, rule by strict punishments and rewards. King Zheng of Qin admired his writings greatly. In 233 BCE [[l-zhanguo-27|Han Fei came to Qin as an envoy]] and soon died there, but Qin put his ideas into practice.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '各家的主张适应了不同的需要。法家思想适合兼并战争和建立统一国家的需要，成为秦统一和治国的指导思想；儒家思想后来在汉代受到尊崇，成为两千多年来的正统思想；道家思想也深刻影响了后世的哲学和文学。',
          en: 'Each school met different needs. Legalism suited wars of conquest and building a unified state, and guided Qin as it united and ruled the realm; Confucianism was later honoured by the Han and became the orthodox thought of the next two thousand years; Daoism deeply shaped later philosophy and literature.',
        },
      },
      {
        text: {
          zh: '百家争鸣是我国思想文化史上第一个繁荣时期，推动了当时社会的进步和学术文化的发展。各派在辩论中相互吸收、相互影响，奠定了中华传统思想文化的基础。“仁者爱人”“民为贵”“有教无类”等思想，至今仍在影响着我们。',
          en: 'The Hundred Schools were the first great flowering of Chinese thought, and they pushed forward both society and learning in their day. Debating, the schools borrowed from and shaped one another, laying the foundations of China’s traditional thought and culture. Ideas such as “the benevolent love others”, “the people matter most” and “teaching all without distinction” still shape us today.',
        },
      },
    ],
    events: ['ep-laozi', 'confucius', 'ep-mozi', 'baijia', 'l-zhanguo-8', 'l-zhanguo-27'],
    people: [
      { name: { zh: '老子', en: 'Laozi' }, role: { zh: '道家学派创始人', en: 'Founder of Daoism' }, person: 'laozi' },
      { name: { zh: '孔子', en: 'Confucius' }, role: { zh: '儒家学派创始人，兴办私学', en: 'Founder of Confucianism, who opened a private school' }, person: 'kongzi' },
      { name: { zh: '墨子', en: 'Mozi' }, role: { zh: '墨家学派创始人', en: 'Founder of Mohism' }, person: 'mozi' },
      { name: { zh: '孟子', en: 'Mencius' }, role: { zh: '儒家代表，主张仁政', en: 'Confucian who urged benevolent government' }, person: 'mengzi' },
      { name: { zh: '韩非', en: 'Han Fei' }, role: { zh: '法家思想集大成者', en: 'The thinker who brought Legalist thought together' }, person: 'hanfei' },
    ],
    terms: [
      { term: { zh: '百家争鸣', en: 'Hundred Schools of Thought' }, def: { zh: '春秋战国时期各学派著书立说、相互辩论的局面。', en: 'The Spring and Autumn and Warring States scene of many schools writing and debating with one another.' } },
      { term: { zh: '私学', en: 'Private school' }, def: { zh: '私人开办的学校。孔子兴办私学，打破了贵族对教育的垄断。', en: 'A school run privately. Confucius’s school broke the nobles’ monopoly of learning.' } },
      { term: { zh: '仁政', en: 'Benevolent government' }, def: { zh: '孟子提出的主张：统治者爱护百姓，减轻赋役刑罚，以赢得民心。', en: 'Mencius’s teaching: rulers should care for the people and lighten taxes, labour and punishment to win their hearts.' } },
      { term: { zh: '法家', en: 'Legalism' }, def: { zh: '主张以法治国、加强君主集权的学派，代表人物有商鞅、韩非。', en: 'The school of rule by law and a strong ruler; Shang Yang and Han Fei were its leading figures.' } },
    ],
    sources: [
      {
        quote: { zh: '樊迟问仁。子曰：“爱人。”', en: 'Fan Chi asked about benevolence. The Master said: “Love others.”' },
        cite: { zh: '《论语·颜渊》', en: 'Analects, Yan Yuan' },
        gloss: { zh: '孔子用两个字说明“仁”的核心：关爱他人。这是儒家希望用来安定天下的根本。', en: 'Confucius put the heart of ren in two words, caring for others: the root of the Confucian answer to disorder.' },
      },
      {
        quote: { zh: '民为贵，社稷次之，君为轻。', en: 'The people matter most, the altars of the state come next, and the ruler matters least.' },
        cite: { zh: '《孟子·尽心下》', en: 'Mencius, Jin Xin II' },
        gloss: { zh: '孟子认为百姓比国君更重要，统治者只有施行仁政、赢得民心，国家才能安定。', en: 'Mencius held the people above the ruler: only by benevolent government that won the people could a state be secure.' },
      },
    ],
    causes: ['zhanguo-change'],
    leads: ['qin-unify', 'han-wudi'],
    textbook: [{ book: 'g7a', unit: 2 }, { book: 'hs1', unit: 1 }],
    themes: ['culture'],
    checks: [
      {
        q: { zh: '春秋战国时期出现百家争鸣的原因不包括：', en: 'Which was NOT a reason the Hundred Schools arose?' },
        options: [
          { zh: '社会大变革，旧秩序崩溃', en: 'Great social change and the collapse of the old order' },
          { zh: '各国君主竞相招揽人才', en: 'Rulers competing for talent' },
          { zh: '私学兴起，士阶层活跃', en: 'Private schools and active shi' },
          { zh: '国家统一，朝廷规定思想统一', en: 'A unified state imposing one official doctrine' },
        ],
        answer: 3,
        why: { zh: '百家争鸣恰恰发生在分裂动荡、没有统一思想控制的时代；其余三项都是它兴起的原因。', en: 'The schools flourished exactly because the realm was divided with no single doctrine imposed; the other three are real causes.' },
      },
      {
        q: { zh: '最适应战国兼并战争和建立统一国家需要的是哪一家的主张？', en: 'Which school’s ideas best suited the wars of conquest and the building of a unified state?' },
        options: [
          { zh: '道家的“无为”', en: 'Daoist “non-action”' },
          { zh: '墨家的“兼爱”“非攻”', en: 'Mohist “universal love” and “no aggression”' },
          { zh: '法家的以法治国、君主集权', en: 'Legalist rule by law and a strong ruler' },
          { zh: '儒家的“仁政”“德治”', en: 'Confucian “benevolence” and “rule by virtue”' },
        ],
        answer: 2,
        why: { zh: '法家主张以法治国、奖励耕战、集中君权，被秦采用并帮助它统一六国。', en: 'Legalism, with law, rewards for farming and war and a strong ruler, was taken up by Qin and helped it unite the states.' },
      },
      {
        q: { zh: '孔子提出“有教无类”，它的意义在于：', en: 'Confucius taught “all without distinction”. Its significance was that:' },
        options: [
          { zh: '规定只有贵族子弟才能进入官府学校读书', en: 'Only the sons of nobles could enter official schools and study' },
          { zh: '打破贵族垄断教育，扩大受教育范围', en: 'It broke the nobles’ hold on learning and opened it wider' },
          { zh: '所有人都必须到官府学校学习法令', en: 'Everyone had to study the laws at official schools' },
          { zh: '取消了一切学校', en: 'All schools were abolished' },
        ],
        answer: 1,
        why: { zh: '孔子收学生不分贵贱，平民也能求学，这正是士阶层壮大、百家争鸣出现的条件之一。', en: 'Confucius took students of any birth, so commoners could learn: one reason the shi grew and the Hundred Schools arose.' },
      },
    ],
  },
];
