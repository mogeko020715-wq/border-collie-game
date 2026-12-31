import { COAT_META } from '../src/game/dog-story'
import type { CoatKey } from '../src/game/dog-story'

export type AvatarStyleId = 'reference' | 'pixel' | 'paper' | 'watercolor' | 'clay'

export const COAT_ORDER: CoatKey[] = ['black-white', 'red-white', 'blue-merle', 'golden']

export const STYLE_INFO = [
  { id: 'reference' as const, index: '00', title: '现有手绘', subtitle: '我们熟悉的那只小狗', description: '保留现在的圆角线条、白色面纹和柔和纸色，作为所有新方案的辨识基准。', bestFor: '现有界面与头像识别', boundary: '对照基准，不是新方案', format: 'svg', badge: '当前基准' },
  { id: 'pixel' as const, index: '01', title: '像素伙伴', subtitle: '每一格，都是小狗的小表情', description: '48×48 原生像素，保留尖耳、白色面纹和舌尖。只整数倍放大，不把小头像糊成普通圆角插画。', bestFor: '互动按钮、小头像、小型场景', boundary: '不让正文与整套 UI 都像素化', format: 'png', badge: '新提案' },
  { id: 'paper' as const, index: '02', title: '剪纸手帖', subtitle: '把这一张脸，贴进回忆里', description: '几何纸形、清楚的前后层次与轻微错位，让小狗像被认真剪下、贴进手账的一页。', bestFor: '回忆盒、图鉴、剧情小卡', boundary: '先验证头像，不直接替换全部场景', format: 'svg', badge: '新提案' },
  { id: 'watercolor' as const, index: '03', title: '淡彩绘本', subtitle: '安安静静，陪你翻过一页', description: '低饱和叠色、柔和轮廓和轻快的白色面纹，强调陪伴感，而不是增加细节和装饰。', bestFor: '开场、结局、纪念卡', boundary: '矢量淡彩提案，不是真实水彩纹理', format: 'svg', badge: '新提案' },
  { id: 'clay' as const, index: '04', title: '陶土小像', subtitle: '一只可以放在掌心的小狗', description: '圆润体积、柔和高光和一点收藏玩具的感觉，让头像更像被捏出来的小纪念物。', bestFor: '勋章、收藏页、纪念图', boundary: 'SVG 光影示意，不是 3D 模型', format: 'svg', badge: '新提案' },
]

function shade(hex: string, amount: number) {
  const channels = hex.slice(1).match(/.{2}/g)!.map(value => parseInt(value, 16))
  return `#${channels.map(value => Math.round(value * (1 - amount)).toString(16).padStart(2, '0')).join('')}`
}

export function avatarPalette(style: Exclude<AvatarStyleId, 'reference' | 'pixel'>, coat: CoatKey) {
  const colors = COAT_META[coat]
  return {
    coat: colors.dark,
    coatLight: colors.accent,
    coatShade: shade(colors.dark, .24),
    cream: colors.light,
    ear: colors.accent,
    ink: '#30352f',
    paper: style === 'paper' ? '#efe0c7' : style === 'watercolor' ? '#e4eade' : '#e7ded3',
    wash: style === 'paper' ? '#d7d6b5' : style === 'watercolor' ? '#bfcfca' : '#d2c2ad',
    blush: '#dca39a',
    shadow: '#c6b69e',
  }
}

