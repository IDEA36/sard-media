// tpl15 — flat motion-graphics object scenes for «تسويها كل يوم… وما تدري ليش!»
const Y='#FFD23F',RD='#E2513C',GR='#2FA35A',BL='#2A7FD4',WH='#fff';
function cap(A,kt){if(A.w&&kt>0)pill(A.w,W/2,H-110,pp(kt,0,.4),A.cb||Y,A.cf||L,A.cs||64)}
function badge(A,lt){if(!A.n)return;at(0,170,110,pp(lt,.1,.4),()=>{box(-130,-50,260,100,50,RD,6,L);T('السر '+AR(A.n),0,6,52,WH)},-.05)}
function bgSoft(p,t){const [a,b,c]=PAL[p];X.fillStyle=a;X.fillRect(0,0,W,H);S();X.globalAlpha=.18;for(let i=0;i<14;i++){const x=(R(i)*W+t*20*(R(i+9)-.5)*4+W)%W,y=R(i+3)*H;circ(x,y,40+R(i+5)*120,b,0)}RS()}
function floor(col='rgba(0,0,0,.12)',y=930){X.fillStyle=col;X.fillRect(0,y,W,H-y)}
function arrow(x,y,ang,len,col=RD,w=22){S();X.translate(x,y);X.rotate(ang);ln([[0,0],[len,0]],w,col);pth(`M${len+10} 0 L${len-40} -40 L${len-40} 40Z`,col,6);RS()}
function drop(x,y,s,col='#7dd3fc'){pth(`M${x} ${y-30*s} Q${x+24*s} ${y} ${x} ${y+18*s} Q${x-24*s} ${y} ${x} ${y-30*s}Z`,col,4*s)}
function zz(x,y,t){for(let i=0;i<3;i++){const k=((t*.6+i/3)%1);T('ز',x+k*80,y-k*160,60+i*10,'#fff',8,L)}}
function burst(x,y,r,k,col=Y){if(k<=0)return;S();X.translate(x,y);X.scale(k,k);X.beginPath();for(let i=0;i<24;i++){const a=i/24*TAU,rr=i%2?r*.62:r;X.lineTo(cos(a)*rr,sin(a)*rr)}X.closePath();X.fillStyle=col;X.fill();X.lineWidth=7;X.strokeStyle=L;X.stroke();RS()}

// 1 fuel gauge
TPL.gauge=(t,lt,kt,A)=>{bgSoft('navy',t);const cx=W/2,cy=600;
  at(0,cx,cy,pp(lt,0,.5),()=>{circ(0,0,380,'#1b2236',10,L);circ(0,0,340,'#0f1424',0);
    for(let i=0;i<=8;i++){const a=PI+i/8*PI;ln([[cos(a)*290,sin(a)*290],[cos(a)*330,sin(a)*330]],i%4?6:12,'#cbd5e1')}
    T('E',-300,40,60,RD);T('F',300,40,60,GR);
    const na=PI+ (.85-.75*eo(lt/1.6))*PI*-1+PI; const a=PI+PI*(1-(.12+.5*(1-eo(lt/1.5))));
    S();X.rotate(a);ln([[0,0],[270,0]],14,'#f97316');RS();circ(0,0,34,'#f97316',6,L);
    // pump icon + arrow
    at(0,0,170,1,()=>{box(-45,-70,70,110,10,'#e2e8f0',6,L);box(-32,-56,44,36,6,'#0f1424',0);ln([[25,-40],[60,-20],[60,30]],8,'#e2e8f0');
      const ak=kt>0?1+.25*abs(sin(kt*6)):1;at(0,(A.left?-120:120),-15,ak,()=>{pth(A.left?'M30 -36 L-36 0 L30 36Z':'M-30 -36 L36 0 L-30 36Z',kt>0?Y:'#e2e8f0',6,L)})});});
  if(kt>0){const k=pp(kt,0,.4);S();X.globalAlpha=.6*k;circ(cx+(A.left?-120:120),cy+155,90+20*sin(kt*6),null,10,Y);RS()}
  badge(A,lt);cap(A,kt)};
