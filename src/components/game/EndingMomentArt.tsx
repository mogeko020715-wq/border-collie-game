import KeepsakeIllustration from './KeepsakeIllustration'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import KeepsakeArt from './KeepsakeArt'
import PixelSprite from './PixelSprite'
import { KEEPSAKES, normalizeKeepsakeId } from '../../game/dog-keepsakes'
import { pixelMemoryBox } from '../../game/pixel-scenes'
import { pixelPersonalityIcon } from '../../game/pixel-sprites'
import type { GameState } from '../../game/dog-story'
import type { endingPresentationFor } from '../../game/dog-ending'

interface EndingMomentArtProps {
  game: GameState
  moment: ReturnType<typeof endingPresentationFor>['moments'][number]
}

function MemoryBox({ keepsakeId }: { keepsakeId?: string }) {
  const normalizedId = keepsakeId ? normalizeKeepsakeId(keepsakeId) : undefined
  const displayedId = KEEPSAKES.find(item => item.id === normalizedId)?.id
  return (
    <div className="ending-memory-box-art">
      <svg className="memory-object-art" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="收藏起来的回忆盒" shapeRendering="crispEdges">
        <PixelSprite data={pixelMemoryBox()} width="600" height="420" />
        {!displayedId && <PixelSprite data={pixelPersonalityIcon('social', '#6d7e62')} x="284" y="104" width="32" height="32" />}
      </svg>
      {displayedId && <span className="ending-memory-keepsake"><KeepsakeArt id={displayedId} /></span>}
    </div>
  )
}

function stageForAge(age: number): 'puppy' | 'young' | 'adult' {
  if (age <= 6) return 'puppy'
  if (age <= 24) return 'young'
  return 'adult'
}

export default function EndingMomentArt({ game, moment }: EndingMomentArtProps) {
  if (moment.kind === '收藏') return <div className="ending-moment-art"><MemoryBox keepsakeId={moment.keepsake} /></div>
  if (moment.kind === '友情') {
    return <div className="ending-moment-art"><KeepsakePersonalityArt name={game.name} coat={game.coat} personality="social" /></div>
  }
  if (moment.kind === '生日') {
    return <div className="ending-moment-art"><KeepsakePersonalityArt name={game.name} coat={game.coat} personality="happy" /></div>
  }
  if (moment.kind === '性格') {
    return <div className="ending-moment-art"><KeepsakePersonalityArt name={game.name} coat={game.coat} personality={game.personalityTags[0]} /></div>
  }
  return <div className="ending-moment-art"><KeepsakeIllustration name={game.name} home={game.home} coat={game.coat} stage={stageForAge(moment.age)} /></div>
}
