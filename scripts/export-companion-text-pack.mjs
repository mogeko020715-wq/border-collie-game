import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const templatePath = join(root, 'scripts', 'companion-text-pack-editor.template.html')
const outputPath = join(root, 'docs', 'tasks', 'companion-story-text-pack.html')
const definitions = {
  companion: ['companion-story-text-pack.md', 'companion-story-text-pack.original.md'],
  adult: ['adult-story-text-pack.md', 'adult-story-text-pack.original.md'],
}
const payload = Object.fromEntries(Object.entries(definitions).map(([pack, [current, baseline]]) => [pack, {
  current: readFileSync(join(root, 'docs', 'tasks', current), 'utf8'),
  baseline: readFileSync(join(root, 'docs', 'tasks', baseline), 'utf8'),
}]))
const data = JSON.stringify(payload).replaceAll('<', '\\u003c')
const html = readFileSync(templatePath, 'utf8')
  .replace('__PACK_DATA__', () => data)
  .replace('__GENERATED_AT__', () => new Date().toISOString())
writeFileSync(outputPath, html)
console.log(`已生成多文本包审核台：${Object.keys(definitions).join('、')}。`)
