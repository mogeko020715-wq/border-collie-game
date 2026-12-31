import DogFigure from './DogFigure'
import CompanionPropArt from './CompanionPropArt'
import { CompanionPortrait } from './OpeningCompanions'
import CompanionPlayLandscape from './CompanionPlayLandscape'
import { householdCompanionsFor } from '../../game/dog-companions'
import type { GameState } from '../../game/dog-story'
import type { SimpleActivityVisualState } from './simple-activity-state'

interface CatApproachSceneProps {
  game: GameState
  state: SimpleActivityVisualState
  compact?: boolean
}

export default function CatApproachScene({ game, state, compact = false }: CatApproachSceneProps) {
  const companion = householdCompanionsFor(game, true).find(item => item.species === 'cat')
  if (!companion) return null
  return (
    <div className={`cat-approach-scene step-${state.stepId} ${state.outcomeId ?? 'observing'} ${compact ? 'is-compact' : ''}`} key={state.motionKey}>
      <svg className="simple-activity-landscape" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><CompanionPlayLandscape home={game.home} /></svg>
      <div className="cat-approach-window" aria-hidden="true"><span /><i /></div>
      <div className="cat-approach-actor cat-actor"><CompanionPortrait companion={companion} /><strong>{companion.name}</strong></div>
      <div className="cat-approach-actor dog-actor"><DogFigure name={game.name} coat={game.coat} stage="puppy" contextLabel="在窗台下安静等待的插画" /><strong>{game.name}</strong></div>
      <span className="cat-approach-doll" aria-hidden="true"><CompanionPropArt kind="cloth-doll" /></span>
    </div>
  )
}
