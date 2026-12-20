// long13 football templates (flat motion graphics + pseudo-3D pitch)
let STB;
const KITS={BEL:{shirt:'#d0142c',trim:'#111',shorts:'#111',num:'#fff'},NED:{shirt:'#f57c1f',trim:'#fff',shorts:'#fff',num:'#111'},MAR:{shirt:'#c1272d',trim:'#0a6b3a',shorts:'#0a6b3a',num:'#fff'},SWE:{shirt:'#ffd200',trim:'#0a4ea3',shorts:'#0a4ea3',num:'#0a4ea3'}};
const GKO={shirt:'#7c3aed',trim:'#222',shorts:'#222',num:'#fff'};
const NM={KSA:'السعودية',BEL:'بلجيكا',NED:'هولندا',MAR:'المغرب',SWE:'السويد',USA:'أمريكا'};
// ---------- flags ----------
function flagW(code,x,y,s,t){S();X.translate(x,y);X.scale(s,s);const w=300,h=200;
  const wave=(u,v)=>sin(t*4+u*5)*8*u;
  X.beginPath();for(let k=0;k<=20;k++){const u=k/20;X.lineTo(-w/2+u*w,-h/2+wave(u))}for(let k=20;k>=0;k--){const u=k/20;X.lineTo(-w/2+u*w,h/2+wave(u))}X.closePath();X.save();X.clip();
  const band=(c,i,n,vert)=>{X.fillStyle=c;if(vert)X.fillRect(-w/2+i*w/n,-h/2-20,w/n+1,h+40);else X.fillRect(-w/2,-h/2-20+i*(h+40)/n,w,(h+40)/n+1)};
  if(code==='KSA'){X.fillStyle='#127a3e';X.fillRect(-w/2,-h/2-20,w,h+40);X.strokeStyle='#fff';X.lineWidth=7;X.lineCap='round';X.beginPath();for(let i=0;i<=10;i++){X.lineTo(-90+i*18,-28+sin(i*1.7)*10)}X.stroke();X.lineWidth=6;X.beginPath();X.moveTo(-85,40);X.lineTo(80,40);X.stroke();X.beginPath();X.moveTo(-85,40);X.lineTo(-70,30);X.stroke()}
  else if(code==='NED'){['#ae1c28','#fff','#21468b'].forEach((c,i)=>band(c,i,3))}
  else if(code==='BEL'){['#111','#fdda24','#ef3340'].forEach((c,i)=>band(c,i,3,1))}
  else if(code==='MAR'){X.fillStyle='#c1272d';X.fillRect(-w/2,-h/2-20,w,h+40);X.strokeStyle='#006233';X.lineWidth=9;X.beginPath();for(let i=0;i<=5;i++){const a=-PI/2+i*4*PI/5;X.lineTo(cos(a)*50,sin(a)*50)}X.stroke()}
  else if(code==='SWE'){X.fillStyle='#006aa7';X.fillRect(-w/2,-h/2-20,w,h+40);X.fillStyle='#fecc00';X.fillRect(-60,-h/2-20,40,h+40);X.fillRect(-w/2,-20,w,40)}
  else if(code==='ARG'){['#74acdf','#fff','#74acdf'].forEach((c,i)=>band(c,i,3));circ(0,0,24,'#f6b40e',4)}
  else if(code==='USA'){for(let i=0;i<13;i++)band(i%2?'#fff':'#b22234',i,13);X.fillStyle='#3c3b6e';X.fillRect(-w/2,-h/2-20,w*.42,(h+40)*.54);for(let i=0;i<12;i++)circ(-w/2+18+(i%4)*30,-h/2+8+Math.floor(i/4)*30,5,'#fff',0)}
  X.restore();X.beginPath();for(let k=0;k<=20;k++){const u=k/20;X.lineTo(-w/2+u*w,-h/2+wave(u))}for(let k=20;k>=0;k--){const u=k/20;X.lineTo(-w/2+u*w,h/2+wave(u))}X.closePath();X.lineWidth=7;X.strokeStyle='#14161a';X.stroke();RS()}
