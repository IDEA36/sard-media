// ---------- speed helpers ----------
const runP=(t,a=1.25)=>walkP(t*15,a,1);
function speedLines(t,n,seed,cols,y0=0,y1=H,len=600,a=.7){X.save();X.lineCap='round';for(let i=0;i<n;i++){const y=y0+R(seed+i)*(y1-y0),sp=2500+R(i*5)*2500,L=len*(.4+R(i*3));const x=W+L-((R(i*11)*W*2+t*sp)%(W*2+L));X.globalAlpha=a*(.4+.6*R(i*7));X.strokeStyle=cols[i%cols.length];X.lineWidth=3+R(i*13)*9;X.beginPath();X.moveTo(x,y);X.lineTo(x+L,y);X.stroke()}X.restore()}
function after(o,n=4,dx=-90){for(let i=n;i>=1;i--){X.save();X.globalAlpha=.18*(n-i+1)/n;fig(Object.assign({},{head:'gold',shirt:'#FFFFFF',collar:'#13A8A0'},o,{x:o.x+dx*i,sh:0}));X.restore()}return hero(o)}
function trail(x,y,w,t,col='rgba(230,200,150,.8)'){for(let i=0;i<14;i++){const k=i/14;glow(x-k*w+sin(t*9+i)*10,y-20-R(i)*60*k,30+k*70,col,.55*(1-k))}}
function dashFX(lt,sl,hx,hy){if(sl==null)return;const d=lt-sl;if(d<0||d>.9)return;
  if(d<.12){X.save();X.globalAlpha=(.12-d)/.12*.6;X.fillStyle='#fff';X.fillRect(0,0,W,H);X.restore()}
  X.save();X.globalAlpha=(1-d/.9)*.85;X.translate(hx,hy);for(let i=0;i<26;i++){X.rotate(TAU/26);X.strokeStyle=i%2?'#FFE14A':'#fff';X.lineWidth=10;X.beginPath();X.moveTo(120+d*900,0);X.lineTo(260+d*1500,0);X.stroke()}X.restore();
  if(d<.55){X.save();X.globalAlpha=1-d/.55;txt('ووووش!',hx>W/2?380:W-380,300,96,'#FFE14A','#111',16);X.restore()}}
// ---------- props ----------
function road(){X.fillStyle=lg(0,760,0,H,['#3a4150','#1f2430']);X.fillRect(0,760,W,H);X.fillStyle='#E9ECEF';X.fillRect(0,770,W,10);X.fillRect(0,1060,W,10)}
function dashes(t,sp,y=920,col='#FFE14A'){X.fillStyle=col;for(let i=-1;i<12;i++){const x=((i*220-t*sp)%(W+220)+W+220)%(W+220)-220;X.fillRect(x,y,130,16)}}
function cupM(x,y,r=0,s=1){X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);X.fillStyle='rgba(230,245,255,.75)';X.beginPath();X.moveTo(-34,-50);X.lineTo(34,-50);X.lineTo(26,50);X.lineTo(-26,50);X.closePath();X.fill();X.fillStyle='#fff';X.beginPath();X.moveTo(-31,-25);X.lineTo(31,-25);X.lineTo(26,46);X.lineTo(-26,46);X.closePath();X.fill();X.strokeStyle='rgba(120,160,200,.9)';X.lineWidth=4;X.beginPath();X.moveTo(-34,-50);X.lineTo(-26,50);X.lineTo(26,50);X.lineTo(34,-50);X.stroke();X.restore()}
function school(x,base){X.fillStyle=lg(0,base-420,0,base,['#FFE1A8','#F2B86B']);X.fillRect(x-420,base-380,840,380);X.fillStyle='#2E86C1';X.beginPath();X.moveTo(x-460,base-380);X.lineTo(x,base-520);X.lineTo(x+460,base-380);X.fill();
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){X.fillStyle='#BDE7FF';rr(x-370+i*128,base-330+j*130,80,90,8);X.fill()}X.fillStyle='#8B5A2B';rr(x-70,base-160,140,160,10);X.fill();X.fillStyle='#fff';rr(x-180,base-460,360,62,14);X.fill();txt('المدرسة',x,base-428,46,'#1C1C1E',null);
  X.fillStyle='#1E8449';X.fillRect(x+470,base-420,10,420);X.fillStyle='#27AE60';X.fillRect(x+480,base-420,120,74)}
function house(x,base,s,col,seed){X.save();X.translate(x,base);X.scale(s,s);X.fillStyle=lg(0,-300,0,0,[shade(col,30),col]);X.fillRect(-160,-300,320,300);X.fillStyle=shade(col,-40);X.fillRect(-175,-320,350,30);for(let i=0;i<5;i++){X.fillStyle=shade(col,-20);X.fillRect(-170+i*80,-345,40,26)}
  X.fillStyle='#7FC8F8';rr(-120,-240,80,90,6);X.fill();rr(40,-240,80,90,6);X.fill();X.fillStyle=['#8B4513','#1F618D','#7D3C98'][seed%3];rr(-40,-140,80,140,8);X.fill();X.restore()}
function field(){sky('#3AA0FF','#8FD8FF','#E9F7FF');for(let i=0;i<5;i++)cloud(i*430-60,100+R(i+31)*120,.85);
  X.fillStyle='#9AA6B2';X.fillRect(0,520,W,120);X.fillStyle=lg(0,600,0,H,['#E5603B','#B9402A']);X.fillRect(0,600,W,H);X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=8;for(let i=0;i<6;i++){X.beginPath();X.moveTo(0,640+i*80);X.lineTo(W,640+i*80);X.stroke()}
  X.fillStyle='#2E7D32';X.fillRect(0,560,W,44);for(let i=0;i<30;i++){glow(30+i*66,540,30,['#FF5A5A','#FFD54A','#3B82F6','#22C55E'][i%4],.6)}}