// 1b station: car + pump wrong side
TPL.station=(t,lt,kt,A)=>{X.fillStyle='#8ecae6';X.fillRect(0,0,W,H);floor('#6b7280',760);box(0,740,W,30,0,'#e5e7eb',0);
  box(150,180,1620,90,10,RD,8,L);T('محطة',960,240,60,WH);ln([[300,270],[300,760]],30,'#cbd5e1');ln([[1620,270],[1620,760]],30,'#cbd5e1');
  const px=1300;box(px-70,480,140,280,16,RD,7,L);box(px-45,520,90,70,8,'#0f172a',0);T('٩١',px,565,40,Y);
  const ok=A.ok; const cx=ok?1000:900+ (1-eo(lt/1.2))*-600;car(cx,820,2.2,'#3b82f6',{flip:ok?0:1});
  const door=ok?cx+150:cx+150; // door side marker
  const hx=px-70,hy=620; const tx= ok?cx+170:cx-170; const len=ok?1:min(1,(lt-1)/1);
  if(lt>1){S();X.setLineDash([]);const ex=lerp(hx,ok?tx:hx-260,ok?1:eo(len));ln([[hx,hy],[(hx+ex)/2,hy+120],[ex,hy+40]],14,L);RS()}
  if(!ok&&lt>1.6)at(0,cx-170,700,pp(lt,1.6),()=>{T('؟',0,0,110,RD,10,L)});
  kid(1520,930,1.5,{thobe:1,face:ok?'smile':'laugh'});cap(A,kt);badge(A,lt)};
// 2 AC unit dripping
TPL.ac=(t,lt,kt,A)=>{X.fillStyle='#fde68a';X.fillRect(0,0,W,H);box(0,0,W,H,0,'#f5d08a',0);for(let y=0;y<H;y+=90)for(let x=(y/90%2)*90;x<W;x+=180)box(x,y,176,86,2,'#efc477',0);
  sunGlow2(t);const ux=W/2,uy=330;at(0,ux,uy,pp(lt,0,.5),()=>{box(-420,-120,840,240,30,'#f8fafc',8,L);for(let i=0;i<6;i++)ln([[-360,40+i*12],[360,40+i*12]],4,'#cbd5e1');circ(330,-60,14,GR,0);
    for(let i=0;i<3;i++){const k=(t*1.2+i/3)%1;S();X.globalAlpha=1-k;ln([[-300+i*260,140+k*120],[-260+i*260,180+k*140]],10,'#93c5fd');RS()}});
  ln([[ux+380,uy+120],[ux+380,700]],18,'#e5e7eb');
  const n=Math.floor(lt*2.2);for(let i=0;i<6;i++){const k=((t*1.4+i/6)%1);drop(ux+380,720+k*180,1.2,'#60a5fa')}
  const pr=min(1,lt/5);ell(ux+380,940,120+200*pr,28+14*pr,'#60a5fa',5,0,L);
  if(A.l)at(0,500,700,pp(kt,0),()=>{box(-200,-90,400,180,40,WH,7,L);T(A.l,0,10,72,BL)},-.05);
  cap(A,kt);badge(A,lt)};
function sunGlow2(t){const g=X.createRadialGradient(1700,120,20,1700,120,420);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.3,'rgba(255,220,90,.6)');g.addColorStop(1,'rgba(255,220,90,0)');X.fillStyle=g;X.fillRect(0,0,W,H);circ(1700,120,90+6*sin(t*3),'#fff7c2',6,L)}
// 2b glass sweating
TPL.glass=(t,lt,kt,A)=>{bgSoft('blue',t);const gx=W/2,gy=560;at(0,gx,gy,pp(lt,0,.5),()=>{
  pth('M-170 -300 L170 -300 L130 300 L-130 300Z','rgba(255,255,255,.35)',8,L);pth('M-150 -180 L150 -180 L126 290 L-126 290Z','#7dd3fc',0);
  for(let i=0;i<3;i++){const y=-120+((t*30+i*80)%380);box(-60+i*40,y,40,40,8,'rgba(255,255,255,.8)',3,'#93c5fd')}
  for(let i=0;i<22;i++){const x=-150+R(i)*300,y0=-260+R(i+40)*520;const sl=max(0,(t-R(i+7)*4)%5)*30;const k=cl((lt-R(i+3)*2)*2);if(k>0)drop(x*(1-(y0+sl)/1200),y0+sl,.5*k,'rgba(255,255,255,.95)')}});
  for(let i=0;i<5;i++){const k=(t*.5+i/5)%1;S();X.globalAlpha=.5*(1-k);T('〰',gx-420+i*40,gy-200-k*260,70,'#fff');T('〰',gx+380-i*40,gy-180-k*260,70,'#fff');RS()}
  if(A.l)at(0,gx,170,pp(kt,0),()=>{pill(A.l,0,0,1,WH,BL,56)});cap(A,kt);badge(A,lt)};
