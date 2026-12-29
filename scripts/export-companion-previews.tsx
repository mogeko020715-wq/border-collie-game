import fs from 'node:fs'
import path from 'node:path'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import DogFigure from '../src/components/game/DogFigure'
import KeepsakeArt from '../src/components/game/KeepsakeArt'
import PersonalitySymbol from '../src/components/game/PersonalitySymbol'
import { CompanionPortrait } from '../src/components/game/OpeningCompanions'
import { HomeLandscape } from '../src/components/game/KeepsakeIllustration'
import { householdCompanionsFor } from '../src/game/dog-companions'
import { createNewGame } from '../src/game/dog-story'

const output = path.resolve('docs/design-previews/companion')
fs.mkdirSync(output, { recursive: true })
const game = { ...createNewGame(), lifeId: 'preview-companion', name: '芝麻', home: 'city' as const, coat: 'blue-merle' as const, householdDogs: 2, householdCats: 0, litterTogether: false }
const companion = householdCompanionsFor(game)[0]
const INK = '#30372f'
const MUTED = '#73766a'
const GREEN = '#566f56'
const RED = '#a45242'

function markup(node: React.ReactNode) {
  return renderToStaticMarkup(node)
}
function nested(node: React.ReactNode, x: number, y: number, width: number, height: number) {
  const rendered = markup(node)
  const svg = rendered.startsWith('<svg') ? rendered : rendered.match(/<svg[\s\S]*?<\/svg>/)?.[0]
  if (!svg) throw new Error('嵌套素材没有输出 SVG')
  return svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${width}" height="${height}" `)
}
function text(x: number, y: number, value: string, size = 18, color = INK, font = 'PingFang SC', weight = '400') {
  return `<text x="${x}" y="${y}" fill="${color}" font-family="${font}" font-size="${size}" font-weight="${weight}">${value}</text>`
}
function shell(title: string, subtitle: string, body: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200"><rect width="900" height="1200" fill="#e9e4d8"/><rect x="30" y="30" width="840" height="1140" rx="20" fill="#f8f4e9" stroke="#dcd5c3" stroke-width="2"/>${text(62, 72, '小狗在人间 · 视觉效果评审', 15, GREEN)}${text(800, 72, '非上线稿', 14, MUTED, 'PingFang SC', '400')}${text(62, 139, title, 43, INK, 'Songti SC, STSong, serif', '700')}${text(62, 181, subtitle, 18, MUTED)}${body}</svg>`
}
function scene(y: number, children: string) {
  return `<svg x="60" y="${y}" width="780" height="400" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice">${markup(<HomeLandscape home="city" />)}</svg>${children}`
}

