import type { EventIdentity, StoryEvent } from './dog-story'

export type CompanionActivityId = 'dog-tug' | 'name-wait' | 'cat-approach' | 'owner-touch'

export const ACTIVITY_OUTCOMES = {
  'dog-tug': ['dog-tug-share', 'dog-tug-turn', 'dog-tug-rest'],
  'name-wait': ['name-wait-patience', 'name-wait-self-occupation'],
  'cat-approach': ['cat-approach-space', 'cat-approach-high-place'],
  'owner-touch': ['owner-touch-chin', 'owner-touch-ear', 'owner-touch-back', 'owner-touch-stop'],
} as const

export type CompanionActivityOutcomeId = typeof ACTIVITY_OUTCOMES[CompanionActivityId][number]

export interface CompanionActivityContext {
  activityId: CompanionActivityId
  activityOutcomeId: CompanionActivityOutcomeId
  partnerId: string
  sourceEventId: string
  sourceChoiceId: string
  age: number
}

export interface CompanionActivityResult extends CompanionActivityContext {
  preferenceId: string
  newPreference: boolean
  memoryId?: string
}

export type LastCompanionActivity = CompanionActivityResult

export interface CompanionPreference {
  partnerId: string
  preferenceId: string
  sourceEventId: string
  age: number
}

export interface CompanionMemory {
  id: string
  partnerId: string
  activityId: CompanionActivityId
  sourceEventId: string
  age: number
  preferenceId: string
}

export interface CompanionNormalizationContext {
  validEventIds: ReadonlySet<string>
  validPartnerIds: ReadonlySet<string>
  validDogPartnerIds: ReadonlySet<string>
  validCatPartnerIds: ReadonlySet<string>
  currentEventId?: string
}

const ACTIVITY_IDS: CompanionActivityId[] = ['dog-tug', 'name-wait', 'cat-approach', 'owner-touch']
const ACTIVITY_CHOICES: Record<string, CompanionActivityId> = {
  'mentor-reunion:play': 'dog-tug',
  'multi-dog-name-turns:wait': 'name-wait',
  'cat-slap:learn': 'cat-approach',
  'only-pet-bed-pleading:cuddle': 'owner-touch',
  'only-pet-bed-pleading:belly': 'owner-touch',
}

export function activityForChoice(eventId: string, choiceId: string) {
  return ACTIVITY_CHOICES[`${eventId}:${choiceId}`]
}

function isActivityId(value: unknown): value is CompanionActivityId {
  return typeof value === 'string' && ACTIVITY_IDS.includes(value as CompanionActivityId)
}

export function isActivityOutcomeId(value: unknown): value is CompanionActivityOutcomeId {
  return typeof value === 'string' && Object.values(ACTIVITY_OUTCOMES).some((outcomes) => (outcomes as readonly string[]).includes(value))
}

export function outcomeBelongsToActivity(activityId: CompanionActivityId, outcomeId: string): outcomeId is CompanionActivityOutcomeId {
  return (ACTIVITY_OUTCOMES[activityId] as readonly string[]).includes(outcomeId)
}

function activityForOutcome(outcomeId: string) {
  return ACTIVITY_IDS.find((activityId) => outcomeBelongsToActivity(activityId, outcomeId))
}

function sourceSupportsActivity(sourceEventId: string, activityId: CompanionActivityId) {
  return Object.entries(ACTIVITY_CHOICES).some(([choice, candidate]) => candidate === activityId && choice.startsWith(`${sourceEventId}:`))
}

function partnerMatchesActivity(activityId: CompanionActivityId, partnerId: string, context: CompanionNormalizationContext) {
  if (activityId === 'owner-touch') return partnerId === 'owner'
  if (activityId === 'cat-approach') return context.validCatPartnerIds.has(partnerId)
  return context.validDogPartnerIds.has(partnerId)
}

function isValidAge(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) >= 0 && (value as number) <= 72
}

function isValidRecordIdentity(record: { partnerId?: unknown; sourceEventId?: unknown; age?: unknown }, context: CompanionNormalizationContext) {
  return typeof record.partnerId === 'string' && context.validPartnerIds.has(record.partnerId) &&
    typeof record.sourceEventId === 'string' && context.validEventIds.has(record.sourceEventId) && isValidAge(record.age)
}

export function activityEventForIdentity(identity: EventIdentity, randomEvents: StoryEvent[]) {
  if (identity.litterTogether === false && identity.householdDogs > 1 && identity.householdCats === 0) return undefined
  const onlyPet = identity.householdDogs + identity.householdCats === 1
  const activityEventId = onlyPet ? 'only-pet-bed-pleading' : identity.householdCats > 0 ? 'cat-slap' : 'multi-dog-name-turns'
  return randomEvents.find((event) => event.id === activityEventId)
}

