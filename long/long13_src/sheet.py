import json,base64,sys
from playwright.sync_api import sync_playwright
tl=json.load(open('tl.json'));S=json.load(open('shots.json'))
ts=[float(x) for x in sys.argv[1:]] if len(sys.argv)>1 else [ (s[0]+s[1])/2 for s in S][::6]
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page(viewport={'width':400,'height':300})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file:///home/claude/w13/v13.html');pg.evaluate('document.fonts.ready');pg.wait_for_function('[...document.images].every(i=>i.complete)');pg.evaluate('([a,b])=>init(a,b)',[tl,json.load(open('words.json'))]);pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(300)
    for i,t in enumerate(ts): open(f'sh/s{i:03d}.jpg','wb').write(base64.b64decode(pg.evaluate(f'frame({t},.7)')))
    br.close()
print(len(ts))
