import { Check, PawPrint } from 'lucide-react'
import GameDialog from './GameDialog'
import KeepsakeArt from './KeepsakeArt'
import PersonalitySymbol from './PersonalitySymbol'
import { PERSONALITY_META } from '../../game/dog-story'
import { KEEPSAKES } from '../../game/dog-keepsakes'
import type { GameState } from '../../game/dog-story'
import type { CelebrationType } from './ResultCard'

interface CelebrationDialogProps {
  type: CelebrationType
  game: GameState
  onClose: () => void
}

export default function CelebrationDialog({ type, game, onClose }: CelebrationDialogProps) {
  if (type === 'personality' && !game.lastPersonality) return null
  if (type === 'keepsake' && !game.lastKeepsake) return null

  const isPersonality = type === 'personality'
  const title = isPersonality ? PERSONALITY_META[game.lastPersonality!].title : game.lastKeepsake!
  const description = isPersonality
    ? PERSONALITY_META[game.lastPersonality!].description
    : KEEPSAKES.find((keepsake) => keepsake.id === game.lastKeepsake)?.description
      ?? `主人把它收进盒子，你凑过去闻了闻，都是家里熟悉的味道。`

  return (
    <GameDialog
      title={title}
      titleId={`celebration-${type}-title`}
      description={description}
      icon={isPersonality ? <PersonalitySymbol personality={game.lastPersonality!} size={30} /> : undefined}
      className={`celebration-modal ${type}`}
      onClose={onClose}
    >
      {!isPersonality && <div className="celebration-keepsake-art"><KeepsakeArt id={game.lastKeepsake!} animated /></div>}
      <p className="celebration-kicker">{isPersonality ? '主人发现了你的一个小习惯' : '今天收进回忆盒的小东西'}</p>
      <p className="celebration-note">
        {isPersonality
          ? `${game.name}最近的小习惯，主人已经先认出来了。`
          : '以后打开盒子，还能再闻见今天。'}
      </p>
      {!isPersonality && <div className="celebration-keepsake-note"><PawPrint size={14} />已放进{game.name}的成长回忆盒</div>}
      <button className="continue-button" onClick={onClose}>
        <Check size={17} />{isPersonality ? '记住这个新习惯' : '好好收起来'}
      </button>
    </GameDialog>
  )
}
