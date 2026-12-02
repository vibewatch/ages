import type { Episode } from '../types.ts';

/** 明清 to 1840: from the founding of Ming to the eve of the Opium War (七下 第三单元 / 纲要上 第四单元). */
export const MINGQING: Episode[] = [
  // ------------------------------------------------------------------ 明朝的建立与君权加强
  {
    id: 'ming-founding',
    era: 'ming',
    title: { zh: '明朝的建立与君权加强', en: 'The founding of Ming and the growth of imperial power' },
    span: [1368, 1398],
    question: {
      zh: '朱元璋从元末起义军中崛起建立明朝，他为什么要废除丞相、把权力都抓在皇帝一人手里？',
      en: 'Zhu Yuanzhang rose from the rebel armies of late Yuan to found the Ming. Why did he abolish the chancellor and gather all power into the emperor’s own hands?',
    },
    answer: {
      zh: '朱元璋看到元末朝政混乱、权臣专横，一心要让朱家江山长久。他废行省、废丞相，让六部和地方三司直接听命于皇帝，又用锦衣卫监视官民、用八股取士控制读书人。君主专制由此空前加强，但也让皇帝负担沉重、思想受到束缚。',
      en: 'Zhu had watched late-Yuan government fall into disorder under overmighty ministers, and he meant his family’s rule to last. He abolished the branch secretariats and the chancellor so that the Six Ministries and the provincial offices answered to the emperor alone, watched officials and people through the Embroidered Uniform Guard, and controlled scholars through the eight-legged examination essay. Imperial autocracy grew stronger than ever, but the emperor was overloaded and thought was confined.',
    },
    maps: [
      { year: 1363, label: { zh: '1363年 · 元末群雄', en: '1363 · rivals of late Yuan' } },
      { year: 1382, label: { zh: '1382年 · 明朝一统', en: '1382 · Ming rules China' } },
    ],
    at: [114, 33.5, 48],
    background: [
      {
        year: 1363,
        text: {
          zh: '元朝末年，朝政腐败、赋役沉重，红巾军起义席卷各地。出身贫苦的朱元璋在起义军中崛起，1356年[[m-yuan-1356|攻占集庆]]，改名应天府，作为根据地，后来又任用刘基等谋士。1363年他在[[m-yuan-1363|鄱阳湖之战]]中大败陈友谅，随后又消灭了张士诚，成为南方最强的力量。',
          en: 'In the last years of Yuan, corrupt government and heavy taxes and labour drove the Red Turban rebellions across the land. Zhu Yuanzhang, born into a poor family, rose among the rebels; in 1356 he [[m-yuan-1356|took Jiqing]], renamed it Yingtian and made it his base, and later took advisers such as Liu Ji into his service. In 1363 he crushed Chen Youliang at the [[m-yuan-1363|Battle of Lake Poyang]], then destroyed Zhang Shicheng, becoming the strongest power in the south.',
        },
      },
      {
        text: {
          zh: '朱元璋亲眼看到，元朝后期权臣争斗、地方各自为政，朝廷终于失去了控制。他也担心身边的功臣和握有大权的丞相将来威胁皇位。怎样让天下的权力牢牢掌握在皇帝手中，成为他建国后最关心的问题。',
          en: 'Zhu had seen for himself how, in late Yuan, feuding ministers and provinces going their own way had cost the court its grip. He also feared that powerful generals and an all-powerful chancellor might one day threaten the throne. How to hold the empire’s power firmly in the emperor’s hands became his chief concern once he ruled.',
        },
      },
    ],
    course: [
      {
        year: 1368,
        text: {
          zh: '1368年，朱元璋在应天称帝，[[ming_found|建立明朝]]，年号洪武。同年，大将徐达北伐[[m-yuan-1368|攻入大都]]，元顺帝向北逃走，元朝在中原的统治结束。此后明军继续进军四川、云南和辽东，逐步统一了全国。',
          en: 'In 1368 Zhu Yuanzhang took the throne at Yingtian and [[ming_found|founded the Ming dynasty]], with the reign title Hongwu. That same year his general Xu Da marched north and [[m-yuan-1368|entered Dadu]]; the last Yuan emperor fled north and Yuan rule in China proper was over. Ming armies went on into Sichuan, Yunnan and Liaodong, step by step unifying the country.',
        },
      },
      {
        year: 1380,
        text: {
          zh: '在地方，明太祖[[m-ming-1376|废除行中书省]]，把一省的权力分给布政使司、按察使司和都指挥使司，三司互不统属。在中央，他借胡惟庸案[[ming_autocracy|废除丞相]]，由六部直接对皇帝负责。这样，地方和中央都没有人能独揽大权，一切大事由皇帝决断。',
          en: 'In the provinces the Hongwu Emperor [[m-ming-1376|abolished the branch secretariats]] and split their power among three offices, for administration, justice and the army, none of which commanded the others. At the centre he used the case of Hu Weiyong to [[ming_autocracy|abolish the post of chancellor]], making the Six Ministries answer directly to the emperor. No one, in the capital or the provinces, could now hold power alone; every great decision was the emperor’s.',
        },
      },
      {
        year: 1382,
        text: {
          zh: '他还[[l-ming-4|设立锦衣卫]]，负责侦察和审讯，监视官员和百姓。科举考试只从“四书”“五经”中出题，要求按朱熹的注释作答，文章格式固定，后来称为“八股文”。读书人想做官，就只能在规定的框架里思考。',
          en: 'He also [[l-ming-4|created the Embroidered Uniform Guard]] to spy, arrest and interrogate, keeping watch on officials and commoners alike. The civil examinations set questions only from the Four Books and Five Classics, demanded answers following Zhu Xi’s commentaries and fixed the form of the essay, later called the “eight-legged essay”. A scholar who wanted office had to think inside the frame he was given.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '这些措施使明朝的君主专制空前加强，政令能够直达全国，统治较为稳固。但皇帝要亲自处理大量政务，负担极重，后来不得不设内阁帮助处理奏章；八股取士又束缚了读书人的思想，不利于人才的成长。',
          en: 'These measures made Ming autocracy stronger than ever: orders reached every corner of the realm and rule was fairly stable. But the emperor had to handle a mass of business himself, and later rulers had to create a Grand Secretariat to help with the memorials; the eight-legged essay confined scholars’ thinking and stunted talent.',
        },
      },
      {
        year: 1398,
        text: {
          zh: '为了拱卫皇室，朱元璋还[[m-ming-1370|分封诸子为藩王]]，让他们镇守北边和各地要地。1398年[[m-ming-1398|朱元璋去世]]，继位的建文帝开始削藩。手握重兵的燕王朱棣会怎样应对？',
          en: 'To shield the throne Zhu also [[m-ming-1370|made his sons princes]], posting them to guard the northern frontier and key places. In 1398 [[m-ming-1398|Zhu Yuanzhang died]], and his grandson, the Jianwen Emperor, began to cut the princes down. How would Zhu Di, the Prince of Yan with a great army behind him, respond?',
        },
      },
    ],
    events: ['m-yuan-1356', 'm-yuan-1363', 'ming_found', 'm-yuan-1368', 'm-ming-1376', 'ming_autocracy', 'l-ming-4', 'm-ming-1370', 'm-ming-1398'],
    people: [
      { name: { zh: '朱元璋', en: 'Zhu Yuanzhang' }, role: { zh: '明太祖，年号洪武', en: 'Founder of Ming, the Hongwu Emperor' }, person: 'zhuyuanzhang' },
      { name: { zh: '徐达', en: 'Xu Da' }, role: { zh: '明朝开国大将，北伐攻入大都', en: 'Founding general who took Dadu' }, person: 'xuda' },
      { name: { zh: '刘基', en: 'Liu Ji' }, role: { zh: '朱元璋的重要谋士', en: 'One of Zhu Yuanzhang’s chief advisers' }, person: 'liuji' },
    ],
    terms: [
      { term: { zh: '君主专制', en: 'Imperial autocracy' }, def: { zh: '国家大权集中于皇帝一人，皇帝的决定不受其他机构制约。', en: 'All state power concentrated in the emperor, whose decisions no other body could check.' } },
      { term: { zh: '三司', en: 'The three provincial offices' }, def: { zh: '明朝在各省分设布政使司、按察使司、都指挥使司，分管行政、司法和军事，直接对中央负责。', en: 'Ming split each province among offices for administration, justice and the army, each answering to the court.' } },
      { term: { zh: '八股取士', en: 'The eight-legged essay' }, def: { zh: '明清科举以“四书”“五经”命题、以固定格式作文选拔官员的办法。', en: 'The Ming–Qing examination essay, set on the Four Books and Five Classics and written in a fixed form.' } },
    ],
    sources: [
      {
        quote: { zh: '以后子孙做皇帝时，并不许立丞相。', en: 'When my sons and grandsons are emperor hereafter, they are on no account to appoint a chancellor.' },
        cite: { zh: '朱元璋《皇明祖训》（明初）', en: 'Zhu Yuanzhang, Ancestral Instructions (early Ming)' },
        gloss: { zh: '朱元璋不仅自己废除丞相，还要子孙永远不许恢复，可见他要把大权长久地集中在皇帝手中。', en: 'Zhu did not just abolish the chancellor; he forbade his heirs ever to restore one, so determined was he to keep power with the emperor.' },
      },
    ],
    causes: ['yuan-rule'],
    leads: ['yongle', 'ming-life'],
    textbook: [{ book: 'g7b', unit: 3 }, { book: 'hs1', unit: 4 }],
    themes: ['unity', 'change'],
    checks: [
      {
        q: { zh: '明太祖废除丞相，最主要的目的是什么？', en: 'What was the main purpose of the Hongwu Emperor’s abolition of the chancellor?' },
        options: [
          { zh: '减轻皇帝处理政务的负担', en: 'To lighten the emperor’s workload' },
          { zh: '防止大臣专权，加强皇权', en: 'To stop ministers seizing power and strengthen the throne' },
          { zh: '让六部官员互相监督', en: 'To make the ministries spy on each other' },
          { zh: '为科举出身的人提供更多官职', en: 'To create more posts for examination graduates' },
        ],
        answer: 1,
        why: { zh: '废丞相后六部直接对皇帝负责，大权集于皇帝一身。皇帝的负担反而更重了，所以“减轻皇帝的负担”正好相反。', en: 'With no chancellor the ministries answered to the emperor, who held all power. His workload grew heavier, so “lightening his workload” is the opposite of what happened.' },
      },
      {
        q: { zh: '明朝在地方设布政使司、按察使司、都指挥使司，三司互不统属。这样做的作用是', en: 'Ming split each province among three offices that did not command one another. What did this achieve?' },
        options: [
          { zh: '使地方官员可以不经中央，自行决定大事', en: 'It let local officials decide great matters themselves, without the court' },
          { zh: '让地方的权力分散，便于中央控制', en: 'It divided local power so the centre could control it' },
          { zh: '恢复了元朝的行省制度', en: 'It restored the Yuan province system' },
          { zh: '把军权交给了藩王', en: 'It handed military power to the princes' },
        ],
        answer: 1,
        why: { zh: '三司分掌行政、司法、军事，谁也不能独揽一省大权，都要听命于中央。', en: 'With administration, justice and the army in separate hands, no one could dominate a province; all had to obey the court.' },
      },
      {
        q: { zh: '八股取士对明清社会最大的消极影响是', en: 'What was the most harmful effect of the eight-legged essay on Ming–Qing society?' },
        options: [
          { zh: '使平民完全不能参加科举', en: 'It barred commoners from the examinations' },
          { zh: '束缚了读书人的思想', en: 'It confined scholars’ thinking' },
          { zh: '让武将控制了朝政', en: 'It put generals in control of the court' },
          { zh: '使儒家经典失传', en: 'It caused the Confucian classics to be lost' },
        ],
        answer: 1,
        why: { zh: '考试只从经书出题、按固定注释和格式作答，读书人只能死记硬背，思想受到束缚。科举仍向平民开放。', en: 'Questions came only from the classics, answered by fixed commentaries in a fixed form, so scholars learned by rote. The examinations stayed open to commoners.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 明成祖：迁都北京与郑和下西洋
  {
    id: 'yongle',
    era: 'ming',
    title: { zh: '明成祖：迁都北京与郑和下西洋', en: 'The Yongle Emperor: a capital at Beijing and Zheng He’s voyages' },
    span: [1399, 1433],
    question: {
      zh: '明成祖为什么要把都城从南京迁到北京？他派郑和远航西洋，又想达到什么目的？',
      en: 'Why did the Yongle Emperor move the capital from Nanjing to Beijing, and what did he want from sending Zheng He across the Western Ocean?',
    },
    answer: {
      zh: '北京是明成祖起兵的根据地，又靠近北方边防前线，迁都便于控制北方、抵御蒙古；疏通大运河保证了北京的粮食供应。郑和七下西洋宣扬了明朝国威，加强了中国与亚非各国的联系，是世界航海史上的壮举。',
      en: 'Beijing was the base where Yongle had risen, and it lay close to the northern front, so moving there made it easier to hold the north and defend against the Mongols; reopening the Grand Canal kept the capital fed. Zheng He’s seven voyages displayed Ming power and tied China more closely to the lands of Asia and Africa, a landmark in the history of seafaring.',
    },
    maps: [
      { year: 1402, label: { zh: '1402年 · 靖难之役', en: '1402 · the Jingnan war' } },
      { year: 1421, label: { zh: '1421年 · 迁都北京', en: '1421 · capital at Beijing' } },
    ],
    at: [117, 35, 50],
    background: [
      {
        year: 1399,
        text: {
          zh: '建文帝即位后，担心手握重兵的叔父们威胁皇位，接连削夺藩王的权力。镇守北平的燕王朱棣久经沙场，实力最强。1399年，他以“清君侧”（清除皇帝身边的奸臣）为名[[m-ming-1399|在北平起兵]]，史称“靖难之役”。',
          en: 'The Jianwen Emperor, fearing that his uncles with their armies might threaten the throne, stripped the princes of their power one after another. The strongest was Zhu Di, Prince of Yan, a seasoned commander guarding Beiping. In 1399 he [[m-ming-1399|rose in arms at Beiping]], claiming to rid the emperor of evil advisers: the Jingnan war.',
        },
      },
      {
        year: 1402,
        text: {
          zh: '经过三年苦战，1402年燕军[[m-ming-1402|攻破南京]]，朱棣即皇帝位，年号永乐，他就是明成祖。建文帝下落不明。这时北方的蒙古虽已退回草原，仍不断南下侵扰，明朝的边防重心始终在北方。',
          en: 'After three years of hard fighting, in 1402 Zhu Di’s army [[m-ming-1402|took Nanjing]] and he became emperor with the reign title Yongle. The Jianwen Emperor vanished. The Mongols had withdrawn to the steppe but still raided southward, so the weight of Ming defence always lay in the north.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '北京是明成祖的根据地，又紧靠北方前线。他在这里营建宫殿，命宋礼[[l-ming-10|重开会通河]]，使南北大运河重新畅通，南方的粮食可以源源不断运到北方。1421年，明朝正式[[forbidden_city|迁都北京]]，紫禁城成为皇宫。',
          en: 'Beijing was Yongle’s own base and stood right behind the northern front. He built palaces there and had Song Li [[l-ming-10|reopen the Huitong Canal]], so that the Grand Canal ran again from south to north and southern grain could flow to the capital. In 1421 the Ming formally [[forbidden_city|moved the capital to Beijing]], with the Forbidden City as its palace.',
        },
      },
      {
        text: {
          zh: '明成祖还多次[[l-ming-9|亲征漠北]]，打击蒙古势力；在东北[[m-ming-1409|设立奴儿干都司]]，管辖黑龙江、乌苏里江流域和库页岛。他组织学者编成[[l-ming-8|《永乐大典》]]，又设内阁，让大学士协助处理政务。',
          en: 'Yongle also led armies [[l-ming-9|deep into the northern steppe]] several times to break Mongol power, and in the northeast he [[m-ming-1409|set up the Nurgan Regional Command]], governing the Heilongjiang and Ussuri basins and Sakhalin. He had scholars compile the [[l-ming-8|Yongle Encyclopedia]] and created the Grand Secretariat, whose grand secretaries helped him with state business.',
        },
      },
      {
        year: 1405,
        text: {
          zh: '1405年，明成祖派郑和率领庞大的船队[[m-ming-1405|从刘家港出发]]，开始[[zhenghe|下西洋]]。到1433年，郑和先后七次远航，访问了亚非三十多个国家和地区，最远到达非洲东海岸和红海沿岸；[[l-ming-14|最后一次]]出航在1431年。船队带去丝绸、瓷器，换回各地特产，许多国家派使者随船来访。',
          en: 'In 1405 Yongle sent Zheng He with a great fleet [[m-ming-1405|out from Liujiagang]] on the first of the [[zhenghe|voyages to the Western Ocean]]. By 1433 Zheng He had sailed seven times, visiting more than thirty lands in Asia and Africa and reaching as far as the east coast of Africa and the Red Sea; the [[l-ming-14|last voyage]] set out in 1431. The fleets carried silk and porcelain, brought back local goods, and many states sent envoys back to China with them.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '迁都北京后，北京成为全国的政治中心，明朝加强了对北方和东北的控制。郑和下西洋比欧洲人的远洋航行早了半个多世纪，促进了中国与亚非各国的友好往来和经济文化交流，是世界航海史上的壮举。',
          en: 'With the capital at Beijing, the city became the political centre of the realm and Ming held the north and northeast more firmly. Zheng He sailed more than half a century before the great European voyages; his fleets furthered friendship, trade and cultural exchange with Asia and Africa, a landmark in world seafaring.',
        },
      },
      {
        year: 1424,
        text: {
          zh: '1424年，明成祖在[[m-ming-1424|第五次北征]]回师途中去世。此后明朝不再主动出击，蒙古各部又强盛起来。皇帝守在“国门”口，明朝怎样守住漫长的北方边境？',
          en: 'In 1424 Yongle died on the way home from his [[m-ming-1424|fifth northern campaign]]. After him the Ming no longer took the war to the steppe, and the Mongol tribes grew strong again. With the emperor now sitting at the gate, how would the Ming hold its long northern frontier?',
        },
      },
    ],
    events: ['m-ming-1399', 'm-ming-1402', 'l-ming-10', 'forbidden_city', 'l-ming-9', 'm-ming-1409', 'l-ming-8', 'm-ming-1405', 'zhenghe', 'l-ming-14', 'm-ming-1424'],
    people: [
      { name: { zh: '朱棣', en: 'Zhu Di' }, role: { zh: '明成祖，年号永乐', en: 'The Yongle Emperor' }, person: 'zhudi' },
      { name: { zh: '郑和', en: 'Zheng He' }, role: { zh: '宦官，七次率船队下西洋', en: 'Court eunuch who led seven voyages' }, person: 'zhenghe' },
      { name: { zh: '宋礼', en: 'Song Li' }, role: { zh: '工部尚书，主持重开会通河', en: 'Minister of Works who reopened the Huitong Canal' }, person: 'songli' },
    ],
    terms: [
      { term: { zh: '靖难之役', en: 'The Jingnan war' }, def: { zh: '1399—1402年燕王朱棣起兵夺取皇位的战争。', en: 'The war of 1399–1402 in which Zhu Di, Prince of Yan, seized the throne.' } },
      { term: { zh: '西洋', en: 'The Western Ocean' }, def: { zh: '明朝人指今南海以西的海洋和沿岸地区，包括印度洋沿岸。', en: 'To Ming people, the seas and coasts west of the South China Sea, including the Indian Ocean.' } },
      { term: { zh: '内阁', en: 'The Grand Secretariat' }, def: { zh: '明成祖设立的辅助皇帝处理政务的机构，由大学士组成。', en: 'The body of grand secretaries set up by Yongle to help the emperor with state business.' } },
    ],
    sources: [
      {
        quote: { zh: '云帆高张，昼夜星驰，涉彼狂澜，若履通衢。', en: 'Our cloud-like sails spread high, we raced on day and night like stars, crossing the raging waves as if walking a broad highway.' },
        cite: { zh: '郑和等《天妃灵应之记》碑（1431年，福建长乐）', en: 'Zheng He et al., stele to the Celestial Consort (1431, Changle, Fujian)' },
        gloss: { zh: '郑和在最后一次出航前立碑记述航行，可见船队规模之大、航海技术之高。', en: 'Zheng He’s own account, set up before his last voyage, shows the scale of the fleet and the skill of its seamanship.' },
      },
    ],
    causes: ['ming-founding'],
    leads: ['ming-frontier'],
    textbook: [{ book: 'g7b', unit: 3 }, { book: 'hs1', unit: 4 }],
    themes: ['unity', 'exchange', 'frontier'],
    checks: [
      {
        q: { zh: '明成祖迁都北京，最主要的考虑是', en: 'What was the chief reason Yongle moved the capital to Beijing?' },
        options: [
          { zh: '北京经济比南京发达，物产丰富', en: 'Beijing was richer and better supplied than Nanjing' },
          { zh: '便于控制北方、加强对蒙古的防御', en: 'To control the north and defend against the Mongols' },
          { zh: '方便郑和船队出海', en: 'To make it easier for Zheng He’s fleets to sail' },
          { zh: '南京在靖难之役中被完全毁坏', en: 'Nanjing had been wholly destroyed in the Jingnan war' },
        ],
        answer: 1,
        why: { zh: '北京是他的根据地，又靠近北方前线。北京的粮食还要靠大运河从南方运来，可见它并不比南方富庶。', en: 'Beijing was his base and close to the front. Its grain still had to come up the canal from the south, so it was not the richer region.' },
      },
      {
        q: { zh: '为了保证北京的粮食供应，明成祖采取了什么措施？', en: 'What did Yongle do to keep Beijing supplied with grain?' },
        options: [
          { zh: '重开会通河，使大运河南北畅通', en: 'Reopened the Huitong Canal so the Grand Canal ran through' },
          { zh: '在东北设立奴儿干都司', en: 'Set up the Nurgan Command in the northeast' },
          { zh: '派郑和下西洋，从海外采购粮食', en: 'Sent Zheng He’s fleets to buy grain from overseas' },
          { zh: '编纂《永乐大典》', en: 'Compiled the Yongle Encyclopedia' },
        ],
        answer: 0,
        why: { zh: '会通河疏通后，南方的漕粮可以经运河一直运到北京。', en: 'With the Huitong section open, tax grain from the south could travel the canal all the way to Beijing.' },
      },
      {
        q: { zh: '关于郑和下西洋，下列说法正确的是', en: 'Which statement about Zheng He’s voyages is correct?' },
        options: [
          { zh: '目的是寻找新大陆，在海外建立殖民地和贸易据点', en: 'They aimed to find new lands and found colonies and trading posts overseas' },
          { zh: '一共进行了三次，最远到达印度', en: 'There were three voyages, reaching no further than India' },
          { zh: '加强了与亚非各国的联系，早于欧洲人远航', en: 'They tied China to Asia and Africa, before Europe’s great voyages' },
          { zh: '最远到达了美洲', en: 'They reached as far as the Americas' },
        ],
        answer: 2,
        why: { zh: '郑和七下西洋，最远到非洲东海岸，以友好往来和贸易为主，没有建立殖民地。', en: 'Zheng He sailed seven times, as far as East Africa, for diplomacy and trade; he founded no colonies.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 明朝的边防：长城与抗倭
  {
    id: 'ming-frontier',
    era: 'ming',
    title: { zh: '明朝的边防：长城与抗倭', en: 'Ming frontiers: the Great Wall and the fight against the wokou' },
    span: [1449, 1582],
    question: {
      zh: '明朝的北方有蒙古，东南沿海有倭寇。明朝是怎样守住这两条漫长的边防线的？',
      en: 'Ming faced the Mongols in the north and the wokou pirates on the southeast coast. How did it hold these two long frontiers?',
    },
    answer: {
      zh: '在北方，明朝经历土木之变后大规模修筑长城，最终又以俺答封贡、开放互市换来了长期和平；在东南，戚继光等将领训练新军平定了倭患，放宽海禁也减少了走私和海盗。军事防御与和平交往相结合，边防才稳定下来，但长期用兵耗费巨大。',
      en: 'In the north, after the Tumu crisis Ming rebuilt the Great Wall on a vast scale, and in the end bought a long peace by granting Altan Khan a title and opening border markets. In the southeast, Qi Jiguang and other generals trained new armies and ended the pirate raids, and easing the sea ban cut smuggling and piracy. Defence combined with peaceful exchange steadied the frontiers, but the long wars cost enormous sums.',
    },
    maps: [
      { year: 1449, label: { zh: '1449年 · 土木之变', en: '1449 · the Tumu crisis' } },
      { year: 1571, label: { zh: '1571年 · 俺答封贡', en: '1571 · peace with Altan Khan' } },
    ],
    at: [115, 35, 52],
    background: [
      {
        year: 1449,
        text: {
          zh: '明朝初年，退回草原的蒙古已分裂为鞑靼、瓦剌等部；明成祖以后，它们时常南下。1449年，瓦剌首领也先进攻明朝，明英宗听信宦官王振，仓促亲征，在土木堡兵败被俘，史称[[m-ming-1449|土木之变]]。明朝北方的防御一下子暴露出巨大的漏洞。',
          en: 'Back on the steppe the Mongols had split early in the Ming into the Tatars, the Oirats and others; after Yongle they often raided south. In 1449 the Oirat leader Esen attacked; the Zhengtong Emperor, swayed by the eunuch Wang Zhen, hurried out to fight in person and was defeated and captured at Tumu Fortress: the [[m-ming-1449|Tumu crisis]]. It laid bare how weak the northern defences had become.',
        },
      },
      {
        text: {
          zh: '在东南，元末明初起，日本的一些武士、商人和海盗就不断骚扰沿海，被称为“倭寇”。明朝实行海禁，严禁私人出海贸易，沿海一些走私商人也与倭寇勾结。到明朝中期，倭患越来越严重，沿海百姓深受其害。',
          en: 'In the southeast, from the late Yuan and early Ming, Japanese warriors, traders and pirates — the wokou — harried the coast. Ming enforced a sea ban forbidding private overseas trade, and some coastal smugglers joined forces with the pirates. By the mid-Ming the raids had grown worse and worse, and coastal people suffered terribly.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '英宗被俘后，升任兵部尚书的于谦拥立明代宗，调集军队，在[[l-ming-17|北京保卫战]]中击退瓦剌。此后，明朝转向以守为主，在北方[[m-ming-1474|大规模修筑边墙]]。经过多次修建，[[ming_wall|明长城]]西起嘉峪关，东到鸭绿江，今天我们看到的长城大多是这时修的。',
          en: 'With the emperor a prisoner, Yu Qian, newly made minister of war, put the Jingtai Emperor on the throne, gathered troops and drove off the Oirats in the [[l-ming-17|defence of Beijing]]. From then on Ming chose defence: in the north it [[m-ming-1474|built border walls on a vast scale]]. After many rounds of building, the [[ming_wall|Ming Great Wall]] ran from Jiayu Pass in the west to the Yalu River in the east; most of the wall we see today is Ming work.',
        },
      },
      {
        year: 1561,
        text: {
          zh: '嘉靖年间，倭寇大举侵扰浙江、福建。戚继光招募农民和矿工，严格训练，组成纪律严明的“戚家军”。1561年他在[[qijiguang|台州九战九捷]]，1563年又与俞大猷在[[l-ming-28|平海卫大破倭寇]]，东南沿海的倭患基本平定。后来明朝放宽海禁，准许私人出海贸易，海上也更加安定。',
          en: 'In the Jiajing reign pirates raided Zhejiang and Fujian in force. Qi Jiguang recruited farmers and miners, drilled them hard and made them the disciplined “Qi family army”. In 1561 he [[qijiguang|won nine battles out of nine at Taizhou]], and in 1563, with Yu Dayou, he [[l-ming-28|routed the pirates at Pinghai]]; the coastal raids were essentially ended. Later Ming eased the sea ban and allowed private trade overseas, and the seas grew calmer.',
        },
      },
      {
        year: 1571,
        text: {
          zh: '北方的蒙古俺答汗要求通贡互市不成，1550年率兵[[m-ming-1550|围攻北京]]。几经交涉，1571年明朝[[m-ming-1571|册封俺答为顺义王]]，在边境开放互市。蒙古的马匹、皮毛换来汉族的粮食、布匹和铁锅，此后北方边境几十年大体安宁。',
          en: 'In the north, Altan Khan of the Mongols, refused the tribute trade and border markets he asked for, [[m-ming-1550|besieged Beijing]] in 1550. After long negotiation, in 1571 the Ming [[m-ming-1571|made Altan Prince Shunyi]] and opened markets along the border. Mongol horses and furs were traded for Han grain, cloth and iron pots, and for decades afterwards the northern frontier was largely at peace.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '长城和抗倭保卫了北方和东南沿海百姓的生产生活；而俺答封贡说明，比起单靠城墙，互市与和平交往更能让边境长久安定，也促进了蒙汉经济交流和民族交融。',
          en: 'The Wall and the war on the pirates protected the lives and work of people in the north and along the coast. Yet the peace with Altan shows that trade and peaceful contact did more than walls alone to keep a frontier quiet, and they drew Mongol and Han economies and peoples closer together.',
        },
      },
      {
        text: {
          zh: '但修城、驻军、征战花费巨大，明朝的财政越来越紧张，官场也日益腐败。到万历初年，国家已到了不得不改革的地步，明朝能否摆脱危机？',
          en: 'But walls, garrisons and campaigns cost a fortune; Ming finances grew ever tighter and officialdom ever more corrupt. By the start of the Wanli reign the state could no longer avoid reform. Could the Ming escape its crisis?',
        },
      },
    ],
    events: ['m-ming-1449', 'l-ming-17', 'm-ming-1474', 'ming_wall', 'qijiguang', 'l-ming-28', 'm-ming-1550', 'm-ming-1571'],
    people: [
      { name: { zh: '于谦', en: 'Yu Qian' }, role: { zh: '兵部尚书，领导北京保卫战', en: 'Minister of war who led the defence of Beijing' }, person: 'yuqian' },
      { name: { zh: '戚继光', en: 'Qi Jiguang' }, role: { zh: '抗倭名将，组建戚家军', en: 'General who raised the Qi family army against the pirates' }, person: 'qijiguang' },
      { name: { zh: '俞大猷', en: 'Yu Dayou' }, role: { zh: '抗倭名将，与戚继光并称', en: 'Fellow general of the anti-pirate wars' }, person: 'yudayou' },
      { name: { zh: '俺答汗', en: 'Altan Khan' }, role: { zh: '蒙古首领，受封顺义王', en: 'Mongol leader made Prince Shunyi' }, person: 'anda' },
    ],
    terms: [
      { term: { zh: '倭寇', en: 'Wokou' }, def: { zh: '元末至明朝骚扰中国沿海的日本武士、商人和海盗，后来也有中国海盗、走私商人与之勾结。', en: 'Japanese warriors, traders and pirates who raided China’s coast from late Yuan through Ming, later joined by Chinese pirates and smugglers.' } },
      { term: { zh: '海禁', en: 'The sea ban' }, def: { zh: '明朝禁止私人出海贸易的政策。', en: 'The Ming ban on private overseas trade.' } },
      { term: { zh: '互市', en: 'Border markets' }, def: { zh: '中原王朝与周边民族在边境设立的贸易市场。', en: 'Markets on the frontier where the dynasty and neighbouring peoples traded.' } },
    ],
    sources: [
      {
        quote: { zh: '封侯非我意，但愿海波平。', en: 'To be made a lord is not my wish; I only hope the waves of the sea are calm.' },
        cite: { zh: '戚继光《韬钤深处》（明）', en: 'Qi Jiguang, “Deep in the Study of War” (Ming)' },
        gloss: { zh: '戚继光青年时写下这两句诗，表明他抗击倭寇是为了保卫沿海平安，而不是为了个人功名。', en: 'Written when Qi was young: he fought the pirates to make the coast safe, not for his own fame.' },
      },
    ],
    causes: ['yongle'],
    leads: ['ming-fall'],
    textbook: [{ book: 'g7b', unit: 3 }, { book: 'hs1', unit: 4 }],
    themes: ['frontier', 'exchange'],
    checks: [
      {
        q: { zh: '土木之变后，明朝在北方防御上的主要变化是', en: 'After the Tumu crisis, how did Ming defence in the north change?' },
        options: [
          { zh: '多次出兵远征漠北，彻底消灭蒙古', en: 'It sent repeated expeditions to wipe out the Mongols for good' },
          { zh: '转向以守为主，大规模修筑长城', en: 'It turned to defence and rebuilt the Wall on a vast scale' },
          { zh: '把都城迁回南京', en: 'It moved the capital back to Nanjing' },
          { zh: '放弃北方边境，退守黄河一线', en: 'It abandoned the frontier and fell back to the Yellow River' },
        ],
        answer: 1,
        why: { zh: '明成祖以后明朝已无力远征，土木之变更暴露了防御的薄弱，于是明朝不断修筑长城。', en: 'After Yongle the Ming could no longer campaign far; Tumu showed how thin its defences were, so it kept building the Wall.' },
      },
      {
        q: { zh: '戚继光能够平定倭患，关键在于', en: 'What was the key to Qi Jiguang’s success against the pirates?' },
        options: [
          { zh: '请外国军队帮忙', en: 'He called in foreign troops' },
          { zh: '与倭寇首领签订和约，开放沿海贸易', en: 'He made a treaty with the pirate chiefs and opened coastal trade' },
          { zh: '招募民众，训练出纪律严明的军队', en: 'He recruited ordinary people and trained a disciplined army' },
          { zh: '沿海岸修筑一道海上长城', en: 'He built a great wall along the coast' },
        ],
        answer: 2,
        why: { zh: '戚继光招募农民、矿工，严格训练，戚家军纪律严明、作战勇敢，屡战屡胜。', en: 'Qi recruited farmers and miners and drilled them hard; his disciplined, brave army won battle after battle.' },
      },
      {
        q: { zh: '“俺答封贡”以后，明朝北方边境几十年大体安宁。这说明', en: 'After Altan Khan received his title, the northern frontier was largely quiet for decades. What does this show?' },
        options: [
          { zh: '长城已经完全挡住了蒙古骑兵', en: 'The Wall had completely stopped the Mongol cavalry' },
          { zh: '蒙古已被明朝消灭', en: 'The Mongols had been destroyed by the Ming' },
          { zh: '和平交往、开放互市有利于边疆安定', en: 'Peaceful contact and open markets kept the frontier stable' },
          { zh: '明朝放弃了北方的防御，不再修长城', en: 'The Ming gave up defending the north and stopped building the Wall' },
        ],
        answer: 2,
        why: { zh: '1550年俺答还围攻过北京；正是封贡和互市满足了双方的需要，才换来长期的和平。', en: 'Altan had besieged Beijing in 1550; it was the title and the markets, meeting both sides’ needs, that brought lasting peace.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 明朝的经济与文化
  {
    id: 'ming-life',
    era: 'ming',
    title: { zh: '明朝的经济与文化', en: 'Ming economy and culture' },
    span: [1500, 1644],
    question: {
      zh: '明朝中后期，商业空前活跃，思想和文化也出现了新气象。经济的变化和文化的繁荣之间有什么联系？',
      en: 'In the mid and late Ming, trade flourished as never before, and thought and culture took on a new look. How were the changes in the economy and the flowering of culture connected?',
    },
    answer: {
      zh: '农业和手工业的发展让更多产品进入市场，商帮兴起，白银大量流入，苏州等地出现了“机户出资，机工出力”的资本主义萌芽。城市繁荣让市民有了读小说、看戏的需求，商业出版发达；王守仁、李贽等人的思想冲击了僵化的正统观念，科技著作也注重总结实际经验。',
      en: 'Growing farms and workshops sent more goods to market; merchant groups rose, silver poured in, and in places like Suzhou “workshop owners put up the money and weavers their labour” — the sprouts of capitalism. Thriving cities created readers of novels and audiences for plays, and commercial printing boomed; the ideas of Wang Shouren and Li Zhi shook rigid orthodoxy, and scientific works summed up practical experience.',
    },
    maps: [{ year: 1600, label: { zh: '1600年 · 明朝后期', en: '1600 · late Ming' } }],
    at: [116, 30, 36],
    background: [
      {
        year: 1567,
        text: {
          zh: '明朝中期以后，社会比较安定，农业生产不断进步。原产美洲的玉米、番薯等作物在明朝后期传入，能在山地种植；棉花种植推广到各地。手工业中，景德镇的瓷器、苏州的丝织品闻名全国。1567年[[m-ming-1567|隆庆开关]]，准许私人出海贸易，海外的白银大量流入。',
          en: 'From the mid-Ming society was fairly settled and farming kept improving. Maize and sweet potatoes from the Americas arrived in the late Ming and could grow on hillsides; cotton spread across the country. Among crafts, Jingdezhen porcelain and Suzhou silk were famous everywhere. In 1567 the [[m-ming-1567|Longqing opening]] allowed private overseas trade, and foreign silver flowed in.',
        },
      },
      {
        text: {
          zh: '越来越多的产品被拿到市场上出售，长途贩运的商人也多起来。他们以同乡关系结成[[ep-ming-shangbang|商帮]]，互相扶持，其中徽商和晋商最有实力。白银逐渐成为主要货币，南北各地出现了许多繁华的城市和市镇。',
          en: 'More and more goods were made for sale, and long-distance traders multiplied. They banded together with people from home into [[ep-ming-shangbang|merchant groups]] that helped one another; the Huizhou and Shanxi merchants were the strongest. Silver became the main currency, and busy cities and market towns grew up north and south.',
        },
      },
    ],
    course: [
      {
        year: 1601,
        text: {
          zh: '在苏州的丝织业中，一些机户拥有几台织机，雇佣机工织造，按日付给工钱。1601年，[[l-ming-39|苏州织工反抗税监]]的事件中，官员上奏说当地“机户出资，机工出力”。这种雇佣关系是一种新的生产关系，史称资本主义萌芽，但在当时只是零星出现。',
          en: 'In Suzhou’s silk industry, some workshop owners had several looms and hired weavers for a daily wage. When [[l-ming-39|Suzhou weavers rose against the tax eunuch]] in 1601, an official reported that there “the owners put up the money and the weavers their labour”. This hiring for wages was a new relation of production, known as the sprouts of capitalism, though it was still rare.',
        },
      },
      {
        year: 1508,
        text: {
          zh: '思想上，[[ep-ming-yangming|王守仁在贵州龙场悟道]]，此后提出“致良知”“知行合一”，发展了心学。他认为人人心中都有良知，不必死守书本教条。后来的李贽更大胆，反对把孔子的话当作判断是非的唯一标准。这些思想在城市和读书人中影响很大。',
          en: 'In thought, [[ep-ming-yangming|Wang Shouren had his awakening at Longchang in Guizhou]] and went on to teach “extending innate knowing” and “the unity of knowing and acting”, developing the School of Mind: everyone has moral knowledge within, and need not cling to bookish dogma. Later Li Zhi went further, refusing to treat Confucius’s words as the only test of right and wrong. Such ideas spread widely among townsfolk and scholars.',
        },
      },
      {
        text: {
          zh: '科技方面，李时珍、宋应星、徐光启的著作[[ming_science|总结了医药、手工业和农业的经验]]，宋应星的[[l-ming-50|《天工开物》]]记录了大量生产技术；徐光启还与利玛窦[[l-ming-42|合译《几何原本》]]。文学方面，[[ming_novels|长篇小说]]广为流传，汤显祖写成[[l-ming-36|《牡丹亭》]]。',
          en: 'In science, the works of Li Shizhen, Song Yingxing and Xu Guangqi [[ming_science|summed up experience in medicine, crafts and farming]]; Song’s [[l-ming-50|Exploitation of the Works of Nature]] recorded a wealth of production techniques, and Xu with Matteo Ricci [[l-ming-42|translated Euclid’s Elements]]. In literature, [[ming_novels|long novels]] were read everywhere, and Tang Xianzu wrote [[l-ming-36|The Peony Pavilion]].',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '商品经济的发展、城市的繁荣，让市民有了阅读和娱乐的需求，书坊大量刊印小说、戏曲，《三国演义》《水浒传》《西游记》因此流传到千家万户。文化不再只属于少数读书人，也走进了普通市民的生活。',
          en: 'Growing trade and thriving cities gave townsfolk a taste for reading and entertainment; printers turned out novels and plays in quantity, and Romance of the Three Kingdoms, Water Margin and Journey to the West reached countless homes. Culture no longer belonged only to a few scholars; it entered ordinary town life.',
        },
      },
      {
        text: {
          zh: '不过，资本主义萌芽只出现在少数地区和行业，农业和家庭手工业相结合的自然经济仍占主导，重农抑商的政策也限制着它的发展。这种新因素在明清时期始终发展缓慢。',
          en: 'Still, the sprouts of capitalism appeared only in a few places and trades. A self-sufficient economy of farming joined with household crafts remained dominant, and policies that favoured farming over trade held the new forces back. They grew only slowly through Ming and Qing.',
        },
      },
    ],
    events: ['m-ming-1567', 'ep-ming-shangbang', 'l-ming-39', 'ep-ming-yangming', 'ming_science', 'l-ming-50', 'l-ming-42', 'ming_novels', 'l-ming-36'],
    people: [
      { name: { zh: '王守仁', en: 'Wang Shouren' }, role: { zh: '号阳明，心学的代表人物', en: 'Known as Yangming; leader of the School of Mind' }, person: 'wangyangming' },
      { name: { zh: '李贽', en: 'Li Zhi' }, role: { zh: '思想家，批判僵化的正统观念', en: 'Thinker who attacked rigid orthodoxy' }, person: 'lizhi' },
      { name: { zh: '李时珍', en: 'Li Shizhen' }, role: { zh: '医药学家，著《本草纲目》', en: 'Physician, author of the Compendium of Materia Medica' }, person: 'lishizhen' },
      { name: { zh: '宋应星', en: 'Song Yingxing' }, role: { zh: '科学家，著《天工开物》', en: 'Scientist, author of the Exploitation of the Works of Nature (Tiangong Kaiwu)' }, person: 'songyingxing' },
      { name: { zh: '徐光启', en: 'Xu Guangqi' }, role: { zh: '科学家，著《农政全书》，与利玛窦合译《几何原本》', en: 'Scientist, author of the Complete Treatise on Agriculture, who translated Euclid with Matteo Ricci' }, person: 'xuguangqi' },
    ],
    terms: [
      { term: { zh: '商帮', en: 'Merchant groups (shangbang)' }, def: { zh: '明清时以地域和乡亲关系结成的商人群体，以徽商、晋商最为著名。', en: 'Ming–Qing groups of merchants bound by home region and kinship; the Huizhou and Shanxi merchants were the best known.' } },
      { term: { zh: '资本主义萌芽', en: 'Sprouts of capitalism' }, def: { zh: '明朝中后期出现的雇主出钱、雇工出力的雇佣关系，是一种新的生产关系。', en: 'The hiring of wage workers by owners of capital that appeared in the mid and late Ming: a new relation of production.' } },
      { term: { zh: '心学', en: 'The School of Mind' }, def: { zh: '王守仁发展的儒家学说，认为道理就在人的心中，主张致良知、知行合一。', en: 'Wang Shouren’s Confucian teaching that principle lies in the mind, calling for extending innate knowing and uniting knowing with acting.' } },
    ],
    sources: [
      {
        quote: { zh: '机户出资，机工出力，相依为命久矣。', en: 'The workshop owners put up the money and the weavers their labour; they have long depended on one another to live.' },
        cite: { zh: '《明神宗实录》（1601年苏州织工事件）', en: 'Veritable Records of the Wanli Emperor (on the Suzhou weavers, 1601)' },
        gloss: { zh: '一方出钱、一方出力挣工钱，这正是资本主义萌芽中的雇佣关系。', en: 'One side supplies money, the other works for wages: exactly the hiring relation of the sprouts of capitalism.' },
      },
      {
        quote: { zh: '知是行之始，行是知之成。', en: 'Knowing is the beginning of acting; acting is the completion of knowing.' },
        cite: { zh: '王守仁《传习录》（明）', en: 'Wang Shouren, Instructions for Practical Living (Ming)' },
        gloss: { zh: '王守仁认为知与行不能分开，道理要在行动中实现，而不只是背诵书本。', en: 'Wang held that knowing and acting cannot be parted: principle is realised in action, not just recited from books.' },
      },
    ],
    causes: ['ming-founding'],
    leads: [],
    textbook: [{ book: 'g7b', unit: 3 }, { book: 'hs1', unit: 4 }],
    themes: ['society', 'culture', 'change'],
    checks: [
      {
        q: { zh: '“机户出资，机工出力”反映了明朝中后期出现的什么现象？', en: '“The owners put up the money and the weavers their labour” describes what new development of the mid and late Ming?' },
        options: [
          { zh: '商帮的形成', en: 'The rise of merchant groups' },
          { zh: '资本主义萌芽', en: 'The sprouts of capitalism' },
          { zh: '海禁政策', en: 'The sea ban' },
          { zh: '自然经济的瓦解', en: 'The collapse of the self-sufficient economy' },
        ],
        answer: 1,
        why: { zh: '雇主出钱、雇工出力领取工钱，是资本主义性质的雇佣关系。但当时自然经济仍占主导，并没有瓦解。', en: 'Owners paying wage workers is a capitalist relation of hiring. The self-sufficient economy still dominated and had not collapsed.' },
      },
      {
        q: { zh: '明朝后期《西游记》等小说能广泛流传，主要原因是', en: 'Why could novels such as Journey to the West spread so widely in the late Ming?' },
        options: [
          { zh: '科举考试要考小说', en: 'Novels were set in the examinations' },
          { zh: '皇帝下令各地官府统一刊印推广', en: 'The emperor ordered officials everywhere to print them' },
          { zh: '城市繁荣，市民有了阅读需求', en: 'Cities flourished and townsfolk wanted to read' },
          { zh: '活字印刷在明朝才发明', en: 'Movable type was first invented in the Ming' },
        ],
        answer: 2,
        why: { zh: '繁荣的城市里有大量市民读者，书坊为赚钱大量刊印小说戏曲。活字印刷早在北宋就已发明。', en: 'Thriving cities held many readers, and printers published novels and plays for profit. Movable type dated back to the Northern Song.' },
      },
      {
        q: { zh: '王守仁提出“知行合一”，李贽反对以孔子的是非为唯一标准。他们的共同之处是', en: 'Wang Shouren taught the unity of knowing and acting; Li Zhi rejected Confucius as the only test of right and wrong. What did they share?' },
        options: [
          { zh: '都主张立即废除科举制度', en: 'Both wanted the examinations abolished at once' },
          { zh: '都冲击了僵化的正统思想', en: 'Both challenged rigid orthodox thinking' },
          { zh: '都主张重农抑商', en: 'Both favoured farming over trade' },
          { zh: '都是西方传教士', en: 'Both were Western missionaries' },
        ],
        answer: 1,
        why: { zh: '他们都反对死守教条，强调人自己的判断，对八股取士下僵化的思想是一种冲击。', en: 'Both rejected clinging to dogma and stressed one’s own judgement, a challenge to the rigid thinking of the examination culture.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 明朝的灭亡与清兵入关
  {
    id: 'ming-fall',
    era: 'ming',
    title: { zh: '明朝的灭亡与清兵入关', en: 'The fall of Ming and the Qing entry through the passes' },
    span: [1572, 1644],
    question: {
      zh: '张居正改革曾让明朝一度好转，为什么几十年后明朝还是灭亡了，最后入主北京的又是清朝？',
      en: 'Zhang Juzheng’s reforms briefly revived the Ming. Why did it still fall a few decades later, and why was it the Qing that finally took Beijing?',
    },
    answer: {
      zh: '张居正死后改革多被废除，皇帝怠政、宦官专权、党争激烈，朝政日益腐败；为对付后金又不断加征赋税，加上连年灾荒，农民纷纷起义。1644年李自成攻入北京，明朝灭亡；在东北崛起的清军趁机由吴三桂引入山海关，击败李自成，迁都北京。',
      en: 'After Zhang died most of his reforms were dropped; emperors neglected government, eunuchs seized power and factions fought, and the court rotted. Taxes were raised again and again to fight the Later Jin, and with years of famine the peasants rose. In 1644 Li Zicheng took Beijing and the Ming fell; the Qing, risen in the northeast, were let through Shanhai Pass by Wu Sangui, defeated Li and made Beijing their capital.',
    },
    maps: [
      { year: 1619, label: { zh: '1619年 · 萨尔浒之战', en: '1619 · Battle of Sarhu' } },
      { year: 1644, label: { zh: '1644年 · 明亡清入关', en: '1644 · Ming falls, Qing enter' } },
    ],
    at: [116, 38, 46],
    background: [
      {
        year: 1572,
        text: {
          zh: '1572年[[m-ming-1572|明神宗即位]]，皇帝年幼，内阁首辅张居正主持朝政。他推行[[l-ming-30|考成法]]，按期考核官员办事；清丈全国土地，又[[m-ming-1581|推行一条鞭法]]，把田赋、徭役和杂税合并，折成银两征收。国家财政一度好转。',
          en: 'In 1572 the [[m-ming-1572|Wanli Emperor came to the throne]] as a boy, and the senior grand secretary Zhang Juzheng ran the government. He brought in the [[l-ming-30|merit-evaluation system]] that checked officials’ work against deadlines, re-surveyed the land of the whole country, and [[m-ming-1581|introduced the Single Whip reform]], merging land tax, labour service and levies into one payment in silver. State finances recovered for a time.',
        },
      },
      {
        text: {
          zh: '但1582年张居正去世后，改革措施大多被废除。明神宗长期不上朝，后来的天启年间宦官魏忠贤专权，迫害东林党人，官员之间党争不断。朝政越来越腐败，国家又一次陷入危机。',
          en: 'But after Zhang died in 1582 most of his measures were undone. The Wanli Emperor stayed away from court for years; later, in the Tianqi reign, the eunuch Wei Zhongxian seized power and persecuted the Donglin scholars, and officials fought endless factional battles. Government grew ever more corrupt, and the state fell into crisis once more.',
        },
      },
    ],
    course: [
      {
        year: 1619,
        text: {
          zh: '这时东北的女真族崛起。努尔哈赤统一女真各部，创建八旗制度，1616年[[later_jin|建立后金]]。1619年在[[m-ming-1619|萨尔浒之战]]中大败明军，此后攻占辽东大片土地。1626年袁崇焕在[[m-ming-1626|宁远]]用火炮击退后金，但明朝已经无力收复失地。1636年[[m-ming-1636|皇太极改国号为清]]。',
          en: 'Meanwhile the Jurchens of the northeast were rising. Nurhaci united their tribes, created the Eight Banners, and in 1616 [[later_jin|founded the Later Jin]]. In 1619 he crushed the Ming at the [[m-ming-1619|Battle of Sarhu]] and went on to take large parts of Liaodong. In 1626 Yuan Chonghuan drove him back with cannon at [[m-ming-1626|Ningyuan]], but the Ming could no longer win back what it had lost. In 1636 [[m-ming-1636|Hong Taiji renamed the state Qing]].',
        },
      },
      {
        text: {
          zh: '为了支付辽东的军费，明朝一再加征赋税；陕西等地又连年大旱，饥民无以为生。1627年[[l-ming-48|陕西饥民起事]]，明末农民战争爆发。李自成提出“均田免粮”的口号，得到大批农民拥护，1641年[[l-ming-53|攻破洛阳]]，势力迅速壮大。',
          en: 'To pay for the war in Liaodong the Ming raised taxes again and again, while Shaanxi and other provinces suffered year after year of drought and the starving had no way to live. In 1627 [[l-ming-48|famine victims rose in Shaanxi]] and the peasant wars of late Ming began. Li Zicheng’s slogan, “equal land and no grain tax”, won masses of peasants; in 1641 he [[l-ming-53|took Luoyang]] and his strength grew fast.',
        },
      },
      {
        year: 1644,
        text: {
          zh: '1644年，李自成在西安建立大顺政权，随即[[li_zicheng|攻入北京]]，崇祯帝自尽，明朝灭亡。镇守山海关的明将吴三桂投降清朝，[[m-qing-1644|引清军入关]]，在山海关击败李自成。同年，清朝迁都北京。',
          en: 'In 1644 Li Zicheng founded his Shun state at Xi’an and then [[li_zicheng|entered Beijing]]; the Chongzhen Emperor took his own life and the Ming was over. Wu Sangui, the Ming general holding Shanhai Pass, went over to the Qing and [[m-qing-1644|let the Qing army through]]; together they defeated Li Zicheng at the pass. That same year the Qing moved its capital to Beijing.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '明朝的灭亡，是政治腐败、财政崩溃、天灾和外患一起作用的结果。张居正改革虽然一度见效，却没有改变制度的根本问题，人亡政息。这也说明，一个王朝的衰落往往是长期积累的结果。',
          en: 'The Ming fell to corruption, financial collapse, natural disaster and foreign war all at once. Zhang Juzheng’s reforms worked for a while but never touched the system’s deeper faults, and they died with him. A dynasty’s decline is usually built up over a long time.',
        },
      },
      {
        text: {
          zh: '清军入关只是开始。南方还有南明政权和农民军在抵抗，台湾被荷兰殖民者占据，后来替清朝南征的汉族将领又在西南、东南拥兵自重。清朝怎样完成全国的统一？',
          en: 'Entering the passes was only the start. In the south the Southern Ming courts and the peasant armies fought on, Taiwan was held by the Dutch, and the Han generals who later conquered the south for the Qing would hold great armies of their own in the southwest and southeast. How would the Qing unify the country?',
        },
      },
    ],
    events: ['m-ming-1572', 'l-ming-30', 'm-ming-1581', 'later_jin', 'm-ming-1619', 'm-ming-1626', 'm-ming-1636', 'l-ming-48', 'l-ming-53', 'li_zicheng', 'm-qing-1644'],
    people: [
      { name: { zh: '张居正', en: 'Zhang Juzheng' }, role: { zh: '内阁首辅，主持万历初年改革', en: 'Senior grand secretary who led the early Wanli reforms' }, person: 'zhangjuzheng' },
      { name: { zh: '努尔哈赤', en: 'Nurhaci' }, role: { zh: '女真首领，建立后金', en: 'Jurchen leader who founded the Later Jin' }, person: 'nurhaci' },
      { name: { zh: '皇太极', en: 'Hong Taiji' }, role: { zh: '努尔哈赤之子，改国号为清', en: 'Nurhaci’s son, who renamed the state Qing' }, person: 'huangtaiji' },
      { name: { zh: '李自成', en: 'Li Zicheng' }, role: { zh: '明末农民军领袖，攻入北京', en: 'Peasant leader who took Beijing' }, person: 'lizicheng' },
      { name: { zh: '吴三桂', en: 'Wu Sangui' }, role: { zh: '镇守山海关的明将，降清', en: 'Ming general at Shanhai Pass who joined the Qing' }, person: 'wusangui' },
    ],
    terms: [
      { term: { zh: '一条鞭法', en: 'The Single Whip reform' }, def: { zh: '张居正推行的赋役制度改革，把田赋、徭役和杂税合并，折成银两征收。', en: 'Zhang Juzheng’s tax reform merging land tax, labour service and levies into one payment in silver.' } },
      { term: { zh: '八旗制度', en: 'The Eight Banners' }, def: { zh: '努尔哈赤创建的军政合一的组织，平时生产，战时出征。', en: 'Nurhaci’s joint military and civil organisation: its members farmed in peace and fought in war.' } },
    ],
    sources: [
      {
        quote: { zh: '一条鞭法者，总括一州县之赋役，量地计丁，丁粮毕输于官。', en: 'The Single Whip gathers all the taxes and labour dues of a county together, assesses them by land and by adult men, and has all of it paid to the government.' },
        cite: { zh: '《明史·食货志二》', en: 'History of Ming, Treatise on Food and Money, part 2' },
        gloss: { zh: '一条鞭法把繁杂的赋役合成一项交给官府，既简化了征收，也反映出白银在经济中越来越重要。', en: 'Folding many dues into one payment simplified collection and shows how important silver had become.' },
      },
    ],
    causes: ['ming-frontier'],
    leads: ['qing-rise'],
    textbook: [{ book: 'g7b', unit: 3 }, { book: 'hs1', unit: 4 }],
    themes: ['change', 'frontier'],
    checks: [
      {
        q: { zh: '张居正推行一条鞭法，把赋役合并、折银征收。这一改革', en: 'Zhang Juzheng merged taxes and labour dues into one payment in silver. This reform' },
        options: [
          { zh: '彻底挽救了明朝的统治', en: 'saved the Ming for good' },
          { zh: '简化了征收，反映出商品经济的发展', en: 'simplified collection and showed the money economy’s growth' },
          { zh: '废除了一切赋税，减轻农民负担', en: 'abolished all taxes to lighten the farmers’ load' },
          { zh: '是为了筹集军饷，镇压李自成领导的起义', en: 'was meant to pay for the war on the rising led by Li Zicheng' },
        ],
        answer: 1,
        why: { zh: '赋役能折成银两征收，说明白银已广泛使用。张居正死后改革多被废除，没能挽救明朝。', en: 'Paying in silver shows silver was in wide use. Most reforms were undone after Zhang died, so they did not save the Ming.' },
      },
      {
        q: { zh: '明末农民起义爆发的原因不包括', en: 'Which was NOT a cause of the late-Ming peasant risings?' },
        options: [
          { zh: '朝政腐败', en: 'Corrupt government' },
          { zh: '为辽东战事不断加征赋税', en: 'Repeated tax rises for the Liaodong war' },
          { zh: '连年天灾，饥民无以为生', en: 'Years of disaster that left the hungry without food' },
          { zh: '张居正推行考成法', en: 'Zhang Juzheng’s merit-evaluation system' },
        ],
        answer: 3,
        why: { zh: '考成法是几十年前整顿吏治的措施；起义的直接原因是加征赋税和灾荒，根本原因是朝政腐败。', en: 'The merit system was a decades-earlier measure to discipline officials; the risings came from taxes and famine, rooted in corrupt rule.' },
      },
      {
        q: { zh: '1644年推翻明朝统治的是', en: 'Who overthrew the Ming in 1644?' },
        options: [
          { zh: '努尔哈赤率领的后金军', en: 'Nurhaci’s Later Jin army' },
          { zh: '李自成率领的农民军', en: 'Li Zicheng’s peasant army' },
          { zh: '吴三桂', en: 'Wu Sangui' },
          { zh: '郑成功', en: 'Zheng Chenggong' },
        ],
        answer: 1,
        why: { zh: '李自成攻入北京，明朝灭亡；此后清军才由吴三桂引入山海关。努尔哈赤1626年已去世。', en: 'Li Zicheng took Beijing and ended the Ming; only then did Wu Sangui let the Qing through the pass. Nurhaci had died in 1626.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 清朝的统一
  {
    id: 'qing-rise',
    era: 'qing',
    title: { zh: '清朝的统一', en: 'Qing unifies the country' },
    span: [1644, 1684],
    question: {
      zh: '清军入关后，南方的抵抗、台湾的荷兰殖民者和西南、东南的三藩接连成为难题。清朝是怎样一步步完成统一的？',
      en: 'After the Qing entered the passes, resistance in the south, the Dutch on Taiwan and the Three Feudatories in the southwest and southeast each stood in the way. How did the Qing complete unification step by step?',
    },
    answer: {
      zh: '清军先后消灭了南明政权和农民军；郑成功从荷兰殖民者手中收复台湾；康熙帝平定三藩之乱，又派施琅统一台湾，设台湾府。到1684年，清朝基本完成了全国统一，结束了明末以来几十年的战乱。',
      en: 'The Qing destroyed the Southern Ming courts and the peasant armies; Zheng Chenggong recovered Taiwan from the Dutch; the Kangxi Emperor put down the Three Feudatories and then sent Shi Lang to bring Taiwan under Qing rule, setting up Taiwan Prefecture. By 1684 the Qing had essentially unified the country, ending decades of war since late Ming.',
    },
    maps: [
      { year: 1645, label: { zh: '1645年 · 清军南下', en: '1645 · Qing armies go south' } },
      { year: 1684, label: { zh: '1684年 · 设台湾府', en: '1684 · Taiwan Prefecture' } },
    ],
    at: [114, 28, 44],
    background: [
      {
        year: 1645,
        text: {
          zh: '明朝灭亡后，明朝宗室在南方先后建立南明政权，李自成、张献忠的农民军也继续抗清。1645年清军[[m-qing-1645|攻破南京]]，弘光政权覆亡；清廷强令汉族男子剃发，激起[[l-qing-3|江阴等地军民的激烈反抗]]。',
          en: 'After the fall of Ming, Ming princes set up the Southern Ming courts one after another in the south, and the peasant armies of Li Zicheng and Zhang Xianzhong fought on. In 1645 Qing troops [[m-qing-1645|took Nanjing]] and the Hongguang court collapsed; the order that Han men shave their heads in the Manchu style provoked [[l-qing-3|fierce resistance at Jiangyin and elsewhere]].',
        },
      },
      {
        text: {
          zh: '早在1624年，[[l-ming-45|荷兰殖民者侵占台湾南部]]，修筑城堡，强征赋税，台湾人民多次反抗。明清之际，东南沿海的郑成功坚持抗清，在金门、厦门一带拥有强大的水师。',
          en: 'Back in 1624 [[l-ming-45|Dutch colonists had seized southern Taiwan]], building forts and forcing taxes on the people, who rose against them more than once. Through the Ming–Qing transition Zheng Chenggong held out against the Qing on the southeast coast, with a powerful fleet around Jinmen and Xiamen.',
        },
      },
    ],
    course: [
      {
        year: 1662,
        text: {
          zh: '1661年，郑成功率军横渡台湾海峡，围攻荷兰殖民者的城堡。经过几个月的战斗，1662年荷兰殖民者投降，[[zheng_chenggong|台湾重新回到祖国怀抱]]。同年，南明最后的永历帝在[[l-qing-6|昆明被吴三桂杀害]]，大陆上的抗清斗争基本结束。',
          en: 'In 1661 Zheng Chenggong led his army across the Taiwan Strait and besieged the Dutch fortress. After months of fighting the Dutch surrendered in 1662, and [[zheng_chenggong|Taiwan returned to China]]. That same year the last Southern Ming emperor, Yongli, was [[l-qing-6|killed in Kunming by Wu Sangui]], and resistance on the mainland was essentially over.',
        },
      },
      {
        year: 1673,
        text: {
          zh: '[[m-qing-1661|康熙帝即位]]时年纪很小，他[[m-qing-1669|擒拿权臣鳌拜]]后开始亲政。这时吴三桂、尚可喜、耿精忠三个降清的汉族将领分别镇守云南、广东、福建，拥兵自重，称为“三藩”。1673年康熙帝[[m-qing-1673|下令撤藩]]，吴三桂起兵叛乱。经过八年战争，1681年清军[[m-qing-1681|攻破昆明]]，平定了三藩之乱。',
          en: 'The [[m-qing-1661|Kangxi Emperor came to the throne]] as a small boy and began to rule in person after he [[m-qing-1669|arrested the overmighty minister Oboi]]. Three Han generals who had joined the Qing — Wu Sangui, Shang Kexi and Geng Jingzhong — held Yunnan, Guangdong and Fujian with their own armies: the “Three Feudatories”. In 1673 Kangxi [[m-qing-1673|ordered them disbanded]] and Wu Sangui rebelled. After eight years of war Qing troops [[m-qing-1681|took Kunming]] in 1681 and the revolt was crushed.',
        },
      },
      {
        year: 1684,
        text: {
          zh: '郑成功去世后，他的后代继续据守台湾。1683年，康熙帝派施琅率水师进军台湾，郑氏归降。第二年清政府[[taiwan_fu|设置台湾府]]，隶属福建省，并派兵驻守。',
          en: 'After Zheng Chenggong’s death his heirs held Taiwan. In 1683 Kangxi sent Shi Lang with a fleet, and the Zheng family surrendered. The next year the Qing [[taiwan_fu|set up Taiwan Prefecture]] under Fujian province and stationed troops there.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '到1684年，清朝基本完成了全国统一，结束了明末以来几十年的战乱，社会经济逐渐恢复。台湾府的设立，加强了中央政府对台湾的管辖，密切了台湾与大陆的联系。郑成功收复台湾，是反抗外来殖民侵略的壮举。',
          en: 'By 1684 the Qing had essentially unified the country, ending decades of war since the late Ming, and society and the economy slowly recovered. Taiwan Prefecture tightened the central government’s rule over Taiwan and bound it more closely to the mainland. Zheng Chenggong’s recovery of Taiwan was a heroic stand against colonial invasion.',
        },
      },
      {
        text: {
          zh: '但边疆并不安宁：沙俄正向黑龙江流域扩张，西北的蒙古准噶尔部也日益强大，西藏的局势同样牵动着全局。清朝怎样巩固这个统一的多民族国家？',
          en: 'Yet the frontiers were not quiet: Russia was pushing into the Heilongjiang basin, the Dzungar Mongols in the northwest grew stronger by the year, and Tibet’s affairs affected the whole. How would the Qing secure this unified multi-ethnic state?',
        },
      },
    ],
    events: ['m-qing-1645', 'l-qing-3', 'l-ming-45', 'zheng_chenggong', 'l-qing-6', 'm-qing-1661', 'm-qing-1669', 'm-qing-1673', 'm-qing-1681', 'taiwan_fu'],
    people: [
      { name: { zh: '郑成功', en: 'Zheng Chenggong' }, role: { zh: '抗清将领，收复台湾', en: 'Anti-Qing commander who recovered Taiwan' }, person: 'zhengchenggong' },
      { name: { zh: '康熙帝', en: 'The Kangxi Emperor' }, role: { zh: '清圣祖，平定三藩、统一台湾', en: 'Crushed the Three Feudatories and took Taiwan' }, person: 'kangxi' },
      { name: { zh: '吴三桂', en: 'Wu Sangui' }, role: { zh: '镇守云南的平西王，发动三藩之乱', en: 'Prince in Yunnan who led the revolt of the Three Feudatories' }, person: 'wusangui' },
      { name: { zh: '施琅', en: 'Shi Lang' }, role: { zh: '清朝水师将领，进军台湾', en: 'Qing admiral who took Taiwan' }, person: 'shilang' },
    ],
    terms: [
      { term: { zh: '南明', en: 'Southern Ming' }, def: { zh: '明朝灭亡后，明朝宗室在南方先后建立的抗清政权。', en: 'The courts set up in the south by Ming princes after 1644 to resist the Qing.' } },
      { term: { zh: '三藩', en: 'The Three Feudatories' }, def: { zh: '清初镇守云南、广东、福建的吴三桂、尚可喜、耿精忠三个藩王。', en: 'Wu Sangui, Shang Kexi and Geng Jingzhong, princes holding Yunnan, Guangdong and Fujian in early Qing.' } },
      { term: { zh: '台湾府', en: 'Taiwan Prefecture' }, def: { zh: '1684年清政府在台湾设置的行政机构，隶属福建省。', en: 'The prefecture the Qing set up on Taiwan in 1684, under Fujian province.' } },
    ],
    sources: [
      {
        quote: { zh: '台湾者，中国之土地也。', en: 'Taiwan is the land of China.' },
        cite: { zh: '郑成功致荷兰殖民者书（1661年）', en: 'Zheng Chenggong’s letter to the Dutch (1661)' },
        gloss: { zh: '郑成功明确告诉荷兰殖民者，台湾是中国的领土，必须归还。', en: 'Zheng told the Dutch plainly that Taiwan was Chinese territory and must be returned.' },
      },
    ],
    causes: ['ming-fall'],
    leads: ['qing-frontier'],
    textbook: [{ book: 'g7b', unit: 3 }, { book: 'hs1', unit: 4 }],
    themes: ['unity', 'frontier'],
    checks: [
      {
        q: { zh: '1662年从荷兰殖民者手中收复台湾的是', en: 'Who recovered Taiwan from the Dutch in 1662?' },
        options: [{ zh: '施琅', en: 'Shi Lang' }, { zh: '郑成功', en: 'Zheng Chenggong' }, { zh: '戚继光', en: 'Qi Jiguang' }, { zh: '吴三桂', en: 'Wu Sangui' }],
        answer: 1,
        why: { zh: '郑成功1661年渡海，1662年迫使荷兰殖民者投降。施琅是1683年进军台湾、使郑氏归降的清朝将领。', en: 'Zheng crossed in 1661 and forced the Dutch to surrender in 1662. Shi Lang was the Qing admiral who made the Zheng family submit in 1683.' },
      },
      {
        q: { zh: '康熙帝下令撤藩的主要原因是', en: 'Why did Kangxi order the Three Feudatories disbanded?' },
        options: [
          { zh: '三藩拥兵自重，威胁中央集权', en: 'They held their own armies and threatened central rule' },
          { zh: '三藩勾结荷兰殖民者', en: 'They were in league with the Dutch' },
          { zh: '三藩在南方发动了农民起义', en: 'They stirred up peasant risings in the south' },
          { zh: '三藩要求把都城从北京迁回南京', en: 'They demanded the capital move back from Beijing to Nanjing' },
        ],
        answer: 0,
        why: { zh: '三藩各据一方，掌握军队和财政，与中央集权的要求相冲突，所以康熙帝决心撤藩。', en: 'Each held a region with its own army and revenue, at odds with central rule, so Kangxi resolved to remove them.' },
      },
      {
        q: { zh: '1684年清政府设置台湾府，其意义是', en: 'What was the significance of creating Taiwan Prefecture in 1684?' },
        options: [
          { zh: '台湾从此脱离福建，单独建省', en: 'Taiwan left Fujian and became a province of its own' },
          { zh: '加强了中央对台湾的管辖', en: 'It strengthened central rule over Taiwan' },
          { zh: '把台湾租给了荷兰', en: 'It leased Taiwan to the Dutch' },
          { zh: '把台湾划归广东省管辖', en: 'It placed Taiwan under Guangdong province' },
        ],
        answer: 1,
        why: { zh: '台湾府隶属福建省，由中央派官驻兵管理。台湾单独建省要到1885年。', en: 'The prefecture came under Fujian, with officials and troops sent by the court. Taiwan became a province only in 1885.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 清朝巩固统一多民族国家
  {
    id: 'qing-frontier',
    era: 'qing',
    title: { zh: '清朝巩固统一多民族国家', en: 'Qing secures the unified multi-ethnic state' },
    span: [1685, 1793],
    question: {
      zh: '面对沙俄的扩张和准噶尔等势力的叛乱，清朝用了哪些办法巩固了东北、西北和西藏的边疆？',
      en: 'Facing Russian expansion and rebellions such as the Dzungars’, how did the Qing secure its frontiers in the northeast, the northwest and Tibet?',
    },
    answer: {
      zh: '军事上，清朝在雅克萨反击沙俄，平定噶尔丹、准噶尔和大小和卓的叛乱；外交上，与俄国签订《尼布楚条约》划定东段边界；制度上，册封达赖和班禅、设驻藏大臣、实行金瓶掣签，设伊犁将军管理新疆。到18世纪中期，清朝奠定了中国的辽阔版图。',
      en: 'By arms, the Qing drove back the Russians at Albazin and put down Galdan, the Dzungars and the Khoja brothers; by diplomacy it fixed the eastern border with Russia in the Treaty of Nerchinsk; by institutions it granted titles to the Dalai Lama and the Panchen Lama, posted grand ministers resident in Tibet, introduced the Golden Urn, and set up the General of Ili to govern Xinjiang. By the mid-18th century the Qing had laid down China’s vast territory.',
    },
    maps: [
      { year: 1689, label: { zh: '1689年 · 《尼布楚条约》', en: '1689 · Treaty of Nerchinsk' } },
      { year: 1762, label: { zh: '1762年 · 设伊犁将军', en: '1762 · General of Ili' } },
    ],
    at: [100, 42, 75],
    background: [
      {
        year: 1685,
        text: {
          zh: '17世纪中期，沙俄不断向东扩张，侵入我国黑龙江流域，占据雅克萨、尼布楚等地，烧杀抢掠。清朝平定三藩、统一台湾后，康熙帝腾出手来，决心解决东北边患。',
          en: 'In the mid-17th century Russia pushed steadily east into the Heilongjiang basin, seizing Albazin, Nerchinsk and other places and killing and plundering. Once the Three Feudatories were crushed and Taiwan taken, Kangxi had his hands free and resolved to deal with the threat in the northeast.',
        },
      },
      {
        text: {
          zh: '在西北，蒙古准噶尔部的首领噶尔丹势力强大，在沙俄支持下进攻喀尔喀蒙古，威胁清朝北部边疆。西藏的局势也与蒙古各部紧密相连，清朝早在1653年就[[m-qing-1653|册封了五世达赖喇嘛]]。',
          en: 'In the northwest Galdan, leader of the Dzungar Mongols, grew powerful and, backed by Russia, attacked the Khalkha Mongols, threatening the Qing’s northern frontier. Tibet’s affairs were closely tied to the Mongol tribes too; as early as 1653 the Qing had [[m-qing-1653|granted a title to the Fifth Dalai Lama]].',
        },
      },
    ],
    course: [
      {
        year: 1689,
        text: {
          zh: '1685年和1686年，康熙帝两次派兵[[yaksa|反击雅克萨的俄军]]，迫使沙俄同意谈判。1689年，中俄签订[[m-qing-1689|《尼布楚条约》]]，划定了两国东段边界，从法律上肯定了黑龙江和乌苏里江流域包括库页岛在内的广大地区是中国领土。',
          en: 'In 1685 and 1686 Kangxi twice sent troops to [[yaksa|drive the Russians from Albazin]], forcing Russia to negotiate. In 1689 China and Russia signed the [[m-qing-1689|Treaty of Nerchinsk]], fixing the eastern part of their border and confirming in law that the Heilongjiang and Ussuri basins, Sakhalin included, were Chinese territory.',
        },
      },
      {
        year: 1696,
        text: {
          zh: '1690年清军在[[l-qing-10|乌兰布通]]击败噶尔丹；1696年康熙帝亲征，在[[m-qing-1696|昭莫多]]大败其主力。在西藏，1713年康熙帝[[m-qing-1713|册封五世班禅为班禅额尔德尼]]；1727年雍正帝[[zhuzang|设立驻藏大臣]]，与达赖、班禅共同管理西藏。1793年乾隆帝又[[m-qing-1793|确立金瓶掣签制度]]。',
          en: 'In 1690 Qing armies beat Galdan at [[l-qing-10|Ulan Butung]]; in 1696 Kangxi took the field himself and destroyed Galdan’s main force at [[m-qing-1696|Jao Modo]]. In Tibet, in 1713 Kangxi [[m-qing-1713|gave the Fifth Panchen Lama the title Panchen Erdeni]]; in 1727 the Yongzheng Emperor [[zhuzang|posted grand ministers resident in Tibet]] to govern it with the Dalai and Panchen Lamas. In 1793 the Qianlong Emperor [[m-qing-1793|established the Golden Urn]].',
        },
      },
      {
        year: 1762,
        text: {
          zh: '准噶尔部此后仍时常叛乱。乾隆年间，清军于1755年[[l-qing-17|攻入伊犁]]，随后[[zungar|平定准噶尔]]；1759年又[[m-qing-1759|平定大小和卓叛乱]]，统一了天山南北。1762年清朝[[l-qing-18|设伊犁将军]]，统辖新疆军政事务。',
          en: 'The Dzungars still rose from time to time. Under Qianlong, Qing troops [[l-qing-17|entered Ili]] in 1755 and then [[zungar|crushed the Dzungars]]; in 1759 they [[m-qing-1759|put down the revolt of the Khoja brothers]], bringing both sides of the Tianshan under Qing rule. In 1762 the Qing [[l-qing-18|created the General of Ili]] to command Xinjiang’s military and civil affairs.',
        },
      },
    ],
    impact: [
      {
        year: 1771,
        text: {
          zh: '1771年，远在伏尔加河下游的土尔扈特部，在首领渥巴锡带领下摆脱沙俄控制，[[torghut|万里东归]]，受到清政府的妥善安置。经过康雍乾三朝的经营，清朝的疆域西跨葱岭，东北到外兴安岭和库页岛，东南到台湾及其附属岛屿，奠定了中国的辽阔版图。',
          en: 'In 1771 the Torghuts, far away on the lower Volga, broke free of Russian control under their leader Ubashi and [[torghut|made the long trek home]], where the Qing settled them with care. After the work of Kangxi, Yongzheng and Qianlong, Qing territory reached the Pamirs in the west, the Stanovoy Range and Sakhalin in the northeast, and Taiwan and its islands in the southeast, laying down China’s vast territory.',
        },
      },
      {
        text: {
          zh: '统一多民族国家空前巩固，清朝也进入了“盛世”。但在这片辽阔的土地上，皇帝的权力被推向了顶峰，对外则日益封闭。盛世之下潜藏着怎样的危机？',
          en: 'The unified multi-ethnic state was more secure than ever, and Qing entered its age of prosperity. Yet over this vast land the emperor’s power was pushed to its peak, while the country shut itself off more and more. What crisis lay beneath the prosperity?',
        },
      },
    ],
    events: ['m-qing-1653', 'yaksa', 'm-qing-1689', 'l-qing-10', 'm-qing-1696', 'm-qing-1713', 'zhuzang', 'm-qing-1793', 'l-qing-17', 'zungar', 'm-qing-1759', 'l-qing-18', 'torghut'],
    people: [
      { name: { zh: '康熙帝', en: 'The Kangxi Emperor' }, role: { zh: '反击沙俄，亲征噶尔丹', en: 'Fought Russia and campaigned against Galdan' }, person: 'kangxi' },
      { name: { zh: '雍正帝', en: 'The Yongzheng Emperor' }, role: { zh: '设立驻藏大臣', en: 'Posted grand ministers to Tibet' }, person: 'yongzheng' },
      { name: { zh: '乾隆帝', en: 'The Qianlong Emperor' }, role: { zh: '统一新疆，确立金瓶掣签', en: 'Unified Xinjiang and set up the Golden Urn' }, person: 'qianlong' },
      { name: { zh: '噶尔丹', en: 'Galdan' }, role: { zh: '准噶尔部首领，发动叛乱', en: 'Dzungar leader who rebelled' }, person: 'galdan' },
      { name: { zh: '渥巴锡', en: 'Ubashi' }, role: { zh: '土尔扈特部首领，率部东归', en: 'Torghut leader who led his people home' }, person: 'wobaxi' },
    ],
    terms: [
      { term: { zh: '驻藏大臣', en: 'Grand minister resident in Tibet (amban)' }, def: { zh: '清朝派驻西藏的官员，代表中央与达赖、班禅共同管理西藏事务。', en: 'The official posted to Tibet by the Qing to govern its affairs with the Dalai and Panchen Lamas on behalf of the court.' } },
      { term: { zh: '金瓶掣签', en: 'The Golden Urn' }, def: { zh: '确认达赖、班禅等活佛转世灵童的制度，在金瓶中抽签决定，并须报中央政府批准。', en: 'The system for confirming the reincarnations of the Dalai, Panchen and other lamas by drawing lots from a golden urn, subject to the court’s approval.' } },
      { term: { zh: '伊犁将军', en: 'General of Ili' }, def: { zh: '清朝设在新疆的最高军政长官，驻伊犁惠远城。', en: 'The Qing’s highest military and civil official in Xinjiang, based at Huiyuan near Ili.' } },
    ],
    sources: [
      {
        quote: { zh: '始逆命而终徕服，谓之归降；弗加征而自臣属，谓之归顺。', en: 'Those who resist at first and submit at last are said to surrender; those who come of themselves without being attacked are said to return in allegiance.' },
        cite: { zh: '乾隆《土尔扈特全部归顺记》碑（1771年）', en: 'Qianlong, stele on the Return of the Torghuts (1771)' },
        gloss: { zh: '乾隆帝特意说明土尔扈特是主动“归顺”而非被迫“归降”，表明他们是自愿回归祖国的。', en: 'Qianlong stresses that the Torghuts came back of their own will rather than in defeat.' },
      },
    ],
    causes: ['qing-rise'],
    leads: ['qing-rule'],
    textbook: [{ book: 'g7b', unit: 3 }, { book: 'hs1', unit: 4 }],
    themes: ['frontier', 'unity'],
    checks: [
      {
        q: { zh: '1689年中俄《尼布楚条约》的意义是', en: 'What was the significance of the 1689 Treaty of Nerchinsk?' },
        options: [
          { zh: '中国把黑龙江以北的大片领土割让给俄国', en: 'China ceded the vast lands north of the Heilongjiang to Russia' },
          { zh: '确认黑龙江、乌苏里江流域属于中国', en: 'It confirmed the Heilongjiang and Ussuri basins as Chinese' },
          { zh: '划定了中俄两国西段的边界', en: 'It fixed the western part of the Sino-Russian border' },
          { zh: '开放广州与俄国通商', en: 'It opened Guangzhou to Russian trade' },
        ],
        answer: 1,
        why: { zh: '雅克萨反击后签订的《尼布楚条约》划定了东段边界，是平等谈判的结果。', en: 'Signed after the fighting at Albazin, the treaty fixed the eastern border through equal negotiation.' },
      },
      {
        q: { zh: '清朝设驻藏大臣、实行金瓶掣签，说明', en: 'The Qing posted ministers to Tibet and introduced the Golden Urn. This shows that' },
        options: [
          { zh: '西藏仍由达赖喇嘛一人独立统治', en: 'the Dalai Lama still ruled Tibet alone and independently' },
          { zh: '中央政府加强了对西藏的管辖', en: 'the central government tightened its rule over Tibet' },
          { zh: '清朝在西藏推行改土归流', en: 'the Qing replaced local chiefs with appointed officials in Tibet' },
          { zh: '西藏由伊犁将军管理', en: 'Tibet was run by the General of Ili' },
        ],
        answer: 1,
        why: { zh: '驻藏大臣与达赖、班禅共同管理西藏，转世灵童须经中央批准，体现了中央对西藏的有效管辖。', en: 'The ministers shared rule with the lamas and reincarnations needed the court’s approval: the centre governed Tibet effectively.' },
      },
      {
        q: { zh: '土尔扈特部万里东归，反映了', en: 'The Torghuts’ long journey home shows' },
        options: [
          { zh: '清朝派出大军把他们强行迁回新疆', en: 'that the Qing sent a great army to force them back to Xinjiang' },
          { zh: '沙俄主动派兵护送他们回国', en: 'that Russia escorted them home of its own accord' },
          { zh: '他们心向祖国，清朝政策有吸引力', en: 'their attachment to their homeland and the pull of Qing policy' },
          { zh: '清朝与俄国划定了西段边界', en: 'that the Qing and Russia fixed the western border' },
        ],
        answer: 2,
        why: { zh: '土尔扈特部是摆脱沙俄控制、主动回归的，乾隆称之为“归顺”，并妥善安置了他们。', en: 'They broke free of Russia and came of their own will; Qianlong called it a voluntary return and settled them well.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 清朝君主专制的强化与闭关
  {
    id: 'qing-rule',
    era: 'qing',
    title: { zh: '清朝君主专制的强化与闭关', en: 'Qing autocracy at its height, and a closed door' },
    span: [1661, 1796],
    question: {
      zh: '“康乾盛世”时，清朝国力强盛、人口激增，为什么说盛世之下已经潜藏着危机？',
      en: 'In the Kangxi–Qianlong age of prosperity the Qing was strong and its population soared. Why do we say crisis already lay beneath the prosperity?',
    },
    answer: {
      zh: '清朝设军机处，使君主专制达到顶峰，又大兴文字狱，压制了思想；对外实行闭关锁国，只留广州一口通商，拒绝了英国的通商要求。正当西方进行工业革命、迅速发展的时候，中国却日益封闭，到乾隆后期吏治腐败、民变四起，逐渐落后于世界潮流。',
      en: 'The Grand Council raised Qing autocracy to its peak, and literary inquisitions stifled thought; abroad the Qing closed the country, kept Guangzhou as the only port and refused Britain’s requests for trade. Just as the West was racing ahead through industrialisation, China shut itself in; by late Qianlong corruption was rife and risings broke out, and China fell behind the world.',
    },
    maps: [
      { year: 1729, label: { zh: '1729年 · 设军机处', en: '1729 · the Grand Council' } },
      { year: 1793, label: { zh: '1793年 · 乾隆后期', en: '1793 · late Qianlong' } },
    ],
    at: [114, 32, 50],
    background: [
      {
        year: 1712,
        text: {
          zh: '统一完成后，清朝社会安定，经济恢复。1712年康熙帝宣布[[l-qing-12|“滋生人丁，永不加赋”]]（此后新增的人口不再加征丁税），雍正帝又[[m-qing-1723|推行摊丁入亩]]，把人头税并入田赋，不再按人口征税。农业发展，加上玉米、番薯的推广，人口迅速增长，到乾隆末年已超过三亿。',
          en: 'With unification done, Qing society was settled and the economy recovered. In 1712 Kangxi declared that [[l-qing-12|the poll tax would never be raised on the growing population]], and Yongzheng [[m-qing-1723|merged the poll tax into the land tax]], so that tax no longer fell on heads. Farming grew, maize and sweet potatoes spread, and the population rose fast, passing three hundred million by the end of Qianlong’s reign.',
        },
      },
      {
        text: {
          zh: '在政治上，清朝继承了明朝的君主专制。但清初还有满洲贵族组成的议政王大臣会议参与决策，皇帝的权力仍受到一定的制约。雍正帝要进一步把大权完全抓在自己手中。',
          en: 'In government the Qing inherited Ming autocracy. But in early Qing a council of Manchu princes and nobles still took part in decisions, and the emperor’s power was still somewhat checked. Yongzheng meant to take it wholly into his own hands.',
        },
      },
    ],
    course: [
      {
        year: 1729,
        text: {
          zh: '雍正年间，为了处理西北的紧急军务，[[junjichu|设立军机处]]。军机大臣由皇帝挑选亲信担任，只按皇帝的旨意起草和传达命令，没有决定权。军国大事从此由皇帝一人裁决，君主专制达到顶峰。',
          en: 'Under Yongzheng, to handle urgent military business in the northwest, the [[junjichu|Grand Council was set up]]. Its ministers were the emperor’s trusted men; they only drafted and sent out orders as he directed and decided nothing. From then on the emperor alone ruled on all great affairs of state, and autocracy reached its peak.',
        },
      },
      {
        text: {
          zh: '清朝还大兴“文字狱”，从文人的诗文中挑出字句，罗织罪名，许多人被杀或流放。乾隆时组织纪昀等学者编成[[l-qing-20|《四库全书》]]，保存了大量典籍，但修书过程中也销毁、删改了许多被认为“违碍”的书籍。读书人不敢议论时政，只好埋头考据古书。',
          en: 'The Qing also mounted “literary inquisitions”, picking words out of writers’ poems and essays to frame charges; many were executed or exiled. Under Qianlong, Ji Yun and other scholars compiled the [[l-qing-20|Complete Library of the Four Treasuries]], preserving a great body of writing — but in the process many books judged offensive were destroyed or cut. Scholars dared not discuss current affairs and buried themselves in textual study of the classics.',
        },
      },
      {
        year: 1793,
        text: {
          zh: '对外，清朝统一台湾后曾[[l-qing-8|开放海禁]]，设立四处海关，但1757年改为[[canton|只开放广州一处]]通商，由“十三行”统一经营。1793年，英国[[l-qing-24|马戛尔尼使团]]到承德觐见乾隆帝，要求扩大通商，被拒绝。这就是闭关锁国政策。',
          en: 'Abroad, after taking Taiwan the Qing had [[l-qing-8|lifted the sea ban]] and opened four customs houses, but in 1757 it [[canton|left Guangzhou as the only port]], with all trade handled by the Thirteen Hongs. In 1793 Britain’s [[l-qing-24|Macartney embassy]] came before Qianlong at Chengde asking for wider trade, and was refused. This was the policy of closing the country.',
        },
      },
    ],
    impact: [
      {
        year: 1796,
        text: {
          zh: '闭关锁国在一定程度上防范了西方殖民者，却使中国与世界隔绝，看不到西方工业革命带来的巨变。乾隆后期，和珅等官员贪污成风，土地兼并严重，1796年[[m-qing-1796|白莲教起义]]爆发，清朝由盛转衰。1799年乾隆帝去世，[[l-qing-25|嘉庆帝随即赐死和珅]]。',
          en: 'Closing the country gave some protection against Western colonists, but it cut China off from the world, blind to the great changes of the West’s industrial revolution. In late Qianlong officials such as Heshen were corrupt, land was swallowed by the few, and in 1796 the [[m-qing-1796|White Lotus rising]] broke out: the Qing turned from strength to decline. When Qianlong died in 1799, [[l-qing-25|the Jiaqing Emperor at once forced Heshen to take his own life]].',
        },
      },
      {
        text: {
          zh: '这时，英国商人为了扭转对华贸易逆差，向中国大量走私鸦片，白银外流，社会危害日益严重。封闭的清朝将怎样面对来自海上的挑战？',
          en: 'By now British merchants, to reverse their trade deficit with China, were smuggling opium into the country in vast amounts; silver drained away and the harm to society grew worse each year. How would a closed Qing face the challenge coming from the sea?',
        },
      },
    ],
    events: ['l-qing-12', 'm-qing-1723', 'junjichu', 'l-qing-20', 'l-qing-8', 'canton', 'l-qing-24', 'm-qing-1796', 'l-qing-25'],
    people: [
      { name: { zh: '雍正帝', en: 'The Yongzheng Emperor' }, role: { zh: '设立军机处，推行摊丁入亩', en: 'Set up the Grand Council and merged the poll tax into the land tax' }, person: 'yongzheng' },
      { name: { zh: '乾隆帝', en: 'The Qianlong Emperor' }, role: { zh: '在位六十年，拒绝英国通商要求', en: 'Reigned sixty years and refused Britain’s trade requests' }, person: 'qianlong' },
      { name: { zh: '和珅', en: 'Heshen' }, role: { zh: '乾隆后期权臣，贪污巨富', en: 'Qianlong’s late favourite, hugely corrupt' }, person: 'heshen' },
      { name: { zh: '纪昀', en: 'Ji Yun' }, role: { zh: '《四库全书》总纂官', en: 'Chief editor of the Four Treasuries' }, person: 'jiyun' },
    ],
    terms: [
      { term: { zh: '军机处', en: 'The Grand Council' }, def: { zh: '雍正时设立的辅助皇帝处理军政大事的机构，军机大臣只奉旨办事，标志着君主专制达到顶峰。', en: 'The body set up under Yongzheng to help the emperor with state affairs; its ministers only carried out his orders, marking the peak of autocracy.' } },
      { term: { zh: '文字狱', en: 'Literary inquisition' }, def: { zh: '统治者从文字中寻找罪证、迫害读书人的案件。', en: 'Cases in which rulers combed writings for evidence of guilt to persecute scholars.' } },
      { term: { zh: '闭关锁国', en: 'Closing the country' }, def: { zh: '清朝严格限制对外贸易和交往的政策，1757年起只开放广州一口通商。', en: 'The Qing policy of strictly limiting foreign trade and contact; from 1757 only Guangzhou was open.' } },
    ],
    sources: [
      {
        quote: { zh: '天朝物产丰盈，无所不有，原不藉外夷货物以通有无。', en: 'The Celestial Empire abounds in all things and lacks nothing; it has never needed the goods of outer barbarians in exchange.' },
        cite: { zh: '乾隆帝给英国国王的敕谕（1793年）', en: 'Qianlong’s edict to King George III (1793)' },
        gloss: { zh: '乾隆帝自认为天朝什么都不缺，拒绝扩大通商，反映出清朝统治者对世界变化的无知。', en: 'Qianlong believed his empire needed nothing from outside and refused wider trade: the Qing rulers did not see how the world was changing.' },
      },
      {
        quote: { zh: '九州生气恃风雷，万马齐喑究可哀。', en: 'The life of the land depends on wind and thunder; ten thousand horses all struck dumb — how sad it is.' },
        cite: { zh: '龚自珍《己亥杂诗》（1839年）', en: 'Gong Zizhen, Miscellaneous Poems of the Year Jihai (1839)' },
        gloss: { zh: '“万马齐喑”形容在专制和文字狱之下，人人不敢说话，社会死气沉沉。', en: '“Horses struck dumb”: under autocracy and the inquisitions no one dared speak, and society lay lifeless.' },
      },
    ],
    causes: ['qing-frontier'],
    leads: ['opium-war'],
    textbook: [{ book: 'g7b', unit: 3 }, { book: 'hs1', unit: 4 }],
    themes: ['unity', 'exchange', 'society'],
    checks: [
      {
        q: { zh: '军机处的设立标志着', en: 'The creation of the Grand Council marked' },
        options: [
          { zh: '丞相制度的恢复', en: 'the return of the chancellor' },
          { zh: '君主专制达到顶峰', en: 'the peak of imperial autocracy' },
          { zh: '满洲贵族权力的扩大', en: 'the growing power of the Manchu nobles' },
          { zh: '闭关锁国政策的开始', en: 'the start of the closed-country policy' },
        ],
        answer: 1,
        why: { zh: '军机大臣只奉旨办事，没有决策权，军国大事由皇帝一人裁决，议政王大臣会议也逐渐被架空。', en: 'The councillors only carried out orders; the emperor alone decided, and the council of Manchu princes was sidelined.' },
      },
      {
        q: { zh: '关于“闭关锁国”政策的影响，下列说法最准确的是', en: 'Which best describes the effect of closing the country?' },
        options: [
          { zh: '彻底阻止了西方殖民者的侵略', en: 'It stopped Western colonial aggression for good' },
          { zh: '促进了中国的工业革命', en: 'It sped up China’s industrialisation' },
          { zh: '有一定自卫作用，但使中国逐渐落后', en: 'It gave some self-defence but left China behind' },
          { zh: '使中国与外国的贸易往来从此全部停止', en: 'It ended all of China’s trade with foreign countries from then on' },
        ],
        answer: 2,
        why: { zh: '闭关政策对西方殖民者有一定防范作用，但隔绝了中国与世界，使中国落后。广州仍在通商，贸易并未全部停止。', en: 'It held off colonists somewhat but cut China off and left it behind. Guangzhou still traded, so trade did not stop.' },
      },
      {
        q: { zh: '乾隆帝说“天朝物产丰盈，无所不有”，拒绝英国的通商要求。这反映出', en: 'Qianlong said his empire “lacks nothing” and refused Britain’s trade requests. This reflects' },
        options: [
          { zh: '清朝已经完成了工业革命', en: 'that the Qing had already industrialised' },
          { zh: '清朝统治者妄自尊大，不了解世界大势', en: 'the Qing rulers’ arrogance and ignorance of world trends' },
          { zh: '英国国力弱小，根本无力与中国开展贸易', en: 'that Britain was far too weak a power to trade with China' },
          { zh: '中国当时的人口很少', en: 'that China’s population was small' },
        ],
        answer: 1,
        why: { zh: '自给自足的经济和“天朝上国”的观念，使清朝统治者看不到西方的迅速发展。', en: 'A self-sufficient economy and the idea of the Celestial Empire kept the Qing rulers from seeing how fast the West was rising.' },
      },
    ],
  },
];
