import { useState } from 'react'
import { Check, ChevronRight, Sparkles } from 'lucide-react'
import GameDialog from './GameDialog'
import PersonalitySymbol from './PersonalitySymbol'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import { PERSONALITY_META } from '../../game/dog-story'
import type { GameState, PersonalityKey } from '../../game/dog-story'

interface PersonalityProfileBadgeProps {
  game: GameState
}

export default function PersonalityProfileBadge({ game }: PersonalityProfileBadgeProps) {
  const [selected, setSelected] = useState<PersonalityKey | null>(null)
  const latest = game.personalityTags[game.personalityTags.length - 1]

  if (!latest) return <span className="profile-personality-empty"><Sparkles size={11} />性格形成中</span>

  return (
    <>
      <button type="button" className={`profile-personality-badge personality-${latest}`} onClick={() => setSelected(latest)} aria-label={`查看性格：${PERSONALITY_META[latest].title}`}>
        <PersonalitySymbol personality={latest} size={15} />
        <span>{PERSONALITY_META[latest].title}</span>
        <ChevronRight size={11} />
      </button>
      {selected && (
        <GameDialog
          key={selected}
          title={PERSONALITY_META[selected].title}
          titleId="profile-personality-title"
          className={`profile-personality-modal personality-${selected}`}
          onClose={() => setSelected(null)}
        >
          <div className="profile-personality-composition" key={selected}>
            <div className="profile-personality-kicker"><span>性格手帖</span><i />{game.name}</div>
            <div className="profile-personality-art">
              <KeepsakePersonalityArt name={game.name} coat={game.coat} personality={selected} />
              <span className="profile-personality-art-index">NO.{String(game.personalityTags.indexOf(selected) + 1).padStart(2, '0')}</span>
              <span className="profile-personality-art-caption">{game.name} · 性格小像</span>
            </div>
            <blockquote>{PERSONALITY_META[selected].description}</blockquote>
          </div>
          {game.personalityTags.length > 1 && (
            <div className="profile-personality-switch" role="group" aria-label="切换性格手帖">
              {game.personalityTags.map(tag => (
                <button type="button" className={selected === tag ? 'active' : ''} key={tag} onClick={() => setSelected(tag)} aria-pressed={selected === tag} aria-label={`查看${PERSONALITY_META[tag].title}`} title={PERSONALITY_META[tag].title}>
                  <PersonalitySymbol personality={tag} size={17} />
                </button>
              ))}
            </div>
          )}
          <div className="profile-personality-signoff"><span>主人发现的小习惯</span><strong>{game.name}</strong></div>
          <button type="button" className="continue-button" onClick={() => setSelected(null)}><Check size={17} />收好这页性格手帖</button>
        </GameDialog>
      )}
    </>
  )
}
