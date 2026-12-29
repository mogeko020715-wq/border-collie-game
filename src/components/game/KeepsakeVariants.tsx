import type { CSSProperties } from 'react'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import { PERSONALITY_META } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import { PERSONALITY_ACCENTS, endingPresentationFor } from '../../game/dog-ending'

interface KeepsakeVariantProps {
  game: GameState
  presentation: ReturnType<typeof endingPresentationFor>
}

export function KeepsakePersonality({ game, presentation }: KeepsakeVariantProps) {
  const key = game.personalityTags[0]
  const title = key ? PERSONALITY_META[key].title : presentation.ending.title
  const description = key ? PERSONALITY_META[key].description : presentation.ending.text
  const accent = key ? PERSONALITY_ACCENTS[key] : '#687b63'

  return (
    <div className="personality-card" style={{ '--personality-accent': accent } as CSSProperties}>
      <header className="keepsake-art-header"><span>小狗在人间</span><small>性格小像</small></header>
      <KeepsakePersonalityArt name={game.name} coat={game.coat} personality={key} />
      <div className="personality-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  )
}
