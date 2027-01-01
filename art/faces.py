"""The portraits: cuts each 4x4 sheet made with Gemini from our descriptions (invented people) into public/art/p/ and, for the detective, public/art/d/.
faces.jpg: case 01. faces2.jpg: cases 02 and 03 (until it exists, standins.mjs draws them). detectives.jpg: the sixteen faces to choose from."""
import os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
SHEETS = {
    'faces.jpg': ('p', 'daniel claire marcus jo tom ray nina agnes dev colin leo sylvia aroha margaret iris cho'.split()),
    'faces2.jpg': ('p', 'elena hannah adam paul vittorio matteo sadie leonard celia ines graham theo dominic marisol oskar helene'.split()),
    'detectives.jpg': ('d', [f'd{i + 1:02d}' for i in range(16)])}
for f, (d, who) in SHEETS.items():
    if not os.path.exists(f'{here}/{f}'): continue
    im = Image.open(f'{here}/{f}').convert('RGB'); W, H = im.size[0] / 4, im.size[1] / 4; os.makedirs(f'{here}/../public/art/{d}', exist_ok=True)
    for i, w in enumerate(who):
        x, y = i % 4 * W, i // 4 * H
        im.crop((round(x) + 4, round(y) + 4, round(x + W) - 4, round(y + H) - 4)).resize((640, 802), Image.LANCZOS).save(f'{here}/../public/art/{d}/{w}.webp', quality=86, method=6)
