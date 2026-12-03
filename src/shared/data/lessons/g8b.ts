/**
 * 八年级下册 — 1949 to today, one lesson per unit of the 2026 edition, which tells the PRC’s history in time order
 * (curriculum.ts); unit 1 (1949–1956) has two, the founding and consolidation (g8b-1) and the socialist system (g8b-1b). Topics the earlier edition gathered in theme units (ethnic autonomy, Hong Kong and Macao, defence,
 * diplomacy, science, daily life) are taught in the lesson of their years.
 */
import type { Lesson } from '../types.ts';

export const G8B: Lesson[] = [
  {
    id: 'g8b-1', book: 'g8b', unit: 1, minutes: 10,
    title: { zh: '中华人民共和国的成立和巩固', en: 'Founding and consolidating the People’s Republic' },
    blurb: { zh: '开国大典，民族区域自治与西藏和平解放，抗美援朝和土地改革。', en: 'The founding ceremony; regional ethnic autonomy and the peaceful liberation of Tibet; the War to Resist US Aggression and Aid Korea; and land reform.' },
    steps: [
      {
        year: 1949, at: [116.4, 39.9, 25],
        title: { zh: '新政协召开', en: 'The Chinese People’s Political Consultative Conference meets' },
        body: { zh: '1949年9月，中国人民政治协商会议第一届全体会议在北平召开，通过了起临时宪法作用的《共同纲领》，选举毛泽东为中央人民政府主席，决定定都北平并改名北京。', en: 'In September 1949 the first plenary session of the Chinese People’s Political Consultative Conference met in Beiping. It adopted the Common Programme as a provisional constitution, elected Mao Zedong chairman of the Central People’s Government and made Beiping, renamed Beijing, the capital.' },
      },
      {
        ev: 'founding', polity: 'prc',
        body: { zh: '1949年10月1日，首都30万军民在天安门广场隆重举行开国大典，毛泽东宣告中华人民共和国中央人民政府成立。新中国的成立开辟了中国历史的新纪元。', en: 'On 1 October 1949, before 300,000 people in Tiananmen Square, Mao Zedong proclaimed the Central People’s Government of the People’s Republic of China. Its founding opened a new era in Chinese history.' },
      },
      {
        year: 1949, at: [116.4, 39.9, 50],
        title: { zh: '钢铁长城', en: 'A great wall of steel' },
        body: { zh: '1949年4月人民海军成立，11月人民空军成立。人民解放军由单一的陆军逐步发展成为诸军兵种合成的强大军队，成为保卫祖国的钢铁长城。', en: 'The People’s Navy was founded in April 1949 and the Air Force in November. The PLA grew from a land army alone into a strong force of combined services – a great wall of steel guarding the country.' },
      },
      {
        ev: 'neimenggu',
        title: { zh: '统一的多民族国家', en: 'A unified multi-ethnic country' },
        body: { zh: '我国是统一的多民族国家，共有56个民族。1947年，内蒙古率先实行民族区域自治；新中国成立后，国家坚持民族平等、民族团结和各民族共同繁荣，在少数民族聚居的地方普遍实行区域自治。', en: 'China is a unified multi-ethnic country of 56 ethnic groups. Inner Mongolia led the way with regional autonomy in 1947; after 1949 the new state upheld ethnic equality, unity and common prosperity, with autonomy wherever minorities live in compact communities.' },
      },
      { ev: 'tibet1951' },
      {
        ev: 'kangmei',
        body: { zh: '朝鲜内战爆发后，美国派兵侵略朝鲜，战火烧到鸭绿江边。1950年10月，中国人民志愿军在彭德怀率领下赴朝作战，涌现出黄继光、邱少云等英雄。1953年7月签订停战协定。', en: 'When civil war broke out in Korea the United States sent troops to invade it and the fighting reached the Yalu. In October 1950 the Chinese People’s Volunteers under Peng Dehuai entered Korea; heroes such as Huang Jiguang and Qiu Shaoyun emerged. An armistice was signed in July 1953.' },
      },
      { ev: 'tugai' },
    ],
    checks: [
      {
        q: { zh: '新中国成立前夕通过的、起临时宪法作用的文件是？', en: 'Which document served as a provisional constitution when the PRC was founded?' },
        options: [{ zh: '《中华民国临时约法》', en: 'The Provisional Constitution of the Republic of China' }, { zh: '《中国人民政治协商会议共同纲领》', en: 'The Common Programme of the CPPCC' }, { zh: '《中华人民共和国宪法》', en: 'The Constitution of the PRC' }, { zh: '《中华人民共和国土地改革法》', en: 'The Land Reform Law' }],
        answer: 1, ev: 'founding',
        why: { zh: '1949年9月新政协通过的《共同纲领》起临时宪法作用；第一部宪法1954年才通过。', en: 'The Common Programme, adopted in September 1949, served as a provisional constitution; the first constitution came only in 1954.' },
      },
      {
        q: { zh: '土地改革完成的最重要意义是？', en: 'What was the main significance of completing land reform?' },
        options: [{ zh: '彻底摧毁了封建土地制度', en: 'It destroyed the feudal land system' }, { zh: '建立了社会主义基本制度', en: 'It established the basic socialist system' }, { zh: '实现了农业机械化', en: 'It mechanised farming' }, { zh: '完成了对农业的社会主义改造', en: 'It completed the socialist transformation of agriculture' }],
        answer: 0, ev: 'tugai',
        why: { zh: '1952年底土地改革基本完成，彻底摧毁了封建土地制度，农民成为土地的主人；社会主义基本制度到1956年才初步建立。', en: 'By the end of 1952 land reform had destroyed the feudal land system and made peasants owners of the land; the basic socialist system was set up only in 1956.' },
      },
      { order: ['sanda', 'founding', 'kangmei', 'tibet1951'] },
      { where: 'kangmei' },
      {
        q: { zh: '我国第一个省级民族自治区是？', en: 'Which was China’s first provincial-level autonomous region?' },
        options: [{ zh: '新疆维吾尔自治区', en: 'Xinjiang Uygur Autonomous Region' }, { zh: '西藏自治区', en: 'Tibet Autonomous Region' }, { zh: '广西壮族自治区', en: 'Guangxi Zhuang Autonomous Region' }, { zh: '内蒙古自治区', en: 'Inner Mongolia Autonomous Region' }],
        answer: 3, ev: 'neimenggu',
        why: { zh: '1947年内蒙古自治区成立，是我国第一个省级民族自治区；新疆（1955）、广西（1958）、西藏（1965）自治区随后成立。', en: 'Inner Mongolia became autonomous in 1947, the first at provincial level; Xinjiang (1955), Guangxi (1958) and Tibet (1965) followed.' },
      },
    ],
    keys: [
      { zh: '1949年10月1日中华人民共和国成立，中国人民从此站起来了，开辟了中国历史的新纪元。', en: 'The People’s Republic of China was founded on 1 October 1949: the Chinese people had stood up, and a new era in Chinese history began.' },
      { zh: '1950年10月中国人民志愿军赴朝作战，抗美援朝战争的胜利保卫了新中国的安全，提高了中国的国际威望。', en: 'The Chinese People’s Volunteers entered Korea in October 1950; victory in the War to Resist US Aggression and Aid Korea safeguarded the new China and raised its standing in the world.' },
      { zh: '1950年颁布《土地改革法》，1952年底土地改革基本完成，彻底摧毁了封建土地制度，农民成为土地的主人。', en: 'Under the 1950 Land Reform Law, land reform was largely complete by the end of 1952; the feudal land system was destroyed and peasants owned the land.' },
      { zh: '民族区域自治制度是我国的一项基本政治制度；1947年内蒙古自治区成立，是第一个省级民族自治区。', en: 'Regional ethnic autonomy is one of China’s basic political systems; Inner Mongolia, autonomous from 1947, was the first provincial-level autonomous region.' },
    ],
  },
  {
    id: 'g8b-1b', book: 'g8b', unit: 1, minutes: 8,
    title: { zh: '社会主义制度的建立', en: 'Establishing the socialist system' },
    blurb: { zh: '过渡时期总路线，“一五”计划，第一部宪法，和平共处五项原则与万隆会议，三大改造。', en: 'The general line for the transition; the First Five-Year Plan; the first constitution; the Five Principles of Peaceful Coexistence and Bandung; and the socialist transformation.' },
    steps: [
      {
        year: 1953, at: [116, 36, 50],
        title: { zh: '过渡时期总路线', en: 'The general line for the transition' },
        body: { zh: '国民经济恢复后，1953年党提出过渡时期总路线：逐步实现国家的社会主义工业化，并逐步实现对农业、手工业和资本主义工商业的社会主义改造。', en: 'With the economy restored, in 1953 the Party set out the general line for the transition: gradually industrialise the country and transform agriculture, handicrafts and capitalist industry and commerce along socialist lines.' },
      },
      {
        ev: 'five_year',
        body: { zh: '1953—1957年“一五”计划集中主要力量发展重工业：长春第一汽车制造厂生产出第一辆国产汽车，武汉长江大桥建成。1957年计划超额完成，我国开始改变工业落后的面貌。', en: 'The First Five-Year Plan of 1953–1957 concentrated on heavy industry: Changchun’s First Automobile Works built the first Chinese-made lorry and the Wuhan Yangtze River Bridge was completed. The plan was overfulfilled in 1957 and China’s industrial backwardness began to change.' },
      },
      { ev: 'constitution54' },
      { ev: 'bandung' },
      { ev: 'sanda_gaizao' },
    ],
    checks: [
      {
        q: { zh: '“一五”计划的基本任务是？', en: 'What was the main task of the First Five-Year Plan?' },
        options: [{ zh: '优先发展轻工业和农业', en: 'Putting light industry and farming first' }, { zh: '大力发展农业', en: 'Farming first' }, { zh: '扩大对外贸易', en: 'Expanding foreign trade' }, { zh: '集中力量发展重工业', en: 'Concentrating on heavy industry' }],
        answer: 3, ev: 'five_year',
        why: { zh: '为建立国家工业化的初步基础，“一五”计划集中主要力量发展重工业。', en: 'To lay the first foundations of industrialisation, the plan put its main effort into heavy industry.' },
      },
      { where: 'five_year', why: { zh: '长春第一汽车制造厂是“一五”计划的代表性成就。', en: 'The First Automobile Works in Changchun was a landmark of the First Five-Year Plan.' } },
      {
        q: { zh: '1953年周恩来提出、后来成为处理国与国关系基本准则的是？', en: 'What did Zhou Enlai propose in 1953 that became a basic norm of international relations?' },
        options: [{ zh: '“一国两制”', en: '“One country, two systems”' }, { zh: '和平共处五项原则', en: 'The Five Principles of Peaceful Coexistence' }, { zh: '“求同存异”方针', en: 'Seeking common ground while setting aside differences' }, { zh: '“一带一路”倡议', en: 'The Belt and Road Initiative' }],
        answer: 1, ev: 'bandung',
        why: { zh: '1953年周恩来首次完整提出和平共处五项原则；“求同存异”方针是1955年万隆会议上提出的。', en: 'Zhou set out the Five Principles in 1953; “seeking common ground” was his approach at Bandung in 1955.' },
      },
      {
        q: { zh: '1956年底三大改造基本完成，标志着？', en: 'What did completing the socialist transformation in late 1956 mark?' },
        options: [{ zh: '中华人民共和国成立', en: 'The founding of the PRC' }, { zh: '国民经济恢复任务完成', en: 'The recovery of the national economy' }, { zh: '初步建立社会主义基本制度', en: 'The basic socialist system was set up' }, { zh: '社会主义市场经济体制初步建立', en: 'A socialist market economy was first set up' }],
        answer: 2, ev: 'sanda_gaizao',
        why: { zh: '三大改造完成，生产资料私有制基本转变为社会主义公有制，我国初步建立起社会主义基本制度，进入社会主义初级阶段。', en: 'Private ownership of the means of production became public ownership: the basic socialist system was set up and China entered the primary stage of socialism.' },
      },
      { order: ['tugai', 'constitution54', 'bandung', 'sanda_gaizao'] },
    ],
    keys: [
      { zh: '1953—1957年“一五”计划集中主要力量发展重工业；1954年第一部宪法通过，人民代表大会制度成为我国的根本政治制度。', en: 'The First Five-Year Plan (1953–1957) focused on heavy industry; the 1954 Constitution made the system of people’s congresses China’s fundamental political system.' },
      { zh: '1953年周恩来提出和平共处五项原则；1955年万隆会议上提出“求同存异”方针。', en: 'Zhou Enlai proposed the Five Principles of Peaceful Coexistence in 1953 and “seeking common ground while setting aside differences” at Bandung in 1955.' },
      { zh: '1956年底三大改造基本完成，我国初步建立起社会主义基本制度，进入社会主义初级阶段。', en: 'The socialist transformation was largely complete by the end of 1956; China established the basic socialist system and entered the primary stage of socialism.' },
    ],
  },
  {
    id: 'g8b-2', book: 'g8b', unit: 2, minutes: 14,
    title: { zh: '社会主义建设道路的探索', en: 'Exploring the road of socialist construction' },
    blurb: { zh: '中共八大与“向科学进军”，“大跃进”和“文化大革命”的严重挫折，大庆油田、“两弹一星”和杂交水稻，以及恢复联合国合法席位。', en: 'The Eighth Party Congress and the “march on science”; the grave setbacks of the Great Leap Forward and the Cultural Revolution; the Daqing oilfield, “two bombs, one satellite” and hybrid rice; and the restored UN seat.' },
    steps: [
      {
        year: 1956, at: [116.4, 39.9, 30],
        title: { zh: '中共八大', en: 'The Eighth Party Congress' },
        body: { zh: '1956年中共八大指出，国内主要矛盾已不再是工人阶级和资产阶级的矛盾，全国人民的主要任务是集中力量发展社会生产力。', en: 'The Eighth Party Congress of 1956 declared that the main contradiction was no longer between the working class and the bourgeoisie, and that the nation’s main task was to develop the productive forces.' },
      },
      {
        year: 1956, at: [116.4, 39.9, 40],
        title: { zh: '向科学进军', en: 'March on science' },
        body: { zh: '1956年党中央发出“向科学进军”的号召，制定了科学技术发展远景规划，新中国的科技事业从此蓬勃发展。', en: 'In 1956 the Party called for a “march on science” and drew up a long-term plan for science and technology, and the new China’s science began to flourish.' },
      },
      {
        ev: 'dayuejin',
        body: { zh: '1958年开展的“大跃进”和人民公社化运动急于求成，忽视了客观经济规律，以高指标、瞎指挥、浮夸风和“共产风”为主要标志的“左”倾错误泛滥，国民经济出现严重困难。', en: 'The Great Leap Forward and the people’s communes of 1958 rushed ahead and ignored economic laws; leftist errors – inflated targets, arbitrary orders, exaggeration and levelling – brought the economy into grave difficulty.' },
      },
      { ev: 'daqing' },
      {
        ev: 'liangdan',
        body: { zh: '1964年我国第一颗原子弹爆炸成功，1967年第一颗氢弹爆炸成功，1970年第一颗人造地球卫星“东方红一号”发射成功。邓稼先被誉为“两弹元勋”。', en: 'China exploded its first atomic bomb in 1964 and its first hydrogen bomb in 1967, and launched its first satellite, Dongfanghong-1, in 1970. Deng Jiaxian is honoured as the founding hero of China’s atomic and hydrogen bombs.' },
      },
      { ev: 'wenge' },
      { ev: 'un_seat' },
      { ev: 'hybrid_rice' },
    ],
    checks: [
      { order: ['five_year', 'sanda_gaizao', 'daqing', 'wenge'] },
      {
        q: { zh: '1971年第26届联合国大会作出的决议是？', en: 'What did the 26th UN General Assembly decide in 1971?' },
        options: [{ zh: '中美正式建立外交关系', en: 'China and the US establish diplomatic relations' }, { zh: '尼克松总统访华', en: 'President Nixon visits China' }, { zh: '恢复中华人民共和国在联合国的一切合法权利', en: 'The PRC’s lawful rights in the UN are restored' }, { zh: '中国加入世界贸易组织', en: 'China joins the World Trade Organization' }],
        answer: 2, ev: 'un_seat',
        why: { zh: '1971年第26届联大恢复了中华人民共和国在联合国的一切合法权利；尼克松访华在1972年，中美建交在1979年。', en: 'The 1971 General Assembly restored all the PRC’s lawful rights in the UN; Nixon came in 1972 and diplomatic relations followed in 1979.' },
      },
      {
        q: { zh: '被誉为“杂交水稻之父”的科学家是？', en: 'Which scientist is called the father of hybrid rice?' },
        options: [{ zh: '钱学森', en: 'Qian Xuesen' }, { zh: '邓稼先', en: 'Deng Jiaxian' }, { zh: '屠呦呦', en: 'Tu Youyou' }, { zh: '袁隆平', en: 'Yuan Longping' }],
        answer: 3, ev: 'hybrid_rice',
        why: { zh: '1973年袁隆平培育成功籼型杂交水稻；屠呦呦发现青蒿素，邓稼先是“两弹元勋”，钱学森是航天事业的奠基人。', en: 'Yuan Longping bred indica hybrid rice in 1973; Tu Youyou discovered artemisinin, Deng Jiaxian led the bomb programme and Qian Xuesen founded China’s space programme.' },
      },
      { where: 'liangdan' },
    ],
    keys: [
      { zh: '社会主义建设在探索中曲折前进：“大跃进”和“文化大革命”带来严重挫折，同时取得大庆油田等成就，涌现出王进喜、焦裕禄、邓稼先等楷模。', en: 'Socialist construction advanced along a winding path: the Great Leap Forward and the Cultural Revolution were grave setbacks, while the Daqing oilfield and models such as Wang Jinxi, Jiao Yulu and Deng Jiaxian marked its achievements.' },
      { zh: '“两弹一星”：1964年原子弹、1967年氢弹、1970年“东方红一号”卫星；邓稼先被誉为“两弹元勋”。', en: '“Two bombs, one satellite”: the atomic bomb in 1964, the hydrogen bomb in 1967 and Dongfanghong-1 in 1970; Deng Jiaxian is honoured as the founding hero of China’s atomic and hydrogen bombs.' },
      { zh: '1971年恢复联合国合法席位，1972年尼克松访华，1979年中美正式建交。', en: 'China’s UN seat was restored in 1971, Nixon visited in 1972 and China and the US established diplomatic relations in 1979.' },
      { zh: '袁隆平培育出籼型杂交水稻，被誉为“杂交水稻之父”；屠呦呦发现青蒿素，2015年获诺贝尔生理学或医学奖。', en: 'Yuan Longping, father of hybrid rice, bred indica hybrid rice; Tu Youyou discovered artemisinin and won the 2015 Nobel Prize in Physiology or Medicine.' },
    ],
  },
  {
    id: 'g8b-3', book: 'g8b', unit: 3, minutes: 14,
    title: { zh: '改革开放与中国特色社会主义的开创', en: 'Reform and opening-up: socialism with Chinese characteristics begins' },
    blurb: { zh: '恢复高考与十一届三中全会，农村和城市的改革，经济特区，“一国两制”构想与浦东开发开放。', en: 'The return of the college entrance exam and the Third Plenum; reform in the countryside and the cities; the special economic zones; “one country, two systems” and the opening of Pudong.' },
    steps: [
      {
        year: 1978, at: [116.4, 39.9, 40],
        title: { zh: '历史的转折关头', en: 'At a turning point' },
        body: { zh: '1976年10月“文化大革命”结束，中国面临向何处去的重大问题。1978年展开的关于真理标准问题的讨论，为党重新确立马克思主义思想路线作了准备。', en: 'When the Cultural Revolution ended in October 1976, China had to decide which way to go. The 1978 debate on the criterion of truth prepared the Party to restore a Marxist line of thought.' },
      },
      { ev: 'gaokao' },
      {
        ev: 'third_plenum',
        body: { zh: '1978年12月中共十一届三中全会重新确立解放思想、实事求是的思想路线，把党和国家的工作中心转移到经济建设上来，作出实行改革开放的历史性决策，是新中国成立以来党的历史上具有深远意义的伟大转折。', en: 'The Third Plenum of the 11th Central Committee in December 1978 re-established the line of emancipating the mind and seeking truth from facts, shifted the focus of the Party’s and the state’s work to economic construction and decided on reform and opening-up – a great turning point of far-reaching significance in the Party’s history since 1949.' },
      },
      { ev: 'xiaogang' },
      { ev: 'shenzhen' },
      {
        year: 1984, at: [118, 32, 45],
        title: { zh: '城市经济体制改革', en: 'Reform in the cities' },
        body: { zh: '1984年起，经济体制改革的重点从农村转向城市，中心环节是增强企业特别是国有大中型企业的活力，实行政企分开、所有权与经营权分离。', en: 'From 1984 reform moved from the countryside to the cities. Its core was to invigorate enterprises, above all large and medium state firms, by separating government from business and ownership from management.' },
      },
      {
        year: 1984, at: [114.1, 22.4, 25],
        title: { zh: '“一国两制”', en: '“One country, two systems”' },
        body: { zh: '为解决台湾、香港和澳门问题，邓小平提出“一个国家，两种制度”的伟大构想。1984年中英两国政府签署关于香港问题的联合声明，1987年中葡签署关于澳门问题的联合声明。', en: 'To settle the questions of Taiwan, Hong Kong and Macao, Deng Xiaoping proposed “one country, two systems”. China and Britain signed the Joint Declaration on Hong Kong in 1984, and China and Portugal one on Macao in 1987.' },
      },
      {
        year: 1986, at: [116.4, 39.9, 40],
        title: { zh: '教育的发展', en: 'Education grows' },
        body: { zh: '1986年颁布《中华人民共和国义务教育法》，我国开始实行九年制义务教育。', en: 'The Compulsory Education Law of 1986 introduced nine years of compulsory schooling.' },
      },
      { ev: 'pudong' },
    ],
    checks: [
      {
        q: { zh: '新中国成立以来党的历史上具有深远意义的伟大转折是？', en: 'Which meeting was the great turning point of far-reaching significance in the Party’s history since 1949?' },
        options: [{ zh: '中共八大', en: 'The Eighth Party Congress' }, { zh: '中共十二届三中全会', en: 'The Third Plenum of the 12th Central Committee' }, { zh: '中共十一届三中全会', en: 'The Third Plenum of the 11th Central Committee' }, { zh: '中共十九大', en: 'The 19th Party Congress' }],
        answer: 2, ev: 'third_plenum',
        why: { zh: '1978年十一届三中全会把工作中心转移到经济建设上来，作出改革开放的决策，开启了改革开放和社会主义现代化建设新时期。', en: 'The 1978 Third Plenum shifted the focus to economic construction and decided on reform and opening-up, beginning a new period of reform, opening-up and socialist modernisation.' },
      },
      {
        q: { zh: '我国农村经济体制改革的主要内容是？', en: 'What was the core of rural economic reform in China?' },
        options: [{ zh: '实行家庭联产承包责任制', en: 'The household responsibility system' }, { zh: '建立人民公社', en: 'Setting up people’s communes' }, { zh: '扩大国有企业经营自主权', en: 'Giving state enterprises more say over their business' }, { zh: '设立经济特区', en: 'Creating special economic zones' }],
        answer: 0, ev: 'xiaogang',
        why: { zh: '1978年安徽凤阳小岗村率先实行“包产到户”，家庭联产承包责任制调动了农民的生产积极性；扩大企业自主权、增强企业活力是城市改革的中心环节。', en: 'Xiaogang village in Anhui led the way in 1978; the household responsibility system fired peasants’ enthusiasm. Giving enterprises more say and invigorating them was the core of urban reform.' },
      },
      { where: 'xiaogang' },
    ],
    keys: [
      { zh: '1978年十一届三中全会把工作中心转移到经济建设上来，作出改革开放的决策，是新中国成立以来党的历史上具有深远意义的伟大转折。', en: 'The Third Plenum of 1978 shifted the focus to economic construction and decided on reform and opening-up – a great turning point in the Party’s history since 1949.' },
      { zh: '农村改革以家庭联产承包责任制为主要内容，城市改革的中心环节是增强企业活力；1980年设立深圳、珠海、汕头、厦门四个经济特区。', en: 'Rural reform centred on the household responsibility system and urban reform on invigorating enterprises; in 1980 Shenzhen, Zhuhai, Shantou and Xiamen became special economic zones.' },
    ],
  },
  {
    id: 'g8b-4', book: 'g8b', unit: 4, minutes: 12,
    title: { zh: '中国特色社会主义迈向21世纪', en: 'Socialism with Chinese characteristics into the 21st century' },
    blurb: { zh: '南方谈话与社会主义市场经济，“九二共识”，香港、澳门回归，上海合作组织与加入世界贸易组织。', en: 'The Southern Tour and the socialist market economy; the 1992 Consensus; the return of Hong Kong and Macao; the Shanghai Cooperation Organisation and joining the WTO.' },
    steps: [
      { ev: 'nanxun' },
      { ev: 'cross_strait' },
      {
        ev: 'hk_return',
        body: { zh: '1997年7月1日零时，中国政府对香港恢复行使主权，香港特别行政区成立，香港回到祖国怀抱。', en: 'At midnight on 1 July 1997 China resumed sovereignty over Hong Kong; the Hong Kong Special Administrative Region was established and Hong Kong returned to the motherland.' },
      },
      {
        ev: 'macao_return', polity: 'prc',
        body: { zh: '1999年12月20日，中国政府对澳门恢复行使主权，澳门特别行政区成立。香港、澳门的回归是“一国两制”的成功实践。', en: 'On 20 December 1999 China resumed sovereignty over Macao and the Macao Special Administrative Region was established. The returns of Hong Kong and Macao put “one country, two systems” into successful practice.' },
      },
      { ev: 'sco' },
      { ev: 'wto' },
    ],
    checks: [
      {
        q: { zh: '香港、澳门顺利回归，是哪一构想的成功实践？', en: 'The returns of Hong Kong and Macao put which idea into practice?' },
        options: [{ zh: '和平共处五项原则', en: 'The Five Principles of Peaceful Coexistence' }, { zh: '“一国两制”', en: '“One country, two systems”' }, { zh: '“求同存异”', en: 'Seeking common ground while setting aside differences' }, { zh: '民族区域自治', en: 'Regional ethnic autonomy' }],
        answer: 1, ev: 'hk_return',
        why: { zh: '邓小平提出的“一国两制”构想首先在香港、澳门问题上得到成功实践。', en: 'Deng Xiaoping’s idea of “one country, two systems” was first put into practice with Hong Kong and Macao.' },
      },
      { order: ['neimenggu', 'cross_strait', 'hk_return', 'macao_return'] },
      { where: 'macao_return' },
      { order: ['third_plenum', 'shenzhen', 'nanxun', 'wto'] },
      { order: ['bandung', 'liangdan', 'un_seat', 'wto'] },
    ],
    keys: [
      { zh: '1992年邓小平南方谈话，中共十四大确立建立社会主义市场经济体制的改革目标；2001年中国加入世界贸易组织。', en: 'After Deng Xiaoping’s Southern Tour of 1992, the 14th Party Congress set the goal of a socialist market economy; China joined the WTO in 2001.' },
      { zh: '邓小平提出“一国两制”构想；1997年7月1日香港回归，1999年12月20日澳门回归。', en: 'Deng Xiaoping proposed “one country, two systems”; Hong Kong returned on 1 July 1997 and Macao on 20 December 1999.' },
      { zh: '1992年海协会与海基会达成体现一个中国原则的“九二共识”；2008年两岸实现全面直接双向“三通”。', en: 'In 1992 the two cross-Strait associations reached the 1992 Consensus on the one-China principle; in 2008 full direct links in mail, trade and transport were achieved.' },
    ],
  },
  {
    id: 'g8b-5', book: 'g8b', unit: 5, minutes: 10,
    title: { zh: '在新形势下坚持和发展中国特色社会主义', en: 'Upholding and developing socialism with Chinese characteristics in new conditions' },
    blurb: { zh: '全面建设小康社会，载人航天与探月工程，北京奥运会与高铁，第一艘航空母舰。', en: 'Building a moderately prosperous society in all respects; human spaceflight and the lunar programme; the Beijing Olympics and high-speed rail; China’s first aircraft carrier.' },
    steps: [
      {
        year: 2002, at: [116.4, 39.9, 40],
        title: { zh: '全面建设小康社会', en: 'A moderately prosperous society in all respects' },
        body: { zh: '2002年11月，中共十六大在北京召开，提出在本世纪头二十年全面建设惠及十几亿人口的更高水平的小康社会。', en: 'The 16th Party Congress, held in Beijing in November 2002, set the goal of building, over the first twenty years of the century, a moderately prosperous society of a higher standard that would benefit the whole population of more than a billion.' },
      },
      { ev: 'shenzhou5' },
      { ev: 'change' },
      {
        ev: 'olympics2008',
        body: { zh: '改革开放以来，人民生活水平显著提高，衣食住行发生巨大变化。2008年北京成功举办第29届奥运会；同年京津城际铁路开通，中国进入高铁时代。', en: 'Since reform and opening-up living standards have risen sharply and food, clothing, housing and travel have changed greatly. Beijing hosted the 2008 Olympics, and the Beijing–Tianjin intercity line brought China into the high-speed rail age that year.' },
      },
      {
        year: 2012, at: [121.61, 38.91, 25],
        title: { zh: '辽宁舰', en: 'The carrier Liaoning' },
        body: { zh: '2012年我国第一艘航空母舰“辽宁舰”正式交付海军，标志着我国国防现代化建设迈上了新的台阶。', en: 'In 2012 China’s first aircraft carrier, the Liaoning, entered service with the navy, a new step in the modernisation of national defence.' },
      },
    ],
    checks: [
      {
        q: { zh: '2003年“神舟五号”发射成功，中国成为世界上第几个独立掌握载人航天技术的国家？', en: 'With Shenzhou 5 in 2003, China became the world’s ___ country to master human spaceflight on its own.' },
        options: [{ zh: '第一个', en: 'The first' }, { zh: '第二个', en: 'The second' }, { zh: '第三个', en: 'The third' }, { zh: '第四个', en: 'The fourth' }],
        answer: 2, ev: 'shenzhou5',
        why: { zh: '继苏联（俄罗斯）、美国之后，中国成为世界上第三个独立掌握载人航天技术的国家，杨利伟成为中国进入太空第一人。', en: 'After the Soviet Union and the United States, China became the third; Yang Liwei was the first Chinese in space.' },
      },
      { order: ['liangdan', 'hybrid_rice', 'shenzhou5', 'olympics2008'] },
      { where: 'shenzhou5' },
    ],
    keys: [
      { zh: '2003年“神舟五号”载人飞船发射成功，杨利伟成为中国进入太空的第一人。', en: 'Shenzhou 5 flew in 2003 and Yang Liwei became the first Chinese in space.' },
      { zh: '2002年中共十六大提出全面建设小康社会的目标；2008年北京举办第29届奥运会；2012年第一艘航空母舰辽宁舰交付海军。', en: 'The 16th Party Congress of 2002 set the goal of a moderately prosperous society in all respects; Beijing hosted the 29th Olympic Games in 2008; China’s first aircraft carrier, the Liaoning, joined the navy in 2012.' },
    ],
  },
  {
    id: 'g8b-6', book: 'g8b', unit: 6, minutes: 10,
    title: { zh: '中国特色社会主义进入新时代', en: 'Socialism with Chinese characteristics enters a new era' },
    blurb: { zh: '中共十八大和十九大，“一带一路”倡议，港珠澳大桥，决胜脱贫攻坚。', en: 'The 18th and 19th Party Congresses, the Belt and Road Initiative, the Hong Kong–Zhuhai–Macao Bridge, and the final push against poverty.' },
    steps: [
      {
        ev: 'cpc18',
        body: { zh: '2012年11月，中共十八大在北京召开，提出确保到2020年全面建成小康社会。此后，习近平提出了实现中华民族伟大复兴的中国梦。', en: 'The 18th Party Congress met in Beijing in November 2012 and set the goal of completing a moderately prosperous society in all respects by 2020. Xi Jinping then put forward the Chinese Dream of the great rejuvenation of the Chinese nation.' },
      },
      {
        ev: 'belt_road',
        body: { zh: '2013年我国提出共建“一带一路”倡议，同沿线国家共商共建共享，积极推动构建人类命运共同体。', en: 'In 2013 China proposed the Belt and Road Initiative, to be planned, built and shared with partner countries, and works to build a community with a shared future for mankind.' },
      },
      {
        ev: 'cpc19',
        body: { zh: '2012年中共十八大以来，中国特色社会主义事业取得历史性成就。2017年中共十九大宣布中国特色社会主义进入新时代，确立了习近平新时代中国特色社会主义思想的指导地位。', en: 'Since the 18th Party Congress of 2012 socialism with Chinese characteristics has made historic achievements. In 2017 the 19th Congress declared that it had entered a new era and made Xi Jinping Thought on Socialism with Chinese Characteristics for a New Era the Party’s guiding thought.' },
      },
      { ev: 'hzmb' },
      {
        year: 2020, at: [106.5, 27.5, 60],
        title: { zh: '决胜脱贫攻坚', en: 'The final push against poverty' },
        body: { zh: '党的十八大以后，脱贫攻坚战在全国打响，干部驻村帮扶，实施精准扶贫。到2020年底，现行标准下的农村贫困人口全部脱贫，贫困县全部摘帽。', en: 'After the 18th Party Congress a nationwide campaign against poverty began: officials were sent to live in villages and help was aimed household by household. By the end of 2020 every rural resident below the current poverty line had been lifted out of it and every poor county had shed the label.' },
      },
    ],
    checks: [
      {
        q: { zh: '2017年中共十九大作出的重大判断是？', en: 'What major judgement did the 19th Party Congress make in 2017?' },
        options: [{ zh: '中国特色社会主义进入新时代', en: 'Socialism with Chinese characteristics has entered a new era' }, { zh: '建立社会主义市场经济体制', en: 'A socialist market economy is to be built' }, { zh: '把工作中心转移到经济建设上来', en: 'The focus of work shifts to economic construction' }, { zh: '社会主义基本制度初步建立', en: 'The basic socialist system has been set up' }],
        answer: 0, ev: 'cpc19',
        why: { zh: '十九大宣布中国特色社会主义进入新时代；建立社会主义市场经济体制是1992年十四大的目标，工作中心转移是1978年十一届三中全会的决策，社会主义基本制度在1956年初步建立。', en: 'The 19th Congress declared a new era. A socialist market economy was the goal of the 14th Congress in 1992, the shift to economic construction was decided in 1978, and the basic socialist system was set up in 1956.' },
      },
      {
        q: { zh: '2013年我国提出共建“一带一路”，其中“一带”“一路”指的是？', en: 'In 2013 China proposed the Belt and Road. What are the “belt” and the “road”?' },
        options: [{ zh: '长江经济带和京津冀协同发展', en: 'The Yangtze River Economic Belt and Beijing–Tianjin–Hebei integration' }, { zh: '西部大开发和振兴东北地区等老工业基地', en: 'Developing the west and reviving the old industrial bases of the north-east' }, { zh: '丝绸之路经济带和21世纪海上丝绸之路', en: 'The Silk Road Economic Belt and the 21st-Century Maritime Silk Road' }, { zh: '粤港澳大湾区和海南自由贸易港', en: 'The Greater Bay Area and the Hainan free trade port' }],
        answer: 2, ev: 'belt_road',
        why: { zh: '“一带一路”是丝绸之路经济带和21世纪海上丝绸之路的简称，借用古代丝绸之路的历史符号，同沿线国家共商共建共享。', en: 'The Belt and Road is short for the Silk Road Economic Belt and the 21st-Century Maritime Silk Road. It borrows the name of the ancient Silk Road, and its projects are planned, built and shared with partner countries.' },
      },
      { where: 'belt_road', why: { zh: '西安古称长安，是古代陆上丝绸之路的起点。', en: 'Xi’an, the ancient Chang’an, was where the overland Silk Road began.' } },
    ],
    keys: [
      { zh: '2012年中共十八大以来，党和国家事业取得历史性成就；2017年中共十九大宣布中国特色社会主义进入新时代。', en: 'Since the 18th Party Congress of 2012 the Party and the country have made historic achievements; in 2017 the 19th Congress declared that socialism with Chinese characteristics had entered a new era.' },
      { zh: '2013年我国提出共建“一带一路”倡议；到2020年底，现行标准下的农村贫困人口全部脱贫。', en: 'China proposed the Belt and Road Initiative in 2013; by the end of 2020 every rural resident below the current poverty line had been lifted out of poverty.' },
    ],
  },
  {
    id: 'g8b-7', book: 'g8b', unit: 7, minutes: 8,
    title: { zh: '全面建设社会主义现代化国家', en: 'Building a modern socialist country in all respects' },
    blurb: { zh: '脱贫攻坚战全面胜利，全面建成小康社会，中国空间站，中共二十大与中国式现代化。', en: 'Victory over absolute poverty, a moderately prosperous society achieved, the Chinese space station, and the 20th Party Congress and Chinese modernisation.' },
    steps: [
      { ev: 'ep-poverty' },
      {
        year: 2021, at: [116.39, 39.9, 25],
        title: { zh: '第一个百年奋斗目标', en: 'The first centenary goal' },
        body: { zh: '2021年7月1日，在庆祝中国共产党成立100周年大会上，我国宣告在中华大地上全面建成了小康社会，实现了第一个百年奋斗目标。', en: 'On 1 July 2021, at the gathering for the Party’s hundredth anniversary, China declared that a moderately prosperous society had been built in all respects – the first of its two centenary goals.' },
      },
      { ev: 'css' },
      {
        ev: 'cpc20',
        body: { zh: '2022年10月，中共二十大在北京召开，提出团结带领全国各族人民全面建成社会主义现代化强国、实现第二个百年奋斗目标，以中国式现代化全面推进中华民族伟大复兴。', en: 'The 20th Party Congress, held in Beijing in October 2022, set the task of leading the people of all ethnic groups to build a great modern socialist country – the second centenary goal – and of advancing national rejuvenation through Chinese modernisation.' },
      },
    ],
    checks: [
      {
        q: { zh: '2021年我国宣告实现的第一个百年奋斗目标是？', en: 'Which first centenary goal did China declare achieved in 2021?' },
        options: [{ zh: '基本实现社会主义现代化', en: 'Basic socialist modernisation' }, { zh: '全面建成小康社会', en: 'A moderately prosperous society in all respects' }, { zh: '把我国建成社会主义现代化强国', en: 'Building China into a great modern socialist country' }, { zh: '初步建立社会主义基本制度', en: 'The basic socialist system set up' }],
        answer: 1, ev: 'ep-poverty',
        why: { zh: '第一个百年奋斗目标是在中国共产党成立一百年时全面建成小康社会；第二个百年奋斗目标是在新中国成立一百年时建成社会主义现代化强国。', en: 'The first goal, for the Party’s centenary, was a moderately prosperous society in all respects; the second, for the centenary of the People’s Republic, is a great modern socialist country.' },
      },
      {
        q: { zh: '中共二十大提出，以什么全面推进中华民族伟大复兴？', en: 'According to the 20th Party Congress, through what is national rejuvenation to be advanced?' },
        options: [{ zh: '家庭联产承包责任制', en: 'The household responsibility system' }, { zh: '“一国两制”', en: '“One country, two systems”' }, { zh: '计划经济体制', en: 'A planned economy' }, { zh: '中国式现代化', en: 'Chinese modernisation' }],
        answer: 3, ev: 'cpc20',
        why: { zh: '二十大提出以中国式现代化全面推进中华民族伟大复兴；家庭联产承包责任制是农村改革的内容，“一国两制”是解决台湾、香港、澳门问题的构想。', en: 'The 20th Congress named Chinese modernisation as the way. The household responsibility system belongs to rural reform, and “one country, two systems” to the questions of Taiwan, Hong Kong and Macao.' },
      },
      { order: ['founding', 'third_plenum', 'belt_road', 'ep-poverty'] },
    ],
    keys: [
      { zh: '2021年我国宣告脱贫攻坚战取得全面胜利、全面建成小康社会，实现了第一个百年奋斗目标。', en: 'In 2021 China declared victory over absolute poverty and a moderately prosperous society achieved – its first centenary goal.' },
      { zh: '2022年中共二十大提出以中国式现代化全面推进中华民族伟大复兴，向第二个百年奋斗目标进军。', en: 'In 2022 the 20th Party Congress set out to advance national rejuvenation through Chinese modernisation, towards the second centenary goal.' },
    ],
  },
];
