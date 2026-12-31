import { useRef, useState } from 'react'
import { Award, Camera, Download, Gift, Heart, RotateCcw, ScrollText, Sparkles } from 'lucide-react'
import BorderColliePortrait from '../BorderColliePortrait'
import DemoKeepsakeDialog from './DemoKeepsakeDialog'
import EndingMomentArt from './EndingMomentArt'
import GameDialog from './GameDialog'
import { endingPresentationFor } from '../../game/dog-ending'
import { ageLabel, growthGoalsFor } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'
import { IS_DEMO } from '../../game/edition'
import { DEVELOPMENT_INFO } from '../../game/development-info'
import { downloadEndingCard } from '../../game/dog-share'
import { trackExperienceEvent } from '../../game/dog-experience'
import type { OpenFullVersionHandler } from '../../game/dog-full-version-navigation'
import { fullVersionErrorMessage } from '../../game/dog-full-version-navigation'

interface EndingCardProps {
  game: GameState
  legacy: LegacyState
  onRestart: () => void
  onOpenJournal: () => void
  onExport: () => void
  onOpenFullVersion: OpenFullVersionHandler
  fullVersionOpening: boolean
}

export default function EndingCard({ game, legacy, onRestart, onOpenJournal, onExport, onOpenFullVersion, fullVersionOpening }: EndingCardProps) {
  const cardRef = useRef<HTMLElement>(null)
  const [sharing, setSharing] = useState(false)
  const [shareError, setShareError] = useState('')
  const [keepsakeOpen, setKeepsakeOpen] = useState(false)
  const [fullVersionOpen, setFullVersionOpen] = useState(false)
  const [fullVersionError, setFullVersionError] = useState('')
  const presentation = endingPresentationFor(game, legacy)

  const requestFullVersion = async (entry: 'demo-ending' | 'demo-full-record') => {
    const result = await onOpenFullVersion(entry)
    if (result.status !== 'opened' && result.status !== 'busy') {
      setFullVersionError(fullVersionErrorMessage(result))
      setFullVersionOpen(true)
    }
  }
  const goals = growthGoalsFor(game)
  const completedGoals = goals.filter((goal) => goal.complete).length

  const shareCard = async () => {
    setSharing(true)
    setShareError('')
    try {
      await downloadEndingCard(game, cardRef.current?.querySelector('svg.border-collie-portrait') ?? null, 'scrapbook', legacy)
      trackExperienceEvent('memory-card')
    } catch (error) {
      setShareError(error instanceof Error ? error.message : '纪念卡暂时无法导出，请稍后再试。')
    } finally {
      setSharing(false)
    }
  }

  return (
    <>
    <article className="ending-card" ref={cardRef}>
      <BorderColliePortrait name={game.name} coat={game.coat} large />
      <div className="ending-eyebrow"><span />小狗纪念页<span /></div>
      <p className="ending-label">{game.name}的成长手记</p>
      <h2>{presentation.headline}</h2>
      <p className="ending-description">{presentation.summary}</p>
      <div className="ending-keywords" aria-label="这只小狗的关键词">
        {presentation.keywords.map((keyword) => <span key={keyword}><Sparkles size={12} />{keyword}</span>)}
      </div>

      <section className="ending-moments" aria-label="最想记住的三个瞬间">
        <div className="ending-section-heading"><span>长大后，还想记住的三个瞬间</span><small>{game.history.length} 段故事</small></div>
        <div className="ending-moment-list">
          {presentation.moments.map((moment) => (
            <article className="ending-moment" key={moment.id}>
              {IS_DEMO && <EndingMomentArt game={game} moment={moment} />}
              <span className="ending-moment-age">{ageLabel(moment.age)}</span>
              <div><small>{moment.kind}</small><h3>{moment.title}</h3><p>你选择{moment.choice}。</p></div>
            </article>
          ))}
        </div>
      </section>

      {(game.friends > 0 || game.keepsakes.length > 0) && (
        <div className="ending-memory-line" aria-label="这只小狗的友情与纪念物">
          {game.friends > 0 && <span><Heart size={13} />{game.friends} 位好朋狗</span>}
          {game.keepsakes.map((keepsake) => <span key={keepsake}><Gift size={13} />{keepsake}</span>)}
        </div>
      )}

      <blockquote>“{presentation.quote}”</blockquote>

      <div className="ending-records-heading">这只小狗的小记录</div>
      <div className="ending-summary">
        <div><strong>{game.history.length}</strong><span>段成长故事</span></div>
        <div><strong>{game.friends}</strong><span>位好朋狗</span></div>
        <div><strong>{game.stats.mood}</strong><span>快乐指数</span></div>
      </div>
      <p className="ending-plan"><Award size={14} />成长小目标完成 {completedGoals}/{goals.length}</p>
      <div className="ending-next"><strong>{presentation.nextTitle}</strong><p>{presentation.nextText}</p></div>
      {IS_DEMO && (
        <section className="full-version-preview" aria-label="完整版内容预告">
          <span>两岁快乐，故事还可以继续</span>
          <h3>在完整版，陪这只小狗走到六岁</h3>
          <ul>
            <li>固定伙伴与旧友重逢</li>
            <li>成年工作与责任</li>
            <li>阶段成就和六岁纪念</li>
          </ul>
          <p>先导出体验存档，再在完整版选择“继承并继续”。名字、家庭、性格、历史和回忆物都会保留。</p>
          <div className="full-version-actions">
            <button onClick={onExport}><Download size={15} />导出体验存档</button>
            <button onClick={() => { void requestFullVersion('demo-full-record') }} type="button" className="full-version-link" disabled={fullVersionOpening}>{fullVersionOpening ? '正在打开完整版…' : '打开完整版'}</button>
          </div>
        </section>
      )}
      {!IS_DEMO && (
        <section className="ending-next" aria-label="作者的话与版本价格说明">
          <strong>谢谢你陪{game.name}走到六岁</strong>
          {DEVELOPMENT_INFO.authorParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="full-version-author">{DEVELOPMENT_INFO.details}</p>
        </section>
      )}
      <button className="continue-button" onClick={onRestart}><RotateCcw size={17} />重新开始</button>
      <button className="ending-journal-button" onClick={onOpenJournal}><ScrollText size={16} />再看看这只小狗的成长册</button>
      <button className="ending-share-button" onClick={() => { if (IS_DEMO) setKeepsakeOpen(true); else void shareCard() }} disabled={!IS_DEMO && sharing}>
        {IS_DEMO ? <Camera size={16} /> : <Download size={16} />}
        {IS_DEMO ? '查看两岁纪念图' : sharing ? '正在生成纪念卡…' : '保存小狗纪念卡'}
      </button>
      {shareError && <p className="ending-share-error" role="alert">{shareError}</p>}
    </article>
    {IS_DEMO && keepsakeOpen && <DemoKeepsakeDialog game={game} legacy={legacy} onClose={() => setKeepsakeOpen(false)} onExport={onExport} />}
    {fullVersionOpen && (
      <GameDialog
        title="完整版为付费内容"
        titleId="full-version-title"
        description="两岁体验已结束，完整版将陪伴这只小狗走到六岁。具体价格与解锁方式，请以作者主页说明为准。"
        onClose={() => setFullVersionOpen(false)}
        className="full-version-dialog"
      >
        <section className="full-version-unlocks" aria-label="完整版可解锁玩法">
          <h3>完整版可以解锁</h3>
          <ul>
            <li>两岁至六岁的连续生活与成年日常</li>
            <li>固定伙伴、旧友重逢与年轻伙伴引导</li>
            <li>地区工作、责任、技能和成长路线</li>
            <li>五阶段成就、纪念物与六岁纪念</li>
            <li>继承当前名字、家庭、性格、历史和回忆物</li>
          </ul>
        </section>
        <p className="full-version-error" role="alert">{fullVersionError || '这次没能自动打开完整版，请去作者主页看看完整版；也可以先导出体验存档。'}</p>
        <p className="full-version-author">玩法与价格详情请看作者主页。也可以先导出体验存档，之后在完整版选择“继承并继续”。</p>
        <button className="continue-button" onClick={() => { setFullVersionOpen(false); onExport() }}><Download size={16} />先导出体验存档</button>
        <button className="secondary-button dialog-secondary-action" onClick={() => setFullVersionOpen(false)}>知道了</button>
      </GameDialog>
    )}
    </>
  )
}
