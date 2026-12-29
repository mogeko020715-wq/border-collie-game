import { growthStageForAge } from './dog-growth'
import type { GameState, HistoryEntry } from './dog-story'

const STAGE_PROFILES: Record<string, string> = {
  puppy: '家里的脚步、碗沿和窝里的味道，正在变成你熟悉的日常。',
  'first-year': '你开始把学会的小办法带出家门，在新的味道和声音里留下自己的反应。',
  'young-adult': '有些小时候的习惯还在，遇到同一件事时，你也有了新的做法。',
  responsibility: '熟悉的地方和每天要做的事，渐渐有了你自己的步骤。',
  companionship: '旧物、熟悉的味道和今天的相处，一起留着这些年的痕迹。',
}

const CHOICE_OBSERVATIONS: Record<string, Record<string, string>> = {
  birth: {
    '先回头找妈妈': '第一次看见亮光时，你先回头记住了妈妈的味道。',
    '往亮处爬': '第一次看见亮光时，你就挪着爪子往未知的地方去了。',
  },
  birthday: {
    '先抱抱家人': '一岁生日那天，你把脑袋塞进主人怀里，像小时候一样往臂弯里钻。',
    '再去痛玩一场': '一岁生日那天，你叼起飞盘冲向门外，让主人跟在后面喊慢一点。',
  },
  'rain-adult': {
    '得意地等夸奖': '绕过水坑以后，你昂着头等表扬，眼睛却还惦记着旁边那一小片水。',
    '带主人走干路': '雨后散步时，你认真挑着干路，还回头看看主人有没有跟上。',
  },
  'bath-adult': {
    '主动躲进大毛巾': '成年后的洗澡日，你把自己裹成小狗卷饼，只留一个鼻尖在外面。',
    '再咬一次吹风机': '吹风机刚响，你就迎上去咬了一口；主人关小风，用毛巾接住了你。',
    '试着咬住吹风机': '吹风机刚响，你就迎上去咬了一口；主人关小风，用毛巾接住了你。',
  },
  'adult-two-years': {
    '先陪主人看旧照片': '两岁生日时，你趴在主人身边，把那些旧照片一张张看了过去。',
    '跑完再回来吃蛋糕': '两岁生日时，你迎风跑了一大圈，又自己掉头回到亮着灯的家。',
  },
  'adult-region-duty': {
    '稳稳完成任务': '到了熟悉的地方，你按学过的步骤把事情做完，再回到主人身边。',
    '回头叫主人一起': '做熟悉的事情时，你走了两步又停下来，等主人靠近才继续往前。',
  },
  'adult-old-friend': {
    '上前碰碰鼻子': '再遇见熟悉的伙伴，你们轻轻碰了碰鼻子，又低头闻起同一根树枝。',
    '并肩走一小段': '再遇见熟悉的伙伴，你们没有急着玩闹，并肩把熟悉的小路走了一段。',
  },
  'adult-guide-younger': {
    '慢慢做给它看': '你把自己学过的小事，慢慢做给年轻小狗看。',
    '等它自己靠近': '年轻小狗绕着你闻时，你趴在原地等，把靠近的距离留给了它。',
  },
  'adult-six-years': {
    '陪主人看旧照片': '六岁生日那天，你趴在主人身边看旧照片，闻过屏幕，也闻了闻主人的手。',
    '一起出门走走': '六岁生日那天，你和主人走上熟悉的小路，仍然会在前面快两步，再回头等一等。',
  },
}

function observationFor(entry: HistoryEntry) {
  return CHOICE_OBSERVATIONS[entry.eventId]?.[entry.choice]
    ?? `最近在「${entry.title}」这件小事里，你选择了“${entry.choice}”。`
}

export function lifeProfileFor(game: Pick<GameState, 'growthAge' | 'history'>) {
  if (game.history.length === 0) return null
  const stage = growthStageForAge(game.growthAge)
  const currentStageEntry = [...game.history].reverse().find((entry) => growthStageForAge(entry.age).id === stage.id)
  const entry = currentStageEntry ?? game.history[game.history.length - 1]
  return {
    stage: stage.label,
    text: `${STAGE_PROFILES[stage.id] ?? STAGE_PROFILES.companionship}${observationFor(entry)}`,
  }
}
