import { Award, Gift, Heart, RotateCcw, ScrollText, Sparkles } from 'lucide-react'
import BorderColliePortrait from '../BorderColliePortrait'
import { endingPresentationFor } from '../../game/dog-ending'
import { ageLabel, growthGoalsFor } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'

interface EndingCardProps {
  game: GameState
  legacy: LegacyState
  onRestart: () => void
  onOpenJournal: () => void
}

export default function EndingCard({ game, legacy, onRestart, onOpenJournal }: EndingCardProps) {
  const presentation = endingPresentationFor(game, legacy)
  const goals = growthGoalsFor(game)
  const completedGoals = goals.filter((goal) => goal.complete).length

  return (
    <article className="ending-card">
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
      <button className="continue-button" onClick={onRestart}><RotateCcw size={17} />随机换一只小狗</button>
      <button className="ending-journal-button" onClick={onOpenJournal}><ScrollText size={16} />再看看这只小狗的成长册</button>
    </article>
  )
}
