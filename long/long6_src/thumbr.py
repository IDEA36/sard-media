import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page(viewport={'width':400,'height':300})
    pg.goto('file:///home/claude/w6/t6.html');pg.evaluate('document.fonts.ready');pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(400)
    pg.evaluate("init({segs:[{s:0,e:1}],amp:[],laughs:[],fps:24})");pg.evaluate("drawThumb()")
    d=pg.evaluate("C.toDataURL('image/png').split(',')[1]");open('thumb.png','wb').write(base64.b64decode(d));br.close()
