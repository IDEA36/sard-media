// tpl16 — «ماذا لو انقطع الإنترنت عن العالم يوم كامل؟!» flat motion-graphics scenes
const Y='#FFD23F',RD='#E2513C',GR='#2FA35A',BL='#2A7FD4',WH='#fff',SK='#ffe0c2';
function cap(A,kt){if(A.w&&kt>0)pill(A.w,W/2,H-105,pp(kt,0,.4),A.cb||Y,A.cf||L,A.cs||60)}
function hourTag(A,lt){if(!A.h)return;at(0,190,100,pp(lt,.05,.4),()=>{box(-150,-52,300,104,52,'#14161a',0);circ(-95,0,34,WH,5,Y);ln([[-95,0],[-95,-20]],5,L);ln([[-95,0],[-80,8]],5,L);T(A.h,30,6,48,Y)},-.03)}
function bgSoft(p,t){const [a,b]=PAL[p];X.fillStyle=a;X.fillRect(0,0,W,H);S();X.globalAlpha=.16;for(let i=0;i<14;i++){const x=(R(i)*W+t*20*(R(i+9)-.5)*4+W)%W,y=R(i+3)*H;circ(x,y,40+R(i+5)*120,b,0)}RS()}
function wall(c1,c2,fy=820){X.fillStyle=c1;X.fillRect(0,0,W,fy);X.fillStyle=c2;X.fillRect(0,fy,W,H-fy);X.fillStyle='rgba(0,0,0,.12)';X.fillRect(0,fy,W,14)}
function noNet(x,y,s,k=1){at(0,x,y,s*k,()=>{for(let i=0;i<3;i++){S();X.beginPath();X.arc(0,40,40+i*38,-PI*.78,-PI*.22);stk(16,i===0?'#94a3b8':'#cbd5e1');X.stroke();RS()}circ(0,40,14,'#94a3b8',0);ln([[-90,-80],[90,100]],18,RD)})}
function bigPhone(x,y,s,scr,inner,rot=0){at(0,x,y,s,()=>{X.shadowColor='rgba(0,0,0,.35)';X.shadowOffsetY=20;box(-170,-320,340,640,50,'#1f2937',0);X.shadowColor='transparent';box(-170,-320,340,640,50,null,8,L);box(-150,-290,300,560,30,scr,0);S();rr(-150,-290,300,560,30);X.clip();inner&&inner();RS();box(-50,-306,100,14,7,'#0b1220',0)},rot)}
function spinner(x,y,r,t,col=WH){for(let i=0;i<10;i++){const a=t*6+i/10*TAU;S();X.globalAlpha=(i+1)/10;circ(x+cos(a)*r,y+sin(a)*r,r*.2,col,0);RS()}}
function person(x,y,s,o={}){kid(x,y,s,Object.assign({thobe:o.dad||o.thobe,c:o.c,face:o.face||'smile',ar:o.ar,al:o.al,walk:o.walk,look:o.look},o));if(o.dad){S();X.beginPath();X.arc(x,y-252*s,44*s,.12*PI,.88*PI);stk(11*s,'#2a211b');X.stroke();RS()}}
function mom(x,y,s,o={}){S();X.translate(x,y);X.scale(s,s);ell(0,4,60,10,'rgba(0,0,0,.15)',0);pth('M-40 -200 Q0 -212 40 -200 L62 -6 Q0 6 -62 -6Z',o.c||'#7C4DDB',6);
  const arm=(sx,a)=>{const e=[sx+52*cos(a[0]*D2R),-188+52*sin(a[0]*D2R)];const w=[e[0]+48*cos(a[1]*D2R),e[1]+48*sin(a[1]*D2R)];ln([[sx,-188],e,w],20,L);ln([[sx,-188],e,w],12,o.c||'#7C4DDB');circ(w[0],w[1],11,SK,4)};
  arm(-30,o.al||[110,95]);arm(30,o.ar||[70,85]);circ(0,-252,48,SK,6);pth('M-56 -240 Q-60 -312 0 -314 Q60 -312 56 -240 L60 -190 L-60 -190Z',o.h||'#1f2937',6);circ(0,-250,40,SK,0);face(0,-250,o.face||'smile',0);RS()}
