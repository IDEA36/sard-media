// ===== long6 renderer: white base, full-screen scenes, سرّود moves in/out, moods =====
let TL,SEGS,FPS=24;
const BG='#f6f7fb',SC=W/PW;
function init(tl){TL=tl;SEGS=tl.segs;FPS=tl.fps;C=document.getElementById('c');C.width=W;C.height=H;X=C.getContext('2d')}
function segAt(t){for(const s of SEGS)if(t>=s.s&&t<s.e)return s;if(t<SEGS[0].s)return SEGS[0];return SEGS[SEGS.length-1]}
function ampAt(t){return TL.amp[Math.floor(t*FPS)]||0}
function laughing(t){return TL.laughs.some(([a,b])=>t>=a&&t<b)}
function beatOf(s,t){let b=0;const B=s.beats||[s.s];for(let i=0;i<B.length;i++)if(t>=B[i]-0.05)b=i;const st=B[b],en=b+1<B.length?B[b+1]:s.e;return {b,tb:t-st,bp:cl((t-st)/max(.1,en-st)),dur:en-st}}
function moodOf(s,bi){return (s.moods&&s.moods[bi.b])||'happy'}
const GEST=['explain','point','open2','orig','shrug','explain','point','think'];
function poseFor(s,bi){const md=moodOf(s,bi);
  if(s.kind==='card')return s.n<=5?'count':s.n<=10?'count2':'cheer';
  if(s.kind==='item'&&bi.b===0&&bi.tb<1.8)return s.n<=5?'count':s.n<=10?'count2':'cheer';
  if(md==='whispers')return 'think';if(md==='excited'&&bi.b%2)return 'cheer';if(md==='sad')return 'rest';if(md==='angry')return 'point';if(md==='surprised')return 'open2';
  if(s.kind==='endscreen')return 'wave';if(s.kind==='cta')return bi.b===0?'pointUp':'explain';
  return GEST[(bi.b+(s.n||0))%GEST.length]}
let _pp={key:'',pose:'rest',prev:'rest',since:0};
function charState(t,s,bi){
  const a=ampAt(t),a2=ampAt(t-.08),md=moodOf(s,bi);let m='smile',open=1;
  if((laughing(t)||md==='laughs')&&a>.08&&(laughing(t)||(t*1.7)%2<.9))m='laugh';else if(a>.1){m='talk';open=cl((a+a2)/1.4)*(md==='whispers'?.5:md==='surprised'?1.3:1)}else if(md==='sad')m='sad';else if(md==='surprised')m='o';
  const blink=((t+.37)%3.7)<.13||((t+1.9)%9.1)<.12;
  const pose=poseFor(s,bi);const key=s.id+':'+bi.b+':'+(bi.tb<1.8?0:1);
  // deterministic previous pose: pose of the previous beat
  const pb=bi.b>0?{b:bi.b-1,tb:9}:{b:0,tb:0};const prev=bi.tb<1.8&&s.kind==='item'&&bi.b===0?'rest':poseFor(s,pb);
  const since=(s.beats?s.beats[bi.b]:s.s)+(s.kind==='item'&&bi.b===0&&bi.tb>=1.8?1.8:0);
  const k=eio(cl((t-since)/.45));let P=blendPose(POSE[prev]||POSE.rest,POSE[pose]||POSE.rest,k);P={back:[...P.back],front:[...P.front]};
  if(pose==='count'||pose==='count2'){const n=s.n||1;if(pose==='count2'){P.back[2]=5;P.front[2]=n>10?5:max(0,n-5)}else P.front[2]=min(5,n)}
  // hands always gently moving
  P.front[1]+=sin(t*2.1)*(5+10*a);P.back[1]-=sin(t*1.7+1)*(5+8*a);P.front[0]+=sin(t*1.3)*3;P.back[0]-=sin(t*1.1)*3;
  if(pose==='wave')P.front[1]+=sin(t*9)*18;
  const brow=md==='angry'?-8:md==='surprised'?12:md==='excited'?(a>.5?8:4):md==='sad'?-4:(a>.6?5:0);
  return {m,open,blink,lx:sin(t*.7)*4,ly:md==='sad'?4:0,brow,back:P.back,front:P.front,tilt:sin(t*1.3)*1.4,bob:sin(t*2.6)*3-a*5,htilt:sin(t*.9)*3+(pose==='think'?8:0)+(md==='sad'?-5:0)}}
