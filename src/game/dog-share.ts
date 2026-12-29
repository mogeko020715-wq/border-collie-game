import { ageLabel, COAT_META, currentEvent, HOME_META, PERSONALITY_META, SEX_META } from './dog-story'
import type { GameState } from './dog-story'
import { PERSONALITY_ACCENTS, endingPresentationFor } from './dog-ending'
import { IS_DEMO } from './edition'
import { createEmptyLegacy } from './dog-progress'
import type { LegacyState } from './dog-progress'

const PAPER = '#f8f4e9'
const INK = '#343a32'

 function drawWrappedText(context: CanvasRenderingContext2D, text: string, y: number, size: number, color: string, maxWidth: number, maxLines = 4, font = 'PingFang SC', centerX = 450, align: CanvasTextAlign = 'center') {
  context.font = `${size}px ${font}`
  context.fillStyle = color
  context.textAlign = align
  const lines: string[] = []
  let line = ''
  for (const character of text) {
    if (context.measureText(line + character).width > maxWidth && line) {
      lines.push(line)
      line = character
    } else line += character
  }
  if (line) lines.push(line)
  const visibleLines = lines.slice(0, maxLines)
  if (lines.length > maxLines) {
    let lastLine = visibleLines[visibleLines.length - 1]
    while (lastLine && context.measureText(`${lastLine}…`).width > maxWidth) lastLine = lastLine.slice(0, -1)
    visibleLines[visibleLines.length - 1] = `${lastLine}…`
  }
  visibleLines.forEach((value, index) => context.fillText(value, centerX, y + index * (size + 12)))
  return y + (visibleLines.length - 1) * (size + 12)
}

function drawTextAt(context: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, color: string, font = 'PingFang SC') {
  context.fillStyle = color
  context.font = `${size}px ${font}`
  context.textAlign = 'center'
  context.fillText(text, x, y)
}

 function drawPaw(context: CanvasRenderingContext2D, x: number, y: number, scale: number, color: string) {
  context.save()
  context.translate(x, y)
  context.scale(scale, scale)
  context.fillStyle = color
  context.beginPath()
  context.ellipse(0, 12, 25, 21, 0, 0, Math.PI * 2)
  context.fill()
  ;[[-28, -14], [-9, -28], [12, -28], [30, -12]].forEach(([toeX, toeY]) => {
    context.beginPath()
    context.ellipse(toeX, toeY, 9, 12, 0, 0, Math.PI * 2)
    context.fill()
  })
  context.restore()
}

