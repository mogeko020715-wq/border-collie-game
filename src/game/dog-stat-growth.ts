import { GROWTH_STAGES, growthStageForAge } from './dog-growth'
import type { StatKey, Stats } from './dog-story'

export interface StatGrowth {
  level: number
  progress: number
}

export type StatGrowthState = Record<StatKey, StatGrowth>

const LEVEL_PROGRESS = 40
const STAT_KEYS: StatKey[] = ['health', 'mood', 'bond', 'wit', 'courage', 'mischief', 'social']

export function createInitialStatGrowth(stats: Stats): StatGrowthState {
  const growth = {} as StatGrowthState
  for (const key of STAT_KEYS) growth[key] = { level: Math.max(1, Math.round(stats[key] / 20)), progress: 0 }
  return growth
}

export function normalizeStatGrowth(value: unknown, stats: Stats): StatGrowthState | null {
  if (value === undefined) return createInitialStatGrowth(stats)
  if (!value || typeof value !== 'object') return null
  const source = value as Partial<Record<StatKey, StatGrowth>>
  const growth = {} as StatGrowthState
  for (const key of STAT_KEYS) {
    const item = source[key]
    if (!item || !Number.isInteger(item.level) || item.level < 1 || item.level > 100 || !Number.isInteger(item.progress) || item.progress < 0 || item.progress >= LEVEL_PROGRESS) return null
    growth[key] = { level: item.level, progress: item.progress }
  }
  return growth
}

export function advanceStatGrowth(growth: StatGrowthState, effect: Partial<Stats>): StatGrowthState {
  const next = { ...growth }
  for (const key of STAT_KEYS) {
    const gain = Math.max(0, effect[key] ?? 0)
    if (gain === 0) continue
    let level = growth[key].level
    let progress = growth[key].progress + gain
    while (progress >= LEVEL_PROGRESS) {
      level += 1
      progress -= LEVEL_PROGRESS
    }
    next[key] = { level, progress }
  }
  return next
}

function stageIndex(age: number) {
  return GROWTH_STAGES.findIndex((stage) => stage.id === growthStageForAge(age).id)
}

export function applyAgeMastery(stats: Stats, growth: StatGrowthState, fromAge: number, toAge: number) {
  const previousStage = stageIndex(fromAge)
  const nextStage = stageIndex(toAge)
  if (nextStage <= previousStage) return { stats, delta: {} as Partial<Stats>, changed: false }
  const factor = Math.pow(0.88, nextStage - previousStage)
  const next = { ...stats }
  const delta: Partial<Stats> = {}
  for (const key of STAT_KEYS) {
    const floor = Math.min(60, 12 + growth[key].level * 4)
    const value = Math.min(stats[key], Math.max(floor, Math.round(stats[key] * factor)))
    next[key] = value
    if (value !== stats[key]) delta[key] = value - stats[key]
  }
  return { stats: next, delta, changed: Object.keys(delta).length > 0 }
}
