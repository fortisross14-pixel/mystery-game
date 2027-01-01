"""Flat artwork used inside the 3D scenes (photos, plans, prints)."""
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import random, math, os
os.makedirs('assets/gen', exist_ok=True); random.seed(5)
def photo(name, people, bg, size=(480, 600), extra=None, sky=None):
    w, h = size; im = Image.new('RGB', size, bg); d = ImageDraw.Draw(im)
    for y in range(h):
        f = y / h; c = tuple(int(a * (1 - f) + b * f) for a, b in zip(sky or bg, tuple(int(v * .6) for v in bg))); d.line([(0, y), (w, y)], fill=c)
    if extra: extra(d, w, h)
    for x, H, top, hair, skin, dress in people:
        y0 = h - H; r = H * .1; cx = x
        d.rounded_rectangle([cx - r * 2, y0 + r * 2.1, cx + r * 2, h + 40], r * 1.2, fill=top)
        if dress: d.polygon([(cx - r * 1.2, h * .8), (cx + r * 1.2, h * .8), (cx + r * 2.8, h), (cx - r * 2.8, h)], fill=top)
        d.rectangle([cx - r * .4, y0 + r * 1.5, cx + r * .4, y0 + r * 2.5], fill=skin)
        d.ellipse([cx - r * 1.05, y0 - r * .15, cx + r * 1.05, y0 + r * 1.9], fill=hair); d.ellipse([cx - r * .78, y0 + r * .1, cx + r * .78, y0 + r * 2.05], fill=skin)
    im = im.filter(ImageFilter.GaussianBlur(w / 190)); im.save(f'assets/gen/{name}.png')
S = (214, 170, 146)
photo('ph_wedding', [(190, 430, (40, 44, 52), (70, 50, 36), S, 0), (300, 385, (232, 228, 220), (110, 72, 48), S, 1)], (150, 165, 140), sky=(205, 214, 214))
photo('ph_family', [(150, 470, (88, 40, 44), (122, 86, 60), S, 0), (300, 330, (190, 186, 176), (225, 222, 216), S, 0), (450, 400, (60, 84, 92), (110, 72, 48), S, 0)], (140, 150, 130), (600, 480), sky=(196, 206, 210))
def whale(d, w, h):
    d.rectangle([0, h * .78, w, h], fill=(62, 52, 46)); d.ellipse([w * .55, h * .52, w * .9, h * .68], fill=(126, 82, 42)); d.polygon([(w * .86, h * .6), (w * .98, h * .45), (w * .97, h * .62)], fill=(126, 82, 42)); d.rectangle([w * .62, h * .68, w * .84, h * .78], fill=(30, 26, 24))
photo('ph_award', [(160, 500, (36, 40, 50), (70, 50, 36), S, 0)], (96, 90, 96), extra=whale, sky=(150, 138, 130))
def plan(name, ink, paper, seed, elev=False):
    random.seed(seed); w, h = 1000, 700; im = Image.new('RGB', (w, h), paper); d = ImageDraw.Draw(im)
    for x in range(0, w, 50): d.line([(x, 0), (x, h)], fill=tuple(int(a * .93 + b * .07) for a, b in zip(paper, ink)))
    for y in range(0, h, 50): d.line([(0, y), (w, y)], fill=tuple(int(a * .93 + b * .07) for a, b in zip(paper, ink)))
    if elev:
        pts = [(100, 520)] + [(100 + i * 20, 520 - 260 * math.sin(i / 40 * math.pi) * (1 + .18 * math.sin(i / 3.2))) for i in range(41)] + [(900, 520)]
        d.line(pts + [pts[0]], fill=ink, width=4)
        for i in range(2, 39, 2): d.line([(100 + i * 20, 520), pts[i + 1]], fill=ink, width=1)
        d.line([(40, 520), (960, 520)], fill=ink, width=5)
        for i in range(26): x = 60 + i * 35; d.line([(x, 540 + 6 * math.sin(i)), (x + 24, 540 + 6 * math.sin(i + 1))], fill=ink, width=2)
    else:
        def sub(x0, y0, x1, y1, n):
            d.rectangle([x0, y0, x1, y1], outline=ink, width=5)
            if n == 0 or min(x1 - x0, y1 - y0) < 90: return
            if x1 - x0 > y1 - y0: m = random.uniform(.35, .65) * (x1 - x0) + x0; sub(x0, y0, m, y1, n - 1); sub(m, y0, x1, y1, n - 1)
            else: m = random.uniform(.35, .65) * (y1 - y0) + y0; sub(x0, y0, x1, m, n - 1); sub(x0, m, x1, y1, n - 1)
        sub(120, 90, 880, 610, 4)
        for _ in range(9): x, y = random.randint(150, 820), random.randint(120, 560); d.arc([x, y, x + 60, y + 60], 0, 90, fill=ink, width=2)
    d.rectangle([780, 640, 980, 690], outline=ink, width=2); d.text((790, 655), 'MERCER HALE ARCHITECTS', fill=ink); im.save(f'assets/gen/{name}.png')
