// ===== main renderer =====
let TL,SEGS,FPS=24;
const PX=40,PY=150,CX=1585,CY=1062,CS=.98;
function init(tl){TL=tl;SEGS=tl.segs;FPS=tl.fps;C=document.getElementById('c');C.width=W;C.height=H;X=C.getContext('2d')}
function segAt(t){for(const s of SEGS)if(t>=s.s&&t<s.e)return s;if(t<SEGS[0].s)return SEGS[0];for(let i=SEGS.length-1;i>=0;i--)if(t>=SEGS[i].s)return SEGS[i];return SEGS[SEGS.length-1]}
function ampAt(t){const i=Math.floor(t*FPS);return TL.amp[i]||0}
function laughing(t){return TL.laughs.some(([a,b])=>t>=a&&t<b)}
function beatOf(s,t){let b=0;const B=s.beats||[s.s];for(let i=0;i<B.length;i++)if(t>=B[i]-0.05)b=i;const st=B[b],en=b+1<B.length?B[b+1]:s.e;return {b,tb:t-st,bp:cl((t-st)/max(.1,en-st)),dur:en-st}}
// --- character control ---
const GEST=['point','explain','open2','orig','think','shrug','point','explain'];
function poseInfo(t,s,bi){let pose='rest',since=s.s;const B=s.beats||[s.s];const bs=B[bi.b]??s.s;
  if(s.kind==='item'){
    if(bi.b===0&&bi.tb<1.8&&s.n<=10){pose=s.n<=5?'count':'count2';since=bs}
    else if(s.id==='satiation'&&bi.b===1&&bi.tb<4.6){pose='count';since=bs}
    else if(s.id==='tot'&&bi.b===1&&bi.tb<3){pose='think';since=bs}
    else{pose=GEST[(bi.b+s.n)%GEST.length];since=bs+((bi.b===0&&s.n<=10)?1.8:(s.id==='satiation'&&bi.b===1)?4.6:(s.id==='tot'&&bi.b===1)?3:0)}
  } else if(s.kind==='card'){pose=s.n<=5?'count':s.n<=10?'count2':'cheer';since=s.s}
  else if(s.kind==='intro'){pose=['point','open2','explain','cheer','think'][min(bi.b,4)];since=bs}
  else if(s.kind==='cta'){pose=bi.b===0?'cheer':'pointUp';since=bs}
  else if(s.kind==='end'){pose=['cheer','point','think','orig','open2','wave'][min(bi.b,5)];since=bs}
  else {pose='wave';since=s.s}
  return {pose,since}}
function charState(t,s,bi){
  const a=ampAt(t),a2=ampAt(t-.08);let m='smile',open=1;
  if(laughing(t)&&a>.08)m='laugh';else if(a>.1){m='talk';open=cl((a+a2)/1.4)}
  const blink=((t+.37)%3.7)<.13||((t+1.9)%9.1)<.12;
  const pi=poseInfo(t,s,bi);const pose=pi.pose;const prv=poseInfo(pi.since-0.02,segAt(pi.since-0.02),beatOf(segAt(pi.since-0.02),pi.since-0.02)).pose;
  const k=eio(cl((t-pi.since)/.45));
  let P=blendPose(POSE[prv]||POSE.rest,POSE[pose],k);
  P={back:[...P.back],front:[...P.front]};
  // fingers count
  let n=-1;
  if(pose==='count'||pose==='count2'){n=s.n||1;if(s.id==='satiation'&&bi.b===1)n=min(5,1+Math.floor(bi.tb/.82));
    if(pose==='count2'){P.back[2]=5;P.front[2]=n>10?5:max(0,n-5)}else P.front[2]=min(5,n);
    if(k<.6&&prv!==pose){P.front[2]=-1;P.back[2]=pose==='count2'?-1:P.back[2]}}
  // idle micro motion
  const w=sin(t*2.1)*(3+10*a);P.front[1]+=w;P.back[1]-=sin(t*1.7)*(3+8*a);
  if(pose==='wave'){P.front[1]+=sin(t*9)*18}
  const tilt=sin(t*1.3)*1.2,bob=sin(t*2.6)*3-a*4;
  return {m,open,blink,lx:(pose==='point'?-6:sin(t*.7)*3),ly:0,brow:a>.6?6:0,back:P.back,front:P.front,tilt,bob,htilt:sin(t*.9)*3+(pose==='think'?8:0)}}
