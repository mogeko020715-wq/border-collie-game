from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]
output = root / 'docs/design-previews/pixel-avatar-study'
output.mkdir(parents=True, exist_ok=True)
width = height = 64
grid = [['.'] * width for _ in range(height)]


def rect(x, y, w, h, value):
    for yy in range(max(0, y), min(height, y + h)):
        for xx in range(max(0, x), min(width, x + w)):
            grid[yy][xx] = value


def ellipse(cx, cy, rx, ry, value):
    for yy in range(max(0, int(cy - ry - 1)), min(height, int(cy + ry + 2))):
        for xx in range(max(0, int(cx - rx - 1)), min(width, int(cx + rx + 2))):
            if (xx - cx) ** 2 / rx ** 2 + (yy - cy) ** 2 / ry ** 2 <= 1:
                grid[yy][xx] = value


def polygon(points, value):
    ys = [point[1] for point in points]
    for yy in range(max(0, min(ys)), min(height, max(ys) + 1)):
        for xx in range(width):
            inside = False
            previous = len(points) - 1
            for index, (xi, yi) in enumerate(points):
                xj, yj = points[previous]
                if (yi > yy) != (yj > yy) and xx < (xj - xi) * (yy - yi) / (yj - yi) + xi:
                    inside = not inside
                previous = index
            if inside:
                grid[yy][xx] = value


def line(x0, y0, x1, y1, value):
    steps = max(abs(x1 - x0), abs(y1 - y0), 1)
    for step in range(steps + 1):
        x = round(x0 + (x1 - x0) * step / steps)
        y = round(y0 + (y1 - y0) * step / steps)
        if 0 <= x < width and 0 <= y < height:
            grid[y][x] = value


def tuft(points, value='m'):
    for start, end in zip(points, points[1:]):
        line(*start, *end, value)


polygon([(21, 13), (26, 10), (31, 12), (36, 10), (42, 14), (48, 19), (51, 28), (50, 37), (46, 45), (40, 52), (33, 56), (25, 54), (18, 49), (13, 42), (11, 33), (13, 23), (17, 17)], 'd')
polygon([(27, 12), (31, 7), (33, 12), (37, 9), (40, 14), (35, 16), (30, 14)], 'd')
polygon([(9, 17), (16, 12), (23, 13), (22, 18), (18, 22), (17, 29), (10, 27), (7, 23)], 'd')
polygon([(42, 14), (49, 11), (55, 16), (57, 22), (54, 28), (48, 25), (46, 20)], 'd')
polygon([(13, 28), (8, 31), (12, 34), (8, 38), (14, 38), (11, 43), (17, 42)], 'd')
polygon([(49, 26), (54, 28), (52, 32), (57, 34), (51, 38), (54, 41), (48, 43)], 'd')
polygon([(18, 18), (22, 16), (20, 22), (17, 27), (15, 24)], 's')
polygon([(47, 17), (51, 17), (53, 23), (50, 25), (48, 22)], 's')
polygon([(11, 19), (15, 17), (18, 19), (16, 23), (12, 24), (10, 22)], 'p')
polygon([(48, 18), (52, 19), (53, 22), (50, 24), (47, 22)], 'p')
rect(12, 20, 3, 2, 'q')
rect(49, 20, 3, 2, 'q')
polygon([(28, 13), (32, 11), (36, 14), (35, 20), (33, 25), (35, 31), (37, 38), (35, 44), (31, 47), (27, 43), (29, 36), (27, 30), (26, 22)], 'w')
rect(29, 14, 2, 3, 'c')
rect(34, 17, 1, 3, 'c')
rect(27, 23, 2, 2, 'c')
polygon([(15, 30), (21, 28), (26, 31), (29, 37), (28, 44), (24, 49), (18, 46), (13, 41), (12, 35)], 'w')
polygon([(38, 32), (44, 28), (49, 31), (50, 37), (47, 44), (42, 49), (36, 50), (33, 46), (36, 40)], 'w')
polygon([(24, 36), (28, 33), (34, 34), (39, 37), (40, 42), (36, 47), (29, 47), (24, 43)], 'w')
polygon([(18, 43), (22, 46), (26, 48), (28, 54), (25, 60), (20, 58), (17, 52)], 'c')
polygon([(40, 44), (45, 42), (48, 47), (46, 54), (43, 60), (38, 58), (36, 51)], 'w')
polygon([(27, 46), (32, 48), (37, 46), (40, 53), (38, 60), (33, 62), (28, 60), (25, 54)], 'w')
polygon([(17, 47), (20, 51), (21, 57), (19, 60), (16, 56), (15, 50)], 't')
polygon([(44, 47), (46, 49), (45, 54), (43, 56), (42, 52)], 't')
tuft([(23, 51), (25, 54), (24, 58)], 't')
tuft([(31, 52), (30, 56), (32, 60)], 'c')
tuft([(37, 51), (36, 55), (37, 58)], 't')
tuft([(19, 19), (17, 22), (17, 25)], 'm')
tuft([(23, 15), (26, 15), (25, 18)], 'm')
tuft([(40, 16), (43, 17), (44, 20)], 'm')
tuft([(14, 31), (16, 33), (15, 36)], 'm')
tuft([(47, 29), (49, 31), (48, 34)], 'm')
tuft([(20, 44), (22, 46), (23, 47)], 'm')
tuft([(42, 43), (44, 41), (46, 40)], 'm')
tuft([(16, 24), (18, 22), (19, 20)], 'h')
tuft([(45, 20), (47, 19), (49, 20)], 'h')
tuft([(21, 24), (23, 23), (24, 24)], 'm')
tuft([(39, 24), (41, 23), (43, 24)], 'm')
for cx in (22, 42):
    ellipse(cx, 29, 4, 5, 'k')
    ellipse(cx, 30, 3, 4, 'b')
    ellipse(cx, 30, 2, 3, 'k')
    rect(cx - 1, 27, 2, 2, 'w')
    rect(cx + 1, 31, 1, 1, 'g')
    rect(cx - 1, 33, 2, 1, 'g')
polygon([(28, 38), (31, 37), (35, 37), (38, 39), (37, 42), (34, 44), (30, 43), (28, 41)], 'n')
rect(30, 38, 3, 1, 'l')
rect(30, 40, 2, 2, 'k')
rect(35, 40, 2, 2, 'k')
rect(32, 44, 1, 2, 'n')
line(30, 46, 33, 47, 'o')
line(33, 47, 36, 46, 'o')
rect(30, 48, 4, 1, 'c')
rect(34, 47, 2, 1, 'c')

palette = {
    'd': '#29312f', 's': '#202725', 'm': '#46524c', 'h': '#68756b',
    'w': '#faf6e9', 'c': '#e2e5d9', 't': '#c7d0c5',
    'p': '#a87b80', 'q': '#6b4f56', 'k': '#1e2423', 'b': '#63432d',
    'g': '#a16e3f', 'n': '#262827', 'l': '#66645e', 'o': '#7e6f66',
}
spec = {
    'schema': 'codeart2d.pixelspec.v1',
    'name': 'puppy-pixel-portrait',
    'canvas': [64, 64],
    'anchor_px': [32, 62],
    'palette': palette,
    'variants': {'black-white': {}},
    'outline': {'mode': 'none'},
    'layers': [{'name': 'puppy-portrait', 'z': 0, 'origin': [0, 0], 'rows': [''.join(row) for row in grid]}],
}
(output / 'puppy.pixelspec.json').write_text(json.dumps(spec, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(output / 'puppy.pixelspec.json')
