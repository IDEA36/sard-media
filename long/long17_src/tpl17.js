// long17 animals templates
const OR='#F59E0B';
function say(x,y,txt,k,col='#FFE58A',size=54,tail=1){bubble2(x,y,txt,k,col,size,tail);if(k>0)at(0,x+(TW(txt,size)/2+30)*(tail>0?-1:1),y-size,k,()=>{circ(0,0,26,'#7C4DDB',4,L);for(let i=0;i<3;i++){S();X.beginPath();X.arc(-4,0,8+i*7,-.8,.8);stk(3,WH);RS()}})}
function cat(x,y,s,t,o={}){S();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);const c=o.c||'#F2994A',d='#C96F22';
  const tw=sin(t*3)*12;pth(`M70 -20 Q150 ${-60+tw} 130 ${-150+tw}`,null,22,L);pth(`M70 -20 Q150 ${-60+tw} 130 ${-150+tw}`,null,14,c);
  ell(0,-40,95,62,c,7,0,L);for(let i=0;i<3;i++)pth(`M${-30+i*30} -96 Q${-20+i*30} -70 ${-34+i*30} -50`,null,6,d);
  ell(-50,6,22,14,c,6,0,L);ell(30,6,22,14,c,6,0,L);
  const hb=o.talk?sin(t*14)*4:0;S();X.translate(-80,-110+hb);pth('M-60 -30 L-50 -100 L-10 -60Z',c,7,L);pth('M60 -30 L50 -100 L10 -60Z',c,7,L);pth('M-48 -40 L-46 -82 L-20 -58Z','#FFB4A2',0);pth('M48 -40 L46 -82 L20 -58Z','#FFB4A2',0);
  ell(0,0,74,64,c,7,0,L);const bl=(t*1.3+(o.ph||0))%3<.12;
  if(bl){pth('M-38 -8 L-14 -8 M14 -8 L38 -8',null,6)}else{ell(-26,-8,13,17,o.sleep?c:'#BEF264',5,0,L);ell(26,-8,13,17,o.sleep?c:'#BEF264',5,0,L);if(!o.sleep){ell(-26,-6,4,12,L,0);ell(26,-6,4,12,L,0)}else{pth('M-38 -8 Q-26 0 -14 -8 M14 -8 Q26 0 38 -8',null,5)}}
  pth('M-8 14 L8 14 L0 24Z','#FF8FA3',4);const mo=o.talk?abs(sin(t*14))*14:0;pth(`M-16 30 Q-8 ${36+mo} 0 26 Q8 ${36+mo} 16 30`,null,5);
  if(mo>4)ell(0,34,8,mo*.6,'#7a1d2c',0);for(const sg of[-1,1])for(let i=0;i<2;i++)ln([[sg*30,22+i*10],[sg*90,14+i*16]],3,L);
  if(o.angry)pth('M-44 -30 L-12 -22 M12 -22 L44 -30',null,6);RS();RS()}
function ant(x,y,s,t,ang=0,carry){S();X.translate(x,y);X.rotate(ang);X.scale(s,s);const lg=sin(t*20)*8;for(let i=-1;i<=1;i++){ln([[i*14,0],[i*16+lg*(i%2?1:-1),-26]],4,L);ln([[i*14,0],[i*16-lg*(i%2?1:-1),26]],4,L)}
  ell(-26,0,14,11,'#3b1f14',0);ell(0,0,11,9,'#3b1f14',0);ell(24,0,13,12,'#3b1f14',0);ln([[32,-6],[48,-20]],3,L);ln([[32,6],[48,20]],3,L);if(carry)box(30,-12,24,24,4,'#fff',3,L);RS()}
