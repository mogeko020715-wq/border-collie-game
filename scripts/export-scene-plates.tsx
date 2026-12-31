import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ScenePlatePreview from '../src/components/game/ScenePlatePreview'
import { createNewGame, HOME_META } from '../src/game/dog-story'
import type { HomeKey } from '../src/game/dog-story'
import { householdCompanionsFor } from '../src/game/dog-companions'

export function exportScenePlates() {
  const output = path.resolve('public/art/cg-archive/scene-plates')
  const homes: HomeKey[] = ['city', 'country', 'grassland']
  fs.mkdirSync(output, { recursive: true })
  execFileSync(path.resolve('node_modules/.bin/esbuild'), [
    'scripts/art-scene-plate-preview.tsx', '--bundle', '--minify', '--format=iife', '--platform=browser',
    '--define:import.meta.env.DEV=false', '--define:process.env.NODE_ENV="production"',
    `--outfile=${path.join(output, 'preview.js')}`,
  ], { stdio: 'pipe' })
  fs.copyFileSync('src/pages/DogGame.css', path.join(output, 'preview.css'))
  fs.copyFileSync('src/pages/DogGame.compat.css', path.join(output, 'preview.compat.css'))
  const previewStyles = `.scene-preview-controls{display:flex;align-items:center;gap:7px;margin:0 0 12px;flex-wrap:wrap}.scene-preview-controls button{min-height:38px;padding:7px 11px;border:1px solid #d8d0bc;border-radius:9px;color:#73766a;background:#fffdf7;font-size:11px;cursor:pointer}.scene-preview-controls button.active{border-color:#93a489;color:#405640;background:#e6ebdc}.scene-preview-controls span{margin-left:auto;color:#96917f;font-size:9px}.scene-preview-controls+ .relationship-photo-wrap{margin-top:0}.scene-plate-preview{padding-top:14px}.scene-plate-preview[data-embedded="true"]{padding-top:10px}.scene-plate-preview .relationship-photo-hint{margin-bottom:4px}`
  fs.appendFileSync(path.join(output, 'preview.css'), `\n${previewStyles}\n`)
  fs.appendFileSync(path.join(output, 'preview.compat.css'), `\n${previewStyles}\n`)
  for (const home of homes) {
    const game = { ...createNewGame(), lifeId: `scene-plate-${home}`, name: '芝麻', home, coat: 'blue-merle' as const, householdDogs: 2, householdCats: 0, litterTogether: false }
    const companion = householdCompanionsFor(game)[0]
    const interaction = { id: `${companion.id}:play`, companionId: companion.id, actionId: 'play' as const, age: 24, toyId: 'blue-bone' }
    const preview = renderToStaticMarkup(<ScenePlatePreview game={game} companion={companion} interaction={interaction} animate={false} />)
    const page = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${HOME_META[home].short} · 场景测试</title><link rel="stylesheet" href="preview.css"><link rel="stylesheet" href="preview.compat.css"><style>body{margin:0;background:#e9e5d9}.scene-plate-preview{height:auto;min-height:100vh;max-width:600px;margin:auto;padding:22px 14px 34px;border:0;border-radius:0;box-shadow:none}.scene-plate-preview[data-embedded="true"]{min-height:0;padding-top:10px}</style></head><body><main class="dog-game" id="root" data-home="${home}"><div class="dog-game-shell scene-plate-preview-host" data-phase="story"><div id="preview-root">${preview}</div></div><script defer src="preview.js"></script></main></body></html>`
    fs.writeFileSync(path.join(output, `${home}.html`), page)
  }
  const cards = homes.map(home => `<section class="scene-card"><div class="scene-heading"><div><span>${HOME_META[home].label}</span><h2>${home === 'city' ? '窗边的客厅' : home === 'country' ? '院子里的夕光' : '牧场与羊群'}</h2></div><a href="${home}.html">独立打开 →</a></div><p>${home === 'city' ? '地毯、沙发与玩具都在真实互动位置。' : home === 'country' ? '使用避开原图奔跑小狗的裁切，保留院落与水盆。' : '使用避开原图黑白小狗的裁切，保留木屋、羊群和远山。'}</p><iframe src="${home}.html?embed=1" title="${HOME_META[home].short}互动场景" loading="lazy"></iframe></section>`).join('')
  const html = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#eeeae0"><title>小狗在人间 · 三地场景测试</title><style>:root{color-scheme:light;--paper:#f8f4e9;--ink:#30372f;--muted:#73766a;--green:#566f56;--line:#d8d0bd}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:#e9e5dc;font-family:'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:1180px;margin:auto;padding:30px 20px 48px}a{color:var(--green)}.back{font-size:12px;text-decoration:none}.hero{padding:24px 0 18px}.eyebrow{color:var(--green);font-size:10px;letter-spacing:.16em}.hero h1{margin:8px 0 11px;font-family:'Songti SC',serif;font-size:clamp(29px,5vw,42px);font-weight:600}.hero p{max-width:770px;margin:0;color:var(--muted);font-size:13px;line-height:1.85}.notice{padding:12px 15px;border-left:2px solid #b59c73;color:#7b725f;background:rgba(248,244,233,.6);font-size:11px;line-height:1.8}.scene-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:24px}.scene-card{overflow:hidden;border:1px solid var(--line);border-radius:16px;background:var(--paper)}.scene-heading{display:flex;align-items:start;justify-content:space-between;gap:12px;padding:17px 16px 0}.scene-heading span{color:var(--muted);font-size:10px}.scene-heading h2{margin:4px 0 0;font-family:'Songti SC',serif;font-size:21px;font-weight:600}.scene-heading a{flex:none;margin-top:5px;font-size:10px}.scene-card>p{margin:9px 16px 12px;color:var(--muted);font-size:11px;line-height:1.65}.scene-card iframe{display:block;width:100%;height:430px;border:0;border-top:1px solid var(--line);background:#e9e5d9}.library-footer{margin-top:23px;color:var(--muted);font-size:10px;line-height:1.85}.library-footer code{padding:2px 4px;border-radius:4px;background:#e3dece}@media(max-width:980px){.scene-grid{grid-template-columns:1fr}.scene-card{max-width:600px;width:100%;margin:auto}.scene-card iframe{height:460px}}@media(max-width:480px){main{padding:22px 12px 40px}.hero h1{font-size:31px}.scene-card iframe{height:460px}}</style></head><body><main><a class="back" href="../art/game-assets/index.html">← 返回原图素材库</a><header class="hero"><span class="eyebrow">SCENE PLATES · PLAYABLE PREVIEW</span><h1>把小狗放进新的风景里。</h1><p>三地均由你提供的像素场景原画接入真实组件。点击“细腻背景／原像素背景”直接比较；点击照片可以翻到背面。角色、毛色、月龄、剧情与存档逻辑不变。</p><div class="notice">乡村与草原的互动底板使用裁切来避开原图自带的小狗；章节封面保留完整构图。原始 PNG 位于 <code>docs/design-previews/scene-plates/original/</code>，游戏加载优化后的 WebP。预览不读取或写入真实存档。</div></header><div class="scene-grid">${cards}</div><footer class="library-footer">城市客厅、乡村小院、草原牧场均为即梦归档预览；正式游戏使用原生像素场景。原始素材由即梦生成，像素角色与组件由本项目代码绘制。<br><a href="http://127.0.0.1:4185/">打开完整版游戏预览 →</a> · <a href="../art/pixel-game-assets/index.html">查看原生像素素材库 →</a></footer></main></body></html>`
  fs.writeFileSync(path.join(output, 'index.html'), html)
  fs.writeFileSync(path.join(output, 'README.md'), `# 三地场景测试\n\n这些 WebP 来自用户提供的即梦场景原画，并非本项目代码绘制。原始 PNG 位于 \`docs/design-previews/scene-plates/original/\`。\n\n- \`city-play.webp\`：完整城市客厅。\n- \`country-play.webp\`：乡村左侧院落裁切，避免重复使用原图奔跑的小狗。\n- \`grassland-play.webp\`：草原左侧牧场裁切，避免重复使用原图黑白小狗。\n- \`*-cover.webp\`：三地完整构图的章节封面。\n- \`index.html\`：真实组件的三地预览，支持细腻背景／原像素背景切换与照片翻面，不读写玩家存档。\n\n这些是即梦归档预览，正式游戏已恢复原生像素场景；此目录不参与正式资源加载。角色、剧情、选项、数值、存档结构不变。未提交或部署。\n`)
  console.log('已导出三地场景测试预览')
}
