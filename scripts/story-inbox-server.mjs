import { copyFileSync, existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { join } from 'node:path'
import { spawn } from 'node:child_process'

const root = process.cwd()
const docsDir = join(root, 'docs')
const dataPath = join(docsDir, 'story-inbox-drafts.json')
const backupPath = join(docsDir, 'story-inbox-drafts.backup.json')
const htmlPath = join(docsDir, 'story-inbox.html')
const TEXT_PACKS = {
  companion: {
    current: join(docsDir, 'tasks', 'companion-story-text-pack.md'),
    baseline: join(docsDir, 'tasks', 'companion-story-text-pack.original.md'),
    backup: join(docsDir, 'tasks', 'companion-story-text-pack.backup.md'),
    required: ['dog-tug-share', 'dog-tug-turn', 'dog-tug-rest', 'name-wait-patience', 'name-wait-self-occupation', 'cat-approach-space', 'cat-approach-high-place', 'owner-touch-chin', 'owner-touch-ear', 'owner-touch-back', 'owner-touch-stop'],
  },
  adult: {
    current: join(docsDir, 'tasks', 'adult-story-text-pack.md'),
    baseline: join(docsDir, 'tasks', 'adult-story-text-pack.original.md'),
    backup: join(docsDir, 'tasks', 'adult-story-text-pack.backup.md'),
    required: ['adult-annual-check', 'adult-toothpaste-taste', 'adult-named-toy', 'city-training-ring-confidence', 'grassland-hold-space', 'grassland-shed-one', 'grassland-look-back', 'country-pruning-helper', 'adult-friend-pause', 'adult-off-duty-ball', 'city-park-bird-boundary', 'adult-scent-team', 'grassland-car-standby', 'adult-old-toy-new-game', 'grassland-teamwork', 'adult-comfort-toy-work'],
  },
}
const textPackHtmlPath = join(docsDir, 'tasks', 'companion-story-text-pack.html')
const port = Number(process.env.STORY_INBOX_PORT ?? 8780)
const origins = new Set([`http://127.0.0.1:${port}`, `http://localhost:${port}`])

function normalizeDrafts(value) {
  if (!Array.isArray(value) || value.length > 200) throw new Error('草稿必须是数组，且最多 200 条')
  const ids = new Set()
  return value.map((record) => {
    if (!record || typeof record !== 'object' || record.custom !== true) throw new Error('草稿格式不正确')
    const text = (field, max, required = false) => {
      const item = record[field]
      if (typeof item !== 'string' || item.length > max || (required && !item.trim())) throw new Error(`草稿字段 ${field} 不正确`)
      return item
    }
    const id = text('id', 100, true)
    if (!id.startsWith('草稿-') || ids.has(id)) throw new Error('草稿编号重复或不正确')
    ids.add(id)
    return {
      id,
      title: text('title', 200, true),
      section: text('section', 200, true),
      original: text('original', 10000, true),
      notes: text('notes', 3000),
      events: text('events', 1000),
      status: text('status', 100, true),
      createdAt: text('createdAt', 100, true),
      custom: true,
    }
  })
}

function readDrafts() {
  if (!existsSync(dataPath)) return []
  return normalizeDrafts(JSON.parse(readFileSync(dataPath, 'utf8')))
}

function writeDrafts(value) {
  const drafts = normalizeDrafts(value)
  if (existsSync(dataPath)) copyFileSync(dataPath, backupPath)
  const temporary = join(docsDir, `.tmp-story-inbox-drafts-${process.pid}.json`)
  writeFileSync(temporary, JSON.stringify(drafts, null, 2) + '\n')
  renameSync(temporary, dataPath)
  return drafts
}

function readTextPack(pack) {
  const definition = TEXT_PACKS[pack]
  return {
    current: readFileSync(definition.current, 'utf8'),
    baseline: readFileSync(definition.baseline, 'utf8'),
  }
}

function writeTextPack(pack, markdown) {
  const definition = TEXT_PACKS[pack]
  if (typeof markdown !== 'string' || !markdown.trim() || markdown.length > 500000) throw new Error('文本包为空或过大')
  for (const outcome of definition.required) {
    if (!markdown.includes(outcome)) throw new Error(`缺少必要 outcome：${outcome}`)
  }
  if (existsSync(definition.current)) copyFileSync(definition.current, definition.backup)
  const temporary = join(docsDir, 'tasks', `.tmp-${pack}-story-text-pack-${process.pid}.md`)
  writeFileSync(temporary, markdown)
  renameSync(temporary, definition.current)
  return readTextPack(pack)
}

function responseJson(response, status, value) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  response.end(JSON.stringify(value))
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? '/', `http://${request.headers.host ?? `127.0.0.1:${port}`}`)
  if (url.pathname === '/api/story-text-pack') {
    const origin = request.headers.origin
    if (origin && !origins.has(origin)) {
      responseJson(response, 403, { error: '来源不被允许' })
      return
    }
    const pack = url.searchParams.get('pack') ?? 'companion'
    if (!TEXT_PACKS[pack]) {
      responseJson(response, 400, { error: '未知文本包' })
      return
    }
    if (request.method === 'GET') {
      try { responseJson(response, 200, readTextPack(pack)) }
      catch (error) { responseJson(response, 500, { error: error.message }) }
      return
    }
    if (request.method === 'POST') {
      if (request.headers['content-type'] !== 'application/json') {
        responseJson(response, 415, { error: '需要 application/json' })
        return
      }
      let body = ''
      request.on('data', (chunk) => {
        body += chunk
        if (body.length > 600000) request.destroy()
      })
      request.on('end', () => {
        try {
          const payload = JSON.parse(body)
          if (payload.pack !== pack) throw new Error('文本包标识与保存地址不一致')
          responseJson(response, 200, writeTextPack(pack, payload.markdown))
        } catch (error) { responseJson(response, 400, { error: error.message }) }
      })
      return
    }
    responseJson(response, 405, { error: '不支持的请求方式' })
    return
  }
  if (url.pathname === '/api/drafts') {
    const origin = request.headers.origin
    if (origin && !origins.has(origin)) {
      responseJson(response, 403, { error: '来源不被允许' })
      return
    }
    if (request.method === 'GET') {
      try { responseJson(response, 200, readDrafts()) }
      catch (error) { responseJson(response, 500, { error: error.message }) }
      return
    }
    if (request.method === 'POST') {
      if (request.headers['content-type'] !== 'application/json') {
        responseJson(response, 415, { error: '需要 application/json' })
        return
      }
      let body = ''
      request.on('data', (chunk) => {
        body += chunk
        if (body.length > 1024 * 1024) request.destroy()
      })
      request.on('end', () => {
        try { responseJson(response, 200, writeDrafts(JSON.parse(body))) }
        catch (error) { responseJson(response, 400, { error: error.message }) }
      })
      return
    }
    responseJson(response, 405, { error: '不支持的请求方式' })
    return
  }
  if (request.method !== 'GET') {
    response.writeHead(405)
    response.end()
    return
  }
  if (url.pathname === '/companion-story-text-pack.html') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
    response.end(readFileSync(textPackHtmlPath))
    return
  }
  if (url.pathname === '/' || url.pathname === '/story-inbox.html') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
    response.end(readFileSync(htmlPath))
    return
  }
  if (url.pathname === '/story-workflow.md') {
    response.writeHead(200, { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'no-store' })
    response.end(readFileSync(join(docsDir, 'story-workflow.md')))
    return
  }
  if (url.pathname === '/favicon.ico') {
    response.writeHead(204)
    response.end()
    return
  }
  response.writeHead(404)
  response.end('Not found')
})

server.on('error', (error) => {
  console.error(`灵感池共享入口启动失败：${error.message}`)
  process.exitCode = 1
})
server.listen(port, '127.0.0.1', () => {
  const targetPath = process.argv.includes('--open-text-pack') ? '/companion-story-text-pack.html' : '/story-inbox.html'
  const url = `http://127.0.0.1:${port}${targetPath}`
  console.log(`本地共享入口：${url}`)
  console.log(`共享草稿文件：${dataPath}`)
  if (process.argv.includes('--open') || process.argv.includes('--open-text-pack')) spawn('open', [url], { detached: true, stdio: 'ignore' }).unref()
})
