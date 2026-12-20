// long12 — flat motion-graphics explainer engine v1 (reference: الدقيقة 91 style)
let TL,SEGS,FPS,WORDS=[];const IM={};
const PAL={ksa:['#127a3e','#0d5e2f','#E8FFF0'],orange:['#F57C1F','#D9620F','#FFF1E6'],belg:['#C8102E','#9E0B23','#FFE9E3'],gold:['#E0A526','#C2861A','#FFF6DE'],sand:['#F2B544','#E39A2D','#FFF4D6'],green:['#2FA35A','#1E7F44','#E8FFF0'],blue:['#2A7FD4','#1C5FA8','#E6F2FF'],red:['#E2513C','#B83A2A','#FFE9E3'],navy:['#24315E','#18213F','#E8ECFF'],cream:['#F5EBDD','#E9DCC8','#2A2016'],teal:['#1FA7A0','#147C77','#E6FFFC'],purple:['#7C4DDB','#5B35A8','#F1EAFF']};
const pp=(t,t0,d=.35)=>eob((t-t0)/d), ease=(t,t0,d=.5)=>eo((t-t0)/d);
const RN=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// ---------- backgrounds ----------
function stripes(p,t,ang=0){const [a,b]=PAL[p];X.fillStyle=a;X.fillRect(0,0,W,H);S();X.translate(W/2,H/2);X.rotate(ang);X.fillStyle=b;const sw=170,off=(t*20)%(sw*2);for(let x=-W*1.2+off;x<W*1.2;x+=sw*2)X.fillRect(x,-H*1.2,sw,H*2.4);RS();
  const g=X.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*1.1);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(0,0,0,.35)');X.fillStyle=g;X.fillRect(0,0,W,H)}
function rays(p,t){const [a,b]=PAL[p];X.fillStyle=a;X.fillRect(0,0,W,H);S();X.translate(W/2,H/2);X.rotate(t*.08);X.fillStyle=b;for(let i=0;i<16;i++){X.rotate(TAU/16);X.beginPath();X.moveTo(0,0);X.lineTo(2000,-180);X.lineTo(2000,180);X.fill()}RS();const g=X.createRadialGradient(W/2,H/2,50,W/2,H/2,H);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.3)');X.fillStyle=g;X.fillRect(0,0,W,H)}
function paper(t){X.fillStyle='#F5EBDD';X.fillRect(0,0,W,H);S();X.globalAlpha=.06;X.strokeStyle='#8a6d45';X.lineWidth=2;for(let y=60;y<H;y+=48){X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke()}RS()}
// ---------- text helpers ----------
function big(txt,x,y,size,col='#fff',k=1,rot=0){at(0,x,y,k,()=>{X.shadowColor='rgba(0,0,0,.35)';X.shadowOffsetY=14;X.shadowBlur=0;T(txt,0,0,size,col,size*.09,'#14161a')},rot)}
function pill(txt,x,y,k,bg='#FFD23F',fg='#14161a',size=62){const w=TW(txt,size)+90;at(0,x,y,k,()=>{X.shadowColor='rgba(0,0,0,.35)';X.shadowOffsetY=10;box(-w/2,-size*.95,w,size*1.9,size*.95,bg,0);X.shadowColor='transparent';box(-w/2,-size*.95,w,size*1.9,size*.95,null,6,'#14161a');T(txt,0,5,size,fg)})}
// ---------- templates ----------
// each template: (t, lt, kt, A) lt=time since shot start, kt=time since keyword spoken
const TPL={};
TPL.word=(t,lt,kt,A)=>{(A.bg==='rays'?rays:stripes)(A.p||'sand',t,A.ang||0);const k=pp(kt,0,.4);const shake=kt>0&&kt<.25?sin(kt*90)*10:0;
  let fs=A.size||230;while(TW(A.w,fs)>1640&&fs>60)fs-=6;big(A.w,W/2+shake,H/2-(A.sub?50:0),fs,A.col||'#fff',k,-.03);if(A.sub)pill(A.sub,W/2,H/2+170,pp(kt,.45,.35),A.pc||'#FFD23F')};