function crow(x,y,s,t,o={}){S();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);const fl=o.fly?sin(t*12)*40:0;
  pth('M60 -10 L140 10 L130 30 L60 20Z','#1f2433',5,L);ell(0,0,80,52,'#2b3142',6,0,L);pth(`M-20 -20 Q30 ${-60-fl} 70 ${-10-fl*.3} Q30 10 -20 -20Z`,'#1f2433',5,L);
  ln([[-10,48],[-14,96]],6,'#E0A030');ln([[16,48],[14,96]],6,'#E0A030');
  const hb=o.talk?sin(t*16)*3:0;circ(-70,-50+hb,40,'#2b3142',6,L);const op=o.talk?abs(sin(t*16))*16:0;pth(`M-104 ${-58+hb} L-160 ${-46+hb} L-104 ${-40+hb}Z`,'#4b5563',5,L);if(op>3)pth(`M-104 ${-44+hb} L-150 ${-30+hb+op} L-104 ${-36+hb}Z`,'#4b5563',5,L);
  circ(-82,-60+hb,10,'#fff',3,L);circ(-84,-60+hb,5,L,0);if(o.angry)ln([[-100,-78+hb],[-66,-70+hb]],6,L);RS()}
function bee(x,y,s,t,rot=0){S();X.translate(x,y);X.rotate(rot);X.scale(s,s);const w=sin(t*60)*.5;S();X.globalAlpha=.7;ell(-10,-34,26,40,'#e0f2fe',4,-.5+w,L);ell(14,-34,26,40,'#e0f2fe',4,.5-w,L);RS();
  ell(0,0,46,32,'#FACC15',6,0,L);S();rr(-46,-32,92,64,32);X.clip();for(const xx of[-14,14])X.fillStyle=L,X.fillRect(xx-7,-40,14,80);RS();ell(0,0,46,32,null,6,0,L);
  circ(-48,-4,20,L,0);circ(-54,-10,6,'#fff',0);ln([[-56,-22],[-70,-46]],4,L);ln([[-46,-22],[-50,-48]],4,L);pth('M46 0 L62 0',null,5);RS()}
function sheep(x,y,s,t,o={}){S();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);for(const lx of[-50,-20,30,60])ln([[lx,20],[lx,90]],14,L);
  const wool=o.c||'#f8fafc';X.fillStyle=wool;X.strokeStyle=L;X.lineWidth=6;X.beginPath();for(let i=0;i<12;i++){const a=i/12*TAU;X.moveTo(cos(a)*90+28,sin(a)*50);X.arc(cos(a)*90,sin(a)*50,28,0,TAU)}X.fill();X.stroke();ell(0,0,90,52,wool,0);
  const hb=o.talk?sin(t*12)*4:0;S();X.translate(-100,-30+hb);ell(0,0,44,56,'#3f3f46',6,0,L);ell(-44,-18,24,12,'#3f3f46',5,-.4,L);ell(44,-18,24,12,'#3f3f46',5,.4,L);
  circ(-16,-10,10,'#fff',0);circ(16,-10,10,'#fff',0);circ(-16+(o.look||0),-9,5,L,0);circ(16+(o.look||0),-9,5,L,0);const mo=o.talk?abs(sin(t*12))*10:0;ell(0,30,10,2+mo,'#111',0);for(let i=0;i<5;i++)circ(-30+i*15,-52,14,wool,4,L);RS();RS()}
function dolphin(x,y,s,rot,o={}){S();X.translate(x,y);X.rotate(rot);X.scale(s*(o.flip?-1:1),s);const c=o.c||'#5B9BD5';
  pth('M-190 0 Q-120 -70 40 -60 Q140 -50 190 -10 Q150 20 40 34 Q-100 44 -190 0Z',c,7,L);pth('M-150 10 Q-40 40 120 10 Q60 30 -40 34Z','#dbeafe',0);pth('M-10 -60 Q20 -120 50 -58Z',c,6,L);
  pth('M-180 -4 L-250 -50 L-236 0 L-250 50Z',c,6,L);pth('M180 -12 L240 -8 L182 6Z',c,6,L);circ(140,-28,8,L,0);pth('M30 20 L-20 60 L60 30Z',c,5,L);RS()}