// 3 pen cap with hole + air
TPL.pen=(t,lt,kt,A)=>{bgSoft(A.p||'purple',t);const k=pp(lt,0,.5);at(0,W/2,520,k*1.0,()=>{X.rotate(-.25);
  box(-520,-70,760,140,40,'#2563eb',8,L);pth('M240 -70 L380 0 L240 70Z','#e5e7eb',8,L);
  box(-640,-95,360,190,40,'#1d4ed8',8,L);ln([[-600,-95],[-600,-150],[-380,-150]],22,'#1d4ed8');
  circ(-460,-95,26,'#0b1020',6,L);
  if(kt>0){for(let i=0;i<5;i++){const q=((kt*1.2+i/5)%1);S();X.globalAlpha=1-q;circ(-460,-95-q*260,10+q*14,'#e0f2fe',4,'#7dd3fc');RS()}}});
  if(kt>0)at(0,W/2-300,250,pp(kt,.2),()=>{box(-180,-70,360,140,30,WH,7,L);T('هوا!',0,10,80,BL)});cap(A,kt);badge(A,lt)};
// 3b kid biting pen
TPL.biter=(t,lt,kt,A)=>{bgSoft('navy',t);floor('rgba(0,0,0,.2)',880);box(300,700,1320,40,10,'#a16207',7,L);
  for(let i=0;i<3;i++)box(420+i*90,560-i*10,70,140,6,['#ef4444','#22c55e','#3b82f6'][i],6,L);
  kid(1100,930,2,{thobe:1,face:'smile'});at(0,1100,470,1,()=>{S();X.rotate(.4+.08*sin(t*8));box(-10,-14,180,28,12,'#2563eb',5,L);RS()});
  if(A.b)bubble(1400,260,420,170,A.b,56);cap(A,kt);badge(A,lt)};
// 4 soda can
TPL.can=(t,lt,kt,A)=>{bgSoft('red',t);const flip=eo((lt-.3)/.8);const cx=W/2,cy=540;
  at(0,cx,cy,pp(lt,0,.5),()=>{X.rotate(flip*PI);box(-160,-280,320,560,40,'#ef4444',8,L);box(-160,-130,320,90,0,WH,0);box(-160,-130,320,90,0,null,6,L);
    pth('M-150 260 Q0 170 150 260',null,8,L);ell(0,272,150,26,'#cbd5e1',7,0,L);
    if(kt>0){const q=1+.12*sin(kt*7);for(let i=0;i<8;i++){const a=i/8*TAU;arrow(cos(a)*60,sin(a)*60-20,a,110*q,Y,14)}}});
  if(A.l)at(0,cx+480,300,pp(kt,0),()=>{box(-200,-80,400,160,30,WH,7,L);T(A.l,0,12,70,RD)},.05);cap(A,kt);badge(A,lt)};
// 4b dome vs flat compare
TPL.dome=(t,lt,kt,A)=>{bgSoft('cream',t);T('مسطح',560,200,70,L);T('قبة',1360,200,70,L);
  const p=.5+.5*sin(t*3);at(0,560,600,pp(lt,0),()=>{box(-180,-200,360,260,10,'#94a3b8',8,L);pth(`M-180 60 Q0 ${60+80*p} 180 60`,'#94a3b8',8,L);T('✗',0,-60,120,RD,8,L)});
  at(0,1360,600,pp(lt,.3),()=>{box(-180,-200,360,260,10,'#94a3b8',8,L);pth('M-180 60 Q0 -40 180 60',null,8,L);T('✓',0,-60,120,GR,8,L)});cap(A,kt);badge(A,lt)};
