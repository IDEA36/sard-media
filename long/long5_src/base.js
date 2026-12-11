// ===== base helpers =====
const W=1920,H=1080,L='#14161a',PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max;
let C,X;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const eio=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const eob=t=>{t=cl(t);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const eo=t=>1-Math.pow(1-cl(t),3);
const D2R=PI/180;
function R(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function S(){X.save()} function RS(){X.restore()}
function stk(lw,col){X.lineWidth=lw;X.strokeStyle=col||L;X.lineJoin='round';X.lineCap='round';X.stroke()}
function pth(d,fill,lw=6,stroke){const p=new Path2D(d);if(fill){X.fillStyle=fill;X.fill(p)}if(lw){X.lineWidth=lw;X.strokeStyle=stroke||L;X.lineJoin='round';X.lineCap='round';X.stroke(p)}}
function circ(x,y,r,fill,lw=6,stroke){X.beginPath();X.arc(x,y,max(r,0.1),0,TAU);if(fill){X.fillStyle=fill;X.fill()}if(lw)stk(lw,stroke)}
function ell(x,y,rx,ry,fill,lw=6,rot=0,stroke){X.beginPath();X.ellipse(x,y,max(rx,.1),max(ry,.1),rot,0,TAU);if(fill){X.fillStyle=fill;X.fill()}if(lw)stk(lw,stroke)}
function rr(x,y,w,h,r){r=min(r,w/2,h/2);X.beginPath();X.moveTo(x+r,y);X.arcTo(x+w,y,x+w,y+h,r);X.arcTo(x+w,y+h,x,y+h,r);X.arcTo(x,y+h,x,y,r);X.arcTo(x,y,x+w,y,r);X.closePath()}
function box(x,y,w,h,r,fill,lw=6,stroke){rr(x,y,w,h,r);if(fill){X.fillStyle=fill;X.fill()}if(lw)stk(lw,stroke)}
function ln(pts,lw=6,col){X.beginPath();X.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)X.lineTo(pts[i][0],pts[i][1]);stk(lw,col)}
function lg(x0,y0,x1,y1,st){const g=X.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>g.addColorStop(o,c));return g}
function rg(x,y,r,st,fx,fy){const g=X.createRadialGradient(fx??x,fy??y,0,x,y,r);st.forEach(([o,c])=>g.addColorStop(o,c));return g}
function T(str,x,y,size,fill='#fff',lw=0,stroke=L,align='center',font='AX'){X.font=`${size}px ${font}`;X.textAlign=align;X.textBaseline='middle';X.direction='rtl';if(lw){X.lineWidth=lw;X.strokeStyle=stroke;X.lineJoin='round';X.strokeText(str,x,y)}X.fillStyle=fill;X.fillText(str,x,y)}
function TW(str,size,font='AX'){X.font=`${size}px ${font}`;return X.measureText(str).width}
// text that fits a width
function TF(str,x,y,size,maxw,fill,lw,stroke,align,font){let s=size;while(TW(str,s,font||'AX')>maxw&&s>16)s-=2;T(str,x,y,s,fill,lw,stroke,align,font)}
function star(x,y,r,fill,lw=4,n=5){X.beginPath();for(let i=0;i<n*2;i++){const a=-PI/2+i*PI/n,rr2=i%2?r*.45:r;X.lineTo(x+cos(a)*rr2,y+sin(a)*rr2)}X.closePath();X.fillStyle=fill;X.fill();if(lw)stk(lw)}
function sparkle(x,y,r,col='#fff'){pth(`M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z`,col,3)}
function pop(tb,delay=0,dur=.35){return eob((tb-delay)/dur)}
function fade(tb,delay=0,dur=.3){return eo((tb-delay)/dur)}
function at(sc,x,y,s,fn,rot=0,alpha=1){if(s<=0.001||alpha<=0.001)return;S();X.globalAlpha*=alpha;X.translate(x,y);if(rot)X.rotate(rot);X.scale(s,s);fn();RS()}

