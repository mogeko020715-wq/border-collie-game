import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const sourcePath = join(root, 'docs', 'story-inbox.md')
const outputPath = join(root, 'docs', 'story-inbox.html')
const lines = readFileSync(sourcePath, 'utf8').split(/\r?\n/)
const records = []
let section = '未分组'
let current

function cleanMarkdown(value) {
  return value
    .replace(/\*\*/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim()
}

for (const line of lines) {
  if (line.startsWith('## ') && !line.startsWith('### ')) {
    section = cleanMarkdown(line.slice(3))
    current = undefined
    continue
  }
  const heading = line.match(/^###\s+(S\d+)\s+·\s+(.+)$/)
  if (heading) {
    current = { id: heading[1], title: cleanMarkdown(heading[2]), section, original: '', notes: '', events: '', status: '未记录' }
    records.push(current)
    continue
  }
  if (!current) continue
  const field = line.match(/^-\s+([^：:]+)[：:]\s*(.*)$/)
  if (!field) continue
  const key = field[1].trim()
  const value = cleanMarkdown(field[2])
  if (key === '原始素材' || key === '原始方向') current.original = value
  else if (key === '对应事件') current.events = value
  else if (key === '状态') current.status = value
  else if (key !== '事实依据' && value) current.notes = current.notes ? `${current.notes}\n${key}：${value}` : `${key}：${value}`
}

const data = JSON.stringify(records).replaceAll('<', '\\u003c')
const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>边牧游戏 · 剧情灵感池</title>
</head>
<body bgcolor="#ffffff" text="#171a17">
  <main>
    <h1>剧情灵感池</h1>
    <p>数据源：docs/story-inbox.md。修改源文件后，在项目根目录运行 <code>npm run export:story-inbox</code> 更新本页。</p>
    <p>可离线查看，共 ${records.length} 条正式素材记录。通过共享入口记录的人工草稿会写入项目 JSON，剧情负责人可直接读取。</p>

    <fieldset>
      <legend><strong>快速记灵感</strong></legend>
      <p>推荐使用项目根目录的“打开灵感池.command”。直接双击 HTML 仍可离线记录，但只存在当前浏览器，剧情负责人无法直接读取。</p>
      <p id="storageStatus" role="status"><strong>正在检查草稿保存位置……</strong></p>
      <label>灵感正文<br><textarea id="ideaText" rows="3" cols="72" placeholder="例如：下雨后，隔壁狗在院门口等你，你们一起闻了同一根湿树枝。"></textarea></label><br><br>
      <label>可选备注 <input id="ideaNote" type="text" size="52" placeholder="年龄、出生地、家庭、固定伙伴或想保留的小细节"></label>
      <button id="addIdea" type="button">添加灵感</button>
      <button id="exportIdeas" type="button">导出人工草稿 Markdown</button>
      <span id="quickStatus" role="status" aria-live="polite"></span>
    </fieldset>

    <details open>
      <summary><strong>草稿怎样进入正式素材与剧情池</strong></summary>
      <ol>
        <li><strong>共享草稿：</strong>通过“打开灵感池.command”输入后写入 <code>docs/story-inbox-drafts.json</code>，剧情负责人可直接读取；离线双击只作浏览器备份。</li>
        <li><strong>正式整理：</strong>负责人核对后写入 <code>story-inbox.md</code>，分配 S 编号，记录原始素材、条件、对应事件和真实状态。草稿可以留待或不采用。</li>
        <li><strong>文本包：</strong>正文、选项和结果交接后仍是待接入，不提前生成剧情池事件。</li>
        <li><strong>实际接入：</strong>写入源码后，填准事件 ID 与状态，再运行 <code>npm run sync:story</code> 同时刷新两个网页。</li>
      </ol>
      <p>页面数量＝正式素材＋人工草稿，不等于可玩剧情数。一条灵感可拆成多个事件，也可以永不接入。后续源码变化需重新审核或标记冲突。</p>
      <p><a href="story-workflow.md">查看完整《灵感池与剧情池流程说明》</a></p>
      <p><a href="tasks/companion-story-text-pack.html">打开剧情文本包审核台（同住互动／成年生活）</a></p>
    </details>

    <form id="filters" onsubmit="return false">
      <label>搜索 <input id="search" type="search" placeholder="编号、素材、事件 ID、状态" autocomplete="off"></label>
      <label>分组 <select id="section"><option value="">全部分组</option></select></label>
      <label>状态 <select id="status"><option value="">全部状态</option></select></label>
      <button id="reset" type="button">清空筛选</button>
    </form>
    <p id="summary" aria-live="polite"></p>
    <table border="1" cellspacing="0" cellpadding="6">
      <caption>剧情生素材、人工草稿与接入状态</caption>
      <thead><tr><th scope="col">编号</th><th scope="col">素材</th><th scope="col">分组</th><th scope="col">原始素材</th><th scope="col">整理与处理</th><th scope="col">对应事件</th><th scope="col">状态</th><th scope="col">草稿操作</th></tr></thead>
      <tbody id="rows"></tbody>
    </table>
  </main>
  <script id="records" type="application/json">${data}</script>
  <script>
    const baseRecords = JSON.parse(document.getElementById('records').textContent)
    const draftKey = 'border-collie-story-inbox-drafts-v1'
    const search = document.getElementById('search')
    const section = document.getElementById('section')
    const status = document.getElementById('status')
    const rows = document.getElementById('rows')
    const summary = document.getElementById('summary')
    const quickStatus = document.getElementById('quickStatus')
    const storageStatus = document.getElementById('storageStatus')
    const sharedDraftsApi = location.protocol === 'http:' || location.protocol === 'https:' ? '/api/drafts' : ''
    let sharedMode = false
    let saveQueue = Promise.resolve()
    let drafts = loadDrafts()
    let records = []

    function loadDrafts() {
      try {
        const value = JSON.parse(localStorage.getItem('border-collie-story-inbox-drafts-v1') || '[]')
        return Array.isArray(value) ? value.filter(record => record && record.custom && record.id && record.original) : []
      } catch { return [] }
    }

    function rebuildRecords() {
      records = [...drafts, ...baseRecords]
    }

    function saveDrafts() {
      try {
        localStorage.setItem(draftKey, JSON.stringify(drafts))
        return true
      } catch {
        quickStatus.textContent = '浏览器保存失败，请立即导出草稿 Markdown。'
        return false
      }
    }

    function persistDrafts() {
      saveDrafts()
      if (!sharedMode) return saveQueue
      saveQueue = saveQueue.then(async () => {
        storageStatus.textContent = '正在写入项目共享草稿……'
        const response = await fetch(sharedDraftsApi, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(drafts)
        })
        if (!response.ok) throw new Error('共享保存失败：' + response.status)
        storageStatus.innerHTML = '<strong>项目共享已连接：</strong>新增、删除会写入 docs/story-inbox-drafts.json，剧情负责人可以直接读取。'
      }).catch(error => {
        storageStatus.textContent = error.message + '。当前修改仅保留在浏览器，请立即导出 Markdown。'
      })
      return saveQueue
    }

    async function initializeSharedDrafts() {
      if (!sharedDraftsApi) {
        storageStatus.innerHTML = '<strong>仅当前浏览器可见：</strong>离线双击不会让剧情负责人看到新输入；请使用“打开灵感池.command”进入共享模式。'
        return
      }
      try {
        const response = await fetch(sharedDraftsApi, { cache: 'no-store' })
        if (!response.ok) throw new Error('共享接口不可用')
        const shared = await response.json()
        if (!Array.isArray(shared)) throw new Error('共享数据格式不正确')
        const local = loadDrafts()
        const merged = [...shared]
        const ids = new Set(shared.map(record => record.id))
        for (const record of local) if (!ids.has(record.id)) merged.push(record)
        sharedMode = true
        drafts = merged
        saveDrafts()
        rebuildRecords()
        rebuildFilters()
        render()
        storageStatus.innerHTML = '<strong>项目共享已连接：</strong>新增、删除会写入 docs/story-inbox-drafts.json，剧情负责人可以直接读取。'
        if (merged.length > shared.length) persistDrafts()
      } catch {
        sharedMode = false
        storageStatus.innerHTML = '<strong>仅当前浏览器可见：</strong>当前服务不支持项目共享。请使用“打开灵感池.command”，否则剧情负责人无法直接读取新输入。'
      }
    }

    function addOptions(select, values) {
      for (const value of [...new Set(values)].sort((a, b) => a.localeCompare(b, 'zh-CN'))) {
        const option = document.createElement('option')
        option.value = value
        option.textContent = value
        select.append(option)
      }
    }

    function rebuildOptions(select, values, label) {
      const selected = select.value
      select.replaceChildren()
      const all = document.createElement('option')
      all.value = ''
      all.textContent = label
      select.append(all)
      addOptions(select, values)
      select.value = selected
    }

    function rebuildFilters() {
      rebuildOptions(section, records.map(record => record.section), '全部分组')
      rebuildOptions(status, records.map(record => record.status), '全部状态')
    }

    function cell(row, value) {
      const element = document.createElement('td')
      element.textContent = value || '—'
      row.append(element)
    }

    function removeDraft(id) {
      const draft = drafts.find(record => record.id === id)
      if (!draft || !window.confirm('删除这条人工灵感草稿吗？')) return
      drafts = drafts.filter(record => record.id !== id)
      persistDrafts()
      rebuildRecords()
      rebuildFilters()
      render()
      quickStatus.textContent = '草稿已删除。'
    }

    function render() {
      const query = search.value.trim().toLocaleLowerCase('zh-CN')
      const visible = records.filter(record => {
        const haystack = Object.values(record).join('\\n').toLocaleLowerCase('zh-CN')
        return (!query || haystack.includes(query)) && (!section.value || record.section === section.value) && (!status.value || record.status === status.value)
      })
      rows.replaceChildren()
      for (const record of visible) {
        const row = document.createElement('tr')
        cell(row, record.id)
        cell(row, record.title)
        cell(row, record.section)
        cell(row, record.original)
        cell(row, record.notes)
        cell(row, record.events)
        cell(row, record.status)
        if (record.custom) {
          const action = document.createElement('td')
          const button = document.createElement('button')
          button.type = 'button'
          button.textContent = '删除草稿'
          button.addEventListener('click', () => removeDraft(record.id))
          action.append(button)
          row.append(action)
        } else cell(row, '')
        rows.append(row)
      }
      summary.textContent = '当前显示 ' + visible.length + ' / ' + records.length + ' 条；其中人工草稿 ' + drafts.length + ' 条'
    }

    document.getElementById('addIdea').addEventListener('click', () => {
      const input = document.getElementById('ideaText')
      const noteInput = document.getElementById('ideaNote')
      const original = input.value.trim()
      if (!original) { quickStatus.textContent = '先写一句灵感再添加。'; return }
      const createdAt = new Date().toISOString()
      const titleSource = original.replace(/\\s+/g, ' ')
      const record = {
        id: '草稿-' + Date.now().toString(36),
        title: titleSource.length > 16 ? titleSource.slice(0, 16) + '…' : titleSource,
        section: sharedMode ? '人工快速记录（项目共享草稿）' : '人工快速记录（浏览器草稿）',
        original,
        notes: (noteInput.value.trim() ? '备注：' + noteInput.value.trim() + '\\n' : '') + '记录时间：' + new Date(createdAt).toLocaleString(),
        events: '',
        status: '待整理',
        createdAt,
        custom: true
      }
      drafts.unshift(record)
      persistDrafts()
      rebuildRecords()
      rebuildFilters()
      input.value = ''
      noteInput.value = ''
      search.value = ''
      section.value = ''
      status.value = ''
      render()
      quickStatus.textContent = sharedMode
        ? '已添加并写入项目共享文件，共 ' + drafts.length + ' 条人工草稿。'
        : '已添加，但仅当前浏览器可见，共 ' + drafts.length + ' 条；剧情负责人无法直接读取。'
    })

    document.getElementById('exportIdeas').addEventListener('click', () => {
      if (drafts.length === 0) { quickStatus.textContent = '还没有可导出的人工草稿。'; return }
      const content = '# 人工剧情灵感草稿\\n\\n' + drafts.map((record, index) => {
        const note = String(record.notes || '').split('\\n').filter(line => line.startsWith('备注：')).join('；')
        return '### 人工灵感 ' + (index + 1) + '\\n\\n- 原始素材：' + record.original.replace(/\\n/g, ' ') + '\\n- ' + (note || '备注：无') + '\\n- 记录时间：' + record.createdAt + '\\n- 状态：待整理\\n'
      }).join('\\n')
      const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      const now = new Date()
      const localDate = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0')
      anchor.download = 'story-inbox-drafts-' + localDate + '.md'
      anchor.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      quickStatus.textContent = '已导出 ' + drafts.length + ' 条人工草稿。'
    })

    rebuildRecords()
    rebuildFilters()
    search.addEventListener('input', render)
    section.addEventListener('change', render)
    status.addEventListener('change', render)
    document.getElementById('reset').addEventListener('click', () => {
      search.value = ''
      section.value = ''
      status.value = ''
      render()
    })
    render()
    initializeSharedDrafts()
  </script>
</body>
</html>
`

writeFileSync(outputPath, html)
console.log(`已将 ${records.length} 条素材导出到 docs/story-inbox.html`)
