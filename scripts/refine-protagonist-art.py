from pathlib import Path
import json
import shutil
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'docs/design-previews/protagonist-refinement/original'
OUTPUT = ROOT / 'public/art/cg-archive/protagonist'
RUNTIME = ROOT / 'public/art/cg-archive/protagonist-runtime'
QA = ROOT / 'docs/design-previews/protagonist-refinement/qa'
OUTPUT.mkdir(parents=True, exist_ok=True)
RUNTIME.mkdir(parents=True, exist_ok=True)
QA.mkdir(parents=True, exist_ok=True)


def background_surface(rgb):
    height, width = rgb.shape[:2]
    border = max(5, min(height, width) // 48)
    mask = np.zeros((height, width), dtype=bool)
    mask[:border, :] = True
    mask[-border:, :] = True
    mask[:, :border] = True
    mask[:, -border:] = True
    values = rgb[mask]
    centre = np.median(values, axis=0)
    distance = np.sqrt(np.sum((values - centre) ** 2, axis=-1))
    background = values[distance <= np.percentile(distance, 65)]
    colour = np.median(background, axis=0)
    return np.broadcast_to(colour, rgb.shape).copy()


def matte(image):
    rgb = np.asarray(image.convert('RGB'), dtype=np.float64)
    estimate = background_surface(rgb)
    difference = np.sqrt(np.sum((rgb - estimate) ** 2, axis=-1))
    candidates = difference < 18
    labels, _ = ndimage.label(candidates, structure=np.ones((3, 3)))
    border_labels = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
    background = np.isin(labels, border_labels[border_labels != 0])
    foreground = ~background
    components, count = ndimage.label(foreground, structure=np.ones((3, 3)))
    if count == 0:
        raise RuntimeError('没有识别到主角')
    sizes = np.bincount(components.ravel())
    sizes[0] = 0
    foreground = components == sizes.argmax()
    foreground = ndimage.binary_fill_holes(foreground)
    alpha = Image.fromarray((foreground * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.45))
    alpha_values = np.asarray(alpha, dtype=np.float64) / 255
    cleaned = rgb.copy()
    partial = (alpha_values > .03) & (alpha_values < .98)
    alpha_channel = alpha_values[..., None]
    unmixed = np.clip((rgb - (1 - alpha_channel) * estimate) / np.maximum(alpha_channel, .03), 0, 255)
    cleaned[partial] = unmixed[partial]
    rgba = np.dstack([np.clip(cleaned, 0, 255).astype(np.uint8), (alpha_values * 255).astype(np.uint8)])
    ys, xs = np.where(alpha_values > .03)
    if len(xs) == 0:
        raise RuntimeError('透明底处理结果为空')
    pad = 8
    box = (max(0, int(xs.min()) - pad), max(0, int(ys.min()) - pad), min(image.width, int(xs.max()) + pad + 1), min(image.height, int(ys.max()) + pad + 1))
    return Image.fromarray(rgba).crop(box), box, float(alpha_values.mean())


records = []
review = Image.new('RGB', (1280, 760), '#e8e5dc')
for index, pose in enumerate(['portrait', 'sit', 'stand', 'play']):
    source = Image.open(SOURCE / f'{pose}.png').convert('RGB')
    scale = min(1, 768 / max(source.size))
    resized = source.resize((round(source.width * scale), round(source.height * scale)), Image.Resampling.LANCZOS)
    sprite, box, coverage = matte(resized)
    sprite.save(OUTPUT / f'{pose}.webp', 'WEBP', lossless=True, quality=100, method=6)
    sprite.save(QA / f'{pose}.png')
    for row, color in enumerate(['#f6f0df', '#26332d']):
        panel = Image.new('RGBA', (320, 360), color)
        contained = sprite.copy()
        contained.thumbnail((286, 326), Image.Resampling.LANCZOS)
        panel.alpha_composite(contained, ((320 - contained.width) // 2, (350 - contained.height) // 2))
        review.paste(panel.convert('RGB'), (index * 320, row * 360 + 40))
    draw = ImageDraw.Draw(review)
    draw.text((index * 320 + 16, 15), pose, fill='#465747')
    records.append({
        'pose': pose,
        'art_source': 'existing',
        'source': f'docs/design-previews/protagonist-refinement/original/{pose}.png',
        'file': f'{pose}.webp',
        'size': list(sprite.size),
        'bytes': (OUTPUT / f'{pose}.webp').stat().st_size,
        'alpha_coverage': coverage,
        'crop_box': box,
        'matte': 'local Pillow/SciPy border-surface matte',
        'display': {'avatar_css_px': [48, 96, 192], 'scene_max_css_px': 360},
    })
review.save(QA / 'alpha-review.png')

palettes = {
    'red-white': ((53, 38, 31), (118, 81, 59), (176, 133, 100)),
    'blue-merle': ((48, 59, 71), (102, 119, 136), (170, 181, 192)),
    'golden': ((111, 81, 45), (194, 146, 77), (241, 206, 134)),
}
variants = []
coat_review = Image.new('RGB', (1280, 1160), '#e8e5dc')
for column, coat in enumerate(['black-white', *palettes]):
    for row, pose in enumerate(['portrait', 'sit', 'stand', 'play']):
        source = Image.open(OUTPUT / f'{pose}.webp').convert('RGBA')
        if coat != 'black-white':
            pixels = np.asarray(source).copy()
            rgb = pixels[..., :3].astype(np.float64)
            alpha = pixels[..., 3].astype(np.float64) / 255
            mean = rgb.mean(axis=-1)
            spread = rgb.max(axis=-1) - rgb.min(axis=-1)
            brown_eyes = (rgb[..., 0] > rgb[..., 1] + 2) & (rgb[..., 1] > rgb[..., 2] + 2) & (rgb[..., 0] < 150)
            mask = (alpha > .03) & (mean > 10) & (mean < 135) & (spread < 22) & ~brown_eyes
            shadow, middle, highlight = [np.array(color, dtype=np.float64) for color in palettes[coat]]
            amount = np.clip((mean - 20) / 60, 0, 1)
            lower = shadow + (middle - shadow) * np.clip(amount * 2, 0, 1)[..., None]
            upper = middle + (highlight - middle) * np.clip((amount - .5) * 2, 0, 1)[..., None]
            recolored = np.where((amount < .5)[..., None], lower, upper)
            if coat == 'blue-merle':
                noise = ndimage.gaussian_filter(np.random.default_rng(2026).random(mean.shape), sigma=13)
                patch = np.clip((noise - noise.mean()) * 9, 0, .48)[..., None]
                recolored = recolored * (1 - patch) + np.array([155, 169, 181]) * patch
            pixels[..., :3] = np.where(mask[..., None], np.clip(recolored, 0, 255), rgb).astype(np.uint8)
            source = Image.fromarray(pixels)
            coat_directory = OUTPUT / coat
            coat_directory.mkdir(exist_ok=True)
            source.save(coat_directory / f'{pose}.webp', 'WEBP', lossless=True, quality=100, method=6)
            source.save(QA / f'{coat}-{pose}.png')
        panel = Image.new('RGBA', (320, 280), '#f4efe2' if row % 2 == 0 else '#dce4d7')
        display = source.copy()
        display.thumbnail((288, 244), Image.Resampling.LANCZOS)
        panel.alpha_composite(display, ((320 - display.width) // 2, (272 - display.height) // 2))
        coat_review.paste(panel.convert('RGB'), (column * 320, row * 280 + 40))
        asset_path = OUTPUT / (pose + '.webp' if coat == 'black-white' else f'{coat}/{pose}.webp')
        runtime_path = RUNTIME / (pose + '.webp' if coat == 'black-white' else f'{coat}/{pose}.webp')
        runtime_path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(asset_path, runtime_path)
        variants.append({'coat': coat, 'pose': pose, 'file': pose + '.webp' if coat == 'black-white' else f'{coat}/{pose}.webp', 'runtime': f'cg-archive/protagonist-runtime/{pose}.webp' if coat == 'black-white' else f'cg-archive/protagonist-runtime/{coat}/{pose}.webp', 'bytes': asset_path.stat().st_size})
    ImageDraw.Draw(coat_review).text((column * 320 + 16, 15), coat, fill='#465747')
coat_review.save(QA / 'coat-review.png')
manifest = {
    'status': 'archive-reference-only',
    'art_source': 'existing',
    'route': 'user-provided-reference-local-processing',
    'generation': False,
    'estimateUsd': 0,
    'finish': 'HD pixel-like reference, not a native 48px sprite',
    'identity': '黑白边牧，半折耳、白色面纹与围脖、深棕眼睛、自然鼻口比例',
    'remaining': ['幼犬独立体型', '性格与连续互动帧', '夜间专用光影'],
    'variant_method': '逐像素明度映射保留毛层；蓝陨叠加低频云斑，非独立重新绘制',
    'variants': variants,
    'pipeline_note': 'Forge Python 3.12 dependencies unavailable; existing local Pillow/SciPy used. No generated image or Forge approval is claimed.',
    'assets': records,
}
(OUTPUT / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'assets': len(records), 'output': str(OUTPUT), 'qa': str(QA / 'alpha-review.png')}, ensure_ascii=False))
