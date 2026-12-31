import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { KEEPSAKES } from '../src/game/dog-keepsakes'
import { COAT_META, HOME_META, PERSONALITY_KEYS, PERSONALITY_META } from '../src/game/dog-story'
import type { CoatKey, HomeKey } from '../src/game/dog-story'
import { GROWTH_STAGES } from '../src/game/dog-growth'
import { AVATAR_FRAMES } from '../src/game/dog-avatar-frames'
import { pixelAvatarFrame, pixelAchievement, pixelCompanionProp, pixelKeepsake } from '../src/game/pixel-keepsakes'
import { pixelCompanion, pixelDogFigure, pixelPersonality, pixelSpecFor } from '../src/game/pixel-sprites'
import type { PixelSpriteData } from '../src/game/pixel-sprites'
import { pixelChapterProp, pixelLandscape, pixelMemoryBox, pixelOwnerHand } from '../src/game/pixel-scenes'

interface PixelAsset {
  group: string
  category: string
  file: string
  title: string
  subtitle: string
  data: PixelSpriteData
}

function publicAssetView<T extends { data?: PixelSpriteData }>(asset: T): Omit<T, 'data'> {
  const copy = { ...asset }
  delete copy.data
  return copy
}

const codeArtHome = process.env.CODEART2D_HOME ?? '/Users/maxine/.kimi-code/skills/codeart2d'
const python = process.env.CODEART_PYTHON ?? 'python3'
const output = path.resolve('public/art/pixel-game-assets')
const temporary = path.resolve('.tmp-pixel-library/render')
const coats = Object.keys(COAT_META) as CoatKey[]
const homes = Object.keys(HOME_META) as HomeKey[]
const companionFiles: Record<string, string> = { '比格': 'beagle', '田园犬': 'native-dog', '边境牧羊犬': 'border-collie', '布偶': 'ragdoll', '银渐层': 'silver-cat', '中华田园大白猫': 'white-cat' }
const keepsakeFiles: Record<string, string> = {
  '一颗小小的乳牙': 'tooth', '一小袋春天的绒毛': 'spring-fur', '一撮初春的羊毛': 'lamb-wool', '第一只小黄鸭': 'duck', '第一只漏食球': 'food-ball',
  '和前辈共享的塑料骨头': 'shared-plastic-bone', '好朋狗送的树枝': 'branch', '一根大鹅的羽毛': 'feather', '牧场学徒牌': 'apprentice-badge',
  '蓝陨云朵照片': 'blue-merle-photo', '巧克力鼻子特写': 'chocolate-nose-photo', '“金色柯基”认证照': 'golden-corgi-photo', '熊猫狗画像': 'panda-drawing',
  '会响的绿恐龙': 'green-dino', '软软的护肘衣': 'elbow-jacket', '下班后的旧网球': 'off-duty-tennis', '塑料雨衣': 'bag-raincoat',
}

function pixelAssets(): PixelAsset[] {
  return [
    ...KEEPSAKES.map(item => ({ group: 'keepsakes', category: 'keepsakes', file: keepsakeFiles[item.id], title: item.id, subtitle: `${item.category} · 32×32`, data: pixelKeepsake(item.id) })),
    ...PERSONALITY_KEYS.flatMap(personality => coats.map(coat => ({ group: 'personalities', category: 'characters', file: `${personality}-${coat}`, title: PERSONALITY_META[personality].title, subtitle: `${COAT_META[coat].label} · 64×64`, data: pixelPersonality(coat, personality) }))),
    ...coats.map(coat => ({ group: 'dogs', category: 'characters', file: coat, title: `${COAT_META[coat].label}边牧`, subtitle: '成年 · 64×64', data: pixelDogFigure(coat, 'adult') })),
    ...(['puppy', 'young', 'adult'] as const).flatMap(stage => coats.map(coat => ({ group: 'growth', category: 'characters', file: `${stage}-${coat}`, title: `${stage === 'puppy' ? '奶狗' : stage === 'young' ? '幼犬' : '成年'} · ${COAT_META[coat].label}`, subtitle: '成长形象 · 64×64', data: pixelDogFigure(coat, stage) }))),
    ...Object.entries(companionFiles).map(([breed, file]) => ({ group: 'companions', category: 'characters', file, title: breed, subtitle: '同住伙伴 · 48×48', data: pixelCompanion(breed) })),
    ...homes.map(home => ({ group: 'scenes', category: 'scenes', file: home, title: HOME_META[home].label, subtitle: '出生地 · 96×64', data: pixelLandscape(home) })),
    ...homes.map(home => ({ group: 'play-scenes', category: 'scenes', file: home, title: `${HOME_META[home].short}的玩耍地点`, subtitle: '互动场景 · 96×48', data: pixelLandscape(home, true) })),
    ...GROWTH_STAGES.flatMap(stage => [true, false].map(unlocked => ({ group: 'achievements', category: 'collectibles', file: `${stage.id}-${unlocked ? 'unlocked' : 'locked'}`, title: stage.achievement.title, subtitle: `${stage.label} · ${unlocked ? '已解锁' : '未解锁'}`, data: pixelAchievement(stage.id, unlocked) }))),
    ...AVATAR_FRAMES.map(frame => ({ group: 'avatar-frames', category: 'collectibles', file: frame.id, title: `${frame.label}头像框`, subtitle: '像素细环 · 64×64', data: pixelAvatarFrame(frame.color, frame.id) })),
    ...(['cloth-doll', 'fish'] as const).map(kind => ({ group: 'props', category: 'collectibles', file: kind, title: kind === 'cloth-doll' ? '猫伙伴的布偶' : '一碗小鱼干', subtitle: '伙伴道具 · 32×32', data: pixelCompanionProp(kind) })),
    ...(['vaccine', 'slipper', 'disc', 'birthday', 'duty', 'sun'] as const).map(kind => ({ group: 'ui-details', category: 'details', file: `chapter-${kind}`, title: `${kind === 'vaccine' ? '预防针' : kind === 'slipper' ? '拖鞋' : kind === 'disc' ? '玩具' : kind === 'birthday' ? '生日' : kind === 'duty' ? '责任' : '天气'}章节标记`, subtitle: '地区章节 · 32×32', data: pixelChapterProp(kind) })),
    { group: 'ui-details', category: 'details', file: 'memory-box', title: '结局回忆盒', subtitle: '结局插画 · 96×64', data: pixelMemoryBox() },
    { group: 'ui-details', category: 'details', file: 'owner-hand', title: '主人的手', subtitle: '抚摸互动 · 32×16', data: pixelOwnerHand() },
  ]
}

