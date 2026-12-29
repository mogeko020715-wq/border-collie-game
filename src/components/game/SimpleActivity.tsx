import { PawPrint } from 'lucide-react'
import NameWaitScene from './NameWaitScene'
import CatApproachScene from './CatApproachScene'
import OwnerTouchScene from './OwnerTouchScene'
import { activityTextFor, COMPANION_ACTIVITY_TEXT, companionActivityText } from '../../game/dog-activity-text'
import { activityActionsFor } from './simple-activity-state'
import type { GameState } from '../../game/dog-story'
import type { SimpleActivityAction, SimpleActivityVisualState } from './simple-activity-state'

interface SimpleActivityProps {
  game: GameState
  state: SimpleActivityVisualState
}

export function SimpleActivityScene({ game, state }: SimpleActivityProps) {
  if (state.activityId === 'name-wait') return <NameWaitScene game={game} state={state} />
  if (state.activityId === 'cat-approach') return <CatApproachScene game={game} state={state} />
  if (state.activityId === 'owner-touch') return <OwnerTouchScene game={game} state={state} />
  return null
}

export function SimpleActivityNarrative({ game, state }: SimpleActivityProps) {
  const copy = state.outcomeId
    ? activityTextFor(state.activityId, state.outcomeId)?.immediate
    : COMPANION_ACTIVITY_TEXT[state.activityId].opening
  return <div className="simple-activity-narrative" aria-live="polite"><p key={copy}>{companionActivityText(game, copy ?? '')}</p></div>
}

interface SimpleActivityControlsProps {
  state: SimpleActivityVisualState
  onAction: (action: SimpleActivityAction) => void
  onFinish: () => void
  onStop: () => void
}

export function SimpleActivityControls({ state, onAction, onFinish, onStop }: SimpleActivityControlsProps) {
  const actions = activityActionsFor(state)
  const responseLabel = state.activityId === 'owner-touch' ? '看看主人的回应' : state.activityId === 'cat-approach' ? '看看它的回应' : '看看它们的反应'
  return (
    <section className="simple-activity-controls" aria-label="同伴互动">
      <div className="simple-activity-heading"><span>{state.activityId === 'name-wait' ? '等名字，也可以有自己的节奏' : state.activityId === 'cat-approach' ? '把靠近的决定留给彼此' : '你可以选择被摸的位置'}</span><PawPrint size={14} /></div>
      {state.outcomeId ? (
        <button type="button" className="continue-button simple-activity-finish" onClick={onFinish}>{responseLabel}</button>
      ) : (
        <div className={`simple-activity-actions count-${actions.length}`}>
          {actions.map(action => <button type="button" key={action.label} onClick={() => onAction(action)}><PawPrint size={17} /><span><strong>{action.label}</strong><small>{action.hint}</small></span></button>)}
        </div>
      )}
      <button type="button" className="simple-activity-stop" onClick={onStop}>就到这里</button>
    </section>
  )
}
