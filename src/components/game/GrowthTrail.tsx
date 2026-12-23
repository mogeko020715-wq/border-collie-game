import { PawPrint } from 'lucide-react'
import { currentEvent, ageLabel } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import { EDITION, EDITION_RULES } from '../../game/edition'

const MILESTONES = EDITION_RULES[EDITION].milestones

export default function GrowthTrail({ game }: { game: GameState }) {
  const age = currentEvent(game).age
  const currentMilestone = MILESTONES.find((milestone) => milestone >= age) ?? MILESTONES[MILESTONES.length - 1]
  return (
    <div className="growth-trail" role="img" aria-label={`成长进度：当前 ${ageLabel(age)}，第 ${game.eventIndex + 1} 段，共 ${game.deck.length} 段`}>
      {MILESTONES.map((milestone, index) => {
        const status = milestone < age ? 'complete' : milestone === currentMilestone ? 'current' : 'upcoming'
        return (
          <div className={`growth-trail-step ${status}`} key={milestone} aria-hidden="true">
            <span><PawPrint size={10} strokeWidth={status === 'current' ? 2.4 : 1.8} /></span>
            <small>{ageLabel(milestone)}</small>
            {index < MILESTONES.length - 1 && <i />}
          </div>
        )
      })}
    </div>
  )
}
