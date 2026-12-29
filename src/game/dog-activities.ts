import { currentEvent, makeChoice } from './dog-story'
import { dogMentorFor } from './dog-relationships'
import { householdCompanionsFor } from './dog-companions'
import { activityForChoice, outcomeBelongsToActivity } from './dog-activity-data'
export { activityForChoice } from './dog-activity-data'
import type { CompanionActivityContext, CompanionActivityId } from './dog-activity-data'
import type { GameState } from './dog-story'

function partnerIdForActivity(game: GameState, activityId: CompanionActivityId) {
  if (activityId === 'owner-touch') return 'owner'
  if (activityId === 'cat-approach') return householdCompanionsFor(game, true).find((companion) => companion.species === 'cat')?.id ?? ''
  return dogMentorFor(game)?.id ?? ''
}

export function activityPreferenceFor(activityId: CompanionActivityId, activityOutcomeId: string) {
  return outcomeBelongsToActivity(activityId, activityOutcomeId) ? activityOutcomeId : undefined
}

export function activityContextFor(game: GameState, activityId: CompanionActivityId, sourceChoiceId: string, activityOutcomeId: string): CompanionActivityContext | undefined {
  const event = currentEvent(game)
  const partnerId = partnerIdForActivity(game, activityId)
  const preferenceId = activityPreferenceFor(activityId, activityOutcomeId)
  if (activityForChoice(event.id, sourceChoiceId) !== activityId) return undefined
  if (!partnerId || !preferenceId || event.choices(game).every((choice) => choice.id !== sourceChoiceId)) return undefined
  return {
    activityId,
    activityOutcomeId: preferenceId,
    partnerId,
    sourceEventId: event.id,
    sourceChoiceId,
    age: event.age,
  }
}

function appendActivityResult(game: GameState, context: CompanionActivityContext): GameState {
  const preferenceExists = game.companionPreferences.some((record) => record.partnerId === context.partnerId && record.preferenceId === context.activityOutcomeId)
  const memoryId = `${context.activityId}-${context.partnerId}-${context.sourceEventId}`
  const memoryExists = game.companionMemories.some((memory) => memory.id === memoryId)
  const companionPreferences = preferenceExists
    ? game.companionPreferences
    : [...game.companionPreferences, { partnerId: context.partnerId, preferenceId: context.activityOutcomeId, sourceEventId: context.sourceEventId, age: context.age }]
  const companionMemories = memoryExists
    ? game.companionMemories
    : [...game.companionMemories, { id: memoryId, partnerId: context.partnerId, activityId: context.activityId, sourceEventId: context.sourceEventId, age: context.age, preferenceId: context.activityOutcomeId }]
  const newPreference = !preferenceExists
  const newMemory = !memoryExists
  return {
    ...game,
    companionPreferences,
    companionMemories,
    lastCompanionActivity: newPreference || newMemory
      ? { ...context, preferenceId: context.activityOutcomeId, newPreference, memoryId: newMemory ? memoryId : undefined }
      : undefined,
  }
}

export function completeActivity(game: GameState, choiceId: string, activityOutcomeId: string): GameState {
  if (game.phase !== 'story') return game
  const activityId = activityForChoice(currentEvent(game).id, choiceId)
  if (!activityId) return game
  const context = activityContextFor(game, activityId, choiceId, activityOutcomeId)
  if (!context) return game
  const nextGame = makeChoice(game, choiceId)
  if (nextGame.phase !== 'result') return nextGame
  return appendActivityResult(nextGame, context)
}

export function skipActivity(game: GameState, choiceId: string): GameState {
  if (game.phase !== 'story') return game
  const activityId = activityForChoice(currentEvent(game).id, choiceId)
  if (!activityId || !partnerIdForActivity(game, activityId)) return game
  return makeChoice(game, choiceId)
}
