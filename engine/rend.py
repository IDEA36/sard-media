import sys, os, json, subprocess
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__)); FPS=30; tl=json.load(open(D+'/tl.json'))
st=[0]+[s["s"]-.1 for s in tl["sent"][1:]]+[tl["total"]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1080,"height":1920}); pg.goto("file://"+D+"/v.html"); pg.evaluate("tl=>init(tl)",tl); pg.wait_for_timeout(300)
    for k in map(int,sys.argv[1:]):
        f0,f1=round(st[k]*FPS),round(st[k+1]*FPS); tmp=f"{D}/seg{k:02d}.tmp.mp4"
        ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-crf","18","-preset","veryfast","-pix_fmt","yuv420p","-r",str(FPS),tmp],stdin=subprocess.PIPE)
        for fr in range(f0,f1):
            pg.evaluate(f"render({fr/FPS})"); ff.stdin.write(pg.screenshot(type="jpeg",quality=92))
        ff.stdin.close(); rc=ff.wait()
        if rc==0: os.replace(tmp,f"{D}/seg{k:02d}.mp4")
        print("scene",k,f1-f0,rc,flush=True)
    b.close()
