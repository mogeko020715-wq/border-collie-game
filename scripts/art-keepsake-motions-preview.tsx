import { createRoot } from 'react-dom/client'
import KeepsakeCollection from '../src/components/game/KeepsakeCollection'
import { createNewGame } from '../src/game/dog-story'

const embedded = new URLSearchParams(window.location.search).has('embed')
const game = {
  ...createNewGame(),
  lifeId: 'art-keepsake-motions-preview',
  name: '芝麻',
  deck: ['birth', 'green-dino-tug'],
  eventIndex: 1,
  phase: 'story' as const,
  growthAge: 4,
}
const unlockedKeepsakes = new Set(['会响的绿恐龙', '软软的护肘衣', '下班后的旧网球', '塑料雨衣'])

export function KeepsakeMotionsPreview() {
  return (
    <div className="dog-game-shell art-tug-preview" data-phase="story" data-embedded={embedded ? 'true' : undefined}>
      {!embedded && <header className="art-tug-header"><div><span>回忆物的小动作</span><h1>这一盒，多了四位新成员</h1></div><a href="animations.html">返回动画页</a></header>}
      <p className="art-tug-note">点击物品打开详情，重播一次对应的小动作。预览使用真实组件，不代表玩家已解锁，也不读取或写入存档。</p>
      <KeepsakeCollection game={game} unlockedKeepsakes={unlockedKeepsakes} />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<KeepsakeMotionsPreview />)
