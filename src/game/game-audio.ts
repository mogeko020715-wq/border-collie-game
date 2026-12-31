import { readStorage, writeStorage } from './dog-storage'

export type MusicId = 'a2-wutong-duet' | 'b-countryside-wind' | 'c-pawprint-walk' | 'd-clouds-over-grassland'
export type SfxId = 'ui-choice' | 'story-page' | 'save-success' | 'goal-complete' | 'keepsake-unlock' | 'personality-reveal' | 'achievement-unlock' | 'ending-chime' | 'tug-pull' | 'tug-release' | 'name-wait-paws' | 'toy-squeak' | 'owner-pat' | 'cat-toy-place'

export interface AudioSettingsState {
  musicEnabled: boolean
  musicVolume: number
  sfxEnabled: boolean
  sfxVolume: number
}

export interface AudioSnapshot {
  unlocked: boolean
  playingMusic: MusicId | null
}

export const AUDIO_SETTINGS_STORAGE_KEY = 'border-collie-audio-v1'
export const DEFAULT_AUDIO_SETTINGS: AudioSettingsState = {
  musicEnabled: true,
  musicVolume: .35,
  sfxEnabled: true,
  sfxVolume: .65,
}

export const MUSIC_META: Record<MusicId, { title: string }> = {
  'a2-wutong-duet': { title: '梧桐小窝 · 钢琴与木笛' },
  'b-countryside-wind': { title: '稻田边的风 · 乡村' },
  'c-pawprint-walk': { title: '爪印散步 · 游玩' },
  'd-clouds-over-grassland': { title: '云影过草坡 · 草原' },
}

function volume(value: unknown, fallback: number) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback
}

export function loadAudioSettings(): AudioSettingsState {
  try {
    const value = JSON.parse(readStorage(AUDIO_SETTINGS_STORAGE_KEY) ?? '{}') as Partial<AudioSettingsState>
    return {
      musicEnabled: typeof value.musicEnabled === 'boolean' ? value.musicEnabled : true,
      musicVolume: volume(value.musicVolume, DEFAULT_AUDIO_SETTINGS.musicVolume),
      sfxEnabled: typeof value.sfxEnabled === 'boolean' ? value.sfxEnabled : true,
      sfxVolume: volume(value.sfxVolume, DEFAULT_AUDIO_SETTINGS.sfxVolume),
    }
  } catch {
    return { ...DEFAULT_AUDIO_SETTINGS }
  }
}

export function saveAudioSettings(settings: AudioSettingsState) {
  writeStorage(AUDIO_SETTINGS_STORAGE_KEY, JSON.stringify(settings))
}

export class GameAudio {
  private settings = { ...DEFAULT_AUDIO_SETTINGS }
  private desiredMusic: MusicId | null = null
  private currentMusic: MusicId | null = null
  private playingMusic: MusicId | null = null
  private unlocked = false
  private visible = true
  private musicElements = new Map<MusicId, HTMLAudioElement>()
  private sfxElements = new Map<SfxId, HTMLAudioElement>()
  private fadeTimers = new Map<HTMLAudioElement, number>()
  private pendingSfx = new Map<SfxId, number>()
  private lastSfx = new Map<SfxId, number>()
  private listeners = new Set<(snapshot: AudioSnapshot) => void>()

  snapshot(): AudioSnapshot {
    return { unlocked: this.unlocked, playingMusic: this.playingMusic }
  }

  subscribe(listener: (snapshot: AudioSnapshot) => void) {
    this.listeners.add(listener)
    listener(this.snapshot())
    return () => { this.listeners.delete(listener) }
  }

  private emit() {
    const snapshot = this.snapshot()
    this.listeners.forEach(listener => listener(snapshot))
  }

  configure(settings: AudioSettingsState) {
    this.settings = { ...settings }
    this.sfxElements.forEach(audio => { audio.volume = settings.sfxVolume })
    if (!settings.sfxEnabled) this.stopSfx()
    if (!settings.musicEnabled) this.stopMusic()
    else {
      const current = this.currentMusic ? this.musicElements.get(this.currentMusic) : undefined
      if (current && !this.fadeTimers.has(current)) current.volume = settings.musicVolume
      this.startDesiredMusic()
    }
    this.emit()
  }

