import { currentEvent, PERSONALITY_META } from './dog-story'
import type { GameState, StatKey } from './dog-story'

const STORY_NOTES: Record<string, string> = {
  birth: '眼睛刚睁开，先找妈妈的围脖',
  vaccine: '桌子凉凉的，主人的口袋倒是很香',
  living: '门锁响了，今天还会响第二次',
  slipper: '牙齿痒痒，那只拖鞋没人看着',
  mischief: '前面有东西在动，爪子先知道了',
  'vaccine-boost': '诊所的路认识，主人的口袋也认识',
  outing: '前面全是没闻过的味道',
  summer: '水碗、凉风，找块地方趴平',
  howl: '车笛要来了，嗓子先准备好',
  training: '飞盘在动，肉干也在动',
  birthday: '肉干在眼前，主人在身后',
  'morning-call': '天亮了，被窝里怎么还有人',
  'name-response': '这个声音一响，耳朵就先回头',
  'potty-training': '老位置在那边，玩具也在那边',
  'meat-dry-tricks': '肉干在主人手里，爪子已经准备好了',
  'sibling-meal': '别人一开饭，自己的碗突然香了',
  'teething-keepsake': '地毯上有个白白的、自己味道的小东西',
  'rain-puppy': '雨停了，水坑还留着',
  'bath-puppy': '泡泡忍得住，热风不行',
  'autumn-seeds': '草籽沾了一身，回家有的忙',
  'rain-adult': '爪子会绕路了，眼睛还会看',
  'bath-adult': '浴缸还是一样，毛巾已经准备好了',
  'first-meal': '饭盆会跑，饭不能跑',
  'bite-inhibition': '游戏暂停了，牙齿要找找分寸',
  'fear-plastic-bag': '那个袋子在响，主人的手就在旁边',
  'ear-meeting': '今天不知道哪只耳朵先上班',
  'awkward-slim': '四条腿刚变长，还没排好队',
  'heel-nip': '有人跑过去了，屁股已经伏低',
  'light-spot': '墙上那块光，还没有被抓住',
  'thunder-night': '云后面有动静，主人那边最安全',
  'spring-shed': '梳子一过来，毛就一朵一朵掉',
  'teenage-selective-hearing': '主人在叫，蝴蝶也在飞',
  'second-fear-umbrella': '天天见的伞，今天得再检查一次',
  'hide-treat': '肉干藏好了，藏哪儿得记住',
  'car-sick': '窗外的树在跑，胃里也有点跑',
  'mirror-self': '镜子里的那只，又在学我',
  'robot-vacuum': '圆盘出动了，今天也得管一管',
  elevator: '铁盒子一开门，味道就换了',
  'doorbell-takeout': '门外有脚步，还有香味',
  'square-dance': '楼下第一首开始了，耳朵先到位',
  'fireworks-spring-festival': '窗帘关好了，肉干也在窝边',
  'mud-roll': '雨停了，院角那坑泥太香了',
  tractor: '铁家伙在动，田埂上的爪子也痒',
  'frog-pond': '青蛙跳之前，屁股会先鼓一下',
  'guard-gate': '院门外的脚步，都要先听一遍',
  'tick-check': '草丛玩完了，白围脖还要检查',
  'first-sheep-eye': '那片白云长腿了，眼睛移不开',
  'ram-headbutt': '长角的那位还站在原地',
  'lamb-spring': '围栏里的小羊，得轻一点看',
  'sheepdog-mentor': '老师走就走，老师停就停',
  marmot: '洞口那位又探出头了',
  'shearing-day': '羊一只只变轻，小狗越来越忙',
  'litter-rank-milk': '奶味一出来，汤圆们就开挤',
  'litter-dependency': '口令在这边，伙伴的味道在那边',
  'litter-teamwork': '哨声一响，先看看伙伴往哪跑',
  'old-dog-teacher': '前辈坐好了，桌上的肉还在香',
  'bed-negotiation': '最软的垫子，今天谁先躺下',
  'jealous-petting': '主人的手摸了三下，鼻子该出场了',
  'cat-slap': '那截尾巴尖一勾，就想冲过去',
  'cat-in-dog-bed': '窝里有呼噜声，不是自己的',
  'cat-copy': '爪子揣好了，窗台也找好了',
  'alone-but-loved': '家里很静，毛巾上还有主人的味道',
  'first-heat': '今天想贴一会儿，也想自己趴一会儿',
  'leg-lift': '老树根到了，后腿好像有新主意',
  'male-rival': '三步外那位还没先摇尾巴',
  'merle-misread': '又有人研究背上的云',
  'red-nose': '主人又在拍鼻子，肉干袋也在旁边',
  'golden-sun': '太阳照到背上了，找个好地方坐下',
  'golden-corgi': '又有人叫错品种，得亲自跑一趟',
  'panda-bw': '楼下小孩又喊熊猫狗，白围脖先准备好',
  'adult-recall-test': '蝴蝶从眼前过，主人的声音从身后过来',
  'adult-official-herding': '项圈挂好了，羊群就在坡下',
  'adult-calm-thunder': '风又变重了，主人的膝盖就在旁边',
  'adult-two-years': '旧盒子打开了，晚饭也还没吃',
  'leash-adult': '绳子松下来了，脚步也合上了',
  'tomato-taste': '主人那颗红红的果子，闻起来有点酸',
  'first-duck-toy': '窝里多了一只黄黄的、会吱呀叫的',
  'roast-duck-thief': '桌上那盘酱香，鼻子已经先到了',
  'bone-scare': '骨头刚叼起来，主人的手已经伸过来了',
  'meal-beg-puppy': '主人的饭桌一响，爪子已经搭上去了',
  'meal-wait-adult': '自己的盆空了，主人的碗还热着',
  'potty-praise': '老位置尿好了，主人看见没有',
  'elbow-jacket': '手肘要软一点，新衣服先闻一闻',
  'toilet-buddy': '那扇小门又关了，门口该有人守着',
  'owner-wrong-cue': '口令和手势没对上，先看看主人的卡片',
  'late-night-companion': '键盘还响着，桌边的椅子还没空',
  'no-petting-today': '今天想自己趴一会儿，主人会懂吗',
}

