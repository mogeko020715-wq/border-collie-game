import { endingFor, growthGoalsFor, HOME_META, PERSONALITY_META } from './dog-story'
import type { GameState, HistoryEntry, PersonalityKey } from './dog-story'
import type { LegacyState } from './dog-progress'

export const PERSONALITY_ACCENTS: Record<PersonalityKey, string> = {
  careful: '#687b83',
  foodie: '#b38a3c',
  smart: '#4d6f68',
  playful: '#a26748',
  attached: '#a45242',
  social: '#4f7d73',
  brave: '#536f56',
  happy: '#b38a3c',
}

const PERSONALITY_ADJECTIVES: Record<PersonalityKey, string> = {
  careful: '谨慎细心',
  foodie: '爱吃快乐',
  smart: '聪明机灵',
  playful: '顽皮有趣',
  attached: '黏人温暖',
  social: '热情友善',
  brave: '勇敢好奇',
  happy: '快乐明亮',
}

const HOME_KEYWORDS = {
  city: '城市探索者',
  country: '乡村生活家',
  grassland: '草原小向导',
}

const HOME_QUOTES = {
  city: '梧桐里的车笛还会响，街角公园的朋友也还记得你。',
  country: '稻田边还是那阵风，田埂尽头总有主人在等你。',
  grassland: '风还是一样大，你已经能沿着小路跑在前面，再回头等主人。',
}

const HOME_QUOTES_WITHOUT_FRIENDS = {
  city: '梧桐里的车笛还会响，你已经认得回家的那扇门。',
  country: '稻田边还是那阵风，田埂尽头的家总是暖的。',
  grassland: '风还是一样大，你已经能沿着小路跑回家。',
}

const PERSONALITY_EVENTS = new Set(['vaccine-boost', 'birthday', 'bath-adult'])

interface EndingMoment {
  id: string
  age: number
  kind: string
  title: string
  choice: string
  keepsake?: string
}

export function endingPresentationFor(game: GameState, legacy: LegacyState) {
  const archivedTitle = legacy.endings.find((record) => record.id === game.lifeId)?.title
  const ending = endingFor(game, archivedTitle)
  const goals = growthGoalsFor(game)
  const nextGoal = goals.find((goal) => !goal.complete)
  const personalityTitles = game.personalityTags.map((tag) => PERSONALITY_META[tag].title)
  const keywords = [...new Set([...personalityTitles, ending.title, HOME_KEYWORDS[game.home]])].slice(0, 3)
  const adjectives = game.personalityTags.map((tag) => PERSONALITY_ADJECTIVES[tag])
  const summary = adjectives.length > 0
    ? `你${adjectives.slice(0, 2).join('、')}。${ending.text}`
    : ending.text
  const keepsake = game.keepsakes[game.keepsakes.length - 1]
  const homeQuotes = game.friends > 0 ? HOME_QUOTES : HOME_QUOTES_WITHOUT_FRIENDS

  return {
    ending,
    headline: `在${HOME_META[game.home].short}长大的「${ending.title}」`,
    summary,
    keywords,
    moments: selectMoments(game.history),
    quote: `${homeQuotes[game.home]}${keepsake ? ` 盒子里还收着${keepsake}，打开时总要去闻一闻。` : ''}`,
    nextTitle: nextGoal ? '下次想完成的小事' : '今天先好好收好',
    nextText: nextGoal ? nextGoalText(nextGoal.id) : '这次想完成的小事，都做完了。',
  }
}

function nextGoalText(id: string) {
  if (id === 'vaccines') return '下次记得按时完成免疫，再健健康康地出门。'
  if (id === 'friend') return '下次遇见陌生小狗，可以试着碰一碰鼻子。'
  if (id === 'keepsake') return '下次路过那些小故事，留意能不能留下一件纪念。'
  return '下次继续往前走，看看还会遇见什么。'
}

function selectMoments(history: HistoryEntry[]): EndingMoment[] {
  const selected: { entry: HistoryEntry; kind: string }[] = []
  const add = (entry: HistoryEntry | undefined, kind: string) => {
    if (!entry || selected.some((item) => item.entry === entry)) return
    selected.push({ entry, kind })
  }

  add(history[0], '起点')
  const finalEntry = history[history.length - 1]
  const finalKind = finalEntry?.eventId === 'adult-two-years' ? '两岁纪念' : finalEntry?.eventId === 'adult-six-years' ? '六岁纪念' : '新章'
  add(finalEntry, finalKind)
  add(history.find((entry) => entry.keepsake), '收藏')
  add(history.find((entry) => entry.eventId === 'outing' && (entry.choice.includes('好朋狗') || entry.choice.includes('招呼'))), '友情')
  add(history.find((entry) => PERSONALITY_EVENTS.has(entry.eventId)), '性格')
  add(history.find((entry) => entry.eventId === 'birthday'), '生日')
  add(history.find((entry) => entry.eventId === 'bath-adult'), '成年')

  for (let index = history.length - 1; index >= 0 && selected.length < 3; index -= 1) {
    add(history[index], '小事')
  }

  return selected.slice(0, 3).map(({ entry, kind }) => ({
    id: `${entry.eventId}-${kind}`,
    age: entry.age,
    kind,
    title: entry.title,
    choice: entry.choice,
    keepsake: entry.keepsake,
  })).sort((left, right) => left.age - right.age)
}
