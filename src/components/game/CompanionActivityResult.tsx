import { Sparkles } from 'lucide-react'
import CompanionPlayScene from './CompanionPlayScene'
import NameWaitScene from './NameWaitScene'
import CatApproachScene from './CatApproachScene'
import OwnerTouchScene from './OwnerTouchScene'
import { householdCompanionsFor } from '../../game/dog-companions'
import { dogMentorFor } from '../../game/dog-relationships'
import { activityTextFor, companionActivityText } from '../../game/dog-activity-text'
import type { GameState } from '../../game/dog-story'

export default function CompanionActivityResult({ game }: { game: GameState }) {
  const activity = game.lastCompanionActivity
  if (!activity) return null
  const copy = activityTextFor(activity.activityId, activity.activityOutcomeId)
  const mentor = dogMentorFor(game)
  const cat = householdCompanionsFor(game, true).find(item => item.species === 'cat')
  const resting = activity.activityOutcomeId === 'dog-tug-rest'
  if (!copy) return null
  if (activity.activityId === 'owner-touch') {
    if (activity.partnerId !== 'owner') return null
  } else if (activity.activityId === 'cat-approach' ? cat?.id !== activity.partnerId : mentor?.id !== activity.partnerId) return null

  return (
    <section className="companion-activity-discovery" aria-label="相处新发现" data-outcome={activity.activityOutcomeId}>
      <div className={`companion-discovery-photo ${resting ? 'is-resting' : ''}`} aria-hidden="true">
        {activity.activityId === 'owner-touch' ? (
          <OwnerTouchScene game={game} state={{ activityId: 'owner-touch', stepId: 'done', outcomeId: activity.activityOutcomeId, motionKey: 0 }} compact />
        ) : activity.activityId === 'name-wait' ? (
          <NameWaitScene game={game} state={{ activityId: 'name-wait', stepId: 'done', outcomeId: activity.activityOutcomeId, motionKey: 0 }} compact />
        ) : activity.activityId === 'cat-approach' ? (
          <CatApproachScene game={game} state={{ activityId: 'cat-approach', stepId: activity.activityOutcomeId === 'cat-approach-space' ? 'retreated' : 'start', outcomeId: activity.activityOutcomeId, motionKey: 0 }} compact />
        ) : (
          <CompanionPlayScene game={game} companion={mentor!} actionId={resting ? 'accompany' : 'play'} toyId="blue-bone" animate={false} />
        )}
      </div>
      <div className="companion-discovery-copy">
        <span><Sparkles size={14} />相处新发现</span>
        <p>{companionActivityText(game, copy.discovery)}</p>
        {activity.memoryId && <small><strong>共同纪念</strong>{companionActivityText(game, copy.memory)}</small>}
      </div>
    </section>
  )
}