function drawChar(t,s,bi,x=CX,y=CY,sc=CS){sarood(x,y,sc,charState(t,s,bi))}
// --- backgrounds & UI ---
function bgCol(c,t){X.fillStyle=c;X.fillRect(0,0,W,H);S();X.globalAlpha=.18;for(let i=0;i<28;i++){const x=(R(i)*W+t*20*(R(i+3)+.3))%(W+100)-50,y=R(i+50)*H;circ(x,y,10+R(i+9)*26,'#fff',0)}RS();
  S();X.globalAlpha=.35;X.fillStyle=rg(CX,620,700,[[0,'rgba(255,255,255,.9)'],[1,'rgba(255,255,255,0)']]);X.fillRect(0,0,W,H);RS()}
function topBar(n,title,k=1){S();X.globalAlpha=k;const w=min(1140,TW(title,54)+250);const x=PX+580-w/2;box(x,24,w,104,30,'#fff',7);
  circ(x+w-56,76,40,'#ef4444',6);T(AR(n),x+w-56,80,50,'#fff');TF(title,x+(w-110)/2,80,54,w-160,L);RS()}
function kwPill(txt,tb,col){if(!txt)return;const k=pop(tb,.15,.4);if(k<=0)return;const w=min(1150,TW(txt,62)+110);at(0,PX+580,970,k,()=>{box(-w/2,-62,w,124,62,col||'#fde047',7);TF(txt,0,4,62,w-70,L)})}
function panel(fn,bi,col){S();const k=eo(bi.tb/.28);box(PX,PY,1160,730,34,'#fff',0);X.beginPath();rr(PX,PY,1160,730,34);X.clip();X.translate(PX,PY);
  const z=1+.035*bi.bp;X.translate(580,365);X.scale(z*(0.96+.04*k),z*(0.96+.04*k));X.translate(-580,-365);X.globalAlpha=.4+.6*k;fn();RS();box(PX,PY,1160,730,34,null,8)}
// --- segments ---
function drawItem(t,s){const bi=beatOf(s,t);bgCol(COL[s.id],t);topBar(s.n,s.title);panel(()=>ITEM[s.id](bi.b,bi.tb,bi.bp,t-s.s),bi);
  const kw=KW[s.id][bi.b];kwPill(kw,bi.tb);drawChar(t,s,bi);
}
function drawCard(t,s){const lt=t-s.s,d=s.e-s.s;const c=COL[s.item];X.fillStyle=c;X.fillRect(0,0,W,H);
  S();X.translate(W/2,H/2);X.rotate(lt*.15);for(let i=0;i<16;i++){X.rotate(TAU/16);X.fillStyle=i%2?'rgba(255,255,255,.25)':'rgba(255,255,255,.05)';X.beginPath();X.moveTo(0,0);X.arc(0,0,1400,0,TAU/16);X.fill()}RS();
  const k=pop(lt,.05,.45),out=cl((lt-(d-.3))/.3);
  at(0,620,400,k*(1-out*.2),()=>{circ(0,0,230,'#fff',10);T(AR(s.n),0,20,260,'#ef4444',12)},sin(lt*2)*.04);
  at(0,620,790,pop(lt,.35,.45),()=>{const w=min(1100,TW(s.title,84)+120);box(-w/2,-75,w,150,40,'#fff',8);TF(s.title,0,6,84,w-80,L)});
  at(0,620,120,pop(lt,.2,.4),()=>{T('خدعة رقم',0,0,60,'#fff',10)});
  const bi={b:0,tb:lt,bp:lt/d};drawChar(t,s,bi,CX,CY+lerp(260,0,eob(lt/.5)),CS);
  if(out>0){S();X.globalAlpha=out;X.fillStyle='#fff';X.fillRect(0,0,W,H);RS()}}
