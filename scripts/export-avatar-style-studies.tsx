import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import BorderColliePortrait from '../src/components/BorderColliePortrait.vector'
import { COAT_META } from '../src/game/dog-story'
import { COAT_ORDER, STYLE_INFO, avatarPalette, createPixelSpec, vectorAvatarSvg } from './avatar-style-studies-art'

const codeArtHome = process.env.CODEART2D_HOME ?? '/Users/maxine/.kimi-code/skills/codeart2d'
const python = process.env.CODEART_PYTHON ?? 'python3'
const svgCompatibilityRunner = `import tempfile, runpy, sys, pathlib
_original = tempfile.TemporaryDirectory
def _compatible(*args, ignore_cleanup_errors=False, **kwargs):
    try:
        return _original(*args, ignore_cleanup_errors=ignore_cleanup_errors, **kwargs)
    except TypeError as error:
        if 'ignore_cleanup_errors' not in str(error):
            raise
        return _original(*args, **kwargs)
tempfile.TemporaryDirectory = _compatible
_write_text = pathlib.Path.write_text
def _compatible_write_text(self, data, encoding=None, errors=None, newline=None):
    try:
        return _write_text(self, data, encoding=encoding, errors=errors, newline=newline)
    except TypeError as error:
        if 'newline' not in str(error):
            raise
        if newline is not None:
            data = data.replace('\\r\\n', '\\n').replace('\\r', '\\n')
            if newline != '':
                data = data.replace('\\n', newline)
        return _write_text(self, data, encoding=encoding, errors=errors)
pathlib.Path.write_text = _compatible_write_text
sys.argv = ['svg_render.py'] + sys.argv[1:]
runpy.run_path(${JSON.stringify(path.join(codeArtHome, 'scripts/svg_render.py'))}, run_name='__main__')`

