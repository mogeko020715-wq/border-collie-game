import type { CSSProperties } from 'react'
import type { HouseholdCompanion } from '../../game/dog-companions'
import PixelSprite from './PixelSprite'
import { pixelCompanion } from '../../game/pixel-sprites'

export function CompanionPortrait({ companion }: { companion: HouseholdCompanion }) {
  return <PixelSprite data={pixelCompanion(companion.breed)} width="160" height="160" label={`${companion.breed}${companion.name}的像素插画`} />
}

export default function OpeningCompanions({ companions }: { companions: HouseholdCompanion[] }) {
  return (
    <div className={`opening-family-illustration count-${companions.length}`}>
      <span className="opening-window" aria-hidden="true" />
      <span className="opening-plant" aria-hidden="true" />
      <div className="opening-family-figures">
        {companions.map((companion, index) => (
          <figure key={companion.id} style={{ '--companion-order': index } as CSSProperties}>
            <CompanionPortrait companion={companion} />
            <figcaption><strong>{companion.name}</strong><span>{companion.breed}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