function drawIntro(t,s){const bi=beatOf(s,t),lt=t-s.s;X.fillStyle='#FFE66D';X.fillRect(0,0,W,H);bgCol('#FFE66D',t);
  if(bi.b<=1){S();const k=eob((t+.15)/.45);at(0,650,520,k*(1+.03*sin(t*5)),()=>{brain(0,0,2.4,bi.b===0?'happy':'blink','#ff8fb1')},sin(t*2)*.05);RS();
    at(0,650,140,pop(t+.2,0,.35),()=>{box(-430,-85,860,170,50,'#ef4444',8);T('مخك يخدعك!',0,8,110,'#fff',10)});
    if(bi.b===1)at(0,650,900,pop(bi.tb,0),()=>{box(-330,-60,660,120,40,'#fff',7);T('وأنت ما تدري…',0,6,64,L)})}
  else if(bi.b===2){const ic=[['في المدرسة',()=>{desk(0,70,1);board(-110,-150,220,110,'')}],['في البيت',()=>{sofa(0,60,.7,'#fb7185');lamp(150,60,.6)}],['وأنت ماسك جوالك',()=>phone(0,0,.8,{buzz:1,scr:'#7dd3fc'})]];
    ic.forEach(([l,fn],i)=>{const x=250+i*360;at(0,x,430,pop(bi.tb,i*1.1),()=>{circ(0,0,160,'#fff',8);S();X.beginPath();X.arc(0,0,154,0,TAU);X.clip();fn();RS();T(l,0,230,46,L,0)})});
    if(bi.tb>3.4)at(0,650,120,pop(bi.tb,3.4),()=>{box(-420,-65,840,130,40,'#fff',7);T('ولها أسماء علمية!',0,6,70,'#7c3aed')})}
  else if(bi.b===3){ORDER.forEach((id,i)=>{const x=150+(i%7)*170,y=i<7?330:560;const xx=i<7?x:x+85;const k=pop(bi.tb,i*.12,.3);if(k>0)at(0,xx,y,k,()=>{iconC(id,0,0,74,t)})});
    at(0,650,110,pop(bi.tb,1.6),()=>{box(-330,-70,660,140,40,'#ef4444',8);T(AR(13)+' خدعة',0,8,90,'#fff',8)})}
  else{X.fillStyle='rgba(15,23,42,'+cl(bi.tb/.6)*.85+')';X.fillRect(0,0,W,H);S();X.globalAlpha=.3+.2*sin(t*3);circ(650,500,330,'rgba(253,224,71,.5)',0);RS();
    at(0,650,500,pop(bi.tb,.3),()=>{circ(0,0,200,'#fde047',9);T(AR(13),0,10,190,L,0);});at(0,650,830,pop(bi.tb,.9),()=>{T('الأخيرة… تصير لك الحين!',0,0,70,'#fff',10)})}
  drawChar(t,s,bi)}
function drawCta(t,s){const bi=beatOf(s,t),lt=t-s.s;bgCol('#FFE66D',t);
  if(bi.b===0){at(0,420,430,pop(lt,.2),()=>likeBtn(0,0,1.8,lt>3.2));at(0,820,700,pop(lt,.6),()=>subBtn(0,0,1.25,lt>4.8));
    if(lt>2.4&&lt<3.6)tap(470+30,470+60,1.2,cl((lt-3.1)/.5));if(lt>4.1&&lt<5.4)tap(860,760,1.2,cl((lt-4.7)/.5));
    at(0,650,150,pop(lt,.1),()=>{box(-420,-70,840,140,40,'#fff',7);T('لايك + اشتراك في سرد',0,6,64,L)})}
  else{X.fillStyle='rgba(15,23,42,.8)';X.fillRect(0,0,W,H);at(0,650,470,pop(bi.tb,.1),()=>{circ(0,0,210,'#ef4444',10);T(AR(10),0,14,200,'#fff',10)});at(0,650,820,pop(bi.tb,.6),()=>T('أغلبنا يعيشه كل يوم…',0,0,70,'#fde047',10));qmark(920,300,1,'#fde047')}
  drawChar(t,s,bi)}
