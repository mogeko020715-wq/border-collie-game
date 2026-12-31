import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import KeepsakeArt from '../src/components/game/KeepsakeArt'
import KeepsakePersonalityArt from '../src/components/game/KeepsakePersonalityArt'
import DogFigure from '../src/components/game/DogFigure'
import { CompanionPortrait } from '../src/components/game/OpeningCompanions'
import { HomeLandscape } from '../src/components/game/KeepsakeIllustration'
import CompanionPlayLandscape from '../src/components/game/CompanionPlayLandscape'
import ScenePlatePreview from '../src/components/game/ScenePlatePreview'
import AchievementBadge from '../src/components/game/AchievementBadge'
import AvatarFrameArt from '../src/components/game/AvatarFrameArt'
import { exportAvatarStyleStudies } from './export-avatar-style-studies'
import { exportPixelGameAssets } from './export-pixel-game-assets'
import { exportScenePlates } from './export-scene-plates'
import { exportBirthScenes } from './export-birth-scenes'
import { exportProtagonistRefinement } from './export-protagonist-refinement'
import { exportCgGrainStudy } from './export-cg-grain-study'
import { exportStoryScenes } from './export-story-scenes'
import { exportUiSystemStudies } from './export-ui-system-studies'
import { CompanionPropSvg } from '../src/components/game/CompanionPropArt'
import { FullVersionEarlyStoriesCard, FullVersionJourneyCard, FullVersionOverviewCard } from '../src/components/game/FullVersionInfoCards'
import { KEEPSAKES } from '../src/game/dog-keepsakes'
import { COAT_META, HOME_META, PERSONALITY_KEYS, PERSONALITY_META, createNewGame } from '../src/game/dog-story'
import type { CoatKey, HomeKey } from '../src/game/dog-story'
import { householdCompanionsFor } from '../src/game/dog-companions'
import type { HouseholdCompanion } from '../src/game/dog-companions'
import { GROWTH_STAGES } from '../src/game/dog-growth'
import { AVATAR_FRAMES } from '../src/game/dog-avatar-frames'

const outputDirectory = path.resolve('public/art/game-assets')
const keepsakeFiles: Record<string, string> = {
  '一颗小小的乳牙': 'tooth',
  '一小袋春天的绒毛': 'spring-fur',
  '一撮初春的羊毛': 'lamb-wool',
  '第一只小黄鸭': 'duck',
  '第一只漏食球': 'food-ball',
  '前辈让出来的小黄鸭': 'shared-duck',
  '和前辈共享的塑料骨头': 'shared-plastic-bone',
  '好朋狗送的树枝': 'branch',
  '一根大鹅的羽毛': 'feather',
  '牧场学徒牌': 'apprentice-badge',
  '蓝陨云朵照片': 'blue-merle-photo',
  '巧克力鼻子特写': 'chocolate-nose-photo',
  '“金色柯基”认证照': 'golden-corgi-photo',
  '熊猫狗画像': 'panda-drawing',
  '会响的绿恐龙': 'green-dino',
  '软软的护肘衣': 'elbow-jacket',
  '下班后的旧网球': 'off-duty-tennis',
  '塑料雨衣': 'bag-raincoat',
}
const companionFiles: Record<string, string> = {
  '比格': 'beagle',
  '田园犬': 'native-dog',
  '边境牧羊犬': 'border-collie',
  '布偶': 'ragdoll',
  '银渐层': 'silver-cat',
  '中华田园大白猫': 'white-cat',
}
const coats = Object.keys(COAT_META) as CoatKey[]
const homes = Object.keys(HOME_META) as HomeKey[]
const protagonistSourceDirectory = path.resolve('public/art/cg-archive/protagonist')
const protagonistRuntimeDirectory = path.resolve('public/art/cg-archive/protagonist-runtime')
const protagonistManifest = JSON.parse(fs.readFileSync(path.join(protagonistSourceDirectory, 'manifest.json'), 'utf8')) as {
  variants: { file: string }[]
  assets: { pose: string; size: [number, number] }[]
}
fs.mkdirSync(protagonistRuntimeDirectory, { recursive: true })
for (const variant of protagonistManifest.variants) {
  const target = path.join(protagonistRuntimeDirectory, variant.file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.copyFileSync(path.join(protagonistSourceDirectory, variant.file), target)
}

for (const directory of ['keepsakes', 'personalities', 'dogs', 'growth', 'companions', 'scenes', 'play-scenes', 'full-version', 'achievements', 'avatar-frames']) {
  fs.rmSync(path.join(outputDirectory, directory), { recursive: true, force: true })
}
fs.mkdirSync(outputDirectory, { recursive: true })

function outerSvg(markup: string) {
  const start = markup.indexOf('<svg')
  if (start < 0) return undefined
  let depth = 0
  for (const tag of markup.slice(start).matchAll(/<svg\b[^>]*>|<\/svg>/g)) {
    if (tag[0].startsWith('</svg>')) {
      depth -= 1
      if (depth === 0) return markup.slice(start, start + (tag.index ?? 0) + tag[0].length)
    } else if (!tag[0].endsWith('/>')) {
      depth += 1
    }
  }
  return undefined
}

function svgFrom(node: React.ReactNode) {
  const markup = renderToStaticMarkup(node)
  const imageSource = markup.match(/<img\b[^>]*\bsrc="([^"]+)"/)?.[1]
  if (imageSource) {
    const imagePath = imageSource.startsWith('/') ? path.resolve('public', `.${imageSource}`) : path.resolve(outputDirectory, imageSource)
    const pose = path.basename(imagePath, path.extname(imagePath))
    const size = protagonistManifest.assets.find(asset => asset.pose === pose)?.size
    if (!size) throw new Error(`缺少主角图片尺寸：${imageSource}`)
    const data = fs.readFileSync(imagePath).toString('base64')
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size[0]} ${size[1]}"><image width="${size[0]}" height="${size[1]}" href="data:image/webp;base64,${data}" /></svg>`
  }
  const svg = markup.startsWith('<svg') ? markup : outerSvg(markup)
  if (!svg) throw new Error('组件没有输出 SVG 或可嵌入图片')
  return svg.includes('xmlns=') ? svg : svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
}