// 5 battery
TPL.battery=(t,lt,kt,A)=>{bgSoft('teal',t);const lev=A.lev!==undefined?A.lev:min(100,lt*30);const bx=W/2,by=540;
  at(0,bx,by,pp(lt,0,.5),()=>{box(-420,-180,800,360,40,'#0f172a',10,L);box(380,-70,60,140,16,'#0f172a',8,L);
    const zone=A.zone;if(zone){box(-390+760*.2,-150,760*.6,300,20,'rgba(47,163,90,.35)',0);T('٢٠٪',-390+760*.2,-190,46,WH,6,L);T('٨٠٪',-390+760*.8,-190,46,WH,6,L)}
    const v=A.lev!==undefined?A.lev:min(1,lt/3)*100;const col=v>85?RD:v<20?'#f59e0b':GR;box(-390,-150,760*v/100,300,20,col,0);
    T(AR(Math.round(v))+'٪',0,20,140,WH,10,L);
    if(v>95&&A.heat){for(let i=0;i<4;i++){const q=(t*.8+i/4)%1;S();X.globalAlpha=1-q;T('🔥',-300+i*200,-220-q*120,70);RS()}}});
  cap(A,kt);badge(A,lt)};
// 5b night charging
TPL.night=(t,lt,kt,A)=>{X.fillStyle='#1e1b4b';X.fillRect(0,0,W,H);for(let i=0;i<40;i++){S();X.globalAlpha=.5+.5*sin(t*2+i);circ(R(i)*W,R(i+50)*500,3+R(i+9)*3,'#fff',0);RS()}
  circ(1650,170,90,'#fef3c7',6,L);circ(1690,140,80,'#1e1b4b',0);box(200,640,1000,300,40,'#6366f1',8,L);box(220,600,300,90,40,WH,6,L);
  ell(760,640,330,90,'#a5b4fc',7,0,L);circ(380,600,80,'#fde68a',6,L);zz(450,470,t);
  box(1300,700,360,240,10,'#a16207',8,L);phone(1480,640,.9,{scr:'#22c55e',rot:-.1});ln([[1480,740],[1500,900],[1700,960]],8,'#e5e7eb');
  if(kt>0)at(0,1480,420,pp(kt,0),()=>{pill('١٠٠٪ طول الليل',0,0,1,RD,WH,50)});cap(A,kt);badge(A,lt)};
// 6 kabsa
TPL.kabsa=(t,lt,kt,A)=>{bgSoft('sand',t);floor('rgba(120,60,20,.25)',800);const cx=W/2,cy=720;
  at(0,cx,cy,pp(lt,0,.5),()=>{ell(0,60,560,140,'#cbd5e1',10,0,L);ell(0,40,520,120,'#e2e8f0',0);
    pth('M-430 40 Q-300 -220 0 -250 Q300 -220 430 40Z','#f59e0b',8,L);for(let i=0;i<60;i++){const a=R(i)*PI,r=R(i+4)*380;circ(-cos(a)*r,-sin(a)*r*.55+20,6,'#fcd34d',0)}
    pth('M-150 -230 Q-60 -330 60 -280 Q140 -240 110 -170 Q0 -150 -150 -230Z','#b45309',8,L);pth('M150 -200 Q240 -280 300 -200 Q260 -140 150 -200Z','#b45309',8,L);
    for(let i=0;i<5;i++){const k=(t*.6+i/5)%1;S();X.globalAlpha=(1-k)*.7;T('〰',-200+i*100,-330-k*200,60,WH);RS()}});
  cap(A,kt);badge(A,lt)};
// 6b sleepy guy + energy curve
TPL.sleepy=(t,lt,kt,A)=>{bgSoft('purple',t);floor('rgba(0,0,0,.2)',880);box(150,640,900,280,60,'#b91c1c',8,L);
  const droop=.5+.5*sin(t*1.5);kid(600,930,2.1,{thobe:1,face:droop>.6?'sleepy':'blink'});zz(760,420,t);
  if(A.curve){at(0,1430,520,pp(lt,.2),()=>{box(-380,-260,760,520,30,WH,8,L);ln([[-320,200],[320,200]],6,L);ln([[-320,200],[-320,-220]],6,L);
    X.beginPath();for(let i=0;i<=60;i++){const x=-320+i/60*640;const y=-60*sin(i/60*PI*1.1)+120*Math.exp(-Math.pow((i/60-.55)*5,2))-60;(i?X.lineTo:X.moveTo).call(X,x,y)}X.lineWidth=10;X.strokeStyle=RD;X.stroke();
    const dx=-320+.55*640;circ(dx,60,18,Y,5,L);T('بعد الظهر',dx,140,40,L);T('نشاطك',-200,-180,40,L)})}
  cap(A,kt);badge(A,lt)};
