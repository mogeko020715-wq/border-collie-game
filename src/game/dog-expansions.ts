import { IS_DEMO } from './edition'
import { ADULT_LIFE_CORE_EVENTS } from './dog-adult-life'
import type { GameState, StoryEvent } from './dog-story'

export const RANDOM_EVENTS: StoryEvent[] = [
  {
    id: 'morning-call', age: 2, kicker: '清晨随机事件', icon: 'sun', collectionTitle: '小狗叫早服务', pool: 'random', season: '全年', weight: 4, tags: ['幼年', '家人', '习惯'],
    title: (game) => game.home === 'country' ? '和公鸡一起，练习叫早' : '第一缕阳光，叫早服务开始',
    paragraphs: (game) => [
      game.home === 'country'
        ? '天刚亮，院子里的公鸡拉开嗓门。你竖起耳朵听了一遍，觉得这项叫早工作，小狗也完全能够胜任。'
        : '阳光从窗帘缝隙里挤进来，正好落在你的鼻尖上。你醒了。全家怎么还能睡？',
      '主人还在被窝里一动不动。你扒着床边，尾巴越摇越快，已经准备好了全套叫早服务。',
    ],
    choices: (game) => [
      {
        id: 'paw', label: '扒拉主人起床', hint: '太阳都出来了，怎么还睡呀', icon: 'paw',
        effect: { mood: 7, bond: 6, mischief: 3 },
        result: '你用两只前爪有节奏地扒着床沿，再把凉鼻子贴过去。主人眼睛还没睁开，手先从被窝里伸出来，在你的脑门上摸了两把，又慢慢缩回去。你只好退后两步，把空饭盆叼到床边，放下，再扒一次。',
      },
      {
        id: 'sing', label: game.home === 'country' ? '跟着公鸡打鸣' : '来一段清晨呜咽', hint: '光扒拉还不够，得配上声音', icon: 'sound',
        effect: { mood: 9, social: 4, courage: 3 },
        result: game.home === 'country'
          ? '公鸡“喔喔喔”，你“嗷呜呜”，一鸡一狗唱得十分投入。主人被逗醒，公鸡倒是很满意这位新学生。'
          : '你从细细的呜咽唱到抑扬顿挫的嗷呜。主人被吵醒，笑着把你捞进了被窝。',
      },
    ],
  },
  {
    id: 'name-response', age: 3, kicker: '随机成长课', icon: 'ear', collectionTitle: '记住自己的名字', pool: 'random', season: '全年', weight: 5, tags: ['幼年', '训练', '名字'],
    title: (game) => `“${game.name}”，是在叫我吗？`,
    paragraphs: (game) => [
      `最近，主人总是重复“${game.name}”这个声音。开饭前会叫，拿出牵引绳时会叫，想抱抱你时也会叫。`,
      '今天，熟悉的声音又从身后传来。你停下脚步，耳朵先转了过去，脑袋里那根名为“名字”的小线终于接上了。',
    ],
    choices: () => [
      {
        id: 'respond', label: '立刻跑过去', hint: '叫我名字，就是有好事发生', icon: 'heart',
        effect: { bond: 9, social: 5, mood: 5 },
        result: '你哒哒哒地跑进主人怀里。主人反而愣了一下，才又喊了一遍你的名字。你又回应了一遍。主人把手里的事放下，蹲下来陪你练了好几回，后来每次你都比上一次跑得快。',
      },
      {
        id: 'tilt', label: '先歪头回应', hint: '我听见了，让我想想是什么事', icon: 'ear',
        effect: { wit: 8, bond: 6, mood: 4 },
        result: '你先向左歪头，再向右歪头，最后轻轻“呜”了一声。主人笑得蹲下来，你这才慢悠悠走过去领取摸摸。',
      },
    ],
  },
  {
    id: 'potty-training', age: 4, kicker: '随机成长课', icon: 'home', pool: 'random', season: '全年', weight: 4, tags: ['幼年', '训练', '生活习惯'],
    title: () => '小狗也要学会讲卫生',
    paragraphs: (game) => [
      game.home === 'city'
        ? '主人在固定位置铺好尿垫，每次饭后都耐心地带你过去。你围着尿垫闻了又闻，觉得这块地方似乎藏着什么任务。'
        : '主人在院角准备了固定的排泄点，每次饭后都带你走过去。泥土和干草的味道很熟悉，你隐约记住了这条路线。',
      '这一次，你感到便意来袭。远处还有玩具在召唤，但聪明的小狗开始思考：要不要试着去那个固定地点？',
    ],
    choices: () => [
      {
        id: 'spot', label: '主动去固定地点', hint: '这节课，我好像已经听懂了', icon: 'check',
        effect: { wit: 9, bond: 8, mischief: -4 },
        result: '你准确走到老位置，完成后还端坐在旁边等夸奖。主人夸张地为你鼓掌，你虽然不太明白，但知道自己做了一件大事。',
      },
      {
        id: 'call', label: '叫主人来带路', hint: '会求助也是很棒的本领', icon: 'sound',
        effect: { bond: 9, social: 5, wit: 4 },
        result: '你轻轻叫了两声，主动领着主人往固定地点走。全程没有出差错，主人连说了三遍“好狗狗”，你每一遍都认真听了。',
      },
    ],
  },
  {
    id: 'meat-dry-tricks', age: 4, kicker: '随机成长课', icon: 'gift', pool: 'random', season: '全年', weight: 5, tags: ['幼年', '训练', '肉干'],
    title: () => '肉干在前，握手和坐下',
    paragraphs: () => [
      '主人从袋子里拿出一块香喷喷的肉干，没有立刻给你，而是说了两个你最近常听的词：“坐下”“握手”。',
      '你的眼睛跟着肉干从左移到右，尾巴把地板扫得啪啪响。为了好吃的，聪明脑袋开始高速运转。',
    ],
    choices: () => [
      {
        id: 'shake', label: '伸出爪子握手', hint: '一只手换一块肉干，很公平', icon: 'paw',
        effect: { wit: 8, bond: 7, mood: 6 },
        result: '你坐好以后，郑重地把爪子放进主人掌心。肉干顺利到手，你吃完还主动伸出另一只，表示可以再来一单。',
      },
      {
        id: 'sit', label: '稳稳坐下等待', hint: '先把动作做标准，绝不抢跑', icon: 'star',
        effect: { wit: 7, bond: 8, mischief: -3 },
        result: '你屁股贴地，目光坚定，坐得像一座小狗雕像。主人立刻奉上肉干，还附赠了三次摸头。',
      },
    ],
  },
  {
    id: 'teething-keepsake', age: 5, kicker: '随机珍贵回忆', icon: 'bone', pool: 'random', season: '全年', weight: 5, tags: ['换牙', '磨牙棒', '回忆物'],
    title: () => '从啃家具，到一颗小乳牙',
    paragraphs: () => [
      '刚开始换牙时，你把桌腿当成了磨牙工具，被主人认真制止。没过多久，家里就出现了各种形状的磨牙棒，家具终于逃过一劫。',
      '今天，你正抱着磨牙棒啃得起劲，忽然在地毯上发现一颗小小的、白白的牙齿。你闻了闻：是自己的味道。主人也凑过来，像发现了什么宝贝。',
    ],
    choices: () => [
      {
        id: 'show', label: '叼去给主人看', hint: '这是我长大的证据', icon: 'gift',
        effect: { bond: 10, mood: 7, wit: 4 }, keepsake: '一颗小小的乳牙',
        result: '你把小乳牙轻轻放在主人掌心。主人惊喜地擦干净，装进小盒子，写上日期。你不懂盒子是干什么的，但主人这么开心，你也跟着摇尾巴。',
      },
      {
        id: 'chew', label: '继续认真磨牙', hint: '磨牙棒可比家具香多了', icon: 'bone',
        effect: { wit: 7, bond: 8, mischief: -5 }, keepsake: '一颗小小的乳牙',
        result: '你抱着磨牙棒继续忙碌，主人则小心翼翼地收起那颗乳牙。后来那颗牙一直住在小盒子里。每次主人打开，都要把你叫过来一起看一眼。',
      },
    ],
  },
  {
    id: 'sibling-meal', age: 6, kicker: '多狗家庭限定', icon: 'bone', pool: 'random', season: '全年', weight: 4, tags: ['多狗家庭', '吃饭', '狗伙伴'], condition: { hasDogCompanion: true },
    title: () => '本来不饿，直到他们开饭',
    paragraphs: (game) => [
      `今天你对饭碗兴趣缺缺，闻了两下就走到一旁。可${game.litterTogether ? '同窝伙伴们' : '家里的其他狗狗'}一开动，咔嚓咔嚓的吃饭声立刻让你的耳朵竖了起来。`,
      '你迅速回到自己的饭盆前，用身体圈住碗沿。倒也不是真的想护食，只是突然觉得：这一盆看起来好像特别香。',
    ],
    choices: () => [
      {
        id: 'eat', label: '大口把饭吃完', hint: '自己的饭，当然要自己守住', icon: 'bone',
        effect: { health: 8, mood: 7, mischief: 3 },
        result: '你低头大口开吃，很快把饭盆舔得发亮。狗伙伴路过时，你只是抬头看看，没有凶它们，然后继续认真吃饭。',
      },
      {
        id: 'share', label: '允许他们闻一闻', hint: '饭盆要保卫，朋友也不能凶', icon: 'heart',
        effect: { social: 9, bond: 5, health: 6, mood: 4 },
        result: '你让好奇的狗伙伴闻了闻碗边，却没有让出肉块。等大家重新各吃各的，你也安心地把饭吃完，谁都没有受伤。',
      },
    ],
  },
  {
    id: 'rain-puppy', age: 7, kicker: '夏季雨季随机事件', icon: 'cloud', pool: 'random', season: '夏季', weight: 5, tags: ['幼年', '雨季', '踩水坑'],
    title: () => '水坑越大，快乐越大',
    paragraphs: () => [
      '夏天的雨刚停，路面亮起一个个小水坑。你还小，完全不理解绕路的意义，只看见每个水坑里都装着一片可以踩碎的天空。',
      '主人妈妈没有催你，也没有因为湿爪子生气，只是握紧牵引绳，笑着说：“那就玩一会儿吧。”',
    ],
    choices: () => [
      {
        id: 'splash', label: '瞄准最大的水坑', hint: '不踩水坑的童年是不完整的', icon: 'water',
        effect: { mood: 12, courage: 5, mischief: 5 },
        result: '你助跑两步，四只爪子一起落进水坑，溅了自己和主人一身。主人妈妈笑得比你还开心，陪你把剩下的水坑也踩了个遍。',
      },
      {
        id: 'invite', label: '邀请主人一起踩', hint: '快乐要和家长分享', icon: 'heart',
        effect: { mood: 10, bond: 10, social: 4 },
        result: '你先踩一下，再回头朝主人摇摇尾巴。主人妈妈配合地踩进旁边的小水坑，你兴奋得原地转了两圈。今天谁都没有扫兴。',
      },
    ],
  },
  {
    id: 'bath-puppy', age: 6, kicker: '幼年洗澡记', icon: 'water', collectionTitle: '幼年第一次洗澡', pool: 'random', season: '全年', weight: 4, tags: ['幼年', '洗澡', '吹风机'],
    title: (game) => ({ city: '宠物店里的泡泡浴', country: '院子里的木桶浴', grassland: '草原上的难得洗澡日' })[game.home],
    paragraphs: (game) => [
      {
        city: '第一次洗澡是在外面的宠物店。浴缸、泡泡和陌生水流让你有点紧张，美容师的动作却很轻。',
        country: '主人在院子里支起大木桶，温水刚好没过爪子。你站在桶里，身上全是泡泡，像一只突然发胖的小狗。',
        grassland: '草原用水珍贵，你平时很少洗澡。今天主人准备了温水快速擦洗，旁边的羊探过头，好奇地围观这件稀罕事。',
      }[game.home],
      '好不容易冲干净，吹风机又轰隆隆地响了起来。你盯着那股看不见的风，决定用自己的方式反抗。',
    ],
    choices: () => [
      {
        id: 'bite', label: '对着风咬', hint: '只要我咬住，风就吹不到我', icon: 'wind',
        effect: { mood: 7, mischief: 7, courage: 4 },
        result: '你一口接一口地咬住热风，腮帮子被吹得圆鼓鼓。主人关掉吹风机笑了好一会儿，最后改用毛巾慢慢擦干。',
      },
      {
        id: 'endure', label: '躲进毛巾里', hint: '看不见风，就不算被风吹', icon: 'cloud',
        effect: { bond: 8, mood: 4, courage: -2 },
        result: '你把脑袋埋进毛巾，只留下一个湿漉漉的屁股在外面。主人关掉强风，用最低档慢慢吹，你终于勉强同意。',
      },
    ],
  },
  {
    id: 'autumn-seeds', age: 9, kicker: '秋季随机事件', icon: 'leaf', pool: 'random', season: '秋季', weight: 5, tags: ['秋天', '散步', '草籽'],
    title: () => '带回家一身秋天的草籽',
    paragraphs: () => [
      '秋天的草地金黄又松软。你追着一片落叶钻进草丛，再出来时，白围脖和尾巴上沾满了一颗颗小草籽。',
      '回到家，主人把你抱到软垫上，拿来小梳子和毛巾。看来接下来的半小时，要用来一颗颗摘除你带回来的“秋天纪念”。',
    ],
    choices: () => [
      {
        id: 'still', label: '乖乖坐着配合', hint: '挑完草籽就有摸摸和肉干', icon: 'heart',
        effect: { bond: 10, mood: 5, mischief: -3 },
        result: '你安静坐着，偶尔被梳到痒痒处才抖抖耳朵。主人耐心挑下最后一颗草籽，把你抱进怀里，夸你是全世界最配合的小狗。',
      },
      {
        id: 'shake', label: '先用力抖一抖', hint: '小狗有自己的清理办法', icon: 'wind',
        effect: { mood: 9, mischief: 7, bond: 3 },
        result: '你甩得草籽四处飞，主人刚摘好的那一堆也差点回到你身上。最后你们一个摘、一个偷玩，把清理工作变成了游戏。',
      },
    ],
  },
]

