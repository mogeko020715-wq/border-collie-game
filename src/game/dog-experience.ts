import { readStorage, writeStorage } from './dog-storage'
import { STORAGE_SUFFIX } from './edition'

export const EXPERIENCE_STORAGE_KEY = `border-collie-experience-v1${STORAGE_SUFFIX}`

type ExperienceEvent = 'named' | 'first-choice' | 'ending' | 'full-save-export' | 'memory-card' | 'upgrade'

type ExperienceCounts = Partial<Record<ExperienceEvent, number>>

export function trackExperienceEvent(event: ExperienceEvent) {
  try {
    const current = JSON.parse(readStorage(EXPERIENCE_STORAGE_KEY) ?? '{}') as ExperienceCounts
    const currentValue = current[event]
    const next = { ...current, [event]: (typeof currentValue === 'number' && Number.isInteger(currentValue) && currentValue >= 0 ? currentValue : 0) + 1 }
    writeStorage(EXPERIENCE_STORAGE_KEY, JSON.stringify(next))
  } catch {
    return
  }
}
