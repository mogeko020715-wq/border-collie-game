import { useState } from 'react'
import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import DemoFarewellCard from './DemoFarewellCard'
import DemoJourneyDialog from './DemoJourneyDialog'
import type { DemoJourneyDialogMode } from './DemoJourneyDialog'
import DemoKeepsakeDialog from './DemoKeepsakeDialog'
import EndingCard from './EndingCard'
import EndingMomentArt from './EndingMomentArt'
import GameDialog from './GameDialog'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import { endingPresentationFor } from '../../game/dog-ending'
import type { OpenFullVersionHandler } from '../../game/dog-full-version-navigation'
import { fullVersionErrorMessage } from '../../game/dog-full-version-navigation'
import { ageLabel } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'

interface DemoEndingExperienceProps {
  game: GameState
  legacy: LegacyState
  onRestart: () => void
  onOpenJournal: () => void
  onExport: () => void
  onOpenFullVersion: OpenFullVersionHandler
  fullVersionOpening: boolean
}

function RitualProgress({ step }: { step: number }) {
  return (
    <div className="opening-progress" aria-label={`两岁结局第 ${step + 1} 步，共 3 步`}>
      <span>0{step + 1}</span>
      <div aria-hidden="true">{[0, 1, 2].map(index => <i className={index === step ? 'active' : ''} key={index} />)}</div>
      <small>03</small>
    </div>
  )
}

export default function DemoEndingExperience({ game, legacy, onRestart, onOpenJournal, onExport, onOpenFullVersion, fullVersionOpening }: DemoEndingExperienceProps) {
  const [step, setStep] = useState(0)
  const [keepsakeOpen, setKeepsakeOpen] = useState(false)
  const [fullVersionOpen, setFullVersionOpen] = useState(false)
  const [fullVersionError, setFullVersionError] = useState('')
  const [fullRecordOpen, setFullRecordOpen] = useState(false)
  const [journeyDialog, setJourneyDialog] = useState<DemoJourneyDialogMode | null>(null)
  const presentation = endingPresentationFor(game, legacy)

  const requestFullVersion = async (entry: 'demo-ending' | 'demo-full-record') => {
    const result = await onOpenFullVersion(entry)
    if (result.status !== 'opened' && result.status !== 'busy') {
      setFullVersionError(fullVersionErrorMessage(result))
      setFullVersionOpen(true)
    }
  }

  const continueFullVersion = async () => {
    if (fullVersionOpening) return
    setJourneyDialog(null)
    await requestFullVersion('demo-ending')
  }

  if (fullRecordOpen) {
    return (
      <div className="demo-ending-full-record">
        <button type="button" className="ending-ritual-return" onClick={() => setFullRecordOpen(false)}><ChevronLeft size={15} />回到两岁旅程</button>
        <EndingCard game={game} legacy={legacy} onRestart={onRestart} onOpenJournal={onOpenJournal} onExport={onExport} onOpenFullVersion={onOpenFullVersion} fullVersionOpening={fullVersionOpening} />
      </div>
    )
  }

  return (
    <>
      {step === 2 ? (
        <DemoFarewellCard
          game={game}
          progress={<RitualProgress step={step} />}
          actionLabel="查看两岁纪念图"
          onBack={() => setStep(1)}
          onChooseJourney={() => setJourneyDialog('choice')}
          onContinue={() => setKeepsakeOpen(true)}
        />
      ) : (
        <section className="opening-card demo-ending-ritual" aria-label="两岁旅程仪式">
          <RitualProgress step={step} />
          {step === 0 ? (
            <>
              <div className="opening-scene-content demo-ending-moments">
                <div className="ending-ritual-heading">
                  <span>第一站 · 旅程回望</span>
                  <h2>两岁前，先记住这些小事</h2>
                  <p>这些地方你都去过。今天再把那些小事翻出来看看。</p>
                </div>
                <div className="ending-moment-list">
                  {presentation.moments.map(moment => (
                    <article className="ending-moment" key={moment.id}>
                      <EndingMomentArt game={game} moment={moment} />
                      <span className="ending-moment-age">{ageLabel(moment.age)}</span>
                      <div><small>{moment.kind}</small><h3>{moment.title}</h3><p>你选择{moment.choice}。</p></div>
                    </article>
                  ))}
                </div>
              </div>
              <div className="opening-actions">
                <button type="button" className="continue-button" onClick={() => setStep(1)}>现在的你，是什么性格<ChevronRight size={18} /></button>
              </div>
            </>
          ) : (
            <>
              <div className="opening-scene-content" key="personality">
                <div className="opening-visual"><KeepsakePersonalityArt name={game.name} coat={game.coat} personality={game.personalityTags[0]} /></div>
                <div className="opening-scene-copy">
                  <span>第二站 · 长大的样子</span>
                  <h2>{presentation.headline}</h2>
                  <p>{presentation.summary}</p>
                </div>
              </div>
              <div className="opening-actions has-back">
                <button type="button" className="opening-back" onClick={() => setStep(0)}><ChevronLeft size={16} />返回</button>
                <button type="button" className="continue-button" onClick={() => setStep(2)}>走到两岁<ChevronRight size={18} /></button>
              </div>
              <button type="button" className="ending-full-record-link" onClick={() => setFullRecordOpen(true)}>查看完整成长手记</button>
            </>
          )}
        </section>
      )}
      {journeyDialog && (
        <DemoJourneyDialog
          game={game}
          mode={journeyDialog}
          fullVersionOpening={fullVersionOpening}
          onModeChange={setJourneyDialog}
          onContinue={() => { void continueFullVersion() }}
          onRestart={() => { setJourneyDialog(null); onRestart() }}
        />
      )}
      {keepsakeOpen && <DemoKeepsakeDialog game={game} legacy={legacy} onClose={() => setKeepsakeOpen(false)} onExport={onExport} />}
      {fullVersionOpen && (
        <GameDialog
          title="完整版为付费内容"
          titleId="demo-ending-full-version-title"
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
