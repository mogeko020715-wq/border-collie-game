import { useState } from 'react'
import CompanionPlayScene from './CompanionPlayScene'
import { companionActionFor, companionInteractionResult } from '../../game/dog-companion-interactions'
import type { CompanionInteraction } from '../../game/dog-companion-interactions'
import { ageLabel } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import type { HouseholdCompanion } from '../../game/dog-companions'

interface RelationshipPhotoProps {
  game: GameState
  companion: HouseholdCompanion
  interaction: CompanionInteraction
  animate: boolean
  detailed?: boolean
}

export default function RelationshipPhoto({ game, companion, interaction, animate, detailed = true }: RelationshipPhotoProps) {
  const [flipped, setFlipped] = useState(false)
  const action = companionActionFor(companion, interaction.actionId)

  return (
    <div className="relationship-photo-wrap">
      <button
        type="button"
        className={`relationship-photo ${flipped ? 'is-flipped' : ''}`}
        onClick={() => setFlipped(current => !current)}
        aria-pressed={flipped}
        aria-label={flipped ? '查看照片正面' : '查看照片背面'}
      >
        <span className="relationship-photo-inner">
          <span className="relationship-photo-front">
            <CompanionPlayScene game={game} companion={companion} actionId={interaction.actionId} toyId={interaction.toyId} age={interaction.age} animate={animate && !flipped} detailed={detailed} />
          </span>
          <span className="relationship-photo-back">
            <small>照片背面 · {ageLabel(interaction.age)}</small>
            <strong>{action.label}</strong>
            <span className="relationship-photo-backline" />
            <p>{companionInteractionResult(game, interaction)}</p>
            <span className="relationship-photo-names">{game.name} × {companion.name}</span>
          </span>
        </span>
      </button>
      <span className="relationship-photo-hint">{flipped ? '点击照片返回画面' : '点击照片查看背面'}</span>
    </div>
  )
}