// ---------- confetti / flashes ----------
function confetti(t,k=1){S();const cols=['#127a3e','#fff','#FFD23F','#2FA35A'];for(let i=0;i<120;i++){const x=(RN(i)*W+sin(t*2+i)*40),y=((RN(i+9)*H*1.2+t*(160+RN(i+3)*200))%(H*1.2))-80;X.globalAlpha=k;X.fillStyle=cols[i%4];X.save();X.translate(x,y);X.rotate(t*3+i);X.fillRect(-9,-5,18,10);X.restore()}RS()}
// ---------- scoreboard ----------
TPL.score=(t,lt,kt,A)=>{stripes(A.p||'ksa',t);const k=pp(lt,0,.4);
  at(0,W/2,H/2-30,k,()=>{X.shadowColor='rgba(0,0,0,.4)';X.shadowOffsetY=16;box(-780,-230,1560,460,40,'#14161a',0);X.shadowColor='transparent';box(-780,-230,1560,460,40,null,8,'#FFD23F');
    flagW(A.a,480,-40,.75,t);flagW(A.b,-480,-40,.75,t);T(NM[A.a],480,130,64,'#fff');T(NM[A.b],-480,130,64,'#fff');
    const sa=kt>=(A.ta||0)?A.sa:(A.sa0??A.sa),sb=kt>=(A.tb||0)?A.sb:(A.sb0??A.sb);
    at(0,150,-10,pp(kt,A.ta||0,.35)*.25+.75,()=>T(String(sa),0,0,250,'#FFD23F',14,'#000'));at(0,-150,-10,pp(kt,A.tb||0,.35)*.25+.75,()=>T(String(sb),0,0,250,'#FFD23F',14,'#000'));T('–',0,-10,140,'#fff');
    if(A.min)pill(A.min,0,-230,1,'#FFD23F','#14161a',46)});
  if(A.w)pill(A.w,W/2,H-95,pp(kt,.4,.35));if(A.conf&&kt>0)confetti(t,cl(kt/.3))};
// ---------- group table ----------
TPL.group=(t,lt,kt,A)=>{stripes(A.p||'navy',t);big(A.title||'المجموعة',W/2,120,90,'#FFD23F',pp(lt,0,.35));
  (A.rows||['KSA','NED','BEL','MAR']).forEach((c,i)=>{const k=pp(lt,.25+i*.18,.35);const y=290+i*175;at(0,W/2,y,k,()=>{const hl=A.hl===i&&kt>0;box(-640,-70,1280,140,30,hl?'#FFD23F':'#fff',6,'#14161a');flagW(c,430,0,.42,t);T(NM[c],80,6,74,'#14161a');if(A.pts)T(AR(A.pts[i])+' نقاط',-430,6,60,'#14161a');if(A.tag&&A.tag[i])pill(A.tag[i],-430,0,1,'#E2513C','#fff',40)})})};