// extra mouth: sad
const _sm=sMouth;sMouth=function(m,o){if(m==='sad'){pth('M-26 70 Q0 50 26 70',null,6);return}_sm(m,o)};
// --- UI ---
function topBar(n,title,k=1){if(k<=0)return;S();X.globalAlpha=k;const w=min(900,TW(title,46)+190);const x=W-30-w;X.shadowColor='rgba(0,0,0,.25)';X.shadowBlur=18;box(x,26,w,92,46,'#fff',0);X.shadowBlur=0;box(x,26,w,92,46,null,5);
  circ(x+w-50,72,36,ACC,5);T(AR(n),x+w-50,76,44,'#fff');TF(title,x+(w-100)/2,76,46,w-140,L);RS()}
function kwPill(txt,tb){if(!txt)return;const k=pop(tb,.2,.4);if(k<=0)return;const w=min(1400,TW(txt,58)+110);at(0,W/2,990,k,()=>{X.shadowColor='rgba(0,0,0,.3)';X.shadowBlur=16;box(-w/2,-58,w,116,58,'#fde047',0);X.shadowBlur=0;box(-w/2,-58,w,116,58,null,7);TF(txt,0,4,58,w-70,L)})}
function scene(id,bi,lt,t,reveal){S();if(reveal<1){X.beginPath();X.arc(W/2,H/2,max(1,reveal*1200),0,TAU);X.clip()}
  const z=1.0+.035*bi.bp;X.translate(W/2,H/2);X.scale(SC*z,SC*z);X.translate(-PW/2,-PH/2);ITEM[id](bi.b,bi.tb,bi.bp,t);RS()}
// character mode per beat: side (half body, right), off, in (small full body inside scene)
function cmode(s,b){if(b===0)return 'side';return ['side','off','side','side','off'][b%5]}
function drawCharMode(t,s,bi){const md=cmode(s,bi.b),k=eo(bi.tb/.45);const st=charState(t,s,bi);
  if(md==='side'){const x=lerp(2200,1730,(bi.b===0||cmode(s,bi.b-1)!=='side')?k:1);sarood(x,1250,1.0,st)}
  else if(md==='in'){const x=lerp(-200,270,k);S();X.globalAlpha=1;sarood(x,1050,.58,st);RS()}}
function drawItem(t,s){const bi=beatOf(s,t),lt=t-s.s;X.fillStyle=BG;X.fillRect(0,0,W,H);
  scene(s.id,bi,lt,t,eo(lt/.5));
  topBar(s.n,s.title,fade(lt,.2,.4));kwPill(KW[s.id][bi.b],bi.tb);drawCharMode(t,s,bi)}
function bgWhite(t){X.fillStyle=BG;X.fillRect(0,0,W,H);S();X.globalAlpha=.06;for(let i=0;i<18;i++){const x=(R(i)*W+t*14*(R(i+3)+.3))%(W+100)-50,y=R(i+50)*H;circ(x,y,16+R(i+9)*30,ACC,0)}RS()}
function drawCard(t,s){const lt=t-s.s,d=s.e-s.s;bgWhite(t);
  const w=eo(lt/.5);S();X.beginPath();X.arc(620,540,w*620,0,TAU);X.fillStyle=ACC;X.fill();RS();
  S();X.globalAlpha=.12;X.translate(620,540);X.rotate(lt*.2);for(let i=0;i<12;i++){X.rotate(TAU/12);box(-6,200,12,380,6,'#fff',0)}RS();
  at(0,620,430,pop(lt,.1,.45),()=>{circ(0,0,190,'#fff',0);T(AR(s.n),0,18,220,ACC)},sin(lt*2)*.04);
  at(0,620,770,pop(lt,.35,.45),()=>{const ww=min(1200,TW(s.title,80)+120);box(-ww/2,-72,ww,144,72,'#fff',0);TF(s.title,0,6,80,ww-80,L)});
  S();X.globalAlpha=pop(lt,.5,.4);mapBadge(1250,540,ORG[s.id],t);RS();const bi={b:0,tb:lt,bp:lt/d};sarood(lerp(2200,1620,eo(lt/.45)),1180,1.0,charState(t,s,bi));
  const out=cl((lt-(d-.25))/.25);if(out>0){S();X.globalAlpha=out;X.fillStyle=BG;X.fillRect(0,0,W,H);RS()}}