function run(command: string, args: string[]) {
  try {
    return execFileSync(command, args, { cwd: process.cwd(), encoding: 'utf8', env: { ...process.env, CHROME_PATH: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' } })
  } catch (error) {
    const failure = error as { stdout?: string; stderr?: string }
    throw new Error(`${command} ${args.join(' ')}\n${failure.stdout ?? ''}${failure.stderr ?? ''}`)
  }
}

function write(target: string, content: string) {
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, content)
}

function image(style: string, coat: string) {
  return `assets/${style}/${coat}.${style === 'pixel' ? 'png' : 'svg'}`
}

export function exportAvatarStyleStudies() {
  const output = path.resolve('public/art/avatar-style-studies')
  const temporary = path.resolve('.tmp-avatar-style/render')
  const sources = path.join(output, 'sources')
  const qaOutput = path.join(output, 'qa')
  fs.rmSync(temporary, { recursive: true, force: true })
  fs.mkdirSync(temporary, { recursive: true })
  fs.mkdirSync(sources, { recursive: true })

  const pixelSpec = createPixelSpec()
  const pixelSource = path.join(sources, 'pixel-avatar.pixelspec.json')
  write(pixelSource, `${JSON.stringify(pixelSpec, null, 2)}\n`)
  run(python, [path.join(codeArtHome, 'scripts/render_pixelspec.py'), '--spec', pixelSource, '--output-dir', path.join(temporary, 'pixel'), '--preview-scale', '8', '--strict-qc'])

  const vectorStyles = ['paper', 'watercolor', 'clay'] as const
  for (const style of vectorStyles) {
    const svg = vectorAvatarSvg(style, 'black-white')
    const source = path.join(sources, `${style}.svg`)
    const palette = {
      colors: avatarPalette(style, 'black-white'),
      variants: Object.fromEntries(COAT_ORDER.map(coat => [coat, avatarPalette(style, coat)])),
    }
    write(source, svg)
    const paletteFile = path.join(sources, `${style}.palette.json`)
    write(paletteFile, `${JSON.stringify(palette, null, 2)}\n`)
    run(python, ['-c', svgCompatibilityRunner, 'render', '--svg', source, '--palette', paletteFile, '--output-dir', path.join(temporary, style), '--zoom', '2', '--strict-qc'])
  }

  fs.rmSync(qaOutput, { recursive: true, force: true })
  fs.cpSync(temporary, qaOutput, { recursive: true })
  run(python, [
    path.join(codeArtHome, 'scripts/pixel_qa.py'),
    '--input', path.join(qaOutput, 'pixel/black-white/frames/*.png'),
    '--palette', path.join(qaOutput, 'pixel/codeart-meta.json'),
    '--variant', 'black-white', '--anchor', '24,44',
    '--review', path.join(qaOutput, 'pixel-review.png'), '--onion', '--strict',
    '--report', path.join(qaOutput, 'pixel-qa.json'),
  ])
  const assets = path.join(output, 'assets')
  fs.rmSync(assets, { recursive: true, force: true })
  for (const coat of COAT_ORDER) {
    const reference = renderToStaticMarkup(<BorderColliePortrait name="芝麻" coat={coat} />)
    const referenceSvg = reference.match(/<svg[\s\S]*?<\/svg>/)?.[0]
    if (!referenceSvg) throw new Error('现有头像没有输出 SVG')
    write(path.join(assets, 'reference', `${coat}.svg`), `${referenceSvg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')}\n`)
    fs.mkdirSync(path.join(assets, 'pixel'), { recursive: true })
    fs.copyFileSync(path.join(qaOutput, 'pixel', coat, 'frames/pixel-avatar.png'), path.join(assets, 'pixel', `${coat}.png`))
    for (const style of vectorStyles) {
      fs.mkdirSync(path.join(assets, style), { recursive: true })
      fs.copyFileSync(path.join(qaOutput, style, coat, `${style}.svg`), path.join(assets, style, `${coat}.svg`))
    }
      }
  fs.copyFileSync(path.join(qaOutput, 'pixel/preview-x8.png'), path.join(output, 'pixel-preview.png'))
  const doctor = path.resolve('.tmp-avatar-style/svg-doctor.json')
  if (fs.existsSync(doctor)) fs.copyFileSync(doctor, path.join(output, 'svg-doctor.json'))
  fs.rmSync(temporary, { recursive: true, force: true })

  const styles = STYLE_INFO.map(style => ({ ...style, file: image(style.id, 'black-white') }))
  const coats = COAT_ORDER.map(id => ({ id, label: COAT_META[id].label, color: COAT_META[id].dark }))
  const manifest = { version: 1, status: 'design-study-not-integrated', styles, coats }
  write(path.join(output, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  const codeartMeta = {
    art_source: 'code',
    placeholder: false,
    disclosure: 'code-drawn, no image model',
    status: 'design-study-not-integrated',
    note: 'reference 为游戏现有头像；pixel / paper / watercolor / clay 为代码绘制的视觉提案，未接入游戏。',
    pixel: JSON.parse(fs.readFileSync(path.join(qaOutput, 'pixel/codeart-meta.json'), 'utf8')),
    independentPixelQa: 'qa/pixel-qa.json',
    vector: Object.fromEntries(vectorStyles.map(style => [style, JSON.parse(fs.readFileSync(path.join(qaOutput, style, 'codeart-meta.json'), 'utf8'))])),
  }
  write(path.join(output, 'codeart-meta.json'), `${JSON.stringify(codeartMeta, null, 2)}\n`)

  const cards = styles.map(style => `<article class="style-card ${style.id}" id="${style.id}">
  <div class="card-heading"><div><span class="style-index">${style.index} / AVATAR STUDY</span><h2>${style.title}</h2><p>${style.subtitle}</p></div><span class="badge">${style.badge}</span></div>
  <div class="art-board"><img class="hero-avatar" data-style="${style.id}" src="${style.file}" alt="${style.title}头像，经典黑白" width="192" height="192"></div>
  <p class="style-description">${style.description}</p>
  <dl class="style-facts"><div><dt>适合</dt><dd>${style.bestFor}</dd></div><div><dt>边界</dt><dd>${style.boundary}</dd></div></dl>
  <div class="size-check"><span>小尺寸检查</span><div><figure><img data-style="${style.id}" src="${style.file}" alt="${style.title} 48 像素" width="48" height="48"><figcaption>48 px</figcaption></figure><figure><img data-style="${style.id}" src="${style.file}" alt="${style.title} 96 像素" width="96" height="96"><figcaption>96 px</figcaption></figure></div></div>
  <a class="asset-link" data-download="${style.id}" href="${style.file}" download>下载当前毛色原图 ↗</a>
</article>`).join('\n')
  const matrix = styles.flatMap(style => coats.map(coat => `<figure class="matrix-item ${style.id}"><img src="${image(style.id, coat.id)}" alt="${style.title} · ${coat.label}" width="96" height="96" loading="lazy"><figcaption><strong>${style.title}</strong><span>${coat.label}</span></figcaption></figure>`)).join('')
  const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#eeeae0"><title>小狗在人间 · 头像风格研究室</title>
<style>
:root{color-scheme:light;--paper:#f8f4e9;--ink:#30372f;--muted:#73766a;--green:#566f56;--line:#d8d0bd;--accent:#a26748}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:#e9e5dc;font-family:'PingFang SC','Microsoft YaHei',sans-serif;-webkit-font-smoothing:antialiased}main{max-width:1160px;margin:auto;padding:34px 24px 60px}a{color:var(--green)}button{font:inherit;cursor:pointer}.back{display:inline-block;margin-bottom:24px;font-size:12px;text-decoration:none}.eyebrow{color:var(--green);font-size:10px;letter-spacing:.18em}.hero{max-width:740px}.hero h1{margin:10px 0 13px;font-family:'Songti SC','STSong',serif;font-size:clamp(30px,5vw,46px);font-weight:600;line-height:1.3;letter-spacing:.02em}.hero p{margin:0;color:var(--muted);font-size:14px;line-height:1.9}.study-note{margin:20px 0 0;padding:14px 17px;border-left:2px solid #b59c73;color:#7b725f;background:rgba(248,244,233,.6);font-size:12px;line-height:1.8}.coat-bar{position:sticky;z-index:5;top:12px;display:flex;align-items:center;gap:12px;margin:27px 0 24px;padding:11px 13px;border:1px solid var(--line);border-radius:16px;background:rgba(250,247,239,.94);box-shadow:0 6px 20px rgba(66,59,42,.06);backdrop-filter:blur(10px)}.coat-label{flex:none;padding-left:4px;color:var(--muted);font-size:11px}.coat-options{display:flex;gap:7px;min-width:0}.coat-button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:7px 12px;border:1px solid transparent;border-radius:10px;color:var(--muted);background:transparent;font-size:11px;white-space:nowrap}.coat-button:hover{background:#ece9dc}.coat-button[aria-pressed="true"]{border-color:#a7b19a;color:#405640;background:#e6ebdc}.coat-dot{width:13px;height:13px;border:1px solid rgba(47,55,47,.16);border-radius:50%;background:var(--dot)}.coat-name{margin-left:auto;color:var(--green);font-size:11px;white-space:nowrap}.gallery-intro{display:flex;align-items:end;justify-content:space-between;gap:15px;margin:26px 0 15px}.gallery-intro h2{margin:0;font-family:'Songti SC',serif;font-size:22px;font-weight:600}.gallery-intro span{color:var(--muted);font-size:11px}.style-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.style-card{min-width:0;padding:24px;border:1px solid var(--line);border-radius:22px;background:var(--paper);box-shadow:0 12px 28px rgba(70,62,45,.045)}.card-heading{display:flex;align-items:start;justify-content:space-between;gap:10px}.style-index{color:var(--muted);font-size:9px;letter-spacing:.13em}.card-heading h2{margin:7px 0 5px;font-family:'Songti SC',serif;font-size:28px;font-weight:600;line-height:1.2}.card-heading p{margin:0;color:var(--muted);font-size:11px;line-height:1.65}.badge{flex:none;padding:5px 7px;border:1px solid var(--line);border-radius:999px;color:var(--muted);font-size:9px;white-space:nowrap}.art-board{display:grid;place-items:center;height:280px;margin:21px 0 19px;overflow:hidden;border-radius:16px;background:#e3e8d9}.hero-avatar{display:block;width:192px;height:192px;object-fit:contain}.pixel .art-board{background-color:#dce4d5;background-image:linear-gradient(45deg,rgba(90,106,82,.055) 25%,transparent 25%,transparent 75%,rgba(90,106,82,.055) 75%),linear-gradient(45deg,rgba(90,106,82,.055) 25%,transparent 25%,transparent 75%,rgba(90,106,82,.055) 75%);background-position:0 0,8px 8px;background-size:16px 16px}.pixel .hero-avatar,.pixel .size-check img,.pixel .matrix-item img{image-rendering:pixelated}.pixel .card-heading h2{font-family:ui-monospace,monospace;font-size:25px;letter-spacing:-.04em}.paper .art-board{background:#eee0ca}.paper .card-heading h2{letter-spacing:.08em}.watercolor .art-board{background:#e0e8e1}.watercolor .card-heading h2{font-weight:500;letter-spacing:.06em}.clay .art-board{background:#e6dccf}.clay .card-heading h2{font-family:'PingFang SC',sans-serif;font-weight:650;letter-spacing:.04em}.style-description{min-height:3.6em;margin:0;color:#666c60;font-size:12px;line-height:1.8}.style-facts{display:grid;gap:7px;margin:17px 0 0;font-size:10px;line-height:1.6}.style-facts>div{display:grid;grid-template-columns:35px minmax(0,1fr);gap:9px}.style-facts dt{color:#9a8c72}.style-facts dd{margin:0;color:var(--muted)}.size-check{display:flex;align-items:end;justify-content:space-between;gap:14px;margin-top:18px;padding-top:15px;border-top:1px dashed var(--line)}.size-check>span{padding-bottom:4px;color:var(--muted);font-size:10px;white-space:nowrap}.size-check>div{display:flex;align-items:end;gap:17px}.size-check figure{margin:0;text-align:center}.size-check img{display:block;object-fit:contain;margin:auto}.size-check figcaption{margin-top:4px;color:#97907f;font-family:Georgia,serif;font-size:9px}.asset-link{display:inline-block;margin-top:17px;font-size:10px;text-underline-offset:3px}.matrix-section{margin-top:39px}.matrix-section h2{margin:0 0 6px;font-family:'Songti SC',serif;font-size:24px;font-weight:600}.matrix-section>p{margin:0 0 18px;color:var(--muted);font-size:12px;line-height:1.8}.matrix{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.matrix-item{min-width:0;margin:0;padding:12px 8px;border:1px solid var(--line);border-radius:14px;background:rgba(248,244,233,.8);text-align:center}.matrix-item img{display:block;width:96px;height:96px;max-width:100%;margin:auto;object-fit:contain}.matrix-item figcaption{margin-top:7px}.matrix-item strong,.matrix-item span{display:block}.matrix-item strong{font-family:'Songti SC',serif;font-size:12px;font-weight:600}.matrix-item span{margin-top:3px;color:var(--muted);font-size:9px}.design-note{margin-top:27px;padding:20px 22px;border:1px solid var(--line);border-radius:16px;background:rgba(248,244,233,.72)}.design-note summary{color:var(--green);font-family:'Songti SC',serif;font-size:16px;cursor:pointer}.design-note p{margin:13px 0 0;color:var(--muted);font-size:12px;line-height:1.9}.design-note code{padding:2px 5px;border-radius:4px;background:#e9e3d4;font-size:11px}footer{margin-top:24px;color:var(--muted);font-size:10px;line-height:1.8}@media(max-width:900px){.matrix{grid-template-columns:repeat(4,minmax(0,1fr))}.coat-name{display:none}}@media(max-width:640px){main{padding:23px 14px 42px}.hero h1{font-size:32px}.hero p{font-size:13px}.style-grid{grid-template-columns:1fr;gap:16px}.style-card{padding:19px}.art-board{height:255px}.coat-bar{align-items:flex-start;gap:8px;margin-top:20px;padding:9px}.coat-label{display:none}.coat-options{width:100%;justify-content:space-between;gap:4px}.coat-button{min-height:42px;padding:7px 8px;font-size:10px}.gallery-intro{align-items:start;flex-direction:column;gap:5px}.matrix{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.matrix-item{padding:10px 7px}.matrix-item img{width:96px;height:96px}.style-description{min-height:0}.back{margin-bottom:20px}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
</style></head><body><main>
<a class="back" href="../game-assets/index.html">← 返回原图素材库</a>
<header class="hero"><span class="eyebrow">BORDER COLLIE · AVATAR STYLE STUDIES</span><h1>同一只小狗，<br>还可以怎样被记住？</h1><p>从头像开始，看看《小狗在人间》的四种视觉可能。保留熟悉的耳形、白色面纹和亲近的表情，再让画法、材质和气质各自走远一点。</p><div class="study-note">这是设计提案网页，未接入游戏。像素、剪纸、淡彩与陶土均为代码绘制，无图片模型；淡彩与陶土为 SVG 质感示意，不是照片级水彩或真实 3D 渲染。</div></header>
<nav class="coat-bar" aria-label="切换毛色"><span class="coat-label">看看不同毛色</span><div class="coat-options">${coats.map((coat, index) => `<button class="coat-button" type="button" data-coat="${coat.id}" aria-pressed="${index === 0}" style="--dot:${coat.color}"><span class="coat-dot" aria-hidden="true"></span>${coat.label}</button>`).join('')}</div><span class="coat-name" id="coat-name">经典黑白</span></nav>
<div class="gallery-intro"><h2>一个基准，四个新方向</h2><span>点击上方毛色，所有头像一起切换</span></div>
<section class="style-grid" aria-label="头像风格提案">${cards}</section>
<section class="matrix-section"><h2>四种毛色，都要有名字</h2><p>不是只给经典黑白做设计。每一款都保留完整的四色版本，方便之后接进档案、图鉴和纪念图。</p><div class="matrix">${matrix}</div></section>
<details class="design-note"><summary>如何继续选，而不是把风格全混在一起</summary><p>建议先选 <strong>一种主头像风格</strong>，再选一种用于纪念图或图鉴的辅助风格。像素适合互动和小尺寸；剪纸适合回忆与手作感；淡彩适合叙事和留白；陶土适合收藏和仪式感。不建议把正文、按钮、勋章、场景一次性全部换成不同风格。</p><p>这里只交付视觉探索，没有修改游戏头像、剧情、组件、存档或 Demo。源文件位于 <code>sources/</code>，单张头像位于 <code>assets/</code>，渲染与质检记录位于 <code>qa/</code> 和 <code>codeart-meta.json</code>。</p></details>
<footer>小狗在人间 · 头像风格研究室<br>代码绘制，无图片模型 · 现有手绘头像直接复用游戏组件 · 新提案未接入游戏</footer>
</main><script>
const styles=${JSON.stringify(styles)};
const coats=${JSON.stringify(coats)};
const allowed=new Set(coats.map(coat=>coat.id));
const requested=new URLSearchParams(location.search).get('coat');
let active=allowed.has(requested)?requested:'black-white';
function selectCoat(coat){
  if(!allowed.has(coat))return;
  active=coat;
  const label=coats.find(item=>item.id===coat).label;
  document.querySelectorAll('[data-coat]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.coat===coat)));
  document.querySelectorAll('img[data-style]').forEach(image=>{
    const style=styles.find(item=>item.id===image.dataset.style);
    image.src='assets/'+style.id+'/'+coat+(style.format==='png'?'.png':'.svg');
    image.alt=style.title+'头像，'+label;
  });
  document.querySelectorAll('[data-download]').forEach(link=>{
    const style=styles.find(item=>item.id===link.dataset.download);
    link.href='assets/'+style.id+'/'+coat+(style.format==='png'?'.png':'.svg');
  });
  document.getElementById('coat-name').textContent=label;
  history.replaceState(null,'',location.pathname+'?coat='+coat+location.hash);
}
document.querySelectorAll('[data-coat]').forEach(button=>button.addEventListener('click',()=>selectCoat(button.dataset.coat)));
selectCoat(active);
</script></body></html>`
  write(path.join(output, 'index.html'), html)
  write(path.join(output, 'README.md'), `# 小狗在人间 · 头像风格研究室\n\n这是**未接入游戏的视觉提案**，不是生产头像替换。打开 \`index.html\` 可切换四种毛色、比较现有手绘与四个新方向，并检查 48px／96px 的小尺寸表现。\n\n- \`assets/\`：四种毛色的现有手绘、像素、剪纸、淡彩和陶土头像，共 20 张。\n- \`sources/\`：PixelSpec、矢量 SVG 与毛色调色板。\n- \`qa/\`：各方案的真实渲染结果、预览与 \`codeart-meta.json\`。\n- \`codeart-meta.json\`：代码绘制声明和质检来源；无图片模型。\n- \`pixel-preview.png\`：48×48 像素头像的四色 8 倍预览。\n\n像素头像使用原生 48×48 网格，网页只做整数倍放大。淡彩与陶土是 SVG 风格示意，不冒充真实水彩纹理或 3D 模型。\n\n修改 \`scripts/avatar-style-studies-art.ts\` 后运行 \`npm run export:art\`。生成器也会由该命令调用，不能只在输出目录手工改图。\n`)
  console.log(`已导出头像风格研究室：${styles.length} 款 × ${coats.length} 种毛色，共 ${styles.length * coats.length} 张`)
}
