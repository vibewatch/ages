import type { Episode } from '../types.ts';

/** 隋唐五代: the Sui reunification and canal, the fall of Sui, the Tang at its height and in decline, the Five Dynasties. */
export const SUITANG: Episode[] = [
  {
    id: 'sui-unify',
    era: 'sui',
    title: { zh: '隋的统一与大运河', en: 'The Sui reunites China and digs the Grand Canal' },
    span: [581, 610],
    question: {
      zh: '南北分裂了近三百年，隋朝是怎样重新统一全国的？统一以后，它又用哪些办法把南北真正连在一起？',
      en: 'North and south had been divided for nearly three hundred years. How did the Sui reunite the country, and what did it do to bind north and south together afterwards?',
    },
    answer: {
      zh: '北方先已统一，隋文帝又整顿政治、积蓄国力，589年一举灭陈。统一后，隋朝确立三省六部制、开创科举制，把选官和治国的权力集中到中央；又开凿以洛阳为中心的大运河，让江南的粮食和物资能够源源北运，南北从此连成一体。',
      en: 'The north was already united, and Emperor Wen of Sui put the government in order and built up the state’s strength before destroying Chen in one stroke in 589. Afterwards the Sui fixed the system of three departments and six ministries and began the imperial examinations, drawing government and the choice of officials to the centre; and it dug a Grand Canal centred on Luoyang so that grain and goods from the south could flow north, binding the two halves into one.',
    },
    maps: [
      { year: 581, label: { zh: '581年 · 隋陈南北对峙', en: '581 · Sui and Chen, north and south' } },
      { year: 589, label: { zh: '589年 · 隋灭陈', en: '589 · Sui conquers Chen' } },
      { year: 610, label: { zh: '610年 · 大运河贯通', en: '610 · the Grand Canal complete' } },
    ],
    at: [115, 33, 48],
    background: [
      {
        year: 581,
        text: {
          zh: '北魏孝文帝改革以后，北方各族加速交融。北魏分裂后，[[m-nanbei-577|北周攻灭北齐]]，北方重新统一。581年，北周外戚杨坚[[m-sui-581|受禅称帝]]，建立隋朝，定都长安，次年下令[[m-sui-582|营建新都大兴城]]。此时长江以南只剩下一个陈朝，政治腐败，国力弱小。',
          en: 'After Emperor Xiaowen’s reforms the peoples of the north mixed ever more closely. When the Northern Wei split apart, [[m-nanbei-577|Northern Zhou conquered Northern Qi]] and the north was one again. In 581 Yang Jian, a kinsman of the Zhou emperors by marriage, [[m-sui-581|took the throne by abdication]] and founded the Sui, with its capital at Chang’an; the next year he ordered [[m-sui-582|a new capital, Daxing, to be built]]. South of the Yangtze only the Chen remained, corrupt and weak.',
        },
      },
      {
        text: {
          zh: '隋文帝没有急于南下。他整顿吏治，[[l-sui-1|颁行《开皇律》]]、废除多种酷刑，清查户口，设义仓储粮，北方经济很快恢复，史称“开皇之治”。江南经过东晋南朝几百年的开发，已经十分富庶；谁能把南北合在一起，谁就能拥有全国的财富。',
          en: 'Emperor Wen did not rush south. He tightened control over officials, [[l-sui-1|issued the Kaihuang Code]] and abolished many cruel punishments, re-registered households and set up granaries against famine. The northern economy recovered quickly; this is remembered as the good government of the Kaihuang years. Meanwhile centuries of settlement under the Eastern Jin and Southern Dynasties had made the south rich: whoever joined north and south would hold the wealth of the whole land.',
        },
      },
    ],
    course: [
      {
        year: 589,
        text: {
          zh: '588年冬，隋军兵分多路沿长江进攻。589年初，隋军渡江[[m-sui-589|攻破建康]]，俘虏陈后主，陈朝灭亡。[[sui_unify|隋朝统一全国]]，结束了自西晋末年以来近三百年的分裂局面。',
          en: 'In the winter of 588 Sui armies advanced along the Yangtze on several fronts. Early in 589 they crossed the river and [[m-sui-589|took Jiankang]], capturing the last Chen ruler, and Chen was gone. [[sui_unify|The Sui had reunited the country]], ending nearly three hundred years of division that had begun at the end of the Western Jin.',
        },
      },
      {
        text: {
          zh: '为了治理统一后的国家，隋朝确立三省六部制，中央政务分工清楚。选官上，魏晋以来主要看门第出身，隋文帝[[l-sui-6|令各州荐举人才、分科考试]]，隋炀帝又[[l-sui-9|设进士科]]，[[keju|科举制]]由此正式诞生，读书人可以凭考试成绩做官。',
          en: 'To govern the reunited land the Sui fixed the system of three departments and six ministries, dividing the work of the central government clearly. Since the Wei and Jin, officials had been chosen mainly by family rank; Emperor Wen [[l-sui-6|had each prefecture recommend men to be examined by subject]], and Emperor Yang [[l-sui-9|added the jinshi degree]]. So [[keju|the imperial examination]] was born: a scholar could now win office by his results.',
        },
      },
      {
        year: 610,
        text: {
          zh: '隋朝的都城在北方，粮食和财富却越来越多地出自江南。605年起，隋炀帝征发大量民工，利用旧有河道和天然河流[[grand_canal|开通大运河]]：以洛阳为中心，[[l-sui-11|永济渠北通涿郡]]，[[l-sui-13|江南河南达余杭]]，连接海河、黄河、淮河、长江、钱塘江五大水系，绵延两千多千米。',
          en: 'The Sui capitals were in the north, but more and more of the grain and wealth came from the south. From 605 Emperor Yang called up huge numbers of labourers and, using old channels and natural rivers, [[grand_canal|opened the Grand Canal]]. Centred on Luoyang, [[l-sui-11|the Yongji Canal ran north to Zhuojun]] and [[l-sui-13|the Jiangnan Canal south to Yuhang]], linking the Hai, Yellow, Huai, Yangtze and Qiantang river systems over more than two thousand kilometres.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '大运河是古代世界最长的运河，成为古代南北交通的大动脉，江南的粮食和物资可以经水路运到北方，加强了南北经济文化交流，也让中央更好地控制南方，巩固了统一。三省六部制和科举制则被后来的王朝继承和完善，影响了中国一千多年。隋朝的工程技术也很高超，工匠李春主持修建的赵州桥，是世界上现存最古老的敞肩石拱桥。',
          en: 'The Grand Canal, the longest canal of the ancient world, became the great artery between north and south: southern grain and goods could travel north by water, trade and culture flowed between the regions, and the centre could control the south more firmly, making unity secure. The three departments and six ministries and the examinations were inherited and refined by later dynasties and shaped China for more than a thousand years. Sui engineering was impressive too: the Zhaozhou Bridge, built under the craftsman Li Chun, is the oldest open-spandrel stone arch bridge still standing in the world.',
        },
      },
      {
        text: {
          zh: '但开河、营建东都和连年出巡，都要靠征发成百万的民工来完成。隋朝统一时国家富足，为什么不到三十年就走向灭亡？',
          en: 'Yet the canal, the new eastern capital and the endless royal tours were all built on calling up labourers by the million. The Sui had been rich when it reunited the country; why was it heading for collapse within thirty years?',
        },
      },
    ],
    events: ['m-nanbei-577', 'm-sui-581', 'm-sui-582', 'l-sui-1', 'm-sui-589', 'sui_unify', 'l-sui-6', 'l-sui-9', 'keju', 'grand_canal', 'l-sui-11', 'l-sui-13'],
    people: [
      { name: { zh: '隋文帝杨坚', en: 'Emperor Wen of Sui (Yang Jian)' }, role: { zh: '隋朝建立者，灭陈统一全国', en: 'Founder of the Sui, who conquered Chen and reunited China' }, person: 'yangjian' },
      { name: { zh: '隋炀帝杨广', en: 'Emperor Yang of Sui (Yang Guang)' }, role: { zh: '灭陈时任统帅，即位后开凿大运河', en: 'Commander against Chen; as emperor he dug the Grand Canal' }, person: 'yangguang' },
      { name: { zh: '李春', en: 'Li Chun' }, role: { zh: '隋朝工匠，主持修建赵州桥', en: 'Sui craftsman who built the Zhaozhou Bridge' }, person: 'lichun' },
    ],
    terms: [
      { term: { zh: '三省六部制', en: 'Three departments and six ministries' }, def: { zh: '中央分设三省分管起草、审议和执行政令，尚书省下设六部分管具体政务的制度。', en: 'A central government of three departments that drafted, reviewed and carried out orders, with six ministries under the Department of State Affairs handling the actual business.' } },
      { term: { zh: '科举制', en: 'Imperial examinations (keju)' }, def: { zh: '通过分科考试选拔官员的制度，隋朝创立，一直沿用到清末。', en: 'Choosing officials by examinations in set subjects; begun under the Sui and used until the end of the Qing.' } },
      { term: { zh: '大运河', en: 'Grand Canal' }, def: { zh: '隋朝开通的以洛阳为中心、北达涿郡、南至余杭的南北水运通道。', en: 'The north–south waterway opened by the Sui, centred on Luoyang and running from Zhuojun in the north to Yuhang in the south.' } },
    ],
    sources: [
      {
        quote: { zh: '尽道隋亡为此河，至今千里赖通波。若无水殿龙舟事，共禹论功不较多。', en: 'All say the Sui fell because of this river, yet to this day a thousand li depend on its flowing waves. Had there been no water-palaces and dragon boats, its merit would rank close to Yu’s.' },
        cite: { zh: '皮日休《汴河怀古》（唐）', en: 'Pi Rixiu, Remembering the Past on the Bian River (Tang)' },
        gloss: { zh: '晚唐诗人认为：大运河长久地造福后世，功劳可与治水的大禹相比；隋朝的错误在于炀帝借运河奢侈游乐。', en: 'A late-Tang poet’s verdict: the canal served later ages so well it could rank with Yu’s flood control; the Sui’s fault lay in the emperor’s extravagant pleasure tours on it.' },
      },
    ],
    causes: ['north-wei', 'nanbei-south'],
    leads: ['sui-fall'],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['unity', 'society'],
    checks: [
      {
        q: { zh: '隋朝开凿大运河，最主要的目的是什么？', en: 'What was the main purpose of the Sui Grand Canal?' },
        options: [
          { zh: '方便皇帝乘龙舟到江南游玩享乐', en: 'So the emperor could tour the south for pleasure by dragon boat' },
          { zh: '把江南粮食北运，加强对南方的控制', en: 'To ship southern grain north and tighten hold on the south' },
          { zh: '开辟一条通往西域的水上商路', en: 'To open a waterway trade route to the Western Regions' },
          { zh: '抵御北方突厥的进攻', en: 'To hold off Turkic attacks from the north' },
        ],
        answer: 1,
        why: { zh: '隋朝政治中心在北方，经济上越来越依靠江南，运河把两者连接起来。巡游只是炀帝对运河的滥用。', en: 'The Sui governed from the north but depended more and more on the south; the canal joined the two. The pleasure tours were Emperor Yang’s misuse of it.' },
      },
      {
        q: { zh: '科举制与魏晋以来的选官办法相比，最大的变化是什么？', en: 'Compared with how officials had been chosen since the Wei and Jin, what was the biggest change brought by the examinations?' },
        options: [
          { zh: '官员不再由各州推荐，全部由皇帝亲自挑选', en: 'Officials were no longer recommended but all picked by the emperor' },
          { zh: '只有贵族子弟可以参加考试、做官', en: 'Only nobles’ sons could sit the exams and hold office' },
          { zh: '选官主要看考试成绩，不再主要看门第', en: 'Officials were chosen mainly by examination, not by family rank' },
          { zh: '官职可以花钱购买', en: 'Offices could be bought' },
        ],
        answer: 2,
        why: { zh: '魏晋以来选官重门第，科举让出身普通的读书人也能凭才学做官，扩大了官员的来源。', en: 'Family rank had decided office since the Wei and Jin; examinations let ordinary scholars rise by learning, widening the pool of officials.' },
      },
      {
        q: { zh: '皮日休说大运河“共禹论功不较多”，他想表达的是？', en: 'Pi Rixiu says the canal’s merit would “rank close to Yu’s”. What does he mean?' },
        options: [
          { zh: '运河是大禹开凿的', en: 'Yu dug the canal' },
          { zh: '运河功劳巨大，隋亡不能归罪于运河', en: 'The canal did great good; the Sui did not fall because of it' },
          { zh: '运河的工程量比大禹治水小', en: 'The canal was a smaller work than Yu’s flood control' },
          { zh: '隋朝因开凿运河而强盛，功劳胜过大禹', en: 'The canal made the Sui strong, a feat greater than Yu’s' },
        ],
        answer: 1,
        why: { zh: '诗人肯定了运河长久的作用，把隋亡归于“水殿龙舟”式的奢侈，而不是运河本身。', en: 'The poet praises the canal’s lasting use and blames the fall on luxury like the “water-palaces and dragon boats”, not on the canal.' },
      },
    ],
  },
  {
    id: 'sui-fall',
    era: 'sui',
    title: { zh: '隋的速亡', en: 'The swift fall of the Sui' },
    span: [604, 618],
    question: {
      zh: '隋朝统一时人口增加、仓库充实，为什么只传了两代、不到四十年就灭亡了？',
      en: 'At reunification the Sui had a growing population and full granaries. Why did it last only two reigns, less than forty years?',
    },
    answer: {
      zh: '隋炀帝同时大兴土木、频繁出巡、三征高句丽，把成百万百姓长年拖离田地，民力被耗尽。百姓无法生存，各地起义四起，贵族官僚也起兵反叛，隋朝的统治迅速瓦解，最终被唐朝取代。',
      en: 'Emperor Yang built on a vast scale, toured endlessly and attacked Goguryeo three times, taking millions from their fields year after year until the people’s strength was spent. Unable to survive, people rose up everywhere, nobles and officials rebelled too, and Sui rule fell apart, to be replaced by the Tang.',
    },
    maps: [
      { year: 610, label: { zh: '610年 · 隋朝强盛', en: '610 · the Sui at its height' } },
      { year: 617, label: { zh: '617年 · 群雄并起', en: '617 · risings everywhere' } },
      { year: 618, label: { zh: '618年 · 唐朝建立', en: '618 · the Tang is founded' } },
    ],
    at: [114, 35, 46],
    background: [
      {
        year: 604,
        text: {
          zh: '604年[[m-sui-604|隋文帝去世]]，太子杨广即位，就是隋炀帝。他接手的是一个统一富足的国家：户口大增，各地粮仓堆满粮食。隋炀帝很有雄心，却急于求成，想在几年之内完成几代人的事业。',
          en: 'In 604 [[m-sui-604|Emperor Wen died]] and Crown Prince Yang Guang took the throne as Emperor Yang. He inherited a united and wealthy country: households had multiplied and granaries everywhere were full. Emperor Yang was ambitious but impatient, wanting to finish in a few years what would take generations.',
        },
      },
      {
        text: {
          zh: '他一即位就营建东都洛阳，同时开凿大运河，每月役使的民工多达上百万；又多次乘龙舟巡游江都，还[[l-sui-12|西巡到张掖]]，接见西域使者。工程一个接一个，徭役兵役没有休止，许多百姓被迫离开田地，农业生产受到严重破坏。',
          en: 'As soon as he took power he began building an eastern capital at Luoyang and digging the Grand Canal at once, employing labourers by the million every month; he sailed his dragon boats to Jiangdu again and again, and [[l-sui-12|toured west as far as Zhangye]] to receive envoys from the Western Regions. Project followed project and labour and army service never stopped; many people were dragged from their fields and farming suffered badly.',
        },
      },
    ],
    course: [
      {
        year: 612,
        text: {
          zh: '最沉重的负担是战争。612年起，隋炀帝三次征讨高句丽，第一次就[[m-sui-612|大败于萨水]]。为了运送兵员和粮草，山东、河北一带的百姓被大批征发，死者无数。早在611年，[[m-sui-611|王薄就在长白山（今山东境内）起兵]]，号召百姓不要到辽东去白白送死，各地农民纷纷响应。',
          en: 'The heaviest burden was war. From 612 Emperor Yang attacked Goguryeo three times, and the first time [[m-sui-612|his army was crushed at the Salsu River]]. To move soldiers and supplies, the people of Shandong and Hebei were conscripted in vast numbers and died beyond counting. Already in 611 [[m-sui-611|Wang Bo had raised a revolt at Mount Changbai]] in Shandong, urging people not to go and die for nothing in Liaodong, and peasants across the land joined in.',
        },
      },
      {
        text: {
          zh: '统治集团内部也开始分裂：613年，贵族[[m-sui-613|杨玄感在黎阳起兵]]，进逼东都。起义队伍越来越大，瓦岗军首领李密[[l-sui-14|攻占兴洛仓]]，开仓赈济饥民，声势浩大。隋炀帝却早在616年就躲到江都，不再北返。',
          en: 'The ruling class itself began to split: in 613 the noble [[m-sui-613|Yang Xuangan rebelled at Liyang]] and marched on the eastern capital. The risings kept growing; Li Mi, leader of the Wagang army, [[l-sui-14|seized the Xingluo granary]] and opened it to the starving, and his power swelled. Emperor Yang, meanwhile, had withdrawn to Jiangdu in 616 and never came north again.',
        },
      },
      {
        year: 618,
        text: {
          zh: '617年，太原留守李渊[[m-sui-617|在晋阳起兵]]，很快攻占长安。618年，[[m-sui-618|宇文化及在江都发动兵变]]，杀死隋炀帝，隋朝灭亡。同年，[[m-tang-618|李渊在长安称帝]]，建立唐朝，此后用了约十年时间平定各地势力。',
          en: 'In 617 Li Yuan, garrison commander of Taiyuan, [[m-sui-617|rose at Jinyang]] and soon took Chang’an. In 618 [[m-sui-618|Yuwen Huaji mutinied at Jiangdu]] and killed Emperor Yang, and the Sui was over. The same year [[m-tang-618|Li Yuan proclaimed himself emperor in Chang’an]], founding the Tang, which took about ten more years to subdue the other contenders.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '隋朝的速亡说明：国家再富强，如果不顾百姓死活、滥用民力，统治也会迅速崩溃。隋朝虽然短暂，但它完成的统一、建立的制度和开凿的运河，都为唐朝的繁荣打下了基础。',
          en: 'The swift fall of the Sui showed that however rich and strong a state may be, if it ignores whether its people live or die and spends their strength without limit, its rule can collapse fast. Short as it was, the Sui left reunification, new institutions and the canal as foundations for Tang prosperity.',
        },
      },
      {
        text: {
          zh: '唐朝的君臣亲眼看到了隋朝怎样灭亡。他们会从中吸取什么教训，又怎样治理这个刚刚经历战乱的国家？',
          en: 'The Tang emperor and his ministers had watched the Sui fall with their own eyes. What lessons would they draw, and how would they govern a land just out of war?',
        },
      },
    ],
    events: ['m-sui-604', 'l-sui-12', 'm-sui-612', 'm-sui-611', 'm-sui-613', 'l-sui-14', 'm-sui-617', 'm-sui-618', 'm-tang-618'],
    people: [
      { name: { zh: '隋炀帝杨广', en: 'Emperor Yang of Sui (Yang Guang)' }, role: { zh: '隋朝第二位皇帝，滥用民力，死于江都兵变', en: 'Second Sui emperor, who exhausted the people and was killed at Jiangdu' }, person: 'yangguang' },
      { name: { zh: '李渊', en: 'Li Yuan' }, role: { zh: '太原起兵，建立唐朝，即唐高祖', en: 'Rose at Taiyuan and founded the Tang as Emperor Gaozu' }, person: 'liyuan' },
      { name: { zh: '李密', en: 'Li Mi' }, role: { zh: '瓦岗军首领', en: 'Leader of the Wagang rebel army' }, person: 'limi' },
      { name: { zh: '王薄', en: 'Wang Bo' }, role: { zh: '在长白山最早起兵反隋的农民首领', en: 'Peasant leader of the first rising against the Sui, at Mount Changbai' }, person: 'wangbo-sui' },
    ],
    terms: [
      { term: { zh: '徭役', en: 'Corvée labour' }, def: { zh: '百姓必须无偿为官府服的劳役，如修宫殿、开河、运粮。', en: 'Unpaid labour the people owed the state, such as building palaces, digging canals and hauling grain.' } },
      { term: { zh: '东都', en: 'Eastern Capital' }, def: { zh: '隋炀帝营建的洛阳城，与西京长安并为都城。', en: 'Luoyang as rebuilt by Emperor Yang, a second capital beside Chang’an in the west.' } },
    ],
    sources: [
      {
        quote: { zh: '罄南山之竹，书罪未穷；决东海之波，流恶难尽。', en: 'Use up every bamboo on the Southern Mountains and his crimes would not all be written; break open the Eastern Sea and its waves would not wash away his evil.' },
        cite: { zh: '李密讨隋炀帝檄文（617年），见《旧唐书·李密传》', en: 'Li Mi’s proclamation against Emperor Yang (617), in the Old Book of Tang, biography of Li Mi' },
        gloss: { zh: '起义者的檄文用夸张的比喻，说隋炀帝的罪行多得写不完，可见当时民怨之深。', en: 'The rebels’ proclamation exaggerates to say the emperor’s crimes were beyond counting — a sign of how bitter feeling had become.' },
      },
    ],
    causes: ['sui-unify'],
    leads: ['tang-zhenguan'],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['change'],
    checks: [
      {
        q: { zh: '隋朝迅速灭亡的根本原因是什么？', en: 'What was the root cause of the Sui’s rapid fall?' },
        options: [
          { zh: '国家贫穷，粮仓空虚，百姓缺粮', en: 'The state was poor and its granaries empty, so people starved' },
          { zh: '隋炀帝滥用民力，百姓无法生存', en: 'Emperor Yang overused the people until they could not survive' },
          { zh: '北方游牧民族攻入中原', en: 'Nomads from the north invaded the heartland' },
          { zh: '大运河的开通', en: 'The opening of the Grand Canal' },
        ],
        answer: 1,
        why: { zh: '隋朝并不缺粮，而是工程、出巡和战争同时压在百姓身上，激起了全国起义。运河本身是有益的工程。', en: 'The Sui did not lack grain; building, touring and war all fell on the people at once and set off risings everywhere. The canal itself was a useful work.' },
      },
      {
        q: { zh: '王薄作《无向辽东浪死歌》号召百姓反隋，反映出隋末起义的直接导火线是？', en: 'Wang Bo’s song “Do Not Go to Liaodong to Die in Vain” called people to rise against the Sui. What did this show was the spark of the late-Sui risings?' },
        options: [
          { zh: '征讨高句丽的沉重兵役', en: 'Heavy conscription for the Goguryeo wars' },
          { zh: '新设科举考试不公平', en: 'Unfairness in the new examinations' },
          { zh: '迁都大兴城', en: 'The move to Daxing' },
          { zh: '突厥对北方边境的侵扰', en: 'Turkic raids on the northern frontier' },
        ],
        answer: 0,
        why: { zh: '辽东是征讨高句丽的战场，大批百姓被征去当兵运粮、死伤无数，这直接激起了起义。', en: 'Liaodong was the front against Goguryeo; masses of people were conscripted to fight and carry grain and died there, which directly set off the risings.' },
      },
      {
        q: { zh: '下列关于隋朝的说法，正确的是？', en: 'Which statement about the Sui is correct?' },
        options: [
          { zh: '隋朝短暂，所创的制度和开凿的运河都随之废弃', en: 'The Sui was brief, and the institutions it created and the canal it dug died with it' },
          { zh: '隋朝亡于外族入侵', en: 'The Sui fell to foreign invasion' },
          { zh: '其统一、制度和运河为唐朝繁荣奠定了基础', en: 'Its unity, institutions and canal laid foundations for the Tang' },
          { zh: '李渊推翻隋朝后，建都于东都洛阳', en: 'Li Yuan overthrew the Sui and made Luoyang his capital' },
        ],
        answer: 2,
        why: { zh: '唐朝继承了隋朝的统一局面、三省六部制、科举制和大运河，李渊定都长安。', en: 'The Tang inherited the Sui’s unity, its government system, the examinations and the canal; Li Yuan’s capital was Chang’an.' },
      },
    ],
  },
  {
    id: 'tang-zhenguan',
    era: 'tang',
    title: { zh: '贞观之治', en: 'The Good Government of Zhenguan' },
    span: [618, 649],
    question: {
      zh: '唐朝建立在隋朝灭亡的废墟上，唐太宗是怎样让国家在短短二十多年里走向安定富强的？',
      en: 'The Tang was built on the ruins of the Sui. How did Emperor Taizong bring the country to peace and strength in little more than twenty years?',
    },
    answer: {
      zh: '唐太宗把隋亡当作镜子：他知道百姓能载舟也能覆舟，于是轻徭薄赋、让百姓安心生产；任用贤才、虚心纳谏，减少决策失误；完善三省六部制和科举制，使政府运转有序。国力增强后，唐朝又击败东突厥，北方边境得到安定。',
      en: 'Emperor Taizong used the fall of the Sui as a mirror: knowing the people could carry the boat or overturn it, he lightened taxes and labour so they could farm in peace; he employed able men and welcomed criticism to avoid mistakes; and he refined the three departments and six ministries and the examinations so government ran in good order. With the state stronger, the Tang defeated the Eastern Turks and secured the north.',
    },
    maps: [
      { year: 618, label: { zh: '618年 · 唐朝建立', en: '618 · the Tang is founded' } },
      { year: 640, label: { zh: '640年 · 贞观盛时', en: '640 · Zhenguan at its best' } },
    ],
    at: [110, 37, 52],
    background: [
      {
        year: 618,
        text: {
          zh: '唐朝建立时，天下仍是群雄割据。秦王李世民率军四处征战，621年[[m-tang-621|在虎牢擒获窦建德]]，迫使王世充投降；628年唐朝[[m-tang-628|灭梁师都]]，完成统一。唐高祖还[[l-tang-5|颁布均田令和租庸调法]]，让农民有田可种、负担有定数。',
          en: 'When the Tang was founded the land was still split among rival warlords. Li Shimin, Prince of Qin, campaigned on every side: in 621 he [[m-tang-621|captured Dou Jiande at Hulao]] and forced Wang Shichong to surrender, and in 628 the Tang [[m-tang-628|destroyed Liang Shidu]], completing reunification. Emperor Gaozu also [[l-tang-5|issued the equal-field and zu-yong-diao laws]], giving peasants land to farm and fixed dues.',
        },
      },
      {
        text: {
          zh: '626年，李世民发动玄武门之变，随后即位，就是唐太宗，年号贞观。他亲身经历了隋末大乱，深知隋朝灭亡于滥用民力。经过战乱，人口大减，田地荒芜，怎样让百姓安定下来，是他面临的头等大事。',
          en: 'In 626 Li Shimin seized power in the Xuanwu Gate incident and soon took the throne as Emperor Taizong, reigning under the title Zhenguan. He had lived through the chaos at the end of the Sui and knew that the Sui had fallen by exhausting its people. War had left the population shrunken and fields abandoned; settling the people was his first task.',
        },
      },
    ],
    course: [
      {
        year: 627,
        text: {
          zh: '唐太宗吸取隋亡的教训，[[zhenguan|励精图治]]：减轻百姓的赋税和徭役，合并州县、精简官员，[[l-tang-8|颁行《贞观律》]]、减少死刑。他重用房玄龄、杜如晦等人才，不问出身；魏征敢于当面直言批评，前后进谏二百多次，唐太宗大多虚心接受。',
          en: 'Learning from the Sui, Taizong [[zhenguan|worked hard at good government]]: he lightened taxes and labour, merged prefectures and counties and cut officials, and [[l-tang-8|issued the Zhenguan Code]] with fewer death penalties. He relied on able men such as Fang Xuanling and Du Ruhui regardless of their origins; Wei Zheng dared to criticise him to his face more than two hundred times, and Taizong mostly accepted it humbly.',
        },
      },
      {
        text: {
          zh: '制度上，唐太宗完善三省六部制：中书省起草诏令，门下省审核，尚书省及其下属六部执行，权力互相牵制，减少了决策失误。他还发展科举，[[l-tang-10|扩充国子监]]，各地乃至周边各国都派子弟来长安求学。',
          en: 'In government Taizong refined the three departments and six ministries: the Secretariat drafted edicts, the Chancellery reviewed them, and the Department of State Affairs with its six ministries carried them out, so that each checked the others and fewer mistakes were made. He also expanded the examinations and [[l-tang-10|enlarged the Imperial Academy]], to which students came from across the empire and from neighbouring states.',
        },
      },
      {
        year: 630,
        text: {
          zh: '国力增强后，唐朝转而解决北方边患。630年，[[m-tang-630|李靖大破东突厥]]，俘获颉利可汗，北方各族首领尊唐太宗为“天可汗”。640年唐朝[[m-tang-640|平定高昌]]，设立安西都护府，加强了对西域的管理。',
          en: 'Once the state was strong, the Tang turned to its northern frontier. In 630 [[m-tang-630|Li Jing crushed the Eastern Turks]] and captured the Illig Qaghan, and the chiefs of the northern peoples hailed Taizong as “Heavenly Qaghan”. In 640 the Tang [[m-tang-640|took Gaochang]] and set up the Anxi Protectorate, strengthening its hold on the Western Regions.',
        },
      },
    ],
    impact: [
      {
        year: 649,
        text: {
          zh: '贞观年间政治比较清明，经济逐步恢复，社会安定，国力增强，史称“贞观之治”。到[[m-tang-649|唐太宗去世]]时，唐朝已经成为一个强大而有活力的国家，为此后的盛世打下了基础。',
          en: 'In the Zhenguan years government was comparatively clean, the economy recovered step by step, society was settled and the state grew strong: this is called the Good Government of Zhenguan. By the time [[m-tang-649|Taizong died]] the Tang was a strong and vigorous state, the foundation for the age of glory to come.',
        },
      },
      {
        text: {
          zh: '在这个基础上，唐朝会走向怎样的盛世？强大的唐朝怎样与周边各族相处，又怎样向世界敞开大门？',
          en: 'On this foundation, what kind of golden age would the Tang reach? How would the mighty Tang deal with the peoples around it, and how would it open its doors to the world?',
        },
      },
    ],
    events: ['m-tang-621', 'm-tang-628', 'l-tang-5', 'zhenguan', 'l-tang-8', 'l-tang-10', 'm-tang-630', 'm-tang-640', 'm-tang-649'],
    people: [
      { name: { zh: '唐太宗李世民', en: 'Emperor Taizong (Li Shimin)' }, role: { zh: '唐朝第二位皇帝，开创贞观之治', en: 'Second Tang emperor, who led the Good Government of Zhenguan' }, person: 'lishimin' },
      { name: { zh: '魏征', en: 'Wei Zheng' }, role: { zh: '以敢于直言进谏著称的大臣', en: 'Minister famous for his blunt criticism of the emperor' }, person: 'weizheng' },
      { name: { zh: '房玄龄', en: 'Fang Xuanling' }, role: { zh: '贞观名相，善于谋划', en: 'Leading minister of Zhenguan, a fine planner' }, person: 'fangxuanling' },
      { name: { zh: '杜如晦', en: 'Du Ruhui' }, role: { zh: '贞观名相，善于决断', en: 'Leading minister of Zhenguan, quick to decide' }, person: 'duruhui' },
      { name: { zh: '李靖', en: 'Li Jing' }, role: { zh: '唐朝名将，大破东突厥', en: 'Tang general who crushed the Eastern Turks' }, person: 'lijing' },
    ],
    terms: [
      { term: { zh: '纳谏', en: 'Accepting remonstrance' }, def: { zh: '君主听取并采纳臣下的批评和建议。', en: 'A ruler listening to and acting on his ministers’ criticism and advice.' } },
      { term: { zh: '天可汗', en: 'Heavenly Qaghan' }, def: { zh: '630年后北方和西北各族首领给唐太宗的尊号，表示尊他为共同的君主。', en: 'The title the chiefs of the northern and north-western peoples gave Taizong after 630, honouring him as their common lord.' } },
      { term: { zh: '轻徭薄赋', en: 'Light labour and low taxes' }, def: { zh: '减轻百姓的劳役和赋税，让他们安心生产。', en: 'Reducing the people’s labour service and taxes so they could farm in peace.' } },
    ],
    sources: [
      {
        quote: { zh: '夫以铜为镜，可以正衣冠；以古为镜，可以知兴替；以人为镜，可以明得失。', en: 'With bronze as a mirror one can straighten one’s cap and gown; with the past as a mirror one can know the rise and fall of states; with a man as a mirror one can see one’s own rights and wrongs.' },
        cite: { zh: '《旧唐书·魏征传》', en: 'Old Book of Tang, biography of Wei Zheng' },
        gloss: { zh: '魏征死后唐太宗说的话：他把历史和敢于直言的大臣都当作镜子，用来发现自己的过失。', en: 'Taizong’s words on Wei Zheng’s death: he used history and outspoken ministers as mirrors to find his own faults.' },
      },
      {
        quote: { zh: '君，舟也；人，水也。水能载舟，亦能覆舟。', en: 'The ruler is the boat; the people are the water. Water can carry the boat, and it can also overturn it.' },
        cite: { zh: '《贞观政要·政体》（魏征引古语）', en: 'Essentials of Government of the Zhenguan Era, “On Government” (an old saying quoted by Wei Zheng)' },
        gloss: { zh: '君臣都记着这句话：隋朝就是被百姓“覆舟”的，统治者必须重视民心。', en: 'Ruler and ministers kept this in mind: the Sui was the boat the people had overturned, so a ruler must keep their goodwill.' },
      },
    ],
    causes: ['sui-fall'],
    leads: ['tang-kaiyuan', 'tang-ethnic', 'tang-open'],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['unity'],
    checks: [
      {
        q: { zh: '唐太宗实行轻徭薄赋、虚心纳谏等措施，主要是吸取了什么教训？', en: 'Taizong lightened labour and taxes and welcomed criticism. What lesson was he chiefly drawing?' },
        options: [
          { zh: '秦朝因焚书坑儒、钳制思想而亡', en: 'Qin fell for burning books and silencing scholars' },
          { zh: '隋朝滥用民力、拒谏而速亡', en: 'The Sui overtaxed its people, ignored advice and fell fast' },
          { zh: '东汉因外戚宦官交替专权而亡', en: 'The Eastern Han fell to consort kin and eunuchs in turn' },
          { zh: '东突厥强大', en: 'The Eastern Turks were strong' },
        ],
        answer: 1,
        why: { zh: '唐太宗亲历隋末大乱，常以隋亡为戒，“水能载舟，亦能覆舟”正是这种认识。', en: 'Taizong had lived through the end of the Sui and took its fall as a warning; “water can overturn the boat” sums it up.' },
      },
      {
        q: { zh: '唐朝三省六部制中，负责审核诏令的是？', en: 'In the Tang system, which body reviewed edicts?' },
        options: [{ zh: '中书省', en: 'The Secretariat' }, { zh: '门下省', en: 'The Chancellery' }, { zh: '尚书省', en: 'The Department of State Affairs' }, { zh: '户部', en: 'The Ministry of Revenue' }],
        answer: 1,
        why: { zh: '中书省起草，门下省审核，尚书省执行。审核这一环可以纠正诏令中的失误。', en: 'The Secretariat drafted, the Chancellery reviewed, State Affairs executed; the review step could catch mistakes in an edict.' },
      },
      {
        q: { zh: '北方各族首领尊唐太宗为“天可汗”，说明了什么？', en: 'Northern chiefs hailed Taizong as “Heavenly Qaghan”. What does this show?' },
        options: [
          { zh: '唐太宗出身于突厥', en: 'Taizong was of Turkic birth' },
          { zh: '唐朝强盛，在各族中威望很高', en: 'The Tang was strong and widely respected by its neighbours' },
          { zh: '唐朝被突厥征服', en: 'The Tang had been conquered by the Turks' },
          { zh: '唐太宗放弃皇帝称号，改称可汗', en: 'Taizong dropped the title of emperor for that of qaghan' },
        ],
        answer: 1,
        why: { zh: '击败东突厥后，各族首领把唐太宗看作共同的君主，这是唐朝强大和民族政策开明的体现。', en: 'After the Turks’ defeat the chiefs saw Taizong as their common lord, a sign of Tang strength and an open policy towards other peoples.' },
      },
    ],
  },
  {
    id: 'tang-kaiyuan',
    era: 'tang',
    title: { zh: '从武则天到开元盛世', en: 'From Wu Zetian to the Kaiyuan golden age' },
    span: [655, 741],
    question: {
      zh: '贞观之后，唐朝经历了女皇帝和几次宫廷政变，为什么反而在唐玄宗前期达到了全盛？',
      en: 'After Zhenguan the Tang went through a woman emperor and several palace coups. Why did it nonetheless reach its peak in Emperor Xuanzong’s early years?',
    },
    answer: {
      zh: '武则天虽然改朝称帝，却延续了重视人才、发展生产的政策，社会经济继续上升；唐玄宗即位后整顿吏治、任用贤相、发展生产，农业、手工业和商业都空前繁荣。几代人的积累，使开元年间成为唐朝的全盛时期。',
      en: 'Wu Zetian founded a dynasty of her own and took the throne, but kept to the policies of seeking talent and promoting farming, so the economy kept rising; Emperor Xuanzong, once on the throne, cleaned up government, employed fine ministers and developed production, and farming, crafts and trade flourished as never before. The gains of several generations made the Kaiyuan years the height of the Tang.',
    },
    maps: [
      { year: 690, label: { zh: '690年 · 武则天称帝', en: '690 · Wu Zetian takes the throne' } },
      { year: 741, label: { zh: '741年 · 开元盛世', en: '741 · the Kaiyuan golden age' } },
    ],
    at: [110, 35, 50],
    background: [
      {
        year: 655,
        text: {
          zh: '唐太宗之后，唐高宗继位。655年，高宗[[l-tang-19|立武则天为皇后]]。高宗体弱多病，武则天参与处理朝政，权力越来越大。高宗死后，她先后废立两个儿子，[[l-tang-25|徐敬业在扬州起兵反对]]，很快被平定。',
          en: 'After Taizong came Emperor Gaozong. In 655 Gaozong [[l-tang-19|made Wu Zetian his empress]]. Gaozong was often ill, and she took part in running the government and her power kept growing. After his death she deposed and installed her sons in turn; [[l-tang-25|Xu Jingye rose against her at Yangzhou]] but was quickly put down.',
        },
      },
      {
        year: 690,
        text: {
          zh: '690年，[[wuzetian|武则天称帝]]，改国号为周，是中国历史上唯一的女皇帝。她重视选拔人才，任用狄仁杰等贤臣，开创殿试，[[l-tang-27|设立武举]]，让更多出身普通的人进入官场；她还奖励农桑，社会经济继续发展，后人称赞她“政启开元，治宏贞观”，意思是她的统治继承了贞观的成就，又为开元盛世开了路。',
          en: 'In 690 [[wuzetian|Wu Zetian declared herself emperor]] and renamed the dynasty Zhou, the only woman emperor in Chinese history. She took pains to find talent, employed able ministers such as Di Renjie, began the palace examination and [[l-tang-27|created military examinations]], bringing more people of ordinary birth into office; she encouraged farming and silk-making, and the economy went on growing. Later writers praised her rule as one that “opened the way to Kaiyuan and carried on Zhenguan”: it built on the achievements of Zhenguan and prepared the way for the Kaiyuan golden age.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '武则天晚年，大臣[[m-tang-705|发动神龙政变]]，她被迫退位，唐中宗复位，恢复唐的国号。此后宫廷斗争仍很激烈，710年李隆基[[l-tang-29|发动唐隆政变]]，平定韦后之乱。712年李隆基即位，就是唐玄宗。',
          en: 'In Wu Zetian’s old age her ministers [[m-tang-705|staged the Shenlong coup]]; she was forced to step down, Emperor Zhongzong was restored and the name Tang returned. Palace struggles stayed fierce, and in 710 Li Longji [[l-tang-29|staged the Tanglong coup]] and destroyed Empress Wei’s faction. In 712 Li Longji took the throne as Emperor Xuanzong.',
        },
      },
      {
        year: 713,
        text: {
          zh: '唐玄宗即位初年[[kaiyuan|励精图治]]：任用姚崇、宋璟等贤相，裁减多余的官员，整顿吏治；重视地方官的选拔，兴修水利，发展生产。他还提倡节俭，一度下令禁止宫中奢侈。政治清明，社会安定，年号开元。',
          en: 'In his first years Xuanzong [[kaiyuan|worked tirelessly at government]]: he employed fine ministers such as Yao Chong and Song Jing, cut surplus officials and tightened discipline; he took care choosing local officials, built irrigation and promoted production. He also preached thrift and for a time banned luxury in the palace. Government was clean and society settled; the reign was called Kaiyuan.',
        },
      },
      {
        text: {
          zh: '开元年间，农民用曲辕犁耕地、用筒车灌溉，耕地扩大，粮食充足；丝织、陶瓷技术精湛，唐三彩色彩绚丽；[[l-tang-33|大庾岭新道]]等道路打通南北，长安、洛阳、扬州、广州等城市商业繁荣，长安成为国际性大都市。',
          en: 'In the Kaiyuan years farmers ploughed with the curved-shaft plough and watered fields with the bamboo water-wheel; farmland grew and grain was plentiful. Silk and porcelain were finely made, and tri-coloured Tang pottery glowed with colour. Roads such as [[l-tang-33|the new road over the Dayu Pass]] joined north and south, trade thrived in Chang’an, Luoyang, Yangzhou and Guangzhou, and Chang’an became a world city.',
        },
      },
    ],
    impact: [
      {
        year: 741,
        text: {
          zh: '开元年间是唐朝的全盛时期，史称“开元盛世”：人口增长，仓库充实，文化繁荣，国家声威远播。这样的繁荣，为唐诗等文化的高峰提供了土壤，也让长安成为周边各国向往的地方。',
          en: 'The Kaiyuan years were the Tang at its height, remembered as the Kaiyuan golden age: the population grew, the granaries were full, culture flourished and the empire’s fame spread far. This prosperity was the soil for the high summits of Tang poetry and culture, and it made Chang’an a city every neighbour longed to see.',
        },
      },
      {
        text: {
          zh: '但到了开元后期，唐玄宗渐渐满足于太平，沉溺享乐，把朝政交给李林甫等人；边境上的节度使则掌握了越来越多的兵力。盛世背后的隐患，最终会以怎样的方式爆发？',
          en: 'But in the later Kaiyuan years Xuanzong grew content with peace, gave himself to pleasure and left the government to men like Li Linfu, while the frontier military governors gathered more and more troops. How would the dangers hidden behind the golden age finally break out?',
        },
      },
    ],
    events: ['l-tang-19', 'l-tang-25', 'wuzetian', 'l-tang-27', 'm-tang-705', 'l-tang-29', 'kaiyuan', 'l-tang-33'],
    people: [
      { name: { zh: '武则天', en: 'Wu Zetian' }, role: { zh: '中国历史上唯一的女皇帝', en: 'The only woman emperor in Chinese history' }, person: 'wuzetian' },
      { name: { zh: '狄仁杰', en: 'Di Renjie' }, role: { zh: '武则天时的名相', en: 'Famous chief minister under Wu Zetian' }, person: 'direnjie' },
      { name: { zh: '唐玄宗李隆基', en: 'Emperor Xuanzong (Li Longji)' }, role: { zh: '开创开元盛世的皇帝', en: 'The emperor of the Kaiyuan golden age' }, person: 'tangxuanzong' },
      { name: { zh: '姚崇', en: 'Yao Chong' }, role: { zh: '开元初年的贤相，力主捕蝗救灾', en: 'Fine chief minister of early Kaiyuan who fought the locusts' }, person: 'yaochong' },
      { name: { zh: '宋璟', en: 'Song Jing' }, role: { zh: '继姚崇之后的贤相，敢于直谏', en: 'Fine chief minister after Yao Chong, unafraid to speak plainly' }, person: 'songjing' },
    ],
    terms: [
      { term: { zh: '殿试', en: 'Palace examination' }, def: { zh: '由皇帝亲自主持的科举考试，武则天时开创。', en: 'An examination presided over by the ruler in person, begun under Wu Zetian.' } },
      { term: { zh: '曲辕犁', en: 'Curved-shaft plough' }, def: { zh: '唐朝出现的一种犁，犁辕弯曲，转弯灵活，耕地省力。', en: 'A Tang plough with a curved beam that turned easily and made ploughing lighter work.' } },
      { term: { zh: '开元盛世', en: 'Kaiyuan golden age' }, def: { zh: '唐玄宗开元年间（713—741年）唐朝的全盛局面。', en: 'The height of the Tang in Xuanzong’s Kaiyuan reign (713–741).' } },
    ],
    sources: [
      {
        quote: { zh: '忆昔开元全盛日，小邑犹藏万家室。稻米流脂粟米白，公私仓廪俱丰实。', en: 'I remember the full glory of Kaiyuan days: even a small town held ten thousand households; the rice ran rich, the millet was white, and granaries public and private were all full.' },
        cite: { zh: '杜甫《忆昔》（唐）', en: 'Du Fu, Remembering the Past (Tang)' },
        gloss: { zh: '经历过战乱的杜甫回忆开元年间：人口众多，粮食丰足，国家和百姓都很富裕。', en: 'Looking back after the wars, Du Fu recalls Kaiyuan: many people, plenty of grain, and both state and people well off.' },
      },
    ],
    causes: ['tang-zhenguan'],
    leads: ['anshi', 'tang-culture'],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['unity', 'society'],
    checks: [
      {
        q: { zh: '“政启开元，治宏贞观”是对谁的评价？', en: '“Opened the way to Kaiyuan and carried on Zhenguan” — whose rule is this said of?' },
        options: [{ zh: '唐高祖', en: 'Emperor Gaozu' }, { zh: '唐太宗', en: 'Emperor Taizong' }, { zh: '武则天', en: 'Wu Zetian' }, { zh: '唐玄宗', en: 'Emperor Xuanzong' }],
        answer: 2,
        why: { zh: '武则天统治时期上承贞观、下启开元，社会经济继续发展。', en: 'Wu Zetian’s rule linked Zhenguan before to Kaiyuan after, and the economy kept growing under her.' },
      },
      {
        q: { zh: '开元盛世出现的原因不包括？', en: 'Which of these was NOT a cause of the Kaiyuan golden age?' },
        options: [
          { zh: '唐玄宗前期任用贤能、整顿吏治', en: 'Xuanzong’s early use of able men and cleaner government' },
          { zh: '贞观以来几代人的积累', en: 'Gains built up since Zhenguan' },
          { zh: '农业生产工具的改进', en: 'Better farming tools' },
          { zh: '节度使拥有强大的兵力', en: 'Powerful armies under the military governors' },
        ],
        answer: 3,
        why: { zh: '节度使兵力强大不是盛世的原因，反而是日后安史之乱的隐患。', en: 'The governors’ armies did not make the golden age; they were the danger that later produced the An Lushan rebellion.' },
      },
      {
        q: { zh: '杜甫《忆昔》中“公私仓廪俱丰实”反映的是？', en: 'Du Fu’s line “granaries public and private were all full” reflects what?' },
        options: [
          { zh: '开元年间农业发达、国富民足', en: 'Thriving farming and prosperity in the Kaiyuan years' },
          { zh: '安史之乱后百姓困苦、经济凋敝', en: 'Hardship and ruin after the An Lushan rebellion' },
          { zh: '隋朝末年的饥荒', en: 'Famine at the end of the Sui' },
          { zh: '唐朝商业衰落', en: 'The decline of Tang trade' },
        ],
        answer: 0,
        why: { zh: '诗句描写的是开元盛世粮食丰足、国家和百姓都富裕的景象。', en: 'The poem describes the abundant grain and wealth of state and people in the Kaiyuan age.' },
      },
    ],
  },
  {
    id: 'tang-ethnic',
    era: 'tang',
    title: { zh: '唐与周边民族', en: 'The Tang and its neighbouring peoples' },
    span: [630, 821],
    question: {
      zh: '唐朝周边有突厥、吐蕃、回纥、靺鞨、南诏等许多民族政权，唐朝是怎样与它们相处的？',
      en: 'Around the Tang lay the Turks, Tibet, the Uyghurs, the Mohe, Nanzhao and many other peoples and states. How did the Tang deal with them?',
    },
    answer: {
      zh: '唐朝对各族采取比较开明的政策：通过和亲加深与吐蕃的友好，通过册封把回纥、渤海、南诏的首领纳入唐朝体系，在西域设都护府进行管辖。虽然也有战争，但和平交往是主流，各族之间的经济文化交流和民族交融不断加深。',
      en: 'The Tang followed a fairly open policy towards other peoples: marriage alliances deepened friendship with Tibet, granting titles brought the rulers of the Uyghurs, Balhae and Nanzhao into the Tang order, and protectorates governed the Western Regions. There were wars too, but peaceful contact was the main current, and trade, culture and the mixing of peoples grew ever deeper.',
    },
    maps: [
      { year: 641, label: { zh: '641年 · 文成公主入藏', en: '641 · Princess Wencheng goes to Tibet' } },
      { year: 744, label: { zh: '744年 · 回纥汗国建立', en: '744 · the Uyghur Khaganate' } },
    ],
    at: [100, 38, 70],
    background: [
      {
        year: 630,
        text: {
          zh: '唐朝强盛时，周边分布着许多民族：北方有突厥和回纥，青藏高原有吐蕃，东北有靺鞨，西南有六诏。630年唐朝[[m-tang-630|击败东突厥]]后，唐太宗被尊为“天可汗”，他没有歧视归附的各族，而是任用其首领、安置其部众。',
          en: 'In the Tang’s years of strength many peoples lived around it: the Turks and Uyghurs to the north, Tibet on the high plateau, the Mohe in the north-east and the Six Zhao in the south-west. After the Tang [[m-tang-630|defeated the Eastern Turks]] in 630, Taizong was hailed as “Heavenly Qaghan”; rather than despise the peoples who submitted, he gave their chiefs office and settled their tribes.',
        },
      },
      {
        text: {
          zh: '7世纪前期，松赞干布统一青藏高原，建立吐蕃政权，定都逻些。吐蕃仰慕唐朝的文化，派使者到长安求婚。唐朝也需要稳定西部边境。双方的需要，使和亲成为唐蕃友好的开端。',
          en: 'Early in the 7th century Songtsen Gampo united the Tibetan plateau, founding the Tibetan kingdom with its capital at Lhasa. Tibet admired Tang culture and sent envoys to Chang’an to ask for a marriage alliance, and the Tang wanted a settled western frontier. Their shared need made marriage the beginning of Tang–Tibetan friendship.',
        },
      },
    ],
    course: [
      {
        year: 641,
        text: {
          zh: '641年，[[wencheng|文成公主远嫁松赞干布]]，带去了中原的谷物种子、手工艺品和书籍，促进了吐蕃经济文化的发展。710年[[l-tang-30|金城公主又嫁到吐蕃]]，唐蕃关系更加密切。后来双方虽有战事，但仍多次会盟，821年至822年的[[l-tang-68|长庆会盟]]重申友好。',
          en: 'In 641 [[wencheng|Princess Wencheng married Songtsen Gampo]], bringing grain seeds, crafts and books from the heartland, which helped Tibet’s economy and culture grow. In 710 [[l-tang-30|Princess Jincheng also married into Tibet]], drawing the two even closer. The two later fought at times, but swore treaties again and again; [[l-tang-68|the Changqing treaty]] of 821–822 renewed their friendship.',
        },
      },
      {
        text: {
          zh: '对北方和东北，唐朝多用册封。744年[[m-tang-744|回纥统一各部]]，唐玄宗封其首领为怀仁可汗；回纥后来出兵帮助唐朝平定安史之乱，788年[[l-tang-59|请求改称回鹘]]。靺鞨首领大祚荣[[m-tang-698|建立政权]]，713年[[l-tang-31|被唐朝封为渤海郡王]]，渤海仿照唐朝制度，被称为“海东盛国”。',
          en: 'To the north and north-east the Tang mostly granted titles. When [[m-tang-744|the Uyghurs united their tribes]] in 744, Xuanzong named their leader the Huairen Qaghan; Uyghur troops later helped the Tang put down the An Lushan rebellion, and in 788 [[l-tang-59|they asked that their name be written Huihu instead of Huihe]]. The Mohe leader Da Zuorong [[m-tang-698|founded a state]] and in 713 [[l-tang-31|was made Prince of Bohai by the Tang]]; Balhae copied Tang institutions and was called “the flourishing state east of the sea”.',
        },
      },
      {
        year: 738,
        text: {
          zh: '在西南，[[m-tang-738|南诏首领皮逻阁统一六诏]]，唐朝封他为云南王。南诏与唐朝也曾交战，794年双方[[m-tang-794|在点苍山会盟]]，南诏重新归唐。在西域，唐朝先后设[[m-tang-640|安西都护府]]和[[m-tang-702|北庭都护府]]，管辖天山南北。',
          en: 'In the south-west [[m-tang-738|Piluoge of Nanzhao united the Six Zhao]], and the Tang made him Prince of Yunnan. Nanzhao and the Tang also went to war, but in 794 they [[m-tang-794|swore a treaty at Mount Diancang]] and Nanzhao returned to the Tang. In the Western Regions the Tang set up [[m-tang-640|the Anxi Protectorate]] and then [[m-tang-702|the Beiting Protectorate]], governing the lands north and south of the Tianshan.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '和亲、册封和设置都护府，使唐朝与周边各族的联系空前紧密。中原的农业技术、典章制度传到边疆，边疆的马匹、物产和音乐舞蹈也传入中原，各族之间的交往交流交融不断加深。',
          en: 'Marriage alliances, titles and protectorates bound the Tang and its neighbours closer than ever. Farming methods and institutions from the heartland reached the frontiers, while horses, goods, music and dance from the frontiers came into the heartland, and the peoples’ contact, exchange and mixing grew ever deeper.',
        },
      },
      {
        text: {
          zh: '唐朝的民族关系以和平友好为主，也有冲突和战争，但总体上推动了统一多民族国家的发展。唐朝在各族中的影响非常深远，直到今天，海外还把中国人称为“唐人”。',
          en: 'Tang relations with other peoples were mainly peaceful and friendly, though there was conflict and war too; on the whole they advanced the unified multi-ethnic state. The Tang left so deep a mark that to this day Chinese abroad are still called “people of Tang”.',
        },
      },
    ],
    events: ['m-tang-630', 'wencheng', 'l-tang-30', 'l-tang-68', 'm-tang-744', 'l-tang-59', 'm-tang-698', 'l-tang-31', 'm-tang-738', 'm-tang-794', 'm-tang-640', 'm-tang-702'],
    people: [
      { name: { zh: '唐太宗', en: 'Emperor Taizong' }, role: { zh: '被北方各族尊为“天可汗”', en: 'Hailed by the northern peoples as “Heavenly Qaghan”' }, person: 'lishimin' },
      { name: { zh: '松赞干布', en: 'Songtsen Gampo' }, role: { zh: '吐蕃赞普，统一青藏高原', en: 'Tibetan king who united the plateau' }, person: 'songzanganbu' },
      { name: { zh: '文成公主', en: 'Princess Wencheng' }, role: { zh: '远嫁吐蕃，促进唐蕃友好', en: 'Married into Tibet, furthering Tang–Tibetan friendship' }, person: 'wencheng' },
      { name: { zh: '金城公主', en: 'Princess Jincheng' }, role: { zh: '710年远嫁吐蕃，唐蕃关系更加密切', en: 'Married into Tibet in 710, drawing Tang and Tibet closer' }, person: 'jinchenggongzhu' },
      { name: { zh: '大祚荣', en: 'Da Zuorong' }, role: { zh: '靺鞨首领，渤海政权建立者', en: 'Mohe leader who founded Balhae' }, person: 'dazuorong' },
      { name: { zh: '皮逻阁', en: 'Piluoge' }, role: { zh: '南诏首领，统一六诏', en: 'Nanzhao ruler who united the Six Zhao' }, person: 'piluoge' },
    ],
    terms: [
      { term: { zh: '和亲', en: 'Marriage alliance (heqin)' }, def: { zh: '中原王朝与周边民族政权首领之间的政治联姻。', en: 'A political marriage between a Chinese dynasty and the ruler of a neighbouring people.' } },
      { term: { zh: '册封', en: 'Investiture' }, def: { zh: '中原王朝授予周边政权首领封号，确立君臣关系。', en: 'A Chinese dynasty granting a title to a neighbouring ruler, making him its vassal.' } },
      { term: { zh: '都护府', en: 'Protectorate (duhufu)' }, def: { zh: '唐朝在边疆设立的军政管理机构，如安西、北庭都护府。', en: 'A Tang military and civil authority on the frontier, such as the Anxi and Beiting Protectorates.' } },
    ],
    sources: [
      {
        quote: { zh: '自古皆贵中华，贱夷、狄，朕独爱之如一，故其种落皆依朕如父母。', en: 'Since ancient times all have honoured the Chinese and despised the outer peoples; I alone love them all as one, and so their tribes all depend on me as on a father and mother.' },
        cite: { zh: '《资治通鉴》卷一百九十八（贞观二十一年）', en: 'Comprehensive Mirror, chapter 198 (647)' },
        gloss: { zh: '唐太宗总结自己成功的原因之一：平等对待各族，所以各族愿意归附。', en: 'One of the reasons Taizong gave for his success: he treated all peoples alike, so they were willing to follow him.' },
      },
    ],
    causes: ['tang-zhenguan'],
    leads: [],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['frontier'],
    checks: [
      {
        q: { zh: '文成公主入藏的主要意义是？', en: 'What was the chief significance of Princess Wencheng’s marriage into Tibet?' },
        options: [
          { zh: '使吐蕃归入唐朝版图，成为一个州', en: 'It made the Tibetan Empire a prefecture of the Tang' },
          { zh: '促进唐蕃友好和吐蕃经济文化发展', en: 'It furthered Tang–Tibet friendship and Tibet’s development' },
          { zh: '结束了唐与突厥的战争', en: 'It ended the Tang’s war with the Turks' },
          { zh: '使佛教第一次传入中国', en: 'It brought Buddhism to China for the first time' },
        ],
        answer: 1,
        why: { zh: '文成公主带去了中原的种子、工艺和书籍，唐蕃关系从此密切。吐蕃仍是独立的政权。', en: 'She brought seeds, crafts and books, and Tang–Tibet ties grew close; the Tibetan Empire (Tubo) remained a separate state.' },
      },
      {
        q: { zh: '唐朝封大祚荣为渤海郡王、封皮逻阁为云南王，说明唐朝处理民族关系的一种方式是？', en: 'The Tang named Da Zuorong Prince of Bohai and Piluoge Prince of Yunnan. Which method does this show?' },
        options: [{ zh: '和亲', en: 'Marriage alliance' }, { zh: '册封', en: 'Investiture' }, { zh: '设置都护府', en: 'Protectorates' }, { zh: '修筑长城', en: 'Building walls' }],
        answer: 1,
        why: { zh: '授予封号、确立隶属关系就是册封，它把周边政权纳入唐朝的体系。', en: 'Granting titles and so establishing allegiance is investiture, which drew neighbouring states into the Tang order.' },
      },
      {
        q: { zh: '唐太宗说“朕独爱之如一”，这反映了他怎样的民族观？', en: 'Taizong says “I alone love them all as one”. What view of other peoples does this show?' },
        options: [
          { zh: '只重视中原，轻视周边民族', en: 'Honouring only the heartland and despising the others' },
          { zh: '比较平等地对待各族', en: 'Treating the peoples fairly equally' },
          { zh: '主张用武力征服各族', en: 'Conquering them all by force' },
          { zh: '主张与各族断绝往来', en: 'Cutting off all contact' },
        ],
        answer: 1,
        why: { zh: '他特意与“贵中华，贱夷狄”的旧观念相对，强调对各族一视同仁，这是各族愿意归附的重要原因。', en: 'He set himself against the old view that honoured the Chinese and despised others, stressing equal treatment — a key reason the peoples followed him.' },
      },
    ],
  },
  {
    id: 'tang-open',
    era: 'tang',
    title: { zh: '开放的唐朝', en: 'The open Tang' },
    span: [627, 763],
    question: {
      zh: '唐朝为什么能吸引四方的使节、商人和留学生？中外交流又给唐朝和世界带来了什么？',
      en: 'Why did the Tang draw envoys, merchants and students from every direction, and what did these exchanges bring to the Tang and the world?',
    },
    answer: {
      zh: '唐朝国力强盛、经济繁荣、交通发达，统治者又对外来事物采取开放包容的态度，长安成为世界性的大都市。日本、新罗等国派人来学习唐朝的制度和文化，唐朝的僧人也远赴天竺、东渡日本，中外文明在交流中互相丰富。',
      en: 'The Tang was strong, prosperous and well connected, and its rulers were open to things from abroad, so Chang’an became a world city. Japan, Silla and others sent people to learn Tang institutions and culture, while Tang monks travelled to India and across the sea to Japan, and civilisations enriched one another through these exchanges.',
    },
    maps: [
      { year: 645, label: { zh: '645年 · 玄奘回到长安', en: '645 · Xuanzang returns to Chang’an' } },
      { year: 753, label: { zh: '753年 · 鉴真东渡', en: '753 · Jianzhen reaches Japan' } },
    ],
    at: [105, 34, 60],
    background: [
      {
        text: {
          zh: '唐朝前期国力强盛，陆路有丝绸之路通往西域和更远的地方，海上从广州、扬州等港口可以通往各国，唐朝还[[l-tang-32|在广州设市舶使]]管理对外贸易。统治者对外来的宗教、物产和人才比较包容，这是中外交流兴盛的基础。',
          en: 'The early Tang was strong: overland the Silk Road led to the Western Regions and beyond, and by sea ports such as Guangzhou and Yangzhou connected with many lands; the Tang also [[l-tang-32|appointed a maritime trade commissioner at Guangzhou]] to manage foreign trade. Its rulers were fairly tolerant of foreign religions, goods and people, and this was the ground on which exchange flourished.',
        },
      },
      {
        text: {
          zh: '都城长安布局整齐，人口众多，各国使节、商人、僧侣和留学生云集。城中有来自西域的胡商，也有外来宗教的寺院，781年立的[[l-tang-58|《大秦景教流行中国碑》]]就是见证。人们喜爱胡服、胡食和西域乐舞，长安成为一座国际性大都市。',
          en: 'The capital Chang’an was laid out in a neat grid and crowded with people: envoys, merchants, monks and students from many lands gathered there. Merchants from the west traded in its markets and foreign religions had their temples, as [[l-tang-58|the Nestorian Stele raised in 781]] still shows. People loved foreign dress, food, music and dance, and Chang’an became a truly international city.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '日本先后十几次派出[[kentoshi|遣唐使]]，人数多时达五六百人。留学生在长安学习，有的如[[l-tang-34|阿倍仲麻吕]]（晁衡）还在唐朝做官，与李白等诗人结为好友。日本的大化改新以唐朝制度为蓝本，日本的都城也仿照长安布局。新罗也派了大量留学生来唐。',
          en: 'Japan sent [[kentoshi|embassies to the Tang]] more than a dozen times, sometimes several hundred people at once. Its students studied in Chang’an, and some, like [[l-tang-34|Abe no Nakamaro]] (Chao Heng), even served as Tang officials and befriended poets such as Li Bai. Japan’s Taika reforms took Tang institutions as their model, and its capitals copied Chang’an’s plan. Silla too sent many students.',
        },
      },
      {
        year: 645,
        text: {
          zh: '唐朝的人也走了出去。贞观初年，[[xuanzang|玄奘西行]]，历经艰险到达天竺，在那烂陀寺钻研佛学，645年[[l-tang-13|携带大量佛经返回长安]]。他翻译佛经，还口述撰成[[l-tang-14|《大唐西域记》]]，记录了沿途各国的山川物产和风俗。',
          en: 'Tang people went out too. Early in the Zhenguan years [[xuanzang|Xuanzang set out west]] and after great hardships reached India, studying Buddhism at Nalanda; in 645 he [[l-tang-13|returned to Chang’an with a great store of scriptures]]. He translated them and dictated [[l-tang-14|the Record of the Western Regions]], describing the lands, products and customs of the countries he passed.',
        },
      },
      {
        year: 753,
        text: {
          zh: '扬州高僧鉴真应日本僧人邀请东渡传法，前五次都失败了，他双目失明仍不放弃，753年[[jianzhen|第六次东渡终于成功]]。他在日本传授佛教戒律，设计建造了唐招提寺，还带去了医药、建筑和书法知识。',
          en: 'The Yangzhou monk Jianzhen accepted an invitation from Japanese monks to teach in Japan. His first five attempts failed and he went blind, but he would not give up, and in 753 [[jianzhen|his sixth voyage succeeded]]. In Japan he taught the monastic rules, designed the Tōshōdai-ji temple and brought knowledge of medicine, building and calligraphy.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '中外交流使唐朝文化更加丰富多彩：外来的乐舞、宗教、物产融入了唐人的生活。唐朝的制度、文字、建筑和佛教也深刻影响了日本、新罗等东亚国家，形成了以唐朝为中心的东亚文化圈。',
          en: 'Exchange made Tang culture richer and more varied: foreign music, religions and goods became part of Tang life. In turn Tang institutions, writing, architecture and Buddhism shaped Japan, Silla and other East Asian states, forming an East Asian cultural sphere centred on the Tang.',
        },
      },
      {
        text: {
          zh: '唐朝的开放来自自信和强大：一个国家越强盛，越能包容外来的东西，也越能吸引别人来学习。玄奘和鉴真不畏艰险的精神，至今仍被人们敬仰。',
          en: 'Tang openness came from confidence and strength: the stronger a country is, the more it can take in from outside, and the more others come to learn from it. The courage of Xuanzang and Jianzhen in the face of hardship is still honoured today.',
        },
      },
    ],
    events: ['l-tang-32', 'l-tang-58', 'kentoshi', 'l-tang-34', 'xuanzang', 'l-tang-13', 'l-tang-14', 'jianzhen'],
    people: [
      { name: { zh: '玄奘', en: 'Xuanzang' }, role: { zh: '唐朝高僧，西行天竺取经', en: 'Tang monk who travelled to India for scriptures' }, person: 'xuanzang' },
      { name: { zh: '鉴真', en: 'Jianzhen' }, role: { zh: '唐朝高僧，东渡日本传法', en: 'Tang monk who crossed to Japan to teach' }, person: 'jianzhen' },
      { name: { zh: '阿倍仲麻吕（晁衡）', en: 'Abe no Nakamaro (Chao Heng)' }, role: { zh: '日本留学生，在唐朝做官', en: 'Japanese student who became a Tang official' }, person: 'chaoheng' },
      { name: { zh: '李白', en: 'Li Bai' }, role: { zh: '诗人，晁衡的好友', en: 'Poet and friend of Chao Heng' }, person: 'libai' },
    ],
    terms: [
      { term: { zh: '遣唐使', en: 'Japanese embassies to the Tang' }, def: { zh: '日本派往唐朝的使团，随行有留学生和学问僧。', en: 'Missions Japan sent to the Tang, with students and scholar-monks among them.' } },
      { term: { zh: '大化改新', en: 'Taika reforms' }, def: { zh: '645年起日本仿照唐朝制度进行的改革。', en: 'Reforms in Japan from 645 modelled on Tang institutions.' } },
      { term: { zh: '《大唐西域记》', en: 'Record of the Western Regions' }, def: { zh: '玄奘口述、弟子辩机笔录的书，记载了西域和天竺各国的情况。', en: 'Xuanzang’s account, written down by his disciple Bianji, of the lands of Central Asia and India.' } },
    ],
    sources: [
      {
        quote: { zh: '九天阊阖开宫殿，万国衣冠拜冕旒。', en: 'The gates of the ninefold heaven open on the palace halls; the robes and caps of ten thousand lands bow before the crowned emperor.' },
        cite: { zh: '王维《和贾舍人早朝大明宫之作》（唐）', en: 'Wang Wei, poem on the morning audience at the Daming Palace (Tang)' },
        gloss: { zh: '诗人描写长安大明宫朝会时各国使节云集的景象，可见唐朝对外交往之盛。', en: 'The poet pictures envoys of many lands crowding the morning audience in Chang’an — a sign of how wide Tang contacts were.' },
      },
      {
        quote: { zh: '日本晁卿辞帝都，征帆一片绕蓬壶。明月不归沉碧海，白云愁色满苍梧。', en: 'Minister Chao of Japan left the imperial capital; a single sail circled the isles of the immortals. The bright moon never returned, sunk in the blue sea; white clouds of grief fill the sky over Cangwu.' },
        cite: { zh: '李白《哭晁卿衡》（唐）', en: 'Li Bai, Weeping for Minister Chao Heng (Tang)' },
        gloss: { zh: '李白误闻好友晁衡归国途中遇难，写诗哀悼，见证了中日人士的深厚友谊。', en: 'Li Bai, wrongly told his friend had drowned on the voyage home, mourned him in verse — a witness to close friendship between Chinese and Japanese.' },
      },
    ],
    causes: ['tang-zhenguan'],
    leads: [],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['exchange'],
    checks: [
      {
        q: { zh: '唐朝中外交流兴盛的根本原因是？', en: 'What was the root reason Tang foreign exchange flourished?' },
        options: [
          { zh: '唐朝国力强盛，对外政策开放', en: 'Tang strength and an open foreign policy' },
          { zh: '唐朝人口太多，需要向外迁移', en: 'Too many people, who had to emigrate' },
          { zh: '唐朝缺乏粮食，需要进口', en: 'A shortage of grain that had to be imported' },
          { zh: '周边国家被唐朝征服', en: 'Neighbouring countries had been conquered' },
        ],
        answer: 0,
        why: { zh: '强大的国力、发达的交通和开放包容的态度，使唐朝能够吸引和接纳四方来客。', en: 'Strength, good communications and an open attitude let the Tang attract and welcome visitors from everywhere.' },
      },
      {
        q: { zh: '日本大化改新以唐朝制度为蓝本，这说明了什么？', en: 'Japan’s Taika reforms took Tang institutions as their model. What does this show?' },
        options: [
          { zh: '唐朝统治了日本', en: 'The Tang ruled Japan' },
          { zh: '唐文化对日本影响深远', en: 'Tang culture deeply influenced Japan' },
          { zh: '日本向唐朝输出了制度', en: 'Japan exported its institutions to the Tang' },
          { zh: '鉴真主持了大化改新', en: 'Jianzhen led the Taika reforms' },
        ],
        answer: 1,
        why: { zh: '日本主动派遣唐使学习唐朝，并据此改革自己的制度，体现了唐文化的深远影响。鉴真到日本是在一百多年后。', en: 'Japan chose to learn from the Tang and reformed itself on that model; Jianzhen reached Japan over a century later.' },
      },
      {
        q: { zh: '玄奘和鉴真的共同之处是？', en: 'What did Xuanzang and Jianzhen have in common?' },
        options: [
          { zh: '都去了天竺', en: 'Both went to India' },
          { zh: '都是日本人', en: 'Both were Japanese' },
          { zh: '都历尽艰险，促进了中外交流', en: 'Both braved hardship and furthered cultural exchange' },
          { zh: '都在唐朝做过大官，受到皇帝重用', en: 'Both held high Tang office and enjoyed the emperor’s favour' },
        ],
        answer: 2,
        why: { zh: '玄奘西行求法、鉴真东渡传法，方向不同，却都历尽艰险，推动了中外交流。', en: 'One went west to seek the teaching, the other east to give it; both endured great hardship to bring cultures together.' },
      },
    ],
  },
  {
    id: 'tang-culture',
    era: 'tang',
    title: { zh: '唐朝的文化', en: 'Tang culture' },
    span: [618, 907],
    question: {
      zh: '唐朝为什么能成为诗歌、书法、艺术和科技都光彩夺目的时代？',
      en: 'Why did the Tang become an age that shone in poetry, calligraphy, art and science alike?',
    },
    answer: {
      zh: '国家统一、经济繁荣为文化发展提供了物质基础；开放的环境让各族和中外文化相互吸收；科举以诗赋取士，鼓励读书人钻研文学。在这样的土壤上，涌现出李白、杜甫、白居易、颜真卿等大家，雕版印刷等技术也走在世界前列。',
      en: 'Unity and prosperity gave culture its material base; an open society let the cultures of many peoples and lands borrow from one another; and examinations that tested poetry pushed scholars to master literature. In that soil grew masters like Li Bai, Du Fu, Bai Juyi and Yan Zhenqing, and techniques such as woodblock printing led the world.',
    },
    maps: [
      { year: 742, label: { zh: '742年 · 盛唐', en: '742 · the high Tang' } },
      { year: 868, label: { zh: '868年 · 晚唐', en: '868 · the late Tang' } },
    ],
    at: [110, 34, 48],
    background: [
      {
        text: {
          zh: '唐朝的文化建立在统一和富足之上。国家安定、城市繁荣，读书人可以四处游历、交友唱和；中外交流和民族交融带来了新的乐舞、宗教和艺术风格，使唐朝文化既有中原传统，又兼收并蓄。',
          en: 'Tang culture rested on unity and wealth. With the country at peace and its cities thriving, scholars could travel widely and trade poems with friends; foreign exchange and the mixing of peoples brought new music, religions and artistic styles, so that Tang culture kept the heartland’s traditions while taking in much from outside.',
        },
      },
      {
        text: {
          zh: '[[keju|科举制]]在唐朝不断完善：唐太宗扩充国学，武则天开创殿试和武举，唐玄宗时以诗赋作为进士科的主要考试内容。会写诗成了读书人进入仕途的本领，这大大推动了诗歌的繁荣。',
          en: 'The Tang kept improving [[keju|the examinations]]: Taizong enlarged the state schools, Wu Zetian began the palace and military examinations, and under Xuanzong poetry and rhapsody became the chief subjects of the jinshi degree. Writing poems became the skill that opened an official career, and this greatly encouraged poetry.',
        },
      },
    ],
    course: [
      {
        year: 744,
        text: {
          zh: '唐朝是[[tang_poetry|诗歌的黄金时代]]。“诗仙”李白的诗想象奇特、气势豪放，744年他与杜甫[[l-tang-39|在洛阳相会]]。“诗圣”杜甫亲历战乱，[[l-tang-51|写下“三吏”“三别”]]，被称为“诗史”。白居易的诗通俗易懂，[[l-tang-62|《长恨歌》]]等名篇广为流传，他主张诗歌要反映现实。',
          en: 'The Tang was [[tang_poetry|the golden age of poetry]]. Li Bai, “the Immortal of Poetry”, wrote with wild imagination and bold spirit; in 744 he and Du Fu [[l-tang-39|met in Luoyang]]. Du Fu, “the Sage of Poetry”, lived through war and [[l-tang-51|wrote the “Three Officials” and “Three Partings”]], so that his poems are called “history in verse”. Bai Juyi wrote in plain language; [[l-tang-62|the Song of Everlasting Sorrow]] and other poems spread everywhere, and he held that poetry should reflect real life.',
        },
      },
      {
        text: {
          zh: '书法和绘画同样成就非凡。颜真卿的楷书端庄雄伟，他[[l-tang-49|写下的《祭侄文稿》]]被誉为行书名作；柳公权的字骨力挺拔，后人并称“颜筋柳骨”。吴道子被尊为“画圣”。[[l-tang-24|龙门石窟卢舍那大佛]]和敦煌莫高窟的壁画，代表了唐朝佛教艺术的高峰。',
          en: 'Calligraphy and painting were just as great. Yan Zhenqing’s regular script was dignified and powerful, and [[l-tang-49|his Draft Elegy for his Nephew]] is a masterpiece of running script; Liu Gongquan’s strokes were firm and upright, and the two are paired as “Yan’s sinew, Liu’s bone”. Wu Daozi was honoured as “the Sage of Painting”. [[l-tang-24|The great Vairocana Buddha at Longmen]] and the murals of the Mogao Caves at Dunhuang mark the summit of Tang Buddhist art.',
        },
      },
      {
        year: 868,
        text: {
          zh: '科技也有重要成就。僧一行主持[[l-tang-35|测量子午线的长度]]，这在世界上是首次。唐朝发明了雕版印刷术，敦煌发现的868年[[diamond_sutra|印制的《金刚经》]]，是世界上现存最早的标有确切日期的雕版印刷品。',
          en: 'Science advanced too. The monk Yixing led [[l-tang-35|a survey to measure the length of a meridian arc]], the first in the world. The Tang invented woodblock printing: the [[diamond_sutra|Diamond Sutra printed in 868]], found at Dunhuang, is the world’s oldest surviving printed work bearing an exact date.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '唐诗至今仍是中国人从小诵读的经典，颜体、柳体是后人学习书法的范本。雕版印刷让书籍可以大量复制，知识更容易传播，为后来宋朝毕昇发明活字印刷打下了基础。',
          en: 'Tang poems are still the classics every Chinese child learns, and the Yan and Liu styles remain models for students of calligraphy. Woodblock printing let books be copied in quantity and knowledge spread more easily, preparing the way for Bi Sheng’s movable type in the Song.',
        },
      },
      {
        text: {
          zh: '唐朝文化的繁荣，是国家强盛与开放包容共同的结果。它不仅属于唐朝，也通过遣唐使等传到东亚各国，成为东亚文明共同的财富。',
          en: 'The flowering of Tang culture came from strength and openness together. It belonged not only to the Tang: carried abroad by Japanese embassies and others, it became a shared treasure of East Asian civilisation.',
        },
      },
    ],
    events: ['keju', 'tang_poetry', 'l-tang-39', 'l-tang-51', 'l-tang-62', 'l-tang-49', 'l-tang-24', 'l-tang-35', 'diamond_sutra'],
    people: [
      { name: { zh: '李白', en: 'Li Bai' }, role: { zh: '“诗仙”，浪漫主义诗人', en: '“Immortal of Poetry”, the romantic poet' }, person: 'libai' },
      { name: { zh: '杜甫', en: 'Du Fu' }, role: { zh: '“诗圣”，诗作被称为“诗史”', en: '“Sage of Poetry”, whose poems are “history in verse”' }, person: 'dufu' },
      { name: { zh: '白居易', en: 'Bai Juyi' }, role: { zh: '诗人，诗歌通俗易懂、关注民生', en: 'Poet of plain language and concern for the people' }, person: 'baijuyi' },
      { name: { zh: '颜真卿', en: 'Yan Zhenqing' }, role: { zh: '书法家，创“颜体”', en: 'Calligrapher who created the Yan style' }, person: 'yanzhenqing' },
      { name: { zh: '柳公权', en: 'Liu Gongquan' }, role: { zh: '书法家，与颜真卿并称“颜筋柳骨”', en: 'Calligrapher, paired with Yan Zhenqing as “Yan’s sinew, Liu’s bone”' }, person: 'liugongquan' },
      { name: { zh: '僧一行', en: 'Yixing' }, role: { zh: '天文学家，主持测量子午线', en: 'Astronomer-monk who led the meridian survey' }, person: 'yixing' },
    ],
    terms: [
      { term: { zh: '进士科', en: 'Jinshi degree' }, def: { zh: '科举中最重要的科目，唐玄宗时以诗赋为主要考试内容。', en: 'The most prized examination degree; under Xuanzong it tested mainly poetry and rhapsody.' } },
      { term: { zh: '雕版印刷', en: 'Woodblock printing' }, def: { zh: '把文字反刻在整块木板上，刷墨后印到纸上的技术。', en: 'Carving a whole page in reverse on a wooden block, inking it and pressing paper on it.' } },
      { term: { zh: '诗史', en: '“History in verse”' }, def: { zh: '对杜甫诗歌的称誉，指他的诗真实记录了时代的变化。', en: 'Praise for Du Fu’s poems, which faithfully recorded the changes of his age.' } },
    ],
    sources: [
      {
        quote: { zh: '李杜文章在，光焰万丈长。', en: 'The writings of Li and Du endure; their flames reach ten thousand zhang high.' },
        cite: { zh: '韩愈《调张籍》（唐）', en: 'Han Yu, Teasing Zhang Ji (Tang)' },
        gloss: { zh: '唐朝人自己就已认识到，李白和杜甫的诗歌光芒万丈，是诗坛的最高峰。', en: 'Even in the Tang people saw that Li Bai and Du Fu blazed above all other poets.' },
      },
      {
        quote: { zh: '文章合为时而著，歌诗合为事而作。', en: 'Prose should be written for its times; poems should be made for real events.' },
        cite: { zh: '白居易《与元九书》（唐）', en: 'Bai Juyi, Letter to Yuan Zhen (Tang)' },
        gloss: { zh: '白居易主张诗文要反映现实、关心社会，这正是他写作的原则。', en: 'Bai Juyi’s rule for writing: poetry and prose should reflect real life and care about society.' },
      },
    ],
    causes: ['tang-kaiyuan'],
    leads: [],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['culture'],
    checks: [
      {
        q: { zh: '唐玄宗时进士科以诗赋为主要考试内容，这对唐诗的影响是？', en: 'Under Xuanzong the jinshi examination tested mainly poetry. How did this affect Tang poetry?' },
        options: [
          { zh: '束缚了诗人的创作，限制了诗歌发展', en: 'It fettered poets’ creativity and held poetry back' },
          { zh: '促使读书人钻研诗歌，推动诗歌繁荣', en: 'It drove scholars to master poetry, so it flourished' },
          { zh: '使诗歌只在宫廷流传', en: 'It kept poetry inside the palace' },
          { zh: '与诗歌的繁荣无关', en: 'It had nothing to do with poetry’s flowering' },
        ],
        answer: 1,
        why: { zh: '会写诗是做官的本领，读书人自然重视诗歌，这是唐诗繁荣的原因之一。', en: 'Poetry was the skill that won office, so scholars took it seriously — one reason Tang poetry flourished.' },
      },
      {
        q: { zh: '杜甫的诗被称为“诗史”，主要是因为？', en: 'Why are Du Fu’s poems called “history in verse”?' },
        options: [
          { zh: '他的诗专门歌颂前代的帝王将相和英雄人物', en: 'His poems sang only of past emperors, generals and heroes' },
          { zh: '他担任过史官', en: 'He served as an official historian' },
          { zh: '他的诗真实记录了唐朝由盛转衰的社会', en: 'His poems truly record society as the Tang declined' },
          { zh: '他的诗都按年代排列', en: 'His poems are arranged by date' },
        ],
        answer: 2,
        why: { zh: '杜甫亲历安史之乱，“三吏”“三别”等诗真实记录了百姓的苦难和时代的变化。', en: 'Du Fu lived through the An Lushan rebellion; poems like the “Three Officials” record the people’s suffering and the changing times.' },
      },
      {
        q: { zh: '敦煌发现的868年《金刚经》在世界史上的意义是？', en: 'What is the world significance of the 868 Diamond Sutra found at Dunhuang?' },
        options: [
          { zh: '最早的手抄佛经', en: 'The earliest hand-copied sutra' },
          { zh: '现存最早的有确切日期的雕版印刷品', en: 'The oldest surviving dated printed work' },
          { zh: '最早的活字印刷品', en: 'The earliest work printed with movable type' },
          { zh: '玄奘从天竺带回的梵文佛经原本', en: 'The Sanskrit original Xuanzang brought from India' },
        ],
        answer: 1,
        why: { zh: '它证明唐朝已经掌握成熟的雕版印刷术；活字印刷是宋朝毕昇发明的。', en: 'It proves the Tang had mature woodblock printing; movable type came later, from Bi Sheng in the Song.' },
      },
    ],
  },
  {
    id: 'anshi',
    era: 'tang',
    title: { zh: '安史之乱与唐朝衰亡', en: 'The An Lushan rebellion and the fall of the Tang' },
    span: [755, 907],
    question: {
      zh: '盛极一时的唐朝，为什么会在一场叛乱之后由盛转衰，最终走向灭亡？',
      en: 'Why did the glorious Tang turn from strength to decline after a single rebellion, and finally fall?',
    },
    answer: {
      zh: '唐玄宗后期政治腐败，边境节度使集军政财权于一身，形成外重内轻的局面，安禄山因此能够起兵叛乱。安史之乱破坏了北方经济，也削弱了中央的权威，此后藩镇割据、宦官专权，百姓负担越来越重。黄巢起义沉重打击了唐朝统治，最终朱温灭唐。',
      en: 'In Xuanzong’s later years government decayed, and frontier military governors held army, administration and revenue together, so the provinces outweighed the centre; that is how An Lushan could rebel. The rebellion ruined the northern economy and weakened the court, after which regional governors ruled as they pleased, eunuchs controlled the court and the people’s burdens kept growing. Huang Chao’s rising dealt Tang rule a heavy blow, and finally Zhu Wen ended the dynasty.',
    },
    maps: [
      { year: 755, label: { zh: '755年 · 安史之乱爆发', en: '755 · the rebellion breaks out' } },
      { year: 820, label: { zh: '820年 · 藩镇割据', en: '820 · the regional governors' } },
      { year: 907, label: { zh: '907年 · 唐朝灭亡', en: '907 · the end of the Tang' } },
    ],
    at: [112, 35, 46],
    background: [
      {
        year: 750,
        text: {
          zh: '唐玄宗后期，自认为天下太平，宠爱[[l-tang-40|杨贵妃]]，先后任用李林甫、杨国忠掌权，朝政日益腐败。为了防守边疆，唐朝在边境设立节度使，让他们掌握一地的军队、行政和财政大权。',
          en: 'In his later years Xuanzong believed the realm was at peace. He doted on [[l-tang-40|Consort Yang]] and left power first to Li Linfu and then to Yang Guozhong, and government grew ever more corrupt. To guard the frontiers the Tang had set up military governors there, giving them command of a region’s army, administration and finances.',
        },
      },
      {
        text: {
          zh: '节度使的兵力越来越强，中央的兵力却相对空虚，形成“外重内轻”的局面。胡人将领安禄山深得玄宗信任，一人兼任平卢、范阳、河东三镇节度使，手握重兵，野心不断膨胀。',
          en: 'The governors’ armies grew ever larger while the forces at the centre stood thin by comparison: the provinces outweighed the court. An Lushan, a frontier general of foreign descent who had won Xuanzong’s trust, became governor of the three commands of Pinglu, Fanyang and Hedong at once, with great armies at his call and swelling ambitions.',
        },
      },
    ],
    course: [
      {
        year: 755,
        text: {
          zh: '755年，安禄山与史思明在范阳起兵，[[anshi|安史之乱]]爆发。叛军很快攻占洛阳，次年[[l-tang-47|潼关失守]]，唐玄宗逃往四川，途中发生[[m-tang-756|马嵬驿兵变]]，杨国忠和杨贵妃被杀，太子在灵武即位。郭子仪等[[m-tang-757|借回纥兵收复两京]]，763年[[m-tang-763|叛乱终于平定]]。',
          en: 'In 755 An Lushan and Shi Siming rose at Fanyang and [[anshi|the An Lushan rebellion]] began. The rebels soon took Luoyang; the next year [[l-tang-47|Tong Pass fell]] and Xuanzong fled towards Sichuan. On the way came [[m-tang-756|the mutiny at Mawei]], where Yang Guozhong and Consort Yang were killed, and the crown prince took the throne at Lingwu. Guo Ziyi and others [[m-tang-757|retook both capitals with Uyghur help]], and in 763 [[m-tang-763|the rebellion was finally crushed]].',
        },
      },
      {
        year: 820,
        text: {
          zh: '叛乱平定后，许多节度使仍然自己掌握军队和赋税，甚至父子相传，不听朝廷号令，这就是藩镇割据。朝廷内部，宦官掌握禁军，[[m-tang-835|甘露之变]]后皇帝也受制于宦官；官员又分成朋党互相争斗，政治越来越腐败。',
          en: 'After the rebellion many governors still kept their own armies and taxes, even passing them from father to son and ignoring the court’s orders: this was the age of the regional warlords. At court, eunuchs commanded the palace armies, and after [[m-tang-835|the Sweet Dew incident]] even the emperor was in their hands; officials split into factions fighting one another, and government grew ever more rotten.',
        },
      },
      {
        year: 880,
        text: {
          zh: '赋税越来越重，又连年灾荒，875年王仙芝、[[huangchao|黄巢起义]]爆发。起义军转战南北，880年[[m-tang-880|攻入长安]]。黄巢部将[[l-tang-78|朱温投降唐朝]]，[[m-tang-884|起义最终失败]]，但唐朝的统治已被沉重打击。907年，朱温[[tang_fall|废唐称帝]]，唐朝灭亡。',
          en: 'Taxes grew heavier and famine struck year after year, and in 875 the rising of Wang Xianzhi and [[huangchao|Huang Chao]] broke out. The rebels fought their way across the country and in 880 [[m-tang-880|entered Chang’an]]. Huang Chao’s general [[l-tang-78|Zhu Wen went over to the Tang]] and [[m-tang-884|the rising was finally defeated]], but Tang rule had been dealt a heavy blow. In 907 Zhu Wen [[tang_fall|deposed the Tang and took the throne himself]], and the Tang was over.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '安史之乱前后持续八年，是唐朝由盛转衰的转折点。黄河流域遭到严重破坏，人口锐减，大批北方百姓迁往南方，江南经济进一步发展，经济重心开始南移。中央权力衰落，地方割据成为唐朝后期难以治愈的病根。',
          en: 'The rebellion lasted eight years and was the turning point from Tang glory to decline. The Yellow River lands were devastated and the population fell sharply; many northerners moved south, the southern economy grew further, and the country’s economic centre began to shift south. Central power faded, and regional separatism became the late Tang’s incurable sickness.',
        },
      },
      {
        text: {
          zh: '唐朝灭亡了，但造成分裂的藩镇势力还在。手握兵权的将领们接下来会把中国带向怎样的局面？',
          en: 'The Tang was gone, but the regional powers that had split it remained. Where would the generals who held the armies take China next?',
        },
      },
    ],
    events: ['l-tang-40', 'anshi', 'l-tang-47', 'm-tang-756', 'm-tang-757', 'm-tang-763', 'm-tang-835', 'huangchao', 'm-tang-880', 'l-tang-78', 'm-tang-884', 'tang_fall'],
    people: [
      { name: { zh: '唐玄宗', en: 'Emperor Xuanzong' }, role: { zh: '后期怠于政事，安史之乱中出逃', en: 'Neglected government in later years; fled the rebels' }, person: 'tangxuanzong' },
      { name: { zh: '安禄山', en: 'An Lushan' }, role: { zh: '身兼三镇节度使，发动叛乱', en: 'Governor of three commands who launched the rebellion' }, person: 'anlushan' },
      { name: { zh: '郭子仪', en: 'Guo Ziyi' }, role: { zh: '平定安史之乱的名将', en: 'General who put down the rebellion' }, person: 'guoziyi' },
      { name: { zh: '黄巢', en: 'Huang Chao' }, role: { zh: '唐末农民起义领袖', en: 'Leader of the great late-Tang rising' }, person: 'huangchao' },
      { name: { zh: '朱温', en: 'Zhu Wen' }, role: { zh: '降唐后掌握大权，灭唐建立后梁', en: 'Joined the Tang, seized power and founded the Later Liang' }, person: 'zhuwen' },
    ],
    terms: [
      { term: { zh: '节度使', en: 'Military governor (jiedushi)' }, def: { zh: '唐朝设在边境、掌握一地军政财权的长官。', en: 'A Tang frontier commander holding a region’s military, civil and financial power.' } },
      { term: { zh: '藩镇割据', en: 'Regional separatism' }, def: { zh: '安史之乱后节度使拥兵自重、不听中央号令的局面。', en: 'After the rebellion, governors kept their own armies and ignored the court.' } },
      { term: { zh: '宦官专权', en: 'Eunuch domination' }, def: { zh: '宦官掌握军政大权，甚至控制皇帝的废立。', en: 'Eunuchs controlling the government and army, even choosing and deposing emperors.' } },
    ],
    sources: [
      {
        quote: { zh: '国破山河在，城春草木深。感时花溅泪，恨别鸟惊心。', en: 'The realm is broken, yet hills and rivers remain; spring in the city, grass and trees grow deep. Grieving the times, flowers draw my tears; hating partings, birds startle my heart.' },
        cite: { zh: '杜甫《春望》（757年）', en: 'Du Fu, Spring View (757)' },
        gloss: { zh: '杜甫被困在叛军占领的长安，写下都城的荒凉和自己的悲痛，可见安史之乱的破坏之大。', en: 'Trapped in rebel-held Chang’an, Du Fu describes the ruined capital and his grief — a measure of the rebellion’s destruction.' },
      },
      {
        quote: { zh: '内库烧为锦绣灰，天街踏尽公卿骨。', en: 'The palace treasuries burned to ashes of brocade; on the heavenly avenues they trod over the bones of lords and ministers.' },
        cite: { zh: '韦庄《秦妇吟》（唐末）', en: 'Wei Zhuang, Lament of the Lady of Qin (late Tang)' },
        gloss: { zh: '诗人描写黄巢起义军攻入长安后的景象：唐朝的都城和统治集团遭到毁灭性的打击。', en: 'The poet pictures Chang’an after Huang Chao’s army entered it: the Tang capital and ruling class were struck a devastating blow.' },
      },
    ],
    causes: ['tang-kaiyuan'],
    leads: ['wudai'],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['change'],
    checks: [
      {
        q: { zh: '安禄山能够发动叛乱，最主要的制度原因是？', en: 'What was the main institutional reason An Lushan was able to rebel?' },
        options: [
          { zh: '科举制不完善，胡人将领无法做官', en: 'Flawed examinations kept non-Han generals out of office' },
          { zh: '节度使集军政财权，外重内轻', en: 'Governors held troops, rule and revenue, outweighing the centre' },
          { zh: '唐朝没有军队', en: 'The Tang had no army' },
          { zh: '三省六部制被废除', en: 'The three departments and six ministries had been abolished' },
        ],
        answer: 1,
        why: { zh: '节度使一人掌握一地大权，中央兵力相对空虚，安禄山身兼三镇，才有能力起兵。', en: 'Each governor held all power in his region while the centre was thin; holding three commands gave An Lushan the means to rebel.' },
      },
      {
        q: { zh: '安史之乱被称为唐朝由盛转衰的转折点，因为它？', en: 'The rebellion is called the turning point of the Tang because it…' },
        options: [
          { zh: '使唐朝立即灭亡', en: 'ended the Tang at once' },
          { zh: '破坏了北方经济，此后藩镇割据', en: 'wrecked the northern economy and led to separatism' },
          { zh: '使唐朝放弃长安，迁都江南', en: 'made the Tang abandon Chang’an for the south' },
          { zh: '使回纥借平叛之机长期统治了中原', en: 'let the Uyghurs use the war to rule the heartland for good' },
        ],
        answer: 1,
        why: { zh: '唐朝在乱后又存在了一百多年，但北方残破、中央衰弱、藩镇割据，再也没有恢复盛世。', en: 'The Tang lasted another century and more, but with the north ruined, the centre weak and the governors independent it never regained its glory.' },
      },
      {
        q: { zh: '下列事件按时间先后排列正确的是？', en: 'Which order of events is correct?' },
        options: [
          { zh: '黄巢起义 → 安史之乱 → 朱温灭唐', en: 'Huang Chao’s rising → the An Lushan rebellion → Zhu Wen ends the Tang' },
          { zh: '安史之乱 → 黄巢起义 → 朱温灭唐', en: 'The An Lushan rebellion → Huang Chao’s rising → Zhu Wen ends the Tang' },
          { zh: '安史之乱 → 朱温灭唐 → 黄巢起义', en: 'The An Lushan rebellion → Zhu Wen ends the Tang → Huang Chao’s rising' },
          { zh: '朱温灭唐 → 安史之乱 → 黄巢起义', en: 'Zhu Wen ends the Tang → the An Lushan rebellion → Huang Chao’s rising' },
        ],
        answer: 1,
        why: { zh: '安史之乱在755年，黄巢起义在875年，朱温灭唐在907年；朱温原是黄巢的部将。', en: 'The rebellion was 755, Huang Chao’s rising 875, the end of the Tang 907 — Zhu Wen had once been Huang Chao’s general.' },
      },
    ],
  },
  {
    id: 'wudai',
    era: 'wudai',
    title: { zh: '五代十国', en: 'The Five Dynasties and Ten Kingdoms' },
    span: [907, 960],
    question: {
      zh: '唐朝灭亡后中国又陷入分裂。为什么北方战乱不断、政权频繁更替，南方却相对安定？这段分裂留下了什么？',
      en: 'After the Tang fell China split apart again. Why was the north torn by war and changing regimes while the south stayed comparatively calm, and what did this division leave behind?',
    },
    answer: {
      zh: '五代各朝都是由手握重兵的将领建立的，兵强马壮者就能当皇帝，所以北方政变和战争不断，契丹还趁机南下并得到燕云十六州。南方各国大多保境安民、发展生产，江南经济继续上升。后周开始走向统一，最终由北宋完成。',
      en: 'Each of the Five Dynasties was founded by a general with a strong army — whoever had the most soldiers could be emperor — so the north saw coup after coup and war after war, and the Khitan took the chance to move south and gain the Sixteen Prefectures. Most southern states guarded their borders and promoted production, and the southern economy kept rising. The Later Zhou began the road back to unity, which the Northern Song completed.',
    },
    maps: [
      { year: 923, label: { zh: '923年 · 五代十国并立', en: '923 · Five Dynasties and Ten Kingdoms' } },
      { year: 937, label: { zh: '937年 · 燕云十六州已归契丹', en: '937 · the Sixteen Prefectures now Khitan' } },
      { year: 959, label: { zh: '959年 · 后周北伐', en: '959 · the Later Zhou marches north' } },
    ],
    at: [114, 34, 50],
    background: [
      {
        year: 907,
        text: {
          zh: '907年，[[tang_fall|朱温灭唐]]，建立后梁，定都开封。唐朝后期的藩镇并没有因此消失：北方的节度使继续争夺中原，南方和西南的割据势力纷纷自立，如[[m-wudai-909|王审知被封为闽王]]，中国又一次陷入分裂。',
          en: 'In 907 [[tang_fall|Zhu Wen ended the Tang]] and founded the Later Liang, with its capital at Kaifeng. The regional powers of the late Tang did not disappear: northern governors kept fighting over the heartland, while warlords in the south and south-west set themselves up as rulers — [[m-wudai-909|Wang Shenzhi was made Prince of Min]], for one — and China was divided once again.',
        },
      },
      {
        text: {
          zh: '就在中原混战的时候，北方的契丹强大起来。916年，耶律阿保机[[liao_found|建立契丹国]]，后来改称辽。契丹骑兵强悍，成为影响中原政局的一支重要力量。',
          en: 'While the heartland fought itself, the Khitan to the north grew strong. In 916 Abaoji of the Yelü clan [[liao_found|founded the Khitan state]], later called Liao. Its hard-riding cavalry became a force that shaped the politics of the heartland.',
        },
      },
    ],
    course: [
      {
        year: 923,
        text: {
          zh: '北方先后经历后梁、后唐、后晋、后汉、后周五个朝代，合计只有五十多年。[[m-wudai-923|李存勖建后唐、灭后梁]]，三年后就[[l-wudai-6|死于兵变]]。皇帝由武将拥立，也由武将推翻，政局动荡，百姓饱受战乱之苦。',
          en: 'The north passed through five dynasties — Later Liang, Later Tang, Later Jin, Later Han and Later Zhou — in little more than fifty years. [[m-wudai-923|Li Cunxu founded the Later Tang and destroyed the Later Liang]], only to [[l-wudai-6|die in a mutiny]] three years later. Emperors were made by generals and unmade by them; politics was unstable and the people suffered endless war.',
        },
      },
      {
        year: 937,
        text: {
          zh: '936年，河东节度使石敬瑭为了当皇帝，向契丹称臣借兵，灭后唐建立后晋，把[[yanyun_sixteen|燕云十六州割让给契丹]]。中原从此失去了北方的天然屏障，契丹骑兵可以长驱南下，947年契丹[[m-wudai-947|攻入开封灭后晋]]。',
          en: 'In 936 Shi Jingtang, governor of Hedong, declared himself the Khitan ruler’s vassal to borrow troops, destroyed the Later Tang and founded the Later Jin, and [[yanyun_sixteen|handed the Sixteen Prefectures of Yan and Yun to the Khitan]]. The heartland lost its natural northern barrier: Khitan cavalry could ride south at will, and in 947 they [[m-wudai-947|took Kaifeng and destroyed the Later Jin]].',
        },
      },
      {
        text: {
          zh: '南方则先后出现吴、南唐、吴越、闽、楚、南汉、前蜀、后蜀等国，加上北方的北汉，合称“十国”，这一时期因此史称“五代十国”。南方战争较少，统治者大多重视生产，吴越王钱镠[[l-wudai-2|修筑捍海石塘]]，[[m-wudai-937|南唐]]和后蜀经济文化都很发达。',
          en: 'In the south arose Wu, Southern Tang, Wuyue, Min, Chu, Southern Han, Former Shu, Later Shu and others; with the Northern Han in the north they are called the “Ten Kingdoms”, which is why the age is known as the Five Dynasties and Ten Kingdoms. The south saw less war and most of its rulers cared for production: King Qian Liu of Wuyue [[l-wudai-2|built stone sea walls against the tides]], and [[m-wudai-937|the Southern Tang]] and Later Shu had flourishing economies and culture.',
        },
      },
    ],
    impact: [
      {
        year: 959,
        text: {
          zh: '五代后期，后周世宗柴荣整顿军队、发展生产，[[m-wudai-958|夺取南唐江北之地]]，又[[m-wudai-959|北伐契丹收复三关]]，为统一打下了基础。南方的相对安定使江南经济继续发展，经济重心南移的趋势更加明显。',
          en: 'Late in the period Emperor Shizong of the Later Zhou, Chai Rong, reorganised the army and promoted production; he [[m-wudai-958|took the Southern Tang’s lands north of the Yangtze]] and [[m-wudai-959|marched against the Khitan and recovered three passes]], laying the ground for reunification. Meanwhile the south’s relative peace let its economy keep growing, and the shift of the economic centre southward became clearer still.',
        },
      },
      {
        year: 960,
        text: {
          zh: '960年，后周大将赵匡胤发动兵变，[[song_found|建立宋朝]]。他自己也是靠武将拥立当上皇帝的。怎样才能不让五代武将夺权的故事再次上演，成了宋朝首先要解决的问题。',
          en: 'In 960 the Later Zhou general Zhao Kuangyin led a mutiny and [[song_found|founded the Song]]. He too had been put on the throne by soldiers. How to stop the Five Dynasties’ story of generals seizing power from happening again was the first problem the Song had to solve.',
        },
      },
    ],
    events: ['tang_fall', 'm-wudai-909', 'liao_found', 'm-wudai-923', 'l-wudai-6', 'yanyun_sixteen', 'm-wudai-947', 'l-wudai-2', 'm-wudai-937', 'm-wudai-958', 'm-wudai-959', 'song_found'],
    people: [
      { name: { zh: '朱温', en: 'Zhu Wen' }, role: { zh: '灭唐建立后梁', en: 'Ended the Tang and founded the Later Liang' }, person: 'zhuwen' },
      { name: { zh: '耶律阿保机', en: 'Yelü Abaoji' }, role: { zh: '契丹国（辽）的建立者', en: 'Founder of the Khitan state (Liao)' }, person: 'abaoji' },
      { name: { zh: '石敬瑭', en: 'Shi Jingtang' }, role: { zh: '后晋建立者，割让燕云十六州', en: 'Founder of the Later Jin, who ceded the Sixteen Prefectures' }, person: 'shijingtang' },
      { name: { zh: '柴荣', en: 'Chai Rong' }, role: { zh: '后周世宗，为统一奠定基础', en: 'Emperor Shizong of the Later Zhou, who prepared reunification' }, person: 'chairong' },
      { name: { zh: '赵匡胤', en: 'Zhao Kuangyin' }, role: { zh: '后周大将，建立北宋', en: 'Later Zhou general who founded the Northern Song' }, person: 'zhaokuangyin' },
    ],
    terms: [
      { term: { zh: '五代十国', en: 'Five Dynasties and Ten Kingdoms' }, def: { zh: '907年至960年间，北方相继出现五个朝代，南方等地先后出现十个割据政权的分裂时期。', en: 'The divided period of 907–960, when five dynasties followed one another in the north and ten regional states rose elsewhere.' } },
      { term: { zh: '燕云十六州', en: 'Sixteen Prefectures of Yan and Yun' }, def: { zh: '以幽州（今北京）、云州（今大同）为中心的北方地区，936年被石敬瑭割让给契丹。', en: 'Northern lands centred on Youzhou (Beijing) and Yunzhou (Datong), ceded to the Khitan by Shi Jingtang in 936.' } },
    ],
    sources: [
      {
        quote: { zh: '忧劳可以兴国，逸豫可以亡身，自然之理也。', en: 'Care and toil can raise a state; ease and pleasure can destroy oneself — that is the way of things.' },
        cite: { zh: '欧阳修《新五代史·伶官传序》（北宋）', en: 'Ouyang Xiu, New History of the Five Dynasties, preface to the biographies of the actors (Northern Song)' },
        gloss: { zh: '欧阳修总结后唐庄宗李存勖的兴亡：他艰苦作战灭了后梁，却因沉溺享乐很快死于兵变。', en: 'Ouyang Xiu’s lesson from Li Cunxu, who fought hard to destroy the Later Liang but, sunk in pleasure, soon died in a mutiny.' },
      },
    ],
    causes: ['anshi'],
    leads: ['song-founding'],
    textbook: [{ book: 'g7b', unit: 1 }, { book: 'hs1', unit: 2 }],
    themes: ['change', 'frontier'],
    checks: [
      {
        q: { zh: '五代时期北方政权更替频繁的主要原因是？', en: 'Why did regimes change so often in the north during the Five Dynasties?' },
        options: [
          { zh: '科举制被废除', en: 'The examinations had been abolished' },
          { zh: '武将拥兵自重，常以兵变夺取皇位', en: 'Generals with private armies often seized the throne by mutiny' },
          { zh: '南方各国不断北伐，攻占中原都城', en: 'The southern states kept marching north and taking the capital' },
          { zh: '大运河被破坏', en: 'The Grand Canal had been destroyed' },
        ],
        answer: 1,
        why: { zh: '五代延续了唐末藩镇割据的局面，皇帝由武将拥立也被武将推翻，这正是宋朝要解决的问题。', en: 'The Five Dynasties carried on late-Tang warlordism: generals made and unmade emperors — the very problem the Song set out to solve.' },
      },
      {
        q: { zh: '石敬瑭割让燕云十六州，带来的严重后果是？', en: 'What serious consequence followed Shi Jingtang’s cession of the Sixteen Prefectures?' },
        options: [
          { zh: '契丹得到土地后满足，从此不再南下', en: 'Satisfied with their new land, the Khitan stopped raiding the south' },
          { zh: '中原失去北方屏障，契丹可长驱南下', en: 'The heartland lost its northern shield against Khitan cavalry' },
          { zh: '南方各国被统一', en: 'The southern states were united' },
          { zh: '后晋得到契丹支持，国力大增', en: 'Backed by the Khitan, the Later Jin grew much stronger' },
        ],
        answer: 1,
        why: { zh: '燕云地区有长城和山地险要，失去它，中原无险可守；947年契丹就攻入了开封。', en: 'The region held the Great Wall and mountain passes; without it the heartland had no defensible line, and in 947 the Khitan took Kaifeng.' },
      },
      {
        q: { zh: '五代十国时期南方相对安定，这对中国经济的影响是？', en: 'The south was comparatively calm in this period. How did that affect China’s economy?' },
        options: [
          { zh: '经济重心南移的趋势更加明显', en: 'The economic centre’s shift south became clearer' },
          { zh: '南方经济全面衰退', en: 'The southern economy collapsed' },
          { zh: '北方经济恢复并重新超过南方', en: 'The northern economy recovered and overtook the south' },
          { zh: '对经济没有影响', en: 'It had no effect' },
        ],
        answer: 0,
        why: { zh: '北方战乱、南方安定，南方各国又重视生产，江南经济继续发展，延续了安史之乱以来重心南移的趋势。', en: 'With war in the north and peace and attention to production in the south, the southern economy kept growing, continuing the shift begun after the An Lushan rebellion.' },
      },
    ],
  },
];
