import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Download } from 'lucide-react'
import GameDialog from './GameDialog'
import KeepsakeIllustration from './KeepsakeIllustration'
import { downloadEndingCard } from '../../game/dog-share'
import type { KeepsakeDesign } from '../../game/dog-share'
import { KeepsakePersonality } from './KeepsakeVariants'
import { trackExperienceEvent } from '../../game/dog-experience'
import { isMiniToolRuntime } from '../../game/dog-storage'
import { COAT_META, SEX_META } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'
import { endingPresentationFor } from '../../game/dog-ending'

interface DemoKeepsakeDialogProps {
  game: GameState
  legacy: LegacyState
  onClose: () => void
  onExport: () => void
}

export default function DemoKeepsakeDialog({ game, legacy, onClose, onExport }: DemoKeepsakeDialogProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [sharing, setSharing] = useState(false)
  const [shareError, setShareError] = useState('')
  const [design, setDesign] = useState<KeepsakeDesign>('scrapbook')
  const miniTool = isMiniToolRuntime()
  const presentation = endingPresentationFor(game, legacy)

  const saveCard = async () => {
    setSharing(true)
    setShareError('')
    try {
      const artworkSelector = design === 'passport' ? 'svg.personality-artwork' : 'svg.keepsake-dog'
      await downloadEndingCard(game, cardRef.current?.querySelector(artworkSelector) ?? null, design, legacy)
      trackExperienceEvent('memory-card')
    } catch (error) {
      setShareError(error instanceof Error ? error.message : '纪念图暂时无法保存，请稍后再试。')
    } finally {
      setSharing(false)
    }
  }

  return createPortal(
    <GameDialog
      title="纪念图预览"
      titleId="demo-keepsake-title"
      description="选择想留下的内容，再使用系统截屏保存。"
      className="demo-keepsake-modal"
      onClose={onClose}
    >
      <div className="demo-keepsake-designs" role="group" aria-label="纪念卡内容">
        <button className={design === 'scrapbook' ? 'active' : ''} onClick={() => setDesign('scrapbook')} aria-pressed={design === 'scrapbook'}>小狗</button>
        <button className={design === 'passport' ? 'active' : ''} onClick={() => setDesign('passport')} aria-pressed={design === 'passport'}>性格</button>
      </div>
      <div className="demo-keepsake-stage">
        <div className={`demo-keepsake-card ${design}`} ref={cardRef}>
          {design === 'scrapbook' ? (
            <>
              <header className="keepsake-art-header"><span>小狗在人间</span><small>成长纪念 · 02</small></header>
              <KeepsakeIllustration name={game.name} home={game.home} coat={game.coat} />
              <div className="keepsake-art-copy">
                <div className="keepsake-art-heading">
                  <div>
                    <h3 className="demo-keepsake-name">{game.name}</h3>
                    <p className="demo-keepsake-headline">{presentation.headline}</p>
                  </div>
                  <div className="keepsake-art-age"><span><strong>2</strong>岁</span><small>{COAT_META[game.coat].label} · {SEX_META[game.sex].label}</small></div>
                </div>
                <p className="keepsake-art-traits">{presentation.keywords.join(' · ')}</p>
                <blockquote>“{presentation.quote}”</blockquote>
              </div>
            </>
          ) : (
            <KeepsakePersonality game={game} presentation={presentation} />
          )}
        </div>
      </div>
      {!miniTool && (
        <div className="demo-keepsake-actions">
          <button className="primary-button" onClick={saveCard} disabled={sharing}><Download size={16} />{sharing ? '正在生成…' : '保存纪念图'}</button>
          <button className="secondary-button" onClick={onExport}><Download size={15} />导出体验存档</button>
        </div>
      )}
      <p className="demo-keepsake-note">{miniTool ? '使用设备的系统截屏，保存当前纪念弹窗。' : '卡片内没有操作按钮，也可以直接截图分享。'}</p>
      {shareError && <p className="ending-share-error" role="alert">{shareError}</p>}
    </GameDialog>,
    document.querySelector('.dog-game') ?? document.body,
  )
}
