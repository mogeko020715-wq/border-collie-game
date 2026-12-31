import { useState } from 'react'
import { Check, ChevronRight } from 'lucide-react'
import RelationshipPhoto from './RelationshipPhoto'
import { CompanionPortrait } from './OpeningCompanions'
import { householdCompanionsFor } from '../../game/dog-companions'
import type { HouseholdCompanion } from '../../game/dog-companions'
import {
  companionActionsFor,
  companionInteractionFor,
  companionStageFor,
  interactionAvailabilityFor,
  interactionIdFor,
  performCompanionInteraction,
} from '../../game/dog-companion-interactions'
import type { CompanionActionId } from '../../game/dog-companion-interactions'
import { IS_DEMO } from '../../game/edition'
import type { GameState } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'

interface CompanionPanelProps {
  game: GameState
  legacy: LegacyState
  onGameChange: (game: GameState) => void
}

export default function CompanionPanel({ game, onGameChange }: CompanionPanelProps) {
  const companions = householdCompanionsFor(game, true)
  const [selectedCompanionId, setSelectedCompanionId] = useState(companions[0]?.id)
  const [selectedActionId, setSelectedActionId] = useState<CompanionActionId>()
  const [animateScene, setAnimateScene] = useState(false)
  const selectedCompanion = companions.find((companion) => companion.id === selectedCompanionId) ?? companions[0]

  if (IS_DEMO || !selectedCompanion) return null

  const selectedInteraction = selectedActionId
    ? companionInteractionFor(game, interactionIdFor(selectedCompanion.id, selectedActionId))
    : undefined

  const selectAction = (companion: HouseholdCompanion, actionId: CompanionActionId) => {
    if (!interactionAvailabilityFor(game, companion, actionId).available) return
    const interactionId = interactionIdFor(companion.id, actionId)
    const firstInteraction = !companionInteractionFor(game, interactionId)
    if (firstInteraction) onGameChange(performCompanionInteraction(game, companion, actionId))
    setSelectedActionId(actionId)
    setAnimateScene(firstInteraction && actionId !== 'accompany')
  }

  return (
    <section className="companion-panel" aria-label="同住伙伴">
      <span className="companion-panel-kicker">同住伙伴 · 今天想怎么相处</span>
      <div className="companion-selector">
        {companions.map((companion) => (
          <button
            type="button"
            key={companion.id}
            className={selectedCompanion.id === companion.id ? 'selected' : ''}
            aria-pressed={selectedCompanion.id === companion.id}
            onClick={() => { setSelectedCompanionId(companion.id); setSelectedActionId(undefined); setAnimateScene(false) }}
          >
            <span className="companion-selector-portrait"><CompanionPortrait companion={companion} /></span>
            <span><strong>{companion.name}</strong><small>{companion.breed}</small></span>
          </button>
        ))}
      </div>

      <div className="opening-companion companion-card">
        <span className="companion-card-portrait"><CompanionPortrait companion={selectedCompanion} /></span>
        <div>
          <span>{selectedCompanion.breed} · {companionStageFor(game, selectedCompanion.id)}</span>
          <h3>{selectedCompanion.name}</h3>
          <p>{selectedCompanion.note}</p>
        </div>
      </div>

      <div className="companion-actions">
        {companionActionsFor(selectedCompanion).map((action) => {
          const interactionId = interactionIdFor(selectedCompanion.id, action.id)
          const completed = Boolean(companionInteractionFor(game, interactionId))
          const availability = interactionAvailabilityFor(game, selectedCompanion, action.id)
          return (
            <button
              type="button"
              className={`companion-action ${selectedActionId === action.id ? 'selected' : ''} ${completed ? 'completed' : ''}`}
              key={action.id}
              title={`${action.hint}${availability.reason ? ` · ${availability.reason}` : ''}`}
              disabled={!availability.available}
              onClick={() => selectAction(selectedCompanion, action.id)}
            >
              <span className="companion-action-copy"><strong>{action.label}</strong><small>{action.hint}</small></span>
              {completed ? <span className="companion-action-status"><Check size={13} />回看</span> : <ChevronRight size={16} />}
            </button>
          )
        })}
      </div>

      {selectedInteraction && (
        <div className="companion-result">
          <h3>这段相处，已经记下来了</h3>
          <RelationshipPhoto key={selectedInteraction.id} game={game} companion={selectedCompanion} interaction={selectedInteraction} animate={animateScene} />
        </div>
      )}
    </section>
  )
}
