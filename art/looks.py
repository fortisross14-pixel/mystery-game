"""Your detective and your sergeant: bald heads and loose pieces made with Gemini, layered into every look the game offers.
detectives.jpg (2x2), sergeants.jpg (3x2: light, medium, dark), pieces.jpg (3x3, on blue: bob, long, tied back; side parting, short, untidy; glasses, hat).
Writes public/art/d/<sex><who>_<hair><colour><hat><glasses>.webp and public/art/p/h_<sex>_<skin><hair><colour><glasses>.webp. Names given as arguments make only those, as PNG, in art/out/looks."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
here = os.path.dirname(os.path.abspath(__file__)); W, H = 800, 1000
blur = lambda a, r: np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)), float) / 255
def cells(f, nx, ny):
    im = Image.open(f'{here}/{f}').convert('RGB'); w, h = im.width / nx, im.height / ny
    return [im.crop((round(x * w) + 2, round(y * h) + 2, round(x * w + w) - 2, round(y * h + h) - 2)).resize((W, H), Image.LANCZOS) for y in range(ny) for x in range(nx)]
def key(im, hair=True):
    """Blue is never stronger than red or green in hair, felt or horn, so how blue a pixel is says how empty it is."""
    a = np.asarray(im, float) / 255; rg = a[..., :2].max(2); al = np.clip(1 - (a[..., 2] - rg), 0, 1); al = np.clip((al - .1) / .8, 0, 1)
    # beside the face the hair fades into a little forehead that came along with it, so the fade is made shorter there
    if hair: yy, xx = np.mgrid[:H, :W]; inner = np.clip(1.25 - ((xx - 405) / 185.) ** 2 - ((yy - 420) / 245.) ** 2, 0, .25) * 4; al = al * (1 - inner) + np.clip((al - .66) / .32, 0, 1) * inner
    c = np.clip(a / np.maximum(al, .12)[..., None], 0, 1)
    solid = np.clip((al - .8) / .15, 0, 1); c[..., 2] = np.minimum(c[..., 2], c[..., 1] * .9)
    # thin edges still carry some blue: give them the colour of the solid part beside them
    near = lambda r: (np.dstack([blur(c[..., i] * solid, r) for i in range(3)]), blur(solid, r)[..., None]); n1, w1 = near(6); n2, w2 = near(25); n = (n1 + n2 * .02) / np.maximum(w1 + w2 * .02, 1e-4)
    k = (1 - solid)[..., None] * (w2 > .004); lum = (c @ [.3, .6, .1])[..., None] / np.maximum((n @ [.3, .6, .1])[..., None], .02); c = c * (1 - k) + np.clip(n * np.clip(lum, .75, 1.15), 0, 1) * k
    return np.dstack([np.clip(c, 0, 1), al])
P = [key(x, i < 6) for i, x in enumerate(cells('pieces.jpg', 3, 3))]
PIECE = {'fa': P[0], 'fb': P[1], 'fc': P[2], 'ma': P[3], 'mb': P[4], 'mc': P[5]}
# how each piece sits on a head: width, height, right, down (about the middle of the crown)
FIT = {'fa': (1, 1, 0, 0), 'fb': (1, 1, 0, 0), 'fc': (1, 1, 0, 0), 'ma': (1, 1, 0, 0), 'mb': (1, 1, 0, 0), 'mc': (1, 1, 0, 0), 'specs': (1, 1, 0, -70), 'hat': (1.02, 1, 0, -45)}
# loose ends that hang behind the neck without joining anything
for k, y in (('fc', 520), ('mc', 545)): PIECE[k][..., 3] *= np.clip((y + 15 - np.arange(H)[:, None]) / 30, 0, 1)
def fit(p, k, dy=0, sx=1):
    w, h, dx, d = FIT[k]; w *= sx; cx, cy = 400, 137; im = [Image.fromarray((p[..., i] * (p[..., 3] if i < 3 else 1)).astype('f')).transform((W, H), Image.AFFINE, (1 / w, 0, cx - (cx + dx) / w, 0, 1 / h, cy - (cy + d + dy) / h), Image.BICUBIC) for i in range(4)]
    a = np.dstack([np.asarray(x) for x in im]); al = np.clip(a[..., 3], 0, 1); return np.dstack([np.clip(a[..., :3] / np.maximum(al, .02)[..., None], 0, 1), al])
def fair(p, L): q = np.array([.97, .835, .66]) * L ** np.array([.92, 1., 1.1]) * 1.17; f = np.clip((p[..., 2] / np.maximum(p[..., 1], .05) - .68) / .12, 0, 1)[..., None]; return p[..., :3] * (1 - f) * .6 + q * (1 - (1 - f) * .6)
def tint(p, col):
    L = (p[..., :3] @ [.3, .59, .11])[..., None]
    c = fair(p, L) if col == 'l' else np.array([.37, .262, .19]) * (L * 1.6) ** 1.25 if col == 'n' else np.array([.115, .1, .095]) * (L * 1.7) ** 1.3 + .012
    return np.dstack([np.clip(c, 0, 1), p[..., 3]])
def over(b, p): return b * (1 - p[..., 3:]) + p[..., :3] * p[..., 3:]
def shade(b, al, dx, dy, r, k): s = np.zeros_like(al); s[dy:, dx:] = al[:-dy, :-dx]; return b * (1 - k * blur(s, r)[..., None])
yy = np.arange(H)[:, None] * np.ones((1, W))
def look(face, hair, col, hat, specs, dy):
    b = np.asarray(face, float) / 255; h = tint(fit(PIECE[hair], hair, dy), col); t = fit(P[7], 'hat', dy) if hat else None
    if hat: h[..., 3] *= np.clip((yy - (HATLINE + dy)) / 14, 0, 1)
    b = shade(b, h[..., 3], 5, 9, 9, .38)
    b = over(b, h)
    if specs: g = fit(P[6], 'specs', dy); g[..., 3] *= 1 - h[..., 3] * np.clip((np.abs(np.arange(W) - 402) - 158) / 12, 0, 1); b = shade(b, g[..., 3], 3, 9, 4, .3); b = over(b, g)
    if hat:
        under = np.clip((192 - np.abs(np.arange(W) - 402)) / 30, 0, 1)[None, :] * np.exp(-np.maximum(yy - 308 - dy, 0) / 38) * (yy > 298 + dy); b = b * (1 - .62 * under[..., None]); b = shade(b, t[..., 3], 6, 20, 12, .35); b = over(b, t)
    return Image.fromarray((np.clip(b, 0, 1) * 255).astype('uint8'))
HATLINE = 300
D, G = cells('detectives.jpg', 2, 2), cells('sergeants.jpg', 3, 2); JOBS = {}
for i, w in enumerate(['f1', 'f2', 'm1', 'm2']):
    for h in 'abc':
        for c in 'knl':
            for hat in (0, 1):
                for sp in (0, 1): JOBS[f'{w}_{h}{c}{hat}{sp}'] = ('d', D[i], w[0] + h, c, hat, sp, 0)
for s in 'fm':
    for r in range(3):
        for h in 'ab':
            for c in 'knl':
                for sp in (0, 1): JOBS[f'h_{s}_{"abc"[r]}{h}{c}{sp}'] = ('p', G[(s == 'm') * 3 + r], {'fa': 'fc', 'fb': 'fa', 'ma': 'mc', 'mb': 'mb'}[s + h], c, 0, sp, -19)
if __name__ == '__main__':
    only = sys.argv[1:]; os.makedirs(f'{here}/out/looks', exist_ok=True)
    todo = only or [n for i, n in enumerate(JOBS) if i % int(os.environ.get('OF', 1)) == int(os.environ.get('PART', 0))]
    for n in todo:
        d, *a = JOBS[n]; im = look(*a)
        if only: im.save(f'{here}/out/looks/{n}.png')
        else: w = 480 if d == 'd' else 640; im.resize((w, round(w * 802 / 640)), Image.LANCZOS).save(f'{here}/../public/art/{d}/{n}.webp', quality=82, method=6)