// 7 mirror
TPL.mirror=(t,lt,kt,A)=>{X.fillStyle='#93c5fd';X.fillRect(0,0,W,H);floor('#475569',650);for(let i=0;i<8;i++){const x=((i*300-t*500)%2400+2400)%2400-200;box(x,860,160,24,4,WH,0)}
  at(0,W/2,470,pp(lt,0,.5),()=>{box(-460,-300,920,600,120,'#1f2937',12,L);X.save();X.beginPath();rr(-420,-260,840,520,100);X.clip();
    X.fillStyle='#bfdbfe';X.fillRect(-420,-260,840,520);X.fillStyle='#64748b';X.fillRect(-420,60,840,200);const s=A.zoom?lerp(.5,1.1,eo(kt)):.5;car(60+sin(t)*20,110,s,'#ef4444');X.restore();
    if(A.zoom&&kt>0)at(0,0,-330,pp(kt,0),()=>{pill('أقرب مما تبدو!',0,0,1,RD,WH,56)})});cap(A,kt);badge(A,lt)};
// 8 sun sneeze
TPL.sneeze=(t,lt,kt,A)=>{X.fillStyle='#fde68a';X.fillRect(0,0,W,H);sunGlow2(t);floor('#eab308',880);box(80,300,500,600,10,'#f5d0a9',8,L);box(220,560,200,340,10,'#7c2d12',7,L);
  const s=kt>0;kid(900,930,2.2,{thobe:1,face:s?'shock':'smile'});
  if(s){burst(1250,420,220,pp(kt,0,.3),WH);at(0,1250,430,pp(kt,0,.3),()=>T('أتشو!',0,20,110,RD,10,L));for(let i=0;i<10;i++){const q=cl(kt*1.5);circ(1100+q*500*R(i),430+(R(i+5)-.5)*300*q,8,'#bae6fd',3,L)}}
  for(let i=0;i<6;i++){const a=PI*.9+i*.12;S();X.globalAlpha=.4;ln([[1700,120],[1700+cos(a)*900,120+sin(a)*900]],30,'#fff7c2');RS()}
  cap(A,kt);badge(A,lt)};
// 9 yawn
TPL.yawn=(t,lt,kt,A)=>{bgSoft('green',t);floor('rgba(0,0,0,.18)',880);box(100,640,1720,260,50,'#7c3aed',8,L);
  const y1=sin(t*1.2)>.2,y2=kt>0&&sin((t-.8)*1.2)>.2;kid(650,930,2.1,{thobe:1,face:y1?'o':'smile'});kid(1270,930,2.1,{c:'#0ea5e9',face:y2?'o':'smile'});
  if(A.dog)dog(1600,900,1.2,t);cap(A,kt);badge(A,lt)};
function dog(x,y,s,t){S();X.translate(x,y);X.scale(s,s);ell(0,-80,150,90,'#d6a36a',7,0,L);circ(130,-170,80,'#d6a36a',7,L);ell(90,-250,30,60,'#92400e',6,-.4,L);circ(150,-190,10,L,0);const o=.5+.5*sin(t*1.2);ell(190,-140,24,10+30*o,'#7f1d1d',5,0,L);ln([[-100,-20],[-100,30]],22,'#d6a36a');ln([[80,-20],[80,30]],22,'#d6a36a');pth('M-150 -100 Q-230 -160 -200 -220',null,14,'#d6a36a');RS()}
// 10 jeans pocket + watch
TPL.jeans=(t,lt,kt,A)=>{bgSoft('blue',t);const k=pp(lt,0,.5);at(0,W/2,560,k,()=>{pth('M-380 -380 L380 -380 L420 420 L60 420 L0 0 L-60 420 L-420 420Z','#1e40af',10,L);
  ln([[-380,-300],[380,-300]],8,'#f59e0b');pth('M-340 -300 Q-200 -80 -60 -300',null,8,'#f59e0b');pth('M340 -300 Q200 -80 60 -300',null,8,'#f59e0b');
  const z=A.watch?1+.4*eo(kt):1;at(0,-170,-230,z,()=>{box(-60,-40,120,90,10,'#1d4ed8',6,'#f59e0b');
    if(A.watch&&kt>0){const sw=sin(t*3)*.4;S();X.rotate(sw);ln([[0,-30],[0,-160]],6,'#facc15');RS();circ(sin(sw)*-170,-cos(sw)*170+10,60,'#fde68a',8,L);clock(sin(sw)*-170,-cos(sw)*170+10,46,t)}
    if(A.key&&kt>0){S();X.translate(10,-40);X.rotate(-.5);circ(0,-50,26,'#fbbf24',6,L);ln([[0,-24],[0,40]],10,'#fbbf24');RS()}})});
  cap(A,kt);badge(A,lt)};
