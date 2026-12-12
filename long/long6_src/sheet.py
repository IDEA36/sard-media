import json,subprocess,sys,glob,os
from PIL import Image, ImageDraw
tl=json.load(open('tl.json'))
ids=sys.argv[1].split(',')
ts=[];labs=[]
for s in tl['segs']:
    if s['id'] in ids or s['kind'] in ids:
        B=s.get('beats') or [s['s']]
        for i,b in enumerate(B):
            e=B[i+1] if i+1<len(B) else s['e']; t=b+min(2.2,(e-b)*.6); ts.append(t); labs.append(f"{s['id']} b{i} {t:.1f}")
for f in glob.glob('sh/x_*.jpg'): os.remove(f)
subprocess.run(['python3','shots.py','sh/x']+[str(t) for t in ts],check=True)
fs=sorted(glob.glob('sh/x_*.jpg')); n=len(fs); cols=3; w,h=640,360
W=Image.new('RGB',(cols*w,((n+cols-1)//cols)*(h+24)),'white'); d=ImageDraw.Draw(W)
for i,f in enumerate(fs):
    x,y=(i%cols)*w,(i//cols)*(h+24); W.paste(Image.open(f).resize((w,h)),(x,y+24)); d.text((x+6,y+4),labs[i],fill='black')
W.save(sys.argv[2],quality=82); print(n)
