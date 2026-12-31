import { pixelData, pixelEllipse, pixelGrid, pixelLine, pixelPaste, pixelPolygon, pixelRect, pixelRoundedRect } from './pixel-sprites'
import type { PixelSpriteData } from './pixel-sprites'
import { pixelPersonalityIcon } from './pixel-sprites'

const PHOTO_IDS = new Set(['蓝陨云朵照片', '巧克力鼻子特写', '“金色柯基”认证照', '熊猫狗画像'])

function photo(id: string): PixelSpriteData {
  const dark = id.includes('金色') ? '#c59a56' : id.includes('巧克力') ? '#76513d' : id.includes('熊猫') ? '#353a36' : '#68747a'
  const grid = pixelGrid(32, 32)
  pixelEllipse(grid, 16, 16, 15, 15, 'b')
  pixelRect(grid, 9, 4, 15, 24, 'p')
  pixelRect(grid, 10, 5, 13, 16, 's')
  pixelPolygon(grid, [[13, 13], [12, 7], [16, 10]], 'd')
  pixelPolygon(grid, [[20, 13], [22, 7], [18, 10]], 'd')
  pixelRect(grid, 13, 11, 8, 7, 'd')
  pixelRect(grid, 16, 10, 2, 7, 'w')
  pixelRect(grid, 14, 15, 6, 3, 'w')
  pixelRect(grid, 14, 13, 1, 1, 'k')
  pixelRect(grid, 19, 13, 1, 1, 'k')
  pixelRect(grid, 16, 16, 2, 1, 'k')
  pixelRect(grid, 12, 23, 9, 1, 'l')
  return pixelData(grid, { b: '#f4ead3', p: '#fffaf0', s: '#dbe4dc', d: dark, w: '#fff7e8', k: '#29332d', l: '#c6b99f' })
}