// ===== سرّود (approved drawing, ported 1:1 from brand/sarood_character.html; origin = feet centre, cx=1150,y=868) =====
const HW=()=>lg(-25,-75,25,16,[[0,'#fff'],[.7,'#e9edf1'],[1,'#b7c0c9']]);
function sHand(x,y,a,s,curl=0,count=-1){ // count -1 = open palm (original), 0..5 = counting
  S();X.translate(x,y);X.rotate(a*D2R);X.scale(s,s);const hw=HW();
  const F=[[-13,34,-8],[-3,40,-2],[8,38,4],[18,31,10]];
  F.forEach(([fx,len,ang],i)=>{let l=len*(1-curl*.45);if(count>=0&&i>=count)l=len*.22;S();X.translate(fx,-30);X.rotate(ang*D2R);box(-5.5,-l,11,l+8,5.5,hw,3);RS()});
  pth('M-20 -34 Q-24 -6 -14 6 Q2 14 16 6 Q26 -6 24 -34 Q2 -40 -20 -34Z',hw,3);
  const thumbOut=count<0||count>=5;
  S();X.translate(-19,-12);X.rotate((thumbOut?-48:-8)*D2R);box(-5.5,thumbOut?-30:-16,11.5,thumbOut?34:20,5.75,hw,3);RS();
  box(-15,4,30,12,4,'#253660',3);RS()}
function sLimb(pts,w){X.beginPath();X.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)X.lineTo(pts[i][0],pts[i][1]);
  const xs=pts.map(p=>p[0]);const g=lg(min(...xs)-20,0,max(...xs)+20,0,[[0,'#253660'],[.45,'#34497e'],[1,'#1b2848']]);
  stk(w+8,L);X.lineWidth=w;X.strokeStyle=g;X.stroke()}
function sMouth(m,open=1){
  if(m==='talk'){S();X.translate(0,50);X.scale(1,.55+.6*open);X.translate(0,-50);
    pth('M-26 50 Q0 53 26 50 Q22 82 0 84 Q-22 82 -26 50Z','#3a0d12',5);pth('M-14 74 Q0 68 14 74 Q8 82 0 82 Q-8 82 -14 74Z','#e2556a',0);pth('M-22 53 L22 53 L19 60 L-19 60Z','#fff',0);RS();return}
  if(m==='laugh'){pth('M-34 46 Q0 49 34 46 Q30 94 0 96 Q-30 94 -34 46Z','#3a0d12',5);pth('M-18 82 Q0 74 18 82 Q10 94 0 94 Q-10 94 -18 82Z','#e2556a',0);pth('M-30 50 L30 50 L27 59 L-27 59Z','#fff',0);return}
  if(m==='o'){ell(0,64,14,17,'#3a0d12',5);return}
  pth('M-30 52 Q0 78 30 52',null,6)}
function sHead(m,open,blink,lx,ly,brow){
  circ(0,0,95,rg(-26.6,-41.8,152,[[0,'#fff'],[.22,'#eef2f6'],[.58,'#b3bdc7'],[.84,'#6d7985'],[1,'#3e4851']]),5);
  S();X.translate(-36,-40);X.rotate(-30*D2R);ell(0,0,30,14,'rgba(255,255,255,.9)',0);RS();
  pth('M-95 -6 Q-110 -44 -94 -72 Q-104 -96 -74 -104 Q-66 -128 -33 -121 Q-15 -142 15 -126 Q40 -142 62 -121 Q92 -124 94 -95 Q117 -81 101 -52 Q110 -30 97 -14 Q88 -40 70 -51 Q73 -33 58 -29 Q57 -55 37 -64 Q33 -45 15 -42 Q16 -64 -4 -69 Q-9 -47 -29 -45 Q-26 -66 -45 -67 Q-51 -45 -69 -40 Q-67 -57 -79 -58 Q-86 -33 -95 -6Z','#221c18',4);
  pth('M-58 -88 Q-44 -102 -22 -98 M8 -110 Q30 -117 51 -102',null,5,'#56493f');
  if(blink){pth('M-52 4 Q-31 14 -10 4 M10 4 Q31 14 52 4',null,5)}
  else{ell(-31,2,23,29,'#fff',4);ell(31,2,23,29,'#fff',4);circ(-27+lx,8+ly,11,L,0);circ(35+lx,8+ly,11,L,0);circ(-23+lx,4+ly,4,'#fff',0);circ(39+lx,4+ly,4,'#fff',0)}
  const b=brow||0;pth(`M-50 ${-36-b} Q-32 ${-44-b} -14 ${-38-b}`,null,6);pth(`M14 ${-38-b} Q32 ${-44-b} 50 ${-36-b}`,null,6);
  sMouth(m,open)}
