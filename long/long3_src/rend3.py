import sys,json,base64,subprocess
from playwright.sync_api import sync_playwright
mode,a,b,name=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]; FPS=30 if mode=='v' else 24
tl=json.load(open('tl.json'))
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=br.new_page(viewport={'width':800,'height':600})
    pg.goto('file:///home/claude/long3/v.html'); pg.evaluate('([tl,m])=>init(tl,m)',[tl,mode])
    f0,f1=round(a*FPS),round(b*FPS)
    ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-crf","20","-preset","veryfast","-pix_fmt","yuv420p","-r",str(FPS),name+'.mp4'],stdin=subprocess.PIPE)
    for fr in range(f0,f1):
        ff.stdin.write(base64.b64decode(pg.evaluate(f'frame({fr/FPS},.92)')))
        if (fr-f0)%600==0: print(name,fr-f0,'/',f1-f0,flush=True)
    ff.stdin.close(); print(name,'done',ff.wait(),flush=True); br.close()