export function pixelKeepsake(id: string): PixelSpriteData {
  if (PHOTO_IDS.has(id)) return photo(id)
  const grid = pixelGrid(32, 32)
  const palette: Record<string, string> = { b: '#f4ead3', o: '#766f55', w: '#fff8e8', a: '#c7aa72', d: '#4e5c4a', p: '#d9928c' }
  pixelEllipse(grid, 16, 16, 15, 15, 'b')
  if (id === '一颗小小的乳牙') {
    pixelPolygon(grid, [[11, 8], [16, 10], [21, 8], [24, 13], [21, 24], [18, 24], [16, 19], [14, 24], [11, 24], [8, 13]], 'a')
    pixelPolygon(grid, [[12, 9], [16, 11], [20, 9], [22, 13], [20, 21], [18, 22], [16, 17], [14, 22], [12, 21], [10, 13]], 'w')
    pixelRect(grid, 25, 6, 1, 5, 'a')
    pixelRect(grid, 23, 8, 5, 1, 'a')
  } else if (id === '一小袋春天的绒毛') {
    pixelPolygon(grid, [[11, 10], [21, 10], [24, 26], [8, 26]], 'a')
    pixelRect(grid, 12, 7, 8, 2, 'o')
    pixelEllipse(grid, 13, 15, 4, 4, 'w')
    pixelEllipse(grid, 18, 14, 5, 5, 'w')
    pixelEllipse(grid, 19, 19, 5, 4, 'w')
    pixelEllipse(grid, 13, 20, 3, 3, 'w')
  } else if (id === '一撮初春的羊毛') {
    pixelEllipse(grid, 12, 16, 5, 6, 'w')
    pixelEllipse(grid, 17, 12, 6, 5, 'w')
    pixelEllipse(grid, 22, 17, 5, 6, 'w')
    pixelEllipse(grid, 16, 21, 8, 5, 'w')
    pixelRect(grid, 12, 15, 2, 1, 'a')
    pixelRect(grid, 19, 18, 2, 1, 'a')
    pixelRect(grid, 14, 22, 3, 1, 'a')
  } else if (id === '第一只小黄鸭') {
    palette.y = '#edc854'
    pixelEllipse(grid, 15, 20, 10, 6, 'y')
    pixelEllipse(grid, 21, 11, 5, 6, 'y')
    pixelRect(grid, 24, 12, 5, 2, 'o')
    pixelRect(grid, 21, 9, 1, 1, 'd')
    pixelEllipse(grid, 13, 20, 4, 2, 'a')
  } else if (id === '第一只漏食球') {
    palette.g = '#91a68b'
    pixelEllipse(grid, 15, 15, 11, 11, 'g')
    pixelEllipse(grid, 11, 12, 2, 2, 'w')
    pixelEllipse(grid, 19, 15, 2, 2, 'w')
    pixelEllipse(grid, 13, 20, 2, 2, 'w')
    pixelRect(grid, 22, 23, 7, 3, 'a')
  } else if (id === '和前辈共享的塑料骨头' || id === '和前辈共享的旧布骨' || id === '前辈让出来的小黄鸭') {
    palette.c = '#789eaa'
    pixelRect(grid, 10, 12, 13, 8, 'c')
    pixelEllipse(grid, 9, 12, 4, 4, 'c')
    pixelEllipse(grid, 9, 20, 4, 4, 'c')
    pixelEllipse(grid, 24, 12, 4, 4, 'c')
    pixelEllipse(grid, 24, 20, 4, 4, 'c')
    pixelRect(grid, 12, 14, 9, 1, 'w')
    pixelRect(grid, 13, 18, 7, 1, 'w')
  } else if (id === '好朋狗送的树枝') {
    pixelLine(grid, 8, 25, 25, 7, 'o')
    pixelLine(grid, 9, 25, 26, 8, 'o')
    pixelLine(grid, 15, 18, 12, 9, 'o')
    pixelPolygon(grid, [[11, 11], [5, 7], [6, 13]], 'd')
    pixelPolygon(grid, [[21, 14], [28, 13], [25, 18]], 'd')
  } else if (id === '一根大鹅的羽毛') {
    pixelPolygon(grid, [[9, 25], [13, 11], [24, 5], [23, 16], [16, 24]], 'w')
    pixelLine(grid, 8, 27, 22, 7, 'o')
    pixelLine(grid, 13, 20, 9, 15, 'a')
    pixelLine(grid, 16, 16, 12, 11, 'a')
    pixelLine(grid, 16, 19, 22, 16, 'a')
  } else if (id === '牧场学徒牌') {
    pixelPolygon(grid, [[12, 18], [8, 28], [15, 25], [18, 29], [20, 19]], 'p')
    pixelPolygon(grid, [[21, 18], [25, 28], [18, 25], [15, 29], [13, 19]], 'p')
    pixelEllipse(grid, 16, 13, 10, 10, 'a')
    pixelEllipse(grid, 16, 13, 7, 7, 'w')
    pixelEllipse(grid, 16, 15, 3, 3, 'd')
    pixelRect(grid, 13, 10, 2, 2, 'd')
    pixelRect(grid, 18, 10, 2, 2, 'd')
  } else if (id === '会响的绿恐龙') {
    palette.g = '#91ad79'
    palette.y = '#ded18a'
    pixelPolygon(grid, [[10, 14], [4, 13], [8, 20]], 'g')
    pixelEllipse(grid, 15, 20, 10, 7, 'g')
    pixelEllipse(grid, 22, 11, 6, 6, 'g')
    pixelPolygon(grid, [[11, 14], [10, 7], [15, 12], [16, 5], [20, 10]], 'g')
    pixelEllipse(grid, 15, 21, 4, 5, 'y')
    pixelRect(grid, 23, 10, 1, 1, 'd')
    pixelRect(grid, 24, 13, 3, 1, 'd')
    pixelRect(grid, 28, 6, 1, 4, 'a')
    pixelRect(grid, 26, 4, 1, 3, 'a')
  } else if (id === '软软的护肘衣') {
    palette.c = '#a9bdb2'
    pixelPolygon(grid, [[12, 8], [20, 8], [24, 13], [27, 21], [23, 23], [20, 17], [21, 26], [11, 26], [12, 17], [9, 23], [5, 21], [8, 13]], 'c')
    pixelRect(grid, 12, 9, 8, 3, 'w')
    pixelRect(grid, 12, 23, 9, 3, 'w')
    pixelRect(grid, 7, 18, 4, 2, 'w')
    pixelRect(grid, 22, 18, 4, 2, 'w')
    pixelRect(grid, 21, 24, 6, 1, 'o')
    pixelRect(grid, 25, 24, 1, 4, 'o')
    pixelRect(grid, 22, 27, 4, 1, 'o')
  } else if (id === '下班后的旧网球') {
    palette.y = '#c5bf70'
    pixelEllipse(grid, 16, 16, 11, 11, 'y')
    pixelLine(grid, 9, 9, 13, 16, 'w')
    pixelLine(grid, 13, 16, 12, 22, 'w')
    pixelLine(grid, 23, 9, 19, 16, 'w')
    pixelLine(grid, 19, 16, 20, 22, 'w')
    pixelRect(grid, 11, 21, 3, 2, 'd')
    pixelRect(grid, 20, 11, 2, 1, 'o')
  } else if (id === '塑料雨衣') {
    pixelRect(grid, 15, 3, 2, 6, 'a')
    pixelRect(grid, 17, 2, 4, 2, 'a')
    palette.w = '#e3e1ce'
    pixelPolygon(grid, [[12, 9], [20, 9], [23, 14], [26, 24], [18, 27], [6, 24], [9, 14]], 'w')
    pixelLine(grid, 12, 9, 9, 14, 'o')
    pixelLine(grid, 9, 14, 6, 24, 'o')
    pixelLine(grid, 20, 9, 23, 14, 'o')
    pixelLine(grid, 23, 14, 26, 24, 'o')
    pixelLine(grid, 6, 24, 18, 27, 'o')
    pixelLine(grid, 18, 27, 26, 24, 'o')
    pixelRect(grid, 12, 9, 8, 3, 'c')
    pixelLine(grid, 11, 15, 10, 22, 'a')
    pixelLine(grid, 21, 15, 22, 22, 'a')
    pixelRect(grid, 10, 24, 1, 4, 'c')
    pixelRect(grid, 22, 24, 1, 4, 'c')
    palette.c = '#d8ddcb'
  } else {
    pixelEllipse(grid, 16, 19, 6, 5, 'a')
    pixelEllipse(grid, 9, 12, 3, 3, 'a')
    pixelEllipse(grid, 15, 8, 3, 3, 'a')
    pixelEllipse(grid, 21, 9, 3, 3, 'a')
    pixelEllipse(grid, 25, 14, 3, 3, 'a')
  }
  return pixelData(grid, palette)
}

