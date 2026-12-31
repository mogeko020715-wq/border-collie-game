import { COAT_META, PERSONALITY_META } from './dog-story'
import type { CoatKey, PersonalityKey } from './dog-story'

export interface PixelSpriteData {
  width: number
  height: number
  palette: Record<string, string>
  rows: string[]
}

interface PixelGrid {
  width: number
  height: number
  pixels: string[][]
}

export function pixelGrid(width: number, height: number): PixelGrid {
  return { width, height, pixels: Array.from({ length: height }, () => Array<string>(width).fill('.')) }
}

export function pixelRect(grid: PixelGrid, x: number, y: number, width: number, height: number, value: string) {
  for (let row = Math.max(0, y); row < Math.min(grid.height, y + height); row += 1) {
    for (let column = Math.max(0, x); column < Math.min(grid.width, x + width); column += 1) grid.pixels[row][column] = value
  }
}

export function pixelEllipse(grid: PixelGrid, cx: number, cy: number, rx: number, ry: number, value: string) {
  for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(grid.height - 1, Math.ceil(cy + ry)); y += 1) {
    for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(grid.width - 1, Math.ceil(cx + rx)); x += 1) {
      if ((x - cx) ** 2 / rx ** 2 + (y - cy) ** 2 / ry ** 2 <= 1) grid.pixels[y][x] = value
    }
  }
}

export function pixelPolygon(grid: PixelGrid, points: number[][], value: string) {
  for (let y = 0; y < grid.height; y += 1) for (let x = 0; x < grid.width; x += 1) {
    let inside = false
    for (let index = 0, previous = points.length - 1; index < points.length; previous = index++) {
      const [xi, yi] = points[index]
      const [xj, yj] = points[previous]
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside
    }
    if (inside) grid.pixels[y][x] = value
  }
}

export function pixelLine(grid: PixelGrid, x0: number, y0: number, x1: number, y1: number, value: string) {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1)
  for (let step = 0; step <= steps; step += 1) {
    const x = Math.round(x0 + (x1 - x0) * step / steps)
    const y = Math.round(y0 + (y1 - y0) * step / steps)
    if (x >= 0 && x < grid.width && y >= 0 && y < grid.height) grid.pixels[y][x] = value
  }
}

export function pixelRoundedRect(grid: PixelGrid, x: number, y: number, width: number, height: number, radius: number, value: string) {
  for (let row = 0; row < height; row += 1) {
    const inset = row < radius || row >= height - radius ? radius : 0
    pixelRect(grid, x + inset, y + row, width - inset * 2, 1, value)
  }
}

export function pixelPaste(grid: PixelGrid, sprite: PixelSpriteData, offsetX: number, offsetY: number) {
  for (let y = 0; y < sprite.height; y += 1) for (let x = 0; x < sprite.width; x += 1) {
    const value = sprite.rows[y][x]
    const targetX = x + offsetX
    const targetY = y + offsetY
    if (value !== '.' && targetX >= 0 && targetX < grid.width && targetY >= 0 && targetY < grid.height) grid.pixels[targetY][targetX] = value
  }
}

export function pixelData(grid: PixelGrid, palette: Record<string, string>): PixelSpriteData {
  return { width: grid.width, height: grid.height, palette, rows: grid.pixels.map(row => row.join('')) }
}

export function pixelSpecFor(sprite: PixelSpriteData, name: string, variants: Record<string, Record<string, string>> = { base: {} }) {
  return {
    schema: 'codeart2d.pixelspec.v1',
    name,
    canvas: [sprite.width, sprite.height],
    palette: sprite.palette,
    variants,
    outline: { mode: 'none' },
    layers: [{ name: 'pixel-art', z: 0, origin: [0, 0], rows: sprite.rows }],
  }
}