// 11 pill split
TPL.pill=(t,lt,kt,A)=>{bgSoft('teal',t);const sp=A.split?eo(kt/.8)*120:0;
  at(0,W/2,520,pp(lt,0,.5),()=>{for(const sd of [-1,1]){S();X.translate(sd*sp,0);X.beginPath();X.ellipse(0,0,330,200,0,sd<0?PI/2:-PI/2,sd<0?PI*1.5:PI/2);X.closePath();X.fillStyle='#f8fafc';X.fill();X.lineWidth=10;X.strokeStyle=L;X.stroke();RS()}
    if(!A.split)ln([[0,-200],[0,200]],12,'#94a3b8');});
  if(A.caps){at(0,W/2+560,560,pp(kt,0),()=>{S();X.rotate(.5);box(-200,-80,200,160,80,RD,8,L);box(0,-80,200,160,80,Y,8,L);RS();T('✗',0,-180,110,RD,8,L)})}
  cap(A,kt);badge(A,lt)};
// 12 wrinkly fingers + tire
TPL.fingers=(t,lt,kt,A)=>{bgSoft('blue',t);for(let i=0;i<6;i++){const k=(t*.3+i/6)%1;S();X.globalAlpha=.25;pth(`M0 ${200+i*150} Q480 ${160+i*150+40*sin(t+i)} 960 ${200+i*150} T1920 ${200+i*150}`,null,10,'#fff');RS()}
  const w=A.wr?cl(kt/1.5):0;at(0,W/2,640,pp(lt,0,.5),()=>{for(let i=0;i<4;i++){const x=-330+i*220,h=i==0||i==3?360:440;box(x-80,-h,160,h+200,80,'#f5c9a6',8,L);
    for(let j=0;j<5;j++){S();X.globalAlpha=w;pth(`M${x-50} ${-h+50+j*22} q25 -12 50 0 q25 12 50 0`,null,5,'#b45309');RS()}}box(-460,120,920,300,90,'#f5c9a6',8,L)});
  if(A.tire)at(0,1580,300,pp(kt,.3),()=>{circ(0,0,180,'#1f2937',10,L);circ(0,0,80,'#94a3b8',8,L);for(let i=0;i<16;i++){const a=i/16*TAU+t;ln([[cos(a)*140,sin(a)*140],[cos(a)*175,sin(a)*175]],12,'#4b5563')}});
  cap(A,kt);badge(A,lt)};
// intro objects wall
TPL.objects=(t,lt,kt,A)=>{rays('sand',t);const items=[[()=>{box(-60,-110,120,220,22,'#1f2937',6,L);box(-50,-94,100,170,10,GR,0)},380,300],[()=>{box(-160,-60,320,120,24,WH,7,L)},960,230],[()=>{box(-150,-30,300,60,24,'#2563eb',7,L)},1540,320],[()=>{box(-80,-140,160,280,30,RD,7,L)},520,760],[()=>{circ(0,0,110,'#1b2236',8,L);T('E',-60,20,40,RD);T('F',60,20,40,GR)},1420,780]];
  items.forEach((it,i)=>at(0,it[1],it[2]+sin(t*2+i)*14,pp(lt,i*.15),it[0],sin(t+i)*.1));kid(960,1000,1.8,{thobe:1,face:'smile'});
  for(let i=0;i<4;i++)at(0,700+i*170,560+sin(t*3+i)*20,pp(lt,.8+i*.1),()=>T('؟',0,0,90,RD,8,L));cap(A,kt)};
