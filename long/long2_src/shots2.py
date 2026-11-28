# render one frame per scene/sub-shot (mid of each sub) into a contact sheet
import sys, os, json
from playwright.sync_api import sync_playwright
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__)); tl=json.load(open(D+'/tl.json'))
ts=[]
for i,(P,S) in enumerate(zip(tl['paras'],tl['scenes'])):
    n=len(S) if isinstance(S,list) else 1; w=(P['e']-P['s'])/n
    for m in range(n): ts.append((i,m,P['s']+m*w+w*float(os.environ.get('F','.7'))))
sel=sys.argv[1:] and [x for x in ts if x[0] in map(int,sys.argv[1:])] or ts
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1920,"height":1080}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file://"+D+"/lv.html"); pg.evaluate("tl=>init(tl)",tl); pg.wait_for_timeout(300)
    ims=[]
    for i,m,t in sel:
        pg.evaluate(f"render({t})"); f=f"{D}/s_{i:03d}_{m}.jpg"; pg.screenshot(path=f,type="jpeg",quality=70); ims.append(f)
    print("errors",errs[:3]); b.close()
W,H=480,270;cols=4
for k in range(0,len(ims),16):
    sh=Image.new('RGB',(W*cols,H*4),'black')
    for j,f in enumerate(ims[k:k+16]): sh.paste(Image.open(f).resize((W,H)),((j%cols)*W,(j//cols)*H))
    sh.save(f"{D}/sheet_{k//16}.jpg",quality=80)
print(len(ims),'frames')