TPL.num=(t,lt,kt,A)=>{stripes(A.p||'blue',t);const p=eo(cl(kt/1.1));const v=Math.round(A.n*p);const str=(A.pre||'')+AR(v.toLocaleString('en').replace(/,/g,'٬'));
  big(str,W/2,H/2-60,A.size||250,'#fff',pp(kt,0,.35));if(A.unit)pill(A.unit,W/2,H/2+150,pp(kt,.5,.35));
  if(A.icon==='bar'){const n=12;for(let i=0;i<n;i++){const hh=(60+i*28)*eo(cl((kt-.1-i*.05)/.4));box(W-120-(n-i)*46,H-80-hh,34,hh,6,'#FFD23F',4)}}};
TPL.date=(t,lt,kt,A)=>{stripes(A.p||'navy',t);const s=A.d;if(!/^[٠-٩0-9٬،,]+$/.test(s)){const fl=cl(kt/.4);const w=TW(s,120)+120;at(0,W/2,H/2-30,pp(kt,0,.35),()=>{X.scale(1,lerp(.1,1,eo(fl)));box(-w/2,-110,w,220,26,'#14161a',0);box(-w/2,-110,w,220,26,null,6,'#FFD23F');T(s,0,10,120,'#FFD23F')});if(A.sub)pill(A.sub,W/2,H/2+190,pp(kt,.5,.35));return}const n=[...s].length;const tw=150;const x0=W/2-(n-1)*tw/2;
  [...s].forEach((ch,i)=>{const kk=pp(kt,i*.08,.3);const fl=cl((kt-i*.08)/.3);at(0,x0+i*tw,H/2-30,kk,()=>{X.scale(1,lerp(.1,1,eo(fl)));box(-64,-100,128,200,18,'#14161a',0);box(-64,-100,128,200,18,null,5,'#FFD23F');X.fillStyle='rgba(255,255,255,.08)';X.fillRect(-64,-3,128,6);T(ch,0,8,130,'#FFD23F')})});
  if(A.sub)pill(A.sub,W/2,H/2+190,pp(kt,.5,.35))};
TPL.clue=(t,lt,kt,A)=>{rays(A.p||'purple',t);const k=pp(kt,0,.45);at(0,W/2,H/2,k,()=>{X.shadowColor='rgba(0,0,0,.35)';X.shadowOffsetY=16;box(-560,-200,1120,400,48,'#fff',0);X.shadowColor='transparent';box(-560,-200,1120,400,48,null,8,'#14161a');
  circ(380,0,150,'#FFD23F',8,'#14161a');T(AR(A.n),380,14,200,'#14161a');T('الدليل',-120,-60,80,'#7C4DDB');TF(A.w,-120,70,110,720,'#14161a')},-.02)};
