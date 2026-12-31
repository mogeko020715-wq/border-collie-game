import { HOME_META } from '../../game/dog-story'
import type { HomeKey } from '../../game/dog-story'
import type { RegionCoverKind } from '../../game/story-visuals'
import PixelSprite from './PixelSprite'
import ScenePlate from './ScenePlate'
import { pixelChapterProp, pixelLandscape } from '../../game/pixel-scenes'
import { IS_DEMO } from '../../game/edition'

export default function RegionChapterCover({ home, kind }: { home: HomeKey; kind: RegionCoverKind }) {
  return (
    <div className={`region-chapter-cover ${home} ${kind}`}>
      <svg viewBox="0 0 600 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${HOME_META[home].short}章节封面`} shapeRendering="crispEdges">
        {IS_DEMO
          ? <PixelSprite data={pixelLandscape(home)} width="600" height="400" x="0" y="-105" />
          : <ScenePlate home={home} mode="cover" width="600" height="190" />}
        <PixelSprite data={pixelChapterProp(kind)} x="400" y="31" width="128" height="128" />
        <rect x="18" y="17" width="126" height="28" fill="#f8f4e9" opacity=".88" />
        <text x="30" y="36" fill="#425344" fontSize="13" letterSpacing="1">{HOME_META[home].short} · 成长一章</text>
      </svg>
    </div>
  )
}
