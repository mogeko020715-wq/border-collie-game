import { useEffect, useRef } from 'react'
import { Check } from 'lucide-react'
import GameDialog from './GameDialog'
import KeepsakeArt from './KeepsakeArt'
import { EDITION_EVENTS, ageLabel } from '../../game/dog-story'
import { KEEPSAKES } from '../../game/dog-keepsakes'
import type { GameState } from '../../game/dog-story'
import { gameAudio } from '../../game/game-audio'

interface KeepsakeDetailDialogProps {
  game: GameState
  keepsakeId: string
  sequence: number
  onClose: () => void
}

export default function KeepsakeDetailDialog({ game, keepsakeId, sequence, onClose }: KeepsakeDetailDialogProps) {
  const playedSequence = useRef<number | null>(null)
  useEffect(() => {
    if (keepsakeId !== '会响的绿恐龙' || playedSequence.current === sequence) return
    playedSequence.current = sequence
    gameAudio.playSfx('toy-squeak')
  }, [keepsakeId, sequence])
  const definition = KEEPSAKES.find(keepsake => keepsake.id === keepsakeId)
  if (!definition) return null
  const source = EDITION_EVENTS.find(event => event.id === definition.eventId)
  const memory = [...game.history].reverse().find(entry => entry.keepsake === definition.id)

  return (
    <GameDialog title={definition.id} titleId="keepsake-detail-title" className="keepsake-detail-modal" onClose={onClose}>
      <div className="keepsake-detail-art"><KeepsakeArt key={sequence} id={definition.id} animated /></div>
      <div className="keepsake-detail-meta"><span>{definition.category}</span><span>{memory ? '这一世收藏' : '相遇故事'}</span></div>
      <p className="keepsake-detail-source">
        {memory
          ? `${ageLabel(memory.age)} · ${memory.title}`
          : source
            ? `${ageLabel(source.age)} · ${source.collectionTitle ?? source.title(game)}`
            : '成长奇遇'}
      </p>
      <p className="keepsake-detail-description">{definition.description}</p>
      <button type="button" className="continue-button" onClick={onClose}><Check size={17} />好好收起来</button>
    </GameDialog>
  )
}