const pageBody = `
  ${scene(228, `${nested(<DogFigure name="芝麻" coat="blue-merle" stage="puppy" contextLabel="奶狗插画" />, 104, 267, 250, 250)}${nested(<CompanionPortrait companion={companion} />, 518, 286, 210, 210)}`)}
  <rect x="80" y="226" width="137" height="30" fill="#f8f4e9" opacity=".88"/>${text(91, 247, '家里 · 窗边', 13, GREEN)}
  <rect x="60" y="652" width="780" height="78" rx="14" fill="#eef0e4"/>
  ${text(84, 684, `${companion.name} · ${companion.breed}`, 24, INK, 'Songti SC, STSong, serif', '700')}${text(84, 713, '稳定家庭伙伴 · 同一份身份与形象', 14, MUTED)}
  <rect x="663" y="670" width="142" height="39" rx="19" fill="#dce5d4"/>${text(734, 696, '相处记录 1/3', 15, GREEN, 'PingFang SC', '600')}
  ${[
    ['邀请它拔河', '已完成 · 回看', 'playful', true],
    ['靠着它歇一会儿', '今天不比赛', 'attached', false],
    ['分享一件玩具', '把喜欢的也分给它', 'social', false],
  ].map(([label, hint, personality, completed], index) => {
    const y = 766 + index * 112
    return `<rect x="60" y="${y}" width="780" height="94" rx="14" fill="${completed ? GREEN : '#f1ebdc'}" stroke="${completed ? GREEN : '#dcd5c3'}"/><g transform="translate(88 ${y + 26})" color="${completed ? '#fffdf7' : GREEN}">${markup(<PersonalitySymbol personality={personality as 'playful' | 'attached' | 'social'} size={29} />)}</g>${text(145, y + 40, label, 22, completed ? '#fffdf7' : INK, 'Songti SC, STSong, serif', '700')}${text(145, y + 70, hint, 14, completed ? '#eef2e8' : MUTED)}${completed ? '<path d="m752 42 12 12 24-28" fill="none" stroke="#fffdf7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 766)"/>' : `<path d="m758 ${y + 38} 12 12-12 12" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}`
  }).join('')}
  ${text(450, 1141, '每次相处只记录一次，不刷亲密度，也不自动获得玩具', 14, MUTED, 'PingFang SC', '400')}`
fs.writeFileSync(path.join(output, '01-companion-page.svg'), shell('同住伙伴', '今天，想怎么相处？', pageBody))

const ceremonyBody = `
  <rect x="60" y="220" width="780" height="548" rx="10" fill="#e4e9dc"/>
  ${scene(220, `${nested(<DogFigure name="芝麻" coat="blue-merle" stage="puppy" contextLabel="第一次共同玩耍" />, 91, 325, 280, 280)}${nested(<CompanionPortrait companion={companion} />, 524, 350, 230, 230)}${nested(<KeepsakeArt id="和前辈共享的塑料骨头" />, 384, 473, 132, 132)}`)}
  <rect x="82" y="240" width="162" height="31" fill="#f8f4e9" opacity=".88"/>${text(94, 262, '第一次共同玩耍', 14, GREEN)}
  <path d="M360 621q90 20 180 0" fill="none" stroke="#f8f4e9" stroke-width="3" opacity=".55"/>
  ${text(450, 818, '骨头的一头是你，另一头是我', 27, INK, 'Songti SC, STSong, serif', '700')}
  ${text(450, 858, `芝麻 × ${companion.name} · 1 月龄`, 16, MUTED, 'PingFang SC', '400')}
  <rect x="60" y="916" width="780" height="84" rx="14" fill="${GREEN}"/>${text(450, 968, '收好这张回忆', 23, '#fffdf7', 'PingFang SC', '600')}
  ${text(450, 1051, '以后，也一起玩', 18, GREEN, 'PingFang SC', '600')}
  ${text(450, 1113, '第一次以照片仪式展示，之后收进关系相册', 14, MUTED, 'PingFang SC', '400')}`
fs.writeFileSync(path.join(output, '02-first-play-ceremony.svg'), shell('第一次一起玩耍', '前辈把塑料骨头的另一头，也交给了你。', ceremonyBody))

const albumBody = `
  <rect x="60" y="226" width="486" height="434" rx="12" fill="#fffaf0" stroke="#d8cfba" stroke-width="2"/>
  ${scene(246, `${nested(<DogFigure name="芝麻" coat="blue-merle" stage="puppy" contextLabel="关系相册插画" />, 91, 315, 220, 220)}${nested(<CompanionPortrait companion={companion} />, 347, 338, 185, 185)}`)}
  ${text(88, 614, '再次相遇', 23, INK, 'Songti SC, STSong, serif', '700')}${text(88, 642, '门一响，我们都抬头了', 14, MUTED)}
  <rect x="577" y="226" width="263" height="434" rx="12" fill="#eee5d2"/>
  ${text(601, 264, '照片背注', 15, RED)}${text(601, 310, '上一次', 14, MUTED)}${text(601, 348, '你把玩具', 20, INK, 'Songti SC, STSong, serif', '700')}${text(601, 384, '推到门口。', 20, INK, 'Songti SC, STSong, serif', '700')}
  <path d="M601 414h192" stroke="#c6ad7e" stroke-width="2"/>${text(601, 450, '这次回来，它先把', 15, MUTED)}${text(601, 480, '玩具叼回你脚边。', 15, MUTED)}
  <rect x="60" y="692" width="780" height="138" rx="14" fill="#e8ede1"/>
  ${text(86, 733, '形成默契', 24, INK, 'Songti SC, STSong, serif', '700')}${text(86, 773, '这一次，我们走得刚刚好。', 17, MUTED)}
  <path d="M96 894h708" stroke="#c6cbb8" stroke-width="3"/>
  ${[['28 月龄', '第一次分别'], ['34 月龄', '再次相遇'], ['42 月龄', '形成默契']].map(([age, label], index) => {
    const x = 105 + index * 250
    return `<circle cx="${x}" cy="894" r="9" fill="${GREEN}"/>${text(x, 936, age, 14, RED)}${text(x, 974, label, 19, INK, 'Songti SC, STSong, serif', '700')}`
  }).join('')}
  ${text(450, 1062, '关系不由点击次数命名，只由真实经历组成', 15, MUTED, 'PingFang SC', '400')}`
fs.writeFileSync(path.join(output, '03-relationship-album.svg'), shell('我们的相处相册', '同一只小狗，同一位前辈，慢慢熟悉。', albumBody))

const html = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>同住伙伴视觉效果评审</title><style>*{box-sizing:border-box}body{margin:0;background:#e9e5d9;color:#30372f;font-family:'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:940px;margin:auto;padding:28px 18px 50px}h1{font-family:'Songti SC',serif;font-size:28px}p{color:#73766a;line-height:1.8;font-size:13px}a{color:#566f56}section{margin:25px 0}h2{font-family:'Songti SC',serif;font-size:22px}img{display:block;width:100%;height:auto;border-radius:16px;box-shadow:0 12px 28px rgba(69,58,38,.1)}.download{display:inline-block;margin-top:10px;font-size:13px}nav{margin-bottom:18px;font-size:13px}.notice{padding:14px 16px;border:1px solid #d9c69d;border-radius:10px;background:#f8f4e9}</style></head><body><main><nav>视觉效果评审 · 非上线稿</nav><h1>同住伙伴：从功能列表到共同回忆</h1><p class="notice">这三张图只用于确认视觉方向，尚未接入游戏，也不会上传或发布。请重点看信息层级、画面比例、玩具动作与仪式节奏。</p>${[['01-companion-page','01 · 同住伙伴相处页'],['02-first-play-ceremony','02 · 第一次共同玩耍仪式'],['03-relationship-album','03 · 关系相册与照片背注']].map(([file,title]) => `<section><h2>${title}</h2><img src="${file}.svg" alt="${title}"><a class="download" href="${file}.svg" download>下载 SVG 效果图</a></section>`).join('')}</main></body></html>`
fs.writeFileSync(path.join(output, 'index.html'), html)
console.log(`已生成 3 张伙伴效果图至 ${output}`)