  setMusic(music: MusicId) {
    this.desiredMusic = music
    this.startDesiredMusic()
  }

  unlock() {
    if (!this.unlocked) {
      this.unlocked = true
      this.emit()
    }
    this.startDesiredMusic()
  }

  setPageVisible(visible: boolean) {
    this.visible = visible
    if (!visible) {
      this.stopSfx()
      this.playingMusic = null
      this.musicElements.forEach(audio => audio.pause())
      this.emit()
      return
    }
    this.startDesiredMusic()
  }

  private musicElement(music: MusicId) {
    let audio = this.musicElements.get(music)
    if (!audio) {
      audio = new Audio(`./audio/music/${music}.mp3`)
      audio.loop = true
      audio.preload = 'auto'
      audio.addEventListener('playing', () => {
        if (this.currentMusic !== music || !this.visible || !this.settings.musicEnabled) return
        this.playingMusic = music
        this.emit()
      })
      audio.addEventListener('pause', () => {
        if (this.playingMusic !== music) return
        this.playingMusic = null
        this.emit()
      })
      this.musicElements.set(music, audio)
    }
    return audio
  }

  private startDesiredMusic() {
    const music = this.desiredMusic
    if (!music || !this.unlocked || !this.visible || !this.settings.musicEnabled) return
    if (this.currentMusic === music) {
      const current = this.musicElement(music)
      if (current.paused) void current.play().catch(() => undefined)
      return
    }
    const previous = this.currentMusic ? this.musicElements.get(this.currentMusic) : undefined
    this.currentMusic = music
    if (previous) this.fade(previous, 0, 280, () => previous.pause())
    const next = this.musicElement(music)
    next.volume = 0
    void next.play().catch(() => undefined)
    this.fade(next, this.settings.musicVolume, 420)
  }

  private stopMusic() {
    this.currentMusic = null
    this.playingMusic = null
    this.musicElements.forEach((audio) => {
      this.clearFade(audio)
      audio.pause()
    })
    this.emit()
  }

  private fade(audio: HTMLAudioElement, target: number, duration: number, complete?: () => void) {
    this.clearFade(audio)
    const start = audio.volume
    const steps = Math.max(1, Math.round(duration / 40))
    let step = 0
    const timer = window.setInterval(() => {
      step += 1
      audio.volume = Math.min(1, Math.max(0, start + (target - start) * step / steps))
      if (step < steps) return
      this.clearFade(audio)
      complete?.()
    }, 40)
    this.fadeTimers.set(audio, timer)
  }

  private clearFade(audio: HTMLAudioElement) {
    const timer = this.fadeTimers.get(audio)
    if (timer !== undefined) window.clearInterval(timer)
    this.fadeTimers.delete(audio)
  }

  playSfx(sfx: SfxId, delay = 0) {
    if (!this.settings.sfxEnabled || !this.unlocked || !this.visible) return
    if (this.pendingSfx.has(sfx)) return
    const play = () => {
      this.pendingSfx.delete(sfx)
      if (!this.settings.sfxEnabled || !this.visible) return
      const now = Date.now()
      if (now - (this.lastSfx.get(sfx) ?? 0) < 70) return
      this.lastSfx.set(sfx, now)
      let audio = this.sfxElements.get(sfx)
      if (!audio) {
        audio = new Audio(`./audio/sfx/${sfx}.mp3`)
        audio.preload = 'auto'
        this.sfxElements.set(sfx, audio)
      }
      audio.volume = this.settings.sfxVolume
      try { audio.currentTime = 0 } catch { /* Metadata may not be ready yet. */ }
      void audio.play().catch(() => undefined)
    }
    if (delay > 0) this.pendingSfx.set(sfx, window.setTimeout(play, delay))
    else play()
  }

  private stopSfx() {
    this.pendingSfx.forEach(timer => window.clearTimeout(timer))
    this.pendingSfx.clear()
    this.sfxElements.forEach(audio => audio.pause())
  }
}

export const gameAudio = new GameAudio()
