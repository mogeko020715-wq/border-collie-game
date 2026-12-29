import { householdCompanionsFor } from './dog-companions'
import type { HouseholdCompanion } from './dog-companions'
import type { GameState } from './dog-story'
import { IS_DEMO } from './edition'
import { addToyToCollection, toyDefinitionFor } from './dog-toys'

export type CompanionActionId = 'play' | 'accompany' | 'gift'

export interface CompanionInteraction {
  id: string
  companionId: string
  actionId: CompanionActionId
  age: number
  toyId?: string
}

export interface CompanionAction {
  id: CompanionActionId
  label: string
  hint: string
}

const COMPANION_ACTION_MIN_AGE: Record<CompanionActionId, number> = {
  accompany: 0,
  play: 24,
  gift: 60,
}

const COMPANION_ACTION_WAIT_REASON: Partial<Record<CompanionActionId, string>> = {
  play: '再等等，先熟悉彼此的日常。',
  gift: '再等等，先把喜欢的味道和玩具记熟。',
}

export function companionActionFor(companion: HouseholdCompanion, actionId: CompanionActionId): CompanionAction {
  if (companion.species === 'cat') {
    if (actionId === 'play') return { id: actionId, label: '玩一会儿布偶', hint: '给它一点自己出爪的空间' }
    if (actionId === 'accompany') return { id: actionId, label: '一起晒晒太阳', hint: '不勉强它靠近' }
    return { id: actionId, label: '送一条小鱼干', hint: '放在它熟悉的碗边' }
  }
  if (actionId === 'play') return { id: actionId, label: '邀请它拔河', hint: '塑料骨头一人一头' }
  if (actionId === 'accompany') return { id: actionId, label: '靠着它歇一会儿', hint: '今天不比赛' }
  return { id: actionId, label: '分享一件玩具', hint: '把自己喜欢的也分给它' }
}

export function companionActionsFor(companion: HouseholdCompanion) {
  return (['play', 'accompany', 'gift'] as CompanionActionId[]).map((actionId) => companionActionFor(companion, actionId))
}

export function interactionIdFor(companionId: string, actionId: CompanionActionId) {
  return `${companionId}:${actionId}`
}

export function companionInteractionFor(game: GameState, interactionId: string) {
  return game.companionInteractions.find((interaction) => interaction.id === interactionId)
}

export function interactionAvailabilityFor(game: GameState, companion: HouseholdCompanion, actionId: CompanionActionId) {
  if (IS_DEMO) return { available: false, reason: '同住互动只在完整版开放。' }
  if (companionInteractionFor(game, interactionIdFor(companion.id, actionId))) return { available: true, reason: '' }
  if (game.growthAge < COMPANION_ACTION_MIN_AGE[actionId]) {
    return { available: false, reason: COMPANION_ACTION_WAIT_REASON[actionId] ?? '再等等，先陪它过几天安静日子。' }
  }
  if (actionId === 'gift' && companion.species === 'dog' && game.toys.length === 0) {
    return { available: false, reason: '先找到一件可以分享的玩具。' }
  }
  return { available: true, reason: '' }
}

export function performCompanionInteraction(game: GameState, companion: HouseholdCompanion, actionId: CompanionActionId): GameState {
  if (IS_DEMO || !interactionAvailabilityFor(game, companion, actionId).available) return game
  const id = interactionIdFor(companion.id, actionId)
  if (companionInteractionFor(game, id)) return game

  let toys = game.toys
  let toyId: string | undefined
  if (companion.species === 'dog' && actionId === 'play') toyId = 'blue-bone'
  if (companion.species === 'cat' && actionId === 'play') toyId = 'yellow-duck'
  if (companion.species === 'dog' && actionId === 'gift') toyId = game.favoriteToyId ?? game.toys[0]?.toyId

  if (toyId && actionId === 'gift') {
    toys = addToyToCollection(toys, toyId, 'shared', {
      kind: 'companion',
      lifeId: game.lifeId,
      eventId: id,
      choice: companionActionFor(companion, actionId).label,
      age: game.growthAge,
    })
  }

  return {
    ...game,
    toys,
    companionInteractions: [...game.companionInteractions, { id, companionId: companion.id, actionId, age: game.growthAge, toyId }],
  }
}

export function companionInteractionResult(game: GameState, interaction: CompanionInteraction) {
  const companion = householdCompanionsFor(game).find((item) => item.id === interaction.companionId)
  if (!companion) return '这段相处已经好好收起来了。'
  if (companion.species === 'dog') {
    if (interaction.actionId === 'play') return `${companion.name}咬住塑料骨头的另一头，你往后一拉，它就往前送。玩到后来，它把骨头放在你们中间，等着你开始下一回合。`
    if (interaction.actionId === 'accompany') return `你靠着${companion.name}趴下来。它没有抢着去玩，只把下巴放在前爪上。屋子里安静了一会儿，你们的呼吸慢慢合上了。`
    const toy = interaction.toyId ? toyDefinitionFor(interaction.toyId) : undefined
    return `你把${toy?.name ?? '喜欢的玩具'}推给${companion.name}。它闻了闻，又轻轻推回你这边，最后你们把玩具放在中间，谁想玩了就一起凑过来。`
  }
  if (interaction.actionId === 'play') return `你把小黄鸭在窗台上慢慢拖了一小段，${companion.name}盯着看了几眼，伸爪按住鸭子的翅膀。你停一下，它也停一下，游戏节奏刚好。`
  if (interaction.actionId === 'accompany') return `你在窗台边坐下，没有伸手去抱。过了一会儿，${companion.name}自己挪近一点，尾巴在身后绕了个圈，陪你一起晒太阳。`
  return `你把小鱼干放在${companion.name}熟悉的碗边，退后半步。它先闻了闻，再抬头看你一眼，这才慢慢吃起来。`
}

export function companionStageFor(game: GameState, companionId: string) {
  const count = Math.min(3, game.companionInteractions.filter((interaction) => interaction.companionId === companionId).length)
  return `相处记录 ${count}/3`
}

export function companionPlaySceneAvailable(game: GameState, companionId: string) {
  if (companionInteractionFor(game, interactionIdFor(companionId, 'play'))) return true
  return game.history.some((entry) => entry.eventId === 'mentor-reunion' && entry.choice === '邀请它追一次玩具')
}

export function normalizeCompanionInteractions(value: unknown): CompanionInteraction[] {
  if (!Array.isArray(value) || IS_DEMO) return []
  const interactions = value.flatMap((candidate): CompanionInteraction[] => {
    if (!candidate || typeof candidate !== 'object') return []
    const interaction = candidate as Partial<CompanionInteraction>
    if (typeof interaction.companionId !== 'string' || !interaction.companionId) return []
    if (interaction.actionId !== 'play' && interaction.actionId !== 'accompany' && interaction.actionId !== 'gift') return []
    if (typeof interaction.age !== 'number' || !Number.isFinite(interaction.age)) return []
    return [{
      id: typeof interaction.id === 'string' && interaction.id ? interaction.id : interactionIdFor(interaction.companionId, interaction.actionId),
      companionId: interaction.companionId,
      actionId: interaction.actionId,
      age: interaction.age,
      toyId: typeof interaction.toyId === 'string' && toyDefinitionFor(interaction.toyId) ? interaction.toyId : undefined,
    }]
  })
  return [...new Map(interactions.map((interaction) => [interaction.id, interaction])).values()]
}
