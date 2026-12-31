import { useEffect, useState } from 'react'
import BorderColliePortrait from '../BorderColliePortrait'
import AchievementBadge from '../game/AchievementBadge'
import DogFigure from '../game/DogFigure'
import KeepsakeArt from '../game/KeepsakeArt'
import { HomeLandscape } from '../game/KeepsakeIllustration'
import KeepsakePersonalityArt from '../game/KeepsakePersonalityArt'
import PixelSprite from '../game/PixelSprite'
import { GROWTH_STAGES } from '../../game/dog-growth'
import { KEEPSAKES } from '../../game/dog-keepsakes'
import { SECOND_SCENE_EVENTS } from '../../game/dog-second-scenes'
import { ageLabel, createNewGame, HOME_META, PERSONALITY_META } from '../../game/dog-story'
import { pixelUiIcon, UI_ICON_NAMES } from '../../game/pixel-ui'
import type { UiIconName } from '../../game/pixel-ui'

export const UI_SYSTEM_THEMES = [
  { id: 'paper', index: 'A', title: '牧光手帐', subtitle: '把像素小物，收进柔软的日常。', badge: '最贴近现有气质', principle: '细线纸卡、像素缝线、轻量按压。阅读优先，装饰退后。', colors: ['#f8f2e4', '#6d8062', '#c5a36c'] },
  { id: 'pocket', index: 'B', title: '口袋犬舍', subtitle: '像握住一台只属于你的小狗掌机。', badge: '已选定 · 柔雾像素', principle: '柔雾苔绿、分段状态条与实体键反馈；夜间换成松烟色，保留温暖与清晰度。', colors: ['#eceee5', '#65776c', '#bfa477'] },
  { id: 'town', index: 'C', title: '四季小镇', subtitle: '每一次回家，都有一扇亮着的窗。', badge: '场景氛围最突出', principle: '窗景分区、路标按钮、柔蓝与杏色。让场景成为生活的一部分。', colors: ['#edf1e9', '#6d9295', '#dca381'] },
] as const
export type UiThemeId = typeof UI_SYSTEM_THEMES[number]['id']
export const STUDY_PAGES = ['story', 'journal', 'collection', 'profile'] as const
export type StudyPage = typeof STUDY_PAGES[number]
export type StudyJournalSection = 'goals' | 'history'
export type StudyCollectionSection = 'stories' | 'personality' | 'keepsakes' | 'achievements'
export type StudyDialog = { kind: 'keepsake' | 'personality' | 'settings'; keepsakeId?: string } | null

const sampleGame = { ...createNewGame(), name: '芝麻', home: 'country' as const, coat: 'blue-merle' as const }
const sampleEvent = SECOND_SCENE_EVENTS[0]
const sampleKeepsakes = ['一颗小小的乳牙', '第一只小黄鸭', '和前辈共享的塑料骨头', '会响的绿恐龙']
const pageNames: Record<StudyPage, string> = { story: '生活', journal: '成长册', collection: '图鉴', profile: '档案' }

function UiIcon({ name, size = 20, className = '' }: { name: UiIconName; size?: number; className?: string }) {
  return <PixelSprite data={pixelUiIcon(name)} className={`ui-pixel-icon ${className}`} width={size} height={size} />
}

function Brand({ compact = false }: { compact?: boolean }) {
  return <div className={`ui-brand ${compact ? 'is-compact' : ''}`}>
    <span className="ui-brand-mark"><UiIcon name="paw" size={15} /></span>
    <strong>小狗在人间</strong>
    <span className="ui-brand-divider" />
    <span className="ui-brand-subtitle">边牧成长手记</span>
  </div>
}

function DogSummary() {
  return <div className="ui-dog-summary">
    <div className="ui-summary-main">
      <div className="ui-summary-avatar"><BorderColliePortrait name="芝麻" coat="blue-merle" /></div>
      <div className="ui-summary-name"><strong>芝麻</strong><span>边境牧羊犬</span><small><UiIcon name="home" size={11} />{HOME_META.country.label}</small></div>
      <span className="ui-age-stamp">10<small>月龄</small></span>
    </div>
    <div className="ui-vitals">
      {([['health', '健康', 82], ['mood', '心情', 76], ['bond', '信任', 68]] as const).map(([icon, label, value]) => <div className="ui-vital" key={icon}>
        <div><span><UiIcon name={icon} size={12} />{label}</span><strong>{value}</strong></div>
        <div className="ui-vital-track"><span style={{ width: `${value}%` }} /></div>
      </div>)}
    </div>
    <div className="ui-growth-plan"><span><UiIcon name="award" size={13} />成长小目标</span><span>幼年起步 <b>3 / 3</b></span><UiIcon name="arrow" size={12} /></div>
  </div>
}

