import DogFigure from './DogFigure'
import type { GameState } from '../../game/dog-story'
import type { SimpleActivityVisualState } from './simple-activity-state'

function OwnerHand() {
  return (
    <svg viewBox="0 0 120 60" aria-hidden="true">
      <path d="M120 7H77L42 12q-10 1-10 8 1 7 11 6l18-2-24 8q-8 4-5 10 3 6 12 3l38-11 38 4Z" fill="#d9b59c" />
      <path d="m42 24 25-3M48 33l25-7M60 39l21-9" fill="none" stroke="#bd947d" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      <path d="M82 7q-5 13 4 24" fill="none" stroke="#bd947d" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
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
