import PixelUiIcon from './PixelUiIcon'
import { gameAudio, MUSIC_META } from '../../game/game-audio'
import type { AudioSettingsState, MusicId } from '../../game/game-audio'

interface AudioSettingsProps {
  settings: AudioSettingsState
  unlocked: boolean
  playingMusic: MusicId | null
  onChange: (settings: AudioSettingsState) => void
}

export default function AudioSettings({ settings, unlocked, playingMusic, onChange }: AudioSettingsProps) {
  const musicStatus = !settings.musicEnabled
    ? '背景音乐已关闭'
    : playingMusic
      ? `正在播放：${MUSIC_META[playingMusic].title}`
      : unlocked
        ? '正在准备音乐'
        : '首次点击或触摸后开始播放'

  return (
    <section className="audio-settings" aria-labelledby="audio-settings-title">
      <div className="audio-settings-heading">
        <PixelUiIcon name="sound" size={18} />
        <div><h3 id="audio-settings-title">声音</h3><p>音乐和音效可以分别调整。</p></div>
      </div>

      <div className="audio-setting-row">
        <div><strong><PixelUiIcon name="music" size={14} />背景音乐</strong><small>{musicStatus}</small></div>
        <button
          type="button"
          className={`audio-switch ${settings.musicEnabled ? 'is-on' : ''}`}
          role="switch"
          aria-checked={settings.musicEnabled}
          aria-label="背景音乐"
          onClick={() => onChange({ ...settings, musicEnabled: !settings.musicEnabled })}
        ><span className="audio-switch-track" aria-hidden="true"><i /></span><span className="audio-switch-state">{settings.musicEnabled ? '开启' : '关闭'}</span></button>
      </div>
      <label className={`audio-volume ${!settings.musicEnabled ? 'is-disabled' : ''}`}>
        <span>音乐音量</span><output>{Math.round(settings.musicVolume * 100)}%</output>
        <input
          type="range" min="0" max="1" step="0.05" value={settings.musicVolume}
          disabled={!settings.musicEnabled}
          aria-label="音乐音量"
          onChange={(event) => onChange({ ...settings, musicVolume: Number(event.target.value) })}
        />
      </label>

      <div className="audio-setting-row">
        <div><strong><PixelUiIcon name="sound" size={14} />互动音效</strong><small>选项、成长反馈与互动动作</small></div>
        <button
          type="button"
          className={`audio-switch ${settings.sfxEnabled ? 'is-on' : ''}`}
          role="switch"
          aria-checked={settings.sfxEnabled}
          aria-label="互动音效"
          onClick={() => onChange({ ...settings, sfxEnabled: !settings.sfxEnabled })}
        ><span className="audio-switch-track" aria-hidden="true"><i /></span><span className="audio-switch-state">{settings.sfxEnabled ? '开启' : '关闭'}</span></button>
      </div>
      <label className={`audio-volume ${!settings.sfxEnabled ? 'is-disabled' : ''}`}>
        <span>音效音量</span><output>{Math.round(settings.sfxVolume * 100)}%</output>
        <input
          type="range" min="0" max="1" step="0.05" value={settings.sfxVolume}
          disabled={!settings.sfxEnabled}
          aria-label="音效音量"
          onChange={(event) => onChange({ ...settings, sfxVolume: Number(event.target.value) })}
        />
      </label>
      <button
        type="button"
        className="audio-test"
        disabled={!settings.sfxEnabled}
        onClick={() => gameAudio.playSfx('ui-choice')}
      ><PixelUiIcon name="sound" size={13} />试听音效</button>

      <details className="audio-credits">
        <summary>声音素材与授权</summary>
        <p>界面音效：Kenney；钢琴：VSCO 2 CE；书页与布料：Clatterkit；玩具：bart。以上采用 CC0。</p>
        <p>狗爪：Dog paws.wav / Trymyname1，CC BY 3.0；已做剪辑、淡入淡出与响度调整。</p>
      </details>
    </section>
  )
}
