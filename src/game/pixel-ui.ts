import { pixelData, pixelEllipse, pixelGrid, pixelLine, pixelPolygon, pixelRect } from './pixel-sprites'

export const UI_ICON_NAMES = ['paw', 'journal', 'collection', 'profile', 'settings', 'home', 'health', 'mood', 'moon', 'bond', 'gift', 'award', 'arrow', 'close', 'location', 'coat', 'family', 'sparkles', 'check', 'sound', 'music', 'help', 'save', 'restart', 'download', 'upload', 'trash', 'back', 'lock'] as const
export type UiIconName = typeof UI_ICON_NAMES[number]

export function pixelUiIcon(name: UiIconName) {
  const grid = pixelGrid(16, 16)
  if (name === 'paw') {
    pixelRect(grid, 3, 1, 3, 4, 'i')
    pixelRect(grid, 10, 1, 3, 4, 'i')
    pixelRect(grid, 0, 5, 3, 4, 'i')
    pixelRect(grid, 13, 5, 3, 4, 'i')
    pixelPolygon(grid, [[5, 5], [10, 5], [10, 7], [13, 7], [13, 11], [11, 14], [4, 14], [2, 11], [2, 8], [5, 8]], 'i')
    pixelRect(grid, 5, 11, 6, 1, 'b')
  } else if (name === 'journal') {
    pixelRect(grid, 3, 1, 11, 2, 'i')
    pixelRect(grid, 2, 3, 2, 12, 'i')
    pixelRect(grid, 12, 3, 2, 10, 'i')
    pixelRect(grid, 3, 13, 9, 2, 'i')
    pixelRect(grid, 5, 4, 5, 1, 'i')
    pixelRect(grid, 5, 7, 5, 1, 'i')
    pixelRect(grid, 5, 10, 3, 1, 'i')
    pixelRect(grid, 4, 3, 1, 10, 'i')
  } else if (name === 'collection') {
    pixelRect(grid, 1, 2, 6, 12, 'i')
    pixelRect(grid, 9, 2, 6, 12, 'i')
    pixelRect(grid, 3, 4, 3, 7, 'b')
    pixelRect(grid, 10, 4, 3, 7, 'b')
    pixelRect(grid, 7, 2, 2, 12, 'i')
  } else if (name === 'profile') {
    pixelRect(grid, 6, 2, 4, 1, 'i')
    pixelRect(grid, 4, 3, 8, 4, 'i')
    pixelRect(grid, 6, 7, 4, 2, 'i')
    pixelRect(grid, 3, 9, 10, 2, 'i')
    pixelRect(grid, 1, 11, 14, 3, 'i')
    pixelRect(grid, 6, 11, 4, 3, 'b')
  } else if (name === 'settings') {
    pixelEllipse(grid, 7.5, 7.5, 4.5, 4.5, 'i')
    pixelEllipse(grid, 7.5, 7.5, 2, 2, 'b')
    for (const [x, y, w, h] of [[7, 0, 2, 3], [7, 13, 2, 3], [0, 7, 3, 2], [13, 7, 3, 2], [2, 2, 2, 2], [12, 2, 2, 2], [2, 12, 2, 2], [12, 12, 2, 2]]) pixelRect(grid, x, y, w, h, 'i')
  } else if (name === 'home') {
    pixelPolygon(grid, [[1, 7], [7, 1], [14, 7], [14, 9], [7, 3], [1, 9]], 'i')
    pixelRect(grid, 3, 8, 10, 6, 'i')
    pixelRect(grid, 7, 10, 3, 4, 'b')
    pixelRect(grid, 4, 9, 2, 2, 'b')
  } else if (name === 'health') {
    pixelPolygon(grid, [[2, 3], [5, 3], [5, 2], [10, 2], [10, 3], [13, 3], [13, 7], [11, 7], [11, 10], [9, 10], [9, 12], [7, 14], [5, 12], [5, 10], [3, 10], [3, 7], [2, 7]], 'i')
    pixelRect(grid, 6, 5, 4, 2, 'b')
  } else if (name === 'mood') {
    pixelRect(grid, 6, 5, 4, 6, 'i')
    pixelRect(grid, 5, 6, 6, 4, 'i')
    for (const [x, y, w, h] of [[7, 0, 2, 3], [7, 13, 2, 3], [0, 7, 3, 2], [13, 7, 3, 2], [2, 2, 2, 2], [12, 2, 2, 2], [2, 12, 2, 2], [12, 12, 2, 2]]) pixelRect(grid, x, y, w, h, 'i')
  } else if (name === 'moon') {
    pixelEllipse(grid, 7, 7, 6, 6, 'i')
    pixelEllipse(grid, 10, 4, 5, 5, '.')
    pixelRect(grid, 12, 1, 2, 2, 'i')
    pixelRect(grid, 2, 12, 1, 2, 'i')
  } else if (name === 'bond') {
    pixelRect(grid, 1, 5, 6, 2, 'i')
    pixelRect(grid, 1, 9, 6, 2, 'i')
    pixelRect(grid, 1, 7, 2, 2, 'i')
    pixelRect(grid, 5, 7, 6, 2, 'i')
    pixelRect(grid, 9, 5, 6, 2, 'i')
    pixelRect(grid, 9, 9, 6, 2, 'i')
    pixelRect(grid, 13, 7, 2, 2, 'i')
  } else if (name === 'gift') {
    pixelRect(grid, 2, 6, 12, 2, 'i')
    pixelRect(grid, 3, 9, 10, 5, 'i')
    pixelRect(grid, 7, 6, 2, 8, 'b')
    pixelRect(grid, 6, 2, 2, 4, 'i')
    pixelRect(grid, 9, 2, 2, 4, 'i')
    pixelRect(grid, 4, 3, 2, 2, 'i')
    pixelRect(grid, 11, 3, 2, 2, 'i')
  } else if (name === 'award') {
    pixelEllipse(grid, 7.5, 5.5, 5.5, 5.5, 'i')
    pixelEllipse(grid, 7.5, 5.5, 3, 3, 'b')
    pixelPolygon(grid, [[3, 9], [7, 10], [5, 15], [3, 13], [1, 14]], 'i')
    pixelPolygon(grid, [[9, 10], [13, 9], [15, 14], [12, 13], [11, 15]], 'i')
  } else if (name === 'arrow') {
    pixelRect(grid, 2, 7, 8, 2, 'i')
    pixelLine(grid, 8, 3, 13, 8, 'i')
    pixelLine(grid, 8, 12, 13, 7, 'i')
  } else if (name === 'close') {
    pixelLine(grid, 3, 3, 12, 12, 'i')
    pixelLine(grid, 4, 3, 13, 12, 'i')
    pixelLine(grid, 12, 3, 3, 12, 'i')
    pixelLine(grid, 11, 3, 2, 12, 'i')
  } else if (name === 'location') {
    pixelEllipse(grid, 7.5, 5.5, 5.5, 5.5, 'i')
    pixelPolygon(grid, [[4, 8], [12, 8], [8, 15]], 'i')
    pixelRect(grid, 6, 4, 4, 4, 'b')
  } else if (name === 'coat') {
    pixelRect(grid, 5, 2, 6, 2, 'i')
    pixelRect(grid, 3, 4, 10, 9, 'i')
    pixelRect(grid, 5, 6, 6, 5, 'b')
    pixelRect(grid, 6, 7, 1, 2, 'i')
    pixelRect(grid, 10, 7, 1, 2, 'i')
  } else if (name === 'family') {
    pixelRect(grid, 2, 3, 4, 4, 'i')
    pixelRect(grid, 10, 3, 4, 4, 'i')
    pixelRect(grid, 0, 9, 7, 4, 'i')
    pixelRect(grid, 9, 9, 7, 4, 'i')
    pixelRect(grid, 6, 5, 4, 2, 'i')
    pixelRect(grid, 7, 7, 2, 6, 'i')
  } else if (name === 'sparkles') {
    pixelPolygon(grid, [[7, 0], [9, 0], [9, 5], [12, 7], [12, 9], [9, 9], [9, 14], [7, 14], [7, 9], [3, 9], [3, 7], [7, 5]], 'i')
    pixelRect(grid, 1, 1, 2, 4, 'i')
    pixelRect(grid, 0, 2, 4, 2, 'i')
    pixelRect(grid, 13, 12, 2, 3, 'i')
    pixelRect(grid, 12, 13, 4, 1, 'i')
  } else if (name === 'sound') {
    pixelRect(grid, 1, 6, 3, 4, 'i')
    pixelPolygon(grid, [[4, 4], [8, 1], [8, 14], [4, 11]], 'i')
    pixelRect(grid, 10, 5, 2, 6, 'i')
    pixelRect(grid, 13, 3, 2, 10, 'i')
    pixelRect(grid, 10, 7, 2, 2, 'b')
    pixelRect(grid, 13, 6, 2, 4, 'b')
  } else if (name === 'music') {
    pixelRect(grid, 8, 1, 3, 10, 'i')
    pixelRect(grid, 5, 3, 6, 2, 'i')
    pixelRect(grid, 11, 3, 3, 7, 'i')
    pixelEllipse(grid, 5, 12, 3, 2, 'i')
    pixelEllipse(grid, 11, 11, 3, 2, 'i')
  } else if (name === 'help') {
    pixelRect(grid, 4, 1, 7, 2, 'i')
    pixelRect(grid, 2, 3, 3, 3, 'i')
    pixelRect(grid, 10, 3, 3, 4, 'i')
    pixelRect(grid, 7, 6, 4, 2, 'i')
    pixelRect(grid, 6, 8, 3, 3, 'i')
    pixelRect(grid, 6, 13, 3, 2, 'i')
  } else if (name === 'save') {
    pixelRect(grid, 2, 1, 11, 2, 'i')
    pixelRect(grid, 1, 3, 2, 11, 'i')
    pixelRect(grid, 13, 3, 2, 11, 'i')
    pixelRect(grid, 2, 13, 12, 2, 'i')
    pixelRect(grid, 5, 3, 6, 4, 'i')
    pixelRect(grid, 6, 4, 4, 2, 'b')
    pixelRect(grid, 5, 9, 6, 4, 'i')
    pixelRect(grid, 7, 10, 2, 3, 'b')
  } else if (name === 'restart') {
    pixelRect(grid, 4, 1, 7, 2, 'i')
    pixelRect(grid, 2, 3, 2, 7, 'i')
    pixelRect(grid, 4, 12, 8, 2, 'i')
    pixelRect(grid, 11, 8, 2, 5, 'i')
    pixelPolygon(grid, [[8, 0], [13, 4], [8, 7]], 'i')
    pixelRect(grid, 5, 4, 4, 2, 'i')
  } else if (name === 'download') {
    pixelRect(grid, 7, 1, 2, 8, 'i')
    pixelPolygon(grid, [[3, 6], [12, 6], [8, 11]], 'i')
    pixelRect(grid, 2, 12, 12, 2, 'i')
    pixelRect(grid, 1, 10, 2, 4, 'i')
    pixelRect(grid, 13, 10, 2, 4, 'i')
  } else if (name === 'upload') {
    pixelRect(grid, 7, 4, 2, 8, 'i')
    pixelPolygon(grid, [[3, 6], [8, 1], [12, 6]], 'i')
    pixelRect(grid, 2, 12, 12, 2, 'i')
    pixelRect(grid, 1, 10, 2, 4, 'i')
    pixelRect(grid, 13, 10, 2, 4, 'i')
  } else if (name === 'trash') {
    pixelRect(grid, 5, 1, 6, 2, 'i')
    pixelRect(grid, 3, 3, 10, 2, 'i')
    pixelRect(grid, 3, 5, 2, 9, 'i')
    pixelRect(grid, 11, 5, 2, 9, 'i')
    pixelRect(grid, 4, 13, 8, 2, 'i')
    pixelRect(grid, 6, 6, 1, 5, 'i')
    pixelRect(grid, 9, 6, 1, 5, 'i')
  } else if (name === 'back') {
    pixelRect(grid, 3, 7, 11, 2, 'i')
    pixelLine(grid, 7, 2, 2, 7, 'i')
    pixelLine(grid, 7, 3, 3, 7, 'i')
    pixelLine(grid, 7, 12, 2, 8, 'i')
    pixelLine(grid, 7, 13, 3, 8, 'i')
  } else if (name === 'lock') {
    pixelRect(grid, 5, 1, 6, 2, 'i')
    pixelRect(grid, 3, 3, 3, 5, 'i')
    pixelRect(grid, 10, 3, 3, 5, 'i')
    pixelRect(grid, 2, 7, 12, 8, 'i')
    pixelRect(grid, 4, 9, 8, 4, 'b')
    pixelRect(grid, 7, 9, 2, 4, 'i')
  } else if (name === 'check') {
    pixelRect(grid, 2, 7, 2, 3, 'i')
    pixelRect(grid, 4, 9, 2, 3, 'i')
    pixelRect(grid, 6, 10, 2, 2, 'i')
    pixelLine(grid, 7, 10, 13, 3, 'i')
    pixelLine(grid, 8, 11, 14, 4, 'i')
  }
  return pixelData(grid, { i: 'currentColor', b: 'var(--ui-icon-cutout, transparent)' })
}
