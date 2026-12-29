import type { CompanionActivityOutcomeId } from '../../game/dog-activity-data'

export type SimpleActivityId = 'name-wait' | 'cat-approach' | 'owner-touch'

export interface SimpleActivityVisualState {
  activityId: SimpleActivityId
  stepId: string
  outcomeId?: CompanionActivityOutcomeId
  motionKey: number
}

export interface SimpleActivityAction {
  label: string
  hint: string
  stepId?: string
  outcomeId?: CompanionActivityOutcomeId
}

export function initialSimpleActivityState(activityId: SimpleActivityId): SimpleActivityVisualState {
  return { activityId, stepId: 'start', motionKey: 0 }
}

export function activityActionsFor(state: SimpleActivityVisualState): SimpleActivityAction[] {
  if (state.activityId === 'name-wait') return [
    { label: '在软垫上等名字', hint: '听到自己的名字再起身', outcomeId: 'name-wait-patience' },
    { label: '先玩漏食玩具', hint: '等待时也可以有自己的游戏', outcomeId: 'name-wait-self-occupation' },
  ]
  if (state.activityId === 'owner-touch') return [
    { label: '试试下巴', hint: '把下巴送到主人手心', outcomeId: 'owner-touch-chin' },
    { label: '试试耳后', hint: '把头轻轻侧过去', outcomeId: 'owner-touch-ear' },
    { label: '试试背部', hint: '让主人顺着背慢慢抚', outcomeId: 'owner-touch-back' },
    { label: '先停一下', hint: '转头或退开都可以', outcomeId: 'owner-touch-stop' },
  ]
  if (state.stepId === 'retreated') return [
    { label: '再等等', hint: '让猫自己决定要不要下来', outcomeId: 'cat-approach-space' },
    { label: '把布偶放近一点', hint: '也可以重新调整距离', stepId: 'near' },
  ]
  return [
    state.stepId === 'near'
      ? { label: '退后一点', hint: '把窗台边的位置留给猫', stepId: 'retreated' }
      : { label: '把布偶放近一点', hint: '不伸手，只调整玩具的位置', stepId: 'near' },
    { label: '再等等', hint: '猫也可以继续留在高处', outcomeId: 'cat-approach-high-place' },
  ]
}

export function nextSimpleActivityState(current: SimpleActivityVisualState, action: SimpleActivityAction): SimpleActivityVisualState {
  if (current.outcomeId) return current
  return {
    ...current,
    stepId: action.stepId ?? current.stepId,
    outcomeId: action.outcomeId,
    motionKey: current.motionKey + 1,
  }
}