function earlierChoiceFor(game: GameState, eventId: string) {
  return game.history.find((entry) => entry.eventId === eventId)?.choice
}

function rainAdultOpening(game: GameState) {
  if (IS_DEMO) return '又一场夏雨停了。你出了门，路过那些曾经无比吸引你的水坑，却主动收住脚，从旁边干燥的路面绕了过去。'
  const earlierChoice = earlierChoiceFor(game, 'rain-puppy')
  if (earlierChoice === '瞄准最大的水坑') return '又一场夏雨停了。你路过水坑，爪子还记得小时候四只一起踩下去的那一声。现在你只闻了闻，转身从旁边的干路绕了过去。'
  if (earlierChoice === '邀请主人一起踩') return '又一场夏雨停了。你想起小时候踩一下水，还要回头邀主人一起。今天你选了旁边的干路，走了两步，又回头等主人一起绕过去。'
  return '一场夏雨停了。你出了门，面前的水坑把天空装得满满的。你收住脚，从旁边干燥的路面绕了过去。'
}

function bathAdultSecondParagraph(game: GameState) {
  if (IS_DEMO) return '洗到一半，你发现了旁边那块大毛巾和不远处安静的吹风机。你认得这块毛巾，也认得那个声音。接下来怎么办，你已经有主意了。'
  const earlierChoice = earlierChoiceFor(game, 'bath-puppy')
  if (earlierChoice === '对着风咬') return '旁边的大毛巾和吹风机都还是老样子。你认得小时候咬过的那个风口，也认得毛巾接住你的触感。接下来怎么办，你已经有主意了。'
  if (earlierChoice === '躲进毛巾里') return '小时候你曾把脑袋埋进毛巾，只留下一个湿漉漉的屁股。今天的大毛巾摊在旁边，吹风机还没有响。接下来怎么办，你已经有主意了。'
  return '洗到一半，你发现了旁边那块大毛巾和不远处安静的吹风机。毛巾有晒过的味道，风口还凉着。接下来怎么办，你自己拿主意。'
}

