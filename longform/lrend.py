import sys, os, json, subprocess
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__)); FPS=24; tl=json.load(open(D+'/tl.json'))
a,b=float(sys.argv[1]),float(sys.argv[2]); name=sys.argv[3]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=br.new_page(viewport={"width":1920,"height":1080}); pg.goto("file://"+D+"/lv.html"); pg.evaluate("tl=>init(tl)",tl); pg.wait_for_timeout(400)
    f0,f1=round(a*FPS),round(b*FPS); tmp=f"{D}/{name}.tmp.mp4"
    ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-crf","20","-preset","veryfast","-pix_fmt","yuv420p","-r",str(FPS),tmp],stdin=subprocess.PIPE)
    for fr in range(f0,f1):
        pg.evaluate(f"render({fr/FPS})"); ff.stdin.write(pg.screenshot(type="jpeg",quality=88))
        if (fr-f0)%240==0: print(name,fr-f0,'/',f1-f0,flush=True)
    ff.stdin.close(); rc=ff.wait()
    if rc==0: os.replace(tmp,f"{D}/{name}.mp4")
    print(name,'done',rc,flush=True); br.close()
