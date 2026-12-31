import type { HomeKey } from './dog-story'
import { pixelData, pixelEllipse, pixelGrid, pixelLine, pixelPolygon, pixelRect } from './pixel-sprites'
import type { PixelSpriteData } from './pixel-sprites'

function sheep(grid: ReturnType<typeof pixelGrid>, x: number, y: number) {
  pixelEllipse(grid, x, y, 3, 2, 'w')
  pixelRect(grid, x + 2, y - 1, 2, 2, 'w')
  pixelRect(grid, x - 1, y + 2, 1, 1, 'b')
  pixelRect(grid, x + 2, y + 2, 1, 1, 'b')
}

export function pixelLandscape(home: HomeKey, play = false): PixelSpriteData {
  const grid = pixelGrid(96, play ? 48 : 64)
  const floor = play ? 36 : 46
  if (home === 'city' && play) {
    pixelRect(grid, 0, 0, 96, 48, 'i')
    pixelRect(grid, 0, 36, 96, 12, 'p')
    pixelRect(grid, 7, 5, 29, 25, 'f')
    pixelRect(grid, 9, 7, 25, 21, 's')
    pixelRect(grid, 21, 5, 1, 25, 'f')
    pixelRect(grid, 7, 17, 29, 1, 'f')
    pixelRect(grid, 11, 18, 6, 10, 'm')
    pixelRect(grid, 24, 12, 6, 16, 'm')
    pixelRect(grid, 0, 29, 29, 12, 'g')
    pixelRect(grid, 0, 26, 29, 7, 'g')
    pixelRect(grid, 5, 40, 2, 5, 'b')
    pixelRect(grid, 24, 40, 2, 5, 'b')
    pixelRect(grid, 40, 31, 46, 13, 'r')
    pixelRect(grid, 42, 33, 42, 9, 'p')
    for (const y of [35, 38, 41]) pixelRect(grid, 44, y, 38, 1, 'r')
    pixelRect(grid, 89, 30, 5, 10, 'b')
    pixelRect(grid, 87, 28, 9, 3, 'b')
    pixelPolygon(grid, [[91, 19], [86, 28], [96, 28]], 'g')
    return pixelData(grid, { i: '#e5dfd2', p: '#d8c7a7', f: '#b7b9a4', s: '#f4efdf', m: '#a7b6a7', g: '#a4b09b', b: '#927959', r: '#c2aa85' })
  }
  if (home === 'country') {
    pixelRect(grid, 0, 0, 96, grid.height, 's')
    pixelEllipse(grid, play ? 80 : 75, 8, 5, 5, 'y')
    pixelPolygon(grid, [[0, floor - 10], [25, floor - 16], [48, floor - 11], [73, floor - 15], [96, floor - 12], [96, grid.height], [0, grid.height]], 'g')
    pixelPolygon(grid, [[0, floor], [25, floor - 5], [53, floor - 1], [76, floor - 4], [96, floor - 2], [96, grid.height], [0, grid.height]], 'd')
    pixelRect(grid, 7, floor - 24, 15, 15, 'w')
    pixelPolygon(grid, [[5, floor - 23], [14, floor - 31], [24, floor - 23]], 'r')
    pixelRect(grid, 13, floor - 16, 4, 7, 'b')
    if (play) {
      for (const x of [30, 38, 46, 54, 62]) pixelRect(grid, x, floor - 15, 2, 13, 'f')
      pixelRect(grid, 28, floor - 7, 37, 2, 'f')
    }
    pixelPolygon(grid, [[56, grid.height], [61, floor + 1], [72, floor - 5], [76, floor - 13], [84, floor - 4], [76, floor + 7], [69, grid.height]], 'p')
    pixelRect(grid, 84, floor - 7, 1, 8, 'd')
    pixelRect(grid, 82, floor - 4, 3, 1, 'd')
    pixelRect(grid, 89, floor - 5, 1, 7, 'd')
    pixelRect(grid, 89, floor - 3, 3, 1, 'd')
    return pixelData(grid, { s: '#e8d9b8', y: '#f7e7bb', g: '#aeb77e', d: '#8e9f70', w: '#e8ddc3', r: '#9d6850', b: '#80654d', f: '#b69c72', p: '#d8caa4' })
  }
  if (home === 'grassland') {
    pixelRect(grid, 0, 0, 96, grid.height, 's')
    pixelPolygon(grid, [[0, floor - 10], [16, floor - 25], [29, floor - 15], [42, floor - 29], [63, floor - 8], [77, floor - 20], [96, floor - 7], [96, grid.height], [0, grid.height]], 'm')
    pixelPolygon(grid, [[0, floor - 2], [24, floor - 7], [48, floor - 3], [72, floor - 6], [96, floor - 4], [96, grid.height], [0, grid.height]], 'g')
    pixelPolygon(grid, [[0, floor + 8], [26, floor + 3], [52, floor + 6], [78, floor + 2], [96, floor + 4], [96, grid.height], [0, grid.height]], 'd')
    pixelPolygon(grid, [[47, grid.height], [51, floor + 7], [62, floor - 1], [66, floor - 10], [70, floor - 14], [72, floor - 4], [64, floor + 8], [58, grid.height]], 'p')
    pixelRect(grid, 59, 6, 17, 1, 'w')
    pixelRect(grid, 65, 10, 20, 1, 'w')
    pixelRect(grid, 61, 14, 14, 1, 'w')
    sheep(grid, 13, floor + 1)
    sheep(grid, 23, floor + 7)
    sheep(grid, 82, floor - 2)
    pixelRect(grid, 82, 12, 1, 20, 'b')
    pixelPolygon(grid, [[83, 13], [91, 15], [83, 18]], 'r')
    return pixelData(grid, { s: '#ceddd7', m: '#9fb5aa', g: '#92a578', d: '#778e68', p: '#d7ceaa', w: '#f4f0df', b: '#60775f', r: '#a26748' })
  }
  pixelRect(grid, 0, 0, 96, grid.height, 's')
  pixelEllipse(grid, 75, 12, 8, 8, 'y')
  pixelRect(grid, 0, 28, 14, 22, 'm')
  pixelRect(grid, 12, 20, 16, 30, 'm')
  pixelRect(grid, 26, 32, 13, 18, 'm')
  pixelRect(grid, 69, 24, 13, 26, 'm')
  pixelRect(grid, 81, 16, 15, 34, 'm')
  for (const [x, y] of [[16, 25], [21, 25], [16, 31], [21, 31], [84, 21], [90, 21], [84, 28], [90, 28], [72, 29], [72, 35]]) pixelRect(grid, x, y, 2, 3, 'w')
  pixelPolygon(grid, [[0, floor - 5], [25, floor - 9], [50, floor - 5], [73, floor - 8], [96, floor - 6], [96, grid.height], [0, grid.height]], 'g')
  pixelPolygon(grid, [[0, floor + 6], [26, floor + 2], [54, floor + 5], [78, floor + 1], [96, floor + 3], [96, grid.height], [0, grid.height]], 'd')
  pixelPolygon(grid, [[38, grid.height], [43, floor + 9], [57, floor + 2], [65, floor - 5], [67, floor - 12], [72, floor - 6], [64, floor + 7], [53, grid.height]], 'p')
  pixelEllipse(grid, 12, floor - 5, 9, 7, 'd')
  pixelEllipse(grid, 85, floor - 5, 9, 7, 'd')
  pixelRect(grid, 11, floor - 2, 2, 12, 'b')
  pixelRect(grid, 84, floor - 2, 2, 12, 'b')
  return pixelData(grid, { s: '#cbd8d1', y: '#f2ddb0', m: '#9caea2', w: '#e8e2c9', g: '#a7b99d', d: '#82997b', p: '#d9d2b8', b: '#5f745b' })
}