// ---------- flight ----------
TPL.flight=(t,lt,kt,A)=>{X.fillStyle='#2A7FD4';X.fillRect(0,0,W,H);S();X.globalAlpha=.12;for(let i=0;i<9;i++){X.strokeStyle='#fff';X.lineWidth=3;X.beginPath();X.ellipse(W/2,H/2,900,120+i*60,0,0,TAU);X.stroke()}RS();
  const L1=[W-330,H/2+120],L2=[330,H/2+60];ell(L1[0],L1[1]+30,260,150,'#F2D19A',7);ell(L2[0],L2[1]+40,280,190,'#7BCB6B',7);
  pill('السعودية',L1[0],L1[1]+230,1,'#fff');pill('أمريكا',L2[0],L2[1]+270,1,'#fff');flagW('KSA',L1[0],L1[1]-10,.35,t);flagW('USA',L2[0],L2[1]-10,.35,t);
  const u=eio(cl(lt/max(2,A.dur*.85)));const P=v=>{if(A.rev)v=1-v;return [lerp(L1[0],L2[0],v),lerp(L1[1],L2[1],v)-sin(v*PI)*420]};
  S();X.setLineDash([18,16]);X.strokeStyle='#fff';X.lineWidth=7;X.beginPath();for(let v=0;v<=u;v+=.02){const q=P(v);v?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])}X.stroke();RS();
  const q=P(u),q2=P(min(1,u+.01));if(A.rev){}const ang=Math.atan2(q2[1]-q[1],q2[0]-q[0]);at(0,q[0],q[1],1.2,()=>{X.rotate(ang);pth('M60 0 L-50 -14 L-60 -50 L-75 -50 L-70 -12 L-90 -10 L-100 -30 L-110 -30 L-105 0 L-110 30 L-100 30 L-90 10 L-70 12 L-75 50 L-60 50 L-50 14 Z','#fff',5)});
  if(A.w)pill(A.w,W/2,100,pp(kt,0,.35))};
// ---------- stadium crowd ----------
TPL.stadium=(t,lt,kt,A)=>{const z=1.05+lt*.012;photo('stadium',[.5,.45,z,.5,.45,z]);flashes(t);if(A.conf)confetti(t,1);
  S();X.fillStyle='rgba(10,20,30,.25)';X.fillRect(0,0,W,H);RS();
  // jumping fans silhouettes foreground
  if(A.fans){for(let i=0;i<22;i++){const x=40+i*88,j=abs(sin(t*6+i*1.3))*(A.fans>1?40:10);const y=H-40-j;S();X.fillStyle=i%3?'#0d3b22':'#127a3e';circ(x,y-150,30,X.fillStyle,0);box(x-38,y-120,76,140,24,X.fillStyle,0);X.strokeStyle=X.fillStyle;X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(x-30,y-100);X.lineTo(x-55,y-170-j*.5);X.moveTo(x+30,y-100);X.lineTo(x+55,y-170-j*.5);X.stroke();RS()}}
  if(A.w)pill(A.w,W/2,A.top?110:H-110-(A.fans?190:0),pp(kt,0,.35))};
// ---------- TV at home ----------
TPL.tv=(t,lt,kt,A)=>{X.fillStyle='#F5EBDD';X.fillRect(0,0,W,H);X.fillStyle='#E9DCC8';X.fillRect(0,H*.72,W,H*.28);
  box(W/2-420,130,840,480,26,'#14161a',0);S();rr(W/2-395,155,790,430,14);X.clip();X.fillStyle='#2f8f3a';X.fillRect(W/2-395,155,790,430);for(let i=0;i<8;i++){X.fillStyle=i%2?'#34a043':'#2f8f3a';X.fillRect(W/2-395+i*99,155,99,430)}X.strokeStyle='#fff';X.lineWidth=5;X.strokeRect(W/2-360,190,720,360);X.beginPath();X.moveTo(W/2,190);X.lineTo(W/2,550);X.stroke();
  const bx=W/2-300+((t*120)%600);circ(bx,380+sin(t*3)*60,12,'#fff',3);if(A.goal&&kt>0){X.fillStyle=`rgba(255,255,255,${.5*abs(sin(t*8))})`;X.fillRect(W/2-395,155,790,430);T('جوووول!',W/2,370,120,'#FFD23F',10)}RS();tvGlow(t);
  sofa(W/2,H-20,1.9,'#E2513C');
  const jump=A.goal&&kt>0;for(let i=0;i<5;i++){const x=W/2-480+i*240,j=jump?abs(sin(t*7+i))*60:0,y=H-140-j,s=i==2||i==3?.8:1;S();X.translate(x,y);X.scale(s,s);const c=['#24315E','#7C4DDB','#2FA35A','#F59E0B','#1C5FA8'][i];circ(0,-170,46,'#d9a77c',6);box(-62,-122,124,170,40,c,6);X.strokeStyle='#14161a';X.lineWidth=22;X.lineCap='round';const up=jump?-150:-40;X.beginPath();X.moveTo(-55,-100);X.lineTo(-90,up);X.moveTo(55,-100);X.lineTo(90,up);X.stroke();RS()}
  if(A.w)pill(A.w,W/2,70,pp(kt,0,.35))};