function whistle(x,y){ell(x,y,30,20,'#C0C7D0');X.fillStyle='#9AA3AD';X.fillRect(x-60,y-12,40,24)}
function goal(x,y,s=1){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='#fff';X.lineWidth=14;X.beginPath();X.moveTo(0,0);X.lineTo(0,-300);X.lineTo(380,-300);X.lineTo(380,0);X.stroke();X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=3;for(let i=1;i<10;i++){X.beginPath();X.moveTo(i*38,-300);X.lineTo(i*38,0);X.stroke()}for(let j=1;j<8;j++){X.beginPath();X.moveTo(0,-j*38);X.lineTo(380,-j*38);X.stroke()}X.restore()}
function pitch(){sky('#FF9A5A','#FFC27A','#FFE7B0');glow(1500,260,300,'rgba(255,230,160,.8)');city(560,0,41,.8);X.fillStyle=lg(0,560,0,H,['#E2C08D','#C49A5E']);X.fillRect(0,560,W,H);for(let i=0;i<30;i++)ell(R(i)*W,620+R(i+3)*440,8,4,'rgba(120,80,40,.4)')}
function score(a,b){X.fillStyle='rgba(20,20,30,.85)';rr(1480,170,330,120,20);X.fill();txt(a+' - '+b,1645,232,74,'#fff',null)}
function truck(x,y,s=1){X.save();X.translate(x,y);X.scale(s,s);shadow(0,0,320,.4);X.fillStyle=lg(0,-360,0,0,['#FFFFFF','#DDEBFF']);rr(-320,-340,470,300,26);X.fill();X.fillStyle='#FF7AC2';X.fillRect(-320,-120,470,40);X.fillStyle=lg(0,-260,0,-40,['#7FD3FF','#4AA8E8']);rr(150,-260,170,220,24);X.fill();X.fillStyle='#BDEBFF';rr(180,-240,110,90,14);X.fill();
  X.fillStyle='#FFD1E8';rr(-260,-290,200,120,18);X.fill();// cone sign
  X.save();X.translate(-90,-400);X.fillStyle='#E0A050';X.beginPath();X.moveTo(-40,0);X.lineTo(40,0);X.lineTo(0,120);X.fill();ell(0,-10,50,40,'#FF8FC8');ell(-10,-50,38,32,'#FFF1B5');ell(18,-80,10,10,'#E11D48');X.restore();
  for(const wx of[-220,200]){X.fillStyle='#151515';X.beginPath();X.arc(wx,-30,52,0,TAU);X.fill();X.fillStyle='#ccc';X.beginPath();X.arc(wx,-30,20,0,TAU);X.fill()}X.restore()}
function icecream(x,y,s=1,r=0){X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);X.fillStyle='#E0A050';X.beginPath();X.moveTo(-26,0);X.lineTo(26,0);X.lineTo(0,90);X.fill();X.strokeStyle='#B87A30';X.lineWidth=3;for(let i=-2;i<3;i++){X.beginPath();X.moveTo(i*10-10,0);X.lineTo(i*10+12,50);X.stroke()}ell(0,-10,34,28,'#FF8FC8');ell(-6,-38,26,22,'#FFF1B5');ell(10,-58,8,8,'#E11D48');X.restore()}
function dunes(t=0){sky('#2E9BFF','#8ED6FF','#FFE6B5');glow(1600,200,260,'rgba(255,240,190,.95)');X.fillStyle='#FFF6D5';X.beginPath();X.arc(1600,200,60,0,TAU);X.fill();
  const lay=[[640,'#F3B867','#E39B45',.4],[760,'#EFA552','#D9822D',.7],[900,'#E8913E','#C66B1F',1]];lay.forEach((q,j)=>{X.fillStyle=lg(0,q[0]-120,0,H,[q[1],q[2]]);X.beginPath();X.moveTo(0,H);for(let x=0;x<=W;x+=40)X.lineTo(x,q[0]+sin(x/(300-j*60)+j*2+t*q[3]*.0)*70*(1+j*.3));X.lineTo(W,H);X.fill()})}
function falcon(x,y,s,t){X.save();X.translate(x,y);X.scale(s,s);const w=sin(t*9);X.fillStyle='#7A5230';X.beginPath();X.ellipse(0,0,70,26,0,0,TAU);X.fill();X.fillStyle='#5C3A1E';X.beginPath();X.moveTo(-10,-5);X.quadraticCurveTo(-60,-90*w,-150,-60*w-20);X.lineTo(-40,10);X.fill();X.beginPath();X.moveTo(10,-5);X.quadraticCurveTo(-20,-110*w,-90,-90*w-30);X.lineTo(20,10);X.fill();
  ell(62,-14,26,22,'#EDE0C8');ell(70,-18,6,6,'#111');X.fillStyle='#F2B21B';X.beginPath();X.moveTo(86,-14);X.lineTo(104,-6);X.lineTo(86,-2);X.fill();X.fillStyle='#5C3A1E';X.beginPath();X.moveTo(-60,0);X.lineTo(-110,-10);X.lineTo(-110,20);X.fill();X.restore()}
function nightCity(){sky('#0B1440','#23307A','#5B3C9A');X.fillStyle='#FFF6D0';X.beginPath();X.arc(1650,180,60,0,TAU);X.fill();glow(1650,180,200,'rgba(255,240,200,.4)');for(let i=0;i<40;i++)glow(R(i)*W,R(i+7)*400,4,'#fff',.9);city(760,1,51,1);tower(1300,760,.9,1)}
function rail(){X.fillStyle=lg(0,760,0,H,['#2a2f45','#151829']);X.fillRect(0,760,W,H);X.fillStyle='#8892a8';X.fillRect(0,850,W,12);X.fillRect(0,930,W,12);X.fillStyle='#5a4a3a';for(let i=0;i<30;i++)X.fillRect(i*70,845,22,100)}
function train(x,y,s=1,faces=0,t=0){X.save();X.translate(x,y);X.scale(s,s);for(let c=0;c<3;c++){const ox=-c*760;X.fillStyle=lg(0,-330,0,0,['#F5F7FA','#C9D2DE']);rr(ox-360,-330,720,300,40);X.fill();X.fillStyle='#13A8A0';X.fillRect(ox-360,-90,720,26);
  for(let i=0;i<5;i++){X.fillStyle=lg(0,-270,0,-150,['#FFE9A8','#FFC85A']);rr(ox-320+i*135,-270,110,110,14);X.fill();if(faces){const ph=R(i+c*5);fig({x:ox-265+i*135,y:-150,s:.32,head:['#C68642','#F1C27D','#8D5524','#E0AC69'][(i+c)%4],shirt:'#3B82F6',pose:POSE.stand,ex:'smile',plain:1,sh:0})}}}
  X.fillStyle='#1C1C1E';rr(300,-300,80,200,30);X.fill();glow(380,-80,140,'rgba(255,250,200,.8)');X.restore()}
