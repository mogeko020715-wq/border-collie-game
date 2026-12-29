import { ALL_EVENTS, buildDeck, continueStory, currentEvent, EDITION_EVENTS, parseSavedGame } from './dog-story'
import type { GameState } from './dog-story'
import { parseLegacy } from './dog-progress'
import type { LegacyState } from './dog-progress'
import { readStorage } from './dog-storage'
import { EDITION, IS_DEMO, STORAGE_SUFFIX } from './edition'
import type { Edition } from './edition'

export const SAVE_SLOTS_STORAGE_KEY = `border-collie-test-saves-v1${STORAGE_SUFFIX}`
export const SAVE_SLOT_IDS = ['slot-1', 'slot-2', 'slot-3'] as const
export type SaveSlotId = typeof SAVE_SLOT_IDS[number]

export interface SaveBundle {
  format: 'border-collie-save'
  version: 1
  savedAt: string
  edition?: Edition
  game: GameState
  legacy: LegacyState
}

export type SaveSlots = Partial<Record<SaveSlotId, SaveBundle>>

export function createSaveBundle(game: GameState, legacy: LegacyState): SaveBundle {
  return {
    format: 'border-collie-save',
    version: 1,
    savedAt: new Date().toISOString(),
    edition: EDITION,
    game,
    legacy,
  }
}

export function parseSaveBundle(raw: string): SaveBundle | null {
  try {
    const value = JSON.parse(raw) as Partial<SaveBundle>
    if (!value || typeof value !== 'object') return null
    if (value.format !== 'border-collie-save' || value.version !== 1 || typeof value.savedAt !== 'string') return null
    if (value.edition !== undefined && value.edition !== 'demo' && value.edition !== 'full') return null
    if (IS_DEMO && value.edition === 'full') return null
    if (!value.legacy || value.legacy.version !== 1 || !Array.isArray(value.legacy.unlocked) || !Array.isArray(value.legacy.endings)) return null
    if (IS_DEMO && value.legacy.unlocked.some((id) => !EDITION_EVENTS.some((event) => event.id === id))) return null
    const game = parseSavedGame(JSON.stringify(value.game))
    if (!game) return null
    const legacy = parseLegacy(JSON.stringify(value.legacy))
    return { format: 'border-collie-save', version: 1, savedAt: value.savedAt, edition: value.edition, game, legacy }
  } catch {
    return null
  }
}

function continuationAfterTwoYears(game: GameState) {
  return buildDeck(game).filter((id) => {
    return (ALL_EVENTS.find((event) => event.id === id)?.age ?? 0) > 24 && !game.deck.includes(id)
  })
}

export function upgradeDemoBundle(bundle: SaveBundle): SaveBundle | null {
  if (bundle.edition !== 'demo' || bundle.game.phase !== 'ending' || currentEvent(bundle.game).id !== 'adult-two-years') return null
  const continuation = continuationAfterTwoYears(bundle.game)
  if (continuation.length === 0) return null
  const deck = [...bundle.game.deck, ...continuation]
  const game = continueStory({ ...bundle.game, deck, phase: 'result' })
  if (game.phase !== 'story') return null
  return {
    ...bundle,
    edition: 'full',
    game,
  }
}

export function upgradeFullSave(game: GameState, legacy: LegacyState) {
  const unchanged = { game, legacy, upgraded: false }
  if (IS_DEMO || game.deck[game.deck.length - 1] !== 'adult-two-years') return unchanged
  if (game.deck.some((id) => (ALL_EVENTS.find((event) => event.id === id)?.age ?? 0) > 24)) return unchanged
  if (game.phase === 'ending' && (game.eventIndex !== game.deck.length - 1 || currentEvent(game).id !== 'adult-two-years')) return unchanged
  const continuation = continuationAfterTwoYears(game)
  if (continuation.length === 0) return unchanged
  const deck = [...game.deck, ...continuation]
  if (game.phase !== 'ending') return { game: { ...game, deck }, legacy, upgraded: true }
  const continued = continueStory({ ...game, deck, phase: 'result' })
  if (continued.phase !== 'story') return unchanged
  const endings = game.lifeId ? legacy.endings.filter((record) => record.id !== game.lifeId) : legacy.endings
  return { game: continued, legacy: { ...legacy, endings }, upgraded: true }
}

export function loadSaveSlots(): SaveSlots {
  try {
    const value = JSON.parse(readStorage(SAVE_SLOTS_STORAGE_KEY) ?? '{}') as SaveSlots
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
    const slots: SaveSlots = {}
    for (const id of SAVE_SLOT_IDS) {
      const candidate = value[id]
      if (!candidate) continue
      const bundle = parseSaveBundle(JSON.stringify(candidate))
      if (bundle) slots[id] = bundle
    }
    return slots
  } catch {
    return {}
  }
}
