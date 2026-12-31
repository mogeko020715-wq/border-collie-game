import type { GrowthStage } from '../../game/dog-growth'
import { pixelAchievement } from '../../game/pixel-keepsakes'
import PixelSprite from './PixelSprite'

interface AchievementBadgeProps {
  stage: GrowthStage
  unlocked?: boolean
  className?: string
}

export default function AchievementBadge({ stage, unlocked = true, className = '' }: AchievementBadgeProps) {
  return (
    <svg className={`achievement-badge ${unlocked ? 'is-unlocked' : 'is-locked'} ${className}`} viewBox="0 0 160 184" role="img" aria-label={`${stage.achievement.title}，${unlocked ? '已解锁' : '未解锁'}`} shapeRendering="crispEdges">
      <PixelSprite data={pixelAchievement(stage.id, unlocked)} x="0" y="8" width="160" height="160" />
      <text x="80" y="179" fill="#73766a" fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="10" letterSpacing="1" textAnchor="middle">{stage.minAge}–{stage.maxAge} 月</text>
    </svg>
  )
}
