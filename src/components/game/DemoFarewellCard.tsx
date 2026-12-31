import type { ReactNode } from 'react'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import PixelUiIcon from './PixelUiIcon'
import type { GameState } from '../../game/dog-story'

interface DemoFarewellCardProps {
  game: GameState
  onContinue: () => void
  onBack: () => void
  onChooseJourney: () => void
  progress?: ReactNode
  actionLabel?: string
}

export default function DemoFarewellCard({ game, onContinue, onBack, onChooseJourney, progress, actionLabel = '翻开两岁纪念页' }: DemoFarewellCardProps) {
  return (
    <section className="opening-card demo-farewell-card" aria-label="两岁纪念画面">
      {progress}
      <div className="demo-farewell-scroll">
        <div className="opening-visual">
          <KeepsakePersonalityArt name={game.name} coat={game.coat} personality={game.personalityTags[0]} />
        </div>
        <div className="opening-scene-copy">
          <span>两岁 · 一起长大</span>
          <h2>以后，一起慢慢长大</h2>
          <p>那些一起闻过的风、做过的小事，已经把{game.name}带到了两岁。</p>
        </div>
        <button type="button" className="demo-farewell-memory" onClick={onContinue}>{actionLabel}<PixelUiIcon name="arrow" size={13} /></button>
      </div>
      <div className="demo-farewell-action-area">
        <button type="button" className="opening-back demo-farewell-back" onClick={onBack}><PixelUiIcon name="back" size={15} />返回</button>
        <button type="button" className="continue-button demo-journey-open" onClick={onChooseJourney}>
          <span><strong>选择下一段旅程</strong><small>继续陪伴{game.name}，或认识另一只小狗</small></span><PixelUiIcon name="arrow" size={17} />
        </button>
      </div>
    </section>
  )
}
