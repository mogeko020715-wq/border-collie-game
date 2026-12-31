import { currentEvent, PERSONALITY_META } from './dog-story'
import type { GameState, StatKey } from './dog-story'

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
  'elbow-check': '两侧手肘都看完了，软尺也收好了',
  'toilet-buddy': '门开了，今天的陪班暂时结束',
  'owner-wrong-cue': '卡片翻对了，肉干也到手了',
  'late-night-companion': '键盘不响了，窝已经挪到床边',
  'home-arrival': '新窝闻过了，今晚先在这里睡',
  'light-spot': '爪子停了，眼睛还往墙角瞟',
  'light-ball-followup': '肉干找到了，球也被你抱进窝里',
}

export function resultReactionFor(game: GameState) {
  if (game.lastCompanionActivity?.activityOutcomeId === 'owner-touch-stop') return '水喝过了，被角也拢好了，今晚就靠着主人休息'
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
