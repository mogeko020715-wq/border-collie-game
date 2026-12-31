import { useRef } from 'react'
import type { ChangeEvent } from 'react'
import PixelUiIcon from './PixelUiIcon'
import { currentEvent, HOME_META, ageLabel } from '../../game/dog-story'
import { SAVE_SLOT_IDS } from '../../game/dog-saves'
import { isMiniToolRuntime } from '../../game/dog-storage'
import { EDITION } from '../../game/edition'
import type { SaveBundle, SaveSlotId, SaveSlots } from '../../game/dog-saves'
import { formatSaveTime } from './format'

interface SaveManagerProps {
  slots: SaveSlots
  notice: string
  onSave: (slotId: SaveSlotId) => void
  onLoad: (bundle: SaveBundle) => void
  onDelete: (slotId: SaveSlotId) => void
  onExport: () => void
  onImport: (changeEvent: ChangeEvent<HTMLInputElement>) => void
  onImportText: () => void
}

export default function SaveManager({ slots, notice, onSave, onLoad, onDelete, onExport, onImport, onImportText }: SaveManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const miniTool = isMiniToolRuntime()
  const occupiedSlots = SAVE_SLOT_IDS.filter(slotId => slots[slotId]).length

  return (
    <section className="save-manager" aria-label="存档与备份">
      <div className="profile-section-title"><span>存档与备份</span><small>{occupiedSlots} / {SAVE_SLOT_IDS.length} 个槽位已使用</small></div>
      <p className="save-manager-intro">当前进度会自动保存；需要换设备或保留另一段进度时，可以使用备份。</p>
      <div className="save-transfer-actions">
        <button onClick={onExport}><PixelUiIcon name="download" size={15} />导出备份</button>
        <button onClick={miniTool ? onImportText : () => fileInputRef.current?.click()}><PixelUiIcon name="upload" size={15} />导入备份</button>
        {!miniTool && <input className="save-file-input" ref={fileInputRef} type="file" accept="application/json,.json" onChange={onImport} tabIndex={-1} aria-hidden="true" />}
      </div>
      <details className="save-slots-details">
        <summary><span><PixelUiIcon name="save" size={15} />手动存档位</span><small>{occupiedSlots} / {SAVE_SLOT_IDS.length} 已使用</small><PixelUiIcon name="arrow" size={15} className="save-details-arrow" /></summary>
        <div className="save-slot-list">
        {SAVE_SLOT_IDS.map((slotId, index) => {
          const bundle = slots[slotId]
          return (
            <article className={`save-slot ${bundle ? 'occupied' : ''}`} key={slotId}>
              <div className="save-slot-heading">
                <span><PixelUiIcon name="save" size={14} />存档位 {index + 1}</span>
                {bundle && <time dateTime={bundle.savedAt}>{formatSaveTime(bundle.savedAt)}</time>}
              </div>
              {bundle ? (
                <div className="save-slot-summary">
                  <strong>{bundle.game.name} · {bundle.game.phase === 'ending' ? '成年结局' : ageLabel(currentEvent(bundle.game).age)}</strong>
                  <span>{bundle.edition === 'demo' ? '体验版 · ' : ''}{HOME_META[bundle.game.home].short} · {bundle.game.history.length} 段故事 · {bundle.legacy.endings.length} 个成年结局</span>
                </div>
              ) : (
                <p className="save-slot-empty">这里还空着，可以把当前进度放进来。</p>
              )}
              <div className="save-slot-actions">
                <button className="save-action primary" onClick={() => onSave(slotId)}><PixelUiIcon name="save" size={14} />{bundle ? '覆盖存档' : '保存当前'}</button>
                {bundle && <button className="save-action" onClick={() => onLoad(bundle)}><PixelUiIcon name="journal" size={14} />{EDITION === 'full' && bundle.edition === 'demo' ? '继承并继续' : '读取'}</button>}
                {bundle && <button className="save-delete" onClick={() => onDelete(slotId)} aria-label={`删除存档位 ${index + 1}`} title="删除存档"><PixelUiIcon name="trash" size={15} /></button>}
              </div>
            </article>
          )
        })}
        </div>
      </details>
      {notice && <p className="save-notice" role="status">{notice}</p>}
    </section>
  )
}
