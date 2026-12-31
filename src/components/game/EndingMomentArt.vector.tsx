import KeepsakeIllustration from './KeepsakeIllustration'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import KeepsakeArt from './KeepsakeArt'
import { KEEPSAKES, normalizeKeepsakeId } from '../../game/dog-keepsakes'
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
      <svg className="memory-object-art" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="收藏起来的回忆盒">
        <rect width="600" height="420" fill="#e9dfc7" />
        <circle cx="300" cy="190" r="150" fill="#f6efdc" opacity=".65" />
        <path d="M170 213h260v139H170z" fill="#a9875d" />
        <path d="m151 190 46-58h206l46 58-43 43H194Z" fill="#c2a375" />
        <path d="M179 211h242" stroke="#806747" strokeWidth="5" />
        <path d="M289 213h22v139h-22z" fill="#d4bd8e" opacity=".7" />
        {!displayedId && <g fill="#6d7e62" transform="translate(300 134)"><ellipse cx="0" cy="18" rx="25" ry="22" /><circle cx="-27" cy="-9" r="9" /><circle cx="-9" cy="-25" r="9" /><circle cx="12" cy="-25" r="9" /><circle cx="29" cy="-8" r="9" /></g>}
        <path d="M145 360q155 25 310 0" fill="none" stroke="#b6a784" strokeWidth="3" strokeLinecap="round" opacity=".5" />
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