function bubble2(x,y,txt,k,col=WH,size=50,tail=1){if(k<=0)return;const w=TW(txt,size)+80;at(0,x,y,k,()=>{X.shadowColor='rgba(0,0,0,.25)';X.shadowOffsetY=10;box(-w/2,-size*.95,w,size*1.9,size*.6,col,0);X.shadowColor='transparent';box(-w/2,-size*.95,w,size*1.9,size*.6,null,6,L);if(tail)pth(`M${-20*tail} ${size*.9} L${-50*tail} ${size*1.7} L${20*tail} ${size*.9}Z`,col,6);if(tail){X.fillStyle=col;X.fillRect(-30,size*.6,50,size*.3)}T(txt,0,6,size,L)})}
function sun(x,y,r,t){S();X.globalAlpha=.35;circ(x,y,r*1.6+sin(t*2)*8,'#fff3b0',0);RS();circ(x,y,r,'#FFC83D',6)}
function fish(x,y,s,col,t,dir=1){S();X.translate(x,y);X.scale(s*dir,s);const w=sin(t*8)*8;pth(`M-60 0 Q-10 -40 40 0 Q-10 40 -60 0Z`,col,5);pth(`M-56 0 L-90 ${-26+w} L-90 ${26+w}Z`,col,5);circ(22,-6,6,L,0);RS()}
function whale(x,y,s,t){S();X.translate(x,y);X.scale(s,s);pth('M-220 0 Q-200 -110 0 -110 Q200 -110 230 10 Q200 70 0 70 Q-160 70 -220 0Z','#3b6fb6',7);pth('M-215 -5 L-320 -80 L-300 0 L-320 70Z','#3b6fb6',7);pth('M-150 40 Q0 90 200 30 Q180 66 0 70 Q-130 70 -150 40Z','#bcd6f5',0);circ(150,-30,10,L,0);pth('M140 10 Q160 22 180 10',null,5);RS()}
function boardPass(x,y,k,rot){at(0,x,y,k,()=>{box(-260,-130,520,260,20,'#fff7e6',7,L);box(-260,-130,520,60,20,BL,0);T('بطاقة صعود',0,-96,40,WH);S();X.strokeStyle='#1d4ed8';X.lineWidth=5;X.beginPath();for(let i=0;i<5;i++){X.moveTo(-200,-20+i*30);for(let j=0;j<12;j++)X.lineTo(-200+j*34,-20+i*30+sin(i*3+j*1.7)*7)}X.stroke();RS()},rot)}
// ---------- scenes ----------
TPL.room=(t,lt,kt,A)=>{wall('#FBD38D','#c08457');box(1180,140,520,400,16,'#bfe7ff',10,L);sun(1560,260,60,t);ln([[1440,140],[1440,540]],10,L);ln([[1180,340],[1700,340]],10,L);
  box(140,560,820,260,30,'#F8F9FB',8,L);box(110,500,90,330,20,'#8b5cf6',8,L);ell(330,560,150,50,WH,7,0,L);pth('M300 600 Q600 560 940 600 L940 760 L300 760Z','#60a5fa',7);
  const k=pp(lt,0,.4);person(1000,900,1.6,{thobe:1,face:A.face||'shock',ar:[-50,-60]});
  at(0,1170,640,1,()=>{phone(0,0,.95,{scr:'#cbd5e1',rot:.1,buzz:A.buzz})});noNet(1260,420,.5,pp(kt,.1,.4));
  if(A.b)bubble2(760,300,A.b,pp(kt,.2,.4));hourTag(A,lt);cap(A,kt)};
TPL.phoneBig=(t,lt,kt,A)=>{bgSoft(A.p||'navy',t);const m=A.m||'noconn';const k=pp(lt,0,.45);
  bigPhone(W/2+(A.dx||0),510,.95*k,m==='fail'?'#fee2e2':m==='map'?'#e5e7eb':'#0f172a',()=>{
    if(m==='noconn'){noNet(0,-60,1,1);TF('لا يوجد اتصال',0,150,40,260,WH)}
    if(m==='chat'){box(-150,-290,300,70,0,'#128C7E',0);T('خويي',0,-250,34,WH);box(-130,60,220,70,18,'#dcf8c6',4);T('وينك؟',-20,98,34,L);spinner(110,96,16,t,'#64748b');box(-130,160,260,60,16,'#dcf8c6',4);T('تعال نلعب',0,192,30,L);spinner(120,190,14,t+1,'#64748b')}
    if(m==='call'){circ(0,-60,90,'#e2e8f0',6);face(0,-60,'happy');T('جدي',0,70,50,WH);at(0,-80,190,1+.08*sin(t*8),()=>circ(0,0,46,GR,6));at(0,80,190,1,()=>circ(0,0,46,RD,6));pth('M-100 182 Q-80 160 -60 182',null,8,WH)}
    if(m==='fail'){circ(0,-80,110,RD,8,L);ln([[-50,-130],[50,-30]],20,WH);ln([[50,-130],[-50,-30]],20,WH);TF('فشلت العملية',0,110,44,260,RD)}
    if(m==='map'){const full=A.full;if(full){X.fillStyle='#e5f0d8';X.fillRect(-150,-290,300,560);for(let i=0;i<7;i++){ln([[-160,-260+i*90],[160,-220+i*90]],14,WH);ln([[-120+i*50,-300],[-100+i*50,300]],12,WH)}box(-140,-60,90,70,10,'#bbf7d0',0)}
      else{X.fillStyle='#f1f5f9';X.fillRect(-150,-290,300,560);S();X.globalAlpha=.4;T('…',0,-120,80,'#94a3b8');RS()}
      const dy=sin(t*.8)*120;S();X.globalAlpha=.3;circ(0,dy,46+10*sin(t*5),BL,0);RS();circ(0,dy,22,BL,6,WH)}
    if(m==='notif'){for(let i=0;i<8;i++){const kk=pp(kt,i*.12,.3);at(0,0,-230+i*66,kk,()=>{box(-135,-28,270,56,14,i%2?'#1e293b':'#334155',0);circ(-105,0,16,[GR,BL,RD,Y][i%4],0);box(-75,-8,150,16,8,'#94a3b8',0)})}}
  });
  if(A.side==='sat'){S();X.translate(1500+sin(t)*20,220);X.rotate(-.3);box(-30,-30,60,60,8,'#cbd5e1',5);box(-150,-22,100,44,4,BL,5);box(50,-22,100,44,4,BL,5);RS();for(let i=0;i<3;i++){S();X.globalAlpha=((t*1.2+i/3)%1);X.setLineDash([12,14]);ln([[1480,260],[1060+i*0,380]],5,Y);RS()}}
  if(A.big)at(0,A.bx||420,420,pp(kt,0,.4),()=>{T(A.big,0,0,A.bs||130,A.bc||Y,14,L)},-.06);
  if(m==='notif'){at(0,1500,300,pp(kt,.3,.4),()=>{circ(0,0,110,RD,8,L);T(AR(A.n||100),0,14,80,WH)});}
  hourTag(A,lt);cap(A,kt)};
