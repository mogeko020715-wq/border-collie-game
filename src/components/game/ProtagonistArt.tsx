import { COAT_META } from '../../game/dog-story'
import type { CoatKey } from '../../game/dog-story'

export type ProtagonistPose = 'portrait' | 'sit' | 'stand' | 'play'

interface ProtagonistArtProps {
  coat: CoatKey
  pose: ProtagonistPose
  className?: string
  label?: string
  x?: number | string
  y?: number | string
  width?: number | string
  height?: number | string
}

const POSE_LABELS: Record<ProtagonistPose, string> = { portrait: '正面肖像', sit: '坐姿', stand: '站姿', play: '邀请玩耍' }

function protagonistArtUrl(coat: CoatKey, pose: ProtagonistPose) {
  const file = `${coat === 'black-white' ? '' : `${coat}/`}${pose}.webp`
  return `${typeof document === 'undefined' ? '../../protagonist' : '/protagonist'}/${file}`
}

export default function ProtagonistArt({ coat, pose, className = '', label, x, y, width, height }: ProtagonistArtProps) {
  const url = protagonistArtUrl(coat, pose)
  const accessibleLabel = label ?? `${COAT_META[coat].label}边牧${POSE_LABELS[pose]}`
  if (x !== undefined || y !== undefined) return <image href={url} className={`reference-protagonist ${className}`} x={x} y={y} width={width} height={height} preserveAspectRatio="xMidYMid meet" role="img" aria-label={accessibleLabel} />
  return <img src={url} className={`reference-protagonist ${className}`} alt={accessibleLabel} width={width} height={height} decoding="async" draggable={false} />
}
