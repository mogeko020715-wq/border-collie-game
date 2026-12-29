import { useRef, useState } from 'react'
import { Hand, MoveHorizontal } from 'lucide-react'
import CompanionPlayScene from './CompanionPlayScene'
import { dogMentorFor } from '../../game/dog-relationships'
import { activityTextFor, COMPANION_ACTIVITY_TEXT, companionActivityText } from '../../game/dog-activity-text'
import type { GameState } from '../../game/dog-story'
import type { DogTugAction, DogTugVisualState } from './dog-tug-visual-state'

interface DogTugActivityProps {
  game: GameState
  state: DogTugVisualState
  onAction: (action: DogTugAction) => void
}

export function DogTugNarrative({ game, state }: { game: GameState; state: DogTugVisualState }) {
  const outcome = state.stopped ? 'dog-tug-rest' : state.released ? 'dog-tug-share' : state.round >= 2 ? 'dog-tug-turn' : undefined
  const copy = outcome ? activityTextFor('dog-tug', outcome)?.immediate : COMPANION_ACTIVITY_TEXT['dog-tug'].opening
  return <div className="dog-tug-narrative" aria-live="polite"><p key={copy}>{companionActivityText(game, copy ?? '')}</p></div>
}

export function DogTugScene({ game, state, onAction }: DogTugActivityProps) {
  const mentor = dogMentorFor(game)
  const dragStart = useRef<number | null>(null)
  const [dragOffset, setDragOffset] = useState(0)
  if (!mentor) return null
  const finished = state.stopped || state.released || state.round >= 2

  const finishDrag = (clientX: number) => {
    if (dragStart.current === null) return
    const distance = clientX - dragStart.current
    dragStart.current = null
    setDragOffset(0)
    if (Math.abs(distance) < 20 || finished) return
    onAction(distance > 0 ? 'release' : 'pull')
  }

  return (
    <div
      className={`dog-tug-scene ${state.motion === 'release' ? 'is-releasing' : ''} ${state.stopped ? 'is-resting' : ''}`}
      style={{ '--dog-tug-drag': `${dragOffset}px` } as React.CSSProperties}
      onPointerDown={(event) => {
        if (finished || event.button !== 0) return
        dragStart.current = event.clientX
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        if (dragStart.current === null) return
        setDragOffset(Math.max(-22, Math.min(22, event.clientX - dragStart.current)))
      }}
      onPointerUp={(event) => finishDrag(event.clientX)}
      onPointerCancel={() => {
        dragStart.current = null
        setDragOffset(0)
      }}
    >
      <CompanionPlayScene key={state.motionKey} game={game} companion={mentor} actionId={state.stopped ? 'accompany' : 'play'} toyId="blue-bone" animate={state.motion === 'pull'} />
      <span className="dog-tug-gesture" aria-hidden="true"><MoveHorizontal size={14} />轻轻拖动骨头</span>
    </div>
  )
}

interface DogTugControlsProps {
  state: DogTugVisualState
  onAction: (action: DogTugAction) => void
  onFinish: () => void
  onStop: () => void
}

export function DogTugControls({ state, onAction, onFinish, onStop }: DogTugControlsProps) {
  const finished = state.stopped || state.released || state.round >= 2
  return (
    <section className="dog-tug-controls" aria-label="和前辈一起玩">
      <div className="dog-tug-round" aria-label={`已进行 ${state.round} 回合`}>
        <span>一起玩，也可以轮流</span>
        <div aria-hidden="true"><i className={state.round > 0 ? 'is-filled' : ''} /><i className={state.round > 1 ? 'is-filled' : ''} /></div>
      </div>
      {finished ? (
        <button type="button" className="continue-button dog-tug-finish" onClick={onFinish}>看看它们的反应</button>
      ) : (
        <div className="dog-tug-actions">
          <button type="button" onClick={() => onAction('pull')}><Hand size={18} /><span><strong>拉一下</strong><small>咬住这一头</small></span></button>
          <button type="button" onClick={() => onAction('release')} disabled={state.round === 0}><MoveHorizontal size={18} /><span><strong>松一点</strong><small>把下一回合让出去</small></span></button>
        </div>
      )}
      <button type="button" className="dog-tug-stop" onClick={onStop}>就到这里</button>
    </section>
  )
}
