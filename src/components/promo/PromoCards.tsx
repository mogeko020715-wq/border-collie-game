import DogFigure from '../game/DogFigure'
import type { AvatarFrameId } from '../../game/dog-avatar-frames'
import type { ReactNode } from 'react'
import AvatarFrameArt from '../game/AvatarFrameArt'
import PersonalitySymbol from '../game/PersonalitySymbol'
import CompanionPlayLandscape from '../game/CompanionPlayLandscape'
import { CompanionPortrait } from '../game/OpeningCompanions'
import { GROWTH_STAGES } from '../../game/dog-growth'
import type { HomeKey } from '../../game/dog-story'

const INK = '#344238'
const MUTED = '#7d7b6c'
const GREEN = '#596f55'
const PAPER = '#f8f2e5'
const ACCENT = '#b67b5d'

function Paw({ x, y, color = GREEN }: { x: number; y: number; color?: string }) {
  return <g transform={`translate(${x} ${y})`} fill={color}><ellipse cx="0" cy="7" rx="7" ry="6" /><circle cx="-8" cy="-2" r="3" /><circle cx="-2" cy="-7" r="3" /><circle cx="5" cy="-7" r="3" /><circle cx="10" cy="-1" r="3" /></g>
}

function Bone({ x, y, color = '#789eaa', scale = 1 }: { x: number; y: number; color?: string; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}><path d="M-38-12C-57-32-76-8-59 7-76 22-57 46-38 29H38C57 46 76 22 59 7 76-8 57-32 38-12Z" fill={color} /><path d="M-24 0h48M-18 11h36" stroke="#f4f0df" strokeWidth="4" strokeLinecap="round" opacity=".65" /><path d="M-5 22h10m-3 4h4" stroke="#f4f0df" strokeWidth="3" strokeLinecap="round" /></g>
}

function CardBase({ id, eyebrow, children }: { id: string; eyebrow: string; children: ReactNode }) {
  return <>
    <defs><pattern id={`${id}-dots`} width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="#6f624b" opacity=".07" /></pattern></defs>
    <rect width="900" height="1200" fill={PAPER} />
    <rect width="900" height="1200" fill={`url(#${id}-dots)`} />
    <Paw x={65} y={66} />
    <text x="91" y="75" fill={GREEN} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="19" fontWeight="600" letterSpacing="3">小狗在人间</text>
    <text x="834" y="75" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="14" textAnchor="end" letterSpacing="2">{eyebrow}</text>
    <path d="M60 100h780" stroke="#d8cfbb" strokeWidth="1" />
    {children}
  </>
}

function FeatureLine({ y, title, detail, index }: { y: number; title: string; detail: string; index: number }) {
  return <g transform={`translate(64 ${y})`}>
    <circle cx="23" cy="22" r="22" fill="#e4e9da" />
    <text x="23" y="29" fill={GREEN} fontFamily="Georgia,serif" fontSize="20" textAnchor="middle">0{index}</text>
    <text x="62" y="20" fill={INK} fontFamily="'Songti SC','STSong',serif" fontSize="26" fontWeight="600">{title}</text>
    <text x="62" y="47" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="17">{detail}</text>
  </g>
}