// ---------- quote ----------
TPL.quote=(t,lt,kt,A)=>{stripes(A.p||'belg',t);at(0,W/2,H/2-40,pp(lt,0,.4),()=>{X.shadowColor='rgba(0,0,0,.4)';X.shadowOffsetY=16;box(-760,-230,1520,460,40,'#fff',0);X.shadowColor='transparent';box(-760,-230,1520,460,40,null,8,'#14161a');T('”',640,-150,260,'#E2513C');TF(A.w,0,-20,96,1320,'#14161a');if(A.by)T(A.by,0,150,54,'#7a7a7a')},-.015);if(A.flag)flagW(A.flag,W/2-640,H/2-300,.4,t)};
// ---------- trophy ----------
function cup(x,y,s,t){S();X.translate(x,y);X.scale(s,s);const g=lg(-120,0,120,0,[[0,'#b8860b'],[.45,'#ffe27a'],[.6,'#fff4c2'],[1,'#c79a1c']]);
  pth('M-120 -260 Q-130 -60 0 -20 Q130 -60 120 -260 Z',g,8);pth('M-120 -230 Q-210 -220 -190 -140 Q-170 -90 -110 -100',null,14,'#c79a1c');pth('M120 -230 Q210 -220 190 -140 Q170 -90 110 -100',null,14,'#c79a1c');
  box(-28,-30,56,110,10,g,7);box(-110,80,220,60,14,g,7);box(-140,140,280,50,14,'#7a4b12',7);sparkle(-60,-200,18+sin(t*5)*6);sparkle(70,-120,12+cos(t*4)*5);RS()}
TPL.trophy=(t,lt,kt,A)=>{rays(A.p||'navy',t);cup(W/2+(A.dx||0),H/2+120,1.5*pp(lt,0,.5),t);if(A.w)pill(A.w,W/2,H-90,pp(kt,0,.35));if(A.top)big(A.top,W/2,130,100,'#FFD23F',pp(kt,.2,.35))};
// ---------- ranking ----------
TPL.rank=(t,lt,kt,A)=>{stripes('purple',t);big(A.title||'أجمل أهداف القرن',W/2,110,84,'#fff',pp(lt,0,.35));
  for(let i=0;i<6;i++){const n=i+1,y=230+i*135,hl=n===6;const k=pp(lt,.2+i*.15,.3);at(0,W/2,y,k*(hl&&kt>0?1+.05*sin(t*6):1),()=>{box(-600,-55,1200,110,26,hl?'#FFD23F':'rgba(255,255,255,.92)',6,'#14161a');circ(520,0,44,hl?'#E2513C':'#14161a',0);T(AR(n),520,6,60,'#fff');T(hl?'هدف العويران… السعودية!':'هدف عالمي مشهور',40,6,hl?62:50,hl?'#14161a':'#666')})}};
