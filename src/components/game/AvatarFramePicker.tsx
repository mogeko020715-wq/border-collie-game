import { LockKeyhole } from 'lucide-react'
import BorderColliePortrait from '../BorderColliePortrait'
import { AVATAR_FRAMES } from '../../game/dog-avatar-frames'
import { displayAchievementIdsFor } from '../../game/dog-growth'
import { IS_DEMO } from '../../game/edition'
import type { GameState } from '../../game/dog-story'

interface AvatarFramePickerProps {
  game: GameState
  onGameChange: (game: GameState) => void
}

export default function AvatarFramePicker({ game, onGameChange }: AvatarFramePickerProps) {
  const unlocked = displayAchievementIdsFor(game)
  const frames = AVATAR_FRAMES.filter(frame => !IS_DEMO || ['puppy-graduate', 'first-year-explorer', 'young-adult-graduate'].includes(frame.id))
  return (
    <div className="avatar-frame-picker" role="group" aria-label="更换成就头像框">
      <button type="button" className={`avatar-frame-option ${!game.avatarFrameId ? 'selected' : ''}`} onClick={() => onGameChange({ ...game, avatarFrameId: undefined })} aria-pressed={!game.avatarFrameId} aria-label="使用默认头像" title="使用默认头像">
        <BorderColliePortrait name={game.name} coat={game.coat} />
      </button>
      {frames.map(frame => {
        const isUnlocked = unlocked.includes(frame.id)
        return (
          <button
            type="button"
            className={`avatar-frame-option ${game.avatarFrameId === frame.id ? 'selected' : ''} ${isUnlocked ? '' : 'locked'}`}
            key={frame.id}
            disabled={!isUnlocked}
            onClick={() => onGameChange({ ...game, avatarFrameId: frame.id })}
            aria-pressed={game.avatarFrameId === frame.id}
            aria-label={isUnlocked ? `佩戴${frame.label}头像框` : `${frame.label}头像框尚未解锁`}
          >
            <BorderColliePortrait name={game.name} coat={game.coat} frameId={frame.id} />
            {!isUnlocked && <LockKeyhole className="avatar-frame-lock" size={11} />}
          </button>
        )
      })}
    </div>
  )
}
