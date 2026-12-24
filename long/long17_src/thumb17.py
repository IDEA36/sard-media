import base64,json
from playwright.sync_api import sync_playwright
js='''(()=>{X.setTransform(1,0,0,1,0,0);const t=0.4;
const g=X.createRadialGradient(W*.38,H*.6,50,W*.38,H*.6,1200);g.addColorStop(0,'#FFB13B');g.addColorStop(.55,'#F2643A');g.addColorStop(1,'#7A1E5A');X.fillStyle=g;X.fillRect(0,0,W,H);
S();X.translate(W*.38,H*.6);X.globalAlpha=.18;X.fillStyle='#fff';for(let i=0;i<18;i++){X.rotate(TAU/18);X.beginPath();X.moveTo(0,0);X.lineTo(2200,-150);X.lineTo(2200,150);X.fill()}RS();
cat(700,860,3.4,0.7,{talk:1});
crow(1640,330,.9,1.1,{talk:1});bee(1300,200,1.1,0.3,-.2);
kid(1560,1120,2.1,{thobe:1,face:'shock',al:[-120,-60],ar:[-60,-120]});
S();X.translate(640,190);X.rotate(-.04);const t1='القطوة ',t2='كلمتني!';X.font='140px AX';const w1=X.measureText(t1).width,w2=X.measureText(t2).width;const w=w1+w2+110;
X.shadowColor='rgba(0,0,0,.5)';X.shadowOffsetY=16;box(-w/2,-110,w,220,50,'#FFD23F',0);X.shadowColor='transparent';box(-w/2,-110,w,220,50,null,10,'#14161a');pth('M-40 100 L-110 200 L40 100Z','#FFD23F',10,'#14161a');X.fillStyle='#FFD23F';X.fillRect(-60,80,110,26);
X.textBaseline='middle';X.direction='rtl';X.textAlign='right';X.fillStyle='#14161a';X.fillText(t1,w/2-55,12);X.fillStyle='#E2132B';X.fillText(t2,w/2-55-w1,12);RS();
S();X.translate(W,H);X.rotate(-PI/4);X.fillStyle='#E2132B';X.fillRect(-430,-330,860,120);X.strokeStyle='#fff';X.lineWidth=6;X.strokeRect(-430,-330,860,120);T('يوم كامل!',0,-268,74,'#fff');RS();
return C.toDataURL('image/jpeg',.92).split(',')[1]})()'''
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page(viewport={'width':400,'height':300})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file:///home/claude/w12/v12.html');pg.evaluate('document.fonts.ready');pg.evaluate('([a,b])=>init(a,b)',[{'segs':[],'amp':[0],'total':1,'fps':30},[]]);pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(300)
    open('thumb.jpg','wb').write(base64.b64decode(pg.evaluate(js)))
    br.close()
from PIL import Image;im=Image.open('thumb.jpg').resize((1280,720),Image.LANCZOS);im.save('thumb17.jpg',quality=90);im.resize((320,180)).save('thumb_small.jpg')
