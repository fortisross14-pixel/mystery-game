"""Turn finished renders into the small web pictures the game loads, and write the hotspot file. Safe to run again."""
import json, os, re, sys, glob
from PIL import Image, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); F = H + '/final'; O = H + '/../public/art'
def new(a, b): return not os.path.exists(b) or os.path.getmtime(a) > os.path.getmtime(b)
def save(im, out, q): os.makedirs(os.path.dirname(out), exist_ok=True); im.convert('RGB').save(out, 'WEBP', quality=q, method=5)
n = 0; spots = {}
src = {os.path.basename(p)[:-4]: p for p in (glob.glob(H + '/out/*.png') if '--draft' in sys.argv else []) if not os.path.basename(p).startswith('_')}
src.update({os.path.basename(p)[:-4]: p for p in glob.glob(F + '/*.png')})
for k, p in src.items():
    j = p[:-4] + '.json'
    if os.path.exists(j): spots[k] = {a: [round(x, 4) for x in b] for a, b in json.load(open(j)).items()}
    o = f'{O}/{k}.webp'
    if new(p, o): save(Image.open(p), o, 84); n += 1
for p in glob.glob(F + '/p/*.png'):
    o = f'{O}/p/{os.path.basename(p)[:-4]}.webp'
    if new(p, o): save(Image.open(p), o, 84); n += 1
for p in (glob.glob(H + '/out/ev/*.png') if '--draft' in sys.argv else []) + glob.glob(F + '/ev/*.png'):
    o = f'{O}/ev/{os.path.basename(p)[:-4]}.webp'
    if new(p, o): save(Image.open(p), o, 84); n += 1
need = {'doorbell': [8,16,12,8,16,16,12,12], 'lobby': [8,12,10], 'forecourt': [8,10,14,16], 'shopcam': [10,14], 'bridgecam': [10,8,20], 'barcam': [10,8,10]}; L = {'doorbell': 'a', 'lobby': 'e', 'forecourt': 'b', 'shopcam': 'c', 'bridgecam': 'd', 'barcam': 'f'}
for cam, segs in need.items():
    for i, N in enumerate(segs):
        seg = f'{L[cam]}{i+1}'; fs = [f'{F}/cctv/{cam}_{seg}_{k:02d}.png' for k in range(N)]
        if not all(os.path.exists(f) for f in fs): continue
        o = f'{O}/cctv/{cam}_{seg}.webp'
        if not new(max(fs, key=os.path.getmtime), o): continue
        a = Image.open(fs[0]); w, h = a.size; im = Image.new('RGB', (w * 4, h * -(-N // 4)))
        for k, f in enumerate(fs): im.paste(Image.open(f).convert('RGB'), (w * (k % 4), h * (k // 4)))
        save(im, o, 74); n += 1
json.dump(spots, open(H + '/../src/cases/second-glass/spots.json', 'w'), separators=(',', ':'))
print('written', n, 'pictures;', len(spots), 'with hotspots')
