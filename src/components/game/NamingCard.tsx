import { useState } from 'react'
import { Check, ChevronRight, Dices, PawPrint } from 'lucide-react'
import BorderColliePortrait from '../BorderColliePortrait'
import { COAT_META, HOME_META, householdDescription, SEX_META } from '../../game/dog-story'
import type { GameState } from '../../game/dog-story'
import { IS_DEMO } from '../../game/edition'
import { DEVELOPMENT_INFO } from '../../game/development-info'
import { HOME_ICONS } from './game-meta'

interface NamingCardProps {
  game: GameState
  onSelect: (name: string) => void
  onReroll: () => void
  onConfirm: (name: string) => void
}

export default function NamingCard({ game, onSelect, onReroll, onConfirm }: NamingCardProps) {
  const [customName, setCustomName] = useState('')
  const HomeIcon = HOME_ICONS[game.home]

  return (
    <section className="naming-card">
      <div className="story-chapter"><span />小狗的第一张身份卡<span /></div>
      <BorderColliePortrait name={game.name} coat={game.coat} large />
      <h2>这只小狗，叫什么名字？</h2>
      <p className="naming-lead">这个名字，主人会在开饭前叫、出门时叫，也会在抱抱前叫。</p>
      <div className="naming-identity">
        <span><HomeIcon size={14} />{HOME_META[game.home].short}</span>
        <span>{SEX_META[game.sex].label}</span>
        <span>{COAT_META[game.coat].label}</span>
        <span>同窝 {game.litterSize} 只 · 排行第 {game.birthOrder}</span>
      </div>
      <div className="naming-household">
        <PawPrint size={16} />
        <div><strong>主人家里的住客</strong><p>{householdDescription(game)}</p></div>
      </div>
      <div className="name-option-grid" role="group" aria-label="候选名字">
        {game.nameOptions.map((name) => (
          <button type="button" className={customName === '' && game.name === name ? 'selected' : ''} key={name} onClick={() => { setCustomName(''); onSelect(name) }} aria-pressed={customName === '' && game.name === name}>
            {customName === '' && game.name === name && <Check size={14} />}{name}
          </button>
        ))}
      </div>
      <button type="button" className="name-reroll" onClick={() => { setCustomName(''); onReroll() }}><Dices size={14} />换一批名字</button>
      <form onSubmit={(submitEvent) => { submitEvent.preventDefault(); onConfirm(customName.trim() || game.name) }}>
        <label className="custom-name-label" htmlFor="dog-custom-name">或者，亲自取一个名字</label>
        <input id="dog-custom-name" className="custom-name-input" value={customName} onChange={(changeEvent) => setCustomName(changeEvent.target.value)} maxLength={12} placeholder="输入 1—12 个字" autoComplete="off" />
        <button className="continue-button" type="submit" disabled={!game.name && !customName.trim()}>就叫{customName.trim() || game.name}，开始成长<ChevronRight size={17} /></button>
      </form>
      {!IS_DEMO && (
        <section className="full-version-preview" aria-label="当前开发版本与价格说明">
          <span>{DEVELOPMENT_INFO.title}</span>
          <p>{DEVELOPMENT_INFO.scope}</p>
        </section>
      )}
    </section>
  )
}
