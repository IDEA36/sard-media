import sys,json,base64,subprocess
from playwright.sync_api import sync_playwright
a,b,name=float(sys.argv[1]),float(sys.argv[2]),sys.argv[3]; tl=json.load(open('tl.json')); FPS=tl['fps']
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]); pg=br.new_page(viewport={'width':400,'height':300})
    pg.on('pageerror',lambda e:print('ERR',e,flush=True))
    pg.goto('file:///home/claude/w13/v13.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_function('[...document.images].every(i=>i.complete)'); pg.evaluate('([a,b])=>init(a,b)',[tl,json.load(open('words.json'))]); pg.evaluate('document.fonts.load("60px AX")'); pg.wait_for_timeout(300)
    if name=='events': json.dump(pg.evaluate('SHOTS.map(x=>[x.s,x.e,x.tpl,(x.A.ev||"")+(x.A.conf||x.A.goal?" conf":"")+(x.A.fans?" fans":""),x.kt,x.A.u1||0])'),open('shots.json','w')); br.close(); sys.exit()
    f0,f1=round(a*FPS),round(b*FPS)
    ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-crf","21","-preset","veryfast","-pix_fmt","yuv420p","-r",str(FPS),name+'.tmp.mp4'],stdin=subprocess.PIPE)
    for fr in range(f0,f1):
        ff.stdin.write(base64.b64decode(pg.evaluate(f'frame({fr/FPS},.88)')))
        if (fr-f0)%900==0: print(name,fr-f0,'/',f1-f0,flush=True)
    ff.stdin.close(); rc=ff.wait(); br.close()
    import os
    if rc==0: os.replace(name+'.tmp.mp4',name+'.mp4')
    print(name,'done',rc,flush=True)
