import base64,json
from playwright.sync_api import sync_playwright
js='''(()=>{X.setTransform(1,0,0,1,0,0);
const g=X.createRadialGradient(W*.32,H*.55,50,W*.32,H*.55,1100);g.addColorStop(0,'#1e3a8a');g.addColorStop(1,'#050816');X.fillStyle=g;X.fillRect(0,0,W,H);
for(let i=0;i<120;i++){S();X.globalAlpha=.3+.5*R(i);circ(R(i)*W,R(i+40)*H,2+R(i+3)*3,'#fff',0);RS()}
const cx=560,cy=640,r=380;circ(cx,cy,r+40,'rgba(56,189,248,.18)',0);circ(cx,cy,r,'#1d4ed8',10,L);S();X.beginPath();X.arc(cx,cy,r-5,0,TAU);X.clip();
[[-180,-150,190,120],[120,-40,170,150],[-60,170,160,90],[230,220,120,80]].forEach(e=>ell(cx+e[0],cy+e[1],e[2],e[3],'#16a34a',0));
for(let i=0;i<10;i++){const a=R(i)*TAU;S();X.globalAlpha=.9;X.strokeStyle='#FFD23F';X.lineWidth=6;X.beginPath();X.moveTo(cx+cos(a)*r*.7*R(i+2),cy+sin(a)*r*.7*R(i+3));X.quadraticCurveTo(cx,cy-120,cx+cos(a+2)*r*.8,cy+sin(a+2)*r*.6);X.stroke();RS()}
X.fillStyle='rgba(0,0,0,.45)';X.fillRect(cx-r,cy-r,r,2*r);RS();
S();X.translate(cx+r*.05,cy);X.rotate(.35);X.fillStyle='#fff';X.beginPath();for(let y=-r-60;y<=r+60;y+=60){X.lineTo((y/60)%2?26:-26,y)}X.lineTo(60,r+60);X.lineTo(60,-r-60);X.closePath();X.globalAlpha=.0;X.fill();RS();
S();X.strokeStyle='#E2132B';X.lineWidth=26;X.lineCap='round';X.beginPath();X.moveTo(cx-60,cy-r-30);X.lineTo(cx+30,cy-160);X.lineTo(cx-40,cy-20);X.lineTo(cx+40,cy+140);X.lineTo(cx-20,cy+r+30);X.stroke();RS();
kid(1500,1140,2.6,{thobe:1,face:'shock',al:[-120,-60],ar:[-60,-120]});
at(0,1170,520,1,()=>{phone(0,0,1.45,{scr:'#0f172a',rot:-.15,buzz:1,bc:'#E2132B'})});noNet(1170,500,.42,1);
const t1='النت ',t2='!انقطع';X.font='150px AX';const w1=X.measureText(t1).width,w2=X.measureText(t2).width;const w=w1+w2+120;
S();X.translate(1300,125);X.rotate(-.03);X.shadowColor='rgba(0,0,0,.6)';X.shadowOffsetY=16;box(-w/2,-110,w,220,40,'#FFD23F',0);X.shadowColor='transparent';box(-w/2,-110,w,220,40,null,10,'#14161a');
X.textBaseline='middle';X.direction='ltr';X.textAlign='right';X.fillStyle='#14161a';X.fillText(t1,w/2-50,12);X.fillStyle='#E2132B';X.fillText(t2,w/2-50-w1,12);RS();
S();X.translate(W,H);X.rotate(-PI/4);X.fillStyle='#E2132B';X.fillRect(-430,-330,860,120);X.strokeStyle='#fff';X.lineWidth=6;X.strokeRect(-430,-330,860,120);T('٢٤ ساعة!',0,-268,74,'#fff');RS();
return C.toDataURL('image/jpeg',.92).split(',')[1]})()'''
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page(viewport={'width':400,'height':300})
    pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file:///home/claude/w16/v16.html');pg.evaluate('document.fonts.ready');pg.evaluate('([a,b])=>init(a,b)',[{'segs':[],'amp':[0],'total':1,'fps':30},[]]);pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(300)
    open('thumb.jpg','wb').write(base64.b64decode(pg.evaluate(js)))
    br.close()
from PIL import Image;im=Image.open('thumb.jpg').resize((1280,720),Image.LANCZOS);im.save('thumb16.jpg',quality=90);im.resize((320,180)).save('thumb_small.jpg')