function drawIntro(t,s){const bi=beatOf(s,t),lt=t-s.s;
  if(bi.b<=1){X.fillStyle=BG;X.fillRect(0,0,W,H);S();X.translate(W/2,H/2);X.scale(SC,SC);X.translate(-PW/2,-PH/2);dining(t);RS();const z=bi.b===1?1+.25*eo(bi.tb/.4):1;at(0,700,620,z,()=>{S();X.scale(1.6,1.6);burger(0,0,1.4);RS()});
    if(bi.b===1)at(0,700,150,pop(bi.tb,.05,.3),()=>{box(-300,-80,600,160,80,'#ef4444',7);T('وقف!',0,8,100,'#fff')})}
  else if(bi.b===2){bgWhite(t);at(0,560,560,pop(bi.tb,.1),()=>{S();X.scale(2,2);burger(0,0,1.2);RS()});at(0,1100,520,pop(bi.tb,.5),()=>{circ(0,0,150,ACC,0);T('؟',0,20,200,'#fff')})}
  else if(bi.b===3||bi.b===4){bgWhite(t);const ks=['mouth','eso','stomach','small','large'];const hi=ks[Math.floor(bi.tb*1.6)%5];S();X.translate(700,560);X.scale(1.25,1.25);torso(0,80,1,hi,t);RS();
    if(bi.b===3){const p=(bi.tb*.35)%1;circ(700,140+p*700,22,'#a16207',5)}}
  else if(bi.b===5){bgWhite(t);ORDER.forEach((id,i)=>{const r=i<8?0:1,c=r?i-8:i;const x=r?240+c*175:150+c*175,y=r?680:440;at(0,x,y,pop(bi.tb,i*.07,.3),()=>iconC(id,0,0,80,t))});
    at(0,700,170,pop(bi.tb,.6),()=>{box(-520,-80,1040,160,80,ACC,0);T('١٥ شي يصير لك لما تاكل',0,8,72,'#fff')})}
  else{X.fillStyle='#1c1917';X.fillRect(0,0,W,H);at(0,700,480,pop(bi.tb,.2),()=>{circ(0,0,210,ACC,0);T('؟',0,20,260,'#fff')});at(0,700,860,pop(bi.tb,.8),()=>T('والأخيرة… بتغير نظرتك لصحنك!',0,0,68,'#fff',10,'#1c1917'))}
  sarood(lerp(2200,1730,eo(lt/.6)),1250,1.0,charState(t,s,bi))}
function likeBtn2(x,y,s,on){likeBtn(x,y,s,on)}
function subBtn2(x,y,s,on){S();X.translate(x,y);X.scale(s,s);box(-230,-70,460,140,70,on?'#64748b':'#ef4444',7);T(on?'مشترك':'اشترك',0,4,64,'#fff');RS()}
function drawCta(t,s){const bi=beatOf(s,t),lt=t-s.s;bgWhite(t);
  if(bi.b===0){at(0,420,470,pop(lt,.2),()=>likeBtn2(0,0,1.9,lt>2.6));at(0,1050,470,pop(lt,.6),()=>subBtn2(0,0,1.3,lt>4.2));
    if(lt>2&&lt<3.2)tap(460,520,1.2,cl((lt-2.5)/.5));if(lt>3.6&&lt<4.9)tap(1090,520,1.2,cl((lt-4.1)/.5))}
  else if(bi.b===1){at(0,760,420,pop(bi.tb,.1),()=>{thought(0,0,900,380,'#fff');T('وش أكلتك المفضلة؟',0,0,72,ACC)});at(0,760,800,pop(bi.tb,.6),()=>{box(-330,-60,660,120,60,ACC,0);T('اكتبه في التعليقات',0,6,54,'#fff')})}
  else{X.fillStyle='#1c1917';X.fillRect(0,0,W,H);at(0,700,520,pop(bi.tb,.1),()=>T('اللي جاي… أغرب!',0,0,110,ACC,12,'#1c1917'))}
  sarood(1640,1235,1.05,charState(t,s,bi))}
function drawEnd(t,s){const bi=beatOf(s,t),lt=t-s.s;bgWhite(t);
  if(bi.b===0){ORDER.forEach((id,i)=>{const r=i<8?0:1,c=r?i-8:i;const x=r?220+c*185:130+c*185,y=r?640:380;at(0,x,y,pop(lt,i*.06,.3),()=>iconC(id,0,0,85,t))});at(0,760,130,pop(lt,.3),()=>{box(-470,-75,940,150,75,ACC,0);T('١٥ شي في كل وجبة!',0,8,76,'#fff')})}
  else if(bi.b<=2){at(0,760,330,pop(bi.tb,.1),()=>{thought(0,0,1000,300,'#fff');TF(bi.b===1?'أي وحدة صارت لك؟':'اكتب: «كمّل!» لجزء ثاني',0,0,70,900,ACC)});ORDER.forEach((id,i)=>{at(0,100+i*88,760,1,()=>iconC(id,0,0,40,t))})}
  else if(bi.b===3){at(0,520,500,pop(bi.tb,.1),()=>likeBtn2(0,0,1.7,bi.tb>1));at(0,1000,500,pop(bi.tb,.4),()=>subBtn2(0,0,1.2,bi.tb>1.8))}
  else{S();X.translate(W/2,H/2);X.scale(SC,SC);X.translate(-PW/2,-PH/2);dining(0);kabsa(420,520,1.0,0);RS();at(0,700,180,pop(bi.tb,.2),()=>{box(-420,-80,840,160,80,'#fff',7);T(bi.b>=5?'بالعافية!':'كل على مهلك!',0,8,90,ACC)})}
  sarood(1660,1235,1.05,charState(t,s,bi))}