function drawHomeScene(context: CanvasRenderingContext2D, game: GameState) {
  context.save()
  context.translate(110, 145)
  context.scale(680 / 600, 510 / 420)
  const circle = (x: number, y: number, radius: number, color: string) => {
    context.fillStyle = color
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.fill()
  }
  if (game.home === 'country') {
    context.fillStyle = '#e8d9b8'
    context.fillRect(0, 0, 600, 420)
    circle(458, 88, 53, '#f7e9bf')
    context.fillStyle = '#b9b982'
    context.beginPath()
    context.moveTo(0, 219)
    context.quadraticCurveTo(115, 164, 236, 211)
    context.quadraticCurveTo(420, 252, 600, 188)
    context.lineTo(600, 420)
    context.lineTo(0, 420)
    context.fill()
    context.fillStyle = '#9fa878'
    context.beginPath()
    context.moveTo(0, 269)
    context.quadraticCurveTo(151, 213, 302, 254)
    context.quadraticCurveTo(450, 286, 600, 226)
    context.lineTo(600, 420)
    context.lineTo(0, 420)
    context.fill()
    context.fillStyle = '#7f936d'
    context.beginPath()
    context.moveTo(0, 329)
    context.quadraticCurveTo(158, 266, 326, 310)
    context.quadraticCurveTo(470, 344, 600, 283)
    context.lineTo(600, 420)
    context.lineTo(0, 420)
    context.fill()
    context.fillStyle = '#e8ddc3'
    context.fillRect(55, 195, 93, 69)
    context.fillStyle = '#9d6850'
    context.beginPath()
    context.moveTo(42, 198)
    context.lineTo(102, 150)
    context.lineTo(163, 198)
    context.fill()
    context.fillStyle = '#80654d'
    context.fillRect(91, 222, 25, 42)
    context.strokeStyle = '#e6d6a5'
    context.lineWidth = 4
    context.globalAlpha = .75
    ;[330, 366].forEach((y) => {
      context.beginPath()
      context.moveTo(24, y)
      context.quadraticCurveTo(147, y - 45, 272, y - 8)
      context.quadraticCurveTo(420, y + 20, 556, y - 13)
      context.stroke()
    })
  } else if (game.home === 'grassland') {
    context.fillStyle = '#ceddd7'
    context.fillRect(0, 0, 600, 420)
    circle(104, 82, 46, '#f4e4b8')
    const mountains = (color: string, points: number[][]) => {
      context.fillStyle = color
      context.beginPath()
      points.forEach(([x, y], index) => index === 0 ? context.moveTo(x, y) : context.lineTo(x, y))
      context.closePath()
      context.fill()
    }
    mountains('#9fb5aa', [[-30, 256], [102, 121], [189, 207], [267, 96], [418, 256], [505, 165], [630, 267], [630, 420], [-30, 420]])
    mountains('#7f9b88', [[-30, 288], [123, 183], [218, 259], [321, 173], [435, 265], [511, 214], [630, 290], [630, 420], [-30, 420]])
    context.fillStyle = '#92a578'
    context.beginPath()
    context.moveTo(0, 292)
    context.quadraticCurveTo(147, 239, 299, 288)
    context.quadraticCurveTo(450, 324, 600, 280)
    context.lineTo(600, 420)
    context.lineTo(0, 420)
    context.fill()
    context.fillStyle = '#778e68'
    context.beginPath()
    context.moveTo(0, 346)
    context.quadraticCurveTo(141, 298, 287, 332)
    context.quadraticCurveTo(430, 358, 600, 324)
    context.lineTo(600, 420)
    context.lineTo(0, 420)
    context.fill()
    context.fillStyle = '#d7ceaa'
    context.beginPath()
    context.moveTo(273, 420)
    context.bezierCurveTo(270, 350, 341, 298, 378, 223)
    context.bezierCurveTo(430, 302, 361, 360, 327, 420)
    context.fill()
    context.strokeStyle = 'rgba(243, 240, 223, .7)'
    context.lineWidth = 5
    ;[[350, 83, 78], [374, 108, 105], [51, 143, 63]].forEach(([x, y, width]) => {
      context.beginPath()
      context.moveTo(x, y)
      context.lineTo(x + width, y)
      context.stroke()
    })
  } else {
    context.fillStyle = '#cbd8d1'
    context.fillRect(0, 0, 600, 420)
    circle(455, 81, 54, '#f2ddb0')
    context.fillStyle = '#9caea2'
    ;[[0, 177, 89, 146], [74, 124, 102, 199], [161, 202, 83, 121], [420, 148, 82, 175], [489, 99, 111, 224]].forEach(([x, y, width, height]) => context.fillRect(x, y, width, height))
    context.fillStyle = '#e8e2c9'
    ;[96, 128].forEach((x) => [151, 190].forEach((y) => context.fillRect(x, y, 17, 22)))
    ;[514, 551].forEach((x) => [127, 166].forEach((y) => context.fillRect(x, y, 18, 22)))
    context.fillStyle = '#a7b99d'
    context.beginPath()
    context.moveTo(0, 295)
    context.quadraticCurveTo(137, 255, 292, 286)
    context.quadraticCurveTo(450, 316, 600, 282)
    context.lineTo(600, 420)
    context.lineTo(0, 420)
    context.fill()
    context.fillStyle = '#82997b'
    context.beginPath()
    context.moveTo(0, 348)
    context.quadraticCurveTo(154, 303, 301, 332)
    context.quadraticCurveTo(450, 358, 600, 326)
    context.lineTo(600, 420)
    context.lineTo(0, 420)
    context.fill()
    context.fillStyle = '#d9d2b8'
    context.beginPath()
    context.moveTo(231, 420)
    context.bezierCurveTo(253, 327, 332, 283, 413, 197)
    context.bezierCurveTo(418, 282, 360, 330, 312, 420)
    context.fill()
    ;[[75, 269, 55], [39, 289, 37], [520, 271, 58], [566, 294, 37]].forEach(([x, y, radius]) => circle(x, y, radius, '#6e876b'))
    context.strokeStyle = '#5f745b'
    context.lineWidth = 8
    ;[75, 524].forEach((x) => {
      context.beginPath()
      context.moveTo(x, 289)
      context.lineTo(x, 354)
      context.stroke()
    })
  }
  context.restore()
}

