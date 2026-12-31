import { useState } from 'react'
import RelationshipPhoto from './RelationshipPhoto'
import { HOME_META } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import type { HouseholdCompanion } from '../../game/dog-companions'
import type { CompanionInteraction } from '../../game/dog-companion-interactions'

interface ScenePlatePreviewProps {
  game: GameState
  companion: HouseholdCompanion
  interaction: CompanionInteraction
  animate?: boolean
}

export default function ScenePlatePreview({ game, companion, interaction, animate = false }: ScenePlatePreviewProps) {
  const [detailed, setDetailed] = useState(true)
  const embedded = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('embed')
  return (
    <div className="dog-game-shell art-tug-preview scene-plate-preview" data-phase="story" data-embedded={embedded ? 'true' : undefined}>
      {!embedded && <header className="art-tug-header"><div><span>三地场景测试</span><h1>{HOME_META[game.home].short} · 细腻像素场景</h1></div><a href="index.html">返回场景目录</a></header>}
      <div className="scene-preview-controls" role="group" aria-label="切换场景画风">
        <button type="button" className={detailed ? 'active' : ''} aria-pressed={detailed} onClick={() => setDetailed(true)}>细腻背景</button>
        <button type="button" className={!detailed ? 'active' : ''} aria-pressed={!detailed} onClick={() => setDetailed(false)}>原像素背景</button>
        <span>只切换画面，不改存档</span>
      </div>
      <RelationshipPhoto key={detailed ? 'detailed' : 'pixel'} game={game} companion={companion} interaction={interaction} animate={animate} detailed={detailed} />
    </div>
  )
}
