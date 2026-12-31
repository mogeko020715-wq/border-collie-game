import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import type { GameState } from '../../game/dog-story'

interface DemoFarewellCardProps {
  game: GameState
  onContinue: () => void
  onBack: () => void
  progress?: ReactNode
  actionLabel?: string
  children?: ReactNode
}

export default function DemoFarewellCard({ game, onContinue, onBack, progress, actionLabel = '翻开两岁纪念页', children }: DemoFarewellCardProps) {
  return (
    <section className="opening-card demo-farewell-card" aria-label="两岁纪念画面">
      {progress}
      <div className="opening-scene-content">
        <div className="opening-visual">
          <KeepsakePersonalityArt name={game.name} coat={game.coat} personality={game.personalityTags[0]} />
        </div>
        <div className="opening-scene-copy">
          <span>两岁 · 一起长大</span>
          <h2>以后，一起慢慢长大</h2>
          <p>那些一起闻过的风、做过的小事，已经把{game.name}带到了两岁。</p>
        </div>
      </div>
      <div className="opening-actions has-back">
        <button type="button" className="opening-back" onClick={onBack}><ChevronLeft size={16} />返回</button>
        <button type="button" className="continue-button" onClick={onContinue}>{actionLabel}<ChevronRight size={18} /></button>
      </div>
      {children}
    </section>
  )
}