// ---------- luxury car gift ----------
TPL.car=(t,lt,kt,A)=>{rays('gold',t);const k=pp(lt,0,.5);at(0,W/2,H/2+120,k*1.0,()=>{X.shadowColor='rgba(0,0,0,.35)';X.shadowOffsetY=20;
  pth('M-520 40 L-480 -60 Q-430 -110 -300 -120 L-180 -230 Q-140 -260 -60 -260 L220 -260 Q280 -260 320 -200 L380 -120 L470 -110 Q530 -100 530 -40 L530 40 Z','#14161a',8);X.shadowColor='transparent';
  pth('M-150 -130 L-100 -220 L60 -220 L60 -130 Z','#9CD0FF',6);pth('M90 -130 L90 -220 L210 -220 Q250 -220 280 -170 L310 -130 Z','#9CD0FF',6);
  circ(-300,40,90,'#333',10);circ(-300,40,40,'#ccc',6);circ(330,40,90,'#333',10);circ(330,40,40,'#ccc',6);ln([[-560,0],[560,0]],0);
  // ribbon
  box(-30,-262,60,302,0,'#E2513C',0);ell(-60,-290,70,36,'#E2513C',6,-.4);ell(60,-290,70,36,'#E2513C',6,.4);circ(0,-285,26,'#E2513C',6)});
  shine(t);if(A.w)pill(A.w,W/2,110,pp(kt,0,.35))};
// ---------- award ----------
TPL.award=(t,lt,kt,A)=>{rays('teal',t);at(0,W/2,H/2-40,pp(lt,0,.5),()=>{star(0,-20,230,'#FFD23F',10);circ(0,-20,120,'#E0A526',8);T(A.n||'١',0,-10,150,'#14161a')});if(A.w)pill(A.w,W/2,H-120,pp(kt,0,.35));if(A.top)big(A.top,W/2,110,90,'#fff',pp(kt,.2,.35))};
// ---------- timeline of world cups ----------
TPL.years=(t,lt,kt,A)=>{stripes('ksa',t);const Y=A.ys||['١٩٩٤','١٩٩٨','٢٠٠٢','٢٠٠٦','٢٠١٨','٢٠٢٢','٢٠٣٤'];const n=Y.length;const x0=W-180,dx=(W-360)/(n-1);
  ln([[x0,H/2],[x0-dx*(n-1)*eo(cl(lt/2)),H/2]],12,'#fff');Y.forEach((y,i)=>{const k=pp(lt,.2+i*.25,.3);const hl=A.hl!=null&&i===A.hl&&kt>0;at(0,x0-i*dx,H/2,k*(hl?1.25:1),()=>{circ(0,0,36,hl?'#FFD23F':'#fff',7);T(y,0,i%2?-95:95,58,'#fff',7,'#14161a')})});
  if(A.w)pill(A.w,W/2,110,pp(kt,0,.35))};
