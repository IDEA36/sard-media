import sys,json,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
tl=json.load(open('tl.json')); mode=sys.argv[1]; ts=[float(x) for x in sys.argv[2:]]
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=br.new_page(viewport={'width':1920,'height':1920})
    msgs=[];pg.on('console',lambda m:msgs.append(m.text));pg.on('pageerror',lambda e:msgs.append('ERR '+str(e)))
    pg.goto('file:///home/claude/long3/v.html'); pg.evaluate('([tl,m])=>init(tl,m)',[tl,mode])
    ims=[]
    for t in ts:
        try: ims.append(Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'frame({t})')))))
        except Exception as e: print('fail',t,e); ims.append(Image.new('RGB',(1920,1080),'red'))
    print('\n'.join(msgs[:10]))
    w,h=ims[0].size; sc=640/w if mode=='h' else 360/w; tw,th=int(w*sc),int(h*sc); cols=3
    sheet=Image.new('RGB',(tw*cols,th*((len(ims)+cols-1)//cols)))
    for i,im in enumerate(ims): sheet.paste(im.resize((tw,th)),((i%cols)*tw,(i//cols)*th))
    sheet.save('sheet.jpg',quality=85); br.close()