export function vectorAvatarSvg(style: Exclude<AvatarStyleId, 'reference' | 'pixel'>, coat: CoatKey) {
  const label = `${COAT_META[coat].label}边牧${STYLE_INFO.find(item => item.id === style)?.title}头像`
  const merle = coat === 'blue-merle'
  const golden = coat === 'golden'
  if (style === 'paper') return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320" role="img" aria-label="${label}">
  <circle cx="160" cy="160" r="151" class="c-paper"/>
  <path d="M219 70l31 12-7 31-31-12Z" class="c-wash"/>
  <path d="M70 103 65 37l61 43q34-18 68 0l61-43-5 70q17 41 3 85-17 52-93 66-76-14-93-66-14-44 3-89Z" class="c-shadow" transform="translate(4 5)"/>
  <path d="m70 103-5-66 61 43q34-18 68 0l61-43-5 70q17 41 3 85-17 52-93 66-76-14-93-66-14-44 3-89Z" class="c-coat"/>
  <path d="m82 56 29 28-24 14Zm156 0-29 28 24 14Z" class="c-ear"/>
  ${merle ? '<path d="m78 102 46-30-10 52-33 25Z" class="c-coatLight"/>' : ''}
  ${golden ? '<path d="m81 99 38-26-8 40-29 25Z" class="c-coatLight"/>' : ''}
  <path d="m145 77 16-4 16 4-7 46 14 38-24 37-24-37 14-38Z" class="c-cream"/>
  <path d="m81 174 52 18-7 48-38-14-17-33Zm158 0-52 18 7 48 38-14 17-33Z" class="c-cream"/>
  <ellipse cx="160" cy="205" rx="46" ry="35" class="c-cream"/>
  <path d="m103 142 15-4m84 0 15 4" fill="none" stroke="var(--coatShade)" stroke-width="5" stroke-linecap="round"/>
  <path d="m107 148 16-3 4 17-16 4Zm90-3 16 3-4 17-16-4Z" class="c-cream"/>
  <circle cx="117" cy="157" r="4" class="c-ink"/>
  <circle cx="203" cy="157" r="4" class="c-ink"/>
  <path d="m145 190 15-5 15 5-4 13-11 7-11-7Z" class="c-ink"/>
  <path d="M160 207v8m0 0-10 7m10-7 10 7" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
  <path d="m150 225 10 3 10-3-3 15-7 5-7-5Z" class="c-blush"/>
</svg>`
  if (style === 'watercolor') return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320" role="img" aria-label="${label}">
  <defs>
    <radialGradient id="water-bg" cx="35%" cy="27%" r="76%"><stop offset="0" stop-color="#f7f3e8"/><stop offset="1" stop-color="var(--paper)"/></radialGradient>
    <linearGradient id="water-coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--coatLight)"/><stop offset=".45" stop-color="var(--coat)"/><stop offset="1" stop-color="var(--coatShade)"/></linearGradient>
    <radialGradient id="water-cream" cx="38%" cy="25%" r="78%"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="var(--cream)"/></radialGradient>
  </defs>
  <path d="M33 150q4-81 75-112 77-30 144 9 67 39 47 126-13 82-96 111-79 23-139-23-45-45-31-111Z" fill="url(#water-bg)"/>
  <path d="M48 191q36-32 80-10t102 4q59-15 61 36-23 50-94 61-89 11-134-27-23-26-15-64Z" class="c-wash" opacity=".24"/>
  <g transform="rotate(-3 160 168)">
    <path d="m78 106-9-69q-2-14 11-7l58 38q24-9 48 0l58-38q13-7 11 7l-9 69q19 40 9 78-13 52-94 67-81-15-94-67-10-38 9-78Z" fill="url(#water-coat)" opacity=".93"/>
    <path d="m85 48 31 34-25 17Zm150 0-31 34 25 17Z" class="c-ear" opacity=".65"/>
    ${merle ? '<path d="M80 107q14-35 45-42l-9 48-34 27Z" class="c-coatLight" opacity=".5"/><path d="M217 71q24 12 30 41l-28-13Z" class="c-coatShade" opacity=".28"/>' : ''}
    ${golden ? '<path d="M83 105q14-31 38-39l-8 39-30 27Z" class="c-coatLight" opacity=".38"/>' : ''}
    <path d="M146 76q15-8 29 0l-5 43q15 27 10 52l-20 28-20-28q-5-25 10-52Z" fill="url(#water-cream)"/>
    <path d="M83 171q24 20 51 19l-4 49q-38-9-48-41-7-17 1-27Zm154 0q-24 20-51 19l4 49q38-9 48-41 7-17-1-27Z" fill="url(#water-cream)"/>
    <ellipse cx="160" cy="202" rx="43" ry="36" fill="url(#water-cream)"/>
    <path d="M108 151q7 6 15 0m74 0q7 6 15 0" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
        <path d="M146 188q14-7 28 0-1 13-14 16-13-3-14-16Z" class="c-ink"/>
    <path d="M160 203v7m0 0q-8 0-12 7m12-7q8 0 12 7" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M151 222q9 7 18 0-1 15-9 16-8-1-9-16Z" class="c-blush"/>
    <circle cx="107" cy="187" r="10" class="c-blush" opacity=".18"/>
    <circle cx="213" cy="187" r="10" class="c-blush" opacity=".18"/>
  </g>
</svg>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320" role="img" aria-label="${label}">
  <defs>
    <radialGradient id="clay-bg" cx="31%" cy="23%" r="79%"><stop offset="0" stop-color="#faf5e9"/><stop offset="1" stop-color="var(--paper)"/></radialGradient>
    <linearGradient id="clay-coat" x1="0" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="var(--coatLight)"/><stop offset=".36" stop-color="var(--coat)"/><stop offset="1" stop-color="var(--coatShade)"/></linearGradient>
    <radialGradient id="clay-cream" cx="35%" cy="24%" r="79%"><stop offset="0" stop-color="#fffef7"/><stop offset=".7" stop-color="var(--cream)"/><stop offset="1" stop-color="#e6ddc9"/></radialGradient>
    <radialGradient id="clay-eye" cx="31%" cy="23%" r="76%"><stop offset="0" stop-color="#69736b"/><stop offset=".4" stop-color="#30352f"/><stop offset="1" stop-color="#1f2521"/></radialGradient>
  </defs>
  <circle cx="160" cy="155" r="150" fill="url(#clay-bg)"/>
  <ellipse cx="160" cy="266" rx="90" ry="18" class="c-shadow" opacity=".28"/>
  <ellipse cx="160" cy="258" rx="80" ry="16" class="c-wash"/>
  <ellipse cx="126" cy="249" rx="23" ry="14" fill="url(#clay-cream)"/>
  <ellipse cx="194" cy="249" rx="23" ry="14" fill="url(#clay-cream)"/>
  <path d="M83 112 74 68q-4-20 12-12l52 28q22-8 44 0l52-28q16-8 12 12l-9 44q19 34 13 75-7 50-96 65-89-14-96-65-6-41 13-75Z" fill="url(#clay-coat)" stroke="var(--coatShade)" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M86 73q-2-6 4-3l25 16-21 10Zm148 0q2-6-4-3l-25 16 21 10Z" class="c-ear"/>
  ${merle ? '<path d="M80 110q8-35 42-46l-6 44-33 29Z" class="c-coatLight" opacity=".6"/><path d="M220 66q24 12 28 41l-28-13Z" class="c-coatShade" opacity=".32"/>' : ''}
  ${golden ? '<path d="M83 105q10-30 35-39l-7 36-28 27Z" class="c-coatLight" opacity=".44"/>' : ''}
  <path d="M145 76q15-8 30 0l-4 41q13 25 10 49l-21 31-21-31q-3-24 10-49Z" fill="url(#clay-cream)"/>
  <path d="M80 169q24 23 54 20l-4 50q-40-7-51-42-5-18 1-28Zm160 0q-24 23-54 20l4 50q40-7 51-42 5-18-1-28Z" fill="url(#clay-cream)"/>
  <ellipse cx="160" cy="202" rx="47" ry="38" fill="url(#clay-cream)"/>
  <ellipse cx="116" cy="151" rx="9" ry="11" fill="url(#clay-eye)"/>
  <ellipse cx="204" cy="151" rx="9" ry="11" fill="url(#clay-eye)"/>
  <circle cx="119" cy="147" r="3" class="c-cream"/>
  <circle cx="207" cy="147" r="3" class="c-cream"/>
  <circle cx="114" cy="155" r="1.3" class="c-cream"/>
  <circle cx="202" cy="155" r="1.3" class="c-cream"/>
  <path d="M145 189q15-9 30 0 3 13-15 18-18-5-15-18Z" class="c-ink"/>
  <path d="M151 190q7-3 13-1" fill="none" stroke="#7c867c" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M160 206v7m0 0q-9 0-13 7m13-7q9 0 13 7" fill="none" stroke="var(--ink)" stroke-width="2.7" stroke-linecap="round"/>
  <path d="M150 224q10 7 20 0-1 16-10 17-9-1-10-17Z" class="c-blush"/>
  <ellipse cx="106" cy="184" rx="11" ry="8" class="c-blush" opacity=".22"/>
  <ellipse cx="214" cy="184" rx="11" ry="8" class="c-blush" opacity=".22"/>
</svg>`
}

export { pixelAvatarSpec as createPixelSpec } from '../src/game/pixel-sprites'
