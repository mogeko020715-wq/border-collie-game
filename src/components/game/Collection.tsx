import { useState } from 'react'
import { BookOpen, Dices, Gift, LockKeyhole, Sparkles } from 'lucide-react'
import {
  COAT_META, EDITION_EVENTS, HOME_META, PERSONALITY_KEYS, PERSONALITY_META, SEX_META, ageLabel,
} from '../../game/dog-story'
import type { GameState, HomeKey, StoryEvent } from '../../game/dog-story'
import type { LegacyState } from '../../game/dog-progress'
import { KEEPSAKES } from '../../game/dog-keepsakes'
import { ICONS } from './game-meta'

type CollectionFilter = 'all' | 'core' | 'random' | 'unlocked'
type CollectionSection = 'events' | 'personalities' | 'keepsakes'
type AgeFilter = 'all' | 'early' | 'first-year' | 'adult'
type HomeFilter = 'all' | HomeKey

const EVENT_PAGE_SIZE = 12

interface CollectionProps {
  game: GameState
  legacy: LegacyState
}

export default function Collection({ game, legacy }: CollectionProps) {
  const [section, setSection] = useState<CollectionSection>('events')
  const [filter, setFilter] = useState<CollectionFilter>('all')
  const [ageFilter, setAgeFilter] = useState<AgeFilter>('all')
  const [homeFilter, setHomeFilter] = useState<HomeFilter>('all')
  const [visibleLimit, setVisibleLimit] = useState(EVENT_PAGE_SIZE)
  const [showAllPersonalities, setShowAllPersonalities] = useState(false)
  const [showAllKeepsakes, setShowAllKeepsakes] = useState(false)
  const unlocked = new Set([...legacy.unlocked, ...game.unlocked])
  const unlockedKeepsakes = new Set([...legacy.keepsakes, ...game.keepsakes])
  const collectedKeepsakes = KEEPSAKES.filter((keepsake) => unlockedKeepsakes.has(keepsake.id))
  const filters: { id: CollectionFilter; label: string }[] = [
    { id: 'all', label: '全部' },
    { id: 'core', label: '成长主线' },
    { id: 'random', label: '随机奇遇' },
    { id: 'unlocked', label: '已解锁' },
  ]
  const filteredEvents = EDITION_EVENTS.filter((event) => {
    if (filter === 'unlocked' && !unlocked.has(event.id)) return false
    if (filter === 'core' && (event.pool ?? 'core') !== 'core') return false
    if (filter === 'random' && event.pool !== 'random') return false
    if (ageFilter === 'early' && event.age > 6) return false
    if (ageFilter === 'first-year' && (event.age < 7 || event.age > 12)) return false
    if (ageFilter === 'adult' && event.age <= 12) return false
    if (homeFilter !== 'all' && event.condition?.homes && !event.condition.homes.includes(homeFilter)) return false
    return true
  }).sort((left, right) => Number(unlocked.has(right.id)) - Number(unlocked.has(left.id)))
  const visibleEvents = filteredEvents.slice(0, visibleLimit)
  const remainingEvents = Math.max(filteredEvents.length - visibleEvents.length, 0)

  const selectSection = (nextSection: CollectionSection) => {
    setSection(nextSection)
    setVisibleLimit(EVENT_PAGE_SIZE)
  }

  return (
    <section className="subpage collection-page">
      <div className="subpage-heading">
        <div><span>遇见过的小狗故事，都在这儿</span><h2>成长奇遇图鉴</h2></div>
        <span className="subpage-count">{unlocked.size}/{EDITION_EVENTS.length}</span>
      </div>
      <div className="collection-main-tabs" role="group" aria-label="收藏类型">
        <button className={section === 'events' ? 'active' : ''} onClick={() => selectSection('events')} aria-pressed={section === 'events'}>奇遇 <span>{unlocked.size}/{EDITION_EVENTS.length}</span></button>
        <button className={section === 'personalities' ? 'active' : ''} onClick={() => selectSection('personalities')} aria-pressed={section === 'personalities'}>性格 <span>{legacy.personalities.length}/{PERSONALITY_KEYS.length}</span></button>
        <button className={section === 'keepsakes' ? 'active' : ''} onClick={() => selectSection('keepsakes')} aria-pressed={section === 'keepsakes'}>回忆盒 <span>{unlockedKeepsakes.size}/{KEEPSAKES.length}</span></button>
      </div>

      {section === 'events' && (
        <>
          <div className="collection-progress" role="progressbar" aria-label="图鉴解锁进度" aria-valuemin={0} aria-valuemax={EDITION_EVENTS.length} aria-valuenow={unlocked.size}>
            <span style={{ width: `${unlocked.size / EDITION_EVENTS.length * 100}%` }} />
          </div>
          <div className="collection-filters" role="group" aria-label="筛选图鉴">
            {filters.map((item) => (
              <button className={filter === item.id ? 'active' : ''} key={item.id} onClick={() => { setFilter(item.id); setVisibleLimit(EVENT_PAGE_SIZE) }} aria-pressed={filter === item.id}>{item.label}</button>
            ))}
          </div>
          <div className="collection-select-filters">
            <label>月龄
              <select value={ageFilter} onChange={(changeEvent) => { setAgeFilter(changeEvent.target.value as AgeFilter); setVisibleLimit(EVENT_PAGE_SIZE) }}>
                <option value="all">全部月龄</option>
                <option value="early">1–6 月龄</option>
                <option value="first-year">7–12 月龄</option>
                <option value="adult">成年新章</option>
              </select>
            </label>
            <label>家乡
              <select value={homeFilter} onChange={(changeEvent) => { setHomeFilter(changeEvent.target.value as HomeFilter); setVisibleLimit(EVENT_PAGE_SIZE) }}>
                <option value="all">全部家乡</option>
                <option value="city">市中心</option>
                <option value="country">乡村</option>
                <option value="grassland">草原</option>
              </select>
            </label>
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
                  <span>{ageLabel(event.age)} · {event.pool === 'random' ? '随机剧情' : '成长主线'}{event.season && event.season !== '全年' ? ` · ${event.season}` : ''}</span>
                  <h3>{isUnlocked ? (event.collectionTitle ?? event.title(game)) : '尚未遇见'}</h3>
                  <p>{isUnlocked ? event.kicker : hint}</p>
                  {!isUnlocked && description !== hint && (
                    <details className="collection-clues"><summary>相遇线索</summary><p>{description}</p></details>
                  )}
                </article>
              )
            })}
          </div>
          {visibleEvents.length === 0 && <div className="empty-state"><BookOpen size={30} /><h3>这一页还空着</h3><p>回到生活里走几步，遇见的事会自己留在这里。</p></div>}
          {remainingEvents > 0 && <button className="collection-more" onClick={() => setVisibleLimit((limit) => limit + EVENT_PAGE_SIZE)}>再看一些 <span>还有 {remainingEvents} 段</span></button>}
          <p className="collection-tip"><Dices size={15} />重新开始不会清空图鉴 · 已保存 {legacy.endings.length} 个成年结局</p>
        </>
      )}

      {section === 'personalities' && (
        <section className="personality-collection" aria-label="性格图鉴">
          <div className="personality-collection-heading">
            <span><Sparkles size={15} />性格图鉴</span>
            <div><strong>{legacy.personalities.length}/{PERSONALITY_KEYS.length}</strong>
              {legacy.personalities.length > 0 && <button className="personality-toggle" onClick={() => setShowAllPersonalities((visible) => !visible)} aria-expanded={showAllPersonalities}>{showAllPersonalities ? '收起' : '查看全部'}</button>}
            </div>
          </div>
          {legacy.personalities.length === 0 ? (
            <p className="personality-collection-empty">还没贴上标签。等到 6 月龄、1 岁和成年节点，再来看看。</p>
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
      )}

      {section === 'keepsakes' && (
        <section className="keepsake-collection" aria-label="珍贵回忆物图鉴">
          <div className="keepsake-collection-heading">
            <span><Gift size={15} />珍贵回忆盒</span>
            <div><strong>{unlockedKeepsakes.size}/{KEEPSAKES.length}</strong>
              {unlockedKeepsakes.size > 0 && <button className="personality-toggle" onClick={() => setShowAllKeepsakes((visible) => !visible)} aria-expanded={showAllKeepsakes}>{showAllKeepsakes ? '收起' : '查看全部'}</button>}
            </div>
          </div>
          {unlockedKeepsakes.size === 0 ? (
            <p className="personality-collection-empty">盒子还空着。遇见值得纪念的小事后，再来看看。</p>
          ) : !showAllKeepsakes ? (
            <div className="personality-chips keepsake-chips">
              {collectedKeepsakes.map((keepsake) => {
                const Icon = ICONS[keepsake.icon] ?? Gift
                return <span key={keepsake.id} title={keepsake.description}><Icon size={13} />{keepsake.id}</span>
              })}
            </div>
          ) : (
            <div className="keepsake-collection-grid">
              {KEEPSAKES.map((keepsake) => {
                const isUnlocked = unlockedKeepsakes.has(keepsake.id)
                const Icon = ICONS[keepsake.icon] ?? Gift
                const source = EDITION_EVENTS.find((event) => event.id === keepsake.eventId)
                return (
                  <article className={`keepsake-card ${isUnlocked ? 'unlocked' : 'locked'}`} key={keepsake.id}>
                    <span className="keepsake-card-icon">{isUnlocked ? <Icon size={21} /> : <LockKeyhole size={17} />}</span>
                    <div>
                      <span>{keepsake.category} · {source?.collectionTitle ?? source?.title(game) ?? '成长奇遇'}</span>
                      <h3>{isUnlocked ? keepsake.id : '尚未收藏'}</h3>
                      <p>{isUnlocked ? keepsake.description : '还没遇上。回到生活里，也许哪天就会收进盒子。'}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>
      )}
    </section>
  )
}

function lockedEventHint(event: StoryEvent) {
  if (event.chainOnly) return '连续剧情 · 随前章出现'
  if (event.condition?.homes) return `${event.condition.homes.map((home) => HOME_META[home].short).join('、')}限定`
  if (event.season && event.season !== '全年') return `${event.season}限定 · 继续生活即可遇见`
  if (event.pool === 'random') return '随机奇遇 · 继续生活即可遇见'
  return '继续生活，解锁这段故事'
}

function lockedEventDescription(event: StoryEvent) {
  if (event.chainOnly) return '随前章解锁，继续这段故事'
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
