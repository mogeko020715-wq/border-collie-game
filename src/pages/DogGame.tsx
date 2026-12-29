import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  Award, ChevronRight, Dices, MapPin, PawPrint, RotateCcw, Settings,
} from 'lucide-react'
import BorderColliePortrait from '../components/BorderColliePortrait'
import CelebrationDialog from '../components/game/CelebrationDialog'
import Collection from '../components/game/Collection'
import DemoEndingExperience from '../components/game/DemoEndingExperience'
import EndingCard from '../components/game/EndingCard'
import GameDialog from '../components/game/GameDialog'
import GrowthTrail from '../components/game/GrowthTrail'
import Journal from '../components/game/Journal'
import NamingCard from '../components/game/NamingCard'
import OpeningCard from '../components/game/OpeningCard'
import Profile from '../components/game/Profile'
import ResultCard from '../components/game/ResultCard'
import RegionChapterCover from '../components/game/RegionChapterCover'
import SaveManager from '../components/game/SaveManager'
import StoryScene from '../components/game/StoryScene'
import { DogTugControls, DogTugNarrative, DogTugScene } from '../components/game/DogTugActivity'
import { nextDogTugVisualState, stopDogTugVisualState } from '../components/game/dog-tug-visual-state'
import { SimpleActivityControls, SimpleActivityNarrative, SimpleActivityScene } from '../components/game/SimpleActivity'
import { initialSimpleActivityState, nextSimpleActivityState } from '../components/game/simple-activity-state'
import type { SimpleActivityAction, SimpleActivityVisualState } from '../components/game/simple-activity-state'
import type { DogTugAction, DogTugVisualState } from '../components/game/dog-tug-visual-state'
import { HOME_ICONS, ICONS, NAV_ITEMS, VITAL_ICONS } from '../components/game/game-meta'
import type { JournalSection } from '../components/game/Journal'
import type { CelebrationType } from '../components/game/ResultCard'
import type { Tab } from '../components/game/game-meta'
import {
  confirmName, continueStory, createNewGame, currentEvent, growthGoalsFor,
  HOME_META, makeChoice, parseSavedGame, rerollNameOptions, STAT_META, ageLabel,
} from '../game/dog-story'
import { EDITION, IS_DEMO } from '../game/edition'
import { activityForChoice, completeActivity, skipActivity } from '../game/dog-activities'
import type { CompanionActivityOutcomeId } from '../game/dog-activity-data'
import { DOG_MENTOR_EVENT_IDS, relationshipNoteFor } from '../game/dog-relationships'
import { regionCoverForEvent } from '../game/story-visuals'
import { trackExperienceEvent } from '../game/dog-experience'
import type { GamePhase, GameState, HomeKey, StatKey } from '../game/dog-story'
import { LEGACY_STORAGE_KEY, mergeGameIntoLegacy, parseLegacy } from '../game/dog-progress'
import type { LegacyState } from '../game/dog-progress'
import { GAME_STORAGE_KEY, PREVIOUS_GAME_STORAGE_KEYS, flushStorage, readStorage, subscribeToStorageErrors, writeStorage, writeStorageAndWait } from '../game/dog-storage'
import { createSaveBundle, loadSaveSlots, parseSaveBundle, SAVE_SLOTS_STORAGE_KEY, upgradeDemoBundle, upgradeFullSave } from '../game/dog-saves'
import type { SaveBundle, SaveSlotId, SaveSlots } from '../game/dog-saves'
import './DogGame.css'
import './DogGame.compat.css'

const STORAGE_KEY = GAME_STORAGE_KEY
const PREVIOUS_STORAGE_KEYS = PREVIOUS_GAME_STORAGE_KEYS

function initialGame(legacy: LegacyState) {
  const current = parseSavedGame(readStorage(STORAGE_KEY))
  if (current) return upgradeFullSave(current, legacy)
  for (const key of PREVIOUS_STORAGE_KEYS) {
    const migrated = parseSavedGame(readStorage(key))
    if (migrated) return upgradeFullSave(migrated, legacy)
  }
  return { game: createNewGame({ seenEventIds: legacy.unlocked }), legacy, upgraded: false }
}

