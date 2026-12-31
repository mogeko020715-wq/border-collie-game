import DogFigure from './DogFigure'
import KeepsakeArt from './KeepsakeArt'
import CompanionPropArt from './CompanionPropArt'
import CompanionPlayLandscape from './CompanionPlayLandscape'
import { CompanionPortrait } from './OpeningCompanions'
import { currentEvent } from '../../game/dog-story'
import type { CompanionActionId } from '../../game/dog-companion-interactions'
import { toyDefinitionFor } from '../../game/dog-toys'
import type { GameState } from '../../game/dog-story'
import type { HouseholdCompanion } from '../../game/dog-companions'

interface CompanionPlaySceneProps {
  game: GameState
  companion: HouseholdCompanion
  actionId?: CompanionActionId
  toyId?: string
  age?: number
  animate?: boolean
  detailed?: boolean
}

export default function CompanionPlayScene({ game, companion, actionId = 'play', toyId, age, animate = false, detailed = true }: CompanionPlaySceneProps) {
  const actualToyId = toyId ?? 'blue-bone'
  const toyDefinition = companion.species === 'dog' ? toyDefinitionFor(actualToyId) : undefined
  const stageAge = age ?? currentEvent(game).age
  const stage = stageAge <= 6 ? 'puppy' : stageAge <= 24 ? 'young' : 'adult'

  return (
    <section className={`companion-play-scene ${game.home} ${companion.species} ${actionId} ${animate ? 'is-playing' : ''}`} aria-label={`${game.name}和${companion.name}在${game.home === 'city' ? '客厅' : game.home === 'country' ? '院子' : '牧场'}的相处画面`}>
      <svg className="companion-play-landscape" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <CompanionPlayLandscape home={game.home} detailed={detailed} />
      </svg>
      <div className="companion-play-actor player-actor">
        <DogFigure name={game.name} coat={game.coat} stage={stage} pose={actionId === 'play' ? animate ? 'tug' : 'play' : 'sit'} playDirection="right" contextLabel={`和${companion.name}一起玩耍的插画`} />
        <strong>{game.name}</strong>
      </div>
      {actionId !== 'accompany' && (
        <span className="companion-play-toy">
          {companion.species === 'cat' ? <CompanionPropArt kind={actionId === 'gift' ? 'fish' : 'cloth-doll'} /> : <KeepsakeArt id={toyDefinition?.keepsakeId ?? actualToyId} />}
        </span>
      )}
      <div className="companion-play-actor companion-actor">
        <CompanionPortrait companion={companion} />
        <strong>{companion.name}</strong>
      </div>
      <div className="companion-play-caption">
        {actionId === 'play' ? companion.species === 'cat' ? '你拖一下，它扑一下' : '一头给你，一头给我' : actionId === 'accompany' ? '今天，不比赛' : '喜欢的东西，也想分给你'}
      </div>
    </section>
  )
}
