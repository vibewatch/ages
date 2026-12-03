import type { Episode } from '../types.ts';

/** 三国两晋南北朝 — eight episodes, from the Three Kingdoms to the eve of the Sui reunification. */
export const WEIJIN: Episode[] = [
  {
    id: 'sanguo-rise',
    era: 'sanguo',
    title: { zh: '三国鼎立', en: 'The Three Kingdoms take shape' },
    span: [196, 229],
    question: {
      zh: '东汉末年群雄混战，曹操几乎统一了北方，为什么最后形成的却是魏、蜀、吴三国并立的局面？',
      en: 'At the end of the Eastern Han many warlords fought, and Cao Cao came close to uniting the north. Why did the struggle end with three kingdoms, Wei, Shu and Wu, standing side by side?',
    },
    answer: {
      zh: '官渡之战让曹操统一了北方，但赤壁之战的失败使他无力南下。孙权凭借长江守住江东，刘备占据荆州、益州。三方各有地盘和天险，谁也吃不掉谁，三国鼎立由此形成。',
      en: 'Guandu gave Cao Cao the north, but defeat at Red Cliffs left him unable to push south. Sun Quan held the lands south of the Yangtze behind the river, and Liu Bei took Jing and Yi provinces. Each had its own territory and natural defences, and none could swallow the others: so three kingdoms stood.',
    },
    maps: [
      { year: 200, label: { zh: '200年 · 官渡之战', en: '200 CE · Guandu' } },
      { year: 208, label: { zh: '208年 · 赤壁之战', en: '208 CE · Red Cliffs' } },
      { year: 229, label: { zh: '229年 · 三国鼎立', en: '229 CE · three kingdoms' } },
    ],
    at: [112, 31.5, 42],
    background: [
      {
        year: 196,
        text: {
          zh: '黄巾起义之后，各地州郡长官和豪强拥兵割据，互相攻战。公元196年，[[m-donghan-196|曹操把汉献帝迎到许县]]，从此可以用皇帝的名义号令各方，这就是“挟天子以令诸侯”；他又在许县一带招募流民屯田，解决了军粮问题，势力迅速壮大。',
          en: 'After the Yellow Turbans, governors and magnates held armies of their own and fought one another. In 196 [[m-donghan-196|Cao Cao brought Emperor Xian to Xu]]; from then on he could give orders in the emperor’s name, “holding the emperor to command the lords”. He also settled refugees on state farms around Xu to grow grain for his army, and his power grew fast.',
        },
      },
      {
        text: {
          zh: '南方也有新的力量在成长。[[l-donghan-21|孙策渡江攻取江东]]，他死后由弟弟孙权继承。刘备兵少地小，四处依附他人，直到[[l-donghan-25|三顾茅庐]]请出诸葛亮。诸葛亮为他谋划：联合孙权，夺取荆州和益州，再图天下。',
          en: 'New powers were rising in the south too. [[l-donghan-21|Sun Ce crossed the Yangtze and took the lands to its south]]; after his death his brother Sun Quan took over. Liu Bei, with few troops and little land, served one patron after another until he [[l-donghan-25|visited Zhuge Liang’s cottage three times]]. Zhuge Liang’s plan: ally with Sun Quan, seize Jing and Yi provinces, then contend for the realm.',
        },
      },
    ],
    course: [
      {
        year: 200,
        text: {
          zh: '当时北方最强的是占有河北的袁绍。公元200年[[guandu|官渡之战]]，曹操兵力处于劣势，却派兵偷袭乌巢，烧掉袁军的粮草，袁军随之崩溃，曹操以少胜多。此后曹操扫平袁氏残余，[[l-donghan-24|北征乌桓]]，基本统一了北方。',
          en: 'The strongest power in the north was Yuan Shao, master of the lands north of the Yellow River. At [[guandu|Guandu]] in 200 Cao Cao was outnumbered, but a raid on Wuchao burned Yuan’s grain stores and Yuan’s army fell apart: the few had beaten the many. Cao Cao then mopped up the Yuan family, [[l-donghan-24|campaigned against the Wuhuan]], and had more or less united the north.',
        },
      },
      {
        year: 208,
        text: {
          zh: '公元208年，曹操率大军南下，想一举平定南方。孙权与刘备结成联盟，在[[chibi|赤壁之战]]中由周瑜指挥，用火攻大破曹军。曹军多是北方人，不习水战，军中又流行疾病，只得退回北方。',
          en: 'In 208 Cao Cao led a great army south to finish off the southern powers. Sun Quan and Liu Bei allied, and at [[chibi|Red Cliffs]], under Zhou Yu’s command, they used fire to smash Cao Cao’s army. His men were northerners unused to fighting on water, and sickness was spreading among them; he had to withdraw north.',
        },
      },
      {
        text: {
          zh: '赤壁战后，刘备占据荆州的一部分，又[[m-donghan-214|攻取益州]]。孙、刘两家后来争夺荆州：[[m-donghan-219|吕蒙袭取荆州]]，关羽兵败被杀；刘备出兵报复，在[[l-sanguo-1|夷陵之战]]中被陆逊打败。三方的地盘从此大体稳定下来。',
          en: 'After Red Cliffs Liu Bei held part of Jing province and went on to [[m-donghan-214|take Yi province]]. The two allies later fought over Jing: [[m-donghan-219|Lü Meng seized it]] and Guan Yu was defeated and killed; Liu Bei struck back and was beaten by Lu Xun at [[l-sanguo-1|Yiling]]. From then on the three sides’ territories were roughly fixed.',
        },
      },
    ],
    impact: [
      {
        year: 229,
        text: {
          zh: '公元220年，曹丕称帝，国号魏，都洛阳，东汉灭亡；次年[[m-sanguo-221|刘备在成都称帝]]，史称蜀汉；229年[[m-sanguo-229|孙权称帝]]，国号吴，都建业。[[sanguo|三国鼎立]]正式形成，北方的魏实力最强，但长江天险让它一时无法统一。',
          en: 'In 220 Cao Pi took the throne as emperor of Wei, with his capital at Luoyang, and the Eastern Han ended; the next year [[m-sanguo-221|Liu Bei proclaimed himself emperor in Chengdu]] (Shu Han); in 229 [[m-sanguo-229|Sun Quan proclaimed himself emperor]] of Wu, with his capital at Jianye. [[sanguo|The Three Kingdoms]] were complete. Wei in the north was strongest, but the Yangtze kept it from uniting the land for now.',
        },
      },
      {
        text: {
          zh: '鼎立虽是分裂，却比东汉末年的混战安定得多，三国都要靠发展生产来增强国力。它们各自是怎样治理和开发自己的地区的？',
          en: 'Division into three was still division, but it was far more settled than the chaos of the late Han, and each state had to grow its economy to grow its strength. How did each govern and develop its own region?',
        },
      },
    ],
    events: ['m-donghan-196', 'l-donghan-21', 'l-donghan-25', 'guandu', 'l-donghan-24', 'chibi', 'm-donghan-214', 'm-donghan-219', 'l-sanguo-1', 'm-sanguo-221', 'm-sanguo-229', 'sanguo'],
    people: [
      { name: { zh: '曹操', en: 'Cao Cao' }, role: { zh: '“挟天子以令诸侯”，统一北方', en: 'Ruled in the emperor’s name and united the north' }, person: 'caocao' },
      { name: { zh: '刘备', en: 'Liu Bei' }, role: { zh: '蜀汉开国皇帝', en: 'Founding emperor of Shu Han' }, person: 'liubei' },
      { name: { zh: '孙权', en: 'Sun Quan' }, role: { zh: '据有江东，吴国开国皇帝', en: 'Ruler of the lower Yangtze, founding emperor of Wu' }, person: 'sunquan' },
      { name: { zh: '诸葛亮', en: 'Zhuge Liang' }, role: { zh: '刘备的谋士，提出“隆中对”', en: 'Liu Bei’s strategist, author of the Longzhong Plan' }, person: 'zhugeliang' },
      { name: { zh: '周瑜', en: 'Zhou Yu' }, role: { zh: '孙吴将领，赤壁之战的指挥者', en: 'Wu general who commanded at Red Cliffs' }, person: 'zhouyu' },
    ],
    terms: [
      { term: { zh: '挟天子以令诸侯', en: 'Holding the emperor to command the lords' }, def: { zh: '控制皇帝，借皇帝的名义向各地势力发号施令，使自己的行动显得名正言顺。', en: 'Controlling the emperor and giving orders to others in his name, so that one’s own actions looked lawful.' } },
      { term: { zh: '以少胜多', en: 'The few defeating the many' }, def: { zh: '兵力较少的一方抓住对手弱点取胜，官渡之战、赤壁之战都是著名战例。', en: 'A smaller army winning by striking at its enemy’s weak point; Guandu and Red Cliffs are famous examples.' } },
      { term: { zh: '鼎立', en: 'Standing like a tripod (dingli)' }, def: { zh: '像鼎的三只脚一样，三方势力并立、相互制约。', en: 'Three powers standing side by side and holding each other in check, like the three legs of a ding vessel.' } },
    ],
    sources: [
      {
        quote: { zh: '今操已拥百万之众，挟天子而令诸侯，此诚不可与争锋。孙权据有江东，已历三世，国险而民附，贤能为之用，此可以为援而不可图也。', en: 'Cao Cao now commands a host of a million and holds the emperor to command the lords; truly he cannot be challenged head-on. Sun Quan holds the lands east of the river, his family has ruled there for three generations, the country is defensible and the people loyal, and able men serve him: he can be an ally, but not a target.' },
        cite: { zh: '《三国志·蜀书·诸葛亮传》（隆中对）', en: 'Records of the Three Kingdoms, Shu, Biography of Zhuge Liang (the Longzhong Plan)' },
        gloss: { zh: '诸葛亮早在赤壁之战前就看出：曹操不可力敌，孙权只能联合，刘备要另找立足之地，三分之势已经出现。', en: 'Even before Red Cliffs, Zhuge Liang saw that Cao Cao could not be fought head-on and Sun Quan could only be an ally, so Liu Bei needed ground of his own: a three-way split was already in view.' },
      },
    ],
    causes: ['han-decline'],
    leads: ['sanguo-states'],
    textbook: [{ book: 'g7a', unit: 4 }, { book: 'hs1', unit: 2 }],
    themes: ['change', 'unity'],
    checks: [
      {
        q: { zh: '对三国鼎立局面的形成起决定作用的战役是', en: 'Which battle did most to decide that there would be three kingdoms?' },
        options: [
          { zh: '官渡之战', en: 'Guandu' },
          { zh: '赤壁之战', en: 'Red Cliffs' },
          { zh: '夷陵之战', en: 'Yiling' },
          { zh: '淝水之战', en: 'The Fei River' },
        ],
        answer: 1,
        why: { zh: '官渡之战让曹操统一北方；赤壁之战使他无力南下，孙、刘得以发展，奠定了鼎立的基础。淝水之战发生在东晋时。', en: 'Guandu won Cao Cao the north; Red Cliffs stopped him going south and let Sun and Liu grow, laying the base for three kingdoms. The Fei River battle came much later, under the Eastern Jin.' },
      },
      {
        q: { zh: '曹操在官渡之战中能以少胜多，关键在于', en: 'What was the key to Cao Cao’s victory against greater numbers at Guandu?' },
        options: [
          { zh: '孙权从江东出兵，袭击袁绍后方', en: 'Sun Quan attacked Yuan Shao’s rear from the east' },
          { zh: '利用长江天险防守', en: 'He defended behind the Yangtze' },
          { zh: '偷袭乌巢，烧毁袁军粮草', en: 'He raided Wuchao and burned Yuan Shao’s grain' },
          { zh: '袁绍主动投降', en: 'Yuan Shao surrendered' },
        ],
        answer: 2,
        why: { zh: '大军离不开粮草，乌巢被烧使袁军军心动摇，随即溃败。', en: 'A big army lives on its grain; when Wuchao burned, Yuan’s army lost heart and collapsed.' },
      },
      {
        q: { zh: '诸葛亮主张刘备“外结好孙权”，主要是因为', en: 'Why did Zhuge Liang urge Liu Bei to ally with Sun Quan?' },
        options: [
          { zh: '孙权据有江东，宜联合抗曹', en: 'Sun Quan held the east securely; better to ally against Cao' },
          { zh: '孙权是汉朝的皇帝', en: 'Sun Quan was the Han emperor' },
          { zh: '曹操已经同意与刘备平分天下', en: 'Cao Cao had already agreed to share the realm with Liu Bei' },
          { zh: '孙权兵力弱小，可以先联合再吞并', en: 'Sun Quan was weak, so Liu Bei could ally first and swallow him later' },
        ],
        answer: 0,
        why: { zh: '隆中对指出孙权“可以为援而不可图”，弱小的刘备只有联吴才能抗曹。', en: 'The Longzhong Plan said Sun Quan could be “an ally, but not a target”; only with Wu could the weak Liu Bei resist Cao Cao.' },
      },
    ],
  },
  {
    id: 'sanguo-states',
    era: 'sanguo',
    title: { zh: '三国的治理与开发', en: 'Governing and developing the Three Kingdoms' },
    span: [220, 280],
    question: {
      zh: '三国时期国家处于分裂之中，为什么北方、西南和江南的经济反而都有了发展？',
      en: 'In the Three Kingdoms period the country was divided. Why, then, did the economies of the north, the southwest and the lands south of the Yangtze all grow?',
    },
    answer: {
      zh: '三国彼此对峙，谁的国力强谁就能生存，所以都重视发展生产：魏在北方屯田、兴修水利，蜀汉改善与西南各族的关系，吴开发江南。分裂中的区域开发，为后来的统一准备了物质基础。',
      en: 'The three states faced each other, and only the stronger would survive, so all of them worked to raise production: Wei set up state farms and irrigation in the north, Shu Han improved relations with the peoples of the southwest, and Wu opened up the lands south of the Yangtze. Regional development during division laid the material base for later unity.',
    },
    maps: [
      { year: 230, label: { zh: '230年 · 三国并立', en: '230 CE · three kingdoms' } },
      { year: 263, label: { zh: '263年 · 蜀汉灭亡', en: '263 CE · Shu Han falls' } },
      { year: 280, label: { zh: '280年 · 西晋统一', en: '280 CE · Jin reunites' } },
    ],
    at: [112, 29, 50],
    background: [
      {
        year: 220,
        text: {
          zh: '[[sanguo|三国鼎立]]时，北方经过多年战乱，人口锐减，田地荒芜。曹操时期开始推行屯田，把流民和士兵组织起来耕种荒地，又兴修水利。魏国继续这一做法，北方经济逐渐恢复，成为三国中实力最强的一方。',
          en: 'When [[sanguo|the Three Kingdoms]] took shape, years of war had emptied the north and left its fields waste. Cao Cao had begun state farms, organising refugees and soldiers to till abandoned land, and had dug irrigation works. Wei carried this on; the northern economy slowly recovered, and Wei became the strongest of the three.',
        },
      },
      {
        year: 223,
        text: {
          zh: '蜀汉地小人少。[[l-sanguo-2|刘备在白帝城病逝]]前，把儿子刘禅托付给丞相诸葛亮。诸葛亮执政后，[[l-sanguo-3|派邓芝出使东吴]]，重新与吴结盟，使蜀汉不再两面受敌，可以专心治理内政。',
          en: 'Shu Han had little land and few people. Before [[l-sanguo-2|Liu Bei died at Baidi]] he entrusted his son Liu Shan to the chancellor Zhuge Liang. Taking charge, Zhuge Liang [[l-sanguo-3|sent Deng Zhi to Wu]] to renew the alliance, so that Shu no longer faced enemies on two sides and could put its own house in order.',
        },
      },
    ],
    course: [
      {
        year: 225,
        text: {
          zh: '公元225年，[[l-sanguo-4|诸葛亮南征]]，平定南中地区的叛乱。他任用当地各族首领管理地方，推广先进的生产技术，改善了与西南各族的关系，促进了西南的开发。此后他多次[[zhugeliang_beifa|北伐曹魏]]，[[l-sanguo-8|病逝于五丈原]]，始终没能实现统一。',
          en: 'In 225 [[l-sanguo-4|Zhuge Liang marched south]] and put down revolts in Nanzhong. He let local chiefs govern their own areas and spread better farming methods, improving relations with the peoples of the southwest and helping the region develop. He then [[zhugeliang_beifa|led repeated campaigns north against Wei]], but [[l-sanguo-8|died at Wuzhangyuan]] without ever reuniting the land.',
        },
      },
      {
        year: 230,
        text: {
          zh: '孙吴占据长江中下游以南。北方南下的人口带来劳动力，吴国兴修水利、屯田垦荒，江南的农业有了发展；造船业也很发达。公元230年，[[weiwen_yizhou|孙权派卫温率船队到达夷洲]]，即今台湾，加强了大陆与台湾的联系。',
          en: 'Wu held the lands south of the middle and lower Yangtze. People fleeing the north brought labour; Wu built irrigation works and set up state farms to clear waste land, and farming south of the Yangtze grew. Shipbuilding flourished too. In 230 [[weiwen_yizhou|Sun Quan sent Wei Wen with a fleet to Yizhou]], today’s Taiwan, strengthening links between the mainland and Taiwan.',
        },
      },
      {
        year: 263,
        text: {
          zh: '魏国后期，大权逐渐落到司马氏手中，[[m-sanguo-249|司马懿发动高平陵之变]]，掌握了朝政。263年[[m-sanguo-263|魏军伐蜀]]，刘禅出降，蜀汉灭亡。不久[[m-sanguo-266|司马炎代魏称帝]]，建立晋朝。279年，[[l-sanguo-16|王濬率水军从益州顺江东下]]，次年[[m-xijin-280|吴国灭亡]]。',
          en: 'In Wei’s later years power drifted to the Sima family: [[m-sanguo-249|Sima Yi’s coup at Gaopingling]] gave him the court. In 263 [[m-sanguo-263|Wei armies invaded Shu]]; Liu Shan surrendered and Shu Han was gone. Soon [[m-sanguo-266|Sima Yan took the throne from Wei]] and founded the Jin. In 279 [[l-sanguo-16|Wang Jun’s fleet sailed down the Yangtze from Yi province]], and the next year [[m-xijin-280|Wu fell]].',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '三国对峙的六十年里，北方经济得到恢复，西南和江南得到开发，各族之间的联系加强。正是在各地经济发展的基础上，魏晋才有力量先后灭蜀、灭吴。',
          en: 'In sixty years of standoff the northern economy recovered, the southwest and the Yangtze lands were opened up, and the peoples drew closer. It was on this regional growth that Wei and then Jin built the strength to conquer Shu and Wu.',
        },
      },
      {
        year: 280,
        text: {
          zh: '公元280年，国家重归统一，结束了东汉末年以来近百年的分裂。可是这次统一只维持了很短的时间。西晋为什么不能长久？',
          en: 'In 280 the country was one again, ending nearly a century of division since the late Han. But this unity lasted only a short time. Why could the Western Jin not hold it?',
        },
      },
    ],
    events: ['sanguo', 'l-sanguo-2', 'l-sanguo-3', 'l-sanguo-4', 'zhugeliang_beifa', 'l-sanguo-8', 'weiwen_yizhou', 'm-sanguo-249', 'm-sanguo-263', 'm-sanguo-266', 'l-sanguo-16', 'm-xijin-280'],
    people: [
      { name: { zh: '诸葛亮', en: 'Zhuge Liang' }, role: { zh: '蜀汉丞相，治蜀、南征与北伐', en: 'Chancellor of Shu Han: governed Shu, marched south and north' }, person: 'zhugeliang' },
      { name: { zh: '孙权', en: 'Sun Quan' }, role: { zh: '吴国皇帝，开发江南，派卫温到夷洲', en: 'Emperor of Wu who developed the south and sent Wei Wen to Yizhou' }, person: 'sunquan' },
      { name: { zh: '司马懿', en: 'Sima Yi' }, role: { zh: '曹魏大臣，发动高平陵之变', en: 'Wei minister who seized power at Gaopingling' }, person: 'simayi' },
      { name: { zh: '司马炎', en: 'Sima Yan' }, role: { zh: '西晋开国皇帝（晋武帝）', en: 'Founding emperor of the Western Jin (Emperor Wu)' }, person: 'simayan' },
    ],
    terms: [
      { term: { zh: '屯田', en: 'State farms (tuntian)' }, def: { zh: '国家组织士兵或招募农民耕种官府掌握的土地，收获按比例交给国家，用来保证军粮。', en: 'Land held by the state and worked by soldiers or recruited farmers, who handed a share of the harvest to the state to feed the army.' } },
      { term: { zh: '南中', en: 'Nanzhong' }, def: { zh: '三国时对今四川南部、云南、贵州一带的称呼，居住着许多少数民族。', en: 'The Three Kingdoms name for today’s southern Sichuan, Yunnan and Guizhou, home to many non-Han peoples.' } },
      { term: { zh: '夷洲', en: 'Yizhou' }, def: { zh: '三国时对台湾的称呼。', en: 'The Three Kingdoms name for Taiwan.' } },
    ],
    sources: [
      {
        quote: { zh: '是岁用枣祗、韩浩等议，始兴屯田。', en: 'That year, on the advice of Zao Zhi, Han Hao and others, state farms were first set up.' },
        cite: { zh: '《三国志·魏书·武帝纪》（建安元年）', en: 'Records of the Three Kingdoms, Wei, Annals of Emperor Wu (196 CE)' },
        gloss: { zh: '屯田从曹操迎献帝的那一年开始，是曹魏能在北方恢复生产、积累国力的重要措施。', en: 'State farms began the year Cao Cao took in the emperor; they were how Wei restored farming in the north and built up its strength.' },
      },
      {
        quote: { zh: '今南方已定，兵甲已足，当奖率三军，北定中原。', en: 'Now the south is settled and our arms are sufficient; we should lead the three armies north and recover the Central Plain.' },
        cite: { zh: '诸葛亮《出师表》（227年）', en: 'Zhuge Liang, Memorial on Sending Out the Army (227 CE)' },
        gloss: { zh: '诸葛亮先安定南中、稳住后方，才出兵北伐，说明安定西南是蜀汉北伐的前提。', en: 'Zhuge Liang settled Nanzhong and secured his rear before going north: a settled southwest came first, then the march north.' },
      },
    ],
    causes: ['sanguo-rise'],
    leads: ['jin-unity'],
    textbook: [{ book: 'g7a', unit: 4 }, { book: 'hs1', unit: 2 }],
    themes: ['society', 'unity'],
    checks: [
      {
        q: { zh: '三国时期，北方经济能逐渐恢复，主要得益于', en: 'What chiefly helped the northern economy recover in the Three Kingdoms period?' },
        options: [
          { zh: '曹魏推行屯田、兴修水利', en: 'Wei’s state farms and irrigation works' },
          { zh: '大批北方人南迁，开垦江南荒地', en: 'Northerners moving south to clear land there' },
          { zh: '卫温到达夷洲', en: 'Wei Wen reaching Yizhou' },
          { zh: '诸葛亮南征', en: 'Zhuge Liang’s southern campaign' },
        ],
        answer: 0,
        why: { zh: '屯田把流民和士兵组织起来垦荒，解决了军粮，也恢复了农业生产。其余三项与北方的恢复无关。', en: 'State farms put refugees and soldiers to work on waste land, feeding the army and reviving farming. The other three had nothing to do with the north’s recovery.' },
      },
      {
        q: { zh: '诸葛亮南征后改善与西南各族关系，其意义是', en: 'Why did it matter that Zhuge Liang improved relations with the southwestern peoples?' },
        options: [
          { zh: '使蜀汉统一了全国', en: 'It let Shu Han unite the country' },
          { zh: '稳定了蜀汉后方，促进了西南开发', en: 'It secured Shu Han’s rear and helped develop the southwest' },
          { zh: '使蜀汉与吴国断绝了关系', en: 'It broke Shu Han’s ties with Wu' },
          { zh: '使魏国不敢进攻，蜀汉从此无需北伐', en: 'It deterred Wei, so Shu Han no longer needed to march north' },
        ],
        answer: 1,
        why: { zh: '南中安定后，蜀汉才能北伐；先进技术的传入也推动了西南的开发。蜀汉并未统一全国。', en: 'With Nanzhong at peace Shu Han could march north, and new farming methods helped the southwest develop. Shu Han never united the country.' },
      },
      {
        q: { zh: '230年卫温到达夷洲，这一史实可以用来说明', en: 'What does Wei Wen’s voyage to Yizhou in 230 show?' },
        options: [
          { zh: '孙吴统一了中国', en: 'Wu had united China' },
          { zh: '三国时开辟了通往欧洲的航线', en: 'In the Three Kingdoms a sea route to Europe was opened' },
          { zh: '大陆与台湾地区很早就有联系', en: 'The mainland and Taiwan were linked from early times' },
          { zh: '曹魏的造船业最发达', en: 'Wei had the best shipbuilding' },
        ],
        answer: 2,
        why: { zh: '夷洲即台湾，卫温的船队到达那里，是大陆与台湾早期联系的重要记载；它也反映了孙吴造船业的发达。', en: 'Yizhou is Taiwan; the voyage is an important early record of mainland–Taiwan contact, and it reflects Wu’s skill in shipbuilding.' },
      },
    ],
  },
  {
    id: 'jin-unity',
    era: 'wjin',
    title: { zh: '西晋的短暂统一', en: 'The brief unity of the Western Jin' },
    span: [280, 316],
    question: {
      zh: '西晋在280年统一了全国，却只过了三十多年就灭亡了。这次统一为什么如此短暂？',
      en: 'The Western Jin united the country in 280, yet fell little more than thirty years later. Why was this unity so short-lived?',
    },
    answer: {
      zh: '西晋统治集团奢侈腐朽，皇帝昏庸；分封的宗室诸王手握兵权，相互混战，就是“八王之乱”。战乱耗尽了国力，受压迫的内迁各族趁机起兵，西晋在永嘉之乱后灭亡。',
      en: 'The Jin ruling class was extravagant and corrupt and its emperor incapable; the princes of the royal house held armies and fought each other in the War of the Eight Princes. The war drained the state, the oppressed peoples who had moved inside the frontier rose in revolt, and after the Yongjia catastrophe the Jin fell.',
    },
    maps: [
      { year: 280, label: { zh: '280年 · 西晋统一', en: '280 CE · Jin unity' } },
      { year: 311, label: { zh: '311年 · 永嘉之乱', en: '311 CE · the Yongjia catastrophe' } },
    ],
    at: [112, 35, 44],
    background: [
      {
        year: 280,
        text: {
          zh: '公元280年[[wjin_unify|西晋统一]]全国。晋武帝司马炎认为曹魏灭亡是因为皇族势力太弱、大权被外姓夺走，于是大封宗室子弟为王，让他们拥有自己的军队，想以此保住司马氏的天下。',
          en: 'In 280 [[wjin_unify|the Western Jin united the country]]. Emperor Wu, Sima Yan, believed Wei had fallen because its royal family was too weak and power had passed to another clan. So he made many royal kinsmen princes with armies of their own, hoping they would keep the realm in Sima hands.',
        },
      },
      {
        text: {
          zh: '统一之后，西晋的贵族官僚追求享乐，竞相比富，政治日益腐败。晋武帝死后，继位的晋惠帝愚钝，不能理政，皇后贾氏与外戚、宗室争夺权力。分封诸王的做法，恰恰为争权埋下了祸根。',
          en: 'After unification the Jin nobles and officials lived for pleasure and competed to show off their wealth, and government grew ever more corrupt. Emperor Wu’s heir, Emperor Hui, was simple-minded and could not rule; Empress Jia, the consort kin and the princes fought over power. Giving the princes armies had sown the seeds of the struggle.',
        },
      },
    ],
    course: [
      {
        year: 291,
        text: {
          zh: '公元291年，[[m-xijin-291|八王之乱]]爆发。诸王为争夺中央大权，率兵相互攻杀，前后持续了十六年，洛阳、长安一带屡遭战火，百姓死亡逃散，西晋的统治力量几乎耗尽。',
          en: 'In 291 [[m-xijin-291|the War of the Eight Princes]] broke out. The princes led their armies against one another for control of the court, on and off for sixteen years. The Luoyang and Chang’an regions were fought over again and again, the people died or fled, and the Jin state was all but spent.',
        },
      },
      {
        year: 304,
        text: {
          zh: '东汉以来，匈奴、鲜卑、羯、氐、羌等族陆续内迁，与汉族杂居，常受官吏和豪强的欺压。趁西晋内乱，[[m-xijin-304|匈奴人刘渊起兵称汉王]]，[[l-xijin-5|李雄在成都称王]]，各族首领纷纷建立政权。',
          en: 'Since the Eastern Han the Xiongnu, Xianbei, Jie, Di and Qiang had been moving inside the frontier and living among the Han, often bullied by officials and magnates. With the Jin at war with itself, [[m-xijin-304|the Xiongnu Liu Yuan rose and called himself king of Han]], [[l-xijin-5|Li Xiong made himself king in Chengdu]], and one leader after another founded a state.',
        },
      },
      {
        year: 311,
        text: {
          zh: '公元311年，刘渊建立的汉国军队攻破洛阳，俘虏晋怀帝，史称[[xijin_fall|永嘉之乱]]。316年，[[m-xijin-316|刘曜攻陷长安]]，晋愍帝出降，西晋灭亡。',
          en: 'In 311 the armies of the Han state founded by Liu Yuan broke into Luoyang and captured Emperor Huai: [[xijin_fall|the Yongjia catastrophe]]. In 316 [[m-xijin-316|Liu Yao took Chang’an]], Emperor Min surrendered, and the Western Jin was over.',
        },
      },
    ],
    impact: [
      {
        year: 316,
        text: {
          zh: '西晋灭亡后，北方陷入各族政权相互争战的局面，[[m-dongjin-319|石勒建立后赵]]就是其中之一，史称“十六国”。大批北方人逃往南方，此前[[l-xijin-6|出镇建邺的司马睿]]，在南迁士族的支持下于317年[[dongjin|建立东晋]]。',
          en: 'After the Jin fell, the north became a battleground of states founded by different peoples, among them [[m-dongjin-319|the Later Zhao of Shi Le]]: the “Sixteen Kingdoms”. Crowds of northerners fled south, where [[l-xijin-6|Sima Rui, posted earlier to Jianye]], was backed by the émigré clans and in 317 [[dongjin|founded the Eastern Jin]].',
        },
      },
      {
        text: {
          zh: '从此南北分途，中国进入了长期分裂的时期。南方的东晋怎样在江南立足，又给江南带来了什么变化？北方各族政权相互争战，又由谁、在什么时候重新统一？这是此后一百多年的两个问题。',
          en: 'From here north and south went separate ways, and a long age of division began. How would the Eastern Jin take root south of the Yangtze, and what would it bring to the south? Who would reunite the warring north, and when? These were the two questions of the next century and more.',
        },
      },
    ],
    events: ['wjin_unify', 'm-xijin-291', 'm-xijin-304', 'l-xijin-5', 'xijin_fall', 'm-xijin-316', 'm-dongjin-319', 'l-xijin-6', 'dongjin'],
    people: [
      { name: { zh: '司马炎', en: 'Sima Yan' }, role: { zh: '晋武帝，统一全国并分封宗室', en: 'Emperor Wu of Jin, who united the land and enfeoffed his kin' }, person: 'simayan' },
      { name: { zh: '刘渊', en: 'Liu Yuan' }, role: { zh: '匈奴贵族，起兵建立汉国', en: 'Xiongnu noble who rose and founded the state of Han' }, person: 'liuyuan' },
      { name: { zh: '司马睿', en: 'Sima Rui' }, role: { zh: '晋朝宗室，东晋的建立者', en: 'Jin prince who founded the Eastern Jin' }, person: 'simarui' },
    ],
    terms: [
      { term: { zh: '八王之乱', en: 'War of the Eight Princes' }, def: { zh: '291—306年西晋宗室诸王为争夺中央政权而进行的混战。', en: 'The fighting among Jin princes for control of the court, 291–306.' } },
      { term: { zh: '永嘉之乱', en: 'Yongjia catastrophe' }, def: { zh: '永嘉五年（311年）洛阳被攻破、晋怀帝被俘的事件，导致北方人口大规模南迁。', en: 'The fall of Luoyang and capture of Emperor Huai in the fifth year of Yongjia (311), which drove masses of northerners south.' } },
      { term: { zh: '内迁', en: 'Moving inside the frontier' }, def: { zh: '东汉以来边疆各族陆续迁入中原和关中地区，与汉族杂居。', en: 'From the Eastern Han on, frontier peoples moved into the Central Plain and Guanzhong and lived among the Han.' } },
    ],
    sources: [
      {
        quote: { zh: '及天下荒乱，百姓饿死，帝曰：“何不食肉糜？”', en: 'When the realm was in chaos and the people were starving to death, the emperor said: “Why don’t they eat minced meat?”' },
        cite: { zh: '《晋书·惠帝纪》', en: 'Book of Jin, Annals of Emperor Hui' },
        gloss: { zh: '皇帝对百姓的苦难一无所知，西晋最高统治者的昏庸由此可见。', en: 'The emperor had no idea of his people’s suffering: a glimpse of how unfit the Jin’s highest ruler was.' },
      },
    ],
    causes: ['sanguo-states'],
    leads: ['ejin-south', 'feishui'],
    textbook: [{ book: 'g7a', unit: 4 }, { book: 'hs1', unit: 2 }],
    themes: ['change', 'frontier'],
    checks: [
      {
        q: { zh: '晋武帝大封宗室为王并让他们掌握军队，原本是想', en: 'Emperor Wu made his kinsmen princes with armies. What did he intend?' },
        options: [
          { zh: '防止大权再被外姓夺走', en: 'To stop power passing to another clan again' },
          { zh: '让诸王相互攻杀', en: 'To set the princes against each other' },
          { zh: '帮助内迁各族建立政权', en: 'To help the frontier peoples found states' },
          { zh: '准备迁都建邺', en: 'To prepare a move of the capital to Jianye' },
        ],
        answer: 0,
        why: { zh: '他吸取曹魏皇族弱小、被司马氏夺权的教训，结果诸王拥兵反而引发了八王之乱。', en: 'He was learning from Wei, whose weak royal house lost power to the Sima; but armed princes led instead to the War of the Eight Princes.' },
      },
      {
        q: { zh: '西晋灭亡的直接原因是', en: 'What directly brought down the Western Jin?' },
        options: [
          { zh: '赤壁之战失败', en: 'Defeat at Red Cliffs' },
          { zh: '八王之乱耗尽国力，内迁各族起兵', en: 'The Eight Princes drained it and the frontier peoples rose' },
          { zh: '淝水之战失败，北方各族乘机南下', en: 'Defeat at the Fei River let northern peoples pour south' },
          { zh: '孝文帝迁都洛阳', en: 'Emperor Xiaowen moving the capital to Luoyang' },
        ],
        answer: 1,
        why: { zh: '八王之乱后西晋无力抵抗，刘渊起兵建立的汉国311年攻破洛阳，316年刘曜攻陷长安。其余选项都不是西晋时的事。', en: 'After the Eight Princes the Jin could not resist; Liu Yuan’s Han state took Luoyang in 311 and Chang’an in 316. The other options belong to other times.' },
      },
      {
        q: { zh: '永嘉之乱后，大批北方人南迁，这对南方产生了什么影响？', en: 'After the Yongjia catastrophe many northerners moved south. What did this do for the south?' },
        options: [
          { zh: '南方人口骤增，粮食不足，经济衰退', en: 'The south was overcrowded, short of grain and declined' },
          { zh: '东晋凭借南迁人口很快统一了北方', en: 'With the migrants the Eastern Jin soon reunited the north' },
          { zh: '为东晋的建立和江南开发提供了人力', en: 'It gave the Eastern Jin its backing and the south its labour' },
          { zh: '没有产生影响', en: 'It had no effect' },
        ],
        answer: 2,
        why: { zh: '南迁士族支持司马睿建立东晋，南迁百姓带来劳动力和技术，推动了江南开发。', en: 'Émigré clans backed Sima Rui’s Eastern Jin, and migrants brought labour and skills that opened up the south.' },
      },
    ],
  },
  {
    id: 'ejin-south',
    era: 'ejin',
    title: { zh: '东晋与江南的开发', en: 'The Eastern Jin and the opening of the south' },
    span: [307, 420],
    question: {
      zh: '秦汉时江南还是地广人稀的地方，为什么到了东晋时期，江南得到了明显的开发？',
      en: 'Under the Qin and Han the lands south of the Yangtze were vast and thinly peopled. Why did they develop so clearly under the Eastern Jin?',
    },
    answer: {
      zh: '北方战乱使大批人口南迁，带来了劳动力和先进的生产技术；江南气候温暖、水源充足，自然条件优越；东晋统治下的南方相对安定。南北人民共同劳动，江南经济得到了开发。',
      en: 'War in the north drove masses of people south, bringing labour and better farming methods; the south’s warm climate and plentiful water suited farming; and the south under the Eastern Jin was comparatively peaceful. Northerners and southerners working together opened up the region.',
    },
    maps: [
      { year: 317, label: { zh: '317年 · 东晋建立', en: '317 CE · Eastern Jin founded' } },
      { year: 400, label: { zh: '400年 · 南北对峙', en: '400 CE · north and south' } },
    ],
    at: [117, 31.5, 34],
    background: [
      {
        year: 311,
        text: {
          zh: '[[xijin_fall|永嘉之乱]]后，北方战火不断，大批士族和百姓扶老携幼渡江南下。早在307年，琅琊王[[l-xijin-6|司马睿在王导辅佐下出镇建邺]]，在江南站稳了脚跟，成了南迁人群依靠的对象。',
          en: 'After [[xijin_fall|the Yongjia catastrophe]] war raged on in the north, and great numbers of gentry and commoners crossed the Yangtze with their old and young. Back in 307 the Prince of Langya, [[l-xijin-6|Sima Rui, had been posted to Jianye with Wang Dao’s help]]; he had found his footing in the south and became the man the migrants looked to.',
        },
      },
      {
        year: 317,
        text: {
          zh: '公元317年，司马睿在建康[[dongjin|建立东晋]]。东晋依靠南北士族的支持，王导等大族权势很大。为了安置北方移民，东晋在南方设置以北方原籍命名的侨州、侨郡、侨县。',
          en: 'In 317 Sima Rui [[dongjin|founded the Eastern Jin]] at Jiankang. The new court rested on the great clans of north and south, and families like Wang Dao’s held enormous power. To settle the migrants, the Jin set up “lodged” provinces, commanderies and counties in the south, named after the places in the north they had come from.',
        },
      },
    ],
    course: [
      {
        year: 313,
        text: {
          zh: '早在313年，[[l-xijin-8|祖逖就率部北伐]]，到东晋初年一度收复黄河以南的大片土地，但朝廷没有全力支持，成果很快丧失。大族势力过强也威胁着皇权，[[l-dongjin-1|王敦从武昌起兵攻入建康]]。后来[[l-dongjin-3|桓温北伐]]，进抵长安附近，仍未成功。',
          en: 'As early as 313 [[l-xijin-8|Zu Ti led a northern expedition]], and by the first years of the Eastern Jin he had won back much land south of the Yellow River, but the court gave him little support and the gains were soon lost. Overmighty clans threatened the throne itself: [[l-dongjin-1|Wang Dun marched from Wuchang into Jiankang]]. Later [[l-dongjin-3|Huan Wen’s expedition]] reached the outskirts of Chang’an, and still failed.',
        },
      },
      {
        text: {
          zh: '北伐屡屡失败，江南却在悄悄改变。南迁的北方人带来了大量劳动力和先进的生产技术；江南气候温暖、雨量充沛，土地肥沃；383年[[feishui|淝水之战]]的胜利又使南方免于战火。南北人民一起开垦荒地、兴修水利，水田越来越多。',
          en: 'The expeditions kept failing, but the south was quietly changing. Northern migrants brought labour in great numbers and better farming methods; the south was warm and rainy with fertile soil; and victory at [[feishui|the Fei River]] in 383 spared it from war. Northerners and southerners together cleared land and built irrigation works, and paddy fields spread.',
        },
      },
    ],
    impact: [
      {
        year: 420,
        text: {
          zh: '东晋后期，大族之间的争斗加剧，[[m-dongjin-403|桓玄篡晋称帝]]。[[l-dongjin-10|刘裕在京口起兵]]打败桓玄，又北伐[[m-dongjin-417|攻入长安]]，威望大增。公元420年，[[m-nanbei-420|刘裕代晋称帝]]，东晋灭亡，南朝开始。',
          en: 'In the late Eastern Jin the great clans fought harder, and [[m-dongjin-403|Huan Xuan seized the throne]]. [[l-dongjin-10|Liu Yu rose at Jingkou]] and defeated him, then marched north and [[m-dongjin-417|took Chang’an]], winning great prestige. In 420 [[m-nanbei-420|Liu Yu took the throne from the Jin]]: the Eastern Jin ended and the Southern Dynasties began.',
        },
      },
      {
        text: {
          zh: '东晋一百年间，江南得到了初步开发，南北经济的差距开始缩小。此后南方的王朝虽然更替频繁，江南的开发会继续下去吗？',
          en: 'In the Eastern Jin’s century the south saw its first real development, and the gap with the north began to close. Dynasties in the south would now change often; would the south’s development go on?',
        },
      },
    ],
    events: ['xijin_fall', 'l-xijin-6', 'dongjin', 'l-xijin-8', 'l-dongjin-1', 'l-dongjin-3', 'feishui', 'm-dongjin-403', 'l-dongjin-10', 'm-dongjin-417', 'm-nanbei-420'],
    people: [
      { name: { zh: '司马睿', en: 'Sima Rui' }, role: { zh: '东晋开国皇帝（晋元帝）', en: 'Founding emperor of the Eastern Jin (Emperor Yuan)' }, person: 'simarui' },
      { name: { zh: '王导', en: 'Wang Dao' }, role: { zh: '辅佐司马睿建立东晋的大族领袖', en: 'Clan leader who helped Sima Rui found the Eastern Jin' }, person: 'wangdao' },
      { name: { zh: '桓温', en: 'Huan Wen' }, role: { zh: '东晋权臣，多次北伐', en: 'Powerful Jin general who led several northern expeditions' }, person: 'huanwen' },
      { name: { zh: '刘裕', en: 'Liu Yu' }, role: { zh: '东晋将领，后建立南朝宋', en: 'Jin general who founded the Song of the Southern Dynasties' }, person: 'liuyu' },
    ],
    terms: [
      { term: { zh: '士族', en: 'Great clans (shizu)' }, def: { zh: '世代做大官、拥有大量土地和特权的家族。东晋时，王、谢等士族权势极大。', en: 'Families who held high office for generations, with great estates and privileges; under the Eastern Jin clans like the Wang and Xie were immensely powerful.' } },
      { term: { zh: '侨州郡县', en: 'Lodged provinces and counties' }, def: { zh: '东晋南朝在南方设置、沿用北方原地名的地方行政单位，用来安置北方移民。', en: 'Units of local government set up in the south under northern place names, to settle migrants from those places.' } },
      { term: { zh: '北伐', en: 'Northern expedition' }, def: { zh: '南方政权出兵进攻北方、试图收复中原的军事行动。', en: 'A campaign by a southern regime to strike north and recover the Central Plain.' } },
    ],
    sources: [
      {
        quote: { zh: '王与马，共天下。', en: 'The Wang and the Ma share the realm.' },
        cite: { zh: '《晋书·王敦传》', en: 'Book of Jin, Biography of Wang Dun' },
        gloss: { zh: '“马”指司马氏皇族。这句时人的话说明东晋皇权要依靠王氏等士族才能维持。', en: '“Ma” means the Sima royal house: people of the time saw that the Jin throne stood only with the support of clans like the Wang.' },
      },
      {
        quote: { zh: '祖逖不能清中原而复济者，有如大江！', en: 'If I, Zu Ti, cannot clear the Central Plain and yet cross back over, let the great river be my witness!' },
        cite: { zh: '《晋书·祖逖传》', en: 'Book of Jin, Biography of Zu Ti' },
        gloss: { zh: '祖逖渡江北伐时在江心立誓，表达了收复北方的决心，但司马睿给他的支持很少。', en: 'Zu Ti swore this in midstream as he set out, but Sima Rui gave him little support.' },
      },
    ],
    causes: ['jin-unity'],
    leads: ['nanbei-south'],
    textbook: [{ book: 'g7a', unit: 4 }, { book: 'hs1', unit: 2 }],
    themes: ['society'],
    checks: [
      {
        q: { zh: '下列哪一项不是东晋时江南得到开发的原因？', en: 'Which of these was NOT a reason the south developed under the Eastern Jin?' },
        options: [
          { zh: '北方人口南迁，带来劳动力和技术', en: 'Northern migrants brought labour and skills' },
          { zh: '江南自然条件优越', en: 'The south’s favourable climate and land' },
          { zh: '南方社会相对安定', en: 'The south was comparatively peaceful' },
          { zh: '东晋北伐收复了中原', en: 'Jin expeditions recovered the Central Plain' },
        ],
        answer: 3,
        why: { zh: '东晋的北伐都没有成功。其余三项共同推动了江南的开发。', en: 'None of the Jin expeditions succeeded. The other three together drove the south’s development.' },
      },
      {
        q: { zh: '“王与马，共天下”反映了东晋政治的什么特点？', en: 'What does “the Wang and the Ma share the realm” show about Eastern Jin politics?' },
        options: [
          { zh: '皇帝大权独揽', en: 'The emperor held all power' },
          { zh: '士族势力强大，皇权依靠士族', en: 'Great clans were strong and the throne depended on them' },
          { zh: '各族平等共治', en: 'All peoples ruled as equals' },
          { zh: '王氏取代司马氏，建立了新王朝', en: 'The Wang clan replaced the Sima and founded a new dynasty' },
        ],
        answer: 1,
        why: { zh: '东晋建立离不开王导等士族的支持，士族权势之大，甚至能与皇族并称。', en: 'The Eastern Jin was founded with the help of clans like Wang Dao’s, so powerful that they were named alongside the royal house.' },
      },
      {
        q: { zh: '东晋设置侨州、侨郡、侨县，主要是为了', en: 'Why did the Eastern Jin set up “lodged” provinces and counties?' },
        options: [
          { zh: '安置从北方南迁的人口', en: 'To settle migrants from the north' },
          { zh: '管理新征服的北方土地', en: 'To govern newly conquered northern land' },
          { zh: '安置内迁的匈奴人', en: 'To settle the Xiongnu who had moved in' },
          { zh: '准备迁都洛阳', en: 'To prepare a move to Luoyang' },
        ],
        answer: 0,
        why: { zh: '侨州郡县沿用北方原地名，是为大批南迁的北方士族和百姓设置的。', en: 'They kept the northern place names because they were set up for the northern clans and commoners who had moved south.' },
      },
    ],
  },
  {
    id: 'feishui',
    era: 'ejin',
    title: { zh: '前秦统一北方与淝水之战', en: 'Former Qin unites the north: the battle of the Fei River' },
    span: [351, 386],
    question: {
      zh: '前秦统一了北方，兵力远超东晋，为什么在淝水之战中惨败，自己也随之瓦解？',
      en: 'Former Qin united the north and had far more troops than the Eastern Jin. Why was it routed at the Fei River, and why did it then fall apart?',
    },
    answer: {
      zh: '前秦是靠武力在短时间内拼合起来的，被征服的各族贵族并不真心归附，军队人数虽多却人心不齐；苻坚又轻敌冒进。东晋则上下齐心，北府兵善战。一次大败就让前秦内部的矛盾全面爆发。',
      en: 'Former Qin had been pieced together by force in a short time; the nobles of the conquered peoples were not truly loyal, and its huge army was not of one mind. Fu Jian also underrated his enemy and pressed on rashly. The Eastern Jin, by contrast, was united and its Beifu army fought well. One great defeat set all of Former Qin’s hidden conflicts loose.',
    },
    maps: [
      { year: 376, label: { zh: '376年 · 前秦统一北方', en: '376 CE · Former Qin unites the north' } },
      { year: 386, label: { zh: '386年 · 北方再分裂', en: '386 CE · the north divided again' } },
    ],
    at: [113, 35, 44],
    background: [
      {
        year: 351,
        text: {
          zh: '西晋末年以来，北方各族先后建立许多政权，你争我夺，史称“十六国”。羯族建立的后赵曾[[m-dongjin-329|统一北方大部]]，350年[[m-dongjin-350|政权被冉闵夺取]]，北方再陷混乱。351年，氐族[[m-dongjin-351|苻健在长安建立前秦]]。',
          en: 'From the last years of the Western Jin, different peoples founded one state after another in the north and fought over it: the age of the “Sixteen Kingdoms”. The Jie-founded Later Zhao [[m-dongjin-329|united most of it]], but in 350 [[m-dongjin-350|Ran Min seized its throne]] and the north fell into chaos again. In 351 [[m-dongjin-351|Fu Jiàn, a Di chieftain and uncle of the later ruler Fu Jiān, founded Former Qin at Chang’an]].',
        },
      },
      {
        year: 357,
        text: {
          zh: '357年[[l-dongjin-4|苻坚即位]]，重用汉人王猛。王猛整顿吏治，打击不法豪强，鼓励农业生产，兴办学校，前秦很快富强起来，成为北方最强大的政权。',
          en: 'In 357 [[l-dongjin-4|Fu Jian came to the throne]] and put the Han official Wang Meng in charge. Wang Meng cleaned up the administration, curbed lawless magnates, encouraged farming and opened schools, and Former Qin quickly became rich and strong, the mightiest state in the north.',
        },
      },
    ],
    course: [
      {
        year: 376,
        text: {
          zh: '前秦先[[m-dongjin-370|攻灭前燕]]，376年又[[m-dongjin-376|攻灭前凉与代国]]，统一了北方。为了笼络人心，苻坚对被征服的各族贵族十分宽厚，让鲜卑慕容垂、羌族姚苌等人保留着自己的部众。王猛临终前劝苻坚不要进攻东晋，而要先解决内部隐患。',
          en: 'Former Qin [[m-dongjin-370|conquered Former Yan]], then in 376 [[m-dongjin-376|Former Liang and Dai]], uniting the north. To win hearts, Fu Jian treated the conquered nobles generously, letting men like the Xianbei Murong Chui and the Qiang Yao Chang keep their own followers. On his deathbed Wang Meng urged him not to attack the Jin but to deal with these dangers at home first.',
        },
      },
      {
        year: 383,
        text: {
          zh: '383年，苻坚不听劝阻，率大军南下，想一举灭晋。东晋由谢安主持，谢玄率北府兵迎战。在[[feishui|淝水之战]]中，秦军后撤准备诱晋军渡河，阵势一乱便无法控制，晋军乘势猛攻，秦军大败而逃。东晋以少胜多。',
          en: 'In 383 Fu Jian ignored the warnings and led a great army south to finish the Jin at a stroke. Xie An directed the Jin defence and Xie Xuan led the Beifu army into battle. At [[feishui|the Fei River]] the Qin army drew back to lure the Jin across the river, but once its ranks fell into disorder there was no stopping the retreat; the Jin charged and the Qin army fled in rout. The smaller Jin army had beaten the larger.',
        },
      },
    ],
    impact: [
      {
        year: 386,
        text: {
          zh: '淝水战败后，前秦内部的矛盾全面爆发，[[m-dongjin-384|慕容垂、姚苌相继自立]]，前秦迅速瓦解，北方再次分裂。东晋则保住了江南，南方得以在相对安定中继续发展。',
          en: 'After the Fei River all of Former Qin’s tensions broke loose: [[m-dongjin-384|Murong Chui and Yao Chang set up their own states]], Former Qin crumbled, and the north was divided again. The Eastern Jin kept the south, which could go on developing in relative peace.',
        },
      },
      {
        text: {
          zh: '386年，鲜卑贵族[[m-dongjin-386|拓跋珪建立北魏]]。前秦的失败说明，单靠武力拼合起来的统一并不牢固。北方怎样才能真正统一，各族又怎样才能融合在一起？',
          en: 'In 386 the Xianbei noble [[m-dongjin-386|Tuoba Gui founded the Northern Wei]]. Former Qin’s collapse showed that unity pieced together by force alone does not last. How could the north be truly united, and its peoples truly brought together?',
        },
      },
    ],
    events: ['m-dongjin-329', 'm-dongjin-350', 'm-dongjin-351', 'l-dongjin-4', 'm-dongjin-370', 'm-dongjin-376', 'feishui', 'm-dongjin-384', 'm-dongjin-386'],
    people: [
      { name: { zh: '苻坚', en: 'Fu Jian' }, role: { zh: '前秦皇帝，统一北方，兵败淝水', en: 'Former Qin emperor who united the north and lost at the Fei River' }, person: 'fujian' },
      { name: { zh: '王猛', en: 'Wang Meng' }, role: { zh: '前秦丞相，辅佐苻坚富国强兵', en: 'Former Qin chancellor who made the state rich and strong' }, person: 'wangmeng' },
      { name: { zh: '谢安', en: 'Xie An' }, role: { zh: '东晋宰相，主持抵御前秦', en: 'Eastern Jin chief minister who directed the defence' }, person: 'xiean' },
      { name: { zh: '谢玄', en: 'Xie Xuan' }, role: { zh: '东晋将领，率北府兵取得淝水之战胜利', en: 'Jin general whose Beifu army won at the Fei River' }, person: 'xiexuan' },
    ],
    terms: [
      { term: { zh: '十六国', en: 'Sixteen Kingdoms' }, def: { zh: '从西晋末年到北魏统一北方（439年）前，北方各族先后建立的一系列政权的总称。', en: 'The name for the many states founded by different peoples in the north from the last years of the Western Jin to the Northern Wei’s reunification in 439.' } },
      { term: { zh: '北府兵', en: 'Beifu army' }, def: { zh: '东晋在京口一带以南迁北方人为主组建的精锐军队。', en: 'The Eastern Jin’s elite army, raised around Jingkou largely from northern migrants.' } },
      { term: { zh: '以少胜多', en: 'The few defeating the many' }, def: { zh: '兵力较少的一方抓住对手弱点取胜，淝水之战是著名战例。', en: 'A smaller army winning by striking at its enemy’s weak point; the Fei River is a famous example.' } },
    ],
    sources: [
      {
        quote: { zh: '以吾之众旅，投鞭于江，足断其流。', en: 'With my host, if every man threw his whip into the river, it would be enough to stop its flow.' },
        cite: { zh: '《晋书·苻坚载记》', en: 'Book of Jin, Record of Fu Jian' },
        gloss: { zh: '苻坚自恃兵多，把长江天险也不放在眼里，这种轻敌是他失败的原因之一。', en: 'Fu Jian trusted in numbers and thought nothing even of the Yangtze; this contempt for his enemy was part of why he lost.' },
      },
      {
        quote: { zh: '闻风声鹤唳，皆以为王师已至。', en: 'Hearing the wind and the cry of cranes, they all thought the imperial army had come.' },
        cite: { zh: '《晋书·谢玄传》', en: 'Book of Jin, Biography of Xie Xuan' },
        gloss: { zh: '溃逃的秦军惊恐到听见风声和鹤叫都以为追兵来了，可见这支大军一败就彻底崩溃了。', en: 'The fleeing Qin soldiers took wind and birdcalls for pursuers: once beaten, the great army fell apart completely.' },
      },
    ],
    causes: ['jin-unity'],
    leads: ['north-wei'],
    textbook: [{ book: 'g7a', unit: 4 }, { book: 'hs1', unit: 2 }],
    themes: ['change', 'frontier'],
    checks: [
      {
        q: { zh: '淝水之战后前秦迅速瓦解，这说明', en: 'Former Qin fell apart quickly after the Fei River. What does this show?' },
        options: [
          { zh: '前秦靠武力拼合，内部并不稳固', en: 'Its unity was forced together and not solid inside' },
          { zh: '东晋军队乘胜北上，统一了北方', en: 'The Jin army pressed north and united the north itself' },
          { zh: '北方各族已经完全融合', en: 'The northern peoples were already fully merged' },
          { zh: '前秦长期战乱，经济早已崩溃', en: 'Years of war had already wrecked Former Qin’s economy' },
        ],
        answer: 0,
        why: { zh: '被征服的各族贵族保留着实力，一遇大败就纷纷自立。东晋并没有统一北方。', en: 'Conquered nobles had kept their followers and broke away as soon as Qin was beaten. The Jin never united the north.' },
      },
      {
        q: { zh: '苻坚“投鞭断流”的话，反映了他在淝水之战前', en: 'Fu Jian’s boast about throwing whips into the river shows that before the battle he' },
        options: [
          { zh: '重视长江的防守', en: 'Took the Yangtze defences seriously' },
          { zh: '倚仗兵多而轻敌', en: 'Trusted in numbers and underrated his enemy' },
          { zh: '打算与东晋议和', en: 'Meant to make peace with the Jin' },
          { zh: '担心军粮不足', en: 'Worried about running out of grain' },
        ],
        answer: 1,
        why: { zh: '他认为凭大军人数就能越过长江，没有看到自己内部的问题和东晋的实力。', en: 'He thought sheer numbers would carry him over the Yangtze, blind to his own weaknesses and to the Jin’s strength.' },
      },
      {
        q: { zh: '淝水之战对南方的影响是', en: 'What did the Fei River battle mean for the south?' },
        options: [
          { zh: '前秦攻占江南，统一了南北', en: 'Former Qin took the south and united north and south' },
          { zh: '东晋迁都洛阳', en: 'The Jin moved its capital to Luoyang' },
          { zh: '东晋保住江南，南方继续发展', en: 'The Jin kept the south, which went on developing' },
          { zh: '南北方从此统一', en: 'North and south were reunited' },
        ],
        answer: 2,
        why: { zh: '东晋以少胜多，避免了北方军队南下带来的破坏，江南的开发得以继续。', en: 'The Jin victory kept northern armies out of the south, so its development could continue.' },
      },
    ],
  },
  {
    id: 'north-wei',
    era: 'nanbei',
    title: { zh: '北魏孝文帝改革与民族交融', en: 'Emperor Xiaowen’s reforms and the blending of peoples' },
    span: [398, 534],
    question: {
      zh: '鲜卑人建立的北魏统一了北方，孝文帝为什么要迁都洛阳、推行汉化？这对民族交融有什么意义？',
      en: 'The Xianbei Northern Wei united the north. Why did Emperor Xiaowen move the capital to Luoyang and adopt Han ways, and what did that mean for the blending of peoples?',
    },
    answer: {
      zh: '北魏要统治以农耕为主的中原，鲜卑旧俗和偏北的平城都不适应；孝文帝迁都洛阳、改革风俗和制度，是为了巩固统治。改革加速了鲜卑与汉族的融合，北方民族交融进入了新阶段。',
      en: 'To rule the farming heartland, the Northern Wei found both old Xianbei customs and its far-northern capital at Pingcheng unsuited. Emperor Xiaowen moved to Luoyang and changed customs and institutions to secure his rule. The reforms sped the merging of Xianbei and Han and carried the blending of northern peoples to a new stage.',
    },
    maps: [
      { year: 440, label: { zh: '440年 · 北魏已统一北方', en: '440 CE · Wei has united the north' } },
      { year: 494, label: { zh: '494年 · 迁都洛阳', en: '494 CE · capital moved to Luoyang' } },
      { year: 535, label: { zh: '535年 · 东西魏分立', en: '535 CE · Eastern and Western Wei' } },
    ],
    at: [111, 38, 40],
    background: [
      {
        year: 440,
        text: {
          zh: '鲜卑拓跋部建立的北魏[[m-dongjin-398|迁都平城]]后逐渐强大，又多次[[l-nanbei-1|北伐柔然]]，保障北部边境。439年，北魏太武帝[[m-nanbei-439|攻灭北凉]]，统一了北方，结束了十六国以来北方长期分裂的局面。',
          en: 'The Northern Wei, founded by the Tuoba Xianbei, grew strong after [[m-dongjin-398|moving its capital to Pingcheng]] and [[l-nanbei-1|campaigned repeatedly against the Rouran]] to secure its northern border. In 439 Emperor Taiwu [[m-nanbei-439|conquered Northern Liang]] and united the north, ending the long division of the Sixteen Kingdoms.',
        },
      },
      {
        year: 485,
        text: {
          zh: '北魏统治的大部分地区以农耕为主，居民多是汉族，鲜卑原来的游牧习俗和统治方式难以适应。冯太后临朝时开始改革，485年[[m-nanbei-485|颁布均田令]]，推行均田制：把国家掌握的土地按人口分给农民耕种，农民向国家交纳租调。',
          en: 'Most of the land the Wei ruled was farmland and most of its people were Han; old Xianbei pastoral customs and ways of ruling fitted badly. Reform began under Empress Dowager Feng: in 485 [[m-nanbei-485|the equal-field law was issued]], setting up the equal-field system: state-held land was given to farmers by head count in return for grain and cloth taxes.',
        },
      },
    ],
    course: [
      {
        year: 494,
        text: {
          zh: '孝文帝亲政后认为，平城地处偏北，气候寒冷，粮食供应困难，又受柔然威胁，不便控制中原，也不利于学习汉族文化。他以南伐为名，率大军来到洛阳，494年正式[[xiaowendi|迁都洛阳]]。',
          en: 'Ruling in his own right, Emperor Xiaowen judged that Pingcheng was too far north: cold, hard to supply with grain, exposed to the Rouran, ill-placed to control the Central Plain, and far from Han learning. Announcing a campaign against the south, he led his army to Luoyang, and in 494 [[xiaowendi|moved the capital there]].',
        },
      },
      {
        year: 496,
        text: {
          zh: '迁都后，孝文帝推行一系列汉化改革：官员和百姓改穿汉服，朝廷上改说汉语，[[l-nanbei-8|鲜卑姓改为汉姓]]，皇族拓跋氏改姓元；鼓励鲜卑贵族与汉族士族通婚；采用汉族的官制和律令，尊崇孔子。',
          en: 'After the move came a string of reforms adopting Han ways: officials and people wore Han dress; Chinese replaced Xianbei at court; [[l-nanbei-8|Xianbei surnames became Han ones]], the royal Tuoba becoming Yuan; Xianbei nobles were encouraged to marry into Han gentry families; and Han official titles and laws were adopted, and Confucius honoured.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '孝文帝改革顺应了民族交融的趋势，促进了北魏政治、经济和文化的发展，鲜卑族与汉族在语言、习俗、血缘上越来越难以区分。北方各族的长期交往，丰富了中华文明的内容。',
          en: 'The reforms went with the tide of blending peoples and advanced the Wei’s government, economy and culture; in language, custom and family the Xianbei and the Han grew harder and harder to tell apart. Long contact among the northern peoples enriched Chinese civilisation.',
        },
      },
      {
        year: 534,
        text: {
          zh: '但迁都也带来了新的问题：留守北方边镇的鲜卑军民地位下降，523年[[m-nanbei-523|六镇起兵反魏]]，534年[[m-nanbei-534|北魏分裂]]为东魏、西魏，后来演变为北齐、北周。[[m-nanbei-577|北周灭北齐]]后，[[m-sui-581|杨坚建立隋朝]]，统一南北的条件逐渐成熟。',
          en: 'But the move brought new trouble: the Xianbei soldiers left in the northern garrisons lost status; in 523 [[m-nanbei-523|the Six Garrisons rose against the Wei]], and in 534 [[m-nanbei-534|the Wei split]] into Eastern and Western Wei, later Northern Qi and Northern Zhou. After [[m-nanbei-577|Zhou conquered Qi]], [[m-sui-581|Yang Jian founded the Sui]], and the time for uniting north and south drew near.',
        },
      },
    ],
    events: ['m-dongjin-398', 'l-nanbei-1', 'm-nanbei-439', 'm-nanbei-485', 'xiaowendi', 'l-nanbei-8', 'm-nanbei-523', 'm-nanbei-534', 'm-nanbei-577', 'm-sui-581'],
    people: [
      { name: { zh: '北魏孝文帝', en: 'Emperor Xiaowen of Northern Wei' }, role: { zh: '迁都洛阳、推行汉化改革', en: 'Moved the capital to Luoyang and led the reforms' }, person: 'xiaowendi' },
      { name: { zh: '冯太后', en: 'Empress Dowager Feng' }, role: { zh: '孝文帝的祖母，临朝推行均田制等改革', en: 'Xiaowen’s grandmother, who as regent began reforms such as the equal-field system' }, person: 'fengtaihou' },
      { name: { zh: '杨坚', en: 'Yang Jian' }, role: { zh: '北周大臣，后建立隋朝', en: 'Northern Zhou minister who founded the Sui' }, person: 'yangjian' },
    ],
    terms: [
      { term: { zh: '均田制', en: 'Equal-field system' }, def: { zh: '北魏起实行的土地制度：国家把掌握的土地按人口分给农民，农民承担赋税和徭役。', en: 'The land system begun by the Northern Wei: the state allotted land it held to farmers by head count, and they owed taxes and labour.' } },
      { term: { zh: '汉化', en: 'Adopting Han ways' }, def: { zh: '少数民族学习和采用汉族的语言、服饰、制度和文化。', en: 'A non-Han people taking up Han language, dress, institutions and culture.' } },
      { term: { zh: '民族交融', en: 'Blending of peoples' }, def: { zh: '不同民族在长期交往中相互学习、相互影响，逐渐融合。', en: 'Different peoples learning from and influencing each other through long contact, and gradually merging.' } },
    ],
    sources: [
      {
        quote: { zh: '今欲断诸北语，一从正音。', en: 'Now I wish to cut off the northern tongue and follow the correct speech in everything.' },
        cite: { zh: '《魏书·咸阳王禧传》', en: 'Book of Wei, Biography of Yuan Xi, Prince of Xianyang' },
        gloss: { zh: '孝文帝要求朝廷上不再说鲜卑语，而改说汉语，可见改革决心之大。', en: 'Xiaowen ordered that Xianbei no longer be spoken at court, only Chinese: a sign of how far he meant to go.' },
      },
    ],
    causes: ['feishui'],
    leads: ['sui-unify'],
    textbook: [{ book: 'g7a', unit: 4 }, { book: 'hs1', unit: 2 }],
    themes: ['change', 'frontier', 'society'],
    checks: [
      {
        q: { zh: '下列哪一项不是孝文帝迁都洛阳的原因？', en: 'Which of these was NOT a reason Emperor Xiaowen moved the capital to Luoyang?' },
        options: [
          { zh: '平城偏北，气候寒冷，粮食供应困难', en: 'Pingcheng was far north, cold and hard to supply' },
          { zh: '便于控制中原、学习汉族文化', en: 'Luoyang made it easier to control the Central Plain and learn Han culture' },
          { zh: '远离柔然的威胁', en: 'It was farther from the Rouran threat' },
          { zh: '平城已被南朝军队占领', en: 'Southern armies had captured Pingcheng' },
        ],
        answer: 3,
        why: { zh: '南朝军队从未攻到平城。其余三项都是孝文帝考虑的原因。', en: 'Southern armies never reached Pingcheng. The other three were all among Xiaowen’s reasons.' },
      },
      {
        q: { zh: '孝文帝规定鲜卑贵族改汉姓、与汉族通婚，最主要的作用是', en: 'What did ordering Xianbei nobles to take Han surnames and marry Han families chiefly achieve?' },
        options: [
          { zh: '促进了鲜卑族与汉族的融合', en: 'It sped the merging of Xianbei and Han' },
          { zh: '使北魏统一了南方', en: 'It let the Wei conquer the south' },
          { zh: '彻底消灭了鲜卑文化', en: 'It wiped out Xianbei culture entirely' },
          { zh: '使北方六镇军民的地位提高', en: 'It raised the status of the northern garrison soldiers' },
        ],
        answer: 0,
        why: { zh: '改姓、通婚让两族在家族和血缘上联系起来，加速了民族交融。北魏没有统一南方，六镇军民的地位反而下降了。', en: 'New names and marriages joined the two peoples by family and blood. The Wei never took the south, and the garrison soldiers’ status in fact fell.' },
      },
      {
        q: { zh: '北魏实行均田制的作用是', en: 'What did the Northern Wei’s equal-field system do?' },
        options: [
          { zh: '使豪强兼并更多土地，农民失去田产', en: 'Magnates seized more land and farmers lost theirs' },
          { zh: '让农民得到土地，增加了国家的赋税', en: 'It gave farmers land and raised state revenue' },
          { zh: '废除了一切赋税', en: 'It abolished all taxes' },
          { zh: '使鲜卑人恢复游牧', en: 'It returned the Xianbei to herding' },
        ],
        answer: 1,
        why: { zh: '国家把荒地等土地分给农民耕种，农民有了土地，国家也有了稳定的赋税来源。', en: 'The state gave land, much of it waste, to farmers to till; they gained a living and the state a steady tax base.' },
      },
    ],
  },
  {
    id: 'nanbei-south',
    era: 'nanbei',
    title: { zh: '南朝的更替与江南经济', en: 'The Southern Dynasties and the southern economy' },
    span: [420, 589],
    question: {
      zh: '南朝宋、齐、梁、陈四个朝代更替频繁，为什么江南经济仍然继续发展？',
      en: 'Song, Qi, Liang and Chen followed one another quickly in the south. Why did the southern economy keep growing all the same?',
    },
    answer: {
      zh: '南朝的更替大多是宫廷和将领之间的权力争夺，战乱主要集中在都城一带，江南大部分地区在较长时间里比较安定。加上东晋以来积累的人口和技术，江南的农业、手工业和商业继续发展。',
      en: 'The changes of dynasty were mostly power struggles among courtiers and generals, with fighting concentrated around the capital, so most of the south stayed fairly peaceful for long stretches. Building on the people and skills gathered since the Eastern Jin, its farming, crafts and trade kept growing.',
    },
    maps: [
      { year: 450, label: { zh: '450年 · 宋魏对峙', en: '450 CE · Song and Wei' } },
      { year: 560, label: { zh: '560年 · 陈与北齐、北周', en: '560 CE · Chen, Qi and Zhou' } },
    ],
    at: [116, 31, 36],
    background: [
      {
        year: 420,
        text: {
          zh: '公元420年，[[m-nanbei-420|刘裕代晋称帝]]，建立宋，南朝开始。南朝先后经历宋、齐、梁、陈四个朝代，都以建康为都城，与北朝隔江淮对峙，形成了南北朝并立的局面。',
          en: 'In 420 [[m-nanbei-420|Liu Yu took the throne from the Jin]] and founded the Song: the Southern Dynasties had begun. Song, Qi, Liang and Chen followed one another, all ruling from Jiankang and facing the northern dynasties across the Huai and the Yangtze.',
        },
      },
      {
        year: 450,
        text: {
          zh: '宋文帝在位时政治比较清明，社会安定，史称“元嘉之治”。但450年[[l-nanbei-4|元嘉北伐失利]]，北魏军队一度南下直抵长江北岸，此后南朝再也无力收复中原，南北对峙的格局稳定下来。',
          en: 'Under Emperor Wen of Song government was fairly clean and society settled: the “Good Rule of Yuanjia”. But in 450 [[l-nanbei-4|his northern expedition failed]] and Wei armies swept down to the north bank of the Yangtze. After that the south never again had the strength to recover the Central Plain, and the north–south standoff set firm.',
        },
      },
    ],
    course: [
      {
        year: 502,
        text: {
          zh: '南朝皇族内部常常互相残杀，掌握兵权的将领趁机夺位：479年[[m-nanbei-479|萧道成代宋建齐]]，502年[[m-nanbei-502|萧衍代齐建梁]]。梁武帝在位近五十年，前期较为安定，后来笃信佛教，曾[[l-nanbei-10|在同泰寺舍身为僧]]，朝政日渐松弛。',
          en: 'Southern royal houses often turned on their own, and generals with armies seized the throne: in 479 [[m-nanbei-479|Xiao Daocheng replaced Song with Qi]], and in 502 [[m-nanbei-502|Xiao Yan replaced Qi with Liang]]. Emperor Wu of Liang reigned almost fifty years, calmly at first; later, devoted to Buddhism, he [[l-nanbei-10|gave himself to the Tongtai temple as a monk]], and government grew slack.',
        },
      },
      {
        year: 548,
        text: {
          zh: '548年，东魏降将[[m-nanbei-548|侯景起兵叛梁]]，次年攻破建康，繁华的都城和周围地区遭到严重破坏。不久[[m-nanbei-554|西魏攻破江陵]]，梁朝丧失大片土地。557年[[m-nanbei-557|陈霸先建立陈朝]]，陈是南朝中疆域最小的一个。',
          en: 'In 548 [[m-nanbei-548|Hou Jing, a general who had defected from Eastern Wei, rebelled against Liang]] and the next year took Jiankang; the rich capital and the country around it were ravaged. Soon [[m-nanbei-554|Western Wei took Jiangling]] and Liang lost huge territories. In 557 [[m-nanbei-557|Chen Baxian founded the Chen]], the smallest of the southern dynasties.',
        },
      },
      {
        text: {
          zh: '朝代虽然频繁更替，江南的开发却没有停止。南方人民继续开垦荒地、兴修水利，水稻种植更加普遍，北方的小麦等作物也在南方推广；丝织、造纸、制瓷等手工业发展起来，建康成为人口众多、商业繁荣的大城市。',
          en: 'Dynasties came and went, but the opening of the south went on. Southerners kept clearing land and building waterworks; rice growing spread further, and northern crops like wheat were taken up in the south. Silk weaving, paper making and porcelain grew, and Jiankang became a big, busy city of trade.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '经过东晋南朝近三百年的开发，江南成为全国重要的经济区，南北经济趋于平衡。这为后来中国经济重心逐渐南移奠定了基础。',
          en: 'After nearly three centuries of Eastern Jin and Southern Dynasties development, the south had become one of the country’s key economic regions, roughly in balance with the north. This laid the base for the later southward shift of China’s economic centre.',
        },
      },
      {
        year: 589,
        text: {
          zh: '但陈朝国力弱小，统治者奢侈腐败，而北方的隋已统一北方、国力强盛。589年[[m-sui-589|隋军攻破建康]]，陈朝灭亡。隋是怎样完成统一的，又怎样把南北重新连接起来？',
          en: 'But Chen was weak and its rulers extravagant and corrupt, while the Sui had united the north and grown strong. In 589 [[m-sui-589|Sui armies took Jiankang]] and Chen was gone. How did the Sui complete the reunification, and how did it tie north and south back together?',
        },
      },
    ],
    events: ['m-nanbei-420', 'l-nanbei-4', 'm-nanbei-479', 'm-nanbei-502', 'l-nanbei-10', 'm-nanbei-548', 'm-nanbei-554', 'm-nanbei-557', 'm-sui-589'],
    people: [
      { name: { zh: '刘裕', en: 'Liu Yu' }, role: { zh: '南朝宋的建立者（宋武帝）', en: 'Founder of the Song (Emperor Wu of Song)' }, person: 'liuyu' },
      { name: { zh: '萧衍', en: 'Xiao Yan' }, role: { zh: '梁朝的建立者（梁武帝），笃信佛教', en: 'Founder of the Liang (Emperor Wu of Liang), a devout Buddhist' }, person: 'xiaoyan' },
      { name: { zh: '侯景', en: 'Hou Jing' }, role: { zh: '东魏降将，起兵叛梁，攻破建康', en: 'Defector from Eastern Wei who rebelled and sacked Jiankang' }, person: 'houjing' },
      { name: { zh: '陈霸先', en: 'Chen Baxian' }, role: { zh: '陈朝的建立者', en: 'Founder of the Chen' }, person: 'chenbaxian' },
    ],
    terms: [
      { term: { zh: '南朝', en: 'Southern Dynasties' }, def: { zh: '420—589年先后建都建康的宋、齐、梁、陈四个朝代。', en: 'The four dynasties, Song, Qi, Liang and Chen, that ruled from Jiankang between 420 and 589.' } },
      { term: { zh: '北朝', en: 'Northern Dynasties' }, def: { zh: '与南朝对峙的北魏、东魏、西魏、北齐、北周。', en: 'The Northern Wei, Eastern Wei, Western Wei, Northern Qi and Northern Zhou, which faced the south.' } },
      { term: { zh: '经济重心南移', en: 'Southward shift of the economic centre' }, def: { zh: '中国经济最发达的地区由黄河流域逐渐转移到长江流域的过程，到南宋时完成。', en: 'The gradual move of China’s most productive region from the Yellow River to the Yangtze basin, complete by the Southern Song.' } },
    ],
    sources: [
      {
        quote: { zh: '丝绵布帛之饶，覆衣天下。', en: 'Its wealth of silk, floss and cloth clothes the whole realm.' },
        cite: { zh: '《宋书》卷五十四“史臣曰”', en: 'Book of Song, chapter 54, the historian’s comment' },
        gloss: { zh: '南朝的史家已经看到，江南出产的丝织品丰富到足以供应全国，可见江南经济的发展。', en: 'A southern historian could already say the south’s textiles were enough to clothe the realm: a measure of how far it had come.' },
      },
    ],
    causes: ['ejin-south'],
    leads: ['sui-unify'],
    textbook: [{ book: 'g7a', unit: 4 }, { book: 'hs1', unit: 2 }],
    themes: ['society', 'change'],
    checks: [
      {
        q: { zh: '南朝朝代更替频繁，但江南经济仍在发展，主要是因为', en: 'Dynasties changed often, yet the southern economy grew. Chiefly because' },
        options: [
          { zh: '战乱多在都城一带，江南大部较安定', en: 'Fighting stayed near the capital; most of the south was calm' },
          { zh: '南朝统一了北方', en: 'The south had united the north' },
          { zh: '南朝各代都废除了农民的赋税', en: 'Each southern dynasty abolished the farmers’ taxes' },
          { zh: '北方人口全部南迁，北方从此彻底荒废', en: 'Every northerner had moved south, leaving the north wholly empty' },
        ],
        answer: 0,
        why: { zh: '朝代更替多是上层的权力争夺，加上东晋以来积累的人口和技术，江南生产得以持续发展。', en: 'Changes of dynasty were mostly struggles at the top; with the people and skills gathered since the Eastern Jin, production kept rising.' },
      },
      {
        q: { zh: '侯景之乱对江南造成的主要影响是', en: 'What was the main effect of Hou Jing’s rebellion on the south?' },
        options: [
          { zh: '梁朝借机北伐，促进了南北统一', en: 'Liang used it to march north and reunite the country' },
          { zh: '建康一带遭严重破坏，梁朝衰落', en: 'Jiankang and its region were ravaged and Liang declined' },
          { zh: '使江南经济超过北方', en: 'It made the south richer than the north' },
          { zh: '使北魏迁都洛阳', en: 'It made the Wei move to Luoyang' },
        ],
        answer: 1,
        why: { zh: '侯景攻破建康，繁华地区遭到浩劫，梁朝从此一蹶不振，土地大量丧失。', en: 'Hou Jing’s sack of Jiankang devastated the richest region, and Liang never recovered, losing much of its land.' },
      },
      {
        q: { zh: '东晋南朝时期江南的开发，对中国历史的长远意义是', en: 'What was the long-term significance of the south’s development under the Eastern Jin and Southern Dynasties?' },
        options: [
          { zh: '使南方从此成为全国的政治中心', en: 'It made the south the political centre of the whole country for good' },
          { zh: '结束了南北分裂', en: 'It ended the division of north and south' },
          { zh: '为经济重心南移奠定了基础', en: 'It laid the base for the southward shift of the economic centre' },
          { zh: '使北方经济彻底衰落', en: 'It ruined the northern economy' },
        ],
        answer: 2,
        why: { zh: '江南成为重要经济区，南北经济趋于平衡，这是后来经济重心南移的开端。', en: 'The south became a key economic region roughly level with the north: the beginning of the later shift south.' },
      },
    ],
  },
  {
    id: 'six-culture',
    era: 'nanbei',
    title: { zh: '魏晋南北朝的科技与文化', en: 'Science and culture from the Wei–Jin to the Northern & Southern Dynasties' },
    span: [220, 589],
    question: {
      zh: '魏晋南北朝是一个政权分立、战乱频繁的时代，为什么科技和文化反而取得了许多重要成就？',
      en: 'The Wei, Jin and Northern and Southern Dynasties were an age of rival states and frequent war. Why did science and culture achieve so much all the same?',
    },
    answer: {
      zh: '各族交融和南北交流带来了新的知识与风格，佛教的传入丰富了思想和艺术，江南的开发和生产的需要推动了科技的总结。许多学者和艺术家在动荡中坚持探索，取得了领先世界的成就，为隋唐文化的繁荣打下了基础。',
      en: 'The blending of peoples and contact between north and south brought new knowledge and styles; Buddhism enriched thought and art; and the opening of the south and the needs of production pushed people to gather and test practical knowledge. Scholars and artists kept working through the turmoil, reaching world-leading results and laying the ground for the flowering of Sui–Tang culture.',
    },
    maps: [
      { year: 353, label: { zh: '353年 · 东晋与十六国', en: '353 CE · Eastern Jin and the Sixteen Kingdoms' } },
      { year: 500, label: { zh: '500年 · 南北朝', en: '500 CE · north and south' } },
    ],
    at: [110, 34, 50],
    background: [
      {
        text: {
          zh: '这一时期国家分裂，但各族在交往中相互学习，北方人南迁又把中原的文化带到了江南。两汉之际传入的佛教这时广泛传播：三国时[[l-sanguo-12|康僧会到建业传播佛法]]，后来[[l-dongjin-9|鸠摩罗什在长安主持翻译佛经]]，大量佛典被译成汉文。',
          en: 'The country was divided, but peoples learned from one another, and northern migrants carried the culture of the Central Plain south. Buddhism, which had arrived between the Western and Eastern Han, now spread widely: in the Three Kingdoms [[l-sanguo-12|Kang Senghui preached at Jianye]], and later [[l-dongjin-9|Kumarajiva led the translation of scriptures at Chang’an]], turning a great body of Buddhist texts into Chinese.',
        },
      },
      {
        year: 399,
        text: {
          zh: '中国僧人也主动西行求法。399年，[[l-dongjin-8|法显从长安出发]]，经西域到达天竺，十多年后带着佛经回国，写下《佛国记》，记录了沿途各国的情况。中外文化的交流，为这一时期的思想和艺术注入了新的内容。',
          en: 'Chinese monks also went west to seek the teachings. In 399 [[l-dongjin-8|Faxian set out from Chang’an]], crossed the Western Regions to India, and returned over a decade later with scriptures, writing A Record of Buddhist Kingdoms about the lands he passed. This exchange poured new content into the thought and art of the age.',
        },
      },
    ],
    course: [
      {
        year: 462,
        text: {
          zh: '科技方面，西晋[[l-sanguo-15|裴秀总结了制图的方法]]。南朝[[zuchongzhi|祖冲之]]把圆周率精确到3.1415926至3.1415927之间，领先世界近一千年。北魏[[l-nanbei-11|郦道元]]著《水经注》，记载了一千多条河流；[[qimin|贾思勰]]总结黄河中下游的农牧经验，写成《齐民要术》。',
          en: 'In science, [[l-sanguo-15|Pei Xiu of the Western Jin set out the principles of map-making]]. [[zuchongzhi|Zu Chongzhi]] of the Southern Dynasties fixed pi between 3.1415926 and 3.1415927, nearly a thousand years ahead of the rest of the world. In the Northern Wei, [[l-nanbei-11|Li Daoyuan]] wrote the Commentary on the Water Classic, describing over a thousand rivers, and [[qimin|Jia Sixie]] gathered the farming and herding experience of the middle and lower Yellow River into the Essential Arts for the People.',
        },
      },
      {
        year: 353,
        text: {
          zh: '书画方面，东晋[[wangxizhi|王羲之]]博采众长，他的行书《兰亭序》被誉为“天下第一行书”，他也被尊为“书圣”；顾恺之擅长人物画，注重传神，代表作有《洛神赋图》。',
          en: 'In calligraphy and painting, [[wangxizhi|Wang Xizhi]] of the Eastern Jin drew on many masters; his running-script Preface to the Orchid Pavilion Poems is hailed as the finest in that style, and he is honoured as the Sage of Calligraphy. Gu Kaizhi excelled at figures and sought to capture the spirit; his best-known work is Nymph of the Luo River.',
        },
      },
      {
        year: 460,
        text: {
          zh: '随着佛教的盛行，各地开凿石窟、雕刻佛像。366年僧人在敦煌[[l-dongjin-5|开凿莫高窟]]；北魏开凿了大同[[grottoes|云冈石窟和洛阳龙门石窟]]。石窟艺术吸收了外来的风格，又逐渐融入中国传统的审美。',
          en: 'As Buddhism flourished, cave temples were cut and statues carved across the land. In 366 a monk [[l-dongjin-5|began the Mogao caves]] at Dunhuang; the Northern Wei cut [[grottoes|the Yungang caves at Datong and the Longmen caves at Luoyang]]. Cave art took in foreign styles and blended them, step by step, with Chinese taste.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '文学和思想也很活跃。东晋[[l-dongjin-11|陶渊明辞官归隐]]，写下许多田园诗；南朝[[l-nanbei-9|刘勰著《文心雕龙》]]，系统地评论文学创作。范缜作《神灭论》，反对佛教宣扬的灵魂不灭的说法。',
          en: 'Literature and thought were lively too. In the Eastern Jin [[l-dongjin-11|Tao Yuanming gave up office and retired to the country]], writing his poems of field and garden; in the south [[l-nanbei-9|Liu Xie wrote The Literary Mind and the Carving of Dragons]], a systematic study of writing. Fan Zhen wrote On the Extinction of the Spirit, arguing against the Buddhist teaching that the soul never dies.',
        },
      },
      {
        text: {
          zh: '魏晋南北朝的科技与文化，融合了南北各地、各民族以及外来的成分，内容更加丰富。这些成就直接为隋唐文化的繁荣准备了条件。',
          en: 'The science and culture of these centuries blended north and south, many peoples and foreign elements, and grew richer for it. They prepared the way directly for the flowering of Sui–Tang culture.',
        },
      },
    ],
    events: ['l-sanguo-12', 'l-dongjin-9', 'l-dongjin-8', 'l-sanguo-15', 'zuchongzhi', 'l-nanbei-11', 'qimin', 'wangxizhi', 'l-dongjin-5', 'grottoes', 'l-dongjin-11', 'l-nanbei-9'],
    people: [
      { name: { zh: '祖冲之', en: 'Zu Chongzhi' }, role: { zh: '南朝数学家，精确推算圆周率', en: 'Southern Dynasties mathematician who calculated pi precisely' }, person: 'zuchongzhi' },
      { name: { zh: '贾思勰', en: 'Jia Sixie' }, role: { zh: '北魏农学家，著《齐民要术》', en: 'Northern Wei agronomist, author of the Essential Arts for the People' }, person: 'jiasixie' },
      { name: { zh: '王羲之', en: 'Wang Xizhi' }, role: { zh: '东晋书法家，被尊为“书圣”', en: 'Eastern Jin calligrapher, the Sage of Calligraphy' }, person: 'wangxizhi' },
      { name: { zh: '顾恺之', en: 'Gu Kaizhi' }, role: { zh: '东晋画家，代表作《洛神赋图》', en: 'Eastern Jin painter of Nymph of the Luo River' }, person: 'gukaizhi' },
      { name: { zh: '郦道元', en: 'Li Daoyuan' }, role: { zh: '北魏地理学家，著《水经注》', en: 'Northern Wei geographer, author of the Commentary on the Water Classic' }, person: 'lidaoyuan' },
    ],
    terms: [
      { term: { zh: '圆周率', en: 'Pi (π)' }, def: { zh: '圆的周长与直径的比值。祖冲之算出的数值精确到小数点后第七位。', en: 'The ratio of a circle’s circumference to its diameter; Zu Chongzhi’s value was correct to seven decimal places.' } },
      { term: { zh: '《齐民要术》', en: 'Essential Arts for the People' }, def: { zh: '贾思勰所著农书，是我国现存最早的一部完整农书。', en: 'Jia Sixie’s book on farming, the oldest complete farming treatise that survives in China.' } },
      { term: { zh: '石窟艺术', en: 'Cave-temple art' }, def: { zh: '在山崖上开凿洞窟，并在其中雕塑佛像、绘制壁画的佛教艺术。', en: 'Buddhist art of caves cut into cliffs and filled with carved statues and wall paintings.' } },
    ],
    sources: [
      {
        quote: { zh: '采捃经传，爰及歌谣，询之老成，验之行事。', en: 'I gathered from the classics and their commentaries, and from folk sayings and songs; I asked experienced elders, and tested it all in practice.' },
        cite: { zh: '贾思勰《齐民要术·序》', en: 'Jia Sixie, Essential Arts for the People, preface' },
        gloss: { zh: '贾思勰既读书，又向老农请教，还亲自验证，这正是这一时期科技成就的来源之一。', en: 'Jia Sixie read books, asked old farmers and tested what he learned himself: one source of the age’s scientific achievement.' },
      },
      {
        quote: { zh: '神即形也，形即神也；是以形存则神存，形谢则神灭也。', en: 'The spirit is the body and the body is the spirit; so while the body lasts the spirit lasts, and when the body withers the spirit perishes.' },
        cite: { zh: '范缜《神灭论》（《梁书·范缜传》）', en: 'Fan Zhen, On the Extinction of the Spirit (Book of Liang, Biography of Fan Zhen)' },
        gloss: { zh: '佛教盛行时也有人公开与之辩论，说明这一时期的思想十分活跃。', en: 'Even when Buddhism was at its height, some argued against it openly: thought in this age was lively.' },
      },
    ],
    causes: ['han-culture'],
    leads: [],
    textbook: [{ book: 'g7a', unit: 4 }, { book: 'hs1', unit: 2 }],
    themes: ['culture', 'exchange'],
    checks: [
      {
        q: { zh: '祖冲之、贾思勰、郦道元的成就有一个共同点，那就是', en: 'What do the achievements of Zu Chongzhi, Jia Sixie and Li Daoyuan have in common?' },
        options: [
          { zh: '都是佛教经典', en: 'They are all Buddhist scriptures' },
          { zh: '都建立在长期观察、计算和实践上', en: 'All rested on long observation, calculation and practice' },
          { zh: '都是在统一王朝的大力支持下完成的', en: 'All were made with the strong backing of a unified dynasty' },
          { zh: '都是从外国传入的', en: 'All came from abroad' },
        ],
        answer: 1,
        why: { zh: '圆周率靠精密计算，《齐民要术》总结了农牧经验，《水经注》来自对河流的考察和资料搜集，都是在分裂时期完成的。', en: 'Pi came from careful calculation, the farming book from gathered experience, the river commentary from study of rivers and records, all during the age of division.' },
      },
      {
        q: { zh: '云冈石窟、龙门石窟的开凿，主要反映了', en: 'What chiefly does the cutting of the Yungang and Longmen caves reflect?' },
        options: [
          { zh: '道教的兴起', en: 'The rise of Daoism' },
          { zh: '北魏佛教盛行，吸收融合外来艺术', en: 'Buddhism thriving under the Northern Wei, blending in foreign art' },
          { zh: '南朝经济繁荣，帝王竞相建造寺院', en: 'Southern wealth, with rulers vying to build temples' },
          { zh: '西晋统一后国力强盛，大兴土木', en: 'A strong Western Jin building after it united the country' },
        ],
        answer: 1,
        why: { zh: '两处石窟都始凿于北魏，佛像风格既有外来影响，又逐渐中国化。', en: 'Both were begun under the Northern Wei; their statues show foreign influence becoming steadily Chinese.' },
      },
      {
        q: { zh: '魏晋南北朝战乱频繁，文化却很繁荣，下列解释最合理的是', en: 'The age was full of war yet culture flourished. Which explanation is best?' },
        options: [
          { zh: '战争本身直接产生了科技和文化成就', en: 'War itself directly produced the advances in science and culture' },
          { zh: '这一时期完全没有战争', en: 'There was in fact no war' },
          { zh: '各族交融、南北交流和佛教传入带来新内容', en: 'Peoples mixing, north–south contact and Buddhism brought new ideas' },
          { zh: '只有北方取得了文化成就，南方文化则完全停滞', en: 'Only the north achieved anything in culture; southern culture stood wholly still' },
        ],
        answer: 2,
        why: { zh: '不同民族、地区和外来文化在交流中相互融合，使这一时期的科技与文化更加丰富。南北方都取得了成就。', en: 'Peoples, regions and foreign cultures met and mixed, enriching science and culture; both north and south contributed.' },
      },
    ],
  },
];