function elephant(x,y,s,t,o={}){S();X.translate(x,y);X.scale(s,s);const c='#94a3b8';for(const lx of[-120,-50,60,120])box(lx-30,40,60,170,20,c,7,L);
  ell(0,0,190,130,c,7,0,L);const ear=sin(t*2)*8;ell(-170,-40,90+ear,110,'#a5b4c8',7,0,L);circ(-210,-90,78,c,7,L);
  const tr=sin(t*1.5)*20;pth(`M-270 -70 Q-330 40 ${-300+tr} 160 Q${-290+tr} 180 ${-270+tr} 160 Q-300 40 -240 -40Z`,c,7,L);circ(-230,-110,10,L,0);pth('M-262 -20 Q-290 10 -276 30',null,5);pth('M180 -10 Q230 20 220 70',null,8);RS()}
function waves(x,y,k,t,col='#7C4DDB',n=4,dir=-1){for(let i=0;i<n;i++){const u=((t*.8+i/n)%1);S();X.globalAlpha=(1-u)*k;X.beginPath();X.arc(x,y,40+u*260,dir<0?PI*.8:-PI*.2,dir<0?PI*1.2:PI*.2);stk(10,col);X.stroke();RS()}}
function grass(y,c1='#86efac',c2='#4ade80'){X.fillStyle=c1;X.fillRect(0,y,W,H-y);S();X.strokeStyle=c2;X.lineWidth=6;for(let i=0;i<80;i++){const x=R(i)*W,yy=y+20+R(i+9)*(H-y-30);X.beginPath();X.moveTo(x,yy);X.lineTo(x-8,yy-26);X.moveTo(x,yy);X.lineTo(x+8,yy-24);X.stroke()}RS()}
function flower(x,y,s,c){at(0,x,y,s,()=>{ln([[0,0],[0,90]],8,'#16a34a');for(let i=0;i<6;i++){const a=i/6*TAU;circ(cos(a)*26,sin(a)*26-10,20,c,4,L)}circ(0,-10,16,'#FACC15',4,L)})}
// ---- scenes ----
TPL.bed=(t,lt,kt,A)=>{wall('#C4B5FD','#8B5CF6',760);box(1220,110,480,360,16,A.night?'#1e1b4b':'#bae6fd',10,L);if(!A.night)sun(1560,230,56,t);else circ(1580,220,44,'#fef3c7',0);ln([[1460,110],[1460,470]],10,L);
  box(120,600,1300,300,40,'#fef3c7',8,L);box(80,460,110,460,24,'#7c3aed',8,L);ell(330,620,170,60,WH,7,0,L);pth('M440 640 Q900 560 1400 640 L1400 860 L440 860Z','#60a5fa',7);
  const up=A.up?eo(cl(kt/.5)):0;at(0,lerp(330,560,up),lerp(590,500,up),1.45,()=>{circ(0,0,60,'#fff',6,L);face(0,0,A.face||'sleepy');pth('M-62 -10 Q-66 -70 0 -72 Q66 -70 62 -10 L68 30 Q50 0 46 -30 Q0 -46 -46 -30 Q-50 0 -68 30Z','#fff',5)},up*-.2);
  if(!A.nocat)cat(900+(A.up?up*120:0),600-(A.up?up*60:0),1.45,t,{talk:A.talk,flip:1,sleep:A.csleep});if(A.b)say(760,230,A.b,pp(kt,.1,.4));
  if(A.zz)for(let i=0;i<3;i++){const k=((t*.6+i/3)%1);T('ز',460+k*80,470-k*160,60+i*10,WH,8,L)}hourTag(A,lt);cap(A,kt)};