plan('plan_centre', (34, 44, 62), (222, 216, 202), 2, True); plan('plan_a', (34, 44, 62), (228, 224, 212), 4); plan('plan_b', (200, 215, 235), (28, 48, 84), 7); plan('plan_c', (40, 40, 44), (224, 222, 214), 11)

photo('ph_boys', [(190, 360, (70, 90, 60), (88, 60, 40), S, 0), (380, 430, (50, 60, 90), (70, 48, 34), S, 0)], (110, 130, 140), (600, 450), sky=(190, 200, 205), extra=lambda d, w, h: (d.rectangle([0, h * .55, w, h * .72], fill=(92, 112, 124)), d.rectangle([0, h * .72, w, h], fill=(120, 112, 100))))
if not os.path.exists('assets/gen/ph_house.png'): Image.open('assets/gen/bg_farmland_overcast_120.png').resize((600, 450)).save('assets/gen/ph_house.png')
def wallmap():
    w, h = 1000, 700; im = Image.new('RGB', (w, h), (196, 186, 156)); d = ImageDraw.Draw(im); rn = random.Random(11)
    for _ in range(40): x, y, r = rn.randrange(w), rn.randrange(h), rn.randrange(20, 90); d.ellipse([x - r, y - r * .6, x + r, y + r * .6], fill=(178, 180, 142))
    riv = [(x, 420 + 90 * math.sin(x / 170) + x * .05) for x in range(600, 1001, 10)]; d.polygon([(0, 560), (120, 500), (190, 610), (160, 700), (0, 700)], fill=(120, 146, 156)); d.line([(860, 0), (840, 160), (880, 300), (850, 430), (800, 560), (830, 700)], fill=(120, 146, 156), width=26, joint='curve')
    for i in range(16): x0 = 120 + 42 * (i % 8); d.line([(x0, 180), (x0 + 30, 560)], fill=(232, 226, 206), width=5); y0 = 190 + 48 * (i % 8); d.line([(90, y0), (480, y0 - 20)], fill=(232, 226, 206), width=5)
    d.line([(300, 330), (460, 290), (570, 230), (680, 270), (750, 330), (850, 430), (940, 560)], fill=(190, 96, 60), width=9, joint='curve')
    for i in range(0, w, 100): d.line([(i, 0), (i, h)], fill=(170, 162, 136), width=1)
    for i in range(0, h, 100): d.line([(0, i), (w, i)], fill=(170, 162, 136), width=1)
    for x, y in ((300, 330), (220, 400), (570, 230), (600, 190), (750, 330), (850, 430), (940, 560), (480, 140)): d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=(170, 30, 26))
    im.save('assets/gen/wallmap.png')
    im = Image.new('RGB', (960, 540), (10, 16, 18)); d = ImageDraw.Draw(im)
    for i in range(4): x, y = 12 + 474 * (i % 2), 12 + 262 * (i // 2); b = Image.open('assets/gen/' + ('view_mercer', 'bg_moonless_golf_120', 'bg_autumn_road_120', 'bg_dikhololo_night_120')[i] + '.png').convert('L').resize((462, 254)).convert('RGB').point(lambda v: int(v * .55)); im.paste(b, (x, y))
    im.save('assets/gen/cctv_screen.png')
wallmap()
