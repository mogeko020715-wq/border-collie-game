import { createRoot } from 'react-dom/client'
import ScenePlatePreview from '../src/components/game/ScenePlatePreview'
import { createNewGame } from '../src/game/dog-story'
import type { HomeKey } from '../src/game/dog-story'
import { householdCompanionsFor } from '../src/game/dog-companions'

const home = document.getElementById('root')!.dataset.home as HomeKey
const game = { ...createNewGame(), lifeId: `scene-plate-${home}`, name: '芝麻', home, coat: 'blue-merle' as const, householdDogs: 2, householdCats: 0, litterTogether: false }
const companion = householdCompanionsFor(game)[0]
const interaction = { id: `${companion.id}:play`, companionId: companion.id, actionId: 'play' as const, age: 24, toyId: 'blue-bone' }
createRoot(document.getElementById('root')!).render(<ScenePlatePreview game={game} companion={companion} interaction={interaction} animate={false} />)
