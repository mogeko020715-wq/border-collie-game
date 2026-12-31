import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import PixelUiIcon from './PixelUiIcon'
import type { UiIconName } from '../../game/pixel-ui'
import AudioSettings from './AudioSettings'
import SaveManager from './SaveManager'
import { IS_DEMO } from '../../game/edition'
import { SAVE_SLOT_IDS } from '../../game/dog-saves'
import type { SaveBundle, SaveSlotId, SaveSlots } from '../../game/dog-saves'
import type { AudioSettingsState, MusicId } from '../../game/game-audio'
import type { AppearanceMode } from '../../game/game-appearance'
import type { OpenFullVersionHandler } from '../../game/dog-full-version-navigation'

type SettingsSection = 'main' | 'help' | 'appearance' | 'audio' | 'saves' | 'full-version'

interface SettingsPanelProps {
  gameName: string
  audioSettings: AudioSettingsState
  audioUnlocked: boolean
  playingMusic: MusicId | null
  onAudioChange: (settings: AudioSettingsState) => void
  appearanceMode: AppearanceMode
  onAppearanceChange: (mode: AppearanceMode) => void
  slots: SaveSlots
  saveNotice: string
  onSave: (slotId: SaveSlotId) => void
  onLoad: (bundle: SaveBundle) => void
  onDelete: (slotId: SaveSlotId) => void
  onExport: () => void
  onImport: (changeEvent: ChangeEvent<HTMLInputElement>) => void
  onImportText: () => void
  onOpenFullVersion: OpenFullVersionHandler
  fullVersionOpening: boolean
  onClose: () => void
  onRestart: () => void
}

function MenuRow({ icon, title, description, onClick, disabled = false }: { icon: UiIconName; title: string; description: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" className="settings-menu-row" onClick={onClick} disabled={disabled}>
      <span className="settings-menu-icon"><PixelUiIcon name={icon} size={19} /></span>
      <span><strong>{title}</strong><small>{description}</small></span>
      <PixelUiIcon name="arrow" size={16} />
    </button>
  )
}

