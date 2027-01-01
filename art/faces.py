"""The portraits: cuts each sheet made with Gemini from our descriptions (invented people) into public/art/p/ and, for the detective, public/art/d/.
faces.jpg: case 01. faces2.jpg: cases 03 and 04. faces3.jpg: the four people in case 01 (2x2).
det_f1, det_f2, det_m1, det_m2.jpg: one person each in 36 looks (6x6). help_f, help_m.jpg: the sergeant in 36 looks (6x6).
Until a sheet arrives, drawn.mjs makes the stand-ins."""
import os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
SHEETS = {
    'faces.jpg': ('p', 'daniel claire marcus jo tom ray nina agnes dev colin leo sylvia aroha margaret - cho'.split()),
    'faces2.jpg': ('p', 'elena hannah adam paul vittorio matteo sadie leonard celia ines graham theo dominic marisol oskar helene'.split()),
    'faces3.jpg': ('p', 'edwin neil hugh norah'.split())}
# 6x6: along the top, black, brown and fair hair (twice: see below). Down the side, two rows for each choice, without and with glasses.
for s in 'fm':
    for w in '12': SHEETS[f'det_{s}{w}.jpg'] = ('d', [f'{s}{w}_{hair}{col}{hat}{spec}' for hair in 'abc' for spec in '01' for hat in '01' for col in 'knl'])
    SHEETS[f'help_{s}.jpg'] = ('p', [f'h_{s}_{race}{hair}{col}{spec}' for race in 'abc' for spec in '01' for hair in 'ab' for col in 'knl'])
for f, (d, who) in SHEETS.items():
    if not os.path.exists(f'{here}/{f}'): continue
    im = Image.open(f'{here}/{f}').convert('RGB'); n = round(len(who) ** .5); W, H = im.size[0] / n, im.size[1] / n; os.makedirs(f'{here}/../public/art/{d}', exist_ok=True)
    for i, w in enumerate(who):
        if w == "-": continue
        x, y = i % n * W, i // n * H
        im.crop((round(x) + 4, round(y) + 4, round(x + W) - 4, round(y + H) - 4)).resize((640, 802), Image.LANCZOS).save(f'{here}/../public/art/{d}/{w}.webp', quality=86, method=6)
