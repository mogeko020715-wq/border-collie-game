import { avatarFrameForId } from '../../game/dog-avatar-frames'
import type { AvatarFrameId } from '../../game/dog-avatar-frames'
import { pixelAvatarFrame } from '../../game/pixel-keepsakes'
import PixelSprite from './PixelSprite'

interface AvatarFrameArtProps {
  frameId: AvatarFrameId
  className?: string
}

export default function AvatarFrameArt({ frameId, className = '' }: AvatarFrameArtProps) {
  const frame = avatarFrameForId(frameId)
  if (!frame) return null
  return <PixelSprite data={pixelAvatarFrame(frame.color, frameId)} className={`avatar-frame-art ${className}`} width="128" height="128" x="-4" y="-4" />
}