function phone(x,y,s,lt){X.save();X.translate(x+sin(lt*50)*(lt%1<.5?6:0),y);X.scale(s,s);X.fillStyle='#111';rr(-160,-300,320,600,44);X.fill();X.fillStyle=lg(0,-270,0,270,['#B45309','#7C2D12']);rr(-140,-270,280,540,30);X.fill();
  txt('⚠',0,-150,110,'#FFE14A',null);txt('تنبيه',0,-40,54,'#fff',null);txt('عاصفة غبار',0,40,50,'#FFE14A',null);txt('جاية على الحارة',0,110,34,'#fff',null);X.restore()}
function dustWall(x,t){X.save();for(let i=0;i<40;i++){const yy=R(i)*H*1.1-40,r=120+R(i*3)*200;glow(x+R(i*7)*300+sin(t*2+i)*20,yy,r,'rgba(170,110,60,.85)',.9)}X.fillStyle='rgba(150,95,50,.9)';X.fillRect(x+150,-100,W+400,H+200);X.restore()}
function souq(){sky('#E8A15C','#D9874A','#C9703C');X.fillStyle=lg(0,0,0,H,['#F3D9A8','#E2B878']);X.fillRect(0,300,W,H);for(let i=0;i<5;i++){const x=80+i*370;X.fillStyle=['#C0392B','#2E86C1','#27AE60','#F39C12','#8E44AD'][i];X.beginPath();X.moveTo(x,300);X.lineTo(x+330,300);X.lineTo(x+300,400);X.lineTo(x+30,400);X.fill();X.fillStyle='#8B5A2B';X.fillRect(x+20,400,290,300);for(let j=0;j<4;j++)ell(x+60+j*70,690,30,24,['#FFB703','#E63946','#90BE6D','#F4A261'][j])}X.fillStyle=lg(0,800,0,H,['#D9B27A','#B98E55']);X.fillRect(0,800,W,H)}
function bag(x,y,s=1){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#F4F1E8';rr(-40,-70,80,80,10);X.fill();ell(-12,-76,14,14,'#90BE6D');ell(14,-80,16,16,'#E63946');X.restore()}
function roomDay(){bedroom(0)}
function fridge(x,y,open){X.fillStyle='#E5E9EF';rr(x-130,y-520,260,520,24);X.fill();X.strokeStyle='#B8C0CC';X.lineWidth=6;X.beginPath();X.moveTo(x-130,y-340);X.lineTo(x+130,y-340);X.stroke();if(open){X.fillStyle='#F8FBFF';rr(x-115,y-505,230,490,16);X.fill();glow(x,y-300,200,'rgba(200,230,255,.9)');X.strokeStyle='#C9D3DF';X.lineWidth=5;for(let i=0;i<4;i++){X.beginPath();X.moveTo(x-110,y-420+i*100);X.lineTo(x+110,y-420+i*100);X.stroke()}}}
function plate(x,y,full,s=1){X.save();X.translate(x,y);X.scale(s,s);ell(0,0,130,34,'#F3F4F6');ell(0,-4,110,26,'#E5E7EB');if(full){X.fillStyle='#F6E3A6';X.beginPath();X.ellipse(0,-20,95,50,0,PI,TAU);X.fill();for(let i=0;i<30;i++)ell(-80+R(i)*160,-30-R(i+2)*36,5,3,'#FFF6D6');ell(-20,-62,22,14,'#B5651D');ell(30,-56,18,12,'#9C4F17')}X.restore()}
function backpack(x,y,s=1){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#E63946';rr(-50,-70,100,140,24);X.fill();X.fillStyle='#FFB703';rr(-36,0,72,50,12);X.fill();X.restore()}
function clockBig(x,y,txt9){X.save();X.translate(x,y);X.fillStyle='#1C1C1E';rr(-300,-110,600,220,30);X.fill();X.strokeStyle='#D9622B';X.lineWidth=10;rr(-300,-110,600,220,30);X.stroke();txt(txt9,0,8,130,'#7DF3FF',null);X.restore()}
const MOM={head:'#E8B98A',shirt:'#1d1b26',kind:'abaya',scarf:'#2b2140',plain:1,limb:'#1d1b26',armc:'#E8B98A',legc:'#1d1b26'};
const GRAN={head:'#D9A77E',shirt:'#3b2a4a',kind:'abaya',scarf:'#4a3560',plain:1,limb:'#3b2a4a',armc:'#D9A77E',legc:'#3b2a4a',glasses:1};
const DAD={head:'#C8956C',shirt:'#F3F4F6',kind:'thobe',beard:1,shmagh:1,plain:1};
const KID=(c,h)=>({head:h||'#E0AC69',shirt:c,plain:1,hair:'kid'});
// ---------- scenes ----------
S.hook=(lt,d,sh)=>{const t=lt;sky('#1E6BFF','#6FC3FF','#FFD99A');glow(1600,200,260,'rgba(255,240,190,.9)');city(700,0,61,.8);road();dashes(t,2600);speedLines(t,40,3,['#fff','#FFE14A','#7DF3FF'],180,700,700,.6);
  car(1250+sin(t*3)*20,1010,1.1,1);const h=after({x:620+lt*40,y:1040,s:1.2,pose:runP(t),ex:'happy',lean:.22,look:.5},4,-110);sh.hand=[h.x,850];trail(560,1020,500,t);
  kw('ماذا لو صرت أسرع إنسان؟!',lt,.05,'#FFE14A',118,100)};
S.streaks=(lt,d,sh)=>{X.fillStyle=lg(0,0,W,0,['#FF3D7F','#FF9F1C','#2EC4B6','#3A86FF']);X.fillRect(0,0,W,H);speedLines(lt,90,9,['#fff','#FFE14A','#1C1C1E','#7DF3FF','#FF5A5A'],0,H,900,.9);
  X.save();X.translate(960,540);X.scale(1.6,1.6);X.translate(-960,-540);const h=hero({x:960,y:930,s:1,pose:runP(lt,1.3),ex:'determined',lean:.25,look:.6});X.restore();
  for(let i=0;i<8;i++){X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=6;X.beginPath();const y=300+i*40;X.moveTo(700-((lt*1500+i*90)%400),y);X.quadraticCurveTo(500,y-30,300-((lt*1500)%300),y);X.stroke()}};
S.people=(lt,d,sh)=>{street(5);const P=[[300,'#8D5524','#E11D48'],[560,'#F1C27D','#7C3AED'],[1380,'#C68642','#059669'],[1640,'#E0AC69','#2563EB']];
  P.forEach((q,i)=>fig({x:q[0],y:1000,s:.95,head:q[1],shirt:q[2],pose:lt>.6?POSE.shock:POSE.stand,ex:lt>.6?'shock':'smile',plain:1,hair:i%2?'kid':null,look:i<2?1:-1,flip:i>=2?1:0}));
  for(let i=0;i<16;i++)glow(lerp(-200,W+300,cl((lt-.1)/.8))-i*60,900-R(i)*120,60+i*6,'rgba(225,195,150,.8)',.7*(1-i/16));
  for(let i=0;i<5;i++){X.save();X.globalAlpha=.6;X.fillStyle='#8a6';X.translate(900+i*30,400+sin(lt*4+i)*40+lt*80);X.rotate(lt*3+i);X.fillRect(-10,-6,20,12);X.restore()}
  kw('وش اللي مرّ جنبنا؟!',lt,.7,'#fff',118,96)};
S.wake=(lt,d,sh)=>{roomDay();bed(380,900);fig({x:700,y:820,s:.9,head:'gold',shirt:'#FFFFFF',collar:'#13A8A0',pose:POSE.lie,ex:lt<.8?'sleepy':'shock',lean:-1.45,sh:0});clock(1400,700,lt,1);
  for(let i=0;i<3;i++)txt('رن!',1400+[-160,170,0][i],480-[0,20,90][i],60,'#FF3B3B','#fff',8);kw('متأخر!',lt,.6,'#FF5A5A',118,110)};
S.dress=(lt,d,sh)=>{roomDay();bed(380,900);const sl=sh.snapL;const fast=lt>sl;
  if(!fast){hero({x:700,y:1000,s:1.05,pose:POSE.jump,ex:'shock',bob:-80*sin(cl(lt/.6)*PI)})}
  else{const ph=(lt-sl);for(let i=0;i<6;i++){X.save();X.globalAlpha=.25+.1*i;hero({x:500+((ph*2600+i*230)%1100),y:1000,s:1.05,pose:runP(ph+i),ex:'happy',lean:.2});X.restore()}
    const it=[['👕',0],['🪥',1],['🧦',2],['🎒',3]];it.forEach((q,i)=>{const k=cl((ph-.2*i)/.5);txt(q[0],lerp(1700,900+i*60,k),lerp(250,700,k)+sin(ph*9+i)*20,90,'#fff',null)})}
  clock(1500,560,lt,!fast)};
S.ready=(lt,d,sh)=>{roomDay();const h=hero({x:760,y:1010,s:1.2,pose:POSE.cheer,ex:'happy'});backpack(820,780,1.3);clockBig(1400,460,'07:00:0'+(lt<1?1:2));kw('ثانيتين بس!',lt,.5,'#7DF3FF',118,104)};
S.kitchen=(lt,d,sh)=>{majlis();fig(Object.assign({},MOM,{x:600,y:980,s:1.1,pose:POSE.tray,ex:'shock',look:1}));cupM(720,770,0,.9);hero({x:1300,y:990,s:1.05,pose:POSE.stand,ex:'smile',flip:1,look:-1});bubble('متى صحيت؟!',560,330,lt,.3,1,60)};
S.catch=(lt,d,sh)=>{majlis();const sl=sh.snapL;const tf=cl(lt/max(sl,.4));const fast=lt>sl;
  fig(Object.assign({},MOM,{x:600,y:980,s:1.1,pose:POSE.shock,ex:'shock',look:1}));
  const cy=fast?lerp(lerp(770,940,tf),790,cl((lt-sl)/.3)):lerp(770,940,tf*.9),cx=lerp(720,980,tf),cr=fast?0:tf*1.6;
  if(!fast){for(let i=0;i<6;i++)ell(cx+R(i)*60-30,cy-70-R(i+4)*50*tf,8,10,'#fff');cupM(cx,cy,cr,.9);hero({x:1450,y:990,s:1.05,pose:POSE.reach,ex:'shock',flip:1})}
  else{const k=cl((lt-sl)/.25);after({x:lerp(1450,1080,k),y:990,s:1.05,pose:POSE.reach,ex:'determined',flip:1,look:-1},3,90);cupM(1000,790,0,.9)}
  sh.hand=[1100,800];if(fast)kw('ولا نقطة!',lt,sl+.4,'#7DF3FF',118,100)};
S.weird=(lt,d,sh)=>{majlis();fig(Object.assign({},MOM,{x:600,y:980,s:1.1,pose:POSE.stand,ex:'worry',look:1}));const h=hero({x:1150,y:990,s:1.1,pose:POSE.carry,ex:'worry',flip:1,look:-1});cupM(1040,780,0,.85);bubble('يمّه… فيني شي غريب!',1150,320,lt,.4,-1,58)};
S.door=(lt,d,sh)=>{street(8);house(420,734,1.2,'#F2C38B',1);hero({x:960,y:1000,s:1.2,pose:lt<1.2?POSE.stand:mixP(POSE.stand,runP(0),.5),ex:'determined',lean:lt>1.2?.12:0});for(let i=0;i<3;i++)glow(1040,690-i*10-lt*20,20+lt*10,'rgba(255,255,255,.7)',.6*(1-cl(lt/2)));kw('خلني أجرّب!',lt,.4,'#FFE14A',118,104)};
S.run=(lt,d,sh)=>{const t=lt;sky('#2F9BFF','#7FD0FF','#FFE8B8');for(let i=0;i<9;i++){const x=((i*380-t*1800)%(9*380)+9*380)%(9*380)-300;house(x,734,1,['#F2C38B','#E9A86A','#D98C5F','#F7D9A8','#E6B07A'][i%5],i)}
  X.fillStyle='#d9cdb8';X.fillRect(0,734,W,40);X.fillStyle=lg(0,770,0,H,['#4b5563','#2b313b']);X.fillRect(0,770,W,H);dashes(t,3000,930,'#fff');speedLines(t,30,21,['#fff','#FFE14A'],150,720,800,.55);
  const h=after({x:860,y:1020,s:1.15,pose:runP(t),ex:'happy',lean:.25,look:.6},5,-120);trail(780,1010,700,t);sh.hand=[860,820]};
S.arrive=(lt,d,sh)=>{sky('#3AA0FF','#9AD9FF','#FFE9C0');for(let i=0;i<4;i++)cloud(i*500,120+R(i)*80,.9);school(760,780);X.fillStyle=lg(0,780,0,H,['#D8C7A8','#B59A72']);X.fillRect(0,780,W,H);
  house(1780,640,.35,'#F2C38B',1);X.strokeStyle='rgba(120,80,40,.5)';X.setLineDash([20,20]);X.lineWidth=6;X.beginPath();X.moveTo(1700,650);X.quadraticCurveTo(1500,800,1300,990);X.stroke();X.setLineDash([]);
  hero({x:1300,y:1010,s:1.15,pose:POSE.point,ex:'shock',look:1});kw('وصلت في ٣ ثواني!',lt,.6,'#FFE14A',118,100)};
S.race=(lt,d,sh)=>{field();fig({x:1500,y:1000,s:1.1,head:'#C8956C',shirt:'#1F618D',plain:1,pose:POSE.point,flip:1,ex:'happy',look:-1});whistle(1420,720);
  [400,600,800,1000].forEach((x,i)=>fig(Object.assign(KID(['#EF4444','#22C55E','#F59E0B','#8B5CF6'][i]),{x,y:1000,s:.85,pose:POSE.stand,ex:'smile'})));bubble('سباق ١٠٠ متر!',1400,320,lt,.3,-1,60)};
S.start=(lt,d,sh)=>{field();const sl=sh.snapL;fig(Object.assign(KID('#EF4444','#8D5524'),{x:620,y:1000,s:1.05,pose:POSE.cheer,ex:'laugh',look:1}));const h=hero({x:1060,y:1000,s:1.05,pose:lt<sl?mixP(POSE.stand,POSE.jump,.3):runP(lt),ex:'happy',lean:lt<sl?.3:.25,look:-.6});
  bubble('محد يسبقني!',620,330,lt,.2,1,58);if(lt>sl-.3)txt('بيييب!',1500,420,90,'#fff','#D9622B',14);sh.hand=[1060,820]};
S.finish=(lt,d,sh)=>{field();X.fillStyle='#fff';X.fillRect(1500,600,14,420);X.fillRect(1820,600,14,420);X.strokeStyle='#FF3B3B';X.lineWidth=10;X.beginPath();X.moveTo(1507,760);X.quadraticCurveTo(1600,800+sin(lt*6)*20,1660,780);X.stroke();
  hero({x:1620,y:1010,s:1.05,pose:POSE.cheer,ex:'happy',flip:1,look:-1});[160,260,350].forEach((x,i)=>fig(Object.assign(KID(['#EF4444','#22C55E','#F59E0B'][i]),{x,y:960,s:.55,pose:runP(lt*.25+i,.9),ex:'shock'})));
  const sh2=lt>d*.5;fig({x:1100,y:1000,s:1.1,head:'#C8956C',shirt:'#1F618D',plain:1,pose:POSE.think,ex:'worry'});X.save();X.translate(1180+(sh2?sin(lt*40)*12:0),700);ell(0,0,40,40,'#fff');X.strokeStyle='#111';X.lineWidth=5;X.beginPath();X.arc(0,0,40,0,TAU);X.stroke();X.restore();
  kw('أكيد خربانة!',lt,d*.55,'#FFE14A',118,104)};
S.hara=(lt,d,sh)=>{pitch();goal(60,1000,.9);score(3,0);[700,900,1200,1450].forEach((x,i)=>fig(Object.assign(KID(i<2?'#EF4444':'#3B82F6'),{x,y:1000,s:.9,pose:i<2?POSE.cheer:POSE.stand,ex:i<2?'laugh':'worry',flip:i<2?0:1})));
  hero({x:1650,y:1000,s:1,pose:POSE.think,ex:'determined',flip:1,collar:'#3B82F6'});kw('خسرانين ٣-٠!',lt,.4,'#FF5A5A',118,100)};
S.dribble=(lt,d,sh)=>{pitch();goal(60,1000,.9);const sl=sh.snapL;const k=cl((lt-sl)/1.6);const hx=lerp(1700,420,eio(k));
  [1400,1100,800].forEach((x,i)=>{const passed=hx<x;fig(Object.assign(KID('#EF4444'),{x,y:1000,s:.9,pose:passed?POSE.shock:POSE.stand,ex:passed?'shock':'determined',lean:passed?-.3*sin(lt*12):0}))});
  fig(Object.assign(KID('#111827'),{x:230,y:1000,s:.9,pose:k>.9?POSE.jump:POSE.stand,ex:'shock',lean:k>.9?sin(lt*20)*.5:0}));
  after({x:hx,y:1000,s:1,pose:runP(lt),ex:'happy',flip:1,lean:-.2},4,90);ball(k>.95?lerp(hx-80,110,cl((lt-sl-1.6)/.3)):hx-80,975,26,lt*20);
  sh.hand=[1700,820];if(k>=1)kw('قوووول!',lt,sl+1.7,'#FFE14A',118,120)};
S.pass=(lt,d,sh)=>{pitch();goal(60,1000,.9);score(3,lt>d*.35?4:3);const k=cl(lt/(d*.35));ball(lerp(760,140,k),lerp(975,860,k),26,lt*12);
  const up=lt>d*.45;const lift=up?eob(cl((lt-d*.45)/.5))*-170:0;
  fig(Object.assign(KID('#3B82F6','#F1C27D'),{x:780,y:1000+lift,s:.7,pose:up?POSE.cheer:POSE.point,ex:'laugh'}));
  if(up)[650,900].forEach((x,i)=>fig(Object.assign(KID('#3B82F6'),{x,y:1010,s:.9,pose:POSE.carry,ex:'laugh',flip:i})));
  hero({x:1300,y:1000,s:1,pose:POSE.cheer,ex:'happy',flip:1});kw('هدف الفوز!',lt,d*.4,'#7DF3FF',118,110)};
S.truck=(lt,d,sh)=>{street(14);truck(lerp(1100,1700,lt/d),1010,1);for(let i=0;i<4;i++)txt('♪',1000+i*80,420+sin(lt*4+i)*30,60,'#FF7AC2',null)};
S.cry=(lt,d,sh)=>{street(14);truck(lerp(1750,2300,lt/d),1010,.9);const c=fig(Object.assign(KID('#F59E0B','#F1C27D'),{x:lerp(700,900,lt/d),y:1000,s:.7,pose:walkP(lt*9,1,.6),ex:'worry',look:1}));
  for(let i=0;i<4;i++){const tt=(lt*1.5+i*.25)%1;ell(lerp(700,900,lt/d)+20+tt*30,780+tt*120,8,12,'rgba(120,200,255,.9)')}hero({x:300,y:1000,s:1,pose:POSE.stand,ex:'worry',look:1});kw('ما لحق عليها!',lt,.5,'#7DF3FF',118,96)};
S.give=(lt,d,sh)=>{street(14);const sl=sh.snapL;const k=cl((lt-sl)/.6);const back=lt>sl+.6;
  const c=fig(Object.assign(KID('#F59E0B','#F1C27D'),{x:900,y:1000,s:.7,pose:back?POSE.reach:POSE.stand,ex:back?'happy':'worry',look:1}));
  if(!back){if(lt<sl)hero({x:420,y:1000,s:1,pose:POSE.stand,ex:'determined',look:1});else{speedLines(lt,40,5,['#fff','#FF7AC2'],600,1000,800,.7);ell(900+40,780,8,12,'rgba(120,200,255,.9)')}}
  else{hero({x:1150,y:1000,s:1,pose:POSE.reach,ex:'happy',flip:1,look:-1});icecream(1000,760,1,-.2)}
  sh.hand=[500,820];if(back)kw('قبل الدمعة الثانية!',lt,sl+.8,'#FF7AC2',118,96)};
S.desert=(lt,d,sh)=>{dunes();falcon(lerp(300,1500,lt/d),300+sin(lt*2)*30,1,lt);fig(Object.assign({},DAD,{x:1500,y:1000,s:1.05,pose:POSE.point,ex:'happy',flip:1}));hero({x:1100,y:1010,s:1,pose:POSE.think,ex:'determined',look:-.5});kw('مين أسرع؟',lt,d*.5,'#FFE14A',118,104)};
S.dunerun=(lt,d,sh)=>{dunes();const t=lt;falcon(960+sin(t*1.3)*60,280,1.2,t);const h=after({x:900,y:1010,s:1.05,pose:runP(t),ex:'happy',lean:.25,look:.6},4,-110);
  for(let i=0;i<24;i++){const tt=(t*1.8+R(i))%1;glow(800-tt*700,990-tt*200*R(i+3),20+tt*40,'rgba(240,190,110,.8)',.7*(1-tt))}speedLines(t,20,33,['rgba(255,255,255,.8)'],350,900,600,.4);sh.hand=[900,820]};
S.tumble=(lt,d,sh)=>{dunes();const k=cl(lt/1.6);if(k<1){X.save();X.translate(lerp(650,1100,k),lerp(640,820,k));X.rotate(k*TAU*1.5);X.translate(0,170);hero({x:0,y:0,s:.9,pose:POSE.jump,ex:'shock',sh:0});X.restore();
  for(let i=0;i<10;i++)glow(lerp(650,1100,k)-i*30,lerp(640,820,k)-i*20,40,'rgba(240,190,110,.7)',.5)}else{X.save();X.translate(1080,900);X.rotate(-1.45);hero({x:0,y:0,s:.9,pose:POSE.lie,ex:'happy',sh:0});X.restore();for(let i=0;i<6;i++)glow(1000+R(i)*200,880+R(i+1)*60,30,'rgba(240,190,110,.6)',.5*(1-cl((lt-1.6)/1.5)))}
  falcon(1500,250,.9,lt);fig(Object.assign({},DAD,{x:1550,y:1000,s:1.05,pose:POSE.cheer,ex:'laugh',flip:1}));bubble('الصقر فاز يا بطل!',1450,350,lt,d*.4,-1,56)};
S.idea=(lt,d,sh)=>{nightCity();rail();hero({x:900,y:1000,s:1.1,pose:POSE.think,ex:'happy',look:.5});const k=eob(cl((lt-.5)/.4));X.save();X.translate(980,560);X.scale(k,k);glow(0,0,120,'rgba(255,240,120,.9)');ell(0,0,46,52,'#FFE14A');X.fillStyle='#888';X.fillRect(-20,46,40,30);X.restore();kw('أسابق المترو؟!',lt,.6,'#7DF3FF',118,104)};
S.metro=(lt,d,sh)=>{nightCity();rail();const sl=sh.snapL;const tx=lt<sl?lerp(2600,1500,lt/max(sl,.1)):1500+(lt-sl)*60;train(tx,860,.85,0,lt);if(lt>sl){speedLines(lt,40,44,['#fff','#7DF3FF','#FFE14A'],200,1000,800,.6);after({x:1150,y:1060,s:.95,pose:runP(lt),ex:'happy',lean:.25},4,-110)}else hero({x:600,y:1060,s:.9,pose:POSE.stand,ex:'shock',look:1});sh.hand=[1150,880]};
S.window=(lt,d,sh)=>{X.fillStyle=lg(0,0,0,H,['#E9EEF5','#AAB6C8']);X.fillRect(0,0,W,H);X.fillStyle='#13A8A0';X.fillRect(0,880,W,40);X.fillStyle=lg(0,120,0,820,['#0B1440','#2E3E8F']);rr(380,120,1160,700,60);X.fill();
  X.save();rr(380,120,1160,700,60);X.clip();speedLines(lt,50,7,['rgba(255,255,255,.5)','rgba(255,220,140,.6)'],140,800,500,.6);after({x:960,y:900,s:1.1,pose:runP(lt),ex:'happy',lean:.2,look:.6},3,-120);if(lt>d*.55){X.save();X.translate(1080,520);X.rotate(sin(lt*10)*.3);ell(0,0,26,40,'#FFD54A');X.restore()}X.restore();
  X.strokeStyle='#C9D2DE';X.lineWidth=26;rr(380,120,1160,700,60);X.stroke();X.save();X.globalAlpha=.85;fig(Object.assign(KID('#22C55E','#F1C27D'),{x:520,y:1220,s:1.6,pose:POSE.point,ex:'shock',look:1}));X.restore();
  kw('باي!',lt,d*.55,'#FFE14A',118,120)};
S.alert=(lt,d,sh)=>{X.fillStyle=lg(0,0,0,H,['#D97706','#92400E']);X.fillRect(0,0,W,H);dustWall(1300-lt*80,lt);phone(820,560,1,lt);for(let i=0;i<3;i++){X.save();X.globalAlpha=1-((lt*2+i/3)%1);X.strokeStyle='#FFE14A';X.lineWidth=8;X.beginPath();X.arc(820,560,360+((lt*2+i/3)%1)*200,-.6,.6);X.stroke();X.restore()}kw('جدتك في السوق!',lt,d*.55,'#FFE14A',118,100)};
S.storm=(lt,d,sh)=>{souq();const sl=sh.snapL;dustWall(lerp(1700,1150,lt/d),lt);const fast=lt>sl;
  fig(Object.assign({},GRAN,{x:800,y:1000,s:1,pose:fast&&lt>sl+1.2?POSE.reach:POSE.stand,ex:'worry',look:1}));bag(690,880,1);
  if(fast){const k=cl((lt-sl)/.6);after({x:lerp(200,1060,k),y:1000,s:1,pose:k<1?runP(lt):POSE.reach,ex:'determined',flip:k>=1?1:0,look:-1},4,-110)}else hero({x:200,y:1000,s:1,pose:POSE.stand,ex:'determined',look:1});
  sh.hand=[300,820];kw('العاصفة تقرّب!',lt,.3,'#FFE14A',118,100)};
S.safe=(lt,d,sh)=>{X.fillStyle=lg(0,0,0,H,['#FFE3B8','#F5C089']);X.fillRect(0,0,W,H);X.fillStyle=lg(0,160,0,560,['#9b6a3a','#6b4321']);rr(1150,160,520,400,20);X.fill();
  X.save();rr(1150,160,520,400,20);X.clip();X.fillStyle='rgba(170,110,60,.95)';X.fillRect(1150,160,520,400);if(lt>d*.45){for(let i=0;i<12;i++)glow(1150+R(i)*520,160+R(i+2)*400,80,'rgba(120,70,30,.9)',.9)}X.restore();
  X.strokeStyle='#fff';X.lineWidth=18;rr(1150,160,520,400,20);X.stroke();X.beginPath();X.moveTo(1410,160);X.lineTo(1410,560);X.stroke();if(lt>d*.45){X.save();X.translate(sin(lt*60)*4,0);txt('بووم!',1410,360,90,'#FFE14A','#111',14);X.restore()}
  X.fillStyle='#8B4513';rr(150,220,300,640,14);X.fill();X.fillStyle=lg(0,820,0,H,['#C98B4A','#9B6430']);X.fillRect(0,860,W,H);
  fig(Object.assign({},GRAN,{x:720,y:1000,s:1.05,pose:lt>d*.55?POSE.cheer:POSE.stand,ex:lt>d*.55?'laugh':'smile',look:1}));bag(600,960,1);hero({x:1020,y:1000,s:1,pose:POSE.stand,ex:'happy',flip:1,look:-1});
  bubble('جيت مثل البرق!',720,300,lt,d*.6,1,58)};
S.hungry=(lt,d,sh)=>{bedroom(1);bed(380,900);hero({x:1100,y:1000,s:1.1,pose:POSE.think,ex:'worry',lean:sin(lt*2)*.03});for(let i=0;i<3;i++){const k=eob(cl((lt-.4-i*.3)/.3));X.save();X.translate(1330+i*120,800-i*110);X.scale(k,k);txt('قرقر',0,0,52+i*10,'#FFE14A','#111',8);X.restore()}kw('جوعان مرة!',lt,.6,'#FFE14A',118,104)};
S.eat=(lt,d,sh)=>{majlis();const sl=sh.snapL;const n=lt<sl?0:min(6,Math.floor((lt-sl)*2.2)+1);for(let i=0;i<n;i++)plate(1300,880-i*22,0,.9);plate(700,900,1,1.1);
  const h=hero({x:960,y:1000,s:1.05,pose:lt>sl?POSE.eat:POSE.stand,ex:lt>sl?'eat':'happy',bob:lt>sl?sin(lt*30)*6:0});if(lt>sl)speedLines(lt,14,71,['rgba(255,255,255,.7)'],600,900,300,.5);
  kw(['صحن…','صحنين…','ثلاثة!'][min(2,Math.floor(max(0,lt-sl)/1.1))],lt,sl+.1,'#FFE14A',118,100);sh.hand=[960,800]};
S.empty=(lt,d,sh)=>{X.fillStyle=lg(0,0,0,H,['#DDF3EE','#A7DCD2']);X.fillRect(0,0,W,H);X.fillStyle=lg(0,860,0,H,['#E9C9A0','#C9A274']);X.fillRect(0,860,W,H);fridge(1500,960,1);
  fig(Object.assign({},MOM,{x:1100,y:1000,s:1.1,pose:POSE.point,ex:'shock',flip:1,look:-1}));hero({x:560,y:1000,s:1,pose:POSE.stand,ex:'happy',look:1,bob:0});ell(560,860,60,30,'rgba(0,0,0,0)');
  bubble('يا ولدي… الثلاجة فاضية!',1100,320,lt,.5,-1,56)};
S.end=(lt,d,sh)=>{X.fillStyle=rg(960,540,80,1200,['#3BD5FF','#2563EB','#1E1B4B']);X.fillRect(0,0,W,H);for(let i=0;i<20;i++){X.save();X.translate(960,600);X.rotate(i*TAU/20+lt*.06);X.fillStyle='rgba(255,255,255,.06)';X.beginPath();X.moveTo(0,0);X.lineTo(1400,-100);X.lineTo(1400,100);X.fill();X.restore()}
  const endS=d-8.5;if(lt<endS){speedLines(lt,24,91,['rgba(255,255,255,.5)'],300,1000,600,.5);after({x:960,y:1020,s:1.25,pose:runP(lt),ex:'happy',lean:.2,look:.5},3,-120);kw('وين أول مكان بتروح له؟',lt,.3,'#FFE14A',120,96);
    if(lt>endS*.45){const k=eob(cl((lt-endS*.45)/.4));X.save();X.translate(960,290);X.scale(k,k);X.fillStyle='rgba(0,0,0,.35)';rr(-430,-60,860,120,60);X.fill();txt('اكتب جوابك بالتعليقات',0,4,62,'#fff',null);X.restore()}}
  else{hero({x:960,y:1040,s:1.1,pose:POSE.cheer,ex:'happy'});txt('شاهد كمان 👇',960,170,80,'#FFE14A','#111',14)}};
// ---------- shot table: [scene, dash?] ----------
const MAP={'0,0':['hook',1],'0,1':['streaks',0],'0,2':['people',0],
 '1,0':['wake',0],'1,1':['dress',1],'1,2':['ready',0],
 '2,0':['kitchen',0],'2,1':['catch',1],'2,2':['weird',0],
 '3,0':['door',0],'3,1':['run',1],'3,2':['arrive',0],
 '4,0':['cta',0],
 '5,0':['race',0],'5,1':['start',1],'5,2':['finish',0],
 '6,0':['hara',0],'6,1':['dribble',1],'6,2':['pass',0],
 '7,0':['truck',0],'7,1':['cry',0],'7,2':['give',1],
 '8,0':['desert',0],'8,1':['dunerun',1],'8,2':['tumble',0],
 '9,0':['idea',0],'9,1':['metro',1],'9,2':['window',0],
 '10,0':['alert',0],'10,1':['storm',1],'10,2':['safe',0],
 '11,0':['hungry',0],'11,1':['eat',1],'11,2':['empty',0],
 '12,0':['end',0]};
const VT='ماذا لو صرت أسرع إنسان؟!';
function init(tl,mode){TL=tl;MODE=mode||'h';C=document.getElementById('c');O=document.getElementById('o');O.width=W;O.height=H;
  if(MODE==='h'){C.width=W;C.height=H}else{C.width=1080;C.height=1920}
  TL.shots.forEach(s=>{const m=MAP[s.pi+','+s.si];s.k=m[0];s.dash=m[1];s.fx=960});return document.fonts.ready.then(()=>Promise.all([document.fonts.load('80px AX'),document.fonts.load('40px AB')]))}
function drawScene(t){const sh=TL.shots.find(s=>t>=s.s&&t<s.e)||TL.shots[TL.shots.length-1];const lt=t-sh.s,d=sh.e-sh.s;
  let sl=sh.snap!=null?sh.snap-sh.s:null; if(sh.dash&&(sl==null||sl>d-1.2))sl=min(1.0,d*.3); sh.snapL=sl??-99;KWX=sh.fx||960;
  X=OX;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,W,H);
  let z=1,px=0;const q=cl(lt/d);z=1+.05*eio(q);if(sh.si===1)px=lerp(25,-25,q);
  let shk=0;if(sh.dash&&sl!=null){const dd=lt-sl;if(dd>0&&dd<.35)shk=(1-dd/.35)*16}
  X.translate(W/2+px+sin(t*90)*shk,H/2+cos(t*77)*shk);X.scale(z,z);X.translate(-W/2,-H/2);
  sh.hand=null;S[sh.k](lt,d,sh);
  X.setTransform(1,0,0,1,0,0);
  if(sh.dash){const hp=sh.hand||[W/2,H/2];dashFX(lt,sl,(hp[0]-W/2)*z+W/2+px,(hp[1]-H/2)*z+H/2)}
  const fi=cl(lt/.18);if(t>.2&&fi<1){X.fillStyle=`rgba(0,0,0,${(1-fi)*.6})`;X.fillRect(0,0,W,H)}
  return sh;}
function render(t){OX=OX||O.getContext('2d');const sh=drawScene(t);const M=C.getContext('2d');
  if(MODE==='h'){M.drawImage(O,0,0);X=M;brand()}
  else{M.fillStyle='#0b1030';M.fillRect(0,0,1080,1920);M.save();M.filter='blur(28px) brightness(.55) saturate(1.3)';M.drawImage(O,-1300,-60,3680,2070);M.restore();
    const fx=sh.fx||960,sc=1.12,sw=1080/sc;M.drawImage(O,fx-sw/2,0,sw,1080,0,420,1080,1080*sc);
    X=M;MODE='v';txt(VT,540,250,80,'#FFE14A','#111',16);txt('القصة كاملة في القناة 👆',540,1720,60,'#fff','#111',12);brand();MODE='v'}
}
function thumb(){OX=OX||O.getContext('2d');X=OX;X.setTransform(1,0,0,1,0,0);MODE='h';
  X.fillStyle=lg(0,0,W,H,['#00B4FF','#3A86FF','#8338EC']);X.fillRect(0,0,W,H);glow(1250,520,700,'rgba(255,230,120,.55)');
  X.fillStyle=lg(0,760,0,H,['#3a4150','#1f2430']);X.fillRect(0,760,W,H);X.fillStyle='#FFE14A';for(let i=0;i<9;i++)X.fillRect(i*240-40,920,140,18);
  speedLines(.37,70,3,['#fff','#FFE14A','#7DF3FF'],120,900,900,.75);
  // car left behind + shocked people
  car(330,1010,.95,0);fig({x:620,y:1060,s:.85,head:'#F1C27D',shirt:'#EF4444',pose:POSE.shock,ex:'shock',plain:1,hair:'kid',look:1});
  fig({x:180,y:1080,s:.75,head:'#8D5524',shirt:'#22C55E',pose:POSE.shock,ex:'shock',plain:1,look:1});
  for(let i=0;i<18;i++){const k=i/18;glow(1150-k*700,1000-R(i)*80*k,40+k*90,'rgba(240,210,160,.85)',.6*(1-k))}
  for(let i=4;i>=1;i--){X.save();X.globalAlpha=.16*(5-i);fig({x:1300-i*120,y:1110,s:1.5,head:'gold',shirt:'#fff',collar:'#13A8A0',pose:walkP(1.2,1.25,1),ex:'happy',lean:.25,sh:0});X.restore()}
  hero({x:1300,y:1110,s:1.5,pose:walkP(1.2,1.25,1),ex:'happy',lean:.25,look:.6});
  X.save();X.translate(560,230);X.rotate(-.05);txt('أسرع',0,0,240,'#FFE14A','#111',36);txt('من الكل!',30,235,200,'#7DF3FF','#111',34);X.restore();
  return O.toDataURL('image/jpeg',.95).slice(23)}
function frame(t,q=.9){render(t);return C.toDataURL('image/jpeg',q).slice(23)}
