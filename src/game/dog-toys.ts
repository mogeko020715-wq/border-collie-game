import type { GameState } from './dog-story'
import { IS_DEMO } from './edition'

export type ToyCategory = '毛茸茸家族' | '咔哧咔哧磨牙'
export type ToyAppearance = 'new' | 'familiar' | 'shared'
export type ToySourceKind = 'story' | 'companion' | 'legacy'

export interface ToyOrigin {
  kind: ToySourceKind
  lifeId?: string
  eventId?: string
  choice?: string
  age?: number
}

export interface ToyRecord {
  id: string
  toyId: string
  appearance: ToyAppearance
  origin: ToyOrigin
}

export interface ToyDefinition {
  id: string
  name: string
  keepsakeId: string
  category: ToyCategory
  description: string
}

export const TOY_DEFINITIONS: ToyDefinition[] = [
  { id: 'yellow-duck', name: '小黄鸭', keepsakeId: '第一只小黄鸭', category: '毛茸茸家族', description: '软乎乎的黄色小鸭，适合抱着，也适合一起玩。' },
  { id: 'blue-bone', name: '蓝色塑料骨头', keepsakeId: '和前辈共享的塑料骨头', category: '咔哧咔哧磨牙', description: '耐咬的蓝色骨头，前辈愿意把另一头让出来。' },
]

const APPEARANCE_RANK: Record<ToyAppearance, number> = { new: 0, familiar: 1, shared: 2 }

export function toyDefinitionFor(toyId: string) {
  return TOY_DEFINITIONS.find((toy) => toy.id === toyId)
}

export function toyForKeepsake(keepsakeId: string) {
  return TOY_DEFINITIONS.find((toy) => toy.keepsakeId === keepsakeId)
}

function toyRecordId(toyId: string, origin: ToyOrigin) {
  return `${origin.lifeId ?? 'legacy'}:${toyId}`
}

export function addToyToCollection(collection: ToyRecord[], toyId: string, appearance: ToyAppearance, origin: ToyOrigin): ToyRecord[] {
  const definition = toyDefinitionFor(toyId)
  if (!definition || IS_DEMO) return collection
  const id = toyRecordId(toyId, origin)
  const existing = collection.find((toy) => toy.id === id)
  if (!existing) return [...collection, { id, toyId, appearance, origin }]
  if (APPEARANCE_RANK[appearance] <= APPEARANCE_RANK[existing.appearance]) return collection
  return collection.map((toy) => toy.id === id ? { ...toy, appearance } : toy)
}

export function toysFromGameHistory(game: Pick<GameState, 'lifeId' | 'keepsakes' | 'history'>): ToyRecord[] {
  if (IS_DEMO) return []
  return game.keepsakes.reduce<ToyRecord[]>((collection, keepsakeId) => {
    const definition = toyForKeepsake(keepsakeId)
    if (!definition) return collection
    const history = game.history.find((entry) => entry.keepsake === keepsakeId)
    return addToyToCollection(collection, definition.id, 'familiar', {
      kind: history ? 'story' : 'legacy',
      lifeId: history ? game.lifeId : undefined,
      eventId: history?.eventId,
      choice: history?.choice,
      age: history?.age,
    })
  }, [])
}

export function mergeToyCollections(...collections: (ToyRecord[] | undefined)[]): ToyRecord[] {
  if (IS_DEMO) return []
  return collections.flatMap((collection) => collection ?? []).reduce<ToyRecord[]>((merged, toy) => addToyToCollection(merged, toy.toyId, toy.appearance, toy.origin), [])
}

export function normalizeToyRecords(value: unknown): ToyRecord[] {
  if (!Array.isArray(value) || IS_DEMO) return []
  const records = value.flatMap((candidate): ToyRecord[] => {
    if (!candidate || typeof candidate !== 'object') return []
    const toy = candidate as Partial<ToyRecord>
    if (typeof toy.toyId !== 'string' || !toyDefinitionFor(toy.toyId)) return []
    if (toy.appearance !== 'new' && toy.appearance !== 'familiar' && toy.appearance !== 'shared') return []
    const origin = toy.origin as Partial<ToyOrigin> | undefined
    if (!origin || (origin.kind !== 'story' && origin.kind !== 'companion' && origin.kind !== 'legacy')) return []
    return [{
      id: typeof toy.id === 'string' && toy.id ? toy.id : toyRecordId(toy.toyId, origin as ToyOrigin),
      toyId: toy.toyId,
      appearance: toy.appearance,
      origin: {
        kind: origin.kind,
        lifeId: typeof origin.lifeId === 'string' ? origin.lifeId : undefined,
        eventId: typeof origin.eventId === 'string' ? origin.eventId : undefined,
        choice: typeof origin.choice === 'string' ? origin.choice : undefined,
        age: typeof origin.age === 'number' && Number.isFinite(origin.age) ? origin.age : undefined,
      },
    }]
  })
  return mergeToyCollections(records)
}

export function toyOriginLabel(toy: ToyRecord, currentLifeId?: string) {
  if (toy.origin.kind === 'legacy') return '旧日收藏 · 来源待补充'
  if (toy.origin.kind === 'companion') return '伙伴共享'
  if (toy.origin.lifeId && toy.origin.lifeId === currentLifeId) return '这一世获得'
  return '从旧玩具箱取出来'
}
