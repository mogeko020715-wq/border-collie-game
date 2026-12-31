import DogFigure from './DogFigure'
import PixelSprite from './PixelSprite'
import { pixelOwnerHand } from '../../game/pixel-scenes'
import type { GameState } from '../../game/dog-story'
import type { SimpleActivityVisualState } from './simple-activity-state'

function OwnerHand() {
  return <PixelSprite data={pixelOwnerHand()} width="120" height="60" />
}

interface OwnerTouchSceneProps {
  game: GameState
  state: SimpleActivityVisualState
  compact?: boolean
}

export default function OwnerTouchScene({ game, state, compact = false }: OwnerTouchSceneProps) {
  const relaxed = state.outcomeId === 'owner-touch-chin' || state.outcomeId === 'owner-touch-ear' || state.outcomeId === 'owner-touch-back'
  return (
    <div className={`owner-touch-scene ${state.outcomeId ?? 'waiting'} ${compact ? 'is-compact' : ''}`} key={state.motionKey}>
      <span className="owner-touch-lamp" aria-hidden="true" />
      <span className="owner-touch-pillow" aria-hidden="true" />
      <span className="owner-touch-phone" aria-hidden="true" />
      <div className="owner-touch-dog"><DogFigure name={game.name} coat={game.coat} expression={relaxed ? 'relaxed' : 'neutral'} contextLabel="在被角旁选择抚摸位置的插画" /><strong>{game.name}</strong></div>
      <span className="owner-touch-blanket" aria-hidden="true" />
      <span className="owner-touch-hand"><OwnerHand /></span>
      {state.outcomeId === 'owner-touch-stop' && <span className="owner-touch-water" aria-hidden="true" />}
    </div>
  )
}