function writeAsset(relativePath: string, svg: string) {
  const target = path.join(outputDirectory, relativePath)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, `${svg}\n`)
}

function figure(relativePath: string, title: string, subtitle = '') {
  return `<figure><img src="${relativePath}" alt="${title}" loading="lazy"><figcaption><strong>${title}</strong>${subtitle ? `<span>${subtitle}</span>` : ''}</figcaption></figure>`
}

for (const keepsake of KEEPSAKES) {
  const file = keepsakeFiles[keepsake.id]
  if (!file) throw new Error(`缺少回忆物文件名：${keepsake.id}`)
  writeAsset(`keepsakes/${file}.svg`, svgFrom(<KeepsakeArt id={keepsake.id} />))
}

for (const personality of PERSONALITY_KEYS) {
  for (const coat of coats) {
    writeAsset(`personalities/${personality}-${coat}.svg`, svgFrom(<KeepsakePersonalityArt name="芝麻" coat={coat} personality={personality} />))
  }
}

for (const coat of coats) {
  writeAsset(`dogs/${coat}.svg`, svgFrom(<DogFigure name="芝麻" coat={coat} contextLabel="完整插画" />))
}
const growthStages = ['puppy', 'young', 'adult'] as const
for (const stage of growthStages) {
  for (const coat of coats) {
    writeAsset(`growth/${stage}-${coat}.svg`, svgFrom(<DogFigure name="芝麻" coat={coat} stage={stage} contextLabel={`${stage}阶段插画`} />))
  }
}

const companions = new Map<string, HouseholdCompanion>()
for (const home of homes) {
  for (let index = 0; index < 40 && companions.size < Object.keys(companionFiles).length; index += 1) {
    const game = { ...createNewGame(), lifeId: `art-${home}-${index}`, home, householdDogs: 2, householdCats: 1, litterTogether: false }
    for (const companion of householdCompanionsFor(game)) {
      if (!companions.has(companion.breed)) companions.set(companion.breed, companion)
    }
  }
}
for (const [breed, file] of Object.entries(companionFiles)) {
  const companion = companions.get(breed)
  if (!companion) throw new Error(`无法生成伙伴：${breed}`)
  writeAsset(`companions/${file}.svg`, svgFrom(<CompanionPortrait companion={companion} />))
}
for (const home of homes) {
  writeAsset(`scenes/${home}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420">${renderToStaticMarkup(<HomeLandscape home={home} />)}</svg>`)
  writeAsset(`play-scenes/${home}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300">${renderToStaticMarkup(<CompanionPlayLandscape home={home} />)}</svg>`)
}
writeAsset('full-version/overview.svg', svgFrom(<FullVersionOverviewCard />))
writeAsset('full-version/journey.svg', svgFrom(<FullVersionJourneyCard />))
writeAsset('full-version/early-stories.svg', svgFrom(<FullVersionEarlyStoriesCard />))
for (const stage of GROWTH_STAGES) {
  for (const unlocked of [true, false]) {
    writeAsset(`achievements/${stage.id}-${unlocked ? 'unlocked' : 'locked'}.svg`, svgFrom(<AchievementBadge stage={stage} unlocked={unlocked} />))
  }
}
for (const frame of AVATAR_FRAMES) {
  writeAsset(`avatar-frames/${frame.id}.svg`, svgFrom(<AvatarFrameArt frameId={frame.id} />))
}
for (const kind of ['cloth-doll', 'fish'] as const) {
  writeAsset(`props/${kind}.svg`, svgFrom(<CompanionPropSvg kind={kind} />))
}
const svgAssetCount = KEEPSAKES.length + PERSONALITY_KEYS.length * coats.length + coats.length + growthStages.length * coats.length + companions.size + homes.length * 2 + GROWTH_STAGES.length * 2 + AVATAR_FRAMES.length + 2 + 3

