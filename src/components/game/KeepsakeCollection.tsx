import { useState } from 'react'
import PixelUiIcon from './PixelUiIcon'
import KeepsakeArt from './KeepsakeArt'
import KeepsakeDetailDialog from './KeepsakeDetailDialog'
import { EDITION_EVENTS, ageLabel } from '../../game/dog-story'
import { KEEPSAKES } from '../../game/dog-keepsakes'
import type { KeepsakeDefinition } from '../../game/dog-keepsakes'
import type { GameState } from '../../game/dog-story'
import { DEMO_FULL_ONLY_KEEPSAKE_IDS, IS_DEMO } from '../../game/edition'

interface KeepsakeCollectionProps {
  game: GameState
  unlockedKeepsakes: ReadonlySet<string>
}

export default function KeepsakeCollection({ game, unlockedKeepsakes }: KeepsakeCollectionProps) {
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<{ definition: KeepsakeDefinition; sequence: number } | null>(null)
  const collected = KEEPSAKES.filter(keepsake => unlockedKeepsakes.has(keepsake.id))
  const visible = showAll ? KEEPSAKES : collected

  return (
    <section className="keepsake-collection keepsake-visual-collection" aria-label="珍贵回忆物图鉴">
      <div className="keepsake-collection-heading">
        <span><PixelUiIcon name="gift" size={15} />珍贵回忆盒</span>
        <div><strong>{unlockedKeepsakes.size}/{KEEPSAKES.length}</strong>
          {unlockedKeepsakes.size > 0 && <button className="personality-toggle" onClick={() => setShowAll(current => !current)} aria-expanded={showAll}>{showAll ? '已收藏' : '查看全部'}</button>}
        </div>
      </div>
      <p className="keepsake-gallery-note">把值得留下的小东西，放在一眼就能看见的地方。</p>
      {unlockedKeepsakes.size === 0 ? (
        <p className="personality-collection-empty">盒子还空着。遇见值得纪念的小事后，再来看看。</p>
      ) : (
        <div className="keepsake-collection-grid">
          {visible.map(keepsake => {
            const isUnlocked = unlockedKeepsakes.has(keepsake.id)
            const fullOnly = IS_DEMO && DEMO_FULL_ONLY_KEEPSAKE_IDS.has(keepsake.id)
            const source = EDITION_EVENTS.find(event => event.id === keepsake.eventId)
            return (
              <button
                type="button"
                className={`keepsake-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                key={keepsake.id}
                disabled={!isUnlocked}
                onClick={() => setSelected(current => ({ definition: keepsake, sequence: (current?.definition.id === keepsake.id ? current.sequence : 0) + 1 }))}
                aria-label={isUnlocked ? `查看纪念物：${keepsake.id}` : fullOnly ? `完整版限定：${keepsake.id}` : `尚未收藏：${keepsake.id}`}
              >
                <span className="keepsake-card-icon">
                  {isUnlocked ? <KeepsakeArt id={keepsake.id} /> : <PixelUiIcon name="lock" size={22} />}
                </span>
                <div>
                  <span>{keepsake.category}{source ? ` · ${ageLabel(source.age)}` : ''}</span>
                  <h3>{isUnlocked || fullOnly ? keepsake.id : '尚未收藏'}</h3>
                  <p>{isUnlocked ? source?.collectionTitle ?? source?.title(game) ?? '成长奇遇' : fullOnly ? '完整版限定 · 解锁后收藏' : '继续生活，等待新的纪念。'}</p>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {selected && <KeepsakeDetailDialog game={game} keepsakeId={selected.definition.id} sequence={selected.sequence} onClose={() => setSelected(null)} />}
    </section>
  )
}
