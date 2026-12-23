import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  Award, Check, ChevronRight, Dices, Heart, MapPin, PawPrint, RotateCcw,
  Settings, Sparkles,
} from 'lucide-react'
import BorderColliePortrait from '../components/BorderColliePortrait'
import Collection from '../components/game/Collection'
import GameDialog from '../components/game/GameDialog'
import Journal from '../components/game/Journal'
import NamingCard from '../components/game/NamingCard'
import Profile from '../components/game/Profile'
import SaveManager from '../components/game/SaveManager'
import { HOME_ICONS, ICONS, NAV_ITEMS, VITAL_ICONS } from '../components/game/game-meta'
import type { JournalSection } from '../components/game/Journal'
import type { Tab } from '../components/game/game-meta'
import {
  confirmName, continueStory, createNewGame, currentEvent, endingFor, growthGoalsFor,
  HOME_META, makeChoice, parseSavedGame, PERSONALITY_META, rerollNameOptions,
  STAT_META,
} from '../game/dog-story'
import type { GameState, StatKey } from '../game/dog-story'
import { LEGACY_STORAGE_KEY, mergeGameIntoLegacy, parseLegacy } from '../game/dog-progress'
import type { LegacyState } from '../game/dog-progress'
import { readStorage, writeStorage } from '../game/dog-storage'
import { createSaveBundle, loadSaveSlots, parseSaveBundle, SAVE_SLOTS_STORAGE_KEY } from '../game/dog-saves'
import type { SaveBundle, SaveSlotId, SaveSlots } from '../game/dog-saves'
import './DogGame.css'

const STORAGE_KEY = 'border-collie-life-v3'

function initialGame() {
  return parseSavedGame(readStorage(STORAGE_KEY)) ?? createNewGame()
}

function initialLegacy() {
  return parseLegacy(readStorage(LEGACY_STORAGE_KEY))
}

