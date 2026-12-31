from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
source = root / 'docs/design-previews/birth-scenes/original'
output = root / 'public/art/cg-archive/birth-scenes'
output.mkdir(parents=True, exist_ok=True)

for home in ('city', 'country', 'grassland'):
    original = Image.open(source / f'{home}.png').convert('RGB')
    if original.width / original.height != 16 / 9:
        original = ImageOps.fit(original, (2560, 1440), method=Image.Resampling.LANCZOS)
    image = original.resize((1920, 1080), Image.Resampling.LANCZOS)
    target = output / f'{home}.webp'
    image.save(target, 'WEBP', quality=90, method=6)
    print(f'{home}: {image.width}x{image.height}, {target.stat().st_size} bytes')
