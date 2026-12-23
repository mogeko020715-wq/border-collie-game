import { useRef } from 'react'
import type { ChangeEvent } from 'react'
import { Download, FolderOpen, HardDrive, Save, Trash2, Upload } from 'lucide-react'
import { currentEvent, HOME_META } from '../../game/dog-story'
import { SAVE_SLOT_IDS } from '../../game/dog-saves'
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
}

export default function SaveManager({ slots, notice, onSave, onLoad, onDelete, onExport, onImport }: SaveManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <section className="save-manager" aria-label="存档与备份">
      <div className="profile-section-title"><span>存档与备份</span><small>手动保存 · 更新后恢复</small></div>
      <p className="save-manager-intro">自动存档与当前网址绑定。更新前可存到槽位；需要换浏览器或预览地址时，请使用文件备份。</p>
      <div className="save-slot-list">
        {SAVE_SLOT_IDS.map((slotId, index) => {
          const bundle = slots[slotId]
          return (
            <article className={`save-slot ${bundle ? 'occupied' : ''}`} key={slotId}>
              <div className="save-slot-heading">
                <span><HardDrive size={14} />存档位 {index + 1}</span>
                {bundle && <time dateTime={bundle.savedAt}>{formatSaveTime(bundle.savedAt)}</time>}
              </div>
              {bundle ? (
                <div className="save-slot-summary">
                  <strong>{bundle.game.name} · {bundle.game.phase === 'ending' ? '成年结局' : `${currentEvent(bundle.game).age}月龄`}</strong>
                  <span>{HOME_META[bundle.game.home].short} · {bundle.game.history.length} 段故事 · {bundle.legacy.endings.length} 段往世回忆</span>
                </div>
              ) : (
                <p className="save-slot-empty">空存档位，可保存当前完整进度。</p>
              )}
              <div className="save-slot-actions">
                <button className="save-action primary" onClick={() => onSave(slotId)}><Save size={14} />{bundle ? '覆盖存档' : '保存当前'}</button>
                {bundle && <button className="save-action" onClick={() => onLoad(bundle)}><FolderOpen size={14} />读取</button>}
                {bundle && <button className="save-delete" onClick={() => onDelete(slotId)} aria-label={`删除存档位 ${index + 1}`} title="删除存档"><Trash2 size={15} /></button>}
              </div>
            </article>
          )
        })}
      </div>
      <div className="save-transfer-actions">
        <button onClick={onExport}><Download size={15} />导出备份</button>
        <button onClick={() => fileInputRef.current?.click()}><Upload size={15} />导入备份</button>
        <input className="save-file-input" ref={fileInputRef} type="file" accept="application/json,.json" onChange={onImport} tabIndex={-1} aria-hidden="true" />
      </div>
      {notice && <p className="save-notice" role="status">{notice}</p>}
    </section>
  )
}
