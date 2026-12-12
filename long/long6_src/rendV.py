import json,base64,subprocess
from playwright.sync_api import sync_playwright
tl=json.load(open('tl.json'));s=[q for q in tl['segs'] if q['id']=='jerk'][0]
t0,t1=s['s']-0.1,s['e']+0.3;FPS=30;hook=["ليش تحس إنك","طحت وأنت نايم؟"]
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page(viewport={'width':400,'height':300})
    pg.goto('file:///home/claude/w6/v.html');pg.evaluate('document.fonts.ready');pg.evaluate('tl=>initV(tl)',tl);pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(300)
    ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-crf","20","-preset","veryfast","-pix_fmt","yuv420p","vshort.mp4"],stdin=subprocess.PIPE)
    n=int((t1-t0)*FPS)
    for i in range(n): ff.stdin.write(base64.b64decode(pg.evaluate('a=>frameV(a[0],"jerk",a[1],a[2],a[3],.9)',[i/FPS,hook,t0,t1])))
    ff.stdin.close();ff.wait();br.close()
subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t0),'-t',str(t1-t0),'-i','voice.wav','-ss',str(t0),'-t',str(t1-t0),'-i','music.wav','-i','vshort.mp4','-filter_complex','[0]volume=1[v];[1]volume=0.08[m];[v][m]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5[a]','-map','2:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','short_final.mp4'],check=True)
print('ok',t1-t0)