TPL.tvnews=(t,lt,kt,A)=>{wall('#fde7c7','#a16207');sofaBack();tv(560,120,800,500,()=>{X.fillStyle='#1e3a8a';X.fillRect(560,120,800,500);globeMini(1130,330,120,t,A.off);mom(800,640,1.2,{c:'#0f172a',h:'#0f172a',face:'think'});box(578,520,764,82,0,RD,0);T(A.tick||'عاجل: الإنترنت انقطع عن العالم',960,566,38,WH)});
  if(A.fam){person(300,960,1.5,{thobe:1,face:'shock'});person(1650,960,1.8,{dad:1,face:'shock',skin:SK});}
  hourTag(A,lt);cap(A,kt)};
function sofaBack(){box(0,860,W,220,0,'#7c2d12',0)}
function globeMini(x,y,r,t,off){circ(x,y,r,'#38bdf8',6,L);S();X.beginPath();X.arc(x,y,r-3,0,TAU);X.clip();for(let i=0;i<4;i++){const ox=((t*30+i*140)%560)-280;ell(x+ox,y-30+i*20,50,30,'#22c55e',0)}RS();
  if(off){S();X.globalAlpha=.5+.5*sin(t*6);ln([[x-r,y-r],[x+r,y+r]],14,RD);ln([[x+r,y-r],[x-r,y+r]],14,RD);RS()}}
TPL.globe=(t,lt,kt,A)=>{X.fillStyle='#0b1026';X.fillRect(0,0,W,H);for(let i=0;i<90;i++){S();X.globalAlpha=.4+.4*sin(t*2+i);circ(R(i)*W,R(i+40)*H,2+R(i+3)*2,WH,0);RS()}
  const cx=W/2,cy=470,r=330;const k=pp(lt,0,.5);at(0,cx,cy,k,()=>{circ(0,0,r+30,'rgba(56,189,248,.15)',0);circ(0,0,r,'#1d4ed8',8,L);S();X.beginPath();X.arc(0,0,r-4,0,TAU);X.clip();
    for(let i=0;i<6;i++){const ox=((t*40+i*230)%1380)-690;ell(ox,-150+((i*97)%300),120+i*12,70+(i%3)*30,'#16a34a',0)}
    const off=A.off?cl(kt/1.2):0;for(let i=0;i<26;i++){const a=R(i)*TAU,b=R(i+7)*TAU,rr=r*.8;const x1=cos(a)*rr*R(i+2),y1=sin(a)*rr*R(i+3),x2=cos(b)*rr,y2=sin(b)*rr*.7;S();X.globalAlpha=(1-off)*(.5+.5*sin(t*3+i));X.strokeStyle=Y;X.lineWidth=4;X.beginPath();X.moveTo(x1,y1);X.quadraticCurveTo(0,-r*.2,x2,y2);X.stroke();circ(x1,y1,7,Y,0);RS()}
    if(off>0){S();X.globalAlpha=.35*off;X.fillStyle='#000';X.fillRect(-r,-r,2*r,2*r);RS()}RS()});
  if(A.off&&kt>0)at(0,cx+300,cy-260,pp(kt,.3,.4),()=>{circ(0,0,90,RD,8,L);ln([[-36,-36],[36,36]],16,WH);ln([[36,-36],[-36,36]],16,WH)});
  if(A.big)at(0,cx,cy,pp(kt,0,.4),()=>T(A.big,0,0,A.bs||170,Y,16,L),-.04);hourTag(A,lt);cap(A,kt)};
