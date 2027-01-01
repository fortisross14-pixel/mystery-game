"""The portraits: cuts each sheet made with Gemini from our descriptions (invented people) into public/art/p/ and, for the detective, public/art/d/.
faces.jpg: case 01. faces2.jpg: cases 03 and 04. faces3.jpg: the four people in case 01 (2x2).
Your detective and the sergeant are made by looks.py."""
import os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
SHEETS = {
    'faces.jpg': ('p', 'daniel claire marcus jo tom ray nina agnes dev colin leo sylvia aroha margaret - cho'.split()),
    'faces2.jpg': ('p', 'elena hannah adam paul vittorio matteo sadie leonard celia ines graham theo dominic marisol oskar helene'.split()),
    'faces3.jpg': ('p', 'edwin neil hugh norah'.split())}
for f, (d, who) in SHEETS.items():
    if not os.path.exists(f'{here}/{f}'): continue
    im = Image.open(f'{here}/{f}').convert('RGB'); n = round(len(who) ** .5); W, H = im.size[0] / n, im.size[1] / n; os.makedirs(f'{here}/../public/art/{d}', exist_ok=True)
    for i, w in enumerate(who):
        if w == "-": continue
        x, y = i % n * W, i // n * H
        im.crop((round(x) + 4, round(y) + 4, round(x + W) - 4, round(y + H) - 4)).resize((640, 802), Image.LANCZOS).save(f'{here}/../public/art/{d}/{w}.webp', quality=86, method=6)
