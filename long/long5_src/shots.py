import sys,json,base64
from playwright.sync_api import sync_playwright
tl=json.load(open('tl.json')); ts=[float(x) for x in sys.argv[2:]]; out=sys.argv[1]
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=br.new_page(viewport={'width':400,'height':300})
    msgs=[];pg.on('console',lambda m:msgs.append(m.text)); pg.on('pageerror',lambda e:msgs.append('ERR '+str(e)))
    pg.goto('file:///home/claude/w5/v.html'); pg.evaluate('document.fonts.ready'); pg.evaluate('tl=>init(tl)',tl); pg.evaluate('document.fonts.load("60px AX")'); pg.wait_for_timeout(300)
    for i,t in enumerate(ts):
        open(f'{out}_{i:02d}.jpg','wb').write(base64.b64decode(pg.evaluate(f'frame({t},.85)')))
    print('\n'.join(msgs[:10])); br.close()