TPL.clockBig=(t,lt,kt,A)=>{rays(A.p||'blue',t);const k=pp(lt,0,.45);at(0,W/2,440,k,()=>{circ(0,0,300,WH,12,L);for(let i=0;i<12;i++){const a=i/12*TAU;ln([[cos(a)*250,sin(a)*250],[cos(a)*280,sin(a)*280]],10,L)}
    const hr=(A.hh||7)%12;const sp=eo(cl(lt/1));const ha=-PI/2+(hr+sp*0)/12*TAU,ma=-PI/2+sp*TAU*2;S();X.rotate(ha);ln([[0,0],[150,0]],22,L);RS();S();X.rotate(ma);ln([[0,0],[230,0]],12,RD);RS();circ(0,0,20,L,0)});
  pill(A.lab||'',W/2,880,pp(lt,.35,.4),Y,L,72);cap(A,kt)};
TPL.school=(t,lt,kt,A)=>{wall('#e0f2e9','#b45309',800);box(360,90,1200,420,14,'#14532d',14,'#78350f');T(A.bw||'الدرس الأول',960,250,90,WH);S();X.globalAlpha=.7;T('٢ + ٢ = ٤',960,390,70,'#d1fae5');RS();
  person(1650,880,1.5,{dad:1,face:'happy',skin:SK,ar:[-60,-90]});for(let i=0;i<4;i++){const x=300+i*330;person(x,1000,1.05,{thobe:1,face:i===1?(A.face||'shock'):'smile'});box(x-110,880,220,40,8,'#d97706',6,L)}
  if(A.b)bubble2(600,620,A.b,pp(kt,.1,.4));if(A.x)at(0,1400,620,pp(kt,0,.4),()=>{circ(0,0,80,RD,8,L);ln([[-34,-34],[34,34]],14,WH);ln([[34,-34],[-34,34]],14,WH)});hourTag(A,lt);cap(A,kt)};
TPL.shop=(t,lt,kt,A)=>{wall('#fef3c7','#d6d3d1',780);for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=120+i*95,y=130+r*170;box(x,y,70,120,10,['#ef4444','#f59e0b','#22c55e','#3b82f6','#a855f7'][(i+r)%5],5,L)}box(80,250,900,14,0,'#78350f',0);box(80,420,900,14,0,'#78350f',0);box(80,590,900,14,0,'#78350f',0);
  box(1050,120,760,110,20,'#166534',8,L);T('بقالة أبو صالح',1430,182,64,WH);
  person(1600,780,1.4,{dad:1,face:A.sf||'think',skin:'#f1c79e'});box(1150,640,700,300,14,'#b45309',8,L);
  at(0,1260,600,1,()=>{box(-60,-90,120,170,16,'#334155',6,L);box(-44,-74,88,60,8,A.fail?'#fecaca':'#bbf7d0',0);if(A.fail){ln([[-18,-60],[18,-26]],8,RD);ln([[18,-60],[-18,-26]],8,RD)}});
  if(A.q){for(let i=0;i<6;i++)person(980-i*150,1000,1.2,{thobe:i%2==0,c:['#ef4444','#22c55e','#3b82f6'][i%3],face:i<2?'confused':'smile',walk:sin(t*2+i)*.3})}
  else person(1000,1000,1.4,{dad:1,face:A.df||'smile',skin:SK,ar:[0,10]});
  if(A.b)bubble2(1500,300,A.b,pp(kt,.1,.4),Y,54);hourTag(A,lt);cap(A,kt)};
TPL.cash=(t,lt,kt,A)=>{rays('green',t);const k=pp(kt,0,.5);at(0,W/2,450,k,()=>{X.shadowColor='rgba(0,0,0,.35)';X.shadowOffsetY=20;box(-430,-210,860,420,30,'#a7d7a0',0);X.shadowColor='transparent';box(-430,-210,860,420,30,null,10,L);box(-390,-170,780,340,20,null,5,'#166534');circ(-230,0,110,'#d9f2d4',5,'#166534');T('٥٠',180,10,200,'#166534');T('ريال',180,140,60,'#166534')},sin(t*2)*.04);
  for(let i=0;i<8;i++){const a=t*1.5+i/8*TAU;at(0,W/2+cos(a)*620,450+sin(a)*260,pp(kt,.2+i*.05),()=>{circ(0,0,40,'#facc15',6,L);T('١',0,10,40,L)})}
  if(A.big)pill(A.big,W/2,820,pp(kt,.4,.4),RD,WH,70);cap(A,kt)};
TPL.atm=(t,lt,kt,A)=>{wall('#cbd5e1','#64748b');box(660,80,600,760,30,'#1e3a8a',10,L);box(720,150,480,300,16,'#0f172a',6,L);const bl=sin(t*6)>0;T('خارج الخدمة',960,300,56,bl?RD:'#fca5a5');noNet(960,390,.28,1);box(760,500,400,160,10,'#334155',6,L);for(let i=0;i<9;i++)box(790+(i%3)*120,520+Math.floor(i/3)*45,90,32,6,'#94a3b8',0);box(820,720,280,30,10,L,0);
  person(1450,960,1.5,{dad:1,face:'confused',skin:SK,ar:[-140,-120]});cap(A,kt)};
