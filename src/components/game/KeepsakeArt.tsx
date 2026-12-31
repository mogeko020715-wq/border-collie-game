import { IS_DEMO } from '../../game/edition'
import { pixelKeepsake } from '../../game/pixel-keepsakes'
import PixelSprite from './PixelSprite'

interface KeepsakeArtProps {
  id: string
  animated?: boolean
  className?: string
}

function motionFor(id: string) {
  if (id === '一颗小小的乳牙') return 'shine'
  if (id.includes('绒毛') || id.includes('羊毛')) return 'float'
  if (id.includes('小黄鸭') || id === '和前辈共享的塑料骨头') return 'bob'
  if (id === '第一只漏食球') return 'roll'
  if (id === '好朋狗送的树枝') return 'sway'
  if (id === '一根大鹅的羽毛') return 'flutter'
  if (id === '牧场学徒牌') return 'stamp'
  if (id === '会响的绿恐龙') return 'squeak'
  if (id === '软软的护肘衣') return 'fold'
  if (id === '下班后的旧网球') return 'roll'
  if (id === '塑料雨衣') return 'flutter'
  return 'develop'
}

function isSharedPlasticBone(id: string) {
  return id === '和前辈共享的塑料骨头' || (!IS_DEMO && (id === '前辈让出来的小黄鸭' || id === '和前辈共享的旧布骨'))
}

export default function KeepsakeArt({ id, animated = false, className = '' }: KeepsakeArtProps) {
  const motion = motionFor(id)
  const artId = isSharedPlasticBone(id) ? '和前辈共享的塑料骨头' : id
  return (
    <span className={`keepsake-art motion-${motion} ${animated ? 'is-animated' : ''} ${className}`}>
      <svg viewBox="0 0 160 160" role="img" aria-label={id} shapeRendering="crispEdges">
        <circle cx="80" cy="80" r="70" fill="#f4ead3" />
        <PixelSprite data={pixelKeepsake(artId)} x="16" y="16" width="128" height="128" />
      </svg>
    </span>
  )
}
