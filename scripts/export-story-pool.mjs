import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const dataPath = join(root, 'docs', 'story-pool', 'story-pool.json')
const templatePath = join(root, 'scripts', 'story-pool-editor.template.html')
const outputPath = join(root, 'docs', 'story-pool', 'index.html')
const rows = JSON.parse(readFileSync(dataPath, 'utf8'))
if (!Array.isArray(rows) || rows.length === 0) throw new Error('剧情池数据为空或格式不正确')
const keys = new Set(rows.map(row => row['审核键']))
if (keys.size !== rows.length || keys.has(undefined)) throw new Error('剧情池审核键缺失或重复')
const data = JSON.stringify(rows).replaceAll('<', '\\u003c')
const generatedAt = new Date().toISOString()
const template = readFileSync(templatePath, 'utf8')
const html = template
  .replace('__STORY_POOL_DATA__', () => data)
  .replace('__GENERATED_AT__', () => generatedAt)
mkdirSync(join(root, 'docs', 'story-pool'), { recursive: true })
writeFileSync(outputPath, html)
console.log(`已生成可离线编辑的 docs/story-pool/index.html，共 ${rows.length} 行。`)