// arm: shoulder [x,y], a1 = upper arm angle (deg, canvas), a2 = forearm angle
function armPts(sx,sy,a1,a2){const e=[sx+120*cos(a1*D2R),sy+120*sin(a1*D2R)];const w=[e[0]+105*cos(a2*D2R),e[1]+105*sin(a2*D2R)];return [[sx,sy],e,w]}
function sarood(x,y,s,st){ // st: {m,open,blink,lx,ly,brow,back:[a1,a2,count,curl],front:[a1,a2,count,curl],tilt,bob}
  S();X.translate(x,y+(st.bob||0));X.scale(s,s);
  ell(0,0,150,18,'rgba(0,0,0,.22)',0);
  X.rotate((st.tilt||0)*D2R*.5);
  const pt=(a,b)=>lg(a,0,b,0,[[0,'#1c1e24'],[.5,'#2e323c'],[1,'#16181d']]);
  pth('M-78 -283 L-6 -283 L-14 -23 L-66 -23Z',pt(-78,-6),5);pth('M6 -283 L78 -283 L66 -23 L14 -23Z',pt(6,78),5);
  pth('M-82 -6 Q-84 -30 -56 -32 L-14 -32 Q-8 -18 -10 -2 Z','#fff',5);pth('M10 -2 Q8 -18 14 -32 L56 -32 Q84 -30 82 -6 Z','#fff',5);
  X.rotate((st.tilt||0)*D2R*.5);
  const B=st.back,F=st.front;
  const bp=armPts(-112,-518,B[0],B[1]);sLimb(bp,42);sHand(bp[2][0]+10*cos(B[1]*D2R),bp[2][1]+10*sin(B[1]*D2R),B[1]+90,.95,B[3]??.4,B[2]??-1);
  pth('M-20 -583 L20 -583 L22 -533 L-22 -533Z',rg(-6,-569,40,[[0,'#fff'],[.22,'#eef2f6'],[.58,'#b3bdc7'],[.84,'#6d7985'],[1,'#3e4851']]),4);
  pth('M-110 -523 Q-60 -548 0 -546 Q60 -548 110 -523 L92 -268 L-92 -268Z','#1d1f26',5);
  pth('M-26 -544 Q0 -524 26 -544',null,4);
  const jk=(a,b)=>lg(a,0,b,0,[[0,'#253660'],[.45,'#34497e'],[1,'#1b2848']]);
  pth('M-118 -520 Q-80 -542 -30 -544 L-38 -398 L-60 -258 L-100 -258 Q-104 -398 -118 -520Z',jk(-118,-30),5);
  pth('M118 -520 Q80 -542 30 -544 L38 -398 L60 -258 L100 -258 Q104 -398 118 -520Z',jk(30,118),5);
  pth('M-30 -544 L-58 -468 L-38 -398 M30 -544 L58 -468 L38 -398',null,4);
  pth('M52 -448 L92 -448',null,3);
  S();X.translate(72,-470);pth('M-3 0 L-3 -14 Q0 -20 3 -14 L3 0',null,3);ell(0,-30,10,15,'#2c3346',3);box(-3,-16,6,6,0,'#2c3346',2);RS();
  S();X.translate(72,-448);ell(0,-40,10,15,'#2c3346',3);ell(-3,-46,3,5,'rgba(255,255,255,.5)',0);pth('M0 -25 L0 -18',null,3);ell(0,-4,10,14,'#2c3346',3);ell(-3,-9,3,5,'rgba(255,255,255,.5)',0);pth('M-22 0 L22 0',null,4);RS();
  const fp=armPts(112,-518,F[0],F[1]);sLimb(fp,42);sHand(fp[2][0]+10*cos(F[1]*D2R),fp[2][1]+10*sin(F[1]*D2R),F[1]+90,1,F[3]??0,F[2]??-1);
  S();X.translate(0,-673);X.rotate((st.htilt||0)*D2R);sHead(st.m||'smile',st.open??1,st.blink,st.lx||0,st.ly||0,st.brow||0);RS();
  RS()}
// named poses (a1,a2,count,curl) for back (viewer-left) and front (viewer-right) arms
const POSE={
  rest:{back:[102,91,-1,.4],front:[78,89,-1,.4]},
  orig:{back:[102,91,-1,.4],front:[60,-59,-1,0]},
  point:{back:[172,178,1,0],front:[78,89,-1,.4]},
  pointUp:{back:[150,-120,1,0],front:[78,89,-1,.4]},
  explain:{back:[115,190,-1,0],front:[65,-10,-1,0]},
  open2:{back:[130,-150,-1,0],front:[50,-30,-1,0]},
  shrug:{back:[125,200,-1,0],front:[55,-20,-1,0]},
  think:{back:[102,91,-1,.4],front:[130,-75,-1,.6]},
  wave:{back:[102,91,-1,.4],front:[35,-75,-1,0]},
  count:{back:[102,91,-1,.4],front:[-25,-80,1,0]},
  count2:{back:[205,-100,5,0],front:[-25,-80,1,0]},
  cheer:{back:[200,-110,-1,0],front:[-20,-70,-1,0]},
};
function blendPose(A,B,k){const f=(a,b)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),k<.5?a[2]:b[2],lerp(a[3]??0,b[3]??0,k)];return {back:f(A.back,B.back),front:f(A.front,B.front)}}