TPL.catKitchen=(t,lt,kt,A)=>{wall('#FDE68A','#d6d3d1',800);box(1250,120,460,680,20,'#f8fafc',8,L);ln([[1250,380],[1710,380]],8,L);box(120,520,1000,40,10,'#78350f',6,L);box(140,560,960,240,10,'#e7e5e4',6,L);
  for(let i=0;i<4;i++)box(200+i*230,600,180,160,10,'#fde68a',5,L);person(1500,1000,1.5,{thobe:1,face:A.face||'shock',ar:[-60,-80]});
  const w=sin(t*2)*30;cat(760+w,940,1.1,t,{talk:A.talk,flip:1});ell(420,1000,110,30,'#ef4444',6,0,L);ell(420,990,80,14,'#fca5a5',0);
  if(A.b)say(720,300,A.b,pp(kt,.1,.4));if(A.x)at(0,700,300,pp(kt,0,.4),()=>{box(-260,-70,520,140,30,WH,6,L);T(A.x,0,12,56,L)});hourTag(A,lt);cap(A,kt)};
TPL.catTalk=(t,lt,kt,A)=>{rays(A.p||'sand',t);const k=pp(kt,0,.45);at(0,W/2-(A.side?380:0),H/2+170,k,()=>cat(0,0,2.1,t,{talk:1,angry:A.angry}));
  if(A.cats){cat(1500,720,1.1,t,{flip:1,ph:1});ln([[1300,560],[1700,560]],0)}
  if(A.big)at(0,A.side?1400:W/2,A.side?H/2:180,pp(kt,.15,.4),()=>{const w=TW(A.big,A.bs||110)+100;box(-w/2,-90,w,180,40,WH,8,L);T(A.big,0,14,A.bs||110,A.bc||L)},-.02);
  if(A.icons)A.icons.forEach((s,i)=>{const on=i<(A.k??9);at(0,1460,230+i*230,on?pp(kt,i*.25,.35):0,()=>{box(-300,-85,600,170,40,WH,7,L);T(s,0,14,64,L)})});cap(A,kt)};
TPL.ants=(t,lt,kt,A)=>{X.fillStyle='#e7e5e4';X.fillRect(0,0,W,H);S();X.globalAlpha=.25;for(let i=0;i<30;i++)ln([[R(i)*W,R(i+5)*H],[R(i)*W+200,R(i+5)*H+60]],3,'#a8a29e');RS();
  const P=u=>[lerp(100,1560,u),620+sin(u*7)*160];const tr=A.trail?pp(kt,0,.6):0;
  if(tr>0){S();X.globalAlpha=.55*tr;X.beginPath();for(let u=0;u<=1;u+=.01){const p=P(u);u?X.lineTo(...p):X.moveTo(...p)}stk(46,'#A3E635');X.stroke();RS();for(let i=0;i<20;i++){const u=((t*.15+i/20)%1);const p=P(u);S();X.globalAlpha=.6*tr*(1-abs(sin(t*3+i))*.5);circ(p[0],p[1]-30-sin(t*4+i)*14,8,'#D9F99D',0);RS()}}
  box(1580,500,280,230,30,'#fff',7,L);for(let i=0;i<16;i++)box(1610+(i%4)*55,520+Math.floor(i/4)*50,40,36,6,'#f5f5f4',3,L);T('سكر',1720,790,50,L);
  const n=A.one?1:18;for(let i=0;i<n;i++){const u=A.one?cl(kt/4):((t*.06+i/n)%1);const p=P(u),p2=P(u+.01);ant(p[0],p[1],A.zoom?1.4:1,t+i,Math.atan2(p2[1]-p[1],p2[0]-p[0]),i%3===0)}
  if(A.b)say(A.bx||700,230,A.b,pp(kt,.1,.4));if(A.w)pill(A.w,W/2,980,pp(kt,.2,.4));hourTag(A,lt);cap(A,kt)};