TPL.drive=(t,lt,kt,A)=>{X.fillStyle='#93c5fd';X.fillRect(0,0,W,H);sun(1700,140,70,t);for(let i=0;i<6;i++){const x=((i*400-t*160)%(W+400)+W+400)%(W+400)-200;box(x,400-(i%3)*80,260,380+(i%3)*80,8,['#fde68a','#fca5a5','#c4b5fd'][i%3],6,L);for(let r=0;r<3;r++)box(x+40,450-(i%3)*80+r*100,60,50,6,'#bfdbfe',4)}
  box(0,780,W,300,0,'#475569',0);for(let i=0;i<12;i++){const x=((i*220-t*600)%W+W)%W;box(x,910,120,16,4,WH,0)}car(900,900+sin(t*10)*3,2.6,'#ef4444');
  if(A.ph)at(0,1500,450,pp(lt,.2,.4),()=>bigPhone(0,0,.6,'#f1f5f9',()=>{const dy=sin(t)*80;S();X.globalAlpha=.3;circ(0,dy,46,BL,0);RS();circ(0,dy,22,BL,6,WH)}));
  if(A.b)bubble2(700,380,A.b,pp(kt,.1,.4));hourTag(A,lt);cap(A,kt)};
TPL.ocean=(t,lt,kt,A)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#38bdf8');g.addColorStop(.25,'#0ea5e9');g.addColorStop(1,'#082f49');X.fillStyle=g;X.fillRect(0,0,W,H);
  S();X.fillStyle='rgba(255,255,255,.35)';X.beginPath();X.moveTo(0,110);for(let x=0;x<=W;x+=40)X.lineTo(x,110+sin(x*.01+t*2)*10);X.lineTo(W,0);X.lineTo(0,0);X.fill();RS();
  pth(`M0 860 Q400 800 800 850 T1600 830 T${W} 850 L${W} ${H} L0 ${H}Z`,'#c2a36b',0);for(let i=0;i<5;i++){const x=200+i*380;pth(`M${x} 860 q-20 -90 10 -160 M${x+30} 860 q30 -70 0 -120`,null,10,'#15803d')}
  const cy=(x)=>840+sin(x*.004)*20;S();X.strokeStyle=L;X.lineWidth=26;X.beginPath();for(let x=0;x<=W;x+=20)X.lineTo(x,cy(x));X.stroke();X.strokeStyle='#f59e0b';X.lineWidth=14;X.stroke();RS();
  for(let i=0;i<6;i++){const x=((t*500+i*330)%W);S();X.globalAlpha=.9;circ(x,cy(x),14,Y,0);circ(x,cy(x),26,'rgba(255,210,63,.35)',0);RS()}
  whale(((t*60)%(W+800))-400,380,1,t);for(let i=0;i<5;i++)fish(((i*430+t*(90+i*20))%(W+200))-100,560+((i*71)%180),.8,['#f97316','#facc15','#f43f5e','#a3e635','#fb7185'][i],t,1);
  if(A.big)at(0,A.bx||W/2,A.by||260,pp(kt,0,.4),()=>T(A.big,0,0,A.bs||120,Y,14,L),-.03);if(A.ph)at(0,1650,250,1,()=>phone(0,0,.8,{icon:'msg',scr:'#7dd3fc'}));cap(A,kt)};
TPL.cables=(t,lt,kt,A)=>{X.fillStyle='#0c4a6e';X.fillRect(0,0,W,H);S();X.globalAlpha=.12;for(let i=0;i<30;i++)ln([[0,i*40],[W,i*40]],2,WH);RS();
  const land=[[330,330,240,170],[420,700,130,190],[960,280,150,120],[1000,600,150,210],[1400,330,300,170],[1640,760,130,90]];land.forEach(l=>ell(l[0],l[1],l[2],l[3],'#facc15',6,0,L));
  const prs=[[0,2],[0,1],[2,4],[3,4],[1,3],[4,5],[2,3],[0,4],[1,5],[3,5]];const k=cl(kt/2.4);prs.forEach((p,i)=>{const a=land[p[0]],b=land[p[1]];const kk=cl(k*prs.length-i);if(kk<=0)return;S();X.strokeStyle='#f97316';X.lineWidth=8;X.beginPath();const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2+120;for(let s=0;s<=kk;s+=.05){const u=s;const x=(1-u)*(1-u)*a[0]+2*(1-u)*u*mx+u*u*b[0],y=(1-u)*(1-u)*a[1]+2*(1-u)*u*my+u*u*b[1];s?X.lineTo(x,y):X.moveTo(x,y)}X.stroke();RS()});
  if(A.n){const v=Math.round(A.n*eo(cl(kt/1.4)));at(0,W/2,480,pp(kt,0,.4),()=>{box(-380,-120,760,240,40,'#0f172a',8,Y);T((A.pre||'')+AR(v),0,10,130,Y);})}
  if(A.big)at(0,W/2,480,pp(kt,0,.4),()=>T(A.big,0,0,A.bs||130,WH,14,L));cap(A,kt)};
