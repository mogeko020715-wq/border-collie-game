import { watch } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildCoordinationBoard } from './build-coordination-board.mjs'

const coordinationDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'coordination')
let timer
let building = false
let queued = false

async function rebuild() {
  if (building) {
    queued = true
    return
  }
  building = true
  try {
    const data = await buildCoordinationBoard()
    console.log(`[coordination] ${new Date().toISOString()} 已更新：${data.feedback.length} 条反馈`)
  } catch (error) {
    console.error('[coordination] 更新失败', error)
  } finally {
    building = false
    if (queued) {
      queued = false
      void rebuild()
    }
  }
}

await rebuild()
watch(coordinationDir, { recursive: true }, (_event, filename) => {
  if (!filename || filename === 'board-data.js') return
  const watched = filename === 'board-state.json' || filename === 'HANDOFFS.md' || filename === 'DECISIONS.md' || (filename.startsWith('feedback/') && filename.endsWith('.json'))
  if (!watched) return
  clearTimeout(timer)
  timer = setTimeout(rebuild, 150)
})
console.log(`[coordination] 正在监听 ${coordinationDir}`)
