import ScenePlate from '../game/ScenePlate'
import { HOME_META } from '../../game/dog-story'
import type { HomeKey } from '../../game/dog-story'

export type ReferencePose = 'portrait' | 'sit' | 'stand' | 'play'

const poseLabels: Record<ReferencePose, string> = { portrait: '正面肖像', sit: '坐姿', stand: '站姿', play: '邀请玩耍' }

export function ReferenceDogImage({ pose, className = '' }: { pose: ReferencePose; className?: string }) {
  return <img className={`reference-protagonist ${className}`} src={`${pose}.webp`} alt={`黑白边牧${poseLabels[pose]}精修候选`} />
}

export function ReferenceOpeningArt({ home, pose = 'sit' }: { home: HomeKey; pose?: Exclude<ReferencePose, 'portrait'> }) {
  return <div className={`keepsake-illustration birth-scene ${home} reference-opening-art`}>
    <svg className="keepsake-landscape" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <ScenePlate home={home} mode="birth" width="600" height="420" />
    </svg>
    <span className="keepsake-location">{HOME_META[home].label}</span>
    <ReferenceDogImage pose={pose} className="keepsake-dog" />
    <span className="keepsake-photo-tape" aria-hidden="true" />
  </div>
}
