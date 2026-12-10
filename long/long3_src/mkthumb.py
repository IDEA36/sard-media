import json,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
tl=json.load(open('tl.json'))
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=br.new_page()
    pg.goto('file:///home/claude/long3/v.html'); pg.evaluate('([tl,m])=>init(tl,m)',[tl,'h'])
    im=Image.open(io.BytesIO(base64.b64decode(pg.evaluate('thumb()')))).resize((1280,720),Image.LANCZOS)
    im.save('thumb.png'); im.resize((320,180)).save('thumb_small.png'); br.close()
