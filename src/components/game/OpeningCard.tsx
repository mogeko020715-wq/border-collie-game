import { Cat, ChevronRight, Dog, Heart } from 'lucide-react'
import BorderColliePortrait from '../BorderColliePortrait'
import { HOME_META } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import { householdCompanionsFor } from '../../game/dog-companions'

interface OpeningCardProps {
  game: GameState
  onContinue: () => void
}

export default function OpeningCard({ game, onContinue }: OpeningCardProps) {
  const companions = householdCompanionsFor(game)

  return (
    <section className="opening-card">
      <div className="story-chapter opening-step"><span />先认识一下家人<span /></div>
      <div className="opening-hero opening-step" style={{ animationDelay: '120ms' }}>
        <BorderColliePortrait name={game.name} coat={game.coat} large />
        <p>{HOME_META[game.home].label}</p>
        <h2>{game.name}，这里就是你的家了</h2>
      </div>

      {companions.length > 0 ? (
        <div className="opening-companions">
          <p className="opening-section-title opening-step" style={{ animationDelay: '280ms' }}>家里还有这些小伙伴</p>
          {companions.map((companion, index) => {
            const CompanionIcon = companion.species === 'cat' ? Cat : Dog
            return (
              <article className="opening-companion opening-step" style={{ animationDelay: `${400 + index * 140}ms` }} key={companion.id}>
                <span className={`opening-companion-icon ${companion.species}`}><CompanionIcon size={25} strokeWidth={1.6} /></span>
                <div><span>{companion.breed}</span><h3>{companion.name}</h3><p>{companion.note}</p></div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="opening-only-pet opening-step" style={{ animationDelay: '360ms' }}>
          <Heart size={19} />
          <p>家里暂时没有别的毛孩子，主人的怀抱和目光都留给你。</p>
        </div>
      )}

      <button className="continue-button opening-continue opening-step" style={{ animationDelay: `${560 + companions.length * 140}ms` }} onClick={onContinue}>
        一起开始成长<ChevronRight size={18} />
      </button>
    </section>
  )
}
