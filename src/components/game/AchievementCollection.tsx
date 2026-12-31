import { useState } from 'react'
import PixelUiIcon from './PixelUiIcon'
import AchievementBadge from './AchievementBadge'
import GameDialog from './GameDialog'
import { currentEvent, growthGoalsFor } from '../../game/dog-story'
import { GROWTH_STAGES, displayAchievementIdsFor, growthStageForAge } from '../../game/dog-growth'
import { IS_DEMO } from '../../game/edition'
import type { GameState } from '../../game/dog-story'

interface AchievementCollectionProps {
  game: GameState
}

export default function AchievementCollection({ game }: AchievementCollectionProps) {
  const [selectedStageId, setSelectedStageId] = useState<string | null>(null)
  const currentStage = growthStageForAge(currentEvent(game).age)
  const stages = GROWTH_STAGES.filter(stage => !IS_DEMO || stage.maxAge <= 24)
  const achievementIds = displayAchievementIdsFor(game)
  const selectedStage = GROWTH_STAGES.find(stage => stage.id === selectedStageId)
  const goals = growthGoalsFor(game)
  const completedGoals = goals.filter(goal => goal.complete).length

  return (
    <section className="achievement-collection" aria-label="年龄成就勋章">
      <div className="achievement-collection-heading">
        <div><span>每个年龄段，都有一枚认真长大的证据</span><h3>成长勋章</h3></div>
        <strong>{achievementIds.length}/{stages.length}</strong>
      </div>
      <div className="achievement-gallery">
        {stages.map(stage => {
          const unlocked = achievementIds.includes(stage.achievement.id)
          const current = currentStage.id === stage.id
          return (
            <button
              type="button"
              className={`achievement-card ${unlocked ? 'unlocked' : 'locked'} ${current ? 'current' : ''}`}
              key={stage.id}
              onClick={() => setSelectedStageId(stage.id)}
              aria-label={`${stage.achievement.title}，${unlocked ? '已解锁' : current ? '当前阶段，未解锁' : '未解锁'}，查看详情`}
            >
              <AchievementBadge stage={stage} unlocked={unlocked} />
              <span>{stage.label}</span>
              <strong>{stage.achievement.title}</strong>
              <small>{unlocked ? '已获得' : current ? '本阶段进行中' : '尚未解锁'}</small>
            </button>
          )
        })}
      </div>

      <article className="achievement-current-goals">
        <div className="achievement-current-heading">
          <span><PixelUiIcon name="award" size={16} />{IS_DEMO ? '两岁精选 · 成长目标' : `${currentStage.label} · 当前目标`}</span>
          <strong>{completedGoals}/{goals.length}</strong>
        </div>
        <div className="achievement-goal-list">
          {goals.map(goal => (
            <div className={`achievement-goal ${goal.complete ? 'complete' : ''}`} key={goal.id}>
              <span>{goal.complete ? <PixelUiIcon name="check" size={13} /> : <PixelUiIcon name="lock" size={12} />}</span>
              <div><strong>{goal.title}</strong><p>{goal.description}</p></div>
              <small>{goal.complete ? '完成' : `${goal.value}/${goal.target}`}</small>
            </div>
          ))}
        </div>
      </article>

      {selectedStage && (
        <GameDialog
          title={selectedStage.achievement.title}
          titleId="achievement-detail-title"
          description={IS_DEMO && selectedStage.id === 'young-adult' ? '完成免疫、认识好朋狗、收藏纪念，并走到两岁。' : selectedStage.achievement.description}
          className="achievement-detail-modal"
          onClose={() => setSelectedStageId(null)}
        >
          <div className="achievement-detail-art"><AchievementBadge stage={selectedStage} unlocked={achievementIds.includes(selectedStage.achievement.id)} /></div>
          <div className="achievement-detail-meta">
            <span>{selectedStage.label} · {selectedStage.minAge}–{selectedStage.maxAge} 月龄</span>
            <strong>{achievementIds.includes(selectedStage.achievement.id) ? '本世已获得' : selectedStage.id === currentStage.id ? '本阶段进行中' : '尚未解锁'}</strong>
          </div>
          <p className="achievement-detail-keepsake">阶段纪念 · {selectedStage.achievement.keepsake}</p>
          <button type="button" className="continue-button" onClick={() => setSelectedStageId(null)}>回到勋章页</button>
        </GameDialog>
      )}
    </section>
  )
}
