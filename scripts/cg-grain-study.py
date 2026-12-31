from pathlib import Path
import hashlib
import json
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance

root = Path(__file__).resolve().parents[1]
source_path = root / 'docs/design-previews/cg-grain-study/original/portrait.png'
output = root / 'public/art/cg-archive/grain-study'
output.mkdir(parents=True, exist_ok=True)
source = Image.open(source_path).convert('RGB')
original = source.copy()
original.thumbnail((1000, 1000), Image.Resampling.LANCZOS)
original.save(output / 'original.webp', 'WEBP', quality=92, method=6)
variants = [
    {'id': 'fine', 'grid': 192, 'colors': 32, 'saturation': .9, 'blue': .96, 'label': '轻度颗粒'},
    {'id': 'classic', 'grid': 128, 'colors': 28, 'saturation': .86, 'blue': .92, 'label': '标准颗粒'},
    {'id': 'bold', 'grid': 96, 'colors': 20, 'saturation': .8, 'blue': .88, 'label': '强颗粒'},
]
records = []
review = Image.new('RGB', (1024, 1100), '#e8e5dc')
for index, variant in enumerate(variants):
    small = source.resize((variant['grid'], variant['grid']), Image.Resampling.LANCZOS)
    small = ImageEnhance.Color(small).enhance(variant['saturation'])
    small = ImageEnhance.Contrast(small).enhance(.98)
    channels = np.asarray(small).astype(np.float64)
    channels[..., 0] *= 1 + (1 - variant['blue']) * .4
    channels[..., 2] *= variant['blue']
    small = Image.fromarray(np.clip(channels, 0, 255).astype(np.uint8))
    small = small.quantize(colors=variant['colors'], method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB')
    large = small.resize((768, 768), Image.Resampling.NEAREST)
    large.save(output / f"grain-{variant['grid']}.png", optimize=True)
    records.append({**variant, 'file': f"grain-{variant['grid']}.png", 'bytes': (output / f"grain-{variant['grid']}.png").stat().st_size, 'resampling': 'nearest', 'dither': 'none', 'canvas': [768, 768]})
    x = (index % 2) * 512
    y = (index // 2) * 550
    review.paste(large.resize((512, 512), Image.Resampling.NEAREST), (x, y + 38))
    ImageDraw.Draw(review).text((x + 14, y + 14), f"{variant['id'].upper()} · {variant['grid']} GRID / {variant['colors']} COLORS", fill='#465747')
review.paste(original.resize((512, 512), Image.Resampling.LANCZOS), (512, 588))
ImageDraw.Draw(review).text((526, 602), 'ORIGINAL', fill='#465747')
review.save(root / 'docs/design-previews/cg-grain-study/comparison.png')
manifest = {
    'status': 'archive-reference-only',
    'art_source': 'existing-image-processing',
    'generation': False,
    'source': 'docs/design-previews/cg-grain-study/original/portrait.png',
    'source_sha256': hashlib.sha256(source_path.read_bytes()).hexdigest(),
    'process': ['resize with Lanczos', 'reduce saturation slightly', 'warm colour balance', 'median-cut palette', 'nearest-neighbour enlargement'],
    'dither': 'none',
    'scanlines': False,
    'variants': records,
}
(output / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'variants': len(records), 'comparison': 'docs/design-previews/cg-grain-study/comparison.png'}, ensure_ascii=False))
