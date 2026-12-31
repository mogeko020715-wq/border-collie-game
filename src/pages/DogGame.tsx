import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import BorderColliePortrait from '../components/BorderColliePortrait'
import CelebrationDialog from '../components/game/CelebrationDialog'
import Collection from '../components/game/Collection'
import DemoEndingExperience from '../components/game/DemoEndingExperience'
import EndingCard from '../components/game/EndingCard'
import GameDialog from '../components/game/GameDialog'
import PixelUiIcon from '../components/game/PixelUiIcon'
import GrowthTrail from '../components/game/GrowthTrail'
import Journal from '../components/game/Journal'
import NamingCard from '../components/game/NamingCard'
import OpeningCard from '../components/game/OpeningCard'
import Profile from '../components/game/Profile'
import ResultCard from '../components/game/ResultCard'
import RegionChapterCover from '../components/game/RegionChapterCover'
import SettingsPanel from '../components/game/SettingsPanel'
import StoryScene from '../components/game/StoryScene'
import { DogTugControls, DogTugNarrative, DogTugScene } from '../components/game/DogTugActivity'
import { nextDogTugVisualState, stopDogTugVisualState } from '../components/game/dog-tug-visual-state'
import { SimpleActivityControls, SimpleActivityNarrative, SimpleActivityScene } from '../components/game/SimpleActivity'
import { initialSimpleActivityState, nextSimpleActivityState } from '../components/game/simple-activity-state'
import type { SimpleActivityAction, SimpleActivityVisualState } from '../components/game/simple-activity-state'
import type { DogTugAction, DogTugVisualState } from '../components/game/dog-tug-visual-state'
import { NAV_ITEMS, pixelStoryIcon } from '../components/game/game-meta'
import type { UiIconName } from '../game/pixel-ui'
import type { JournalSection } from '../components/game/Journal'
import type { CelebrationType } from '../components/game/ResultCard'
import type { Tab } from '../components/game/game-meta'
import {
  confirmName, continueStory, createNewGame, currentEvent, growthGoalsFor,
  HOME_META, makeChoice, parseSavedGame, rerollNameOptions, STAT_META, ageLabel,
} from '../game/dog-story'
import { EDITION, IS_DEMO } from '../game/edition'
import { activityForChoice, completeActivity, skipActivity } from '../game/dog-activities'
import { FULL_VERSION_APP_ID, navigateToMiniTool } from '../game/dog-full-version-navigation'
import type { FullVersionEntry, OpenFullVersionResult } from '../game/dog-full-version-navigation'
import type { CompanionActivityOutcomeId } from '../game/dog-activity-data'
import { DOG_MENTOR_EVENT_IDS, relationshipNoteFor } from '../game/dog-relationships'
import { regionCoverForEvent } from '../game/story-visuals'
import { trackExperienceEvent } from '../game/dog-experience'
import { gameAudio, loadAudioSettings, saveAudioSettings } from '../game/game-audio'
import { loadAppearanceMode, saveAppearanceMode } from '../game/game-appearance'
import type { AppearanceMode } from '../game/game-appearance'
import { musicForGame, resultFeedbackFor, simpleActivitySfx } from '../game/audio-feedback'
import type { GamePhase, GameState, HomeKey, StatKey } from '../game/dog-story'
import { LEGACY_STORAGE_KEY, mergeGameIntoLegacy, parseLegacy } from '../game/dog-progress'
import type { LegacyState } from '../game/dog-progress'
import { GAME_STORAGE_KEY, PREVIOUS_GAME_STORAGE_KEYS, flushStorage, readStorage, subscribeToStorageErrors, writeStorage, writeStorageAndWait } from '../game/dog-storage'
import { createSaveBundle, loadSaveSlots, parseSaveBundle, SAVE_SLOTS_STORAGE_KEY, upgradeDemoBundle, upgradeFullSave } from '../game/dog-saves'
import type { SaveBundle, SaveSlotId, SaveSlots } from '../game/dog-saves'
import './DogGame.css'
import './DogGame.compat.css'
import '../components/design/ui-system-pocket.css'

const PIXEL_NAV_ICONS: Record<Tab, UiIconName> = { life: 'paw', journal: 'journal', collection: 'collection', profile: 'profile' }
const PIXEL_VITAL_ICONS: Record<string, UiIconName> = { health: 'health', mood: 'mood', bond: 'bond' }