function photo(key,cam){const im=IM[key];const s=Math.max(W/im.width,H/im.height)*cam[2];const vw=W/s,vh=H/s;let sx=cl(cam[0]*im.width-vw/2,0,im.width-vw),sy=cl(cam[1]*im.height-vh/2,0,im.height-vh);X.drawImage(im,sx,sy,vw,vh,0,0,W,H)}
function card(key,x,y,w,k,rot){const im=IM[key];const h=w*im.height/im.width;at(0,x,y,k,()=>{X.shadowColor='rgba(0,0,0,.4)';X.shadowOffsetY=18;X.shadowBlur=30;box(-w/2-14,-h/2-14,w+28,h+28,26,'#fff',0);X.shadowColor='transparent';S();rr(-w/2,-h/2,w,h,16);X.clip();X.drawImage(im,-w/2,-h/2,w,h);RS();box(-w/2-14,-h/2-14,w+28,h+28,26,null,6,'#14161a')},rot)}
// live layers on top of illustrations: birds, sun glints, water shimmer band, dust, rain
function birds(t,n=6,y0=180){S();X.strokeStyle='#14161a';X.lineWidth=5;X.lineCap='round';for(let i=0;i<n;i++){const x=(RN(i)*W+t*(90+RN(i+3)*60))%(W+200)-100,y=y0+RN(i+7)*160+sin(t*2+i)*14,f=sin(t*9+i*2)*16;X.beginPath();X.moveTo(x-26,y-f);X.quadraticCurveTo(x-10,y-4,x,y+4);X.quadraticCurveTo(x+10,y-4,x+26,y-f);X.stroke()}RS()}
function shimmer(t,y0,y1){S();X.globalCompositeOperation='screen';for(let i=0;i<40;i++){const y=lerp(y0,y1,RN(i+20)),x=(RN(i)*W+t*30*(RN(i+5)-.5)*4+W)%W,w=40+RN(i+9)*120;X.globalAlpha=.25*abs(sin(t*2+i));X.fillStyle='#fff';X.fillRect(x,y,w,3)}RS()}
function dust(t,k=1){S();for(let i=0;i<60;i++){const x=(RN(i)*W+t*(120+RN(i+2)*200))%W,y=H*(.3+RN(i+4)*.7)+sin(t+i)*10;X.globalAlpha=.25*k;X.fillStyle='#FFE2B0';X.fillRect(x,y,10+RN(i+8)*30,2)}RS()}
function rain(t){S();X.strokeStyle='rgba(220,240,255,.55)';X.lineWidth=3;for(let i=0;i<160;i++){const x=(RN(i)*W*1.2+t*-300)%W+(RN(i)>0?0:0),y=(RN(i+30)*H+t*1400)%H;X.beginPath();X.moveTo(x,y);X.lineTo(x-14,y+40);X.stroke()}RS()}
function sunGlow(t){S();X.globalCompositeOperation='screen';const g=X.createRadialGradient(W*.8,H*.12,0,W*.8,H*.12,600);g.addColorStop(0,'rgba(255,240,190,.55)');g.addColorStop(1,'rgba(255,200,120,0)');X.fillStyle=g;X.fillRect(0,0,W,H);RS()}
TPL.img=(t,lt,kt,A)=>{const p=eio(cl(lt/max(1,A.dur)));const c=A.cam||[.5,.5,1.05,.5,.5,1.16];photo(A.k,[lerp(c[0],c[3],p),lerp(c[1],c[4],p),lerp(c[2],c[5],p)]);
  (A.fx||'').split(' ').forEach(f=>{if(f==='birds')birds(t);if(f==='shim')shimmer(t,H*.6,H*.85);if(f==='dust')dust(t);if(f==='rain')rain(t);if(f==='sun')sunGlow(t)});
  if(A.w)pill(A.w,A.x||W/2,A.y||H-130,pp(kt,0,.35),A.pc||'#FFD23F')};
