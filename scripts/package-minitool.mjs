import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const rootDirectory = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const distDirectory = path.join(rootDirectory, 'dist-minitool')
const skillDirectory = path.resolve(rootDirectory, '../.skill/minitool-zip-builder')
const allowedSuffixes = new Set(['.html', '.css', '.js', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.woff', '.woff2', '.json', '.mp3'])
const variants = [
  { edition: 'full', entry: 'index.html', scriptPrefix: 'index-', title: '小狗在人间', output: '小狗在人间-minitool.zip' },
  { edition: 'demo', entry: 'demo.html', scriptPrefix: 'demo-', title: '小狗在人间 · 免费体验版', output: '小狗在人间-免费体验版-minitool.zip' },
]
const bannedPatterns = {
  fetch: /fetch\s*\(/,
  XMLHttpRequest: /XMLHttpRequest/,
  WebSocket: /new\s+WebSocket/,
  Worker: /new\s+(?:Shared)?Worker/,
  ServiceWorker: /navigator\.serviceWorker/,
  eval: /eval\s*\(/,
  Function: /new\s+Function/,
  WebAssembly: /WebAssembly\./,
  windowOpen: /window\.open\s*\(/,
  download: /(?:\.download\s*=|setAttribute\(\s*['"]download['"])/,
}

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit' })
  if (result.error) throw result.error
  assert(result.status === 0, `${command} ${args.join(' ')} 执行失败`)
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(target) : [target]
  })
}

function validateHtml(html, variant) {
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]
  assert(title === variant.title, `标题不匹配：${title}`)
  assert([...title].length <= 14, `标题超过 14 字符：${title}`)
  assert(html.toLowerCase().includes('<!doctype html>'), '缺少 doctype')
  assert(html.includes('lang="zh-CN"') && html.includes('charset="UTF-8"'), '缺少语言或编码声明')
  assert(html.includes('width=device-width') && html.includes('initial-scale=1.0') && html.includes('viewport-fit=cover'), 'viewport 不完整')
  assert(html.includes('正在准备第一段故事'), '缺少静态首屏')
  assert(!html.includes('type="module"'), '入口仍包含 module 脚本')
  assert(!html.includes('rel="manifest"'), '入口不应引用 manifest')
  assert(!html.includes('http://') && !html.includes('https://'), '入口包含外部资源')
}

run('npm', ['run', 'build:minitool'], rootDirectory)

for (const variant of variants) {
  const entryPath = path.join(distDirectory, variant.entry)
  assert(fs.existsSync(entryPath), `缺少入口：${entryPath}`)
  const html = fs.readFileSync(entryPath, 'utf8')
  validateHtml(html, variant)
  const scriptSources = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((match) => match[1])
  assert(scriptSources.length === 1 && scriptSources[0].startsWith('./'), `${variant.edition} 应只有一个相对路径入口脚本`)
  const entryScript = scriptSources[0].slice(2)
  assert(path.basename(entryScript).startsWith(variant.scriptPrefix), `${variant.edition} 入口脚本前缀不正确`)

  const staging = fs.mkdtempSync(path.join(rootDirectory, '.pack-'))
  try {
    fs.writeFileSync(path.join(staging, 'index.html'), html)
    const files = walk(distDirectory).filter((file) => {
      const relative = path.relative(distDirectory, file)
      const base = path.basename(file)
      const suffix = path.extname(file).toLowerCase()
      if (relative.split(path.sep)[0] === 'art') return false
      if (suffix === '.html' || base === 'manifest.webmanifest') return false
      if (suffix === '.js') return relative.split(path.sep).join('/') === entryScript
      if (relative.split(path.sep).some((part) => part.startsWith('.') || part === '__MACOSX') || suffix === '.map') return false
      return allowedSuffixes.has(suffix)
    })
    assert(files.length > 0, `${variant.edition} 没有可打包资源`)
    assert(files.some((file) => path.relative(distDirectory, file).split(path.sep).join('/') === entryScript), `${variant.edition} 缺少入口脚本`)

    for (const file of files) {
      const relative = path.relative(distDirectory, file)
      const target = path.join(staging, relative)
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.copyFileSync(file, target)
      if (['.js', '.css'].includes(path.extname(file).toLowerCase())) {
        const text = fs.readFileSync(file, 'utf8')
        for (const [label, pattern] of Object.entries(bannedPatterns)) {
          assert(!pattern.test(text), `${relative} 包含禁用能力 ${label}`)
        }
      }
    }

    const output = path.join(rootDirectory, variant.output)
    const stagedHtml = walk(staging).filter((file) => path.extname(file).toLowerCase() === '.html')
    assert(stagedHtml.length === 1 && path.relative(staging, stagedHtml[0]) === 'index.html', `${variant.edition} 只能保留根目录 index.html`)
    run('node', [path.join(skillDirectory, 'scripts/audit_artifact.mjs'), staging], rootDirectory)
    fs.rmSync(output, { force: true })
    run('zip', ['-q', '-r', output, '.'], staging)
    run('python3', ['-c', 'import sys, zipfile; names = [name for name in zipfile.ZipFile(sys.argv[1]).namelist() if name.lower().endswith(".html")]; assert names == ["index.html"], f"HTML 入口异常: {names}"', output], rootDirectory)
    run('python3', [path.join(skillDirectory, 'scripts/audit_artifact.py'), output], rootDirectory)
    const size = fs.statSync(output).size
    const hash = crypto.createHash('sha256').update(fs.readFileSync(output)).digest('hex')
    console.log(`PACKAGE_JSON:${JSON.stringify({ edition: variant.edition, output, size, sha256: hash })}`)
  } finally {
    fs.rmSync(staging, { recursive: true, force: true })
  }
}