function avatarGrid(coat: CoatKey) {
  const grid = pixelGrid(48, 48)
  pixelPolygon(grid, [[8, 9], [3, 17], [8, 26], [19, 15]], 'd')
  pixelPolygon(grid, [[38, 4], [43, 16], [39, 22], [29, 14]], 'd')
  pixelEllipse(grid, 24, 27, 18, 17, 'd')
  pixelEllipse(grid, 24, 34, 16, 10, 'd')
  pixelPolygon(grid, [[9, 14], [7, 19], [13, 16]], 'a')
  pixelPolygon(grid, [[37, 9], [39, 16], [33, 14]], 'a')
  if (coat === 'blue-merle') {
    pixelEllipse(grid, 14, 20, 5, 7, 'm')
    pixelEllipse(grid, 34, 18, 4, 5, 'm')
  }
  pixelPolygon(grid, [[23, 11], [26, 11], [26, 20], [28, 31], [24, 38], [20, 31], [22, 20]], 'w')
  pixelEllipse(grid, 14, 33, 6, 5, 'w')
  pixelEllipse(grid, 34, 33, 6, 5, 'w')
  pixelEllipse(grid, 24, 34, 10, 8, 'w')
  for (const x of [14, 15, 16, 31, 32, 33]) for (const y of [23, 24, 25, 26]) grid.pixels[y][x] = 'k'
  grid.pixels[23][14] = 'w'
  grid.pixels[23][31] = 'w'
  pixelPolygon(grid, [[20, 33], [28, 33], [27, 36], [21, 36]], 'k')
  grid.pixels[36][24] = 'k'
  grid.pixels[37][24] = 'k'
  pixelEllipse(grid, 24, 39, 2, 2, 'p')
  return grid
}

function avatarPalette(coat: CoatKey) {
  const colors = COAT_META[coat]
  return { d: colors.dark, w: colors.light, a: colors.accent, m: coat === 'blue-merle' ? colors.accent : colors.dark, k: '#28322e', p: '#d9928c' }
}

export function pixelAvatar(coat: CoatKey): PixelSpriteData {
  return pixelData(avatarGrid(coat), avatarPalette(coat))
}

export function pixelAvatarSpec() {
  const base = pixelAvatar('black-white')
  return pixelSpecFor(base, 'pixel-avatar', {
    'black-white': {},
    'red-white': { d: COAT_META['red-white'].dark, w: COAT_META['red-white'].light, a: COAT_META['red-white'].accent, m: COAT_META['red-white'].dark },
    'blue-merle': { d: COAT_META['blue-merle'].dark, w: COAT_META['blue-merle'].light, a: COAT_META['blue-merle'].accent, m: COAT_META['blue-merle'].accent },
    golden: { d: COAT_META.golden.dark, w: COAT_META.golden.light, a: COAT_META.golden.accent, m: COAT_META.golden.dark },
  })
}

export function pixelPortrait(coat: CoatKey): PixelSpriteData {
  const grid = pixelGrid(48, 48)
  pixelEllipse(grid, 24, 24, 23, 23, 'b')
  pixelEllipse(grid, 24, 25, 21, 20, 'g')
  pixelPaste(grid, pixelAvatar(coat), 0, 0)
  return pixelData(grid, { ...avatarPalette(coat), b: '#f9f6ed', g: '#dce5d1' })
}

export function pixelDogFigure(coat: CoatKey, stage: 'puppy' | 'young' | 'adult' = 'adult', personality?: PersonalityKey, relaxed = false): PixelSpriteData {
  const grid = pixelGrid(64, 64)
  const body = stage === 'puppy' ? { x: 11, y: 9, cy: 51 } : stage === 'young' ? { x: 13, y: 11, cy: 52 } : { x: 15, y: 13, cy: 53 }
  pixelEllipse(grid, 24, body.cy, body.x, body.y, 'd')
  pixelEllipse(grid, 24, body.cy + 1, Math.max(5, body.x - 7), body.y - 2, 'w')
  pixelEllipse(grid, 24 - body.x + 5, 60, 6, 3, 'w')
  pixelEllipse(grid, 24 + body.x - 5, 60, 6, 3, 'w')
  if (personality) pixelRect(grid, 16, 44, 17, 2, 'c')
  pixelPaste(grid, pixelAvatar(coat), 0, 0)
  if (relaxed || personality === 'happy' || personality === 'attached') {
    pixelRect(grid, 14, 23, 3, 4, 'd')
    pixelRect(grid, 31, 23, 3, 4, 'd')
    pixelRect(grid, 14, 25, 3, 1, 'k')
    pixelRect(grid, 31, 25, 3, 1, 'k')
  }
  if (personality === 'playful') {
    pixelRect(grid, 31, 23, 3, 4, 'd')
    pixelRect(grid, 31, 25, 3, 1, 'k')
  }
  const accent = personality ? PIXEL_PERSONALITY_COLORS[personality].accent : '#687b63'
  return pixelData(grid, { ...avatarPalette(coat), c: accent })
}

