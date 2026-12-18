import sys,json,base64
from playwright.sync_api import sync_playwright
tl=json.load(open(sys.argv[1])); ts=[float(x) for x in sys.argv[3:]]; out=sys.argv[2]
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=br.new_page(viewport={'width':400,'height':300})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/w11/v11.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_function('[...document.images].every(i=>i.complete)'); pg.evaluate('tl=>init(tl)',tl); pg.evaluate('document.fonts.load("60px AX")'); pg.wait_for_timeout(300)
    from PIL import Image; import io
    ims=[Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f'frame({t},.85)')))).resize((640,360)) for t in ts]
    cols=3; rows=(len(ims)+cols-1)//cols; sheet=Image.new('RGB',(640*cols,360*rows))
    for i,im in enumerate(ims): sheet.paste(im,((i%cols)*640,(i//cols)*360))
    sheet.save(out); print('errs',errs[:5]); br.close()