function FrameHeader({ page, night = false, onNightChange }: { page: StudyPage; night?: boolean; onNightChange?: () => void }) {
  return <header className="ui-frame-header">
    {onNightChange ? <div className="ui-brand-row"><Brand compact={page !== 'story'} /><button type="button" className="ui-appearance-toggle" data-appearance-toggle onClick={onNightChange} aria-label={night ? '切换到日间模式' : '切换到夜间模式'} title={night ? '切换到日间模式' : '切换到夜间模式'}><UiIcon name={night ? 'mood' : 'moon'} size={17} /></button></div> : <Brand compact={page !== 'story'} />}
    {page === 'story' ? <DogSummary /> : <div className="ui-compact-summary"><span><UiIcon name="paw" size={12} />芝麻 · 边境牧羊犬</span><strong>10月龄</strong></div>}
  </header>
}

function BottomNav({ page, onPage, onSettings }: { page: StudyPage; onPage: (page: StudyPage) => void; onSettings: () => void }) {
  const items: { id: StudyPage; icon: UiIconName; label: string }[] = [
    { id: 'story', icon: 'paw', label: '生活' },
    { id: 'journal', icon: 'journal', label: '成长册' },
    { id: 'collection', icon: 'collection', label: '奇遇图鉴' },
    { id: 'profile', icon: 'profile', label: '狗狗档案' },
  ]
  return <nav className="ui-bottom-nav" aria-label="界面样板导航">
    {items.map(item => <button type="button" key={item.id} className={page === item.id ? 'is-active' : ''} aria-current={page === item.id ? 'page' : undefined} onClick={() => onPage(item.id)}>
      <UiIcon name={item.icon} size={20} /><span>{item.label}</span>{item.id === 'journal' && <small>8</small>}
    </button>)}
    <button type="button" onClick={onSettings} aria-label="预览游戏设置"><UiIcon name="settings" size={20} /><span>设置</span></button>
  </nav>
}

