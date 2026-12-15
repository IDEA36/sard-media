import sys,json,base64
from playwright.sync_api import sync_playwright
tl=json.load(open('tl.json'))
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=br.new_page(viewport={'width':400,'height':300})
    pg.goto('file:///home/claude/w8/v.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_function('[...document.images].every(i=>i.complete)'); pg.evaluate('tl=>init(tl)',tl); pg.evaluate('document.fonts.load("60px AX")'); pg.wait_for_timeout(300)
    for t in sys.argv[1:]:
        open(f'shot_{t}.jpg','wb').write(base64.b64decode(pg.evaluate(f'frame({t},.85)')))
    br.close()
