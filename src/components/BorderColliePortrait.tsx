import { COAT_META } from '../game/dog-story'
import type { CoatKey } from '../game/dog-story'
import AvatarFrameArt from './game/AvatarFrameArt'
import type { AvatarFrameId } from '../game/dog-avatar-frames'
import PixelSprite from './game/PixelSprite'
import { pixelPortrait } from '../game/pixel-sprites'
import ProtagonistArt from './game/ProtagonistArt'
import { IS_DEMO } from '../game/edition'

interface BorderColliePortraitProps {
  name: string
  coat?: CoatKey
  large?: boolean
  frameId?: AvatarFrameId
}

export default function BorderColliePortrait({ name, coat = 'black-white', large = false, frameId }: BorderColliePortraitProps) {
  return (
    <span className={`border-collie-avatar ${large ? 'is-large' : ''}`}>
      {IS_DEMO ? <PixelSprite
        data={pixelPortrait(coat)}
        className={`border-collie-portrait pixel-avatar-svg ${large ? 'is-large' : ''}`}
        width={96}
        height={96}
        label={`${COAT_META[coat].label}边牧${name}的像素头像${frameId ? '，佩戴成就头像框' : ''}`}
      /> : <ProtagonistArt
        coat={coat}
        pose="portrait"
        className={`border-collie-portrait reference-avatar ${large ? 'is-large' : ''}`}
        label={`${COAT_META[coat].label}边牧${name}的精修头像${frameId ? '，佩戴成就头像框' : ''}`}
      />}
      {frameId && <AvatarFrameArt frameId={frameId} />}
    </span>
  )
}
