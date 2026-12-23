import type { StoryEvent } from './dog-story'

export const SHORT_CORE_EVENTS: StoryEvent[] = [
  {
    id: 'home-arrival', age: 2, kicker: '新窝第一晚', icon: 'home', pool: 'core', season: '全年', tags: ['家庭', '新窝', '伙伴'], softLinks: ['living'],
    title: (game) => game.litterTogether ? '新窝旁边，还是熟悉的伙伴' : '这条毛巾，有家里的味道',
    paragraphs: (game) => [
      game.litterTogether
        ? '你们仍留在牧场，小窝挪到了离羊群更近的地方。风一吹，熟悉的味道全在。'
        : '到主人家的第一晚，你被放进铺好软垫的窝。毛巾有家人的味道，附近的脚步还很陌生。',
      game.litterTogether
        ? '同窝伙伴在旁边挤成一团。你哼一声，旁边也有人哼一声。'
        : game.householdDogs > 1
          ? '狗伙伴趴在不远处看你，没有靠近，尾巴轻轻贴在地上。'
          : game.householdCats > 0
            ? '猫伙伴蹲在柜子顶上看你。你汪一声，它的耳朵转向你，又慢慢转回去。'
            : '家里没有别的宠物。主人把你的水碗放好，又坐在窝边陪你。',
    ],
    choices: () => [
      {
        id: 'settle', label: '在新窝趴好', hint: '先听听这里的晚上', icon: 'moon', effect: { bond: 6, mood: 5 },
        result: (game) => game.litterTogether
          ? '你往伙伴中间挤了挤，找到一个暖和的位置。外面的羊叫了一声，你抖抖耳朵，眼睛又合上了。'
          : '你把毛巾压到下巴底下，慢慢不抖了。主人没再逗你，看完你趴稳，便把窝边的灯调暗了。',
      },
      {
        id: 'explore', label: '先闻一圈新窝', hint: '每个角落都要检查', icon: 'eye', effect: { wit: 6, courage: 4 },
        result: (game) => game.litterTogether
          ? '你沿窝边闻了一圈，又去闻伙伴的耳朵。确认大家都在，你才回到自己的位置趴下。'
          : '你从软垫闻到水碗，再闻回主人脚边。主人把手掌摊开让你闻，你检查完，终于肯趴下来了。',
      },
    ],
  },
]

export const SHORT_RANDOM_EVENTS: StoryEvent[] = [
  {
    id: 'light-ball-followup', age: 7, kicker: '追光后的新游戏', icon: 'disc', pool: 'random', season: '全年', weight: 1, tags: ['幼年', '漏食球', '引导'], chainOnly: true, softLinks: ['light-spot'],
    title: () => '这个球，会掉肉干',
    paragraphs: () => [
      '第二天，主人摘掉了会反光的手表，把一个圆球放到你面前。球滚一下，肉干就掉出一粒。',
      '你先看墙角，又低头闻球。那边已经空了，这边的香味倒很实在。',
    ],
    choices: () => [
      {
        id: 'play', label: '推球找肉干', hint: '推一下，就有一口', icon: 'disc', effect: { wit: 8, bond: 6 },
        result: '你用鼻尖把球推过地板，肉干一路掉下来。吃完最后一粒，你把球抱进窝里。主人经过时停了一下，把水碗放到你爪子旁边。',
      },
      {
        id: 'check', label: '检查完墙角再玩', hint: '先确认那边真的空了', icon: 'eye', effect: { wit: 6, mood: 6, bond: 3 },
        result: '你先绕墙角闻了一圈，确认光斑不在，才回来推球。第一粒肉干滚出来时，你立刻低头咬住，把刚才的墙角忘在了身后。',
      },
    ],
  },
]
