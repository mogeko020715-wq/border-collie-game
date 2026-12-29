import type { GameState, HistoryEntry } from './dog-story'

export type SkillId = 'handshake' | 'wait' | 'fetch' | 'frisbee' | 'recall'

interface SkillSource {
  eventId: string
  choices: string[]
}

export interface SkillDefinition {
  id: SkillId
  label: string
  sources: SkillSource[]
}

export const SKILL_DEFINITIONS: SkillDefinition[] = [
  { id: 'handshake', label: '握手', sources: [{ eventId: 'meat-dry-tricks', choices: ['伸出爪子握手'] }] },
  { id: 'wait', label: '等待', sources: [{ eventId: 'training', choices: ['认真学习等待'] }, { eventId: 'meat-dry-tricks', choices: ['稳稳坐下等待'] }] },
  { id: 'fetch', label: '巡回', sources: [{ eventId: 'training', choices: ['认真学习等待'] }] },
  { id: 'frisbee', label: '接飞盘', sources: [{ eventId: 'training', choices: ['直接表演接飞盘'] }] },
  { id: 'recall', label: '召回', sources: [{ eventId: 'adult-recall-test', choices: ['立刻回头', '看一眼再回'] }] },
]

function entryMatchesSource(entry: HistoryEntry, source: SkillSource) {
  return entry.eventId === source.eventId && source.choices.includes(entry.choice)
}

export function learnedSkillsFor(game: Pick<GameState, 'history'>) {
  const learned = new Set<SkillId>()
  const skills: SkillDefinition[] = []
  for (const entry of game.history) {
    for (const skill of SKILL_DEFINITIONS) {
      if (learned.has(skill.id) || !skill.sources.some((source) => entryMatchesSource(entry, source))) continue
      learned.add(skill.id)
      skills.push(skill)
    }
  }
  return skills
}

export function hasSkill(game: Pick<GameState, 'history'>, skillId: SkillId) {
  return learnedSkillsFor(game).some((skill) => skill.id === skillId)
}

export function canChainSkills(game: Pick<GameState, 'history' | 'statGrowth'>) {
  return learnedSkillsFor(game).length >= 2 && game.statGrowth.wit.level >= 5
}