TPL.volcano=(t,lt,kt,A)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fca5a5');g.addColorStop(.38,'#fb923c');g.addColorStop(.4,'#0369a1');g.addColorStop(1,'#082f49');X.fillStyle=g;X.fillRect(0,0,W,H);
  pth('M1100 430 L1300 180 L1360 180 L1560 430Z','#57534e',8);const er=A.erupt?1:0;if(er){for(let i=0;i<14;i++){const u=((t*.7+i/14)%1);S();X.globalAlpha=1-u;circ(1330+(R(i)-.5)*400*u,180-u*260,30+u*90,'#6b7280',0);RS()}for(let i=0;i<10;i++){const u=((t*1.5+i/10)%1);circ(1330+(R(i+3)-.5)*300*u,180-sin(u*PI)*200,14,'#f97316',4)}}
  ell(450,440,240,40,'#16a34a',6,0,L);for(let i=0;i<3;i++){ln([[380+i*70,430],[380+i*70,340]],10,'#78350f');ell(380+i*70,330,40,20,'#22c55e',4,0,L)}
  const snap=A.cut?cl(kt/.6):0;S();X.strokeStyle=L;X.lineWidth=22;X.beginPath();X.moveTo(0,900);X.lineTo(900-snap*60,900+snap*40);X.stroke();X.strokeStyle='#f59e0b';X.lineWidth=12;X.stroke();X.strokeStyle=L;X.lineWidth=22;X.beginPath();X.moveTo(1050+snap*80,900+snap*60);X.lineTo(W,900);X.stroke();X.strokeStyle='#f59e0b';X.lineWidth=12;X.stroke();RS();
  if(snap>0)burst(975,900,90*snap,snap,Y);if(A.lab)at(0,450,300,pp(lt,.2,.4),()=>{box(-130,-40,260,80,40,WH,6,L);T(A.lab,0,6,44,L)});
  if(A.big)at(0,W/2,600,pp(kt,0,.4),()=>T(A.big,0,0,A.bs||130,Y,14,L),-.04);cap(A,kt)};
function burst(x,y,r,k,col=Y){if(k<=0)return;S();X.translate(x,y);X.scale(k,k);X.beginPath();for(let i=0;i<24;i++){const a=i/24*TAU,rr=i%2?r*.62:r;X.lineTo(cos(a)*rr,sin(a)*rr)}X.closePath();X.fillStyle=col;X.fill();X.lineWidth=7;X.strokeStyle=L;X.stroke();RS()}
TPL.ship=(t,lt,kt,A)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bae6fd');g.addColorStop(.42,'#e0f2fe');g.addColorStop(.43,'#0284c7');g.addColorStop(1,'#0c4a6e');X.fillStyle=g;X.fillRect(0,0,W,H);sun(300,140,60,t);
  const bx=900+sin(t*.6)*30,by=460+sin(t*2)*6;pth(`M${bx-420} ${by-60} L${bx+380} ${by-60} L${bx+300} ${by+60} L${bx-360} ${by+60}Z`,'#ef4444',8);box(bx-260,by-210,300,150,10,WH,7,L);for(let i=0;i<3;i++)box(bx-230+i*90,by-180,60,50,6,'#93c5fd',4);ln([[bx+200,by-60],[bx+200,by-300],[bx+330,by-260]],14,'#f59e0b');
  const dl=eo(cl(lt/3))*380;ln([[bx+330,by-260],[bx+330,by+dl]],6,L);box(bx+300,by+dl,60,40,8,'#facc15',5,L);
  S();X.strokeStyle=L;X.lineWidth=22;X.beginPath();X.moveTo(0,980);X.lineTo(W,980);X.stroke();X.strokeStyle=A.fixed?'#22c55e':'#f59e0b';X.lineWidth=12;X.stroke();RS();
  if(A.fixed)for(let i=0;i<6;i++){const x=((t*500+i*330)%W);circ(x,980,14,Y,0)}if(A.fixed)at(0,1600,300,pp(kt,0,.4),()=>{circ(0,0,90,GR,8,L);pth('M-40 0 L-10 30 L45 -35',null,16,WH)});cap(A,kt)};
TPL.satvs=(t,lt,kt,A)=>{X.fillStyle='#1e293b';X.fillRect(0,0,W/2,H);X.fillStyle='#0369a1';X.fillRect(W/2,0,W/2,H);ln([[W/2,0],[W/2,H]],10,L);
  S();X.translate(480,330+sin(t)*12);X.rotate(-.2);box(-50,-50,100,100,10,'#cbd5e1',6,L);box(-230,-35,160,70,6,BL,6,L);box(70,-35,160,70,6,BL,6,L);RS();for(let i=0;i<4;i++){const u=((t*.8+i/4)%1);circ(480,420+u*300,10,Y,0)}T('قمر صناعي',480,830,64,WH);
  for(let i=0;i<14;i++){const u=((t*1.4+i/14)%1);circ(1000+u*900,560+sin(i)*40,18,Y,0)}S();X.strokeStyle=L;X.lineWidth=110;X.beginPath();X.moveTo(980,560);X.lineTo(W,560);X.stroke();X.strokeStyle='#f59e0b';X.globalAlpha=.55;X.lineWidth=90;X.stroke();RS();for(let i=0;i<20;i++){const u=((t*1.6+i/20)%1);circ(980+u*940,530+(i%3)*30,12,Y,0)}T('كيبل تحت البحر',1440,830,64,WH);
  if(A.hose){at(0,480,640,pp(kt,0,.4),()=>{box(-260,-30,520,60,30,'#22c55e',6,L);T('خرطوم',0,8,40,L)})}if(A.big)at(0,W/2,140,pp(kt,0,.4),()=>T(A.big,0,0,A.bs||110,Y,12,L));cap(A,kt)};