export function guaranteeActivityEvent(events: StoryEvent[], identity: EventIdentity, randomEvents: StoryEvent[]): StoryEvent[] {
  const activityEvent = activityEventForIdentity(identity, randomEvents)
  if (!activityEvent || events.some((event) => event.id === activityEvent.id)) return events
  const randomIndexes = events.flatMap((event, index) => event.pool === 'random' && !event.chainOnly ? [index] : [])
  const elasticIndex = randomIndexes[5]
  if (elasticIndex === undefined) return events

  const removedIds = new Set([events[elasticIndex].id])
  const followUpId = events[elasticIndex].followUpId
  if (followUpId) removedIds.add(followUpId)
  const retained = events.filter((event) => !removedIds.has(event.id))
  const retainedIds = new Set(retained.map((event) => event.id))
  const missingCount = events.length - retained.length
  const replacements = randomEvents.filter((candidate) => {
    if (candidate.id === activityEvent.id || candidate.chainOnly || candidate.followUpId || retainedIds.has(candidate.id)) return false
    if (candidate.age < events[elasticIndex].age) return false
    if (candidate.mutexGroup && retained.some((event) => event.mutexGroup === candidate.mutexGroup)) return false
    return !candidate.condition || JSON.stringify(candidate.condition) === JSON.stringify(events[elasticIndex].condition)
  })
  const additions = [activityEvent, ...replacements.slice(0, missingCount - 1)]
  if (additions.length !== missingCount) return events
  return [...retained, ...additions].sort((left, right) => left.age - right.age)
}

export function normalizeCompanionPreferences(value: unknown, context: CompanionNormalizationContext): CompanionPreference[] {
  if (!Array.isArray(value)) return []
  const records = value.flatMap((candidate): CompanionPreference[] => {
    if (!candidate || typeof candidate !== 'object') return []
    const record = candidate as Partial<CompanionPreference>
    if (!isValidRecordIdentity(record, context) || !isActivityOutcomeId(record.preferenceId)) return []
    const activityId = activityForOutcome(record.preferenceId)
    if (!activityId || !sourceSupportsActivity(record.sourceEventId as string, activityId) || !partnerMatchesActivity(activityId, record.partnerId as string, context)) return []
    return [{ partnerId: record.partnerId as string, preferenceId: record.preferenceId, sourceEventId: record.sourceEventId as string, age: record.age as number }]
  })
  return [...new Map(records.map((record) => [`${record.partnerId}:${record.preferenceId}`, record])).values()]
}

export function normalizeCompanionMemories(value: unknown, context: CompanionNormalizationContext): CompanionMemory[] {
  if (!Array.isArray(value)) return []
  const records = value.flatMap((candidate): CompanionMemory[] => {
    if (!candidate || typeof candidate !== 'object') return []
    const record = candidate as Partial<CompanionMemory>
    if (typeof record.id !== 'string' || !record.id || !isActivityId(record.activityId) || !isValidRecordIdentity(record, context)) return []
    if (!sourceSupportsActivity(record.sourceEventId as string, record.activityId) || !partnerMatchesActivity(record.activityId, record.partnerId as string, context)) return []
    if (!isActivityOutcomeId(record.preferenceId) || !outcomeBelongsToActivity(record.activityId, record.preferenceId)) return []
    return [{
      id: record.id,
      partnerId: record.partnerId as string,
      activityId: record.activityId,
      sourceEventId: record.sourceEventId as string,
      age: record.age as number,
      preferenceId: record.preferenceId,
    }]
  })
  return [...new Map(records.map((record) => [record.id, record])).values()]
}

export function normalizeLastCompanionActivity(value: unknown, context: CompanionNormalizationContext): LastCompanionActivity | undefined {
  if (!value || typeof value !== 'object' || !context.currentEventId) return undefined
  const record = value as Partial<LastCompanionActivity>
  if (!isActivityId(record.activityId) || !isActivityOutcomeId(record.activityOutcomeId) || !outcomeBelongsToActivity(record.activityId, record.activityOutcomeId)) return undefined
  if (activityForChoice(record.sourceEventId as string, record.sourceChoiceId as string) !== record.activityId || !partnerMatchesActivity(record.activityId, record.partnerId as string, context)) return undefined
  if (!isValidRecordIdentity(record, context) || record.sourceEventId !== context.currentEventId) return undefined
  if (typeof record.sourceChoiceId !== 'string' || !record.sourceChoiceId || record.preferenceId !== record.activityOutcomeId || typeof record.newPreference !== 'boolean') return undefined
  if (record.memoryId !== undefined && (typeof record.memoryId !== 'string' || !record.memoryId)) return undefined
  return {
    activityId: record.activityId,
    activityOutcomeId: record.activityOutcomeId,
    partnerId: record.partnerId as string,
    sourceEventId: record.sourceEventId as string,
    sourceChoiceId: record.sourceChoiceId,
    age: record.age as number,
    preferenceId: record.preferenceId,
    newPreference: record.newPreference,
    memoryId: record.memoryId,
  }
}