function initialLegacy() {
  return parseLegacy(readStorage(LEGACY_STORAGE_KEY))
}

function initialSession() {
  const initial = initialGame(initialLegacy())
  const game = initial.game
  const legacy = mergeGameIntoLegacy(initial.legacy, game)
  const gameSaved = writeStorage(STORAGE_KEY, JSON.stringify(game))
  const legacySaved = writeStorage(LEGACY_STORAGE_KEY, JSON.stringify(legacy))
  return { game, legacy, autoSaveFailed: !gameSaved || !legacySaved }
}

export default function DogGame() {
  const [initial] = useState(initialSession)
  const [game, setGame] = useState<GameState>(initial.game)
  const [legacy, setLegacy] = useState<LegacyState>(initial.legacy)
  const [saveSlots, setSaveSlots] = useState<SaveSlots>(loadSaveSlots)
  const [autoSaveFailed, setAutoSaveFailed] = useState(initial.autoSaveFailed)
  const [saveNotice, setSaveNotice] = useState('')
  const [tab, setTab] = useState<Tab>('life')
  const [journalSection, setJournalSection] = useState<JournalSection>('memories')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [resetOpen, setResetOpen] = useState(false)
  const [nextHome, setNextHome] = useState<HomeKey | 'random'>('random')
  const [celebration, setCelebration] = useState<CelebrationType | null>(null)
  const [transferMode, setTransferMode] = useState<'export' | 'import' | null>(null)
  const [transferText, setTransferText] = useState('')
  const [transferError, setTransferError] = useState('')
  const mainRef = useRef<HTMLElement>(null)
  const previousPhase = useRef<GamePhase>(game.phase)
  const [openingStory, setOpeningStory] = useState(false)
  const [dogTug, setDogTug] = useState<(DogTugVisualState & { sourceEventId: string; sourceChoiceId: string }) | null>(null)
  const [simpleActivity, setSimpleActivity] = useState<(SimpleActivityVisualState & { sourceEventId: string; sourceChoiceId: string }) | null>(null)
  const activitySettling = useRef(false)
  const event = currentEvent(game)
  const activeDogTug = !IS_DEMO && game.phase === 'story' && dogTug?.sourceEventId === event.id ? dogTug : null
  const activeSimpleActivity = !IS_DEMO && game.phase === 'story' && simpleActivity?.sourceEventId === event.id ? simpleActivity : null
  const HomeIcon = HOME_ICONS[game.home]
  const EventIcon = ICONS[event.icon] ?? PawPrint
  const growthGoals = growthGoalsFor(game)
  const completedGoals = growthGoals.filter((goal) => goal.complete).length
  const hasStoryScene = !IS_DEMO && DOG_MENTOR_EVENT_IDS.includes(event.id as typeof DOG_MENTOR_EVENT_IDS[number])
  const regionCover = !IS_DEMO && !hasStoryScene ? regionCoverForEvent(event.id) : undefined
  const hasStoryVisual = hasStoryScene || Boolean(regionCover)
  const relationshipNote = hasStoryScene ? relationshipNoteFor(game, event.id) : undefined

  useEffect(() => subscribeToStorageErrors(setAutoSaveFailed), [])

  useEffect(() => {
    const flushBeforeLeaving = () => {
      if (document.visibilityState === 'hidden') void flushStorage()
    }
    document.addEventListener('visibilitychange', flushBeforeLeaving)
    window.addEventListener('pagehide', flushBeforeLeaving)
    return () => {
      document.removeEventListener('visibilitychange', flushBeforeLeaving)
      window.removeEventListener('pagehide', flushBeforeLeaving)
    }
  }, [])

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [game.eventIndex, game.phase, tab, journalSection])

  useEffect(() => {
    setOpeningStory(previousPhase.current === 'intro' && game.phase === 'story')
    previousPhase.current = game.phase
  }, [game.phase, game.eventIndex])

  const persistSession = (nextGame: GameState, nextLegacy: LegacyState) => {
    const gameSaved = writeStorage(STORAGE_KEY, JSON.stringify(nextGame))
    const legacySaved = writeStorage(LEGACY_STORAGE_KEY, JSON.stringify(nextLegacy))
    setAutoSaveFailed(!gameSaved || !legacySaved)
  }

  const commitGame = (nextGame: GameState) => {
        const nextLegacy = mergeGameIntoLegacy(legacy, nextGame)
    if (game.phase === 'naming' && nextGame.phase !== 'naming') trackExperienceEvent('named')
    if (game.history.length === 0 && nextGame.history.length === 1) trackExperienceEvent('first-choice')
    if (game.phase !== 'ending' && nextGame.phase === 'ending') trackExperienceEvent('ending')
    setGame(nextGame)
    setLegacy(nextLegacy)
    persistSession(nextGame, nextLegacy)
  }

  const restart = () => {
    setDogTug(null)
    setSimpleActivity(null)
    activitySettling.current = false
    commitGame(createNewGame({
      seenEventIds: legacy.unlocked,
      preferredHome: nextHome === 'random' ? undefined : nextHome,
    }))
    setTab('life')
    setJournalSection('memories')
    setSettingsOpen(false)
    setResetOpen(false)
    setCelebration(null)
  }

  const storeSlots = async (nextSlots: SaveSlots, notice: string) => {
    const saved = await writeStorageAndWait(SAVE_SLOTS_STORAGE_KEY, JSON.stringify(nextSlots))
    if (!saved) {
      setSaveNotice('存储没有确认成功，请改用备份文本保存进度。')
      return false
    }
    setSaveSlots(nextSlots)
    setSaveNotice(notice)
    return true
  }

  const saveToSlot = async (slotId: SaveSlotId) => {
    if (saveSlots[slotId] && !window.confirm('这个存档位已有内容，确定用当前进度覆盖吗？')) return
    const nextSlots = { ...saveSlots, [slotId]: createSaveBundle(game, legacy) }
    await storeSlots(nextSlots, '当前进度和图鉴都存好了。')
  }

  const restoreSave = (bundle: SaveBundle) => {
    setDogTug(null)
    setSimpleActivity(null)
    activitySettling.current = false
    let restored = parseSaveBundle(JSON.stringify(bundle))
    if (!restored) {
      setSaveNotice('这个存档无法读取，可能已损坏或来自不兼容的版本。')
      return
    }
    let fullSaveUpgraded = false
    if (IS_DEMO && restored.edition === 'full') {
      setSaveNotice('完整版存档不能导入免费体验版，请使用完整版入口读取。')
      return
    }
    if (EDITION === 'full' && restored.edition === 'demo') {
      const upgraded = upgradeDemoBundle(restored)
      if (!upgraded) {
        setSaveNotice('这份体验存档还没有完成两岁结局，请先走到两岁纪念后再继承。')
        return
      }
      if (!window.confirm(`要继承${upgraded.game.name}的体验存档吗？名字、家庭、性格、历史和回忆物都会保留，并从两岁后继续。`)) return
      setGame(upgraded.game)
      setLegacy(upgraded.legacy)
      persistSession(upgraded.game, upgraded.legacy)
      setTab('life')
      setJournalSection('memories')
      setSettingsOpen(false)
      setCelebration(null)
      setSaveNotice('体验存档已继承，故事从两岁后继续。')
      trackExperienceEvent('upgrade')
      return
    }
    if (EDITION === 'full') {
      const upgraded = upgradeFullSave(restored.game, restored.legacy)
      fullSaveUpgraded = upgraded.upgraded
      restored = { ...restored, game: upgraded.game, legacy: upgraded.legacy }
    }
    if (!window.confirm(`确定读取${restored.game.name}的存档吗？当前进度会被该存档替换。`)) return
    setGame(restored.game)
    setLegacy(restored.legacy)
    persistSession(restored.game, restored.legacy)
    setTab('life')
    setJournalSection('memories')
    setSettingsOpen(false)
    setCelebration(null)
    setSaveNotice(fullSaveUpgraded ? '旧完整版进度已续接，名字、历史、性格和回忆物都已保留。' : '存档读取成功，回到了保存时的那一天。')
  }

  const deleteSlot = async (slotId: SaveSlotId) => {
    if (!window.confirm('确定删除这个手动存档吗？当前游戏进度不受影响。')) return
    const nextSlots = { ...saveSlots }
    delete nextSlots[slotId]
    await storeSlots(nextSlots, '手动存档已删除。')
  }

  const exportSave = () => {
    const bundle = createSaveBundle(game, legacy)
    const serialized = JSON.stringify(bundle, null, 2)
    if (__MINI_TOOL__) {
      setTransferMode('export')
      setTransferText(serialized)
      setTransferError('')
      return
    }
    const url = URL.createObjectURL(new Blob([serialized], { type: 'application/json' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.setAttribute('download', `小狗在人间-${game.name}-${bundle.savedAt.slice(0, 10)}.json`)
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

  const openImportText = () => {
    setTransferMode('import')
    setTransferText('')
    setTransferError('')
  }

  const importText = () => {
    const bundle = parseSaveBundle(transferText)
    if (!bundle) {
      setTransferError('无法识别这段备份，请粘贴完整 JSON 文本。')
      return
    }
    setTransferMode(null)
    restoreSave(bundle)
  }

  const selectTab = (nextTab: Tab) => {
    setDogTug(null)
    setSimpleActivity(null)
    activitySettling.current = false
    setTab(nextTab)
    if (nextTab === 'journal') setJournalSection('memories')
  }

  const handleStoryChoice = (choiceId: string) => {
    const activityId = IS_DEMO ? undefined : activityForChoice(event.id, choiceId)
    if (activityId === 'dog-tug') {
      activitySettling.current = false
      setDogTug({ sourceEventId: event.id, sourceChoiceId: choiceId, round: 0, released: false, stopped: false, motion: null, motionKey: 0 })
      return
    }
    if (activityId === 'name-wait' || activityId === 'cat-approach' || activityId === 'owner-touch') {
      activitySettling.current = false
      setSimpleActivity({ ...initialSimpleActivityState(activityId), sourceEventId: event.id, sourceChoiceId: choiceId })
      return
    }
    commitGame(makeChoice(game, choiceId))
  }

  const handleDogTugAction = (action: DogTugAction) => {
    if (!activeDogTug || activitySettling.current || activeDogTug.released || activeDogTug.round >= 2) return
    if (action === 'release' && activeDogTug.round === 0) return
    setDogTug(current => current ? { ...current, ...nextDogTugVisualState(current, action) } : current)
  }

  const settleDogTug = (outcomeId?: CompanionActivityOutcomeId) => {
    if (!activeDogTug || activitySettling.current) return
    const nextGame = outcomeId
      ? completeActivity(game, activeDogTug.sourceChoiceId, outcomeId)
      : skipActivity(game, activeDogTug.sourceChoiceId)
    if (nextGame === game) return
    activitySettling.current = true
    setDogTug(null)
    commitGame(nextGame)
  }

  const stopDogTug = () => {
    if (!activeDogTug || activitySettling.current) return
    if (activeDogTug.round === 0) {
      settleDogTug()
      return
    }
    setDogTug(current => current ? { ...current, ...stopDogTugVisualState(current) } : current)
  }

  const handleSimpleActivityAction = (action: SimpleActivityAction) => {
    if (!activeSimpleActivity || activitySettling.current) return
    setSimpleActivity(current => current ? { ...current, ...nextSimpleActivityState(current, action) } : current)
  }

  const settleSimpleActivity = () => {
    if (!activeSimpleActivity || activitySettling.current) return
    const nextGame = activeSimpleActivity.outcomeId
      ? completeActivity(game, activeSimpleActivity.sourceChoiceId, activeSimpleActivity.outcomeId)
      : skipActivity(game, activeSimpleActivity.sourceChoiceId)
    if (nextGame === game) return
    activitySettling.current = true
    setSimpleActivity(null)
    commitGame(nextGame)
  }

  return (
    <div className="dog-game">
      <div className="dog-game-shell" data-phase={game.phase} data-activity={activeDogTug ? 'dog-tug' : activeSimpleActivity?.activityId} data-story-scene={hasStoryScene ? 'mentor' : undefined} data-avatar-frame={game.avatarFrameId} data-opening-story={openingStory ? 'true' : undefined} inert={settingsOpen || resetOpen || celebration !== null || transferMode !== null ? true : undefined}>
        <header className="dog-game-header">
          <div className="dog-topbar">
            <div className="dog-brand">
              <span className="dog-brand-mark"><PawPrint size={16} strokeWidth={1.8} /></span>
              <span>小狗在人间</span>
              <span className="dog-brand-divider" />
              <span className="dog-brand-subtitle">{IS_DEMO ? '免费体验版 · 精选剧情' : '边牧成长手记'}</span>
            </div>
            {(game.phase === 'naming' || game.phase === 'intro') && <span className="dog-new-life">新的故事</span>}
          </div>

          {autoSaveFailed && (
            <div className="storage-warning" role="alert">
              <span>自动保存不可用，刷新可能丢失进度。</span>
              <button onClick={() => setSettingsOpen(true)}>打开存档与备份</button>
            </div>
          )}

          {game.phase !== 'naming' && game.phase !== 'intro' && (tab === 'life' ? (
            <div className="dog-life-header">
              <div className="dog-profile-summary">
                <div className="dog-portrait-wrap">
                  <BorderColliePortrait name={game.name} coat={game.coat} frameId={game.avatarFrameId} />
                  {!game.avatarFrameId && <span className="dog-portrait-badge"><PawPrint size={11} strokeWidth={2.2} /></span>}
                </div>
                <div className="dog-identity">
                  <div className="dog-name-line">
                    <h1>{game.name}</h1>
                    <span className="dog-breed-badge">边境牧羊犬</span>
                  </div>
                  <p className="dog-home"><MapPin size={13} />{HOME_META[game.home].label}</p>
                </div>
                <div className="dog-age-stamp">
                  <strong className="age-value" key={ageLabel(event.age)}>{ageLabel(event.age)}</strong>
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
                        <strong className="vital-value" key={`${key}-${game.stats[key]}`}>{game.stats[key]}</strong>
                      </div>
                      <div className="vital-track"><span style={{ width: `${game.stats[key]}%`, backgroundColor: STAT_META[key].color }} /></div>
                    </div>
                  )
                })}
              </div>

              <button className="growth-plan" onClick={() => { setJournalSection('goals'); setTab('journal') }}>
                <span className="growth-plan-title"><Award size={15} />成长小目标</span>
                <span>成长目标 <b>{completedGoals}/{growthGoals.length}</b></span>
                <span>{IS_DEMO ? '预防针' : growthGoals[0].title} <b>{growthGoals[0].value}/{IS_DEMO ? 2 : growthGoals[0].target}</b></span>
                <ChevronRight size={15} />
              </button>
            </div>
          ) : (
            <div className="dog-compact-summary">
              <span><PawPrint size={13} />{game.name} · 边境牧羊犬</span>
              <strong>{ageLabel(event.age)}</strong>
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
          {tab === 'life' && game.phase === 'intro' && <OpeningCard game={game} onContinue={() => commitGame(continueStory(game))} />}
          {tab === 'life' && game.phase === 'story' && (
            <article className={`story-card ${hasStoryScene ? 'has-story-scene' : ''} ${relationshipNote ? 'has-history-note' : ''}`} key={event.id}>
              <PawPrint className="story-watermark" aria-hidden="true" />
              <div className="story-chapter"><span />{event.kicker}<span /></div>
              {!hasStoryVisual && <div className="story-event-mark"><EventIcon size={22} strokeWidth={1.5} /></div>}
              <h2>{event.title(game)}</h2>
              <div className="story-meta"><HomeIcon size={13} />{HOME_META[game.home].short}<i />第 {game.eventIndex + 1} / {game.deck.length} 段</div>
              {activeDogTug ? <>
                <DogTugScene game={game} state={activeDogTug} onAction={handleDogTugAction} />
                <DogTugNarrative game={game} state={activeDogTug} />
              </> : activeSimpleActivity ? <>
                <SimpleActivityScene game={game} state={activeSimpleActivity} />
                <SimpleActivityNarrative game={game} state={activeSimpleActivity} />
              </> : <>
                {hasStoryScene && <StoryScene game={game} eventId={event.id} />}
                {regionCover && <RegionChapterCover home={game.home} kind={regionCover} />}
                {relationshipNote && <p className="story-history-note"><span>上一次</span>{relationshipNote}</p>}
                <div className="story-copy">
                  {event.paragraphs(game).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </>}
            </article>
          )}

          {tab === 'life' && game.phase === 'result' && <ResultCard game={game} onCelebrate={setCelebration} />}

          {tab === 'life' && game.phase === 'ending' && (IS_DEMO
            ? <DemoEndingExperience game={game} legacy={legacy} onRestart={() => setResetOpen(true)} onOpenJournal={() => selectTab('journal')} onExport={() => { trackExperienceEvent('full-save-export'); exportSave() }} />
            : <EndingCard game={game} legacy={legacy} onRestart={() => setResetOpen(true)} onOpenJournal={() => selectTab('journal')} onExport={() => { trackExperienceEvent('full-save-export'); exportSave() }} />
          )}
          {tab === 'journal' && <Journal game={game} section={journalSection} onSectionChange={setJournalSection} />}
          {tab === 'collection' && <Collection game={game} legacy={legacy} />}
          {tab === 'profile' && <Profile game={game} legacy={legacy} onGameChange={commitGame} />}
        </main>

        {tab === 'life' && activeDogTug && (
          <DogTugControls
            state={activeDogTug}
            onAction={handleDogTugAction}
            onFinish={() => settleDogTug(activeDogTug.stopped ? 'dog-tug-rest' : activeDogTug.released ? 'dog-tug-share' : 'dog-tug-turn')}
            onStop={stopDogTug}
          />
        )}

        {tab === 'life' && activeSimpleActivity && (
          <SimpleActivityControls state={activeSimpleActivity} onAction={handleSimpleActivityAction} onFinish={settleSimpleActivity} onStop={settleSimpleActivity} />
        )}

        {tab === 'life' && game.phase === 'story' && !activeDogTug && !activeSimpleActivity && (
          <section className="choices-panel" aria-label="剧情选择">
            <div className="choices-heading">
              <h2>{game.name}，接下来怎么做？</h2>
              <GrowthTrail game={game} />
            </div>
            <div className="choice-grid">
              {event.choices(game).map((choice) => {
                const ChoiceIcon = ICONS[choice.icon] ?? PawPrint
                return (
                  <button className="choice-button" key={`${event.id}-${choice.id}`} onClick={() => handleStoryChoice(choice.id)}>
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
              {game.eventIndex === game.deck.length - 1 ? '查看成年结局' : '继续下一段故事'}
              <ChevronRight size={18} />
            </button>
          </section>
        )}

        {game.phase !== 'naming' && game.phase !== 'intro' && (
          <nav className="dog-bottom-nav" aria-label="游戏功能">
            {NAV_ITEMS.map((item) => (
              <button className={tab === item.id ? 'active' : ''} key={item.id} onClick={() => selectTab(item.id)} aria-current={tab === item.id ? 'page' : undefined}>
                <item.icon size={20} strokeWidth={tab === item.id ? 2 : 1.6} />
                <span>{item.label}</span>
                {item.id === 'journal' && game.history.length > 0 && <small>{game.history.length}</small>}
              </button>
            ))}
            <button className={settingsOpen ? 'active' : ''} onClick={() => setSettingsOpen(true)} aria-label="打开游戏设置" aria-haspopup="dialog" aria-expanded={settingsOpen}>
              <Settings size={20} strokeWidth={settingsOpen ? 2 : 1.6} />
              <span>设置</span>
            </button>
          </nav>
        )}
      </div>

      {settingsOpen && (
        <GameDialog
          title="游戏设置"
          titleId="settings-title"
          description="存好当前进度，也可以重新开始。"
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
            onImportText={openImportText}
          />
          <button className="restart-wide" onClick={() => { setSettingsOpen(false); setResetOpen(true) }}><RotateCcw size={16} />重新开始</button>
        </GameDialog>
      )}

      {resetOpen && (
        <GameDialog
          title="要重新开始吗？"
          titleId="restart-title"
          description="重新开始后，出生地、性别、毛色、同窝排行和家庭伙伴会重新随机。当前成长册会重置，图鉴、性格标签和成年称号继续保留。"
          icon={<Dices size={28} />}
          onClose={() => setResetOpen(false)}
        >
          {legacy.endings.length > 0 && (
            <div className="home-preference">
              <span>下次出生地</span>
              <div role="group" aria-label="选择下次出生地">
                <button className={nextHome === 'random' ? 'selected' : ''} onClick={() => setNextHome('random')} aria-pressed={nextHome === 'random'}>随机</button>
                {(['city', 'country', 'grassland'] as HomeKey[]).map((home) => {
                  const Icon = HOME_ICONS[home]
                  return <button className={nextHome === home ? 'selected' : ''} key={home} onClick={() => setNextHome(home)} aria-pressed={nextHome === home}><Icon size={13} />{HOME_META[home].short}</button>
                })}
              </div>
              <small>未见过的剧情会更常出现。</small>
            </div>
          )}
          <div className="modal-possibilities"><span>三种出生地</span><span>独宠 / 多宠家庭</span><span>随机性别毛色</span></div>
          <div className="modal-actions">
            <button className="secondary-button" onClick={() => setResetOpen(false)}>返回当前故事</button>
            <button className="primary-button" onClick={restart}>{nextHome === 'random' ? '重新开始' : `去${HOME_META[nextHome].short}生活`}</button>
          </div>
        </GameDialog>
      )}

      {transferMode && (
        <GameDialog
          title={transferMode === 'export' ? '导出备份文本' : '导入备份文本'}
          titleId="transfer-title"
          description={transferMode === 'export' ? '长按选择并复制全部文本，保存为 .json 文件即可备份。' : '粘贴之前导出的完整 JSON 文本。'}
          onClose={() => setTransferMode(null)}
        >
          <textarea
            className="save-transfer-text"
            value={transferText}
            readOnly={transferMode === 'export'}
            onChange={(changeEvent) => setTransferText(changeEvent.target.value)}
            onFocus={(focusEvent) => {
              if (transferMode === 'export') focusEvent.currentTarget.select()
            }}
            aria-label={transferMode === 'export' ? '备份 JSON 文本' : '粘贴备份 JSON 文本'}
          />
          {transferError && <p className="transfer-error" role="alert">{transferError}</p>}
          {transferMode === 'import' && <button className="continue-button" onClick={importText}>读取备份文本</button>}
        </GameDialog>
      )}

      {celebration && <CelebrationDialog type={celebration} game={game} onClose={() => setCelebration(null)} />}
    </div>
  )
}
