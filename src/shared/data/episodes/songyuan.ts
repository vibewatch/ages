import type { Episode } from '../types.ts';

/** 辽宋夏金元：北宋建立 → 辽宋 → 西夏 → 变法 → 金 → 宋金对峙 → 宋代经济、文化 → 蒙古与元 (docs/design/episodes.md). */
export const SONGYUAN: Episode[] = [
  {
    id: 'song-founding',
    era: 'bsong',
    title: { zh: '北宋的建立与重文轻武', en: 'The founding of Northern Song: civil rule over the military' },
    span: [960, 997],
    question: {
      zh: '五代时武将带兵夺位的事一再发生，宋朝用什么办法结束了这种局面？又为此付出了什么代价？',
      en: 'Under the Five Dynasties generals seized the throne again and again. How did Song end this, and what did it cost?',
    },
    answer: {
      zh: '赵匡胤通过陈桥兵变建立宋朝后，用“杯酒释兵权”收回禁军大将的兵权，又把地方的兵权、财权和行政权收归中央，分散宰相的权力，重用文臣。武将割据从此消失，但官员和军队越来越多，机构重叠，军队战斗力下降。',
      en: 'After Zhao Kuangyin founded Song through the Chenqiao mutiny, he took command away from his senior generals over “a cup of wine”, brought the troops, revenues and government of the provinces under the court, divided the chief minister’s powers and relied on civil officials. Warlord rule vanished, but officials and soldiers multiplied, offices overlapped and the army lost its fighting edge.',
    },
    maps: [
      { year: 960, label: { zh: '960年 · 北宋建立', en: '960 · Northern Song founded' } },
      { year: 979, label: { zh: '979年 · 北汉灭亡', en: '979 · Northern Han falls' } },
    ],
    at: [114.5, 32.5, 46],
    background: [
      {
        year: 959,
        text: {
          zh: '唐末以来，节度使掌握一方的军队、财赋和民政。五代五十多年里换了五个朝代，几乎都是武将带兵夺来的；北方的契丹又占据着[[yanyun_sixteen|燕云十六州]]。后周世宗柴荣整顿禁军，[[m-wudai-959|北伐契丹]]，局面开始好转，可他在959年病逝，继位的是年幼的儿子。',
          en: 'Since the late Tang, military governors had controlled the troops, revenues and people of whole regions. In just over fifty years the Five Dynasties went through five ruling houses, nearly all seized by generals at the head of armies, while the Khitans to the north held the [[yanyun_sixteen|Sixteen Prefectures of Yan and Yun]]. Emperor Shizong of Later Zhou reorganised the palace army and [[m-wudai-959|marched against the Khitans]], and things began to improve, but he died in 959, leaving a young son on the throne.',
        },
      },
      {
        year: 960,
        text: {
          zh: '960年，禁军统帅赵匡胤率军出征，走到开封城外的陈桥驿时，部下把黄袍披在他身上，拥立他做皇帝。他回师开封，后周小皇帝让位，[[song_found|北宋建立]]，赵匡胤就是宋太祖。他心里明白：自己能这样得天下，别的将领也能这样夺天下。',
          en: 'In 960 Zhao Kuangyin, commander of the palace army, led his troops out of Kaifeng. At the Chenqiao post station his officers threw a yellow imperial robe over him and proclaimed him emperor. He marched back, the boy emperor of Later Zhou gave way, and [[song_found|Northern Song was founded]], with Zhao as Emperor Taizu. He knew well that any other general could take the throne the way he had.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '宋太祖先解决禁军大将。961年，他设宴招待石守信等握有兵权的老将，劝他们交出兵权，多买田宅，安享富贵，史称“杯酒释兵权”。此后，统领军队和调动军队的权力被分开，调兵权归枢密院，将领又经常调换，将领再难拥兵自重。',
          en: 'Taizu dealt first with the great generals of the palace army. In 961 he held a banquet for Shi Shouxin and other veteran commanders and persuaded them to give up their commands and enjoy their wealth on estates of their own — “releasing military power over a cup of wine”. From then on, commanding troops and moving them were separate powers, the right to move them lay with the Bureau of Military Affairs, and generals were rotated often, so none could build a private army.',
        },
      },
      {
        text: {
          zh: '在地方，宋太祖采纳谋臣赵普的建议，削弱节度使的权力：朝廷派文臣担任知州，又[[l-beisong-2|在各州设通判]]分知州之权；各路设转运使，把地方财赋运往中央；地方精兵挑入禁军。在中央，参知政事、枢密使、三司使分掉了宰相的行政、军事和财政大权。科举录取人数扩大，[[l-beisong-3|殿试]]成为定制，读书人成了朝廷最主要的依靠。',
          en: 'In the provinces Taizu followed his adviser Zhao Pu and cut the governors down: the court sent civil officials to govern the prefectures and [[l-beisong-2|placed a vice-prefect in each]] to share and check their power; fiscal commissioners shipped local revenue to the capital; the best local soldiers were drafted into the palace army. At court, the vice-chief minister, the head of the Bureau of Military Affairs and the finance commissioner divided the chief minister’s civil, military and financial powers. The examinations took far more candidates, the [[l-beisong-3|palace examination]] became a fixed stage, and educated men became the court’s main support.',
        },
      },
      {
        year: 979,
        text: {
          zh: '统一战争按“先南后北”进行：宋军[[m-beisong-965|攻灭后蜀]]，[[m-beisong-975|攻破金陵灭南唐]]，[[m-beisong-978|吴越纳土归宋]]。979年，宋太宗赵光义[[m-beisong-979|亲征太原，北汉灭亡]]，五代十国的分裂局面基本结束。但燕云十六州仍在契丹手中。',
          en: 'Unification went “south first, then north”: Song armies [[m-beisong-965|conquered Later Shu]], [[m-beisong-975|took Jinling and ended Southern Tang]], and [[m-beisong-978|Wuyue handed over its lands]]. In 979 Emperor Taizong (Zhao Guangyi) [[m-beisong-979|led the attack on Taiyuan and Northern Han fell]], essentially ending the division of the Five Dynasties and Ten Kingdoms. But the Sixteen Prefectures stayed in Khitan hands.',
        },
      },
    ],
    impact: [
      {
        year: 997,
        text: {
          zh: '这些措施让地方再也无力对抗朝廷，宋朝再没有出现藩镇割据，社会比较安定，读书人地位提高，为经济和文化的繁荣创造了条件。997年，宋[[m-beisong-997|分全国为十五路]]，地方行政都在中央的掌握之中。',
          en: 'These measures left the provinces unable to defy the court; Song never again saw regional warlords, society was fairly stable and educated men rose in standing, preparing the ground for economic and cultural flowering. In 997 Song [[m-beisong-997|divided the realm into fifteen circuits]], all firmly under the court.',
        },
      },
      {
        text: {
          zh: '代价也随之而来：机构重叠，官员越来越多；朝廷集中供养大量军队，军队庞大而战斗力下降；办事互相牵制，效率低下。冗官、冗兵又带来冗费。面对北方强大的契丹，这样的宋朝能守住边境吗？',
          en: 'The price followed: overlapping offices and ever more officials; a huge army kept by the court that fought poorly; checks on every office that slowed all business. Surplus officials and soldiers meant surplus spending. Facing the powerful Khitans in the north, could such a Song hold its frontier?',
        },
      },
    ],
    events: ['yanyun_sixteen', 'm-wudai-959', 'song_found', 'l-beisong-2', 'l-beisong-3', 'm-beisong-965', 'm-beisong-975', 'm-beisong-978', 'm-beisong-979', 'm-beisong-997'],
    people: [
      { name: { zh: '赵匡胤', en: 'Zhao Kuangyin' }, role: { zh: '宋太祖，发动陈桥兵变建立宋朝', en: 'Emperor Taizu, who founded Song by the Chenqiao mutiny' }, person: 'zhaokuangyin' },
      { name: { zh: '赵光义', en: 'Zhao Guangyi' }, role: { zh: '宋太宗，灭北汉，完成统一', en: 'Emperor Taizong, who ended Northern Han and completed unification' }, person: 'zhaoguangyi' },
      { name: { zh: '柴荣', en: 'Chai Rong' }, role: { zh: '后周世宗，整顿禁军，为统一打下基础', en: 'Emperor Shizong of Later Zhou, who rebuilt the palace army and paved the way to unity' }, person: 'chairong' },
      { name: { zh: '赵普', en: 'Zhao Pu' }, role: { zh: '宋初宰相，主张收回节度使的权力', en: 'Early Song chief minister who urged taking power from the governors' }, person: 'zhaopu' },
    ],
    terms: [
      { term: { zh: '杯酒释兵权', en: 'Releasing military power over a cup of wine' }, def: { zh: '宋太祖在宴席上劝禁军大将交出兵权的事件，是宋初收兵权的开端。', en: 'Taizu’s banquet at which he persuaded the palace army’s generals to give up their commands; the start of Song’s recovery of military power.' } },
      { term: { zh: '通判', en: 'Vice-prefect (tongpan)' }, def: { zh: '宋朝派到各州的官员，与知州共同处理政务，互相牵制。', en: 'An official sent to every prefecture to share its business with the prefect and check him.' } },
      { term: { zh: '冗官、冗兵、冗费', en: 'Surplus officials, soldiers and spending' }, def: { zh: '北宋中期官员过多、军队过多、开支过大的问题，是宋初集权措施的副作用。', en: 'Too many officials, too many soldiers and too much spending in mid-Northern Song: side effects of the early centralising measures.' } },
    ],
    sources: [
      {
        quote: { zh: '惟稍夺其权，制其钱谷，收其精兵，则天下自安矣。', en: 'Only take away their power step by step, control their money and grain, and gather in their best troops, and the realm will be at peace of itself.' },
        cite: { zh: '赵普语，见李焘《续资治通鉴长编》·建隆二年（961年）', en: 'Zhao Pu, in Li Tao, Long Draft Continuing the Comprehensive Mirror, year 961' },
        gloss: { zh: '赵普的三条建议——夺权、管钱粮、收精兵——正是宋初削弱节度使、加强中央集权的思路。', en: 'Zhao Pu’s three points — power, money and grain, the best troops — are exactly how early Song weakened the governors and strengthened the centre.' },
      },
      {
        quote: { zh: '卧榻之侧，岂容他人鼾睡乎！', en: 'How can I let another man snore beside my bed?' },
        cite: { zh: '宋太祖语，见李焘《续资治通鉴长编》·开宝八年（975年）', en: 'Emperor Taizu, in Li Tao, Long Draft Continuing the Comprehensive Mirror, year 975' },
        gloss: { zh: '宋太祖用这句话回答南唐的求和，表明他决心消灭各地割据政权、实现统一。', en: 'Taizu’s reply to Southern Tang’s plea for peace: he was set on ending every separate regime and uniting the land.' },
      },
    ],
    causes: ['wudai'],
    leads: ['liao-song', 'song-economy', 'song-culture', 'song-reform'],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['unity'],
    checks: [
      {
        q: { zh: '宋太祖“杯酒释兵权”，主要是为了解决什么问题？', en: 'What problem was Taizu’s “cup of wine” mainly meant to solve?' },
        options: [
          { zh: '武将拥兵夺取皇位', en: 'Generals using their armies to seize the throne' },
          { zh: '契丹军队南下侵扰', en: 'Khitan armies raiding from the north' },
          { zh: '国家钱粮不足', en: 'The state running short of money and grain' },
          { zh: '农民起义此起彼伏', en: 'Peasant uprisings breaking out all over the realm' },
        ],
        answer: 0,
        why: { zh: '五代时武将带兵篡位屡见不鲜，宋太祖自己也是这样上台的，所以先收回大将的兵权。', en: 'Under the Five Dynasties generals often took the throne by force — Taizu had done so himself — so he took away his generals’ commands first.' },
      },
      {
        q: { zh: '下列哪一项是宋初加强中央集权带来的消极后果？', en: 'Which was a harmful result of early Song centralisation?' },
        options: [
          { zh: '藩镇割据更加严重，地方难以控制', en: 'Regional warlords grew stronger and harder to control' },
          { zh: '官员和军队过多，军队战斗力下降', en: 'Too many officials and soldiers, and a weaker army' },
          { zh: '宰相权力过大，威胁皇权', en: 'The chief minister grew powerful enough to threaten the throne' },
          { zh: '科举制度被废除', en: 'The examinations were abolished' },
        ],
        answer: 1,
        why: { zh: '集权措施消除了割据，分散了相权，扩大了科举；但也造成冗官冗兵、战斗力下降。', en: 'Centralisation ended warlordism, divided the minister’s power and widened the examinations — but it bred surplus officials and soldiers and a weaker army.' },
      },
      {
        q: { zh: '赵普建议“稍夺其权，制其钱谷，收其精兵”，这里的“其”指的是谁？', en: 'Zhao Pu advised “take away their power step by step, control their money and grain, gather in their best troops”. Who are “they”?' },
        options: [
          { zh: '地方的节度使', en: 'The regional military governors' },
          { zh: '朝中的宰相', en: 'The chief ministers at court' },
          { zh: '北方的契丹', en: 'The Khitans in the north' },
          { zh: '科举出身的文官', en: 'Officials chosen by examination' },
        ],
        answer: 0,
        why: { zh: '唐末五代的乱局源于节度使权力太大，赵普的三条建议都是针对节度使的。', en: 'The chaos of the late Tang and Five Dynasties came from over-mighty governors; all three points aim at them.' },
      },
    ],
  },
  {
    id: 'liao-song',
    era: 'liao',
    title: { zh: '辽宋和战与澶渊之盟', en: 'Liao and Song: war and the Treaty of Chanyuan' },
    span: [916, 1005],
    question: {
      zh: '宋辽之间打了二十多年仗，最后为什么选择议和？澶渊之盟带来了什么？',
      en: 'Song and Liao fought for over twenty years. Why did they finally make peace, and what did the Treaty of Chanyuan bring?',
    },
    answer: {
      zh: '宋朝几次北伐想收复燕云十六州，都被辽军击败；辽军南下深入，也难以取胜。1005年双方订立澶渊之盟，宋每年给辽银、绢，换来此后一百多年的和平，边境贸易兴旺，契丹与汉族的交往更加密切。',
      en: 'Song’s attempts to win back the Sixteen Prefectures were all beaten off by Liao, and Liao’s deep thrust south could not win either. In 1005 the two signed the Treaty of Chanyuan: Song paid Liao silver and silk each year and gained over a century of peace, border trade flourished, and Khitans and Han drew closer.',
    },
    maps: [
      { year: 916, label: { zh: '916年 · 契丹建国', en: '916 · the Khitan state' } },
      { year: 979, label: { zh: '979年 · 宋辽对峙', en: '979 · Song faces Liao' } },
      { year: 1005, label: { zh: '1005年 · 澶渊之盟', en: '1005 · Treaty of Chanyuan' } },
    ],
    at: [117, 41, 40],
    background: [
      {
        year: 916,
        text: {
          zh: '契丹人长期在辽河上游一带游牧渔猎。唐末中原大乱，首领耶律阿保机统一契丹各部，916年[[liao_found|建立契丹国]]，又命人[[l-wudai-5|创制契丹文字]]，向东[[m-wudai-926|攻灭渤海]]。契丹从此成为北方最强大的力量。',
          en: 'The Khitans had long herded, hunted and fished along the upper Liao River. As the Tang heartland fell into chaos, their leader Yelü Abaoji united the Khitan tribes, [[liao_found|founded the Khitan state]] in 916, had a [[l-wudai-5|Khitan script created]] and [[m-wudai-926|destroyed Balhae]] to the east. The Khitans became the strongest power in the north.',
        },
      },
      {
        year: 947,
        text: {
          zh: '936年，石敬瑭以[[yanyun_sixteen|燕云十六州]]换取契丹出兵相助，契丹得到长城一线的险要，可以居高临下进入华北平原。947年契丹一度[[m-wudai-947|攻入开封]]，改国号为辽。辽“因俗而治”：北面官按契丹旧俗管理部族，南面官仿照唐制治理汉人。',
          en: 'In 936 Shi Jingtang traded the [[yanyun_sixteen|Sixteen Prefectures]] for Khitan help, handing them the passes along the Great Wall and an open road down onto the North China Plain. In 947 the Khitans briefly [[m-wudai-947|took Kaifeng]] and renamed their state Liao. Liao ruled “by each people’s customs”: a Northern administration governed the tribes in the Khitan way, a Southern one governed the Han on the Tang model.',
        },
      },
    ],
    course: [
      {
        year: 979,
        text: {
          zh: '979年宋太宗灭北汉后，想乘胜收复燕云，直扑幽州，却[[l-beisong-4|在高梁河大败]]。986年宋军分路[[l-beisong-6|雍熙北伐]]，又被辽军击败，名将杨业力战被俘，绝食而死。从此宋朝在北方转为防守。',
          en: 'In 979, fresh from conquering Northern Han, Taizong drove on Youzhou to win back the prefectures but was [[l-beisong-4|routed at the Gaoliang River]]. In 986 Song armies marched north again in the [[l-beisong-6|Yongxi campaign]] and were beaten once more; the famous general Yang Ye was captured after a desperate fight and starved himself to death. From then on Song stood on the defensive in the north.',
        },
      },
      {
        year: 1004,
        text: {
          zh: '1004年，辽圣宗和萧太后率大军南下，一直打到黄河边的澶州城下。朝中有人主张迁都南逃，宰相寇准力劝宋真宗亲征。辽军主将萧挞凛在澶州城下被宋军的床子弩射中身亡；真宗随后渡过黄河，登上澶州北城城楼，宋军士气大振。辽军孤军深入，宋也无心久战，双方开始议和。',
          en: 'In 1004 Emperor Shengzong of Liao and the Empress Dowager Xiao led a great army south, right up to Chanzhou on the Yellow River. Some courtiers urged moving the capital south; the chief minister Kou Zhun pressed Emperor Zhenzong to take the field himself. The Liao commander Xiao Talin was killed below Chanzhou by a bolt from a Song siege crossbow; then Zhenzong crossed the Yellow River and appeared on the walls of Chanzhou’s northern town, and Song morale soared. Liao was far from home, Song had no wish to fight on, and talks began.',
        },
      },
      {
        year: 1005,
        text: {
          zh: '1005年初，双方[[chanyuan|订立和约]]：宋每年给辽银十万两、绢二十万匹，称为“岁币”；两国约为兄弟之国，沿边各守疆界。澶州又名澶渊，所以这次和约史称“澶渊之盟”。',
          en: 'Early in 1005 the two sides [[chanyuan|made peace]]: Song would give Liao 100,000 taels of silver and 200,000 bolts of silk a year — the “annual payments” — the two states would be brothers, and each would keep to its side of the border. Chanzhou was also called Chanyuan, hence “the Treaty of Chanyuan”.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '此后宋辽之间一百多年没有大的战争。双方在边境设立榷场互市，宋的茶叶、丝织品、瓷器流入辽地，辽的牛羊、皮毛进入宋境，使者往来不断。岁币对宋是一笔负担，但比连年战争的耗费要少得多；和平也让契丹与汉族的交流更加密切。',
          en: 'For more than a century afterwards there was no major war between Song and Liao. Border markets opened; Song tea, silk and porcelain went north, Liao cattle, sheep and furs came south, and envoys came and went. The payments weighed on Song, but far less than years of war would have; and peace drew Khitans and Han closer together.',
        },
      },
      {
        text: {
          zh: '但燕云十六州没有收回，宋的北方门户依旧敞开，只能长期驻扎重兵。就在宋辽讲和前后，西北的党项人正在崛起；而养兵和岁币的开支，又让宋朝的财政越来越紧张。',
          en: 'But the Sixteen Prefectures were never recovered; Song’s northern door stayed open and had to be guarded by huge garrisons. Around the time of the peace the Tangut people in the northwest were rising, and the cost of the army and the payments squeezed Song’s finances ever tighter.',
        },
      },
    ],
    events: ['liao_found', 'l-wudai-5', 'm-wudai-926', 'yanyun_sixteen', 'm-wudai-947', 'l-beisong-4', 'l-beisong-6', 'chanyuan'],
    people: [
      { name: { zh: '耶律阿保机', en: 'Yelü Abaoji' }, role: { zh: '契丹首领，建立契丹国（辽）', en: 'Khitan leader who founded the Khitan state (Liao)' }, person: 'abaoji' },
      { name: { zh: '萧太后（萧绰）', en: 'Empress Dowager Xiao (Xiao Chuo)' }, role: { zh: '辽圣宗之母，主持辽的朝政，率军南下', en: 'Mother of Shengzong, who ran Liao’s government and led the march south' }, person: 'xiaochuo' },
      { name: { zh: '寇准', en: 'Kou Zhun' }, role: { zh: '北宋宰相，力劝宋真宗亲征澶州', en: 'Song chief minister who urged Zhenzong to go to Chanzhou' }, person: 'kouzhun' },
      { name: { zh: '宋真宗', en: 'Emperor Zhenzong' }, role: { zh: '北宋皇帝，与辽订立澶渊之盟', en: 'Song emperor who made the Treaty of Chanyuan' }, person: 'songzhenzong' },
      { name: { zh: '杨业', en: 'Yang Ye' }, role: { zh: '北宋名将，雍熙北伐中被俘殉国', en: 'Song general who died a captive in the Yongxi campaign' }, person: 'yangye' },
    ],
    terms: [
      { term: { zh: '南北面官制', en: 'Northern and Southern administrations' }, def: { zh: '辽的双轨制度：北面官管理契丹等游牧部族，南面官管理汉人。', en: 'Liao’s two-track government: a Northern administration for the Khitan and other tribes, a Southern one for the Han.' } },
      { term: { zh: '岁币', en: 'Annual payments' }, def: { zh: '宋按和约每年送给辽（后来也给金）的银、绢。', en: 'The silver and silk Song paid Liao (and later Jin) every year under treaty.' } },
      { term: { zh: '榷场', en: 'Border market (quechang)' }, def: { zh: '宋与辽、西夏、金在边境设立的由官府管理的贸易市场。', en: 'Government-run markets on the borders between Song and Liao, Xia and Jin.' } },
    ],
    sources: [
      {
        quote: { zh: '沿边州军，各守疆界，两地人户，不得交侵。', en: 'The border prefectures and garrisons shall each keep to their bounds; the people of the two lands shall not raid each other.' },
        cite: { zh: '宋真宗致辽誓书，见李焘《续资治通鉴长编》·景德元年', en: 'Zhenzong’s oath letter to Liao, in Li Tao, Long Draft Continuing the Comprehensive Mirror, Jingde 1' },
        gloss: { zh: '和约的核心是划定疆界、互不侵扰，这正是此后宋辽长期和平的基础。', en: 'The heart of the treaty was fixed borders and no raids — the basis of the long peace that followed.' },
      },
    ],
    causes: ['song-founding'],
    leads: ['xixia', 'song-reform', 'jin-rise'],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['frontier'],
    checks: [
      {
        q: { zh: '澶渊之盟以后，宋辽关系的主要特点是什么？', en: 'What mainly marked Song–Liao relations after the Treaty of Chanyuan?' },
        options: [
          { zh: '长期和平，贸易发展', en: 'Long peace and growing trade' },
          { zh: '宋收复了燕云十六州', en: 'Song recovered the Sixteen Prefectures' },
          { zh: '辽向宋称臣纳贡', en: 'Liao became Song’s vassal' },
          { zh: '双方连年交战', en: 'War year after year' },
        ],
        answer: 0,
        why: { zh: '和约后一百多年没有大的战争，边境榷场贸易兴旺；燕云并未收回，辽也没有称臣。', en: 'There was no major war for over a century and border trade thrived; the prefectures were not recovered and Liao was never a vassal.' },
      },
      {
        q: { zh: '契丹能居高临下威胁中原，主要是因为得到了什么？', en: 'What above all let the Khitans threaten the Central Plain from strength?' },
        options: [
          { zh: '燕云十六州', en: 'The Sixteen Prefectures of Yan and Yun' },
          { zh: '渤海国的旧地', en: 'The old lands of the Balhae kingdom' },
          { zh: '西北的河西走廊', en: 'The Hexi Corridor in the far northwest' },
          { zh: '都城开封', en: 'The capital Kaifeng' },
        ],
        answer: 0,
        why: { zh: '燕云十六州有长城一线的险要，失去它，华北平原就无险可守。', en: 'The prefectures held the Great Wall passes; without them the North China Plain had no natural defence.' },
      },
      {
        q: { zh: '辽实行南北面官制度，说明了什么？', en: 'What does Liao’s Northern and Southern administration show?' },
        options: [
          { zh: '辽按不同民族的习俗分别治理', en: 'Liao governed each people according to its customs' },
          { zh: '辽分裂成南北两个政权，各自为政', en: 'Liao split into northern and southern states that ruled apart' },
          { zh: '辽在全境完全照搬唐朝制度', en: 'Liao ran its whole realm on the Tang system alone' },
          { zh: '辽只任用契丹贵族担任官职', en: 'Liao gave office only to Khitan nobles' },
        ],
        answer: 0,
        why: { zh: '“因俗而治”：游牧部族用契丹旧制，汉人用唐制，适应了辽境内农牧并存的情况。', en: '“Rule by custom”: Khitan ways for the tribes, Tang ways for the Han, suiting a realm of both herders and farmers.' },
      },
    ],
  },
  {
    id: 'xixia',
    era: 'xixia',
    title: { zh: '西夏与宋夏和战', en: 'Western Xia: war and peace with Song' },
    span: [1038, 1227],
    question: {
      zh: '党项人怎样在宋、辽之间建立起西夏？宋夏之间为什么最终走向和议？',
      en: 'How did the Tanguts build Western Xia between Song and Liao? Why did Song and Xia end up making peace?',
    },
    answer: {
      zh: '党项人借宋辽相争之机，夺取灵州和河西走廊，1038年元昊称帝，建立西夏。宋夏几次大战，宋军接连失败，西夏也因战争和贸易断绝而困乏。1044年双方议和，西夏称臣，宋每年“岁赐”财物并开放互市，宋、辽、西夏从此长期并立。',
      en: 'Using the rivalry of Song and Liao, the Tanguts seized Lingzhou and the Hexi Corridor, and in 1038 Yuanhao declared himself emperor of Xia. In several great battles Song lost again and again, but war and the end of trade wore Xia down too. In 1044 they made peace: Xia acknowledged Song as overlord, Song made yearly “gifts” and reopened the markets, and Song, Liao and Xia stood side by side for a long time.',
    },
    maps: [
      { year: 982, label: { zh: '982年 · 党项起兵', en: '982 · the Tanguts rise' } },
      { year: 1044, label: { zh: '1044年 · 宋辽夏并立', en: '1044 · Song, Liao and Xia' } },
      { year: 1227, label: { zh: '1227年 · 蒙古灭西夏', en: '1227 · the Mongols end Xia' } },
    ],
    at: [104.5, 38, 34],
    background: [
      {
        year: 982,
        text: {
          zh: '党项是羌族的一支，唐朝时迁到今陕北、宁夏一带，首领被封为节度使，世代据守夏州。宋初想收回夏州，[[m-beisong-982|李继迁出走起兵]]，联辽抗宋，[[m-beisong-1002|攻占灵州]]作为根据地。他的儿子李德明[[m-beisong-1020|营建兴州]]，同时向宋、辽称臣，借和平发展经济。',
          en: 'The Tanguts, a branch of the Qiang, had moved in Tang times to what is now northern Shaanxi and Ningxia, where their chiefs held Xiazhou as military governors. When early Song tried to take Xiazhou back, [[m-beisong-982|Li Jiqian fled and rose in arms]], allied with Liao against Song and [[m-beisong-1002|took Lingzhou]] as his base. His son Li Deming [[m-beisong-1020|built up Xingzhou]] and bowed to both Song and Liao, using the peace to grow rich.',
        },
      },
      {
        year: 1036,
        text: {
          zh: '德明之子元昊还是太子时，就[[m-beisong-1028|攻取了甘州回鹘]]；继位后又[[m-beisong-1036|夺取瓜州、沙州]]，控制了河西走廊。他改革制度，命大臣野利仁荣[[l-beisong-13|创制西夏文字]]。1038年，元昊[[xixia_found|称帝建国]]，国号大夏，都兴庆府，史称西夏。',
          en: 'While still heir, Deming’s son Yuanhao [[m-beisong-1028|conquered the Ganzhou Uyghurs]]; once in power he [[m-beisong-1036|took Guazhou and Shazhou]] and held the whole Hexi Corridor. He reshaped the government and had his minister Yeli Renrong [[l-beisong-13|create a Tangut script]]. In 1038 Yuanhao [[xixia_found|declared himself emperor]] of Great Xia, with its capital at Xingqing — the state we call Western Xia.',
        },
      },
    ],
    course: [
      {
        year: 1040,
        text: {
          zh: '宋朝不承认西夏，战争随即爆发。西夏骑兵来去迅速，1040年[[l-beisong-14|在三川口击败宋军]]，次年又在[[l-beisong-15|好水川设伏]]，宋军大败。宋派范仲淹、韩琦守卫西北，修筑城寨，屯田积粮，才稳住了防线。',
          en: 'Song refused to recognise Xia, and war broke out at once. Fast-moving Xia cavalry [[l-beisong-14|beat Song at Sanchuankou]] in 1040 and the next year [[l-beisong-15|ambushed a Song army at Haoshuichuan]]. Song sent Fan Zhongyan and Han Qi to the northwest, where they built forts and farmed to store grain, and only then held the line.',
        },
      },
      {
        year: 1044,
        text: {
          zh: '战争也拖垮了西夏：它人口少、物产有限，与宋的贸易断绝后，粮食、茶叶、布帛都很缺乏，百姓困苦。1044年双方订立[[m-beisong-1044|庆历和议]]：元昊向宋称臣，宋每年“岁赐”西夏银、绢、茶叶，并重开边境榷场。',
          en: 'War wore Xia down as well: it had few people and limited goods, and with Song trade cut off it ran short of grain, tea and cloth, and its people suffered. In 1044 the two made the [[m-beisong-1044|Qingli peace]]: Yuanhao acknowledged Song as overlord, Song made yearly “gifts” of silver, silk and tea, and the border markets reopened.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '和议后宋夏之间仍有战事，如宋神宗时[[m-beisong-1081|五路伐夏]]和[[l-beisong-32|永乐城之战]]，但互市大体维持。西夏仿照宋制设官，用西夏文翻译汉文典籍和佛经，农牧业和手工业都有发展。宋、辽、西夏长期并立，各族与汉族的交往日益密切。',
          en: 'Fighting still flared after the peace — Shenzong’s [[m-beisong-1081|five-pronged attack on Xia]] and the [[l-beisong-32|battle of Yongle]] — but trade mostly went on. Xia set up offices on the Song model, translated Chinese classics and Buddhist scriptures into Tangut, and its farming, herding and crafts grew. Song, Liao and Xia stood side by side for generations, and their peoples drew ever closer to the Han.',
        },
      },
      {
        year: 1227,
        text: {
          zh: '西夏立国近一百九十年。13世纪初，北方草原上的蒙古兴起，[[l-nansong-23|成吉思汗进攻西夏]]，1227年[[m-nansong-1227|蒙古灭西夏]]。西夏留下的文字和典籍保存至今，成为研究这段历史的珍贵资料。',
          en: 'Western Xia lasted nearly 190 years. Early in the 13th century the Mongols rose on the steppe; [[l-nansong-23|Genghis Khan attacked Xia]], and in 1227 [[m-nansong-1227|the Mongols destroyed it]]. The Tangut script and books that survive are precious evidence for this history.',
        },
      },
    ],
    events: ['m-beisong-982', 'm-beisong-1002', 'm-beisong-1020', 'm-beisong-1028', 'm-beisong-1036', 'l-beisong-13', 'xixia_found', 'l-beisong-14', 'l-beisong-15', 'm-beisong-1044', 'm-beisong-1081', 'l-beisong-32', 'l-nansong-23', 'm-nansong-1227'],
    people: [
      { name: { zh: '元昊', en: 'Yuanhao' }, role: { zh: '党项首领，1038年称帝建立西夏', en: 'Tangut leader who founded Western Xia in 1038' }, person: 'yuanhao' },
      { name: { zh: '李继迁', en: 'Li Jiqian' }, role: { zh: '元昊的祖父，起兵抗宋，攻占灵州', en: 'Yuanhao’s grandfather, who rose against Song and took Lingzhou' }, person: 'lijiqian' },
      { name: { zh: '野利仁荣', en: 'Yeli Renrong' }, role: { zh: '西夏大臣，主持创制西夏文字', en: 'Xia minister who created the Tangut script' }, person: 'yelirenrong' },
      { name: { zh: '范仲淹', en: 'Fan Zhongyan' }, role: { zh: '北宋大臣，主持西北防务', en: 'Song statesman in charge of the northwest defences' }, person: 'fanzhongyan' },
    ],
    terms: [
      { term: { zh: '党项', en: 'Tangut (Dangxiang)' }, def: { zh: '古代羌族的一支，建立了西夏政权。', en: 'A branch of the ancient Qiang people, who founded Western Xia.' } },
      { term: { zh: '西夏文', en: 'Tangut script' }, def: { zh: '西夏仿照汉字结构创制的文字，用来书写党项语。', en: 'A script modelled on the structure of Chinese characters, made by Xia to write the Tangut language.' } },
      { term: { zh: '岁赐', en: 'Annual gifts' }, def: { zh: '宋按庆历和议每年送给西夏的银、绢、茶叶。', en: 'The silver, silk and tea Song gave Xia each year under the Qingli peace.' } },
    ],
    sources: [
      {
        quote: { zh: '字形体方整类八分，而画颇重复。', en: 'The characters are square and even, like clerical script, but their strokes are many and repeated.' },
        cite: { zh: '《宋史·夏国传上》', en: 'History of Song, Account of Xia, part 1' },
        gloss: { zh: '西夏文的字形像汉字的隶书（八分），可见党项人在创造自己文字时深受汉文化影响。', en: 'Tangut characters looked like Chinese clerical script: in making their own writing the Tanguts drew deeply on Chinese culture.' },
      },
    ],
    causes: ['liao-song'],
    leads: [],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['frontier'],
    checks: [
      {
        q: { zh: '1044年宋夏议和的主要原因是什么？', en: 'What was the main reason Song and Xia made peace in 1044?' },
        options: [
          { zh: '双方都因长期战争而困乏', en: 'Both were worn out by long war' },
          { zh: '辽出面调停，强迫两国罢兵', en: 'Liao stepped in and forced them to stop fighting' },
          { zh: '西夏已被宋朝灭亡', en: 'Song had destroyed Xia' },
          { zh: '蒙古军队逼近', en: 'Mongol armies were approaching' },
        ],
        answer: 0,
        why: { zh: '宋军屡败，西夏也因贸易断绝而物资匮乏，双方都需要和平。蒙古兴起是一百多年后的事。', en: 'Song kept losing, and Xia ran short of goods without trade; both needed peace. The Mongols came over a century later.' },
      },
      {
        q: { zh: '西夏文仿照汉字的形体创制，这说明了什么？', en: 'Tangut script was modelled on Chinese characters. What does that show?' },
        options: [
          { zh: '西夏深受汉文化影响', en: 'Xia was deeply influenced by Chinese culture' },
          { zh: '西夏人都说汉语', en: 'The people of Xia all spoke Chinese' },
          { zh: '西夏是宋朝的一个州', en: 'Xia was a prefecture of Song' },
          { zh: '汉字起源于西夏文', en: 'Chinese characters were derived from the Tangut script' },
        ],
        answer: 0,
        why: { zh: '西夏文记录的是党项语，但借鉴了汉字的结构，是民族交融的见证。', en: 'Tangut wrote the Tangut language but borrowed the structure of Chinese characters — evidence of peoples blending.' },
      },
      {
        q: { zh: '西夏控制河西走廊，有什么重要意义？', en: 'Why did it matter that Xia held the Hexi Corridor?' },
        options: [
          { zh: '掌握了中原通往西域的交通要道', en: 'It controlled the road from China to the Western Regions' },
          { zh: '获得了东南沿海的通商港口和造船基地', en: 'It gained trading ports and shipyards on the southeast coast' },
          { zh: '占领了中原地区的产粮区', en: 'It seized the grain-growing lands of the Central Plain' },
          { zh: '可以直接进攻临安', en: 'It could strike straight at Lin’an' },
        ],
        answer: 0,
        why: { zh: '河西走廊是陆上丝绸之路的必经之地，控制它让西夏国力大增。', en: 'The overland Silk Road had to pass through the corridor; holding it made Xia far stronger.' },
      },
    ],
  },
  {
    id: 'song-reform',
    era: 'bsong',
    title: { zh: '王安石变法', en: 'Wang Anshi’s reforms' },
    span: [1043, 1086],
    question: {
      zh: '北宋中期为什么会“积贫积弱”？王安石变法想怎样改变它，结果如何？',
      en: 'Why was mid-Northern Song “poor and weak”? How did Wang Anshi’s reforms try to change that, and what came of them?',
    },
    answer: {
      zh: '宋初为防止割据而设的制度，使官员、军队和开支越来越多，加上给辽、西夏的岁币岁赐，国家财政紧张，对外作战又屡屡失利。王安石在宋神宗支持下推行新法，增加了财政收入，在一定程度上改变了积贫积弱的局面；但新法在执行中扰民，又触犯官僚地主的利益，神宗死后被司马光废除。',
      en: 'Early Song’s safeguards against warlords had bred ever more officials, soldiers and spending; with the payments to Liao and Xia the treasury was strained, and Song kept losing in war. Backed by Emperor Shenzong, Wang Anshi’s new laws raised revenue and eased the poverty and weakness to some degree; but they were abused in practice and hurt the interests of officials and great landlords, and after Shenzong died Sima Guang abolished them.',
    },
    maps: [
      { year: 1069, label: { zh: '1069年 · 熙宁变法', en: '1069 · the Xining reforms' } },
      { year: 1085, label: { zh: '1085年 · 新法被废', en: '1085 · the new laws abolished' } },
    ],
    at: [112, 35, 40],
    background: [
      {
        year: 1042,
        text: {
          zh: '到北宋中期，宋初种种防范措施的代价显露出来：官员、军队越来越多，俸禄和军费吃掉了大部分财政收入，这就是“冗官、冗兵、冗费”。对西夏作战屡败，1042年辽又[[l-beisong-16|遣使索地]]，宋只得增加岁币。国库空虚，军队虚弱，史称“积贫积弱”。',
          en: 'By mid-Northern Song the price of the early safeguards was plain: more and more officials and soldiers, whose pay swallowed most of the revenue — surplus officials, soldiers and spending. Song kept losing to Xia, and in 1042 Liao [[l-beisong-16|sent envoys demanding land]], so Song had to raise its payments. An empty treasury and a weak army: “accumulated poverty and weakness”.',
        },
      },
      {
        text: {
          zh: '1043年，宋仁宗任用范仲淹等人推行“庆历新政”，从整顿官吏入手：严格考核官员，限制官员子弟凭门荫做官。新政触犯了许多官员的利益，不久便失败了。1058年，王安石[[l-beisong-24|上万言书]]，主张全面改革法度。',
          en: 'In 1043 Emperor Renzong let Fan Zhongyan and others launch the “Qingli reforms”, starting with the officials: strict reviews of their work, and limits on sons entering office through their fathers’ rank. The reforms hurt many officials and soon failed. In 1058 Wang Anshi [[l-beisong-24|sent up his Ten-Thousand-Word Memorial]], calling for a thorough reform of the laws.',
        },
      },
    ],
    course: [
      {
        year: 1069,
        text: {
          zh: '1069年，年轻的宋神宗任用王安石，[[wanganshi|变法]]开始。在理财方面：青苗法在青黄不接时由官府借钱粮给农民，收获后加息归还，免得农民被高利贷盘剥；募役法让人户出钱代替服役；农田水利法鼓励兴修水利；方田均税法清丈土地，按田地多少好坏收税。',
          en: 'In 1069 the young Emperor Shenzong appointed Wang Anshi and [[wanganshi|the reforms]] began. For finances: the Green Sprouts law had the state lend money and grain to farmers in the lean spring, repaid with interest after harvest, to save them from moneylenders; the hired-service law let households pay instead of doing labour service; a farmland-and-water law encouraged irrigation; and land was surveyed so tax followed the size and quality of fields.',
        },
      },
      {
        text: {
          zh: '在强兵方面：保甲法把乡村住户编成保甲，农闲时练兵；将兵法让将领固定统率一支军队，加强训练。王安石还[[l-beisong-27|改革科举]]，以经义和策论取士。新法推行后，国家财政收入明显增加，在西北[[m-beisong-1072|开拓熙河]]，拓展了边疆。',
          en: 'For the army: the baojia law grouped village households into units that drilled in the slack season, and generals were given permanent command of their own troops to train them. Wang also [[l-beisong-27|reformed the examinations]] to test the meaning of the classics and policy essays. Revenue rose clearly, and in the northwest Song [[m-beisong-1072|opened up Xihe]], enlarging the frontier.',
        },
      },
      {
        year: 1074,
        text: {
          zh: '但新法在执行中走了样：一些地方官强迫农民借青苗钱，利息反而加重了负担；新法又损害了大地主、大官僚的利益，司马光等人强烈反对。1074年，郑侠[[l-beisong-28|献上《流民图》]]，王安石被罢相；后来虽然复职，不久又再次离开朝廷。',
          en: 'In practice the laws went astray: some officials forced farmers to take Green Sprouts loans, and the interest became a new burden; the laws also hurt great landlords and officials, and Sima Guang and others fought them hard. In 1074 Zheng Xia [[l-beisong-28|presented his Pictures of Refugees]] and Wang Anshi was dismissed; he returned, but soon left court again.',
        },
      },
    ],
    impact: [
      {
        year: 1085,
        text: {
          zh: '1085年宋神宗去世，[[m-beisong-1085|司马光主政，废除新法]]。变法没有完全实现富国强兵的目标，但增加了财政收入，加强了边防，在一定程度上改变了积贫积弱的局面。它也说明，触动制度和既得利益的改革阻力极大，执行中的弊端同样不能忽视。',
          en: 'Shenzong died in 1085, and [[m-beisong-1085|Sima Guang took charge and abolished the new laws]]. The reforms did not fully make Song rich and strong, but they raised revenue, strengthened the frontier and eased the poverty and weakness to some degree. They also showed how fiercely a reform that touches institutions and vested interests is resisted — and that abuses in carrying it out matter just as much.',
        },
      },
      {
        text: {
          zh: '此后，支持变法的“新党”和反对变法的“旧党”轮流执政，互相打击，政局越来越混乱。宋徽宗[[l-beisong-38|任用蔡京]]，朝政日益腐败，而东北的女真人正在迅速强大起来。',
          en: 'After this the reformers and their opponents took turns in power, each striking at the other, and politics grew ever more chaotic. Emperor Huizong [[l-beisong-38|made Cai Jing chief minister]] and the court sank into corruption — just as the Jurchens in the northeast were growing swiftly stronger.',
        },
      },
    ],
    events: ['l-beisong-16', 'l-beisong-24', 'wanganshi', 'l-beisong-27', 'm-beisong-1072', 'l-beisong-28', 'm-beisong-1085', 'l-beisong-38'],
    people: [
      { name: { zh: '范仲淹', en: 'Fan Zhongyan' }, role: { zh: '主持庆历新政', en: 'Leader of the Qingli reforms' }, person: 'fanzhongyan' },
      { name: { zh: '王安石', en: 'Wang Anshi' }, role: { zh: '宋神宗时宰相，主持变法', en: 'Shenzong’s chief minister, who led the reforms' }, person: 'wanganshi' },
      { name: { zh: '宋神宗', en: 'Emperor Shenzong' }, role: { zh: '北宋皇帝，支持王安石变法', en: 'Song emperor who backed the reforms' }, person: 'songshenzong' },
      { name: { zh: '司马光', en: 'Sima Guang' }, role: { zh: '反对变法，神宗死后主政，废除新法', en: 'Opponent of the reforms, who abolished them after Shenzong’s death' }, person: 'simaguang' },
    ],
    terms: [
      { term: { zh: '积贫积弱', en: 'Accumulated poverty and weakness' }, def: { zh: '北宋中期财政困难（积贫）、对外作战无力（积弱）的局面。', en: 'Mid-Northern Song’s strained finances (poverty) and inability to win wars (weakness).' } },
      { term: { zh: '青苗法', en: 'Green Sprouts law' }, def: { zh: '官府在青黄不接时贷钱粮给农民、收获后加息归还的新法。', en: 'The new law by which the state lent money and grain to farmers in the lean season, repaid with interest after harvest.' } },
      { term: { zh: '保甲法', en: 'Baojia law' }, def: { zh: '把乡村住户编成保甲、农闲练兵、维护治安的新法。', en: 'The new law grouping village households into units that drilled in the slack season and kept order.' } },
    ],
    sources: [
      {
        quote: { zh: '天变不足畏，祖宗不足法，人言不足恤。', en: 'Changes in the heavens are not to be feared; the ancestors are not to be copied; what people say is not to be heeded.' },
        cite: { zh: '《宋史·王安石传》', en: 'History of Song, Biography of Wang Anshi' },
        gloss: { zh: '这三句话是反对者对王安石态度的概括：不怕天象示警，不死守祖宗成法，不顾议论，可见变法阻力之大与王安石的决心。', en: 'His opponents’ summary of Wang’s attitude — no fear of omens, no clinging to ancestral law, no heed to critics — shows both the resistance and his resolve.' },
      },
    ],
    causes: ['song-founding', 'liao-song'],
    leads: ['jin-rise'],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['change', 'unity', 'society'],
    checks: [
      {
        q: { zh: '王安石变法的主要目的是什么？', en: 'What was the main aim of Wang Anshi’s reforms?' },
        options: [
          { zh: '富国强兵，改变积贫积弱', en: 'To enrich the state and strengthen the army' },
          { zh: '恢复西周的分封制，分封宗室为诸侯', en: 'To restore Zhou enfeoffment, making royal kin into lords' },
          { zh: '迁都江南', en: 'To move the capital south' },
          { zh: '废除科举制度', en: 'To abolish the examinations' },
        ],
        answer: 0,
        why: { zh: '新法分理财和强兵两类，针对的正是财政困难和军队虚弱。', en: 'The laws fell into finance and army measures, aimed squarely at the empty treasury and weak army.' },
      },
      {
        q: { zh: '青苗法的本意对农民有什么好处？', en: 'How was the Green Sprouts law meant to help farmers?' },
        options: [
          { zh: '青黄不接时可向官府低息借贷', en: 'They could borrow cheaply from the state in lean months' },
          { zh: '免除农民的一切赋税和徭役', en: 'It freed farmers from all taxes and labour service' },
          { zh: '由官府按人口重新分给农民土地', en: 'The state shared out land afresh to farmers by headcount' },
          { zh: '让农民免服兵役', en: 'It freed them from military service' },
        ],
        answer: 0,
        why: { zh: '青苗法是官府放贷，利息低于高利贷；但执行中强行摊派，反而加重了负担。', en: 'It was state lending at lower interest than moneylenders charged — though forced loans in practice made it a burden.' },
      },
      {
        q: { zh: '下列哪一项不是新法最终被废除的原因？', en: 'Which was NOT a reason the new laws were abolished?' },
        options: [
          { zh: '执行中出现扰民现象', en: 'They were abused and harmed ordinary people' },
          { zh: '触犯了大地主、大官僚的利益', en: 'They hurt great landlords and officials' },
          { zh: '宋神宗去世，司马光主政', en: 'Shenzong died and Sima Guang took charge' },
          { zh: '新法使国家财政收入减少', en: 'They cut the state’s revenue' },
        ],
        answer: 3,
        why: { zh: '新法实际上增加了财政收入；被废除是因为执行弊端、反对势力强大和神宗去世。', en: 'The laws actually raised revenue; they fell to abuses, strong opposition and Shenzong’s death.' },
      },
    ],
  },
  {
    id: 'jin-rise',
    era: 'jin',
    title: { zh: '金的兴起与靖康之变', en: 'The rise of Jin and the Jingkang disaster' },
    span: [1115, 1127],
    question: {
      zh: '女真人怎样在十几年里先灭辽、再破宋？北宋为什么亡得这样快？',
      en: 'How did the Jurchens destroy Liao and then break Song within little more than a decade? Why did Northern Song fall so fast?',
    },
    answer: {
      zh: '女真人不堪辽的压迫，在阿骨打领导下起兵建金，迅速攻灭了腐朽的辽。北宋想借金的力量收复燕云，订立海上之盟，却在攻辽中暴露了自己的虚弱。金灭辽后立即南下，攻破开封，1127年掳走徽、钦二帝，北宋灭亡。',
      en: 'Oppressed by Liao, the Jurchens rose under Aguda, founded Jin and quickly destroyed the decaying Liao. Song hoped to use Jin to win back the Sixteen Prefectures and made the Alliance at Sea, but the war against Liao laid bare its own weakness. Having destroyed Liao, Jin turned south at once, took Kaifeng and in 1127 carried off the emperors Huizong and Qinzong: Northern Song was finished.',
    },
    maps: [
      { year: 1115, label: { zh: '1115年 · 金建立', en: '1115 · Jin founded' } },
      { year: 1125, label: { zh: '1125年 · 辽亡', en: '1125 · Liao falls' } },
      { year: 1127, label: { zh: '1127年 · 靖康之变', en: '1127 · the Jingkang disaster' } },
    ],
    at: [120, 40, 52],
    background: [
      {
        year: 1114,
        text: {
          zh: '女真人世代生活在黑龙江、松花江流域，以渔猎和农耕为生，长期受辽统治，每年要向辽进贡名鹰、貂皮等，常受辽朝官员欺压。11世纪末，完颜部统一了女真各部。1114年，首领阿骨打[[l-beisong-41|起兵反辽]]，以少胜多，攻破宁江州。',
          en: 'The Jurchens had long lived along the Heilong and Songhua rivers by hunting, fishing and farming. Under Liao rule they had to send falcons, sable and other tribute every year and were often bullied by Liao officials. In the late 11th century the Wanyan clan united the Jurchen tribes, and in 1114 its chief Aguda [[l-beisong-41|rose against Liao]], beating a larger army and taking Ningjiangzhou.',
        },
      },
      {
        year: 1115,
        text: {
          zh: '1115年，阿骨打称帝，[[jin_found|建立金]]，都会宁。此时辽的天祚帝沉迷游猎，朝政腐败，军队一触即溃，金军乘胜[[m-beisong-1116|攻取辽东京]]。同一时期的北宋，宋徽宗大兴土木，派人在江南[[l-beisong-40|搜罗奇花异石]]，百姓负担沉重。',
          en: 'In 1115 Aguda proclaimed himself emperor and [[jin_found|founded Jin]], with its capital at Huining. Liao’s Emperor Tianzuo cared more for hunting than for government, the court was corrupt and its armies broke at the first blow; Jin went on to [[m-beisong-1116|take Liao’s Eastern Capital]]. In Song at the same time, Emperor Huizong was building lavishly and [[l-beisong-40|having rare plants and rocks gathered]] from the south, at heavy cost to the people.',
        },
      },
    ],
    course: [
      {
        year: 1120,
        text: {
          zh: '宋朝看到辽衰败，想趁机收复燕云。1120年，宋与金派使者渡海往来，[[m-beisong-1120|订立“海上之盟”]]：双方夹攻辽，事成后燕京等地归宋，宋把给辽的岁币转给金。同年江南爆发[[l-beisong-44|方腊起义]]，宋调兵镇压，攻辽一再拖延；金军则[[l-beisong-45|攻破了辽上京]]。',
          en: 'With Liao collapsing, Song saw a chance to win back the Sixteen Prefectures. In 1120 envoys crossed the sea between Song and Jin and [[m-beisong-1120|made the “Alliance at Sea”]]: the two would attack Liao together, Yanjing and its lands would go to Song, and Song would pay Jin what it had paid Liao. That year [[l-beisong-44|Fang La rose in revolt]] in the south; Song sent troops to crush him and kept putting off its attack, while Jin [[l-beisong-45|took the Liao Supreme Capital]].',
        },
      },
      {
        year: 1122,
        text: {
          zh: '宋军两次进攻燕京，都被残余的辽军打败，最后是金军[[m-beisong-1122|攻下燕京]]。金看清了宋军的虚弱，掳走燕京的人口财物，宋还要[[l-beisong-46|交纳钱物才赎回燕京]]。1125年金[[m-beisong-1125|俘获天祚帝]]，辽亡；辽宗室耶律大石此前已[[l-beisong-47|率部西走]]，后来建立西辽。',
          en: 'Song armies attacked Yanjing twice and were beaten both times by what was left of Liao; in the end Jin [[m-beisong-1122|took Yanjing]]. Jin had seen how weak Song was: it carried off the city’s people and wealth, and Song still had to [[l-beisong-46|pay to redeem Yanjing]]. In 1125 Jin [[m-beisong-1125|captured Emperor Tianzuo]] and Liao was gone; the Liao prince Yelü Dashi had already [[l-beisong-47|led his followers west]] and later founded Western Liao.',
        },
      },
      {
        year: 1127,
        text: {
          zh: '1125年冬，金军[[l-beisong-48|分两路南下攻宋]]，宋徽宗慌忙传位给儿子宋钦宗。开封军民在李纲等人率领下坚守，朝廷却一心求和。1126年冬开封再次被围，不久城破；1127年，金军掳走徽、钦二帝和宗室、大臣等数千人北去，[[jingkang|北宋灭亡]]，史称“靖康之变”。',
          en: 'In the winter of 1125 Jin [[l-beisong-48|marched south on Song in two columns]], and Huizong hastily handed the throne to his son Qinzong. Kaifeng’s soldiers and people held out under Li Gang and others, but the court wanted only peace. In the winter of 1126 Kaifeng was besieged again and soon fell; in 1127 Jin carried Huizong, Qinzong and thousands of princes and ministers off to the north, and [[jingkang|Northern Song was finished]] — the Jingkang disaster.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '从阿骨打起兵到北宋灭亡，只有十三年。辽亡于自身的腐朽；北宋亡于朝政腐败、军队虚弱，而“联金灭辽”更让金看清了宋的底细。金由此控制了黄河流域，成为北方的强国，大批女真人迁入中原。',
          en: 'Only thirteen years passed from Aguda’s rising to the end of Northern Song. Liao fell to its own decay; Northern Song fell to a corrupt court and a weak army, and its alliance with Jin had shown Jin just how weak it was. Jin now held the Yellow River lands, the great power of the north, and many Jurchens moved into the Central Plain.',
        },
      },
      {
        text: {
          zh: '1127年，宋徽宗之子赵构在应天府（今河南商丘）即位，就是宋高宗。宋朝能在南方重新站稳脚跟吗？它与金的关系又将走向何方？',
          en: 'In 1127 Huizong’s son Zhao Gou took the throne at Yingtian (today’s Shangqiu, Henan) as Emperor Gaozong. Could Song find its feet again in the south, and where would its dealings with Jin lead?',
        },
      },
    ],
    events: ['l-beisong-41', 'jin_found', 'm-beisong-1116', 'l-beisong-40', 'm-beisong-1120', 'l-beisong-44', 'l-beisong-45', 'm-beisong-1122', 'l-beisong-46', 'm-beisong-1125', 'l-beisong-47', 'l-beisong-48', 'jingkang'],
    people: [
      { name: { zh: '完颜阿骨打', en: 'Wanyan Aguda' }, role: { zh: '女真首领，1115年建立金', en: 'Jurchen leader who founded Jin in 1115' }, person: 'aguda' },
      { name: { zh: '宋徽宗', en: 'Emperor Huizong' }, role: { zh: '北宋皇帝，靖康之变中被俘', en: 'Song emperor captured in the Jingkang disaster' }, person: 'songhuizong' },
      { name: { zh: '宋钦宗', en: 'Emperor Qinzong' }, role: { zh: '徽宗之子，北宋最后一位皇帝', en: 'Huizong’s son, the last Northern Song emperor' }, person: 'songqinzong' },
      { name: { zh: '李纲', en: 'Li Gang' }, role: { zh: '北宋大臣，主持开封防守', en: 'Song minister who led the defence of Kaifeng' }, person: 'ligang' },
    ],
    terms: [
      { term: { zh: '女真', en: 'Jurchen' }, def: { zh: '生活在东北黑龙江、松花江流域的民族，建立了金。', en: 'A people of the Heilong and Songhua valleys in the northeast, who founded Jin.' } },
      { term: { zh: '海上之盟', en: 'Alliance at Sea' }, def: { zh: '1120年宋金经海路往来订立的夹攻辽朝的盟约。', en: 'The 1120 pact, negotiated by envoys crossing the sea, for Song and Jin to attack Liao together.' } },
      { term: { zh: '靖康之变', en: 'Jingkang disaster' }, def: { zh: '靖康年间金军攻破开封、掳走徽钦二帝，北宋灭亡的事件。', en: 'Jin’s capture of Kaifeng and of emperors Huizong and Qinzong in the Jingkang era, ending Northern Song.' } },
    ],
    sources: [
      {
        quote: { zh: '天遥地远，万水千山，知他故宫何处。', en: 'Heaven so far, earth so wide, ten thousand rivers, a thousand hills — who knows where my old palace lies?' },
        cite: { zh: '赵佶（宋徽宗）《燕山亭·北行见杏花》', en: 'Zhao Ji (Emperor Huizong), “Yanshan Pavilion: Seeing Apricot Blossom on the Road North”' },
        gloss: { zh: '宋徽宗被掳北去途中写下这首词，一个亡国之君的悲凉，正是靖康之变的见证。', en: 'Written by Huizong as a captive on the road north: a fallen emperor’s grief, bearing witness to the Jingkang disaster.' },
      },
    ],
    causes: ['liao-song', 'song-reform'],
    leads: ['song-jin'],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['frontier', 'change'],
    checks: [
      {
        q: { zh: '北宋与金订立“海上之盟”的目的是什么？', en: 'What was Song’s aim in the Alliance at Sea with Jin?' },
        options: [
          { zh: '夹攻辽，收复燕云', en: 'To attack Liao jointly and win back Yan and Yun' },
          { zh: '联合抵御西夏的进攻', en: 'To stand together against attacks from Western Xia' },
          { zh: '开展两国间的海上贸易', en: 'To open sea trade between the two states' },
          { zh: '向金称臣求和', en: 'To submit to Jin as a vassal and buy peace' },
        ],
        answer: 0,
        why: { zh: '宋想借金的力量收复燕云，结果却暴露了自己的虚弱。', en: 'Song hoped to use Jin to recover the prefectures, but only exposed its own weakness.' },
      },
      {
        q: { zh: '“靖康之变”指的是什么？', en: 'What was the Jingkang disaster?' },
        options: [
          { zh: '金军攻破开封，掳走徽钦二帝', en: 'Jin took Kaifeng and carried off the two emperors' },
          { zh: '赵匡胤发动兵变，建立宋朝', en: 'Zhao Kuangyin’s mutiny that founded Song' },
          { zh: '宋辽订立澶渊之盟，宋每年交纳岁币', en: 'The Song–Liao peace of Chanyuan, with yearly payments' },
          { zh: '元军攻入临安，宋恭帝投降', en: 'Yuan forces took Lin’an and the Song emperor gave up' },
        ],
        answer: 0,
        why: { zh: '靖康是宋钦宗的年号，金军在这期间攻破开封，北宋灭亡。', en: 'Jingkang was Qinzong’s reign title; in those years Jin took Kaifeng and Northern Song fell.' },
      },
      {
        q: { zh: '下列哪一项最能说明北宋迅速灭亡的原因？', en: 'Which best explains why Northern Song fell so quickly?' },
        options: [
          { zh: '朝政腐败，攻辽屡败暴露军队虚弱', en: 'A corrupt court, and defeats by Liao that showed its weak army' },
          { zh: '辽和西夏联手大举南下，北宋腹背受敌', en: 'Liao and Xia invaded together in force, attacking on two fronts' },
          { zh: '王安石变法大获成功', en: 'Wang Anshi’s reforms succeeded completely' },
          { zh: '宋与金素无往来，对金毫无了解', en: 'Song had never dealt with Jin and knew nothing of it' },
        ],
        answer: 0,
        why: { zh: '宋徽宗时朝政腐败，联金攻辽时宋军两败于残辽，金由此决定南下。', en: 'Huizong’s court was corrupt, and Song’s two defeats by the remnants of Liao convinced Jin to turn south.' },
      },
    ],
  },
  {
    id: 'song-jin',
    era: 'nsong',
    title: { zh: '南宋与金的对峙', en: 'Southern Song and Jin face to face' },
    span: [1127, 1165],
    question: {
      zh: '南宋怎样在江南站稳脚跟？宋金南北对峙的格局是怎样形成的？',
      en: 'How did Southern Song hold on in the south, and how did the standoff between Song and Jin take shape?',
    },
    answer: {
      zh: '金军渡江南下，却在江南水乡和各地军民的抗击中受挫，岳飞、韩世忠等人的抗金斗争让南宋稳住了局面。宋高宗和秦桧一心求和，解除了岳飞等大将的兵权，1141年与金订立绍兴和议，以淮河至大散关为界，随即害死岳飞。南北对峙的格局由此确立，延续近百年。',
      en: 'Jin armies crossed the Yangtze but were checked by the southern waterways and by soldiers and people everywhere; the resistance of Yue Fei, Han Shizhong and others steadied Southern Song. Gaozong and Qin Hui wanted peace: they stripped Yue Fei and the other great generals of command, made the Shaoxing peace with Jin in 1141, with the border on the Huai River and the Dasan Pass, and then had Yue Fei put to death. The north–south standoff this settled lasted nearly a century.',
    },
    maps: [
      { year: 1130, label: { zh: '1130年 · 金军南下', en: '1130 · Jin drives south' } },
      { year: 1141, label: { zh: '1141年 · 绍兴和议', en: '1141 · the Shaoxing peace' } },
    ],
    at: [115, 32, 34],
    background: [
      {
        year: 1127,
        text: {
          zh: '[[jingkang|北宋灭亡]]后，宋高宗赵构即位，但他害怕金军，一路南逃。1129年，金将完颜宗弼（兀术）[[m-nansong-1129|率军渡过长江]]，攻入江南，高宗一度逃到海上避难。金又扶植刘豫建立伪齐，替它统治黄河以南的中原地区。',
          en: 'After [[jingkang|Northern Song fell]], Emperor Gaozong took the throne but, afraid of Jin, kept fleeing south. In 1129 the Jin general Wanyan Zongbi (Wuzhu) [[m-nansong-1129|crossed the Yangtze]] into the south, and Gaozong at one point took refuge at sea. Jin also set up Liu Yu as puppet ruler of “Qi” to govern the Central Plain south of the Yellow River for it.',
        },
      },
      {
        year: 1130,
        text: {
          zh: '但金军不习惯江南的水网和气候，北撤时被韩世忠[[l-nansong-2|在黄天荡围困]]四十多天；在西线，吴玠[[l-nansong-4|在和尚原击败金军]]，守住了四川。各地军民奋起抗金，南宋逐渐稳住阵脚，后来[[m-nansong-1138|以临安为行在]]。',
          en: 'But Jin troops were not used to the south’s waterways and climate: on their way back north Han Shizhong [[l-nansong-2|trapped them at Huangtiandang]] for over forty days, and in the west Wu Jie [[l-nansong-4|beat Jin at Heshangyuan]] and held Sichuan. With soldiers and people fighting back everywhere, Southern Song found its feet and later [[m-nansong-1138|made Lin’an its temporary capital]].',
        },
      },
    ],
    course: [
      {
        year: 1140,
        text: {
          zh: '岳飞治军严明，岳家军“冻死不拆屋，饿死不掳掠”，深得百姓拥护。1134年他[[l-nansong-5|收复襄阳等六郡]]。1140年金军再次大举南下，刘锜[[l-nansong-6|在顺昌击败完颜宗弼]]，岳飞在郾城[[yuefei|大败金军]]，挺进到离开封不远的朱仙镇。',
          en: 'Yue Fei kept strict discipline — his men “would freeze rather than tear down a house, starve rather than plunder” — and won the people’s support. In 1134 he [[l-nansong-5|recovered Xiangyang and five other prefectures]]. When Jin attacked in force again in 1140, Liu Qi [[l-nansong-6|beat Wanyan Zongbi at Shunchang]], and Yue Fei [[yuefei|routed the Jin army at Yancheng]] and pushed on to Zhuxianzhen, not far from Kaifeng.',
        },
      },
      {
        year: 1141,
        text: {
          zh: '宋高宗和宰相秦桧却一心求和，一天之内连发十二道金字牌把岳飞召回，又解除了岳飞、韩世忠等大将的兵权。1141年宋金[[m-nansong-1141|订立绍兴和议]]：宋向金称臣，东以淮河、西以大散关为界，每年向金交纳银、绢各二十五万两、匹。不久，岳飞[[l-nansong-8|以“莫须有”的罪名被害]]。',
          en: 'Gaozong and his chief minister Qin Hui wanted only peace: twelve gold-lettered tablets in one day called Yue Fei back, and Yue, Han Shizhong and the other great generals lost their commands. In 1141 Song and Jin [[m-nansong-1141|made the Shaoxing peace]]: Song became Jin’s vassal, the border ran along the Huai River in the east and the Dasan Pass in the west, and Song paid 250,000 taels of silver and 250,000 bolts of silk a year. Soon afterwards Yue Fei [[l-nansong-8|was put to death on a groundless charge — “mo xu you”, “perhaps there was something”]].',
        },
      },
      {
        year: 1161,
        text: {
          zh: '1161年，金海陵王完颜亮撕毁和约，率大军南下，被虞允文[[m-nansong-1161|在采石击败]]。宋孝宗即位后锐意北伐，在符离兵败，1165年双方[[m-nansong-1165|订立隆兴和议]]：宋不再称臣，两国改为叔侄关系，岁币也有所减少。',
          en: 'In 1161 Wanyan Liang, the Jin ruler, tore up the treaty and invaded, but Yu Yunwen [[m-nansong-1161|beat him at Caishi]]. Emperor Xiaozong came to the throne eager to march north, was defeated at Fuli, and in 1165 the two sides [[m-nansong-1165|made the Longxing peace]]: Song was no longer a vassal, the two courts became “uncle and nephew”, and the payments were cut.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '此后宋金以淮河为界的南北对峙延续了近百年。双方[[l-nansong-9|在边境设立榷场]]互市，南北物产互通有无。大批女真人迁入中原，与汉族杂居，学习汉族的文化和制度，金的统治越来越像一个中原王朝。',
          en: 'The standoff along the Huai lasted nearly a hundred years. Both sides [[l-nansong-9|opened border markets]], and the goods of north and south were exchanged. Many Jurchens settled in the Central Plain among the Han, learned Chinese culture and institutions, and Jin came more and more to resemble a Chinese dynasty.',
        },
      },
      {
        text: {
          zh: '对峙之中，南宋偏安江南，许多人至死都盼望收复中原。而在金的北方，蒙古草原上的各部正在走向统一，一股更强大的力量即将改变整个局面。',
          en: 'Southern Song settled for its half of the country, though many hoped to their dying day to see the north recovered. Beyond Jin, on the Mongolian steppe, the tribes were coming together — a still greater power that would change everything.',
        },
      },
    ],
    events: ['jingkang', 'm-nansong-1129', 'l-nansong-2', 'l-nansong-4', 'm-nansong-1138', 'l-nansong-5', 'l-nansong-6', 'yuefei', 'm-nansong-1141', 'l-nansong-8', 'm-nansong-1161', 'm-nansong-1165', 'l-nansong-9'],
    people: [
      { name: { zh: '宋高宗赵构', en: 'Emperor Gaozong (Zhao Gou)' }, role: { zh: '南宋第一位皇帝，与金议和', en: 'First Southern Song emperor, who made peace with Jin' }, person: 'zhaogou' },
      { name: { zh: '岳飞', en: 'Yue Fei' }, role: { zh: '南宋抗金名将，郾城大捷，后被害', en: 'Song general against Jin, victor at Yancheng, later put to death' }, person: 'yuefei' },
      { name: { zh: '韩世忠', en: 'Han Shizhong' }, role: { zh: '南宋抗金名将，黄天荡围困金军', en: 'Song general who trapped Jin at Huangtiandang' }, person: 'hanshizhong' },
      { name: { zh: '秦桧', en: 'Qin Hui' }, role: { zh: '南宋宰相，主张议和，陷害岳飞', en: 'Song chief minister who pushed for peace and framed Yue Fei' }, person: 'qinhui' },
    ],
    terms: [
      { term: { zh: '绍兴和议', en: 'Shaoxing peace' }, def: { zh: '1141年宋金和约，宋向金称臣纳贡，以淮河—大散关为界。', en: 'The 1141 Song–Jin treaty: Song became a tributary vassal, with the border on the Huai River and the Dasan Pass.' } },
      { term: { zh: '行在', en: 'Temporary capital (xingzai)' }, def: { zh: '皇帝临时居住的地方。南宋称临安为行在，表示不忘收复开封。', en: 'The emperor’s temporary seat; Song called Lin’an this to show it had not given up Kaifeng.' } },
      { term: { zh: '偏安', en: 'Holding half the realm' }, def: { zh: '王朝失去北方后，只占据南方一部分地区维持统治。', en: 'A dynasty that, having lost the north, rules on in part of the south.' } },
    ],
    sources: [
      {
        quote: { zh: '直抵黄龙府，与诸君痛饮尔！', en: 'On to Huanglong, and there we shall drink our fill together!' },
        cite: { zh: '岳飞语，见《宋史·岳飞传》', en: 'Yue Fei, in History of Song, Biography of Yue Fei' },
        gloss: { zh: '黄龙府在金的腹地，岳飞以此激励部下，表明他要直捣金国、收复失地的决心。', en: 'Huanglong lay deep in Jin territory; Yue Fei’s words show his resolve to strike at Jin’s heart and win back the lost lands.' },
      },
      {
        quote: { zh: '王师北定中原日，家祭无忘告乃翁。', en: 'On the day the royal army takes back the Central Plain, when you offer at the family altar, do not forget to tell your father.' },
        cite: { zh: '陆游《示儿》（1210年）', en: 'Lu You, “To My Sons” (1210)' },
        gloss: { zh: '陆游临终仍盼望收复中原，反映了宋金对峙下许多南宋人的心愿。', en: 'Dying, Lu You still longed for the north to be recovered — the wish of many in Southern Song during the standoff.' },
      },
    ],
    causes: ['jin-rise'],
    leads: ['mongol-rise'],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['frontier'],
    checks: [
      {
        q: { zh: '绍兴和议规定的宋金边界是哪里？', en: 'Where did the Shaoxing peace draw the Song–Jin border?' },
        options: [
          { zh: '东以淮河、西以大散关为界', en: 'The Huai River in the east, the Dasan Pass in the west' },
          { zh: '东以长江、西以秦岭山脉为界', en: 'The Yangtze in the east, the Qinling Mountains in the west' },
          { zh: '以黄河为界', en: 'The Yellow River' },
          { zh: '以长城为界', en: 'The Great Wall' },
        ],
        answer: 0,
        why: { zh: '淮河—大散关一线成为南北对峙的分界，也大致是我国南北方的自然分界。', en: 'The Huai–Dasan line became the divide of the standoff — roughly China’s natural line between north and south.' },
      },
      {
        q: { zh: '岳飞北伐节节胜利，却被召回，主要原因是什么？', en: 'Yue Fei was winning in the north. Why was he called back?' },
        options: [
          { zh: '宋高宗和秦桧一心求和', en: 'Gaozong and Qin Hui were set on peace' },
          { zh: '岳家军已被金军打败，无力再战', en: 'His army had been beaten by Jin and could fight no more' },
          { zh: '西夏从西面进攻', en: 'Xia attacked from the west' },
          { zh: '蒙古军队南下', en: 'Mongol armies were coming south' },
        ],
        answer: 0,
        why: { zh: '郾城大捷后岳飞正要北进，朝廷为了议和召回岳飞，并解除了大将的兵权。', en: 'After Yancheng Yue Fei was poised to advance, but the court recalled him and stripped the generals of command to make peace.' },
      },
      {
        q: { zh: '宋金对峙时期双方在边境设立榷场，这说明了什么？', en: 'Song and Jin opened border markets during the standoff. What does that show?' },
        options: [
          { zh: '对峙中南北经济交流仍在继续', en: 'North–south trade went on despite the standoff' },
          { zh: '南宋已经收复了被金占领的中原', en: 'Southern Song had already won back the north' },
          { zh: '双方断绝了一切经济往来', en: 'The two sides had cut off all trade and contact' },
          { zh: '宋金已经统一', en: 'Song and Jin had united' },
        ],
        answer: 0,
        why: { zh: '政治上对峙，经济上仍互通有无，这也促进了民族交融。', en: 'Politically at odds, they still traded — which also helped the peoples blend.' },
      },
    ],
  },
  {
    id: 'song-economy',
    era: 'nsong',
    title: { zh: '宋代经济的发展与重心南移', en: 'The Song economy and the shift of its centre south' },
    span: [960, 1279],
    question: {
      zh: '宋代经济有哪些新发展？为什么全国的经济重心会移到南方？',
      en: 'What was new in the Song economy, and why did the country’s economic centre move south?',
    },
    answer: {
      zh: '宋代推广占城稻，南方农业迅速发展；制瓷、丝织、造船等手工业兴盛；城市打破坊市界限，出现了世界上最早的纸币交子，海外贸易繁荣。北方战乱频繁而南方相对安定，北方人口南迁带去劳动力和技术，加上南方自然条件优越，到南宋时经济重心南移最终完成。',
      en: 'Song spread Champa rice and southern farming boomed; porcelain, silk and shipbuilding flourished; cities broke down the walls between wards and markets, the world’s first paper money appeared and overseas trade thrived. War kept striking the north while the south was relatively calm; migrants from the north brought labour and skills, the south’s natural conditions were good, and by Southern Song the economic centre had moved south for good.',
    },
    maps: [
      { year: 1120, label: { zh: '1120年 · 北宋', en: '1120 · Northern Song' } },
      { year: 1150, label: { zh: '1150年 · 南宋', en: '1150 · Southern Song' } },
    ],
    at: [116, 30, 42],
    background: [
      {
        year: 1012,
        text: {
          zh: '唐朝中期以后，北方战乱频繁，大批人口南迁，江南逐渐得到开发。宋朝建立后社会较为安定，朝廷重视农业。宋真宗时[[l-beisong-11|从福建取来占城稻种]]，在江淮、两浙推广。这种稻耐旱、成熟早，使水稻种植面积扩大，一些地方能够一年两熟。',
          en: 'From the mid-Tang on, war kept striking the north, many people moved south, and the Yangtze delta was steadily opened up. Song brought relative calm and cared for farming. Emperor Zhenzong [[l-beisong-11|had Champa rice seed brought from Fujian]] and spread it across the Huai and Zhejiang lands. Drought-hardy and quick to ripen, it widened the rice lands and in some places allowed two harvests a year.',
        },
      },
      {
        text: {
          zh: '农业的进步带动了手工业。宋代名窑遍布南北，宋真宗[[l-beisong-8|赐昌南镇名为景德镇]]，这里后来成为著名的瓷都；丝织业的中心转到了江南；造船技术居世界前列，海船已用指南针导航。棉花种植也逐渐从闽广向北推广。',
          en: 'Better farming drove the crafts. Famous kilns spread north and south, and Zhenzong [[l-beisong-8|named the town of Changnan “Jingdezhen”]], later the great porcelain city; the centre of silk weaving moved to the south; shipbuilding led the world, and seagoing ships steered by compass. Cotton growing spread northwards from Fujian and Guangdong.',
        },
      },
    ],
    course: [
      {
        year: 1023,
        text: {
          zh: '商业空前繁荣。四川通行铁钱，又重又不便携带，北宋前期当地商人发行[[jiaozi|交子]]，后来由官府接管发行，这是世界上最早的纸币。东京开封打破了坊与市的界限，店铺可以临街开设，夜市通宵营业，“瓦子”里说书、杂技天天上演。南宋初年，孟元老在《东京梦华录》中追忆了开封的这番繁华。',
          en: 'Trade boomed as never before. Sichuan used iron coins, heavy and awkward to carry, so in early Northern Song local merchants issued [[jiaozi|jiaozi]] notes, later taken over by the state — the world’s first paper money. In Kaifeng the walls between residential wards and markets came down: shops opened onto the streets, night markets ran until dawn, and storytellers and acrobats played every day in the “tile markets”. In early Southern Song, Meng Yuanlao looked back on this splendour in his Dreams of Splendour of the Eastern Capital.',
        },
      },
      {
        year: 1120,
        text: {
          zh: '张择端的[[qingming|《清明上河图》]]描绘了开封汴河两岸的繁忙景象：虹桥上下人来人往，船只满载货物，店铺林立。海外贸易也很发达，广州、泉州等港口商船云集，朝廷[[l-beisong-34|在泉州设市舶司]]管理对外贸易。南宋又设[[l-nansong-12|会子务]]，发行纸币会子。',
          en: 'Zhang Zeduan’s [[qingming|Along the River at Qingming]] shows the bustle on both banks of the Bian canal at Kaifeng: crowds on and under the Rainbow Bridge, boats laden with goods, shop after shop. Overseas trade flourished too: ships crowded Guangzhou, Quanzhou and other ports, and the court [[l-beisong-34|set up a maritime trade office at Quanzhou]]. Southern Song later [[l-nansong-12|opened a bureau to issue huizi]] paper notes.',
        },
      },
      {
        year: 1150,
        text: {
          zh: '靖康之变后，又一次大规模的人口南迁到来。南方远离战火，自然条件优越，北方移民带来了劳动力和生产技术，江南的稻田越开越多，[[m-nansong-1138|临安]]成为繁华的大都市。南宋时，“苏湖熟，天下足”，[[south_shift|经济重心南移]]最终完成。',
          en: 'After Jingkang came another great migration south. The south was far from the fighting and well endowed by nature; northern settlers brought labour and skills, the paddies of the delta spread, and [[m-nansong-1138|Lin’an]] grew into a thriving metropolis. By Southern Song “when Suzhou and Huzhou ripen, the realm has enough”: [[south_shift|the economic centre had finally moved south]].',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '经济重心南移是我国古代经济史上的大变化。此后南方的经济地位一直超过北方，元明清各朝都要依靠运河和海运，把南方的粮食运往北方的都城。商品经济的发展、纸币的出现和城市生活的变化，也让宋代社会面貌一新。',
          en: 'The shift of the economic centre south was one of the great changes in China’s economic history. From then on the south outweighed the north, and Yuan, Ming and Qing all relied on canal and sea transport to feed northern capitals with southern grain. A growing market economy, paper money and new city life gave Song society a new face.',
        },
      },
      {
        text: {
          zh: '繁荣的经济、众多的城市和发达的印刷业，为宋代科技与文化的兴盛提供了土壤；海外贸易的兴盛，也让中国的商品和技术传向了更远的世界。',
          en: 'A thriving economy, many cities and a busy printing trade gave Song science and culture the soil to flourish, and booming overseas trade carried Chinese goods and techniques further into the world.',
        },
      },
    ],
    events: ['l-beisong-11', 'l-beisong-8', 'jiaozi', 'qingming', 'l-beisong-34', 'l-nansong-12', 'm-nansong-1138', 'south_shift'],
    people: [
      { name: { zh: '宋真宗', en: 'Emperor Zhenzong' }, role: { zh: '推广占城稻，赐名景德镇', en: 'Spread Champa rice and named Jingdezhen' }, person: 'songzhenzong' },
      { name: { zh: '张择端', en: 'Zhang Zeduan' }, role: { zh: '北宋画家，作《清明上河图》', en: 'Northern Song painter of Along the River at Qingming' }, person: 'zhangzeduan' },
      { name: { zh: '孟元老', en: 'Meng Yuanlao' }, role: { zh: '南宋初年写成《东京梦华录》，追记开封的繁华', en: 'Wrote the Dreams of Splendour of the Eastern Capital in early Southern Song, recalling Kaifeng' }, person: 'mengyuanlao' },
    ],
    terms: [
      { term: { zh: '交子', en: 'Jiaozi' }, def: { zh: '北宋前期出现在四川的纸币，是世界上最早的纸币。', en: 'Paper money that appeared in Sichuan in early Northern Song — the world’s first.' } },
      { term: { zh: '瓦子', en: 'Tile market (wazi)' }, def: { zh: '宋代城市中集中表演说书、杂技、戏曲等的娱乐场所。', en: 'An entertainment quarter in Song cities with storytelling, acrobatics and plays.' } },
      { term: { zh: '市舶司', en: 'Maritime trade office' }, def: { zh: '宋元时设在港口、管理海外贸易和征税的机构。', en: 'A Song and Yuan office at the ports that managed and taxed overseas trade.' } },
      { term: { zh: '经济重心南移', en: 'Southward shift of the economic centre' }, def: { zh: '全国经济最发达的地区由北方转到南方的过程，到南宋时完成。', en: 'The move of the country’s richest region from north to south, complete by Southern Song.' } },
    ],
    sources: [
      {
        quote: { zh: '苏湖熟，天下足。', en: 'When Suzhou and Huzhou ripen, the realm has enough.' },
        cite: { zh: '宋代谚语，见范成大《吴郡志》', en: 'Song proverb, in Fan Chengda, Gazetteer of Wu Commandery' },
        gloss: { zh: '太湖边的苏州、湖州一熟，全国的粮食就够了：江南已成为全国最重要的粮仓。', en: 'A good harvest at Suzhou and Huzhou by Lake Tai fed the whole country: the south had become the nation’s granary.' },
      },
      {
        quote: { zh: '雕车竞驻于天街，宝马争驰于御路。', en: 'Carved carriages vie for room on the imperial avenue; fine horses race along the royal road.' },
        cite: { zh: '孟元老《东京梦华录·序》', en: 'Meng Yuanlao, Dreams of Splendour of the Eastern Capital, preface' },
        gloss: { zh: '孟元老追忆北宋开封的繁华，与《清明上河图》一起展现了宋代城市的热闹。', en: 'Meng recalls the splendour of Kaifeng; with the Qingming scroll it shows how lively Song cities were.' },
      },
    ],
    causes: ['song-founding'],
    leads: [],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['society'],
    checks: [
      {
        q: { zh: '下列哪一项不是经济重心南移的原因？', en: 'Which was NOT a reason the economic centre moved south?' },
        options: [
          { zh: '北方战乱频繁，人口大量南迁', en: 'Frequent war in the north and mass migration south' },
          { zh: '南方社会相对安定', en: 'The south was relatively calm' },
          { zh: '南方自然条件优越', en: 'The south’s good natural conditions' },
          { zh: '朝廷禁止北方发展农业', en: 'The court banned farming in the north' },
        ],
        answer: 3,
        why: { zh: '重心南移是战乱、人口迁移和自然条件共同作用的结果，朝廷从未禁止北方农业。', en: 'War, migration and nature together moved the centre; no court ever banned northern farming.' },
      },
      {
        q: { zh: '交子最早出现在四川，主要原因是什么？', en: 'Why did paper money first appear in Sichuan?' },
        options: [
          { zh: '四川通行铁钱，笨重不便', en: 'Sichuan used heavy, awkward iron coins' },
          { zh: '四川完全没有商业', en: 'Sichuan had no trade at all' },
          { zh: '海外商人来四川贸易，要求使用纸币', en: 'Foreign merchants trading in Sichuan demanded paper money' },
          { zh: '四川是北宋的都城', en: 'Sichuan held the capital' },
        ],
        answer: 0,
        why: { zh: '商业发达而铁钱沉重，商人需要轻便的支付手段，于是出现了交子。', en: 'Busy trade and heavy iron coins made merchants want something light to pay with — hence jiaozi.' },
      },
      {
        q: { zh: '研究北宋城市的商业和生活，《清明上河图》是很好的史料，这是因为它——', en: 'Along the River at Qingming is good evidence for Northern Song city life because it —' },
        options: [
          { zh: '真实地描绘了开封的街市和河道', en: 'shows Kaifeng’s streets and canal as they were' },
          { zh: '记录了宋金战争的经过', en: 'records the course of the Song–Jin wars' },
          { zh: '是北宋朝廷颁布的法律文书', en: 'is a legal document issued by the Song court' },
          { zh: '描绘了元大都的宫殿、城墙和街市', en: 'shows the palaces, walls and streets of Yuan Dadu' },
        ],
        answer: 0,
        why: { zh: '画中虹桥、船只、店铺、行人一一可见，是了解宋代城市的形象史料。', en: 'Bridge, boats, shops and crowds are all there — a picture-source for Song cities.' },
      },
    ],
  },
  {
    id: 'song-culture',
    era: 'bsong',
    title: { zh: '宋代的科技与文化', en: 'Song science and culture' },
    span: [960, 1279],
    question: {
      zh: '宋代为什么能在科技和文化上取得这么多成就？这些成就对后世和世界有什么影响？',
      en: 'Why did Song achieve so much in science and culture, and what did those achievements mean for later ages and the world?',
    },
    answer: {
      zh: '宋朝重用文臣，科举扩大，读书人增多；城市繁荣、印刷术普及，书籍容易得到。毕昇发明活字印刷，指南针用于航海，火药武器用于战争；朱熹集理学之大成，宋词和《资治通鉴》流传后世。理学深刻影响了元明清，三大发明经阿拉伯人传到欧洲，推动了世界文明的发展。',
      en: 'Song relied on civil officials and widened the examinations, so more people studied; thriving cities and widespread printing made books easy to get. Bi Sheng invented movable type, the compass guided ships and gunpowder weapons went to war; Zhu Xi brought Neo-Confucianism to completion, and Song lyrics and the Comprehensive Mirror endured. Neo-Confucianism shaped Yuan, Ming and Qing, and three great inventions reached Europe through the Arabs, driving world civilisation forward.',
    },
    maps: [
      { year: 1045, label: { zh: '1045年 · 北宋', en: '1045 · Northern Song' } },
      { year: 1190, label: { zh: '1190年 · 南宋', en: '1190 · Southern Song' } },
    ],
    at: [116, 31, 42],
    background: [
      {
        year: 1009,
        text: {
          zh: '宋朝重用文臣，科举录取的人数远超唐朝，读书应考的人越来越多。各地兴办书院，[[l-beisong-10|应天府书院]]等成为著名的讲学之地。城市经济繁荣，市民也需要读书和娱乐。这些都为文化的繁荣准备了条件。',
          en: 'Song relied on civil officials and passed far more examination candidates than Tang, so more and more people studied for office. Academies sprang up, and the [[l-beisong-10|Yingtian Academy]] and others became famous places of learning. Thriving cities also meant townspeople who wanted books and entertainment. All this prepared the ground for a cultural flowering.',
        },
      },
      {
        year: 1045,
        text: {
          zh: '印刷术在这时有了重大突破。雕版印刷每印一部书都要刻一整套版，费工费时。北宋庆历年间，平民[[bisheng|毕昇发明了活字印刷]]：用胶泥刻成单字，烧硬后排版印刷，印完拆下还能再用。这项发明由沈括记在[[l-beisong-36|《梦溪笔谈》]]里。',
          en: 'Printing now made a great leap. Woodblock printing needed a whole new set of blocks for every book — slow and costly. In the Qingli years a commoner, [[bisheng|Bi Sheng, invented movable type]]: single characters cut in clay and fired hard were set into pages, printed, then taken apart to use again. Shen Kuo recorded the invention in his [[l-beisong-36|Dream Pool Essays]].',
        },
      },
    ],
    course: [
      {
        year: 1044,
        text: {
          zh: '宋代科技领先世界。北宋时指南针已用于航海；[[song_tech|火药武器]]被大量用于战争，官修兵书《武经总要》记载了火药的配方。沈括在天文、数学、地理等方面都有贡献；南宋宋慈写成[[l-nansong-36|《洗冤集录》]]，是世界上较早的系统的法医学著作。',
          en: 'Song science led the world. By Northern Song the compass guided ships at sea; [[song_tech|gunpowder weapons]] were used widely in war, and the official military manual Wujing Zongyao recorded gunpowder recipes. Shen Kuo contributed to astronomy, mathematics and geography; in the Southern Song, Song Ci wrote the [[l-nansong-36|Collected Cases of Injustice Rectified]], one of the world’s earliest systematic works of forensic medicine.',
        },
      },
      {
        year: 1084,
        text: {
          zh: '史学和文学同样繁荣。司马光主持编写[[l-beisong-33|《资治通鉴》]]，历时十九年，记述了从战国到五代一千三百多年的历史，是一部编年体通史。词是宋代文学的代表：苏轼、辛弃疾的词豪迈奔放，李清照的词婉约清丽，[[songci|宋词]]在城乡广为传唱。',
          en: 'History and literature flourished too. Sima Guang led the nineteen-year making of the [[l-beisong-33|Comprehensive Mirror for Aid in Government]], a year-by-year history of more than 1,300 years from the Warring States to the Five Dynasties. The ci lyric was Song’s signature form: Su Shi and Xin Qiji wrote boldly, Li Qingzhao delicately, and [[songci|Song lyrics]] were sung in town and country.',
        },
      },
      {
        year: 1190,
        text: {
          zh: '思想上，儒学吸收佛教和道教的思想，发展为理学。南宋朱熹是理学的集大成者，他[[l-nansong-18|重建白鹿洞书院]]讲学，又刊印[[l-nansong-19|《四书章句集注》]]，主张人们用“天理”约束自己的欲望，重视个人的道德修养。',
          en: 'In thought, Confucianism took in ideas from Buddhism and Daoism and became Neo-Confucianism (lixue). Zhu Xi of Southern Song brought it to completion: he [[l-nansong-18|rebuilt the White Deer Grotto Academy]] to teach and published his [[l-nansong-19|Commentaries on the Four Books]], urging people to restrain their desires by “heavenly principle” and to cultivate their own virtue.',
        },
      },
    ],
    impact: [
      {
        year: 1313,
        text: {
          zh: '宋代的成就影响深远。理学后来成为元明清的官方思想，元朝[[m-yuan-1313|恢复科举]]时，规定用朱熹注释的四书取士。印刷术使书籍大量流通，知识不再只掌握在少数人手中。',
          en: 'Song’s achievements reached far. Neo-Confucianism became the official thought of Yuan, Ming and Qing; when Yuan [[m-yuan-1313|restored the examinations]], it set Zhu Xi’s commentaries on the Four Books as the standard. Printing put books into wide circulation, so knowledge no longer belonged to a few.',
        },
      },
      {
        text: {
          zh: '宋元时期，指南针、火药和印刷术经阿拉伯人传到欧洲：指南针推动了远洋航行，火药改变了战争的面貌，印刷术促进了知识的传播，对世界文明的发展产生了深远影响。',
          en: 'In Song and Yuan times the compass, gunpowder and printing reached Europe through the Arabs: the compass made ocean voyages possible, gunpowder changed warfare and printing spread knowledge — a deep influence on the growth of world civilisation.',
        },
      },
    ],
    events: ['l-beisong-10', 'bisheng', 'l-beisong-36', 'song_tech', 'l-nansong-36', 'l-beisong-33', 'songci', 'l-nansong-18', 'l-nansong-19', 'm-yuan-1313'],
    people: [
      { name: { zh: '毕昇', en: 'Bi Sheng' }, role: { zh: '北宋平民，发明活字印刷', en: 'Northern Song commoner who invented movable type' }, person: 'bisheng' },
      { name: { zh: '司马光', en: 'Sima Guang' }, role: { zh: '主持编写《资治通鉴》', en: 'Led the compiling of the Comprehensive Mirror' }, person: 'simaguang' },
      { name: { zh: '朱熹', en: 'Zhu Xi' }, role: { zh: '南宋理学家，理学的集大成者', en: 'Southern Song thinker who completed Neo-Confucianism' }, person: 'zhuxi' },
      { name: { zh: '苏轼', en: 'Su Shi' }, role: { zh: '北宋文学家，豪放派词人', en: 'Northern Song writer, master of the bold lyric' }, person: 'sushi' },
      { name: { zh: '李清照', en: 'Li Qingzhao' }, role: { zh: '宋代女词人，婉约派代表', en: 'Song poet, master of the delicate lyric' }, person: 'liqingzhao' },
    ],
    terms: [
      { term: { zh: '活字印刷', en: 'Movable type' }, def: { zh: '用单个字模排版印刷、印后可拆下重复使用的印刷方法。', en: 'Printing with single-character pieces set into pages and reused after printing.' } },
      { term: { zh: '理学', en: 'Neo-Confucianism (lixue)' }, def: { zh: '宋代吸收佛、道思想而形成的新儒学，以“理”为核心，朱熹集其大成。', en: 'The new Confucianism of Song, drawing on Buddhism and Daoism and centred on “principle”, completed by Zhu Xi.' } },
      { term: { zh: '编年体', en: 'Annalistic history' }, def: { zh: '按年月日顺序记述历史的史书体裁，《资治通鉴》是代表。', en: 'History written in order of year, month and day; the Comprehensive Mirror is the classic example.' } },
    ],
    sources: [
      {
        quote: { zh: '庆历中，有布衣毕昇，又为活板。其法用胶泥刻字，薄如钱唇，每字为一印，火烧令坚。', en: 'In the Qingli years a commoner, Bi Sheng, also made movable type. He carved characters in clay, as thin as the rim of a coin, one character to each piece, and fired them hard.' },
        cite: { zh: '沈括《梦溪笔谈》卷十八', en: 'Shen Kuo, Dream Pool Essays, chapter 18' },
        gloss: { zh: '这是关于活字印刷最早的记载：发明者是一位平民，方法是胶泥刻字、火烧变硬。', en: 'The earliest record of movable type: the inventor was a commoner, and the type was carved clay fired hard.' },
      },
      {
        quote: { zh: '大江东去，浪淘尽，千古风流人物。', en: 'The great river flows east; its waves have washed away the heroes of a thousand ages.' },
        cite: { zh: '苏轼《念奴娇·赤壁怀古》（1082年）', en: 'Su Shi, “Recalling the Past at Red Cliff”, to the tune Niannujiao (1082)' },
        gloss: { zh: '苏轼在黄州写下这首词，气势雄浑，是豪放派宋词的代表作。', en: 'Written at Huangzhou, this sweeping lyric is the model of the bold style of Song ci.' },
      },
    ],
    causes: ['song-founding'],
    leads: [],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['culture'],
    checks: [
      {
        q: { zh: '活字印刷与雕版印刷相比，主要优点是什么？', en: 'What was the main advantage of movable type over woodblocks?' },
        options: [
          { zh: '字可以重复使用，省工省时', en: 'The type could be reused, saving time and labour' },
          { zh: '不需要用纸，可直接印在绢上', en: 'It needed no paper and printed straight onto silk' },
          { zh: '印出的字更大', en: 'It printed larger characters' },
          { zh: '只能印佛经', en: 'It could print only scriptures' },
        ],
        answer: 0,
        why: { zh: '雕版一书一版，活字可以拆下重排，印不同的书都能用。', en: 'Woodblocks were cut for one book; movable type could be reset for any book.' },
      },
      {
        q: { zh: '下列哪一项不是宋代文化繁荣的原因？', en: 'Which was NOT a reason for Song’s cultural flowering?' },
        options: [
          { zh: '科举录取人数扩大', en: 'More places in the examinations' },
          { zh: '印刷术普及', en: 'The spread of printing' },
          { zh: '城市经济繁荣', en: 'Thriving cities' },
          { zh: '朝廷禁止民间读书', en: 'A ban on reading by commoners' },
        ],
        answer: 3,
        why: { zh: '宋朝重文，书院和印刷业都很兴盛，并没有禁止民间读书。', en: 'Song prized learning; academies and printing thrived, and no one banned reading.' },
      },
      {
        q: { zh: '朱熹的《四书章句集注》对后世最大的影响是什么？', en: 'What was the greatest later influence of Zhu Xi’s Commentaries on the Four Books?' },
        options: [
          { zh: '成为元明清科举考试的标准', en: 'It set the standard for the Yuan, Ming and Qing exams' },
          { zh: '被历代朝廷禁止流传', en: 'Later dynasties banned it' },
          { zh: '是一部编年体通史', en: 'It was a general history in annals form' },
          { zh: '记录了毕昇活字印刷的方法', en: 'It recorded Bi Sheng’s method of printing with movable type' },
        ],
        answer: 0,
        why: { zh: '元朝恢复科举后以朱熹注释的四书取士，明清沿用，理学由此成为官方思想。', en: 'Yuan made it the examination standard when it restored the exams, Ming and Qing kept it, and Neo-Confucianism became official thought.' },
      },
    ],
  },
  {
    id: 'mongol-rise',
    era: 'yuan',
    title: { zh: '蒙古的兴起与元的统一', en: 'The rise of the Mongols and Yuan unification' },
    span: [1206, 1279],
    question: {
      zh: '蒙古怎样从草原上的部落发展为统一全国的元朝？',
      en: 'How did the Mongols grow from steppe tribes into the Yuan dynasty that united China?',
    },
    answer: {
      zh: '1206年铁木真统一蒙古各部，建立蒙古政权。蒙古骑兵先后灭西夏、金，忽必烈即位后改国号为元、定都大都，又攻破襄阳、临安，1279年崖山一战，南宋灭亡。元朝结束了五代以来三百多年多个政权并立的局面，实现了空前规模的统一。',
      en: 'In 1206 Temüjin united the Mongol tribes and founded the Mongol state. Mongol cavalry destroyed Xia and then Jin; Kublai named his dynasty Yuan and made Dadu his capital, took Xiangyang and Lin’an, and in 1279 the battle of Yashan ended Southern Song. Yuan ended more than three centuries of rival regimes since the Five Dynasties and united the land on an unprecedented scale.',
    },
    maps: [
      { year: 1206, label: { zh: '1206年 · 蒙古兴起', en: '1206 · the Mongols rise' } },
      { year: 1234, label: { zh: '1234年 · 金亡', en: '1234 · Jin falls' } },
      { year: 1279, label: { zh: '1279年 · 元统一', en: '1279 · Yuan unites China' } },
    ],
    at: [108, 37, 58],
    background: [
      {
        year: 1206,
        text: {
          zh: '蒙古族很早就生活在额尔古纳河流域，后来西迁到蒙古草原。辽金时期，草原上各部互相攻杀，又受金的压制。铁木真经过多年征战统一了蒙古各部，1206年被推举为大汗，尊号[[genghis|成吉思汗]]，建立蒙古政权。',
          en: 'The Mongols lived early on by the Ergune River and later moved west onto the Mongolian steppe. Under Liao and Jin the steppe tribes fought one another and were held down by Jin. After years of war Temüjin united the Mongol tribes; in 1206 he was raised as great khan with the title [[genghis|Genghis Khan]], founding the Mongol state.',
        },
      },
      {
        year: 1215,
        text: {
          zh: '成吉思汗把蒙古各部编成千户，平时放牧，战时出征，组成了强大的骑兵。他先[[l-nansong-23|进攻西夏]]，又南下攻金，1215年[[m-nansong-1215|攻占金中都]]。1219年起他又[[l-nansong-26|西征中亚]]，蒙古的势力远达欧亚各地。',
          en: 'Genghis Khan organised the tribes into units of a thousand households that herded in peace and rode to war together — a formidable cavalry. He [[l-nansong-23|attacked Xia]], then turned on Jin and in 1215 [[m-nansong-1215|took the Jin Central Capital]]. From 1219 he [[l-nansong-26|campaigned west into Central Asia]], and Mongol power reached across Eurasia.',
        },
      },
    ],
    course: [
      {
        year: 1234,
        text: {
          zh: '1227年，蒙古[[m-nansong-1227|灭西夏]]，成吉思汗也在这一年病死。他的继承者联合南宋夹攻金，1234年[[m-nansong-1234|攻破蔡州]]，金朝灭亡。此后蒙古与南宋的战争展开。1253年，忽必烈[[m-nansong-1253|攻灭大理]]，从西南包抄南宋。',
          en: 'In 1227 the Mongols [[m-nansong-1227|destroyed Xia]], and Genghis Khan died that same year. His successors joined Southern Song to attack Jin, and in 1234 [[m-nansong-1234|took Caizhou]]: Jin was gone. War between the Mongols and Song followed. In 1253 Kublai [[m-nansong-1253|conquered Dali]], outflanking Song from the southwest.',
        },
      },
      {
        year: 1271,
        text: {
          zh: '南宋军民顽强抵抗，1259年蒙哥汗[[m-nansong-1259|在钓鱼城下受挫]]，死于军中。忽必烈[[m-nansong-1260|即位为大汗]]，重用汉族儒士，采用汉法治理中原。1271年他[[yuan_found|定国号为元]]，次年定都大都。元军围困襄阳、樊城多年，1273年[[m-nansong-1273|攻破樊城]]，襄阳守将投降，南下的门户被打开。',
          en: 'Song resisted stubbornly: in 1259 Möngke Khan [[m-nansong-1259|was halted before Diaoyu Fortress]] and died in the field. Kublai [[m-nansong-1260|became great khan]], took Han Confucian scholars into his service and governed the Central Plain by Chinese methods. In 1271 he [[yuan_found|named his dynasty Yuan]] and the next year made Dadu his capital. After a siege of years, Yuan [[m-nansong-1273|took Fancheng]] in 1273, Xiangyang’s commander surrendered, and the road south lay open.',
        },
      },
      {
        year: 1279,
        text: {
          zh: '1276年元军[[m-nansong-1276|攻入临安]]，宋恭帝投降。文天祥等人在南方继续抗元，后来[[l-nansong-49|兵败被俘]]。1279年[[m-nansong-1279|崖山海战]]中宋军覆没，陆秀夫背着小皇帝投海，南宋灭亡，元朝统一全国。',
          en: 'In 1276 Yuan troops [[m-nansong-1276|entered Lin’an]] and the boy emperor Gong surrendered. Wen Tianxiang and others fought on in the south until he was [[l-nansong-49|defeated and captured]]. In 1279 the Song fleet was destroyed [[m-nansong-1279|at Yashan]]; Lu Xiufu leapt into the sea with the child emperor on his back, Southern Song ended, and Yuan ruled all China.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '元朝的统一结束了五代以来三百多年多个政权并立的局面，疆域空前辽阔。各民族之间的隔阂被打破，人员和物资在更大范围内流动，促进了民族交融和统一多民族国家的发展。',
          en: 'Yuan unification ended more than three centuries of rival regimes since the Five Dynasties, over a territory larger than ever. Barriers between peoples fell, people and goods moved over far wider areas, and the blending of peoples and the growth of a unified multi-ethnic state advanced.',
        },
      },
      {
        text: {
          zh: '文天祥被押到大都后，元朝多次劝降，他始终不屈，最终从容就义，表现了崇高的民族气节。元朝统一了全国，但面对如此辽阔的疆域、如此众多的民族和差异巨大的各地风俗，它该如何治理？',
          en: 'Taken to Dadu, Wen Tianxiang refused every offer to change sides and went calmly to his death, showing the noblest loyalty to his people. Yuan had united the country; but how would it govern so vast a land, so many peoples and such different local ways?',
        },
      },
    ],
    events: ['genghis', 'l-nansong-23', 'm-nansong-1215', 'l-nansong-26', 'm-nansong-1227', 'm-nansong-1234', 'm-nansong-1253', 'm-nansong-1259', 'm-nansong-1260', 'yuan_found', 'm-nansong-1273', 'm-nansong-1276', 'l-nansong-49', 'm-nansong-1279'],
    people: [
      { name: { zh: '成吉思汗（铁木真）', en: 'Genghis Khan (Temüjin)' }, role: { zh: '统一蒙古各部，建立蒙古政权', en: 'United the Mongol tribes and founded the Mongol state' }, person: 'genghiskhan' },
      { name: { zh: '忽必烈', en: 'Kublai' }, role: { zh: '元世祖，建立元朝，统一全国', en: 'Emperor Shizu, founder of Yuan, who united China' }, person: 'kublaikhan' },
      { name: { zh: '文天祥', en: 'Wen Tianxiang' }, role: { zh: '南宋大臣，起兵抗元，被俘不屈', en: 'Song minister who fought Yuan and would not yield when captured' }, person: 'wentianxiang' },
      { name: { zh: '陆秀夫', en: 'Lu Xiufu' }, role: { zh: '南宋大臣，崖山战败后背帝投海', en: 'Song minister who drowned with the child emperor at Yashan' }, person: 'luxiufu' },
    ],
    terms: [
      { term: { zh: '成吉思汗', en: 'Genghis Khan' }, def: { zh: '1206年蒙古各部推举铁木真为大汗时给他的尊号。', en: 'The title given to Temüjin when the Mongol tribes raised him as great khan in 1206.' } },
      { term: { zh: '千户制', en: 'Thousand-household system' }, def: { zh: '成吉思汗把蒙古百姓编为千户，平时生产、战时出征的军政合一制度。', en: 'Genghis Khan’s grouping of his people into units of a thousand households, at once civil and military.' } },
      { term: { zh: '汉法', en: 'Chinese methods (hanfa)' }, def: { zh: '中原王朝传统的统治制度和方法，忽必烈用来治理汉地。', en: 'The traditional institutions of Chinese dynasties, which Kublai used to govern the Han lands.' } },
    ],
    sources: [
      {
        quote: { zh: '可建国号曰大元，盖取《易经》“乾元”之义。', en: 'Let the dynasty be named Great Yuan, taking the meaning of “qian yuan”, the great origin, in the Book of Changes.' },
        cite: { zh: '忽必烈《建国号诏》（1271年），见《元史·世祖本纪》', en: 'Kublai, Edict naming the dynasty (1271), in History of Yuan, Annals of Shizu' },
        gloss: { zh: '忽必烈从儒家经典中选取国号，表明他要以中原王朝的身份统治天下。', en: 'Kublai took his dynasty’s name from a Confucian classic: he meant to rule as a Chinese dynasty.' },
      },
      {
        quote: { zh: '人生自古谁无死？留取丹心照汗青。', en: 'Since ancient times, who has not died? Let me leave a loyal heart to shine in the annals.' },
        cite: { zh: '文天祥《过零丁洋》（1279年）', en: 'Wen Tianxiang, “Crossing the Lingding Sea” (1279)' },
        gloss: { zh: '文天祥被俘后写下这首诗，表明以死报国的决心。', en: 'Written after his capture, the poem declares his resolve to die for his country.' },
      },
    ],
    causes: ['song-jin'],
    leads: ['yuan-rule'],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['unity', 'change'],
    checks: [
      {
        q: { zh: '1206年发生的重大事件是什么？', en: 'What happened in 1206?' },
        options: [
          { zh: '铁木真统一蒙古，号成吉思汗', en: 'Temüjin united the Mongols as Genghis Khan' },
          { zh: '忽必烈改国号为元，并定都大都', en: 'Kublai named his state Yuan and made Dadu its capital' },
          { zh: '崖山一战，南宋灭亡', en: 'Southern Song fell after the battle of Yashan' },
          { zh: '金灭辽', en: 'Jin destroyed Liao' },
        ],
        answer: 0,
        why: { zh: '1206年蒙古政权建立；定都大都在1272年，南宋亡于1279年，金灭辽在1125年。', en: 'The Mongol state was founded in 1206; Dadu became the capital in 1272, Southern Song fell in 1279, and Jin destroyed Liao in 1125.' },
      },
      {
        q: { zh: '蒙古（元）灭亡下列政权的先后顺序是——', en: 'In what order did the Mongols (Yuan) destroy these states?' },
        options: [
          { zh: '西夏—金—南宋', en: 'Xia – Jin – Southern Song' },
          { zh: '金—西夏—南宋', en: 'Jin – Xia – Southern Song' },
          { zh: '南宋—金—西夏', en: 'Southern Song – Jin – Xia' },
          { zh: '西夏—南宋—金', en: 'Xia – Southern Song – Jin' },
        ],
        answer: 0,
        why: { zh: '西夏亡于1227年，金亡于1234年，南宋亡于1279年。', en: 'Xia fell in 1227, Jin in 1234, Southern Song in 1279.' },
      },
      {
        q: { zh: '忽必烈取《易经》“乾元”之义定国号为元，说明了什么？', en: 'Kublai named Yuan after “qian yuan” in the Book of Changes. What does this show?' },
        options: [
          { zh: '他接受中原文化，以中原王朝自居', en: 'He embraced Chinese culture and ruled as a Chinese dynasty' },
          { zh: '他准备放弃中原退回草原', en: 'He planned to leave China for the steppe' },
          { zh: '他废除了一切汉族制度', en: 'He abolished all Chinese institutions' },
          { zh: '他要以此号召蒙古各部西征，征服欧洲', en: 'He meant it as a call to the Mongol tribes to conquer Europe in the west' },
        ],
        answer: 0,
        why: { zh: '从儒家经典取国号，与他重用儒士、采用汉法是一致的。', en: 'A name from a Confucian classic fits his use of Confucian advisers and Chinese methods.' },
      },
    ],
  },
  {
    id: 'yuan-rule',
    era: 'yuan',
    title: { zh: '元朝的统治', en: 'How Yuan ruled' },
    span: [1271, 1368],
    question: {
      zh: '元朝怎样治理空前辽阔的疆域？它为什么不到一百年就灭亡了？',
      en: 'How did Yuan govern a territory larger than any before? Why did it fall in less than a century?',
    },
    answer: {
      zh: '元朝在中央设中书省，地方实行行省制度，又设宣政院管辖西藏、设澎湖巡检司管辖澎湖和台湾，加强了对边疆的管理；各族杂居交往，促进了民族交融，回族逐渐形成。元朝后期政治腐败、赋役沉重，黄河泛滥加重了灾难，1351年红巾军起义爆发，1368年明军攻入大都，元朝在全国的统治结束。',
      en: 'Yuan set up the Central Secretariat at court and branch secretariats — provinces — across the land, governed Tibet through the Xuanzheng Yuan and Penghu and Taiwan through the Penghu Inspectorate, tightening its hold on the frontiers; peoples living side by side blended, and the Hui people took shape. Late Yuan was corrupt and its taxes and labour heavy, Yellow River floods made things worse, the Red Turbans rose in 1351, and in 1368 Ming troops entered Dadu and Yuan rule over China ended.',
    },
    maps: [
      { year: 1280, label: { zh: '1280年 · 元朝疆域', en: '1280 · the Yuan realm' } },
      { year: 1351, label: { zh: '1351年 · 红巾军起义', en: '1351 · the Red Turbans rise' } },
      { year: 1368, label: { zh: '1368年 · 明军攻入大都', en: '1368 · Ming takes Dadu' } },
    ],
    at: [104, 36, 62],
    background: [
      {
        year: 1280,
        text: {
          zh: '元朝的疆域“北逾阴山，西极流沙，东尽辽左，南越海表”，超过以往任何朝代，生活着蒙古、汉、藏、畏兀儿等众多民族。草原的旧制度和中原的郡县制度怎样结合，是元朝统治者面临的难题。忽必烈采用汉法，同时保留了许多蒙古旧俗。',
          en: 'Yuan’s territory “passed the Yin Mountains in the north, reached the shifting sands in the west, took in all of Liaodong in the east and crossed the seas in the south” — larger than any dynasty before, home to Mongols, Han, Tibetans, Uyghurs and many more. How to join steppe ways with China’s system of counties was the rulers’ problem; Kublai used Chinese methods while keeping many Mongol customs.',
        },
      },
      {
        year: 1247,
        text: {
          zh: '早在1247年，西藏萨迦派首领萨迦班智达就与蒙古宗王阔端[[m-nansong-1247|在凉州会谈]]，西藏归附蒙古。忽必烈即位后，尊萨迦派的八思巴为国师，后来又尊为帝师，让他统领全国佛教和西藏事务；八思巴还奉命创制了蒙古新字。',
          en: 'As early as 1247 Sakya Pandita, head of the Sakya school in Tibet, [[m-nansong-1247|met the Mongol prince Köden at Liangzhou]], and Tibet submitted to the Mongols. Kublai made the Sakya lama Phagpa his State Preceptor and later Imperial Preceptor, in charge of Buddhism across the realm and of Tibetan affairs; Phagpa also created a new script for Mongolian at his command.',
        },
      },
    ],
    course: [
      {
        year: 1280,
        text: {
          zh: '元朝在中央设中书省，总管全国政务；大都周围的山东、山西、河北等地称“腹里”，直属中书省。其他地方设[[xingsheng|行中书省]]，简称“行省”，下设路、府、州、县，长官由中央任命。行省制度加强了中央对地方的控制，是我国省级行政区制度的开端。',
          en: 'At court the Central Secretariat ran the government of the whole realm, directly governing Shandong, Shanxi, Hebei and the other lands round Dadu, known as the “heartland”. Elsewhere it set up [[xingsheng|branch secretariats]] — xingsheng, “provinces” — with circuits, prefectures and counties beneath them and governors appointed by the court. The provinces tightened the centre’s hold and were the beginning of China’s provincial system.',
        },
      },
      {
        year: 1288,
        text: {
          zh: '对边疆，元朝设立了专门机构。中央[[m-yuan-1288|设宣政院]]，管理全国佛教事务和西藏地区的军政事务，西藏从此正式成为元朝的行政区。元朝又[[l-yuan-2|设澎湖巡检司]]，管辖澎湖和台湾，这是中央政府首次在台湾地区设立专门的管理机构。',
          en: 'For the frontiers Yuan created special offices. The court [[m-yuan-1288|set up the Xuanzheng Yuan]] to manage Buddhism throughout the realm and the civil and military affairs of Tibet, which from then on was formally a Yuan administrative region. Yuan also [[l-yuan-2|established the Penghu Inspectorate]] over Penghu and Taiwan — the first office the central government set up specially for the Taiwan area.',
        },
      },
      {
        year: 1351,
        text: {
          zh: '元朝中后期，皇位争夺不断，朝政腐败，赋税徭役越来越重。1344年[[m-yuan-1344|黄河在白茅堤决口]]，大片地区受灾。朝廷征发大批民工[[l-yuan-17|治理黄河]]，1351年刘福通等人[[m-yuan-1351|在颍州发动起义]]，起义军头裹红巾，称为红巾军，各地纷纷响应。',
          en: 'In mid and late Yuan the throne was fought over again and again, the court was corrupt and taxes and labour grew ever heavier. In 1344 the [[m-yuan-1344|Yellow River broke its dykes at Baimao]], flooding wide areas. The court conscripted huge numbers of labourers to [[l-yuan-17|tame the river]], and in 1351 Liu Futong and others [[m-yuan-1351|rose at Yingzhou]]; wearing red headcloths, they were called the Red Turbans, and revolt spread everywhere.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '元朝的统一为各民族交往创造了条件。蒙古人、色目人大量迁入内地，汉族人也迁往边疆，各族杂居、通婚。蒙古西征后迁来的中亚、西亚穆斯林，与汉、蒙古、畏兀儿等族长期相处，逐渐形成了一个新的民族——回族。行省制度则被明清继承，延续到今天。',
          en: 'Unification brought peoples together. Mongols and Semu (“various peoples”) moved into China proper in large numbers, Han people moved to the frontiers, and they lived and married among one another. Muslims from Central and West Asia who came after the Mongol campaigns lived long among the Han, Mongols, Uyghurs and others, and gradually became a new people — the Hui. The provincial system was carried on by Ming and Qing and survives today.',
        },
      },
      {
        year: 1368,
        text: {
          zh: '红巾军起义沉重打击了元朝的统治。群雄混战中，朱元璋[[m-yuan-1356|攻占集庆]]，1363年[[m-yuan-1363|在鄱阳湖大败陈友谅]]，逐步统一江南。1368年他建立明朝，同年明军[[m-yuan-1368|攻入大都]]，元朝在全国的统治结束。新建立的明朝会怎样治理天下？',
          en: 'The Red Turbans dealt Yuan a heavy blow. Amid the warring rebels Zhu Yuanzhang [[m-yuan-1356|took Jiqing]] (Nanjing), [[m-yuan-1363|crushed Chen Youliang on Lake Poyang]] in 1363 and brought the south under his rule. In 1368 he founded the Ming; that year Ming troops [[m-yuan-1368|entered Dadu]], ending Yuan rule over China. How would the new Ming govern?',
        },
      },
    ],
    events: ['m-nansong-1247', 'xingsheng', 'm-yuan-1288', 'l-yuan-2', 'm-yuan-1344', 'l-yuan-17', 'm-yuan-1351', 'm-yuan-1356', 'm-yuan-1363', 'm-yuan-1368'],
    people: [
      { name: { zh: '忽必烈', en: 'Kublai' }, role: { zh: '元世祖，确立行省制度', en: 'Emperor Shizu, who set up the provincial system' }, person: 'kublaikhan' },
      { name: { zh: '萨迦班智达', en: 'Sakya Pandita' }, role: { zh: '西藏萨迦派首领，凉州会谈促成西藏归附', en: 'Head of the Sakya school, whose Liangzhou meeting brought Tibet into the Mongol realm' }, person: 'sabanzhida' },
      { name: { zh: '八思巴', en: 'Phagpa' }, role: { zh: '元朝帝师，统领佛教和西藏事务，创制蒙古新字', en: 'Yuan Imperial Preceptor over Buddhism and Tibet, creator of a new Mongolian script' }, person: 'basiba' },
      { name: { zh: '朱元璋', en: 'Zhu Yuanzhang' }, role: { zh: '在元末起义中崛起，建立明朝', en: 'Rose in the late Yuan revolts and founded Ming' }, person: 'zhuyuanzhang' },
    ],
    terms: [
      { term: { zh: '行省制度', en: 'Provincial system (xingsheng)' }, def: { zh: '元朝在地方设行中书省管理军政的制度，是我国省制的开端。', en: 'Yuan’s branch secretariats governing the regions — the start of China’s provinces.' } },
      { term: { zh: '宣政院', en: 'Xuanzheng Yuan' }, def: { zh: '元朝管理全国佛教事务和西藏地区军政事务的中央机构。', en: 'The Yuan court office for Buddhism throughout the realm and for Tibet’s civil and military affairs.' } },
      { term: { zh: '腹里', en: 'The heartland (fuli)' }, def: { zh: '元朝直属中书省管辖的大都周围地区。', en: 'The lands round Dadu governed directly by the Central Secretariat.' } },
      { term: { zh: '回族', en: 'Hui' }, def: { zh: '元代以来由迁入中国的穆斯林与汉、蒙古等族长期交融逐渐形成的民族。', en: 'A people formed from Yuan times on as Muslim settlers blended over generations with the Han, Mongols and others.' } },
    ],
    sources: [
      {
        quote: { zh: '自封建变为郡县，有天下者，汉、隋、唐、宋为盛，然幅员之广，咸不逮元。', en: 'Since enfeoffment gave way to commanderies and counties, of all who held the realm Han, Sui, Tang and Song were the greatest — yet in breadth of territory none came near Yuan.' },
        cite: { zh: '《元史·地理志》', en: 'History of Yuan, Treatise on Geography' },
        gloss: { zh: '元朝的疆域超过汉唐，如何治理这样辽阔的土地，正是行省等制度要解决的问题。', en: 'Yuan was larger than Han or Tang; governing such a land was the problem the provinces and other offices had to solve.' },
      },
      {
        quote: { zh: '石人一只眼，挑动黄河天下反。', en: 'A stone man with but one eye: stir up the Yellow River, and the whole realm will rise.' },
        cite: { zh: '元末民谣', en: 'Folk rhyme of the late Yuan' },
        gloss: { zh: '据记载，韩山童、刘福通等人事先埋下独眼石人，又散布这首民谣；它借治河民工对沉重劳役的不满发动起义，红巾军随之而起。', en: 'By the usual account, Han Shantong and Liu Futong buried the one-eyed statue and spread the rhyme themselves, turning the river labourers’ anger at forced labour into revolt — and the Red Turbans rose.' },
      },
    ],
    causes: ['mongol-rise'],
    leads: ['ming-founding', 'yuan-exchange'],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['unity', 'frontier', 'change'],
    checks: [
      {
        q: { zh: '元朝实行行省制度有什么意义？', en: 'Why did the provincial system matter?' },
        options: [
          { zh: '加强对地方的控制，开创省制', en: 'It tightened central control and began the provinces' },
          { zh: '恢复了西周的分封制，诸侯世袭', en: 'It revived Zhou enfeoffment with hereditary lords' },
          { zh: '废除了地方的州县，由中央直辖', en: 'It abolished prefectures and counties for direct rule' },
          { zh: '只用来管理西藏等边疆地区', en: 'It was used only to govern Tibet and the frontiers' },
        ],
        answer: 0,
        why: { zh: '行省长官由中央任命，下辖路府州县，这一制度被明清沿用至今。', en: 'Governors were appointed by the court and ruled the lower levels; Ming and Qing kept the system, as China does today.' },
      },
      {
        q: { zh: '元朝管辖西藏地区的中央机构是——', en: 'Which Yuan court office governed Tibet?' },
        options: [
          { zh: '宣政院', en: 'The Xuanzheng Yuan' },
          { zh: '澎湖巡检司', en: 'The Penghu Inspectorate' },
          { zh: '中书省', en: 'The Central Secretariat' },
          { zh: '市舶司', en: 'The maritime trade office' },
        ],
        answer: 0,
        why: { zh: '宣政院管理佛教和西藏军政事务，西藏从此正式成为元朝的行政区。', en: 'The Xuanzheng Yuan ran Buddhism and Tibet’s affairs; Tibet thus became a formal Yuan administrative region.' },
      },
      {
        q: { zh: '回族在元代逐渐形成，这说明了什么？', en: 'The Hui took shape in Yuan times. What does this show?' },
        options: [
          { zh: '元朝的统一促进了民族交融', en: 'Yuan unification helped peoples blend' },
          { zh: '元朝禁止各族往来', en: 'Yuan forbade peoples to mix' },
          { zh: '回族是由蒙古族改名而来的', en: 'The Hui were Mongols under a new name' },
          { zh: '各族从此互不来往', en: 'Peoples stopped dealing with one another' },
        ],
        answer: 0,
        why: { zh: '统一的疆域使各族大范围迁徙、杂居，迁入的穆斯林与各族长期交融，形成了新的民族。', en: 'A united realm let peoples move and settle together; Muslim settlers blended with others over generations into a new people.' },
      },
    ],
  },
  {
    id: 'yuan-exchange',
    era: 'yuan',
    title: { zh: '元代的交通与文化', en: 'Roads, trade and culture under Yuan' },
    span: [1271, 1368],
    question: {
      zh: '元朝的大统一怎样促进了交通的发展和中外交流？元代文化科技有哪些新成就？',
      en: 'How did Yuan’s great unity advance transport and contact with the wider world, and what were Yuan’s new achievements in culture and science?',
    },
    answer: {
      zh: '元朝以大都为中心，在全国广设驿站，开凿会通河、通惠河，使大运河南北直通大都。疆域辽阔、交通便利，大都成为闻名世界的都市，马可·波罗等外国人来到中国。郭守敬编订《授时历》，黄道婆改进棉纺织技术，关汉卿等人的元曲深受百姓喜爱。',
      en: 'With Dadu at the centre, Yuan built post stations across the realm and dug the Huitong and Tonghui canals so the Grand Canal ran straight to the capital. A vast realm and good roads made Dadu a city known to the world, and Marco Polo and other foreigners came to China. Guo Shoujing made the Shoushi calendar, Huang Daopo improved cotton spinning and weaving, and the plays of Guan Hanqing and others were loved by ordinary people.',
    },
    maps: [
      { year: 1275, label: { zh: '1275年 · 元大都', en: '1275 · Yuan Dadu' } },
      { year: 1293, label: { zh: '1293年 · 运河直通大都', en: '1293 · the canal reaches Dadu' } },
    ],
    at: [114, 33, 50],
    background: [
      {
        year: 1267,
        text: {
          zh: '忽必烈决定把统治中心移到燕京一带。1267年，刘秉忠[[l-nansong-43|规划营建大都]]：城市方正，街道笔直，宫城坐落在全城的中轴线上，规模宏大。1272年元朝[[yuan_found|定都大都]]。大都既靠近蒙古草原，又便于控制中原，很快成为全国的政治中心和繁华的商业都市。',
          en: 'Kublai decided to move his seat to the Yanjing area. In 1267 Liu Bingzhong [[l-nansong-43|laid out Dadu]]: a square city of straight streets with the palace on its central axis, built on a grand scale. In 1272 Yuan [[yuan_found|made Dadu its capital]]. Close to the steppe yet able to command the Central Plain, it soon became the political centre and a thriving commercial city.',
        },
      },
      {
        text: {
          zh: '为了把辽阔的疆域连成一体，元朝以大都为中心，在全国修建了密集的驿站，用来传递政令、接待往来的官员和使者，驿路远达边疆。南方的粮食通过运河和海运源源不断地运往大都。',
          en: 'To bind the vast realm together, Yuan built a dense network of post stations radiating from Dadu, carrying orders and lodging officials and envoys on the move, with post roads reaching the frontiers. Southern grain flowed to Dadu by canal and by sea.',
        },
      },
    ],
    course: [
      {
        year: 1293,
        text: {
          zh: '隋唐大运河以洛阳为中心，从江南运粮到大都要绕一个大弯。元朝开凿会通河，又由郭守敬主持[[m-yuan-1293|开凿通惠河]]，大运河从此不必绕道洛阳，从杭州直达大都，这就是后来的京杭大运河。',
          en: 'The Sui–Tang Grand Canal centred on Luoyang, so grain from the south took a long detour to Dadu. Yuan dug the Huitong Canal and, under Guo Shoujing, [[m-yuan-1293|the Tonghui Canal]]; now the canal no longer swung through Luoyang but ran straight from Hangzhou to Dadu — the later Beijing–Hangzhou Grand Canal.',
        },
      },
      {
        year: 1275,
        text: {
          zh: '疆域辽阔、交通便利，使中外往来空前频繁。大都城里住着来自中亚、西亚和欧洲的商人、使者和传教士。意大利人[[marco_polo|马可·波罗]]来到中国，在元朝生活了十几年，他口述的游记让欧洲人看到了一个富庶的东方。泉州港商船云集，汪大渊[[l-yuan-16|两次随商船远航]]，记下了海外许多国家和地区的情况。',
          en: 'A vast realm with easy travel brought foreigners as never before. Merchants, envoys and missionaries from Central Asia, West Asia and Europe lived in Dadu. The Italian [[marco_polo|Marco Polo]] came to China and spent over a decade under Yuan; the account he dictated showed Europeans a rich and splendid East. Ships crowded Quanzhou, and Wang Dayuan, [[l-yuan-16|after two voyages on merchant ships]], described many lands overseas.',
        },
      },
      {
        year: 1280,
        text: {
          zh: '科技也有新成就。郭守敬主持全国天文测量，编成[[guoshoujing|《授时历》]]，以365.2425日为一年，与现行公历相同。黄道婆[[l-yuan-7|从崖州回到松江]]，传授从黎族学来的棉纺织技术，改进纺织工具，松江成为棉纺织业的中心。王祯写成[[l-yuan-9|《农书》]]，记录了大量农具，还介绍了木活字印刷。',
          en: 'Science advanced too. Guo Shoujing led astronomical surveys across the realm and made the [[guoshoujing|Shoushi calendar]], with a year of 365.2425 days — the same as today’s calendar. Huang Daopo [[l-yuan-7|came home to Songjiang from Yazhou]], taught the cotton techniques she had learned from the Li people and improved the tools, making Songjiang the centre of cotton weaving. Wang Zhen’s [[l-yuan-9|Treatise on Agriculture]] recorded a wealth of farm tools and described printing with wooden movable type.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '元代城市繁荣，市民需要娱乐，元曲由此兴盛。元曲包括杂剧和散曲：关汉卿的《窦娥冤》控诉了社会的黑暗，王实甫的《西厢记》歌颂了青年男女对爱情的追求，马致远的散曲意境深远。元曲通俗易懂，与唐诗、宋词并称。',
          en: 'Thriving cities wanted entertainment, and Yuan drama (yuanqu) flourished. It had two forms, stage plays and songs: Guan Hanqing’s Injustice to Dou E cried out against a cruel society, Wang Shifu’s Romance of the Western Chamber celebrated young love, and Ma Zhiyuan’s songs were rich in feeling. Plain and lively, yuanqu stands beside Tang poetry and Song lyrics.',
        },
      },
      {
        text: {
          zh: '元朝的大统一和畅通的交通，让各地区、各民族以及中国与世界的联系空前紧密。大都和大运河的格局被明清继承：明朝迁都北京后，北京长期是全国的政治中心。',
          en: 'Yuan’s great unity and open roads tied regions, peoples, and China and the world together more closely than ever. Ming and Qing inherited the pattern of Dadu and the Grand Canal: once Ming moved its capital there, Beijing stayed the political centre for centuries.',
        },
      },
    ],
    events: ['l-nansong-43', 'yuan_found', 'm-yuan-1293', 'marco_polo', 'l-yuan-16', 'guoshoujing', 'l-yuan-7', 'l-yuan-9'],
    people: [
      { name: { zh: '马可·波罗', en: 'Marco Polo' }, role: { zh: '意大利旅行家，他的游记把中国介绍给欧洲', en: 'Italian traveller whose account introduced China to Europe' }, person: 'marcopolo' },
      { name: { zh: '郭守敬', en: 'Guo Shoujing' }, role: { zh: '元代科学家，编订《授时历》，主持开凿通惠河', en: 'Yuan scientist who made the Shoushi calendar and the Tonghui Canal' }, person: 'guoshoujing' },
      { name: { zh: '黄道婆', en: 'Huang Daopo' }, role: { zh: '改进棉纺织技术的松江妇女', en: 'Songjiang woman who improved cotton spinning and weaving' }, person: 'huangdaopo' },
      { name: { zh: '王祯', en: 'Wang Zhen' }, role: { zh: '元代农学家，著《农书》，改进木活字印刷', en: 'Yuan agronomist, author of the Nong Shu, who improved wooden-type printing' }, person: 'wangzhen' },
      { name: { zh: '关汉卿', en: 'Guan Hanqing' }, role: { zh: '元代杂剧作家，作《窦娥冤》', en: 'Yuan playwright, author of Injustice to Dou E' }, person: 'guanhanqing' },
      { name: { zh: '马致远', en: 'Ma Zhiyuan' }, role: { zh: '元代曲作家，作《天净沙·秋思》', en: 'Yuan dramatist and songwriter, author of “Autumn Thoughts”' }, person: 'mazhiyuan' },
    ],
    terms: [
      { term: { zh: '驿站', en: 'Post station' }, def: { zh: '古代供传递公文的人和往来官员换马、住宿的机构，元朝遍布全国。', en: 'A station where couriers and travelling officials changed horses and lodged; Yuan had them across the realm.' } },
      { term: { zh: '京杭大运河', en: 'Beijing–Hangzhou Grand Canal' }, def: { zh: '元朝开凿会通河、通惠河后形成的从杭州直达大都的运河。', en: 'The canal running straight from Hangzhou to Dadu after Yuan dug the Huitong and Tonghui canals.' } },
      { term: { zh: '元曲', en: 'Yuan drama (yuanqu)' }, def: { zh: '元代流行的杂剧和散曲的合称。', en: 'The plays (zaju) and songs (sanqu) popular under Yuan.' } },
    ],
    sources: [
      {
        quote: { zh: '枯藤老树昏鸦，小桥流水人家，古道西风瘦马。', en: 'Withered vines, old trees, crows at dusk; a small bridge, flowing water, a cottage; an ancient road, west wind, a lean horse.' },
        cite: { zh: '马致远《天净沙·秋思》', en: 'Ma Zhiyuan, “Autumn Thoughts”, to the tune Tian Jing Sha' },
        gloss: { zh: '短短几句全用景物写出游子的孤寂，是元代散曲的名篇。', en: 'In a few lines of pure images it paints a traveller’s loneliness — a famous Yuan song.' },
      },
      {
        quote: { zh: '地也，你不分好歹何为地！天也，你错勘贤愚枉做天！', en: 'Earth, if you cannot tell good from bad, how are you Earth? Heaven, if you mistake the wise for the foolish, you are Heaven in vain!' },
        cite: { zh: '关汉卿《窦娥冤》第三折', en: 'Guan Hanqing, Injustice to Dou E, act 3' },
        gloss: { zh: '窦娥临刑前呼天抢地，借她之口，关汉卿控诉了社会的不公。', en: 'Dou E’s cry before her execution: through her, Guan Hanqing condemned the injustice of his society.' },
      },
    ],
    causes: ['yuan-rule'],
    leads: [],
    textbook: [{ book: 'g7b', unit: 2 }, { book: 'hs1', unit: 3 }],
    themes: ['exchange', 'culture'],
    checks: [
      {
        q: { zh: '元朝开凿会通河、通惠河，主要作用是什么？', en: 'What did Yuan’s Huitong and Tonghui canals mainly achieve?' },
        options: [
          { zh: '大运河不必绕道洛阳，直达大都', en: 'The canal ran straight to Dadu without the Luoyang detour' },
          { zh: '第一次沟通了长江和黄河', en: 'They joined the Yangtze and Yellow rivers for the first time' },
          { zh: '为西征中亚运送军队和物资', en: 'They carried troops and supplies west to Central Asia' },
          { zh: '把大都和北方的粮食大量运往江南', en: 'They shipped grain from Dadu and the north to the south' },
        ],
        answer: 0,
        why: { zh: '隋唐运河以洛阳为中心，元代截弯取直，南粮可以直接北运大都。', en: 'The Sui–Tang canal centred on Luoyang; Yuan cut the corner so southern grain went straight north to Dadu.' },
      },
      {
        q: { zh: '元代中外交往空前频繁，最主要的原因是什么？', en: 'What above all made foreign contact so frequent under Yuan?' },
        options: [
          { zh: '疆域辽阔，交通便利', en: 'A vast realm and easy travel' },
          { zh: '元朝实行严格的闭关政策', en: 'Yuan kept its borders tightly closed' },
          { zh: '元朝废除了驿站', en: 'Yuan abolished the post stations' },
          { zh: '宋词在欧洲流行', en: 'Song lyrics were popular in Europe' },
        ],
        answer: 0,
        why: { zh: '统一的疆域和发达的驿路、运河、海港，让商人、使者能够方便地往来。', en: 'A united realm with post roads, canals and ports let merchants and envoys come and go with ease.' },
      },
      {
        q: { zh: '黄道婆的主要贡献是什么？', en: 'What was Huang Daopo’s main contribution?' },
        options: [
          { zh: '推广和改进棉纺织技术', en: 'Spreading and improving cotton spinning and weaving' },
          { zh: '测量天文，编订《授时历》', en: 'Measuring the heavens to compile the Shoushi calendar' },
          { zh: '创作杂剧《窦娥冤》', en: 'Writing Injustice to Dou E' },
          { zh: '规划营建元朝的都城大都', en: 'Planning and laying out the Yuan capital Dadu' },
        ],
        answer: 0,
        why: { zh: '黄道婆把黎族的棉纺织技术带回松江并改进工具，推动了棉纺织业的发展。', en: 'She brought Li cotton techniques to Songjiang and improved the tools, advancing the cotton industry.' },
      },
    ],
  },
];