const simpleAnimationPreviews = [
  { id: 'name-wait', title: '同住伙伴 · 等名字', category: '主线互动', file: 'name-wait-activity.html', description: '在软垫上等名字，或先玩漏食玩具。' },
  { id: 'cat-approach', title: '猫伙伴 · 安静接近', category: '主线互动', file: 'cat-approach-activity.html', description: '调整布偶和距离，让猫自己决定靠近或留在高处。' },
  { id: 'owner-touch', title: '独宠日常 · 摸摸的位置', category: '主线互动', file: 'owner-touch-activity.html', description: '选择下巴、耳后、背部，或随时停止。' },
]
const animationPreviews = [
  { id: 'dog-tug-activity', title: '狗前辈 · 一起拔河', category: '主线互动', file: 'dog-tug-activity.html', description: '拖拽骨头或使用按钮，体验拉扯、松手和收尾。' },
  ...simpleAnimationPreviews,
  { id: 'companion-props', title: '猫伙伴 · 布偶与小鱼干', category: '伙伴道具', file: 'companion-props.html', description: '切换互动与照片月龄，检查真实道具、历史体型和照片背面。' },
  { id: 'keepsake-motions', title: '回忆物 · 四位新成员', category: '回忆物动效', file: 'keepsake-motions.html', description: '点击绿恐龙、护肘衣、旧网球和塑料雨衣，查看独立原画与单次小动作。' },
  { id: 'demo-ending', title: '两岁结局 · B 版旅程分流', category: '结局互动', file: 'demo-ending.html', description: '使用正式告别页与旅程选择层；三步旅程、纪念入口和继续失败回退均可操作，不读写真实存档。' },
  ...homes.map(home => ({ id: `playground-${home}`, title: `${HOME_META[home].short} · 玩耍与照片`, category: '场景动效', file: `playground-${home}.html`, description: '播放双方拉扯，点击照片查看背面。' })),
]
const manifest = {
  source: 'src/components/game/',
  keepsakes: KEEPSAKES.map(item => ({ id: item.id, file: `keepsakes/${keepsakeFiles[item.id]}.svg` })),
  personalities: PERSONALITY_KEYS.flatMap(personality => coats.map(coat => ({ personality, coat, file: `personalities/${personality}-${coat}.svg` }))),
  dogs: coats.map(coat => ({ coat, file: `dogs/${coat}.svg` })),
  growth: growthStages.flatMap(stage => coats.map(coat => ({ stage, coat, file: `growth/${stage}-${coat}.svg` }))),
  companions: Object.entries(companionFiles).map(([breed, file]) => ({ breed, file: `companions/${file}.svg` })),
  scenes: homes.map(home => ({ home, file: `scenes/${home}.svg` })),
  playScenes: homes.map(home => ({ home, file: `play-scenes/${home}.svg` })),
  fullVersionInfo: ['overview', 'journey', 'early-stories'].map(id => ({ id, file: `full-version/${id}.svg` })),
  achievements: GROWTH_STAGES.flatMap(stage => [true, false].map(unlocked => ({ stage: stage.id, unlocked, file: `achievements/${stage.id}-${unlocked ? 'unlocked' : 'locked'}.svg` }))),
  avatarFrames: AVATAR_FRAMES.map(frame => ({ id: frame.id, file: `avatar-frames/${frame.id}.svg` })),
  companionProps: ['cloth-doll', 'fish'].map(id => ({ id, file: `props/${id}.svg` })),
  animationPreviews,
  storyScenePreview: { file: '../story-scenes/index.html', count: 52, status: 'candidates-not-integrated' },
}
fs.writeFileSync(path.join(outputDirectory, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)

const sections = [
  [`回忆物 · ${KEEPSAKES.length}`, KEEPSAKES.map(item => figure(`keepsakes/${keepsakeFiles[item.id]}.svg`, item.id, item.category)).join('')],
  ['性格小像 · 8 种性格 × 4 种毛色', PERSONALITY_KEYS.flatMap(personality => coats.map(coat => figure(`personalities/${personality}-${coat}.svg`, PERSONALITY_META[personality].title, COAT_META[coat].label))).join('')],
  ['完整边牧 · 4 种毛色', coats.map(coat => figure(`dogs/${coat}.svg`, COAT_META[coat].label)).join('')],
  ['成长形象 · 3 阶段 × 4 种毛色', growthStages.flatMap(stage => coats.map(coat => figure(`growth/${stage}-${coat}.svg`, `${stage === 'puppy' ? '奶狗' : stage === 'young' ? '幼犬' : '成年'}`, COAT_META[coat].label))).join('')],
  ['家庭伙伴 · 6', [...companions.values()].sort((left, right) => left.breed.localeCompare(right.breed, 'zh-CN')).map(companion => figure(`companions/${companionFiles[companion.breed]}.svg`, companion.name, companion.breed)).join('')],
  ['伙伴道具 · 2', [figure('props/cloth-doll.svg', '猫伙伴的布偶', '玩布偶与猫主线共用'), figure('props/fish.svg', '一碗小鱼干', '送礼动作与照片共用')].join('')],
  ['出生地场景 · 3', homes.map(home => figure(`scenes/${home}.svg`, HOME_META[home].label)).join('')],
  ['玩耍地点 · 3', homes.map(home => figure(`play-scenes/${home}.svg`, `${HOME_META[home].short}的玩耍地点`, home === 'city' ? '客厅' : home === 'country' ? '院子' : '牧场')).join('')],
  ['成长勋章 · 5 阶段 × 2 状态', GROWTH_STAGES.flatMap(stage => [true, false].map(unlocked => figure(`achievements/${stage.id}-${unlocked ? 'unlocked' : 'locked'}.svg`, stage.achievement.title, `${stage.label} · ${unlocked ? '已解锁' : '未解锁'}`))).join('')],
  ['成就头像框 · 5', AVATAR_FRAMES.map(frame => figure(`avatar-frames/${frame.id}.svg`, `${frame.label}头像框`, '细线圆环与阶段标记')).join('')],
]
const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>小狗在人间 · 原图素材库</title>
<style>
:root{color-scheme:light;--paper:#f8f4e9;--ink:#30372f;--muted:#73766a;--green:#566f56;--line:#dcd5c3}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:#e9e5d9;font-family:'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:1180px;margin:auto;padding:34px 22px 60px}header{margin-bottom:30px;padding:28px;border:1px solid var(--line);border-radius:18px;background:var(--paper)}h1{margin:0 0 10px;font-family:'Songti SC',serif;font-size:30px}header p{margin:6px 0;color:var(--muted);font-size:13px;line-height:1.8}code{padding:2px 5px;border-radius:4px;background:#eee7d6;font-size:12px}section{margin-top:30px}h2{margin:0 0 13px;font-family:'Songti SC',serif;font-size:21px;font-weight:600}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:13px}figure{display:flex;flex-direction:column;margin:0;overflow:hidden;border:1px solid var(--line);border-radius:12px;background:var(--paper)}figure img{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#f1ebdd}figcaption{padding:10px 11px 12px}figcaption strong,figcaption span{display:block}figcaption strong{font-family:'Songti SC',serif;font-size:14px;line-height:1.45}figcaption span{margin-top:3px;color:var(--muted);font-size:10px;line-height:1.5}footer{margin-top:32px;color:var(--muted);font-size:11px;line-height:1.8}@media(max-width:480px){main{padding:18px 14px 40px}header{padding:20px}h1{font-size:25px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}figcaption{padding:8px}figcaption strong{font-size:12px}}
</style>
</head>
<body><main>
<header><h1>小狗在人间 · 原图素材库</h1><p>共 ${svgAssetCount} 张独立 SVG。由游戏内同一套组件直接导出，不是效果截图，也不包含动画播放。</p><p>重新生成：<code>npm run export:art</code> · 文件清单：<code>manifest.json</code></p><p><a href="animations.html">浏览动画与互动预览 →</a></p><p><a href="full-version.html">查看完整版内容图鉴 →</a></p><p><a href="../promo/index.html">查看本次更新宣发图 →</a></p><p><a href="../avatar-style-studies/index.html">头像风格研究室（设计提案，未接入游戏） →</a></p><p><a href="../pixel-game-assets/index.html">像素伙伴完整素材库（102 张原生像素＋3 张信息卡） →</a></p><p><a href="../story-scenes/index.html">诊所／新窝／洗澡中性场景（52 张候选，未接入剧情） →</a></p><p><a href="../cg-archive/scene-plates/index.html">即梦场景归档对照 →</a></p><p><a href="../ui-system-studies/index.html">像素界面系统（B 已选定，日夜预览） →</a></p><p><a href="../cg-archive/birth-scenes/index.html">即梦出生 CG 归档 →</a></p><p><a href="../cg-archive/protagonist/index.html">即梦主角归档对照 →</a></p><p><a href="../cg-archive/index.html">即梦素材归档总目录（只读参考） →</a></p><p><a href="../cg-archive/grain-study/index.html">颗粒后处理试验归档 →</a></p></header>
${sections.map(([title, content]) => `<section><h2>${title}</h2><div class="grid">${content}</div></section>`).join('\n')}
<footer>源码：<code>src/components/game/</code>。修改原组件后重新导出，避免本目录与游戏画面不一致。</footer>
</main></body></html>`
fs.writeFileSync(path.join(outputDirectory, 'index.html'), html)

const featuredAnimation = animationPreviews[0]
const activityAnimations = animationPreviews.filter(item => item.category === '主线互动').slice(1)
const propAnimations = animationPreviews.filter(item => item.category === '伙伴道具')
const keepsakeAnimations = animationPreviews.filter(item => item.category === '回忆物动效')
const endingAnimations = animationPreviews.filter(item => item.category === '结局互动')
const sceneAnimations = animationPreviews.filter(item => item.category === '场景动效')
const animationsHtml = `<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>小狗在人间 · 动画与互动</title>
<style>
:root{color-scheme:light;--paper:#f8f4e9;--ink:#30372f;--muted:#73766a;--green:#566f56;--line:#dcd5c3}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:#e9e5d9;font-family:'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:1160px;margin:auto;padding:28px 20px 50px}a{color:var(--green)}nav{margin-bottom:18px;font-size:12px}header{max-width:720px;margin-bottom:24px}header>span{color:var(--muted);font-size:10px;letter-spacing:.14em}h1{margin:6px 0 10px;font-family:'Songti SC',serif;font-size:30px}header p{margin:0;color:var(--muted);font-size:13px;line-height:1.8}h2{margin:0 0 12px;font-family:'Songti SC',serif;font-size:21px}.animation-card{overflow:hidden;border:1px solid var(--line);border-radius:16px;background:var(--paper)}.animation-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:16px 17px 13px}.animation-heading span{color:var(--muted);font-size:10px;letter-spacing:.08em}.animation-heading h3{margin:4px 0 0;font-family:'Songti SC',serif;font-size:20px}.animation-heading a{flex:none;margin-top:5px;font-size:11px}.animation-description{margin:0;padding:0 17px 14px;color:var(--muted);font-size:12px;line-height:1.7}.animation-frame{display:block;width:100%;height:610px;border:0;border-top:1px solid var(--line);background:#e9e5d9}.featured{max-width:660px;margin:0 auto 30px}.featured .animation-frame{height:640px}.scene-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.scene-grid .animation-heading{display:block}.scene-grid .animation-heading a{display:inline-block;margin-top:8px}.scene-grid .animation-frame{height:540px}.activity-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:28px}.activity-grid .animation-heading{display:block}.activity-grid .animation-heading a{display:inline-block;margin-top:8px}.activity-grid .animation-frame{height:690px}.prop-grid{grid-template-columns:minmax(0,560px)}.prop-grid .animation-frame{height:620px}.library-note{margin:24px 0 0;padding:14px 16px;border:1px solid var(--line);border-radius:12px;color:var(--muted);background:rgba(248,244,233,.7);font-size:11px;line-height:1.8}footer{margin-top:20px;color:var(--muted);font-size:11px;line-height:1.8}@media(max-width:900px){.scene-grid,.activity-grid{grid-template-columns:1fr}.scene-grid .animation-card,.activity-grid .animation-card{max-width:560px;width:100%;margin:auto}}@media(max-width:560px){main{padding:20px 12px 36px}h1{font-size:25px}.animation-frame,.featured .animation-frame{height:640px}.scene-grid .animation-frame{height:570px}.animation-heading h3{font-size:18px}}
</style></head><body><main>
<nav><a href="index.html">← 返回原图素材库</a></nav>
<header><span>MOTION & INTERACTION</span><h1>动画与互动</h1><p>当前 ${animationPreviews.filter(item => item.category === '主线互动').length} 组主线互动、${sceneAnimations.length} 组地区动效、${propAnimations.length} 组伙伴道具、${keepsakeAnimations.length} 组回忆物动效、${endingAnimations.length} 组结局互动。全部来自游戏的真实组件与当前样式，可以在页面内直接操作；不会读取或写入真实存档。</p></header>
<section class="animation-card featured" aria-labelledby="featured-title">
<div class="animation-heading"><div><span>${featuredAnimation.category}</span><h3 id="featured-title">${featuredAnimation.title}</h3></div><a href="${featuredAnimation.file}">单独打开 →</a></div>
<p class="animation-description">${featuredAnimation.description}</p>
<iframe class="animation-frame" src="${featuredAnimation.file}?embed=1" title="${featuredAnimation.title}互动预览"></iframe>
</section>
<h2>结局与下一段旅程</h2>
<div class="activity-grid prop-grid">${endingAnimations.map(item => `<section class="animation-card"><div class="animation-heading"><div><span>${item.category}</span><h3>${item.title}</h3></div><a href="${item.file}">单独打开 →</a></div><p class="animation-description">${item.description}</p><iframe class="animation-frame" loading="lazy" src="${item.file}?embed=1" title="${item.title}互动预览"></iframe></section>`).join('')}</div>
<h2>更多同住互动</h2>
<div class="activity-grid">${activityAnimations.map(item => `<section class="animation-card"><div class="animation-heading"><div><span>${item.category}</span><h3>${item.title}</h3></div><a href="${item.file}">单独打开 →</a></div><p class="animation-description">${item.description}</p><iframe class="animation-frame" loading="lazy" src="${item.file}?embed=1" title="${item.title}互动预览"></iframe></section>`).join('')}</div>
<h2>伙伴道具与旧互动</h2>
<div class="activity-grid prop-grid">${propAnimations.map(item => `<section class="animation-card"><div class="animation-heading"><div><span>${item.category}</span><h3>${item.title}</h3></div><a href="${item.file}">单独打开 →</a></div><p class="animation-description">${item.description}</p><iframe class="animation-frame" loading="lazy" src="${item.file}?embed=1" title="${item.title}互动预览"></iframe></section>`).join('')}</div>
<h2>回忆物的小动作</h2>
<div class="activity-grid prop-grid">${keepsakeAnimations.map(item => `<section class="animation-card"><div class="animation-heading"><div><span>${item.category}</span><h3>${item.title}</h3></div><a href="${item.file}">单独打开 →</a></div><p class="animation-description">${item.description}</p><iframe class="animation-frame" loading="lazy" src="${item.file}?embed=1" title="${item.title}互动预览"></iframe></section>`).join('')}</div>
<h2>三地玩耍与照片翻转</h2>
<div class="scene-grid">${sceneAnimations.map(item => `<section class="animation-card"><div class="animation-heading"><div><span>${item.category}</span><h3>${item.title}</h3></div><a href="${item.file}">单独打开 →</a></div><p class="animation-description">${item.description}</p><iframe class="animation-frame" loading="lazy" src="${item.file}?embed=1" title="${item.title}互动预览"></iframe></section>`).join('')}</div>
<p class="library-note">动画只响应操作，不在页面里自动轮播。系统开启“减少动态效果”时会取消位移动画，按钮和照片翻转仍可使用。无法触发时也可以观看<a href="play-rework.mp4">真实拉扯录屏</a>。</p>
<footer>新增动画时，在 <code>scripts/export-art-assets.tsx</code> 的 <code>animationPreviews</code> 登记，再运行 <code>npm run export:art</code>，本页、清单和原图入口会一起更新。</footer>
</main></body></html>`
fs.writeFileSync(path.join(outputDirectory, 'animations.html'), animationsHtml)

const fullVersionHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>完整版内容图鉴</title><style>*{box-sizing:border-box}body{margin:0;background:#e9e5d9;color:#30372f;font-family:'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:940px;margin:auto;padding:28px 18px 50px}h1{font-family:'Songti SC',serif;font-size:28px}p{color:#73766a;font-size:13px;line-height:1.8}a{color:#566f56}section{margin:24px 0}h2{font-family:'Songti SC',serif;font-size:21px}img{display:block;width:100%;height:auto;border-radius:18px;box-shadow:0 12px 30px rgba(69,58,38,.09)}.download{display:inline-block;margin-top:10px;font-size:13px}nav{margin-bottom:18px;font-size:13px}@media(max-width:480px){main{padding:18px 12px 36px}h1{font-size:24px}}</style></head><body><main><nav><a href="index.html">← 返回原图素材库</a></nav><h1>完整版内容图鉴</h1><p>以当前上传文件 red_app/l4jG… 为准。三张图分别阅读，避免把版本说明挤成一张长图。</p>${[['overview','版本差异'],['journey','两岁后十二段主线'],['early-stories','两岁内新增与跨年龄呼应']].map(([id, title]) => `<section><h2>${title}</h2><img src="full-version/${id}.svg" alt="${title}"><a class="download" href="full-version/${id}.svg" download>下载 SVG 原图</a></section>`).join('')}</main></body></html>`
fs.writeFileSync(path.join(outputDirectory, 'full-version.html'), fullVersionHtml)

for (const home of homes) {
  const game = { ...createNewGame(), lifeId: `playground-${home}`, name: '芝麻', home, coat: 'blue-merle' as const, householdDogs: 2, householdCats: 0, litterTogether: false }
  const companion = householdCompanionsFor(game)[0]
  const interaction = { id: `${companion.id}:play`, companionId: companion.id, actionId: 'play' as const, age: 1, toyId: 'blue-bone' }
  const photo = renderToStaticMarkup(<ScenePlatePreview game={game} companion={companion} interaction={interaction} animate={false} />)
  const navigation = homes.map(item => `<a class="${item === home ? 'active' : ''}" href="playground-${item}.html">${HOME_META[item].short}</a>`).join(' · ')
  const page = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${HOME_META[home].short}玩耍动效</title><link rel="stylesheet" href="playground.css"><link rel="stylesheet" href="playground.compat.css"><style>body{margin:0;background:#e9e5d9}.preview-shell{max-width:520px;margin:auto;padding:22px 14px 40px}.preview-shell.is-embedded{height:auto;min-height:0;padding-top:10px;overflow:visible}.preview-shell.is-embedded .preview-header,.preview-shell.is-embedded .preview-nav{display:none}.preview-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}.preview-header h1{margin:0;font-family:'Songti SC',serif;font-size:25px}.preview-header a,.preview-note,.preview-nav{font-size:12px}.preview-header a{color:#566f56}.preview-nav{display:flex;gap:10px;margin-bottom:14px}.preview-nav a{padding:5px 8px;border:1px solid #dcd5c3;border-radius:7px;color:#73766a;text-decoration:none}.preview-nav a.active{color:#3d5541;background:#e8eddf}.preview-note{margin:12px 0;color:#73766a;line-height:1.7}.preview-replay{display:block;margin:14px auto 0;padding:10px 18px;border:1px solid #566f56;border-radius:9px;color:#fffdf7;background:#566f56;font-size:13px;cursor:pointer}</style></head><body><main class="dog-game"><div class="dog-game-shell preview-shell"><header class="preview-header"><h1>${HOME_META[home].short}的玩耍地点</h1><a href="animations.html">返回动画页</a></header><nav class="preview-nav">${navigation}</nav><p class="preview-note">点击“再玩一次”查看新版 1.6s 拉扯动作；点击照片可查看背面。<br><a href="play-rework.mp4">观看真实播放视频 →</a></p>${photo}<button class="preview-replay" id="replay" type="button">再玩一次</button></div></main><script src="playground.js"></script></body></html>`
  fs.writeFileSync(path.join(outputDirectory, `playground-${home}.html`), page)
}
fs.copyFileSync('src/pages/DogGame.css', path.join(outputDirectory, 'playground.css'))
fs.copyFileSync('src/pages/DogGame.compat.css', path.join(outputDirectory, 'playground.compat.css'))
fs.copyFileSync('src/components/design/ui-system-pocket.css', path.join(outputDirectory, 'pocket.css'))
fs.copyFileSync('docs/screenshots/full-version/play-rework.mp4', path.join(outputDirectory, 'play-rework.mp4'))
fs.writeFileSync(path.join(outputDirectory, 'playground.js'), `if (new URLSearchParams(window.location.search).has('embed')) {\n  document.querySelector('.preview-shell').classList.add('is-embedded')\n  document.querySelector('.preview-header').hidden = true\n  document.querySelector('.preview-nav').hidden = true\n}\ndocument.querySelector('#replay').addEventListener('click', () => {\n  const scene = document.querySelector('.companion-play-scene')\n  scene.classList.remove('is-playing')\n  void scene.offsetWidth\n  scene.classList.add('is-playing')\n})\ndocument.querySelector('.preview-shell').addEventListener('click', (event) => {\n  const photo = event.target.closest('.relationship-photo')\n  if (!photo) return\n  const flipped = photo.classList.toggle('is-flipped')\n  photo.setAttribute('aria-pressed', String(flipped))\n  photo.setAttribute('aria-label', flipped ? '查看照片正面' : '查看照片背面')\n  document.querySelector('.relationship-photo-hint').textContent = flipped ? '点击照片返回画面' : '点击照片查看背面'\n})\n`)
execFileSync(path.resolve('node_modules/.bin/esbuild'), [
  'scripts/art-dog-tug-preview.tsx', '--bundle', '--minify', '--format=iife', '--platform=browser',
  '--define:import.meta.env.DEV=false', '--define:process.env.NODE_ENV="production"',
  `--outfile=${path.join(outputDirectory, 'dog-tug-preview.js')}`,
], { stdio: 'pipe' })
const dogTugHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>狗前辈 · 拔河互动样板</title><link rel="stylesheet" href="playground.css"><link rel="stylesheet" href="playground.compat.css"><style>body{margin:0;background:#e9e5d9}.art-tug-preview{height:auto;min-height:100vh;max-width:560px;margin:auto;padding:22px 14px 36px;border:0;border-radius:0;box-shadow:none}.art-tug-preview[data-embedded="true"]{min-height:0;padding-top:10px}.art-tug-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}.art-tug-header span{color:#73766a;font-size:10px;letter-spacing:.12em}.art-tug-header h1{margin:4px 0 0;font-family:'Songti SC',serif;font-size:25px}.art-tug-header a{flex:none;color:#566f56;font-size:12px}.art-tug-note{margin:0 2px 15px;color:#73766a;font-size:12px;line-height:1.75}.art-tug-preview .dog-game-main{flex:none;overflow:visible}.art-tug-preview .story-card{min-height:0;margin:0}.art-tug-preview .dog-tug-controls{margin-top:12px;border:1px solid #dcd5c3;border-radius:16px}.art-tug-complete{padding:18px;border:1px solid #dcd5c3;border-radius:16px;background:#fffdf7;text-align:center}.art-tug-complete>strong{font-family:'Songti SC',serif;font-size:18px}.art-tug-complete>p{margin:8px 0 15px;color:#73766a;font-size:12px;line-height:1.7}@media(max-width:639px){.art-tug-preview .dog-game-shell[data-phase="story"] .story-card{margin:0}.art-tug-preview .dog-tug-controls{border-radius:16px}}</style></head><body><main class="dog-game" id="root"></main><script defer src="dog-tug-preview.js"></script></body></html>`
fs.writeFileSync(path.join(outputDirectory, 'dog-tug-activity.html'), dogTugHtml)
execFileSync(path.resolve('node_modules/.bin/esbuild'), [
  'scripts/art-simple-activity-preview.tsx', '--bundle', '--minify', '--format=iife', '--platform=browser',
  '--define:import.meta.env.DEV=false', '--define:process.env.NODE_ENV="production"',
  `--outfile=${path.join(outputDirectory, 'simple-activity-preview.js')}`,
], { stdio: 'pipe' })
for (const item of simpleAnimationPreviews) {
  const page = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${item.title}</title><link rel="stylesheet" href="playground.css"><link rel="stylesheet" href="playground.compat.css"><style>body{margin:0;background:#e9e5d9}.art-tug-preview{height:auto;min-height:100vh;max-width:560px;margin:auto;padding:22px 14px 36px;border:0;border-radius:0;box-shadow:none}.art-tug-preview[data-embedded="true"]{min-height:0;padding-top:10px}.art-tug-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}.art-tug-header span{color:#73766a;font-size:10px;letter-spacing:.12em}.art-tug-header h1{margin:4px 0 0;font-family:'Songti SC',serif;font-size:25px}.art-tug-header a{flex:none;color:#566f56;font-size:12px}.art-tug-note{margin:0 2px 15px;color:#73766a;font-size:12px;line-height:1.75}.art-tug-preview .dog-game-main{flex:none;overflow:visible}.art-tug-preview .story-card{min-height:0;margin:0}.art-tug-preview .simple-activity-controls{margin-top:12px;border:1px solid #dcd5c3;border-radius:16px}.art-tug-complete{padding:18px;border:1px solid #dcd5c3;border-radius:16px;background:#fffdf7;text-align:center}.art-tug-complete>strong{font-family:'Songti SC',serif;font-size:18px}.art-tug-complete>p{margin:8px 0 15px;color:#73766a;font-size:12px;line-height:1.7}</style></head><body><main class="dog-game" id="root" data-activity="${item.id}"></main><script defer src="simple-activity-preview.js"></script></body></html>`
  fs.writeFileSync(path.join(outputDirectory, item.file), page)
}
execFileSync(path.resolve('node_modules/.bin/esbuild'), [
  'scripts/art-companion-props-preview.tsx', '--bundle', '--minify', '--format=iife', '--platform=browser',
  '--define:import.meta.env.DEV=false', '--define:process.env.NODE_ENV="production"',
  `--outfile=${path.join(outputDirectory, 'companion-props-preview.js')}`,
], { stdio: 'pipe' })
const companionPropsHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>猫伙伴 · 布偶与小鱼干</title><link rel="stylesheet" href="playground.css"><link rel="stylesheet" href="playground.compat.css"><style>body{margin:0;background:#e9e5d9}.art-tug-preview{height:auto;min-height:100vh;max-width:560px;margin:auto;padding:22px 14px 36px;border:0;border-radius:0;box-shadow:none}.art-tug-preview[data-embedded="true"]{min-height:0;padding-top:10px}.art-tug-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}.art-tug-header span{color:#73766a;font-size:10px;letter-spacing:.12em}.art-tug-header h1{margin:4px 0 0;font-family:'Songti SC',serif;font-size:25px}.art-tug-header a{flex:none;color:#566f56;font-size:12px}.art-tug-note{margin:0 2px 15px;color:#73766a;font-size:12px;line-height:1.75}.companion-preview-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-bottom:12px}.companion-preview-actions button{min-height:42px;padding:7px 6px;border:1px solid #d8d0bc;border-radius:10px;color:#566f56;background:#fffdf7;font-size:11px;cursor:pointer}.companion-preview-actions button.active{color:#fffdf7;background:#566f56}.companion-preview-ages{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:12px;color:#73766a;font-size:11px}.companion-preview-ages button{padding:4px 9px;border:1px solid #d8d0bc;border-radius:999px;color:#566f56;background:#fffdf7;font-size:10px}.companion-preview-ages button.active{color:#fffdf7;background:#566f56}.companion-preview-links{margin:13px 0 0;color:#73766a;font-size:11px;text-align:center}.companion-preview-links a{color:#566f56}</style></head><body><main class="dog-game" id="root"></main><script defer src="companion-props-preview.js"></script></body></html>`
fs.writeFileSync(path.join(outputDirectory, 'companion-props.html'), companionPropsHtml)
execFileSync(path.resolve('node_modules/.bin/esbuild'), [
  'scripts/art-keepsake-motions-preview.tsx', '--bundle', '--minify', '--format=iife', '--platform=browser',
  '--define:import.meta.env.DEV=false', '--define:process.env.NODE_ENV="production"',
  `--outfile=${path.join(outputDirectory, 'keepsake-motions-preview.js')}`,
], { stdio: 'pipe' })
const keepsakeMotionsHtml = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>回忆物 · 四位新成员</title><link rel="stylesheet" href="playground.css"><link rel="stylesheet" href="playground.compat.css"><style>body{margin:0;background:#e9e5d9}.art-tug-preview{height:auto;min-height:100vh;max-width:560px;margin:auto;padding:22px 14px 36px;border:0;border-radius:0;box-shadow:none}.art-tug-preview[data-embedded="true"]{min-height:0;padding-top:10px}.art-tug-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}.art-tug-header span{color:#73766a;font-size:10px;letter-spacing:.12em}.art-tug-header h1{margin:4px 0 0;font-family:'Songti SC',serif;font-size:25px}.art-tug-header a{flex:none;color:#566f56;font-size:12px}.art-tug-note{margin:0 2px 15px;color:#73766a;font-size:12px;line-height:1.75}.art-tug-preview .keepsake-visual-collection{margin:0}</style></head><body><main class="dog-game" id="root"></main><script defer src="keepsake-motions-preview.js"></script></body></html>`
fs.writeFileSync(path.join(outputDirectory, 'keepsake-motions.html'), keepsakeMotionsHtml)
execFileSync(path.resolve('node_modules/.bin/esbuild'), [
  'scripts/art-demo-ending-preview.tsx', '--bundle', '--minify', '--format=iife', '--platform=browser',
  '--define:import.meta.env.DEV=false', '--define:process.env.NODE_ENV="production"',
  `--outfile=${path.join(outputDirectory, 'demo-ending-preview.js')}`,
], { stdio: 'pipe' })
const demoEndingHtml = `<!doctype html><html lang="zh-CN" data-edition="demo"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>两岁结局 · B 版旅程分流</title><link rel="stylesheet" href="playground.css"><link rel="stylesheet" href="playground.compat.css"><link rel="stylesheet" href="pocket.css"><style>body{margin:0;background:#e9e5d9}.art-ending-preview{max-width:560px;margin:auto;padding:20px 14px 32px}.art-ending-preview .dog-game{min-height:0}.art-ending-preview .dog-game-shell{height:calc(100dvh - 220px);min-height:600px;max-height:800px}.art-ending-header{padding:0 4px 16px}.art-ending-header>span{color:#73766a;font-size:10px;letter-spacing:.1em}.art-ending-header h1{margin:6px 0 8px;font-family:'Songti SC',serif;font-size:25px}.art-ending-header p{margin:0;color:#73766a;font-size:11px;line-height:1.75}.art-ending-header>div{display:flex;gap:8px;margin-top:12px}.art-ending-header button{min-height:40px;padding:7px 11px;border:1px solid #b8c2b1;border-radius:3px;color:#3d5541;background:#fffdf7;cursor:pointer}.art-ending-notice{max-width:520px;margin:12px auto 0;color:#73766a;font-size:11px;line-height:1.7}.art-ending-preview .demo-journey-backdrop{padding-bottom:18px}.art-ending-preview.embedded{max-width:none;padding:0}.art-ending-preview.embedded .art-ending-header,.art-ending-preview.embedded .art-ending-notice{display:none}.art-ending-preview.embedded .dog-game-shell{height:100dvh;min-height:0;max-height:none;border:0;border-radius:0;box-shadow:none}@media(max-width:600px){.art-ending-preview{padding:0}.art-ending-header{padding:16px}.art-ending-preview .dog-game-shell{height:calc(100dvh - 210px);min-height:540px}.art-ending-notice{padding:0 16px}.art-ending-preview.embedded .dog-game-shell{height:100dvh;min-height:0}}</style></head><body><div id="root"></div><script defer src="demo-ending-preview.js"></script></body></html>`
fs.writeFileSync(path.join(outputDirectory, 'demo-ending.html'), demoEndingHtml)
exportAvatarStyleStudies()
exportPixelGameAssets()
exportScenePlates()
exportBirthScenes()
exportProtagonistRefinement()
exportCgGrainStudy()
exportStoryScenes()
exportUiSystemStudies()
console.log(`已导出 ${svgAssetCount} 张 SVG 至 ${outputDirectory}`)