TPL.yard=(t,lt,kt,A)=>{X.fillStyle='#bae6fd';X.fillRect(0,0,W,H);for(const [cx,cy,cs] of [[300,140,1.2],[1300,100,1]])at(0,cx+sin(t*.3)*20,cy,cs,()=>{X.fillStyle='#fff';X.beginPath();X.arc(-50,10,45,0,TAU);X.arc(10,-15,60,0,TAU);X.arc(70,12,42,0,TAU);X.rect(-50,10,120,45);X.fill()});box(0,380,W,220,0,'#fcd34d',0);for(let i=0;i<12;i++)box(i*170,380,170,220,0,null,4,'#d97706');box(0,370,W,26,0,'#b45309',6,L);
  X.fillStyle='#e7cfa5';X.fillRect(0,600,W,H-600);for(let i=0;i<3;i++)person(400+i*300,960,1.15,{thobe:1,face:A.kf&&i===1?A.kf:'smile',walk:t*4+i});
  if(A.boy)person(1350,980,1.25,{c:'#ef4444',face:A.boy,hair:'#2a211b'});
  const fl=A.fly&&kt>0?eo(cl(kt/1.2)):0;crow(1500-fl*500,330-fl*200+sin(t*2)*4,1.05,t,{talk:A.talk,angry:A.angry,fly:A.fly});if(A.crows)for(let i=0;i<A.crows;i++)crow(200+i*220,330,.7,t+i,{flip:1,talk:1});
  if(A.b)say(A.bx||1100,160,A.b,pp(kt,.1,.4),'#FFE58A',54,-1);if(A.w)pill(A.w,W/2,1010,pp(kt,.2,.4));hourTag(A,lt);cap(A,kt)};
TPL.masks=(t,lt,kt,A)=>{X.fillStyle='#d1fae5';X.fillRect(0,0,W,H);grass(780);for(let i=0;i<5;i++){const x=200+i*380;box(x-10,120,20,660,6,'#92400e',0);ell(x,150,150,110,'#16a34a',6,0,L)}
  const yrs=A.years?Math.round(lerp(2006,2013,cl(kt/1.5))):0;
  const mx=A.flee?lerp(900,1400,eo(cl(kt/1))):900;at(0,mx,800,1,()=>{person(0,180,1.6,{dad:1,skin:SK,face:'shock'});box(-60,-260,120,130,40,'#fde68a',6,L);circ(-24,-200,12,L,0);circ(24,-200,12,L,0);pth('M-30 -160 Q0 -140 30 -160',null,6);T('قناع',0,-300,46,L)});
  for(let i=0;i<(A.n||3);i++){const x=200+i*260,y=260+(i%2)*80;crow(x,y+sin(t*3+i)*6,.75,t+i,{talk:1,angry:1,flip:1});if(A.alarm)waves(x-120,y-40,1,t+i*.3,RD,3,-1)}
  if(A.years)at(0,1560,200,pp(kt,0,.35),()=>{box(-210,-90,420,180,30,L,0);T(AR(yrs),0,24,110,Y)});if(A.lab)pill(A.lab,W/2,990,pp(kt,.2,.4),WH);if(A.b)say(1100,560,A.b,pp(kt,.1,.4),'#FFE58A',50,-1);hourTag(A,lt);cap(A,kt)};