export const PIXEL_PERSONALITY_COLORS: Record<PersonalityKey, { background: string; accent: string }> = {
  careful: { background: '#dce5e4', accent: '#687b83' },
  foodie: { background: '#eee1c5', accent: '#b38a3c' },
  smart: { background: '#dce6da', accent: '#4d6f68' },
  playful: { background: '#edddca', accent: '#a26748' },
  attached: { background: '#edd9d3', accent: '#a45242' },
  social: { background: '#d9e6dc', accent: '#4f7d73' },
  brave: { background: '#dfe4d2', accent: '#536f56' },
  happy: { background: '#f0e5bf', accent: '#b38a3c' },
}

export function pixelPersonality(coat: CoatKey, personality: PersonalityKey): PixelSpriteData {
  const grid = pixelGrid(64, 64)
  const colors = PIXEL_PERSONALITY_COLORS[personality]
  pixelRoundedRect(grid, 1, 1, 62, 62, 6, 'b')
  pixelRoundedRect(grid, 5, 5, 54, 54, 5, 's')
  pixelEllipse(grid, 32, 58, 20, 3, 's')
  pixelPaste(grid, pixelDogFigure(coat, 'young', personality), 0, 0)
  const prop = pixelPersonalityIcon(personality, colors.accent)
  pixelPaste(grid, prop, 44, personality === 'smart' || personality === 'attached' || personality === 'happy' ? 7 : 36)
  return pixelData(grid, { ...avatarPalette(coat), c: colors.accent, b: colors.background, s: '#f7f0df', a: colors.accent })
}

export function pixelCompanion(breed: string): PixelSpriteData {
  if (breed === '边境牧羊犬') return pixelPortrait('black-white')
  const grid = pixelGrid(48, 48)
  const cat = ['布偶', '银渐层', '中华田园大白猫'].includes(breed)
  const beagle = breed === '比格'
  const base = cat ? (breed === '布偶' ? '#c7b8aa' : breed === '银渐层' ? '#a8b0b0' : '#f6f0df') : beagle ? '#a8764f' : '#bd8c55'
  const pale = cat ? '#f8f3e8' : '#f1dfc2'
  const background = cat ? '#e5ded3' : '#dce4d6'
  pixelEllipse(grid, 24, 24, 23, 23, 'b')
  pixelEllipse(grid, 24, 38, 14, 8, 'd')
  pixelEllipse(grid, 24, 40, 8, 6, 'w')
  if (cat) {
    pixelPolygon(grid, [[10, 20], [11, 5], [21, 15]], 'd')
    pixelPolygon(grid, [[38, 20], [37, 5], [27, 15]], 'd')
    pixelPolygon(grid, [[12, 10], [13, 15], [16, 13]], 'a')
    pixelPolygon(grid, [[36, 10], [35, 15], [32, 13]], 'a')
  } else if (beagle) {
    pixelRect(grid, 8, 13, 6, 21, 'e')
    pixelRect(grid, 34, 13, 6, 21, 'e')
  } else {
    pixelPolygon(grid, [[10, 21], [8, 5], [20, 15]], 'd')
    pixelPolygon(grid, [[38, 21], [40, 5], [28, 15]], 'd')
  }
  pixelEllipse(grid, 24, 25, 15, 16, 'd')
  if (breed === '布偶') pixelPolygon(grid, [[12, 17], [24, 8], [36, 17], [29, 16], [24, 12], [19, 16]], 'e')
  if (breed === '银渐层') {
    pixelRect(grid, 18, 11, 3, 6, 'e')
    pixelRect(grid, 25, 10, 3, 6, 'e')
    pixelRect(grid, 31, 12, 2, 5, 'e')
  }
  if (beagle) pixelPolygon(grid, [[22, 13], [27, 13], [28, 27], [24, 35], [20, 27]], 'w')
  pixelEllipse(grid, 24, 30, 11, 9, 'w')
  pixelRect(grid, 16, 23, 3, 4, 'k')
  pixelRect(grid, 29, 23, 3, 4, 'k')
  grid.pixels[23][17] = 'w'
  grid.pixels[23][30] = 'w'
  pixelPolygon(grid, [[21, 29], [27, 29], [24, 32]], cat ? 'n' : 'k')
  pixelRect(grid, 23, 32, 2, 2, 'n')
  pixelEllipse(grid, 16, 43, 6, 3, 'w')
  pixelEllipse(grid, 32, 43, 6, 3, 'w')
  return pixelData(grid, { d: base, e: breed === '布偶' ? '#91877f' : breed === '银渐层' ? '#899494' : '#72503d', w: pale, b: background, a: '#d8a9a1', k: cat ? (breed === '布偶' ? '#7293a0' : '#71836a') : '#2c312d', n: cat ? '#a67870' : '#2d332f' })
}

