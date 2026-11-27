import sys, os, json
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__)); tl=json.load(open(D+'/tl.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1080,"height":1920}); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file://"+D+"/v.html"); pg.evaluate("tl=>init(tl)",tl); pg.wait_for_timeout(300)
    for t in sys.argv[1:]:
        pg.evaluate(f"render({t})"); pg.screenshot(path=f"{D}/s_{t}.jpg",type="jpeg",quality=80)
    print("errors",errs); b.close()
