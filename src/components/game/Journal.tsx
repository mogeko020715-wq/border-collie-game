import PixelUiIcon from './PixelUiIcon'
import { growthGoalsFor, currentEvent, ageLabel } from '../../game/dog-story'
import type { GameState, HistoryEntry } from '../../game/dog-story'
import { displayAchievementIdsFor, growthStageForAge } from '../../game/dog-growth'
import { IS_DEMO } from '../../game/edition'
import AchievementBadge from './AchievementBadge'

export type JournalSection = 'memories' | 'goals'

interface JournalProps {
  game: GameState
  section: JournalSection
  onSectionChange: (section: JournalSection) => void
}

const MEMORY_GROUPS: { id: string; label: string; matches: (entry: HistoryEntry) => boolean }[] = [
  { id: 'early', label: '1–6 月龄', matches: (entry) => entry.age <= 6 },
  { id: 'first-year', label: '7–12 月龄', matches: (entry) => entry.age >= 7 && entry.age <= 12 },
  { id: 'adult', label: '成年新章', matches: (entry) => entry.age > 12 },
]

export default function Journal({ game, section, onSectionChange }: JournalProps) {
  const goals = growthGoalsFor(game)
  const completedGoals = goals.filter((goal) => goal.complete).length
  const stage = growthStageForAge(currentEvent(game).age)
  const achievementIds = displayAchievementIdsFor(game)
  const memoryGroups = [...MEMORY_GROUPS].reverse()

  return (
    <section className="subpage journal-page">
      <div className="subpage-heading">
        <div><span>闻过的味道，做过的选择</span><h2>{game.name}的成长册</h2></div>
        <span className="subpage-count">{game.history.length} 段</span>
      </div>
      <div className="journal-section-tabs" role="group" aria-label="成长册内容">
        <button className={section === 'memories' ? 'active' : ''} onClick={() => onSectionChange('memories')} aria-pressed={section === 'memories'}>回忆</button>
        <button className={section === 'goals' ? 'active' : ''} onClick={() => onSectionChange('goals')} aria-pressed={section === 'goals'}>成长小目标 <span>{completedGoals}/{goals.length}</span></button>
      </div>

      {section === 'goals' ? (
        <section className="growth-goals" aria-label="成长小目标">
          <div className="growth-goals-heading">
            <span><PixelUiIcon name="award" size={16} />{!IS_DEMO ? `${stage.label} · 成长小目标` : '成长小目标'}</span>
            <strong>已完成 {completedGoals}/{goals.length}</strong>
          </div>
          <div className="growth-goal-list">
            {goals.map((goal) => {
              const goalIcon = goal.id === 'vaccines' ? 'health' : goal.id === 'friend' ? 'paw' : goal.id === 'keepsake' ? 'gift' : 'award'
              return (
                <article className={`growth-goal ${goal.complete ? 'complete' : ''}`} key={goal.id}>
                  <span className="growth-goal-icon"><PixelUiIcon name={goalIcon} size={18} /></span>
                  <div><h3>{goal.title}</h3><p>{goal.description}</p></div>
                  <span className="growth-goal-progress">{goal.complete ? <><PixelUiIcon name="check" size={12} />完成</> : `${goal.value}/${goal.target}`}</span>
                </article>
              )
            })}
          </div>
          {achievementIds.includes(stage.achievement.id) && (
            <article className="stage-achievement">
              <AchievementBadge stage={stage} />
              <div><strong>{stage.achievement.title}</strong><p>{IS_DEMO && stage.id === 'young-adult' ? '完成免疫、认识好朋狗、收藏纪念，并走到两岁。' : stage.achievement.description} 获得纪念：{stage.achievement.keepsake}。</p></div>
            </article>
          )}
        </section>
      ) : game.history.length === 0 ? (
        <div className="empty-state"><PixelUiIcon name="journal" size={32} /><h3>第一页还没踩上爪印</h3><p>回到生活，先挑一件小事去做吧。</p></div>
      ) : (
        <div className="journal-groups">
          {memoryGroups.map((group) => {
            const entries = game.history.filter(group.matches).reverse()
            if (entries.length === 0) return null
            return (
              <section className="journal-group" key={group.id} aria-label={group.label}>
                <div className="journal-group-heading"><span>{group.label}</span><small>{entries.length} 段</small><i /></div>
                <div className="journal-list">
                  {entries.map((entry, index) => (
                    <article className="journal-entry" key={`${entry.eventId}-${index}`}>
                      <div className="journal-age">{ageLabel(entry.age)}</div>
                      <div className="journal-entry-body">
                        <h3>{entry.title}</h3>
                        <span className="journal-choice">你的选择 · {entry.choice}</span>
                        {entry.keepsake && <span className="journal-keepsake"><PixelUiIcon name="gift" size={12} />收藏：{entry.keepsake}</span>}
                        <p>{entry.result}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </section>
  )
}