export function PromoCoverCard() {
  const mentor = { id: 'promo-mentor', name: '豆豆', breed: '比格', species: 'dog' as const, note: '' }
  return <svg viewBox="0 0 900 1200" role="img" aria-label="小狗在人间新版本主封面：小狗和前辈一起拔河">
    <CardBase id="promo-cover" eyebrow="NEW · 本次更新">
      <text x="60" y="184" fill={INK} fontFamily="'Songti SC','STSong',serif" fontSize="70" fontWeight="700" letterSpacing="6">小狗在人间</text>
      <text x="64" y="236" fill={GREEN} fontFamily="'Songti SC','STSong',serif" fontSize="29" letterSpacing="2">把每一次相处，都收进成长里</text>
      <defs><clipPath id="cover-scene-clip"><rect x="60" y="292" width="780" height="472" rx="28" /></clipPath></defs>
      <g clipPath="url(#cover-scene-clip)">
        <svg x="60" y="292" width="780" height="472" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice"><CompanionPlayLandscape home="city" /></svg>
        <rect x="60" y="292" width="780" height="472" fill="#fff8e9" opacity=".08" />
        <DogFigure name="芝麻" coat="blue-merle" pose="tug" playDirection="right" x="134" y="364" width="306" height="306" />
        <svg x="492" y="402" width="224" height="224" viewBox="0 0 160 160"><CompanionPortrait companion={mentor} /></svg>
        <Bone x={456} y={510} scale={1.15} />
        <Paw x={720} y={340} color="#9d8d72" />
        <Paw x={756} y={374} color="#9d8d72" />
      </g>
      <rect x="86" y="678" width="368" height="60" rx="30" fill="#fffaf0" opacity=".94" />
      <text x="110" y="717" fill={GREEN} fontFamily="'Songti SC','STSong',serif" fontSize="23">和前辈，一起拉扯，也学会轮流</text>
      <text x="64" y="830" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="17" letterSpacing="2">这次，多了哪些可爱？</text>
      <FeatureLine y={872} index={1} title="三种家乡玩耍场景" detail="城市客厅、乡村院子、草原牧场" />
      <FeatureLine y={964} index={2} title="和前辈真实拔河" detail="拉一下、松一点，也可以随时停下" />
      <FeatureLine y={1056} index={3} title="性格、勋章与珍贵回忆" detail="每一世的选择，都有自己的模样" />
      <text x="64" y="1160" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="15" letterSpacing="1.5">边牧成长互动游戏 · 出生到六岁</text>
    </CardBase>
  </svg>
}

function SceneRow({ home, y, title, subtitle, clipId }: { home: HomeKey; y: number; title: string; subtitle: string; clipId: string }) {
  return <g>
    <defs><clipPath id={clipId}><rect x="60" y={y} width="500" height="210" rx="20" /></clipPath></defs>
    <g clipPath={`url(#${clipId})`}><svg x="60" y={y} width="500" height="210" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice"><CompanionPlayLandscape home={home} /></svg></g>
    <rect x="60" y={y} width="500" height="210" rx="20" fill="none" stroke="#d6cbb6" />
    <text x="596" y={y + 82} fill={INK} fontFamily="'Songti SC','STSong',serif" fontSize="32" fontWeight="600">{title}</text>
    <text x="596" y={y + 122} fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="18">{subtitle}</text>
    <Paw x={603} y={y + 166} color="#9a8d72" />
  </g>
}

export function PromoScenesCard() {
  return <svg viewBox="0 0 900 1200" role="img" aria-label="三种家乡玩耍场景与拔河互动">
    <CardBase id="promo-scenes" eyebrow="SCENES · 一起玩耍">
      <text x="60" y="177" fill={INK} fontFamily="'Songti SC','STSong',serif" fontSize="51" fontWeight="700">一起玩，才有家的感觉</text>
      <text x="64" y="222" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="21">三种家乡，三种一起玩耍的背景</text>
      <SceneRow home="city" y={270} title="城市客厅" subtitle="窗边的阳光，也属于你们" clipId="scene-city" />
      <SceneRow home="country" y={500} title="乡村院子" subtitle="熟悉的小路，慢慢陪你走" clipId="scene-country" />
      <SceneRow home="grassland" y={730} title="草原牧场" subtitle="风很大，也能一起停下" clipId="scene-grassland" />
      <text x="64" y="1015" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="17" letterSpacing="1.5">和前辈拔河时，你可以——</text>
      <g fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="19" textAnchor="middle">
        <rect x="60" y="1044" width="224" height="58" rx="29" fill="#e2e8d8" /><text x="172" y="1081" fill={GREEN}>拉一下</text>
        <rect x="338" y="1044" width="224" height="58" rx="29" fill="#e9dfca" /><text x="450" y="1081" fill="#876b3e">松一点</text>
        <rect x="616" y="1044" width="224" height="58" rx="29" fill="#eee1d8" /><text x="728" y="1081" fill={ACCENT}>就到这里</text>
      </g>
      <text x="64" y="1160" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="15">真实伙伴、真实选择，还有第一次共同纪念</text>
    </CardBase>
  </svg>
}