function drawEndscreen(t,s){const lt=t-s.s;bgWhite(t);
  at(0,960,110,pop(lt,.1),()=>T('شكرًا إنك كملت للنهاية!',0,0,70,ACC));
  S();X.globalAlpha=.5;box(90,300,720,405,30,'#e5e7eb',0);circ(1240,500,140,'#e5e7eb',0);RS();
  T('شاهد كمان',450,760,44,L,0);
  // tidy centered like + subscribe row
  at(0,800,960,pop(lt,.6),()=>likeBtn2(0,0,.8,lt>2.5));at(0,1080,960,pop(lt,.8),()=>subBtn2(0,0,.62,lt>3.5));
  sarood(1660,1235,.95,charState(t,s,{b:0,tb:lt,bp:0}));
  const fo=cl((lt-(s.e-s.s-1.2))/1.2);if(fo>0){S();X.globalAlpha=fo;X.fillStyle='#000';X.fillRect(0,0,W,H);RS()}}
function mark(){S();X.globalAlpha=.8;T('سَرد',1830,1040,34,'#1c1c1e',0,L,'center');box(1872,1022,7,36,3,ACC,0);RS()}
function render(t){const s=segAt(t);X.setTransform(1,0,0,1,0,0);X.direction='rtl';
  if(s.kind==='item')drawItem(t,s);else if(s.kind==='card')drawCard(t,s);else if(s.kind==='intro')drawIntro(t,s);else if(s.kind==='cta')drawCta(t,s);else if(s.kind==='end')drawEnd(t,s);else drawEndscreen(t,s);
  if(s.kind!=='endscreen')mark()}
function frame(t,q){render(t);return C.toDataURL('image/jpeg',q||.9).split(',')[1]}
// ===== vertical promo short =====
function initV(tl){TL=tl;SEGS=tl.segs;FPS=tl.fps;C=document.getElementById('c');C.width=1080;C.height=1920;X=C.getContext('2d')}
function renderV(t,id,hook,t0,t1){const s=SEGS.find(q=>q.id===id);const tt=t0+t;X.setTransform(1,0,0,1,0,0);X.direction='rtl';
  X.fillStyle=BG;X.fillRect(0,0,1080,1920);
  const bi=beatOf(s,tt);S();X.beginPath();rr(30,400,1020,700,40);X.clip();const z=1.18+.04*bi.bp;X.translate(540,750);X.scale(1020/PW*z,1020/PW*z);X.translate(-PW/2,-PH/2);ITEM[id](bi.b,bi.tb,bi.bp,tt);RS();box(30,400,1020,700,40,null,8);
  // hook / title
  at(0,540,200,pop(t,.05,.4),()=>{const lines=hook;lines.forEach((l,i)=>{TF(l,0,-60+i*130,104,1000,i===lines.length-1?'#e11d48':L)})});
  const kw=KW[id][bi.b];if(kw){const k=pop(bi.tb,.2,.4);if(k>0)at(0,540,1180,k,()=>{const w=min(1000,TW(kw,62)+100);box(-w/2,-60,w,120,60,'#fde047',7);TF(kw,0,4,62,w-60,L)})}
  sarood(760,2290,1.25,charState(tt,s,bi));
  const end=t1-t0;if(t>end-4){const k=pop(t-(end-4),0,.4);at(0,330,1560,k,()=>{box(-300,-150,600,300,50,ACC,0);T('الحلقة كاملة',0,-60,64,'#fff');T('١٥ شي يصير لك',0,20,52,'#fde047');T('لما تاكل',0,90,52,'#fde047')})}
  S();X.globalAlpha=.8;T('سَرد',990,1870,40,'#1c1c1e');RS()}
function frameV(t,id,hook,t0,t1,q){renderV(t,id,hook,t0,t1);return C.toDataURL('image/jpeg',q||.9).split(',')[1]}
