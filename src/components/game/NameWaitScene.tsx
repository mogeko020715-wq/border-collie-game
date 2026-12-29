import DogFigure from './DogFigure'
import KeepsakeArt from './KeepsakeArt'
import { CompanionPortrait } from './OpeningCompanions'
import CompanionPlayLandscape from './CompanionPlayLandscape'
import { dogMentorFor } from '../../game/dog-relationships'
import type { GameState } from '../../game/dog-story'
import type { SimpleActivityVisualState } from './simple-activity-state'

interface NameWaitSceneProps {
  game: GameState
  state: SimpleActivityVisualState
  compact?: boolean
}

export default function NameWaitScene({ game, state, compact = false }: NameWaitSceneProps) {
  const companion = dogMentorFor(game)
  if (!companion) return null
  return (
    <div className={`name-wait-scene ${state.outcomeId ?? 'waiting'} ${compact ? 'is-compact' : ''}`} key={state.motionKey}>
      <svg className="simple-activity-landscape" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><CompanionPlayLandscape home={game.home} /></svg>
      <span className="name-wait-owner-hand" aria-hidden="true" />
      <span className="name-wait-mat player-mat" aria-hidden="true" />
      <span className="name-wait-mat partner-mat" aria-hidden="true" />
      <div className="name-wait-actor player-actor"><DogFigure name={game.name} coat={game.coat} contextLabel="在软垫上等名字的插画" /><strong>{game.name}</strong></div>
      <div className="name-wait-actor partner-actor"><CompanionPortrait companion={companion} /><strong>{companion.name}</strong></div>
      <span className="name-wait-toy" aria-hidden="true"><KeepsakeArt id="第一只漏食球" /></span>
    </div>
  )
}
