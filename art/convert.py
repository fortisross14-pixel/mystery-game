"""Turn finished renders into the small web pictures the game loads, and write the hotspot file. Safe to run again."""
import json, os, re, sys, glob
from PIL import Image, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); F = H + '/final'; O = H + '/../public/art'
def new(a, b): return not os.path.exists(b) or os.path.getmtime(a) > os.path.getmtime(b)
def save(im, out, q): os.makedirs(os.path.dirname(out), exist_ok=True); im.convert('RGB').save(out, 'WEBP', quality=q, method=5)
txt = ''.join(open(p).read() for p in glob.glob(H + '/../src/**/*.ts*', recursive=True))
used = {m for m in re.findall(r"'((?:ev/)?\w+)'", txt)} | {f'{c}_{s}' for c, body in re.findall(r"\{ id: '(\w+)', name: '[^\n]*segs: \[\n(.*?)\] \}", txt, re.S) for s in re.findall(r"sg\('(\w+)'", body)}
n = 0; spots = {}
src = {os.path.basename(p)[:-4]: p for p in (glob.glob(H + '/out/*.png') if '--draft' in sys.argv else []) if not os.path.basename(p).startswith('_')}
src.update({os.path.basename(p)[:-4]: p for p in glob.glob(F + '/*.png')})
for k, p in src.items():
    if k not in used: continue
    j = p[:-4] + '.json'
    if os.path.exists(j): spots[k] = {a: [round(x, 4) for x in b] for a, b in json.load(open(j)).items()}
    o = f'{O}/{k}.webp'
    if new(p, o): save(Image.open(p), o, 84); n += 1
for p in (glob.glob(H + '/out/ev/*.png') if '--draft' in sys.argv else []) + glob.glob(F + '/ev/*.png'):
    o = f'{O}/ev/{os.path.basename(p)[:-4]}.webp'
    if 'ev/' + os.path.basename(p)[:-4] not in used: continue
    if new(p, o): save(Image.open(p), o, 84); n += 1
groups = {}
for p in glob.glob(F + '/cctv/*.png'):
    m = re.match(r'(\w+_[a-z]\d+)_(\d\d)\.png', os.path.basename(p)); groups.setdefault(m[1], {})[int(m[2])] = p
for seg, d in groups.items():
    if seg not in used or sorted(d) != list(range(len(d))): continue
    fs = [d[k] for k in sorted(d)]; o = f'{O}/cctv/{seg}.webp'
    if not new(max(fs, key=os.path.getmtime), o): continue
    a = Image.open(fs[0]); w, h = a.size; im = Image.new('RGB', (w * 4, h * -(-len(fs) // 4)))
    for k, f in enumerate(fs): im.paste(Image.open(f).convert('RGB'), (w * (k % 4), h * (k // 4)))
    save(im, o, 74); n += 1
for p in glob.glob(O + '/*.webp') + glob.glob(O + '/ev/*.webp') + glob.glob(O + '/cctv/*.webp'):
    k = os.path.relpath(p, O)[:-5].replace('cctv/', '')
    if k not in used: os.remove(p); print('no case uses', k)
spots = {k: v for k, v in spots.items() if k in used}
json.dump(spots, open(H + '/../src/cases/spots.json', 'w'), separators=(',', ':'))
print('written', n, 'pictures;', len(spots), 'with hotspots')