function bathAdultTowelResult(game: GameState) {
  if (IS_DEMO || earlierChoiceFor(game, 'bath-puppy') === '对着风咬') return '你把自己裹成一只巨大的小狗卷饼，只露出鼻尖。主人这次没再拿吹风机追你，先把毛巾两个角掖好，再从背到尾巴一点点按干。你本来还准备反抗，后来舒服得差点睡着。'
  return '你把自己裹成一只巨大的小狗卷饼，只露出鼻尖。主人放下吹风机，先把毛巾两个角掖好，再从背到尾巴一点点按干。你本来还绷着耳朵，后来舒服得差点睡着。'
}

function bathAdultWindResult(game: GameState) {
  if (IS_DEMO || earlierChoiceFor(game, 'bath-puppy') === '对着风咬') return '吹风机刚响，你就熟练地对着风口咬了一口。主人这次没有把风口对着你追，先关小了一档，另一只手也撑好了毛巾。你再扑过去时，吹风机已经停了。主人用毛巾接住你，慢慢按干，你还在毛巾里找刚才那口风。'
  return '吹风机刚响，你就试探着对风口咬了一口。主人先把风关小一档，另一只手撑好毛巾。你还想凑近闻闻，吹风机已经停了。主人用毛巾接住你，慢慢按干，你还在毛巾里找刚才那口风。'
}