TPL.cardimg=(t,lt,kt,A)=>{stripes(A.p||'teal',t,.0);const w=1180;card(A.k,W/2+(A.dx||0),H/2-20,w,pp(lt,0,.45)*(1+lt*.012),-.015);if(A.w)big(A.w,W/2,H-120,110,'#fff',pp(kt,0,.35))};
// ---------- Saudi flat map ----------
const KSAM=[[36.5,29.5],[37.6,30.4],[38.0,31.5],[39.2,32.2],[40.4,31.9],[42.0,31.1],[44.7,29.2],[46.5,29.1],[47.4,29.0],[48.4,28.5],[48.9,27.6],[49.6,26.8],[50.1,26.2],[50.2,25.6],[50.8,24.7],[51.6,24.2],[52.6,22.9],[55.2,22.7],[55.6,22.0],[55.0,20.0],[52.0,19.0],[49.0,18.6],[48.2,18.2],[47.5,17.0],[46.4,17.2],[44.0,17.4],[43.3,17.5],[42.8,16.4],[42.4,17.2],[41.5,18.5],[40.5,20.0],[39.2,21.5],[38.5,23.5],[37.4,24.9],[36.6,26.0],[35.6,27.4],[34.6,28.1],[34.9,29.4]];
const mp=(lo,la,M)=>[M.x+(lo-45.2)*M.s,M.y-(la-24)*M.s*1.08];
function mapBase(M,fill='#F2D19A'){X.beginPath();KSAM.forEach(([lo,la],i)=>{const [x,y]=mp(lo,la,M);i?X.lineTo(x,y):X.moveTo(x,y)});X.closePath();X.shadowColor='rgba(0,0,0,.3)';X.shadowOffsetY=14;X.fillStyle=fill;X.fill();X.shadowColor='transparent';X.lineWidth=7;X.strokeStyle='#14161a';X.stroke()}
function region(M,cx,cy,rx,ry,col,k){if(k<=0)return;S();X.beginPath();KSAM.forEach(([lo,la],i)=>{const [x,y]=mp(lo,la,M);i?X.lineTo(x,y):X.moveTo(x,y)});X.closePath();X.clip();const [x,y]=mp(cx,cy,M);X.globalAlpha=.85;X.fillStyle=col;X.beginPath();X.ellipse(x,y,rx*M.s*k,ry*M.s*k,-.2,0,TAU);X.fill();RS()}
function pin(M,lo,la,k,lbl,col='#E2513C'){if(k<=0)return;const [x,y]=mp(lo,la,M);at(0,x,y-(1-k)*120,k,()=>{X.fillStyle=col;X.beginPath();X.moveTo(0,0);X.bezierCurveTo(-30,-40,-38,-60,-38,-78);X.arc(0,-78,38,PI,0);X.bezierCurveTo(38,-60,30,-40,0,0);X.fill();X.lineWidth=5;X.strokeStyle='#14161a';X.stroke();circ(0,-78,14,'#fff',0);if(lbl){const w=TW(lbl,46)+50;box(-w/2,-190,w,76,38,'#fff',5,'#14161a');T(lbl,0,-150,46,'#14161a')}})}
TPL.map=(t,lt,kt,A)=>{stripes(A.p||'blue',t,.0);const M={x:W/2+(A.mx||0),y:H/2+30,s:(A.ms||47)*(1+.04*eo(cl(lt/4)))};mapBase(M,A.green?(kt>0?'#7BCB6B':'#F2D19A'):'#F2D19A');
  (A.reg||[]).forEach((r,i)=>region(M,r[0],r[1],r[2],r[3],r[4],eo(cl((kt-i*.3)/.6))));
  if(A.rivers){S();X.strokeStyle='#2A7FD4';X.lineCap='round';const P=eo(cl(kt/2.5));for(let i=0;i<26;i++){let lo=36+RN(i)*18,la=17+RN(i+40)*13;let x0,y0;X.lineWidth=7-RN(i)*3;X.beginPath();for(let s=0;s<P*14;s++){const [x,y]=mp(lo,la,M);s?X.lineTo(x,y):X.moveTo(x,y);lo+=.35+RN(i*14+s)*.2;la+=(RN(i*7+s)-.6)*.35}X.stroke()}RS()}
  if(A.lakes){for(let i=0;i<70;i++){const lo=36.5+RN(i+90)*18,la=17.5+RN(i+130)*12;const [x,y]=mp(lo,la,M);S();X.beginPath();KSAM.forEach(([a,b],j)=>{const [xx,yy]=mp(a,b,M);j?X.lineTo(xx,yy):X.moveTo(xx,yy)});X.closePath();X.clip();circ(x,y,(8+RN(i)*10)*pp(kt,i*.025,.3),'#2A7FD4',3,'#14161a');RS()}}
  if(A.rainmove){const q=cl(kt/3);S();for(let i=0;i<5;i++){const [x,y]=mp(lerp(58,47,q)+i*1.6-3,lerp(14,22,q)+RN(i)*3,M);cloud(x,y,1.1);X.strokeStyle='rgba(42,127,212,.8)';X.lineWidth=4;for(let j=0;j<6;j++){const yy=(t*600+j*40)%120;X.beginPath();X.moveTo(x-50+j*20,y+40+yy);X.lineTo(x-56+j*20,y+60+yy);X.stroke()}}RS()}
  (A.pins||[]).forEach((p,i)=>pin(M,p[0],p[1],pp(kt,.3+i*.35,.4),p[2],p[3]));
  if(A.w)pill(A.w,W/2,105,pp(kt,0,.35))};
