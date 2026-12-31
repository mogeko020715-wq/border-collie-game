import { growthGoalsFor } from './dog-story'
import type { GameState } from './dog-story'
import type { MusicId, SfxId } from './game-audio'
import type { SimpleActivityAction } from '../components/game/simple-activity-state'
import type { SimpleActivityId } from '../components/game/simple-activity-state'

export function musicForGame(game: GameState, playing: boolean): MusicId {
  if (playing) return 'c-pawprint-walk'
  if (game.phase === 'naming') return 'a2-wutong-duet'
  if (game.home === 'country') return 'b-countryside-wind'
  if (game.home === 'grassland') return 'd-clouds-over-grassland'
  return 'a2-wutong-duet'
}

export function resultFeedbackFor(before: GameState, after: GameState): SfxId | undefined {
  if (before === after) return undefined
  if (before.phase !== 'ending' && after.phase === 'ending') return 'ending-chime'
  if (before.phase !== 'story' || after.phase !== 'result') return undefined
  if (after.lastAchievement) return 'achievement-unlock'
  if (after.lastKeepsake === '会响的绿恐龙') return 'toy-squeak'
  if (after.lastKeepsake) return 'keepsake-unlock'
  if (after.lastPersonality) return 'personality-reveal'
  const previousGoals = new Set(growthGoalsFor(before).filter(goal => goal.complete).map(goal => goal.id))
  if (growthGoalsFor(after).some(goal => goal.complete && !previousGoals.has(goal.id))) return 'goal-complete'
  return undefined
}

export function simpleActivitySfx(activityId: SimpleActivityId, action: SimpleActivityAction): SfxId | undefined {
  if (activityId === 'name-wait' && action.outcomeId === 'name-wait-patience') return 'name-wait-paws'
  if (activityId === 'owner-touch' && ['owner-touch-chin', 'owner-touch-ear', 'owner-touch-back'].includes(action.outcomeId ?? '')) return 'owner-pat'
  if (activityId === 'cat-approach' && action.stepId === 'near') return 'cat-toy-place'
  return undefined
}