export const ADULT_EVENTS: StoryEvent[] = [
  {
    id: 'rain-adult', age: 16, kicker: '成年后的雨季', icon: 'cloud', pool: 'core', season: '夏季', tags: ['成年', '雨季', '成长变化'],
    title: () => '长大后的我，会绕开水坑了',
    paragraphs: (game) => [
      rainAdultOpening(game),
      '走完这一段，你忽然停下，回头看主人，尾巴轻轻一摇：看见没，我绕过来了。',
    ],
    choices: () => [
      {
        id: 'proud', label: '得意地等夸奖', hint: '成熟小狗需要及时肯定', icon: 'sparkles',
        effect: { mood: 10, bond: 8, wit: 4 },
        result: '你尾巴轻摇，昂着头接受表扬。主人笑着夸你懂事。你刚蹭了两下裤腿，眼睛却又瞟向旁边的小水坑——看看，就只是看看。',
      },
      {
        id: 'lead', label: '带主人走干路', hint: '跟着我，保证爪子不湿', icon: 'paw',
        effect: { wit: 9, bond: 9, social: 3 },
        result: '你认真挑选每一处干燥落脚点，还回头看看主人有没有跟上。主人跟在后面，鞋一点没湿。你检查完最后一处干路，才放心去吃肉干。',
      },
    ],
  },
  {
    id: 'bath-adult', age: 18, kicker: '成年后的洗澡记', icon: 'water', pool: 'core', season: '全年', tags: ['成年', '洗澡', '吹风机'],
    title: () => '越大只，越有自己的洗澡主意',
    paragraphs: (game) => [
      {
        city: '长大后的你越来越不配合宠物店，主人干脆把洗澡改回家里的浴缸。地方熟悉了，你的表情却更加视死如归。',
        country: '长大后的你不再愿意去陌生地方洗澡，主人便在院子里摆好熟悉的木桶。你绕桶三圈，试图证明自己其实一点也不脏。',
        grassland: '长大后的洗澡依旧难得。主人在羊群旁备好温水，准备快速解决，你却学着羊的样子站定，假装自己也只是来围观。',
      }[game.home],
      bathAdultSecondParagraph(game),
    ],
    choices: (game) => [
      {
        id: 'towel', label: '主动躲进大毛巾', hint: '只要不出来，就不用吹干', icon: 'cloud',
        effect: { bond: 8, mood: 7, mischief: 3 },
        result: bathAdultTowelResult,
      },
      {
        id: 'wind',
        label: !IS_DEMO && earlierChoiceFor(game, 'bath-puppy') !== '对着风咬' ? '试着咬住吹风机' : '再咬一次吹风机',
        hint: !IS_DEMO && earlierChoiceFor(game, 'bath-puppy') !== '对着风咬' ? '这阵风到底能不能咬住' : '有些童年传统必须保留',
        icon: 'wind',
        effect: { mood: 11, mischief: 7, courage: 3 },
        result: bathAdultWindResult,
      },
    ],
  },
  ...ADULT_LIFE_CORE_EVENTS,
]
