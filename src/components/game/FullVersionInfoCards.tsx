import type { ReactNode } from 'react'
import DogFigure from './DogFigure'
import PersonalitySymbol from './PersonalitySymbol'
import { HomeLandscape } from './KeepsakeIllustration'
import type { PersonalityKey } from '../../game/dog-story'

const INK = '#30372f'
const MUTED = '#73766a'
const GREEN = '#566f56'
const RED = '#a45242'
const PAPER = '#f8f4e9'

function CardShell({ title, subtitle, height, children }: { title: string; subtitle: string; height: number; children: ReactNode }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 900 ${height}`} role="img" aria-label={title}>
      <rect width="900" height={height} fill="#e9e4d8" />
      <rect x="34" y="34" width="832" height={height - 68} rx="18" fill={PAPER} stroke="#dcd5c3" strokeWidth="2" />
      <text x="72" y="78" fill={GREEN} fontSize="17" letterSpacing="3">小狗在人间 · 完整版内容图鉴</text>
      <text x="72" y="139" fill={INK} fontFamily="Songti SC, STSong, serif" fontSize="42" fontWeight="700">{title}</text>
      <text x="72" y="179" fill={MUTED} fontSize="19">{subtitle}</text>
      {children}
    </svg>
  )
}

function Metric({ x, value, label, detail }: { x: number; value: string; label: string; detail: string }) {
  return (
    <g>
      <rect x={x} y="450" width="238" height="184" rx="14" fill="#eef0e4" />
      <text x={x + 22} y="512" fill={GREEN} fontFamily="Georgia, serif" fontSize="42">{value}</text>
      <text x={x + 22} y="550" fill={INK} fontSize="19" fontWeight="600">{label}</text>
      <text x={x + 22} y="583" fill={MUTED} fontSize="15">{detail}</text>
    </g>
  )
}

export function FullVersionOverviewCard() {
  return (
    <CardShell title="继续陪你，走到六岁" subtitle="从出生到六岁，不只是延长结局。" height={1200}>
      <svg x="510" y="72" width="325" height="310" viewBox="0 0 600 420"><HomeLandscape home="city" /></svg>
      <DogFigure name="芝麻" coat="blue-merle" contextLabel="完整版封面插画" x={580} y={125} width={250} height={250} />
      <g transform="translate(74 232)">
        <rect width="310" height="102" rx="12" fill="#e4eadc" />
        <text x="20" y="37" fill={GREEN} fontSize="17">当前上传版 red_app/l4jG…</text>
        <text x="20" y="72" fill={INK} fontSize="20">两岁后，生活还在继续。</text>
      </g>
      <Metric x={72} value="6 岁" label="完整年龄范围" detail="Demo 为出生至 2 岁" />
      <Metric x={331} value="12 段" label="两岁后固定主线" detail="日常、责任、伙伴与纪念" />
      <Metric x={590} value="32 个" label="两岁内额外定义" detail="剧情池扩充，非每局全遇到" />
      <text x="72" y="704" fill={INK} fontFamily="Songti SC, STSong, serif" fontSize="27" fontWeight="700">更多生活，不只是更多文字</text>
      <g fill={MUTED} fontSize="18">
        <text x="82" y="757">• 71 个随机事件定义，每局抽 6 个，另有更多固定主线</text>
        <text x="82" y="804">• 段数随家庭条件与连续剧情变化，不再固定 20 段</text>
        <text x="82" y="851">• 幼年踩水、咬吹风机等选择，会改变成年后的反应</text>
        <text x="82" y="898">• 城市、乡村、草原拥有不同任务正文与结果</text>
      </g>
      <rect x="72" y="960" width="756" height="132" rx="14" fill="#f1e8d7" />
      <text x="96" y="1003" fill={RED} fontSize="18" fontWeight="600">Demo：两岁精选体验</text>
      <text x="96" y="1038" fill={MUTED} fontSize="17">固定 20 段 · 40 张精选随机卡抽 9 张</text>
      <text x="96" y="1070" fill={MUTED} fontSize="15">完整版在两岁内也扩充了剧情池与跨年龄呼应。</text>
      <text x="450" y="1150" fill={MUTED} fontSize="14" textAnchor="middle">内容以当前上传的完整版文件为准</text>
    </CardShell>
  )
}

const JOURNEY = [
  ['2 岁 2 个月', '两岁后的日常', '一天的节奏'],
  ['2 岁半', '独立生活课', '玩具与休息'],
  ['3 岁', '地区责任', '三地不同任务'],
  ['3 岁 4 个月', '熟练工作', '独立或配合'],
  ['3 岁 8 个月', '生活里的搭把手', '捡起或提醒'],
  ['4 岁', '天气值班', '下雨前的准备'],
  ['4 岁 4 个月', '家庭变化', '重新熟悉家'],
  ['4 岁 8 个月', '旧友重逢', '熟悉的伙伴'],
  ['5 岁', '共同生活与旧物', '旧盒子与新玩具'],
  ['5 岁 4 个月', '引导年轻伙伴', '做给它看或等一等'],
  ['5 岁 8 个月', '长期生活默契', '一个眼神就懂'],
  ['6 岁', '六岁纪念', '照片与新的散步'],
]

export function FullVersionJourneyCard() {
  return (
    <CardShell title="两岁后，还有很长的路" subtitle="12 段固定成年主线，把熟悉的日子一步步过成成长。" height={1400}>
      <DogFigure name="芝麻" coat="golden" contextLabel="成年边牧插画" x={710} y={65} width={125} height={125} />
      {JOURNEY.map(([age, title, detail], index) => {
        const column = index % 2
        const row = Math.floor(index / 2)
        const x = 72 + column * 390
        const y = 246 + row * 157
        return (
          <g key={age}>
            <rect x={x} y={y} width="366" height="135" rx="14" fill={index % 3 === 0 ? '#e5ebdf' : index % 3 === 1 ? '#f1e8d7' : '#e7e5dc'} />
            <text x={x + 18} y={y + 31} fill={RED} fontSize="15">{age}</text>
            <text x={x + 18} y={y + 68} fill={INK} fontFamily="Songti SC, STSong, serif" fontSize="22" fontWeight="700">{title}</text>
            <text x={x + 18} y={y + 103} fill={MUTED} fontSize="16">{detail}</text>
          </g>
        )
      })}
      <text x="450" y="1215" fill={GREEN} fontSize="17" textAnchor="middle">地区责任会根据城市、乡村、草原改变正文和结果</text>
      <text x="450" y="1250" fill={MUTED} fontSize="15" textAnchor="middle">不是只替换标题，也不是把两岁直接跳到六岁。</text>
      <path d="M180 1300h540" stroke="#d7cdb8" strokeWidth="2" />
      <text x="450" y="1340" fill={MUTED} fontSize="14" textAnchor="middle">当前上传版 red_app/l4jG… · 完整版内容图鉴</text>
    </CardShell>
  )
}

const EARLY_GROUPS: { title: string; lines: string[]; personality: PersonalityKey }[] = [
  { title: '家庭生活', lines: ['新窝第一晚、前辈第一课', '摸摸计数器、猫占狗窝、相互模仿'], personality: 'attached' },
  { title: '主人也在学习', lines: ['主人说错口令', '深夜陪伴、成年陪饭'], personality: 'smart' },
  { title: '地区探索', lines: ['城市镜子与门铃、乡村拖拉机', '草原旱獭、剪羊毛与产羔季'], personality: 'brave' },
  { title: '成长小波折', lines: ['晕车、藏肉干、雨伞与鞭炮', '护肘检查与护肘衣'], personality: 'careful' },
  { title: '连续事件', lines: ['追光后出现漏食球', '护肘检查后接护肘衣'], personality: 'playful' },
  { title: '跨年龄呼应', lines: ['幼年踩水与成年绕水坑形成呼应', '幼年与成年洗澡都保留着对吹风机的反应'], personality: 'happy' },
]

export function FullVersionEarlyStoriesCard() {
  return (
    <CardShell title="两岁以内，也有新的相遇" subtitle="额外 32 个事件定义，让同一两岁也有不同经历。" height={1200}>
      {EARLY_GROUPS.map((group, index) => {
        const column = index % 2
        const row = Math.floor(index / 2)
        const x = 72 + column * 390
        const y = 234 + row * 210
        return (
          <g key={group.title}>
            <rect x={x} y={y} width="366" height="186" rx="14" fill={index % 2 === 0 ? '#e8ede1' : '#f1e8dc'} />
            <g transform={`translate(${x + 18} ${y + 18})`}><PersonalitySymbol personality={group.personality} size={28} /></g>
            <text x={x + 58} y={y + 42} fill={GREEN} fontFamily="Songti SC, STSong, serif" fontSize="22" fontWeight="700">{group.title}</text>
            <text x={x + 20} y={y + 91} fill={MUTED} fontSize="16">{group.lines[0]}</text>
            <text x={x + 20} y={y + 126} fill={MUTED} fontSize="16">{group.lines[1]}</text>
          </g>
        )
      })}
      <rect x="72" y="888" width="756" height="83" rx="13" fill="#e4eadc" />
      <text x="450" y="925" fill={GREEN} fontSize="18" textAnchor="middle">剧情池扩充，不代表每局都会遇到全部 32 个</text>
      <text x="450" y="953" fill={MUTED} fontSize="15" textAnchor="middle">每局仍有自己的抽选、家庭条件与连续故事</text>
      <rect x="72" y="997" width="756" height="117" rx="13" fill="#eee7d6" stroke="#d9c69d" strokeDasharray="5 5" />
      <text x="94" y="1036" fill={MUTED} fontSize="16">本地开发中 · 固定伙伴分别 → 重逢 → 形成默契</text>
      <text x="94" y="1072" fill={RED} fontSize="15">尚未包含在当前上传包，预览暂时玩不到</text>
      <text x="450" y="1160" fill={MUTED} fontSize="14" textAnchor="middle">完整版内容图鉴 · 当前上传版 red_app/l4jG…</text>
    </CardShell>
  )
}
