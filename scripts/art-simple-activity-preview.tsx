import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { SimpleActivityControls, SimpleActivityNarrative, SimpleActivityScene } from '../src/components/game/SimpleActivity'
import { initialSimpleActivityState, nextSimpleActivityState } from '../src/components/game/simple-activity-state'
import type { SimpleActivityAction, SimpleActivityId } from '../src/components/game/simple-activity-state'
import CompanionActivityResult from '../src/components/game/CompanionActivityResult'
import { dogMentorFor } from '../src/game/dog-relationships'
import { householdCompanionsFor } from '../src/game/dog-companions'
import { createNewGame, currentEvent, HOME_META } from '../src/game/dog-story'
import type { CompanionActivityOutcomeId } from '../src/game/dog-activity-data'

const PREVIEW_CONFIG = {
  'name-wait': { title: '同住伙伴 · 等名字', home: 'grassland' as const, dogs: 4, cats: 0, litterTogether: true, eventId: 'multi-dog-name-turns', choiceId: 'wait', age: 32 },
  'cat-approach': { title: '猫伙伴 · 安静接近', home: 'city' as const, dogs: 1, cats: 1, litterTogether: false, eventId: 'cat-slap', choiceId: 'learn', age: 4 },
  'owner-touch': { title: '独宠日常 · 摸摸的位置', home: 'city' as const, dogs: 1, cats: 0, litterTogether: false, eventId: 'only-pet-bed-pleading', choiceId: 'cuddle', age: 38 },
}
const embedded = new URLSearchParams(window.location.search).has('embed')

export function SimpleActivityPreview({ activityId }: { activityId: SimpleActivityId }) {
  const config = PREVIEW_CONFIG[activityId]
  const [game] = useState(() => ({
    ...createNewGame(),
    lifeId: `art-${activityId}-preview`,
    name: '芝麻',
    home: config.home,
    coat: 'blue-merle' as const,
    householdDogs: config.dogs,
    householdCats: config.cats,
    litterTogether: config.litterTogether,
    litterSize: config.dogs,
    deck: [config.eventId],
    eventIndex: 0,
    phase: 'story' as const,
    growthAge: config.age,
  }))
  const [visual, setVisual] = useState(() => initialSimpleActivityState(activityId))
  const [completed, setCompleted] = useState(false)
  const [outcome, setOutcome] = useState<CompanionActivityOutcomeId>()
  const event = currentEvent(game)
  const partnerId = activityId === 'owner-touch' ? 'owner' : activityId === 'cat-approach'
    ? householdCompanionsFor(game).find(item => item.species === 'cat')?.id
    : dogMentorFor(game)?.id
  const resultGame = outcome && partnerId ? {
    ...game,
    lastCompanionActivity: {
      activityId,
      activityOutcomeId: outcome,
      partnerId,
      sourceEventId: config.eventId,
      sourceChoiceId: config.choiceId,
      age: config.age,
      preferenceId: outcome,
      newPreference: true,
      memoryId: `art-preview-${outcome}`,
    },
  } : game
  const onAction = (action: SimpleActivityAction) => setVisual(current => nextSimpleActivityState(current, action))
  const reset = () => {
    setVisual(initialSimpleActivityState(activityId))
    setCompleted(false)
    setOutcome(undefined)
  }

  return (
    <div className="dog-game-shell art-tug-preview" data-phase="story" data-activity={activityId} data-embedded={embedded ? 'true' : undefined}>
      {!embedded && <header className="art-tug-header"><div><span>互动视觉样板</span><h1>{config.title}</h1></div><a href="animations.html">返回动画页</a></header>}
      <p className="art-tug-note">使用下方按钮完成互动。这里只预览画面、操作和结果反馈，不读取或写入真实存档。</p>
      <main className="dog-game-main">
        <article className="story-card has-story-scene">
          <div className="story-chapter"><span />{event.kicker}<span /></div>
          <h2>{event.title(game)}</h2>
          <div className="story-meta">{HOME_META[game.home].short}<i />互动预览</div>
          <SimpleActivityScene game={game} state={visual} />
          <SimpleActivityNarrative game={game} state={visual} />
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
        <SimpleActivityControls state={visual} onAction={onAction} onFinish={() => { setOutcome(visual.outcomeId); setCompleted(true) }} onStop={() => { setOutcome(undefined); setCompleted(true) }} />
      )}
    </div>
  )
}

const root = document.getElementById('root')!
const activityId = root.dataset.activity as SimpleActivityId
if (!Object.keys(PREVIEW_CONFIG).includes(activityId)) throw new Error('未知活动预览')
createRoot(root).render(<SimpleActivityPreview activityId={activityId} />)
