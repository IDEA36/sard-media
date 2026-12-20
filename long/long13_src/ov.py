import base64
from playwright.sync_api import sync_playwright
html='''<html><head><style>@font-face{font-family:AX;src:url(fonts/Almarai-ExtraBold.ttf)}</style></head><body><div style="font-family:AX">ا</div><canvas id=c width=1080 height=1920></canvas><script>
function rr(X,x,y,w,h,r){X.beginPath();X.moveTo(x+r,y);X.arcTo(x+w,y,x+w,y+h,r);X.arcTo(x+w,y+h,x,y+h,r);X.arcTo(x,y+h,x,y,r);X.arcTo(x,y,x+w,y,r);X.closePath()}
function draw(mode){const C=document.getElementById('c'),X=C.getContext('2d');X.clearRect(0,0,1080,1920);X.textAlign='center';X.textBaseline='middle';X.direction='rtl';
 if(mode==0){ // top title
  rr(X,60,230,960,300,44);X.fillStyle='#FFD23F';X.fill();X.lineWidth=10;X.strokeStyle='#14161a';X.stroke();
  X.font='112px AX';X.fillStyle='#14161a';X.fillText('هدف من',540,320);X.fillStyle='#E2132B';X.fillText('نص الملعب!',540,450);
  X.font='64px AX';X.lineWidth=12;X.strokeStyle='#14161a';X.strokeText('السعودية ضد بلجيكا ١٩٩٤',540,620);X.fillStyle='#fff';X.fillText('السعودية ضد بلجيكا ١٩٩٤',540,620);
  X.font='60px AX';X.strokeText('القصة كاملة في القناة',540,1420);X.fillStyle='#FFD23F';X.fillText('القصة كاملة في القناة',540,1420);
 } else { // end card
  X.fillStyle='rgba(10,14,24,.82)';X.fillRect(0,0,1080,1920);rr(X,90,700,900,420,50);X.fillStyle='#FFD23F';X.fill();X.lineWidth=10;X.strokeStyle='#14161a';X.stroke();
  X.font='96px AX';X.fillStyle='#14161a';X.fillText('القصة كاملة',540,840);X.fillText('في القناة',540,980);
  X.fillStyle='#FFD23F';X.beginPath();X.moveTo(540,420);X.lineTo(420,600);X.lineTo(490,600);X.lineTo(490,660);X.lineTo(590,660);X.lineTo(590,600);X.lineTo(660,600);X.closePath();X.fill();
  X.font='70px AX';X.fillStyle='#fff';X.fillText('اشترك في سرد',540,1300)}
 return C.toDataURL('image/png').split(',')[1]}
</script></body></html>'''
open('ov.html','w').write(html)
with sync_playwright() as p:
    br=p.chromium.launch(args=["--allow-file-access-from-files"]);pg=br.new_page()
    pg.goto('file:///home/claude/w13/ov.html');pg.evaluate('document.fonts.load("60px AX")');pg.wait_for_timeout(400)
    for m in (0,1): open(f'ov{m}.png','wb').write(base64.b64decode(pg.evaluate(f'draw({m})')))
    br.close()
