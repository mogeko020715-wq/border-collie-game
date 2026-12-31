import DogFigure from './DogFigure'
import GameDialog from './GameDialog'
import PixelUiIcon from './PixelUiIcon'
import type { GameState } from '../../game/dog-story'

export type DemoJourneyDialogMode = 'choice' | 'continue'

interface DemoJourneyDialogProps {
  game: GameState
  mode: DemoJourneyDialogMode
  fullVersionOpening: boolean
  onModeChange: (mode: DemoJourneyDialogMode | null) => void
  onContinue: () => void
  onRestart: () => void
}

export default function DemoJourneyDialog({ game, mode, fullVersionOpening, onModeChange, onContinue, onRestart }: DemoJourneyDialogProps) {
  if (mode === 'continue') {
    return (
      <GameDialog
        title={`继续${game.name}的六岁旅程`}
        titleId="demo-journey-continue-title"
        description="保留这只小狗已经形成的性格与成长记录，继续往成年生活走。"
        className="demo-journey-dialog demo-journey-continue-dialog"
        backdropClassName="demo-journey-backdrop"
        onClose={() => onModeChange('choice')}
      >
        <DogFigure name={game.name} coat={game.coat} stage="adult" expression="relaxed" className="demo-journey-dog" width={92} height={92} />
        <div className="demo-journey-values" aria-label="完整版继承内容"><span>两岁至六岁</span><span>成年日常</span><span>继承真实记录</span></div>
        <p className="demo-journey-price">完整版为付费内容，具体价格与解锁方式以作者主页为准。</p>
        <button type="button" className="continue-button" onClick={onContinue} disabled={fullVersionOpening}>{fullVersionOpening ? '正在保存并打开…' : '保存进度并打开完整版'}</button>
        <button type="button" className="secondary-button demo-journey-secondary" onClick={() => onModeChange('choice')}>先留在这里</button>
      </GameDialog>
    )
  }

  return (
    <GameDialog
      title="下一页，想怎么走？"
      titleId="demo-journey-choice-title"
      description={`${game.name}的两岁纪念，收好了。可以陪熟悉的小狗继续长大，也可以翻开另一只小狗的新故事。`}
      className="demo-journey-dialog demo-journey-choice-dialog"
      backdropClassName="demo-journey-backdrop"
      onClose={() => onModeChange(null)}
    >
      <div className="demo-journey-options">
        <button type="button" className="demo-journey-option continue" onClick={() => onModeChange('continue')}>
          <span className="demo-journey-option-icon"><PixelUiIcon name="journal" size={20} /></span>
          <span><strong>继续陪它长大</strong><small>继承{game.name}的名字、性格与回忆</small></span>
          <PixelUiIcon name="arrow" size={16} />
        </button>
        <button type="button" className="demo-journey-option restart" onClick={onRestart}>
          <span className="demo-journey-option-icon"><PixelUiIcon name="restart" size={20} /></span>
          <span><strong>重新开始</strong><small>假如有平行宇宙，去看看那个世界里的小狗。</small></span>
          <PixelUiIcon name="arrow" size={16} />
        </button>
      </div>
    </GameDialog>
  )
}
