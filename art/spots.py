"""spots.py out.png cols name...: finished pictures with their hotspots drawn on, for checking by eye."""
import sys, json, os
from PIL import Image, ImageDraw
fs = sys.argv[3:]; c = int(sys.argv[2]); W = 1920 // c; H = W * 9 // 16; im = Image.new('RGB', (1920, H * -(-len(fs) // c)))
for i, f in enumerate(fs):
    p = Image.open(f'final/{f}.png').convert('RGB').resize((W, H)); d = ImageDraw.Draw(p)
    if os.path.exists(f'final/{f}.json'):
        for k, (x, y, w, h) in json.load(open(f'final/{f}.json')).items(): d.rectangle([x * W, y * H, (x + w) * W, (y + h) * H], outline=(255, 220, 90)); d.text((x * W + 3, y * H + 2), k, fill=(255, 255, 255))
    im.paste(p, (W * (i % c), H * (i // c)))
im.save(sys.argv[1])
