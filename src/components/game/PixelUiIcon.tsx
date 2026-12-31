import PixelSprite from './PixelSprite'
import { pixelUiIcon } from '../../game/pixel-ui'
import type { UiIconName } from '../../game/pixel-ui'

export default function PixelUiIcon({ name, size = 20, className = '' }: { name: UiIconName; size?: number; className?: string }) {
  return <PixelSprite data={pixelUiIcon(name)} className={`ui-pixel-icon ${className}`} width={size} height={size} />
}
