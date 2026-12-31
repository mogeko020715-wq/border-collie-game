import DogFigure from './DogFigure'
import PixelSprite from './PixelSprite'
import ScenePlate from './ScenePlate'
import { pixelLandscape } from '../../game/pixel-scenes'
import { IS_DEMO } from '../../game/edition'
import { HOME_META } from '../../game/dog-story'
import type { CoatKey, HomeKey } from '../../game/dog-story'

interface KeepsakeIllustrationProps {
  name: string
  home: HomeKey
  coat: CoatKey
  stage?: 'puppy' | 'young' | 'adult'
  scene?: 'play' | 'birth'
}

export function HomeLandscape({ home }: { home: HomeKey }) {
  if (!IS_DEMO) return <ScenePlate home={home} mode="play" width="600" height="420" />
  return <PixelSprite data={pixelLandscape(home)} width="600" height="420" preserveAspectRatio="xMidYMid slice" />
}

export default function KeepsakeIllustration({ name, home, coat, stage = 'adult', scene = 'play' }: KeepsakeIllustrationProps) {
  const birth = scene === 'birth' && !IS_DEMO
  return (
    <div className={`keepsake-illustration ${home} ${birth ? 'birth-scene' : ''}`}>
      <svg className="keepsake-landscape" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shapeRendering="crispEdges">
        {birth ? <ScenePlate home={home} mode="birth" width="600" height="420" /> : <HomeLandscape home={home} />}
      </svg>
      <span className="keepsake-location">{HOME_META[home].label}</span>
      <DogFigure name={name} coat={coat} stage={stage} contextLabel="成长纪念插画" />
      <span className="keepsake-photo-tape" aria-hidden="true" />
    </div>
  )
}