function cloud(x,y,s){at(0,x,y,s,()=>{X.fillStyle='#fff';X.strokeStyle='#14161a';X.lineWidth=5;X.beginPath();X.arc(-40,10,40,0,TAU);X.arc(10,-10,55,0,TAU);X.arc(60,12,38,0,TAU);X.fill();X.stroke()})}
// building vs lake depth
TPL.building=(t,lt,kt,A)=>{stripes('blue',t);const gx=W/2-220,gy=H-120;const floors=14,fh=46;const bw=260;
  for(let i=0;i<floors;i++){const k=pp(lt,i*.04,.25);if(k<=0)continue;at(0,gx,gy-i*fh-fh/2,k,()=>{box(-bw/2,-fh/2,bw,fh-4,6,'#F5EBDD',5,'#14161a');for(let j=0;j<4;j++)box(-bw/2+22+j*60,-fh/2+10,36,18,4,'#9CD0FF',3,'#14161a')})}
  const lvl=eo(cl(kt/2.2))*(floors*fh+60);S();X.globalAlpha=.78;X.fillStyle='#1C5FA8';X.fillRect(0,gy-lvl,W,lvl+200);X.globalAlpha=1;X.strokeStyle='#E6F2FF';X.lineWidth=6;X.beginPath();for(let x=0;x<=W;x+=20)X.lineTo(x,gy-lvl+sin(x/60+t*3)*8);X.stroke();RS();
  const dm=Math.round(42*eo(cl(kt/2.2)));big(AR(dm)+' م',W/2+430,H/2-120,170,'#fff',pp(kt,0,.35));pill(A.w||'عمق البحيرة',W/2+430,H/2+60,pp(kt,.4,.35))};
TPL.cup=(t,lt,kt,A)=>{stripes('sand',t);const cx=W/2-260,cy=H/2+60;const f=eo(cl(lt/max(2,A.dur)))*.12;
  S();X.translate(cx,cy);X.lineWidth=8;X.strokeStyle='#14161a';X.fillStyle='rgba(255,255,255,.55)';X.beginPath();X.moveTo(-120,-200);X.lineTo(-95,200);X.lineTo(95,200);X.lineTo(120,-200);X.closePath();X.fill();X.fillStyle='#2A7FD4';X.fillRect(-97,200-400*f,194,400*f);X.stroke();RS();
  sunGlow(t);big('٣ سم',W/2+300,H/2-80,190,'#fff',pp(kt,0,.35));pill('مطر في السنة كلها!',W/2+300,H/2+110,pp(kt,.4,.35))};
// footprints walking
TPL.steps=(t,lt,kt,A)=>{X.fillStyle='#C98A5B';X.fillRect(0,0,W,H);S();X.globalAlpha=.18;for(let i=0;i<200;i++){circ(RN(i)*W,RN(i+50)*H,2+RN(i+9)*5,'#6b4426',0)}RS();
  const n=10;for(let i=0;i<n;i++){const k=pp(lt,.25+i*.28,.25);if(k<=0)continue;const x=W-160-i*175,y=H/2+(i%2?70:-40);
    at(0,x,y-140,k,()=>{X.fillStyle='rgba(70,40,20,.75)';X.beginPath();X.ellipse(0,0,58,48,0,0,TAU);X.fill();for(let j=0;j<4;j++){X.beginPath();X.ellipse(-42+j*28,-50,12,9,0,0,TAU);X.fill()}});
    if(i<7){const k2=pp(lt,.4+i*.28,.25);if(k2>0)at(0,x+60,y+200,k2,()=>{X.fillStyle='rgba(70,40,20,.8)';X.beginPath();X.ellipse(0,0,16,34,.15,0,TAU);X.fill();for(let j=0;j<5;j++){circ(-12+j*6,-42+abs(j-2)*3,5-(j>0?1:0),'rgba(70,40,20,.8)',0)}})}}
  if(A.w)pill(A.w,W/2,110,pp(kt,0,.35),'#fff');if(A.n)big(A.n,W/2,H-140,150,'#FFD23F',pp(kt,.3,.35))};