const STORAGE_KEY = GAME_STORAGE_KEY
const PREVIOUS_STORAGE_KEYS = PREVIOUS_GAME_STORAGE_KEYS
const CHOICE_HINT_DURATION_MS = 900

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
  const [choiceHint, setChoiceHint] = useState<{ eventId: string; choiceId: string; hint: string } | null>(null)
  const choiceHintTimer = useRef<number | null>(null)
  const choiceHintPending = useRef(false)
  const [fullVersionOpening, setFullVersionOpening] = useState(false)
  const fullVersionOpeningRef = useRef(false)
  const [audioSettings, setAudioSettings] = useState(loadAudioSettings)
  const [appearanceMode, setAppearanceMode] = useState<AppearanceMode>(loadAppearanceMode)
  const [audioSnapshot, setAudioSnapshot] = useState(() => gameAudio.snapshot())
  const event = currentEvent(game)
  const activeDogTug = !IS_DEMO && game.phase === 'story' && dogTug?.sourceEventId === event.id ? dogTug : null
  const activeSimpleActivity = !IS_DEMO && game.phase === 'story' && simpleActivity?.sourceEventId === event.id ? simpleActivity : null
  const activeChoiceHint = game.phase === 'story' && choiceHint?.eventId === event.id ? choiceHint : null
  const growthGoals = growthGoalsFor(game)
  const completedGoals = growthGoals.filter((goal) => goal.complete).length
  const hasStoryScene = !IS_DEMO && DOG_MENTOR_EVENT_IDS.includes(event.id as typeof DOG_MENTOR_EVENT_IDS[number])
  const regionCover = !IS_DEMO && !hasStoryScene ? regionCoverForEvent(event.id) : undefined
  const hasStoryVisual = hasStoryScene || Boolean(regionCover)
  const relationshipNote = hasStoryScene ? relationshipNoteFor(game, event.id) : undefined
  const musicId = musicForGame(game, Boolean(activeDogTug))

  useEffect(() => subscribeToStorageErrors(setAutoSaveFailed), [])

  useEffect(() => gameAudio.subscribe(setAudioSnapshot), [])

  useEffect(() => {
    gameAudio.configure(audioSettings)
  }, [audioSettings])

  useEffect(() => {
    gameAudio.setMusic(musicId)
  }, [musicId])

  useEffect(() => {
    const unlock = () => gameAudio.unlock()
    const visibility = () => gameAudio.setPageVisible(document.visibilityState !== 'hidden')
    window.addEventListener('pointerdown', unlock, { passive: true })
    window.addEventListener('keydown', unlock)
    window.addEventListener('click', unlock, true)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
      window.removeEventListener('click', unlock, true)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])

  useEffect(() => () => {
    if (choiceHintTimer.current !== null) window.clearTimeout(choiceHintTimer.current)
  }, [])

  const clearChoiceHint = () => {
    if (choiceHintTimer.current !== null) window.clearTimeout(choiceHintTimer.current)
    choiceHintTimer.current = null
    choiceHintPending.current = false
    setChoiceHint(null)
  }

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
    return gameSaved && legacySaved
  }

  const openFullVersion = async (entry: FullVersionEntry): Promise<OpenFullVersionResult> => {
    if (fullVersionOpeningRef.current) return { status: 'busy' }
    fullVersionOpeningRef.current = true
    setFullVersionOpening(true)
    try {
      if (!persistSession(game, legacy)) return { status: 'storage-failed' }
      if (!await flushStorage()) return { status: 'storage-failed' }
      return await navigateToMiniTool(entry)
    } catch (error) {
      return { status: 'failed', appId: FULL_VERSION_APP_ID, entry, error }
    } finally {
      fullVersionOpeningRef.current = false
      setFullVersionOpening(false)
    }
  }

  const commitGame = (nextGame: GameState) => {
        const nextLegacy = mergeGameIntoLegacy(legacy, nextGame)
    if (game.phase === 'naming' && nextGame.phase !== 'naming') trackExperienceEvent('named')
    if (game.history.length === 0 && nextGame.history.length === 1) trackExperienceEvent('first-choice')
    if (game.phase !== 'ending' && nextGame.phase === 'ending') trackExperienceEvent('ending')
    const feedback = resultFeedbackFor(game, nextGame)
    if (feedback) gameAudio.playSfx(feedback, nextGame.phase === 'result' ? 120 : 0)
    setGame(nextGame)
    setLegacy(nextLegacy)
    persistSession(nextGame, nextLegacy)
  }

  const changeAudioSettings = (settings: typeof audioSettings) => {
    setAudioSettings(settings)
    saveAudioSettings(settings)
  }

  const changeAppearanceMode = (mode: AppearanceMode) => {
    setAppearanceMode(mode)
    saveAppearanceMode(mode)
  }

  const restart = () => {
    clearChoiceHint()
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
    if (await storeSlots(nextSlots, '当前进度和图鉴都存好了。')) gameAudio.playSfx('save-success')
  }

  const restoreSave = (bundle: SaveBundle) => {
    clearChoiceHint()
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
      gameAudio.playSfx('save-success')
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
    gameAudio.playSfx('save-success')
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
    gameAudio.playSfx('save-success')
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
    clearChoiceHint()
    setDogTug(null)
    setSimpleActivity(null)
    activitySettling.current = false
    setTab(nextTab)
    if (nextTab === 'journal') setJournalSection('memories')
  }

  const settleStoryChoice = (choiceId: string) => {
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
    const nextGame = makeChoice(game, choiceId)
    if (nextGame === game) return
    gameAudio.playSfx('ui-choice')
    commitGame(nextGame)
  }

  const advanceStory = () => {
    const nextGame = continueStory(game)
    if (nextGame === game) return
    if (nextGame.phase === 'story') gameAudio.playSfx('story-page')
    commitGame(nextGame)
  }

  const handleStoryChoice = (choiceId: string) => {
    if (choiceHintPending.current) return
    const choice = event.choices(game).find(item => item.id === choiceId)
    if (!choice) return
    choiceHintPending.current = true
    setChoiceHint({ eventId: event.id, choiceId, hint: choice.hint })
    choiceHintTimer.current = window.setTimeout(() => {
      choiceHintTimer.current = null
      choiceHintPending.current = false
      setChoiceHint(null)
      settleStoryChoice(choiceId)
    }, CHOICE_HINT_DURATION_MS)
  }

  const handleDogTugAction = (action: DogTugAction) => {
    if (!activeDogTug || activitySettling.current || activeDogTug.released || activeDogTug.round >= 2) return
    if (action === 'release' && activeDogTug.round === 0) return
    gameAudio.playSfx(action === 'pull' ? 'tug-pull' : 'tug-release')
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
    const sfx = simpleActivitySfx(activeSimpleActivity.activityId, action)
    if (sfx) gameAudio.playSfx(sfx)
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
    <div className="dog-game ui-theme-pocket" data-mode={appearanceMode}>
      <div className="dog-game-shell" data-phase={game.phase} data-activity={activeDogTug ? 'dog-tug' : activeSimpleActivity?.activityId} data-story-scene={hasStoryScene ? 'mentor' : undefined} data-avatar-frame={game.avatarFrameId} data-opening-story={openingStory ? 'true' : undefined} inert={settingsOpen || resetOpen || celebration !== null || transferMode !== null ? true : undefined}>
        <header className="dog-game-header">
          <div className="dog-topbar">
            <div className="dog-brand">
              <span className="dog-brand-mark"><PixelUiIcon name="paw" size={16} /></span>
              <span>小狗在人间</span>
              <span className="dog-brand-divider" />
              <span className="dog-brand-subtitle">{IS_DEMO ? '免费体验版 · 精选剧情' : '边牧成长手记'}</span>
            </div>
            <div className="dog-topbar-actions">
              {(game.phase === 'naming' || game.phase === 'intro') && <span className="dog-new-life">新的故事</span>}
              <button
                type="button"
                className="dog-appearance-toggle"
                data-appearance-toggle
                onClick={() => changeAppearanceMode(appearanceMode === 'day' ? 'night' : 'day')}
                aria-label={appearanceMode === 'day' ? '切换到夜间模式' : '切换到日间模式'}
                aria-pressed={appearanceMode === 'night'}
                title={appearanceMode === 'day' ? '切换到夜间模式' : '切换到日间模式'}
              ><PixelUiIcon name={appearanceMode === 'day' ? 'moon' : 'mood'} size={17} /></button>
            </div>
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
                  {!game.avatarFrameId && <span className="dog-portrait-badge"><PixelUiIcon name="paw" size={11} /></span>}
                </div>
                <div className="dog-identity">
                  <div className="dog-name-line">
                    <h1>{game.name}</h1>
                    <span className="dog-breed-badge">边境牧羊犬</span>
                  </div>
                  <p className="dog-home"><PixelUiIcon name="location" size={13} />{HOME_META[game.home].label}</p>
                </div>
                <div className="dog-age-stamp">
                  <strong className="age-value" key={ageLabel(event.age)}>{ageLabel(event.age)}</strong>
                  <span>{game.phase === 'ending' ? '新章' : event.age < 3 ? '奶狗期' : event.age < 6 ? '幼犬期' : event.age < 10 ? '青春期' : '长大啦'}</span>
                </div>
              </div>

              <div className="dog-vitals" aria-label="狗狗状态">
                {(['health', 'mood', 'bond'] as StatKey[]).map((key) => (
                  <div className="vital" key={key}>
                    <div className="vital-label">
                      <span><PixelUiIcon name={PIXEL_VITAL_ICONS[key]} size={12} />{STAT_META[key].label}</span>
                      <strong className="vital-value" key={`${key}-${game.stats[key]}`}>{game.stats[key]}</strong>
                    </div>
                    <div className="vital-track"><span style={{ width: `${game.stats[key]}%`, backgroundColor: STAT_META[key].color }} /></div>
                  </div>
                ))}
              </div>

              <button className="growth-plan" onClick={() => { setJournalSection('goals'); setTab('journal') }}>
                <span className="growth-plan-title"><PixelUiIcon name="award" size={15} />成长小目标</span>
                <span>成长目标 <b>{completedGoals}/{growthGoals.length}</b></span>
                <span>{IS_DEMO ? '预防针' : growthGoals[0].title} <b>{growthGoals[0].value}/{IS_DEMO ? 2 : growthGoals[0].target}</b></span>
                <PixelUiIcon name="arrow" size={15} />
              </button>
            </div>
          ) : (
            <div className="dog-compact-summary">
              <span><PixelUiIcon name="paw" size={13} />{game.name} · 边境牧羊犬</span>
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
          {tab === 'life' && game.phase === 'intro' && <OpeningCard game={game} onContinue={() => commitGame(continueStory(game))} onPage={() => gameAudio.playSfx('story-page')} />}
          {tab === 'life' && game.phase === 'story' && (
            <article className={`story-card ${hasStoryScene ? 'has-story-scene' : ''} ${relationshipNote ? 'has-history-note' : ''}`} key={event.id}>
              <PixelUiIcon name="paw" className="story-watermark" size={116} />
              <div className="story-chapter"><span />{event.kicker}<span /></div>
              {!hasStoryVisual && <div className="story-event-mark"><PixelUiIcon name={pixelStoryIcon(event.icon)} size={22} /></div>}
              <h2>{event.title(game)}</h2>
              <div className="story-meta"><PixelUiIcon name="home" size={13} />{HOME_META[game.home].short}<i />第 {game.eventIndex + 1} / {game.deck.length} 段</div>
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
            ? <DemoEndingExperience game={game} legacy={legacy} onRestart={() => setResetOpen(true)} onOpenJournal={() => selectTab('journal')} onExport={() => { trackExperienceEvent('full-save-export'); exportSave() }} onOpenFullVersion={openFullVersion} fullVersionOpening={fullVersionOpening} />
            : <EndingCard game={game} legacy={legacy} onRestart={() => setResetOpen(true)} onOpenJournal={() => selectTab('journal')} onExport={() => { trackExperienceEvent('full-save-export'); exportSave() }} onOpenFullVersion={openFullVersion} fullVersionOpening={fullVersionOpening} />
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
                const floatingHint = activeChoiceHint?.choiceId === choice.id ? activeChoiceHint.hint : undefined
                return (
                  <button
                    className={`choice-button${floatingHint ? ' has-choice-hint' : ''}`}
                    key={`${event.id}-${choice.id}`}
                    onClick={() => handleStoryChoice(choice.id)}
                    disabled={activeChoiceHint !== null}
                    data-choice-hint={floatingHint ? choice.id : undefined}
                    aria-describedby={floatingHint ? `choice-hint-${event.id}` : undefined}
                  >
                    <span className="choice-icon"><PixelUiIcon name={pixelStoryIcon(choice.icon)} size={19} /></span>
                    <span className="choice-copy"><strong>{choice.label}</strong><small>{choice.hint}</small></span>
                    <PixelUiIcon name="arrow" size={15} className="choice-arrow" />
                    {floatingHint && <span id={`choice-hint-${event.id}`} className="choice-hint-float" role="status">{floatingHint}</span>}
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {tab === 'life' && game.phase === 'result' && (
          <section className="continue-panel">
            <button className="continue-button" onClick={advanceStory}>
              {game.eventIndex === game.deck.length - 1 ? '查看成年结局' : '继续下一段故事'}
              <PixelUiIcon name="arrow" size={18} />
            </button>
          </section>
        )}

        {game.phase !== 'naming' && game.phase !== 'intro' && (
          <nav className="dog-bottom-nav" aria-label="游戏功能">
            {NAV_ITEMS.map((item) => (
              <button className={tab === item.id ? 'active' : ''} key={item.id} onClick={() => selectTab(item.id)} aria-current={tab === item.id ? 'page' : undefined}>
                <PixelUiIcon name={PIXEL_NAV_ICONS[item.id]} size={20} />
                <span>{item.label}</span>
                {item.id === 'journal' && game.history.length > 0 && <small>{game.history.length}</small>}
              </button>
            ))}
            <button className={settingsOpen ? 'active' : ''} onClick={() => setSettingsOpen(true)} aria-label="打开游戏设置" aria-haspopup="dialog" aria-expanded={settingsOpen}>
              <PixelUiIcon name="settings" size={20} />
              <span>设置</span>
            </button>
          </nav>
        )}
      </div>

      {settingsOpen && (
        <GameDialog
          title="游戏设置"
          titleId="settings-title"
          description={`${game.name} · 当前进度自动保存`}
          className="settings-modal"
          backdropClassName="settings-backdrop"
          closeIcon={<PixelUiIcon name="close" size={18} />}
          onClose={() => setSettingsOpen(false)}
        >
          <SettingsPanel
            gameName={game.name}
            audioSettings={audioSettings}
            audioUnlocked={audioSnapshot.unlocked}
            playingMusic={audioSnapshot.playingMusic}
            onAudioChange={changeAudioSettings}
            appearanceMode={appearanceMode}
            onAppearanceChange={changeAppearanceMode}
            slots={saveSlots}
            saveNotice={saveNotice}
            onSave={saveToSlot}
            onLoad={restoreSave}
            onDelete={deleteSlot}
            onExport={exportSave}
            onImport={importSave}
            onImportText={openImportText}
            onOpenFullVersion={openFullVersion}
            fullVersionOpening={fullVersionOpening}
            onClose={() => setSettingsOpen(false)}
            onRestart={() => { setSettingsOpen(false); setResetOpen(true) }}
          />
        </GameDialog>
      )}

      {resetOpen && (
        <GameDialog
          title="去平行宇宙重新开始？"
          titleId="restart-title"
          description="新世界的家庭伙伴、性别、毛色和同窝排行会重新随机，出生地可以随机或自选。当前成长册会重置，图鉴、性格标签和成年称号继续保留。"
          icon={<PixelUiIcon name="restart" size={28} />}
          onClose={() => setResetOpen(false)}
        >
          {legacy.endings.length > 0 && (
            <div className="home-preference">
              <span>新世界的出生地</span>
              <div role="group" aria-label="选择新世界的出生地">
                <button className={nextHome === 'random' ? 'selected' : ''} onClick={() => setNextHome('random')} aria-pressed={nextHome === 'random'}>随机</button>
                {(['city', 'country', 'grassland'] as HomeKey[]).map((home) => (
                  <button className={nextHome === home ? 'selected' : ''} key={home} onClick={() => setNextHome(home)} aria-pressed={nextHome === home}><PixelUiIcon name="home" size={13} />{HOME_META[home].short}</button>
                ))}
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