const RESULT_REACTIONS: Record<string, string> = {
  birth: '鼻子还贴着妈妈的围脖，眼睛又困得睁不开了',
  vaccine: '针已经打完了，主人的手还让你靠着',
  living: '玩具啃到一半，门口的脚步声终于回来了',
  slipper: '牙齿不空了，嘴里那点味道还得再品品',
  'vaccine-boost': '肉干吃完了，疫苗卡已经被主人收好',
  outing: '爪子带回了外头的土，鼻子还在忙',
  summer: '肚子喝得圆圆的，找块凉地板趴一会儿',
  howl: '尾音结束了，耳朵还在等下一声车笛',
  training: '飞盘放回主人手里了，下一盘还等口令',
  birthday: '肉干吃完了，脑袋还在主人怀里',
  'morning-call': '床边那只手又缩回去了，饭盆还得再推近点',
  'name-response': '名字又响了一次，爪子已经先动了',
  'teething-keepsake': '小盒子盖上了，你还想再闻一下',
  'rain-puppy': '四只爪子都湿了，尾巴还在往下滴水',
  'bath-puppy': '毛干了，鼻子还在找刚才那股热风',
  'rain-adult': '干路走完了，肉干也到手了',
  'bath-adult': '毛巾裹好了，吹风机终于没声了',
  'leash-adult': '绳子松着，主人也没再催',
  'tomato-taste': '鼻尖的汁水擦干净了，嘴里还留着一点酸',
  'first-duck-toy': '小黄鸭已经在窝里，爪子还想再按一下',
  'roast-duck-thief': '肉干吃完了，窝边那点酱香还没散',
  'bone-scare': '肉干咽下去了，主人的手也不抖了',
  'meal-beg-puppy': '饭盆已经空了，玩具还没追够',
  'meal-wait-adult': '桌下位置很合适，主人的脚就在旁边',
  'potty-praise': '真棒听见了，下一步可以安心去玩',
  'elbow-jacket': '袖口不紧了，手肘底下也软了',
  'toilet-buddy': '门开了，今天的陪班暂时结束',
  'owner-wrong-cue': '卡片翻对了，肉干也到手了',
  'late-night-companion': '键盘不响了，窝已经挪到床边',
}

export function companionNoteFor(game: GameState) {
  if (game.phase === 'ending') return '今天先趴一会儿，明天再跟你出门'
  if (game.phase === 'result') {
    if (game.lastKeepsake) return '东西收进盒子了，鼻子还想再闻一遍'
    if (game.lastPersonality) return `主人今天多看了你两眼，像发现了什么新习惯`
    if ((game.lastFriendsDelta ?? 0) > 0) return '碰过鼻子了，下次见面应该还认得'
    return '刚才那件事做完了，爪子还记着'
  }
  return STORY_NOTES[currentEvent(game).id] ?? (
    game.stats.bond < 40
      ? '主人一抬手，你还是想先看清要做什么'
      : game.stats.mood >= 75
        ? '今天也想把玩具叼到主人脚边'
        : '主人在旁边，先把下巴放稳'
  )
}