// ===== simple Bendia-style kid =====
// o: {c:shirt, p:pants, thobe, face, al:[a1,a2], ar:[a1,a2], walk, look, skin, hair}
function kid(x,y,s,o={}){S();X.translate(x,y);X.scale(s,s);const c=o.c||'#3b82f6',pc=o.p||'#334155';
  const wk=o.walk||0;const lA=sin(wk)*22,rA=-sin(wk)*22;
  ell(0,4,60,10,'rgba(0,0,0,.15)',0);
  if(o.thobe){
    ln([[-12,-60],[-12-sin(lA*D2R)*40,-4]],16,L);ln([[12,-60],[12-sin(rA*D2R)*40,-4]],16,L);
    ell(-14-sin(lA*D2R)*40,-2,15,8,'#fff',4);ell(14-sin(rA*D2R)*40,-2,15,8,'#fff',4);
    pth('M-34 -196 Q0 -206 34 -196 L44 -30 Q0 -20 -44 -30Z','#fafafa',6);ln([[0,-196],[0,-150]],3);
  } else {
    const leg=(hx,a)=>{const fx=hx-sin(a*D2R)*95,fy=-4;ln([[hx,-100],[fx,fy]],22,L);ln([[hx,-100],[fx,fy]],14,pc);ell(fx+(hx<0?-6:6),fy+2,16,9,'#fff',4)};
    leg(-14,lA);leg(14,rA);
    box(-36,-200,72,108,24,c,6);
  }
  const arm=(sx,a)=>{const e=[sx+52*cos(a[0]*D2R),-188+52*sin(a[0]*D2R)];const w=[e[0]+48*cos(a[1]*D2R),e[1]+48*sin(a[1]*D2R)];ln([[sx,-188],e,w],20,L);ln([[sx,-188],e,w],12,o.thobe?'#fafafa':c);circ(w[0],w[1],11,o.skin||'#fff',4)};
  arm(-30,o.al||[110,95]);arm(30,o.ar||[70,85]);
  // head
  const hx=0,hy=-252;circ(hx,hy,48,o.skin||'#fff',6);
  if(o.thobe){pth(`M-52 ${hy-6} Q-56 ${hy-60} 0 ${hy-62} Q56 ${hy-60} 52 ${hy-6} L58 ${hy+30} Q44 ${hy+6} 40 ${hy-20} Q0 ${hy-34} -40 ${hy-20} Q-44 ${hy+6} -58 ${hy+30}Z`,'#fff',5);
    pth(`M-46 ${hy-22} Q0 ${hy-40} 46 ${hy-22}`,null,7,'#111');pth(`M-44 ${hy-16} Q0 ${hy-32} 44 ${hy-16}`,null,3,'#c33')}
  else if(o.hair!=='none'){pth(`M-46 ${hy-14} Q-50 ${hy-58} 0 ${hy-56} Q46 ${hy-58} 48 ${hy-12} Q34 ${hy-36} 0 ${hy-34} Q-30 ${hy-36} -46 ${hy-14}Z`,o.hair||'#2a211b',5)}
  face(hx,hy,o.face||'smile',o.look||0);
  RS()}
function face(x,y,f,lk=0){S();X.translate(x,y);
  if(f==='blink'||f==='laugh'){pth('M-24 -2 Q-16 -9 -8 -2 M8 -2 Q16 -9 24 -2',null,5)}
  else if(f==='shock'){circ(-15,-4,9,'#fff',4);circ(15,-4,9,'#fff',4);circ(-15+lk,-4,4,L,0);circ(15+lk,-4,4,L,0)}
  else if(f==='sleepy'){pth('M-24 -2 L-8 -2 M8 -2 L24 -2',null,5)}
  else {circ(-15+lk,-4,5.5,L,0);circ(15+lk,-4,5.5,L,0)}
  const br={confused:'M-26 -22 L-8 -17 M8 -14 L26 -24',sad:'M-26 -16 L-8 -22 M8 -22 L26 -16',shock:'M-26 -24 Q-15 -30 -6 -24 M6 -24 Q15 -30 26 -24',angry:'M-26 -22 L-8 -15 M8 -15 L26 -22',think:'M-26 -18 L-8 -18 M8 -24 L26 -18'}[f];
  if(br)pth(br,null,5);
  const mo={smile:'M-14 14 Q0 26 14 14',happy:'M-18 12 Q0 32 18 12 Z',sad:'M-14 24 Q0 12 14 24',confused:'M-14 20 Q-6 14 0 20 Q6 26 14 18',think:'M-10 20 L12 16',angry:'M-14 22 L14 22',sleepy:'M-8 20 L8 20'}[f];
  if(f==='shock'||f==='o')ell(0,22,9,12,'#3a0d12',4);
  else if(f==='laugh'||f==='happy')pth('M-20 10 Q0 38 20 10 Z','#3a0d12',4);
  else if(mo)pth(mo,null,5);
  RS()}
