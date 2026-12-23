import type { GameState, StoryEvent } from './dog-story'

function birthdayBoxContents(game: GameState) {
  const items: string[] = []
  if (game.keepsakes.includes('一颗小小的乳牙')) items.push('一颗小小的乳牙')
  if (game.keepsakes.includes('一小袋春天的绒毛')) items.push('一小袋春天的绒毛')
  if (game.keepsakes.includes('一撮初春的羊毛')) items.push('一撮初春的羊毛')
  if (items.length === 0) return '里面没有特意留下的旧物，只有几张照片和一张旧肉干包装纸，也都沾着熟悉的味道'
  return `里面有${items.join('、')}，还有一张你小时候的照片`
}

function birthdayMemory(game: GameState) {
  if (game.home === 'city') return '第一次听见车笛时一起嗷呜'
  if (game.home === 'country') return '第一次在村口遇见大鹅'
  return '第一次在草坡上追着风跑'
}

export const DRAFTED_ADULT_EVENTS: StoryEvent[] = [
  {
    id: 'adult-recall-test', age: 15, kicker: '青春期的答案', icon: 'heart', pool: 'core', season: '全年', tags: ['成年', '召回', '成长呼应'], softLinks: ['teenage-selective-hearing'],
    title: () => '蝴蝶还在，我回来了',
    paragraphs: () => [
      '散步到草坡，一只蝴蝶从你眼前飘过，和小时候那只一模一样。你的爪子顿了一下。远处，主人叫你的名字：“过来。”',
      '风把这两个字吹过来，也把蝴蝶吹远了一点。你看了看蝴蝶，又看了看主人。',
    ],
    choices: () => [
      {
        id: 'return', label: '立刻回头', hint: '这一声，我一次都不想错过', icon: 'heart', effect: { bond: 10, wit: 5 },
        result: '你只花了一秒，就转身冲向主人，快得带起一阵草。主人接住你，声音都高了：好狗！好狗！你把脑袋埋在主人怀里想，蝴蝶以后还会有很多，而主人的这声“过来”，你一次都不想错过。',
      },
      {
        id: 'watch', label: '看一眼再回', hint: '看完这一眼，就回家', icon: 'eye', effect: { mood: 7, bond: 7 },
        result: '你目送蝴蝶飞上草坡，这才转身回去。主人没有催，只在原地等你。你一头扎进那个熟悉的怀抱，听见主人笑：看完了？看完了我们就回家。你咬着奖励的肉干，觉得这两样，今天都有了。',
      },
    ],
  },
  {
    id: 'adult-official-herding', age: 16, kicker: '第一次正式上岗', icon: 'paw', pool: 'core', season: '全年', tags: ['成年', '草原', '正式工作'], condition: { homes: ['grassland'] }, softLinks: ['first-sheep-eye', 'sheepdog-mentor'],
    title: () => '今天，我有了自己的羊',
    paragraphs: () => [
      '天刚亮，牧场的风还是凉的。主人给你挂上工作用的项圈，老牧羊犬站在不远处看你。你还记得第一次见羊时，自己伏在草里，心跳得比风还响。',
      '今天主人没有把你拦在身后，而是往前一指：“去。”你愣了半秒，撒开腿跑进草场。',
    ],
    choices: () => [
      {
        id: 'work', label: '稳稳收羊', hint: '绕大圈，不急不近', icon: 'check', effect: { wit: 9, bond: 7, social: 4 },
        result: '你绕大圈，不急不近，把散开的羊一只只拢回来。主人每一声口令，你都在风里听得清清楚楚。最后一只羊进圈，你跑回主人面前，被一把抱住。老牧羊犬走过来，和你碰了碰鼻子：这次不是盖章，是交接。',
      },
      {
        id: 'run', label: '先跑个痛快再干活', hint: '班要上，风也要兜', icon: 'wind', effect: { courage: 7, mood: 8, wit: 4 },
        result: '你先绕着草场飞了一大圈，风从白围脖里穿过去，爽得你嗷呜了一声。然后你想起正事，掉头把羊拢了回来，一只没少。主人叉腰笑你：班也上了，风也兜了，你是一点不亏。',
      },
    ],
  },
  {
    id: 'adult-calm-thunder', age: 20, kicker: '又一年雷雨', icon: 'cloud', pool: 'core', season: '夏季', tags: ['成年', '雷雨', '成长呼应'], softLinks: ['thunder-night', 'fireworks-spring-festival'],
    title: () => '雷还很大，我不怕了',
    paragraphs: () => [
      '又是夏天，又是那种闷闷的、湿湿的风。云后面有东西在滚，你很早就听见了。小时候这种晚上，你总要贴着主人，数着摸摸睡觉。',
      '“轰隆！”第一声雷下来，你抖了一下耳朵，没有跑。你回头找主人，发现主人正看着你，手已经伸过来了。',
    ],
    choices: () => [
      {
        id: 'comfort', label: '把下巴搁上去', hint: '这次换我陪你', icon: 'heart', effect: { bond: 9, mood: 6 },
        result: '你走过去，把下巴搁在主人膝盖上，稳稳地趴着。雷一声接一声，主人的手一下接一下。这一次不是你数摸摸，是你陪主人把雷声听完。主人低头说：我们小狗，真的长大了。',
      },
      {
        id: 'home', label: '带主人回屋', hint: '雨随便下，家里我来守', icon: 'home', effect: { wit: 7, courage: 5, bond: 3 },
        result: '你先汪了一声，提醒主人关窗，又咬着主人的裤脚往屋里带。窗帘拉好，音乐打开，你巡视一圈，最后趴在主人脚边。主人笑着说：行，今晚听你的。你闭上眼睛：雨随便下，家里我来守。',
      },
    ],
  },
  {
    id: 'adult-two-years', age: 24, kicker: '两岁生日', icon: 'birthday', pool: 'core', season: '全年', tags: ['成年', '两岁', '终章', '回忆物'], softLinks: ['teething-keepsake', 'spring-shed', 'lamb-spring'],
    title: () => '两岁的我，把旧故事闻了一遍',
    paragraphs: (game) => [
      `今天是你两岁的生日。主人翻出了一个小盒子：${birthdayBoxContents(game)}。你凑过去闻，旧太阳味、旧肉干味，全还在。`,
      '你把下巴搁在盒子旁边，主人把照片里的你和现在的你比了又比。窗外的风一吹，你忽然很想去跑一圈，再回来吃晚饭。',
    ],
    choices: () => [
      {
        id: 'photos', label: '先陪主人看旧照片', hint: '以后的故事，也都要有主人', icon: 'heart', effect: { bond: 10, mood: 6 },
        result: (game) => `你趴在主人身边，听主人把每张照片讲了一遍：第一次打针、${birthdayMemory(game)}。你时不时汪一声，表示自己也在场。讲完主人抱住你：两岁快乐，我的小狗。你把脑袋往主人怀里又塞了塞：以后的故事，也都要有主人。`,
      },
      {
        id: 'run', label: '跑完再回来吃蛋糕', hint: '跑得动远方，也找得到家', icon: 'wind', effect: { mood: 9, courage: 5, bond: 3 },
        result: '你冲出门，迎着风跑了一大圈，白围脖在夕阳里一跳一跳。跑累了，你自己掉头回家——蛋糕、肉干和主人，都在灯下等你。你咬着生日肉干想：两岁真好，跑得动远方，也找得到家。',
      },
    ],
  },
]