TPL.quest=(t,lt,kt,A)=>{X.fillStyle='#12162a';X.fillRect(0,0,W,H);const g=X.createRadialGradient(W/2,H/2-60,20,W/2,H/2,520);g.addColorStop(0,'rgba(255,240,180,.55)');g.addColorStop(1,'rgba(255,240,180,0)');X.fillStyle=g;X.fillRect(0,0,W,H);
  big('؟',W/2,H/2-40,420+sin(t*4)*10,'#FFD23F',pp(kt,0,.45));if(A.w)pill(A.w,W/2,H-150,pp(kt,.4,.35),'#fff')};
TPL.vs=(t,lt,kt,A)=>{X.fillStyle=PAL.sand[0];X.fillRect(0,0,W/2,H);X.fillStyle=PAL.green[0];X.fillRect(W/2,0,W/2,H);
  card(A.a,W*.25,H/2-40,780,pp(lt,0,.4),-.02);card(A.b,W*.75,H/2-40,780,pp(lt,.25,.4),.02);
  at(0,W/2,H/2-40,pp(kt,0,.35),()=>{circ(0,0,90,'#fff',8,'#14161a');T('ضد',0,8,70,'#E2513C')});
  if(A.la)pill(A.la,W*.25,H-120,pp(kt,.3,.3));if(A.lb)pill(A.lb,W*.75,H-120,pp(kt,.5,.3),'#fff')};
TPL.quiz=(t,lt,kt,A)=>{paper(t);at(0,W/2,H/2-150,pp(lt,0,.4),()=>{box(-700,-120,1400,240,30,'#fff',6,'#14161a');TF(A.q,0,8,80,1300,'#14161a')});
  if(A.hide){const n=Math.max(1,3-Math.floor(lt/1.1));at(0,W/2,H/2+190,pp(lt,.3,.35)*(1+.06*Math.sin(t*8)),()=>{box(-430,-100,860,200,100,'#FFD23F',7,'#14161a');T('؟ فكّر… '+AR(n),0,8,90,'#14161a')},-.04);return}
  if(kt>0){at(0,W/2,H/2+190,pp(kt,0,.35),()=>{box(-430,-100,860,200,100,'#2FA35A',7,'#14161a');T(A.a,0,8,96,'#fff')},-.04)}};
TPL.cycle=(t,lt,kt,A)=>{const ph=Math.floor(lt/.9)%2;stripes(ph?'green':'sand',t);const M={x:W/2,y:H/2+30,s:45};mapBase(M,ph?'#7BCB6B':'#F2D19A');
  big(ph?'خضرا':'صحرا',W/2,140,120,'#fff',1);const cnt=Math.min(A.n||12,1+Math.floor(lt/0.9));pill('دورة رقم '+AR(cnt),W/2,H-110,pp(kt,0,.3))};
TPL.cta=(t,lt,kt,A)=>{rays('red',t);at(0,W/2-260,H/2,pp(lt,0,.4),()=>{box(-230,-80,460,160,80,'#E2513C',7,'#14161a');T('اشترك',0,8,80,'#fff')});
  at(0,W/2+260,H/2,pp(lt,.25,.4),()=>{box(-200,-80,400,160,80,'#fff',7,'#14161a');T('إعجاب',0,8,80,'#14161a')});
  if(A.w)pill(A.w,W/2,H-150,pp(kt,.3,.35),'#FFD23F',undefined,54)};