// ===== props =====
function brain(x,y,s,f='smile',col='#ff8fb1',t=0){S();X.translate(x,y);X.scale(s,s);
  pth('M-110 10 Q-130 -40 -95 -70 Q-90 -110 -45 -110 Q-20 -135 15 -115 Q55 -130 80 -100 Q125 -95 120 -50 Q140 -10 110 25 Q110 65 65 70 Q35 95 0 75 Q-40 95 -70 70 Q-115 65 -110 10Z',col,7);
  pth('M-70 -60 Q-40 -50 -50 -20 M-10 -95 Q0 -60 30 -70 M60 -60 Q90 -40 70 -10 M-80 20 Q-50 10 -40 40 M20 30 Q40 10 70 30',null,5,'#c2477a');
  face(0,-5,f);RS()}
function phone(x,y,s,o={}){S();X.translate(x,y);X.rotate(o.rot||0);X.scale(s,s);
  if(o.buzz){for(let i=0;i<2;i++){const k=24+i*18;pth(`M${-70-k} -40 Q${-82-k} 0 ${-70-k} 40 M${70+k} -40 Q${82+k} 0 ${70+k} 40`,null,6,o.bc||L)}}
  box(-60,-110,120,220,22,'#1f2937',6);box(-50,-94,100,170,10,o.scr||'#7dd3fc',0);circ(0,92,8,'#475569',0);
  if(o.icon==='msg'){box(-36,-40,72,50,10,'#fff',4);pth('M-20 10 L-26 26 L-6 10',null,4)}
  if(o.icon==='zero'){T('٠',0,-20,70,'#fff',8);T('إشعارات',0,40,22,'#fff',4)}
  RS()}
function bubble(x,y,w,h,txt,size=40,fill='#fff',tail='bl',tcol=L){box(x-w/2,y-h/2,w,h,28,fill,6);
  const tx=tail==='bl'?x-w/4:tail==='br'?x+w/4:x;X.beginPath();X.moveTo(tx-16,y+h/2-3);X.lineTo(tx+(tail==='br'?24:-24),y+h/2+36);X.lineTo(tx+16,y+h/2-3);X.closePath();X.fillStyle=fill;X.fill();stk(6);
  X.fillStyle=fill;X.fillRect(tx-13,y+h/2-8,26,8);if(txt)TF(txt,x,y+2,size,w-40,tcol)}
function thought(x,y,w,h,fill='#fff'){circ(x-w*.42,y+h*.72,10,fill,5);circ(x-w*.32,y+h*.58,16,fill,5);ell(x,y,w/2,h/2,fill,6)}
function note(x,y,s,col='#7c3aed'){S();X.translate(x,y);X.scale(s,s);ln([[12,-50],[12,0]],7);ln([[12,-50],[40,-40]],10);ell(0,2,16,12,col,5,-.4);RS()}
function clock(x,y,r,sec,minA=-1.2,hrA=.6,rim='#e11d48'){circ(x,y,r,'#fff',10);circ(x,y,r-6,null,6,rim);
  for(let i=0;i<12;i++){const a=i*PI/6;ln([[x+cos(a)*(r-26),y+sin(a)*(r-26)],[x+cos(a)*(r-14),y+sin(a)*(r-14)]],i%3?4:8)}
  ln([[x,y],[x+cos(hrA)*r*.45,y+sin(hrA)*r*.45]],12);ln([[x,y],[x+cos(minA)*r*.68,y+sin(minA)*r*.68]],8);
  ln([[x-cos(sec)*r*.15,y-sin(sec)*r*.15],[x+cos(sec)*r*.8,y+sin(sec)*r*.8]],4,'#e11d48');circ(x,y,9,'#e11d48',0)}
