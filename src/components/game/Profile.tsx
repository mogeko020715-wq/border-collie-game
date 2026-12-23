import { Award, Baby, Gift, Heart, Map, PawPrint, Sparkles } from 'lucide-react'
import BorderColliePortrait from '../BorderColliePortrait'
import {
  COAT_META, currentEvent, HOME_META, householdDescription, PERSONALITY_META,
  SEX_META, STAT_META,
} from '../../game/dog-story'
import type { GameState, StatKey } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'
import { HOME_ICONS } from './game-meta'
import { formatLifeDate } from './format'

interface ProfileProps {
  game: GameState
  legacy: LegacyState
}

export default function Profile({ game, legacy }: ProfileProps) {
  const HomeIcon = HOME_ICONS[game.home]

  return (
    <section className="subpage profile-page">
      <div className="profile-hero">
        <BorderColliePortrait name={game.name} coat={game.coat} large />
        <h2>{game.name}</h2>
        <span>边境牧羊犬 · {game.phase === 'ending' ? '一岁半' : `${currentEvent(game).age}月龄`}</span>
      </div>
      <div className="profile-facts">
        <div><HomeIcon size={18} /><span>出生在</span><strong>{HOME_META[game.home].short}</strong></div>
        <div><Heart size={18} /><span>性别毛色</span><strong>{SEX_META[game.sex].label} · {COAT_META[game.coat].label}</strong></div>
        <div><Baby size={18} /><span>同窝排行</span><strong>同窝 {game.litterSize} 只 · 第 {game.birthOrder} 只</strong></div>
        <div><PawPrint size={18} /><span>主人家</span><strong>{householdDescription(game)}</strong></div>
        <div><Map size={18} /><span>家乡印象</span><strong>{HOME_META[game.home].description}</strong></div>
      </div>
      {game.keepsakes.length === 0 ? (
        <p className="profile-keepsake-empty"><Gift size={14} />珍贵回忆物会在成长中慢慢收藏</p>
      ) : (
        <>
          <div className="profile-section-title"><span>珍贵回忆物</span><small>{game.keepsakes.length} 件已收藏</small></div>
          <div className="profile-keepsakes">
            {game.keepsakes.map((keepsake) => <span key={keepsake}><Gift size={14} />{keepsake}</span>)}
          </div>
        </>
      )}
      <div className="profile-section-title"><span>本世性格标签</span><small>{game.personalityTags.length} 枚已收集</small></div>
      {game.personalityTags.length === 0 ? (
        <p className="personality-empty">在 6 月龄、1 岁和成年节点，会形成并收藏性格标签。</p>
      ) : (
        <div className="personality-chips">
          {game.personalityTags.map((tag) => <span key={tag}><Sparkles size={13} />{PERSONALITY_META[tag].title}</span>)}
        </div>
      )}
      <div className="profile-section-title"><span>狗生天赋</span><small>由你的每一次选择塑造</small></div>
      <div className="profile-stats">
        {(Object.keys(STAT_META) as StatKey[]).map((key) => (
          <div className="profile-stat" key={key}>
            <div><span>{STAT_META[key].label}</span><strong>{game.stats[key]}</strong></div>
            <div className="profile-stat-track"><span style={{ width: `${game.stats[key]}%`, backgroundColor: STAT_META[key].color }} /></div>
          </div>
        ))}
      </div>
      <div className="profile-section-title"><span>往世回响</span><small>{legacy.endings.length} 段成年回忆</small></div>
      {legacy.endings.length === 0 ? (
        <div className="life-archive-empty"><Award size={21} /><p>走完这一世，成年称号会保存在这里。</p></div>
      ) : (
        <div className="life-archive">
          {legacy.endings.map((record) => {
            const ArchivedHomeIcon = HOME_ICONS[record.home]
            return (
              <article className="life-record" key={record.id}>
                <span className="life-record-icon"><Award size={19} /></span>
                <div>
                  <h3>{record.name} · {record.title}</h3>
                  <p><ArchivedHomeIcon size={12} />{HOME_META[record.home].short}<i />{formatLifeDate(record.completedAt)}</p>
                </div>
                <span>{record.friends} 位好朋狗</span>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
