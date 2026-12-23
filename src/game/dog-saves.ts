import { parseSavedGame } from './dog-story'
import type { GameState } from './dog-story'
import { parseLegacy } from './dog-progress'
import type { LegacyState } from './dog-progress'
import { readStorage } from './dog-storage'
import { STORAGE_SUFFIX } from './edition'

export const SAVE_SLOTS_STORAGE_KEY = `border-collie-test-saves-v1${STORAGE_SUFFIX}`
export const SAVE_SLOT_IDS = ['slot-1', 'slot-2', 'slot-3'] as const
export type SaveSlotId = typeof SAVE_SLOT_IDS[number]

export interface SaveBundle {
  format: 'border-collie-save'
  version: 1
  savedAt: string
  game: GameState
  legacy: LegacyState
}

export type SaveSlots = Partial<Record<SaveSlotId, SaveBundle>>

export function createSaveBundle(game: GameState, legacy: LegacyState): SaveBundle {
  return {
    format: 'border-collie-save',
    version: 1,
    savedAt: new Date().toISOString(),
    game,
    legacy,
  }
}

export function parseSaveBundle(raw: string): SaveBundle | null {
  try {
    const value = JSON.parse(raw) as Partial<SaveBundle>
    if (!value || typeof value !== 'object') return null
    if (value.format !== 'border-collie-save' || value.version !== 1 || typeof value.savedAt !== 'string') return null
    if (!value.legacy || value.legacy.version !== 1 || !Array.isArray(value.legacy.unlocked) || !Array.isArray(value.legacy.endings)) return null
    const game = parseSavedGame(JSON.stringify(value.game))
    if (!game) return null
    const legacy = parseLegacy(JSON.stringify(value.legacy))
    return { format: 'border-collie-save', version: 1, savedAt: value.savedAt, game, legacy }
  } catch {
    return null
  }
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