function car(x,y,s,col='#3b82f6',o={}){S();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);
  pth('M-150 -20 L-140 -60 Q-130 -75 -110 -78 L-70 -120 Q-60 -128 -40 -128 L50 -128 Q70 -128 82 -115 L115 -78 Q150 -74 158 -50 L160 -20 Q160 -8 148 -8 L-140 -8 Q-152 -8 -150 -20Z',col,6);
  pth('M-58 -112 L-28 -112 L-28 -80 L-90 -80Z M-12 -112 L44 -112 Q56 -112 64 -102 L86 -80 L-12 -80Z','#bfe8ff',5);
  circ(-90,-8,30,'#222',6);circ(-90,-8,12,'#ddd',4);circ(95,-8,30,'#222',6);circ(95,-8,12,'#ddd',4);box(140,-62,18,14,4,'#fde047',4);RS()}
function carFront(x,y,s,col='#22c55e'){S();X.translate(x,y);X.scale(s,s);
  pth('M-150 40 L-150 -20 Q-140 -60 -110 -70 L-90 -130 Q-80 -150 -50 -150 L50 -150 Q80 -150 90 -130 L110 -70 Q140 -60 150 -20 L150 40Z',col,7);
  pth('M-80 -125 L80 -125 L95 -75 L-95 -75Z','#bfe8ff',6);
  circ(-100,-25,26,'#fff7c2',6);circ(100,-25,26,'#fff7c2',6);circ(-96,-25,10,L,0);circ(104,-25,10,L,0);
  pth('M-55 10 Q0 45 55 10',null,9);box(-160,40,320,22,10,'#9ca3af',6);RS()}
function outlet(x,y,s,o=0){S();X.translate(x,y);X.scale(s,s);box(-110,-130,220,260,30,'#f8fafc',7);box(-70,-90,140,180,24,'#e2e8f0',5);
  ell(-30,-30,12,22,L,0);ell(30,-30,12,22,L,0);ell(0,40,18+o*6,20+o*10,L,0);RS()}
function cloud(x,y,s,col='#fff',faceOn=true){S();X.translate(x,y);X.scale(s,s);
  pth('M-120 40 Q-170 40 -160 -5 Q-150 -45 -105 -35 Q-100 -95 -40 -90 Q-10 -130 40 -100 Q100 -110 105 -50 Q160 -50 155 0 Q155 40 110 40Z',col,6);
  if(faceOn){circ(-35,-30,9,L,0);circ(35,-30,9,L,0);pth('M-30 5 Q0 25 30 5',null,6)}RS()}
function door(x,y,s,open=0,col='#b45309'){S();X.translate(x,y);X.scale(s,s);
  box(-90,-330,180,330,6,'#3f2a1c',7);
  S();X.translate(-80,-320);X.scale(1-open*.75,1);box(0,0,160,310,4,col,6);box(18,24,124,110,6,null,4);box(18,160,124,120,6,null,4);circ(138,170,9,'#fcd34d',4);RS();
  RS()}
function sofa(x,y,s,col='#f97316'){S();X.translate(x,y);X.scale(s,s);box(-170,-130,340,90,30,col,6);box(-190,-80,380,80,24,col,6);box(-210,-110,50,110,22,col,6);box(160,-110,50,110,22,col,6);ln([[-170,0],[-170,20]],10);ln([[170,0],[170,20]],10);RS()}
function lamp(x,y,s){S();X.translate(x,y);X.scale(s,s);ln([[0,0],[0,-200]],8);pth('M-50 -200 L50 -200 L30 -270 L-30 -270Z','#fde047',6);ell(0,0,40,10,'#555',5);RS()}
function win(x,y,w,h,sky='#bae6fd'){box(x,y,w,h,10,sky,7);ln([[x+w/2,y],[x+w/2,y+h]],6);ln([[x,y+h/2],[x+w,y+h/2]],6)}
function desk(x,y,s,col='#d97706'){S();X.translate(x,y);X.scale(s,s);box(-100,-90,200,24,6,col,5);ln([[-80,-66],[-80,0]],8);ln([[80,-66],[80,0]],8);RS()}
function board(x,y,w,h,txt){box(x,y,w,h,12,'#14532d',8);if(txt)TF(txt,x+w/2,y+h/2,48,w-40,'#fff')}
function people(x,y,n,hi,s=1,hc='#f43f5e',lc='#cbd5e1',per=10,gap=70){for(let i=0;i<n;i++){const col=i<hi?hc:lc;const px=x+(i%per)*gap*s,py=y+Math.floor(i/per)*130*s;circ(px,py-62*s,17*s,col,4);box(px-20*s,py-42*s,40*s,46*s,14*s,col,4)}}
function bar(x,y,w,h,k,col,lab){box(x,y-h,w,h,10,'#fff',5);box(x,y-h*k,w,h*k,10,col,5);if(lab)T(lab,x+w/2,y+44,42,L)}
function fileCab(x,y,s,openK=0,col='#94a3b8'){S();X.translate(x,y);X.scale(s,s);box(-90,-260,180,260,12,col,6);for(let i=0;i<3;i++){const dy=-245+i*82;const ox=i===1?openK*60:0;box(-78+ox*0,dy+ox*0,156,70,8,'#cbd5e1',5);box(-25,dy+26,50,14,6,'#64748b',3)}RS()}
function bulb(x,y,s,on=1){S();X.translate(x,y);X.scale(s,s);if(on>0){S();X.globalAlpha=on*.5;circ(0,-10,110,'rgba(253,224,71,.5)',0);RS();for(let i=0;i<8;i++){const a=i*PI/4;ln([[cos(a)*80,-10+sin(a)*80],[cos(a)*(98+8*on),-10+sin(a)*(98+8*on)]],8,'#f59e0b')}}
  pth('M-40 20 Q-62 -10 -55 -40 Q-45 -80 0 -82 Q45 -80 55 -40 Q62 -10 40 20 L35 45 L-35 45Z',on>0?'#fde047':'#e5e7eb',6);box(-30,45,60,30,8,'#94a3b8',5);RS()}
