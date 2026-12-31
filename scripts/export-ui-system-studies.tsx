import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { renderToStaticMarkup } from 'react-dom/server'
import UiSystemGallery, { STUDY_PAGES, UI_SYSTEM_THEMES } from '../src/components/design/UiSystemStudy'

export function exportUiSystemStudies() {
  const output = path.resolve('public/art/ui-system-studies')
  fs.mkdirSync(output, { recursive: true })
  execFileSync(path.resolve('node_modules/.bin/esbuild'), [
    'scripts/art-ui-system-study.tsx', '--bundle', '--minify', '--format=iife', '--platform=browser',
    '--define:import.meta.env.DEV=false', '--define:process.env.NODE_ENV="production"',
    `--outfile=${path.join(output, 'study.js')}`,
  ], { stdio: 'pipe' })
  const css = ['src/components/design/ui-system-studies.css', 'src/components/design/ui-system-pocket.css'].map(file => fs.readFileSync(file, 'utf8')).join('\n')
  const preview = renderToStaticMarkup(<UiSystemGallery />)
  const scriptVersion = createHash('sha256').update(fs.readFileSync(path.join(output, 'study.js'))).digest('hex').slice(0, 12)
  const html = `<!doctype html><html lang="zh-CN" data-edition="full"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#e9e8df"><title>小狗在人间 · 像素界面系统提案</title><style>${css}</style></head><body><div id="root">${preview}</div><script defer src="study.js?v=${scriptVersion}"></script></body></html>`
  fs.writeFileSync(path.join(output, 'index.html'), html)
  fs.writeFileSync(path.join(output, 'manifest.json'), `${JSON.stringify({ status: 'direction-selected-preview-not-integrated', selectedDirection: 'pocket', appearance: ['day', 'night'], source: 'src/components/design/UiSystemStudy.tsx', styles: UI_SYSTEM_THEMES, pages: STUDY_PAGES, dialogs: ['keepsake', 'personality', 'settings'], storage: false }, null, 2)}\n`)
  fs.writeFileSync(path.join(output, 'README.md'), `# 像素界面系统提案\n\n用户已选定 **B 口袋犬舍**作为后续接入方向；A／C 保留作历史对照。当前先评审低饱和配色与夜间模式，尚未替换正式游戏。\n\n- 日间：柔雾苔绿、暖纸色卡片、分段状态条与实体键反馈。\n- 夜间：松烟色界面、清晰暖灰正文、浅苔绿主按钮；场景单独压暗，角色不压暗。\n- 标题栏月亮／太阳与设置中的“夜间模式”同步切换，网页工具栏也可对照。\n- 入口：\`index.html?view=solo&style=pocket&page=story\`，追加 \`&mode=night\` 查看夜间。\n\n故事、成长册、图鉴、档案、回忆物、性格和设置均可操作。选项只展示选中状态，不推进故事；设置开关不改变真实游戏；不读取或写入存档。\n\n- 源组件：\`src/components/design/UiSystemStudy.tsx\`\n- 通用样式：\`src/components/design/ui-system-studies.css\`\n- B 配色与夜间：\`src/components/design/ui-system-pocket.css\`\n- 原生像素 UI 图标：\`src/game/pixel-ui.ts\`，共 19 个，含月亮图标。\n- 插画复用当前 \`PixelSprite\` 角色、回忆物、勋章与场景；示例剧情使用已有 \`village-dew-mud\`，未新增剧情或机制。\n\n修改后统一运行 \`npm run export:art\`。配色与夜间评审后，生产接入仍需另行拆分页面、设置存储和双版本验收。\n`)
  console.log('已导出三套像素界面系统提案')
}

if (path.basename(process.argv[1] ?? '') === 'export-ui-system-studies.cjs') exportUiSystemStudies()
