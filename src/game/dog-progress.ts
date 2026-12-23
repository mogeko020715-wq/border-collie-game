import { ALL_EVENTS, endingFor, PERSONALITY_KEYS } from './dog-story'
import type { GameState, HomeKey, PersonalityKey } from './dog-story'
import { KEEPSAKES } from './dog-keepsakes'
import { STORAGE_SUFFIX } from './edition'

export const LEGACY_STORAGE_KEY = `border-collie-legacy-v1${STORAGE_SUFFIX}`
const MAX_ENDING_RECORDS = 12

export interface EndingRecord {
  id: string
  name: string
  home: HomeKey
  title: string
  completedAt: string
  friends: number
  keepsakes: number
}

export interface LegacyState {
  version: 1
  unlocked: string[]
  endings: EndingRecord[]
  personalities: PersonalityKey[]
  keepsakes: string[]
}

export function createEmptyLegacy(): LegacyState {
  return { version: 1, unlocked: [], endings: [], personalities: [], keepsakes: [] }
}

export function mergeGameIntoLegacy(legacy: LegacyState, game: GameState): LegacyState {
  const unlocked = [...new Set([
    ...legacy.unlocked,
    ...game.unlocked,
    ...game.history.map((entry) => entry.eventId),
  ])].filter((id) => ALL_EVENTS.some((event) => event.id === id))

  const personalities = [...new Set([...legacy.personalities, ...game.personalityTags])]
  const keepsakes = [...new Set([...legacy.keepsakes, ...game.keepsakes])]

  let endings = legacy.endings
  if (game.phase === 'ending') {
    const ending = endingFor(game)
    const id = game.lifeId ?? `${game.name}-${game.home}-${game.history.length}-${ending.title}`
    if (!endings.some((record) => record.id === id)) {
      endings = [{
        id,
        name: game.name,
        home: game.home,
        title: ending.title,
        completedAt: new Date().toISOString(),
        friends: game.friends,
        keepsakes: game.keepsakes.length,
      }, ...endings].slice(0, MAX_ENDING_RECORDS)
    }
  }

  if (unlocked.length === legacy.unlocked.length && personalities.length === legacy.personalities.length && keepsakes.length === legacy.keepsakes.length && endings === legacy.endings) return legacy
  return { ...legacy, unlocked, endings, personalities, keepsakes }
}

export function parseLegacy(raw: string | null): LegacyState {
  if (!raw) return createEmptyLegacy()
  try {
    const value = JSON.parse(raw) as Partial<LegacyState>
    if (value.version !== 1) return createEmptyLegacy()
    const unlocked = Array.isArray(value.unlocked)
      ? [...new Set(value.unlocked.filter((id): id is string => typeof id === 'string' && ALL_EVENTS.some((event) => event.id === id)))]
      : []
    const endings = Array.isArray(value.endings)
      ? value.endings.filter(isEndingRecord).slice(0, MAX_ENDING_RECORDS)
      : []
    const personalities = Array.isArray(value.personalities)
      ? [...new Set(value.personalities.filter((tag): tag is PersonalityKey => PERSONALITY_KEYS.includes(tag as PersonalityKey)))]
      : []
    const keepsakes = Array.isArray(value.keepsakes)
      ? [...new Set(value.keepsakes.filter((id) => KEEPSAKES.some((keepsake) => keepsake.id === id)))]
      : []
    return { version: 1, unlocked, endings, personalities, keepsakes }
  } catch {
    return createEmptyLegacy()
  }
}

function isEndingRecord(value: unknown): value is EndingRecord {
  if (!value || typeof value !== 'object') return false
  const record = value as Partial<EndingRecord>
  return typeof record.id === 'string' &&
    typeof record.name === 'string' &&
    typeof record.title === 'string' &&
    typeof record.completedAt === 'string' &&
    ['city', 'country', 'grassland'].includes(record.home ?? '') &&
    typeof record.friends === 'number' && Number.isFinite(record.friends) &&
    typeof record.keepsakes === 'number' && Number.isFinite(record.keepsakes)
}