// ---------- the pitch (Saudi attacks right goal x=105) ----------
function KB(line=40){return ksaBase(line)}
function OB(){return argBase().map(p=>p.slice())}
TPL.play=(t,lt,kt,A)=>{const opp=KITS[A.opp||'BEL'];const dur=max(1.5,A.dur);const u=cl(lt/dur);const U=lerp(A.u0??0,A.u1??1,u);let ks=KB(40),ag=OB().map((p,i)=>[p[0],p[1],p[2],i==0?GKO:opp]),b=[52.5,34,0],extra=[],rings=[];
  switch(A.ev){
  case 'kick':{setCam(52,34,.95);ks=KB(30);b=[52.5+sin(t)*1,34,0];break}
  case 'solo':{const p=lerp(34,99,eio(cl(U/.9)));const zz=34+sin(U*16)*4.5;setCam(min(p+7,92),zz-6,lerp(1.75,1.5,cl((U-.85)/.15)));const hero=[null,p,zz,KSA];ks=[hero,...KB(30).slice(1,6).map(q=>[q[0],q[1]-4,q[2]])];
     ag=[[3,46,38],[4,55,30],[6,66,41],[5,78,31],[2,88,38]].map((q,i)=>{const pass=p>q[1]+1.5;return [q[0],q[1]+(pass?-2:0)+(!pass&&p>q[1]-8?(p-q[1]+8)*.12:0),q[2]+(pass?(i%2?3.5:-3.5):(zz-q[2])*.25*cl((p-q[1]+10)/10)),opp,pass?.35:1,pass&&i>=2?'kneel':'']});ag.push([1,lerp(103,100,cl((U-.7)/.2)),lerp(34,35.5,cl((U-.8)/.15)),GKO,0,U>.9?'jump':'']);
     const sh=cl((U-.9)/.08);b=sh>0?[lerp(p+1,105,sh),lerp(zz,32,sh),sh*.6]:[p+1,zz+.4,0];rings.push([p,zz,'#ffe14a']);if(sh>=1)netFlash(lt,(.98-(A.u0??0))/((A.u1??1)-(A.u0??0))*dur);break}
  case 'header':{setCam(lerp(84,94,u),34,1.45);ks=KB(60);ag=OB().map((p,i)=>i==0?p:[p[0],lerp(p[1],98,.6),lerp(p[2],34,.3),opp]);const cr=[92,62];const tg=[99,35];const k=cl(u/.55);b=k<1?bez([cr[0],cr[1],0],[96,48,6],[tg[0],tg[1],2.3],k):[lerp(99,105,cl((u-.55)/.15)),lerp(35,33,cl((u-.55)/.15)),lerp(2.3,1.8,cl((u-.55)/.15))];
     ks.push([9,98.5,35.5,KSA,0,u>.4&&u<.65?'jump':(u>.7?'arms':'')]);ks.push([7,cr[0]-1,cr[1]+1,KSA,.3]);ag[0]=[1,104,lerp(34,37,cl((u-.5)/.2)),GKO,0,u>.55?'jump':''];if(u>.7)netFlash(lt,dur*.7);break}
  case 'pen':{setCam(lerp(86,92,u),34,1.7);ks=[[9,lerp(88,93.5,cl(u/.45)),lerp(36,34.4,cl(u/.45)),KSA,u<.45?.5:0]];ag=[[1,104.5,34+(u>.45?-sin(cl((u-.45)/.3)*PI/2)*2.6:0),GKO,0,u>.45?'jump':'']];const k=eo(cl((u-.45)/.2));b=u>.45?[lerp(94,105,k),lerp(34,36.5,k),k*.8]:[94,34,0];if(u>.65)netFlash(lt,dur*.65);break}
  case 'long':{setCam(lerp(70,90,u),34,lerp(1.1,1.4,u));ks=KB(55);ag=OB().map((p,i)=>[p[0],p[1]+(i?4:0),p[2],i==0?GKO:opp]);const k=eo(cl((u-.25)/.4));b=u<.25?[lerp(70,76,u/.25),40,0]:bez([77,40,0],[92,37,5],[105,31.5,2.1],k);if(u>.25)trail([[77,40,0],...[.25,.5,.75,1].filter(v=>v<=k).map(v=>bez([77,40,0],[92,37,5],[105,31.5,2.1],v))]);ag[0]=[1,104,lerp(34,32,cl((u-.4)/.25)),GKO,0,u>.5?'jump':''];ks.push([8,lerp(68,76,cl(u/.25)),40,KSA,u<.25?1:0,u>.75?'arms':'']);if(u>.65)netFlash(lt,dur*.65);break}
  case 'save':{setCam(10,34,1.6);ks=[[1,1.5,lerp(34,A.side>0?37.5:30.5,cl((u-.3)/.15)),GKK,0,u>.3?'jump':''],[5,8,28],[4,8,41]];ag=[[9,lerp(22,17,u),35,opp],[10,24,42,opp]];const sh=cl((u-.15)/.2);const tg=A.side>0?[1.5,38,1]:[1.5,30,1.5];b=sh<1?[lerp(16,tg[0],sh),lerp(35,tg[1],sh),sh*tg[2]]:[lerp(1.5,10,cl((u-.35)/.3)),lerp(tg[1],A.side>0?55:12,cl((u-.35)/.3)),lerp(1,0,cl((u-.35)/.3))];rings.push([1.5,34,'#ffe14a']);break}
  case 'defend':{setCam(lerp(30,22,u),34,1.1);ks=jig(KB(14),t);ag=OB().map((p,i)=>i==0?[p[0],p[1],p[2],GKO]:[p[0],p[1]-48,p[2],opp]);const pts=[[40,20],[33,30],[27,15],[21,40],[16,30]];const s=min(3.999,u*4);const i=Math.floor(s);const q=mv(pts[i],pts[i+1],eio(s-i));b=[q[0],q[1],0];break}
  case 'whistle':{setCam(48,34,1.0);ks=KB(18).map((p,i)=>[p[0],p[1],p[2],p[3],0,i%2?'arms':'jump']);ag=OB().map((p,i)=>i==0?[p[0],p[1],p[2],GKO,0,'']:[p[0],p[1]-40,p[2],opp,0,'kneel']);extra.push([44,40,REF,null,0,'arms']);b=[30,30,0];break}
  }
  pitch(t);drawTeams(t,ks,ag,extra);rings.forEach(r=>ring(r[0],r[1],r[2],t));ball(b[0],b[1],b[2],t);
  // scorebug
  if(A.sb){const [m,sa,sbb]=A.sb;const n1='السعودية',n2=NM[A.opp||'BEL'];const w1=TW(n1,44),w2=TW(n2,44);const g=28,sw=130,mw=130;const tot=g+w2+g+sw+g+w1+g+mw;S();X.translate(50,44);box(0,0,tot,90,18,'rgba(8,16,26,.88)',0);let x=g;T(n2,x+w2/2,48,44,'#fff');x+=w2+g;box(x,14,sw,62,12,'#fff',0);T(sbb+' - '+sa,x+sw/2,48,46,'#14161a');x+=sw+g;T(n1,x+w1/2,48,44,'#fff');x+=w1+g;box(x,0,mw,90,18,'#FFD23F',0);T(AR(m)+"'",x+mw/2,48,50,'#14161a');RS()}
  if(A.w)pill(A.w,A.x||W/2,A.y||H-100,pp(kt,0,.35));if(A.slow){S();X.globalAlpha=.85;pill('تصوير بطيء',W-230,170,1,'#E2513C','#fff',40);RS()}};