async function drawPortrait(context: CanvasRenderingContext2D, portrait: SVGSVGElement | null, x: number, y: number, size: number, height = size) {
  if (!portrait) return
  const clone = portrait.cloneNode(true) as SVGSVGElement
  clone.setAttribute('width', String(size))
  clone.setAttribute('height', String(height))
  const source = new XMLSerializer().serializeToString(clone)
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`
  const image = new Image()
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve()
    image.onerror = () => reject(new Error('头像读取失败'))
    image.src = url
  })
  context.drawImage(image, x, y, size, height)
}

async function drawScrapbook(context: CanvasRenderingContext2D, game: GameState, portrait: SVGSVGElement | null, legacy: LegacyState) {
  const presentation = endingPresentationFor(game, legacy)
  context.fillStyle = '#e7e0d2'
  context.fillRect(0, 0, 900, 1200)
  context.fillStyle = '#ded4c0'
  context.fillRect(86, 57, 770, 1108)
  context.fillStyle = PAPER
  context.fillRect(65, 38, 770, 1108)
  context.strokeStyle = '#d9d0bc'
  context.lineWidth = 2
  context.strokeRect(65, 38, 770, 1108)
  context.fillStyle = 'rgba(83, 71, 46, .035)'
  for (let y = 50; y < 1140; y += 9) {
    for (let x = 76 + (y % 3); x < 830; x += 11) context.fillRect(x, y, 1, 1)
  }

  context.textAlign = 'left'
  context.fillStyle = '#3d5541'
  context.font = '600 23px Songti SC'
  context.fillText('小狗在人间', 112, 101)
  context.textAlign = 'right'
  context.fillStyle = '#8e8675'
  context.font = '16px Georgia'
  context.fillText(IS_DEMO ? '成长纪念 · 02' : `成长纪念 · ${ageLabel(currentEvent(game).age)}`, 788, 100)

  drawHomeScene(context, game)
  context.fillStyle = 'rgba(250, 246, 235, .88)'
  context.fillRect(127, 160, 170, 38)
  drawTextAt(context, HOME_META[game.home].label, 212, 185, 15, '#425344')
  context.save()
  context.beginPath()
  context.rect(110, 145, 680, 510)
  context.clip()
  const fullBody = portrait?.classList.contains('keepsake-dog')
  await drawPortrait(context, portrait, fullBody ? 240 : 280, fullBody ? 190 : 250, fullBody ? 470 : 390)
  context.restore()
  context.fillStyle = 'rgba(235, 219, 181, .82)'
  context.fillRect(412, 137, 76, 20)

  const nameBottom = drawWrappedText(context, game.name, 738, 58, INK, 510, 2, 'Songti SC', 118, 'left')
  const headlineBottom = drawWrappedText(context, presentation.headline, nameBottom + 48, 23, '#9c5144', 510, 2, 'Songti SC', 118, 'left')
  const displayedAge = ageLabel(currentEvent(game).age)
  drawTextAt(context, IS_DEMO ? '2' : displayedAge, IS_DEMO ? 742 : 748, 765, IS_DEMO ? 74 : displayedAge.length > 2 ? 44 : 68, '#9c5144', IS_DEMO ? 'Georgia' : 'Songti SC')
  if (IS_DEMO) drawTextAt(context, '岁', 782, 765, 18, '#9c5144', 'Songti SC')
  drawTextAt(context, `${COAT_META[game.coat].label} · ${SEX_META[game.sex].label}`, 742, 807, 15, '#858173')
  const traitsY = headlineBottom + 44
  drawWrappedText(context, presentation.keywords.join(' · '), traitsY, 18, '#596e58', 650, 1, 'PingFang SC', 118, 'left')
  const quoteY = traitsY + 72
  context.fillStyle = '#b76b57'
  context.fillRect(118, quoteY - 22, 3, 78)
  drawWrappedText(context, `“${presentation.quote}”`, quoteY, 21, '#766d5c', 620, 3, 'Songti SC', 140, 'left')
  context.textAlign = 'right'
  context.fillStyle = '#96917f'
  context.font = '18px Songti SC'
  context.fillText('嗷呜，长大啦', 786, 1090)
}

function personalityFor(game: GameState, presentation: ReturnType<typeof endingPresentationFor>) {
  const key = game.personalityTags[0]
  return {
    title: key ? PERSONALITY_META[key].title : presentation.ending.title,
    description: key ? PERSONALITY_META[key].description : presentation.ending.text,
    accent: key ? PERSONALITY_ACCENTS[key] : '#566f56',
  }
}

async function drawPassport(context: CanvasRenderingContext2D, game: GameState, legacy: LegacyState, artwork: SVGSVGElement | null) {
  const presentation = endingPresentationFor(game, legacy)
  const personality = personalityFor(game, presentation)
  context.fillStyle = '#e7e0d2'
  context.fillRect(0, 0, 900, 1200)
  context.fillStyle = '#ded4c0'
  context.fillRect(86, 57, 770, 1108)
  context.fillStyle = PAPER
  context.fillRect(65, 38, 770, 1108)
  context.strokeStyle = '#d9d0bc'
  context.lineWidth = 2
  context.strokeRect(65, 38, 770, 1108)
  context.fillStyle = 'rgba(83, 71, 46, .035)'
  for (let y = 50; y < 1140; y += 9) {
    for (let x = 76 + (y % 3); x < 830; x += 11) context.fillRect(x, y, 1, 1)
  }
  context.textAlign = 'left'
  context.fillStyle = '#3d5541'
  context.font = '600 23px Songti SC'
  context.fillText('小狗在人间', 112, 101)
  context.textAlign = 'right'
  context.fillStyle = '#8e8675'
  context.font = '17px Songti SC'
  context.fillText('性格小像', 788, 100)
  if (artwork) {
    await drawPortrait(context, artwork, 110, 145, 680, 476)
  } else {
    context.fillStyle = '#e1e6d9'
    context.fillRect(110, 145, 680, 476)
    drawPaw(context, 450, 360, 5, 'rgba(104, 123, 99, .2)')
  }
  context.fillStyle = 'rgba(235, 219, 181, .82)'
  context.fillRect(412, 137, 76, 20)
  const titleBottom = drawWrappedText(context, personality.title, 752, 60, personality.accent, 650, 2, 'Songti SC', 118, 'left')
  context.fillStyle = personality.accent
  context.globalAlpha = .55
  context.fillRect(118, titleBottom + 38, 54, 3)
  context.globalAlpha = 1
  drawWrappedText(context, personality.description, titleBottom + 100, 25, '#665f52', 640, 3, 'Songti SC', 118, 'left')
}

export type KeepsakeDesign = 'scrapbook' | 'passport'

export async function downloadEndingCard(game: GameState, portrait: SVGSVGElement | null, design: KeepsakeDesign = 'scrapbook', legacy: LegacyState = createEmptyLegacy()) {
  const canvas = document.createElement('canvas')
  canvas.width = 900
  canvas.height = 1200
  const context = canvas.getContext('2d')
  if (!context) throw new Error('当前环境无法生成纪念卡')

  if (design === 'passport') await drawPassport(context, game, legacy, portrait)
  else await drawScrapbook(context, game, portrait, legacy)

  if (__MINI_TOOL__) {
    const miniTool = window.xhs?.miniTool
    if (typeof miniTool?.saveImageToPhotosAlbum !== 'function') throw new Error('当前客户端无法直接保存纪念卡，请使用系统截屏。')
    const result = await miniTool.saveImageToPhotosAlbum({ filePath: canvas.toDataURL('image/png') })
    if (!result || result.errMsg !== 'saveImageToPhotosAlbum:ok') throw new Error('纪念卡未保存成功，请检查相册权限后重试，或使用系统截屏。')
    return
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((value) => value ? resolve(value) : reject(new Error('纪念卡导出失败')), 'image/png')
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  const designLabels: Record<KeepsakeDesign, string> = { scrapbook: '手账拍立得', passport: '性格小像' }
  anchor.setAttribute('download', `${designLabels[design]}-${game.name}.png`)
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}
