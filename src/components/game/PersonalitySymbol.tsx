import type { PersonalityKey } from '../../game/dog-story'
import { pixelPersonalityIcon } from '../../game/pixel-sprites'
import PixelSprite from './PixelSprite'

interface PersonalitySymbolProps {
  personality: PersonalityKey
  size?: number
}

export default function PersonalitySymbol({ personality, size = 24 }: PersonalitySymbolProps) {
  return <PixelSprite data={pixelPersonalityIcon(personality)} width={size} height={size} />
}
