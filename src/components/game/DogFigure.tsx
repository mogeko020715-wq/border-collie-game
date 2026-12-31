import { COAT_META } from '../../game/dog-story'
import type { CoatKey } from '../../game/dog-story'
import PixelSprite from './PixelSprite'
import ProtagonistArt from './ProtagonistArt'
import { pixelDogFigure } from '../../game/pixel-sprites'
import { IS_DEMO } from '../../game/edition'

interface DogFigureProps {
  name: string
  coat: CoatKey
  className?: string
  contextLabel?: string
  x?: number | string
  y?: number | string
  width?: number | string
  height?: number | string
  stage?: 'puppy' | 'young' | 'adult'
  pose?: 'sit' | 'stand' | 'play' | 'tug'
  playDirection?: 'left' | 'right'
  expression?: 'neutral' | 'relaxed'
}

export default function DogFigure({ name, coat, className = '', contextLabel = '两岁纪念插画', x, y, width, height, stage = 'adult', pose = 'sit', playDirection = 'right', expression = 'neutral' }: DogFigureProps) {
  const colors = COAT_META[coat]
  if (!IS_DEMO && stage !== 'puppy' && pose !== 'tug') {
    const refinedPose = pose === 'play' ? 'play' : pose === 'stand' ? 'stand' : 'sit'
    return <ProtagonistArt coat={coat} pose={refinedPose} className={`border-collie-portrait keepsake-dog reference-dog-figure ${className}`} label={`${colors.label}边牧${name}的${contextLabel}`} x={x} y={y} width={width} height={height} />
  }
  return (
    <PixelSprite data={pixelDogFigure(coat, stage, undefined, expression === 'relaxed')} className={`border-collie-portrait keepsake-dog ${className}`} label={`${colors.label}边牧${name}的${contextLabel}像素插画`} x={x} y={y} width={width} height={height}>
      <g className="dog-tail" fill={colors.dark}>
        <rect x="35" y="47" width="8" height="3" /><rect x="40" y="44" width="5" height="4" /><rect x="43" y="45" width="3" height="6" /><rect x="40" y="51" width="4" height="3" />
      </g>
      <g className="dog-tail-tip" fill={colors.light}><rect x="43" y="45" width="2" height="4" /><rect x="41" y="51" width="3" height="2" /></g>
      {pose === 'tug' && <g className="dog-tug-paw" fill={colors.dark}><rect x={playDirection === 'right' ? 10 : 47} y="48" width="7" height="4" /><rect x={playDirection === 'right' ? 12 : 49} y="46" width="4" height="3" /></g>}
    </PixelSprite>
  )
}
