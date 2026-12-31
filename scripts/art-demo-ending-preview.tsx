import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import DemoEndingExperience from '../src/components/game/DemoEndingExperience'
import { createNewGame, confirmName, continueStory, currentEvent, makeChoice } from '../src/game/dog-story'
import { createEmptyLegacy, mergeGameIntoLegacy } from '../src/game/dog-progress'

function sampleEnding() {
  let game = continueStory(confirmName(createNewGame({ preferredHome: 'country' }), '芝麻'))
  for (let step = 0; step < 30 && game.phase !== 'ending'; step += 1) {
    game = makeChoice(game, currentEvent(game).choices(game)[0].id)
    if (game.phase !== 'ending') game = continueStory(game)
  }
  return { game, legacy: mergeGameIntoLegacy(createEmptyLegacy(), game) }
}

const sample = sampleEnding()

export function DemoEndingArtPreview() {
  const [replay, setReplay] = useState(0)
  const [mode, setMode] = useState<'day' | 'night'>('day')
  const [notice, setNotice] = useState('使用独立示例数据，不读取或写入玩家存档。')
  const embedded = new URLSearchParams(window.location.search).has('embed')
  return (
    <main className={`art-ending-preview ${embedded ? 'embedded' : ''}`}>
      <header className="art-ending-header">
        <span>正式组件 · Demo 两岁结局</span>
        <h1>告别、纪念与下一段旅程</h1>
        <p>实际使用 DemoEndingExperience、DemoFarewellCard 和 DemoJourneyDialog。继续只展示原失败回退；重开不触发重置。</p>
        <div><button type="button" onClick={() => { setReplay(value => value + 1); setNotice('已重播三步结局，示例数据不变。') }}>重播三步旅程</button><button type="button" onClick={() => setMode(value => value === 'day' ? 'night' : 'day')}>{mode === 'day' ? '切换夜间' : '切换日间'}</button></div>
      </header>
      <div className="dog-game ui-theme-pocket" data-mode={mode}>
        <div className="dog-game-shell" data-phase="ending">
          <div className="dog-game-main">
            <DemoEndingExperience
              key={replay}
              game={sample.game}
              legacy={sample.legacy}
              onRestart={() => setNotice('素材预览不重置；正式游戏会在这里打开唯一的现有重开确认。')}
              onOpenJournal={() => setNotice('素材预览不切换游戏页签。')}
              onExport={() => setNotice('素材预览不导出玩家数据。')}
              onOpenFullVersion={async () => ({ status: 'unavailable', reason: 'runtime' })}
              fullVersionOpening={false}
            />
          </div>
        </div>
      </div>
      <p className="art-ending-notice" role="status">{notice}</p>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<DemoEndingArtPreview />)
