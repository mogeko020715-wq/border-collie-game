import { useState } from 'react'
import PixelUiIcon from './PixelUiIcon'
import KeepsakeIllustration from './KeepsakeIllustration'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import OpeningCompanions from './OpeningCompanions'
import type { GameState } from '../../game/dog-story'
import { householdCompanionsFor } from '../../game/dog-companions'

interface OpeningCardProps {
  game: GameState
  onContinue: () => void
  onPage: () => void
}

const HOME_COPY = {
  city: '梧桐里的车笛远远响着。这个小窝，以后就是你的安心角落。',
  country: '稻田边的风会吹进院子。这个小窝，以后就是你的安心角落。',
  grassland: '风从草坡上吹过来。这个小窝，以后就是你的安心角落。',
}

const COMPANION_COUNT_LABELS = ['', '一', '两', '三', '四']

export default function OpeningCard({ game, onContinue, onPage }: OpeningCardProps) {
  const [step, setStep] = useState(0)
  const companions = householdCompanionsFor(game, true)
  const scenes = [
    {
      id: 'home',
      kicker: '第一幕 · 新家',
      title: `${game.name}，这里就是你的家了`,
      text: game.litterTogether ? '旁边还是熟悉的伙伴。以后，我们还一起在这里长大。' : HOME_COPY[game.home],
      action: companions.length > 0 ? '认识家里的伙伴' : '看看谁在等你',
    },
    {
      id: 'family',
      kicker: '第二幕 · 陪伴',
      title: companions.length > 0 ? `家里还有${COMPANION_COUNT_LABELS[companions.length] ?? companions.length}位毛茸茸的住客` : '这一份陪伴，先都给你',
      text: companions.length > 0 ? '先从名字认识吧。以后，还有很多时间慢慢熟悉。' : '家里暂时没有别的毛孩子。主人的怀抱和目光，会陪你熟悉这里。',
      action: '一起开始成长',
    },
  ]
  const scene = scenes[step]

  const advance = () => {
    onPage()
    if (step === scenes.length - 1) onContinue()
    else setStep((current) => current + 1)
  }

  return (
    <section className="opening-card" aria-label="开场导入">
      <div className="opening-progress" aria-label={`开场第 ${step + 1} 幕，共 ${scenes.length} 幕`}>
        <span>0{step + 1}</span>
        <div aria-hidden="true">{scenes.map((item, index) => <i className={index === step ? 'active' : ''} key={item.id} />)}</div>
        <small>0{scenes.length}</small>
      </div>

      <div className="opening-scene-content" key={scene.id}>
        <div className="opening-visual">
          {step === 0 && <KeepsakeIllustration name={game.name} home={game.home} coat={game.coat} stage="puppy" scene="birth" />}
          {step === 1 && (companions.length > 0
            ? <OpeningCompanions companions={companions} />
            : <KeepsakePersonalityArt name={game.name} coat={game.coat} personality="attached" />)}
                  </div>
        <div className="opening-scene-copy">
          <span>{scene.kicker}</span>
          <h2>{scene.title}</h2>
          <p>{scene.text}</p>
        </div>
      </div>

      <div className={`opening-actions ${step > 0 ? 'has-back' : ''}`}>
        {step > 0 && <button type="button" className="opening-back" onClick={() => setStep((current) => current - 1)}><PixelUiIcon name="back" size={16} />上一幕</button>}
        <button type="button" className="continue-button" onClick={advance}>{scene.action}<PixelUiIcon name="arrow" size={18} /></button>
      </div>
    </section>
  )
}