TPL.garden=(t,lt,kt,A)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7dd3fc');g.addColorStop(.6,'#e0f2fe');X.fillStyle=g;X.fillRect(0,0,W,H);sun(A.sx||300,150,70,t);grass(700);
  for(let i=0;i<9;i++)flower(1100+i*90,760+(i%2)*60,1,['#f472b6','#fb7185','#c084fc','#f97316'][i%4]);
  at(0,430,520,1,()=>{ln([[0,-260],[0,-180]],8,L);for(let i=0;i<5;i++)ell(0,-150+i*60,130-abs(i-2)*18,36,'#F59E0B',6,0,L);ell(0,90,24,30,'#3b1f14',0)});
  if(A.dance){const u=t*1.6,fx=sin(u)*140,fy=sin(u*2)*60;bee(700+fx*.4+(cos(u)>0?0:0),470+fy,1.4,t,sin(u)*.4);S();X.globalAlpha=.35;X.setLineDash([16,16]);X.beginPath();for(let a=0;a<=TAU+.01;a+=.05)X.lineTo(700+sin(a)*56,470+sin(a*2)*60);stk(6,L);X.stroke();RS()}
  else{for(let i=0;i<(A.n||4);i++){const u=t*.7+i*1.7;bee(700+sin(u)*500,380+cos(u*1.3)*160,.9,t+i,sin(u)*.3)}}
  if(!A.nokid)person(1500,1000,1.35,{thobe:1,face:A.face||'happy',ar:[-50,-70]});if(A.b)say(A.bx||900,190,A.b,pp(kt,.1,.4));if(A.w)pill(A.w,W/2,1010,pp(kt,.2,.4));hourTag(A,lt);cap(A,kt)};
TPL.danceMap=(t,lt,kt,A)=>{X.fillStyle='#FEF3C7';X.fillRect(0,0,W,H);S();X.globalAlpha=.25;for(let i=0;i<9;i++)for(let j=0;j<6;j++){X.beginPath();for(let k=0;k<6;k++){const a=k/6*TAU;X.lineTo(160+i*210+(j%2)*105+cos(a)*90,120+j*180+sin(a)*90)}X.closePath();stk(6,'#d97706');X.stroke()}RS();
  const ang=-.6,k=pp(kt,0,.5);circ(320,200,90,'#FACC15',8,L);T('الشمس',320,330,50,L);
  at(0,760,560,k,()=>{X.rotate(ang);S();X.setLineDash([20,16]);ln([[0,0],[0,-330]],8,L);RS();const u=(t*.7)%1;bee(0,-u*300,1.1,t+u,-PI/2+sin(t*30)*.18);ln([[-160,0],[160,0]],0);X.rotate(-ang);});
  S();X.globalAlpha=.6;X.beginPath();X.arc(760,560,140,-PI/2,-PI/2+ang,true);stk(8,RD);X.stroke();RS();
  at(0,1520,560,pp(kt,.3,.4),()=>{box(-300,-330,600,660,40,WH,8,L);T(A.t1||'الاتجاه = وين الورد',0,-200,50,L);circ(-170,-30,60,'#FACC15',5,L);flower(170,-30,1.2,'#f472b6');ln([[-100,-30],[90,-30]],8,RD);T(A.t2||'طول الهزة = كم بعيد',0,140,50,L);for(let i=0;i<5;i++)box(-200+i*84,200,64,36,8,i<(A.len||3)?Y:'#e5e7eb',4,L)});
  if(A.w)pill(A.w,W/2,1000,pp(kt,.2,.4));cap(A,kt)};
TPL.farm=(t,lt,kt,A)=>{X.fillStyle='#fde68a';X.fillRect(0,0,W,H);sun(1650,140,70,t);for(let i=0;i<6;i++)ell(i*380,520,260,90,'#65a30d',0);X.fillStyle='#d6b07a';X.fillRect(0,540,W,H-540);
  for(let i=0;i<14;i++){box(i*150,560,24,200,4,'#92400e',5,L)}box(0,600,W,20,0,'#b45309',5,L);box(0,690,W,20,0,'#b45309',5,L);
  box(1300,160,420,400,10,'#dc2626',8,L);pth('M1280 170 L1510 40 L1740 170Z','#7f1d1d',8,L);box(1440,360,140,200,10,'#7f1d1d',6,L);
  if(A.flock)for(let i=0;i<A.flock;i++)sheep(260+i*240,880+(i%2)*60,.75,t+i,{look:sin(t+i)*4,flip:i%2});else sheep(A.sx||700,800,1.5,t,{talk:A.talk,look:6});
  if(A.kid)person(1450,1010,1.4,{thobe:1,face:A.kid,ar:[-60,-80]});if(A.b)say(A.bx||640,240,A.b,pp(kt,.1,.4));if(A.w)pill(A.w,W/2,1010,pp(kt,.2,.4));hourTag(A,lt);cap(A,kt)};
