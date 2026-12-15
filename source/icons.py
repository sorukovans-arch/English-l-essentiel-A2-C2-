# Génère les icônes (180, 192, 512 px). Usage : python3 icons.py [dossier]
import sys
from pathlib import Path
from PIL import Image, ImageDraw
OUT=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parent.parent
def icon(n,path):
    S=n*4; im=Image.new('RGB',(S,S),'#0a4fbf'); d=ImageDraw.Draw(im)
    c=S/2; k=S/512
    # paper plane (fits safe zone ~ 60%)
    pts=[(c-150*k,c+10*k),(c+160*k,c-120*k),(c+40*k,c+150*k),(c-10*k,c+40*k)]
    d.polygon(pts,fill='white')
    d.polygon([(c-10*k,c+40*k),(c+160*k,c-120*k),(c+15*k,c+75*k)],fill='#cfe0ff')
    d.polygon([(c-10*k,c+40*k),(c-5*k,c+120*k),(c+15*k,c+75*k)],fill='#ff4f2b')
    # dashed trail
    for i in range(4):
        x=c-200*k+i*35*k; y=c+120*k-i*10*k
        d.rounded_rectangle([x,y,x+20*k,y+9*k],radius=4*k,fill='#ffffff')
    im.resize((n,n),Image.LANCZOS).save(path)
for n in (180,192,512): icon(n,OUT/f'icon-{n}.png')
