import type { StoryEvent } from './dog-story'
import { choiceInHistory, dogMentorFor } from './dog-relationships'
import { hasActivityPreference } from './dog-activity-text'

export const RELATIONSHIP_CORE_EVENTS: StoryEvent[] = [
  {
    id: 'mentor-separation', age: 28, kicker: '关系小章 · 第一次分别', icon: 'paw', pool: 'core', season: '全年', tags: ['伙伴', '分别', '独立'], condition: { hasDogCompanion: true, litterTogether: false }, softLinks: ['alone-but-loved'],
    title: (game) => `今天，${dogMentorFor(game)?.name ?? '前辈'}不陪你出门`,
    paragraphs: (game) => {
      const mentor = dogMentorFor(game)
      return [
        `主人要带${mentor?.name ?? '前辈'}出门办事，这一次不能带上你。你坐在门口，听着脚步慢慢走远。`,
        `${mentor?.name ?? '前辈'}把晒暖的软垫和玩具留给你。屋子里安静下来，你还看得见它们。`,
      ]
    },
    choices: () => [
      {
        id: 'wait', label: '在门口安静目送', hint: '我们会再见的', icon: 'heart', effect: { bond: 6, courage: 3 },
        result: (game) => `你目送${dogMentorFor(game)?.name ?? '前辈'}走到门外，没有扒门，也没有急着叫。回到窗边时，你把下巴放在那块还暖着的软垫上，等下一次脚步响。`,
      },
      {
        id: 'toy', label: '把玩具推到门口', hint: '让它带着你的味道', icon: 'gift', effect: { bond: 7, mood: 4 },
        result: (game) => `你把玩具推到${dogMentorFor(game)?.name ?? '前辈'}脚边。它低头闻了闻，又推回你这边，像在说先替你保管。门关上后，那只玩具成了你们之间的约定。`,
      },
    ],
  },
  {
    id: 'mentor-reunion', age: 34, kicker: '关系小章 · 再次相遇', icon: 'paw', pool: 'core', season: '全年', tags: ['伙伴', '重逢', '陪伴'], condition: { hasDogCompanion: true, litterTogether: false }, softLinks: ['mentor-separation'],
    title: () => '门一响，我们都抬头了',
    paragraphs: (game) => {
      const mentor = dogMentorFor(game)
      const previous = choiceInHistory(game, 'mentor-separation')
      return [
        previous === '把玩具推到门口'
          ? `上次你把玩具推到门口。这次回来，${mentor?.name ?? '前辈'}第一件事就是把它叼回你脚边。`
          : `上次你在门口目送。这次回来，${mentor?.name ?? '前辈'}第一件事就是走到你面前，闻闻你的鼻尖。`,
        `你们隔着一小步停下。${mentor?.name ?? '前辈'}没有直接趴回老位置，它在等你先靠近。`,
      ]
    },
    choices: () => [
      {
        id: 'greet', label: '上前碰碰鼻子', hint: '我也有很多话想告诉你', icon: 'heart', effect: { social: 7, bond: 6 },
        result: (game) => `你先碰了碰${dogMentorFor(game)?.name ?? '前辈'}的鼻子，它尾巴这才慢慢摇起来。你们没有追着满屋跑，只挨着坐了一会儿，像把分开的时间慢慢补回来。`,
      },
      {
        id: 'play', label: '和前辈拔河', hint: '这次可以一起玩个够', icon: 'disc', effect: { mood: 8, social: 5 },
        result: (game) => `你把蓝色骨头往前一推，${dogMentorFor(game)?.name ?? '前辈'}低头咬住另一头。你们一个往前送，一个往后拉，骨头的影子在地板上晃。等你们停下来时，骨头就落在中间，谁先想再玩都可以叼走。`,
      },
    ],
  },
  {
    id: 'mentor-rhythm', age: 42, kicker: '关系小章 · 形成默契', icon: 'paw', pool: 'core', season: '全年', tags: ['伙伴', '默契', '成长'], condition: { hasDogCompanion: true, litterTogether: false }, softLinks: ['mentor-reunion', 'adult-skilled-work'],
    title: () => '这一次，我们走得刚刚好',
    paragraphs: (game) => {
      const mentor = dogMentorFor(game)
      const previous = choiceInHistory(game, 'mentor-reunion')
      const preferenceText = hasActivityPreference(game, 'dog-tug-share')
        ? `上次你们把蓝色骨头放在中间。这次出门，${mentor?.name ?? '前辈'}总会回头看看你有没有跟上，像还在等下一回轮到谁起头。`
        : hasActivityPreference(game, 'dog-tug-turn')
          ? `上次你们一人拉了一下才收场。这次出门，${mentor?.name ?? '前辈'}走两步就回头看你，像还在数这一轮该谁了。`
          : hasActivityPreference(game, 'dog-tug-rest')
            ? `上次你们玩到一半就停了。这次出门，${mentor?.name ?? '前辈'}没有急着把旧玩具叼回来，只放慢一点步子，给你留出并肩的位置。`
            : undefined
      return [
        preferenceText ?? (previous === '和前辈拔河'
          ? `上次你们一人咬住蓝色骨头的一头。这次出门，${mentor?.name ?? '前辈'}总会回头看看你有没有跟上。`
          : previous === '邀请它追一次玩具'
            ? `上次你们追过同一个玩具。这次出门，${mentor?.name ?? '前辈'}总会回头看看你有没有跟上。`
            : `上次你们碰过鼻子。这次出门，${mentor?.name ?? '前辈'}放慢一点步子，给你留出并肩的位置。`),
        '一个停下，另一个也停下；一个回头，另一个就知道该换方向了。',
      ]
    },
    choices: () => [
      {
        id: 'together', label: '和它并肩走一段', hint: '不用谁一直带着谁', icon: 'walk', effect: { bond: 8, social: 5 },
        result: (game) => `你和${dogMentorFor(game)?.name ?? '前辈'}并肩走过熟悉的路。你们的步子不再完全一样，却总会为对方慢半步。主人跟在后面，没有催你们。`,
      },
      {
        id: 'lead', label: '换我带它走一段', hint: '这次我也能照顾前辈', icon: 'check', effect: { courage: 5, wit: 6, bond: 5 },
        result: (game) => `你在前面带了一小段路，${dogMentorFor(game)?.name ?? '前辈'}安静地跟在后面。你回头时，它没有抢回带路的位置，只走上前来，轻轻碰了碰你的肩。`,
      },
    ],
  },
]
