import type { Episode } from '../types.ts';

/** 晚清 1840–1912 (八上 units 1–3, 纲要上 units 5–6). */
export const LATEQING: Episode[] = [
  // ------------------------------------------------------------------ 鸦片战争
  {
    id: 'opium-war',
    era: 'qing',
    title: { zh: '鸦片战争', en: 'The Opium War' },
    span: [1839, 1842],
    question: {
      zh: '一场因鸦片而起的战争，为什么被看作中国近代史的开端？',
      en: 'Why is a war that began over opium counted as the start of China’s modern history?',
    },
    answer: {
      zh: '英国为保住鸦片贸易发动战争，用坚船利炮打败了闭关自守的清朝。《南京条约》及其后的条约使中国的领土、关税和司法主权遭到破坏，中国从此开始沦为半殖民地半封建社会，历史进入了新的阶段。',
      en: 'Britain went to war to protect the opium trade, and its warships and guns defeated a Qing state that had closed itself off. The Treaty of Nanking and the treaties after it broke China’s sovereignty over territory, tariffs and justice; China began to become a semi-colonial, semi-feudal society, and its history entered a new stage.',
    },
    maps: [
      { year: 1839, label: { zh: '1839年 · 虎门销烟', en: '1839 · opium destroyed at Humen' } },
      { year: 1842, label: { zh: '1842年 · 《南京条约》', en: '1842 · Treaty of Nanking' } },
    ],
    at: [117, 27, 38],
    background: [
      {
        year: 1839,
        text: {
          zh: '清朝长期闭关，只许广州一口对外通商。中国的茶叶、丝绸大量出口，英国的工业品却卖不进来。为扭转贸易逆差，英国商人向中国大量走私鸦片。鸦片使白银大量外流，白银越来越贵，百姓手中的铜钱越来越不值钱（“银贵钱贱”），吸食者身体被摧残，军队战斗力下降，清朝的财政和社会都受到严重危害。',
          en: 'The Qing had long kept the country closed, allowing foreign trade only at Guangzhou. Chinese tea and silk sold abroad in great quantities while British manufactures found few buyers. To reverse the imbalance, British merchants smuggled opium into China on a vast scale. Silver drained out, copper cash lost value, users were ruined in body, soldiers grew unfit to fight, and both the treasury and society suffered.',
        },
      },
      {
        text: {
          zh: '1838年，道光帝派林则徐为钦差大臣，到广州查禁鸦片。林则徐收缴外国烟贩的鸦片，1839年6月在[[humen|虎门]]海滩当众销毁两百多万斤。虎门销烟显示了中国人民反抗外来侵略的决心，英国却以此为借口，决定用武力打开中国的大门。',
          en: 'In 1838 the Daoguang Emperor sent Lin Zexu to Guangzhou as imperial commissioner to stamp out opium. Lin seized the foreign dealers’ stocks and in June 1839 publicly destroyed over a thousand tonnes on the beach at [[humen|Humen]]. It showed the Chinese people’s resolve against foreign aggression; Britain took it as the pretext to force China open by arms.',
        },
      },
    ],
    course: [
      {
        year: 1840,
        text: {
          zh: '1840年6月，英国舰队到达广东海面，[[opium_war|鸦片战争]]爆发。英军北上攻陷定海，直抵天津大沽口。道光帝惊慌动摇，撤了林则徐的职，派人议和。英军转回广东，攻占虎门炮台，守将关天培战死。',
          en: 'In June 1840 a British fleet reached the coast of Guangdong and [[opium_war|the Opium War]] began. The British sailed north, took Dinghai and appeared off Dagu near Tianjin. The alarmed emperor dismissed Lin Zexu and sought talks. Back in Guangdong the British stormed the Humen forts, where the commander Guan Tianpei died fighting.',
        },
      },
      {
        year: 1841,
        text: {
          zh: '面对侵略，民众也起来抵抗。1841年5月，广州郊区的乡民在[[l-qing-27|三元里]]围攻英军。但清军装备落后、指挥无能，英军扩大战争，[[l-qing-28|再次攻陷定海]]，葛云飞等三位总兵战死。',
          en: 'Ordinary people also resisted. In May 1841 villagers outside Guangzhou surrounded British troops at [[l-qing-27|Sanyuanli]]. But the Qing army was poorly armed and badly led; the British widened the war, [[l-qing-28|took Dinghai a second time]], and three brigade commanders, Ge Yunfei among them, were killed.',
        },
      },
      {
        year: 1842,
        text: {
          zh: '1842年，英军沿长江西进，攻占镇江，军舰开到南京江面。清政府被迫求和，8月签订[[m-qing-1842|中英《南京条约》]]：割香港岛给英国，赔款2100万银元，开放广州、厦门、福州、宁波、上海五处为通商口岸，英商进出口货物的税率须由中英双方协商，即“协定关税”。',
          en: 'In 1842 British forces pushed up the Yangtze, took Zhenjiang and brought their warships to Nanjing. The Qing sued for peace and in August signed [[m-qing-1842|the Treaty of Nanking]]: Hong Kong Island was ceded to Britain, an indemnity of 21 million silver dollars paid, five ports — Guangzhou, Xiamen, Fuzhou, Ningbo and Shanghai — opened, and tariffs on British goods were to be settled jointly with Britain — “agreed tariffs”.',
        },
      },
    ],
    impact: [
      {
        year: 1844,
        text: {
          zh: '《南京条约》是中国近代第一个不平等条约。第二年英国又取得领事裁判权和片面最惠国待遇，1844年美、法也逼签了[[l-qing-29|《望厦条约》《黄埔条约》]]。中国的领土、关税和司法主权遭到破坏，开始从独立的封建国家沦为半殖民地半封建社会。',
          en: 'The Treaty of Nanking was modern China’s first unequal treaty. The next year Britain also won consular jurisdiction and one-sided most-favoured-nation treatment, and in 1844 the United States and France forced [[l-qing-29|the treaties of Wangxia and Whampoa]]. China’s sovereignty over its territory, tariffs and justice was broken, and it began to slide from an independent feudal state into a semi-colonial, semi-feudal society.',
        },
      },
      {
        text: {
          zh: '战败让少数人开始“睁眼看世界”：林则徐组织翻译外国书报，魏源编成《海国图志》，提出“师夷长技以制夷”。但清廷大多数人依然故我。列强想要更多特权，而赔款和白银外流加重了百姓负担——外患与内忧，都在酝酿之中。',
          en: 'Defeat made a few people begin to “open their eyes to the world”: Lin Zexu had foreign books and papers translated, and Wei Yuan compiled the Illustrated Treatise on the Maritime Kingdoms, urging China to “learn the foreigners’ superior skills to master them”. Most of the court carried on as before. The powers wanted more, while the indemnity and the drain of silver weighed on the people — trouble from abroad and at home was gathering.',
        },
      },
    ],
    events: ['humen', 'opium_war', 'l-qing-27', 'l-qing-28', 'm-qing-1842', 'l-qing-29'],
    people: [
      { name: { zh: '林则徐', en: 'Lin Zexu' }, role: { zh: '钦差大臣，主持虎门销烟', en: 'Imperial commissioner who destroyed the opium at Humen' }, person: 'linzexu' },
      { name: { zh: '关天培', en: 'Guan Tianpei' }, role: { zh: '广东水师提督，在虎门战死', en: 'Admiral of Guangdong, killed defending Humen' }, person: 'guantianpei' },
      { name: { zh: '魏源', en: 'Wei Yuan' }, role: { zh: '编成《海国图志》，主张“师夷长技以制夷”', en: 'Compiler of the Illustrated Treatise on the Maritime Kingdoms, who urged learning the foreigners’ superior skills to master them' }, person: 'weiyuan' },
      { name: { zh: '道光帝', en: 'Daoguang Emperor' }, role: { zh: '清朝皇帝，先禁烟后求和', en: 'Qing emperor who banned opium, then sued for peace' }, person: 'daoguang' },
    ],
    terms: [
      { term: { zh: '不平等条约', en: 'Unequal treaty' }, def: { zh: '列强用武力强迫签订、损害中国主权的条约，《南京条约》是第一个。', en: 'A treaty forced on China by arms that damaged its sovereignty; the Treaty of Nanking was the first.' } },
      { term: { zh: '协定关税', en: 'Agreed tariffs' }, def: { zh: '中国的进出口税率要与外国商定，不能自主决定，关税主权由此丧失。', en: 'China had to settle its customs rates with foreign powers instead of setting them itself, and so lost control of its tariffs.' } },
      { term: { zh: '半殖民地半封建社会', en: 'Semi-colonial, semi-feudal society' }, def: { zh: '国家名义上独立但主权受列强控制，封建经济仍占优势而又受外国资本主义冲击的社会形态。', en: 'A society nominally independent but with its sovereignty controlled by the powers, where a feudal economy still dominated while foreign capitalism broke in on it.' } },
    ],
    sources: [
      {
        quote: { zh: '若鸦片一日未绝，本大臣一日不回，誓与此事相始终，断无中止之理。', en: 'So long as opium is not ended, I shall not go back; I swear to see this through from first to last, and there is no question of stopping halfway.' },
        cite: { zh: '林则徐《谕各国夷人呈缴烟土稿》（1839年）', en: 'Lin Zexu, Order to the Foreign Merchants to Surrender Their Opium (1839)' },
        gloss: { zh: '林则徐向外国烟商表明禁烟的决心，这正是虎门销烟的由来。', en: 'Lin tells the foreign dealers how determined he is — the resolve behind the burning at Humen.' },
      },
      {
        quote: { zh: '为师夷长技以制夷而作。', en: 'It was written to learn the foreigners’ superior skills in order to master them.' },
        cite: { zh: '魏源《海国图志·叙》', en: 'Wei Yuan, Preface to the Illustrated Treatise on the Maritime Kingdoms' },
        gloss: { zh: '战败之后，先进的中国人开始主张向西方学习，以求抵御侵略。', en: 'After defeat, forward-looking Chinese began to argue for learning from the West in order to resist it.' },
      },
    ],
    causes: ['qing-rule'],
    leads: ['second-opium', 'taiping'],
    textbook: [{ book: 'g8a', unit: 1 }, { book: 'hs1', unit: 5 }],
    themes: ['exchange', 'change'],
    checks: [
      {
        q: { zh: '英国向中国走私鸦片，最主要的目的是什么？', en: 'What was Britain’s main aim in smuggling opium into China?' },
        options: [
          { zh: '扭转对华贸易逆差，赚取白银', en: 'To reverse its trade deficit and earn silver' },
          { zh: '帮助清朝增加财政收入、充实国库', en: 'To help the Qing raise revenue and fill its treasury' },
          { zh: '向中国传播西方医学', en: 'To spread Western medicine in China' },
          { zh: '换取中国的工业品', en: 'To buy Chinese manufactured goods' },
        ],
        answer: 0,
        why: { zh: '英国在正当贸易中长期入超，鸦片走私使白银反过来流向英国。', en: 'Britain long ran a deficit in lawful trade; opium smuggling turned the flow of silver back towards Britain.' },
      },
      {
        q: { zh: '《南京条约》中哪一项破坏了中国的关税主权？', en: 'Which term of the Treaty of Nanking broke China’s control of its tariffs?' },
        options: [
          { zh: '割香港岛给英国', en: 'Ceding Hong Kong Island' },
          { zh: '向英国赔款2100万银元，分期交清', en: 'Paying Britain an indemnity of 21 million dollars in instalments' },
          { zh: '英商进出口货物税率须由双方协商', en: 'Tariffs on British goods to be settled jointly' },
          { zh: '开放广州、厦门等五处通商口岸', en: 'Opening Guangzhou, Xiamen and three other ports' },
        ],
        answer: 2,
        why: { zh: '“协定关税”使中国不能自主决定税率；割地破坏的是领土主权。', en: 'Agreed tariffs meant China could not set its own rates; ceding land broke its territorial sovereignty.' },
      },
      {
        q: { zh: '为什么说鸦片战争是中国近代史的开端？', en: 'Why is the Opium War called the start of China’s modern history?' },
        options: [
          { zh: '清朝从此灭亡', en: 'The Qing dynasty fell' },
          { zh: '中国开始沦为半殖民地半封建社会', en: 'China began to become semi-colonial and semi-feudal' },
          { zh: '中国开始对外通商', en: 'China began trading abroad for the first time' },
          { zh: '中国从此全面学习并实行了西方的制度', en: 'China took up Western institutions wholesale from then on' },
        ],
        answer: 1,
        why: { zh: '战后中国主权遭到破坏，社会性质开始改变；清朝到1912年才灭亡，对外贸易也早已有之。', en: 'After the war China’s sovereignty was broken and the nature of its society began to change; the Qing lasted until 1912, and foreign trade was centuries old.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 太平天国
  {
    id: 'taiping',
    era: 'qing',
    title: { zh: '太平天国运动', en: 'The Taiping Heavenly Kingdom' },
    span: [1851, 1864],
    question: {
      zh: '太平天国一度占据半个中国，为什么最终还是失败了？',
      en: 'The Taiping once held half of China. Why did they fail in the end?',
    },
    answer: {
      zh: '鸦片战争后社会矛盾激化，农民在洪秀全领导下起义，建立政权、定都天京。但天京变乱使领导层分裂，《天朝田亩制度》的理想无法实现，《资政新篇》也没能实行，在清军和外国势力的联合镇压下，运动于1864年失败。它说明单靠农民阶级无法完成反侵略反封建的任务。',
      en: 'After the Opium War social tensions boiled over, and peasants under Hong Xiuquan rose, founded a state and made Tianjing their capital. But the Tianjing Incident split the leadership, the land-sharing ideal could not be realised, the New Treatise was never carried out, and under the combined attack of Qing armies and foreign forces the movement fell in 1864. It showed that peasants alone could not overcome foreign aggression and the old feudal order.',
    },
    maps: [
      { year: 1851, label: { zh: '1851年 · 金田起义', en: '1851 · rising at Jintian' } },
      { year: 1853, label: { zh: '1853年 · 定都天京', en: '1853 · capital at Tianjing' } },
      { year: 1864, label: { zh: '1864年 · 天京陷落', en: '1864 · Tianjing falls' } },
    ],
    at: [114, 28, 40],
    background: [
      {
        year: 1851,
        text: {
          zh: '鸦片战争后，清政府把巨额赔款和军费转嫁到百姓头上；白银继续外流，银贵钱贱，农民交税更加困难。地主兼并土地，各地又连年灾荒，许多人无以为生，反抗清朝的斗争此起彼伏。',
          en: 'After the Opium War the Qing passed the indemnity and the cost of war on to the people; silver kept draining away, copper cash lost value, and farmers found their taxes ever harder to pay. Landlords swallowed more land, disasters struck year after year, many could not make a living, and revolts against the Qing broke out one after another.',
        },
      },
      {
        text: {
          zh: '广东人洪秀全科举屡试不中，受基督教宣传小册子启发，创立拜上帝会，宣传人人平等，在广西山区的贫苦农民中发展会众。1851年1月，他在广西桂平[[taiping|金田村发动起义]]，建号“太平天国”。',
          en: 'Hong Xiuquan of Guangdong, after failing the civil examinations again and again, was inspired by Christian tracts to found the God Worshippers, preaching that all are equal and winning followers among the poor farmers of the Guangxi hills. In January 1851 he [[taiping|rose in revolt at Jintian]] in Guiping, Guangxi, proclaiming the Taiping Heavenly Kingdom.',
        },
      },
    ],
    course: [
      {
        year: 1853,
        text: {
          zh: '太平军从广西北上，经湖南、湖北顺长江东下，1853年[[m-qing-1853|攻占南京]]，改名天京，定为都城。同年颁布《天朝田亩制度》，主张按人口平均分配土地，希望实现“无处不均匀，无人不饱暖”。但这种绝对平均的理想脱离实际，并没有真正实行。',
          en: 'The Taiping marched north out of Guangxi, through Hunan and Hubei, and down the Yangtze; in 1853 they [[m-qing-1853|took Nanjing]], renamed it Tianjing and made it their capital. That year they issued the Land System of the Heavenly Kingdom, which would share out land by head so that “no place is unequal and no one is cold or hungry”. The ideal of absolute equality was out of touch with reality and was never truly put into practice.',
        },
      },
      {
        year: 1856,
        text: {
          zh: '1856年，太平军击破清军包围天京的江北、江南大营，军事上达到全盛。但就在这一年，领导集团内部争权，爆发[[l-qing-30|天京变乱]]：东王杨秀清、北王韦昌辉先后被杀，翼王石达开不久率部出走。太平天国从此由盛转衰。',
          en: 'In 1856 the Taiping broke the two Qing camps besieging Tianjing and stood at the height of their military power. That same year a struggle for power among the leaders erupted in [[l-qing-30|the Tianjing Incident]]: Yang Xiuqing and Wei Changhui were killed in turn, and Shi Dakai soon left with his army. From then on the kingdom declined.',
        },
      },
      {
        year: 1859,
        text: {
          zh: '1859年，洪仁玕提出[[ep-zizheng|《资政新篇》]]，主张学习西方、发展近代工商业，但在战争环境中无法实施。曾国藩的湘军、李鸿章的淮军步步进逼，外国侵略者也组织洋枪队协助清军。1864年，[[m-qing-1864|湘军攻陷天京]]，太平天国运动失败。',
          en: 'In 1859 Hong Rengan put forward [[ep-zizheng|the New Treatise on Government]], urging Western-style industry and trade, but it could not be carried out in the middle of a war. Zeng Guofan’s Hunan Army and Li Hongzhang’s Huai Army closed in, and the foreign aggressors also organised units armed with Western rifles to help the Qing. In 1864 [[m-qing-1864|the Hunan Army took Tianjing]] and the Taiping movement was over.',
        },
      },
    ],
    impact: [
      {
        year: 1864,
        text: {
          zh: '太平天国坚持了十四年，势力发展到十几个省，是中国历史上农民战争的高峰，沉重打击了清朝的统治，也抗击了外国侵略者。它的失败说明：农民阶级受自身局限，提不出切实可行的纲领，无法领导反侵略、反封建斗争取得胜利。',
          en: 'The Taiping lasted fourteen years and spread to more than ten provinces. It was the high point of peasant war in Chinese history, dealt Qing rule a heavy blow and also fought foreign aggressors. Its failure showed that the peasantry, limited by its own position, could not offer a workable programme or lead the struggle against aggression and feudalism to victory.',
        },
      },
      {
        text: {
          zh: '镇压太平天国的过程中，曾国藩、李鸿章、左宗棠等地方大员掌握了兵权，也亲眼见识了西方枪炮的威力。他们后来成为兴办近代军事工业的洋务派。',
          en: 'In crushing the Taiping, provincial leaders such as Zeng Guofan, Li Hongzhang and Zuo Zongtang gained armies of their own and saw at first hand what Western guns could do. They would go on to lead the Self-Strengthening drive for modern arsenals.',
        },
      },
    ],
    events: ['taiping', 'm-qing-1853', 'l-qing-30', 'ep-zizheng', 'm-qing-1864'],
    people: [
      { name: { zh: '洪秀全', en: 'Hong Xiuquan' }, role: { zh: '太平天国领袖，称天王', en: 'Leader of the Taiping, the Heavenly King' }, person: 'hongxiuquan' },
      { name: { zh: '洪仁玕', en: 'Hong Rengan' }, role: { zh: '干王，提出《资政新篇》', en: 'The Shield King, author of the New Treatise on Government' }, person: 'hongrengan' },
      { name: { zh: '石达开', en: 'Shi Dakai' }, role: { zh: '翼王，天京变乱后率部出走', en: 'The Wing King, who left Tianjing after the incident' }, person: 'shidakai' },
      { name: { zh: '曾国藩', en: 'Zeng Guofan' }, role: { zh: '湘军首领，镇压太平天国', en: 'Leader of the Hunan Army that crushed the Taiping' }, person: 'zengguofan' },
    ],
    terms: [
      { term: { zh: '《天朝田亩制度》', en: 'Land System of the Heavenly Kingdom' }, def: { zh: '1853年颁布的纲领，主张按人口平均分配土地，体现了农民对平等的向往，但无法实现。', en: 'The 1853 programme to share out land equally by head; it expressed the peasants’ longing for equality but could not be realised.' } },
      { term: { zh: '《资政新篇》', en: 'New Treatise on Government' }, def: { zh: '洪仁玕1859年提出的方案，主张学习西方、发展资本主义，是近代中国最早的此类方案。', en: 'Hong Rengan’s 1859 plan to learn from the West and develop capitalism, the first of its kind in modern China.' } },
      { term: { zh: '天京变乱', en: 'Tianjing Incident' }, def: { zh: '1856年太平天国领导层的内讧，使其由盛转衰。', en: 'The 1856 bloody feud among the Taiping leaders that turned the kingdom from strength to decline.' } },
    ],
    sources: [
      {
        quote: { zh: '有田同耕，有饭同食，有衣同穿，有钱同使，无处不均匀，无人不饱暖。', en: 'Land shared and farmed together, food shared and eaten together, clothes shared and worn together, money shared and spent together: no place unequal, no one cold or hungry.' },
        cite: { zh: '《天朝田亩制度》（1853年）', en: 'Land System of the Heavenly Kingdom (1853)' },
        gloss: { zh: '这是农民理想中的平等社会，但在当时的条件下根本无法实现。', en: 'The peasants’ dream of an equal society — impossible to bring about in the conditions of the time.' },
      },
    ],
    causes: ['opium-war'],
    leads: ['self-strengthening'],
    textbook: [{ book: 'g8a', unit: 1 }, { book: 'hs1', unit: 5 }],
    themes: ['change', 'society'],
    checks: [
      {
        q: { zh: '太平天国由盛转衰的转折点是什么？', en: 'What was the turning point from the Taiping’s rise to their decline?' },
        options: [
          { zh: '金田起义', en: 'The rising at Jintian' },
          { zh: '定都天京', en: 'Making Tianjing the capital' },
          { zh: '天京变乱', en: 'The Tianjing Incident' },
          { zh: '颁布《资政新篇》', en: 'Issuing the New Treatise on Government' },
        ],
        answer: 2,
        why: { zh: '1856年太平军刚达到军事全盛，内讧便使领导层分裂、力量大损。', en: 'Just as the Taiping reached their military peak in 1856, the feud split the leadership and badly weakened them.' },
      },
      {
        q: { zh: '《天朝田亩制度》没能实现，主要是因为什么？', en: 'Why could the Land System of the Heavenly Kingdom not be realised?' },
        options: [
          { zh: '外国人反对', en: 'Foreigners opposed it' },
          { zh: '绝对平均的设想脱离了社会实际', en: 'Its absolute equality was out of touch with reality' },
          { zh: '太平天国始终没有占领过任何土地', en: 'The Taiping never held any territory of their own' },
          { zh: '它主张发展资本主义工商业', en: 'It called for building capitalist industry and trade' },
        ],
        answer: 1,
        why: { zh: '它要求一切平均分配，不符合当时生产力的实际；主张发展资本主义的是《资政新篇》。', en: 'Sharing everything out equally did not fit the economy of the time; it was the New Treatise that proposed capitalism.' },
      },
      {
        q: { zh: '太平天国运动的失败说明了什么？', en: 'What did the Taiping’s failure show?' },
        options: [
          { zh: '清朝统治十分稳固，没有受到任何实质性打击', en: 'Qing rule stood perfectly firm and suffered no real blow of any kind at all' },
          { zh: '农民阶级不能领导反侵略反封建斗争取胜', en: 'Peasants could not lead the anti-invasion, anti-feudal fight to victory' },
          { zh: '向西方学习的道路在中国根本走不通', en: 'The path of learning from the West could never work in China' },
          { zh: '中国社会已经不存在尖锐的阶级矛盾', en: 'Chinese society no longer had any sharp class conflict' },
        ],
        answer: 1,
        why: { zh: '运动沉重打击了清朝，但农民阶级的局限使它无法取得最终胜利。', en: 'The movement struck the Qing hard, but the limits of the peasantry kept it from final victory.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 第二次鸦片战争
  {
    id: 'second-opium',
    era: 'qing',
    title: { zh: '第二次鸦片战争', en: 'The Second Opium War' },
    span: [1856, 1860],
    question: {
      zh: '鸦片战争之后，英法为什么再次发动战争？这场战争使中国失去了什么？',
      en: 'Why did Britain and France go to war again after the Opium War, and what did China lose?',
    },
    answer: {
      zh: '列强不满足于已得的权益，想进一步打开中国市场，便借口挑起第二次鸦片战争。英法联军攻入北京、焚毁圆明园，逼清政府签订《天津条约》《北京条约》；沙俄趁火打劫，割占了一百五十多万平方千米领土。列强势力从沿海深入内地，中国半殖民地化程度大大加深。',
      en: 'The powers wanted more than they had won and sought to open China’s market further, so they found pretexts for a second war. Anglo-French forces entered Beijing and burned the Yuanmingyuan (Old Summer Palace), forcing the treaties of Tianjin and Beijing on the Qing; Russia, profiting from China’s trouble, seized more than 1.5 million square kilometres. Foreign power reached from the coast deep inland, and China sank much further towards semi-colonial status.',
    },
    maps: [
      { year: 1856, label: { zh: '1856年 · 战争爆发', en: '1856 · war begins' } },
      { year: 1860, label: { zh: '1860年 · 《北京条约》', en: '1860 · Convention of Peking' } },
    ],
    at: [112, 37, 62],
    background: [
      {
        year: 1856,
        text: {
          zh: '鸦片战争后，英国的工业品在中国并不好卖，列强认为条约给的权利还不够，要求“修约”，进一步打开中国市场。清政府拒绝后，英国借口“亚罗号事件”，法国借口一名传教士在广西被杀，组成联军，1856年[[m-qing-1856|英军进攻广州]]，第二次鸦片战争爆发。',
          en: 'After the Opium War British goods still sold poorly in China, and the powers felt the treaties gave them too little; they demanded revision to open the market wider. When the Qing refused, Britain seized on the Arrow incident and France on the killing of a missionary in Guangxi; in 1856 [[m-qing-1856|British forces attacked Guangzhou]] and the Second Opium War began.',
        },
      },
      {
        text: {
          zh: '这时清政府正全力镇压太平天国，既无力也无心抵抗外敌，广东官员又消极应付。1857年底英法联军攻占广州，随后沿海北上，把战火引向京城附近的天津。',
          en: 'The Qing, throwing all its strength against the Taiping, had neither the means nor the will to resist, and the officials in Guangdong did little. At the end of 1857 the allies took Guangzhou, then sailed north up the coast, carrying the war towards Tianjin, close to the capital.',
        },
      },
    ],
    course: [
      {
        year: 1858,
        text: {
          zh: '1858年，联军攻陷大沽炮台，进逼天津，清政府被迫与英、法、俄、美签订[[l-qing-31|《天津条约》]]：外国公使进驻北京，增开汉口、南京等十处通商口岸，外国商船和军舰可以在长江各口岸自由航行，外国人可以到内地游历、通商、传教。同年，沙俄逼签[[m-qing-1858|《瑷珲条约》]]，割占黑龙江以北大片领土。',
          en: 'In 1858 the allies took the Dagu forts and closed on Tianjin, and the Qing signed [[l-qing-31|the treaties of Tianjin]] with Britain, France, Russia and the United States: foreign ministers would live in Beijing, ten more ports including Hankou and Nanjing were opened, foreign merchant ships and warships could sail freely to the Yangtze ports, and foreigners could travel, trade and preach inland. That year Russia forced [[m-qing-1858|the Treaty of Aigun]] and took the vast lands north of the Heilongjiang.',
        },
      },
      {
        year: 1860,
        text: {
          zh: '1860年，英法联军借口换约再次北上，攻占天津，进逼北京，咸丰帝逃往热河。联军攻入北京，闯进皇家园林[[yuanmingyuan|圆明园]]，把无数珍宝抢劫一空，又放火焚烧，这座“万园之园”化为废墟，法国作家雨果后来斥责这是强盗的行径。留京议和的恭亲王奕䜣被迫签订《北京条约》，割九龙司地方一区给英国，增开天津为商埠。',
          en: 'In 1860, using the exchange of ratifications as a pretext, the allies came north again, took Tianjin and closed on Beijing, and the Xianfeng Emperor fled to Rehe. Entering Beijing, they broke into the imperial gardens of [[yuanmingyuan|the Yuanmingyuan]], looted countless treasures and set the place on fire; the “garden of gardens” became a ruin — the work of bandits, as the French writer Victor Hugo later called it. Prince Gong (Yixin), left behind to negotiate, signed the Convention of Peking, ceding part of Kowloon to Britain and opening Tianjin as a trading port.',
        },
      },
    ],
    impact: [
      {
        year: 1864,
        text: {
          zh: '沙俄趁火打劫，通过《瑷珲条约》、中俄《北京条约》和1864年的[[l-qing-33|《勘分西北界约记》]]等，[[russia_land|割占中国东北和西北领土]]一百五十多万平方千米。列强的势力从沿海伸入内地，中国的半殖民地化程度大大加深。',
          en: 'Russia profited from China’s trouble: through the Treaty of Aigun, its own Convention of Peking and the 1864 [[l-qing-33|Protocol of Tarbagatai]], it [[russia_land|took more than 1.5 million square kilometres]] of China’s north-east and north-west. Foreign power now reached from the coast deep inland, and China slid much further into semi-colonial status.',
        },
      },
      {
        text: {
          zh: '两次战败让清朝统治集团中的一部分人看到了西方军事技术的威力。1861年清政府设立总理各国事务衙门（简称总理衙门），主管外交和洋务。学习西方技术、以求“自强”的尝试由此开始。',
          en: 'Two defeats made some of the Qing ruling group see the power of Western military technology. In 1861 the government set up the Zongli Yamen to handle foreign affairs and Western-style enterprises. The attempt to learn Western techniques and so “strengthen ourselves” began here.',
        },
      },
    ],
    events: ['m-qing-1856', 'l-qing-31', 'm-qing-1858', 'yuanmingyuan', 'l-qing-33', 'russia_land'],
    people: [
      { name: { zh: '咸丰帝', en: 'Xianfeng Emperor' }, role: { zh: '清朝皇帝，联军进京时逃往热河', en: 'Qing emperor who fled to Rehe as the allies entered Beijing' }, person: 'xianfeng' },
      { name: { zh: '奕䜣', en: 'Prince Gong (Yixin)' }, role: { zh: '恭亲王，留京议和，后主持总理衙门', en: 'Stayed to negotiate, then headed the Zongli Yamen' }, person: 'yixin' },
      { name: { zh: '雨果', en: 'Victor Hugo' }, role: { zh: '法国作家，谴责英法联军焚毁圆明园', en: 'French writer who condemned the burning of the palace' } },
    ],
    terms: [
      { term: { zh: '修约', en: 'Treaty revision' }, def: { zh: '鸦片战争后列强要求修改已签条约、扩大在华特权；清政府拒绝后，英法借故发动了第二次鸦片战争。', en: 'The powers’ demand after the first war to rewrite the treaties for more privileges; when the Qing refused, Britain and France found pretexts for a second war.' } },
      { term: { zh: '圆明园', en: 'Yuanmingyuan' }, def: { zh: '清朝皇家园林，汇集中外建筑艺术和大量珍宝，1860年被英法联军洗劫焚毁。', en: 'The Qing imperial gardens, rich in Chinese and European-style architecture and treasures, looted and burned in 1860.' } },
      { term: { zh: '总理衙门', en: 'Zongli Yamen' }, def: { zh: '1861年设立的总理各国事务衙门，主管外交和洋务。', en: 'The office set up in 1861 to manage foreign affairs and Western-style enterprises.' } },
    ],
    sources: [
      {
        quote: { zh: '一天，两个强盗闯进了夏宫。一个抢掠，一个放火。', en: 'One day two bandits broke into the Summer Palace. One plundered, the other burned.' },
        cite: { zh: '雨果致巴特勒上尉的信（1861年，据法文原文自译）', en: 'Victor Hugo, letter to Captain Butler (1861; our translation from the French)' },
        gloss: { zh: '雨果所说的“夏宫”就是圆明园。连法国著名作家雨果也谴责这场暴行，称侵略者为“强盗”。', en: 'Hugo’s “Summer Palace” is the Yuanmingyuan. Even this famous French writer condemned the outrage, calling the invaders bandits.' },
      },
    ],
    causes: ['opium-war'],
    leads: ['self-strengthening'],
    textbook: [{ book: 'g8a', unit: 1 }, { book: 'hs1', unit: 5 }],
    themes: ['exchange', 'frontier'],
    checks: [
      {
        q: { zh: '第二次鸦片战争可以看作鸦片战争的继续，主要是因为什么？', en: 'Why can the Second Opium War be seen as a continuation of the first?' },
        options: [
          { zh: '交战双方完全相同，都只有英国和中国', en: 'The same two countries, Britain and China alone, fought both' },
          { zh: '列强同样想扩大在华特权、打开中国市场', en: 'The powers again sought wider privileges and an open Chinese market' },
          { zh: '两次战争都是由禁烟和鸦片走私直接引起的', en: 'Both were sparked directly by the ban on opium and its smuggling' },
          { zh: '两次战争的主战场都在广州', en: 'Both were fought mainly at Guangzhou' },
        ],
        answer: 1,
        why: { zh: '两次战争的目的一致；第二次还有法国参与，战火一直烧到北京。', en: 'The aims were the same; the second war also involved France and reached Beijing.' },
      },
      {
        q: { zh: '第二次鸦片战争期间及战后不久，割占中国领土最多的国家是？', en: 'Which country seized the most Chinese territory during and after the Second Opium War?' },
        options: [{ zh: '英国', en: 'Britain' }, { zh: '法国', en: 'France' }, { zh: '沙俄', en: 'Russia' }, { zh: '美国', en: 'The United States' }],
        answer: 2,
        why: { zh: '沙俄通过一系列条约割占东北和西北一百五十多万平方千米；英国割占的是九龙司地方一区。', en: 'Russia took over 1.5 million km² in the north-east and north-west by a series of treaties; Britain took part of Kowloon.' },
      },
      {
        q: { zh: '《天津条约》规定外国商船和军舰可以在长江各口岸自由航行，这意味着什么？', en: 'The Treaty of Tianjin let foreign ships and warships sail freely to the Yangtze ports. What did that mean?' },
        options: [
          { zh: '列强势力从沿海深入到内地', en: 'Foreign power reached from the coast deep inland' },
          { zh: '中国开始拥有近代海军', en: 'China gained a modern navy' },
          { zh: '中国收回了关税主权', en: 'China won back control of its tariffs' },
          { zh: '长江流域从此禁止外国船只通商', en: 'Foreign ships were banned from trading on the Yangtze' },
        ],
        answer: 0,
        why: { zh: '长江贯通中国腹地，外国商船军舰可以自由进出，说明侵略已经深入内地。', en: 'The Yangtze runs through China’s heartland; free passage meant aggression had reached the interior.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 洋务运动
  {
    id: 'self-strengthening',
    era: 'qing',
    title: { zh: '洋务运动', en: 'The Self-Strengthening Movement' },
    span: [1861, 1894],
    question: {
      zh: '洋务派学习西方办起了工厂和海军，为什么仍然没有使中国富强？',
      en: 'The reformers learned from the West and built factories and a navy. Why did that still not make China rich and strong?',
    },
    answer: {
      zh: '洋务运动以“自强”“求富”为口号，引进西方技术，办起军事和民用工业、新式学堂和近代海军，迈出了中国近代化的第一步。但它只学技术、不改制度，目的是维护清朝统治，企业又依赖外国、管理腐败，所以没能使中国走上富强道路。甲午战争的失败标志着洋务运动的破产。',
      en: 'Under the slogans “self-strengthening” and “seeking wealth”, the movement brought in Western technology and built arsenals, factories, new schools and a modern navy — China’s first step towards modernisation. But it borrowed techniques without changing institutions, aimed to preserve Qing rule, and its enterprises depended on foreigners and were badly run, so it did not make China rich and strong. Defeat by Japan in 1894–95 marked its failure.',
    },
    maps: [
      { year: 1861, label: { zh: '1861年 · 洋务兴起', en: '1861 · the movement begins' } },
      { year: 1888, label: { zh: '1888年 · 北洋舰队成军', en: '1888 · the Beiyang Fleet formed' } },
    ],
    at: [118, 33, 40],
    background: [
      {
        year: 1861,
        text: {
          zh: '19世纪60年代，清朝内有太平天国，外有两次鸦片战争的惨败，统治面临危机。在镇压太平天国和对外交涉中，一部分官员认识到西方“船坚炮利”，主张学习西方的先进技术来挽救清朝。他们被称为洋务派。',
          en: 'By the 1860s the Qing faced the Taiping at home and two crushing defeats abroad; its rule was in danger. Some officials, having fought the Taiping and dealt with foreigners, saw that the West’s ships were strong and its guns powerful, and argued for learning Western techniques to save the dynasty. They were called the Westernisers (yangwu pai).',
        },
      },
      {
        text: {
          zh: '洋务派在中央以恭亲王奕䜣为代表，在地方以曾国藩、李鸿章、左宗棠、张之洞为代表。他们的基本主张是“中学为体，西学为用”：保持清朝的制度和纲常名教不变，只学习西方的技术，简称“中体西用”。',
          en: 'At court the Westernisers were led by Prince Gong, Yixin; in the provinces by Zeng Guofan, Li Hongzhang, Zuo Zongtang and Zhang Zhidong. Their principle was “Chinese learning as the substance, Western learning for use”: keep the Qing system and its moral order unchanged, and take only Western technique — “Chinese substance, Western use” for short.',
        },
      },
    ],
    course: [
      {
        year: 1861,
        text: {
          zh: '前期以“自强”为口号，兴办军事工业。1861年曾国藩创办[[l-qing-32|安庆内军械所]]，揭开[[yangwu|洋务运动]]的序幕；随后李鸿章在上海创办[[l-qing-34|江南制造总局]]，左宗棠在福州创办[[l-qing-35|福州船政局]]，制造枪炮弹药和轮船。',
          en: 'In its first phase the slogan was “self-strengthening”, and the reformers built arsenals. In 1861 Zeng Guofan founded [[l-qing-32|the Anqing Arsenal]], opening [[yangwu|the Self-Strengthening Movement]]; then Li Hongzhang set up [[l-qing-34|the Jiangnan Arsenal]] in Shanghai and Zuo Zongtang [[l-qing-35|the Fuzhou Navy Yard]], making guns, ammunition and steamships.',
        },
      },
      {
        year: 1872,
        text: {
          zh: '军事工业需要钱、煤、铁和交通，70年代起洋务派又以“求富”为口号兴办民用工业：李鸿章创办[[l-qing-36|轮船招商局]]，开平煤矿修建了[[l-qing-37|唐胥铁路]]，张之洞后来又在湖北创办汉阳铁厂。同时，清政府创办[[ep-tongwenguan|京师同文馆]]等新式学堂，并派遣留学生出国。',
          en: 'Arsenals needed money, coal, iron and transport, so from the 1870s the slogan became “seeking wealth” and civilian industry followed: Li Hongzhang founded [[l-qing-36|the China Merchants Steam Navigation Company]], the Kaiping coal mines built [[l-qing-37|the Tangshan–Xugezhuang railway]], and later Zhang Zhidong founded the Hanyang Ironworks in Hubei. The government also opened new-style schools such as [[ep-tongwenguan|the Tongwen Guan]] and sent students abroad.',
        },
      },
      {
        year: 1888,
        text: {
          zh: '洋务派还筹建近代海军，先后建成福建、南洋、北洋三支水师。1888年，[[l-qing-42|北洋舰队正式成军]]，以山东威海卫刘公岛为基地，舰船数量一度在亚洲名列前茅。',
          en: 'The reformers also built a modern navy in three fleets — Fujian, Nanyang and Beiyang. In 1888 [[l-qing-42|the Beiyang Fleet was formally established]], based on Liugong Island at Weihaiwei in Shandong; for a time it ranked among the largest in Asia.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '洋务运动引进了西方先进的生产技术，创办了中国第一批近代企业，培养了一批翻译、科技人才，在客观上为中国民族资本主义的产生和发展起了一定的促进作用，是中国近代化的开端。',
          en: 'The movement brought in advanced Western production techniques, created China’s first modern enterprises and trained translators and technical specialists. It also, without meaning to, did something to help Chinese-owned capitalism arise and grow. It was the beginning of China’s modernisation.',
        },
      },
      {
        year: 1894,
        text: {
          zh: '但它只学技术不改制度，企业依赖外国、经营腐败，没能使中国富强。这期间，西北和东南边疆接连告急；1894年，日本挑起甲午战争，三十年洋务的成果，将在战场上经受检验。',
          en: 'But it borrowed technique without changing institutions, and its enterprises leaned on foreigners and were riddled with corruption; China did not become rich and strong. Meanwhile the north-western and south-eastern frontiers had come under threat, and in 1894 Japan started a war in which thirty years of self-strengthening would be put to the test.',
        },
      },
    ],
    events: ['l-qing-32', 'yangwu', 'l-qing-34', 'l-qing-35', 'l-qing-36', 'l-qing-37', 'ep-tongwenguan', 'l-qing-42'],
    people: [
      { name: { zh: '曾国藩', en: 'Zeng Guofan' }, role: { zh: '创办安庆内军械所', en: 'Founder of the Anqing Arsenal' }, person: 'zengguofan' },
      { name: { zh: '李鸿章', en: 'Li Hongzhang' }, role: { zh: '创办江南制造总局、轮船招商局，筹建北洋舰队', en: 'Founded the Jiangnan Arsenal and China Merchants; built the Beiyang Fleet' }, person: 'lihongzhang' },
      { name: { zh: '左宗棠', en: 'Zuo Zongtang' }, role: { zh: '创办福州船政局', en: 'Founder of the Fuzhou Navy Yard' }, person: 'zuozongtang' },
      { name: { zh: '张之洞', en: 'Zhang Zhidong' }, role: { zh: '创办汉阳铁厂', en: 'Founder of the Hanyang Ironworks' }, person: 'zhangzhidong' },
    ],
    terms: [
      { term: { zh: '洋务派', en: 'Westernisers (yangwu pai)' }, def: { zh: '主张学习西方技术来维护清朝统治的官僚集团。', en: 'The group of officials who wanted to learn Western technique to uphold Qing rule.' } },
      { term: { zh: '中体西用', en: 'Chinese substance, Western use' }, def: { zh: '“中学为体，西学为用”的简称：以中国传统制度和伦理为根本，只把西方技术拿来使用。', en: 'Short for “Chinese learning as the substance, Western learning for use”: keep Chinese institutions and ethics as the base and borrow only Western techniques.' } },
      { term: { zh: '自强、求富', en: 'Self-strengthening, seeking wealth' }, def: { zh: '洋务运动前后两个阶段的口号，分别对应兴办军事工业和民用工业。', en: 'The slogans of the movement’s two phases: first arsenals, then civilian industry.' } },
    ],
    sources: [
      {
        quote: { zh: '以中国之伦常名教为原本，辅以诸国富强之术。', en: 'Take China’s moral relations and teachings as the foundation, and supplement them with the techniques by which other nations became rich and strong.' },
        cite: { zh: '冯桂芬《校邠庐抗议·采西学议》（1861年）', en: 'Feng Guifen, Protests from the Jiaobin Studio: On Adopting Western Learning (1861)' },
        gloss: { zh: '这句话概括了洋务思想：制度和伦理不动，只学西方的“术”。', en: 'This sums up the Westernisers’ thinking: leave institutions and ethics alone, and borrow only Western methods.' },
      },
    ],
    causes: ['second-opium', 'taiping'],
    leads: ['frontier-crisis', 'sino-japanese', 'modern-society'],
    textbook: [{ book: 'g8a', unit: 2 }, { book: 'hs1', unit: 5 }],
    themes: ['change', 'society', 'exchange'],
    checks: [
      {
        q: { zh: '洋务运动前期和后期的口号分别是什么？', en: 'What were the slogans of the movement’s first and second phases?' },
        options: [
          { zh: '“求富”“自强”', en: '“Seeking wealth”, then “self-strengthening”' },
          { zh: '“自强”“求富”', en: '“Self-strengthening”, then “seeking wealth”' },
          { zh: '“扶清灭洋”“自强”', en: '“Support the Qing, destroy the foreign”, then “self-strengthening”' },
          { zh: '“师夷长技以制夷”“变法”', en: '“Learn from the foreigners”, then “reform”' },
        ],
        answer: 1,
        why: { zh: '前期办军事工业求“自强”；后来为解决资金、原料和运输问题，以“求富”为口号办民用工业。', en: 'First arsenals for strength; then, to find money, materials and transport, civilian industry for wealth.' },
      },
      {
        q: { zh: '洋务运动没有使中国走上富强道路，最根本的原因是什么？', en: 'What was the most basic reason the movement did not make China rich and strong?' },
        options: [
          { zh: '洋务派根本没有引进任何西方技术', en: 'The Westernisers brought in no Western machines or technology at all' },
          { zh: '没有办过一所学校', en: 'It opened no schools' },
          { zh: '只学技术，不改变封建制度', en: 'It borrowed technique but left the feudal system unchanged' },
          { zh: '洋务派反对学习西方', en: 'The Westernisers opposed learning from the West' },
        ],
        answer: 2,
        why: { zh: '“中体西用”决定了它只在器物层面学习西方，目的是维护清朝统治。', en: '“Chinese substance, Western use” confined it to things and techniques, in order to preserve Qing rule.' },
      },
      {
        q: { zh: '哪一事件标志着洋务运动的破产？', en: 'Which event marked the failure of the movement?' },
        options: [
          { zh: '第二次鸦片战争', en: 'The Second Opium War' },
          { zh: '甲午中日战争的失败', en: 'Defeat in the Sino-Japanese War' },
          { zh: '太平天国运动的失败', en: 'The fall of the Taiping Heavenly Kingdom' },
          { zh: '辛亥革命', en: 'The 1911 Revolution' },
        ],
        answer: 1,
        why: { zh: '洋务派苦心经营的北洋舰队在甲午战争中全军覆没。', en: 'The Beiyang Fleet, the reformers’ proudest work, was wiped out in that war.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 边疆危机
  {
    id: 'frontier-crisis',
    era: 'qing',
    title: { zh: '边疆危机与抗争', en: 'Frontier crises and resistance' },
    span: [1874, 1885],
    question: {
      zh: '19世纪七八十年代边疆四面告急，清朝是怎样保住新疆和台湾的？',
      en: 'In the 1870s and 1880s the frontiers were threatened on every side. How did the Qing hold on to Xinjiang and Taiwan?',
    },
    answer: {
      zh: '左宗棠率军收复新疆，曾纪泽通过谈判收回伊犁，清政府随后设立新疆省；中法战争中冯子材取得镇南关大捷，刘铭传在台湾抗击法军，战后台湾建省。建省加强了对边疆的管理和防卫。但清政府在中法战争中“不败而败”，法国势力仍伸入了西南。',
      en: 'Zuo Zongtang’s army recovered Xinjiang, Zeng Jize won back Ili by negotiation, and the Qing then made Xinjiang a province; in the Sino-French War Feng Zicai won at Zhennan Pass and Liu Mingchuan held Taiwan against the French, after which Taiwan too became a province. Provinces meant firmer government and defence of the frontiers. Yet the Qing, though undefeated, settled with France as if beaten, and French power reached into the south-west.',
    },
    maps: [
      { year: 1874, label: { zh: '1874年 · 边疆告急', en: '1874 · frontiers in danger' } },
      { year: 1885, label: { zh: '1885年 · 新疆、台湾建省', en: '1885 · Xinjiang and Taiwan provinces' } },
    ],
    at: [102, 33, 64],
    background: [
      {
        year: 1874,
        text: {
          zh: '19世纪60年代起，中亚浩罕国的军官阿古柏入侵新疆，建立政权；1871年沙俄又出兵占据伊犁。1874年，[[l-qing-38|日本出兵侵犯台湾]]。在西南，英、法也从缅甸和越南向中国云南、广西逼近，边疆危机接踵而来。',
          en: 'From the 1860s Yaqub Beg, an officer from the Central Asian khanate of Kokand, invaded Xinjiang and set up his own regime; in 1871 Russia occupied Ili. In 1874 [[l-qing-38|Japan sent troops against Taiwan]]. In the south-west, Britain and France pressed towards Yunnan and Guangxi from Burma and Vietnam. Crisis followed crisis on the frontiers.',
        },
      },
      {
        text: {
          zh: '新疆是否值得花大力气收复，朝廷中有过争论。左宗棠力主收复，认为新疆关系到蒙古和京师的安全。清政府采纳了他的意见，任命他督办新疆军务。',
          en: 'At court there was debate over whether Xinjiang was worth the cost of recovery. Zuo Zongtang argued hard for it, holding that the safety of Mongolia and of the capital depended on Xinjiang. The government accepted his view and put him in charge of the Xinjiang campaign.',
        },
      },
    ],
    course: [
      {
        year: 1876,
        text: {
          zh: '1876年，[[zuo_xinjiang|左宗棠率军收复新疆]]，到1878年初收复了除伊犁以外的全部地区。1881年，曾纪泽与沙俄谈判，[[l-qing-39|改订《伊犁条约》]]，收回伊犁和部分领土。1884年，清政府[[m-qing-1884|设立新疆省]]，刘锦棠任首任巡抚。',
          en: 'In 1876 [[zuo_xinjiang|Zuo Zongtang led his army to recover Xinjiang]], and by early 1878 had retaken all of it except Ili. In 1881 Zeng Jize negotiated with Russia and [[l-qing-39|revised the Treaty of Ili]], winning back Ili and some other land. In 1884 the Qing [[m-qing-1884|made Xinjiang a province]], with Liu Jintang as its first governor.',
        },
      },
      {
        year: 1884,
        text: {
          zh: '1883年，法国侵略越南并进攻驻越清军，[[sino_french|中法战争]]爆发。1884年法国舰队在[[l-qing-40|马江海战]]中偷袭福建水师，福建水师几乎全军覆没；法军又进犯台湾，刘铭传率军抵抗。',
          en: 'In 1883 France, invading Vietnam, attacked the Qing troops stationed there, and [[sino_french|the Sino-French War]] began. In 1884 the French fleet made a surprise attack on the Fujian squadron in [[l-qing-40|the Battle of the Min River (Mawei)]], destroying almost all of it; French forces also attacked Taiwan, where Liu Mingchuan led the defence.',
        },
      },
      {
        year: 1885,
        text: {
          zh: '1885年，近七十岁的老将冯子材在[[m-qing-1885|镇南关]]大败法军，扭转了战局。但清政府却“乘胜即收”，与法国签订《中法新约》，承认法国对越南的“保护”，开放中越边境通商。',
          en: 'In 1885 the veteran Feng Zicai, nearly seventy, routed the French at [[m-qing-1885|Zhennan Pass]] and turned the war around. But the Qing “stopped while winning” and signed a new treaty with France, accepting French “protection” of Vietnam and opening the border to trade.',
        },
      },
    ],
    impact: [
      {
        year: 1885,
        text: {
          zh: '中法战争后，清政府认识到台湾地位的重要，1885年[[l-qing-41|台湾建省]]，刘铭传任首任巡抚，在台湾修铁路、办电报、加强防务。新疆和台湾先后建省，加强了中央对边疆的管辖，巩固了西北和东南海防。',
          en: 'After the war the Qing saw how much Taiwan mattered; in 1885 [[l-qing-41|Taiwan became a province]] under its first governor Liu Mingchuan, who built railways and telegraphs and strengthened its defences. Making Xinjiang and Taiwan provinces tightened central rule over the frontiers and secured the north-west and the south-east coast.',
        },
      },
      {
        text: {
          zh: '但中法战争中清朝“不败而败”，法国势力伸入中国西南，说明清政府在列强面前缺乏坚持抗争的决心。而日本在1874年侵台中暴露出的野心，到90年代终于演变为一场大战。',
          en: 'Yet in the Sino-French War the Qing lost at the table what it had not lost in the field, and French power entered the south-west — a sign that the government lacked the resolve to stand up to the powers. And the ambition Japan had shown in Taiwan in 1874 would, in the 1890s, grow into a full-scale war.',
        },
      },
    ],
    events: ['l-qing-38', 'zuo_xinjiang', 'l-qing-39', 'm-qing-1884', 'sino_french', 'l-qing-40', 'm-qing-1885', 'l-qing-41'],
    people: [
      { name: { zh: '左宗棠', en: 'Zuo Zongtang' }, role: { zh: '力主收复新疆并率军西征', en: 'Argued for and led the recovery of Xinjiang' }, person: 'zuozongtang' },
      { name: { zh: '曾纪泽', en: 'Zeng Jize' }, role: { zh: '出使俄国，改订条约收回伊犁', en: 'Envoy to Russia who won back Ili' }, person: 'zengjize' },
      { name: { zh: '冯子材', en: 'Feng Zicai' }, role: { zh: '老将，取得镇南关大捷', en: 'Veteran general, victor at Zhennan Pass' }, person: 'fengzicai' },
      { name: { zh: '刘铭传', en: 'Liu Mingchuan' }, role: { zh: '抗法守台，台湾首任巡抚', en: 'Defended Taiwan against France; its first governor' }, person: 'liumingchuan' },
    ],
    terms: [
      { term: { zh: '建省', en: 'Making a province' }, def: { zh: '在边疆设立与内地相同的行省，由巡抚管理，加强中央对边疆的统治。', en: 'Setting up a regular province under a governor, as in China proper, to tighten central rule over a frontier.' } },
      { term: { zh: '不败而败', en: 'Defeated without being beaten' }, def: { zh: '指中法战争中清军取得胜利，清政府却签订了有损主权的条约。', en: 'Said of the Sino-French War: the army won, yet the government signed a treaty that hurt China’s sovereignty.' } },
    ],
    sources: [
      {
        quote: { zh: '重新疆者所以保蒙古，保蒙古者所以卫京师。', en: 'Holding Xinjiang protects Mongolia, and protecting Mongolia defends the capital.' },
        cite: { zh: '左宗棠《遵旨统筹全局折》（1877年）', en: 'Zuo Zongtang, memorial “Planning for the Whole Situation, as Commanded” (1877)' },
        gloss: { zh: '左宗棠说明新疆关系整个北方和京城的安全，所以必须收复。', en: 'Zuo explains that the safety of the whole north and of Beijing hung on Xinjiang, so it had to be recovered.' },
      },
    ],
    causes: ['self-strengthening'],
    leads: [],
    textbook: [{ book: 'g8a', unit: 2 }, { book: 'hs1', unit: 5 }],
    themes: ['frontier', 'unity'],
    checks: [
      {
        q: { zh: '左宗棠力主收复新疆，他的主要理由是什么？', en: 'What was Zuo Zongtang’s main argument for recovering Xinjiang?' },
        options: [
          { zh: '新疆盛产鸦片', en: 'Xinjiang produced opium' },
          { zh: '新疆关系到蒙古和京师的安全', en: 'The safety of Mongolia and the capital depended on it' },
          { zh: '新疆是洋务企业最集中的地方', en: 'Most of the Self-Strengthening enterprises were in Xinjiang' },
          { zh: '收复新疆可以换回台湾', en: 'Recovering Xinjiang would win back Taiwan' },
        ],
        answer: 1,
        why: { zh: '“重新疆者所以保蒙古，保蒙古者所以卫京师”——新疆是北方的屏障。', en: '“Holding Xinjiang protects Mongolia… defends the capital” — Xinjiang shielded the north.' },
      },
      {
        q: { zh: '为什么说清朝在中法战争中“不败而败”？', en: 'Why is the Sino-French War called a defeat without being beaten?' },
        options: [
          { zh: '清军在陆上和海上一仗也没有打赢', en: 'The Qing army and navy lost every single battle they fought' },
          { zh: '取胜后清政府仍签订了有损主权的条约', en: 'After winning, the Qing still signed a treaty that hurt its rights' },
          { zh: '法国割占了台湾和澎湖列岛', en: 'France took Taiwan and the Penghu Islands as its prize' },
          { zh: '战争失败直接导致了清朝统治的迅速灭亡', en: 'Defeat in this war led directly and quickly to the fall of Qing rule' },
        ],
        answer: 1,
        why: { zh: '清军在镇南关取胜，清政府却“乘胜即收”，签订《中法新约》，法国势力伸入西南。', en: 'The army won at Zhennan Pass, but the court stopped there and signed a treaty that let France into the south-west.' },
      },
      {
        q: { zh: '新疆、台湾建省的共同意义是什么？', en: 'What did making Xinjiang and Taiwan provinces have in common?' },
        options: [
          { zh: '使它们脱离了清朝管辖', en: 'It took them out of Qing control' },
          { zh: '加强了中央对边疆的管辖和防务', en: 'It strengthened central rule and defence of the frontiers' },
          { zh: '把它们全部开放为对外通商口岸', en: 'It opened them up entirely to foreign trade as treaty ports' },
          { zh: '交给列强共同管理', en: 'It put them under joint foreign control' },
        ],
        answer: 1,
        why: { zh: '建省后由巡抚治理，与内地一体，边疆的管理和防卫都得到加强。', en: 'Run by governors like the provinces of China proper, the frontiers were better governed and defended.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 甲午战争
  {
    id: 'sino-japanese',
    era: 'qing',
    title: { zh: '甲午战争与瓜分狂潮', en: 'The Sino-Japanese War and the scramble for China' },
    span: [1894, 1898],
    question: {
      zh: '经营了三十年洋务的清朝，为什么败给了日本？这场失败给中国带来了什么？',
      en: 'After thirty years of self-strengthening, why did the Qing lose to Japan, and what did the defeat bring?',
    },
    answer: {
      zh: '日本经过明治维新迅速强大，蓄谋已久地发动战争；清朝政治腐败、指挥无能，北洋舰队全军覆没。《马关条约》割让台湾、赔款二亿两，并允许日本在华设厂，中国半殖民地化程度大大加深，列强随即掀起瓜分中国的狂潮，民族危机空前严重。',
      en: 'Japan, quickly strengthened by the Meiji reforms, had long planned the war; the Qing was corrupt and badly led, and the Beiyang Fleet was destroyed. The Treaty of Shimonoseki ceded Taiwan, imposed an indemnity of 200 million taels and let Japan build factories in China. China sank much deeper into semi-colonial status, the powers launched a scramble to carve it up, and the national crisis became graver than ever.',
    },
    maps: [
      { year: 1894, label: { zh: '1894年 · 甲午战争', en: '1894 · war with Japan' } },
      { year: 1898, label: { zh: '1898年 · 瓜分狂潮', en: '1898 · the scramble for China' } },
    ],
    at: [123, 34, 44],
    background: [
      {
        year: 1894,
        text: {
          zh: '日本经过明治维新，国力迅速增强，走上对外侵略扩张的道路，制定了先吞并朝鲜、再侵略中国的“大陆政策”。1894年朝鲜爆发农民起义，朝鲜政府请清朝出兵，日本也趁机派大军进入朝鲜。',
          en: 'Through the Meiji reforms Japan grew strong fast and turned to expansion abroad, adopting a “continental policy” of first taking Korea and then invading China. In 1894 a peasant rising broke out in Korea; the Korean government asked the Qing for troops, and Japan seized the chance to send a large army of its own.',
        },
      },
      {
        text: {
          zh: '1894年7月，日军在朝鲜丰岛海面偷袭清军运兵船，[[jiawu|甲午中日战争]]爆发。这一年是农历甲午年，所以叫甲午战争。日本为这场战争准备多年，清朝却因财政紧张，已多年没有为北洋舰队添置新舰。',
          en: 'In July 1894 Japanese warships ambushed Qing troopships off Pungdo in Korea, and [[jiawu|the Sino-Japanese War]] began. 1894 was a jiawu year in the Chinese calendar, which gives the war its Chinese name. Japan had prepared for this war for years, while the Qing, short of money, had bought no new ships for the Beiyang Fleet for several years.',
        },
      },
    ],
    course: [
      {
        year: 1894,
        text: {
          zh: '1894年9月，北洋舰队与日本舰队在黄海激战。“致远”舰受重伤、弹药将尽，管带邓世昌下令开足马力冲向日舰“吉野”，不幸被鱼雷击中，他与舰上大部分官兵壮烈殉国。战后李鸿章为保存实力，命令北洋舰队躲进威海卫港内。11月，[[l-qing-43|日军攻陷旅顺]]，屠杀全城军民。',
          en: 'In September 1894 the Beiyang Fleet fought the Japanese in the Yellow Sea. With the Zhiyuan badly damaged and nearly out of shells, its captain Deng Shichang ordered it to charge the Japanese cruiser Yoshino at full speed; struck by a torpedo, it sank with him and most of its crew. Afterwards Li Hongzhang, to preserve the fleet, kept it inside Weihaiwei harbour. In November [[l-qing-43|the Japanese took Lüshun]] and massacred its people.',
        },
      },
      {
        year: 1895,
        text: {
          zh: '1895年初，日军从海陆两面围攻威海卫，北洋舰队全军覆没。4月，李鸿章在日本马关与日方签订[[m-qing-1895|《马关条约》]]：割辽东半岛、台湾全岛及所有附属各岛屿、澎湖列岛给日本；赔款白银二亿两；开放沙市、重庆、苏州、杭州为商埠；允许日本在通商口岸开设工厂。',
          en: 'Early in 1895 Japan besieged Weihaiwei by land and sea and the Beiyang Fleet was wiped out. In April Li Hongzhang signed [[m-qing-1895|the Treaty of Shimonoseki]] in Japan: the Liaodong peninsula, Taiwan with all its islands and the Penghu islands were ceded to Japan; an indemnity of 200 million taels was paid; Shashi, Chongqing, Suzhou and Hangzhou were opened; and Japan could build factories in the treaty ports.',
        },
      },
      {
        year: 1895,
        text: {
          zh: '俄、德、法出于自身利益进行干涉，日本被迫放弃辽东半岛，清政府另付三千万两白银“赎辽”。[[maguan|台湾被割让]]的消息传来，台湾军民在刘永福等人率领下奋起抵抗日军的占领，坚持了好几个月。',
          en: 'Russia, Germany and France, for their own interests, made Japan give up Liaodong, and the Qing paid another 30 million taels to “redeem” it. When the news came that [[maguan|Taiwan had been ceded]], its soldiers and people, led by Liu Yongfu and others, rose to resist the Japanese occupation and held out for months.',
        },
      },
    ],
    impact: [
      {
        year: 1897,
        text: {
          zh: '《马关条约》使中国半殖民地化程度大大加深；允许日本设厂，打开了列强对华资本输出的大门。日本的胜利暴露了清朝的虚弱，1897年[[l-qing-47|德国强占胶州湾]]，俄、英、法等国接着强租港湾、划分“势力范围”，掀起瓜分中国的狂潮。',
          en: 'The treaty drove China much deeper into semi-colonial status, and allowing Japanese factories opened the door to foreign capital investment in China. Japan’s victory exposed Qing weakness: in 1897 [[l-qing-47|Germany seized Jiaozhou Bay]], and Russia, Britain, France and others followed, leasing harbours and marking out “spheres of influence” in a scramble to carve up China.',
        },
      },
      {
        text: {
          zh: '国家眼看就要被瓜分，民族危机空前严重。洋务运动的破产说明只学技术救不了中国。一批知识分子开始主张学习西方的政治制度，变法维新的呼声高涨起来。',
          en: 'With the country about to be carved up, the national crisis was graver than ever. The collapse of self-strengthening showed that technique alone could not save China. A group of scholars began to call for Western-style political institutions, and the cry for reform grew loud.',
        },
      },
    ],
    events: ['jiawu', 'l-qing-43', 'm-qing-1895', 'maguan', 'l-qing-47'],
    people: [
      { name: { zh: '邓世昌', en: 'Deng Shichang' }, role: { zh: '“致远”舰管带，黄海海战中殉国', en: 'Captain of the Zhiyuan, killed in the Yellow Sea battle' }, person: 'dengshichang' },
      { name: { zh: '李鸿章', en: 'Li Hongzhang' }, role: { zh: '北洋大臣，签订《马关条约》', en: 'Commissioner for the North; signed the Treaty of Shimonoseki' }, person: 'lihongzhang' },
      { name: { zh: '刘永福', en: 'Liu Yongfu' }, role: { zh: '1895年在台湾率军抗日', en: 'Led resistance to Japan in Taiwan in 1895' }, person: 'liuyongfu' },
    ],
    terms: [
      { term: { zh: '大陆政策', en: 'Continental policy' }, def: { zh: '明治维新后日本制定的以侵略朝鲜、中国为目标的对外扩张政策。', en: 'Japan’s post-Meiji plan for expansion aimed at Korea and China.' } },
      { term: { zh: '势力范围', en: 'Sphere of influence' }, def: { zh: '列强在中国强行划定、由其独占经济和政治特权的地区。', en: 'A region of China in which a single power forced exclusive economic and political privileges for itself.' } },
      { term: { zh: '资本输出', en: 'Capital export' }, def: { zh: '列强在中国开工厂、修铁路、贷款，掠夺资源和廉价劳动力。', en: 'The powers’ building of factories and railways and lending of money in China to exploit its resources and cheap labour.' } },
    ],
    sources: [
      {
        quote: { zh: '世间无物抵春愁，合向苍冥一哭休。四万万人齐下泪，天涯何处是神州？', en: 'Nothing in the world can ease this spring’s grief; I can only cry out to the blue heavens. Four hundred million weep together — where in all the world is China now?' },
        cite: { zh: '谭嗣同《有感一章》（1896年）', en: 'Tan Sitong, A Poem of Feeling (1896)' },
        gloss: { zh: '《马关条约》签订一年后，谭嗣同写下这首诗，表达对国家将被瓜分的悲愤。', en: 'Written a year after the treaty, the poem voices Tan Sitong’s grief and anger that China was being carved up.' },
      },
    ],
    causes: ['self-strengthening'],
    leads: ['reform-1898'],
    textbook: [{ book: 'g8a', unit: 2 }, { book: 'hs1', unit: 5 }],
    themes: ['exchange', 'frontier'],
    checks: [
      {
        q: { zh: '《马关条约》中哪一项最能反映列强对华侵略进入资本输出阶段？', en: 'Which term of the Treaty of Shimonoseki best shows aggression moving into capital export?' },
        options: [
          { zh: '割台湾、澎湖列岛', en: 'Ceding Taiwan and Penghu' },
          { zh: '赔款白银二亿两', en: 'The 200-million-tael indemnity' },
          { zh: '允许日本在北京至山海关沿线驻兵', en: 'Letting Japan station troops from Beijing to Shanhaiguan' },
          { zh: '允许日本在通商口岸开设工厂', en: 'Allowing Japan to build factories in the treaty ports' },
        ],
        answer: 3,
        why: { zh: '在中国开设工厂就是把资本投到中国，利用当地原料和廉价劳动力。在北京至山海关沿线驻兵是1901年《辛丑条约》的内容。', en: 'Building factories in China meant investing capital there to use its materials and cheap labour. Troops along the Beijing–Shanhaiguan line came with the Boxer Protocol of 1901.' },
      },
      {
        q: { zh: '甲午战争后列强掀起瓜分中国狂潮，主要原因是什么？', en: 'Why did the powers launch their scramble for China after this war?' },
        options: [
          { zh: '清朝的虚弱彻底暴露', en: 'The Qing’s weakness was fully exposed' },
          { zh: '清朝主动邀请列强租借港湾', en: 'The Qing invited them to lease harbours' },
          { zh: '中国刚刚取得了中法战争的胜利', en: 'China had just won the war with France' },
          { zh: '列强之间达成了永久和平', en: 'The powers had made lasting peace among themselves' },
        ],
        answer: 0,
        why: { zh: '连新兴的日本都打不过，清朝的衰弱暴露无遗，列强便争相抢夺。', en: 'Unable to beat even newly risen Japan, the Qing stood exposed, and the powers rushed to grab what they could.' },
      },
      {
        q: { zh: '甲午战争的失败对中国人探索救国道路有什么影响？', en: 'How did defeat in this war change Chinese thinking about saving the country?' },
        options: [
          { zh: '人们认为应当恢复闭关锁国，断绝一切对外往来', en: 'People wanted to close the country and cut all foreign ties' },
          { zh: '人们认识到只学技术不够，要求改革政治制度', en: 'People saw technique was not enough and sought political reform' },
          { zh: '人们放弃了一切改革', en: 'People gave up all reform' },
          { zh: '人们认为洋务运动已经大获成功', en: 'People thought self-strengthening had triumphed and should go on' },
        ],
        answer: 1,
        why: { zh: '北洋舰队覆没宣告了洋务运动的破产，维新变法思潮随之兴起。', en: 'The loss of the Beiyang Fleet showed self-strengthening had failed, and the call for reform rose in its place.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 戊戌变法
  {
    id: 'reform-1898',
    era: 'qing',
    title: { zh: '戊戌变法', en: 'The Reform of 1898' },
    span: [1895, 1898],
    question: {
      zh: '维新派想通过变法改变制度、挽救国家，为什么只维持了一百零三天？',
      en: 'The reformers wanted to save the country by changing its institutions. Why did their reform last only 103 days?',
    },
    answer: {
      zh: '甲午战败后，康有为、梁启超等宣传维新思想，1898年光绪帝下诏变法。但维新派力量弱小，依靠的是没有实权的皇帝，以慈禧太后为首的顽固势力十分强大，变法很快被政变扼杀。它虽然失败，却是一次思想启蒙，推动了思想解放。',
      en: 'After the defeat by Japan, Kang Youwei, Liang Qichao and others spread the idea of reform, and in 1898 the Guangxu Emperor decreed it. But the reformers were few and weak and leaned on an emperor without real power, while the conservatives under Empress Dowager Cixi were strong; a coup soon crushed the reform. It failed, but it awakened minds and opened the way to new thinking.',
    },
    maps: [
      { year: 1895, label: { zh: '1895年 · 公车上书', en: '1895 · the examination candidates’ petition' } },
      { year: 1898, label: { zh: '1898年 · 百日维新', en: '1898 · the Hundred Days' } },
    ],
    at: [117.5, 38, 28],
    background: [
      {
        year: 1895,
        text: {
          zh: '1895年《马关条约》签订的消息传到北京，正在北京参加会试的各省举人群情激愤。康有为联合一千多名举人联名上书光绪帝，请求拒和、迁都、变法，史称[[l-qing-45|“公车上书”]]。',
          en: 'In 1895 news of the Treaty of Shimonoseki reached Beijing, where candidates from every province had gathered for the metropolitan examination. Angered, Kang Youwei and more than a thousand of them signed a petition to the Guangxu Emperor asking him to reject the peace, move the capital and reform — [[l-qing-45|the examination candidates’ petition]].',
        },
      },
      {
        year: 1897,
        text: {
          zh: '此后，维新派在北京、上海等地创办报刊、组织学会：梁启超主编《时务报》，严复翻译《天演论》，宣传“物竞天择，适者生存”，警醒国人。1897年[[l-qing-47|德国强占胶州湾]]，瓜分狂潮袭来，变法更显得刻不容缓。',
          en: 'The reformers then founded papers and study societies in Beijing, Shanghai and elsewhere: Liang Qichao edited the Shiwu Bao (Current Affairs), and Yan Fu’s translation Tianyan Lun (Evolution and Ethics) spread the warning that “creatures compete, nature selects, and the fittest survive”. In 1897 [[l-qing-47|Germany seized Jiaozhou Bay]] and the scramble began; reform could not wait.',
        },
      },
    ],
    course: [
      {
        year: 1898,
        text: {
          zh: '1898年6月，光绪帝颁布“明定国是”诏书，宣布[[wuxu|变法]]。新政包括：改革政府机构，裁撤冗员，任用维新人士；鼓励私人兴办工矿企业；开办新式学堂，翻译西方书籍；废除八股文，改试策论；训练新式陆军。',
          en: 'In June 1898 the Guangxu Emperor issued an edict proclaiming [[wuxu|reform]]. The new measures reformed government offices, cut surplus posts and appointed reformers; encouraged private mines and factories; founded new schools and translated Western books; abolished the eight-legged essay in the examinations in favour of essays on policy; and trained a new-style army.',
        },
      },
      {
        text: {
          zh: '变法触动了守旧官僚的利益，遭到强烈反对。9月，慈禧太后发动政变，囚禁光绪帝，下令捉拿维新派。康有为、梁启超逃往国外，谭嗣同等六人被杀，史称“戊戌六君子”。变法只进行了103天，所以又叫“百日维新”。',
          en: 'The reforms threatened conservative officials and met fierce resistance. In September Empress Dowager Cixi staged a coup, imprisoned the emperor and ordered the reformers seized. Kang and Liang fled abroad; Tan Sitong and five others were executed — the “Six Gentlemen of 1898”. The reform had lasted 103 days, hence the name “Hundred Days’ Reform”.',
        },
      },
    ],
    impact: [
      {
        year: 1898,
        text: {
          zh: '变法失败，新政几乎全被废除，只有[[jingshi_dxt|京师大学堂]]保留了下来。失败的原因是维新派力量弱小，脱离群众，又寄希望于没有实权的皇帝，而守旧势力过于强大。它说明在半殖民地半封建的中国，自上而下的改良道路走不通。',
          en: 'The reform failed and almost all its measures were undone; only [[jingshi_dxt|the Imperial University of Peking]] survived. It failed because the reformers were weak and cut off from the people, pinned their hopes on a powerless emperor, and faced conservatives far stronger than themselves. It showed that in semi-colonial, semi-feudal China, reform from the top down could not succeed.',
        },
      },
      {
        text: {
          zh: '戊戌变法是一次爱国救亡运动，也是一次思想启蒙运动，传播了西方的政治学说和科学文化，推动了思想解放。顽固派重新掌权后，民间对列强的不满却在不断积聚，一场更大的风暴即将来临。',
          en: 'The 1898 reform was a patriotic movement to save the nation and also an awakening: it spread Western political ideas, science and culture and freed people’s thinking. With the conservatives back in power, popular anger at the foreign powers kept building, and a greater storm was coming.',
        },
      },
    ],
    events: ['l-qing-45', 'l-qing-47', 'wuxu', 'jingshi_dxt'],
    people: [
      { name: { zh: '康有为', en: 'Kang Youwei' }, role: { zh: '维新派领袖，发动公车上书', en: 'Leader of the reformers, organiser of the petition' }, person: 'kangyouwei' },
      { name: { zh: '梁启超', en: 'Liang Qichao' }, role: { zh: '维新派代表，主编《时务报》', en: 'Reformer and editor of the Shiwu Bao' }, person: 'liangqichao' },
      { name: { zh: '谭嗣同', en: 'Tan Sitong' }, role: { zh: '“戊戌六君子”之一，拒绝出逃而就义', en: 'One of the Six Gentlemen; refused to flee and was executed' }, person: 'tansitong' },
      { name: { zh: '光绪帝', en: 'Guangxu Emperor' }, role: { zh: '下诏变法，政变后被囚禁', en: 'Decreed the reform; imprisoned after the coup' }, person: 'guangxu' },
      { name: { zh: '慈禧太后', en: 'Empress Dowager Cixi' }, role: { zh: '发动政变，扼杀变法', en: 'Staged the coup that ended the reform' }, person: 'cixi' },
    ],
    terms: [
      { term: { zh: '维新派', en: 'Reformers' }, def: { zh: '以康有为、梁启超为代表，主张学习西方政治制度、变法图强的知识分子群体。', en: 'Scholars led by Kang Youwei and Liang Qichao who urged Western-style political reform to strengthen China.' } },
      { term: { zh: '百日维新', en: 'Hundred Days’ Reform' }, def: { zh: '1898年6月至9月光绪帝推行的新政，历时103天。', en: 'The new measures of the Guangxu Emperor from June to September 1898, lasting 103 days.' } },
    ],
    sources: [
      {
        quote: { zh: '各国变法，无不从流血而成……有之，请自嗣同始。', en: 'In every country reform has been won through bloodshed… If blood must flow, let it begin with me.' },
        cite: { zh: '梁启超《谭嗣同传》所记谭嗣同语', en: 'Tan Sitong’s words, recorded in Liang Qichao’s Life of Tan Sitong' },
        gloss: { zh: '政变后谭嗣同拒绝出逃，愿以牺牲唤醒国人。', en: 'After the coup Tan refused to escape, choosing to die to awaken his countrymen.' },
      },
    ],
    causes: ['sino-japanese'],
    leads: ['boxer'],
    textbook: [{ book: 'g8a', unit: 2 }, { book: 'hs1', unit: 5 }],
    themes: ['change', 'culture'],
    checks: [
      {
        q: { zh: '与洋务运动相比，戊戌变法的不同之处主要在于？', en: 'How did the 1898 reform differ most from the Self-Strengthening Movement?' },
        options: [
          { zh: '主张学习西方的政治制度', en: 'It sought Western political institutions' },
          { zh: '主张学习西方的军事技术', en: 'It sought Western military technology' },
          { zh: '主张闭关自守', en: 'It sought to close the country' },
          { zh: '依靠农民起义推翻清朝', en: 'It relied on peasant revolt to overthrow the Qing' },
        ],
        answer: 0,
        why: { zh: '洋务运动只学技术；维新派要求改革制度，进一步走向学习西方。', en: 'Self-strengthening borrowed technique; the reformers wanted to change institutions, going a step further.' },
      },
      {
        q: { zh: '戊戌变法中保留下来的成果是？', en: 'Which result of the 1898 reform survived?' },
        options: [{ zh: '废除八股', en: 'Abolishing the eight-legged essay' }, { zh: '京师大学堂', en: 'The Imperial University of Peking' }, { zh: '裁撤冗员', en: 'Cutting surplus posts' }, { zh: '新式陆军由维新派掌握', en: 'Reformer control of the new army' }],
        answer: 1,
        why: { zh: '政变后新政几乎全被废除，只有京师大学堂保留，后来发展为北京大学。', en: 'After the coup nearly everything was undone except the university, which later became Peking University.' },
      },
      {
        q: { zh: '戊戌变法失败说明了什么？', en: 'What did the failure of the 1898 reform show?' },
        options: [
          { zh: '中国不需要任何改革', en: 'China needed no reform' },
          { zh: '靠无实权的皇帝自上而下改良，走不通', en: 'Top-down reform led by a powerless emperor would fail' },
          { zh: '维新派得到了全国民众的广泛支持，力量强大', en: 'The reformers had wide popular backing and real strength' },
          { zh: '以慈禧太后为首的守旧势力真心支持变法', en: 'Cixi and the conservatives sincerely backed the reform' },
        ],
        answer: 1,
        why: { zh: '维新派力量弱小、脱离群众，守旧势力强大，改良道路被证明行不通。', en: 'The reformers were weak and isolated and the conservatives strong; the path of reform from above proved closed.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 八国联军
  {
    id: 'boxer',
    era: 'qing',
    title: { zh: '八国联军侵华与《辛丑条约》', en: 'The Eight-Nation invasion and the Boxer Protocol' },
    span: [1899, 1901],
    question: {
      zh: '义和团为什么兴起？《辛丑条约》为什么标志着中国完全沦为半殖民地半封建社会？',
      en: 'Why did the Boxers rise, and why does the Boxer Protocol mark China’s full descent into a semi-colonial, semi-feudal society?',
    },
    answer: {
      zh: '列强瓜分和教会势力的扩张激起民众反抗，义和团以“扶清灭洋”为口号兴起。八国联军借口镇压义和团侵华，攻占北京。《辛丑条约》使清政府完全成为列强统治中国的工具——“洋人的朝廷”，中国完全沦为半殖民地半封建社会。',
      en: 'The scramble for China and the spread of foreign missions provoked popular resistance, and the Boxers rose under the slogan “Support the Qing, destroy the foreign”. Using them as a pretext, eight powers invaded and took Beijing. The Boxer Protocol turned the Qing government into the powers’ tool for ruling China — a “foreigners’ court” — and China became fully semi-colonial and semi-feudal.',
    },
    maps: [
      { year: 1899, label: { zh: '1899年 · 义和团兴起', en: '1899 · the Boxers rise' } },
      { year: 1901, label: { zh: '1901年 · 《辛丑条约》', en: '1901 · Boxer Protocol' } },
    ],
    at: [117, 38.5, 24],
    background: [
      {
        year: 1899,
        text: {
          zh: '甲午战争后，列强强租港湾、划分势力范围，外国教会势力也深入内地，一些教士和教民仗势欺压百姓，各地民教冲突不断。德国强占胶州湾后，山东成为矛盾最尖锐的地方。',
          en: 'After 1895 the powers leased harbours and carved out spheres of influence, and foreign missions spread deep inland; some missionaries and converts used their protection to bully their neighbours, and clashes multiplied. After Germany seized Jiaozhou Bay, tensions ran sharpest of all in Shandong.',
        },
      },
      {
        text: {
          zh: '山东、直隶一带流行的民间组织义和拳，逐渐发展成[[ep-yihetuan|义和团]]，提出“扶清灭洋”的口号，烧教堂、拆铁路，矛头直指外国侵略势力。1900年，大批义和团进入北京、天津。',
          en: 'In Shandong and Zhili the popular societies called Yihequan grew into [[ep-yihetuan|the Boxers (Yihetuan)]], whose slogan was “Support the Qing, destroy the foreign”; they burned churches and tore up railways, aiming squarely at foreign aggression. In 1900 they poured into Beijing and Tianjin.',
        },
      },
    ],
    course: [
      {
        year: 1900,
        text: {
          zh: '1900年，英、美、俄、日、法、德、意、奥组成[[baguo|八国联军]]，以镇压义和团为借口，从天津向北京进犯。义和团和部分清军在廊坊、天津等地英勇抵抗，清军将领聂士成在天津战死，但他们敌不过近代化的军队。8月，联军攻入北京，慈禧太后带着光绪帝逃往西安。',
          en: 'In 1900 Britain, the United States, Russia, Japan, France, Germany, Italy and Austria-Hungary formed [[baguo|the Eight-Nation Alliance]] and, claiming to suppress the Boxers, marched from Tianjin on Beijing. Boxers and some Qing troops fought bravely at Langfang, Tianjin and elsewhere — the Qing general Nie Shicheng fell at Tianjin — but could not match modern armies. In August the allies broke into Beijing, and Cixi fled to Xi’an with the Guangxu Emperor.',
        },
      },
      {
        text: {
          zh: '联军在北京烧杀抢掠，大批文物珍宝被劫走。清政府起初想利用义和团对抗列强，北京失陷后却转而下令剿杀义和团。沙俄还趁机单独出兵，侵占了中国东北的大片地区。',
          en: 'The allies killed, burned and looted in Beijing, carrying off great quantities of treasures. The Qing, which had first tried to use the Boxers against the powers, now ordered them wiped out. Russia also sent its own troops and occupied much of north-east China.',
        },
      },
      {
        year: 1901,
        text: {
          zh: '1901年，清政府派李鸿章等与十一国签订[[ep-xinchou|《辛丑条约》]]：赔款白银4.5亿两，分39年还清；划定北京东交民巷为使馆界，由各国驻兵保护，不准中国人居住；拆毁大沽炮台，允许列强在北京到山海关铁路沿线要地驻兵；严禁中国人成立或参加反帝组织。',
          en: 'In 1901 the Qing, represented by Li Hongzhang and others, signed [[ep-xinchou|the Boxer Protocol]] with eleven powers: an indemnity of 450 million taels, paid over 39 years; Dongjiaomin Lane in Beijing became a Legation Quarter guarded by foreign troops, where no Chinese could live; the Dagu forts were razed and foreign troops stationed at key points on the Beijing–Shanhaiguan railway; and Chinese were forbidden to form or join anti-imperialist groups.',
        },
      },
    ],
    impact: [
      {
        year: 1901,
        text: {
          zh: '《辛丑条约》的巨额赔款加重了人民负担；使馆界和驻兵使列强直接控制了京城和通往海上的要道；禁止反帝斗争，等于让清政府替列强镇压人民。清政府完全成为“洋人的朝廷”，中国完全沦为半殖民地半封建社会。',
          en: 'The vast indemnity weighed on the people; the Legation Quarter and garrisons gave the powers direct control of the capital and its road to the sea; banning anti-imperialist struggle made the Qing their policeman over its own people. The Qing became wholly a “foreigners’ court”, and China fully a semi-colonial, semi-feudal society.',
        },
      },
      {
        text: {
          zh: '义和团运动虽有盲目排外的局限，却沉重打击了列强，使它们认识到中国人民不可征服，打击了瓜分中国的图谋。清廷已无可指望，越来越多的人转向推翻清朝的革命。',
          en: 'For all its blind hostility to everything foreign, the Boxer movement struck the powers hard, showed them the Chinese people could not be conquered, and set back their plans to carve China up. With nothing left to hope for from the Qing court, more and more people turned to revolution to overthrow it.',
        },
      },
    ],
    events: ['ep-yihetuan', 'baguo', 'ep-xinchou'],
    people: [
      { name: { zh: '慈禧太后', en: 'Empress Dowager Cixi' }, role: { zh: '掌握清廷实权，北京陷落时西逃', en: 'Real ruler of the Qing, who fled west as Beijing fell' }, person: 'cixi' },
      { name: { zh: '李鸿章', en: 'Li Hongzhang' }, role: { zh: '代表清政府签订《辛丑条约》', en: 'Signed the Boxer Protocol for the Qing' }, person: 'lihongzhang' },
      { name: { zh: '聂士成', en: 'Nie Shicheng' }, role: { zh: '清军将领，在天津抗击联军时战死', en: 'Qing general killed fighting the allies at Tianjin' }, person: 'nieshicheng' },
    ],
    terms: [
      { term: { zh: '义和团', en: 'Boxers (Yihetuan)' }, def: { zh: '由山东、直隶民间组织义和拳发展而来的反帝群众组织，口号是“扶清灭洋”。', en: 'The anti-imperialist popular movement that grew from the Yihequan societies of Shandong and Zhili, under the slogan “Support the Qing, destroy the foreign”.' } },
      { term: { zh: '使馆界', en: 'Legation Quarter' }, def: { zh: '《辛丑条约》在北京划定的外国使馆区，由各国驻兵，中国人不得居住。', en: 'The district of foreign legations in Beijing set by the Boxer Protocol, garrisoned by foreign troops and closed to Chinese residents.' } },
      { term: { zh: '洋人的朝廷', en: 'Foreigners’ court' }, def: { zh: '指《辛丑条约》后清政府完全成为列强统治中国的工具。', en: 'The Qing government after 1901, wholly a tool through which the powers ruled China.' } },
    ],
    sources: [
      {
        quote: { zh: '量中华之物力，结与国之欢心。', en: 'Measure out all of China’s resources, to win the goodwill of the friendly nations.' },
        cite: { zh: '清廷上谕（1901年）', en: 'Qing imperial edict (1901)' },
        gloss: { zh: '清廷公开表示要用全国的财力讨好列强，可见它已成为“洋人的朝廷”。', en: 'The court openly pledged the nation’s wealth to please the powers — proof it had become a “foreigners’ court”.' },
      },
    ],
    causes: ['reform-1898'],
    leads: ['xinhai'],
    textbook: [{ book: 'g8a', unit: 2 }, { book: 'hs1', unit: 5 }],
    themes: ['exchange', 'change'],
    checks: [
      {
        q: { zh: '义和团兴起的主要原因是什么？', en: 'What was the main cause of the Boxers’ rise?' },
        options: [
          { zh: '清政府号召民众学习西方、兴办新式学堂', en: 'The Qing urged people to learn from the West and open new schools' },
          { zh: '列强瓜分和教会势力扩张激起民众反抗', en: 'The scramble for China and the missions’ spread provoked resistance' },
          { zh: '维新派在山东、直隶组织民众发动起义', en: 'The reformers organised a popular rising in Shandong and Zhili' },
          { zh: '太平天国余部重新起事', en: 'Remnants of the Taiping rose again' },
        ],
        answer: 1,
        why: { zh: '民族危机加深、民教冲突激烈，是义和团在山东、直隶兴起的背景。', en: 'Deepening national crisis and bitter clashes with converts lay behind the rise in Shandong and Zhili.' },
      },
      {
        q: { zh: '《辛丑条约》中哪一项使清政府成为替列强镇压人民的工具？', en: 'Which term of the Boxer Protocol made the Qing the powers’ instrument against its own people?' },
        options: [
          { zh: '赔款4.5亿两，以海关等税收作担保', en: 'A 450-million-tael indemnity secured on customs revenue' },
          { zh: '划定使馆界，允许各国派兵保护', en: 'A Legation Quarter guarded by foreign troops' },
          { zh: '严禁中国人成立或参加反帝组织', en: 'Forbidding Chinese to form or join anti-imperialist groups' },
          { zh: '拆毁大沽炮台', en: 'Razing the Dagu forts' },
        ],
        answer: 2,
        why: { zh: '清政府要负责禁止和镇压反帝斗争，等于替列强维持统治秩序。', en: 'The Qing had to forbid and suppress anti-imperialist struggle — in effect keeping order for the powers.' },
      },
      {
        q: { zh: '“量中华之物力，结与国之欢心”反映了清政府怎样的态度？', en: 'What attitude does “measure out China’s resources to win the goodwill of the friendly nations” reveal?' },
        options: [
          { zh: '坚决抵抗列强，维护国家主权', en: 'Firm resistance to the powers in defence of sovereignty' },
          { zh: '依附列强、出卖国家利益', en: 'Subservience to the powers at the nation’s expense' },
          { zh: '支持义和团到底', en: 'Support for the Boxers to the end' },
          { zh: '准备变法维新、学习西方', en: 'Readiness to reform on Western lines' },
        ],
        answer: 1,
        why: { zh: '这道上谕说明清政府已甘心充当“洋人的朝廷”。', en: 'The edict shows the Qing had accepted the role of a “foreigners’ court”.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 辛亥革命
  {
    id: 'xinhai',
    era: 'qing',
    title: { zh: '辛亥革命', en: 'The 1911 Revolution' },
    span: [1894, 1912],
    question: {
      zh: '辛亥革命是怎样推翻清朝的？它改变了什么，又没能改变什么？',
      en: 'How did the 1911 Revolution overthrow the Qing, and what did it change — and fail to change?',
    },
    answer: {
      zh: '孙中山建立革命团体、成立同盟会、提出三民主义，革命党人多次起义；1911年武昌起义成功，各省纷纷独立，1912年中华民国成立，清帝退位。它推翻了统治中国两千多年的君主专制制度，使民主共和观念深入人心；但没有改变半殖民地半封建社会的性质，果实很快被袁世凯窃取。',
      en: 'Sun Yat-sen founded revolutionary societies and then the Tongmenghui and put forward the Three Principles of the People; revolutionaries rose again and again; in 1911 the Wuchang rising succeeded, province after province broke away, the Republic of China was founded in 1912 and the Qing emperor abdicated. The revolution ended more than two thousand years of autocratic monarchy and planted the idea of a democratic republic, but it did not change China’s semi-colonial, semi-feudal nature, and Yuan Shikai soon seized its fruits.',
    },
    maps: [
      { year: 1905, label: { zh: '1905年 · 同盟会成立', en: '1905 · the Tongmenghui founded' } },
      { year: 1911, label: { zh: '1911年 · 武昌起义', en: '1911 · the Wuchang rising' } },
      { year: 1912, label: { zh: '1912年 · 中华民国成立', en: '1912 · the Republic of China' } },
    ],
    at: [118, 31, 52],
    background: [
      {
        year: 1901,
        text: {
          zh: '《辛丑条约》后，清政府为维持统治推行“新政”，1905年[[keju_end|废除科举制]]，1906年宣布“预备立宪”。但新政加重了百姓负担，“立宪”迟迟不兑现。民族危机日益严重，越来越多的人认识到，不推翻清朝就无法救国。',
          en: 'After 1901 the Qing launched “New Policies” to keep its hold: in 1905 [[keju_end|it abolished the civil examinations]], and in 1906 it promised to prepare a constitution. But the reforms added to the people’s burdens and the constitution kept being put off. As the national crisis deepened, more and more people concluded that China could not be saved without overthrowing the Qing.',
        },
      },
      {
        year: 1905,
        text: {
          zh: '1894年，孙中山在檀香山建立兴中会，提出“驱除鞑虏，恢复中华，创立合众政府”。1905年，革命团体在东京联合成立[[tongmenghui|中国同盟会]]，孙中山任总理，并把纲领阐发为三民主义：民族、民权、民生。',
          en: 'In 1894 Sun Yat-sen founded the Revive China Society in Honolulu, calling to “drive out the Manchus, restore China and found a republican government”. In 1905 the revolutionary groups united in Tokyo as [[tongmenghui|the Tongmenghui (Revolutionary Alliance)]], with Sun as leader, and he set out its programme as the Three Principles of the People: nationalism, democracy and the people’s livelihood.',
        },
      },
    ],
    course: [
      {
        year: 1911,
        text: {
          zh: '同盟会成立后，革命党人发动了多次武装起义；1907年，秋瑾在绍兴准备起义，事情败露后被害。1911年4月，黄兴领导[[huanghuagang|广州起义]]，失败后烈士遗骸葬于黄花岗。5月，清政府宣布“铁路国有”，把民间集资修筑的铁路权出卖给列强，四川爆发[[l-qing-55|保路运动]]，清政府调湖北新军入川镇压。',
          en: 'After 1905 the revolutionaries launched one armed rising after another; in 1907 Qiu Jin was preparing a rising at Shaoxing when the plot was discovered, and she was executed. In April 1911 Huang Xing led [[huanghuagang|the Guangzhou rising]]; it failed, and its martyrs were buried at Huanghuagang. In May the Qing announced it would nationalise the railways — selling to the foreign powers the rights to lines being built with Chinese private money — and [[l-qing-55|the Railway Protection Movement]] broke out in Sichuan; the government sent Hubei’s New Army into Sichuan to crush it.',
        },
      },
      {
        year: 1911,
        text: {
          zh: '湖北新军调走后武昌空虚。1911年10月10日，新军中的革命党人发动[[wuchang|武昌起义]]，占领武昌，成立湖北军政府。各省纷纷响应，一个多月内十几个省宣布独立。这一年是农历辛亥年，史称辛亥革命。',
          en: 'With much of the Hubei New Army gone, Wuchang lay exposed. On 10 October 1911 revolutionaries inside the New Army launched [[wuchang|the Wuchang rising]], took the city and set up a Hubei military government. Other provinces answered; within little more than a month more than ten had declared independence. 1911 was a xinhai year, so this is called the Xinhai Revolution.',
        },
      },
      {
        year: 1912,
        text: {
          zh: '1912年1月1日，孙中山在南京就任临时大总统，[[roc_found|中华民国成立]]。2月，[[l-roc-1|清帝溥仪退位]]，清朝统治结束。3月，南京临时政府颁布《中华民国临时约法》，规定“中华民国之主权，属于国民全体”，以法律形式肯定了民主共和制度。',
          en: 'On 1 January 1912 Sun Yat-sen took office in Nanjing as provisional president and [[roc_found|the Republic of China was founded]]. In February [[l-roc-1|the last emperor, Puyi, abdicated]], ending Qing rule. In March the Nanjing provisional government issued the Provisional Constitution, which declared that “the sovereignty of the Republic of China belongs to the whole people” and wrote the democratic republic into law.',
        },
      },
    ],
    impact: [
      {
        year: 1912,
        text: {
          zh: '辛亥革命推翻了清朝的统治，结束了统治中国两千多年的君主专制制度，建立了资产阶级共和国，使民主共和观念深入人心，也为民族资本主义的发展创造了条件。',
          en: 'The 1911 Revolution overthrew the Qing, ended more than two thousand years of autocratic monarchy, set up a bourgeois republic, planted the idea of democracy and the republic deep in people’s minds, and opened the way for Chinese-owned capitalism to grow.',
        },
      },
      {
        text: {
          zh: '但革命没有改变中国半殖民地半封建社会的性质。清帝退位后，孙中山被迫辞职，手握北洋军的袁世凯在北京就任临时大总统。共和的招牌挂了起来，袁世凯会把它引向哪里？',
          en: 'But the revolution did not change China’s semi-colonial, semi-feudal nature. After the abdication Sun was forced to step down, and Yuan Shikai, master of the Beiyang Army, became provisional president in Beijing. The republic had its sign over the door — where would Yuan take it?',
        },
      },
    ],
    events: ['keju_end', 'tongmenghui', 'huanghuagang', 'l-qing-55', 'wuchang', 'roc_found', 'l-roc-1'],
    people: [
      { name: { zh: '孙中山', en: 'Sun Yat-sen' }, role: { zh: '革命先行者，提出三民主义，任临时大总统', en: 'Pioneer of the revolution, author of the Three Principles, provisional president' }, person: 'sunzhongshan' },
      { name: { zh: '黄兴', en: 'Huang Xing' }, role: { zh: '同盟会领导人，领导广州起义', en: 'Tongmenghui leader who led the Guangzhou rising' }, person: 'huangxing' },
      { name: { zh: '秋瑾', en: 'Qiu Jin' }, role: { zh: '女革命家，1907年在绍兴就义', en: 'Woman revolutionary, executed at Shaoxing in 1907' }, person: 'qiujin' },
      { name: { zh: '袁世凯', en: 'Yuan Shikai' }, role: { zh: '北洋军首领，窃取革命果实', en: 'Head of the Beiyang Army, who seized the revolution’s fruits' }, person: 'yuanshikai' },
    ],
    terms: [
      { term: { zh: '三民主义', en: 'Three Principles of the People' }, def: { zh: '孙中山提出的民族、民权、民生主义：推翻清朝、建立民国、平均地权。', en: 'Sun Yat-sen’s nationalism, democracy and livelihood: overthrow the Qing, found a republic, equalise land rights.' } },
      { term: { zh: '中国同盟会', en: 'Tongmenghui' }, def: { zh: '1905年在东京成立，是中国第一个全国性的资产阶级革命政党。', en: 'Founded in Tokyo in 1905, China’s first nationwide bourgeois revolutionary party.' } },
      { term: { zh: '《中华民国临时约法》', en: 'Provisional Constitution' }, def: { zh: '1912年颁布，是中国历史上第一部具有资产阶级共和国宪法性质的法典。', en: 'Issued in 1912, China’s first law with the character of a bourgeois-republican constitution.' } },
    ],
    sources: [
      {
        quote: { zh: '驱除鞑虏，恢复中华，创立民国，平均地权。', en: 'Drive out the Manchus, restore China, found a republic, equalise land rights.' },
        cite: { zh: '中国同盟会纲领（1905年）', en: 'Programme of the Tongmenghui (1905)' },
        gloss: { zh: '这十六个字就是三民主义的雏形：推翻清朝、建立共和、解决土地问题。', en: 'These sixteen characters are the Three Principles in outline: end the Qing, found a republic, settle the land question.' },
      },
    ],
    causes: ['boxer'],
    leads: ['beiyang'],
    textbook: [{ book: 'g8a', unit: 3 }, { book: 'hs1', unit: 6 }],
    themes: ['change', 'unity'],
    checks: [
      {
        q: { zh: '清政府调湖北新军入川，为什么为武昌起义创造了条件？', en: 'Why did sending the Hubei New Army into Sichuan open the way for the Wuchang rising?' },
        options: [
          { zh: '新军到四川后随即加入了保路运动的行列', en: 'The New Army went over to the railway protection movement in Sichuan' },
          { zh: '武昌兵力空虚，革命党人得以起事', en: 'Wuchang was left weakly held, so the revolutionaries could act' },
          { zh: '清政府因此宣布退位', en: 'It made the Qing abdicate' },
          { zh: '列强因此支持革命', en: 'It made the powers back the revolution' },
        ],
        answer: 1,
        why: { zh: '保路运动牵制了清军，武昌防守削弱，新军中的革命党人抓住了时机。', en: 'The Sichuan movement drew Qing troops away; with Wuchang weakened, revolutionaries in the New Army seized their moment.' },
      },
      {
        q: { zh: '辛亥革命最重要的历史功绩是什么？', en: 'What was the 1911 Revolution’s greatest achievement?' },
        options: [
          { zh: '彻底改变了中国半殖民地半封建社会的性质', en: 'It wholly changed China’s semi-colonial, semi-feudal nature' },
          { zh: '结束了两千多年的君主专制制度', en: 'It ended more than two thousand years of autocratic monarchy' },
          { zh: '废除了所有不平等条约', en: 'It abolished all unequal treaties' },
          { zh: '使孙中山长期执掌全国政权', en: 'It kept Sun Yat-sen in power for many years' },
        ],
        answer: 1,
        why: { zh: '它推翻了帝制、建立共和；但社会性质没有改变，不平等条约也依然存在。', en: 'It ended the monarchy and founded a republic, but China’s social nature and the unequal treaties remained.' },
      },
      {
        q: { zh: '《中华民国临时约法》规定“中华民国之主权，属于国民全体”，这体现了什么原则？', en: 'The Provisional Constitution declares that “the sovereignty of the Republic of China belongs to the whole people”. What principle does this express?' },
        options: [
          { zh: '君权神授', en: 'The divine right of kings' },
          { zh: '主权在民', en: 'Sovereignty of the people' },
          { zh: '中体西用', en: 'Chinese substance, Western use' },
          { zh: '扶清灭洋', en: 'Support the Qing, destroy the foreign' },
        ],
        answer: 1,
        why: { zh: '《临时约法》规定主权属于全体国民，否定了皇帝独占国家权力。', en: 'The Provisional Constitution placed sovereignty in the people, denying any emperor sole power.' },
      },
    ],
  },
];
