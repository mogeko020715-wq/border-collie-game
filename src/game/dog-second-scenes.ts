import type { GameState, HomeKey, StoryEvent } from './dog-story'
import { householdCompanionsFor } from './dog-companions'
import { choiceInHistory, dogMentorFor } from './dog-relationships'

const GOOD_FRIEND_NAMES: Record<HomeKey, string[]> = {
  city: ['布丁', '曲奇', '拿铁'],
  country: ['花生', '小满', '谷粒'],
  grassland: ['追云', '风铃', '牧星'],
}

export function goodFriendFor(game: GameState) {
  const seed = game.lifeId ?? `${game.home}-${game.birthOrder}-${game.litterSize}`
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) hash = (hash * 31 + seed.charCodeAt(index)) >>> 0
  const names = GOOD_FRIEND_NAMES[game.home]
  const index = names[hash % names.length] === game.name ? (hash + 1) % names.length : hash % names.length
  return { name: names[index] }
}

function catCompanionFor(game: GameState) {
  return householdCompanionsFor(game, true).find(companion => companion.species === 'cat')
}

export const SECOND_SCENE_EVENTS: StoryEvent[] = [
  {
    id: 'village-dew-mud', age: 10, kicker: '清晨出门小分队', icon: 'leaf', pool: 'random', season: '全年', weight: 4, tags: ['乡村', '伙伴', '泥爪'], condition: { homes: ['country'] },
    title: () => '泥爪子先到家了',
    paragraphs: (game) => {
      const partner = dogMentorFor(game)?.name ?? '隔壁院的阿黄'
      return [
        `露珠还挂在叶尖，湿草味一层层往鼻子里钻。你走在最前面，${partner}踩着你的脚印，田埂边的小虫被惊得四散飞。`,
        '回到家门口，主人端着水盆看了看你的脚，又看了看你的肚子。上面沾的泥，比田埂上剩下的还多。',
      ]
    },
    choices: () => [
      {
        id: 'puddle', label: '再踩一脚亮水洼', hint: '出门的最后一站，也要踩准', icon: 'paw', effect: { mood: 8, mischief: 5, social: 3 },
        result: '你踩着水洼进了院门，肚皮凉凉的，四只脚各有各的泥色。主人把水盆拖过来，先洗前面的两只，再拦住你往屋里跑的后两只。',
      },
      {
        id: 'return', label: '沿草边带队回家', hint: '今天我把大家都带回来了', icon: 'walk', effect: { courage: 5, social: 6, bond: 4 },
        result: (game) => `你沿着草边往家走，${dogMentorFor(game)?.name ?? '隔壁院的阿黄'}紧跟在后。主人用毛巾裹住你的肚皮，你低头闻了闻，毛巾也立刻有了田埂的味道。`,
      },
    ],
  },
  {
    id: 'village-cat-kittens', age: 15, kicker: '柴堆后的小奶猫', icon: 'paw', pool: 'random', season: '全年', weight: 4, tags: ['乡村', '猫', '好奇'], condition: { homes: ['country'] },
    title: () => '小猫崽前面，有一道猫妈妈',
    paragraphs: () => [
      '柴堆后传来几声细细的喵。你拨开草叶，看见几只小猫挤在一起，奶味和干柴味一起飘过来。你的鼻子已经凑近了，尾巴也摇得很快。',
      '猫妈妈从旁边走过来，挡在你和小猫中间。它的背慢慢弓起，尾巴尖拍了一下地面。主人站在你身后，轻轻捏住了牵引绳。',
    ],
    choices: () => [
      {
        id: 'watch', label: '坐下远远看', hint: '鼻子到不了，眼睛还能看', icon: 'eye', effect: { wit: 6, bond: 5, social: 3 },
        result: '你把鼻子收回来，坐到主人鞋边。猫妈妈盯着你看了一会儿，转身去舔最外面那只小猫。你伸着脖子看了个够，爪子始终留在原地。',
      },
      {
        id: 'sniff', label: '再凑近闻一下', hint: '我只闻一闻，不伸爪', icon: 'heart', effect: { courage: 5, mood: 5, wit: 3 },
        result: '你刚把鼻尖伸过去，猫妈妈的爪子就到了。鼻尖被拍得轻轻一麻，你立刻退回来。主人把你带到院墙另一边，小猫们还在柴堆后细声细气地叫。',
      },
    ],
  },
  {
    id: 'village-wheat-apology', age: 20, kicker: '田边赔礼记', icon: 'leaf', pool: 'random', season: '全年', weight: 4, tags: ['乡村', '农田', '主人'], condition: { homes: ['country'] },
    title: () => '麦穗跟我回了家',
    paragraphs: () => [
      '你从田埂回来时，背上挂着两根麦穗，爪缝里的土也不是自家菜畦那一色。主人蹲下来摘麦穗，越摘越慢，最后抬头看了看隔壁田的方向。',
      '菜和鸡蛋已经装进篮子。主人一手提篮子，一手牵着你往邻居家走：“先去赔礼。再这样就把你拴起来。”你回头看了看那片田，麦穗还在背上晃。',
    ],
    choices: () => [
      {
        id: 'apology', label: '跟主人去赔礼', hint: '篮子里的鸡蛋，我再也不闻了', icon: 'heart', effect: { bond: 7, wit: 5, social: 3 },
        result: '你贴着主人的腿进了邻居院门。主人把菜和鸡蛋递过去，又把你背上的麦穗指给邻居看。回家时，牵引绳短了一点，你一路都在闻篮子上留下来的菜叶味。',
      },
      {
        id: 'carry', label: '帮忙叼菜布袋', hint: '鸡蛋主人拿，这袋菜归我', icon: 'gift', effect: { courage: 4, bond: 6, mood: 4 },
        result: '你叼住装菜的布袋，主人则把鸡蛋篮抱得稳稳的。邻居接过菜，顺手替你把最后一根麦穗拿下来。走出院门后，主人把你的牵引绳重新扣紧了一格。',
      },
    ],
  },
  {
    id: 'village-bag-raincoat', age: 27, kicker: '雨天限定新装', icon: 'shield', pool: 'random', season: '全年', weight: 4, tags: ['乡村', '雨衣', '手工'], condition: { homes: ['country'] },
    title: () => '今天，我是村里最拉风的狗',
    paragraphs: () => [
      '雨点敲着屋檐，主人翻出一个洗干净的尿素袋，又找来透明塑料袋和剪刀。袋子在你背上比了三次，领口改了两回，一件雨衣就这么做好了。',
      '你一动，背上就窸窸窣窣响，“尿素”两个字还端端正正印在那里。主人替你压好被风掀起来的袋角，推开了院门。',
    ],
    choices: () => [
      {
        id: 'shake', label: '先抖抖新雨衣', hint: '这声音，得先听个明白', icon: 'wind', effect: { mood: 8, courage: 4, bond: 3 },
        result: '你用力抖了抖，雨衣哗啦一声，院里的鸡全都抬了头。出门后，隔壁狗隔着篱笆看了你一路。主人跟在后面扶着袋角，没让雨水灌进你的背。',
      },
      {
        id: 'patrol', label: '直接出门巡村', hint: '让大家都看看我的新装备', icon: 'walk', effect: { social: 7, mood: 7, bond: 4 },
        result: '你踩着水从村头走到村尾，背上两个字被雨洗得发亮。回到家，主人从雨衣下摆倒出一小捧水，又把它挂到门后：明天去地里，还穿这件。',
      },
    ],
  },
  {
    id: 'village-sweet-potato', age: 34, kicker: '红薯地的小收获', icon: 'leaf', pool: 'random', season: '秋季', weight: 4, tags: ['乡村', '农活', '红薯'], condition: { homes: ['country'] },
    title: () => '土里刨出来的，是红薯',
    paragraphs: () => [
      '红薯叶底下有一股甜甜的土味。你顺着味道刨开湿土，一块紫红色的皮慢慢露出来。再刨两爪，它已经能咬住了。',
      '主人提着篮子过来，看了看坑，又看了看你嘴边的土。不一会儿，主人摘了满怀红薯叶，把你刨出来的那块红薯也放进了篮子。',
    ],
    choices: () => [
      {
        id: 'dig', label: '再帮忙刨两爪', hint: '底下说不定还有一个', icon: 'paw', effect: { mood: 7, courage: 4, health: 3 },
        result: '你又刨开一小堆土，主人接手把剩下的红薯挖出来。回家时，你分到一小块蒸熟的红薯，爪子上的泥则留给了门边那盆洗脚水。',
      },
      {
        id: 'leaves', label: '帮忙叼红薯叶', hint: '篮子满了，我这嘴还能装', icon: 'leaf', effect: { wit: 5, bond: 6, mood: 4 },
        result: '你叼起一把红薯叶，叶子在脸两边乱晃。主人提着篮子走在旁边，走两步就替你把挡眼睛的叶梗拨开。到家时，你嘴里还剩一根。',
      },
    ],
  },
  {
    id: 'grassland-cool-morning', age: 30, kicker: '热天赶早班', icon: 'sun', pool: 'random', season: '夏季', weight: 4, tags: ['草原', '天气', '放牧'], condition: { homes: ['grassland'] },
    title: () => '太阳出来以前，先上工',
    paragraphs: () => [
      '天刚亮，草叶还是凉的。主人把水壶塞进包里，趁太阳没爬高就带你出门。羊群慢慢往前走，你的脚掌下还留着夜里的湿气。',
      '收拢近处几只羊后，主人指了指前面的阴影，又拍了拍水壶。风开始热起来，你舌头上也沾了一层细细的草屑。',
    ],
    choices: () => [
      {
        id: 'gather', label: '趁凉再收一小段', hint: '只收近处这几只，不远跑', icon: 'wind', effect: { wit: 6, health: 5, bond: 4 },
        result: '你沿着短边把几只羊带回队里，随后跟着主人走进阴影。水倒进碗里时，你的尾巴还在摇，耳朵却已经转向那阵凉风。',
      },
      {
        id: 'water', label: '先到阴影喝口水', hint: '喝完这碗，再听下一声哨', icon: 'water', effect: { health: 8, mood: 5, bond: 4 },
        result: '你趴到阴影里喝水，主人把水壶里最后一点也倒给你。羊在近处慢慢吃草，你歇了一会儿，起身时主人已经收好了碗。',
      },
    ],
  },
  {
    id: 'grassland-drive-away', age: 40, kicker: '独立带队练习', icon: 'wind', pool: 'random', season: '全年', weight: 4, tags: ['草原', '牧羊', '独立'], condition: { homes: ['grassland'] }, softLinks: ['sheep-circle'],
    title: () => '这次，羊群不往主人那边走',
    paragraphs: () => [
      '主人留在身后，羊群在你前面，远处的围栏才是这次要去的方向。最边上那只羊总想往回挤，你斜着走了一步，把它让回队里。',
      '你回头时，主人没有跟上来，只抬手指了指前面。风把哨声吹得很轻，你和主人之间隔着一整段需要自己看住的路。',
    ],
    choices: () => [
      {
        id: 'wait', label: '停半步等羊收拢', hint: '队伍挤紧了，再往前带', icon: 'eye', effect: { wit: 8, courage: 4, bond: 3 },
        result: '你停下步子，等最外面那只羊自己靠回来。主人的手往前一挥，你才重新压低头往前走。围栏近了，羊群还整整齐齐地挤在一起。',
      },
      {
        id: 'signal', label: '看清手势再出发', hint: '回头一次，问清方向再走', icon: 'check', effect: { bond: 7, wit: 6, courage: 3 },
        result: '你回头看清主人的手势，又转身跟到羊群后面。主人只给了这一次提醒。走到围栏边时，你主动让开入口，看羊群一只只走进去。',
      },
    ],
  },
  {
    id: 'good-friend-street-reunion', age: 26, kicker: '好朋狗重逢章', icon: 'heart', pool: 'random', season: '全年', weight: 4, tags: ['好朋狗', '重逢', '连续剧情'], followUpId: 'good-friend-water-rest',
    title: (game) => game.friends > 0 ? '老远，我就闻见你了' : '人群里，鼻子先认识了朋友',
    paragraphs: (game) => {
      const friend = goodFriendFor(game).name
      return [
        game.friends > 0
          ? `街上都是鞋味、车气味和陌生人的裤脚。忽然，一点熟悉的味道钻进来——是${friend}，那只和你一起追过球的小狗。`
          : `街上都是鞋味、车气味和陌生人的裤脚。对面一只小狗忽然停下来看你，它的主人叫它${friend}。你也停下了。`,
        `两位主人还隔着老远，你和${friend}已经同时竖起耳朵。它往前走了一步，你的爪子也挪了出去，尾巴比脚步更早摇起来。`,
      ]
    },
    choices: (game) => [
      {
        id: 'hurry', label: '加快脚步迎上去', hint: '主人快一点，朋友就在前面', icon: 'walk', effect: { social: 8, mood: 7, courage: 3 }, friends: game.friends > 0 ? 0 : 1,
        result: (game) => `你带着主人加快脚步，${goodFriendFor(game).name}也把对面的牵引绳拉得笔直。两位主人被你们拽到一起，先互相说了声不好意思，你们已经碰完鼻子了。`,
      },
      {
        id: 'owners', label: '回头催主人跟上', hint: '我认得路，主人也别掉队', icon: 'heart', effect: { bond: 6, social: 6, mood: 5 }, friends: game.friends > 0 ? 0 : 1,
        result: (game) => `你走两步就回头一次，把主人稳稳带到${goodFriendFor(game).name}面前。它先闻了闻你的脸，再绕到你身边。两位主人停下来时，你们的尾巴还在同步摇。`,
      },
    ],
  },
  {
    id: 'good-friend-water-rest', age: 35, kicker: '好朋狗歇脚章', icon: 'water', pool: 'random', season: '夏季', weight: 3, tags: ['好朋狗', '喝水', '休息', '连续剧情'], chainOnly: true, softLinks: ['good-friend-street-reunion'],
    title: () => '一瓶水，两只舌头',
    paragraphs: (game) => {
      const friend = goodFriendFor(game).name
      const previous = choiceInHistory(game, 'good-friend-street-reunion')
      return [
        previous === '回头催主人跟上'
          ? `上次你一路回头催主人，这次两位主人早就站到了一处。你和${friend}追了几圈，主人却发现自己忘带水了。`
          : `上次你急着迎向${friend}，这次你们又跑得停不下。玩累以后，主人在包里摸了一圈，才发现水忘在了家里。`,
        `${friend}的主人拧开自己的水瓶，把最后一点水倒进折叠碗。你和${friend}并排坐着，两条舌头都吐在外面。`,
      ]
    },
    choices: () => [
      {
        id: 'friend-first', label: '让朋友先喝两口', hint: '它也喘得厉害，我可以等等', icon: 'heart', effect: { social: 8, mood: 5, health: 4 },
        result: (game) => `你把碗沿让给${goodFriendFor(game).name}，等它喝完才低头。最后一点水也被你们喝干净了。两只狗并肩趴到阴凉处，喘着喘着，嘴角都咧开了。`,
      },
      {
        id: 'two-bowls', label: '请主人分成两份', hint: '一个碗太挤，可以轮流来', icon: 'water', effect: { wit: 6, health: 6, bond: 4 },
        result: (game) => `主人把水分成两小份，你和${goodFriendFor(game).name}各守一份，喝得下巴直滴水。水瓶空了，你们也趴到了同一片阴影里，八条腿伸得东倒西歪。`,
      },
    ],
  },
  {
    id: 'cat-sofa-three-hundred', age: 29, kicker: '客厅突发赛事', icon: 'paw', pool: 'random', season: '全年', weight: 4, tags: ['猫伙伴', '沙发', '玩耍'], condition: { hasCatCompanion: true },
    title: () => '猫狗大战，三百回合',
    paragraphs: (game) => {
      const cat = catCompanionFor(game)?.name ?? '家里的猫'
      return [
        `${cat}趴在沙发上，尾巴慢慢扫过坐垫。你本来只是想邀请它玩，脑子里还在组织动作，爪子已经先拍上了它的背。`,
        `${cat}猛地回头，背上的毛一下蓬起来。你把爪子收回来，身子已经压低，眼睛却还盯着那条扫来扫去的尾巴。`,
      ]
    },
    choices: () => [
      {
        id: 'circle', label: '先绕沙发跑一圈', hint: '我往这边，看它往哪边', icon: 'wind', effect: { mood: 8, courage: 4, social: 3 },
        result: (game) => `你刚冲出去，${catCompanionFor(game)?.name ?? '家里的猫'}就从沙发另一头扑了过来。你们绕着沙发大战三百回合，主人默默把脚也收上了坐垫。第三百回合结束时，你在这头喘气，它在那头甩尾巴。`,
      },
      {
        id: 'feint', label: '伏低等猫出招', hint: '我不先动，我等它先动', icon: 'eye', effect: { wit: 5, mood: 7, courage: 4 },
        result: (game) => `你伏低不到两秒，${catCompanionFor(game)?.name ?? '家里的猫'}已经扑到沙发边。你立刻弹起来，它追，你跑，三百回合转眼就满了。主人抱着靠垫让出赛道，你们谁也没有宣布比赛结束。`,
      },
    ],
  },
  {
    id: 'multi-dog-name-turns', age: 32, kicker: '多狗家庭轮流课', icon: 'check', pool: 'random', season: '全年', weight: 4, tags: ['多狗家庭', '训练', '等待'], condition: { hasDogCompanion: true },
    title: () => '叫到你，才能出列',
    paragraphs: (game) => {
      const mentor = dogMentorFor(game)?.name ?? '前辈'
      return [
        `主人摆好两块软垫，又叫了${mentor}的名字。${mentor}起身走到主人面前，你刚要跟，主人回头指了指你的垫子。`,
        '你的软垫上放着一只漏食玩具，主人的另一只手还握着给你的肉干。看来这节课不是只有一个学生。',
      ]
    },
    choices: () => [
      {
        id: 'wait', label: '在软垫上等名字', hint: '叫到我，就轮到我出场', icon: 'check', effect: { wit: 8, bond: 6, social: 3 },
        result: (game) => `你看着${dogMentorFor(game)?.name ?? '前辈'}完成动作，直到自己的名字真的响起。你立刻起身，主人也马上把肉干递过来。两块软垫之间，谁都没有抢谁的课。`,
      },
      {
        id: 'toy', label: '先研究漏食玩具', hint: '等待的时候，也有我的事情做', icon: 'gift', effect: { mood: 7, wit: 5, bond: 4 },
        result: (game) => `你低头咬了两下玩具，再抬头时，主人正好叫到你的名字。你把玩具留在垫子上，小跑过去。${dogMentorFor(game)?.name ?? '前辈'}则回到自己的位置，等主人下一声口令。`,
      },
    ],
  },
  {
    id: 'only-pet-bed-pleading', age: 38, kicker: '睡前床边谈判', icon: 'moon', pool: 'random', season: '全年', weight: 4, tags: ['独宠', '主人', '睡觉'], condition: { onlyPet: true },
    title: () => '就这一次，下不为例',
    paragraphs: () => [
      '灯已经关了，你在床畔坐下，把下巴搭到床垫边。第一声嘤嘤没有回应，你又补了第二声，尾巴在地板上轻轻扫。',
      '主人睁开眼，看了你一会儿，终于拍了拍床沿：“只此一次，下不为例哦。”话音没落，主人已经把你抱进了一团带着睡衣味道的被子。',
    ],
    choices: () => [
      {
        id: 'cuddle', label: '往主人怀里拱', hint: '位置已经选好了，就在这儿', icon: 'heart', effect: { bond: 9, mood: 7 },
        result: '你往主人怀里拱了拱，主人的手也抬了起来。至于这一下要落在哪里，你自有主意。被子拢到一半，主人先打了个哈欠，另一只手还留着让你靠的位置。',
      },
      {
        id: 'belly', label: '翻身露出肚皮', hint: '这里也需要认真 rua 一下', icon: 'moon', effect: { mood: 8, bond: 7 },
        result: '你四脚朝天翻过去，主人嘴上还念着“下不为例”，手却停在被子边上，等你决定今天的营业项目。你蹬了两下腿，主人的手机滑到枕边，屏幕慢慢暗了下去。',
      },
    ],
  },
]
