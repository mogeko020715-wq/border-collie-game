import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import RelationshipPhoto from '../src/components/game/RelationshipPhoto'
import { companionActionFor } from '../src/game/dog-companion-interactions'
import type { CompanionActionId } from '../src/game/dog-companion-interactions'
import { householdCompanionsFor } from '../src/game/dog-companions'
import { createNewGame } from '../src/game/dog-story'

const embedded = new URLSearchParams(window.location.search).has('embed')
const game = {
  ...createNewGame(),
  lifeId: 'art-companion-props-preview',
  name: '芝麻',
  home: 'city' as const,
  coat: 'blue-merle' as const,
  householdDogs: 1,
  householdCats: 1,
  litterTogether: false,
  deck: ['adult-six-years'],
  eventIndex: 0,
  phase: 'story' as const,
  growthAge: 60,
}
const companion = householdCompanionsFor(game).find(item => item.species === 'cat')!

export function CompanionPropsPreview() {
  const [actionId, setActionId] = useState<CompanionActionId>('play')
  const [age, setAge] = useState(60)
  const [motionKey, setMotionKey] = useState(0)
  const interaction = { id: `art-preview-${actionId}`, companionId: companion.id, actionId, age, toyId: actionId === 'play' ? 'yellow-duck' : undefined }
  const selectAction = (nextAction: CompanionActionId) => {
    setActionId(nextAction)
    setMotionKey(current => current + 1)
  }

  return (
    <div className="dog-game-shell art-tug-preview" data-phase="story" data-embedded={embedded ? 'true' : undefined}>
      {!embedded && <header className="art-tug-header"><div><span>伙伴道具与旧互动</span><h1>猫伙伴 · 布偶与小鱼干</h1></div><a href="animations.html">返回动画页</a></header>}
      <p className="art-tug-note">切换动作查看首次动效，点击照片可翻到背面。预览兼容旧记录，不读取或写入真实存档。</p>
      <div className="companion-preview-actions" aria-label="选择猫伙伴互动">
        {(['play', 'gift', 'accompany'] as CompanionActionId[]).map(id => <button type="button" key={id} className={actionId === id ? 'active' : ''} aria-pressed={actionId === id} onClick={() => selectAction(id)}>{companionActionFor(companion, id).label}</button>)}
      </div>
      <RelationshipPhoto key={`${actionId}-${age}-${motionKey}`} game={game} companion={companion} interaction={interaction} animate={actionId !== 'accompany'} />
      <div className="companion-preview-ages" aria-label="选择照片月龄"><span>照片月龄</span>{[6, 24, 60].map(value => <button type="button" key={value} className={age === value ? 'active' : ''} aria-pressed={age === value} onClick={() => { setAge(value); setMotionKey(current => current + 1) }}>{value === 60 ? '5岁' : value === 24 ? '2岁' : '6月龄'}</button>)}</div>
      <p className="companion-preview-links">独立原图：<a href="props/cloth-doll.svg" download>布偶 SVG</a> · <a href="props/fish.svg" download>小鱼干 SVG</a></p>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<CompanionPropsPreview />)
