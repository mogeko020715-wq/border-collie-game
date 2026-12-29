import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { DogTugControls, DogTugNarrative, DogTugScene } from '../src/components/game/DogTugActivity'
import { nextDogTugVisualState, stopDogTugVisualState } from '../src/components/game/dog-tug-visual-state'
import type { DogTugAction, DogTugVisualState } from '../src/components/game/dog-tug-visual-state'
import CompanionActivityResult from '../src/components/game/CompanionActivityResult'
import { dogMentorFor } from '../src/game/dog-relationships'
import { createNewGame } from '../src/game/dog-story'

const initialVisual: DogTugVisualState = { round: 0, released: false, stopped: false, motion: null, motionKey: 0 }
type DogTugOutcome = 'dog-tug-share' | 'dog-tug-turn' | 'dog-tug-rest'
const embedded = new URLSearchParams(window.location.search).has('embed')
const game = {
  ...createNewGame(),
  lifeId: 'art-dog-tug-preview',
  name: '芝麻',
  home: 'city' as const,
  coat: 'blue-merle' as const,
  householdDogs: 2,
  householdCats: 0,
  litterTogether: false,
  deck: ['mentor-reunion'],
  eventIndex: 0,
  phase: 'story' as const,
  growthAge: 34,
}

export function DogTugPreview() {
  const [visual, setVisual] = useState(initialVisual)
  const [completed, setCompleted] = useState(false)
  const [outcome, setOutcome] = useState<DogTugOutcome>()
  const onAction = (action: DogTugAction) => setVisual(current => nextDogTugVisualState(current, action))
  const reset = () => {
    setVisual(initialVisual)
    setCompleted(false)
    setOutcome(undefined)
  }
  const finish = () => {
    setOutcome(visual.stopped ? 'dog-tug-rest' : visual.released ? 'dog-tug-share' : 'dog-tug-turn')
    setCompleted(true)
  }
  const stop = () => {
    if (visual.round === 0) {
      setOutcome(undefined)
      setCompleted(true)
      return
    }
    setVisual(current => stopDogTugVisualState(current))
  }
  const mentor = dogMentorFor(game)
  const resultGame = outcome && mentor ? {
    ...game,
    lastCompanionActivity: {
      activityId: 'dog-tug' as const,
      activityOutcomeId: outcome,
      partnerId: mentor.id,
      sourceEventId: 'mentor-reunion',
      sourceChoiceId: 'play',
      age: 34,
      preferenceId: outcome,
      newPreference: true,
      memoryId: `art-preview-${outcome}`,
    },
  } : game

  return (
    <div className="dog-game-shell art-tug-preview" data-phase="story" data-embedded={embedded ? 'true' : undefined}>
      {!embedded && <header className="art-tug-header">
        <div><span>互动视觉样板</span><h1>狗前辈 · 一起拔河</h1></div>
        <a href="animations.html">返回动画页</a>
      </header>}
      <p className="art-tug-note">拖动骨头，或使用下方按钮。这里只预览画面与操作，不读取或写入真实存档。</p>
      <main className="dog-game-main">
        <article className="story-card has-story-scene">
          <div className="story-chapter"><span />关系小章 · 再次相遇<span /></div>
          <h2>门一响，我们都抬头了</h2>
          <div className="story-meta">市中心<i />互动预览</div>
          <DogTugScene game={game} state={visual} onAction={onAction} />
          <DogTugNarrative game={game} state={visual} />
        </article>
      </main>
      {completed ? (
        <section className="art-tug-complete" aria-live="polite">
          <strong>{outcome ? '结果反馈预览' : '开始前退出'}</strong>
          {outcome ? <CompanionActivityResult game={resultGame} /> : <p>只进入原剧情结果，不展示偏好或共同纪念。</p>}
          <p>素材页只构造展示数据，不调用正式结算或写入存档。</p>
          <button type="button" className="continue-button" onClick={reset}>再玩一次</button>
        </section>
      ) : (
        <DogTugControls state={visual} onAction={onAction} onFinish={finish} onStop={stop} />
      )}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<DogTugPreview />)
