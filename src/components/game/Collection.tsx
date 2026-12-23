import { useState } from 'react'
import { BookOpen, Dices, LockKeyhole, Sparkles } from 'lucide-react'
import {
  ALL_EVENTS, COAT_META, HOME_META, PERSONALITY_KEYS, PERSONALITY_META, SEX_META,
} from '../../game/dog-story'
import type { GameState, StoryEvent } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'
import { ICONS } from './game-meta'

type CollectionFilter = 'all' | 'core' | 'random' | 'unlocked'

interface CollectionProps {
  game: GameState
  legacy: LegacyState
}

export default function Collection({ game, legacy }: CollectionProps) {
  const [filter, setFilter] = useState<CollectionFilter>('all')
  const [showAllPersonalities, setShowAllPersonalities] = useState(false)
  const unlocked = new Set([...legacy.unlocked, ...game.unlocked])
  const filters: { id: CollectionFilter; label: string }[] = [
    { id: 'all', label: '全部' },
    { id: 'core', label: '成长主线' },
    { id: 'random', label: '随机奇遇' },
    { id: 'unlocked', label: '已解锁' },
  ]
  const visibleEvents = ALL_EVENTS.filter((event) => {
    if (filter === 'unlocked') return unlocked.has(event.id)
    if (filter === 'core') return (event.pool ?? 'core') === 'core'
    if (filter === 'random') return event.pool === 'random'
    return true
  })

  return (
    <section className="subpage collection-page">
      <div className="subpage-heading">
        <div><span>每一世，都在丰富这本图鉴</span><h2>成长奇遇图鉴</h2></div>
        <span className="subpage-count">{unlocked.size}/{ALL_EVENTS.length}</span>
      </div>
      <div className="collection-progress" role="progressbar" aria-label="图鉴解锁进度" aria-valuemin={0} aria-valuemax={ALL_EVENTS.length} aria-valuenow={unlocked.size}>
        <span style={{ width: `${unlocked.size / ALL_EVENTS.length * 100}%` }} />
      </div>
      <section className="personality-collection" aria-label="跨周目性格图鉴">
        <div className="personality-collection-heading">
          <span><Sparkles size={15} />性格图鉴</span>
          <div><strong>{legacy.personalities.length}/{PERSONALITY_KEYS.length}</strong>
            {legacy.personalities.length > 0 && <button className="personality-toggle" onClick={() => setShowAllPersonalities((visible) => !visible)} aria-expanded={showAllPersonalities}>{showAllPersonalities ? '收起' : '查看全部'}</button>}
          </div>
        </div>
        {legacy.personalities.length === 0 ? (
          <p className="personality-collection-empty">完成关键成长节点后，会形成第一枚性格标签。</p>
        ) : showAllPersonalities ? (
          <div className="personality-collection-grid">
            {PERSONALITY_KEYS.map((tag) => {
              const isUnlocked = legacy.personalities.includes(tag)
              return <div className={isUnlocked ? 'unlocked' : 'locked'} key={tag}>{isUnlocked ? <Sparkles size={13} /> : <LockKeyhole size={12} />}<span>{isUnlocked ? PERSONALITY_META[tag].title : '待形成'}</span></div>
            })}
          </div>
        ) : (
          <div className="personality-chips">
            {legacy.personalities.map((tag) => <span key={tag}><Sparkles size={13} />{PERSONALITY_META[tag].title}</span>)}
          </div>
        )}
      </section>
      <div className="collection-filters" role="group" aria-label="筛选图鉴">
        {filters.map((item) => (
          <button className={filter === item.id ? 'active' : ''} key={item.id} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id}>{item.label}</button>
        ))}
      </div>
      <div className="collection-grid">
        {visibleEvents.map((event) => {
          const isUnlocked = unlocked.has(event.id)
          const Icon = ICONS[event.icon] ?? BookOpen
          const hint = lockedEventHint(event)
          const description = lockedEventDescription(event)
          return (
            <article className={`collection-item ${isUnlocked ? 'unlocked' : 'locked'}`} key={event.id}>
              <div className="collection-icon">{isUnlocked ? <Icon size={23} /> : <LockKeyhole size={19} />}</div>
              <span>{event.age} 月龄 · {event.pool === 'random' ? '随机剧情' : '成长主线'}{event.season && event.season !== '全年' ? ` · ${event.season}` : ''}</span>
              <h3>{isUnlocked ? event.title(game) : '尚未遇见'}</h3>
              <p>{isUnlocked ? event.kicker : hint}</p>
              {!isUnlocked && description !== hint && (
                <details className="collection-clues"><summary>相遇线索</summary><p>{description}</p></details>
              )}
            </article>
          )
        })}
      </div>
      {visibleEvents.length === 0 && <div className="empty-state"><BookOpen size={30} /><h3>这一页还空着</h3><p>继续生活，遇见的故事会自动收进图鉴。</p></div>}
      <p className="collection-tip"><Dices size={15} />重开不会清空图鉴 · 已保存 {legacy.endings.length} 段成年回忆</p>
    </section>
  )
}

function lockedEventHint(event: StoryEvent) {
  if (event.condition?.homes) return `${event.condition.homes.map((home) => HOME_META[home].short).join('、')}限定`
  if (event.season && event.season !== '全年') return `${event.season}限定 · 继续生活即可遇见`
  if (event.pool === 'random') return '随机奇遇 · 继续生活即可遇见'
  return '继续生活，解锁这段故事'
}

function lockedEventDescription(event: StoryEvent) {
  const condition = event.condition
  const requirements: string[] = []
  if (condition?.homes) requirements.push(`${condition.homes.map((home) => HOME_META[home].short).join('、')}限定`)
  if (condition?.hasDogCompanion !== undefined) requirements.push(condition.hasDogCompanion ? '有狗伙伴' : '没有狗伙伴')
  if (condition?.sex) requirements.push(`${SEX_META[condition.sex].label}限定`)
  if (condition?.coats) requirements.push(`${condition.coats.map((coat) => COAT_META[coat].label).join('、')}毛色`)
  if (condition?.litterTogether !== undefined) requirements.push(condition.litterTogether ? '同窝伙伴共同生活' : '非同窝共同生活')
  if (condition?.hasCatCompanion !== undefined) requirements.push(condition.hasCatCompanion ? '有猫伙伴' : '没有猫伙伴')
  if (condition?.onlyPet !== undefined) requirements.push(condition.onlyPet ? '独宠家庭' : '多宠家庭')
  if (condition?.birthPositions) {
    const labels = { first: '同窝老大', middle: '中间出生', last: '同窝老小' }
    requirements.push(condition.birthPositions.map((position) => labels[position]).join('、'))
  }
  if (requirements.length > 0) return requirements.join(' · ')
  if (event.season && event.season !== '全年') return `${event.season}限定 · 继续生活即可遇见`
  if (event.pool === 'random') return '随机奇遇 · 继续生活即可遇见'
  return '继续生活，解锁这段故事'
}
