import base64
from playwright.sync_api import sync_playwright
js='''(()=>{const A={ev:'solo',opp:'BEL',u0:.62,u1:.62,dur:2};const p=lerp(34,99,eio(.62/.9)),zz=34+sin(.62*16)*4.5;const _sc=setCam;setCam=(a,b,c)=>_sc(p-6,zz-16,2.0);TPL.play(5,0,0,A);setCam=_sc;const hp=proj(p,zz);
// darken edges
const g=X.createRadialGradient(W*.55,H*.55,200,W/2,H/2,1100);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');X.fillStyle=g;X.fillRect(0,0,W,H);
// run path arrow over the pitch
S();X.setLineDash([30,22]);X.strokeStyle='#FFD23F';X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(60,1040);X.bezierCurveTo(400,900,hp[0]-500,hp[1]+150,hp[0]-90,hp[1]+10);X.stroke();X.setLineDash([]);RS();
at(0,420,930,1,()=>{box(-190,-70,380,140,70,'#14161a',0);T('٧٠ متر!',0,8,92,'#FFD23F')},-.06);
// title pill
const t1='هدف من  ',t2='نص الملعب';X.font='150px AX';const w1=X.measureText(t1).width,w2=X.measureText(t2).width;const w=w1+w2+140;
S();X.translate(W/2,170);X.rotate(-.02);X.shadowColor='rgba(0,0,0,.5)';X.shadowOffsetY=16;box(-w/2,-115,w,230,40,'#FFD23F',0);X.shadowColor='transparent';box(-w/2,-115,w,230,40,null,10,'#14161a');
X.textBaseline='middle';X.direction='ltr';X.textAlign='right';X.fillStyle='#14161a';X.fillText(t1,w/2-55,12);X.fillStyle='#E2132B';X.fillText(t2,w/2-55-w1-30,12);RS();
// ribbon
S();X.translate(W-0,H-0);X.rotate(-PI/4);X.fillStyle='#E2132B';X.fillRect(-420,-330,840,120);X.strokeStyle='#fff';X.lineWidth=6;X.strokeRect(-420,-330,840,120);T('قصة حقيقية',0,-268,70,'#fff');RS();

return C.toDataURL('image/jpeg',.92).split(',')[1]})()'''
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page(viewport={'width':400,'height':300})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file:///home/claude/w13/v13.html');pg.evaluate('document.fonts.ready');pg.wait_for_function('[...document.images].every(i=>i.complete)');pg.evaluate('([a,b])=>init(a,b)',[{'segs':[],'amp':[0],'total':1,'fps':30},[]]);pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(300)
    open('thumb.jpg','wb').write(base64.b64decode(pg.evaluate(js)))
    br.close()
from PIL import Image;im=Image.open('thumb.jpg').resize((1280,720),Image.LANCZOS);im.save('thumb13.jpg',quality=90);im.resize((320,180)).save('thumb_small.jpg')
