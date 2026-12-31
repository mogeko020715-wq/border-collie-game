import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { renderToStaticMarkup } from 'react-dom/server'
import BorderColliePortrait from '../src/components/BorderColliePortrait'

const skill = '/Users/maxine/.kimi-code/skills/codeart2d/scripts'
const compatibility = `import tempfile, runpy, sys
_original = tempfile.TemporaryDirectory
def compatible(*args, **kwargs):
    kwargs.pop('ignore_cleanup_errors', None)
    return _original(*args, **kwargs)
tempfile.TemporaryDirectory = compatible
`

function runPython(script: string, args: string[]) {
  execFileSync('python3', ['-c', `${compatibility}sys.argv = ${JSON.stringify([path.basename(script), ...args])}\nrunpy.run_path(${JSON.stringify(script)}, run_name='__main__')`], { stdio: 'pipe' })
}

export function exportPixelAvatarStudy() {
  execFileSync('python3', ['scripts/pixel-avatar-study.py'], { stdio: 'pipe' })
  const temporary = path.resolve('.tmp-pixel-avatar-study/render')
  fs.rmSync(temporary, { recursive: true, force: true })
  runPython(path.join(skill, 'render_pixelspec.py'), ['--spec', 'docs/design-previews/pixel-avatar-study/puppy.pixelspec.json', '--output-dir', temporary, '--preview-scale', '8', '--strict-qc'])
  runPython(path.join(skill, 'pixel_qa.py'), ['--input', `${temporary}/black-white/frames/*.png`, '--palette', `${temporary}/codeart-meta.json`, '--variant', 'black-white', '--anchor', '32,62', '--review', path.join(temporary, 'review.png'), '--onion', '--strict', '--report', path.join(temporary, 'qa.json')])
  const output = path.resolve('public/art/pixel-avatar-study')
  const rendered = path.join(output, 'render-v1')
  fs.rmSync(rendered, { recursive: true, force: true })
  fs.cpSync(temporary, rendered, { recursive: true })
  fs.copyFileSync(path.join(temporary, 'review.png'), 'docs/design-previews/pixel-avatar-study/pixel-avatar-review.png')
  fs.copyFileSync(path.join(temporary, 'qa.json'), 'docs/design-previews/pixel-avatar-study/qa.json')
  fs.copyFileSync(path.join(temporary, 'qa.json'), path.join(output, 'qa.json'))
  fs.rmSync(temporary, { recursive: true, force: true })
  fs.copyFileSync('docs/design-previews/pixel-avatar-study/puppy.pixelspec.json', path.join(output, 'puppy.pixelspec.json'))
  execFileSync('python3', ['-c', "from PIL import Image; image=Image.open('docs/design-previews/pixel-avatar-study/reference.png').convert('RGB'); image.thumbnail((1000,1000),Image.Resampling.LANCZOS); image.save('public/art/pixel-avatar-study/reference.webp','WEBP',quality=90,method=6)"], { stdio: 'pipe' })
  const current = renderToStaticMarkup(<BorderColliePortrait name="芝麻" coat="black-white" />)
  const sizes = [64, 96, 192].map(size => `<div class="size-row"><span>${size}px</span><div class="size-cell current size-${size}">${current}</div><div class="size-cell size-${size}"><img src="reference.webp" alt="即梦幼年边牧参考"></div><div class="size-cell size-${size}"><img src="render-v1/black-white/frames/puppy-pixel-portrait.png" alt="原创64像素幼犬头像"></div></div>`).join('')
  const html = `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>原创幼犬像素头像 · 小狗在人间</title><style>:root{color-scheme:light;--paper:#f8f5eb;--ink:#354137;--muted:#7e8777;--line:#d3d8c5;--green:#647768}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:#e8e8de;font-family:'PingFang SC','Microsoft YaHei',sans-serif}main{max-width:1080px;margin:auto;padding:30px 20px 46px}a{color:var(--green)}.back{font-size:12px;text-decoration:none}.hero{max-width:760px;margin:23px 0 23px}.eyebrow{color:#72836c;font-size:10px;letter-spacing:.15em}.hero h1{margin:9px 0 12px;font-family:'Songti SC',serif;font-size:38px;font-weight:600;line-height:1.4}.hero p{margin:0;color:var(--muted);font-size:13px;line-height:1.9}.notice{padding:13px 15px;border-left:2px solid #b4a47f;color:#7d7c6c;background:rgba(248,245,235,.75);font-size:11px;line-height:1.85}.labels,.size-row{display:grid;grid-template-columns:44px repeat(3,minmax(0,1fr));gap:14px;align-items:center}.labels{margin:18px 0 10px}.labels>span,.size-cell{text-align:center}.labels>span:first-child,.size-row>span{text-align:left}.labels>span{font-family:'Songti SC',serif;font-size:16px}.labels small{display:block;margin-top:3px;color:var(--muted);font-family:'PingFang SC',sans-serif;font-size:9px}.size-row{padding:15px 0;border-bottom:1px dashed var(--line)}.size-row>span{color:#8e9884;font:10px ui-monospace,monospace}.size-cell{display:grid;place-items:center;min-width:0;background:#e4e8d9}.size-cell.current{background:transparent}.size-cell>img{display:block;max-width:100%;max-height:100%;object-fit:contain}.size-64{height:64px}.size-96{height:96px}.size-192{height:192px}.size-64>img,.size-64 .border-collie-portrait{width:64px;height:64px}.size-96>img,.size-96 .border-collie-portrait{width:96px;height:96px}.size-192>img,.size-192 .border-collie-portrait{width:192px;height:192px}.comparison{padding:0 15px;border:1px solid var(--line);border-radius:12px;background:var(--paper)}.comparison .size-row:last-child{border-bottom:0}.details{display:grid;grid-template-columns:1fr 1fr;gap:17px;margin-top:26px}.details section{padding:18px;border:1px solid var(--line);border-radius:11px;background:var(--paper)}.details h2{margin:0 0 9px;font-family:'Songti SC',serif;font-size:19px}.details p,.details li{margin:0;color:var(--muted);font-size:11px;line-height:1.9}.details ul{margin:0;padding-left:18px}.downloads{display:flex;flex-wrap:wrap;gap:9px;margin-top:14px}.downloads a{display:inline-block;padding:7px 9px;border:1px solid #c3cbb7;border-radius:5px;font-size:10px;text-decoration:none}.large-review{display:block;max-width:520px;width:100%;margin:15px auto 0;image-rendering:pixelated}footer{margin-top:24px;color:#8d9481;font-size:10px;line-height:1.9}@media(max-width:600px){main{padding:22px 12px 36px}.hero h1{font-size:30px}.hero p{font-size:12px}.labels,.size-row{grid-template-columns:34px repeat(3,minmax(0,1fr));gap:7px}.labels>span{font-size:13px}.labels small{font-size:8px}.comparison{padding:0 8px}.details{grid-template-columns:1fr}}</style></head><body><main><a class="back" href="../game-assets/index.html">← 返回原图素材库</a><header class="hero"><span class="eyebrow">ORIGINAL PIXEL STUDY · 64 × 64</span><h1>不是换图，是重新画一只奶狗。</h1><p>用我自己的简洁像素风，还原幼年边牧的半折耳、白面纹、深棕眼睛和短鼻口。没有复制参考图，也没有给现有头像简单加几撮毛。</p><div class="notice">左：当前 48px 头像 中：用户提供的幼年参考 右：原创 64px PixelSpec 头像。<br><strong>code-drawn, no image model</strong> 原图不直接缩小，新图从像素网格重新绘制。尚未替换正式游戏。</div></header><div class="labels"><span></span><span>当前头像<small>原生 48px</small></span><span>幼年参考<small>高清原图</small></span><span>原创奶狗<small>64px 网格</small></span></div><div class="comparison">${sizes}</div><div class="details"><section><h2>这次改变的形状</h2><ul><li>半折耳不是两块三角耳朵。</li><li>棕色虹膜、双层高光，不再只有黑点。</li><li>小鼻子和短嘴线，不再放大大舌头。</li><li>白面纹与胸前毛层，保留几组有意义的色块。</li></ul></section><section><h2>源文件与质量检查</h2><p>64×64 原生网格，15 色，透明背景。渲染 QA：partial_alpha = 0，off_palette = 0，无 failed／warned 检查项。轮廓扩展未启用，因此 outline 检查按实际源文件跳过。</p><div class="downloads"><a href="puppy.pixelspec.json" download>下载 PixelSpec</a><a href="render-v1/black-white/frames/puppy-pixel-portrait.png" download>下载 64px PNG</a><a href="render-v1/preview-x8.png" download>查看 8 倍原图</a><a href="render-v1/codeart-meta.json">渲染记录</a><a href="qa.json">QA 数据</a></div></section></div><section class="details" style="grid-template-columns:1fr"><h2>8 倍近看</h2><img class="large-review" src="render-v1/preview-x8.png" alt="原创幼犬头像的八倍像素预览"></section><footer>原创代码绘制，无图片模型 · 当前只完成黑白幼犬头像，四毛色与表情尚未扩展<br>源文件：scripts/pixel-avatar-study.py · 参考和 QA：docs/design-previews/pixel-avatar-study/</footer></main></body></html>`
  fs.writeFileSync(path.join(output, 'index.html'), html)
  fs.writeFileSync(path.join(output, 'manifest.json'), `${JSON.stringify({ status: 'design-study-not-integrated', art_source: 'code', disclosure: 'code-drawn, no image model', canvas: [64, 64], source: 'puppy.pixelspec.json', image: 'render-v1/black-white/frames/puppy-pixel-portrait.png', qa: 'qa.json', remaining: ['四种毛色', '表情与动作', '用户确认后生产接入'] }, null, 2)}\n`)
  fs.writeFileSync(path.join(output, 'README.md'), `# 原创幼犬像素头像\n\n用户希望用自己的画风还原幼年边牧，而不是继续替换参考图。本目录是 **64×64 原创 PixelSpec 黑白头像**，未接入正式游戏。\n\n- \`puppy.pixelspec.json\`：可编辑源文件，15 色，透明背景。\n- \`render-v1/\`：渲染帧、8 倍预览和 \`codeart-meta.json\`。\n- \`reference.webp\`：用户提供的幼年参考，仅用于对照。\n- \`index.html\`：当前头像、幼年参考、原创头像的 64／96／192px 对照。\n- \`qa.json\`：partial_alpha = 0，off_palette = 0，无 failed／warned 检查；outline 未启用，相关检查按源文件跳过。\n\n艺术来源为 **code-drawn, no image model**。参考图没有被缩小或抠图。四毛色、表情和动作尚未扩展，待用户确认主头像后再继续。\n\n更新：\`npm run export:art\`。渲染先写入临时目录，strict QC 通过后替换公开结果；不会用失败稿覆盖上一份验收结果。\n`)
  console.log('已导出原创幼犬像素头像')
}

if (path.basename(process.argv[1] ?? '') === 'export-pixel-avatar-study.cjs') exportPixelAvatarStudy()
