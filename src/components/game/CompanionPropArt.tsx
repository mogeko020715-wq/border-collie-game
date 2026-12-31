import { pixelCompanionProp } from '../../game/pixel-keepsakes'
import PixelSprite from './PixelSprite'

export type CompanionPropId = 'cloth-doll' | 'fish'

interface CompanionPropSvgProps {
  kind: CompanionPropId
}

export function CompanionPropSvg({ kind }: CompanionPropSvgProps) {
  return (
    <svg viewBox="0 0 160 160" role="img" aria-label={kind === 'cloth-doll' ? '猫伙伴的布偶' : '放在碗边的小鱼干'} shapeRendering="crispEdges">
      <circle cx="80" cy="80" r="70" fill="#f4ead3" />
      <PixelSprite data={pixelCompanionProp(kind)} x="16" y="16" width="128" height="128" />
    </svg>
  )
}

export default function CompanionPropArt({ kind }: CompanionPropSvgProps) {
  return <span className={`companion-prop-art ${kind}`}><CompanionPropSvg kind={kind} /></span>
}