export function pixelMemoryBox(): PixelSpriteData {
  const grid = pixelGrid(96, 64)
  pixelRect(grid, 0, 0, 96, 64, 's')
  pixelEllipse(grid, 48, 29, 30, 24, 's')
  pixelRect(grid, 27, 34, 43, 22, 'b')
  pixelPolygon(grid, [[24, 31], [31, 22], [65, 22], [73, 31], [66, 38], [31, 38]], 'l')
  pixelRect(grid, 28, 35, 41, 1, 'd')
  pixelRect(grid, 46, 35, 4, 21, 'm')
  pixelRect(grid, 24, 58, 49, 1, 'p')
  return pixelData(grid, { s: '#e9dfc7', b: '#a9875d', l: '#c2a375', d: '#806747', m: '#d4bd8e', p: '#b6a784' })
}

export function pixelOwnerHand(): PixelSpriteData {
  const grid = pixelGrid(32, 16)
  pixelPolygon(grid, [[31, 1], [19, 1], [11, 3], [10, 5], [12, 6], [16, 6], [10, 8], [8, 10], [9, 12], [13, 12], [24, 9], [31, 10]], 's')
  pixelLine(grid, 11, 6, 18, 5, 'd')
  pixelLine(grid, 12, 8, 20, 6, 'd')
  pixelLine(grid, 16, 10, 22, 8, 'd')
  pixelLine(grid, 23, 2, 22, 7, 'd')
  return pixelData(grid, { s: '#d9b59c', d: '#bd947d' })
}

export function pixelChapterProp(kind: string): PixelSpriteData {
  const grid = pixelGrid(32, 32)
  pixelEllipse(grid, 16, 16, 14, 14, 'b')
  if (kind === 'vaccine') {
    pixelRect(grid, 14, 8, 4, 16, 'r')
    pixelRect(grid, 8, 14, 16, 4, 'r')
  } else if (kind === 'slipper') {
    pixelPolygon(grid, [[7, 17], [13, 9], [20, 10], [25, 17], [26, 22], [10, 22], [6, 20]], 's')
    pixelRect(grid, 10, 20, 15, 2, 'd')
  } else if (kind === 'disc') {
    pixelEllipse(grid, 16, 16, 9, 9, 'a')
    pixelEllipse(grid, 16, 16, 6, 6, 'b')
    pixelRect(grid, 8, 13, 15, 1, 'w')
    pixelRect(grid, 9, 19, 14, 1, 'w')
  } else if (kind === 'birthday') {
    pixelRect(grid, 8, 14, 16, 11, 'c')
    pixelRect(grid, 6, 12, 20, 4, 'w')
    pixelRect(grid, 15, 6, 2, 6, 'r')
    pixelRect(grid, 14, 4, 4, 3, 'a')
    pixelRect(grid, 12, 20, 9, 1, 'r')
  } else if (kind === 'duty') {
    pixelEllipse(grid, 16, 16, 10, 10, 'a')
    pixelLine(grid, 10, 16, 14, 20, 'd')
    pixelLine(grid, 14, 20, 23, 11, 'd')
  } else {
    pixelEllipse(grid, 16, 14, 6, 6, 'a')
    pixelRect(grid, 15, 3, 2, 4, 'o')
    pixelRect(grid, 15, 22, 2, 4, 'o')
    pixelRect(grid, 3, 13, 4, 2, 'o')
    pixelRect(grid, 25, 13, 4, 2, 'o')
  }
  return pixelData(grid, { b: '#f4ead3', r: '#a45242', s: '#b99872', d: '#566f56', a: '#d4b06d', w: '#f3e2b7', c: '#e7c7a5', o: '#c8a568' })
}