TPL.faces=(t,lt,kt,A)=>{rays(A.p||'green',t);const n=A.n||50;const shown=Math.round(n*eo(cl(kt/1.6)));for(let i=0;i<50;i++){if(i>=shown)break;const c=i%10,r=Math.floor(i/10);at(0,230+c*162,190+r*150,pp(kt,i*.03,.3),()=>{box(-62,-62,124,124,24,WH,5,L);S();X.scale(.62,.62);ell(0,0,44,56,['#3f3f46','#57534e','#78716c','#44403c'][i%4],5,0,L);circ(-16,-10,9,'#fff',0);circ(16,-10,9,'#fff',0);circ(-16,-9,4,L,0);circ(16,-9,4,L,0);RS()})}
  if(A.big)big(A.big,W/2,H-90,110,WH,pp(kt,.8,.4));if(A.human)at(0,W/2,H/2-40,pp(kt,0,.45),()=>{box(-360,-260,720,520,40,WH,8,L);person(-140,200,1.4,{dad:1,skin:SK,face:'smile'});sheep(170,130,1,t,{look:-6});T('أعرفه!',0,-190,64,L)});cap(A,kt)};
TPL.sea=(t,lt,kt,A)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fb923c');g.addColorStop(.35,'#fde68a');g.addColorStop(.42,'#0ea5e9');g.addColorStop(1,'#0c4a6e');X.fillStyle=g;X.fillRect(0,0,W,H);circ(1500,330,90,'#fff7ed',0);
  for(let i=0;i<8;i++){S();X.globalAlpha=.4;ln([[0,480+i*70+sin(t*2+i)*6],[W,480+i*70+sin(t*2+i+1)*6]],4,'#e0f2fe');RS()}
  const n=A.n||2;for(let i=0;i<n;i++){const ph=((t*.45+i*.5)%1.4);if(ph<1){const x=300+i*520+ph*420,y=560-sin(ph*PI)*340;dolphin(x,y,.85,-cos(ph*PI)*.9,{c:i%2?'#7FB3E0':'#5B9BD5'});if(A.names)T(A.names[i%A.names.length],x,y-110,50,WH,8,L)}else{S();X.globalAlpha=1-(ph-1)/.4;circ(300+i*520+420,560,60*(ph-1)/.4+20,null,6,'#fff');RS()}}
  if(A.whistle)for(let i=0;i<n;i++)waves(500+i*520,360,1,t+i*.4,'#fff',3,i%2?-1:1);box(0,860,W,220,0,'#fcd34d',0);if(!A.nokid){person(1600,1040,1.2,{thobe:1,face:A.face||'happy',ar:[-60,-80]});person(1760,1040,1.5,{dad:1,skin:SK,face:'smile'})}
  if(A.b)say(A.bx||900,150,A.b,pp(kt,.1,.4));if(A.w)pill(A.w,W/2,1010,pp(kt,.2,.4));hourTag(A,lt);cap(A,kt)};
