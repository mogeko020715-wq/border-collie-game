import DogFigure from './DogFigure'
import KeepsakeArt from './KeepsakeArt'
import { HomeLandscape } from './KeepsakeIllustration'
import { HOME_META, ageLabel, currentEvent } from '../../game/dog-story'
import { toyDefinitionFor } from '../../game/dog-toys'
import type { GameState } from '../../game/dog-story'

function figureStageFor(age: number): 'puppy' | 'young' | 'adult' {
  if (age <= 6) return 'puppy'
  if (age <= 24) return 'young'
  return 'adult'
}

export default function GrowthProfileScene({ game }: { game: GameState }) {
  const stage = figureStageFor(currentEvent(game).age)
  const displayedToy = game.toys.find(toy => toy.toyId === game.favoriteToyId) ?? game.toys[game.toys.length - 1]
  const displayedToyDefinition = displayedToy ? toyDefinitionFor(displayedToy.toyId) : undefined
  const displayedKeepsakeId = displayedToyDefinition?.keepsakeId ?? (game.keepsakes.includes('和前辈共享的塑料骨头') ? '和前辈共享的塑料骨头' : game.keepsakes.includes('第一只小黄鸭') ? '第一只小黄鸭' : undefined)
  const latestKeepsake = game.keepsakes[game.keepsakes.length - 1]

  return (
    <section className="growth-compare-scene" aria-label="当前年龄成长名片">
      <div className="growth-compare-visual">
        <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><HomeLandscape home={game.home} /></svg>
        <span className="growth-compare-location">{HOME_META[game.home].label}</span>
        <DogFigure name={game.name} coat={game.coat} stage={stage} className="growth-figure" contextLabel="当前年龄插画" />
        {displayedKeepsakeId && <span className="growth-toy is-well-loved" aria-label={`当前玩具：${displayedToyDefinition?.name ?? displayedKeepsakeId}`}><KeepsakeArt id={displayedKeepsakeId} /></span>}
        <span className={`growth-memory-box ${latestKeepsake ? 'has-memory' : ''}`} aria-label={latestKeepsake ? `回忆盒里有${latestKeepsake}` : '空回忆盒'}>
          {latestKeepsake ? <KeepsakeArt id={latestKeepsake} /> : <i />}
        </span>
      </div>
      <div className="growth-compare-caption">
        <span>{ageLabel(currentEvent(game).age)}的你</span>
        <p>家，还是这个方向。</p>
      </div>
    </section>
  )
}
