import type { Episode } from '../types.ts';

/** 民国 1912–1949 (八上 units 2–7, 纲要上 units 6–8). */
export const ROC: Episode[] = [
  // ------------------------------------------------------------------ beiyang
  {
    id: 'beiyang',
    era: 'roc',
    title: { zh: '北洋政府的统治与军阀割据', en: 'Beiyang rule and the warlords' },
    span: [1912, 1918],
    question: {
      zh: '中华民国建立了，为什么中国并没有从此走上民主共和的道路，反而陷入了军阀割据？',
      en: 'The Republic was founded. Why did China not then become a working democratic republic, but fall instead to rival warlords?',
    },
    answer: {
      zh: '辛亥革命推翻了帝制，但革命派力量弱小，实权落入袁世凯为首的北洋军阀手中。袁世凯破坏约法、出卖主权、复辟帝制，被护国运动推翻后，北洋集团分裂，各派军阀背靠不同的列强争夺地盘，民主共和徒有其名。',
      en: 'The 1911 Revolution ended the monarchy, but the revolutionaries were weak and real power passed to Yuan Shikai and his Beiyang army. Yuan broke the constitution, gave away sovereignty and restored the monarchy; after the National Protection War brought him down, the Beiyang group split, and warlords backed by different foreign powers fought over territory. The republic existed in name only.',
    },
    maps: [
      { year: 1912, label: { zh: '1912年 · 民国初建', en: '1912 · the new Republic' } },
      { year: 1917, label: { zh: '1917年 · 军阀割据', en: '1917 · the warlords' } },
    ],
    at: [112, 32, 48],
    background: [
      {
        year: 1912,
        text: {
          zh: '1912年元旦，孙中山在南京就任临时大总统，[[roc_found|中华民国成立]]，随后颁布《中华民国临时约法》，规定主权属于国民全体。但革命派既没有强大的军队，也缺少财力，又受到列强的压力。清帝退位后，孙中山辞职，[[l-roc-1|袁世凯在北京就任临时大总统]]。',
          en: 'On New Year’s Day 1912 Sun Yat-sen took office in Nanjing as provisional president and [[roc_found|the Republic of China was founded]]; its Provisional Constitution declared that sovereignty belonged to all the people. But the revolutionaries had no strong army and little money, and the foreign powers pressed them. Once the Qing emperor abdicated, Sun stepped down and [[l-roc-1|Yuan Shikai became provisional president in Beijing]].',
        },
      },
      {
        text: {
          zh: '袁世凯依靠的是他一手编练的北洋军，不愿受约法和国会的约束。1913年，在国会选举中获胜的国民党领导人宋教仁在上海遇刺，孙中山发动[[l-roc-2|二次革命]]讨伐袁世凯，很快失败。此后袁世凯解散国会，废除《临时约法》，把大权集于一身。',
          en: 'Yuan’s power rested on the Beiyang army he had trained himself, and he would not be bound by the constitution or parliament. In 1913 Song Jiaoren, leader of the Kuomintang that had just won the parliamentary elections, was assassinated in Shanghai; Sun launched the [[l-roc-2|Second Revolution]] against Yuan, which soon failed. Yuan then dissolved parliament, scrapped the Provisional Constitution and took all power into his own hands.',
        },
      },
    ],
    course: [
      {
        year: 1915,
        text: {
          zh: '为了换取日本对他称帝的支持，1915年袁世凯[[l-roc-4|接受了日本“二十一条”的大部分要求]]，激起全国反对。同年年底，他宣布恢复帝制，改次年为“洪宪元年”。蔡锷等在云南宣布独立，发动[[huguo|护国战争]]，各省纷纷响应。',
          en: 'To win Japan’s backing for making himself emperor, in 1915 Yuan [[l-roc-4|accepted most of Japan’s Twenty-One Demands]], to fury across the country. At the end of that year he restored the monarchy and named the coming year the first of “Hongxian”. Cai E and others declared Yunnan independent and launched the [[huguo|National Protection War]]; province after province joined them.',
        },
      },
      {
        year: 1917,
        text: {
          zh: '众叛亲离之下，袁世凯被迫取消帝制，[[m-roc-1916|不久病死]]。北洋军阀失去了统一的首领，分裂为皖系、直系、奉系等派系。1917年张勋拥溥仪复辟，十二天就失败了；孙中山在广州发起[[l-roc-6|护法运动]]，也没有成功。',
          en: 'Deserted on all sides, Yuan had to abandon the monarchy and [[m-roc-1916|died soon after]]. Without a single leader the Beiyang army split into the Anhui, Zhili and Fengtian cliques. In 1917 Zhang Xun put Puyi back on the throne, and the restoration collapsed in twelve days; Sun Yat-sen’s [[l-roc-6|Constitution Protection Movement]] in Guangzhou also failed.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '中华民国几乎只剩下一块招牌。各派军阀以武力为后盾，背后各有列强支持，为争夺地盘和北京政府的控制权连年混战，苛捐杂税不断，百姓苦不堪言。辛亥革命推翻了帝制，却没有改变中国半殖民地半封建社会的性质。',
          en: 'The Republic was little more than a signboard. Each warlord clique rested on its own troops and its own foreign backer, and they fought year after year for territory and for control of the Beijing government, while taxes and levies crushed ordinary people. The 1911 Revolution had ended the monarchy but had not changed China’s semi-colonial, semi-feudal condition.',
        },
      },
      {
        text: {
          zh: '袁世凯为称帝大搞尊孔复古，一些先进的知识分子由此认识到：只换掉政治制度还不够，人们头脑里的旧思想、旧道德不清除，民主共和就扎不下根。从1915年起，他们在思想文化领域掀起了一场新的运动；后来张勋拥溥仪复辟，更让他们看清了这一点。',
          en: 'Yuan’s Confucian revival on his way to the throne convinced some forward-looking intellectuals that changing the political system was not enough: unless the old ideas and old morality in people’s heads were swept away, a republic could never take root. From 1915 they launched a new movement in thought and culture; Zhang Xun’s later restoration of Puyi only proved their point.',
        },
      },
    ],
    events: ['roc_found', 'l-roc-1', 'l-roc-2', 'l-roc-4', 'huguo', 'm-roc-1916', 'l-roc-6'],
    people: [
      { name: { zh: '袁世凯', en: 'Yuan Shikai' }, role: { zh: '北洋军阀首领，窃取革命果实，后复辟帝制', en: 'Head of the Beiyang army; seized the fruits of the revolution, then restored the monarchy' }, person: 'yuanshikai' },
      { name: { zh: '孙中山', en: 'Sun Yat-sen' }, role: { zh: '中华民国临时大总统，领导二次革命、护法运动', en: 'Provisional president; led the Second Revolution and the Constitution Protection Movement' }, person: 'sunzhongshan' },
      { name: { zh: '宋教仁', en: 'Song Jiaoren' }, role: { zh: '国民党领导人，主张责任内阁，1913年遇刺', en: 'Kuomintang leader who sought cabinet government; assassinated in 1913' }, person: 'songjiaoren' },
      { name: { zh: '蔡锷', en: 'Cai E' }, role: { zh: '在云南发动护国战争，反对袁世凯称帝', en: 'Launched the National Protection War in Yunnan against Yuan’s monarchy' }, person: 'caie' },
    ],
    terms: [
      { term: { zh: '《中华民国临时约法》', en: 'Provisional Constitution' }, def: { zh: '1912年颁布，是中国历史上第一部具有资产阶级共和国宪法性质的法典，规定主权属于国民全体。', en: 'Issued in 1912, China’s first law with the character of a bourgeois-republican constitution; it placed sovereignty in the whole people.' } },
      { term: { zh: '北洋军阀', en: 'Beiyang warlords' }, def: { zh: '由袁世凯编练的北洋军发展而来的军事政治集团，袁死后分裂为皖、直、奉等系。', en: 'The military-political group grown from Yuan Shikai’s Beiyang army; after his death it split into the Anhui, Zhili and Fengtian cliques.' } },
      { term: { zh: '护国运动', en: 'National Protection Movement' }, def: { zh: '1915—1916年反对袁世凯复辟帝制、维护共和的斗争。', en: 'The 1915–16 struggle against Yuan Shikai’s restored monarchy, in defence of the republic.' } },
    ],
    sources: [
      {
        quote: { zh: '中华民国之主权，属于国民全体。', en: 'The sovereignty of the Republic of China resides in the whole body of its citizens.' },
        cite: { zh: '《中华民国临时约法》第二条（1912年）', en: 'Provisional Constitution of the Republic of China, Article 2 (1912)' },
        gloss: { zh: '约法写明了“主权在民”，但袁世凯很快就把它废除，民主共和停留在纸面上。', en: 'The constitution put sovereignty in the people, but Yuan soon scrapped it, and the republic stayed on paper.' },
      },
    ],
    causes: ['xinhai'],
    leads: ['new-culture'],
    textbook: [{ book: 'g8a', unit: 3 }, { book: 'hs1', unit: 6 }],
    themes: ['change'],
    checks: [
      {
        q: { zh: '民国初年中国为什么没有真正实现民主共和？', en: 'Why did the early Republic not become a real democratic republic?' },
        options: [
          { zh: '革命果实被袁世凯窃取', en: 'Yuan Shikai seized the fruits of the revolution' },
          { zh: '《临时约法》规定实行君主立宪', en: 'The Provisional Constitution set up a constitutional monarchy' },
          { zh: '辛亥革命没有推翻清朝统治', en: 'The 1911 Revolution did not overthrow the Qing' },
          { zh: '列强全部撤出了中国', en: 'All the foreign powers had left China' },
        ],
        answer: 0,
        why: { zh: '革命派力量弱小，实权落到袁世凯手中，他破坏约法、独揽大权。约法规定的是共和制，清朝也已被推翻。', en: 'The revolutionaries were weak; power fell to Yuan, who broke the constitution and ruled alone. The constitution was republican, and the Qing had fallen.' },
      },
      {
        q: { zh: '蔡锷等在云南发动护国战争，直接针对的是什么？', en: 'What was Cai E’s National Protection War directly aimed at?' },
        options: [
          { zh: '张勋拥溥仪复辟', en: 'Zhang Xun’s restoration of Puyi' },
          { zh: '袁世凯复辟帝制', en: 'Yuan Shikai’s restoration of the monarchy' },
          { zh: '宋教仁遇刺', en: 'The assassination of Song Jiaoren' },
          { zh: '巴黎和会的决定', en: 'The decision of the Paris Peace Conference' },
        ],
        answer: 1,
        why: { zh: '1915年底袁世凯宣布恢复帝制，护国战争随即爆发。宋教仁遇刺引发的是二次革命，张勋复辟发生在1917年。', en: 'Yuan restored the monarchy at the end of 1915 and the war followed. Song’s murder led to the Second Revolution; Zhang Xun’s restoration came in 1917.' },
      },
      {
        q: { zh: '袁世凯死后，中国政局最突出的特点是什么？', en: 'What most marked Chinese politics after Yuan Shikai’s death?' },
        options: [
          { zh: '国共两党合作', en: 'Close cooperation between the Kuomintang and the Communist Party' },
          { zh: '全国统一于南京国民政府', en: 'The whole country united under the Nanjing government' },
          { zh: '军阀割据，连年混战', en: 'Warlords carving up the country and fighting year after year' },
          { zh: '实行君主立宪', en: 'A constitutional monarchy' },
        ],
        answer: 2,
        why: { zh: '北洋集团失去首领后分裂，各派军阀在列强支持下争夺地盘，混战不断。', en: 'Leaderless, the Beiyang group split, and its cliques, each with foreign backing, fought endlessly over territory.' },
      },
    ],
  },

  // ------------------------------------------------------------------ new-culture
  {
    id: 'new-culture',
    era: 'roc',
    title: { zh: '新文化运动与五四运动', en: 'The New Culture and May Fourth Movements' },
    span: [1915, 1919],
    question: {
      zh: '民国初年的知识分子为什么要发动一场思想革命？它又怎样引出了五四运动？',
      en: 'Why did intellectuals of the early Republic launch a revolution in ideas, and how did it lead to the May Fourth Movement?',
    },
    answer: {
      zh: '袁世凯尊孔复古、复辟帝制，说明专制思想仍然禁锢着人心。陈独秀等以《新青年》为阵地，提倡民主与科学，批判旧礼教；十月革命后马克思主义开始传播。1919年巴黎和会外交失败，激起以青年学生为先锋、工人阶级参加的五四运动，中国新民主主义革命由此开始。',
      en: 'Yuan Shikai’s Confucian revival and restored monarchy showed that autocratic ideas still held people’s minds. Chen Duxiu and others used New Youth to champion democracy and science and attack the old ritual code; after the October Revolution Marxism began to spread. In 1919 the diplomatic failure at Paris set off the May Fourth Movement, led by students and joined by workers, which began China’s New Democratic Revolution.',
    },
    maps: [
      { year: 1915, label: { zh: '1915年 · 新文化运动兴起', en: '1915 · New Culture begins' } },
      { year: 1919, label: { zh: '1919年 · 五四运动', en: '1919 · May Fourth' } },
    ],
    at: [118, 35, 30],
    background: [
      {
        year: 1915,
        text: {
          zh: '袁世凯为复辟帝制大力提倡尊孔读经，社会上复古之风盛行。一批受过新式教育的知识分子认为，旧思想不除，共和就只是空架子。1915年，陈独秀在上海创办《青年杂志》（次年改名《新青年》），[[xinwenhua|新文化运动]]由此兴起。',
          en: 'To prepare his return to monarchy Yuan Shikai promoted the worship of Confucius and the classics, and a backward-looking mood spread. A group of intellectuals with modern educations believed that unless the old ideas went, the republic was an empty shell. In 1915 Chen Duxiu founded Youth Magazine in Shanghai (renamed New Youth the next year), and [[xinwenhua|the New Culture Movement]] began.',
        },
      },
      {
        text: {
          zh: '运动的主张可以概括为“民主”和“科学”：提倡民主，反对专制；提倡科学，反对迷信；提倡新道德、新文学，反对旧道德、旧文学。1917年蔡元培出任北京大学校长，主张“思想自由，兼容并包”，北大和《新青年》成了运动的中心。',
          en: 'Its call can be summed up as “democracy” and “science”: democracy against autocracy, science against superstition, a new morality and a new literature against the old. In 1917 Cai Yuanpei became president of Peking University and opened it to “freedom of thought and room for all views”; the university and New Youth became the movement’s centre.',
        },
      },
    ],
    course: [
      {
        year: 1918,
        text: {
          zh: '胡适等主张用白话文代替文言文。1918年，[[ep-kuangren|鲁迅发表《狂人日记》]]，借“狂人”之口揭露旧礼教“吃人”的本质，这是我国第一篇现代白话小说。白话让普通人也能读懂文章，新思想因此传播得更广。',
          en: 'Hu Shi and others urged writing in the vernacular instead of classical Chinese. In 1918 [[ep-kuangren|Lu Xun published A Madman’s Diary]], China’s first modern vernacular story, in which a “madman” sees that the old ritual code “eats people”. Writing that ordinary readers could follow carried the new ideas much further.',
        },
      },
      {
        text: {
          zh: '1917年俄国十月革命胜利，给苦苦寻找出路的中国人带来了新的启示。[[ep-marxism|李大钊发表《庶民的胜利》等文章]]，热情宣传十月革命和马克思主义。新文化运动后期，传播马克思主义成为运动的重要内容。',
          en: 'The victory of Russia’s October Revolution in 1917 gave Chinese searching for a way forward a new example. [[ep-marxism|Li Dazhao wrote “The Victory of the Common People” and other essays]] hailing the revolution and Marxism. In the movement’s later years spreading Marxism became one of its main concerns.',
        },
      },
      {
        year: 1919,
        text: {
          zh: '1919年，第一次世界大战的战胜国在巴黎召开和会。中国也是战胜国，却被拒绝收回德国在山东的特权，和会决定把它转交日本。5月4日，北京学生游行示威，提出“外争主权，内除国贼”，[[may4|五四运动]]爆发。6月[[ep-june3|上海工人大罢工]]，运动扩大到全国，中国代表最终拒绝在和约上签字。',
          en: 'In 1919 the victors of the First World War met in Paris. China was among them, yet its claim to Germany’s rights in Shandong was refused and they were handed to Japan. On 4 May students marched in Beijing — “fight for sovereignty abroad, punish the traitors at home” — and [[may4|the May Fourth Movement]] broke out. In June [[ep-june3|Shanghai’s workers struck]], the movement spread nationwide, and China’s delegates in the end refused to sign the treaty.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '新文化运动是一场空前的思想解放运动，动摇了旧礼教的统治地位，为马克思主义的传播创造了条件。五四运动中，工人阶级第一次登上政治舞台，显示出巨大的力量，这场运动成为中国新民主主义革命的开端。',
          en: 'The New Culture Movement freed thought as never before, shook the old ritual code’s hold and opened the way for Marxism. In the May Fourth Movement the working class stepped onto the political stage for the first time and showed its strength; the movement marks the start of China’s New Democratic Revolution.',
        },
      },
      {
        text: {
          zh: '五四运动以后，一批先进知识分子开始用马克思主义观察国家的命运，并走到工人中间去。马克思主义与中国工人运动结合起来，一个新的政党就要诞生了。',
          en: 'After May Fourth a group of forward-looking intellectuals began to look at China’s fate through Marxism and went out among the workers. As Marxism met the Chinese workers’ movement, a new party was about to be born.',
        },
      },
    ],
    events: ['xinwenhua', 'ep-kuangren', 'ep-marxism', 'may4', 'ep-june3'],
    people: [
      { name: { zh: '陈独秀', en: 'Chen Duxiu' }, role: { zh: '创办《新青年》，新文化运动的发起者', en: 'Founder of New Youth; launched the New Culture Movement' }, person: 'chenduxiu' },
      { name: { zh: '李大钊', en: 'Li Dazhao' }, role: { zh: '北京大学教授，最早在中国传播马克思主义', en: 'Peking University professor; the first to spread Marxism in China' }, person: 'lidazhao' },
      { name: { zh: '鲁迅', en: 'Lu Xun' }, role: { zh: '作家，发表第一篇现代白话小说《狂人日记》', en: 'Writer of A Madman’s Diary, the first modern vernacular story' }, person: 'lu_xun' },
      { name: { zh: '胡适', en: 'Hu Shi' }, role: { zh: '提倡白话文，推动文学革命', en: 'Champion of the vernacular and the literary revolution' }, person: 'hushi' },
      { name: { zh: '蔡元培', en: 'Cai Yuanpei' }, role: { zh: '北京大学校长，主张“思想自由，兼容并包”', en: 'President of Peking University, open to all schools of thought' }, person: 'caiyuanpei' },
    ],
    terms: [
      { term: { zh: '新文化运动', en: 'New Culture Movement' }, def: { zh: '1915年兴起的思想解放运动，提倡民主和科学、新道德和新文学。', en: 'The movement for freeing thought that began in 1915, championing democracy and science, a new morality and a new literature.' } },
      { term: { zh: '白话文', en: 'Vernacular writing' }, def: { zh: '用接近日常口语的语言写成的文章，与古代书面语文言文相对。', en: 'Writing close to everyday speech, as against classical Chinese.' } },
      { term: { zh: '新民主主义革命', en: 'New Democratic Revolution' }, def: { zh: '五四运动以后，由无产阶级领导的反对帝国主义、封建主义的革命。', en: 'The revolution against imperialism and feudalism, led by the working class, from May Fourth onward.' } },
    ],
    sources: [
      {
        quote: { zh: '我们现在认定只有这两位先生，可以救治中国政治上、道德上、学术上、思想上一切的黑暗。', en: 'We now hold that only these two gentlemen can cure all the darkness in China’s politics, morals, learning and thought.' },
        cite: { zh: '陈独秀《本志罪案之答辩书》（《新青年》，1919年）', en: 'Chen Duxiu, “A Reply to the Charges against This Magazine” (New Youth, 1919)' },
        gloss: { zh: '“两位先生”就是“德先生”（民主）和“赛先生”（科学），这是新文化运动的两面旗帜。', en: 'The “two gentlemen” are Mr De (democracy) and Mr Sai (science), the movement’s two banners.' },
      },
      {
        quote: { zh: '中国的土地可以征服而不可以断送！中国的人民可以杀戮而不可以低头！', en: 'China’s land may be conquered but not signed away! China’s people may be slaughtered but will not bow their heads!' },
        cite: { zh: '《北京学界全体宣言》（1919年5月4日）', en: 'Manifesto of All Beijing Students (4 May 1919)' },
        gloss: { zh: '学生游行时散发的宣言，表达了反对把山东权益交给日本、维护国家主权的决心。', en: 'Handed out on the march, it voiced the resolve not to let Shandong go to Japan and to defend China’s sovereignty.' },
      },
    ],
    causes: ['beiyang'],
    leads: ['cpc-founding'],
    textbook: [{ book: 'g8a', unit: 4 }, { book: 'hs1', unit: 7 }],
    themes: ['culture', 'change'],
    checks: [
      {
        q: { zh: '新文化运动兴起的主要原因是什么？', en: 'What mainly gave rise to the New Culture Movement?' },
        options: [
          { zh: '巴黎和会上中国外交失败，激起民愤', en: 'China’s failure at the Paris Peace Conference roused public anger' },
          { zh: '尊孔复古之风盛行，旧思想亟待清除', en: 'A Confucian revival showed old ideas still had to be cleared away' },
          { zh: '中国共产党的领导', en: 'Leadership by the Communist Party' },
          { zh: '清政府宣布废除科举，兴办新式学堂', en: 'The Qing abolished the examinations and set up new schools' },
        ],
        answer: 1,
        why: { zh: '袁世凯尊孔复古、复辟帝制，促使知识分子发动思想革命。巴黎和会是1919年五四运动的导火线，共产党1921年才成立。', en: 'Yuan’s Confucian revival and restored monarchy drove intellectuals to a revolution in ideas. Paris sparked May Fourth in 1919; the Party was founded only in 1921.' },
      },
      {
        q: { zh: '与以往的救国运动相比，五四运动最大的不同是什么？', en: 'What most set the May Fourth Movement apart from earlier efforts to save the country?' },
        options: [
          { zh: '主张君主立宪', en: 'It called for constitutional monarchy' },
          { zh: '由北洋政府出面组织领导', en: 'It was organised and led by the Beiyang government' },
          { zh: '工人阶级登上政治舞台', en: 'The working class entered the political stage' },
          { zh: '只局限在北京一地', en: 'It stayed in Beijing alone' },
        ],
        answer: 2,
        why: { zh: '6月以后上海工人罢工，运动中心转到上海，工人阶级第一次显示了自己的力量。', en: 'From June Shanghai’s workers struck and the centre moved there: the working class showed its strength for the first time.' },
      },
      {
        q: { zh: '陈独秀说“这两位先生”可以救治中国一切的黑暗，“两位先生”指的是什么？', en: 'Chen Duxiu said “these two gentlemen” could cure all China’s darkness. Who are they?' },
        options: [
          { zh: '民主与科学', en: 'Democracy and science' },
          { zh: '道德与文学', en: 'Morality and literature' },
          { zh: '孔子与孟子', en: 'Confucius and Mencius' },
          { zh: '德治与法治', en: 'Rule by virtue and rule by law' },
        ],
        answer: 0,
        why: { zh: '“德先生”是民主（Democracy），“赛先生”是科学（Science），是新文化运动的基本口号。', en: '“Mr De” is Democracy and “Mr Sai” is Science, the movement’s basic watchwords.' },
      },
    ],
  },

  // ------------------------------------------------------------------ cpc-founding
  {
    id: 'cpc-founding',
    era: 'roc',
    title: { zh: '中国共产党诞生', en: 'The Communist Party of China is founded' },
    span: [1920, 1922],
    question: {
      zh: '中国共产党为什么在1921年诞生？它的诞生为什么被称为“开天辟地的大事变”？',
      en: 'Why was the Communist Party of China founded in 1921, and why is its founding called an event that “opened heaven and earth”?',
    },
    answer: {
      zh: '五四运动后，马克思主义在中国广泛传播并与工人运动相结合，各地共产党早期组织相继建立，建党的条件成熟了。1921年中共一大宣告党的成立，1922年二大提出反帝反封建的民主革命纲领。从此中国革命有了以马克思主义为指导的领导核心。',
      en: 'After May Fourth Marxism spread widely and joined with the workers’ movement, and early communist groups formed in many places: the conditions for a party were ripe. The First Congress founded it in 1921, and the Second Congress in 1922 set out an anti-imperialist, anti-feudal programme for democratic revolution. From then on China’s revolution had a leading core guided by Marxism.',
    },
    maps: [
      { year: 1920, label: { zh: '1920年 · 早期组织', en: '1920 · early groups' } },
      { year: 1921, label: { zh: '1921年 · 中共一大', en: '1921 · the First Congress' } },
    ],
    at: [118.5, 34.5, 32],
    background: [
      {
        year: 1919,
        text: {
          zh: '辛亥革命以后，从二次革命到护法运动，资产阶级革命派的一次次努力都失败了，照搬西方的道路在中国走不通。[[may4|五四运动]]中工人阶级显示出巨大力量，先进分子开始把目光转向马克思主义，转向工人群众。',
          en: 'Since 1911 the bourgeois revolutionaries had failed again and again, from the Second Revolution to the Constitution Protection Movement: copying the Western road did not work in China. In [[may4|the May Fourth Movement]] the working class had shown great strength, and forward-looking Chinese turned towards Marxism and towards the workers.',
        },
      },
      {
        year: 1920,
        text: {
          zh: '1920年，陈独秀在上海、李大钊在北京先后[[ep-cpc-early|建立共产党早期组织]]，武汉、长沙、济南、广州等地和旅日、旅法的中国人中也成立了早期组织。他们研究和宣传马克思主义，创办工人刊物和学校，到工人中开展活动，为建党作好了准备。',
          en: 'In 1920 Chen Duxiu in Shanghai and Li Dazhao in Beijing [[ep-cpc-early|set up early communist groups]], and others formed in Wuhan, Changsha, Jinan and Guangzhou and among Chinese in Japan and France. They studied and spread Marxism, ran papers and schools for workers and organised among them, preparing for a party.',
        },
      },
    ],
    course: [
      {
        year: 1921,
        text: {
          zh: '1921年7月，各地早期组织的13名代表（其中有湖南的毛泽东）在上海秘密召开[[cpc_found|中国共产党第一次全国代表大会]]。会议遭到法租界巡捕搜查，最后一天转移到浙江嘉兴南湖的一艘游船上举行。大会确定党的名称为中国共产党，奋斗目标是推翻资产阶级政权、建立无产阶级专政、实现共产主义。',
          en: 'In July 1921 thirteen delegates of the early groups, Mao Zedong of Hunan among them, met secretly in Shanghai for [[cpc_found|the First National Congress of the Communist Party of China]]. When police of the French Concession searched the meeting, the last day was held on a pleasure boat on South Lake in Jiaxing, Zhejiang. The congress named the party the Communist Party of China and set its aim: to overthrow bourgeois rule, establish the dictatorship of the proletariat and achieve communism.',
        },
      },
      {
        text: {
          zh: '大会选举陈独秀为中央局书记。党成立后，把主要力量放在领导工人运动上，在各地创办工人学校、组织工会，工人运动很快蓬勃兴起。',
          en: 'The congress chose Chen Duxiu as secretary of its Central Bureau. The new party put its main effort into leading the workers’ movement, setting up workers’ schools and unions, and labour activism quickly grew.',
        },
      },
      {
        year: 1922,
        text: {
          zh: '要实现远大目标，首先得弄清中国眼下需要什么样的革命。1922年[[ep-cpc-second|中共二大]]在上海召开，提出当前的任务是打倒军阀、推翻国际帝国主义的压迫、统一中国为真正的民主共和国，第一次明确提出了彻底的反帝反封建的民主革命纲领。',
          en: 'To reach its far goal the party first had to work out what revolution China needed now. In 1922 [[ep-cpc-second|the Second Congress]] in Shanghai named the present task: overthrow the warlords, end the oppression of international imperialism and unite China as a true democratic republic. It was the first clear, thoroughgoing anti-imperialist and anti-feudal programme for democratic revolution.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '中国共产党的诞生，是中国历史上开天辟地的大事变。从此，中国革命有了以马克思主义为指导的坚强领导核心，中国人民的革命斗争有了主心骨，中国革命的面貌焕然一新。',
          en: 'The founding of the Communist Party of China was an epoch-making event in Chinese history. From then on China’s revolution had a strong leading core guided by Marxism, the people’s struggle had a backbone, and the revolution took on a wholly new face.',
        },
      },
      {
        text: {
          zh: '二大的纲领指明了革命的对象，可是年轻的共产党人数还很少，单靠自己的力量难以完成反帝反封建的任务。怎样联合其他革命力量，成了接下来的问题。',
          en: 'The Second Congress had named the revolution’s enemies, but the young party was still tiny and could not finish the anti-imperialist, anti-feudal task alone. How to join forces with other revolutionaries was the next question.',
        },
      },
    ],
    events: ['may4', 'ep-cpc-early', 'cpc_found', 'ep-cpc-second'],
    people: [
      { name: { zh: '陈独秀', en: 'Chen Duxiu' }, role: { zh: '建立上海共产党早期组织，当选中央局书记', en: 'Founded the Shanghai group; chosen secretary of the Central Bureau' }, person: 'chenduxiu' },
      { name: { zh: '李大钊', en: 'Li Dazhao' }, role: { zh: '建立北京共产党早期组织', en: 'Founded the Beijing group' }, person: 'lidazhao' },
      { name: { zh: '毛泽东', en: 'Mao Zedong' }, role: { zh: '湖南代表，出席中共一大', en: 'Delegate from Hunan at the First Congress' }, person: 'maozedong' },
    ],
    terms: [
      { term: { zh: '马克思主义', en: 'Marxism' }, def: { zh: '马克思和恩格斯创立的学说，主张无产阶级通过革命推翻资本主义、最终实现共产主义。', en: 'The theory of Marx and Engels, which holds that the working class will overthrow capitalism by revolution and finally achieve communism.' } },
      { term: { zh: '中共一大', en: 'First National Congress' }, def: { zh: '1921年7月在上海召开、在嘉兴南湖闭幕的会议，宣告中国共产党成立。', en: 'The meeting of July 1921, opened in Shanghai and closed at South Lake, Jiaxing, which founded the CPC.' } },
      { term: { zh: '民主革命纲领', en: 'Programme for democratic revolution' }, def: { zh: '中共二大提出的反帝反封建的最低纲领，是党在当时阶段的奋斗目标。', en: 'The Second Congress’s anti-imperialist, anti-feudal minimum programme: the party’s goal for that stage.' } },
    ],
    sources: [
      {
        quote: { zh: '中国产生了共产党，这是开天辟地的大事变。', en: 'The birth of a Communist Party in China was an event that opened heaven and earth.' },
        cite: { zh: '毛泽东《唯心历史观的破产》（1949年）', en: 'Mao Zedong, “The Bankruptcy of the Idealist Conception of History” (1949)' },
        gloss: { zh: '“开天辟地”是说党的诞生让中国革命从此有了全新的领导力量和方向。', en: '“Opened heaven and earth”: with the party China’s revolution had a new leading force and direction.' },
      },
    ],
    causes: ['new-culture'],
    leads: ['northern-exp'],
    textbook: [{ book: 'g8a', unit: 4 }, { book: 'hs1', unit: 7 }],
    themes: ['change'],
    checks: [
      {
        q: { zh: '下列哪一项不是中国共产党诞生的条件？', en: 'Which of these was NOT a condition for the founding of the CPC?' },
        options: [
          { zh: '马克思主义在中国的传播', en: 'The spread of Marxism in China' },
          { zh: '工人阶级登上政治舞台', en: 'The working class entering politics' },
          { zh: '各地共产党早期组织的建立', en: 'Early communist groups forming in many places' },
          { zh: '北洋政府的大力支持', en: 'Strong support from the Beiyang government' },
        ],
        answer: 3,
        why: { zh: '一大是秘密召开的，还遭到巡捕搜查，根本谈不上政府支持。其余三项都是建党的条件。', en: 'The congress met in secret and was raided by police — no government supported it. The other three were the conditions.' },
      },
      {
        q: { zh: '中共二大最重要的历史贡献是什么？', en: 'What was the Second Congress’s most important contribution?' },
        options: [
          { zh: '确定了党的名称', en: 'Naming the party' },
          { zh: '第一次提出彻底的反帝反封建的民主革命纲领', en: 'The first thoroughgoing anti-imperialist, anti-feudal programme' },
          { zh: '实际上确立了毛泽东在红军和党中央的领导地位', en: 'In effect establishing Mao’s leadership of the Red Army and the party' },
          { zh: '提出农村包围城市的道路', en: 'Proposing the road of encircling the cities from the countryside' },
        ],
        answer: 1,
        why: { zh: '党名是一大确定的；毛泽东领导地位确立于1935年遵义会议；农村包围城市是大革命失败后探索出来的。', en: 'The name came from the First Congress; Mao’s leadership from Zunyi in 1935; the rural road was found after 1927.' },
      },
      {
        q: { zh: '中共一大最后一天为什么转到嘉兴南湖的游船上举行？', en: 'Why was the last day of the First Congress held on a boat at Jiaxing?' },
        options: [
          { zh: '会议遭到巡捕搜查，为了安全转移', en: 'Police had searched the meeting, so it moved for safety' },
          { zh: '嘉兴是早期共产党组织最多的地方', en: 'Jiaxing had more early communist groups than anywhere' },
          { zh: '为了与国民党派来的代表会面', en: 'To meet delegates sent by the Kuomintang' },
          { zh: '南湖是孙中山就职的地方', en: 'Sun Yat-sen had taken office there' },
        ],
        answer: 0,
        why: { zh: '党在当时是秘密组织，上海会场被法租界巡捕搜查后，代表们转到嘉兴南湖继续开会。', en: 'The party was secret; after the French Concession police searched the Shanghai venue the delegates finished at South Lake.' },
      },
    ],
  },

  // ------------------------------------------------------------------ northern-exp
  {
    id: 'northern-exp',
    era: 'roc',
    title: { zh: '国共合作与北伐', en: 'The KMT–CPC alliance and the Northern Expedition' },
    span: [1924, 1928],
    question: {
      zh: '国共两党为什么能够合作？轰轰烈烈的国民革命又为什么在1927年失败了？',
      en: 'Why could the Kuomintang and the Communists work together, and why did their great National Revolution fail in 1927?',
    },
    answer: {
      zh: '共产党需要联合更广泛的革命力量，屡遭挫折的孙中山也愿意联俄、联共、扶助农工，两党在反帝反军阀的目标下合作，创办黄埔军校，北伐势如破竹。但国民党右派害怕工农运动壮大，蒋介石、汪精卫先后叛变革命，国共合作破裂，大革命失败。',
      en: 'The Communists needed wider allies, and Sun Yat-sen, after many setbacks, was ready to ally with Soviet Russia and the Communists and help workers and peasants. United against imperialism and the warlords, the parties founded the Whampoa Military Academy and the Northern Expedition swept north. But the Kuomintang right feared the rising workers and peasants; Chiang Kai-shek and then Wang Jingwei turned on the revolution, the alliance broke and the revolution failed.',
    },
    maps: [
      { year: 1924, label: { zh: '1924年 · 国共合作', en: '1924 · the alliance' } },
      { year: 1928, label: { zh: '1928年 · 东北易帜', en: '1928 · the Northeast changes flags' } },
    ],
    at: [114.5, 30, 42],
    background: [
      {
        year: 1924,
        text: {
          zh: '护法运动失败后，孙中山认识到依靠一派军阀去反对另一派军阀走不通，决心联俄、联共、扶助农工；中国共产党也认识到，要完成二大提出的任务，必须联合一切革命力量。在共产国际的帮助下，两党商定合作，共产党员以个人身份加入国民党。',
          en: 'After the Constitution Protection Movement failed, Sun Yat-sen saw that using one warlord against another led nowhere and resolved to ally with Soviet Russia and the Communists and help the workers and peasants; the Communists saw that to carry out the Second Congress’s task they had to unite all revolutionary forces. With the Comintern’s help the two parties agreed to cooperate, Communists joining the Kuomintang as individuals.',
        },
      },
      {
        text: {
          zh: '1924年1月，[[huangpu|国民党一大在广州召开]]，孙中山把三民主义发展为新三民主义，标志着第一次国共合作正式形成。同年创办黄埔军校，周恩来担任政治部主任，学校为革命培养了大批军事和政治人才。',
          en: 'In January 1924 [[huangpu|the Kuomintang’s First Congress met in Guangzhou]]; Sun recast his Three Principles of the People as the New Three Principles, and the first KMT–CPC alliance was formally made. That year the Whampoa Military Academy opened, with Zhou Enlai heading its political department, and it trained many military and political cadres for the revolution.',
        },
      },
    ],
    course: [
      {
        year: 1925,
        text: {
          zh: '1925年3月，[[l-roc-7|孙中山在北京逝世]]，临终仍嘱咐同志继续奋斗。同年，上海发生五卅惨案，引发[[l-roc-8|五卅运动]]，反帝浪潮席卷全国。广州国民政府统一了广东革命根据地，北伐的条件逐渐成熟。',
          en: 'In March 1925 [[l-roc-7|Sun Yat-sen died in Beijing]], urging his comrades on to the last. That year the May Thirtieth Massacre in Shanghai set off [[l-roc-8|the May Thirtieth Movement]], and anti-imperialist anger swept the country. The Nationalist government in Guangzhou unified its base in Guangdong, and the time for a northern campaign drew near.',
        },
      },
      {
        year: 1926,
        text: {
          zh: '1926年7月，国民革命军从广东[[beifa|出师北伐]]，矛头指向吴佩孚、孙传芳、张作霖三大军阀。共产党员叶挺率领的独立团作战勇猛，屡建奇功，所在的第四军赢得了“铁军”的称号。工农群众带路、送情报、运军需，北伐军不到半年就打到长江流域，消灭了吴佩孚、孙传芳的主力。',
          en: 'In July 1926 the National Revolutionary Army [[beifa|marched north from Guangdong]] against the three great warlords Wu Peifu, Sun Chuanfang and Zhang Zuolin. The Independent Regiment under the Communist Ye Ting fought with great courage and won victory after victory, and its Fourth Army earned the name “Iron Army”. Workers and peasants guided the troops, carried intelligence and hauled supplies; within half a year the army reached the Yangtze and broke the main forces of Wu and Sun.',
        },
      },
      {
        year: 1927,
        text: {
          zh: '就在革命胜利进军时，国民党右派害怕工农运动壮大。1927年4月12日，蒋介石在上海发动[[l-roc-9|四一二反革命政变]]，捕杀共产党员和革命群众，随后[[l-roc-11|在南京成立国民政府]]。7月15日，[[ep-july15|汪精卫在武汉“分共”]]，国共合作全面破裂，国民大革命失败。',
          en: 'As the revolution advanced, the Kuomintang right grew afraid of the rising workers and peasants. On 12 April 1927 Chiang Kai-shek staged [[l-roc-9|the April 12 counter-revolutionary coup]] in Shanghai, killing Communists and activists, and then [[l-roc-11|set up a Nationalist government in Nanjing]]. On 15 July [[ep-july15|Wang Jingwei broke with the Communists in Wuhan]]; the alliance collapsed and the National Revolution failed.',
        },
      },
    ],
    impact: [
      {
        year: 1928,
        text: {
          zh: '北伐沉重打击了北洋军阀的统治。1928年，国民党军队继续北进，张学良宣布[[m-roc-1928|东北易帜]]，改挂国民政府的旗帜，南京国民政府在形式上统一了全国。但大革命的失败使大批共产党员和工农群众惨遭杀害，革命转入低潮。',
          en: 'The Northern Expedition dealt the Beiyang warlords a heavy blow. In 1928 Kuomintang armies pressed on north, Zhang Xueliang [[m-roc-1928|brought the Northeast under the Nanjing flag]], and the Nanjing government united China in form. But the revolution’s defeat had cost the lives of many Communists, workers and peasants, and the revolution ebbed.',
        },
      },
      {
        text: {
          zh: '血的教训让共产党人认识到：没有自己掌握的革命武装，就只能任人宰割。中国共产党必须独立地领导武装斗争，走出一条新的革命道路。',
          en: 'The bloody lesson taught the Communists that without armed forces of their own they could only be slaughtered. The party had to lead armed struggle on its own and find a new road for the revolution.',
        },
      },
    ],
    events: ['huangpu', 'l-roc-7', 'l-roc-8', 'beifa', 'l-roc-9', 'l-roc-11', 'ep-july15', 'm-roc-1928'],
    people: [
      { name: { zh: '孙中山', en: 'Sun Yat-sen' }, role: { zh: '主持国民党一大，实现第一次国共合作', en: 'Led the KMT First Congress and made the first alliance' }, person: 'sunzhongshan' },
      { name: { zh: '周恩来', en: 'Zhou Enlai' }, role: { zh: '黄埔军校政治部主任', en: 'Head of Whampoa’s political department' }, person: 'zhouenlai' },
      { name: { zh: '叶挺', en: 'Ye Ting' }, role: { zh: '北伐中率领独立团屡建奇功，所在的第四军被誉为“铁军”', en: 'Led the Independent Regiment in the expedition; its Fourth Army was hailed as the “Iron Army”' }, person: 'yeting' },
      { name: { zh: '蒋介石', en: 'Chiang Kai-shek' }, role: { zh: '黄埔军校校长、北伐军总司令，发动四一二政变', en: 'Whampoa commandant and commander of the expedition; staged the April 12 coup' }, person: 'jiangjieshi' },
      { name: { zh: '汪精卫', en: 'Wang Jingwei' }, role: { zh: '武汉国民政府首脑，发动七一五政变', en: 'Head of the Wuhan government, who launched the July 15 coup' }, person: 'wangjingwei' },
    ],
    terms: [
      { term: { zh: '第一次国共合作', en: 'First United Front' }, def: { zh: '1924—1927年国民党和共产党为反对帝国主义和北洋军阀而进行的合作。', en: 'The 1924–27 cooperation of the Kuomintang and the Communists against imperialism and the Beiyang warlords.' } },
      { term: { zh: '新三民主义', en: 'New Three Principles' }, def: { zh: '孙中山在国民党一大上重新解释的三民主义，成为国共合作的政治基础。', en: 'Sun Yat-sen’s reinterpretation of his Three Principles at the KMT First Congress, the political basis of the alliance.' } },
      { term: { zh: '国民大革命', en: 'National Revolution' }, def: { zh: '1924—1927年国共合作进行的反帝反封建革命，以北伐战争为高潮。', en: 'The anti-imperialist, anti-feudal revolution of the 1924–27 alliance, at its height in the Northern Expedition.' } },
    ],
    sources: [
      {
        quote: { zh: '升官发财，请往他处；贪生畏死，勿入斯门。', en: 'Those who seek promotion and wealth, go elsewhere; those who cling to life and fear death, enter not this gate.' },
        cite: { zh: '黄埔军校大门对联（1924年）', en: 'Couplet at the gate of the Whampoa Military Academy (1924)' },
        gloss: { zh: '对联表明军校要培养的是不图名利、不怕牺牲的革命军人，而不是旧式军阀的部下。', en: 'The school meant to train selfless revolutionary soldiers, not followers of the old warlords.' },
      },
      {
        quote: { zh: '现在革命尚未成功，凡我同志，务须……继续努力，以求贯彻。', en: 'The revolution has not yet succeeded. All my comrades must … go on striving to carry it through.' },
        cite: { zh: '孙中山《总理遗嘱》（1925年）', en: 'Sun Yat-sen, Last Testament (1925)' },
        gloss: { zh: '孙中山临终嘱托继续革命，国共两党都以完成他的遗志为号召，推动了北伐。', en: 'Sun’s dying charge to carry on gave both parties a banner for the Northern Expedition.' },
      },
    ],
    causes: ['cpc-founding'],
    leads: ['red-army'],
    textbook: [{ book: 'g8a', unit: 5 }, { book: 'hs1', unit: 7 }],
    themes: ['change', 'unity'],
    checks: [
      {
        q: { zh: '第一次国共合作正式形成的标志是什么？', en: 'What marked the formal start of the first KMT–CPC alliance?' },
        options: [
          { zh: '中共一大召开', en: 'The CPC First Congress' },
          { zh: '黄埔军校创办', en: 'The founding of the Whampoa Academy' },
          { zh: '国民党一大召开', en: 'The Kuomintang First Congress' },
          { zh: '北伐战争开始', en: 'The start of the Northern Expedition' },
        ],
        answer: 2,
        why: { zh: '1924年1月国民党一大接受了新三民主义，确立了合作，黄埔军校和北伐都是合作的成果。', en: 'The January 1924 congress adopted the New Three Principles and sealed the alliance; Whampoa and the expedition were its fruits.' },
      },
      {
        q: { zh: '北伐军能在不到半年里打到长江流域，一个重要原因是什么？', en: 'One key reason the expedition reached the Yangtze within half a year?' },
        options: [
          { zh: '列强出兵援助北伐军', en: 'Foreign powers sent troops to help' },
          { zh: '国共合作，工农群众大力支持', en: 'The alliance, and strong support from workers and peasants' },
          { zh: '北洋军阀主动投降，交出了地盘', en: 'The warlords surrendered of their own accord and gave up their lands' },
          { zh: '清政府提供了武器', en: 'The Qing supplied weapons' },
        ],
        answer: 1,
        why: { zh: '北伐军中有大批共产党员和黄埔学生，工农群众带路、送情报、运军需，这是胜利进军的重要原因。', en: 'Communists and Whampoa cadets fought in its ranks, and workers and peasants guided and supplied it.' },
      },
      {
        q: { zh: '国民大革命失败的主要原因是什么？', en: 'What mainly caused the National Revolution to fail?' },
        options: [
          { zh: '北伐军被吴佩孚击败', en: 'Wu Peifu defeated the expedition' },
          { zh: '孙中山反对北伐', en: 'Sun Yat-sen opposed the expedition' },
          { zh: '中国共产党主动退出了国共合作和国民革命', en: 'The Communists left the alliance and the revolution of their own accord' },
          { zh: '国民党右派叛变革命，国共合作破裂', en: 'The KMT right turned on the revolution, breaking the alliance' },
        ],
        answer: 3,
        why: { zh: '四一二政变和七一五政变使国共合作全面破裂，大批共产党员和革命群众被杀害。', en: 'The April 12 and July 15 coups broke the alliance and killed many Communists and activists.' },
      },
    ],
  },

  // ------------------------------------------------------------------ red-army
  {
    id: 'red-army',
    era: 'roc',
    title: { zh: '从井冈山到长征', en: 'From Jinggangshan to the Long March' },
    span: [1927, 1936],
    question: {
      zh: '大革命失败后，中国共产党怎样在绝境中找到一条适合中国国情的革命道路？',
      en: 'After the revolution’s defeat in 1927, how did the Communist Party find, against the odds, a road to revolution that fitted China?',
    },
    answer: {
      zh: '南昌起义打响武装反抗的第一枪，八七会议确定土地革命和武装反抗的方针。毛泽东率秋收起义部队转向农村，建立井冈山根据地，开辟了农村包围城市、武装夺取政权的道路。第五次反“围剿”失败后红军长征，遵义会议挽救了党和红军，三大主力会师，革命转危为安。',
      en: 'The Nanchang Uprising fired the first shot of armed resistance, and the August 7 Meeting set the line of land revolution and armed struggle. Mao Zedong led the Autumn Harvest troops into the countryside and built the Jinggangshan base, opening the road of encircling the cities from the countryside and seizing power by arms. When the fifth campaign against encirclement failed the Red Army set out on the Long March; the Zunyi Conference saved the party and army, and the three main forces joined up. The revolution came through.',
    },
    maps: [
      { year: 1927, label: { zh: '1927年 · 南昌起义', en: '1927 · Nanchang Uprising' } },
      { year: 1936, label: { zh: '1936年 · 长征会师', en: '1936 · the armies join up' } },
    ],
    at: [110, 29, 46],
    background: [
      {
        year: 1927,
        text: {
          zh: '1927年8月1日，周恩来、贺龙、叶挺、朱德、刘伯承等领导[[nanchang|南昌起义]]，打响了武装反抗国民党反动派的第一枪，标志着中国共产党独立领导武装斗争、创建人民军队的开始。起义军南下广东时受挫，一部分由朱德、陈毅带领转战湘南。',
          en: 'On 1 August 1927 Zhou Enlai, He Long, Ye Ting, Zhu De, Liu Bocheng and others led [[nanchang|the Nanchang Uprising]], the first shot of armed resistance to the Kuomintang reactionaries and the start of the party leading armed struggle and building its own army. Heading south into Guangdong the rebels were defeated; part of them fought on into southern Hunan under Zhu De and Chen Yi.',
        },
      },
      {
        text: {
          zh: '几天后，中共中央在汉口召开[[ep-baqi|八七会议]]，确定了实行土地革命和武装反抗国民党反动统治的总方针。毛泽东在会上指出，政权是由枪杆子中取得的。会后，党在各地发动了一系列武装起义。',
          en: 'Days later the Central Committee held [[ep-baqi|the August 7 Meeting]] in Hankou and adopted the line of land revolution and armed resistance to Kuomintang rule. Mao Zedong told it that political power is won from the barrel of a gun. A series of armed uprisings followed.',
        },
      },
    ],
    course: [
      {
        year: 1927,
        text: {
          zh: '1927年9月，毛泽东领导湘赣边界秋收起义，攻打长沙受挫后，果断率部转向敌人力量薄弱的农村山区，建立了第一个农村革命根据地——[[jinggang|井冈山革命根据地]]。1928年朱德、陈毅率部到来，两军会师。红军打土豪、分田地，得到了农民的拥护。',
          en: 'In September 1927 Mao led the Autumn Harvest Uprising on the Hunan–Jiangxi border; checked before Changsha, he boldly turned his troops towards the countryside, where the enemy was weak, and built the first rural base, [[jinggang|the Jinggangshan base]]. In 1928 Zhu De and Chen Yi arrived and the two forces joined. The Red Army took land from the landlords and shared it out, winning the peasants’ support.',
        },
      },
      {
        year: 1931,
        text: {
          zh: '1929年[[gutian|古田会议]]确立了思想建党、政治建军的原则。毛泽东总结经验，逐步形成了农村包围城市、武装夺取政权的思想。各地根据地不断扩大，1931年[[ruijin|中华苏维埃共和国临时中央政府在瑞金成立]]。',
          en: 'In 1929 [[gutian|the Gutian Conference]] laid down the principles of building the party through ideology and the army through politics. Drawing on experience, Mao worked out the idea of encircling the cities from the countryside and seizing power by arms. The bases grew, and in 1931 [[ruijin|the Provisional Central Government of the Chinese Soviet Republic was set up at Ruijin]].',
        },
      },
      {
        year: 1935,
        text: {
          zh: '由于“左”倾错误的领导，第五次反“围剿”失败，1934年10月中央红军被迫[[long_march|开始长征]]。1935年1月[[zunyi|遵义会议]]事实上确立了毛泽东在党中央和红军的领导地位。此后红军四渡赤水、飞夺泸定桥、爬雪山过草地，1936年10月三大主力[[l-roc-18|在会宁等地会师]]。',
          en: 'Because of the leadership’s “Left” errors the fifth campaign against encirclement was lost, and in October 1934 the Central Red Army had to [[long_march|begin the Long March]]. In January 1935 [[zunyi|the Zunyi Conference]] in effect placed Mao at the head of the party centre and the army. The Red Army then crossed the Chishui River four times, took the Luding Bridge and crossed snow mountains and grasslands; in October 1936 the three main forces [[l-roc-18|joined up at Huining and nearby]].',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '遵义会议在最危急的关头挽救了党、挽救了红军、挽救了中国革命，是党的历史上一个生死攸关的转折点。长征的胜利保存了革命的骨干力量，不怕牺牲、艰苦奋斗的长征精神成为宝贵的精神财富。',
          en: 'At the moment of greatest danger the Zunyi Conference saved the party, the Red Army and the revolution: a life-or-death turning point in the party’s history. The Long March’s success preserved the revolution’s core, and its spirit of sacrifice and endurance became a lasting inheritance.',
        },
      },
      {
        text: {
          zh: '就在红军转战的这些年，日本已经侵占东北，又把手伸向华北。国共两党还在内战，中华民族却到了最危险的时候，停止内战、一致抗日成了全国人民的呼声。',
          en: 'In these same years Japan had seized the Northeast and was reaching for North China. While the two parties fought a civil war, the nation faced its gravest danger, and the whole country called for an end to the civil war and unity against Japan.',
        },
      },
    ],
    events: ['nanchang', 'ep-baqi', 'jinggang', 'gutian', 'ruijin', 'long_march', 'zunyi', 'l-roc-18'],
    people: [
      { name: { zh: '毛泽东', en: 'Mao Zedong' }, role: { zh: '领导秋收起义，创建井冈山根据地，遵义会议后进入党中央领导核心', en: 'Led the Autumn Harvest Uprising and built Jinggangshan; joined the party’s leading core after Zunyi' }, person: 'maozedong' },
      { name: { zh: '朱德', en: 'Zhu De' }, role: { zh: '参与领导南昌起义，率部上井冈山与毛泽东会师', en: 'A leader of the Nanchang Uprising who joined Mao at Jinggangshan' }, person: 'zhude' },
      { name: { zh: '陈毅', en: 'Chen Yi' }, role: { zh: '与朱德率南昌起义余部上井冈山会师', en: 'Led the Nanchang survivors with Zhu De to join Mao at Jinggangshan' }, person: 'chenyi' },
      { name: { zh: '周恩来', en: 'Zhou Enlai' }, role: { zh: '南昌起义的主要领导者', en: 'Chief leader of the Nanchang Uprising' }, person: 'zhouenlai' },
      { name: { zh: '贺龙', en: 'He Long' }, role: { zh: '参与领导南昌起义，后率红二方面军长征', en: 'A leader of the Nanchang Uprising, later of the Second Front Army on the march' }, person: 'helong' },
    ],
    terms: [
      { term: { zh: '农村包围城市', en: 'Encircling the cities from the countryside' }, def: { zh: '在敌人力量薄弱的农村建立根据地，积蓄力量，最后夺取城市、夺取全国政权的革命道路。', en: 'The road of building bases in the weakly held countryside, gathering strength, and finally taking the cities and national power.' } },
      { term: { zh: '土地革命', en: 'Land revolution' }, def: { zh: '没收地主土地分给农民，让农民获得土地，以此动员农民参加革命。', en: 'Taking landlords’ land and giving it to the peasants, to win them to the revolution.' } },
      { term: { zh: '长征', en: 'The Long March' }, def: { zh: '1934—1936年红军主力从南方各根据地向陕北的战略转移。', en: 'The Red Army’s strategic transfer of 1934–36 from the southern bases to northern Shaanxi.' } },
    ],
    sources: [
      {
        quote: { zh: '红军不怕远征难，万水千山只等闲。', en: 'The Red Army fears no hardship on the long march; ten thousand rivers, a thousand peaks are nothing.' },
        cite: { zh: '毛泽东《七律·长征》（1935年）', en: 'Mao Zedong, “The Long March” (poem, 1935)' },
        gloss: { zh: '诗句写出了红军在长征中不畏艰难险阻的英雄气概。', en: 'The lines capture the Red Army’s courage in the face of every hardship on the march.' },
      },
      {
        quote: { zh: '星星之火，可以燎原。', en: 'A single spark can start a prairie fire.' },
        cite: { zh: '毛泽东《星星之火，可以燎原》（1930年）', en: 'Mao Zedong, “A Single Spark Can Start a Prairie Fire” (1930)' },
        gloss: { zh: '毛泽东用它回答一些人对革命前途的悲观怀疑：小小的农村根据地终将发展成燎原之势。', en: 'Mao’s answer to those who doubted the revolution’s future: small rural bases would grow into a blaze.' },
      },
    ],
    causes: ['northern-exp'],
    leads: ['anti-japan-1'],
    textbook: [{ book: 'g8a', unit: 5 }, { book: 'hs1', unit: 7 }],
    themes: ['change'],
    checks: [
      {
        q: { zh: '哪一事件标志着中国共产党独立领导武装斗争、创建人民军队的开始？', en: 'Which event marks the start of the party leading armed struggle and building its own army?' },
        options: [
          { zh: '南昌起义', en: 'The Nanchang Uprising' },
          { zh: '秋收起义', en: 'The Autumn Harvest Uprising' },
          { zh: '八七会议', en: 'The August 7 Meeting' },
          { zh: '遵义会议', en: 'The Zunyi Conference' },
        ],
        answer: 0,
        why: { zh: '1927年8月1日南昌起义打响了第一枪，8月1日后来成为中国人民解放军建军节。', en: 'Nanchang on 1 August 1927 fired the first shot; 1 August became the army’s founding day.' },
      },
      {
        q: { zh: '秋收起义攻打长沙受挫后，毛泽东率部转向井冈山，这说明了什么？', en: 'After failing before Changsha, Mao turned to Jinggangshan. What does this show?' },
        options: [
          { zh: '大城市已经被共产党牢牢控制', en: 'The Communists already held the big cities firmly' },
          { zh: '在敌人薄弱的农村建立根据地更符合国情', en: 'Bases in the weakly held countryside suited China better' },
          { zh: '国民政府同意并支持工农革命军上井冈山', en: 'The Nationalist government agreed to the move and backed it' },
          { zh: '井冈山工业发达', en: 'Jinggangshan was industrialised' },
        ],
        answer: 1,
        why: { zh: '敌强我弱，城市是敌人统治的中心。转向农村，才能保存力量、发动农民，这是农村包围城市道路的起点。', en: 'The enemy was strong and held the cities; in the countryside the army could survive and rouse the peasants — the start of the rural road.' },
      },
      {
        q: { zh: '为什么说遵义会议是党的历史上生死攸关的转折点？', en: 'Why is the Zunyi Conference called a life-or-death turning point?' },
        options: [
          { zh: '它在瑞金宣告了中华苏维埃共和国的成立', en: 'It proclaimed the Chinese Soviet Republic at Ruijin' },
          { zh: '它实现了第二次国共合作', en: 'It made the second KMT–CPC alliance' },
          { zh: '在危急关头确立毛泽东的领导，挽救了党和红军', en: 'In a crisis it put Mao in the lead and saved the party and army' },
          { zh: '它宣布长征已经胜利结束，红军三大主力在会宁会师', en: 'It declared the Long March won as the three Red Armies met at Huining' },
        ],
        answer: 2,
        why: { zh: '第五次反“围剿”失败后红军损失惨重，遵义会议纠正了错误的军事指挥，红军从此转危为安。', en: 'After the fifth campaign’s heavy losses, Zunyi corrected the wrong military command and the army came through.' },
      },
    ],
  },

  // ------------------------------------------------------------------ anti-japan-1
  {
    id: 'anti-japan-1',
    era: 'roc',
    title: { zh: '从九一八事变到全面抗战', en: 'From the Mukden Incident to all-out war' },
    span: [1931, 1937],
    question: {
      zh: '日本怎样一步步扩大对中国的侵略？中国又是怎样从内战走向全民族团结抗战的？',
      en: 'How did Japan widen its aggression step by step, and how did China move from civil war to a united national resistance?',
    },
    answer: {
      zh: '日本从九一八事变侵占东北，到策动华北事变，民族危机步步加深。全国人民要求停止内战、一致抗日，一二·九运动掀起救亡高潮。西安事变和平解决，十年内战基本结束；七七事变后国共再次合作，全民族抗战开始。',
      en: 'From seizing the Northeast in the Mukden Incident to engineering the North China Incident, Japan made the national crisis ever deeper. The people demanded an end to civil war and unity against Japan, and the December 9th Movement raised a new tide of resistance. The peaceful end of the Xi’an Incident all but ended ten years of civil war; after the Marco Polo Bridge Incident the two parties allied again and the whole nation went to war.',
    },
    maps: [
      { year: 1931, label: { zh: '1931年 · 九一八事变', en: '1931 · Mukden Incident' } },
      { year: 1937, label: { zh: '1937年 · 七七事变', en: '1937 · Marco Polo Bridge' } },
    ],
    at: [117, 37, 44],
    background: [
      {
        year: 1931,
        text: {
          zh: '日本资源匮乏，早就把中国东北看作对外扩张的目标。1929年爆发的世界经济危机沉重打击了日本，日本企图通过侵略中国摆脱危机。当时国民政府正集中兵力“围剿”红军，对日本的侵略采取了不抵抗政策。',
          en: 'Japan, poor in resources, had long eyed China’s Northeast. The world economic crisis that began in 1929 hit Japan hard, and it sought a way out through aggression against China. The Nationalist government, then massing its troops against the Red Army, met Japan’s aggression with a policy of non-resistance.',
        },
      },
      {
        text: {
          zh: '1931年9月18日夜，日本关东军炸毁沈阳北大营附近柳条湖的一段铁路，反诬中国军队所为，随即进攻北大营，[[sept18|九一八事变]]爆发。不到半年，东北三省全部沦陷。1932年，日本扶植清朝末代皇帝溥仪建立[[l-roc-15|伪满洲国]]。',
          en: 'On the night of 18 September 1931 Japan’s Kwantung Army blew up a stretch of railway at Liutiaohu near the Beidaying barracks outside Shenyang, blamed Chinese troops and attacked: [[sept18|the Mukden Incident]]. In under half a year all three northeastern provinces fell. In 1932 Japan set up the last Qing emperor, Puyi, at the head of [[l-roc-15|the puppet state of Manchukuo]].',
        },
      },
    ],
    course: [
      {
        year: 1932,
        text: {
          zh: '东北人民没有屈服，东北义勇军和后来杨靖宇等领导的东北抗日联军在白山黑水间坚持斗争，中国的局部抗战从九一八事变开始。1932年日军又进攻上海，十九路军奋起抵抗，这就是[[l-roc-16|一·二八事变]]。',
          en: 'The people of the Northeast did not give in: volunteer armies and later the Northeast Anti-Japanese United Army under Yang Jingyu and others fought on in the mountains and forests. China’s regional resistance had begun with the Mukden Incident. In 1932 Japanese forces attacked Shanghai and the Nineteenth Route Army fought back: [[l-roc-16|the January 28 Incident]].',
        },
      },
      {
        year: 1935,
        text: {
          zh: '1935年，日本又策动“华北事变”，妄图把华北变成第二个“满洲国”。12月9日，北平学生举行抗日救国示威游行，喊出“停止内战，一致对外”，[[dec9|一二·九运动]]掀起了全国抗日救亡运动的新高潮。中国共产党也提出建立抗日民族统一战线的主张。',
          en: 'In 1935 Japan engineered the North China Incident, aiming to make North China a second Manchukuo. On 9 December students in Beiping (as Beijing was then called) marched to save the nation, crying “stop the civil war, unite against the foreign enemy”, and [[dec9|the December 9th Movement]] raised a new national tide of resistance. The Communist Party called for an anti-Japanese national united front.',
        },
      },
      {
        year: 1936,
        text: {
          zh: '1936年12月12日，张学良、杨虎城在西安扣押了前来督促“剿共”的蒋介石，“兵谏”逼他抗日，[[xian_incident|西安事变]]爆发。中国共产党从民族大义出发，派周恩来等前往调停，促成事变和平解决。1937年7月7日，日军进攻卢沟桥，[[july7|七七事变]]爆发。',
          en: 'On 12 December 1936 Zhang Xueliang and Yang Hucheng detained Chiang Kai-shek, who had come to Xi’an to press the campaign against the Communists, to force him to resist Japan: [[xian_incident|the Xi’an Incident]]. Putting the nation first, the Communist Party sent Zhou Enlai and others to mediate and helped settle it peacefully. On 7 July 1937 Japanese troops attacked at the Marco Polo Bridge: [[july7|the July 7 Incident]].',
        },
      },
    ],
    impact: [
      {
        year: 1937,
        text: {
          zh: '西安事变的和平解决使十年内战基本结束，成为时局转换的枢纽。七七事变标志着日本全面侵华战争的开始，也是中国全民族抗战的开始。不久国共第二次合作，抗日民族统一战线正式形成。',
          en: 'The peaceful settlement at Xi’an all but ended ten years of civil war and turned the course of events. The July 7 Incident began Japan’s all-out invasion and China’s national war of resistance. Soon the two parties allied a second time and the anti-Japanese national united front was formally made.',
        },
      },
      {
        text: {
          zh: '面对一个工业和军事远比自己强大的敌人，刚刚团结起来的中国能不能坚持下去？又要靠什么才能最终取得胜利？这成了全民族共同面对的考验。',
          en: 'Facing an enemy far stronger in industry and arms, could a united China hold out, and how could it win? That was the test the whole nation now faced.',
        },
      },
    ],
    events: ['sept18', 'l-roc-15', 'l-roc-16', 'dec9', 'xian_incident', 'july7'],
    people: [
      { name: { zh: '杨靖宇', en: 'Yang Jingyu' }, role: { zh: '东北抗日联军将领，在东北坚持抗战直至牺牲', en: 'Commander of the Northeast Anti-Japanese United Army, who fought on until he was killed' }, person: 'yangjingyu' },
      { name: { zh: '张学良', en: 'Zhang Xueliang' }, role: { zh: '东北军将领，发动西安事变', en: 'Commander of the Northeastern Army; launched the Xi’an Incident' }, person: 'zhangxueliang' },
      { name: { zh: '杨虎城', en: 'Yang Hucheng' }, role: { zh: '西北军将领，与张学良共同发动西安事变', en: 'Commander of the Northwestern Army; launched the Xi’an Incident with Zhang' }, person: 'yanghucheng' },
      { name: { zh: '周恩来', en: 'Zhou Enlai' }, role: { zh: '赴西安调停，促成西安事变和平解决', en: 'Went to Xi’an and helped settle the incident peacefully' }, person: 'zhouenlai' },
    ],
    terms: [
      { term: { zh: '局部抗战', en: 'Regional resistance' }, def: { zh: '从1931年九一八事变到1937年七七事变之间，中国军民在东北、上海、华北等局部地区进行的抗日斗争。', en: 'Chinese resistance in the Northeast, Shanghai, North China and elsewhere between the 1931 Mukden Incident and the 1937 July 7 Incident.' } },
      { term: { zh: '华北事变', en: 'North China Incident' }, def: { zh: '1935年日本策动华北脱离中国中央政府、企图独占华北的一系列事件。', en: 'Japan’s moves of 1935 to detach North China from the central government and take it for itself.' } },
      { term: { zh: '抗日民族统一战线', en: 'Anti-Japanese national united front' }, def: { zh: '以国共合作为基础、联合各阶级各党派共同抗日的统一战线。', en: 'The alliance of all classes and parties against Japan, built on KMT–CPC cooperation.' } },
    ],
    sources: [
      {
        quote: { zh: '平津危急！华北危急！中华民族危急！', en: 'Beiping and Tianjin are in danger! North China is in danger! The Chinese nation is in danger!' },
        cite: { zh: '中共中央《为日军进攻卢沟桥通电》（1937年7月8日）', en: 'CPC Central Committee, Telegram on the Japanese Attack on the Marco Polo Bridge (8 July 1937)' },
        gloss: { zh: '七七事变第二天，中共中央通电全国，号召全民族团结起来抗战。', en: 'The day after the attack the party called on the whole nation to unite and fight.' },
      },
    ],
    causes: ['red-army'],
    leads: ['anti-japan-2'],
    textbook: [{ book: 'g8a', unit: 6 }, { book: 'hs1', unit: 8 }],
    themes: ['unity'],
    checks: [
      {
        q: { zh: '中国局部抗战开始的标志是什么？', en: 'What marks the start of China’s regional resistance?' },
        options: [
          { zh: '七七事变', en: 'The July 7 Incident' },
          { zh: '一·二八事变', en: 'The January 28 Incident' },
          { zh: '九一八事变', en: 'The Mukden Incident' },
          { zh: '华北事变', en: 'The North China Incident' },
        ],
        answer: 2,
        why: { zh: '1931年九一八事变后东北军民奋起抗日，局部抗战开始；七七事变则是全民族抗战的开始。', en: 'Resistance began in the Northeast after 18 September 1931; 7 July 1937 began the national war.' },
      },
      {
        q: { zh: '西安事变和平解决的主要意义是什么？', en: 'What was the main significance of the peaceful settlement at Xi’an?' },
        options: [
          { zh: '十年内战基本结束，成为时局转换的枢纽', en: 'It all but ended ten years of civil war and turned the course of events' },
          { zh: '标志着全民族抗战开始，国共第二次合作形成', en: 'It began the national war of resistance and formed the second KMT–CPC alliance' },
          { zh: '东北三省被收复', en: 'The Northeast was recovered' },
          { zh: '抗日战争取得胜利', en: 'The war against Japan was won' },
        ],
        answer: 0,
        why: { zh: '事变和平解决后国共停止内战，为第二次合作创造了条件。全民族抗战开始于七七事变。', en: 'Afterwards the parties stopped fighting each other, opening the way to a second alliance. National resistance began on 7 July 1937.' },
      },
      {
        q: { zh: '一二·九运动喊出“停止内战，一致对外”，这反映了什么？', en: 'The December 9th Movement cried “stop the civil war, unite against the foreign enemy”. What does this show?' },
        options: [
          { zh: '学生要求恢复帝制', en: 'Students wanted the monarchy back' },
          { zh: '民族危机加深，全国人民要求团结抗日', en: 'A deepening crisis made the people demand unity against Japan' },
          { zh: '国共两党已经正式合作，共同抗击日本侵略', en: 'The two parties had already formally allied to resist Japan together' },
          { zh: '日本已经停止了对华北的侵略', en: 'Japan had already halted its advance into North China' },
        ],
        answer: 1,
        why: { zh: '华北事变后中日民族矛盾上升，团结抗日成为全国人民最迫切的要求。', en: 'After the North China Incident the conflict with Japan came first, and unity against it was the people’s most urgent demand.' },
      },
    ],
  },

  // ------------------------------------------------------------------ anti-japan-2
  {
    id: 'anti-japan-2',
    era: 'roc',
    title: { zh: '中华民族的抗日战争', en: 'The Chinese nation’s War of Resistance' },
    span: [1937, 1945],
    question: {
      zh: '面对强大的日本侵略者，中国为什么能坚持八年全面抗战并最终取得胜利？',
      en: 'Facing a powerful Japanese invader, how could China hold out through eight years of all-out war and finally win?',
    },
    answer: {
      zh: '国共合作形成抗日民族统一战线，国民党领导的正面战场和共产党领导的敌后战场相互配合，粉碎了日本速战速决的企图，使战争转入相持；中国共产党坚持全面抗战路线，成为全民族抗战的中流砥柱；全民族团结、持久作战，又得到世界反法西斯力量的支持，中国终于在1945年取得完全胜利，收复了台湾。',
      en: 'The KMT–CPC alliance formed a national united front. The Nationalist-led front lines and the Communist-led fronts behind enemy lines worked together, wrecked Japan’s hope of a quick war and forced a stalemate; the Communist Party, holding to a war waged by the whole people, became the mainstay of the national resistance. United and fighting a long war, with support from the world’s anti-fascist forces, China won complete victory in 1945 and recovered Taiwan.',
    },
    maps: [
      { year: 1937, label: { zh: '1937年 · 全面抗战爆发', en: '1937 · all-out war' } },
      { year: 1940, label: { zh: '1940年 · 战略相持', en: '1940 · stalemate' } },
      { year: 1945, label: { zh: '1945年 · 抗战胜利', en: '1945 · victory' } },
    ],
    at: [112, 32, 50],
    background: [
      {
        year: 1937,
        text: {
          zh: '[[july7|七七事变]]后，日本扬言“三个月灭亡中国”。中国以全民族抗战作出回答：国民政府军队在正面战场组织大规模会战；红军主力改编为八路军，南方红军游击队改编为新四军，开赴抗日前线。',
          en: 'After [[july7|the July 7 Incident]] Japan boasted it would conquer China in three months. China answered with a national war: Nationalist armies fought great battles on the front lines, while the main Red Army became the Eighth Route Army and the southern Red guerrillas the New Fourth Army, and they marched to the front.',
        },
      },
      {
        text: {
          zh: '日本是工业强国，军队装备精良；中国是落后的农业国，武器很差。但中国地大、人多、兵多，进行的是正义的反侵略战争，能得到世界的同情和援助。1938年毛泽东发表《论持久战》，指出抗日战争是持久战，最后的胜利属于中国。',
          en: 'Japan was an industrial power with a well-equipped army; China was a backward farming country with poor weapons. But China was vast, populous and could field many soldiers, and it was fighting a just war against invasion that won the world’s sympathy and aid. In 1938 Mao Zedong’s On Protracted War argued that the war would be long and that final victory would be China’s.',
        },
      },
    ],
    course: [
      {
        year: 1937,
        text: {
          zh: '1937年8月[[songhu|淞沪会战]]爆发，中国军队在上海血战三个月，粉碎了日军“三个月灭亡中国”的狂言。9月八路军取得[[pingxingguan|平型关大捷]]。12月日军攻占南京，[[l-roc-21|制造了南京大屠杀]]，被杀害的中国军民达30万以上。',
          en: 'In August 1937 [[songhu|the Battle of Shanghai]] began; Chinese troops fought for three bloody months and shattered the boast of a three-month conquest. In September the Eighth Route Army won [[pingxingguan|the victory at Pingxingguan]]. In December Japanese troops took Nanjing and [[l-roc-21|committed the Nanjing Massacre]], killing more than 300,000 Chinese soldiers and civilians.',
        },
      },
      {
        year: 1938,
        text: {
          zh: '1938年春，李宗仁指挥中国军队在[[taierzhuang|台儿庄战役]]中歼灭日军1万余人，取得全国抗战以来正面战场的最大胜利。同年[[l-roc-22|武汉会战]]后，日军已无力发动大规模的战略进攻，抗战进入战略相持阶段，日军把主要兵力转向敌后战场。相持阶段里正面战场仍在坚持抗战，1940年国民党将领张自忠在枣宜会战中壮烈殉国。',
          en: 'In spring 1938 Li Zongren’s armies destroyed more than ten thousand Japanese troops at [[taierzhuang|Taierzhuang]], the greatest victory on the front lines since the war began. After [[l-roc-22|the Battle of Wuhan]] that year Japan could no longer mount large strategic offensives; the war entered a stalemate, and Japan turned its main forces against the resistance behind its own lines. The front lines still held during the stalemate; in 1940 the Nationalist general Zhang Zizhong fell in battle at Zaoyang–Yichang.',
        },
      },
      {
        year: 1940,
        text: {
          zh: '八路军、新四军深入敌后，发动群众开展游击战，建立抗日根据地。1940年彭德怀指挥[[baituan|百团大战]]，沉重打击了日军。1942年[[yuanzheng|中国远征军入缅作战]]，与盟军并肩抗日。1945年8月15日，日本宣布无条件投降，[[victory1945|抗日战争取得胜利]]。',
          en: 'The Eighth Route and New Fourth Armies went deep behind enemy lines, roused the people to guerrilla war and built resistance bases. In 1940 Peng Dehuai led [[baituan|the Hundred Regiments Offensive]], a heavy blow to the Japanese. In 1942 [[yuanzheng|the Chinese Expeditionary Force entered Burma]] to fight beside the Allies. On 15 August 1945 Japan announced its unconditional surrender: [[victory1945|the war was won]].',
        },
      },
    ],
    impact: [
      {
        year: 1945,
        text: {
          zh: '抗日战争是近代以来中国人民反抗外敌入侵第一次取得完全胜利的民族解放战争。1945年10月，中国政府[[l-roc-29|在台北接受日本投降]]，被日本侵占50年的台湾回到祖国怀抱。中国战场是世界反法西斯战争的东方主战场，为世界反法西斯战争的胜利作出了重大贡献。',
          en: 'The War of Resistance was the first war of national liberation in modern times in which the Chinese people won complete victory over a foreign invader. In October 1945 the Chinese government [[l-roc-29|accepted Japan’s surrender in Taipei]], and Taiwan, held by Japan for fifty years, returned to the motherland. China was the main Eastern theatre of the world war against fascism and made a great contribution to its victory.',
        },
      },
      {
        text: {
          zh: '胜利来之不易，人民渴望和平、建设新的国家。可是抗战胜利后中国要走什么道路、建立什么样的国家，国共两党有着截然不同的回答。',
          en: 'Victory had been dearly won, and the people longed for peace and a new country. But on what road China should take after the war, and what kind of state it should build, the two parties had sharply different answers.',
        },
      },
    ],
    events: ['july7', 'songhu', 'pingxingguan', 'l-roc-21', 'taierzhuang', 'l-roc-22', 'baituan', 'yuanzheng', 'victory1945', 'l-roc-29'],
    people: [
      { name: { zh: '李宗仁', en: 'Li Zongren' }, role: { zh: '第五战区司令长官，指挥台儿庄战役', en: 'Commander of the Fifth War Zone; directed Taierzhuang' }, person: 'lizongren' },
      { name: { zh: '张自忠', en: 'Zhang Zizhong' }, role: { zh: '国民党将领，1940年在抗日前线殉国', en: 'Nationalist general killed at the front in 1940' }, person: 'zhangzizhong' },
      { name: { zh: '彭德怀', en: 'Peng Dehuai' }, role: { zh: '八路军副总指挥，指挥百团大战', en: 'Deputy commander of the Eighth Route Army; led the Hundred Regiments Offensive' }, person: 'pengdehuai' },
      { name: { zh: '毛泽东', en: 'Mao Zedong' }, role: { zh: '发表《论持久战》，指明抗战的道路', en: 'Wrote On Protracted War, charting the way to victory' }, person: 'maozedong' },
    ],
    terms: [
      { term: { zh: '正面战场', en: 'Front-line theatre' }, def: { zh: '国民党军队在日军正面进攻方向上组织大规模会战的战场。', en: 'Where Nationalist armies fought great set battles against the main Japanese advances.' } },
      { term: { zh: '敌后战场', en: 'Theatre behind enemy lines' }, def: { zh: '共产党领导的八路军、新四军等在日军占领区开展游击战、建立根据地的战场。', en: 'Where the Communist-led Eighth Route and New Fourth Armies waged guerrilla war and built bases in occupied areas.' } },
      { term: { zh: '战略相持阶段', en: 'Strategic stalemate' }, def: { zh: '1938年武汉会战后，日军无力大规模进攻、中国也暂时无力反攻的阶段。', en: 'The phase after the Battle of Wuhan in 1938, when Japan could not mount large offensives and China could not yet counter-attack.' } },
    ],
    sources: [
      {
        quote: { zh: '战争的伟力之最深厚的根源，存在于民众之中。', en: 'The deepest source of the power of war lies in the people.' },
        cite: { zh: '毛泽东《论持久战》（1938年）', en: 'Mao Zedong, On Protracted War (1938)' },
        gloss: { zh: '中国武器落后，但只要动员全体民众持久作战，就能战胜强敌。', en: 'China’s weapons were poor, but a whole people mobilised for a long war could beat a strong enemy.' },
      },
    ],
    causes: ['anti-japan-1'],
    leads: ['liberation-war'],
    textbook: [{ book: 'g8a', unit: 6 }, { book: 'hs1', unit: 8 }],
    themes: ['unity'],
    checks: [
      {
        q: { zh: '哪一场战役粉碎了日军“三个月灭亡中国”的狂言？', en: 'Which battle shattered Japan’s boast of conquering China in three months?' },
        options: [
          { zh: '平型关大捷', en: 'Pingxingguan' },
          { zh: '淞沪会战', en: 'The Battle of Shanghai' },
          { zh: '台儿庄战役', en: 'Taierzhuang' },
          { zh: '百团大战', en: 'The Hundred Regiments Offensive' },
        ],
        answer: 1,
        why: { zh: '1937年8月起中国军队在上海血战三个月，日本速战速决的计划落空。', en: 'From August 1937 Chinese troops held Shanghai for three months, and Japan’s quick war failed.' },
      },
      {
        q: { zh: '中国人民抗日战争胜利最主要的原因是什么？', en: 'What was the main reason China won the war?' },
        options: [
          { zh: '日本主动撤军', en: 'Japan withdrew of its own accord' },
          { zh: '中国的武器装备和工业实力超过日本', en: 'China’s arms and industry outmatched Japan’s' },
          { zh: '以国共合作为基础的全民族团结抗战', en: 'National unity in resistance, built on KMT–CPC cooperation' },
          { zh: '国民政府单独作战，没有外援', en: 'The Nationalist government fought alone, without any outside help' },
        ],
        answer: 2,
        why: { zh: '中国共产党发挥了中流砥柱作用，正面战场和敌后战场相互配合，全民族团结持久作战，是胜利的根本；国际援助也起了重要作用。', en: 'With the Communist Party as the mainstay, both theatres working together and a whole nation fighting a long war were the root of victory; foreign aid also mattered.' },
      },
      {
        q: { zh: '关于抗日战争胜利的意义，下列说法错误的是哪一项？', en: 'Which statement about the significance of victory is WRONG?' },
        options: [
          { zh: '近代以来中国反抗外敌入侵第一次取得完全胜利', en: 'China’s first complete victory over a foreign invader in modern times' },
          { zh: '台湾回到祖国怀抱', en: 'Taiwan returned to the motherland' },
          { zh: '为世界反法西斯战争胜利作出重大贡献', en: 'A great contribution to the world’s victory over fascism' },
          { zh: '中国从此彻底结束了半殖民地半封建社会', en: 'China thereby ended its semi-colonial, semi-feudal condition for good' },
        ],
        answer: 3,
        why: { zh: '抗战胜利后中国仍处于半殖民地半封建社会，直到1949年新中国成立才结束。', en: 'China stayed semi-colonial and semi-feudal after 1945; that ended only with the People’s Republic in 1949.' },
      },
    ],
  },

  // ------------------------------------------------------------------ liberation-war
  {
    id: 'liberation-war',
    era: 'roc',
    title: { zh: '人民解放战争', en: 'The War of Liberation' },
    span: [1945, 1949],
    question: {
      zh: '抗战胜利时国民党在兵力和装备上都占优势，为什么短短三年多就失去了大陆？',
      en: 'In 1945 the Kuomintang had more troops and better arms. Why did it lose the mainland in little more than three years?',
    },
    answer: {
      zh: '国民党坚持独裁、发动内战，失去了民心；中国共产党争取和平，在解放区实行土地改革，得到亿万农民的支持。解放军先粉碎国民党的进攻，1947年转入战略进攻，又通过三大战役消灭国民党军主力，渡江战役推翻了国民党在大陆的统治。',
      en: 'The Kuomintang clung to dictatorship and started a civil war, and lost the people’s hearts; the Communists worked for peace and carried out land reform in their areas, winning the support of hundreds of millions of peasants. The People’s Liberation Army first broke the Kuomintang offensives, went over to the attack in 1947, destroyed the main Kuomintang armies in three great campaigns, and ended Kuomintang rule on the mainland by crossing the Yangtze.',
    },
    maps: [
      { year: 1946, label: { zh: '1946年 · 全面内战爆发', en: '1946 · civil war' } },
      { year: 1948, label: { zh: '1948年 · 三大战役', en: '1948 · the three campaigns' } },
      { year: 1949, label: { zh: '1949年 · 渡江战役', en: '1949 · crossing the Yangtze' } },
    ],
    at: [116, 34, 44],
    background: [
      {
        year: 1945,
        text: {
          zh: '抗战胜利后，全国人民渴望和平。蒋介石一面准备内战，一面三次电邀毛泽东到重庆谈判。1945年8月，毛泽东不顾个人安危前往重庆，经过四十多天的[[chongqing_talks|重庆谈判]]，两党签订《双十协定》，国民党表面上同意和平建国。',
          en: 'After the victory the whole country longed for peace. Chiang Kai-shek prepared for civil war while three times inviting Mao Zedong to talks in Chongqing. In August 1945 Mao went, at risk to his life; after more than forty days of [[chongqing_talks|talks in Chongqing]] the two parties signed the Double Tenth Agreement, and the Kuomintang agreed, on paper, to build the country in peace.',
        },
      },
      {
        year: 1946,
        text: {
          zh: '谈判让共产党赢得了人心，蒋介石却借机调兵。1946年6月，国民党军队大举[[m-roc-1946|围攻中原解放区]]，全面内战爆发。当时国民党军队约430万人，有美国援助的大批武器；人民解放军约127万人，装备落后。',
          en: 'The talks won the Communists public sympathy, while Chiang used the time to move his troops. In June 1946 Kuomintang armies [[m-roc-1946|attacked the Central Plains liberated area]] in force, and full civil war began. The Kuomintang had about 4.3 million troops and plentiful American arms; the People’s Liberation Army had about 1.27 million, poorly equipped.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '解放军不计较一城一地的得失，以消灭敌人的有生力量为主要目标，先后粉碎了国民党军队的全面进攻和对陕北、山东的重点进攻。在解放区，土地改革让农民分到了土地，农民踊跃参军、支援前线。',
          en: 'The PLA did not fight to hold any one town, but aimed to destroy the enemy’s fighting strength; it broke first the Kuomintang’s general offensive and then its focused attacks on northern Shaanxi and Shandong. In the liberated areas land reform gave peasants land, and they joined the army and supplied the front in great numbers.',
        },
      },
      {
        year: 1947,
        text: {
          zh: '1947年6月，刘伯承、邓小平率领晋冀鲁豫野战军主力强渡黄河，[[dabieshan|千里跃进大别山]]，像一把尖刀插入国民党统治区，揭开了人民解放军战略进攻的序幕。',
          en: 'In June 1947 Liu Bocheng and Deng Xiaoping led the main Shanxi–Hebei–Shandong–Henan field army across the Yellow River and [[dabieshan|struck five hundred kilometres south into the Dabie Mountains]], a dagger into Kuomintang territory that opened the PLA’s strategic offensive.',
        },
      },
      {
        year: 1948,
        text: {
          zh: '1948年9月起，解放军相继发动[[sanda|三大战役]]：[[m-roc-1948|辽沈战役]]解放东北全境，淮海战役以徐州为中心歼敌五十五万余人，平津战役中北平和平解放。三大战役基本消灭了国民党军队的主力。1949年4月，百万大军发起[[dujiang|渡江战役]]，23日解放南京。',
          en: 'From September 1948 the PLA fought [[sanda|three great campaigns]]: [[m-roc-1948|Liaoshen]] freed the whole Northeast, Huaihai around Xuzhou destroyed more than 550,000 enemy troops, and in Pingjin Beiping was freed peacefully. Together they wiped out the Kuomintang’s main forces. In April 1949 a million troops launched [[dujiang|the Yangtze crossing]] and took Nanjing on the 23rd.',
        },
      },
    ],
    impact: [
      {
        year: 1949,
        text: {
          zh: '南京解放，宣告了延续22年的国民党反动统治覆灭。解放战争的胜利是人心向背的结果：国民党的独裁、内战和腐败使它失去了民心，而中国共产党代表了最广大人民的利益。',
          en: 'The fall of Nanjing ended twenty-two years of reactionary Kuomintang rule. Victory came from where the people’s hearts lay: dictatorship, civil war and corruption cost the Kuomintang its support, while the Communist Party stood for the interests of the great majority.',
        },
      },
      {
        text: {
          zh: '1949年3月，中共七届二中全会在西柏坡召开，为建立新中国作了准备。国民党在大陆的统治已经崩溃，建立一个怎样的新国家，成了摆在中国人民面前的新任务。',
          en: 'In March 1949 the party’s Central Committee met at Xibaipo to prepare for a new China. Kuomintang rule on the mainland had collapsed; what kind of new state to build was the task now before the Chinese people.',
        },
      },
    ],
    events: ['chongqing_talks', 'm-roc-1946', 'dabieshan', 'sanda', 'm-roc-1948', 'dujiang'],
    people: [
      { name: { zh: '毛泽东', en: 'Mao Zedong' }, role: { zh: '赴重庆谈判，指挥解放战争', en: 'Went to the Chongqing talks and directed the war' }, person: 'maozedong' },
      { name: { zh: '刘伯承', en: 'Liu Bocheng' }, role: { zh: '与邓小平率军千里跃进大别山', en: 'Led the march into the Dabie Mountains with Deng Xiaoping' }, person: 'liubocheng' },
      { name: { zh: '邓小平', en: 'Deng Xiaoping' }, role: { zh: '与刘伯承率军千里跃进大别山', en: 'Led the march into the Dabie Mountains with Liu Bocheng' }, person: 'dengxiaoping' },
      { name: { zh: '蒋介石', en: 'Chiang Kai-shek' }, role: { zh: '国民党领导人，发动全面内战', en: 'Kuomintang leader who launched the civil war' }, person: 'jiangjieshi' },
    ],
    terms: [
      { term: { zh: '《双十协定》', en: 'Double Tenth Agreement' }, def: { zh: '1945年10月10日国共两党在重庆谈判后签订的协定，国民党表示同意和平建国。', en: 'Signed by the two parties on 10 October 1945 after the Chongqing talks; the Kuomintang agreed to peaceful nation-building.' } },
      { term: { zh: '战略进攻', en: 'Strategic offensive' }, def: { zh: '解放军把战争引向国民党统治区、由防御转为进攻的阶段，以挺进大别山为开端。', en: 'The phase when the PLA turned from defence to attack and carried the war into Kuomintang areas, starting with the Dabie march.' } },
      { term: { zh: '三大战役', en: 'The three great campaigns' }, def: { zh: '1948年9月至1949年1月的辽沈、淮海、平津战役，基本消灭了国民党军队主力。', en: 'The Liaoshen, Huaihai and Pingjin campaigns of September 1948 – January 1949, which destroyed the main Kuomintang armies.' } },
    ],
    sources: [
      {
        quote: { zh: '钟山风雨起苍黄，百万雄师过大江。', en: 'A storm sweeps over Zhongshan; a million brave soldiers have crossed the great river.' },
        cite: { zh: '毛泽东《七律·人民解放军占领南京》（1949年）', en: 'Mao Zedong, “The PLA Captures Nanjing” (poem, 1949)' },
        gloss: { zh: '“钟山”代指南京。诗句写的是渡江战役胜利、国民党统治中心南京被解放。', en: 'Zhongshan stands for Nanjing: the lines celebrate the crossing and the fall of the Kuomintang capital.' },
      },
    ],
    causes: ['anti-japan-2'],
    leads: ['prc-founding'],
    textbook: [{ book: 'g8a', unit: 7 }, { book: 'hs1', unit: 8 }],
    themes: ['unity', 'change'],
    checks: [
      {
        q: { zh: '揭开人民解放军战略进攻序幕的是哪一事件？', en: 'Which event opened the PLA’s strategic offensive?' },
        options: [
          { zh: '重庆谈判', en: 'The Chongqing talks' },
          { zh: '辽沈战役解放东北全境', en: 'The Liaoshen campaign freeing the whole Northeast' },
          { zh: '刘邓大军挺进大别山', en: 'Liu and Deng’s march into the Dabie Mountains' },
          { zh: '渡江战役解放南京', en: 'The Yangtze crossing that took Nanjing' },
        ],
        answer: 2,
        why: { zh: '1947年6月刘邓大军千里跃进大别山，把战争引向国民党统治区。', en: 'In June 1947 Liu and Deng carried the war into Kuomintang territory.' },
      },
      {
        q: { zh: '三大战役的主要意义是什么？', en: 'What was the main significance of the three great campaigns?' },
        options: [
          { zh: '基本消灭了国民党军队的主力', en: 'They wiped out the main Kuomintang forces' },
          { zh: '彻底推翻了国民党在大陆的统治', en: 'They ended Kuomintang rule on the mainland' },
          { zh: '实现了国共第二次合作', en: 'They made the second KMT–CPC alliance' },
          { zh: '结束了抗日战争', en: 'They ended the war against Japan' },
        ],
        answer: 0,
        why: { zh: '三大战役消灭了国民党军主力，为解放全中国奠定了基础；推翻国民党统治的标志是渡江战役后南京解放。', en: 'They destroyed the main armies and laid the basis for liberating China; the end of Kuomintang rule came with Nanjing’s fall after the crossing.' },
      },
      {
        q: { zh: '国民党兵力装备占优却很快失败，根本原因是什么？', en: 'Why, at root, did the better-armed Kuomintang lose so fast?' },
        options: [
          { zh: '美国援助太少', en: 'Too little American aid' },
          { zh: '坚持独裁和内战，失去了民心', en: 'Dictatorship and civil war cost it the people’s support' },
          { zh: '军队人数始终比解放军少', en: 'It had fewer troops than the PLA from the start' },
          { zh: '国民党主动把政权让给了共产党', en: 'It handed over power to the Communists of its own free will' },
        ],
        answer: 1,
        why: { zh: '国民党军队起初人数和装备都占优，美国也给予大量援助；它失败的根本在于失去了人民的支持。', en: 'It began with more men and arms and much American aid; it lost because it lost the people.' },
      },
    ],
  },

  // ------------------------------------------------------------------ modern-society
  {
    id: 'modern-society',
    era: 'roc',
    title: { zh: '近代的经济、社会与文化', en: 'Modern economy, society and culture' },
    span: [1840, 1949],
    question: {
      zh: '从鸦片战争到新中国成立，中国人的经济生活、交通通讯和教育文化发生了哪些变化？这些变化是怎样发生的？',
      en: 'Between the Opium War and 1949, how did Chinese economic life, transport and communications, education and culture change — and what drove those changes?',
    },
    answer: {
      zh: '外国商品的涌入冲击了自给自足的自然经济，洋务运动开启了中国的近代化，甲午战后“实业救国”推动民族工业兴起。轮船、铁路、电报改变了出行和通讯；废科举、办学堂、出版新书和新文化运动更新了教育和思想，社会习俗也随之变化。但这些变化主要集中在沿海和城市。',
      en: 'Foreign goods undermined the self-sufficient farm economy, the Self-Strengthening Movement began China’s modernisation, and after 1895 “saving the nation through industry” spurred native industry. Steamships, railways and the telegraph changed travel and communication; the end of the examinations, new schools, new publishing and the New Culture Movement renewed education and thought, and customs changed too. But the changes were concentrated on the coast and in the cities.',
    },
    maps: [
      { year: 1872, label: { zh: '1872年 · 洋务企业', en: '1872 · Self-Strengthening enterprises' } },
      { year: 1912, label: { zh: '1912年 · 民国初年', en: '1912 · the early Republic' } },
    ],
    at: [117, 34, 40],
    background: [
      {
        year: 1865,
        text: {
          zh: '鸦片战争后，外国廉价的机制棉纱、棉布大量涌入，冲击了男耕女织的自然经济。为了“自强”“求富”，洋务派兴办近代工业，李鸿章创办的[[l-qing-34|江南制造总局]]、[[l-qing-36|轮船招商局]]等相继出现，[[l-qing-37|唐胥铁路]]也建成通车，中国的近代化由此起步。',
          en: 'After the Opium War cheap machine-made yarn and cloth poured in from abroad and undercut the household economy of men farming and women weaving. Seeking “self-strengthening” and “wealth”, reformers built modern industry: Li Hongzhang’s [[l-qing-34|Jiangnan Arsenal]], [[l-qing-36|China Merchants Steam Navigation Company]] and others appeared, [[l-qing-37|the Tangshan–Xugezhuang railway]] opened, and China’s modernisation began.',
        },
      },
      {
        year: 1899,
        text: {
          zh: '甲午战争后，清政府放宽了民间设厂的限制，一批爱国人士提出“实业救国”。状元[[zhang_jian|张謇]]在家乡南通创办大生纱厂，又兴办学校。第一次世界大战期间，欧洲列强忙于战争，暂时放松了对中国的经济侵略，民族工业迎来了发展的“短暂的春天”。',
          en: 'After the war of 1894–95 the Qing eased limits on private factories, and patriots called for “saving the nation through industry”. The top examination graduate [[zhang_jian|Zhang Jian]] founded the Dasheng cotton mill and schools in his home town of Nantong. During the First World War the European powers, busy fighting, eased their economic aggression against China, and native industry enjoyed a “brief spring”.',
        },
      },
    ],
    course: [
      {
        year: 1905,
        text: {
          zh: '新式出版和教育兴起。1897年[[commercial_press|商务印书馆]]在上海创办，出版新式教科书；次年[[jingshi_dxt|京师大学堂]]创办，后来改名为北京大学。1905年清政府[[keju_end|废除科举制]]，推广新式学堂，读书人不再只为科举攻读经书。',
          en: 'New publishing and schooling rose. [[commercial_press|The Commercial Press]] was founded in Shanghai in 1897 and published modern textbooks; the next year [[jingshi_dxt|the Imperial University of Peking]] opened, later renamed Peking University. In 1905 the Qing [[keju_end|abolished the civil examinations]] and spread new schools, and scholars no longer studied the classics only for the exams.',
        },
      },
      {
        year: 1909,
        text: {
          zh: '交通也在改变，轮船、火车逐渐成为人们出行和运货的新方式。1909年[[jingzhang|京张铁路]]建成通车，这是詹天佑主持修建、中国人自行设计和建造的第一条铁路干线。电报、电话也开始使用，消息传递比以前快得多。',
          en: 'Transport changed as steamships and trains became new ways to travel and move goods. In 1909 [[jingzhang|the Beijing–Zhangjiakou railway]] opened, built under Zhan Tianyou — the first trunk line designed and built by Chinese. The telegraph and telephone came into use, and news travelled far faster than before.',
        },
      },
      {
        year: 1912,
        text: {
          zh: '[[roc_found|中华民国成立]]后，政府提倡剪辫、禁止缠足，废除跪拜礼，改称“先生”“君”，中山装、西装逐渐流行。[[xinwenhua|新文化运动]]提倡白话文和新道德，进一步冲击了旧礼俗。报纸、电影也走进了城市居民的生活。',
          en: 'Once [[roc_found|the Republic was founded]] the government urged men to cut their queues, banned foot-binding and abolished the kowtow, and people now called one another “Mr” (xiansheng or jun); Sun Yat-sen suits and Western suits caught on. [[xinwenhua|The New Culture Movement]] championed the vernacular and a new morality and further shook old customs. Newspapers and films entered city life.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '这些变化推动了中国社会的近代化，人们的生活方式和思想观念越来越开放。但在帝国主义和封建势力的压迫下，民族工业始终没能发展壮大；变化也主要发生在沿海通商口岸和大城市，广大农村的生活改变很少。',
          en: 'These changes pushed Chinese society towards modernity and made ways of life and thinking more open. But under the pressure of imperialism and feudal forces native industry never grew strong, and the changes came mostly to the treaty ports and big cities; life in the vast countryside changed little.',
        },
      },
      {
        text: {
          zh: '近代的经济和社会变化，始终与救亡图存的斗争交织在一起。只有赢得民族独立和人民解放，中国的工业化和现代化才有真正发展的可能。',
          en: 'Modern China’s economic and social change was always bound up with the struggle to save the nation. Only with national independence and the people’s liberation could industrialisation and modernisation truly take off.',
        },
      },
    ],
    events: ['l-qing-34', 'l-qing-36', 'l-qing-37', 'zhang_jian', 'commercial_press', 'jingshi_dxt', 'keju_end', 'jingzhang', 'roc_found', 'xinwenhua'],
    people: [
      { name: { zh: '张謇', en: 'Zhang Jian' }, role: { zh: '状元实业家，创办大生纱厂，走“实业救国”道路', en: 'Top-graduate industrialist who founded the Dasheng mill to save the nation through industry' }, person: 'zhangjian' },
      { name: { zh: '詹天佑', en: 'Zhan Tianyou' }, role: { zh: '铁路工程师，主持修建京张铁路', en: 'Railway engineer who built the Beijing–Zhangjiakou line' }, person: 'zhantianyou' },
      { name: { zh: '李鸿章', en: 'Li Hongzhang' }, role: { zh: '洋务派代表，创办江南制造总局、轮船招商局', en: 'Self-Strengthening leader; founded the Jiangnan Arsenal and the China Merchants Steam Navigation Company' }, person: 'lihongzhang' },
    ],
    terms: [
      { term: { zh: '自然经济', en: 'Natural economy' }, def: { zh: '以家庭为单位、男耕女织、生产主要为了自己消费的自给自足经济。', en: 'A self-sufficient household economy — men farming, women weaving — producing mainly for its own use.' } },
      { term: { zh: '民族工业', en: 'Native industry' }, def: { zh: '近代由中国人自己投资经营的工矿企业，区别于外国在华企业和官办企业。', en: 'Modern factories and mines owned and run by Chinese private investors, as distinct from foreign or state enterprises.' } },
      { term: { zh: '实业救国', en: 'Saving the nation through industry' }, def: { zh: '甲午战争后兴起的主张，认为发展工商业可以使国家富强、挽救民族危机。', en: 'The idea, after 1895, that building industry and commerce would make the country strong and save it.' } },
    ],
    sources: [
      {
        quote: { zh: '旧学为体，新学为用，不使偏废。', en: 'Old learning as the foundation, new learning for practical use; neither to be neglected.' },
        cite: { zh: '张之洞《劝学篇·设学》（1898年）', en: 'Zhang Zhidong, Exhortation to Learning, “Founding Schools” (1898)' },
        gloss: { zh: '清末的新式学堂既教传统经学，也教西方的科学技术，体现了“中体西用”的思路。', en: 'Late-Qing schools taught both the classics and Western science: “Chinese learning as the base, Western learning for use”.' },
      },
    ],
    causes: ['self-strengthening'],
    leads: [],
    textbook: [{ book: 'g8a', unit: 2 }, { book: 'g8a', unit: 3 }],
    themes: ['society', 'change'],
    checks: [
      {
        q: { zh: '京张铁路在中国近代史上有什么特殊意义？', en: 'What is special about the Beijing–Zhangjiakou railway?' },
        options: [
          { zh: '中国境内修建的第一条营运铁路', en: 'The first working railway ever built in China' },
          { zh: '中国人自行设计建造的第一条铁路干线', en: 'The first trunk line designed and built by Chinese' },
          { zh: '由英国工程师主持设计、英国公司出资修建', en: 'Designed by British engineers and paid for by a British company' },
          { zh: '连接广州和武汉', en: 'It linked Guangzhou and Wuhan' },
        ],
        answer: 1,
        why: { zh: '京张铁路由詹天佑主持修建，证明了中国人有能力独立修建铁路；唐胥铁路比它早得多。', en: 'Built under Zhan Tianyou, it proved Chinese could build railways themselves; the Tangshan line was much earlier.' },
      },
      {
        q: { zh: '第一次世界大战期间，中国民族工业出现“短暂的春天”，主要原因是什么？', en: 'Why did native industry enjoy a “brief spring” during the First World War?' },
        options: [
          { zh: '清政府大力扶持民族工业发展', en: 'The Qing government strongly backed native industry' },
          { zh: '北洋政府通过谈判废除了全部不平等条约', en: 'The Beiyang government had abolished all the unequal treaties' },
          { zh: '欧洲列强忙于战争，暂时放松了经济侵略', en: 'The European powers, busy at war, eased their economic grip' },
          { zh: '在华外国资本全部撤出了中国市场', en: 'All foreign capital had pulled out of the Chinese market' },
        ],
        answer: 2,
        why: { zh: '一战时清朝已经灭亡，不平等条约也没有废除；列强无暇东顾，民族工业才得到了发展的空间。', en: 'The Qing had already fallen and the treaties stood; the powers were simply distracted, which gave native industry room.' },
      },
      {
        q: { zh: '近代中国社会生活的变化有什么特点？', en: 'What marked the changes in modern Chinese social life?' },
        options: [
          { zh: '主要发生在沿海和大城市，农村变化较少', en: 'Mostly on the coast and in big cities; villages changed little' },
          { zh: '城市和偏远农村几乎同步发生了同样巨大的变化', en: 'Cities and remote villages alike changed greatly and at the same pace' },
          { zh: '变化主要发生在内地广大农村地区', en: 'Change came mainly to the villages of the interior' },
          { zh: '1949年以前完全没有变化', en: 'Nothing changed before 1949' },
        ],
        answer: 0,
        why: { zh: '新事物多从通商口岸和大城市传入，广大农村仍以传统的方式生活。', en: 'New things came in through the treaty ports and cities, while most villages kept the old ways.' },
      },
    ],
  },
];
