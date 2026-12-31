import { PERSONALITY_META } from '../../game/dog-story'
import type { CoatKey, PersonalityKey } from '../../game/dog-story'
import { PIXEL_PERSONALITY_COLORS, pixelDogFigure, pixelPersonality } from '../../game/pixel-sprites'
import PixelSprite from './PixelSprite'

interface KeepsakePersonalityArtProps {
  name: string
  coat: CoatKey
  personality?: PersonalityKey
}

export default function KeepsakePersonalityArt({ name, coat, personality }: KeepsakePersonalityArtProps) {
  const label = personality ? PERSONALITY_META[personality].title : '成长称号'
  const background = personality ? PIXEL_PERSONALITY_COLORS[personality].background : '#e1e6d9'
  return (
    <div className="keepsake-illustration personality-illustration pixel-personality">
      <svg className="personality-artwork" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${name}的${label}性格像素插画`} shapeRendering="crispEdges">
        <rect width="600" height="420" fill={background} />
        {personality
          ? <PixelSprite data={pixelPersonality(coat, personality)} x="140" y="48" width="320" height="320" />
          : <PixelSprite data={pixelDogFigure(coat, 'adult')} x="140" y="48" width="320" height="320" />}
      </svg>
      <span className="keepsake-photo-tape" aria-hidden="true" />
    </div>
  )
}
