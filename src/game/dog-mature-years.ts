import type { StoryEvent } from './dog-story'

export const MATURE_CORE_EVENTS: StoryEvent[] = [
  {
    id: 'adult-daily-rhythm', age: 26, kicker: '两岁后的日常', icon: 'sun', pool: 'core', season: '全年', tags: ['成年', '日常', '习惯'], softLinks: ['leash-adult'],
    title: () => '不用看钟，我也知道什么时候了',
    paragraphs: () => [
      '阳光刚挪到客厅第二块地砖，你就醒了。主人的水杯还在桌上，牵引绳挂在老位置，厨房里的碗也开始响了。你没有等谁叫，先把前爪伸了个长长的懒腰。',
      '现在的你已经认得一天的顺序：早上的风，下午的软垫，晚上的脚步。主人还在找钥匙，你已经叼着牵引绳坐在门口。',
    ],
    choices: () => [
      {
        id: 'leash', label: '叼绳子去等', hint: '钥匙可以慢慢找，散步不能迟到', icon: 'link', effect: { bond: 8, wit: 6 },
        result: '你把牵引绳放在主人脚边，又坐回门垫上。主人终于找到钥匙，顺手把水碗添满。门打开时，你先回头看了一眼，等那只熟悉的手跟上来。',
      },
      {
        id: 'water', label: '先把水碗推过去', hint: '出门以前，主人也该喝一口', icon: 'water', effect: { bond: 9, mood: 6 },
        result: '你用鼻子碰了碰水碗，又看看主人手里的杯子。主人停下来喝了几口水，你也低头喝了几口。两个人都准备好以后，牵引绳才轻轻扣好。',
      },
    ],
  },
  {
    id: 'adult-independent-day', age: 30, kicker: '独立生活课', icon: 'moon', pool: 'core', season: '全年', weight: 4, tags: ['成年', '独立', '独处'], softLinks: ['alone-but-loved', 'light-spot'],
    title: () => '主人忙的时候，我也有自己的安排',
    paragraphs: () => [
      '主人今天要忙到很晚，玩具、水和软垫都已经放好。门关上以后，屋里没有脚步声，你竖起耳朵听了一会儿，又低头闻了闻自己的漏食球。',
      '小时候，这样的日子总是很长。现在你知道窗帘会慢慢变亮，软垫会一直暖，主人也会按熟悉的钥匙声回来。你决定先给自己排一份工作表。',
    ],
    choices: () => [
      {
        id: 'toys', label: '整理玩具再休息', hint: '球在左边，鸭子在右边', icon: 'gift', effect: { wit: 8, mood: 6 },
        result: '你把球推到左边，把小黄鸭摆到右边，又在中间给自己留了一个位置。做完这些，你抱着漏食球睡着了。主人回来时，你先伸了个懒腰，才跑去门口。',
      },
      {
        id: 'rest', label: '晒着太阳睡觉', hint: '今天的任务，就是好好休息', icon: 'sun', effect: { health: 7, mood: 7 },
        result: '你跟着阳光挪了两次位置，最后睡在窗帘边。主人开门时，你没有慌张，只抖了抖耳朵，再慢悠悠走过去迎接。',
      },
    ],
  },
  {
    id: 'adult-region-duty', age: 36, kicker: '三岁责任章', icon: 'award', pool: 'core', season: '全年', tags: ['成年', '地区', '责任'], softLinks: ['guard-gate', 'adult-official-herding', 'leash-adult'],
    title: (game) => ({ city: '这条路，我会带主人走了', country: '这扇门，交给我看着', grassland: '今天，我也能带队了' })[game.home],
    paragraphs: (game) => [
      {
        city: '街角的桂花又开了，电梯、梧桐树和便利店的灯牌，你都已经认识。主人在门口换鞋，你先走到电梯边，又回头等那个熟悉的身影。',
        country: '院门外有风吹过来，卖豆腐的铃声、邻居的自行车和陌生脚步，你一听就能分开。主人还在厨房，你已经坐到了自己的老位置。',
        grassland: '羊群刚从坡下转过来，风把口令吹得很远。你站在老牧羊犬旁边，不再需要每一步都先看它，只等主人给出今天的第一个手势。',
      }[game.home],
      '这不是第一次做这件事了。你知道什么时候该快，什么时候该停，也知道主人就在身后。',
    ],
    choices: (game) => [
      {
        id: 'steady', label: '稳稳完成任务', hint: '先看好，再行动', icon: 'check', effect: { wit: 8, bond: 7 },
        result: game.home === 'city'
          ? '你在电梯门前坐好，等主人进来，再在熟悉的楼层第一个走出去。主人跟在后面，轻轻放松了牵引绳。'
          : game.home === 'country'
            ? '熟人进门时你摇尾巴，陌生脚步停下时你才叫一声。主人从厨房出来，把一块肉干放在你的岗位旁边。'
            : '你绕到羊群外侧，把离队的小羊慢慢带回去。主人没有再多发口令，只在你回来时拍了拍你的肩。',
      },
      {
        id: 'share', label: '回头叫主人一起', hint: '我会做，也要和主人一起', icon: 'heart', effect: { social: 6, bond: 8, mood: 5 },
        result: '你走了两步，又停下来等主人。等那只手靠近，你才继续往前。今天的任务没有什么惊险，只有一件熟悉的小事，被你们一起做好。',
      },
    ],
  },
]
