import base64,sys
from playwright.sync_api import sync_playwright
js='''(()=>{photo('cr1',[.5,.6,1.08]);
const g=X.createRadialGradient(W*.5,H*.6,250,W/2,H/2,1150);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.5)');X.fillStyle=g;X.fillRect(0,0,W,H);
S();X.strokeStyle='#FFD23F';X.lineWidth=18;X.setLineDash([40,24]);X.beginPath();X.ellipse(W*.53,H*.63,500,185,0,0,TAU);X.stroke();RS();
at(0,W*.86,H*.45,1,()=>{circ(0,0,110,'#E2132B',10,'#fff');T('؟',0,36,150,'#fff')},.1);
const t1='مين ',t2='سوّاها؟';X.font='170px AX';const w1=X.measureText(t1).width,w2=X.measureText(t2).width;const w=w1+w2+140;
S();X.translate(W/2,175);X.rotate(-.02);X.shadowColor='rgba(0,0,0,.5)';X.shadowOffsetY=16;box(-w/2,-125,w,250,44,'#FFD23F',0);X.shadowColor='transparent';box(-w/2,-125,w,250,44,null,10,'#14161a');
X.textBaseline='middle';X.direction='ltr';X.textAlign='right';X.fillStyle='#14161a';X.fillText(t1,w/2-55,14);X.fillStyle='#E2132B';X.fillText(t2,w/2-55-w1,14);RS();
S();X.translate(W,H);X.rotate(-PI/4);X.fillStyle='#E2132B';X.fillRect(-420,-330,840,120);X.strokeStyle='#fff';X.lineWidth=6;X.strokeRect(-420,-330,840,120);T('قصة حقيقية',0,-268,70,'#fff');RS();
return C.toDataURL('image/jpeg',.92).split(',')[1]})()'''
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page(viewport={'width':400,'height':300})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file:///home/claude/w14/v14.html');pg.evaluate('document.fonts.ready');pg.wait_for_function('[...document.images].every(i=>i.complete)');pg.evaluate('([a,b])=>init(a,b)',[{'segs':[],'amp':[0],'total':1,'fps':30},[]]);pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(300)
    open('thumb.jpg','wb').write(base64.b64decode(pg.evaluate(js)))
    br.close()
from PIL import Image;im=Image.open('thumb.jpg').resize((1280,720),Image.LANCZOS);im.save('thumb14.jpg',quality=90);im.resize((320,180)).save('thumb_small.jpg')
