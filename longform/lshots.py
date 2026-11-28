import sys, os, json
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__)); tl=json.load(open(D+'/tl.json'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1920,"height":1080}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file://"+D+"/lv.html"); pg.evaluate("tl=>init(tl)",tl); pg.wait_for_timeout(300)
    for a in sys.argv[1:]:
        i=int(a); P=tl['paras'][i]; t=P['s']+min(3.0,(P['e']-P['s'])*.6)
        pg.evaluate(f"render({t})"); pg.screenshot(path=f"{D}/p_{i:03d}.jpg",type="jpeg",quality=70)
    print("errors",errs); b.close()