function check(x,y,s,col='#16a34a'){circ(x,y,40*s,col,6);pth(`M${x-18*s} ${y} L${x-4*s} ${y+15*s} L${x+20*s} ${y-14*s}`,null,9*s,'#fff')}
function cross(x,y,s,col='#dc2626'){circ(x,y,40*s,col,6);ln([[x-15*s,y-15*s],[x+15*s,y+15*s]],9*s,'#fff');ln([[x+15*s,y-15*s],[x-15*s,y+15*s]],9*s,'#fff')}
function qmark(x,y,s,col='#f59e0b'){T('؟',x,y,120*s,col,10*s)}
function heart(x,y,s,col='#ef4444'){pth(`M${x} ${y+30*s} Q${x-70*s} ${y-20*s} ${x-35*s} ${y-50*s} Q${x-10*s} ${y-65*s} ${x} ${y-35*s} Q${x+10*s} ${y-65*s} ${x+35*s} ${y-50*s} Q${x+70*s} ${y-20*s} ${x} ${y+30*s}Z`,col,5)}
function pin(x,y,s,col='#3b82f6'){pth(`M${x} ${y+50*s} Q${x-45*s} ${y-5*s} ${x-40*s} ${y-30*s} Q${x-35*s} ${y-70*s} ${x} ${y-72*s} Q${x+35*s} ${y-70*s} ${x+40*s} ${y-30*s} Q${x+45*s} ${y-5*s} ${x} ${y+50*s}Z`,col,5);circ(x,y-30*s,14*s,'#fff',4)}
function magnifier(x,y,s,rot=0){S();X.translate(x,y);X.rotate(rot);X.scale(s,s);ln([[40,40],[100,100]],22);ln([[40,40],[100,100]],12,'#a16207');circ(0,0,60,'rgba(186,230,253,.55)',9);RS()}
function eye(x,y,s,lk=0,col='#38bdf8'){S();X.translate(x,y);X.scale(s,s);pth('M-120 0 Q0 -90 120 0 Q0 90 -120 0Z','#fff',7);circ(lk,0,42,col,6);circ(lk,0,20,L,0);circ(lk-10,-12,8,'#fff',0);RS()}
function speaker(x,y,s){pth(`M${x-30*s} ${y-20*s} L${x-10*s} ${y-20*s} L${x+20*s} ${y-45*s} L${x+20*s} ${y+45*s} L${x-10*s} ${y+20*s} L${x-30*s} ${y+20*s}Z`,'#64748b',5);pth(`M${x+40*s} ${y-25*s} Q${x+60*s} ${y} ${x+40*s} ${y+25*s} M${x+55*s} ${y-45*s} Q${x+90*s} ${y} ${x+55*s} ${y+45*s}`,null,6)}
function building(x,y,s,col='#e7d5b5'){S();X.translate(x,y);X.scale(s,s);pth('M-200 -240 L0 -330 L200 -240Z','#b91c1c',6);box(-200,-240,400,240,4,col,6);for(let i=0;i<5;i++){box(-170+i*75,-215,36,190,6,'#fff',5)}box(-220,-10,440,20,4,'#9ca3af',5);RS()}
function gum(x,y,s){S();X.translate(x,y);X.scale(s,s);box(-80,-40,160,80,14,'#22c55e',6);box(-80,-40,50,80,14,'#16a34a',0);ln([[-30,-40],[-30,40]],6);T('علك',25,2,40,'#fff',6);RS()}
function spoon(x,y,s,rot=0){S();X.translate(x,y);X.rotate(rot);X.scale(s,s);box(-14,-10,28,200,14,'#cbd5e1',6);ell(0,-70,52,72,'#e2e8f0',7);ell(-14,-90,12,24,'rgba(255,255,255,.9)',0);RS()}
function neuron(x,y,s,f='smile',col='#a78bfa'){S();X.translate(x,y);X.scale(s,s);for(let i=0;i<6;i++){const a=i*PI/3+.3;ln([[cos(a)*40,sin(a)*40],[cos(a)*95,sin(a)*95]],10,col);ln([[cos(a)*95,sin(a)*95],[cos(a+.4)*120,sin(a+.4)*120]],7,col)}circ(0,0,52,col,6);face(0,4,f);RS()}
function monkey(x,y,s,f='shock'){S();X.translate(x,y);X.scale(s,s);circ(-80,-10,34,'#a16207',6);circ(80,-10,34,'#a16207',6);circ(-80,-10,18,'#fcd9b6',0);circ(80,-10,18,'#fcd9b6',0);circ(0,0,90,'#a16207',7);pth('M-60 -10 Q-60 -55 -20 -45 Q0 -35 20 -45 Q60 -55 60 -10 Q70 50 0 70 Q-70 50 -60 -10Z','#fcd9b6',5);face(0,0,f);RS()}
function stairs(x,y,s,n=6,col='#c084fc'){S();X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,0);for(let i=0;i<n;i++){X.lineTo(i*70,-i*55-55);X.lineTo(i*70+70,-i*55-55)}X.lineTo(n*70,0);X.closePath();X.fillStyle=col;X.fill();stk(6);RS()}
function waiter(x,y,s,f='smile'){kid(x,y,s,{c:'#111827',p:'#111827',face:f,al:[150,-60],ar:[60,20],hair:'#111'});S();X.translate(x,y);X.scale(s,s);pth('M-20 -195 L0 -180 L20 -195 L0 -170Z','#dc2626',3);RS()}
function slip(x,y,s,paid,glow=0){S();X.translate(x,y);X.scale(s,s);if(glow>0){S();X.globalAlpha=glow*.6;circ(0,0,90,'rgba(253,224,71,.6)',0);RS()}box(-45,-60,90,120,6,'#fff',5);for(let i=0;i<4;i++)ln([[-28,-36+i*20],[28,-36+i*20]],4,'#94a3b8');if(paid){S();X.rotate(-.3);box(-48,-18,96,36,6,'rgba(22,163,74,.15)',4,'#16a34a');T('مدفوع',0,0,24,'#16a34a');RS()}RS()}
function tv(x,y,w,h,inner){box(x,y,w,h,22,'#1f2937',8);box(x+18,y+18,w-36,h-36,10,'#38bdf8',0);if(inner){S();X.beginPath();X.rect(x+18,y+18,w-36,h-36);X.clip();inner();RS()}ln([[x+w/2-50,y+h+40],[x+w/2,y+h]],8);ln([[x+w/2+50,y+h+40],[x+w/2,y+h]],8)}
function likeBtn(x,y,s,on){S();X.translate(x,y);X.scale(s,s);box(-110,-70,220,140,70,on?'#2563eb':'#fff',7);pth('M-40 40 L-40 -10 L-15 -10 L10 -55 Q30 -55 25 -25 L20 -10 L55 -10 Q70 -10 66 8 L56 40 Q52 48 40 48 L-15 48 Z',on?'#fff':'#2563eb',6);box(-70,-10,24,58,6,on?'#fff':'#2563eb',6);RS()}
function subBtn(x,y,s,on){S();X.translate(x,y);X.scale(s,s);box(-230,-70,460,140,70,on?'#64748b':'#ef4444',7);T(on?'تم الاشتراك ✓':'اشترك',0,4,64,'#fff');RS()}
function tap(x,y,s,k){S();X.translate(x,y);X.scale(s,s);if(k>0){S();X.globalAlpha=1-k;circ(0,0,40+90*k,null,8,'#fff');RS()}pth('M-10 10 L-10 -60 Q-10 -75 4 -75 Q18 -75 18 -60 L18 -10 L50 -4 Q70 0 66 24 L58 70 L0 70 L-30 30 Q-38 18 -26 12Z','#fff',6);RS()}
