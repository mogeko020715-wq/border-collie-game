import type { HomeKey } from '../../game/dog-story'
import PixelSprite from './PixelSprite'
import ScenePlate from './ScenePlate'
import { pixelLandscape } from '../../game/pixel-scenes'
import { IS_DEMO } from '../../game/edition'

interface CompanionPlayLandscapeProps {
  home: HomeKey
  detailed?: boolean
}

export default function CompanionPlayLandscape({ home, detailed = true }: CompanionPlayLandscapeProps) {
  if (detailed && !IS_DEMO) return <ScenePlate home={home} mode="play" width="600" height="300" />
  return <PixelSprite data={pixelLandscape(home, true)} width="600" height="300" preserveAspectRatio="xMidYMid slice" />
}
