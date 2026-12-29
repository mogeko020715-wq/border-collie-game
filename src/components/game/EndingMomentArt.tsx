import KeepsakeIllustration from './KeepsakeIllustration'
import KeepsakePersonalityArt from './KeepsakePersonalityArt'
import type { GameState } from '../../game/dog-story'
import type { endingPresentationFor } from '../../game/dog-ending'

interface EndingMomentArtProps {
  game: GameState
  moment: ReturnType<typeof endingPresentationFor>['moments'][number]
}

function MemoryBox({ game }: { game: GameState }) {
  const hasTooth = game.keepsakes.includes('一颗小小的乳牙')
  const hasBranch = game.keepsakes.includes('好朋狗送的树枝')
  return (
    <svg className="memory-object-art" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="收藏起来的回忆盒">
      <rect width="600" height="420" fill="#e9dfc7" />
      <circle cx="300" cy="190" r="150" fill="#f6efdc" opacity=".65" />
      <path d="M170 213h260v139H170z" fill="#a9875d" />
      <path d="m151 190 46-58h206l46 58-43 43H194Z" fill="#c2a375" />
      <path d="M179 211h242" stroke="#806747" strokeWidth="5" />
      <path d="M289 213h22v139h-22z" fill="#d4bd8e" opacity=".7" />
      {hasTooth && <path d="M261 151q-8-42 18-52 20-8 28 9 9-17 28-8 25 12 10 51l-17 45q-8 17-20 2l-9-17-10 17q-13 14-20-2Z" fill="#fffaf0" stroke="#c8bda6" strokeWidth="4" />}
      {hasBranch && <g fill="none" stroke="#806747" strokeWidth="9" strokeLinecap="round"><path d="m239 178 122-97M290 146l-4-39M319 121l35 2" /></g>}
      {!hasTooth && !hasBranch && <g fill="#6d7e62" transform="translate(300 134)"><ellipse cx="0" cy="18" rx="25" ry="22" /><circle cx="-27" cy="-9" r="9" /><circle cx="-9" cy="-25" r="9" /><circle cx="12" cy="-25" r="9" /><circle cx="29" cy="-8" r="9" /></g>}
      <path d="M145 360q155 25 310 0" fill="none" stroke="#b6a784" strokeWidth="3" strokeLinecap="round" opacity=".5" />
    </svg>
  )
}

export default function EndingMomentArt({ game, moment }: EndingMomentArtProps) {
  if (moment.kind === '收藏') return <div className="ending-moment-art"><MemoryBox game={game} /></div>
  if (moment.kind === '友情') {
    return <div className="ending-moment-art"><KeepsakePersonalityArt name={game.name} coat={game.coat} personality="social" /></div>
  }
  if (moment.kind === '生日') {
    return <div className="ending-moment-art"><KeepsakePersonalityArt name={game.name} coat={game.coat} personality="happy" /></div>
  }
  if (moment.kind === '性格') {
    return <div className="ending-moment-art"><KeepsakePersonalityArt name={game.name} coat={game.coat} /></div>
  }
  return <div className="ending-moment-art"><KeepsakeIllustration name={game.name} home={game.home} coat={game.coat} /></div>
}
