import sys
from PIL import Image, ImageDraw
import json, os
fs=sys.argv[2:]; cols=2 if len(fs)<5 else 3; W=800 if cols==2 else 640
ims=[]
for f in fs:
    i=Image.open(f'out/{f}.png').convert('RGB'); d=ImageDraw.Draw(i)
    if os.path.exists(f'out/{f}.json'):
        for k,(x,y,w,h) in json.load(open(f'out/{f}.json')).items():
            d.rectangle([x*i.width,y*i.height,(x+w)*i.width,(y+h)*i.height],outline=(255,220,60)); d.text((x*i.width+3,y*i.height+2),k,fill=(255,255,120))
    ims.append(i.resize((W,int(W*i.height/i.width))))
H=max(i.height for i in ims); rows=-(-len(ims)//cols); o=Image.new('RGB',(W*cols,H*rows))
for n,i in enumerate(ims): o.paste(i,((n%cols)*W,(n//cols)*H))
o.save(sys.argv[1])