export default function DogGame() {
  const [game, setGame] = useState<GameState>(initialGame)
  const [legacy, setLegacy] = useState<LegacyState>(() => mergeGameIntoLegacy(initialLegacy(), game))
  const [saveSlots, setSaveSlots] = useState<SaveSlots>(loadSaveSlots)
  const [saveNotice, setSaveNotice] = useState('')
  const [tab, setTab] = useState<Tab>('life')
  const [journalSection, setJournalSection] = useState<JournalSection>('memories')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [personalityOpen, setPersonalityOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const event = currentEvent(game)
  const HomeIcon = HOME_ICONS[game.home]
  const EventIcon = ICONS[event.icon] ?? PawPrint
  const growthGoals = growthGoalsFor(game)
  const completedGoals = growthGoals.filter((goal) => goal.complete).length
  const companionNote = game.stats.bond < 40
    ? '小尾巴正在学着信任你'
    : game.stats.mood >= 75
      ? '今天也想和你贴贴'
      : '有你在，就很安心'

  useEffect(() => {
    writeStorage(STORAGE_KEY, JSON.stringify(game))
  }, [game])

  useEffect(() => {
    writeStorage(LEGACY_STORAGE_KEY, JSON.stringify(legacy))
  }, [legacy])

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [game.eventIndex, game.phase, tab, journalSection])

  const commitGame = (nextGame: GameState) => {
    setGame(nextGame)
    setLegacy((previous) => mergeGameIntoLegacy(previous, nextGame))
  }

  const restart = () => {
    commitGame(createNewGame())
    setTab('life')
    setJournalSection('memories')
    setSettingsOpen(false)
    setResetOpen(false)
    setPersonalityOpen(false)
  }

  const storeSlots = (nextSlots: SaveSlots, notice: string) => {
    if (!writeStorage(SAVE_SLOTS_STORAGE_KEY, JSON.stringify(nextSlots))) {
      setSaveNotice('浏览器拒绝了本地写入，请改用“导出备份”保存文件。')
      return false
    }
    setSaveSlots(nextSlots)
    setSaveNotice(notice)
    return true
  }

  const saveToSlot = (slotId: SaveSlotId) => {
    if (saveSlots[slotId] && !window.confirm('这个存档位已有内容，确定用当前进度覆盖吗？')) return
    const nextSlots = { ...saveSlots, [slotId]: createSaveBundle(game, legacy) }
    storeSlots(nextSlots, '当前狗生与跨周目数据已保存。')
  }

  const restoreSave = (bundle: SaveBundle) => {
    const restored = parseSaveBundle(JSON.stringify(bundle))
    if (!restored) {
      setSaveNotice('这个存档无法读取，可能已损坏或来自不兼容的版本。')
      return
    }
    if (!window.confirm(`确定读取${restored.game.name}的存档吗？当前进度会被该存档替换。`)) return
    setGame(restored.game)
    setLegacy(restored.legacy)
    setTab('life')
    setJournalSection('memories')
    setSettingsOpen(false)
    setPersonalityOpen(false)
    setSaveNotice('存档读取成功。')
  }

  const deleteSlot = (slotId: SaveSlotId) => {
    if (!window.confirm('确定删除这个手动存档吗？当前游戏进度不受影响。')) return
    const nextSlots = { ...saveSlots }
    delete nextSlots[slotId]
    storeSlots(nextSlots, '手动存档已删除。')
  }

  const exportSave = () => {
    const bundle = createSaveBundle(game, legacy)
    const url = URL.createObjectURL(new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `小狗在人间-${game.name}-${bundle.savedAt.slice(0, 10)}.json`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
    setSaveNotice('备份文件已导出，可在更新或换浏览器后重新导入。')
  }

  const importSave = async (changeEvent: ChangeEvent<HTMLInputElement>) => {
    const file = changeEvent.target.files?.[0]
    changeEvent.target.value = ''
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      setSaveNotice('文件过大，请选择本游戏导出的 JSON 存档。')
      return
    }
    try {
      const bundle = parseSaveBundle(await file.text())
      if (!bundle) {
        setSaveNotice('无法识别这个文件，请选择本游戏导出的 JSON 存档。')
        return
      }
      restoreSave(bundle)
    } catch {
      setSaveNotice('文件读取失败，请重新选择存档文件。')
    }
  }

  const selectTab = (nextTab: Tab) => {
    setTab(nextTab)
    if (nextTab === 'journal') setJournalSection('memories')
  }

  return (
    <div className="dog-game">
      <div className="dog-game-shell" inert={settingsOpen || resetOpen || personalityOpen ? true : undefined}>
        <header className="dog-game-header">
          <div className="dog-topbar">
            <div className="dog-brand">
              <span className="dog-brand-mark"><PawPrint size={16} strokeWidth={1.8} /></span>
              <span>小狗在人间</span>
              <span className="dog-brand-divider" />
              <span className="dog-brand-subtitle">边牧成长手记</span>
            </div>
            {game.phase === 'naming' ? (
              <span className="dog-new-life">新狗生</span>
            ) : (
              <button className="icon-button" onClick={() => setSettingsOpen(true)} aria-label="打开狗生设置" title="狗生设置">
                <Settings size={18} />
              </button>
            )}
          </div>

          {game.phase !== 'naming' && (tab === 'life' ? (
            <div className="dog-life-header">
              <div className="dog-profile-summary">
                <div className="dog-portrait-wrap">
                  <BorderColliePortrait name={game.name} coat={game.coat} />
                  <span className="dog-portrait-badge"><PawPrint size={11} strokeWidth={2.2} /></span>
                </div>
                <div className="dog-identity">
                  <div className="dog-name-line">
                    <h1>{game.name}</h1>
                    <span className="dog-breed-badge">边境牧羊犬</span>
                  </div>
                  <p className="dog-home"><MapPin size={13} />{HOME_META[game.home].label}</p>
                  <p className="dog-mood-note"><Heart size={11} fill="currentColor" />{companionNote}</p>
                </div>
                <div className="dog-age-stamp">
                  <strong>{game.phase === 'ending' ? '1岁半' : `${event.age}月龄`}</strong>
                  <span>{game.phase === 'ending' ? '新章' : event.age < 3 ? '奶狗期' : event.age < 6 ? '幼犬期' : event.age < 10 ? '青春期' : '长大啦'}</span>
                </div>
              </div>

              <div className="dog-vitals" aria-label="狗狗状态">
                {(['health', 'mood', 'bond'] as StatKey[]).map((key) => {
                  const VitalIcon = VITAL_ICONS[key]
                  return (
                    <div className="vital" key={key}>
                      <div className="vital-label">
                        <span><VitalIcon size={12} strokeWidth={1.8} />{STAT_META[key].label}</span>
                        <strong>{game.stats[key]}</strong>
                      </div>
                      <div className="vital-track"><span style={{ width: `${game.stats[key]}%`, backgroundColor: STAT_META[key].color }} /></div>
                    </div>
                  )
                })}
              </div>

              <button className="growth-plan" onClick={() => { setJournalSection('goals'); setTab('journal') }}>
                <span className="growth-plan-title"><Award size={15} />成长小目标</span>
                <span>成长目标 <b>{completedGoals}/{growthGoals.length}</b></span>
                <span>预防针 <b>{growthGoals[0].value}/2</b></span>
                <ChevronRight size={15} />
              </button>
            </div>
          ) : (
            <div className="dog-compact-summary">
              <span><PawPrint size={13} />{game.name} · 边境牧羊犬</span>
              <strong>{game.phase === 'ending' ? '1岁半' : `${event.age}月龄`}</strong>
            </div>
          ))}
        </header>

        <main className="dog-game-main" ref={mainRef} aria-live="polite">
          {tab === 'life' && game.phase === 'naming' && (
            <NamingCard
              key={game.lifeId}
              game={game}
              onSelect={(name) => commitGame({ ...game, name })}
              onReroll={() => commitGame(rerollNameOptions(game))}
              onConfirm={(name) => commitGame(confirmName(game, name))}
            />
          )}
          {tab === 'life' && game.phase === 'story' && (
            <article className="story-card" key={event.id}>
              <PawPrint className="story-watermark" aria-hidden="true" />
              <div className="story-chapter"><span />{event.kicker}<span /></div>
              <div className="story-event-mark"><EventIcon size={22} strokeWidth={1.5} /></div>
              <h2>{event.title(game)}</h2>
              <div className="story-meta"><HomeIcon size={13} />{HOME_META[game.home].short}<i />第 {game.eventIndex + 1} / {game.deck.length} 段</div>
              <div className="story-copy">
                {event.paragraphs(game).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="story-footnote"><PawPrint size={13} /> 每个选择，都会长成{game.name}独一无二的小狗性格</div>
            </article>
          )}

          {tab === 'life' && game.phase === 'result' && (
            <article className="result-card" key={`${event.id}-result`}>
              <div className="result-seal"><Check size={23} /></div>
              <div className="story-chapter"><span />你的选择 · {game.lastChoice}<span /></div>
              <h2>故事有了小小的转折</h2>
              <p className="result-text">{game.lastResult}</p>
              <div className="stat-changes" aria-label="本次属性变化">
                {(Object.entries(game.lastDelta ?? {}) as [StatKey, number][]).filter(([, value]) => value !== 0).map(([key, value]) => (
                  <span className={value > 0 ? 'positive' : 'negative'} key={key}>
                    {STAT_META[key].label} {value > 0 ? '+' : ''}{value}
                  </span>
                ))}
                {(game.lastFriendsDelta ?? 0) > 0 && <span className="positive">好朋狗 +{game.lastFriendsDelta}</span>}
                {game.lastKeepsake && <span className="positive">收藏回忆物 · {game.lastKeepsake}</span>}
                {game.lastPersonality && <span className="positive">性格形成 · {PERSONALITY_META[game.lastPersonality].title}</span>}
              </div>
              <p className="result-note">已记入成长册</p>
            </article>
          )}

          {tab === 'life' && game.phase === 'ending' && <Ending game={game} onRestart={() => setResetOpen(true)} />}
          {tab === 'journal' && <Journal game={game} section={journalSection} onSectionChange={setJournalSection} />}
          {tab === 'collection' && <Collection game={game} legacy={legacy} />}
          {tab === 'profile' && <Profile game={game} legacy={legacy} />}
        </main>

        {tab === 'life' && game.phase === 'story' && (
          <section className="choices-panel" aria-label="剧情选择">
            <div className="choices-heading">
              <h2>{game.name}，接下来怎么做？</h2>
              <span><i /> 选一个回应</span>
            </div>
            <div className="choice-grid">
              {event.choices(game).map((choice) => {
                const ChoiceIcon = ICONS[choice.icon] ?? PawPrint
                return (
                  <button className="choice-button" key={choice.id} onClick={() => {
                    const nextGame = makeChoice(game, choice.id)
                    commitGame(nextGame)
                    if (nextGame.lastPersonality) setPersonalityOpen(true)
                  }}>
                    <span className="choice-icon"><ChoiceIcon size={19} strokeWidth={1.6} /></span>
                    <span className="choice-copy"><strong>{choice.label}</strong><small>{choice.hint}</small></span>
                    <ChevronRight className="choice-arrow" size={15} />
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {tab === 'life' && game.phase === 'result' && (
          <section className="continue-panel">
            <button className="continue-button" onClick={() => commitGame(continueStory(game))}>
              {game.eventIndex === game.deck.length - 1 ? '查看成年结局' : '继续下一段狗生'}
              <ChevronRight size={18} />
            </button>
          </section>
        )}

        {game.phase !== 'naming' && (
          <nav className="dog-bottom-nav" aria-label="游戏功能">
            {NAV_ITEMS.map((item) => (
              <button className={tab === item.id ? 'active' : ''} key={item.id} onClick={() => selectTab(item.id)} aria-current={tab === item.id ? 'page' : undefined}>
                <item.icon size={20} strokeWidth={tab === item.id ? 2 : 1.6} />
                <span>{item.label}</span>
                {item.id === 'journal' && game.history.length > 0 && <small>{game.history.length}</small>}
              </button>
            ))}
          </nav>
        )}
      </div>

      {settingsOpen && (
        <GameDialog
          title="狗生设置"
          titleId="settings-title"
          description="管理当前狗生的存档、备份与新旅程。"
          icon={<Settings size={26} />}
          className="settings-modal"
          onClose={() => setSettingsOpen(false)}
        >
          <SaveManager
            slots={saveSlots}
            notice={saveNotice}
            onSave={saveToSlot}
            onLoad={restoreSave}
            onDelete={deleteSlot}
            onExport={exportSave}
            onImport={importSave}
          />
          <button className="restart-wide" onClick={() => { setSettingsOpen(false); setResetOpen(true) }}><RotateCcw size={16} />换一种狗生</button>
        </GameDialog>
      )}

      {resetOpen && (
        <GameDialog
          title="要换一种狗生吗？"
          titleId="restart-title"
          description="出生地、性别、毛色、同窝排行和主人家宠物结构会重新随机。当前成长册将清空，但图鉴、性格标签和成年称号会保留。"
          icon={<Dices size={28} />}
          onClose={() => setResetOpen(false)}
        >
          <div className="modal-possibilities"><span>三种出生地</span><span>独宠 / 多宠家庭</span><span>随机性别毛色</span></div>
          <div className="modal-actions">
            <button className="secondary-button" onClick={() => setResetOpen(false)}>继续这辈子</button>
            <button className="primary-button" onClick={restart}>随机出生</button>
          </div>
        </GameDialog>
      )}

      {personalityOpen && game.lastPersonality && (
        <div className="dog-modal-backdrop personality-backdrop">
          <section className="dog-modal personality-modal" role="dialog" aria-modal="true" aria-labelledby="personality-title">
            <span className="personality-modal-icon"><Sparkles size={27} /></span>
            <p className="personality-forming">性格形成节点 · 新标签收藏</p>
            <h2 id="personality-title">{PERSONALITY_META[game.lastPersonality].title}</h2>
            <p>{PERSONALITY_META[game.lastPersonality].description}</p>
            <p className="personality-owner">这就是{game.name}正在长成的小狗性格。</p>
            <button className="continue-button" onClick={() => setPersonalityOpen(false)}><Check size={17} />收下这枚性格标签</button>
          </section>
        </div>
      )}
    </div>
  )
}

function Ending({ game, onRestart }: { game: GameState; onRestart: () => void }) {
  const ending = endingFor(game)
  const goals = growthGoalsFor(game)
  const completedGoals = goals.filter((goal) => goal.complete).length
  return (
    <article className="ending-card">
      <BorderColliePortrait name={game.name} coat={game.coat} large />
      <div className="ending-eyebrow"><span />幼年狗生 · 成年新章<span /></div>
      <p className="ending-label">{game.name}获得了狗生称号</p>
      <h2>{ending.title}</h2>
      <p className="ending-description">{ending.text}</p>
      <p className="ending-plan"><Award size={14} />成长小目标完成 {completedGoals}/{goals.length}</p>
      <div className="ending-summary">
        <div><strong>{game.history.length}</strong><span>段成长故事</span></div>
        <div><strong>{game.friends}</strong><span>位好朋狗</span></div>
        <div><strong>{game.stats.mood}</strong><span>快乐指数</span></div>
      </div>
      <blockquote>“从第一声嘤嘤，到长成有主意的大狗，幸好每一步都有人陪我走过。”</blockquote>
      <button className="continue-button" onClick={onRestart}><RotateCcw size={17} />随机再过一世</button>
    </article>
  )
}
