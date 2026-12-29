import { useState } from 'react'
import { Award, Baby, ChevronDown, ChevronUp, Gift, Heart, Map, PawPrint } from 'lucide-react'
import BorderColliePortrait from '../BorderColliePortrait'
import CompanionPanel from './CompanionPanel'
import GrowthProfileScene from './GrowthProfileScene'
import {
  COAT_META, currentEvent, HOME_META, householdDescription,
  SEX_META, STAT_META, ageLabel,
} from '../../game/dog-story'
import type { GameState, PersonalityKey, StatKey } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'
import { KEEPSAKES } from '../../game/dog-keepsakes'
import { statNarrativeFor } from '../../game/dog-feedback'
import { displayAchievementIdsFor, GROWTH_STAGES } from '../../game/dog-growth'
import AchievementBadge from './AchievementBadge'
import PersonalityProfileBadge from './PersonalityProfileBadge'
import AvatarFramePicker from './AvatarFramePicker'
import KeepsakeDetailDialog from './KeepsakeDetailDialog'
import { IS_DEMO } from '../../game/edition'
import { lifeProfileFor } from '../../game/dog-life-profile'
import { HOME_ICONS, ICONS } from './game-meta'
import { formatLifeDate } from './format'

interface ProfileProps {
  game: GameState
  legacy: LegacyState
  onGameChange: (game: GameState) => void
}

const STAT_PERSONALITIES: Partial<Record<StatKey, PersonalityKey>> = {
  health: 'happy',
  mood: 'foodie',
  bond: 'attached',
  wit: 'smart',
  courage: 'brave',
  mischief: 'playful',
  social: 'social',
}

export default function Profile({ game, legacy, onGameChange }: ProfileProps) {
  const [showAllStats, setShowAllStats] = useState(false)
  const [selectedKeepsake, setSelectedKeepsake] = useState<{ id: string; sequence: number } | null>(null)
  const HomeIcon = HOME_ICONS[game.home]
  const statKeys = (Object.keys(STAT_META) as StatKey[]).sort((left, right) => {
    const valueDifference = game.stats[right] - game.stats[left]
    if (valueDifference !== 0) return valueDifference
    const leftPersonality = STAT_PERSONALITIES[left]
    const rightPersonality = STAT_PERSONALITIES[right]
    return Number(Boolean(rightPersonality && game.personalityTags.includes(rightPersonality))) - Number(Boolean(leftPersonality && game.personalityTags.includes(leftPersonality)))
  })
  const visibleStats = showAllStats ? statKeys : statKeys.slice(0, 3)
  const lifeProfile = lifeProfileFor(game)
  const achievementIds = displayAchievementIdsFor(game)

  return (
    <section className="subpage profile-page">
      <div className="profile-hero">
        <BorderColliePortrait name={game.name} coat={game.coat} frameId={game.avatarFrameId} large />
        <div className="profile-hero-identity">
          <div className="profile-name-line"><h2>{game.name}</h2><PersonalityProfileBadge game={game} /></div>
          <span className="profile-hero-meta">边境牧羊犬 · {ageLabel(currentEvent(game).age)}</span>
        </div>
      </div>
      {!IS_DEMO && <GrowthProfileScene game={game} />}
      <div className="profile-facts">
        <div><HomeIcon size={18} /><span>出生在</span><strong>{HOME_META[game.home].short}</strong></div>
        <div><Heart size={18} /><span>性别毛色</span><strong>{SEX_META[game.sex].label} · {COAT_META[game.coat].label}</strong></div>
        <div><Baby size={18} /><span>同窝排行</span><strong>同窝 {game.litterSize} 只 · 第 {game.birthOrder} 只</strong></div>
        <div><PawPrint size={18} /><span>主人家</span><strong>{householdDescription(game)}</strong></div>
        <div><Map size={18} /><span>家乡印象</span><strong>{HOME_META[game.home].description}</strong></div>
      </div>
      <CompanionPanel game={game} legacy={legacy} onGameChange={onGameChange} />
      {achievementIds.length > 0 && (
        <>
          <div className="profile-section-title"><span>阶段成就</span><small>{achievementIds.length} 枚已获得</small></div>
          <div className="profile-achievement-badges">
            {GROWTH_STAGES.filter(stage => achievementIds.includes(stage.achievement.id)).map(stage => (
              <div key={stage.id}><AchievementBadge stage={stage} /><span>{stage.achievement.title}</span></div>
            ))}
          </div>
          <div className="profile-section-title avatar-frame-title"><span>头像框</span><small>随阶段成就解锁</small></div>
          <AvatarFramePicker game={game} onGameChange={onGameChange} />
        </>
      )}
      {game.keepsakes.length === 0 ? (
        <p className="profile-keepsake-empty"><Gift size={14} />乳牙、绒毛和别的小宝贝，遇见了就会放进这里</p>
      ) : (
        <>
          <div className="profile-section-title"><span>珍贵回忆物</span><small>{game.keepsakes.length} 件已收藏</small></div>
          <div className="profile-keepsakes">
            {game.keepsakes.map((keepsake) => {
              const definition = KEEPSAKES.find((item) => item.id === keepsake)
              const Icon = ICONS[definition?.icon ?? ''] ?? Gift
              return <button type="button" key={keepsake} onClick={() => setSelectedKeepsake(current => ({ id: keepsake, sequence: (current?.id === keepsake ? current.sequence : 0) + 1 }))} aria-label={`查看纪念物：${keepsake}`}><Icon size={14} />{keepsake}</button>
            })}
          </div>
        </>
      )}
      {selectedKeepsake && <KeepsakeDetailDialog game={game} keepsakeId={selectedKeepsake.id} sequence={selectedKeepsake.sequence} onClose={() => setSelectedKeepsake(null)} />}
      {!IS_DEMO && lifeProfile && (
        <div className="profile-life-profile">
          <span>{lifeProfile.stage} · 生活侧写</span>
          <p>{lifeProfile.text}</p>
        </div>
      )}
      <div className="profile-section-title"><span>小狗本事</span><small>一路选出来的拿手事</small></div>
      <div className="profile-stats">
        {visibleStats.map((key) => (
          <div className="profile-stat" key={key}>
            <div><span>{STAT_META[key].label}{!IS_DEMO && ` · Lv.${game.statGrowth[key].level}`}</span><strong>{game.stats[key]}{!IS_DEMO && '%'}</strong></div>
            <div className="profile-stat-track"><span style={{ width: `${game.stats[key]}%`, backgroundColor: STAT_META[key].color }} /></div>
            <p className="profile-stat-note">{statNarrativeFor(key, game.stats[key])}</p>
          </div>
        ))}
      </div>
      <button className="profile-stats-toggle" onClick={() => setShowAllStats((visible) => !visible)} aria-expanded={showAllStats}>
        {showAllStats ? <><ChevronUp size={14} />收起次要本事</> : <><ChevronDown size={14} />查看全部 {statKeys.length} 项本事</>}
      </button>
      <div className="profile-section-title"><span>成年档案</span><small>{legacy.endings.length} 个成年结局</small></div>
      {legacy.endings.length === 0 ? (
        <div className="life-archive-empty"><Award size={21} /><p>完成成长后，名字和成年称号会留在这里。</p></div>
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