export function pixelCompanionProp(kind: 'cloth-doll' | 'fish'): PixelSpriteData {
  const grid = pixelGrid(32, 32)
  pixelEllipse(grid, 16, 16, 15, 15, 'b')
  if (kind === 'cloth-doll') {
    pixelPolygon(grid, [[10, 13], [9, 5], [15, 10]], 'd')
    pixelPolygon(grid, [[22, 13], [23, 5], [17, 10]], 'd')
    pixelEllipse(grid, 16, 16, 8, 9, 'c')
    pixelRect(grid, 9, 22, 4, 3, 'd')
    pixelRect(grid, 20, 22, 4, 3, 'd')
    pixelRect(grid, 13, 15, 1, 1, 'o')
    pixelRect(grid, 19, 15, 1, 1, 'o')
    pixelRect(grid, 15, 18, 2, 1, 'p')
    pixelRect(grid, 16, 19, 1, 3, 'o')
    pixelRect(grid, 12, 10, 8, 1, 'w')
  } else {
    pixelPolygon(grid, [[5, 21], [27, 21], [24, 27], [9, 27]], 'c')
    pixelEllipse(grid, 14, 14, 7, 4, 'a')
    pixelPolygon(grid, [[20, 14], [27, 10], [26, 18]], 'o')
    pixelRect(grid, 10, 13, 1, 1, 'd')
    pixelEllipse(grid, 20, 19, 5, 3, 'a')
    pixelPolygon(grid, [[24, 19], [29, 16], [28, 22]], 'o')
  }
  return pixelData(grid, { b: '#f4ead3', c: '#d8c8b4', d: '#a99984', o: '#9c7044', a: '#c79558', w: '#eee4d4', p: '#8f766c' })
}