export function resultReactionFor(game: GameState) {
  const specific = RESULT_REACTIONS[currentEvent(game).id]
  if (specific) return specific
  if (game.lastKeepsake) return '主人把东西收好了，你还在旁边看盒子'
  if (game.lastPersonality) return '主人刚叫了你的名字，你回头的速度好像和以前不太一样'
  if ((game.lastFriendsDelta ?? 0) > 0) return '新朋友的味还在鼻尖上，尾巴一时半会儿停不下'
  if ((game.lastDelta?.mischief ?? 0) > 0) return '今天也给自己找了点事做，先装作什么也没发生'
  if ((game.lastDelta?.bond ?? 0) > 0) return '主人的手刚才碰过你，那个位置还想再被摸一下'
  if ((game.lastDelta?.mood ?? 0) < 0) return '想先找个熟悉的地方趴一会儿，再去闻肉干'
  return '这件事做完了，爪子还记得，先去找主人'
}

export function personalitySummaryFor(game: GameState) {
  const latest = game.personalityTags[game.personalityTags.length - 1]
  if (latest) return PERSONALITY_META[latest]
  return {
    title: '正在认识这个世界',
    description: '每一次选择，都会慢慢显出这只小狗独一无二的性格。',
  }
}

const STAT_NARRATIVES: Record<StatKey, readonly [string, string, string, string, string]> = {
  health: [
    '最近容易累，吃饭、睡觉和安静休息比疯跑更重要。',
    '能玩也能跑，但剧烈游戏后需要更多喝水和休息。',
    '日常活动基本跟得上，饭、觉和运动还需要稳定搭配。',
    '跑跳后恢复不错，能应付规律散步和日常游戏。',
    '精力充足、恢复也快，适合稳定运动和按时检查的健康节奏。',
  ],
  mood: [
    '今天有点蔫，更想待在熟悉的位置，安静陪一会儿比较好。',
    '情绪容易受动静影响，熟悉的玩具和作息能让它放松。',
    '大多数时候安稳，玩得开心，也需要自己的休息时间。',
    '很容易从游戏和陪伴里高兴起来，遇到变化也能慢慢缓过来。',
    '常常主动找乐子，但兴奋时也需要有人帮它把节奏慢下来。',
  ],
  bond: [
    '还在观察手势和声音，陌生人或新动作会让它先退半步。',
    '开始愿意靠近，但紧张时仍需要留出距离和退路。',
    '认得日常照顾它的人，熟悉流程后会更愿意配合。',
    '会主动回头找人，陌生环境里也常把主人当作安全的位置。',
    '与主人配合很默契，能读懂细小手势，主人也需要尊重它自己的意愿。',
  ],
  wit: [
    '正在把口令和结果联系起来，短时间、多重复的学习更合适。',
    '能学会常见指令，但容易分心，需要用清楚一致的手势。',
    '学得很快，也开始会举一反三，日常训练不能只靠重复。',
    '很会观察和解决问题，漏食、寻物和变化训练更能满足它。',
    '学习速度突出，还会自己找规则；要防止它把聪明用在开门和偷吃上。',
  ],
  courage: [
    '对新声音和移动物很敏感，容易受惊，需要慢慢接触。',
    '愿意靠近熟悉事物，但突发声响仍可能让它后退。',
    '大多数时候敢探索，遇到特别陌生的事物仍会先观察。',
    '能适应不少新环境，也会回头看主人确认是否安全。',
    '探索欲很强，敢追敢试；仍要靠牵引和管理避免追车等风险。',
  ],
  mischief: [
    '不太主动惹事，精力可能更多用在观察和等待上。',
    '偶尔咬东西或追移动物，通常有玩具就能转移注意。',
    '会自己发明游戏，无聊时可能把家具和拖鞋纳入工作范围。',
    '精力和工作欲都很旺，需要足够运动、嗅闻和脑力任务。',
    '很容易给自己安排工作，追跑、啃咬、管移动物都需要明确出口和边界。',
  ],
  social: [
    '更习惯安静和熟悉的对象，新朋友要让它自己决定距离。',
    '愿意观察别的小狗，但互动时间不宜太长。',
    '能认识合拍的朋友，也会对过于热情的靠近感到压力。',
    '通常会主动打招呼，能玩耍，也需要读懂对方想结束的信号。',
    '很喜欢认识人和狗，容易兴奋，礼貌等待和冷静离开同样重要。',
  ],
}

export function statNarrativeFor(stat: StatKey, value: number) {
  const band = value < 20 ? 0 : value < 40 ? 1 : value < 60 ? 2 : value < 80 ? 3 : 4
  return STAT_NARRATIVES[stat][band]
}