TPL.whistle=(t,lt,kt,A)=>{X.fillStyle='#0c4a6e';X.fillRect(0,0,W,H);S();X.globalAlpha=.15;for(let i=0;i<40;i++)circ(R(i)*W,(R(i+3)*H-t*40*(1+R(i)))%H+H*(R(i+3)*H-t*40<0),6+R(i)*12,null,3,'#e0f2fe');RS();
  const k=pp(kt,0,.45);[[520,1,'#5B9BD5','سلمى'],[1400,-1,'#7FB3E0','زيد']].forEach(([x,d,c,nm],i)=>{at(0,x,560+sin(t*2+i)*14,k,()=>dolphin(0,0,1,0,{flip:d<0,c}));
   S();X.globalAlpha=k;X.beginPath();for(let j=0;j<=60;j++){const xx=x+d*230+d*j*5,yy=380-60*sin(j*.35+(i?2:0))*(i?1.3:1)+sin(j*.9)*20*(i);j?X.lineTo(xx,yy):X.moveTo(xx,yy)}stk(10,i?'#FDE68A':'#A5F3FC');X.stroke();RS();
   if(A.tags)at(0,x,820,pp(kt,.3+i*.2,.35),()=>{box(-160,-56,320,112,56,WH,6,L);T(nm,0,14,64,L)})});
  if(A.years)at(0,W/2,170,pp(kt,0,.4),()=>{box(-330,-90,660,180,40,Y,8,L);T(A.years,0,22,96,L)});if(A.w)pill(A.w,W/2,1000,pp(kt,.2,.4));cap(A,kt)};
TPL.zoo=(t,lt,kt,A)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1e1b4b');g.addColorStop(.7,'#4c1d95');X.fillStyle=g;X.fillRect(0,0,W,H);for(let i=0;i<40;i++){S();X.globalAlpha=.4+.4*sin(t*2+i);circ(R(i)*W,R(i+8)*420,2.5,WH,0);RS()}circ(300,180,60,'#fef3c7',0);
  X.fillStyle='#a16207';X.fillRect(0,760,W,320);for(let i=0;i<20;i++)box(i*100,700,14,120,4,'#57534e',4,L);ln([[0,720],[W,720]],6,'#57534e');ln([[0,770],[W,770]],6,'#57534e');
  
  elephant(A.ex||900,640,A.es||1.1,t);if(A.rumble){for(let i=0;i<5;i++){const u=((t*.5+i/5)%1);S();X.globalAlpha=(1-u)*.8;X.beginPath();X.ellipse(A.ex||900,880,80+u*900,20+u*90,0,0,TAU);stk(8,'#FDE68A');X.stroke();RS()}}
  if(A.far)elephant(1720,700,.45,t+2);if(!A.nokid)person(A.far?1420:1500,1040,1.3,{thobe:1,face:A.face||'shock',ar:[-60,-80]});
  if(A.ear)at(0,1500,330,pp(kt,0,.4),()=>{box(-260,-150,520,300,40,WH,8,L);ell(-120,0,60,90,SK,6,0,L);pth('M-130 -40 Q-90 -40 -100 10 Q-120 40 -130 20',null,6);for(let i=0;i<3;i++){S();X.beginPath();X.arc(40,0,30+i*36,-.9,.9);stk(8,'#94a3b8');X.stroke();RS()}ln([[0,-90],[180,90]],14,RD)});
  if(A.b)say(A.bx||800,170,A.b,pp(kt,.1,.4),'#FFE58A',54,1);if(A.w)pill(A.w,W/2,1010,pp(kt,.2,.4));hourTag(A,lt);cap(A,kt)};
TPL.feetPhone=(t,lt,kt,A)=>{rays('sand',t);const k=pp(kt,0,.45);at(0,W/2-200,H/2+120,k,()=>elephant(0,0,1.2,t));at(0,W/2+380,H/2+330,pp(kt,.3,.4),()=>bigPhone(0,0,.4,'#22c55e',()=>{for(let i=0;i<4;i++)box(-90+i*50,60-i*50,36,60+i*50,6,WH,0)}),.2);
  for(let i=0;i<3;i++){const u=((t*.8+i/3)%1);S();X.globalAlpha=1-u;X.beginPath();X.arc(W/2+380,H/2+260,40+u*120,-PI*.8,-PI*.2);stk(10,L);X.stroke();RS()}if(A.big)big(A.big,W/2,150,120,WH,pp(kt,.2,.4));cap(A,kt)};