function drawEnd(t,s){const bi=beatOf(s,t),lt=t-s.s;bgCol('#FFE66D',t);
  if(bi.b===0){ORDER.forEach((id,i)=>{const x=150+(i%7)*170,y=i<7?330:560;const xx=i<7?x:x+85;at(0,xx,y,pop(lt,i*.08,.3),()=>iconC(id,0,0,74,t))});at(0,650,110,pop(lt,.4),()=>{box(-420,-70,840,140,40,'#ef4444',8);T(AR(13)+' خدعة يسويها مخك',0,8,70,'#fff',8)})}
  else if(bi.b<=2){ORDER.forEach((id,i)=>{const x=150+(i%7)*170,y=i<7?400:620;const xx=i<7?x:x+85;at(0,xx,y,.9,()=>iconC(id,0,0,74,t))});
    at(0,650,150,pop(bi.tb,.1),()=>{bubble(0,0,960,150,bi.b===1?'أي وحدة صارت لك اليوم؟':'أي وحدة أول مرة تعرف اسمها؟',62,'#fff','bl')});at(0,650,880,pop(bi.tb,.5),()=>{box(-260,-55,520,110,40,'#2563eb',7);T('اكتب في التعليقات 👇',0,4,48,'#fff')})}
  else if(bi.b>=4){ORDER.forEach((id,i)=>{const a=t*.4+i*TAU/13;at(0,650+cos(a)*470,520+sin(a)*330,.55,()=>iconC(id,0,0,74,t))});at(0,650,520,pop(bi.tb,.1),()=>{box(-330,-90,660,180,60,'#ef4444',8);T(bi.b===4?'أسرار أغرب… قريب!':'نشوفك!',0,8,bi.b===4?66:100,'#fff',8)})}
  else{at(0,420,400,pop(bi.tb,.1),()=>likeBtn(0,0,1.6,bi.tb>1.2));at(0,820,640,pop(bi.tb,.4),()=>subBtn(0,0,1.15,bi.tb>2));at(0,650,890,pop(bi.tb,.8),()=>{box(-330,-65,660,130,40,'#fff',7);T('اكتب: «كمّل!»',0,6,70,'#16a34a')})}
  drawChar(t,s,bi)}
function drawEndscreen(t,s){const lt=t-s.s;bgCol('#8CCBFA',t);
  at(0,960,120,pop(lt,.1),()=>{T('شكرًا إنك كملت للنهاية!',0,0,74,'#fff',10)});
  // leave clean zones for YouTube end-screen elements (video left, subscribe circle)
  S();X.globalAlpha=.35;box(90,300,720,405,30,'#fff',0);circ(1240,500,140,'#fff',0);RS();
  T('شاهد كمان 👈',450,760,44,L,0);
  drawChar(t,s,{b:0,tb:lt,bp:0},1620,CY,.9);
  const fo=cl((lt-(s.e-s.s-1.2))/1.2);if(fo>0){S();X.globalAlpha=fo;X.fillStyle='#000';X.fillRect(0,0,W,H);RS()}}
// brand mark (bar beside the word, never over it)
function mark(){S();X.globalAlpha=.85;T('سَرد',1830,1040,34,'#1c1c1e',0,L,'center');box(1872,1022,7,36,3,'#D9622B',0);RS()}
function render(t){const s=segAt(t);X.setTransform(1,0,0,1,0,0);X.direction='rtl';
  if(s.kind==='item')drawItem(t,s);else if(s.kind==='card')drawCard(t,s);else if(s.kind==='intro')drawIntro(t,s);else if(s.kind==='cta')drawCta(t,s);else if(s.kind==='end')drawEnd(t,s);else drawEndscreen(t,s);
  if(s.kind!=='endscreen')mark()}
function frame(t,q){render(t);return C.toDataURL('image/jpeg',q||.9).split(',')[1]}
