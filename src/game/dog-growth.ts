import { IS_DEMO } from './edition'
import type { GameState } from './dog-story'

export interface StageAchievement {
  id: string
  title: string
  description: string
  keepsake: string
}

export interface GrowthStage {
  id: string
  label: string
  minAge: number
  maxAge: number
  achievement: StageAchievement
}

export const GROWTH_STAGES: GrowthStage[] = [
  {
    id: 'puppy', label: '幼年起步', minAge: 0, maxAge: 6,
    achievement: { id: 'puppy-graduate', title: '奶狗毕业章', description: '完成免疫、三次幼年选择和第一枚性格标签。', keepsake: '一枚奶狗毕业章' },
  },
  {
    id: 'first-year', label: '一岁探索', minAge: 7, maxAge: 12,
    achievement: { id: 'first-year-explorer', title: '一岁探索章', description: '认识朋友、收藏纪念，并迎来一岁生日。', keepsake: '一枚一岁探索章' },
  },
  {
    id: 'young-adult', label: '两岁成长', minAge: 13, maxAge: 24,
    achievement: { id: 'young-adult-graduate', title: '两岁成长章', description: '完成成年随行、成长洗澡和两岁纪念。', keepsake: '一枚两岁成长章' },
  },
  {
    id: 'responsibility', label: '责任与担当', minAge: 25, maxAge: 48,
    achievement: { id: 'responsibility-graduate', title: '可靠担当章', description: '完成独立生活、地区责任和天气值班。', keepsake: '一枚可靠担当章' },
  },
  {
    id: 'companionship', label: '岁月同行', minAge: 49, maxAge: 72,
    achievement: { id: 'companionship-graduate', title: '岁月同行章', description: '完成旧友重逢、伙伴引导和六岁纪念。', keepsake: '一枚岁月同行章' },
  },
]

export function growthStageForAge(age: number) {
  return GROWTH_STAGES.find((stage) => age >= stage.minAge && age <= stage.maxAge) ?? GROWTH_STAGES[GROWTH_STAGES.length - 1]
}

export function achievementForId(id: string) {
  return GROWTH_STAGES.map((stage) => stage.achievement).find((achievement) => achievement.id === id)
}

export function displayAchievementIdsFor(game: GameState) {
  if (!IS_DEMO) return game.achievements
  const unlocked: string[] = []
  const vaccinations = game.history.filter(entry => entry.eventId.includes('vaccine')).length
  if (vaccinations >= 2 && game.history.filter(entry => entry.age <= 6).length >= 3 && game.personalityTags.length >= 1) unlocked.push('puppy-graduate')
  if (game.friends >= 1 && game.keepsakes.length >= 1 && game.history.some(entry => entry.eventId === 'birthday')) unlocked.push('first-year-explorer')
  if (game.phase === 'ending' && vaccinations >= 2 && game.friends >= 1 && game.keepsakes.length >= 1) unlocked.push('young-adult-graduate')
  return unlocked
}

export const ACHIEVEMENT_KEEPSAKE_IDS = GROWTH_STAGES.map((stage) => stage.achievement.keepsake)
