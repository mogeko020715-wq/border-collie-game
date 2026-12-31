import DogFigure from './DogFigure'
import { HomeLandscape } from './KeepsakeIllustration'
import { CompanionPortrait } from './OpeningCompanions'
import { DOG_MENTOR_EVENT_IDS, dogMentorFor } from '../../game/dog-relationships'
import type { GameState } from '../../game/dog-story'

interface StorySceneProps {
  game: GameState
  eventId: string
}

export default function StoryScene({ game, eventId }: StorySceneProps) {
  if (!DOG_MENTOR_EVENT_IDS.includes(eventId as typeof DOG_MENTOR_EVENT_IDS[number])) return null
  const mentor = dogMentorFor(game)
  if (!mentor) return null

  return (
    <div className={`story-scene mentor-scene ${eventId}`}>
      <svg className="story-scene-landscape" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <HomeLandscape home={game.home} />
      </svg>
      <span className="story-scene-name">{mentor.name} · 狗前辈</span>
      <DogFigure name={game.name} coat={game.coat} className="story-player-figure" pose="stand" contextLabel="成长场景插画" />
      <div className="story-mentor-figure"><CompanionPortrait companion={mentor} /></div>
    </div>
  )
}