function Duck({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}><ellipse cx="0" cy="15" rx="46" ry="29" fill="#e7be4d" /><circle cx="23" cy="-16" r="26" fill="#e7be4d" /><path d="m41-19 24 9-24 8Z" fill="#c88643" /><circle cx="28" cy="-23" r="3" fill="#344238" /><path d="M-18 8q15-15 30 0-15 17-30 0Z" fill="#f5d773" /><path d="M-45 45q45 12 90 0" stroke="#a9bbb4" strokeWidth="4" strokeLinecap="round" fill="none" /></g>
}

function Tooth({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}><path d="M-35-35Q0-62 35-35 51-2 25 44L12 63Q0 73-12 63L-25 44Q-51-2-35-35Z" fill="#fff9e9" stroke="#b7a990" strokeWidth="5" /><path d="M-14 3q14 10 28 0" stroke="#d8cbb4" strokeWidth="5" strokeLinecap="round" fill="none" /><path d="M36-34v22m-11-11h22M-46 18v18m-9-9h18" stroke="#c49b4e" strokeWidth="5" strokeLinecap="round" /></g>
}

export function PromoGrowthCard() {
  return <svg viewBox="0 0 900 1200" role="img" aria-label="性格小像、年龄成就头像框与珍贵回忆物">
    <CardBase id="promo-growth" eyebrow="GROWTH · 独一无二">
      <text x="60" y="177" fill={INK} fontFamily="'Songti SC','STSong',serif" fontSize="48" fontWeight="700">你变成什么样的小狗了？</text>
      <text x="64" y="222" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="20">性格有模样，成长也有纪念</text>
      <rect x="60" y="264" width="380" height="474" rx="28" fill="#e9dfc3" />
      <circle cx="250" cy="470" r="140" fill="#f7f0dc" opacity=".68" />
      <DogFigure name="芝麻" coat="black-white" x="95" y="310" width="310" height="310" />
      <svg x="336" y="288" width="46" height="46" viewBox="0 0 32 32"><PersonalitySymbol personality="foodie" size={46} /></svg>
      <rect x="92" y="653" width="316" height="58" rx="29" fill="#fff9eb" opacity=".9" />
      <text x="250" y="691" fill="#9b7535" fontFamily="'Songti SC','STSong',serif" fontSize="25" textAnchor="middle">快乐小吃货 · 性格手帖</text>
      <text x="486" y="272" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="16" letterSpacing="1">年龄成就头像框</text>
      {GROWTH_STAGES.map((stage, index) => <g key={stage.id}>
        <DogFigure name="芝麻" coat="black-white" x="482" y={298 + index * 87} width="72" height="72" />
        <svg x="477" y={293 + index * 87} width="82" height="82" viewBox="0 0 120 120"><AvatarFrameArt frameId={stage.achievement.id as AvatarFrameId} /></svg>
        <text x="586" y={342 + index * 87} fill={INK} fontFamily="'Songti SC','STSong',serif" fontSize="21">{stage.achievement.title}</text>
        <text x="586" y={365 + index * 87} fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="13">{stage.label}</text>
      </g>)}
      <path d="M60 786h780" stroke="#d8cfbb" />
      <text x="64" y="840" fill={INK} fontFamily="'Songti SC','STSong',serif" fontSize="31" fontWeight="600">珍贵回忆，也有了自己的图鉴</text>
      <text x="64" y="875" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="17">点开每一件小东西，看看它从哪里来</text>
      <rect x="86" y="914" width="194" height="154" rx="24" fill="#eee5cf" /><Tooth x={183} y={988} />
      <rect x="353" y="914" width="194" height="154" rx="24" fill="#eee5cf" /><Duck x={450} y={987} />
      <rect x="620" y="914" width="194" height="154" rx="24" fill="#eee5cf" /><Bone x={717} y={988} scale={1.1} />
      <text x="64" y="1138" fill={MUTED} fontFamily="'PingFang SC','Microsoft YaHei',sans-serif" fontSize="15">性格手帖 · 年龄勋章 · 可更换头像框 · 回忆物图鉴</text>
    </CardBase>
  </svg>
}