export default function SettingsPanel({ gameName, audioSettings, audioUnlocked, playingMusic, onAudioChange, appearanceMode, onAppearanceChange, slots, saveNotice, onSave, onLoad, onDelete, onExport, onImport, onImportText, onOpenFullVersion, fullVersionOpening, onClose, onRestart }: SettingsPanelProps) {
  const [section, setSection] = useState<SettingsSection>('main')
  const previousSection = useRef<SettingsSection>('main')
  const mainReturnRef = useRef<HTMLButtonElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const occupiedSlots = SAVE_SLOT_IDS.filter(slotId => slots[slotId]).length
  const sectionTitles: Record<Exclude<SettingsSection, 'main'>, string> = {
    help: '玩法说明',
    appearance: '外观',
    audio: '声音',
    saves: '存档与备份',
    'full-version': '看看完整版',
  }

  useEffect(() => {
    if (previousSection.current === section) return
    if (section === 'main') mainReturnRef.current?.focus()
    else backRef.current?.focus()
    previousSection.current = section
  }, [section])

  const requestFullVersion = async () => {
    const result = await onOpenFullVersion('demo-ending')
    if (result.status !== 'opened' && result.status !== 'busy') setSection('full-version')
  }

  return (
    <div className="settings-panel">
      <div className="settings-panel-body">
        {section !== 'main' && (
          <div className="settings-subheader">
            <button type="button" ref={backRef} className="settings-back-button" onClick={() => setSection('main')}><PixelUiIcon name="back" size={16} />返回设置</button>
            <strong>{sectionTitles[section]}</strong>
          </div>
        )}

        {section === 'main' && (
          <>
            <div className="settings-menu-list">
              <button type="button" ref={mainReturnRef} className="settings-menu-row settings-return-row" onClick={onClose}>
                <span className="settings-menu-icon"><PixelUiIcon name="journal" size={19} /></span>
                <span><strong>返回当前故事</strong><small>回到{gameName}的当前进度</small></span>
                <PixelUiIcon name="arrow" size={16} />
              </button>
              {IS_DEMO && <MenuRow icon="sparkles" title={fullVersionOpening ? '正在打开完整版…' : '看看完整版'} description="两岁后继续陪伴，继承真实成长记录" onClick={() => { void requestFullVersion() }} disabled={fullVersionOpening} />}
              <MenuRow icon="help" title="玩法说明" description="选择、性格、关系与自动保存" onClick={() => setSection('help')} />
              <MenuRow icon="moon" title="外观" description={appearanceMode === 'day' ? '日间 · 柔雾苔绿' : '夜间 · 松烟色'} onClick={() => setSection('appearance')} />
              <MenuRow icon="sound" title="声音" description={`${audioSettings.musicEnabled ? '音乐开' : '音乐关'} · ${audioSettings.sfxEnabled ? '音效开' : '音效关'}`} onClick={() => setSection('audio')} />
              <MenuRow icon="save" title="存档与备份" description={`当前进度自动保存 · ${occupiedSlots} / ${SAVE_SLOT_IDS.length} 个槽位已使用`} onClick={() => setSection('saves')} />
            </div>
            <button type="button" className="settings-restart-row" onClick={onRestart}><PixelUiIcon name="restart" size={17} /><span><strong>重新开始</strong><small>保留图鉴与成年称号，确认后进入新周目</small></span></button>
          </>
        )}

        {section === 'help' && (
          <section className="settings-help" aria-label="玩法说明">
            <article><span>01</span><div><h3>点选选项，经历小狗的日常</h3><p>每次选择都会推进一段真实故事，不需要连续点击或自动播放。</p></div></article>
            <article><span>02</span><div><h3>选择会形成性格、关系和纪念</h3><p>性格标签、同住伙伴与回忆物都来自这一局实际发生的经历。</p></div></article>
            <article><span>03</span><div><h3>当前进度自动保存</h3><p>结局后可以重新开始；免费版也可以前往完整版继续成长。</p></div></article>
          </section>
        )}

        {section === 'appearance' && (
          <section className="appearance-settings" aria-label="外观设置">
            <div className={`appearance-sample ${appearanceMode}`}>
              <PixelUiIcon name="paw" size={24} />
              <div><strong>{appearanceMode === 'day' ? '柔雾里的日常' : '松烟色的夜晚'}</strong><span>{appearanceMode === 'day' ? '暖纸色和苔绿，陪小狗慢慢长大。' : '留一点温暖的光，也让眼睛休息。'}</span></div>
            </div>
            <div className="appearance-options" role="group" aria-label="选择外观模式">
              {(['day', 'night'] as AppearanceMode[]).map(mode => (
                <button type="button" key={mode} className={appearanceMode === mode ? 'selected' : ''} aria-pressed={appearanceMode === mode} onClick={() => onAppearanceChange(mode)}>
                  <PixelUiIcon name={mode === 'day' ? 'mood' : 'moon'} size={20} />
                  <span><strong>{mode === 'day' ? '日间' : '夜间'}</strong><small>{mode === 'day' ? '柔雾苔绿' : '松烟色'}</small></span>
                  {appearanceMode === mode && <PixelUiIcon name="check" size={15} />}
                </button>
              ))}
            </div>
            <p>只改变画面颜色，故事、选择和存档都不会改变。</p>
          </section>
        )}
        {section === 'audio' && <AudioSettings settings={audioSettings} unlocked={audioUnlocked} playingMusic={playingMusic} onChange={onAudioChange} />}
        {section === 'saves' && <SaveManager slots={slots} notice={saveNotice} onSave={onSave} onLoad={onLoad} onDelete={onDelete} onExport={onExport} onImport={onImport} onImportText={onImportText} />}
        {section === 'full-version' && (
          <section className="settings-full-version" aria-label="完整版说明">
            <span>两岁之后，还有成年生活</span>
            <h3>继续陪伴{gameName}走到六岁</h3>
            <p>完整版包含成年日常、固定伙伴、地区工作与阶段成就，并继承当前名字、家庭、性格、历史和回忆物。</p>
            <p role="alert">这次没能自动打开完整版，请去作者主页看看；也可以先导出体验存档。</p>
            <p>具体价格与解锁方式以作者主页说明为准。打开完整版不等于购买。</p>
            <button type="button" className="continue-button" onClick={onExport}><PixelUiIcon name="download" size={16} />先导出体验存档</button>
          </section>
        )}
      </div>
    </div>
  )
}