TPL.play=(t,lt,kt,A)=>{X.fillStyle='#fdba74';X.fillRect(0,0,W,560);sun(1650,140,70,t);X.fillStyle='#e7c39a';X.fillRect(0,560,W,520);box(0,520,W,60,0,'#c2410c',6,L);for(let i=0;i<10;i++)box(i*200,470,180,60,6,'#ea580c',5,L);
  if(A.carrom){at(0,960,700,pp(lt,0,.4),()=>{box(-260,-170,520,340,14,'#fde68a',10,'#78350f');for(let i=0;i<9;i++)circ(-60+(i%3)*60+sin(t+i)*4,-60+Math.floor(i/3)*60,22,i%2?L:WH,4)});person(560,980,1.4,{thobe:1,face:'happy'});person(1360,980,1.4,{thobe:1,face:'laugh',c:'#22c55e'})}
  else{const bx=960+sin(t*2.2)*520,by=700-abs(sin(t*4.4))*260;person(500+sin(t*2.2)*80,980,1.4,{thobe:1,face:'laugh',walk:t*6});person(1400+sin(t*2.2)*80,980,1.4,{c:'#22c55e',face:'happy',walk:t*6+1});person(960,960,1.0,{c:RD,face:'happy',walk:t*8});circ(bx,by,34,WH,6,L);pth(`M${bx-20} ${by-20} L${bx+20} ${by+20} M${bx+20} ${by-20} L${bx-20} ${by+20}`,null,4)}
  if(A.mom){box(140,140,360,260,10,'#bfdbfe',8,L);mom(320,460,.9,{face:'happy'});if(kt>0)bubble2(760,200,A.b||'',pp(kt,.1,.4))}hourTag(A,lt);cap(A,kt)};
TPL.utils=(t,lt,kt,A)=>{bgSoft('teal',t);const it=[['bulb','الكهربا'],['tap','الموية'],['dish','القنوات'],['radio','الراديو']];const on=A.k||4;
  it.forEach((v,i)=>{if(i>=on)return;const x=300+i*440,y=420;const k=pp(kt,i===on-1?0:-1,.4);at(0,x,y,i===on-1?k:1,()=>{box(-180,-230,360,460,40,WH,8,L);
    if(v[0]==='bulb'){S();X.globalAlpha=.35+.15*sin(t*4);circ(0,-60,130,'#fde68a',0);RS();circ(0,-60,80,'#facc15',7,L);box(-30,20,60,50,8,'#94a3b8',6,L)}
    if(v[0]==='tap'){box(-90,-130,120,50,10,'#94a3b8',6,L);box(10,-130,40,100,10,'#94a3b8',6,L);for(let j=0;j<3;j++){const u=((t*1.3+j/3)%1);drop(30,-10+u*120,1)}}
    if(v[0]==='dish'){ell(0,-60,100,70,'#e2e8f0',7,-.5,L);ln([[0,-60],[60,-120]],8,L);circ(60,-120,12,RD,4);ln([[0,0],[0,60]],12,L)}
    if(v[0]==='radio'){box(-120,-120,240,150,20,'#f97316',7,L);circ(-50,-45,45,'#1f2937',5);box(20,-90,70,20,6,WH,4);ln([[60,-120],[110,-200]],6,L);for(let j=0;j<3;j++){const u=((t+j/3)%1);S();X.globalAlpha=1-u;X.beginPath();X.arc(110,-200,20+u*60,-PI*.8,-PI*.2);stk(5,WH);X.stroke();RS()}}
    T(v[1],0,150,60,L);circ(130,-190,40,GR,6,L);pth('M112 -190 L126 -176 L150 -204',null,8,WH)})});cap(A,kt)};
