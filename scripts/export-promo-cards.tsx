import fs from 'node:fs'
import path from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { PromoCoverCard, PromoGrowthCard, PromoScenesCard } from '../src/components/promo/PromoCards'

const outputDirectory = path.resolve('public/art/promo')
fs.mkdirSync(outputDirectory, { recursive: true })
const cards = [
  { id: 'cover', title: '主封面 · 把每一次相处，都收进成长里', node: <PromoCoverCard /> },
  { id: 'scenes', title: '场景互动 · 一起玩，才有家的感觉', node: <PromoScenesCard /> },
  { id: 'growth', title: '成长收藏 · 你变成什么样的小狗了？', node: <PromoGrowthCard /> },
]

for (const card of cards) {
  const markup = renderToStaticMarkup(card.node)
  if (!markup.startsWith('<svg')) throw new Error(`${card.id} 没有输出 SVG`)
  fs.writeFileSync(path.join(outputDirectory, `${card.id}.svg`), `${markup.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')}\n`)
}
fs.writeFileSync(path.join(outputDirectory, 'manifest.json'), `${JSON.stringify({ width: 1800, height: 2400, displayWidth: 900, displayHeight: 1200, cards: cards.map(({ id, title }) => ({ id, title, svg: `${id}.svg`, png: `${id}.png` })) }, null, 2)}\n`)
const html = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>小狗在人间 · 宣发图</title><style>*{box-sizing:border-box}body{margin:0;background:#e7e1d5;color:#344238;font-family:'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:960px;margin:auto;padding:28px 18px 48px}h1{font-family:'Songti SC',serif;font-size:29px}p{color:#73766a;font-size:13px;line-height:1.8}a{color:#596f55}nav{margin-bottom:18px;font-size:13px}section{margin-top:28px}h2{font-family:'Songti SC',serif;font-size:20px}img{display:block;width:100%;height:auto;border-radius:8px;box-shadow:0 14px 36px rgba(55,48,34,.13)}a.download{display:inline-block;margin-top:10px;font-size:13px}</style></head><body><main><nav><a href="../game-assets/index.html">← 返回素材库</a></nav><h1>小狗在人间 · 宣发图</h1><p>1800×2400 高清竖版，使用真实游戏素材与本次更新内容制作。SVG 可继续编辑，高清 PNG 可直接用于发帖。</p>${cards.map(card => `<section><h2>${card.title}</h2><img src="${card.id}.svg" alt="${card.title}"><a class="download" href="${card.id}.svg" download>下载 SVG</a> · <a class="download" href="${card.id}.png" download>下载 PNG</a></section>`).join('')}</main></body></html>`
fs.writeFileSync(path.join(outputDirectory, 'index.html'), html)
console.log(`已导出 ${cards.length} 张宣发 SVG 至 ${outputDirectory}`)