function StoryPage() {
  const [selected, setSelected] = useState<string>()
  return <div className="ui-page ui-story-page">
    <div className="ui-story-reading"><article className="ui-story-card ui-panel">
      <div className="ui-story-kicker"><i />{sampleEvent.kicker}<i /></div>
      <div className="ui-story-landscape">
        <svg viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice" aria-label="乡村清晨的像素场景"><HomeLandscape home="country" /></svg>
        <span><UiIcon name="home" size={10} />{HOME_META.country.short} · 清晨</span>
      </div>
      <h2>{sampleEvent.title(sampleGame)}</h2>
      <div className="ui-story-meta">{ageLabel(sampleEvent.age)}<i />乡村生活</div>
      <div className="ui-story-copy">{sampleEvent.paragraphs(sampleGame).map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    </article></div>
    <section className="ui-choices" aria-label="剧情选项视觉样板">
      <div className="ui-choices-heading"><h3>芝麻，接下来怎么做？</h3><span><i /><i /><i /></span></div>
      {sampleEvent.choices(sampleGame).map((choice, index) => <button type="button" key={choice.id} className={`ui-choice ${selected === choice.id ? 'is-selected' : ''}`} onClick={() => setSelected(choice.id)} aria-pressed={selected === choice.id} title="视觉样板：只展示选中状态，不推进剧情">
        <span className="ui-choice-icon"><UiIcon name={index === 0 ? 'paw' : 'home'} size={18} /></span><strong>{choice.label}</strong><UiIcon name={selected === choice.id ? 'check' : 'arrow'} size={15} className="ui-choice-arrow" />
      </button>)}
    </section>
  </div>
}

function JournalPage({ section, onSection }: { section: StudyJournalSection; onSection: (section: StudyJournalSection) => void }) {
  const result = sampleEvent.choices(sampleGame)[1].result
  return <div className="ui-page ui-journal-page">
    <div className="ui-page-heading"><div><span>一步一步，都是长大的证据</span><h2>成长手记</h2></div><span className="ui-count">8 段故事</span></div>
    <div className="ui-journal-tabs"><button type="button" className={section === 'goals' ? 'is-active' : ''} aria-pressed={section === 'goals'} onClick={() => onSection('goals')}>成长目标</button><button type="button" className={section === 'history' ? 'is-active' : ''} aria-pressed={section === 'history'} onClick={() => onSection('history')}>生活记录</button></div>
    {section === 'goals' ? <section className="ui-goals ui-panel">
      <div className="ui-section-heading"><h3><UiIcon name="award" size={17} />幼年起步</h3><span>3 / 3</span></div>
      {[['按时完成免疫', '健康地认识这个世界', '2 / 2', true], ['三次幼年选择', '每次选择都有自己的想法', '3 / 3', true], ['初识性格', '主人正在认出你的小习惯', '1 / 1', true]].map(([title, description, count, complete]) => <div className={`ui-goal ${complete ? 'is-complete' : ''}`} key={String(title)}>
        <span className="ui-goal-icon"><UiIcon name={complete ? 'check' : 'sparkles'} size={16} /></span><div><strong>{title}</strong><p>{description}</p></div><small>{count}</small>
      </div>)}
    </section> : <>
    <div className="ui-journal-label"><span>最近的一段</span><i /></div>
    <article className="ui-journal-entry">
      <span className="ui-journal-age">10<small>月龄</small></span>
      <div className="ui-panel"><span>清晨出门小分队</span><h3>{sampleEvent.title(sampleGame)}</h3><strong><UiIcon name="check" size={12} />沿草边带队回家</strong><p>{typeof result === 'string' ? result : result(sampleGame)}</p></div>
    </article>
    <article className="ui-journal-entry is-earlier">
      <span className="ui-journal-age">1<small>月龄</small></span>
      <div className="ui-panel"><span>成长第一章</span><h3>世界先有了光</h3><strong><UiIcon name="check" size={12} />先回头找妈妈</strong></div>
    </article></>}
  </div>
}

function KeepsakeGrid({ onOpen, compact = false }: { onOpen: (id: string) => void; compact?: boolean }) {
  return <div className={`ui-keepsake-grid ${compact ? 'is-compact' : ''}`}>
    {sampleKeepsakes.map(id => {
      const definition = KEEPSAKES.find(item => item.id === id)!
      return <button type="button" className="ui-keepsake-card" key={id} onClick={() => onOpen(id)} aria-label={`查看回忆物：${id}`}>
        <span className="ui-keepsake-art"><KeepsakeArt id={id} /></span><small>{definition.category} · 回忆</small><strong>{id}</strong>{!compact && <span className="ui-keepsake-more">看看这件小物 <UiIcon name="arrow" size={11} /></span>}
      </button>
    })}
  </div>
}

function AchievementPair() {
  return <div className="ui-achievement-pair">
    {GROWTH_STAGES.slice(0, 2).map((stage, index) => <div key={stage.id} className={index === 1 ? 'is-locked' : ''}><AchievementBadge stage={stage} unlocked={index === 0} /><span>{stage.achievement.title}</span></div>)}
  </div>
}

function CollectionPage({ onOpen, section, onSection }: { onOpen: (dialog: StudyDialog) => void; section: StudyCollectionSection; onSection: (section: StudyCollectionSection) => void }) {
  return <div className="ui-page ui-collection-page">
    <div className="ui-page-heading"><div><span>把遇见的小美好，放在这里</span><h2>成长奇遇图鉴</h2></div><span className="ui-count">4 件珍藏</span></div>
    <div className="ui-collection-tabs">{([['stories', '奇遇'], ['personality', '性格'], ['keepsakes', '回忆盒'], ['achievements', '勋章']] as const).map(([id, label]) => <button type="button" key={id} className={section === id ? 'is-active' : ''} aria-pressed={section === id} onClick={() => onSection(id)}>{label}</button>)}</div>
    {section === 'keepsakes' && <>
      <section className="ui-collection-content ui-panel">
        <div className="ui-section-heading"><h3><UiIcon name="gift" size={17} />珍贵回忆盒</h3><span>每一件都有来处</span></div>
        <KeepsakeGrid onOpen={id => onOpen({ kind: 'keepsake', keepsakeId: id })} />
      </section>
      <section className="ui-achievements">
        <div className="ui-section-heading"><h3><UiIcon name="award" size={16} />阶段勋章</h3><span>1 枚已获得</span></div>
        <AchievementPair />
      </section>
    </>}
    {section === 'personality' && <section className="ui-collection-content ui-panel">
      <div className="ui-section-heading"><h3><UiIcon name="sparkles" size={17} />性格小像</h3><span>主人认出的小习惯</span></div>
      <button type="button" className="ui-personality-preview" onClick={() => onOpen({ kind: 'personality' })}>
        <KeepsakePersonalityArt name="芝麻" coat="blue-merle" personality="smart" />
        <span><strong>{PERSONALITY_META.smart.title}</strong><small>{PERSONALITY_META.smart.description}</small><i>看看这张小像 <UiIcon name="arrow" size={12} /></i></span>
      </button>
    </section>}
    {section === 'stories' && <section className="ui-collection-content ui-panel">
      <div className="ui-section-heading"><h3><UiIcon name="collection" size={17} />遇见过的生活</h3><span>每一页都有画面</span></div>
      <article className="ui-adventure-card"><span><UiIcon name="home" size={18} /></span><div><small>10月龄 · 清晨出门小分队</small><h3>{sampleEvent.title(sampleGame)}</h3><p>乡村生活</p></div></article>
      <article className="ui-adventure-card"><span><UiIcon name="sparkles" size={18} /></span><div><small>1月龄 · 成长第一章</small><h3>世界先有了光</h3><p>第一次看见这个家</p></div></article>
    </section>}
    {section === 'achievements' && <section className="ui-collection-content ui-panel">
      <div className="ui-section-heading"><h3><UiIcon name="award" size={17} />一路长大的勋章</h3><span>1 / 5</span></div>
      <div className="ui-badge-grid">{GROWTH_STAGES.map((stage, index) => <div key={stage.id} className={index > 0 ? 'is-locked' : ''}><AchievementBadge stage={stage} unlocked={index === 0} /><strong>{stage.achievement.title}</strong><span>{stage.label}</span></div>)}</div>
    </section>}
  </div>
}

function ProfilePage({ onOpen }: { onOpen: (dialog: StudyDialog) => void }) {
  return <div className="ui-page ui-profile-page">
    <div className="ui-page-heading"><div><span>关于这只小狗的，小小档案</span><h2>狗狗档案</h2></div><UiIcon name="profile" size={25} /></div>
    <section className="ui-profile-card ui-panel">
      <div className="ui-profile-identity">
        <div className="ui-profile-avatar"><BorderColliePortrait name="芝麻" coat="blue-merle" large /></div>
        <div><h3>芝麻</h3><button type="button" className="ui-personality-chip" onClick={() => onOpen({ kind: 'personality' })}><UiIcon name="sparkles" size={12} />智多星<UiIcon name="arrow" size={11} /></button><span>边境牧羊犬 · 10月龄</span></div>
      </div>
      <div className="ui-profile-scene">
        <svg viewBox="0 0 600 330" preserveAspectRatio="xMidYMid slice" aria-label="芝麻在乡村家中的成长名片"><HomeLandscape home="country" /><DogFigure name="芝麻" coat="blue-merle" stage="young" contextLabel="档案名片" x="215" y="78" width="170" height="225" /></svg>
        <span><UiIcon name="home" size={10} />{HOME_META.country.label}</span>
      </div>
      <div className="ui-profile-facts">
        <div><UiIcon name="home" size={15} /><span>出生在</span><strong>{HOME_META.country.short}</strong></div>
        <div><UiIcon name="coat" size={15} /><span>性别毛色</span><strong>女孩 · 蓝陨</strong></div>
        <div><UiIcon name="family" size={15} /><span>同窝排行</span><strong>同窝 5 只 · 第 1 只</strong></div>
      </div>
    </section>
    <section className="ui-profile-collection">
      <div className="ui-section-heading"><h3><UiIcon name="award" size={16} />阶段成就</h3><span>1 枚已获得</span></div>
      <AchievementPair />
    </section>
    <section className="ui-profile-keepsakes">
      <div className="ui-section-heading"><h3><UiIcon name="gift" size={16} />珍贵回忆物</h3><span>点开看看</span></div>
      <KeepsakeGrid compact onOpen={id => onOpen({ kind: 'keepsake', keepsakeId: id })} />
    </section>
  </div>
}

function SettingsPreview({ night, onNightChange }: { night: boolean; onNightChange?: () => void }) {
  const [options, setOptions] = useState({ music: true, sound: true, motion: false })
  return <>
    <p className="ui-dialog-intro">留一点声音，也留一点安静。</p>
    <div className="ui-settings-list">
      {([['music', '背景音乐', '让家里有一点声音'], ['sound', '游戏音效', '翻动一页，或收到一件小礼物'], ['motion', '减少动态效果', '让画面安静地陪你']] as const).map(([key, title, description]) => <div className="ui-setting-row" key={key}>
        <div><strong>{title}</strong><span>{description}</span></div>
        <button type="button" className={`ui-switch ${options[key] ? 'is-on' : ''}`} role="switch" aria-checked={options[key]} aria-label={title} onClick={() => setOptions(current => ({ ...current, [key]: !current[key] }))}><span /></button>
      </div>)}
      {onNightChange && <div className="ui-setting-row"><div><strong>夜间模式</strong><span>松烟色的画面，陪小狗慢慢入睡</span></div><button type="button" className={`ui-switch ${night ? 'is-on' : ''}`} role="switch" aria-checked={night} aria-label="夜间模式" onClick={onNightChange}><span /></button></div>}
    </div>
    <p className="ui-preview-note">只预览控件，不会改变真实游戏设置。</p>
  </>
}

function StudyDialogContent({ dialog, night = false, onNightChange }: { dialog: NonNullable<StudyDialog>; night?: boolean; onNightChange?: () => void }) {
  if (dialog.kind === 'settings') return <>
    <div className="ui-dialog-heading"><span className="ui-dialog-icon"><UiIcon name="settings" size={22} /></span><span>按自己的节奏玩</span><h2>游戏设置</h2></div><SettingsPreview night={night} onNightChange={onNightChange} />
  </>
  if (dialog.kind === 'personality') return <>
    <div className="ui-dialog-personality-art"><KeepsakePersonalityArt name="芝麻" coat="blue-merle" personality="smart" /></div>
    <div className="ui-dialog-heading"><span>主人发现了你的一个小习惯</span><h2>{PERSONALITY_META.smart.title}</h2></div>
    <p className="ui-dialog-description">{PERSONALITY_META.smart.description}</p>
  </>
  const id = dialog.keepsakeId ?? '第一只小黄鸭'
  const definition = KEEPSAKES.find(item => item.id === id)!
  return <>
    <div className="ui-dialog-keepsake-art"><KeepsakeArt id={id} /></div>
    <div className="ui-dialog-heading"><span>回忆盒 · {definition.category}</span><h2>{id}</h2></div>
    <p className="ui-dialog-description">{definition.description}</p>
  </>
}

function FrameDialog({ dialog, onClose, night = false, onNightChange }: { dialog: NonNullable<StudyDialog>; onClose: () => void; night?: boolean; onNightChange?: () => void }) {
  return <div className="ui-dialog-layer" onClick={onClose}>
    <section className={`ui-dialog ui-dialog-${dialog.kind}`} role="dialog" aria-label={dialog.kind === 'settings' ? '游戏设置样板' : dialog.kind === 'personality' ? '性格小像样板' : '回忆物详情样板'} onClick={event => event.stopPropagation()}>
      <button type="button" className="ui-dialog-close" onClick={onClose} aria-label="关闭预览弹窗"><UiIcon name="close" size={16} /></button>
      <StudyDialogContent dialog={dialog} night={night} onNightChange={onNightChange} />
      <button type="button" className="ui-dialog-confirm" onClick={onClose}><UiIcon name="check" size={14} />{dialog.kind === 'settings' ? '完成' : dialog.kind === 'personality' ? '记住这个小习惯' : '收好这段回忆'}</button>
    </section>
  </div>
}

export function UiSystemFrame({ theme, page, dialog, journalSection, collectionSection, night, onPage, onDialog, onJournalSection, onCollectionSection, onNightChange, onFocus }: {
  theme: typeof UI_SYSTEM_THEMES[number]
  page: StudyPage
  dialog: StudyDialog
  journalSection: StudyJournalSection
  collectionSection: StudyCollectionSection
  night: boolean
  onPage: (page: StudyPage) => void
  onDialog: (dialog: StudyDialog) => void
  onJournalSection: (section: StudyJournalSection) => void
  onCollectionSection: (section: StudyCollectionSection) => void
  onNightChange: (night: boolean) => void
  onFocus: () => void
}) {
  const isNight = theme.id === 'pocket' && night
  const palette = isNight ? ['#252c28', '#afc0a7', '#cfb388'] : theme.colors
  return <article className={`system-device ui-theme-${theme.id}`} data-theme={theme.id} data-mode={isNight ? 'night' : 'day'}>
    <header className="device-caption"><div><span>{theme.index} / UI SYSTEM</span><h2>{theme.title}</h2></div><button type="button" onClick={onFocus}>单独细看 <UiIcon name="arrow" size={12} /></button></header>
    <p className="device-subtitle">{theme.subtitle}</p>
    <div className="system-screen">
      <FrameHeader page={page} night={isNight} onNightChange={theme.id === 'pocket' ? () => onNightChange(!night) : undefined} />
      <main className="ui-screen-main">
        {page === 'story' && <StoryPage />}
        {page === 'journal' && <JournalPage section={journalSection} onSection={onJournalSection} />}
        {page === 'collection' && <CollectionPage onOpen={onDialog} section={collectionSection} onSection={onCollectionSection} />}
        {page === 'profile' && <ProfilePage onOpen={onDialog} />}
      </main>
      <BottomNav page={page} onPage={onPage} onSettings={() => onDialog({ kind: 'settings' })} />
      {dialog && <FrameDialog dialog={dialog} night={isNight} onNightChange={theme.id === 'pocket' ? () => onNightChange(!night) : undefined} onClose={() => onDialog(null)} />}
    </div>
    <footer className="device-principle"><span>{theme.badge}</span><p>{theme.principle}</p><div>{palette.map(color => <i key={color} style={{ background: color }} />)}</div></footer>
  </article>
}

function initialTheme(): UiThemeId {
  if (typeof window === 'undefined') return 'pocket'
  const value = new URLSearchParams(window.location.search).get('style')
  return UI_SYSTEM_THEMES.some(theme => theme.id === value) ? value as UiThemeId : 'pocket'
}

function initialPage(): StudyPage {
  if (typeof window === 'undefined') return 'story'
  const value = new URLSearchParams(window.location.search).get('page')
  return STUDY_PAGES.includes(value as StudyPage) ? value as StudyPage : 'story'
}

export default function UiSystemGallery() {
  const [page, setPage] = useState<StudyPage>(initialPage)
  const [journalSection, setJournalSection] = useState<StudyJournalSection>('goals')
  const [collectionSection, setCollectionSection] = useState<StudyCollectionSection>('keepsakes')
  const [selectedTheme, setSelectedTheme] = useState<UiThemeId>(initialTheme)
  const [solo, setSolo] = useState(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('view') !== 'all')
  const [night, setNight] = useState(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('mode') === 'night')
  const [dialog, setDialog] = useState<StudyDialog>(null)
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setDialog(null) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  useEffect(() => {
    const query = new URLSearchParams()
    if (solo) { query.set('style', selectedTheme); query.set('view', 'solo') }
    if (night) query.set('mode', 'night')
    query.set('page', page)
    window.history.replaceState(null, '', `${window.location.pathname}?${query}`)
  }, [page, selectedTheme, solo, night])
  return <main className="study-main">
    <a className="study-back" href="../game-assets/index.html">← 返回原图素材库</a>
    <header className="study-hero"><span className="study-eyebrow">PIXEL COMPANIONS · UI DIRECTIONS</span><h1>让小狗的世界，<br />从里到外都属于它。</h1><p>角色、场景、按钮、图鉴和弹窗，不再各说各话。三套完整的像素界面系统，用同一段生活、同一只芝麻，看看哪一种最像我们的游戏。</p><div className="study-notice"><UiIcon name="paw" size={18} /><span><strong>B 已接入真实游戏，日夜模式与外观保存已实装。</strong>本页保留为独立设计评审稿，使用已有剧情和真实插画组件，不读取或修改存档。选项只展示选中状态，不推进故事。</span></div></header>
    <section className="study-toolbar" aria-label="界面样板比较控制">
      <div className="study-style-buttons"><button type="button" className={!solo ? 'is-active' : ''} aria-pressed={!solo} onClick={() => setSolo(false)}>三款并排</button>{UI_SYSTEM_THEMES.map(theme => <button type="button" key={theme.id} className={solo && selectedTheme === theme.id ? 'is-active' : ''} aria-pressed={solo && selectedTheme === theme.id} onClick={() => { setSelectedTheme(theme.id); setSolo(true) }}>{theme.index} · {theme.title}</button>)}</div>
      <div className="study-appearance-buttons"><span>B · 柔雾配色</span><button type="button" className={!night ? 'is-active' : ''} aria-pressed={!night} onClick={() => setNight(false)}><UiIcon name="mood" size={14} />日间</button><button type="button" className={night ? 'is-active' : ''} aria-pressed={night} onClick={() => setNight(true)}><UiIcon name="moon" size={14} />夜间</button><small>只改变 B 预览，不改真实设置</small></div>
      <div className="study-page-buttons"><span>一起看看</span>{STUDY_PAGES.map(item => <button type="button" key={item} className={page === item ? 'is-active' : ''} aria-pressed={page === item} onClick={() => { setPage(item); setDialog(null) }}>{pageNames[item]}</button>)}<button type="button" className={dialog?.kind === 'keepsake' ? 'is-active' : ''} aria-pressed={dialog?.kind === 'keepsake'} onClick={() => setDialog(dialog ? null : { kind: 'keepsake' })}>回忆物弹窗</button></div>
    </section>
    <div className="study-current-page"><span>{solo ? `${UI_SYSTEM_THEMES.find(theme => theme.id === selectedTheme)?.index} · ${UI_SYSTEM_THEMES.find(theme => theme.id === selectedTheme)?.title}` : '同一只芝麻 · 同一套内容'}</span><strong>{pageNames[page]}<small>三台预览同步切换，也可以直接点底部导航</small></strong></div>
    <section id="preview" className={`study-devices ${solo ? 'is-solo' : ''}`} aria-label="三套完整界面系统">
      {UI_SYSTEM_THEMES.filter(theme => !solo || theme.id === selectedTheme).map(theme => <UiSystemFrame key={theme.id} theme={theme} page={page} dialog={dialog} journalSection={journalSection} collectionSection={collectionSection} onPage={next => { setPage(next); setDialog(null) }} onDialog={setDialog} onJournalSection={setJournalSection} onCollectionSection={setCollectionSection} night={night} onNightChange={setNight} onFocus={() => { setSelectedTheme(theme.id); setSolo(true) }} />)}
    </section>
    <section className="study-system-notes">
      <div className="study-notes-heading"><span>ONE FAMILY, THREE TEMPERAMENTS</span><h2>统一的是识别度，不同的是性格。</h2><p>不是把中文换成难读的像素字，也不是给所有元素套上厚重边框。用原生像素图标、明确的按压反馈和一致的间距，让插画与系统真正成为一体。</p></div>
      <div className="study-icon-library"><span>同一套 16 × 16 原生像素 UI 图标</span><div>{UI_ICON_NAMES.map(name => <span key={name} title={name}><UiIcon name={name} size={22} /></span>)}</div><small>生活、成长、图鉴、档案、设置、状态、回忆与勋章，使用同一套像素网格。</small></div>
      <div className="study-direction-grid">{UI_SYSTEM_THEMES.map(theme => <article key={theme.id}><span>{theme.index}</span><div><h3>{theme.title}<small>{theme.badge}</small></h3><p>{theme.principle}</p></div></article>)}</div>
      <div className="study-scope"><strong>B 方向已确认并接入真实游戏。</strong><p>真实游戏已覆盖命名、两幕开场、故事与结果、成长册、图鉴、档案、互动、成年结局、纪念卡、弹窗和设置，并提供真实日夜切换与独立外观偏好保存。本页继续用于设计对照，不代表玩家存档或发布状态。</p></div>
    </section>
    <footer className="study-footer">小狗在人间 · 像素界面系统提案<br />真实组件与独立示例资料 · 无真实存档读写 · 未提交或部署</footer>
  </main>
}
