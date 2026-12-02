import type { Episode } from '../types.ts';

/** 秦的统治 → 秦的速亡与楚汉之争 → 汉初休养生息 (docs/design/episodes.md). */
export const QINHAN_A: Episode[] = [
  {
    id: 'qin-rule',
    era: 'qin',
    title: { zh: '秦的统治：皇帝、郡县与统一制度', en: 'Qin rule: emperor, commanderies and common standards' },
    span: [-221, -210],
    question: {
      zh: '秦用什么办法治理这片刚刚统一的广大土地？这些制度为什么能被后世沿用，又埋下了什么隐患？',
      en: 'How did Qin govern the vast land it had just united? Why did later dynasties keep its institutions, and what dangers did its rule store up?',
    },
    answer: {
      zh: '秦创立皇帝制度，在中央设三公、在地方推行郡县制，把权力集中到朝廷；又统一文字、货币和度量衡，开拓南北边疆。这套中央集权制度被后世沿用两千多年，但秦役使民力过度、刑罚严酷，也为自己的迅速灭亡埋下了伏笔。',
      en: 'Qin created the office of emperor, set up three senior ministers at court and commanderies and counties across the land, gathering power to the centre; it standardised script, coinage and measures and pushed out its northern and southern frontiers. Later dynasties kept this centralised system for more than two thousand years, but Qin worked its people too hard and punished them too harshly, preparing its own swift fall.',
    },
    maps: [
      { year: -221, label: { zh: '前221年 · 秦一统', en: '221 BCE · Qin unites' } },
      { year: -214, label: { zh: '前214年 · 北逐匈奴、南定岭南', en: '214 BCE · Xiongnu driven north, Lingnan taken' } },
    ],
    at: [111.5, 32.5, 50],
    background: [
      {
        year: -221,
        text: {
          zh: '[[qin_unify|秦统一六国]]后，面对的是一片从未统一过的土地：各地文字写法不同，货币形状各异，长度、容量和重量的单位也不一样，六国旧贵族还怀念故国。如果不能把这些地方真正连成一体，统一很可能只是暂时的。',
          en: 'When [[qin_unify|Qin united the six states]] it faced a land that had never been one: each region wrote its characters differently, used coins of different shapes and measured length, volume and weight in its own units, and the old nobles of the six states still missed their kingdoms. Unless these places were truly bound together, unity might not last.',
        },
      },
      {
        text: {
          zh: '周朝把土地分封给诸侯，几百年后诸侯强大起来，互相攻伐，周天子也管不住。秦却从商鞅变法起就普遍设县，由国君直接派官治理。统一以后，秦要决定：是像周那样分封，还是把县制推广到全国？',
          en: 'Zhou had handed out land to lords; centuries later the lords grew strong, fought one another, and the Zhou king could not stop them. Qin, since Shang Yang’s reforms, had set up counties run by officials the ruler sent himself. Now Qin had to choose: hand out fiefs as Zhou had done, or spread the county system across the whole realm?',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '嬴政认为自己的功业超过古代的“三皇五帝”，自称始皇帝。皇帝独揽大权，中央设丞相、太尉、御史大夫，合称“三公”，分管政务、军事和监察。丞相王绾建议分封皇子，廷尉李斯反对，秦始皇采纳李斯的意见，把全国分为三十六郡，郡下设县，郡县长官都由皇帝任免。',
          en: 'Ying Zheng held that his deeds surpassed those of the legendary Three Sovereigns and Five Emperors and took the title First Emperor. The emperor held all power; at court a chancellor, a grand commandant and an imperial counsellor, the “three senior ministers”, ran government, the army and inspection. When Chancellor Wang Wan proposed making the princes kings, the Commandant of Justice Li Si objected, and the emperor sided with Li Si: the realm was divided into thirty-six commanderies, each with counties under it, all their officials appointed and removed by the emperor.',
        },
      },
      {
        text: {
          zh: '为了让各地连成一体，秦以小篆为标准统一文字，以圆形方孔的半两钱统一货币，并统一度量衡。秦还修筑通往各地的驰道，[[l-qin-8|修建直通北方的直道]]，让政令和军队能迅速到达。秦始皇多次出巡，[[l-qin-3|登泰山刻石]]，宣扬统一的功业。',
          en: 'To bind the regions together Qin made small seal script the standard writing, made the round coin with a square hole (the banliang) the one currency, and standardised weights and measures. It built imperial highways to every region and [[l-qin-8|a Straight Road running due north]], so that orders and armies could travel fast. The emperor toured his realm and [[l-qin-3|set up inscribed stones on Mount Tai]] proclaiming his achievement.',
        },
      },
      {
        year: -214,
        text: {
          zh: '秦还向南北开拓。北方，蒙恬率军击退匈奴，夺取河套地区，并把秦、赵、燕旧长城连接起来，[[qin_wall|修筑万里长城]]。南方，秦开凿[[lingqu|灵渠]]，沟通湘江和漓江，为前线运送兵员粮草，随后[[m-qin--214|平定岭南]]，设置桂林、南海、象郡。',
          en: 'Qin also pushed outwards. In the north Meng Tian drove back the Xiongnu, took the Ordos loop of the Yellow River, and joined the old walls of Qin, Zhao and Yan into [[qin_wall|the Great Wall]]. In the south Qin dug the [[lingqu|Lingqu Canal]] between the Xiang and Li rivers to carry troops and grain to the front, then [[m-qin--214|conquered Lingnan]] and set up the commanderies of Guilin, Nanhai and Xiang.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '皇帝制度和郡县制把权力集中在中央，被以后的王朝沿用了两千多年；统一的文字让各地的人能读懂同样的文书，促进了经济和文化交流。秦确立的疆域和制度，奠定了统一多民族国家的基础。',
          en: 'The office of emperor and the system of commanderies and counties gathered power at the centre, and later dynasties kept them for more than two thousand years; a common script let people everywhere read the same documents, easing trade and cultural exchange. The territory and institutions Qin established laid the foundation of a unified multi-ethnic state.',
        },
      },
      {
        year: -210,
        text: {
          zh: '但修长城、开驰道、建宫殿和[[terracotta|骊山陵墓]]，都要征发大量民夫；法律严苛，赋役沉重。为了压制不同意见，秦[[l-qin-6|焚烧《诗》《书》和百家著作]]，又[[l-qin-7|在咸阳坑杀方士儒生]]。百姓的怨恨越积越深。这个看似强大的王朝，为什么转眼就崩塌了？',
          en: 'But the walls, the highways, the palaces and the [[terracotta|tomb at Mount Li]] all took vast numbers of conscripted labourers; the laws were harsh and taxes and service heavy. To silence dissent Qin [[l-qin-6|burned the Odes, the Documents and the books of the hundred schools]] and [[l-qin-7|buried scholars and diviners alive at Xianyang]]. Resentment ran ever deeper. Why did so mighty a dynasty collapse almost at once?',
        },
      },
    ],
    events: ['qin_unify', 'l-qin-8', 'l-qin-3', 'qin_wall', 'lingqu', 'm-qin--214', 'terracotta', 'l-qin-6', 'l-qin-7'],
    people: [
      { name: { zh: '秦始皇', en: 'The First Emperor' }, role: { zh: '中国第一个皇帝，创立皇帝制度和郡县制', en: 'China’s first emperor, creator of the imperial office and the commandery system' }, person: 'qinshihuang' },
      { name: { zh: '李斯', en: 'Li Si' }, role: { zh: '主张郡县制、统一文字，后任丞相', en: 'Argued for commanderies and a common script; later chancellor' }, person: 'lisi' },
      { name: { zh: '蒙恬', en: 'Meng Tian' }, role: { zh: '秦将，北击匈奴，修长城和直道', en: 'Qin general who drove back the Xiongnu and built the Wall and the Straight Road' }, person: 'mengtian' },
    ],
    terms: [
      { term: { zh: '皇帝制度', en: 'The imperial system' }, def: { zh: '皇帝独揽国家最高权力，皇位世袭，从秦始皇开始实行了两千多年。', en: 'Supreme power held by a hereditary emperor; begun by the First Emperor and kept for more than two thousand years.' } },
      { term: { zh: '郡县制', en: 'Commanderies and counties' }, def: { zh: '把全国分为郡，郡下设县，长官由中央任免，不能世袭。', en: 'The realm divided into commanderies with counties beneath them, run by officials the centre appointed and removed, never inherited.' } },
      { term: { zh: '三公', en: 'The three senior ministers' }, def: { zh: '秦中央的丞相、太尉、御史大夫，分管政务、军事和监察。', en: 'Qin’s chancellor, grand commandant and imperial counsellor, in charge of government, the army and inspection.' } },
    ],
    sources: [
      {
        quote: { zh: '分天下以为三十六郡，郡置守、尉、监。', en: 'He divided the realm into thirty-six commanderies, and in each placed a governor, a commandant and an inspector.' },
        cite: { zh: '《史记·秦始皇本纪》', en: 'Records of the Grand Historian, Annals of the First Emperor' },
        gloss: { zh: '每郡都有中央派来的官员分管民政、军事和监察，地方不再属于世袭的诸侯。', en: 'Each commandery had officials sent by the centre for civil affairs, the army and inspection; the land no longer belonged to hereditary lords.' },
      },
      {
        quote: { zh: '一法度衡石丈尺，车同轨，书同文字。', en: 'He made one standard of laws, weights and lengths; carts ran on axles of the same width, and writing used the same characters.' },
        cite: { zh: '《史记·秦始皇本纪》', en: 'Records of the Grand Historian, Annals of the First Emperor' },
        gloss: { zh: '统一度量衡、车轨和文字，是秦把各地真正连成一体的办法。', en: 'Common measures, axles and script were how Qin truly bound the regions into one.' },
      },
    ],
    causes: ['qin-unify'],
    leads: ['qin-fall'],
    textbook: [{ book: 'g7a', unit: 3 }, { book: 'hs1', unit: 1 }],
    themes: ['unity', 'frontier'],
    checks: [
      {
        q: { zh: '秦在地方推行郡县制，最主要的作用是什么？', en: 'What was the main effect of Qin’s commanderies and counties?' },
        options: [
          { zh: '加强了中央对地方的控制', en: 'It strengthened the centre’s control over the regions' },
          { zh: '让皇子各自统治一方', en: 'It gave each prince a region to rule' },
          { zh: '让六国贵族继续治理故地', en: 'It let the old nobles keep governing their lands' },
          { zh: '减轻了农民的赋税', en: 'It lightened the peasants’ taxes' },
        ],
        answer: 0,
        why: { zh: '郡县长官由皇帝任免、不能世袭，地方直接听命于中央。秦始皇正是拒绝了分封皇子的建议。', en: 'Commandery and county officials were appointed by the emperor and could not pass on their posts, so the regions answered directly to the centre. The emperor had rejected the plan to enfeoff the princes.' },
      },
      {
        q: { zh: '秦统一文字、货币和度量衡，最重要的意义是什么？', en: 'Why did standardising script, coinage and measures matter most?' },
        options: [
          { zh: '帮助秦向南北扩大了疆域', en: 'It helped Qin enlarge its territory north and south' },
          { zh: '便利了各地的交流，巩固了统一', en: 'It eased contact between regions and secured unity' },
          { zh: '消灭了诸子百家的思想', en: 'It wiped out the hundred schools of thought' },
          { zh: '使各地保留自己的标准', en: 'It let each region keep its own standards' },
        ],
        answer: 1,
        why: { zh: '统一标准后，各地的文书、买卖和赋税都用同一套规则，经济文化交流更方便，统一也更稳固。疆域扩大靠的是军事开拓。', en: 'With one set of standards, documents, trade and taxes worked the same everywhere, so exchange grew easier and unity firmer. Territory grew by conquest, not by standards.' },
      },
      {
        q: { zh: '秦开凿灵渠，主要是为了什么？', en: 'Why did Qin dig the Lingqu Canal?' },
        options: [
          { zh: '灌溉关中平原', en: 'To water the Guanzhong plain' },
          { zh: '运送兵员粮草，抵御北方的匈奴', en: 'To carry men and grain north against the Xiongnu' },
          { zh: '沟通湘江和漓江，向岭南运兵运粮', en: 'To link the Xiang and Li rivers to supply the Lingnan army' },
          { zh: '连接黄河与长江，方便南北之间的漕运', en: 'To join the Yellow River and Yangtze for north–south grain transport' },
        ],
        answer: 2,
        why: { zh: '灵渠连接了长江和珠江两大水系，船只可以把兵员和粮食运到岭南前线。灌溉关中的是郑国渠。', en: 'Lingqu joined the Yangtze and Pearl river systems so boats could carry men and grain to the Lingnan front. The canal that watered Guanzhong was the Zhengguo Canal.' },
      },
    ],
  },
  {
    id: 'qin-fall',
    era: 'qin',
    title: { zh: '秦的速亡与楚汉之争', en: 'The fall of Qin and the Chu–Han contest' },
    span: [-210, -202],
    question: {
      zh: '强大的秦朝为什么只传到第二代就灭亡了？在随后的楚汉之争中，为什么胜出的是刘邦而不是项羽？',
      en: 'Why did mighty Qin fall in only its second generation? And in the contest that followed, why did Liu Bang win rather than Xiang Yu?',
    },
    answer: {
      zh: '秦役使民力过度、刑罚严酷，秦二世和赵高的统治更加残暴，终于激起陈胜、吴广起义，各地纷纷反秦。项羽打垮了秦军主力，却恢复分封、失去人心；刘邦约法三章争取民心，又善于任用人才，最终在垓下打败项羽，建立西汉。',
      en: 'Qin drove its people too hard and punished them too harshly, and the Second Emperor and Zhao Gao were crueller still, until Chen Sheng and Wu Guang rose and the whole land turned on Qin. Xiang Yu broke the Qin armies but brought back fiefs and lost the people’s support; Liu Bang won hearts with his three simple laws and made good use of able men, and at last defeated Xiang Yu at Gaixia and founded the Western Han.',
    },
    maps: [
      { year: -209, label: { zh: '前209年 · 秦末起义', en: '209 BCE · risings against Qin' } },
      { year: -202, label: { zh: '前202年 · 西汉建立', en: '202 BCE · Han founded' } },
    ],
    at: [114.5, 34, 40],
    background: [
      {
        year: -210,
        text: {
          zh: '秦统一后，修长城、戍边疆、建宫殿和陵墓，每年都征发成千上万的百姓，法律又极其严苛。前210年，[[m-qin--210|秦始皇在出巡途中死于沙丘]]，宦官赵高和丞相李斯伪造诏书，逼死长子扶苏，立少子胡亥为帝，就是秦二世。',
          en: 'After unification Qin conscripted people by the tens of thousands every year for walls, garrisons, palaces and tombs, under extremely harsh laws. In 210 BCE [[m-qin--210|the First Emperor died at Shaqiu while on tour]]; the eunuch Zhao Gao and Chancellor Li Si forged his will, forced the eldest son Fusu to kill himself, and put the younger son Huhai on the throne as the Second Emperor.',
        },
      },
      {
        text: {
          zh: '秦二世即位后，不但没有减轻百姓的负担，反而继续大兴土木，刑罚更重；他还杀害兄弟和大臣，把朝政交给赵高。朝廷上下人人自危，民间的不满已经到了一触即发的地步。',
          en: 'The Second Emperor did not lighten the people’s burden; he built on, and punished more harshly. He killed his brothers and ministers and handed government to Zhao Gao. At court everyone feared for his life, and in the countryside discontent was ready to explode.',
        },
      },
    ],
    course: [
      {
        year: -209,
        text: {
          zh: '前209年，一批被征发去渔阳戍边的贫苦农民在[[dazexiang|大泽乡]]遇雨，无法按期到达，按秦法要被处斩。陈胜、吴广带领大家起义，喊出“王侯将相宁有种乎”。陈胜[[l-qin-9|在陈县称王，国号张楚]]，各地纷纷响应，[[l-qin-11|项梁、项羽在吴中起兵]]，刘邦也在沛县起兵。',
          en: 'In 209 BCE a band of poor farmers conscripted to guard the frontier at Yuyang were held up by rain at [[dazexiang|Dazexiang]]; under Qin law, arriving late meant death. Chen Sheng and Wu Guang led them in revolt, crying “Are kings, lords, generals and ministers born to it?” Chen Sheng [[l-qin-9|made himself king at Chen, naming his state Zhangchu]]; risings spread everywhere, [[l-qin-11|Xiang Liang and Xiang Yu took up arms in Wu]], and Liu Bang rose at Pei.',
        },
      },
      {
        year: -207,
        text: {
          zh: '陈胜起义失败后，反秦战争仍在继续。前207年，项羽在[[julu|巨鹿]]破釜沉舟，大败秦军主力。秦朝内部也在瓦解：[[l-qin-12|赵高害死李斯]]，又逼杀秦二世，改立子婴。刘邦率军从另一路攻入关中，[[m-qin--207|秦王子婴出降]]，秦朝灭亡。',
          en: 'Chen Sheng’s rising was crushed, but the war on Qin went on. In 207 BCE Xiang Yu, at [[julu|Julu]], sank his boats and smashed his cooking pots, and routed Qin’s main army. Qin was rotting from within: [[l-qin-12|Zhao Gao had Li Si put to death]] and then drove the Second Emperor to his death, putting Ziying in his place. Liu Bang entered Guanzhong by another road, [[m-qin--207|Ziying, king of Qin, surrendered]], and the Qin dynasty was over.',
        },
      },
      {
        year: -206,
        text: {
          zh: '项羽在[[l-qin-16|鸿门宴]]上放走了刘邦，随后[[l-qin-17|分封十八诸侯，自立为西楚霸王]]，刘邦被封为汉王。不久，项羽和刘邦之间的楚汉之争开始了，前后打了四年。刘邦重用萧何、张良、韩信，[[l-qin-19|韩信在井陉背水破赵]]；前202年，[[han_found|垓下之战]]项羽兵败自杀，刘邦[[m-xihan--202|在定陶称帝]]。',
          en: 'Xiang Yu let Liu Bang slip away at [[l-qin-16|the Feast at Hongmen]], then [[l-qin-17|divided the land among eighteen lords and made himself Hegemon-King of Western Chu]]; Liu Bang was made king of Han. Soon the Chu–Han contest between Xiang Yu and Liu Bang began, and it lasted four years. Liu Bang relied on Xiao He, Zhang Liang and Han Xin; [[l-qin-19|Han Xin beat Zhao at Jingxing with his back to a river]]. In 202 BCE Xiang Yu was beaten [[han_found|at Gaixia]] and took his own life, and Liu Bang [[m-xihan--202|declared himself emperor at Dingtao]].',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '陈胜、吴广起义是中国历史上第一次大规模农民起义，说明统治者如果无限度地压榨百姓，再强大的王朝也会被推翻。西汉的贾谊总结说，秦能靠武力夺取天下，却不懂得守天下要施行仁义。',
          en: 'Chen Sheng and Wu Guang’s rising was the first great peasant revolt in Chinese history. It showed that rulers who squeeze their people without limit will be overthrown, however strong their state. Jia Yi of the Western Han concluded that Qin could take the world by force but did not understand that keeping it required humane rule.',
        },
      },
      {
        text: {
          zh: '刘邦进入关中时与百姓约法三章，废除秦的苛法，赢得了民心；项羽虽然勇猛，却重新分封诸侯，所到之处多有屠戮。但汉朝接手的是一个经过多年战乱、人口锐减的残破国家。汉朝怎样才能不重蹈秦的覆辙？',
          en: 'Entering Guanzhong, Liu Bang agreed three simple laws with the people and swept away Qin’s harsh code, winning their support; Xiang Yu, brave as he was, brought back the fiefs of the lords and left slaughter in his path. Yet the land Han inherited was wrecked by years of war and much of its people gone. How could Han avoid going the way of Qin?',
        },
      },
    ],
    events: ['m-qin--210', 'dazexiang', 'l-qin-9', 'l-qin-11', 'julu', 'l-qin-12', 'm-qin--207', 'l-qin-16', 'l-qin-17', 'l-qin-19', 'han_found', 'm-xihan--202'],
    people: [
      { name: { zh: '陈胜', en: 'Chen Sheng' }, role: { zh: '大泽乡起义的领导者，建立张楚政权', en: 'Leader of the Dazexiang rising, founder of Zhangchu' }, person: 'chensheng' },
      { name: { zh: '项羽', en: 'Xiang Yu' }, role: { zh: '巨鹿之战打垮秦军主力，自立西楚霸王', en: 'Broke the Qin army at Julu; Hegemon-King of Western Chu' }, person: 'xiangyu' },
      { name: { zh: '刘邦', en: 'Liu Bang' }, role: { zh: '攻入关中灭秦，打败项羽，建立西汉', en: 'Took Guanzhong and ended Qin, defeated Xiang Yu, founded the Han' }, person: 'liubang' },
      { name: { zh: '韩信', en: 'Han Xin' }, role: { zh: '刘邦的大将，善于用兵', en: 'Liu Bang’s great general' }, person: 'hanxin' },
    ],
    terms: [
      { term: { zh: '农民起义', en: 'Peasant uprising' }, def: { zh: '受压迫的农民武装反抗统治者，陈胜、吴广起义是中国历史上第一次大规模的农民起义。', en: 'An armed revolt of oppressed farmers against their rulers; Chen Sheng and Wu Guang’s was the first on a large scale in Chinese history.' } },
      { term: { zh: '破釜沉舟', en: 'Sinking the boats, breaking the pots' }, def: { zh: '项羽渡河后凿沉船只、打破饭锅，表示不胜不归，后来比喻下定决心干到底。', en: 'After crossing the river Xiang Yu sank his boats and broke his pots to show there was no going back; it now means total commitment.' } },
      { term: { zh: '楚汉之争', en: 'The Chu–Han contest' }, def: { zh: '秦亡后项羽（西楚）和刘邦（汉）争夺天下的四年战争，以刘邦胜利告终。', en: 'The four-year war after Qin’s fall between Xiang Yu of Western Chu and Liu Bang of Han, won by Liu Bang.' } },
    ],
    sources: [
      {
        quote: { zh: '王侯将相宁有种乎！', en: 'Are kings, lords, generals and ministers born to it?' },
        cite: { zh: '《史记·陈涉世家》', en: 'Records of the Grand Historian, Hereditary House of Chen She (Chen Sheng)' },
        gloss: { zh: '陈胜号召戍卒：富贵不是天生的，普通人也能起来改变命运。', en: 'Chen Sheng’s call to the conscripts: rank is not inborn, and ordinary men can rise and change their fate.' },
      },
      {
        quote: { zh: '一夫作难而七庙隳，身死人手，为天下笑者，何也？仁义不施而攻守之势异也。', en: 'One man raised revolt and the ancestral temples fell; the ruler died at others’ hands and became the laughing-stock of the world. Why? Because humanity and right were not practised, and holding power is not the same as seizing it.' },
        cite: { zh: '贾谊《过秦论》（西汉）', en: 'Jia Yi, The Faults of Qin (Western Han)' },
        gloss: { zh: '贾谊认为，秦亡在于夺取天下后仍只靠严刑和武力，不施仁政。', en: 'Jia Yi held that Qin fell because, once it had won the world, it still ruled only by force and punishment, never by kindness.' },
      },
    ],
    causes: ['qin-rule'],
    leads: ['han-recovery'],
    textbook: [{ book: 'g7a', unit: 3 }, { book: 'hs1', unit: 1 }],
    themes: ['change'],
    checks: [
      {
        q: { zh: '陈胜、吴广起义的根本原因是什么？', en: 'What was the root cause of Chen Sheng and Wu Guang’s rising?' },
        options: [
          { zh: '戍卒遇雨，不能按期到达', en: 'The conscripts were held up by rain and would arrive late' },
          { zh: '秦的暴政使百姓无法生活', en: 'Qin’s tyranny made life unbearable' },
          { zh: '六国贵族想要复国', en: 'The old nobles wanted their kingdoms back' },
          { zh: '匈奴大举南下', en: 'A great Xiongnu invasion' },
        ],
        answer: 1,
        why: { zh: '遇雨误期只是起义的导火线；繁重的赋役和严酷的刑罚让百姓走投无路，才是根本原因。', en: 'The rain and the deadline only lit the fuse; the root cause was heavy service and harsh punishment that left people no way out.' },
      },
      {
        q: { zh: '贾谊在《过秦论》中认为秦灭亡的原因是什么？', en: 'In The Faults of Qin, what did Jia Yi blame for Qin’s fall?' },
        options: [
          { zh: '军队不够强大', en: 'Its army was too weak' },
          { zh: '疆域太大，难以管理', en: 'Its territory was too large to manage' },
          { zh: '夺取天下后不施仁政', en: 'It did not rule humanely once it had won' },
          { zh: '没有统一文字和货币', en: 'It never unified script and coinage' },
        ],
        answer: 2,
        why: { zh: '“仁义不施而攻守之势异也”：打天下和守天下不同，守天下要靠仁政，秦却一味依靠严刑峻法。', en: '“Holding power is not the same as seizing it”: keeping the realm needed humane rule, but Qin relied on harsh law alone.' },
      },
      {
        q: { zh: '下列哪一项最能说明刘邦能战胜项羽的原因？', en: 'Which best explains why Liu Bang beat Xiang Yu?' },
        options: [
          { zh: '刘邦的军队从一开始就比项羽的强大得多', en: 'Liu Bang’s army was far stronger than Xiang Yu’s right from the start' },
          { zh: '刘邦约法三章争取民心，并善于用人', en: 'Liu Bang won hearts with three simple laws and used able men' },
          { zh: '刘邦得到了匈奴骑兵的援助', en: 'Liu Bang had the help of Xiongnu cavalry' },
          { zh: '项羽没有参加反秦战争', en: 'Xiang Yu took no part in the war on Qin' },
        ],
        answer: 1,
        why: { zh: '项羽一度兵力更强，并在巨鹿打垮秦军，却重新分封、失去人心。刘邦约法三章得民心，又重用萧何、张良、韩信，所以最终获胜；他并没有借助匈奴的力量。', en: 'Xiang Yu was at first the stronger and broke Qin at Julu, but he brought back the fiefs and lost the people. Liu Bang won hearts with his three simple laws and made good use of Xiao He, Zhang Liang and Han Xin, and so won; he had no help from the Xiongnu.' },
      },
    ],
  },
  {
    id: 'han-recovery',
    era: 'whan',
    title: { zh: '汉初休养生息与文景之治', en: 'Early Han recovery and the rule of Wen and Jing' },
    span: [-202, -141],
    question: {
      zh: '秦末战乱之后，社会一片残破。汉初统治者吸取了秦亡的哪些教训？“文景之治”是怎样出现的？',
      en: 'After the wars that ended Qin the country lay in ruins. What lessons did the early Han rulers draw from Qin’s fall, and how did the age of Wen and Jing come about?',
    },
    answer: {
      zh: '汉初统治者看到秦因役使民力过度而亡，于是减轻赋役和刑罚，让百姓安心耕作；对匈奴暂时和亲，避免大战。文帝、景帝坚持这些政策并厉行节俭，经济得到恢复，国家仓库充实，史称“文景之治”。',
      en: 'The early Han rulers saw that Qin had fallen by overworking its people, so they lightened taxes, labour service and punishments and let people farm in peace, and for the time being made marriage alliances with the Xiongnu to avoid a major war. Emperors Wen and Jing kept to this course and lived frugally; the economy recovered and the state granaries filled, an age remembered as the rule of Wen and Jing.',
    },
    maps: [
      { year: -202, label: { zh: '前202年 · 西汉建立', en: '202 BCE · Han founded' } },
      { year: -154, label: { zh: '前154年 · 七国之乱', en: '154 BCE · revolt of the seven kingdoms' } },
    ],
    at: [112, 34, 48],
    background: [
      {
        year: -202,
        text: {
          zh: '前202年，刘邦打败项羽，[[han_found|建立西汉]]，后来[[m-xihan--200|定都长安]]，他就是汉高祖。经过秦末多年战乱，人口大减，田地荒芜。史书记载，当时连皇帝都凑不齐四匹同样毛色的马拉车，有的将相只能乘坐牛车。',
          en: 'In 202 BCE Liu Bang defeated Xiang Yu and [[han_found|founded the Western Han]], later [[m-xihan--200|making Chang’an his capital]]; he is known as Emperor Gaozu. Years of war had cut the population and left fields empty. The histories say that even the emperor could not find four horses of one colour for his carriage, and some generals and ministers rode in ox carts.',
        },
      },
      {
        year: -200,
        text: {
          zh: '北方的匈奴此时正强盛。前200年，[[l-xihan-2|刘邦亲征匈奴，被围困在白登]]七天才脱身。汉朝无力再战，只好[[l-xihan-3|与匈奴和亲]]，送去公主和财物换取边境安宁；南方则[[l-xihan-4|派陆贾出使南越]]，让赵佗接受汉朝册封。',
          en: 'In the north the Xiongnu were at the height of their power. In 200 BCE [[l-xihan-2|Liu Bang led an army against them and was surrounded at Baideng]] for seven days. Han was too weak to fight on, so it [[l-xihan-3|made a marriage alliance with the Xiongnu]], sending a princess and gifts in return for peace on the border; in the south it [[l-xihan-4|sent Lu Jia to Nanyue]], where Zhao Tuo accepted a title from Han.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '汉高祖看到秦因役使民力过度而亡，实行休养生息：让士兵回乡种地，减轻田租和徭役。政治上，汉朝沿用秦的郡县制，同时分封刘姓子弟为王，形成郡国并行的局面。惠帝和吕后时期，朝廷继续少兴事、不扰民。',
          en: 'Gaozu saw that Qin had fallen by overworking its people, so he chose to let the country rest and recover: soldiers went home to farm, and land tax and labour service were cut. Han kept Qin’s commanderies and counties but also made members of the Liu family kings, so commanderies and kingdoms existed side by side. Under Emperor Hui and Empress Lü the court went on doing little and leaving the people alone.',
        },
      },
      {
        year: -167,
        text: {
          zh: '[[wendi_jing|汉文帝和汉景帝]]把这一方针坚持下去。他们重视农业，一再减轻田租，景帝时定为三十税一。文帝生活节俭，曾因花费相当于十户中等人家的家产而放弃修建露台。少女缇萦上书愿替父受刑，文帝深受触动，[[l-xihan-5|废除了肉刑]]。',
          en: '[[wendi_jing|Emperors Wen and Jing]] kept to this course. They put farming first and cut the land tax again and again; under Jing it was fixed at one-thirtieth of the harvest. Wen lived frugally and gave up building a terrace when he learned it would cost as much as ten middling families owned. When the girl Tiying offered to take her father’s punishment herself, Wen was moved and [[l-xihan-5|abolished mutilating punishments]].',
        },
      },
      {
        year: -154,
        text: {
          zh: '但诸侯王的势力越来越大，有的王国占地数郡，自行铸钱煮盐。景帝采纳晁错的建议削减王国封地，前154年，[[m-xihan--154|吴王刘濞联合七国起兵叛乱]]，周亚夫三个月就平定了叛乱。此后王国不再自行治理百姓，官吏改由朝廷任命。',
          en: 'But the kings grew ever stronger; some kingdoms spanned several commanderies and minted coins and boiled salt on their own account. Emperor Jing took Chao Cuo’s advice and began cutting their lands, and in 154 BCE [[m-xihan--154|Liu Pi, king of Wu, led seven kingdoms in revolt]]. Zhou Yafu crushed them within three months. After that the kings no longer governed their people; the court appointed the officials instead.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '经过六十多年的休养生息，社会经济得到恢复和发展，文帝、景帝时期史称“文景之治”。到汉武帝初年，京城库房里的钱多年不用，串钱的绳子都朽断了；国家粮仓太仓里的粮食陈粮压着陈粮，堆到仓外以致腐烂。这是统一王朝中第一个被后人称道的治世。',
          en: 'After some sixty years of rest and recovery the economy revived and grew; the reigns of Wen and Jing are remembered as “the rule of Wen and Jing”. By the start of Emperor Wu’s reign the coins in the capital’s treasury had lain unused so long that the strings holding them had rotted, and grain in the great granary was piled old on old until it overflowed and spoiled. It was the first age of good government in a unified empire that later generations praised.',
        },
      },
      {
        year: -141,
        text: {
          zh: '但问题并没有完全解决：王国仍然不小，匈奴不断南下侵扰，地方豪强也在壮大。前141年，汉武帝即位，他继承了前辈积累的雄厚国力。他会怎样运用这份家底，去巩固大一统？',
          en: 'Yet the old problems were not fully solved: the kingdoms were still large, the Xiongnu kept raiding southward, and powerful local families were growing. In 141 BCE Emperor Wu came to the throne, heir to the wealth his forebears had built. How would he use it to make the great unity secure?',
        },
      },
    ],
    events: ['han_found', 'm-xihan--200', 'l-xihan-2', 'l-xihan-3', 'l-xihan-4', 'wendi_jing', 'l-xihan-5', 'm-xihan--154'],
    people: [
      { name: { zh: '刘邦', en: 'Liu Bang' }, role: { zh: '汉高祖，建立西汉，实行休养生息', en: 'Emperor Gaozu, founder of the Han, who let the country recover' }, person: 'liubang' },
      { name: { zh: '吕后', en: 'Empress Lü' }, role: { zh: '刘邦的皇后，惠帝时期掌握朝政', en: 'Liu Bang’s empress, who ran the court in Emperor Hui’s time' }, person: 'lvhou' },
      { name: { zh: '汉文帝', en: 'Emperor Wen' }, role: { zh: '减轻赋役、废除肉刑，生活节俭', en: 'Cut taxes and service, abolished mutilating punishments, lived frugally' }, person: 'hanwendi' },
      { name: { zh: '汉景帝', en: 'Emperor Jing' }, role: { zh: '田租三十税一，平定七国之乱', en: 'Set the land tax at one-thirtieth; put down the seven kingdoms' }, person: 'hanjingdi' },
      { name: { zh: '晁错', en: 'Chao Cuo' }, role: { zh: '景帝的大臣，主张削减王国封地', en: 'Jing’s minister who urged cutting the kingdoms down' }, person: 'chaocuo' },
    ],
    terms: [
      { term: { zh: '休养生息', en: 'Rest and recovery' }, def: { zh: '减轻百姓的赋役和刑罚，让社会在战乱后恢复元气的政策。', en: 'Lightening taxes, service and punishment so that society could recover after war.' } },
      { term: { zh: '郡国并行', en: 'Commanderies and kingdoms side by side' }, def: { zh: '汉初一部分地方设郡县由中央直接管理，一部分分封给诸侯王。', en: 'Early Han rule in which some land was in centrally run commanderies and some granted to kings.' } },
      { term: { zh: '和亲', en: 'Marriage alliance (heqin)' }, def: { zh: '汉朝把宗室女子嫁给匈奴单于并赠送财物，以换取边境和平。', en: 'Han sent a princess of the imperial house and gifts to the Xiongnu ruler in return for peace on the border.' } },
      { term: { zh: '文景之治', en: 'The rule of Wen and Jing' }, def: { zh: '汉文帝、汉景帝统治时期，社会安定、经济恢复发展的局面。', en: 'The reigns of Emperors Wen and Jing, a time of order and economic recovery.' } },
    ],
    sources: [
      {
        quote: { zh: '自天子不能具钧驷，而将相或乘牛车。', en: 'Even the Son of Heaven could not find four matched horses, and some generals and ministers rode in ox carts.' },
        cite: { zh: '《史记·平准书》', en: 'Records of the Grand Historian, Treatise on Balanced Standards' },
        gloss: { zh: '汉朝建立时国家极度贫困，这正是汉初必须休养生息的原因。', en: 'Han began in deep poverty, which is why the early emperors had to let the country rest.' },
      },
      {
        quote: { zh: '京师之钱累巨万，贯朽而不可校。太仓之粟陈陈相因，充溢露积于外，至腐败不可食。', en: 'In the capital the coins mounted to untold millions; the strings had rotted and they could no longer be counted. In the great granary old grain lay on old, overflowing to be heaped in the open until it rotted and could not be eaten.' },
        cite: { zh: '《史记·平准书》', en: 'Records of the Grand Historian, Treatise on Balanced Standards' },
        gloss: { zh: '汉朝建立七十多年后，国库和粮仓都已充实，与汉初的贫困形成鲜明对比。', en: 'Some seventy years after Han’s founding, treasury and granary were full, a striking contrast with the poverty of its first years.' },
      },
    ],
    causes: ['qin-fall'],
    leads: ['han-wudi'],
    textbook: [{ book: 'g7a', unit: 3 }, { book: 'hs1', unit: 1 }],
    themes: ['society', 'unity'],
    checks: [
      {
        q: { zh: '汉初实行休养生息政策，最主要的原因是什么？', en: 'Why, above all, did the early Han choose rest and recovery?' },
        options: [
          { zh: '匈奴已被彻底打败，边境无战事', en: 'The Xiongnu had been crushed and the border was quiet' },
          { zh: '吸取秦亡教训，恢复残破的经济', en: 'To learn from Qin’s fall and restore a ruined economy' },
          { zh: '儒家思想已成为朝廷的正统思想', en: 'Confucianism had become the court’s official orthodoxy' },
          { zh: '诸侯王要求减轻赋税', en: 'The kings demanded lower taxes' },
        ],
        answer: 1,
        why: { zh: '秦因役使民力过度而亡，汉初又经济凋敝，统治者只能减轻百姓负担。当时匈奴正强盛，汉朝只能和亲。', en: 'Qin had fallen by overworking its people and early Han was poor, so the rulers had to ease the burden. The Xiongnu were then at their strongest, which is why Han made marriage alliances.' },
      },
      {
        q: { zh: '前154年的七国之乱反映了汉初的什么问题？', en: 'What problem of early Han did the revolt of the seven kingdoms in 154 BCE reveal?' },
        options: [
          { zh: '农民赋役负担过重，无法生活', en: 'Peasants’ taxes and labour service were crushing' },
          { zh: '匈奴屡次南下，威胁北方边境', en: 'Xiongnu raids threatened the northern border' },
          { zh: '诸侯王势力过大，威胁中央', en: 'The kings had grown strong enough to threaten the centre' },
          { zh: '郡县长官世袭', en: 'Commandery officials inherited their posts' },
        ],
        answer: 2,
        why: { zh: '郡国并行使一些王国占地广、财力强，朝廷一削藩，他们就起兵反抗。这一问题到汉武帝时才基本解决。', en: 'With kingdoms beside commanderies, some kings held wide lands and great wealth, and when the court cut them down they rebelled. The problem was only settled under Emperor Wu.' },
      },
      {
        q: { zh: '《史记》说汉武帝初年京城的钱“贯朽而不可校”，这说明了什么？', en: 'The Records say that early in Emperor Wu’s reign the capital’s coin strings “had rotted and could not be counted”. What does this show?' },
        options: [
          { zh: '汉朝铸币质量很差，容易朽坏', en: 'Han coins were badly made and soon decayed' },
          { zh: '经过休养生息，国家财富充实', en: 'Rest and recovery had filled the state’s coffers' },
          { zh: '汉朝官员贪污严重，私藏大量钱财', en: 'Han officials were corrupt and hoarded coin' },
          { zh: '百姓不再使用钱币', en: 'People had stopped using money' },
        ],
        answer: 1,
        why: { zh: '钱多到长期用不完，连穿钱的绳子都朽了，说明经过文景之治，国家积累了大量财富。', en: 'There was so much money, unused for so long, that its strings rotted: the age of Wen and Jing had piled up great wealth.' },
      },
    ],
  },
];