export function pixelPersonalityIcon(personality: PersonalityKey, color = 'currentColor'): PixelSpriteData {
  const grid = pixelGrid(16, 16)
  if (personality === 'careful') {
    pixelEllipse(grid, 7, 7, 5, 5, 'a')
    pixelEllipse(grid, 7, 7, 3, 3, '.')
    pixelLine(grid, 10, 10, 14, 14, 'a')
    pixelRect(grid, 6, 6, 2, 3, 'a')
  } else if (personality === 'smart') {
    pixelRect(grid, 3, 5, 6, 5, 'a')
    pixelRect(grid, 4, 4, 4, 1, 'a')
    pixelLine(grid, 8, 9, 13, 14, 'a')
    pixelRect(grid, 12, 1, 1, 4, 'a')
    pixelRect(grid, 10, 2, 5, 1, 'a')
  } else if (personality === 'foodie') {
    pixelRect(grid, 2, 7, 12, 2, 'a')
    pixelPolygon(grid, [[2, 9], [14, 9], [12, 14], [4, 14]], 'a')
    pixelRect(grid, 5, 2, 2, 3, 'a')
    pixelRect(grid, 9, 1, 2, 4, 'a')
  } else if (personality === 'playful') {
    pixelEllipse(grid, 8, 8, 6, 6, 'a')
    pixelLine(grid, 3, 5, 13, 5, 'a')
    pixelLine(grid, 3, 11, 13, 11, 'a')
    pixelLine(grid, 8, 2, 8, 14, 'a')
  } else if (personality === 'attached') {
    pixelPolygon(grid, [[8, 14], [2, 8], [2, 4], [4, 2], [7, 3], [8, 5], [9, 3], [12, 2], [14, 4], [14, 8]], 'a')
  } else if (personality === 'social') {
    pixelEllipse(grid, 8, 11, 4, 3, 'a')
    pixelEllipse(grid, 3, 7, 2, 2, 'a')
    pixelEllipse(grid, 7, 4, 2, 2, 'a')
    pixelEllipse(grid, 11, 4, 2, 2, 'a')
    pixelEllipse(grid, 14, 7, 2, 2, 'a')
  } else if (personality === 'brave') {
    pixelPolygon(grid, [[2, 14], [8, 3], [14, 14]], 'a')
    pixelRect(grid, 7, 1, 1, 12, 'a')
    pixelPolygon(grid, [[8, 1], [14, 3], [8, 5]], 'a')
  } else {
    pixelEllipse(grid, 8, 7, 4, 4, 'a')
    pixelRect(grid, 7, 0, 2, 2, 'a')
    pixelRect(grid, 7, 12, 2, 3, 'a')
    pixelRect(grid, 0, 6, 2, 2, 'a')
    pixelRect(grid, 14, 6, 2, 2, 'a')
  }
  return pixelData(grid, { a: color })
}

export function pixelPersonalityLabel(personality: PersonalityKey) {
  return PERSONALITY_META[personality].title
}
