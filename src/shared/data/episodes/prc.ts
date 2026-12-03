import type { Episode } from '../types.ts';

/** 中华人民共和国 — Batch H (八下 units 1–7, 纲要上 units 9–11). */
export const PRC: Episode[] = [
  // ------------------------------------------------------------------ 中华人民共和国成立
  {
    id: 'prc-founding',
    era: 'prc',
    title: { zh: '中华人民共和国成立', en: 'The founding of the People’s Republic of China' },
    span: [1949, 1950],
    question: {
      zh: '1949年10月1日为什么被看作中国历史的一个新起点？新中国是怎样建立起来的？',
      en: 'Why is 1 October 1949 seen as a new starting point in Chinese history, and how was the new state set up?',
    },
    answer: {
      zh: '解放战争的胜利使国民党政府在大陆的统治覆灭；中国人民政治协商会议制定《共同纲领》、选出中央人民政府，开国大典宣告新中国成立。它结束了一百多年来被侵略、被奴役的历史，人民成为国家的主人，中国从此走上独立自主的道路。',
      en: 'Victory in the War of Liberation ended Kuomintang rule on the mainland; the Chinese People’s Political Consultative Conference (CPPCC) adopted the Common Programme and chose a Central People’s Government, and the founding ceremony proclaimed the new state. It ended more than a century of invasion and subjugation, made the people masters of the country and set China on an independent path.',
    },
    maps: [
      { year: 1949, label: { zh: '1949年 · 新中国成立', en: '1949 · the PRC is founded' } },
    ],
    at: [116.5, 36.5, 38],
    background: [
      {
        year: 1948,
        text: {
          zh: '1948年秋到1949年初，人民解放军接连进行[[sanda|三大战役]]，国民党军队的主力基本被消灭，长江以北的大部分地区获得解放。国民党政府想借和谈争取时间，但拒绝在国内和平协定上签字，战争只能继续下去。',
          en: 'From autumn 1948 to early 1949 the People’s Liberation Army fought [[sanda|three great campaigns]] that destroyed most of the Kuomintang’s main forces and freed most of the land north of the Yangtze. The Kuomintang government used peace talks to buy time but refused to sign the Agreement on Internal Peace, so the war went on.',
        },
      },
      {
        year: 1949,
        text: {
          zh: '1949年4月，解放军百万大军发起[[dujiang|渡江战役]]，横渡长江，23日占领南京，国民党在大陆的统治宣告覆灭。军事上的胜利已成定局，摆在中国共产党面前的问题变成了：怎样建立一个新的国家？',
          en: 'In April 1949 a million PLA soldiers launched the [[dujiang|Yangtze crossing]] and took Nanjing on the 23rd: Kuomintang rule on the mainland was finished. With victory in the field certain, the question before the Communist Party became how to build a new state.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '1949年9月，中国人民政治协商会议第一届全体会议在北平召开，各党派、各团体、各民族的代表共商建国大计。会议通过起临时宪法作用的《共同纲领》，决定定都北平并改名北京，以五星红旗为国旗，以《义勇军进行曲》为代国歌，选举毛泽东为中央人民政府主席，朱德、宋庆龄等为副主席。',
          en: 'In September 1949 the first plenary session of the Chinese People’s Political Consultative Conference met in Beiping, bringing together parties, organisations and nationalities to plan the new state. It adopted the Common Programme as a provisional constitution, made Beiping the capital under the name Beijing, chose the five-star red flag as the national flag and the March of the Volunteers as the provisional anthem, and elected Mao Zedong chairman of the Central People’s Government, with Zhu De, Soong Ching-ling and others as vice-chairs.',
        },
      },
      {
        text: {
          zh: '1949年10月1日下午，北京天安门广场举行[[founding|开国大典]]。毛泽东在城楼上宣告中华人民共和国中央人民政府成立，并按动电钮升起第一面五星红旗，随后朱德总司令检阅了受阅部队。当天，周恩来被任命为政务院总理兼外交部长。新中国成立后，解放军继续进军，到1950年，除西藏等地外，大陆基本获得解放。',
          en: 'On the afternoon of 1 October 1949 the [[founding|founding ceremony]] was held in Tiananmen Square. From the gate tower Mao Zedong proclaimed the founding of the Central People’s Government of the People’s Republic of China and pressed the button that raised the first five-star red flag; then the commander-in-chief Zhu De reviewed the parade. That day Zhou Enlai was appointed premier of the Government Administration Council and foreign minister. The PLA kept advancing, and by 1950 the mainland, apart from Tibet and a few other areas, had been liberated.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '新中国的成立标志着新民主主义革命取得伟大胜利，结束了一百多年来中国被侵略、被奴役的屈辱历史，也结束了半殖民地半封建社会的历史。中国人民从此站起来了，成为国家的主人；这一变化也改变了世界政治力量的对比。',
          en: 'The founding marked the great victory of the New Democratic Revolution. It ended more than a century of humiliation, invasion and subjugation, and the age of the semi-colonial, semi-feudal society. The Chinese people had stood up and become masters of their country, and the world balance of power shifted with them.',
        },
      },
      {
        text: {
          zh: '但新生的政权面临重重考验：外部有战争威胁，国内许多农民还没有土地，西藏尚未解放。怎样巩固新生的人民政权，是新中国接下来要回答的问题。',
          en: 'Yet the young state faced hard tests: the threat of war from outside, millions of peasants still without land, and Tibet not yet liberated. How to make the new people’s government secure was the next question.',
        },
      },
    ],
    events: ['sanda', 'dujiang', 'founding'],
    people: [
      { name: { zh: '毛泽东', en: 'Mao Zedong' }, role: { zh: '中央人民政府主席，在开国大典上宣告新中国成立', en: 'Chairman of the Central People’s Government; proclaimed the PRC' }, person: 'maozedong' },
      { name: { zh: '周恩来', en: 'Zhou Enlai' }, role: { zh: '政务院总理兼外交部长', en: 'Premier of the Government Administration Council and foreign minister' }, person: 'zhouenlai' },
      { name: { zh: '朱德', en: 'Zhu De' }, role: { zh: '人民解放军总司令，在开国大典上检阅部队', en: 'PLA commander-in-chief; reviewed the founding parade' }, person: 'zhude' },
      { name: { zh: '宋庆龄', en: 'Soong Ching-ling' }, role: { zh: '中央人民政府副主席', en: 'Vice-chair of the Central People’s Government' }, person: 'songqingling' },
    ],
    terms: [
      { term: { zh: '中国人民政治协商会议', en: 'Chinese People’s Political Consultative Conference (CPPCC)' }, def: { zh: '中国共产党领导的多党合作和政治协商的组织；1949年的第一届全体会议代行了全国人民代表大会的职权。', en: 'The body for multi-party cooperation and consultation led by the CPC; its first plenary session in 1949 acted for a National People’s Congress not yet elected.' } },
      { term: { zh: '《共同纲领》', en: 'The Common Programme' }, def: { zh: '1949年政协会议通过的建国纲领，在第一部宪法颁布前起临时宪法的作用。', en: 'The founding programme adopted by the CPPCC in 1949; it served as a provisional constitution until 1954.' } },
      { term: { zh: '新民主主义革命', en: 'New Democratic Revolution' }, def: { zh: '中国共产党领导人民进行的反对帝国主义、封建主义和官僚资本主义的革命，以新中国成立为基本胜利的标志。', en: 'The CPC-led revolution against imperialism, feudalism and bureaucrat-capitalism, whose basic victory was the founding of the PRC.' } },
    ],
    sources: [
      {
        quote: { zh: '占人类总数四分之一的中国人从此站立起来了。', en: 'The Chinese, one quarter of humanity, have from now on stood up.' },
        cite: { zh: '毛泽东《中国人民站起来了》（1949年9月政协第一届全体会议开幕词）', en: 'Mao Zedong, “The Chinese People Have Stood Up” (opening address to the CPPCC, September 1949)' },
        gloss: { zh: '“站立起来”：新中国的成立意味着中国人民摆脱了被压迫的地位，成为国家的主人。', en: '“Stood up”: the founding meant the Chinese people were no longer oppressed but masters of their own country.' },
      },
    ],
    causes: ['liberation-war'],
    leads: ['prc-consolidate', 'one-country', 'diplomacy'],
    textbook: [{ book: 'g8b', unit: 1 }, { book: 'hs1', unit: 9 }],
    themes: ['unity', 'change'],
    checks: [
      {
        q: { zh: '在第一部宪法颁布之前，起临时宪法作用的是哪一个文件？', en: 'Which document served as a provisional constitution before the first constitution?' },
        options: [
          { zh: '《中华民国临时约法》', en: 'The Provisional Constitution of the Republic of China' },
          { zh: '《共同纲领》', en: 'The Common Programme' },
          { zh: '《论十大关系》', en: 'On the Ten Major Relationships' },
          { zh: '《土地改革法》', en: 'The Land Reform Law' },
        ],
        answer: 1,
        why: { zh: '1949年政协会议通过《共同纲领》，到1954年宪法颁布前起临时宪法作用。《临时约法》是1912年中华民国的文件。', en: 'The CPPCC adopted the Common Programme in 1949 and it served until the 1954 Constitution. The Provisional Constitution belongs to the Republic of 1912.' },
      },
      {
        q: { zh: '为什么说新中国的成立是中国历史上的新起点？', en: 'Why was the founding of the PRC a new starting point?' },
        options: [
          { zh: '它推翻了清朝统治，结束了两千多年的封建君主专制制度', en: 'It overthrew the Qing and ended two thousand years of monarchy' },
          { zh: '它使中国一举成为世界经济强国，摆脱了贫困', en: 'It made China an economic great power at once and ended poverty' },
          { zh: '它结束了百余年被侵略被奴役的历史，人民成为国家主人', en: 'It ended a century of invasion and subjugation and made the people masters' },
          { zh: '它标志着三大改造完成，社会主义基本制度已经建立', en: 'It marked the three transformations done and the basic socialist system in place' },
        ],
        answer: 2,
        why: { zh: '结束君主专制的是辛亥革命；社会主义基本制度到1956年才初步建立；新中国成立时经济还很落后。', en: 'The 1911 Revolution ended the monarchy; the basic socialist system came only in 1956; and China’s economy in 1949 was still very backward.' },
      },
      {
        q: { zh: '1949年，政协会议决定新中国定都在哪里？', en: 'Where did the CPPCC decide in 1949 that the capital would be?' },
        options: [{ zh: '南京', en: 'Nanjing' }, { zh: '西安', en: 'Xi’an' }, { zh: '北平', en: 'Beiping' }, { zh: '延安', en: 'Yan’an' }],
        answer: 2,
        why: { zh: '会议决定定都北平，并将北平改名为北京。南京是国民政府的首都，延安是抗日战争时期和解放战争初期中共中央所在地。', en: 'It chose Beiping and renamed it Beijing. Nanjing had been the Nationalist capital; Yan’an was the CPC’s base in the war against Japan and the first years of the civil war.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 巩固新生政权
  {
    id: 'prc-consolidate',
    era: 'prc',
    title: { zh: '巩固新生政权', en: 'Securing the new state' },
    span: [1950, 1953],
    question: {
      zh: '新中国刚成立就面临战争威胁和贫穷落后，它是怎样站稳脚跟的？',
      en: 'Facing the threat of war and deep poverty from its first days, how did the new China secure itself?',
    },
    answer: {
      zh: '抗美援朝打退了逼近国门的战争，保卫了国家安全，为建设赢得了和平环境；土地改革让农民分得土地，摧毁了封建土地制度；西藏和平解放使祖国大陆实现统一。到1952年底，国民经济得到恢复，新政权站稳了脚跟。',
      en: 'The War to Resist US Aggression and Aid Korea drove back a war that had reached China’s door, safeguarded the nation’s security and won peace for construction; land reform gave the peasants land and ended the feudal land system; and the peaceful liberation of Tibet completed the unification of the mainland. By the end of 1952 the economy had recovered and the new state stood firm.',
    },
    maps: [
      { year: 1950, label: { zh: '1950年 · 新政权初建', en: '1950 · a new state' } },
      { year: 1953, label: { zh: '1953年 · 朝鲜停战', en: '1953 · armistice in Korea' } },
    ],
    at: [108, 35, 55],
    background: [
      {
        year: 1950,
        text: {
          zh: '新中国接手的是一个被长期战争破坏的国家：工厂停工，物价飞涨，交通中断。在占人口大多数的农民中，许多人仍然没有土地，要租种地主的土地。西藏还没有解放，国家的统一尚未完成。',
          en: 'The new China inherited a land wrecked by years of war: factories idle, prices soaring, transport cut. Most people were peasants, and many still had no land of their own and rented from landlords. Tibet had not been liberated, so unification was not yet complete.',
        },
      },
      {
        text: {
          zh: '1950年6月朝鲜内战爆发，美国随即武装干涉，并派第七舰队开进台湾海峡。美军不顾中国的警告越过三八线，飞机轰炸中国东北边境，战火烧到了鸭绿江边，直接威胁新中国的安全。',
          en: 'In June 1950 civil war broke out in Korea. The United States intervened at once and sent its Seventh Fleet into the Taiwan Strait. Ignoring Chinese warnings, US forces crossed the 38th parallel and their aircraft bombed China’s north-eastern border: the war had reached the Yalu and threatened the new state directly.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '1950年10月，应朝鲜请求，中国人民志愿军在彭德怀率领下跨过鸭绿江，与朝鲜军民一起[[kangmei|抗美援朝]]。志愿军在极其艰苦的条件下作战，涌现出黄继光、邱少云等英雄。经过两年多的战斗，1953年7月，[[l-prc-2|朝鲜停战协定签订]]。',
          en: 'In October 1950, at Korea’s request, the Chinese People’s Volunteers under Peng Dehuai crossed the Yalu to [[kangmei|resist US aggression and aid Korea]] alongside the Korean army and people. They fought in very harsh conditions, and heroes such as Huang Jiguang and Qiu Shaoyun emerged. After more than two years of fighting, the [[l-prc-2|Korean Armistice was signed]] in July 1953.',
        },
      },
      {
        text: {
          zh: '在国内，1950年颁布《中华人民共和国土地改革法》，在新解放区开展[[tugai|土地改革]]：没收地主的土地，分给无地少地的农民。到1952年底，除部分少数民族地区外，土地改革基本完成，农民成为土地的主人。',
          en: 'At home the Land Reform Law of 1950 launched [[tugai|land reform]] in the newly liberated areas: landlords’ land was confiscated and shared out among peasants with little or none. By the end of 1952 it was basically complete except in some minority areas, and the peasants owned the land they worked.',
        },
      },
      {
        year: 1951,
        text: {
          zh: '1951年，中央人民政府与西藏地方政府签订协议，[[tibet1951|西藏和平解放]]。和平解放避免了战争，使西藏人民摆脱了帝国主义的侵略势力，祖国大陆实现了统一。',
          en: 'In 1951 the Central People’s Government and the local government of Tibet signed an agreement, and [[tibet1951|Tibet was peacefully liberated]]. A peaceful settlement avoided war, freed Tibet from imperialist forces and completed the unification of the mainland.',
        },
      },
    ],
    impact: [
      {
        year: 1953,
        text: {
          zh: '抗美援朝的胜利粉碎了战火延烧到中国的企图，保卫了国家安全，大大提高了新中国的国际威望，也为国内建设赢得了相对和平的环境。土地改革彻底废除了延续两千多年的封建土地制度，解放了农村的生产力。',
          en: 'Victory in Korea kept the war out of China, protected the nation’s security, greatly raised the new state’s standing in the world and won a fairly peaceful setting for construction. Land reform swept away a feudal land system two thousand years old and freed the countryside’s productive forces.',
        },
      },
      {
        text: {
          zh: '到1952年底，国民经济得到恢复，新生的人民政权巩固下来。但中国仍是一个落后的农业国，怎样把它建设成为工业国，是下一步要解决的问题。',
          en: 'By the end of 1952 the economy had recovered and the people’s government was secure. But China was still a backward farming country; how to make it an industrial one was the next task.',
        },
      },
    ],
    events: ['kangmei', 'l-prc-2', 'tugai', 'tibet1951'],
    people: [
      { name: { zh: '彭德怀', en: 'Peng Dehuai' }, role: { zh: '中国人民志愿军司令员', en: 'Commander of the Chinese People’s Volunteers' }, person: 'pengdehuai' },
      { name: { zh: '黄继光', en: 'Huang Jiguang' }, role: { zh: '志愿军战士，上甘岭战役中用身体堵住敌人枪口', en: 'Volunteer who blocked an enemy gun-port with his body at Shangganling' }, person: 'huangjiguang' },
      { name: { zh: '邱少云', en: 'Qiu Shaoyun' }, role: { zh: '志愿军战士，潜伏时被烈火烧身而一动不动', en: 'Volunteer who stayed motionless in hiding as fire burned him' }, person: 'qiushaoyun' },
    ],
    terms: [
      { term: { zh: '中国人民志愿军', en: 'Chinese People’s Volunteers' }, def: { zh: '1950年入朝作战的中国军队，以志愿军名义与朝鲜军民共同抗击美国侵略。', en: 'The Chinese forces that entered Korea in 1950 and fought the US alongside the Korean army and people.' } },
      { term: { zh: '土地改革', en: 'Land reform' }, def: { zh: '没收地主土地分给无地少地农民、实行农民土地所有制的改革，1952年底基本完成。', en: 'The reform that took landlords’ land and gave it to land-poor peasants, making them owners; basically finished by late 1952.' } },
    ],
    sources: [
      {
        quote: { zh: '废除地主阶级封建剥削的土地所有制，实行农民的土地所有制，借以解放农村生产力，发展农业生产，为新中国的工业化开辟道路。', en: 'Abolish the landlord class’s feudal, exploitative ownership of land and put in its place ownership by the peasants, so as to free the productive forces of the countryside, develop farming and open the way for the industrialisation of the new China.' },
        cite: { zh: '《中华人民共和国土地改革法》第一条（1950年）', en: 'Land Reform Law of the PRC, Article 1 (1950)' },
        gloss: { zh: '法律写明了土改的目的：不只是分地，更是为发展生产、实现工业化打基础。', en: 'The law states the aim: not only to share out land but to raise production and prepare for industrialisation.' },
      },
    ],
    causes: ['prc-founding'],
    leads: ['socialist-transform'],
    textbook: [{ book: 'g8b', unit: 1 }, { book: 'hs1', unit: 9 }],
    themes: ['unity', 'society'],
    checks: [
      {
        q: { zh: '中国人民志愿军赴朝作战的直接原因是什么？', en: 'What directly led the Chinese People’s Volunteers to enter Korea?' },
        options: [
          { zh: '为了夺取朝鲜北部的领土和出海港口', en: 'To take territory and ports in northern Korea' },
          { zh: '美军越过三八线，战火烧到鸭绿江边', en: 'US forces crossed the 38th parallel and reached the Yalu' },
          { zh: '为了配合国内土地改革的开展', en: 'To rally support at home behind the nationwide land reform campaign' },
          { zh: '苏联要求中国出兵', en: 'The Soviet Union demanded that China send troops' },
        ],
        answer: 1,
        why: { zh: '美国武装干涉朝鲜内战，战火烧到中国边境，中国应朝鲜请求出兵，是为了保家卫国。', en: 'US intervention brought the war to China’s border; China sent troops at Korea’s request to defend itself.' },
      },
      {
        q: { zh: '土地改革最重要的意义是什么？', en: 'What was the main significance of land reform?' },
        options: [
          { zh: '建立了人民公社，实行土地公有', en: 'It set up people’s communes with land held in common' },
          { zh: '使我国初步建立起社会主义基本制度', en: 'It established China’s basic socialist system' },
          { zh: '彻底废除了封建土地制度，农民分得了土地', en: 'It ended the feudal land system and gave peasants land' },
          { zh: '使全国农业迅速实现了机械化、电气化和集体化', en: 'It quickly mechanised, electrified and collectivised farming across China' },
        ],
        answer: 2,
        why: { zh: '土改实行的是农民土地所有制；人民公社是1958年的事，社会主义基本制度在1956年三大改造后才建立。', en: 'Land reform created peasant ownership; the communes came in 1958 and the basic socialist system only after the 1956 transformations.' },
      },
      {
        q: { zh: '西藏和平解放的意义在于', en: 'The peaceful liberation of Tibet mattered because' },
        options: [
          { zh: '祖国大陆实现了统一', en: 'It completed the unification of the mainland' },
          { zh: '西藏自治区随即成立', en: 'The Tibet Autonomous Region was founded at once' },
          { zh: '结束了抗美援朝战争', en: 'It ended the War to Resist US Aggression and Aid Korea' },
          { zh: '实现了海峡两岸的统一', en: 'It united the two sides of the Taiwan Strait' },
        ],
        answer: 0,
        why: { zh: '1951年西藏和平解放，祖国大陆获得统一；西藏自治区1965年才成立，台湾问题至今尚未解决。', en: 'Tibet’s liberation in 1951 completed the mainland’s unification; the autonomous region came in 1965, and Taiwan remains unresolved.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 一五计划与三大改造
  {
    id: 'socialist-transform',
    era: 'prc',
    title: { zh: '一五计划与社会主义制度的建立', en: 'The First Five-Year Plan and the socialist system' },
    span: [1953, 1957],
    question: {
      zh: '一个落后的农业国怎样开始工业化？社会主义基本制度是怎样建立起来的？',
      en: 'How did a backward farming country begin to industrialise, and how was the basic socialist system set up?',
    },
    answer: {
      zh: '“一五”计划集中力量发展重工业，建成了一批新中国的第一，打下了工业化的初步基础；1954年宪法确立了人民代表大会制度；对农业、手工业和资本主义工商业的社会主义改造到1956年底基本完成，我国初步建立起社会主义基本制度。',
      en: 'The First Five-Year Plan put heavy industry first and produced a string of the new China’s “firsts”, laying the groundwork for industry; the 1954 Constitution fixed the system of people’s congresses; and the socialist transformation of farming, handicrafts and private business was basically complete by the end of 1956, when the basic socialist system was initially established.',
    },
    maps: [
      { year: 1953, label: { zh: '1953年 · “一五”开始', en: '1953 · the plan begins' } },
      { year: 1957, label: { zh: '1957年 · “一五”完成', en: '1957 · the plan fulfilled' } },
    ],
    at: [118, 37, 40],
    background: [
      {
        year: 1953,
        text: {
          zh: '国民经济恢复后，中国仍然连汽车、飞机都不能自己制造。没有工业，国家既难以富强，也难以保卫自己。于是党提出过渡时期的总路线：在一个相当长的时期内，逐步实现国家的社会主义工业化，并逐步实现社会主义改造。',
          en: 'Even after recovery China could not build its own cars or aircraft. Without industry the country could neither grow rich nor defend itself. So the Party set out a general line for the transition: over a fairly long period, gradually industrialise the country and gradually carry out socialist transformation.',
        },
      },
      {
        text: {
          zh: '工业化要从重工业起步：钢铁、机器、能源是其他一切工业的基础。当时中国底子薄、技术缺，因此计划采取集中力量办大事的办法，并得到苏联在资金、技术和专家方面的援助。',
          en: 'Industry had to start with heavy industry: steel, machinery and energy underpin everything else. With a weak base and little expertise, China concentrated its resources on key projects and received Soviet help with funds, technology and experts.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '1953年，周恩来等主持编制的[[five_year|第一个五年计划]]开始实施，重点发展重工业。鞍山钢铁公司扩建投产，沈阳制造出第一架喷气式飞机；1956年，[[l-prc-4|长春第一汽车制造厂生产出第一辆国产汽车]]；1957年，[[l-prc-5|武汉长江大桥建成通车]]，南北交通从此畅通。到1957年，“一五”计划超额完成。',
          en: 'In 1953 the [[five_year|First Five-Year Plan]], drawn up under Zhou Enlai and others, began, centred on heavy industry. The Anshan steelworks was expanded, and Shenyang built China’s first jet aircraft; in 1956 [[l-prc-4|the First Automobile Works in Changchun built the first Chinese-made lorry]]; in 1957 [[l-prc-5|the Wuhan Yangtze River Bridge opened]], linking north and south. By 1957 the plan had been more than fulfilled.',
        },
      },
      {
        year: 1954,
        text: {
          zh: '1954年，第一届全国人民代表大会在北京召开，通过了以毛泽东为首的宪法起草委员会起草的[[constitution54|《中华人民共和国宪法》]]。这是我国第一部社会主义类型的宪法，它以根本大法的形式确认人民是国家的主人，人民代表大会制度成为我国的根本政治制度。',
          en: 'In 1954 the first National People’s Congress met in Beijing and adopted [[constitution54|the Constitution of the PRC]], drafted by a committee headed by Mao Zedong: the country’s first socialist constitution. As the fundamental law it confirmed that the people were masters of the country, and the people’s congress system became the fundamental political system.',
        },
      },
      {
        text: {
          zh: '与此同时进行[[sanda_gaizao|三大改造]]：农民通过互助组和合作社走上集体化道路，个体手工业者组织起合作社，对资本主义工商业则采取赎买政策，通过公私合营逐步改造。1956年底，三大改造基本完成。',
          en: 'Alongside came the [[sanda_gaizao|three socialist transformations]]: peasants moved through mutual-aid teams and co-operatives into collective farming, craftsmen formed co-operatives, and private businesses were bought out step by step through joint state–private ownership. By the end of 1956 the transformation was basically complete.',
        },
      },
    ],
    impact: [
      {
        year: 1956,
        text: {
          zh: '“一五”计划使我国开始改变工业落后的面貌，向社会主义工业化迈出了第一步。三大改造的完成，使生产资料公有制成为经济的基础，我国初步建立起社会主义基本制度，从此进入社会主义初级阶段。',
          en: 'The plan began to change China’s industrial backwardness, a first step towards socialist industrialisation. With the transformations complete, public ownership of the means of production became the basis of the economy: the basic socialist system was initially established, and China entered the primary stage of socialism.',
        },
      },
      {
        text: {
          zh: '但改造后期也出现了要求过急、工作过粗、改变过快、形式过于简单划一等问题。制度建立起来之后，怎样建设社会主义，没有现成的经验，只能在实践中探索。',
          en: 'In its later stages, though, the transformation was pushed too hard, done too roughly, changed things too fast and made them too uniform. With the system in place, there was no ready model for how to build socialism; it had to be worked out in practice.',
        },
      },
    ],
    events: ['five_year', 'l-prc-4', 'l-prc-5', 'constitution54', 'sanda_gaizao'],
    people: [
      { name: { zh: '毛泽东', en: 'Mao Zedong' }, role: { zh: '中央人民政府主席，主持制定1954年宪法', en: 'Chairman; led the drafting of the 1954 Constitution' }, person: 'maozedong' },
      { name: { zh: '周恩来', en: 'Zhou Enlai' }, role: { zh: '政务院（后为国务院）总理，主持“一五”计划的编制和实施', en: 'Premier (of the Government Administration Council, later the State Council); oversaw drafting and carrying out the First Five-Year Plan' }, person: 'zhouenlai' },
    ],
    terms: [
      { term: { zh: '第一个五年计划', en: 'First Five-Year Plan' }, def: { zh: '1953—1957年的国民经济计划，基本任务是集中力量发展重工业，建立工业化的初步基础。', en: 'The economic plan for 1953–57, chiefly to concentrate on heavy industry and lay the first base for industrialisation.' } },
      { term: { zh: '人民代表大会制度', en: 'People’s congress system' }, def: { zh: '人民通过选举代表组成各级人民代表大会行使国家权力的制度，是我国的根本政治制度。', en: 'The system in which the people exercise state power through elected congresses at every level; China’s fundamental political system.' } },
      { term: { zh: '公私合营', en: 'Joint state–private ownership' }, def: { zh: '国家对资本主义工商业进行改造的形式，国家投资参与经营，原业主获得一定的利息，逐步变为公有。', en: 'The way private businesses were transformed: the state invested and joined in management, owners received fixed interest, and firms passed gradually into public ownership.' } },
    ],
    sources: [
      {
        quote: { zh: '中华人民共和国的一切权力属于人民。人民行使权力的机关是全国人民代表大会和地方各级人民代表大会。', en: 'All power in the People’s Republic of China belongs to the people. The organs through which the people exercise power are the National People’s Congress and the local people’s congresses at every level.' },
        cite: { zh: '《中华人民共和国宪法》第二条（1954年）', en: 'Constitution of the PRC, Article 2 (1954)' },
        gloss: { zh: '宪法规定权力属于人民，并通过人民代表大会来行使，这就是我国的根本政治制度。', en: 'The constitution vests power in the people, exercised through the people’s congresses: China’s fundamental political system.' },
      },
    ],
    causes: ['prc-consolidate'],
    leads: ['exploration', 'science-life'],
    textbook: [{ book: 'g8b', unit: 1 }, { book: 'hs1', unit: 9 }],
    themes: ['change', 'society'],
    checks: [
      {
        q: { zh: '“一五”计划为什么把重点放在重工业上？', en: 'Why did the First Five-Year Plan put heavy industry first?' },
        options: [
          { zh: '重工业是工业化和国防的基础，而我国重工业十分薄弱', en: 'Heavy industry underpins industry and defence, and China’s was very weak' },
          { zh: '当时我国农业已经十分发达，不再需要国家的投入和扶持', en: 'Chinese farming was already advanced and needed no more state investment or support' },
          { zh: '重工业投资少、见效快，能迅速改善生活', en: 'Heavy industry is cheap, pays off fast and quickly raises living standards' },
          { zh: '轻工业已经全部实现了公有制', en: 'Light industry was already fully state-owned' },
        ],
        answer: 0,
        why: { zh: '钢铁、机器等是其他工业的基础，也关系国防，而旧中国留下的重工业基础极为薄弱。', en: 'Steel and machinery support all other industry and defence, and old China had left almost none.' },
      },
      {
        q: { zh: '1956年底三大改造基本完成，标志着', en: 'The completion of the three transformations at the end of 1956 marked' },
        options: [
          { zh: '新民主主义革命取得胜利', en: 'The victory of the New Democratic Revolution' },
          { zh: '我国初步建立起社会主义基本制度', en: 'The initial establishment of China’s basic socialist system' },
          { zh: '我国已经基本实现了社会主义工业化', en: 'China had essentially completed socialist industrialisation' },
          { zh: '改革开放开始', en: 'The start of reform and opening-up' },
        ],
        answer: 1,
        why: { zh: '三大改造使公有制成为经济基础，社会主义基本制度初步建立；新民主主义革命的胜利以1949年为标志，工业化当时才刚起步。', en: 'Public ownership became the base of the economy; the revolution’s victory is marked by 1949, and industrialisation had only just begun.' },
      },
      {
        q: { zh: '我国第一部社会主义类型的宪法是在哪一年通过的？', en: 'In which year was China’s first socialist constitution adopted?' },
        options: [{ zh: '1949年', en: '1949' }, { zh: '1954年', en: '1954' }, { zh: '1956年', en: '1956' }, { zh: '1978年', en: '1978' }],
        answer: 1,
        why: { zh: '1954年第一届全国人民代表大会通过了宪法；1949年通过的是起临时宪法作用的《共同纲领》。', en: 'The first NPC adopted it in 1954; in 1949 the Common Programme served as a provisional constitution.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 艰辛探索
  {
    id: 'exploration',
    era: 'prc',
    title: { zh: '社会主义建设的艰辛探索', en: 'Exploring the way to build socialism' },
    span: [1956, 1976],
    question: {
      zh: '社会主义制度建立后，中国在探索建设道路时为什么既取得了成就，又走了弯路？',
      en: 'Once the socialist system was in place, why did China’s search for a way to build it bring both achievements and detours?',
    },
    answer: {
      zh: '八大提出了集中力量发展生产力的正确方向，但由于缺乏经验、急于求成，“大跃进”和人民公社化运动忽视了经济规律，“文化大革命”更使国家遭受严重挫折。即使在曲折中，广大人民仍艰苦奋斗，建成了大庆油田等一批成就；这些经验教训成为后来改革的出发点。',
      en: 'The Eighth Congress set the right course of developing production, but inexperience and haste led the Great Leap Forward and the communes to ignore economic laws, and the Cultural Revolution brought grave setbacks. Even amid these twists people worked hard and built the Daqing oilfield, among other achievements; the lessons became the starting point for later reform.',
    },
    maps: [
      { year: 1956, label: { zh: '1956年 · 八大召开', en: '1956 · Eighth Congress' } },
      { year: 1966, label: { zh: '1966年 · “文化大革命”开始', en: '1966 · Cultural Revolution begins' } },
    ],
    at: [114, 38, 45],
    background: [
      {
        year: 1956,
        text: {
          zh: '1956年9月，[[ep-bada|中共八大]]在北京召开。大会认为，社会主义制度已经基本建立，国内的主要矛盾已经是人民对经济文化迅速发展的需要同当前经济文化不能满足这种需要之间的矛盾，今后的主要任务是集中力量发展社会生产力。',
          en: 'In September 1956 the [[ep-bada|Eighth Party Congress]] met in Beijing. It judged that with the socialist system basically in place, the main contradiction was now between the people’s need for rapid economic and cultural growth and the inability of the economy and culture to meet it; the main task was to concentrate on developing production.',
        },
      },
      {
        text: {
          zh: '方向是正确的，但怎样建设社会主义，谁也没有现成的经验。“一五”计划的顺利完成，让许多人对困难估计不足，产生了急于求成的情绪，希望用很短的时间改变中国落后的面貌。',
          en: 'The direction was right, but no one had experience of how to build socialism. The success of the first plan led many to underrate the difficulties and become impatient, hoping to transform backward China in a very short time.',
        },
      },
    ],
    course: [
      {
        year: 1958,
        text: {
          zh: '1958年，全国掀起[[dayuejin|“大跃进”和人民公社化运动]]。它脱离了客观经济规律，以高指标、瞎指挥、浮夸风和“共产风”为主要标志，严重破坏了生产。加上自然灾害和苏联撕毁合同，国民经济在1959—1961年陷入严重困难。',
          en: 'In 1958 the country plunged into [[dayuejin|the Great Leap Forward and the people’s communes]]. Ignoring economic laws, the movement was marked by inflated targets, arbitrary orders, exaggeration and the “communist wind” of levelling, and it badly damaged production. With natural disasters and the Soviet Union’s cancelled contracts, the economy fell into severe difficulty in 1959–61.',
        },
      },
      {
        text: {
          zh: '1960年冬，党中央开始纠正错误，随后实行“调整、巩固、充实、提高”的八字方针，国民经济逐步恢复。困难中的建设仍有成就：工人们在东北荒原上建成[[daqing|大庆油田]]，涌现出“铁人”王进喜、县委书记焦裕禄、解放军战士雷锋等榜样。',
          en: 'From the winter of 1960 the Party began correcting its errors and then adopted the eight-character policy of “adjusting, consolidating, filling out and raising standards”, and the economy slowly recovered. Construction went on even in hard times: workers built the [[daqing|Daqing oilfield]] on the wild north-eastern plains, and models such as “Iron Man” Wang Jinxi, the county Party secretary Jiao Yulu and the PLA soldier Lei Feng emerged.',
        },
      },
      {
        year: 1966,
        text: {
          zh: '1966年，[[wenge|“文化大革命”]]发动，持续了十年。它使党、国家和人民遭到新中国成立以来最严重的挫折和损失，民主和法制遭到破坏。1976年10月，江青集团被粉碎，“文化大革命”结束。',
          en: 'In 1966 the [[wenge|“Cultural Revolution”]] began and lasted ten years. It brought the Party, the state and the people the most severe setbacks and losses since 1949, and democracy and the rule of law were trampled. In October 1976 the Jiang Qing clique was smashed and the Cultural Revolution ended.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '二十年的探索有成就也有失误。在这期间，我国建立起独立的、比较完整的工业体系和国民经济体系，“两弹一星”等尖端科技取得突破；而“大跃进”和“文化大革命”的教训说明，建设必须尊重客观规律，实事求是。',
          en: 'Twenty years of exploration brought both success and error. China built an independent and fairly complete system of industry and economy, and broke through in advanced fields such as the “two bombs and one satellite”; the Great Leap and the Cultural Revolution showed that construction must respect objective laws and seek truth from facts.',
        },
      },
      {
        text: {
          zh: '1976年后，国家面临向何处去的选择：是继续沿着过去的错误走下去，还是总结教训、重新出发？这个问题的答案，就是改革开放。',
          en: 'After 1976 the country faced a choice of direction: carry on down the old mistaken road, or learn the lessons and start afresh? The answer would be reform and opening-up.',
        },
      },
    ],
    events: ['ep-bada', 'dayuejin', 'daqing', 'wenge'],
    people: [
      { name: { zh: '王进喜', en: 'Wang Jinxi' }, role: { zh: '大庆油田钻井队长，被称为“铁人”', en: 'Daqing drilling-team leader, the “Iron Man”' }, person: 'wangjinxi' },
      { name: { zh: '焦裕禄', en: 'Jiao Yulu' }, role: { zh: '河南兰考县委书记，带领群众治理风沙、内涝和盐碱', en: 'Party secretary of Lankao, Henan, who led the fight against sand, waterlogging and salt' }, person: 'jiaoyulu' },
      { name: { zh: '雷锋', en: 'Lei Feng' }, role: { zh: '解放军战士，乐于助人的榜样', en: 'PLA soldier and model of helping others' }, person: 'leifeng' },
    ],
    terms: [
      { term: { zh: '“大跃进”', en: 'The Great Leap Forward' }, def: { zh: '1958年开始的片面追求工农业生产高速度的运动，脱离实际，造成了严重损失。', en: 'The movement from 1958 to force breakneck growth in industry and farming; it ignored reality and caused heavy losses.' } },
      { term: { zh: '人民公社', en: 'People’s commune' }, def: { zh: '1958年起在农村普遍建立的“一大二公”、政社合一的组织，后经调整，直到改革开放后才撤销。', en: 'The large, highly collective units combining government and farming set up across the countryside from 1958; adjusted later and abolished only after reform began.' } },
      { term: { zh: '八字方针', en: 'The eight-character policy' }, def: { zh: '1961年正式实行的“调整、巩固、充实、提高”方针，用来纠正“大跃进”的失误、恢复经济。', en: '“Adjust, consolidate, fill out, raise standards”, adopted in 1961 to correct the Great Leap’s errors and restore the economy.' } },
    ],
    sources: [
      {
        quote: { zh: '一九六六年五月至一九七六年十月的“文化大革命”，使党、国家和人民遭到建国以来最严重的挫折和损失。', en: 'The “Cultural Revolution” of May 1966 to October 1976 brought the Party, the state and the people the most severe setbacks and losses since the founding of the People’s Republic.' },
        cite: { zh: '《关于建国以来党的若干历史问题的决议》（1981年）', en: 'Resolution on Certain Questions in the History of Our Party since the Founding of the PRC (1981)' },
        gloss: { zh: '党在1981年作出的决议，正式否定了“文化大革命”，总结了这段历史的教训。', en: 'With this resolution the Party formally repudiated the Cultural Revolution and drew its lessons.' },
      },
    ],
    causes: ['socialist-transform'],
    leads: ['reform-opening'],
    textbook: [{ book: 'g8b', unit: 2 }, { book: 'hs1', unit: 9 }],
    themes: ['change'],
    checks: [
      {
        q: { zh: '“大跃进”和人民公社化运动失误的根本原因是', en: 'The root cause of the Great Leap and the commune movement’s failure was' },
        options: [
          { zh: '苏联撕毁合同、撤走了全部在华专家', en: 'The Soviet Union tearing up contracts and recalling its experts' },
          { zh: '连续几年的严重自然灾害', en: 'Several years of severe natural disaster' },
          { zh: '急于求成，忽视了客观经济规律', en: 'Impatience that ignored objective economic laws' },
          { zh: '“一五”计划没有完成', en: 'Failure to complete the First Five-Year Plan' },
        ],
        answer: 2,
        why: { zh: '自然灾害和苏联撕毁合同加重了困难，但根本原因是指导思想上急于求成、违背经济规律；“一五”计划是超额完成的。', en: 'Disasters and Soviet withdrawal made things worse, but the root was haste that defied economic laws; the first plan had been over-fulfilled.' },
      },
      {
        q: { zh: '中共八大对国内形势作出的重要判断是', en: 'The Eighth Party Congress’s key judgement was that' },
        options: [
          { zh: '主要任务是集中力量发展社会生产力', en: 'The main task was to concentrate on developing production' },
          { zh: '主要任务是继续完成农村的土地改革', en: 'The main task was to finish land reform in the countryside' },
          { zh: '要以阶级斗争为纲', en: 'Class struggle should be the key link' },
          { zh: '主要任务是建立社会主义市场经济体制', en: 'The main task was to build a socialist market economy' },
        ],
        answer: 0,
        why: { zh: '八大认为主要矛盾已不是阶级矛盾，应集中力量发展生产力；土改早已完成，社会主义市场经济是1992年提出的。', en: 'It held that class conflict was no longer the main contradiction; land reform was long done, and the market-economy goal came in 1992.' },
      },
      {
        q: { zh: '下列哪一项是这一时期建设成就的例子？', en: 'Which is an example of achievement in this period?' },
        options: [
          { zh: '深圳经济特区建立', en: 'The Shenzhen special economic zone' },
          { zh: '大庆油田建成', en: 'The building of the Daqing oilfield' },
          { zh: '中国加入世界贸易组织', en: 'China joining the WTO' },
          { zh: '家庭联产承包责任制推行', en: 'The household responsibility system' },
        ],
        answer: 1,
        why: { zh: '大庆油田是20世纪60年代初建成的；其他三项都是改革开放以后的事。', en: 'Daqing was built in the early 1960s; the other three came after reform began.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 改革开放
  {
    id: 'reform-opening',
    era: 'prc',
    title: { zh: '改革开放', en: 'Reform and opening-up' },
    span: [1978, 1992],
    question: {
      zh: '“文化大革命”结束后，中国为什么要改革开放？改革从哪里开始，开放又是怎样一步步扩大的？',
      en: 'After the Cultural Revolution, why did China turn to reform and opening-up? Where did reform begin, and how did opening widen step by step?',
    },
    answer: {
      zh: '十一届三中全会重新确立实事求是的思想路线，把工作重心转到经济建设上，作出改革开放的决策。改革从农村的家庭联产承包责任制起步，再推向城市；开放从经济特区开始，逐步扩大到沿海、沿江和内地，形成全方位的开放格局。',
      en: 'The Third Plenum restored the principle of seeking truth from facts, shifted the focus to economic construction and decided on reform and opening-up. Reform began with the household responsibility system in the countryside and then moved to the cities; opening began with the special economic zones and spread to the coast, the Yangtze and the interior.',
    },
    maps: [
      { year: 1978, label: { zh: '1978年 · 伟大转折', en: '1978 · the turning point' } },
      { year: 1990, label: { zh: '1990年 · 开发浦东', en: '1990 · Pudong opened' } },
    ],
    at: [116, 30, 42],
    background: [
      {
        year: 1976,
        text: {
          zh: '1976年10月[[wenge|“文化大革命”]]结束时，国民经济濒临崩溃的边缘，人民生活水平长期得不到提高，和发达国家的差距越拉越大。但在“两个凡是”的束缚下，过去的错误还不能被纠正。',
          en: 'When the [[wenge|Cultural Revolution]] ended in October 1976 the economy was on the brink of collapse, living standards had stagnated for years, and the gap with developed countries kept growing. Yet under the “two whatevers” the old mistakes could not be corrected.',
        },
      },
      {
        year: 1977,
        text: {
          zh: '变化先从思想和教育开始。1977年[[gaokao|恢复高考]]，青年重新可以凭考试上大学。1978年，全国展开关于真理标准问题的讨论，强调实践是检验真理的唯一标准，为思想解放打开了大门。',
          en: 'Change started with ideas and education. In 1977 [[gaokao|the university entrance exam returned]], and young people could again win a college place by examination. In 1978 a nationwide debate on the criterion of truth stressed that practice is the sole test of truth, opening the door to freer thinking.',
        },
      },
    ],
    course: [
      {
        year: 1978,
        text: {
          zh: '1978年12月，[[third_plenum|中共十一届三中全会]]召开。会前，邓小平发表《解放思想，实事求是，团结一致向前看》的讲话，为会议定下了基调。会议重新确立解放思想、实事求是的思想路线，停止使用“以阶级斗争为纲”的口号，把党和国家的工作重心转移到经济建设上来，作出了实行改革开放的历史性决策。',
          en: 'In December 1978 the [[third_plenum|Third Plenum of the 11th Central Committee]] met. Just before it, Deng Xiaoping’s speech “Emancipate the Mind, Seek Truth from Facts and Unite as One in Looking to the Future” set its tone. The plenum restored the line of freeing the mind and seeking truth from facts, dropped the slogan “take class struggle as the key link”, shifted the work of Party and state to economic construction, and made the historic decision for reform and opening-up.',
        },
      },
      {
        text: {
          zh: '改革首先在农村取得突破。1978年，安徽凤阳[[xiaogang|小岗村]]的农民率先实行包产到户，第二年就获得丰收。此后家庭联产承包责任制在全国推广，农民有了生产和经营的自主权，积极性大大提高。1984年起，改革的重点转向城市，国有企业逐步扩大经营自主权。',
          en: 'Reform broke through first in the countryside. In 1978 farmers at [[xiaogang|Xiaogang village]] in Fengyang, Anhui, were the first to contract the land to households and reaped a good harvest the next year. The household responsibility system then spread nationwide, giving farmers control over what they grew and sold. From 1984 reform moved to the cities, and state enterprises gained more say over their business.',
        },
      },
      {
        year: 1980,
        text: {
          zh: '对外开放从设立特区起步。1980年，[[shenzhen|深圳、珠海、汕头、厦门经济特区]]设立，深圳很快从小镇变为现代化城市。1984年开放14个沿海港口城市，1988年设立海南经济特区，1990年[[pudong|开发开放上海浦东]]，开放由沿海向内地推进。',
          en: 'Opening began with special zones. In 1980 [[shenzhen|special economic zones at Shenzhen, Zhuhai, Shantou and Xiamen]] were set up, and Shenzhen soon grew from a small town into a modern city. Fourteen coastal ports were opened in 1984, Hainan became a special zone in 1988, and in 1990 [[pudong|Pudong in Shanghai was opened up]], carrying opening from the coast inland.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '十一届三中全会是新中国成立以来党的历史上具有深远意义的伟大转折，开启了改革开放和社会主义现代化建设的新时期。改革解放了生产力，人们的温饱问题逐步解决，经济特区成为对外开放的窗口。',
          en: 'The Third Plenum was a great turning point of far-reaching significance in the Party’s history since 1949, opening a new period of reform, opening-up and socialist modernisation. Reform freed productive forces, people gradually came to have enough food and clothing, and the special zones became China’s windows on the world.',
        },
      },
      {
        text: {
          zh: '但改革的路上一直有争论：搞市场，是不是就离开了社会主义？到1990年前后，这个问题变得格外迫切。要不要、怎样把改革继续推向深入，是下一步必须回答的问题。',
          en: 'But reform was always debated: did using the market mean leaving socialism behind? Around 1990 the question became urgent. Whether and how to deepen reform was the question that came next.',
        },
      },
    ],
    events: ['wenge', 'gaokao', 'third_plenum', 'xiaogang', 'shenzhen', 'pudong'],
    people: [
      { name: { zh: '邓小平', en: 'Deng Xiaoping' }, role: { zh: '改革开放的总设计师', en: 'Chief architect of reform and opening-up' }, person: 'dengxiaoping' },
    ],
    terms: [
      { term: { zh: '十一届三中全会', en: 'Third Plenum of the 11th Central Committee' }, def: { zh: '1978年12月召开的会议，把工作重心转到经济建设上，作出改革开放的决策，是伟大的历史转折。', en: 'The meeting of December 1978 that shifted the focus to economic construction and decided on reform and opening-up: a great turning point.' } },
      { term: { zh: '家庭联产承包责任制', en: 'Household responsibility system' }, def: { zh: '土地仍归集体所有，由农户承包经营，完成上交任务后剩余产品归自己，调动了农民的积极性。', en: 'Land stayed collectively owned but was contracted to households, which kept what they grew beyond their quotas; it fired farmers’ enthusiasm.' } },
      { term: { zh: '经济特区', en: 'Special economic zone' }, def: { zh: '在对外经济活动中实行特殊政策的地区，以吸引外资、技术和管理经验。', en: 'An area with special policies for foreign trade and investment, to draw in capital, technology and management skills.' } },
    ],
    sources: [
      {
        quote: { zh: '一个党，一个国家，一个民族，如果一切从本本出发，思想僵化，迷信盛行，那它就不能前进，它的生机就停止了，就要亡党亡国。', en: 'If a party, a country or a nation goes by the book in everything, its thinking frozen and blind faith rampant, it cannot move forward; its life will stop, and the party and the country will perish.' },
        cite: { zh: '邓小平《解放思想，实事求是，团结一致向前看》（1978年12月）', en: 'Deng Xiaoping, “Emancipate the Mind, Seek Truth from Facts and Unite as One in Looking to the Future” (December 1978)' },
        gloss: { zh: '这篇讲话为十一届三中全会定下基调：只有解放思想，才能纠正错误、走出新路。', en: 'This speech set the tone of the Third Plenum: only by freeing the mind could past errors be corrected and a new road found.' },
      },
    ],
    causes: ['exploration'],
    leads: ['new-era'],
    textbook: [{ book: 'g8b', unit: 3 }, { book: 'hs1', unit: 10 }],
    themes: ['change', 'exchange'],
    checks: [
      {
        q: { zh: '十一届三中全会被称为“伟大转折”，主要是因为它', en: 'The Third Plenum is called a great turning point mainly because it' },
        options: [
          { zh: '宣告“文化大革命”结束，粉碎了江青集团', en: 'Declared the Cultural Revolution over and brought down Jiang Qing’s group' },
          { zh: '把工作重心转到经济建设上，决定改革开放', en: 'Shifted the focus to the economy and decided on reform and opening-up' },
          { zh: '确立了社会主义市场经济体制的改革目标', en: 'Set the reform goal of a socialist market economy' },
          { zh: '通过了第一部社会主义宪法', en: 'Adopted the first socialist constitution' },
        ],
        answer: 1,
        why: { zh: '“文化大革命”1976年就已结束；市场经济目标是1992年十四大提出的；第一部宪法在1954年。', en: 'The Cultural Revolution ended in 1976; the market-economy goal came at the 14th Congress in 1992; the first constitution was 1954.' },
      },
      {
        q: { zh: '家庭联产承包责任制为什么能迅速提高粮食产量？', en: 'Why did the household responsibility system raise grain output so fast?' },
        options: [
          { zh: '土地分给了农民，成为农民可以买卖的私有财产', en: 'The land was handed out to become farmers’ private property, free to sell' },
          { zh: '国家给每户农民发放了拖拉机和化肥', en: 'The state gave every household a tractor and fertiliser' },
          { zh: '农民有了生产经营自主权，多劳可以多得', en: 'Farmers controlled their own work and kept more for more effort' },
          { zh: '取消了一切农业税', en: 'All farm taxes were abolished' },
        ],
        answer: 2,
        why: { zh: '土地仍归集体所有，但农户承包后自主经营、多劳多得，积极性大大提高。', en: 'The land stayed collective, but households ran it themselves and kept the extra they produced, so they worked harder.' },
      },
      {
        q: { zh: '我国最早设立的四个经济特区不包括', en: 'Which was NOT one of the first four special economic zones?' },
        options: [{ zh: '深圳', en: 'Shenzhen' }, { zh: '珠海', en: 'Zhuhai' }, { zh: '厦门', en: 'Xiamen' }, { zh: '海南', en: 'Hainan' }],
        answer: 3,
        why: { zh: '1980年设立深圳、珠海、汕头、厦门四个特区，海南经济特区是1988年设立的。', en: 'The 1980 zones were Shenzhen, Zhuhai, Shantou and Xiamen; Hainan followed in 1988.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 走向现代化
  {
    id: 'new-era',
    era: 'prc',
    title: { zh: '深化改革，跨入新世纪', en: 'Deeper reform, into a new century' },
    span: [1992, 2012],
    question: {
      zh: '1992年以后，中国怎样把改革开放推向深入，又取得了哪些新的进展？',
      en: 'After 1992, how did China take reform and opening further, and what new progress followed?',
    },
    answer: {
      zh: '南方谈话回答了计划与市场的争论，十四大确立社会主义市场经济体制的改革目标；加入世界贸易组织使中国更深地融入世界经济。进入新世纪，十六大提出全面建设小康社会，经济快速发展，北京奥运会、上海世博会成功举办，国防现代化也迈上新台阶。',
      en: 'Deng’s southern talks settled the plan-or-market debate, and the 14th Congress set the goal of a socialist market economy; joining the WTO tied China more closely to the world economy. In the new century the 16th Congress set out to build a moderately prosperous society in all respects; the economy grew fast, Beijing held the Olympics and Shanghai the Expo, and national defence took a new step forward.',
    },
    maps: [
      { year: 1992, label: { zh: '1992年 · 南方谈话', en: '1992 · the southern talks' } },
      { year: 2008, label: { zh: '2008年 · 北京奥运会', en: '2008 · Beijing Olympics' } },
    ],
    at: [110, 32, 50],
    background: [
      {
        year: 1992,
        text: {
          zh: '20世纪80年代末90年代初，国内外形势复杂，关于改革“姓资还是姓社”的争论影响着人们的思想，许多人对要不要继续改革心存疑虑。1992年初，邓小平视察武昌、深圳、珠海、上海等地，发表了[[nanxun|南方谈话]]。',
          en: 'Around 1990, amid a complex situation at home and abroad, a debate over whether reform was “capitalist or socialist” unsettled people’s thinking, and many doubted whether to go on. In early 1992 Deng Xiaoping toured Wuchang, Shenzhen, Zhuhai, Shanghai and elsewhere and gave his [[nanxun|southern talks]].',
        },
      },
      {
        text: {
          zh: '邓小平指出，计划和市场都是经济手段，不是社会主义与资本主义的本质区别；判断改革的标准，是看是否有利于发展生产力、增强综合国力和提高人民生活水平。这番话解开了人们的思想疙瘩。',
          en: 'Deng said plan and market were both economic tools, not what separates socialism from capitalism; reform should be judged by whether it develops production, strengthens the nation and raises living standards. His words untied the knot in people’s thinking.',
        },
      },
    ],
    course: [
      {
        text: {
          zh: '1992年中共十四大确立建立社会主义市场经济体制的改革目标，市场在资源配置中发挥越来越大的作用。国家集中力量建设大型工程，1994年[[l-prc-15|长江三峡水利枢纽工程正式开工]]。',
          en: 'In 1992 the 14th Party Congress set the goal of a socialist market economy, and the market came to play an ever larger part in allocating resources. The state also took on huge projects: in 1994 [[l-prc-15|work formally began on the Three Gorges Dam]].',
        },
      },
      {
        year: 2001,
        text: {
          zh: '2001年，中国正式[[wto|加入世界贸易组织]]，对外开放进入新阶段，中国的产品和企业更多地走向世界。2008年[[olympics2008|北京奥运会]]、2010年[[l-prc-19|上海世博会]]成功举办，向世界展示了中国的发展。',
          en: 'In 2001 China formally [[wto|joined the World Trade Organization]], a new stage of opening; Chinese goods and companies went out into the world. The [[olympics2008|2008 Beijing Olympics]] and the [[l-prc-19|2010 Shanghai Expo]] showed the world how far China had come.',
        },
      },
      {
        year: 2012,
        text: {
          zh: '进入新世纪，2002年中共十六大提出，在本世纪头二十年全面建设惠及十几亿人口的更高水平的小康社会。国防建设也迈上新台阶：2012年，[[l-prc-21|我国第一艘航空母舰辽宁舰交付海军]]。',
          en: 'In the new century, the 16th Party Congress of 2002 set the aim of building, over the century’s first twenty years, a moderately prosperous society of a higher standard for more than a billion people. Defence took a new step too: in 2012 [[l-prc-21|the Liaoning, China’s first aircraft carrier, joined the navy]].',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '社会主义市场经济体制的建立，使改革开放进入新阶段。中国的经济总量不断跃升，人民生活从温饱走向小康，对外开放的大门越开越大，中国同世界的联系也越来越紧密。',
          en: 'The socialist market economy took reform and opening into a new stage. China’s total output rose to one new level after another, people’s lives went from having enough to moderate prosperity, the door to the world opened ever wider, and China’s ties with the world grew ever closer.',
        },
      },
      {
        text: {
          zh: '2010年，我国经济总量跃居世界第二位。但发展不平衡、不协调的问题也日益突出，城乡和地区差距仍然较大，农村还有大量贫困人口。2012年中共十八大召开后，怎样如期全面建成小康社会，成为摆在全国面前的新课题。',
          en: 'In 2010 China’s economy became the second largest in the world. Yet unbalanced, uncoordinated growth was ever more visible: the gaps between town and country and between regions were still wide, and many rural people were still poor. After the 18th Party Congress of 2012, completing a moderately prosperous society on time became the task before the whole country.',
        },
      },
    ],
    events: ['nanxun', 'l-prc-15', 'wto', 'olympics2008', 'l-prc-19', 'l-prc-21'],
    people: [
      { name: { zh: '邓小平', en: 'Deng Xiaoping' }, role: { zh: '1992年视察南方并发表重要谈话', en: 'Toured the south and spoke in 1992' }, person: 'dengxiaoping' },
    ],
    terms: [
      { term: { zh: '社会主义市场经济体制', en: 'Socialist market economy' }, def: { zh: '在社会主义国家宏观调控下，使市场对资源配置起基础性作用的经济体制，1992年十四大确立为改革目标。', en: 'An economy where, under state macro-control, the market plays the basic role in allocating resources; made the goal of reform by the 14th Congress in 1992.' } },
      { term: { zh: '世界贸易组织', en: 'World Trade Organization (WTO)' }, def: { zh: '协调各成员间贸易规则的国际组织，中国于2001年正式加入。', en: 'The international body that sets trade rules among its members; China joined in 2001.' } },
      { term: { zh: '小康社会', en: 'Moderately prosperous society (xiaokang)' }, def: { zh: '人民生活比温饱更宽裕的发展阶段。2002年十六大提出全面建设小康社会，2021年我国宣告全面建成。', en: 'A stage where life is more comfortable than mere sufficiency. The 16th Congress of 2002 set out to build it in all respects; China declared it built in 2021.' } },
    ],
    sources: [
      {
        quote: { zh: '计划经济不等于社会主义，资本主义也有计划；市场经济不等于资本主义，社会主义也有市场。计划和市场都是经济手段。', en: 'A planned economy is not the same as socialism, for capitalism plans too; a market economy is not the same as capitalism, for socialism has markets too. Plan and market are both economic tools.' },
        cite: { zh: '邓小平南方谈话（1992年）', en: 'Deng Xiaoping, southern talks (1992)' },
        gloss: { zh: '这段话打破了把市场等同于资本主义的观念，为建立社会主义市场经济体制扫清了思想障碍。', en: 'It broke the idea that markets meant capitalism and cleared the way for a socialist market economy.' },
      },
    ],
    causes: ['reform-opening'],
    leads: ['xin-shidai'],
    textbook: [{ book: 'g8b', unit: 4 }, { book: 'g8b', unit: 5 }, { book: 'hs1', unit: 10 }],
    themes: ['change', 'exchange'],
    checks: [
      {
        q: { zh: '邓小平南方谈话最主要的作用是', en: 'The main effect of Deng’s southern talks was to' },
        options: [
          { zh: '作出改革开放的决策', en: 'Make the decision for reform and opening-up' },
          { zh: '回答了计划与市场的争论，推动改革进入新阶段', en: 'Settle the plan-or-market debate and push reform into a new stage' },
          { zh: '提出“一国两制”构想，推动香港、澳门顺利回归', en: 'Propose “one country, two systems” to bring back Hong Kong and Macao' },
          { zh: '决定设立深圳等第一批经济特区', en: 'Decide on Shenzhen and the first special economic zones' },
        ],
        answer: 1,
        why: { zh: '改革开放的决策是1978年十一届三中全会作出的，特区设立于1980年，“一国两制”构想80年代初就已提出；南方谈话回答了“姓资姓社”的疑问。', en: 'Reform was decided in 1978 and the zones date from 1980, “one country, two systems” from the early 1980s; the southern talks answered the “capitalist or socialist” doubt.' },
      },
      {
        q: { zh: '中国加入世界贸易组织是在哪一年？', en: 'In which year did China join the WTO?' },
        options: [{ zh: '1992年', en: '1992' }, { zh: '1997年', en: '1997' }, { zh: '2001年', en: '2001' }, { zh: '2008年', en: '2008' }],
        answer: 2,
        why: { zh: '2001年中国正式加入世贸组织，标志着对外开放进入新阶段。', en: 'China joined in 2001, a new stage of opening-up.' },
      },
      {
        q: { zh: '2002年中共十六大提出的奋斗目标是', en: 'The goal set by the 16th Party Congress in 2002 was' },
        options: [
          { zh: '建立社会主义市场经济体制', en: 'Setting up a socialist market economy' },
          { zh: '全面建设小康社会', en: 'A moderately prosperous society in all respects' },
          { zh: '以中国式现代化推进民族复兴', en: 'Rejuvenation through Chinese modernisation' },
          { zh: '把工作重心转到经济建设上来', en: 'Shifting the focus of work to economic construction' },
        ],
        answer: 1,
        why: { zh: '十六大提出在本世纪头二十年全面建设小康社会；建立社会主义市场经济体制是1992年十四大的目标，工作重心转移是1978年十一届三中全会的决策，中国式现代化是2022年二十大提出的。', en: 'The 16th Congress set out to build a moderately prosperous society in all respects over the century’s first twenty years. A market economy was the 14th Congress’s goal in 1992, the shift to economic construction was decided in 1978, and Chinese modernisation was set out by the 20th Congress in 2022.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 新时代
  {
    id: 'xin-shidai',
    era: 'prc',
    title: { zh: '新时代的中国', en: 'China in the new era' },
    span: [2012, 2024],
    question: {
      zh: '2012年以来，中国怎样如期全面建成小康社会，又怎样开启全面建设社会主义现代化国家的新征程？',
      en: 'Since 2012, how did China complete a moderately prosperous society on time, and how did it set out on the new journey to build a modern socialist country in all respects?',
    },
    answer: {
      zh: '十八大提出确保到2020年全面建成小康社会，此后精准扶贫、脱贫攻坚在全国展开；十九大宣布中国特色社会主义进入新时代。对外，中国提出共建“一带一路”，倡导构建人类命运共同体。2021年我国宣告全面建成小康社会，实现第一个百年奋斗目标；2022年二十大提出以中国式现代化全面推进中华民族伟大复兴。',
      en: 'The 18th Congress set out to complete a moderately prosperous society by 2020, and targeted poverty relief spread across the country; the 19th Congress declared that socialism with Chinese characteristics had entered a new era. Abroad, China proposed the Belt and Road and called for a community with a shared future for mankind. In 2021 it declared the moderately prosperous society built, its first centenary goal; in 2022 the 20th Congress set out to advance national rejuvenation through Chinese modernisation.',
    },
    maps: [
      { year: 2012, label: { zh: '2012年 · 中共十八大', en: '2012 · the 18th Party Congress' } },
      { year: 2021, label: { zh: '2021年 · 全面建成小康社会', en: '2021 · moderate prosperity achieved' } },
    ],
    at: [110, 31, 52],
    background: [
      {
        year: 2012,
        text: {
          zh: '改革开放三十多年后，中国已是世界第二大经济体，但发展不平衡不充分的问题仍很突出，2012年底农村还有近一亿贫困人口。2012年11月，[[cpc18|中共十八大]]召开，提出确保到2020年全面建成小康社会。',
          en: 'More than thirty years into reform, China was the world’s second largest economy, yet its growth was still unbalanced and inadequate: at the end of 2012 nearly a hundred million rural people were poor. In November 2012 the [[cpc18|18th Party Congress]] set out to complete a moderately prosperous society in all respects by 2020.',
        },
      },
      {
        text: {
          zh: '会后不久，习近平提出实现中华民族伟大复兴的中国梦。复兴的目标分两步，即“两个一百年”奋斗目标：到中国共产党成立一百年时全面建成小康社会，到新中国成立一百年时建成社会主义现代化强国。',
          en: 'Soon after, Xi Jinping put forward the Chinese Dream of the great rejuvenation of the Chinese nation. Its goals come in two steps, the “two centenary goals”: a moderately prosperous society by the Party’s hundredth year, and a great modern socialist country by the People’s Republic’s hundredth.',
        },
      },
    ],
    course: [
      {
        year: 2013,
        text: {
          zh: '最艰巨的任务在农村。2013年，习近平提出精准扶贫，此后脱贫攻坚战在全国打响，干部驻村帮扶，措施落到每家每户。对外，同年中国提出[[belt_road|“一带一路”倡议]]，同沿线国家共商共建共享，倡导构建人类命运共同体。',
          en: 'The hardest task lay in the countryside. In 2013 Xi Jinping called for targeted poverty relief; a nationwide campaign followed, with officials living in villages and help aimed at each household. Abroad, that same year China proposed the [[belt_road|Belt and Road Initiative]], planned, built and shared with partner countries, and called for a community with a shared future for mankind.',
        },
      },
      {
        year: 2017,
        text: {
          zh: '2017年，[[cpc19|中共十九大]]宣布中国特色社会主义进入新时代，指出社会主要矛盾已经转化为人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾。2018年[[hzmb|港珠澳大桥]]通车，香港、澳门同内地的联系更加紧密。',
          en: 'In 2017 the [[cpc19|19th Party Congress]] declared that socialism with Chinese characteristics had entered a new era, and that the main contradiction in society was now between the people’s ever-growing needs for a better life and unbalanced, inadequate development. In 2018 the [[hzmb|Hong Kong–Zhuhai–Macao Bridge]] opened, tying Hong Kong and Macao more closely to the mainland.',
        },
      },
      {
        text: {
          zh: '发展离不开安全。2014年，习近平提出总体国家安全观，把政治、国土、军事、经济、文化、科技等多个领域的安全统筹起来。2020年6月，全国人大常委会通过香港特别行政区维护国家安全法，在香港建立维护国家安全的法律制度和执行机制。',
          en: 'Development depends on security. In 2014 Xi Jinping set out a holistic approach to national security, taking political, territorial, military, economic, cultural, technological and other kinds of security together. In June 2020 the NPC Standing Committee passed the Law on Safeguarding National Security in the Hong Kong SAR, setting up a legal system and enforcement bodies for national security there.',
        },
      },
      {
        year: 2021,
        text: {
          zh: '2020年，[[l-prc-24|中国人民抗击新冠肺炎疫情]]，4月武汉解除离汉通道管控。2021年2月，我国宣告[[ep-poverty|脱贫攻坚战取得全面胜利]]，832个贫困县全部摘帽；7月1日，又宣告全面建成小康社会，实现了第一个百年奋斗目标。',
          en: 'In 2020 [[l-prc-24|the Chinese people fought the COVID-19 epidemic]], and in April Wuhan lifted its controls on leaving the city. In February 2021 China declared [[ep-poverty|complete victory over poverty]], with all 832 poor counties taken off the poverty list; on 1 July it declared a moderately prosperous society built in all respects, the first centenary goal.',
        },
      },
    ],
    impact: [
      {
        year: 2022,
        text: {
          zh: '全面建成小康社会后，我国开启全面建设社会主义现代化国家的新征程。2022年10月，[[cpc20|中共二十大]]提出以中国式现代化全面推进中华民族伟大复兴：到2035年基本实现社会主义现代化，到本世纪中叶建成社会主义现代化强国。',
          en: 'With moderate prosperity achieved, China set out on a new journey to build a modern socialist country in all respects. In October 2022 the [[cpc20|20th Party Congress]] called for advancing national rejuvenation through Chinese modernisation: socialist modernisation basically achieved by 2035, a great modern socialist country by the middle of the century.',
        },
      },
      {
        year: 2024,
        text: {
          zh: '科技进步是这段时期的一个缩影：2016年[[l-prc-22|“中国天眼”]]落成启用，2022年[[css|中国空间站]]全面建成，2024年[[l-prc-25|嫦娥六号]]带回月球背面样品。发展不平衡不充分的问题依然存在，现代化的新征程还很长。',
          en: 'Science and technology give a snapshot of the period: [[l-prc-22|FAST, the “China Sky Eye”]], came into use in 2016, the [[css|Chinese space station]] was completed in 2022, and in 2024 [[l-prc-25|Chang’e-6]] brought back samples from the far side of the Moon. Growth is still unbalanced and inadequate, and the new journey to modernisation is a long one.',
        },
      },
    ],
    events: ['cpc18', 'belt_road', 'cpc19', 'hzmb', 'l-prc-24', 'ep-poverty', 'cpc20', 'l-prc-22', 'css', 'l-prc-25'],
    people: [
      { name: { zh: '习近平', en: 'Xi Jinping' }, role: { zh: '提出中国梦、精准扶贫和共建“一带一路”倡议', en: 'Put forward the Chinese Dream, targeted poverty relief and the Belt and Road' }, person: 'xijinping' },
    ],
    terms: [
      { term: { zh: '“两个一百年”奋斗目标', en: 'The two centenary goals' }, def: { zh: '第一个百年奋斗目标是到中国共产党成立一百年时全面建成小康社会，2021年已经实现；第二个是到新中国成立一百年时全面建成社会主义现代化强国。', en: 'The first, a moderately prosperous society in all respects by the Party’s centenary, was reached in 2021; the second is a great modern socialist country by the centenary of the People’s Republic.' } },
      { term: { zh: '人类命运共同体', en: 'Community with a shared future for mankind' }, def: { zh: '中共十八大以来中国倡导的理念：各国利益交融、休戚与共，应携手建设持久和平、普遍安全、共同繁荣、开放包容、清洁美丽的世界。', en: 'An idea China has promoted since the 18th Congress: countries’ fortunes are bound together, so they should build together a world of lasting peace, common security, shared prosperity, openness and inclusiveness, and a clean and beautiful environment.' } },
      { term: { zh: '中国式现代化', en: 'Chinese modernisation' }, def: { zh: '中国共产党领导的社会主义现代化，既有各国现代化的共同特征，又有基于国情的中国特色：人口规模巨大、全体人民共同富裕、物质文明和精神文明相协调、人与自然和谐共生、走和平发展道路。', en: 'Socialist modernisation led by the Communist Party of China: it shares features with other countries’ modernisation and has its own, rooted in China’s conditions – a huge population, common prosperity for all, material and cultural-ethical advancement in balance, harmony between people and nature, and a path of peaceful development.' } },
    ],
    sources: [
      {
        quote: { zh: '实现中华民族伟大复兴，就是中华民族近代以来最伟大的梦想。', en: 'To realise the great rejuvenation of the Chinese nation is the greatest dream of the Chinese nation since modern times began.' },
        cite: { zh: '习近平参观《复兴之路》展览时的讲话（2012年11月29日）', en: 'Xi Jinping, visiting the exhibition “The Road to Rejuvenation” (29 November 2012)' },
        gloss: { zh: '“中国梦”把近代以来对民族复兴的追求，概括为新时代的奋斗目标。', en: 'The “Chinese Dream” sums up the nation’s long quest for rejuvenation since modern times as the goal of the new era.' },
      },
      {
        quote: { zh: '中国式现代化，是中国共产党领导的社会主义现代化，既有各国现代化的共同特征，更有基于自己国情的中国特色。', en: 'Chinese modernisation is socialist modernisation led by the Communist Party of China; it has features common to the modernisation of all countries and, still more, Chinese features rooted in its own national conditions.' },
        cite: { zh: '中共二十大报告（2022年10月）', en: 'Report to the 20th Party Congress (October 2022)' },
        gloss: { zh: '报告说明，中国的现代化既有世界各国的共同之处，又从本国国情出发。', en: 'The report says China’s modernisation shares what all countries’ modernisation has in common but starts from China’s own conditions.' },
      },
    ],
    causes: ['new-era'],
    leads: [],
    textbook: [{ book: 'g8b', unit: 6 }, { book: 'g8b', unit: 7 }, { book: 'hs1', unit: 11 }],
    themes: ['society', 'exchange'],
    checks: [
      {
        q: { zh: '2017年中共十九大指出，我国社会主要矛盾已经转化为', en: 'The 19th Party Congress in 2017 said the main contradiction in Chinese society had become the one between' },
        options: [
          { zh: '人民日益增长的物质文化需要同落后的社会生产之间的矛盾', en: 'the people’s growing material and cultural needs and backward production' },
          { zh: '人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾', en: 'the people’s growing needs for a better life and unbalanced, inadequate development' },
          { zh: '人民对于经济文化迅速发展的需要同当前经济文化不能满足人民需要的状况之间的矛盾', en: 'the people’s need for rapid economic and cultural growth and an economy and culture still unable to meet that need' },
          { zh: '无产阶级和资产阶级之间的矛盾', en: 'the proletariat and the bourgeoisie' },
        ],
        answer: 1,
        why: { zh: '“美好生活需要”和“不平衡不充分的发展”是十九大作出的新判断；“落后的社会生产”是1981年的提法，经济文化不能满足需要是1956年中共八大的判断。', en: 'A better life against unbalanced, inadequate development is the 19th Congress’s new judgement; backward production was the 1981 wording, and needs that the economy and culture could not yet meet was the Eighth Congress’s view in 1956.' },
      },
      {
        q: { zh: '2021年我国宣告全面建成小康社会，这意味着', en: 'In 2021 China declared a moderately prosperous society built in all respects. This means that' },
        options: [
          { zh: '第二个百年奋斗目标已经实现', en: 'The second centenary goal had been reached' },
          { zh: '已经基本实现了社会主义现代化', en: 'Socialist modernisation had basically been achieved' },
          { zh: '第一个百年奋斗目标如期实现', en: 'The first centenary goal was reached on time' },
          { zh: '城乡、地区差距已经完全消除', en: 'The gaps between town and country and between regions were gone' },
        ],
        answer: 2,
        why: { zh: '全面建成小康社会是第一个百年奋斗目标；基本实现现代化定在2035年，建成现代化强国是第二个百年奋斗目标，发展不平衡的问题也仍然存在。', en: 'A moderately prosperous society was the first centenary goal; basic modernisation is set for 2035, a great modern country is the second goal, and growth is still unbalanced.' },
      },
      {
        q: { zh: '中国提出共建“一带一路”、倡导构建人类命运共同体，体现的主张是', en: 'In proposing the Belt and Road and a community with a shared future for mankind, China holds that' },
        options: [
          { zh: '恢复以中国为中心的古代朝贡体系', en: 'The old tribute system centred on China should return' },
          { zh: '各国休戚与共，应共商共建共享', en: 'Countries share one fate and should plan, build and share together' },
          { zh: '与一些国家结成军事同盟，共同对抗他国', en: 'It should join some states in a military alliance against others' },
          { zh: '只同周边国家往来，不参与全球事务', en: 'It should deal only with its neighbours and stay out of world affairs' },
        ],
        answer: 1,
        why: { zh: '“一带一路”秉持共商共建共享原则，人类命运共同体强调各国利益交融、合作共赢，而不是结盟对抗或回到朝贡体系。', en: 'The Belt and Road rests on joint consultation, joint building and shared benefit, and the shared-future idea stresses that countries’ interests are bound together – not alliances against others or a return to the tribute system.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 民族团结与祖国统一
  {
    id: 'one-country',
    era: 'prc',
    title: { zh: '民族团结与祖国统一', en: 'Ethnic unity and national reunification' },
    span: [1947, 1999],
    question: {
      zh: '新中国用什么制度维护民族团结？又是怎样解决香港、澳门问题，推动两岸关系发展的？',
      en: 'By what system has the new China kept its nationalities united, and how did it settle Hong Kong and Macao and develop ties across the Taiwan Strait?',
    },
    answer: {
      zh: '在国家统一领导下，各少数民族聚居的地方实行民族区域自治，既保证统一，又让少数民族当家作主。对历史遗留的港澳台问题，邓小平提出“一国两制”构想，香港、澳门因此和平回归；两岸达成“九二共识”，交流日益密切。',
      en: 'Under unified state leadership, regions where minorities live together practise regional autonomy, keeping the country one while letting minorities run their own affairs. For the questions history left over in Hong Kong, Macao and Taiwan, Deng Xiaoping proposed “one country, two systems”: Hong Kong and Macao returned peacefully, and the two sides of the Strait reached the 1992 Consensus, with ever closer exchanges.',
    },
    maps: [
      { year: 1947, label: { zh: '1947年 · 内蒙古自治区成立', en: '1947 · Inner Mongolia Autonomous Region founded' } },
      { year: 1999, label: { zh: '1999年 · 澳门回归', en: '1999 · Macao returns' } },
    ],
    at: [106, 33, 55],
    background: [
      {
        year: 1947,
        text: {
          zh: '中国自古就是统一的多民族国家。为了让各民族平等团结、共同发展，新中国没有采用联邦制，而是实行民族区域自治。早在1947年，[[neimenggu|内蒙古自治区]]就已成立，成为我国第一个省级民族自治区。',
          en: 'China has long been a unified multi-ethnic country. To keep its peoples equal, united and growing together, the new China chose not federation but regional ethnic autonomy. As early as 1947 [[neimenggu|the Inner Mongolia Autonomous Region]] was founded, the first at provincial level.',
        },
      },
      {
        text: {
          zh: '另一项历史遗留问题是领土的完整：香港、澳门是近代被英国、葡萄牙占据的，台湾则因内战与大陆隔绝。新中国要在和平的条件下完成祖国统一。',
          en: 'The other legacy was territorial: Hong Kong and Macao had been taken by Britain and Portugal in modern times, and Taiwan was cut off from the mainland by the civil war. The new China sought to complete reunification peacefully.',
        },
      },
    ],
    course: [
      {
        year: 1965,
        text: {
          zh: '此后，[[l-prc-3|新疆维吾尔自治区]]于1955年成立，广西壮族自治区、宁夏回族自治区于1958年成立，1965年[[l-prc-8|西藏自治区]]成立。民族区域自治制度成为我国的一项基本政治制度。',
          en: 'The [[l-prc-3|Xinjiang Uygur Autonomous Region]] followed in 1955, the Guangxi Zhuang and Ningxia Hui regions in 1958, and the [[l-prc-8|Tibet Autonomous Region]] in 1965. Regional ethnic autonomy became one of China’s basic political systems.',
        },
      },
      {
        year: 1999,
        text: {
          zh: '邓小平提出“一国两制”构想：在一个中国的前提下，国家主体实行社会主义制度，港澳台保持原有的资本主义制度长期不变。1984年[[l-prc-13|中英两国签署联合声明]]，1997年7月1日[[hk_return|香港回归]]；1999年12月20日，[[macao_return|澳门回归]]。',
          en: 'Deng Xiaoping proposed “one country, two systems”: within one China the mainland keeps socialism while Hong Kong, Macao and Taiwan keep their capitalist systems unchanged for a long time. In 1984 [[l-prc-13|China and Britain signed the Joint Declaration]], and on 1 July 1997 [[hk_return|Hong Kong returned]]; on 20 December 1999 [[macao_return|Macao returned]].',
        },
      },
      {
        text: {
          zh: '两岸关系也逐步缓和。1987年台湾当局开放居民赴大陆探亲；1992年，海协会与海基会达成[[cross_strait|“九二共识”]]，确认海峡两岸均坚持一个中国原则。2008年，两岸实现全面直接双向“三通”。',
          en: 'Cross-Strait ties eased step by step. In 1987 the Taiwan authorities allowed residents to visit relatives on the mainland; in 1992 the two sides’ unofficial bodies reached [[cross_strait|the 1992 Consensus]] that both sides uphold the one-China principle. In 2008 direct mail, transport and trade links were fully opened in both directions.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '民族区域自治既维护了国家统一，又保障了少数民族管理本民族内部事务的权利，促进了各民族共同繁荣。港澳回归洗雪了百年耻辱，“一国两制”为用和平方式解决历史遗留问题提供了新思路。',
          en: 'Regional autonomy kept the country united while guaranteeing minorities the right to manage their own affairs, helping all peoples prosper together. The return of Hong Kong and Macao wiped away a century of humiliation, and “one country, two systems” offered a new way to settle questions left over from history peacefully.',
        },
      },
      {
        text: {
          zh: '台湾自古以来就是中国的领土。随着两岸人员往来和经贸联系越来越密切，两岸同胞的亲情不断加深。坚持一个中国原则，实现祖国完全统一，是海峡两岸同胞的共同愿望，也是中华民族伟大复兴的必然要求。',
          en: 'Taiwan has been Chinese territory since ancient times. As visits, trade and investment across the Strait have grown, the bonds between compatriots have deepened. To uphold the one-China principle and achieve complete reunification is the shared wish of compatriots on both sides of the Strait and a necessary part of the great rejuvenation of the Chinese nation.',
        },
      },
    ],
    events: ['neimenggu', 'l-prc-3', 'l-prc-8', 'l-prc-13', 'hk_return', 'macao_return', 'cross_strait'],
    people: [
      { name: { zh: '邓小平', en: 'Deng Xiaoping' }, role: { zh: '提出“一国两制”构想', en: 'Proposed “one country, two systems”' }, person: 'dengxiaoping' },
    ],
    terms: [
      { term: { zh: '民族区域自治', en: 'Regional ethnic autonomy' }, def: { zh: '在国家统一领导下，各少数民族聚居的地方设立自治机关、行使自治权的制度，是我国的基本政治制度之一。', en: 'Under unified state leadership, areas where minorities live together set up their own organs of self-government; one of China’s basic political systems.' } },
      { term: { zh: '一国两制', en: 'One country, two systems' }, def: { zh: '在一个中国的前提下，国家主体实行社会主义制度，香港、澳门、台湾保持原有的资本主义制度长期不变。', en: 'Within one China, the mainland is socialist while Hong Kong, Macao and Taiwan keep their capitalist systems for a long time.' } },
      { term: { zh: '九二共识', en: 'The 1992 Consensus' }, def: { zh: '1992年海协会与海基会达成的以口头方式表述的“海峡两岸均坚持一个中国原则”的共识。', en: 'The understanding reached orally in 1992 by the two sides’ unofficial bodies that both uphold the one-China principle.' } },
    ],
    sources: [
      {
        quote: { zh: '香港特别行政区不实行社会主义制度和政策，保持原有的资本主义制度和生活方式，五十年不变。', en: 'The Hong Kong Special Administrative Region shall not practise the socialist system and policies; its previous capitalist system and way of life shall remain unchanged for fifty years.' },
        cite: { zh: '《中华人民共和国香港特别行政区基本法》第五条（1990年）', en: 'Basic Law of the Hong Kong SAR, Article 5 (1990)' },
        gloss: { zh: '基本法用法律形式把“一国两制”固定下来，保证了香港的平稳回归。', en: 'The Basic Law wrote “one country, two systems” into law, securing a smooth return.' },
      },
    ],
    causes: ['prc-founding'],
    leads: [],
    textbook: [{ book: 'g8b', unit: 1 }, { book: 'g8b', unit: 2 }, { book: 'g8b', unit: 3 }, { book: 'g8b', unit: 4 }, { book: 'hs1', unit: 9 }, { book: 'hs1', unit: 10 }],
    themes: ['unity', 'frontier'],
    checks: [
      {
        q: { zh: '我国在少数民族聚居地区实行民族区域自治，而不是联邦制，主要是为了', en: 'China uses regional autonomy rather than federation mainly in order to' },
        options: [
          { zh: '让各民族地区像独立国家一样自主外交', en: 'Let minority regions run their own foreign affairs like states' },
          { zh: '既维护国家统一，又保障少数民族当家作主', en: 'Keep the country united while letting minorities run their own affairs' },
          { zh: '让少数民族地区实行资本主义制度，五十年不变', en: 'Let minority regions keep their capitalist systems unchanged for fifty years' },
          { zh: '减少少数民族的人口', en: 'Reduce minority populations' },
        ],
        answer: 1,
        why: { zh: '自治地方是国家不可分离的部分，同时享有自治权；实行资本主义的是“一国两制”下的特别行政区。', en: 'Autonomous regions are inseparable parts of the state with self-government; capitalism belongs to the SARs under “one country, two systems”.' },
      },
      {
        q: { zh: '“一国两制”的前提是', en: 'The precondition of “one country, two systems” is' },
        options: [
          { zh: '一个中国', en: 'One China' },
          { zh: '两种制度永远不变', en: 'Two systems forever unchanged' },
          { zh: '港澳实行社会主义', en: 'Socialism in Hong Kong and Macao' },
          { zh: '外国承认', en: 'Foreign recognition' },
        ],
        answer: 0,
        why: { zh: '“一国”是“两制”的前提和基础，在一个中国的前提下，港澳台才保持原有制度。', en: '“One country” comes first; only within one China do Hong Kong, Macao and Taiwan keep their own systems.' },
      },
      {
        q: { zh: '下列事件按时间先后排列，正确的是', en: 'Which order is correct?' },
        options: [
          { zh: '香港回归—澳门回归—内蒙古自治区成立', en: 'Hong Kong returns – Macao returns – Inner Mongolia Autonomous Region founded' },
          { zh: '内蒙古自治区成立—西藏自治区成立—香港回归—澳门回归', en: 'Inner Mongolia – Tibet Autonomous Region – Hong Kong returns – Macao returns' },
          { zh: '西藏自治区成立—内蒙古自治区成立—澳门回归—香港回归', en: 'Tibet – Inner Mongolia – Macao – Hong Kong' },
          { zh: '澳门回归—香港回归—九二共识', en: 'Macao – Hong Kong – 1992 Consensus' },
        ],
        answer: 1,
        why: { zh: '内蒙古1947年、西藏自治区1965年、香港1997年、澳门1999年，九二共识在1992年。', en: 'Inner Mongolia 1947, Tibet 1965, Hong Kong 1997, Macao 1999; the Consensus was 1992.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 国防与外交
  {
    id: 'diplomacy',
    era: 'prc',
    title: { zh: '国防与外交', en: 'Defence and diplomacy' },
    span: [1950, 1979],
    question: {
      zh: '新中国怎样在冷战格局中打开外交局面，赢得越来越多国家的承认？',
      en: 'How did the new China break through in diplomacy amid the Cold War and win recognition from more and more countries?',
    },
    answer: {
      zh: '新中国坚持独立自主的和平外交政策：抗美援朝维护了国家安全；周恩来提出和平共处五项原则，在万隆会议上“求同存异”，团结了亚非国家；1971年恢复在联合国的合法席位，此后中美关系正常化，1979年中美建交，新中国在世界上的地位大大提高。',
      en: 'The new China kept to an independent foreign policy of peace: the War to Resist US Aggression and Aid Korea secured the country; Zhou Enlai put forward the Five Principles of Peaceful Coexistence and at Bandung sought common ground with Asian and African states; in 1971 the PRC regained its lawful seat at the UN, relations with the US were normalised, and in 1979 the two established diplomatic ties; the new China’s standing in the world rose greatly.',
    },
    maps: [
      { year: 1955, label: { zh: '1955年 · 万隆会议', en: '1955 · Bandung' } },
      { year: 1972, label: { zh: '1972年 · 尼克松访华', en: '1972 · Nixon in China' } },
    ],
    at: [116, 33, 45],
    background: [
      {
        year: 1950,
        text: {
          zh: '新中国成立时，世界正处在美苏冷战之中。美国等西方国家不承认新中国，对它实行孤立和封锁。新中国宣布不承认旧中国同外国签订的不平等条约，与苏联等社会主义国家建交，一切从维护国家的独立和主权出发。',
          en: 'The PRC was born into the Cold War between the US and the USSR. The United States and other Western countries refused to recognise it and tried to isolate and blockade it. The new state rejected the unequal treaties of old China, established ties with the Soviet Union and other socialist countries, and put independence and sovereignty first.',
        },
      },
      {
        text: {
          zh: '国家的安全也要靠国防来保障。[[kangmei|抗美援朝]]把战争挡在了国门之外，也让世界看到新中国不可欺侮。人民解放军建立起海军、空军等军种，逐步走向现代化。',
          en: 'Security also rested on defence. [[kangmei|The War to Resist US Aggression and Aid Korea]] kept fighting out of China and showed the world the new state would not be bullied. The PLA built a navy, an air force and other services and began to modernise.',
        },
      },
    ],
    course: [
      {
        year: 1955,
        text: {
          zh: '1953年底，周恩来提出和平共处五项原则，后来成为处理国与国关系的基本准则。1955年，29个亚非国家在印度尼西亚万隆开会，会上出现分歧，周恩来提出[[bandung|“求同存异”]]的方针，促使会议取得成功，中国同亚非国家的关系加强了。',
          en: 'At the end of 1953 Zhou Enlai put forward the Five Principles of Peaceful Coexistence, later accepted as basic norms between states. In 1955, when disputes arose among the 29 Asian and African countries meeting at Bandung in Indonesia, Zhou proposed [[bandung|“seeking common ground while setting aside differences”]], helping the conference succeed and strengthening China’s ties with Asia and Africa.',
        },
      },
      {
        year: 1971,
        text: {
          zh: '许多新独立的亚非拉国家支持中国。1971年10月，第26届联合国大会以压倒多数通过决议，[[un_seat|恢复中华人民共和国在联合国的一切合法权利]]。这是新中国外交的重大胜利。',
          en: 'Many newly independent countries of Asia, Africa and Latin America backed China. In October 1971 the 26th UN General Assembly voted by an overwhelming majority to [[un_seat|restore all the lawful rights of the People’s Republic of China in the United Nations]], a major victory for its diplomacy.',
        },
      },
      {
        year: 1972,
        text: {
          zh: '美国此时也希望改善对华关系。1972年2月，[[l-prc-10|美国总统尼克松访华]]，毛泽东会见了他，中美在上海发表联合公报，两国关系开始正常化。同年中日建交；1979年1月1日，中美正式建立外交关系。',
          en: 'The United States, too, now wanted better relations. In February 1972 [[l-prc-10|President Nixon visited China]] and met Mao Zedong, and the two sides issued a joint communiqué in Shanghai, beginning normalisation. China and Japan established ties that year, and on 1 January 1979 China and the US formally established diplomatic relations.',
        },
      },
    ],
    impact: [
      {
        text: {
          zh: '20世纪70年代，新中国迎来了建交的高潮，同越来越多的国家建立了外交关系。和平共处五项原则至今仍是中国外交政策的基础，也被世界上许多国家所接受。',
          en: 'The 1970s brought a wave of new diplomatic ties as more and more countries recognised the PRC. The Five Principles remain the foundation of China’s foreign policy and have been accepted by many countries.',
        },
      },
      {
        text: {
          zh: '外交局面的打开，使新中国摆脱了被孤立的处境，改善了国际环境，也为后来的改革开放、引进外国的资金、技术和管理经验创造了有利条件。独立自主、和平共处，始终是新中国外交的基本立场。',
          en: 'Breaking out of isolation improved China’s international setting and prepared good conditions for the later reform and opening, with its foreign capital, technology and management skills. Independence and peaceful coexistence have remained the basic stance of the new China’s diplomacy.',
        },
      },
    ],
    events: ['kangmei', 'bandung', 'un_seat', 'l-prc-10'],
    people: [
      { name: { zh: '周恩来', en: 'Zhou Enlai' }, role: { zh: '国务院总理兼外交部长，提出和平共处五项原则和“求同存异”方针', en: 'Premier and foreign minister; proposed the Five Principles and “common ground”' }, person: 'zhouenlai' },
      { name: { zh: '毛泽东', en: 'Mao Zedong' }, role: { zh: '1972年会见来访的尼克松', en: 'Met the visiting President Nixon in 1972' }, person: 'maozedong' },
    ],
    terms: [
      { term: { zh: '和平共处五项原则', en: 'Five Principles of Peaceful Coexistence' }, def: { zh: '周恩来提出的处理国与国关系的准则：互相尊重主权和领土完整、互不侵犯、互不干涉内政、平等互利、和平共处。', en: 'Zhou Enlai’s norms for relations between states: mutual respect for sovereignty and territorial integrity, non-aggression, non-interference, equality and mutual benefit, and peaceful coexistence.' } },
      { term: { zh: '求同存异', en: 'Seeking common ground, setting aside differences' }, def: { zh: '周恩来在万隆会议上提出的方针：寻找共同点，暂时把分歧放在一边。', en: 'Zhou Enlai’s approach at Bandung: build on what is shared and set disagreements aside for now.' } },
      { term: { zh: '冷战', en: 'The Cold War' }, def: { zh: '二战后以美国和苏联为首的两大阵营之间除直接战争以外的全面对抗。', en: 'The post-war rivalry, short of direct war, between the blocs led by the US and the USSR.' } },
    ],
    sources: [
      {
        quote: { zh: '中国代表团是来求团结而不是来吵架的。', en: 'The Chinese delegation has come to seek unity, not to quarrel.' },
        cite: { zh: '周恩来在亚非会议上的补充发言（1955年4月）', en: 'Zhou Enlai, supplementary speech at the Asian–African Conference (April 1955)' },
        gloss: { zh: '面对指责，周恩来强调团结，用“求同存异”化解了分歧。', en: 'Faced with criticism, Zhou stressed unity and resolved disputes by seeking common ground.' },
      },
      {
        quote: { zh: '恢复中华人民共和国的一切权利，承认她的政府的代表为中国在联合国组织的唯一合法代表。', en: 'Restore all its rights to the People’s Republic of China and recognise the representatives of its government as the only legitimate representatives of China to the United Nations.' },
        cite: { zh: '联合国大会第2758号决议（1971年）', en: 'UN General Assembly Resolution 2758 (1971)' },
        gloss: { zh: '决议确认中华人民共和国政府是代表中国的唯一合法政府。', en: 'The resolution confirmed the PRC government as China’s only lawful representative.' },
      },
    ],
    causes: ['prc-founding'],
    leads: [],
    textbook: [{ book: 'g8b', unit: 1 }, { book: 'g8b', unit: 2 }, { book: 'g8b', unit: 3 }, { book: 'hs1', unit: 9 }],
    themes: ['exchange'],
    checks: [
      {
        q: { zh: '周恩来在万隆会议上提出“求同存异”，起了什么作用？', en: 'What did Zhou Enlai’s “common ground” approach achieve at Bandung?' },
        options: [
          { zh: '使中国在会后随即恢复了在联合国的合法席位', en: 'Won back China’s lawful seat in the United Nations straight after the meeting' },
          { zh: '促成会议成功，增进了与亚非国家的团结', en: 'Helped the meeting succeed and drew China closer to Asia and Africa' },
          { zh: '使中美正式建立外交关系，结束对抗', en: 'Brought formal China–US relations and ended the confrontation' },
          { zh: '结束了抗美援朝战争', en: 'Ended the War to Resist US Aggression and Aid Korea' },
        ],
        answer: 1,
        why: { zh: '“求同存异”化解了与会国家的分歧；恢复联合国席位在1971年，中美建交在1979年。', en: 'It eased disputes at the conference; the UN seat came in 1971 and US ties in 1979.' },
      },
      {
        q: { zh: '1971年中国恢复在联合国的合法席位，主要得益于', en: 'China regained its UN seat in 1971 mainly thanks to' },
        options: [
          { zh: '美国改变了立场，带头提出恢复议案', en: 'The United States changing course and sponsoring the resolution' },
          { zh: '亚非拉国家支持，中国国际地位提高', en: 'Support from Asia, Africa and Latin America and China’s rise' },
          { zh: '中国加入了世界贸易组织', en: 'China joining the WTO' },
          { zh: '苏联让出了自己的常任理事国席位', en: 'The USSR giving up its own permanent seat on the Security Council' },
        ],
        answer: 1,
        why: { zh: '决议主要由亚非拉国家提出和支持；美国当时反对，入世是2001年的事。', en: 'The resolution was sponsored and backed mainly by Asian, African and Latin American countries; the US opposed it, and WTO entry came in 2001.' },
      },
      {
        q: { zh: '中美两国正式建立外交关系是在', en: 'China and the US formally established diplomatic relations in' },
        options: [{ zh: '1955年', en: '1955' }, { zh: '1971年', en: '1971' }, { zh: '1972年', en: '1972' }, { zh: '1979年', en: '1979' }],
        answer: 3,
        why: { zh: '1972年尼克松访华开始关系正常化，1979年1月1日两国正式建交。', en: 'Nixon’s 1972 visit began normalisation; formal ties came on 1 January 1979.' },
      },
    ],
  },

  // ------------------------------------------------------------------ 科技成就与社会生活
  {
    id: 'science-life',
    era: 'prc',
    title: { zh: '科技成就与社会生活', en: 'Science and everyday life' },
    span: [1964, 2022],
    question: {
      zh: '新中国在科技上取得了哪些标志性成就？这些成就和人们生活的变化有什么关系？',
      en: 'What landmark scientific achievements did the new China make, and how are they tied to changes in everyday life?',
    },
    answer: {
      zh: '靠自力更生和科学家的献身，中国在艰苦条件下研制成功“两弹一星”，打破了核垄断；杂交水稻让粮食大幅增产；改革开放后，载人航天、探月工程不断突破。随着经济和科技的发展，人们的衣食住行和生活方式发生了巨大变化。',
      en: 'Through self-reliance and the devotion of its scientists, China built nuclear bombs, missiles and a satellite under hard conditions, breaking the nuclear monopoly; hybrid rice raised grain yields; and after reform came crewed spaceflight and lunar missions. As the economy and science grew, food, clothing, housing, travel and ways of life were transformed.',
    },
    maps: [
      { year: 1964, label: { zh: '1964年 · 原子弹爆炸成功', en: '1964 · first atomic test' } },
      { year: 2008, label: { zh: '2008年 · 走进高铁时代', en: '2008 · the high-speed rail age' } },
    ],
    at: [104, 35, 55],
    background: [
      {
        year: 1964,
        text: {
          zh: '新中国成立初期，科技十分落后，又面临核威胁和封锁。国家号召“向科学进军”，钱学森等一批科学家放弃国外优越条件回国。苏联撤走专家后，中国只能依靠自己的力量攻克尖端技术。',
          en: 'The young PRC was far behind in science and faced nuclear threats and blockade. The state called for a “march on science”, and scientists such as Qian Xuesen gave up comfortable lives abroad to come home. After the Soviet experts were withdrawn, China had to master advanced technology on its own.',
        },
      },
      {
        text: {
          zh: '科学家们在戈壁荒漠中隐姓埋名，长年工作。邓稼先领导核武器的理论设计，被称为“两弹元勋”。他们的事迹表明，尖端科技的突破靠的是集中力量和无私奉献。',
          en: 'Scientists worked for years in the Gobi, their names kept secret. Deng Jiaxian led the theoretical design of the nuclear weapons and is honoured as a founder of the “two bombs”. Their story shows that breakthroughs came from concentrated effort and selfless dedication.',
        },
      },
    ],
    course: [
      {
        year: 1964,
        text: {
          zh: '1964年，[[l-prc-7|中国第一颗原子弹爆炸成功]]；1966年，导弹核武器试验成功；1967年，氢弹爆炸成功；1970年，[[l-prc-9|第一颗人造地球卫星“东方红一号”发射成功]]。核弹、导弹和人造卫星合称[[liangdan|“两弹一星”]]，它打破了超级大国的核垄断，增强了国防力量。',
          en: 'In 1964 [[l-prc-7|China’s first atomic bomb was detonated]]; in 1966 a nuclear-armed missile was tested; in 1967 came the hydrogen bomb; in 1970 [[l-prc-9|the first satellite, Dongfanghong-1, was launched]]. Nuclear bombs, missiles and the satellite together make up the [[liangdan|“two bombs and one satellite”]], which broke the superpowers’ nuclear monopoly and strengthened national defence.',
        },
      },
      {
        year: 1973,
        text: {
          zh: '科技也直接关系吃饭问题。1973年，袁隆平团队[[hybrid_rice|培育成功籼型杂交水稻]]，大幅提高了水稻产量，他被誉为“杂交水稻之父”。屠呦呦发现青蒿素，挽救了无数疟疾患者，2015年获得诺贝尔生理学或医学奖。',
          en: 'Science also put food on the table. In 1973 Yuan Longping’s team [[hybrid_rice|bred a successful indica hybrid rice]] that raised yields greatly, earning him the title “father of hybrid rice”. Tu Youyou discovered artemisinin, which has saved countless malaria patients, and won the Nobel Prize in Physiology or Medicine in 2015.',
        },
      },
      {
        year: 2003,
        text: {
          zh: '改革开放后，科技事业加速发展。2003年[[shenzhou5|“神舟五号”载人飞船]]把杨利伟送入太空，中国成为第三个独立掌握载人航天技术的国家；2007年[[change|嫦娥一号]]发射，探月工程起步。2006年[[l-prc-17|青藏铁路全线通车]]。',
          en: 'After reform, science and technology sped up. In 2003 [[shenzhou5|the crewed spacecraft Shenzhou-5]] carried Yang Liwei into space, making China the third country able to send people into space on its own; in 2007 [[change|Chang’e-1]] launched the lunar programme. In 2006 [[l-prc-17|the Qinghai–Tibet Railway opened along its whole length]].',
        },
      },
    ],
    impact: [
      {
        year: 2008,
        text: {
          zh: '经济和科技的发展改变了日常生活。改革开放后，粮票等票证逐渐退出生活，衣着更加丰富多样，住房条件不断改善。2008年京津城际铁路开通，中国进入高铁时代，同年[[olympics2008|北京奥运会]]举办，2022年北京又举办了冬奥会。',
          en: 'Growth in the economy and science changed daily life. After reform, ration coupons for grain and other goods faded away, clothing grew varied and housing kept improving. In 2008 the Beijing–Tianjin intercity line opened China’s high-speed rail age, and that year [[olympics2008|the Beijing Olympics]] were held; in 2022 Beijing hosted the Winter Olympics too.',
        },
      },
      {
        text: {
          zh: '从“两弹一星”到载人航天，新中国的科技成就说明：科技是国家强盛的重要支撑，而科技进步的成果最终要体现在人民生活的改善上。',
          en: 'From the bombs and satellite to crewed spaceflight, the new China’s achievements show that science underpins national strength, and that its gains must in the end show in better lives for the people.',
        },
      },
    ],
    events: ['l-prc-7', 'l-prc-9', 'liangdan', 'hybrid_rice', 'shenzhou5', 'change', 'l-prc-17', 'olympics2008'],
    people: [
      { name: { zh: '邓稼先', en: 'Deng Jiaxian' }, role: { zh: '核物理学家，“两弹元勋”', en: 'Nuclear physicist, a founder of the “two bombs”' }, person: 'dengjiaxian' },
      { name: { zh: '钱学森', en: 'Qian Xuesen' }, role: { zh: '冲破阻挠回国的科学家，我国导弹和航天事业的奠基人', en: 'Scientist who overcame obstacles to return home; founder of China’s missile and space programmes' }, person: 'qianxuesen' },
      { name: { zh: '袁隆平', en: 'Yuan Longping' }, role: { zh: '“杂交水稻之父”', en: '“Father of hybrid rice”' }, person: 'yuanlongping' },
      { name: { zh: '屠呦呦', en: 'Tu Youyou' }, role: { zh: '发现青蒿素，2015年获诺贝尔奖', en: 'Discovered artemisinin; Nobel laureate 2015' }, person: 'tuyouyou' },
      { name: { zh: '杨利伟', en: 'Yang Liwei' }, role: { zh: '中国进入太空的第一人', en: 'The first Chinese person in space' }, person: 'yangliwei' },
    ],
    terms: [
      { term: { zh: '“两弹一星”', en: '“Two bombs and one satellite”' }, def: { zh: '“两弹”最初指原子弹和导弹，后来指核弹（原子弹、氢弹）和导弹，“一星”指人造地球卫星，是新中国国防科技的标志性成就。', en: 'The “two bombs” first meant the atomic bomb and the missile, later nuclear bombs (atomic and hydrogen) and missiles; the “one satellite” is the man-made satellite. The new China’s landmark defence technologies.' } },
      { term: { zh: '杂交水稻', en: 'Hybrid rice' }, def: { zh: '利用两个品种杂交后代的优势培育的高产水稻，大大提高了粮食产量。', en: 'High-yield rice bred from the vigour of crossing two varieties; it greatly raised grain output.' } },
      { term: { zh: '载人航天', en: 'Crewed spaceflight' }, def: { zh: '用飞船等把人送入太空并安全返回的技术，2003年中国首次实现。', en: 'Sending people into space and bringing them back safely; China first did it in 2003.' } },
    ],
    sources: [
      {
        quote: { zh: '科学技术是第一生产力。', en: 'Science and technology are the primary productive force.' },
        cite: { zh: '邓小平1988年9月的谈话，见《邓小平文选》第三卷', en: 'Deng Xiaoping, September 1988 (Selected Works, vol. 3)' },
        gloss: { zh: '这句话把科技放在推动经济发展的首要位置，说明科技进步与人民生活密切相关。', en: 'It put science first among the drivers of growth, tying technological progress to people’s lives.' },
      },
    ],
    causes: ['socialist-transform'],
    leads: [],
    textbook: [{ book: 'g8b', unit: 2 }, { book: 'g8b', unit: 5 }, { book: 'hs1', unit: 9 }, { book: 'hs1', unit: 10 }, { book: 'hs1', unit: 11 }],
    themes: ['culture', 'society'],
    checks: [
      {
        q: { zh: '“两弹一星”研制成功最重要的意义是', en: 'The main significance of the “two bombs and one satellite” was that they' },
        options: [
          { zh: '直接解决了全国人民的吃饭问题', en: 'Solved the whole country’s food problem directly and at once' },
          { zh: '打破了超级大国的核垄断，增强了国防力量', en: 'Broke the superpowers’ nuclear monopoly and strengthened defence' },
          { zh: '使中国成为世界上第一个实现载人登月的国家', en: 'Made China the first country in the world to land people on the Moon' },
          { zh: '标志着改革开放的开始', en: 'Marked the start of reform and opening' },
        ],
        answer: 1,
        why: { zh: '“两弹一星”是国防尖端科技；解决吃饭问题靠杂交水稻和农村改革，中国也没有率先登月。', en: 'They were defence technology; food came from hybrid rice and rural reform, and China was not first on the Moon.' },
      },
      {
        q: { zh: '被誉为“杂交水稻之父”的科学家是', en: 'The scientist called “the father of hybrid rice” is' },
        options: [{ zh: '邓稼先', en: 'Deng Jiaxian' }, { zh: '钱学森', en: 'Qian Xuesen' }, { zh: '袁隆平', en: 'Yuan Longping' }, { zh: '屠呦呦', en: 'Tu Youyou' }],
        answer: 2,
        why: { zh: '袁隆平1973年培育成功籼型杂交水稻；邓稼先研制核武器，钱学森领导导弹航天，屠呦呦发现青蒿素。', en: 'Yuan Longping bred indica hybrid rice in 1973; Deng worked on nuclear weapons, Qian on missiles, Tu on artemisinin.' },
      },
      {
        q: { zh: '“两弹一星”是在苏联撤走专家后研制成功的，这说明', en: 'The bombs and satellite succeeded after the Soviet experts left. This shows' },
        options: [
          { zh: '中国的科技水平已经全面超过所有国家', en: 'China’s science had overtaken that of every other country' },
          { zh: '尖端科技的突破主要依靠外国专家的援助', en: 'Breakthroughs in advanced technology rest mainly on foreign experts' },
          { zh: '自力更生、集中力量和科学家的无私奉献', en: 'Self-reliance, pooled national effort and scientists’ devotion' },
          { zh: '国防科技与经济建设毫无关系', en: 'Defence technology has nothing to do with the economy' },
        ],
        answer: 2,
        why: { zh: '失去外援后，中国依靠自己的科学家和集中全国力量攻克了难关。', en: 'Without foreign help, China relied on its own scientists and pooled national effort.' },
      },
    ],
  },
];
