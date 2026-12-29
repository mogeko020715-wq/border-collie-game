import { PawPrint } from 'lucide-react'
import { currentEvent, ageLabel } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import { EDITION, EDITION_RULES } from '../../game/edition'

const MILESTONES = EDITION_RULES[EDITION].milestones

export default function GrowthTrail({ game }: { game: GameState }) {
  const age = currentEvent(game).age
  const nextMilestone = MILESTONES.find((milestone) => milestone > age)
  const previousMilestone = [...MILESTONES].reverse().find((milestone) => milestone <= age) ?? MILESTONES[0]
  const progress = nextMilestone
    ? Math.min(100, Math.max(0, (age - previousMilestone) / (nextMilestone - previousMilestone) * 100))
    : 100

  return (
    <div className="growth-trail" role="img" aria-label={`当前 ${ageLabel(age)}${nextMilestone ? `，下一成长节点 ${ageLabel(nextMilestone)}` : '，持续成长'}`}>
      <span className="growth-trail-current" key={age}><PawPrint size={11} strokeWidth={2} />{ageLabel(age)}</span>
      <span className="growth-trail-line" aria-hidden="true"><i style={{ width: `${progress}%` }} /></span>
      <small className="growth-trail-next" key={nextMilestone ?? 'last'}>{nextMilestone ? `下一节点 ${ageLabel(nextMilestone)}` : '持续成长'}</small>
    </div>
  )
}
