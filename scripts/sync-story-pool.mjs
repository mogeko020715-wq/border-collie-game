import assert from 'node:assert/strict'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const outputDir = join(root, 'docs', 'story-pool')
const dataPath = process.env.STORY_POOL_DATA_PATH ?? join(outputDir, 'story-pool.json')
const sourcePath = process.env.STORY_POOL_SOURCE_PATH ?? join(root, 'docs', 'story-pool', 'source-review.json')
const sourceRows = JSON.parse(readFileSync(sourcePath, 'utf8'))
const localRows = JSON.parse(readFileSync(dataPath, 'utf8'))
const localByKey = new Map(localRows.map(row => [row['审核键'], row]))
const sourceKeys = new Set(sourceRows.map(row => row['审核键']))
assert.equal(localByKey.size, localRows.length, '本地审核键重复')
assert.equal(sourceKeys.size, sourceRows.length, '源码审核键重复')

const humanFields = ['返工标题', '返工正文1', '返工正文2', '返工其他正文', '返工选项A', '返工A提示', '返工A结果', '返工选项B', '返工B提示', '返工B结果', '返工选项C', '返工C提示', '返工C结果', '审核备注']
const assistantFields = ['审核状态', '结构处理', '人工优先级', '处理记录', '冲突原因']
let added = 0
let updated = 0
let conflicts = 0
let archived = 0
const merged = sourceRows.map(source => {
  const key = source['审核键']
  const local = localByKey.get(key)
  if (!local) {
    added += 1
    return { ...source, '处理记录': '源码新增剧情，等待人工审核。', '冲突原因': '' }
  }
  const row = { ...local, ...source }
  for (const field of [...humanFields, ...assistantFields]) row[field] = local[field] ?? ''
  if (source['原文指纹'] !== local['原文指纹']) {
    updated += 1
    const hasHumanEdit = humanFields.slice(0, -1).some(field => String(row[field] ?? '').trim())
    row['审核状态'] = hasHumanEdit ? '有冲突' : '未审'
    row['冲突原因'] = hasHumanEdit ? '源码原文在人工审核后变化，需复核原稿与返工稿。' : '源码原文已更新，需重新审核。'
    row['处理记录'] = new Date().toISOString().slice(0, 10) + ' 源码同步检测到原文指纹变化。'
    if (hasHumanEdit) conflicts += 1
  }
  return row
})
for (const local of localRows) {
  if (sourceKeys.has(local['审核键'])) continue
  archived += 1
  merged.push({ ...local, '审核状态': '暂缓', '处理记录': new Date().toISOString().slice(0, 10) + ' 源码已不存在，保留为归档行。' })
}
assert.equal(new Set(merged.map(row => row['审核键'])).size, merged.length)
const snapshotDir = process.env.STORY_POOL_SNAPSHOT_DIR ?? join(outputDir, 'snapshots')
mkdirSync(snapshotDir, { recursive: true })
const backupPath = join(snapshotDir, `${new Date().toISOString().replaceAll(':', '-')}-before-source-sync.json`)
copyFileSync(dataPath, backupPath)
writeFileSync(dataPath, JSON.stringify(merged, null, 2) + '\n')
console.log(JSON.stringify({ sourceRows:sourceRows.length, previousRows:localRows.length, mergedRows:merged.length, added, fingerprintUpdates:updated, humanConflicts:conflicts, archived, backup:backupPath }, null, 2))
