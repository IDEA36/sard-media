import sys,json,base64
from playwright.sync_api import sync_playwright
tl=json.load(open('tl.json'));ts=[float(x) for x in sys.argv[1:]]
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page(viewport={'width':400,'height':300})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file:///home/claude/w9/v9.html');pg.evaluate('document.fonts.ready');pg.wait_for_function('[...document.images].every(i=>i.complete)');pg.evaluate('tl=>init(tl)',tl);pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(300)
    for t in ts: open(f'/tmp/s_{t}.jpg','wb').write(base64.b64decode(pg.evaluate(f'frame({t},.85)')))
    br.close()
