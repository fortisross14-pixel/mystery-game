import sys
from PIL import Image
fs = sys.argv[3:]; c = int(sys.argv[2]); W = 1920 // c; H = W * 9 // 16
im = Image.new('RGB', (1920, H * ((len(fs) + c - 1) // c)))
for i, f in enumerate(fs): im.paste(Image.open(f).convert('RGB').resize((W, H)), (W * (i % c), H * (i // c)))
im.save(sys.argv[1])