export function pixelAchievement(stageId: string, unlocked: boolean): PixelSpriteData {
  const palettes: Record<string, { main: string; dark: string; soft: string }> = {
    puppy: { main: '#8a9b79', dark: '#596d50', soft: '#e9eddc' },
    'first-year': { main: '#c39a55', dark: '#896835', soft: '#f5ead1' },
    'young-adult': { main: '#b87863', dark: '#855242', soft: '#f3e1d8' },
    responsibility: { main: '#758d8b', dark: '#4b6765', soft: '#dfe9e5' },
    companionship: { main: '#9a7d78', dark: '#6b5353', soft: '#eee2df' },
  }
  const colors = palettes[stageId] ?? palettes.puppy
  const grid = pixelGrid(40, 40)
  pixelPolygon(grid, [[12, 25], [9, 37], [16, 34], [20, 39], [22, 26]], 'd')
  pixelPolygon(grid, [[28, 25], [31, 37], [24, 34], [20, 39], [18, 26]], 'd')
  pixelPolygon(grid, [[14, 27], [12, 34], [17, 32], [19, 35], [20, 27]], 'm')
  pixelPolygon(grid, [[26, 27], [28, 34], [23, 32], [21, 35], [20, 27]], 'm')
  pixelEllipse(grid, 20, 17, 15, 15, 'm')
  pixelEllipse(grid, 20, 17, 12, 12, 's')
  pixelEllipse(grid, 20, 17, 10, 10, 'w')
  const symbol = stageId === 'puppy' ? 'social' : stageId === 'first-year' ? 'smart' : stageId === 'young-adult' ? 'happy' : stageId === 'responsibility' ? 'brave' : 'attached'
  pixelPaste(grid, pixelPersonalityIcon(symbol, 'a'), 12, 9)
  if (!unlocked) {
    pixelRect(grid, 16, 18, 8, 7, 'l')
    pixelRect(grid, 18, 15, 4, 3, 'l')
    pixelRect(grid, 19, 16, 2, 3, 'w')
    pixelRect(grid, 19, 21, 2, 2, 'w')
  }
  return pixelData(grid, { m: unlocked ? colors.main : '#b9b6ab', d: unlocked ? colors.dark : '#8e8b81', s: unlocked ? colors.soft : '#e9e6dc', w: '#fffaf0', l: '#8e8b81', a: unlocked ? colors.dark : '#a7a294' })
}

export function pixelAvatarFrame(color: string, frameId: string): PixelSpriteData {
  const grid = pixelGrid(64, 64)
  pixelEllipse(grid, 32, 32, 30, 30, 'c')
  pixelEllipse(grid, 32, 32, 28, 28, '.')
  pixelEllipse(grid, 32, 32, 26, 26, 'c')
  pixelEllipse(grid, 32, 32, 25, 25, '.')
  if (frameId !== 'default') {
    pixelEllipse(grid, 32, 4, 5, 5, 'w')
    const symbol = frameId === 'puppy-graduate' ? 'social' : frameId === 'first-year-explorer' ? 'smart' : frameId === 'young-adult-graduate' ? 'happy' : frameId === 'responsibility-graduate' ? 'brave' : 'attached'
    pixelPaste(grid, pixelPersonalityIcon(symbol, 'a'), 28, 0)
  }
  return pixelData(grid, { c: color, w: '#fffaf0', a: color })
}

export function pixelSceneIcon(kind: 'home' | 'play'): PixelSpriteData {
  const grid = pixelGrid(16, 16)
  pixelRoundedRect(grid, 1, 1, 14, 14, 2, 'b')
  pixelPaste(grid, pixelPersonalityIcon(kind === 'home' ? 'attached' : 'playful', '#687b63'), 0, 0)
  return pixelData(grid, { b: '#f4ead3', a: '#687b63' })
}
