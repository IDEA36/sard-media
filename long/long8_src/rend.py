import sys,json,base64,subprocess
from playwright.sync_api import sync_playwright
a,b,name=float(sys.argv[1]),float(sys.argv[2]),sys.argv[3]; FPS=24
tl=json.load(open('tl.json'))
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=br.new_page(viewport={'width':400,'height':300})
    pg.goto('file:///home/claude/w8/v.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_function('[...document.images].every(i=>i.complete)'); pg.evaluate('tl=>init(tl)',tl); pg.evaluate('document.fonts.load("60px AX")'); pg.wait_for_timeout(300)
    f0,f1=round(a*FPS),round(b*FPS)
    ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-crf","23","-preset","veryfast","-pix_fmt","yuv420p","-r",str(FPS),name+'.mp4'],stdin=subprocess.PIPE)
    for fr in range(f0,f1):
        ff.stdin.write(base64.b64decode(pg.evaluate(f'frame({fr/FPS},.9)')))
        if (fr-f0)%1200==0: print(name,fr-f0,'/',f1-f0,flush=True)
    ff.stdin.close(); print(name,'done',ff.wait(),flush=True); br.close()
