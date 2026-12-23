import { Award, ChevronRight, Gift, Sparkles } from 'lucide-react'
import BorderColliePortrait from '../BorderColliePortrait'
import { PERSONALITY_META, STAT_META } from '../../game/dog-story'
import type { GameState, StatKey } from '../../game/dog-story'
import { resultReactionFor } from '../../game/dog-feedback'
import { IS_DEMO } from '../../game/edition'
import { achievementForId } from '../../game/dog-growth'

export type CelebrationType = 'personality' | 'keepsake'

interface ResultCardProps {
  game: GameState
  onCelebrate: (type: CelebrationType) => void
}

export default function ResultCard({ game, onCelebrate }: ResultCardProps) {
  const achievement = game.lastAchievement ? achievementForId(game.lastAchievement) : undefined
  return (
    <article className="result-card" key={`${game.deck[game.eventIndex]}-result`}>
      <div className="result-reaction">
        <BorderColliePortrait name={game.name} coat={game.coat} />
        <div><span>这一刻的小狗</span><p>{resultReactionFor(game)}</p></div>
      </div>
      <div className="story-chapter"><span />你的选择 · {game.lastChoice}<span /></div>
      <h2>{game.name}的这一天</h2>
      <p className="result-text">{game.lastResult}</p>

      {(game.lastKeepsake || game.lastPersonality || achievement) && (
        <div className="result-rewards" aria-label="本次成长奖励">
          {!IS_DEMO && achievement && (
            <div className="result-reward achievement">
              <Award size={19} />
              <div><span>阶段成就</span><strong>{achievement.title}</strong><p>{achievement.description}</p></div>
            </div>
          )}
          {game.lastKeepsake && (
            <button type="button" className="result-reward keepsake" onClick={() => onCelebrate('keepsake')} aria-label={`查看纪念物：${game.lastKeepsake}`}>
              <Gift size={19} />
              <div><span>收藏回忆物</span><strong>{game.lastKeepsake}</strong><span className="result-reward-action">看看纪念<ChevronRight size={13} /></span></div>
            </button>
          )}
          {game.lastPersonality && (
            <button type="button" className="result-reward personality" onClick={() => onCelebrate('personality')} aria-label={`查看性格标签：${PERSONALITY_META[game.lastPersonality].title}`}>
              <Sparkles size={19} />
              <div>
                <span>性格形成</span>
                <strong>{PERSONALITY_META[game.lastPersonality].title}</strong>
                {IS_DEMO && <p>{PERSONALITY_META[game.lastPersonality].description}</p>}
                <span className="result-reward-action">看看标签<ChevronRight size={13} /></span>
              </div>
            </button>
          )}
        </div>
      )}

      <div className="stat-changes" aria-label="本次属性变化">
        {(Object.entries(game.lastDelta ?? {}) as [StatKey, number][]).filter(([, value]) => value !== 0).map(([key, value]) => (
          <span className={value > 0 ? 'positive' : 'negative'} key={key}>
            {STAT_META[key].label} {value > 0 ? '+' : ''}{value}
          </span>
        ))}
        {(game.lastFriendsDelta ?? 0) > 0 && <span className="positive">好朋狗 +{game.lastFriendsDelta}</span>}
      </div>
      <p className="result-note">已经写进成长册</p>
    </article>
  )
}
