import { householdCompanionsFor } from './dog-companions'
import type { GameState } from './dog-story'

export const DOG_MENTOR_EVENT_IDS = ['mentor-separation', 'mentor-reunion', 'mentor-rhythm'] as const

export function dogMentorFor(game: GameState) {
  return householdCompanionsFor(game).find(companion => companion.species === 'dog')
}

export function choiceInHistory(game: GameState, eventId: string) {
  return game.history.find(entry => entry.eventId === eventId)?.choice
}

export function relationshipNoteFor(game: GameState, eventId: string) {
  if (eventId === 'mentor-reunion') {
    const choice = choiceInHistory(game, 'mentor-separation')
    return choice ? `第一次分别时，你选择${choice}。` : undefined
  }
  if (eventId === 'mentor-rhythm') {
    const choice = choiceInHistory(game, 'mentor-reunion')
    return choice ? `重逢那天，你选择${choice}。` : undefined
  }
  return undefined
}