TPL.reason=(t,lt,kt,A)=>{rays(A.p||'ksa',t);const k=pp(kt,0,.45);at(0,W/2,H/2,k,()=>{X.shadowColor='rgba(0,0,0,.35)';X.shadowOffsetY=16;box(-600,-200,1200,400,48,'#fff',0);X.shadowColor='transparent';box(-600,-200,1200,400,48,null,8,'#14161a');
  circ(420,0,150,'#FFD23F',8,'#14161a');T(AR(A.n),420,14,200,'#14161a');T(A.lab||'السبب',-130,-70,80,'#127a3e');TF(A.w,-130,60,96,760,'#14161a')},-.02)};
NM.ARG='الأرجنتين';
TPL.vsf=(t,lt,kt,A)=>{X.fillStyle=PAL.ksa[0];X.fillRect(W/2,0,W/2,H);X.fillStyle=A.b==='BEL'?'#C8102E':A.b==='MAR'?'#c1272d':'#2A7FD4';X.fillRect(0,0,W/2,H);
  flagW(A.a,W*.75,H/2-60,1.3*pp(lt,0,.4),t);flagW(A.b,W*.25,H/2-60,1.3*pp(lt,.2,.4),t);T(NM[A.a],W*.75,H/2+210,80,'#fff',9,'#14161a');T(NM[A.b],W*.25,H/2+210,80,'#fff',9,'#14161a');
  at(0,W/2,H/2-60,pp(kt,0,.35),()=>{circ(0,0,100,'#fff',8,'#14161a');T('ضد',0,8,76,'#E2513C')})};
TPL.flagbig=(t,lt,kt,A)=>{stripes(A.p||'navy',t);flagW(A.c,W/2,H/2-60,2.2*pp(lt,0,.45),t);if(A.w)pill(A.w,W/2,H-120,pp(kt,0,.35))};