function drop(x,y,s,col='#38bdf8'){pth(`M${x} ${y-30*s} Q${x+24*s} ${y} ${x} ${y+18*s} Q${x-24*s} ${y} ${x} ${y-30*s}Z`,col,4*s)}
TPL.airport=(t,lt,kt,A)=>{wall('#e2e8f0','#94a3b8',800);box(300,80,1320,440,20,'#0f172a',10,L);T('المغادرة',960,140,52,Y);
  const blue=A.blue?cl(kt/.5):0;if(blue>0){S();X.globalAlpha=blue;box(320,180,1280,320,10,'#1d4ed8',0);T(':(',600,330,140,WH);RS()}else for(let i=0;i<4;i++){box(340,190+i*75,1240,60,8,'#1e293b',0);T(['الرياض','جدة','الدمام','أبها'][i],1450,226+i*75,40,WH);T(i%2?'متأخرة':'ملغاة',600,226+i*75,40,i%2?Y:RD)}
  for(let i=0;i<5;i++)person(300+i*330,1000,1.2,{thobe:i%2==0,c:['#ef4444','#22c55e','#3b82f6'][i%3],face:'confused'});
  if(A.pass)boardPass(1350,700,pp(kt,.2,.4),-.08);hourTag(A,lt);cap(A,kt)};
TPL.kitchen=(t,lt,kt,A)=>{wall('#ccfbf1','#a8a29e',820);box(1300,140,380,680,20,'#f8fafc',8,L);ln([[1300,400],[1680,400]],8,L);box(1630,220,16,120,8,'#94a3b8',0);box(1630,460,16,200,8,'#94a3b8',0);
  const mk=A.mag?1+.15*abs(sin(kt*5)):1;at(0,1420,290,mk,()=>{box(-80,-50,160,100,14,RD,6,L);T('مطعم',0,-8,32,WH);T('٩٢٠٠',0,30,28,Y)},-.08);
  box(160,520,900,40,10,'#78350f',6,L);box(180,560,860,260,10,'#d6d3d1',6,L);box(300,440,180,90,10,'#64748b',6,L);for(let i=0;i<3;i++){const u=((t+i/3)%1);S();X.globalAlpha=1-u;circ(390,430-u*120,20+u*20,WH,0);RS()}
  if(A.dad)person(1100,960,1.6,{dad:1,face:'happy',skin:SK,ar:[-80,-110]});else mom(1100,960,1.5,{face:A.mf||'happy'});person(700,1000,1.2,{thobe:1,face:A.kf||'smile'});
  if(A.dad)at(0,1215,650,1,()=>phone(0,0,.5,{scr:'#22c55e',buzz:1}));if(A.b)bubble2(800,330,A.b,pp(kt,.1,.4));hourTag(A,lt);cap(A,kt)};
TPL.night=(t,lt,kt,A)=>{X.fillStyle='#312e81';X.fillRect(0,0,W,H);box(1300,120,420,300,10,'#1e1b4b',8,L);for(let i=0;i<20;i++){S();X.globalAlpha=.5+.5*sin(t*2+i);circ(1320+R(i)*380,140+R(i+5)*260,3,WH,0);RS()}circ(1600,220,50,'#fef3c7',0);
  S();X.globalAlpha=.25;circ(500,250,220,'#fde68a',0);RS();ln([[500,0],[500,160]],6,L);pth('M440 160 L560 160 L520 220 L480 220Z','#fde68a',6);
  box(120,620,1500,260,40,'#9a3412',8,L);person(450,900,1.6,{dad:1,face:A.df||'happy',skin:SK,ar:[-40,-80]});person(850,900,1.2,{thobe:1,face:A.kf||'smile'});mom(1200,900,1.5,{face:'smile'});
  if(A.letter)at(0,800,350,pp(kt,0,.4),()=>{box(-180,-120,360,240,10,'#fef3c7',6,L);for(let i=0;i<5;i++)ln([[-140,-70+i*35],[140,-70+i*35]],4,'#a16207')},-.08);
  if(A.zz)for(let i=0;i<3;i++){const k=((t*.6+i/3)%1);T('ز',900+k*80,500-k*160,60+i*10,WH,8,L)}if(A.b)bubble2(500,330,A.b,pp(kt,.1,.4));hourTag(A,lt);cap(A,kt)};
TPL.list=(t,lt,kt,A)=>{paper(t);T('وش تعلمنا؟',960,120,90,L);const its=A.items||[];its.forEach((s,i)=>{const on=i<(A.k||0);const y=270+i*170;at(0,960,y,pp(lt,i*.1,.35),()=>{box(-640,-65,1280,130,30,on?'#fff':'#f1f5f9',6,L);circ(560,0,46,on?GR:'#cbd5e1',6,L);T(AR(i+1),560,14,50,WH);T(s,-40,10,54,on?L:'#94a3b8')})});cap(A,kt)};
TPL.qa=(t,lt,kt,A)=>{rays(A.p||'purple',t);at(0,W/2,280,pp(lt,0,.4),()=>{box(-720,-130,1440,260,40,WH,8,L);TF(A.q,0,10,70,1340,L)});
  const show=A.a&&kt>0;(A.o||[]).forEach((o,i)=>{const x=W/2+(i?-360:360),ok=show&&o===A.a;at(0,x,640,pp(lt,.3+i*.1,.4),()=>{box(-300,-90,600,180,40,ok?GR:show?'#e5e7eb':Y,8,L);T(o,0,12,64,ok?WH:L)},ok?sin(kt*10)*.03:0)});cap(A,kt)};