function run(spec: string, target: string) {
  try {
    execFileSync(python, [path.join(codeArtHome, 'scripts/render_pixelspec.py'), '--spec', spec, '--output-dir', target, '--strict-qc'], { stdio: 'pipe', cwd: process.cwd() })
  } catch (error) {
    const failure = error as { stdout?: Buffer; stderr?: Buffer }
    throw new Error(`${path.basename(spec)}\n${failure.stdout?.toString() ?? ''}${failure.stderr?.toString() ?? ''}`)
  }
}

export function exportPixelGameAssets() {
  const assets = pixelAssets()
  if (assets.length !== 102) throw new Error(`像素插画数量不正确：${assets.length} / 102`)
  fs.rmSync(temporary, { recursive: true, force: true })
  fs.mkdirSync(temporary, { recursive: true })
  const sources = path.join(output, 'sources')
  fs.mkdirSync(sources, { recursive: true })
  for (const asset of assets) {
    const id = `${asset.group}-${asset.file}`
    const source = path.join(sources, `${id}.pixelspec.json`)
    fs.writeFileSync(source, `${JSON.stringify(pixelSpecFor(asset.data, asset.file), null, 2)}\n`)
    run(source, path.join(temporary, id))
  }
  const qa = path.join(output, 'qa')
  fs.rmSync(qa, { recursive: true, force: true })
  fs.cpSync(temporary, qa, { recursive: true })
  fs.rmSync(temporary, { recursive: true, force: true })
  for (const asset of assets) {
    const id = `${asset.group}-${asset.file}`
    const target = path.join(output, 'assets', asset.group, `${asset.file}.png`)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.copyFileSync(path.join(qa, id, 'base/frames', `${asset.file}.png`), target)
  }
  for (const id of ['overview', 'journey', 'early-stories']) {
    const target = path.join(output, 'assets/full-version', `${id}.svg`)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.copyFileSync(path.join('public/art/game-assets/full-version', `${id}.svg`), target)
  }
  const filters = [
    { id: 'all', label: '全部插画', count: 105 },
    { id: 'characters', label: '角色与伙伴', count: 54 },
    { id: 'keepsakes', label: '回忆物', count: 17 },
    { id: 'scenes', label: '场景', count: 6 },
    { id: 'collectibles', label: '勋章与收藏', count: 17 },
    { id: 'details', label: '界面细节', count: 8 },
    { id: 'layouts', label: '信息卡', count: 3 },
  ]
  const cards = [
    ...assets.map(asset => ({ ...asset, file: `assets/${asset.group}/${asset.file}.png`, legacy: `../game-assets-legacy/${asset.group}/${asset.file}.svg`, width: asset.data.width * 2, height: asset.data.height * 2 })),
    ...['overview', 'journey', 'early-stories'].map(id => ({ group: 'full-version', category: 'layouts', file: `assets/full-version/${id}.svg`, legacy: `../game-assets-legacy/full-version/${id}.svg`, title: id === 'overview' ? '版本差异' : id === 'journey' ? '两岁后主线' : '两岁内新增内容', subtitle: '清晰中文排版 · 像素插画', width: 360, height: 480 })),
  ]
  const manifest = {
    art_source: 'code', placeholder: false, disclosure: 'code-drawn, no image model',
    status: 'production-pixel-illustrations', total: 105, originalAssets: 97, additionalUiArt: 8, nativePixelAssets: 102, layoutCards: 3,
    filters,
    assets: cards.map(publicAssetView),
  }
  fs.writeFileSync(path.join(output, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  const meta = { ...manifest, qa: 'qa/', specs: 'sources/', note: '原 97 项插画与 8 张界面补充插画，共 102 张原生像素图与 3 张中文信息卡。所有 PixelSpec 均通过 render_pixelspec --strict-qc。游戏组件与导出素材使用同一数据源。' }
  fs.writeFileSync(path.join(output, 'codeart-meta.json'), `${JSON.stringify(meta, null, 2)}\n`)

  const cardHtml = cards.map((asset, index) => `<article class="asset-card ${asset.group}" data-category="${asset.category}"><div class="asset-image ${asset.group === 'full-version' ? 'is-layout' : ''}"><img data-pixel="${asset.file}" data-legacy="${asset.legacy}" src="${asset.file}" alt="${asset.title}像素插画" width="${asset.width}" height="${asset.height}" loading="lazy"></div><div class="asset-caption"><h3>${asset.title}</h3><p>${asset.subtitle}</p><button type="button" class="compare-button" data-index="${index}" aria-pressed="false">查看原稿</button></div></article>`).join('')
  const html = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#eeeae0"><title>小狗在人间 · 像素伙伴素材库</title><style>
:root{color-scheme:light;--paper:#f8f4e9;--ink:#30372f;--muted:#73766a;--green:#566f56;--line:#d8d0bd}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:#e9e5dc;font-family:'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:1180px;margin:auto;padding:30px 20px 56px}a{color:var(--green)}button{font:inherit;cursor:pointer}.back{font-size:12px;text-decoration:none}.hero{padding:27px 0 19px}.eyebrow{color:var(--green);font-size:10px;letter-spacing:.17em}.hero h1{margin:9px 0 12px;font-family:'Songti SC',serif;font-size:clamp(30px,5vw,43px);font-weight:600}.hero p{max-width:760px;margin:0;color:var(--muted);font-size:13px;line-height:1.85}.notice{padding:12px 15px;border-left:2px solid #b59c73;color:#7b725f;background:rgba(248,244,233,.6);font-size:11px;line-height:1.8}.filters{position:sticky;z-index:3;top:10px;display:flex;gap:7px;margin:18px 0 21px;padding:9px;overflow-x:auto;border:1px solid var(--line);border-radius:15px;background:rgba(250,247,239,.95);box-shadow:0 5px 16px rgba(66,59,42,.05)}.filters button{flex:1;min-width:max-content;min-height:40px;padding:7px 11px;border:1px solid transparent;border-radius:9px;color:var(--muted);background:transparent;font-size:11px;white-space:nowrap}.filters button[aria-pressed="true"]{border-color:#a7b19a;color:#405640;background:#e6ebdc}.filter-note{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 2px 14px;color:var(--muted);font-size:11px}.filter-note strong{color:var(--green);font-weight:500}.asset-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:13px}.asset-card{min-width:0;overflow:hidden;border:1px solid var(--line);border-radius:14px;background:var(--paper)}.asset-image{display:grid;place-items:center;min-height:148px;padding:15px;background-color:#e4e9da;background-image:linear-gradient(45deg,rgba(90,106,82,.04) 25%,transparent 25%,transparent 75%,rgba(90,106,82,.04) 75%),linear-gradient(45deg,rgba(90,106,82,.04) 25%,transparent 25%,transparent 75%,rgba(90,106,82,.04) 75%);background-position:0 0,8px 8px;background-size:16px 16px}.asset-image img{display:block;max-width:100%;height:auto;image-rendering:pixelated}.asset-image.is-layout{min-height:0;padding:8px}.asset-image.is-layout img{width:100%;height:auto;image-rendering:auto}.asset-caption{padding:11px 12px 12px}.asset-caption h3{margin:0;font-family:'Songti SC',serif;font-size:14px;font-weight:600;line-height:1.45}.asset-caption p{margin:4px 0 9px;color:var(--muted);font-size:10px;line-height:1.5}.compare-button{min-height:32px;padding:4px 0;border:0;border-bottom:1px solid #c9c4b2;color:var(--green);background:transparent;font-size:10px}.asset-card[hidden]{display:none}.library-footer{margin-top:24px;color:var(--muted);font-size:10px;line-height:1.85}.library-footer code{padding:2px 4px;border-radius:4px;background:#e3dece}@media(max-width:950px){.asset-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(max-width:640px){main{padding:22px 12px 40px}.hero{padding-top:20px}.hero h1{font-size:31px}.asset-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.asset-image{min-height:132px;padding:11px}.asset-caption{padding:9px}.asset-caption h3{font-size:13px}.filters button{font-size:10px;padding:7px 9px}.filter-note{align-items:flex-start;flex-direction:column;gap:5px}}
</style></head><body><main><a class="back" href="../game-assets/index.html">← 返回原图素材库</a><header class="hero"><span class="eyebrow">PIXEL COMPANIONS · COMPLETE ART LIBRARY</span><h1>这一世，住进像素里。</h1><p>头像、成长形象、性格、伙伴、回忆物、场景、勋章与头像框，统一为原生像素插画。角色使用 48／64px 网格，物件使用 32px，场景使用 96px；不是给旧图套一层模糊滤镜。</p><div class="notice">原 97 项完整替换，另同步 8 个界面细节：共 102 张原生像素插画＋3 张保留清晰中文排版的信息卡。全部代码绘制，无图片模型。每张卡片都可以切换“查看原稿／查看像素”，方便对照。游戏与素材库读取同一套源数据。</div></header><nav class="filters" aria-label="素材分类">${filters.map((filter, index) => `<button type="button" data-filter="${filter.id}" aria-pressed="${index === 0}">${filter.label} ${filter.count}</button>`).join('')}</nav><div class="filter-note"><strong id="filter-label">全部插画</strong><span>原生像素 PNG · PixelSpec 源文件与逐张 QA 均已保留</span></div><section class="asset-grid" aria-label="全部像素插画">${cardHtml}</section><footer class="library-footer">源文件：<code>src/game/pixel-*.ts</code> · 原生图片：<code>assets/</code> · 规格：<code>sources/</code> · 质检：<code>qa/</code><br>原矢量源文件已备份为 <code>*.vector.tsx</code>，原素材位于 <code>../game-assets-legacy/</code>。文字、剧情、选项、存档与 Demo 内容边界不变。<br><a href="http://127.0.0.1:4185/">打开像素化游戏预览 →</a> · <a href="codeart-meta.json">查看代码绘制与质检清单 →</a></footer></main><script>
const assets=${JSON.stringify(cards.map(publicAssetView))};
const filters=${JSON.stringify(filters)};
const buttons=[...document.querySelectorAll('[data-filter]')];
function selectFilter(id){if(!filters.some(filter=>filter.id===id))return;buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===id)));document.querySelectorAll('.asset-card').forEach(card=>{card.hidden=id!=='all'&&card.dataset.category!==id});const filter=filters.find(item=>item.id===id);document.getElementById('filter-label').textContent=filter.label+' · '+filter.count+' 项';history.replaceState(null,'',location.pathname+'?group='+id)}
buttons.forEach(button=>button.addEventListener('click',()=>selectFilter(button.dataset.filter)));
document.querySelectorAll('.compare-button').forEach(button=>button.addEventListener('click',()=>{const image=button.closest('.asset-card').querySelector('img');const legacy=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(legacy));button.textContent=legacy?'查看像素':'查看原稿';image.src=legacy?image.dataset.legacy:image.dataset.pixel}));
const group=new URLSearchParams(location.search).get('group')||'all';selectFilter(group);
</script></body></html>`
  fs.writeFileSync(path.join(output, 'index.html'), html)
  fs.writeFileSync(path.join(output, 'README.md'), `# 小狗在人间 · 像素伙伴素材库\n\n游戏已选用像素伙伴风。这里包含原 97 项插画与 8 个界面补充插画，共 105 项素材：102 张原生像素 PNG 与 3 张保留清晰中文排版的信息卡。\n\n- \`assets/\`：角色、伙伴、回忆物、场景、勋章、头像框、道具与信息卡。\n- \`sources/\`：102 份 PixelSpec，每种毛色、性格与物件均可独立修改。\n- \`qa/\`：每份 PixelSpec 的真实渲染结果与 \`codeart-meta.json\`。\n- \`codeart-meta.json\`：代码绘制声明、覆盖清单与质检入口。\n- \`index.html\`：分类浏览及“原稿／像素”切换，不读写玩家存档。\n\n角色为 48／64px，物件为 32px，场景为 96px。所有图像均为代码绘制，无图片模型；没有使用图片滤镜或放大旧图冒充像素原画。\n\n游戏组件与这里使用 \`src/game/pixel-*.ts\` 的同一数据源。修改后运行 \`npm run export:art\`，会同时生成正式素材、头像风格研究室与本素材库。原矢量组件以 \`*.vector.tsx\` 备份，原素材在 \`../game-assets-legacy/\`。\n`)
  console.log(`已导出像素伙伴素材库：102 张原生像素 PNG＋3 张信息卡`)
}
