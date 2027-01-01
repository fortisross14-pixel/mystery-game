"""The sixteen portraits: cuts faces.jpg (a 4x4 sheet made with Gemini from our descriptions; invented people) into public/art/p/."""
import os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); im = Image.open(here + '/faces.jpg').convert('RGB'); W, H = im.size[0] / 4, im.size[1] / 4
who = 'daniel claire marcus jo tom ray nina agnes dev colin leo sylvia aroha margaret iris cho'.split()
for i, w in enumerate(who):
    x, y = i % 4 * W, i // 4 * H
    im.crop((round(x) + 4, round(y) + 4, round(x + W) - 4, round(y + H) - 4)).resize((640, 802), Image.LANCZOS).save(f'{here}/../public/art/p/{w}.webp', quality=86, method=6)