TPL.endcard=(t,lt,kt,A)=>{rays('purple',t);big('سرد',W/2,H/2-60,260,'#fff',pp(lt,0,.5));pill('قصص حقيقية… أغرب من الخيال',W/2,H/2+140,pp(lt,.4,.35));
  const fo=cl((lt-(A.dur-1))/1);if(fo>0){X.fillStyle=`rgba(0,0,0,${fo})`;X.fillRect(0,0,W,H)}};
// ---------- timeline ----------
function init(tl,words){STB=document.createElement('canvas');STB.width=960;STB.height=300;TL=tl;SEGS=tl.segs;FPS=tl.fps;WORDS=words||[];C=document.getElementById('c');C.width=W;C.height=H;X=C.getContext('2d');document.querySelectorAll('img[id^=i_]').forEach(i=>IM[i.id.slice(2)]=i);const sg=STB.getContext('2d');sg.filter='blur(5px) brightness(.55) saturate(1.2)';sg.drawImage(IM['stadium'],0,0,1920,560,0,0,960,300);buildShots()}
let SHOTS=[];
const norm=s=>s.replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\u0621-\u064A0-9]/g,'');
function kwTime(kw,t0,t1){if(!kw)return t0+.15;const k=norm(kw.split(' ')[0]);for(const w of WORDS){if(w[0]<t0-.2||w[0]>t1)continue;const n=norm(w[2]);if(n&&(n.includes(k)||k.includes(n))&&n.length>1)return w[0]}if(/^(ست|مية|ثلاث|اثنين|ثمان|ألف|عشرة|أربع|سنة|آلاف)/.test(kw))for(const w of WORDS){if(w[0]<t0-.2||w[0]>t1)continue;if(/[0-9]/.test(w[2]))return w[0]}return t0+.25}
function buildShots(){SHOTS=[];for(const s of SEGS){if(s.kind==='endscreen'){SHOTS.push({s:s.s,e:s.e,tpl:'endcard',A:{dur:s.e-s.s},kt:s.s});continue}
  const list=SH[s.id]||[];const B=s.beats||[s.s];B.forEach((b,i)=>{const e=i+1<B.length?B[i+1]:s.e;const spec=list[min(i,list.length-1)]||['word',{w:'…'}];const A=Object.assign({},spec[1]);A.dur=e-b;
    // sub-split long beats into 2 shots if a 'then' spec given
    const kt=kwTime(spec[2]||A.kw,b,e);if(spec[3]&&e-b>4.5){const s2=spec[3];let k2=kwTime(s2[2],max(kt+1.8,b+2.2),e);if(k2===max(kt+1.8,b+2.2)+.25)k2=(b+e)/2;k2=min(max(k2,b+2.2),e-1.6);const A2=Object.assign({},s2[1]);SHOTS.push({s:b,e:k2-.15,tpl:spec[0],A,kt});SHOTS.push({s:k2-.15,e,tpl:s2[0],A:A2,kt:k2})}else SHOTS.push({s:b,e:e,tpl:spec[0],A,kt})})}}
function render(t){X.setTransform(1,0,0,1,0,0);let sh=SHOTS[0];for(const x of SHOTS)if(t>=x.s)sh=x;const lt=t-sh.s,kt=t-sh.kt;
  // whip transition: first .18s slide
  S();if(lt<.18){X.translate((1-eo(lt/.18))*W*.25,0)}TPL[sh.tpl](t,lt,kt,sh.A);RS();
  if(lt<.12){X.fillStyle=`rgba(255,255,255,${.5*(1-lt/.12)})`;X.fillRect(0,0,W,H)}
  if(sh.tpl!=='endcard'){S();X.globalAlpha=.9;T('سرد',90,1030,36,'#fff',7,'#14161a');RS()}}
function frame(t,q){render(t);return C.toDataURL('image/jpeg',q||.9).split(',')[1]}
function events(){return SHOTS.map(s=>[s.s,s.tpl,s.kt,(s.A.fx||'')])}
