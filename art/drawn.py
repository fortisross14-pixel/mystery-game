"""Drawn stand-ins to web pictures. A photograph with the same name in photos/ wins."""
import glob, os
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); O = H + '/../public/art/'
for p in glob.glob(H + '/out/drawn/*/*.png'):
    k = '/'.join(p.split('/')[-2:])[:-4]; d = k[0] == 'd'; os.makedirs(O + k[0], exist_ok=True)
    Image.open(p).convert('RGB').crop((0, 0, 594, 744)).resize((320, 401) if d else (480, 602) if k.startswith('p/h_') else (640, 802), Image.LANCZOS).save(O + k + '.webp', quality=78 if d else 84, method=5)
