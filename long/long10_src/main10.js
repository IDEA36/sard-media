// long9 «نيزك وبار» — cinematic photo engine v1 (STYLE_GUIDE_v3)
let TL,SEGS,FPS;const BG='#fbf7ef',ACC='#d9622b';
const IMD={"geo1": [1600, 900], "camp2": [1600, 900], "dome": [1600, 900], "sea": [1600, 900], "pearl2": [1600, 900], "drill2": [1600, 900], "tanker": [1600, 900], "drill1": [1600, 900], "real4": [350, 420], "derrick2": [1600, 900], "bedu2": [1600, 900], "real3": [1200, 675], "real1": [1200, 675], "gush1": [1600, 900], "geo2": [1600, 900], "super": [1600, 900], "town2": [1600, 900], "bedu1": [1600, 900], "city": [1600, 900], "gush2": [1600, 900], "solar": [1600, 900], "town1": [1600, 900], "derrick1": [1600, 900], "real2": [1200, 692], "pearl1": [1600, 900]};
const IM={},BLUR={};

function pop(tb,delay=0,dur=.35){return eob((tb-delay)/dur)}
const AD='٠١٢٣٤٥٦٧٨٩';const ar=n=>String(n).replace(/[0-9]/g,d=>AD[d]);
// ---------- shot table: [img, [cx,cy,z], [cx,cy,z], fx, text] ----------
const WB='.61,.38',HF='.57,.10',DH='.59,.05',RY='.44,.15',UB='.75,.60';
const SH={
cold:[['drill1','','ست آبار… كلها فاشلة!'],['drill2','','فلوس تروح… وتعب'],['derrick2','sun','صحرا حارة ما ترحم'],['geo2','','الشركة: وقّفوا الحفر!'],['geo1','','رجل واحد… رافض يستسلم'],['derrick1','','البئر السابع… أعمق!'],['derrick2','shake','الأرض تهتز…'],['gush1','flash','stk:يفور!'],['real4','real','قصة حقيقية'],['town1','','البئر اللي غيّر السعودية'],['gush2','','كيف بدأت؟'],['bedu1','','مين اللي ما استسلموا؟'],['city','sun','خلك معي للنهاية']],
before:[['bedu2','','date:قبل ٩٠ سنة تقريبًا'],['pearl1','','تمر… جمال… لؤلؤ'],['pearl2','','سوق اللؤلؤ طاح!'],['bedu1','','رزق جديد؟'],['dome','','كنز تحت الرمل؟'],['pearl2','','date:البحرين ١٩٣٢'],['geo1','','نفس الجبال!'],['geo2','','ليش ما يكون عندنا؟']],
deal:[['town2','','date:١٩٣٣'],['geo1','','اتفاق مع شركة أمريكية'],['bedu2','','الجيولوجيين وصلوا!'],['geo2','','يدرسون الصخور'],['derrick2','sun','الحر… والرمل'],['bedu1','','خميس بن رمثان'],['bedu2','','يعرف الصحرا مثل بيته'],['camp2','','يمشي بالنجوم'],['bedu1','','بدونه… ضاعوا']],
fail:[['real1','real','date:١٩٣٥'],['drill1','','البئر الأول… ما يكفي'],['drill2','','الثاني… نفس الشي'],['derrick1','','الثالث… ناشف'],['derrick2','','الرابع… خربان'],['drill1','','الخامس… والسادس'],['geo2','','كلها فاشلة!'],['derrick1','','cnt:6:آبار فاشلة'],['drill2','','تتعب سنين…'],['geo1','','وتطلع لا!'],['town2','','الشركة قلقانة'],['geo2','','صرفوا ملايين!'],['camp2','','يمكن نوقف كل شي…']],
dome:[['geo1','','كيف يعرف وين النفط؟'],['dome','','جبل مثل القبّة'],['dome','','الصخور تنحني'],['dome','','النفط يطلع لفوق'],['dome','','تحت القبّة!'],['real2','real','على أي عمق؟']],
max:[['geo2','','ماكس ستاينكي'],['bedu2','','أيام وأسابيع في الصحرا'],['geo1','','النفط… أعمق!'],['real2','real','date:ديسمبر ١٩٣٦'],['derrick1','','البئر السابع'],['drill1','','الحفر بطيء…'],['drill2','heat','فوق الخمسين!'],['real1','real','date:نوفمبر ١٩٣٧'],['geo2','','stk:كمّلوا!']],
cta:[['derrick2','side','لايك + اشتراك في سرد'],['bedu1','side','تكمّل… ولا ترجع؟'],['geo1','side','اكتب رأيك بالتعليقات']],
wait:[['derrick1','','cnt:1200:متر… ولا شي'],['drill2','','ولا شي!'],['camp2','','المخيم بالليل'],['derrick2','','هل تعبنا بيروح؟'],['town2','','آخر فرصة؟'],['derrick1','','كل شي… على بئر واحد']],
strike:[['real4','real','date:مارس ١٩٣٨'],['derrick2','','cnt:1440:متر تحت الأرض'],['gush1','shake flash','stk:طووووم!'],['gush2','','النفط يفور!'],['gush1','','cnt:1585:برميل في يوم واحد'],['gush2','','يركضون… ويضحكون!'],['gush1','','cnt:3810:برميل في اليوم'],['town1','','لقيناه!'],['geo1','','ماكس كان على حق'],['bedu2','sun','والصبر… كان على حق']],
camp:[['camp2','','الحياة في المخيم'],['camp2','','ما فيه مكيّف!'],['camp2','','شراشف مبلولة بالموية'],['camp2','','stk:عقرب!'],['tanker','','الأكل يجي بالسفن'],['town2','','يحلمون باليوم الكبير']],
ship:[['real3','real','date:مايو ١٩٣٩'],['tanker','','رأس تنورة'],['tanker','','أول ناقلة نفط'],['tanker','','الصمام انفتح!'],['tanker','sun','من الصحرا… للبحر'],['real3','real','للعالم كله'],['city','','للعالم كله'],['town1','','اسم السعودية… معروف']],
change:[['town1','','السعودية تغيّرت!'],['town2','','مدارس ومستشفيات'],['city','','طرق ومطارات'],['town1','','الظهران… صارت مدينة'],['geo2','','شباب سعوديين مهندسين'],['bedu1','','خميس بن رمثان'],['derrick1','','date:١٩٤٠ – حقل أبقيق'],['gush2','','أكبر قصة نفط!']],
oil:[['dome','','وش هو النفط؟'],['sea','','بحر قديم!'],['sea','','كائنات صغيرة مرة'],['sea','','نزلت للقاع'],['dome','','ضغط وحرارة… ملايين السنين'],['city','','بنزين سيارة أبوك!']],
life:[['real2','real','كم عاش البئر؟'],['derrick1','','سنة؟ خمس سنين؟'],['derrick2','','cnt:45:سنة!'],['derrick1','','date:١٩٣٨ ← ١٩٨٢'],['gush1','','cnt:32:مليون برميل'],['town2','','تعرف كم هذا؟'],['city','','cnt:2000:حمّام سباحة'],['derrick2','sun','وقّفوه بهدوء'],['real1','real','ما احتاجوه بس'],['town1','','وبعدين؟']],
name:[['town2','','date:١٩٩٩'],['real4','real','بئر الخير'],['town1','','خير لكل بيت'],['super','','كمبيوتر خارق!'],['super','','اسمه: دمّام ٧'],['derrick1','','من خيمة… لكمبيوتر']],
lesson:[['geo1','side','وش نتعلم؟'],['drill1','','cnt:6:مرات فشلوا'],['drill2','','مستحيل؟'],['gush2','','اللي كمّل… لقى الكنز'],['bedu2','','عندك حلم صعب؟'],['real4','real','تذكّر البئر رقم ٧'],['gush1','','شوية صبر… وحفر زيادة']],
today:[['city','','السعودية اليوم'],['solar','','مستقبل جديد'],['solar','sun','شمس… ورياح'],['city','','القصة ما خلصت!'],['town1','','الفصل الجاي… تكتبه أنت']],
visit:[['real2','real','موجود لين اليوم'],['city','','الظهران – إثراء'],['derrick2','sun','تخيّل اللحظة!']],
end:[['gush1','','من ٦ آبار… لبئر غيّر وطن'],['geo1','side','وش القصة الجاية؟'],['bedu1','side','اكتبها بالتعليقات'],['derrick2','side','اشترك في سرد!'],['city','sun','نشوفك في القصة الجاية']]
};
// expand [img,fx,text] -> [img,a,b,fx,text] with calm moves
for(const k in SH)SH[k]=SH[k].map((x,i)=>{const d=(i%4);const A=[[.5,.5,1.0],[.47,.5,1.12],[.53,.48,1.06],[.5,.52,1.14]][d],B=[[.5,.5,1.1],[.53,.5,1.02],[.47,.5,1.14],[.5,.48,1.04]][d];return [x[0],A,B,x[1],x[2]]});
function init(tl){TL=tl;SEGS=tl.segs;FPS=tl.fps;C=document.getElementById('c');C.width=W;C.height=H;X=C.getContext('2d');
  for(const k in IMD){IM[k]=document.getElementById('i_'+k)}
  for(const k of ['real1','real2','real3','real4']){const c=document.createElement('canvas');c.width=480;c.height=270;const x=c.getContext('2d');x.filter='blur(14px) brightness(.8) saturate(1.2)';const [iw,ih]=IMD[k];const s=max(520/iw,310/ih);x.drawImage(IM[k],240-iw*s/2,135-ih*s/2,iw*s,ih*s);BLUR[k]=c}
  const g=document.createElement('canvas');g.width=g.height=256;const gx=g.getContext('2d');const id=gx.createImageData(256,256);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}gx.putImageData(id,0,0);GRAIN=g}
let GRAIN,CAM=null;
function segAt(t){for(const s of SEGS)if(t>=s.s&&t<s.e)return s;if(t<SEGS[0].s)return SEGS[0];for(let i=SEGS.length-1;i>=0;i--)if(t>=SEGS[i].s)return SEGS[i];return SEGS[0]}
function ampAt(t){return TL.amp[Math.floor(t*FPS)]||0}
function beatOf(s,t){let b=0;const B=s.beats||[s.s];for(let i=0;i<B.length;i++)if(t>=B[i]-0.05)b=i;const st=B[b],en=b+1<B.length?B[b+1]:s.e;return {b,tb:t-st,bp:cl((t-st)/max(.1,en-st)),dur:en-st}}
function moodOf(s,bi){return (s.moods&&s.moods[bi.b])||'happy'}
function fxHas(sh,k){return (' '+sh[3]+' ').includes(' '+k+' ')||sh[3].split(' ').some(f=>f.startsWith(k+':'))}
function fxArg(sh,k){const f=sh[3].split(' ').find(f=>f.startsWith(k+':'));return f?f.slice(k.length+1).split(',').map(Number):null}
// ---------- camera ----------
function camFor(sh,bi,t){const n=max(1,Math.ceil(bi.dur/5.5));const sub=min(n-1,Math.floor(bi.bp*n));const lp=eio(bi.bp*n-sub);
  let A=sh[1],B=sh[2];if(sub%2==1){A=[1-sh[2][0],sh[2][1],sh[2][2]*1.08];B=[1-sh[1][0],sh[1][1],sh[1][2]*1.08]}
  return [lerp(A[0],B[0],lp),lerp(A[1],B[1],lp),lerp(A[2],B[2],lp)]}
function drawPhoto(key,cam){if(key==='ironmet'){cam=[.58+(cam[0]-.5)*.3,.8+(cam[1]-.5)*.25,cam[2]]}const [iw,ih]=IMD[key];const cover=max(W/iw,H/ih);const s=cover*max(1,cam[2]);const vw=W/s,vh=H/s;let sx=cam[0]*iw-vw/2,sy=cam[1]*ih-vh/2;sx=cl(sx,0,iw-vw);sy=cl(sy,0,ih-vh);CAM={sx,sy,s,iw,ih};X.drawImage(IM[key],sx,sy,vw,vh,0,0,W,H)}
function toScr(ix,iy){return [(ix*CAM.iw-CAM.sx)*CAM.s,(iy*CAM.ih-CAM.sy)*CAM.s]}
function drawCard(key,cam,t,bi){X.drawImage(BLUR[key],-20,-20,W+40,H+40);S();X.fillStyle='rgba(20,10,0,.25)';X.fillRect(0,0,W,H);RS();
  const [iw,ih]=IMD[key];const fit=min(1240/iw,780/ih)*cam[2];const w=iw*fit,h=ih*fit;const rot=(R(key.length)-.5)*.05+sin(t*.6)*.004;
  S();X.translate(W/2+(cam[0]-.5)*60,H/2-10+(cam[1]-.5)*60);X.rotate(rot);X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=40;X.shadowOffsetY=18;X.fillStyle='#fffdf6';X.fillRect(-w/2-18,-h/2-18,w+36,h+36);X.shadowColor='transparent';X.drawImage(IM[key],-w/2,-h/2,w,h);RS();
  CAM={sx:0,sy:0,s:fit,iw,ih,card:[W/2-w/2,H/2-10-h/2]}}
function toScrAny(ix,iy){if(CAM.card)return [CAM.card[0]+ix*CAM.iw*CAM.s,CAM.card[1]+iy*CAM.ih*CAM.s];return toScr(ix,iy)}
// ---------- micro-events ----------
function sand(t,k=1){S();X.globalCompositeOperation='lighter';for(let i=0;i<90;i++){const sp=500+R(i)*900;const x=W+40-((R(i+7)*W+t*sp)%(W+120));const y=H*(.35+R(i+3)*.65)+sin(t*2+i)*12;X.globalAlpha=(.10+R(i+11)*.22)*k;X.fillStyle='#f6d9a6';X.fillRect(x,y,8+R(i+5)*40,2+R(i+9)*2)}RS()}
function stars(t){S();for(let i=0;i<70;i++){const x=R(i+40)*W,y=R(i+90)*H*.7;const a=.3+.7*abs(sin(t*(1+R(i)*3)+i));X.globalAlpha=a;circ(x,y,1.5+R(i+3)*2.5,'#fff',0)}RS()}
function glint(x,y,t,s=1){const k=.6+.4*sin(t*7);S();X.globalCompositeOperation='lighter';X.translate(x,y);X.rotate(t*.8);X.globalAlpha=k;glowC(0,0,90*s,'rgba(255,255,255,.9)');X.fillStyle='#fff';for(const r of[0,PI/2]){X.save();X.rotate(r);X.beginPath();X.moveTo(-110*s*k,0);X.lineTo(0,-7*s);X.lineTo(110*s*k,0);X.lineTo(0,7*s);X.fill();X.restore()}RS()}
function glowC(x,y,r,c){X.fillStyle=rg(x,y,r,[[0,c],[1,'rgba(0,0,0,0)']]);X.fillRect(x-r,y-r,2*r,2*r)}
function fire(t,bi){const p=eio(cl(bi.tb/max(1.2,bi.dur)));const hx=lerp(W*1.05,W*.3,p),hy=lerp(-60,H*.62,p);const tx=hx+520,ty=hy-330;
  S();X.globalCompositeOperation='lighter';const g=X.createLinearGradient(tx,ty,hx,hy);g.addColorStop(0,'rgba(255,120,30,0)');g.addColorStop(.7,'rgba(255,170,60,.55)');g.addColorStop(1,'rgba(255,245,210,1)');
  X.strokeStyle=g;X.lineCap='round';X.lineWidth=46;X.beginPath();X.moveTo(tx,ty);X.lineTo(hx,hy);X.stroke();X.lineWidth=16;X.strokeStyle='rgba(255,255,240,.9)';X.beginPath();X.moveTo(lerp(tx,hx,.6),lerp(ty,hy,.6));X.lineTo(hx,hy);X.stroke();
  glowC(hx,hy,260+30*sin(t*20),'rgba(255,190,90,.75)');glowC(hx,hy,80,'rgba(255,255,255,1)');
  for(let i=0;i<26;i++){const q=(t*1.7+R(i))%1;const sx=lerp(hx,tx,q*.9)+(R(i+3)-.5)*90*q,sy=lerp(hy,ty,q*.9)+(R(i+8)-.5)*90*q+q*60;X.globalAlpha=1-q;circ(sx,sy,3+R(i)*5,'#ffc46b',0)}RS()}
function impact(t,bi){const tb=bi.tb;const cx=W*.5,cy=H*.68;
  if(tb<1.4){S();X.globalCompositeOperation='lighter';const r=eo(tb/1.1)*1400;X.globalAlpha=1-tb/1.4;X.lineWidth=40*(1-tb/1.4)+4;X.strokeStyle='#ffb35c';X.beginPath();X.ellipse(cx,cy,r,r*.32,0,0,TAU);X.stroke();RS()}
  S();for(let i=0;i<70;i++){const a=-PI*(.1+R(i)*.8),sp=500+R(i+4)*1300;const tt=tb;const x=cx+cos(a)*sp*tt,y=cy+sin(a)*sp*tt+900*tt*tt;if(y>H+20)continue;X.globalAlpha=cl(1-tb/2.2);circ(x,y,4+R(i+2)*10,i%3?'#c79a5c':'#6b4a2a',0)}RS();
  dust(t,cl(1-tb/4)*1.3);if(tb<.25)grade('#fff',.85*(1-tb/.25))}
function dust(t,k=1){S();for(let i=0;i<16;i++){const x=R(i+60)*W,y=H+60-((t*40+R(i)*300)%420);X.globalAlpha=.22*k;glowC(x,y,180+R(i+2)*160,'rgba(214,178,128,.9)')}RS()}
function speed(t){S();X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=3;for(let i=0;i<36;i++){const a=R(i)*TAU+t*.2;const r0=500+((t*1800+R(i+5)*600)%600);X.beginPath();X.moveTo(W/2+cos(a)*r0,H/2+sin(a)*r0);X.lineTo(W/2+cos(a)*(r0+260),H/2+sin(a)*(r0+260));X.stroke()}RS()}
function shatter(t,bi){const tb=bi.tb;if(tb>1.6)return;S();X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=4;const cx=W*.5,cy=H*.45;for(let i=0;i<14;i++){const a=i/14*TAU+R(i)*.3;const L1=eo(tb/.15)*(300+R(i+3)*700);X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+cos(a)*L1*.5+(R(i+9)-.5)*40,cy+sin(a)*L1*.5);X.lineTo(cx+cos(a)*L1,cy+sin(a)*L1);X.globalAlpha=cl(1-(tb-.6)/.8);X.stroke()}
  if(tb>.45){for(let i=0;i<22;i++){const a=R(i+20)*TAU,d=120+R(i+30)*500,q=tb-.45;const x=cx+cos(a)*d+cos(a)*q*300,y=cy+sin(a)*d+q*q*1400;X.save();X.translate(x,y);X.rotate(q*6*(R(i)-.5));X.globalAlpha=cl(1-q/1.1)*.8;X.fillStyle='rgba(220,240,255,.55)';X.beginPath();X.moveTo(0,-30);X.lineTo(26,18);X.lineTo(-22,24);X.closePath();X.fill();X.stroke();X.restore()}}
  RS();if(tb<.1)grade('#fff',.5)}
function sun(t){S();X.globalCompositeOperation='lighter';glowC(W*.82,H*.08,700,'rgba(255,214,150,.45)');glowC(W*.82,H*.08,160,'rgba(255,250,230,.7)');X.globalAlpha=.25;for(let i=1;i<4;i++)circ(W*.82-i*260,H*.08+i*160,30+i*18,'rgba(255,220,170,.5)',0);RS()}
function vignette(k=.5){const g=X.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*1.05);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(25,12,0,${k})`);X.fillStyle=g;X.fillRect(0,0,W,H)}
function grade(c,a){S();X.fillStyle=c;X.globalAlpha=a;X.fillRect(0,0,W,H);RS()}
function warm(){S();X.globalCompositeOperation='soft-light';X.fillStyle='rgba(255,165,70,.32)';X.fillRect(0,0,W,H);RS()}
function grain(t){S();X.globalAlpha=.05;X.globalCompositeOperation='overlay';const ox=Math.floor(R(Math.floor(t*30))*256),oy=Math.floor(R(Math.floor(t*30)+.5)*256);X.translate(-ox,-oy);X.fillStyle=X.createPattern(GRAIN,'repeat');X.fillRect(0,0,W+256,H+256);RS()}
function pinAt(x,y,tb,lbl){if(tb<0)return;const k=pop(tb,.1,.45);if(k<=0)return;S();X.translate(x,y);X.globalAlpha=.6*cl(1-((tb*1.2)%1));X.strokeStyle='#ff4d2e';X.lineWidth=6;X.beginPath();X.ellipse(0,0,30+((tb*1.2)%1)*90,(30+((tb*1.2)%1)*90)*.4,0,0,TAU);X.stroke();X.globalAlpha=1;X.translate(0,-(1-k)*200);X.scale(k,k);
  X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=14;X.fillStyle='#ff3b1f';X.beginPath();X.moveTo(0,0);X.bezierCurveTo(-34,-46,-44,-70,-44,-92);X.arc(0,-92,44,PI,0);X.bezierCurveTo(44,-70,34,-46,0,0);X.fill();X.shadowBlur=0;circ(0,-92,17,'#fff',0);RS()}
function route(pts,bi){const [x1,y1]=toScr(pts[0],pts[1]),[x2,y2]=toScr(pts[2],pts[3]);const p=eio(cl((bi.tb-.2)/max(1,bi.dur*.75)));const mx=(x1+x2)/2+(y2-y1)*.18,my=(y1+y2)/2-(x2-x1)*.18;
  const Q=s=>[(1-s)*(1-s)*x1+2*(1-s)*s*mx+s*s*x2,(1-s)*(1-s)*y1+2*(1-s)*s*my+s*s*y2];
  S();X.lineCap='round';X.setLineDash([26,20]);X.lineDashOffset=-bi.tb*60;X.lineWidth=12;X.strokeStyle='rgba(0,0,0,.35)';X.beginPath();for(let s=0;s<=p;s+=.01){const q=Q(s);s?X.lineTo(q[0]+4,q[1]+5):X.moveTo(q[0]+4,q[1]+5)}X.stroke();
  X.strokeStyle='#ff8a3d';X.lineWidth=10;X.beginPath();for(let s=0;s<=p;s+=.01){const q=Q(s);s?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])}X.stroke();X.setLineDash([]);
  circ(x1,y1,16,'#fff',5,'#ff8a3d');const h=Q(p);circ(h[0],h[1],20,'#ff3b1f',6,'#fff');RS();if(p>.97)pinAt(x2,y2,(bi.tb-.2)-max(1,bi.dur*.75),'')}
// ---------- text layer (one at a time) ----------
function kwPill(txt,tb){const k=pop(tb,.12,.4);if(k<=0)return;const w=min(1600,TW(txt,66)+130);at(0,W/2,968,k,()=>{X.shadowColor='rgba(0,0,0,.4)';X.shadowBlur=24;box(-w/2,-62,w,124,62,'#FFD23F',0);X.shadowBlur=0;box(-w/2,-62,w,124,62,null,7,'#14161a');TF(txt,0,5,66,w-80,'#14161a')})}
function sticker(txt,tb){const k=pop(tb,.05,.3);if(k<=0)return;const wob=sin(tb*9)*.03*cl(1-tb);at(0,W/2,H*.5,k*(1+.04*sin(tb*6)),()=>{T(txt,0,0,190,'#FFD23F',26,'#14161a')},-.06+wob)}
function dateStamp(txt,tb){const k=pop(tb,.15,.45);if(k<=0)return;const w=TW(txt,92)+140;at(0,W/2,920,k,()=>{X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=30;box(-w/2,-80,w,160,24,'rgba(20,14,8,.82)',0);X.shadowBlur=0;box(-w/2,-80,w,160,24,null,5,'#FFD23F');T(txt,0,6,92,'#FFD23F')})}
function counter(arg,tb){const [n,unit]=[+arg.split(':')[0],arg.split(':').slice(1).join(':')];const p=eo(cl((tb-.15)/1.1));const v=Math.round(n*p);const k=pop(tb,.05,.35);
  at(0,W/2,870,k,()=>{X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=30;T(ar(v),0,0,200,'#fff',22,'#14161a');X.shadowBlur=0;T(unit,0,150,64,'#FFD23F',14,'#14161a')})}
function chapterCard(title,lt,dur){if(!title||lt>dur)return;const a=cl(lt/.15)*cl((dur-lt)/.25);S();X.globalAlpha=a*.55;X.fillStyle='#120a04';X.fillRect(0,0,W,H);RS();
  const k=pop(lt,.05,.4);at(0,W/2,H/2-20,k,()=>{T(title,0,0,150,'#fff',18,'#14161a');box(-160,90,320,16,8,'#FFD23F',0)},0,a)}
// ---------- سرّود (right side only) ----------
function cstate(t,md,bi){const a=ampAt(t),a2=ampAt(t-.08);let m='smile',open=1;
  if(a>.1){m='talk';open=cl((a+a2)/1.4)*(md==='whispers'?.5:md==='surprised'?1.3:1)}else if(md==='sad')m='sad';else if(md==='surprised')m='o';
  const blink=((t+.37)%3.7)<.13||((t+1.9)%9.1)<.12;const G=['explain','point','open2','explain','think','shrug'];let P=POSE[md==='excited'?'cheer':md==='surprised'?'open2':G[(bi.b)%G.length]];
  P={back:[...P.back],front:[...P.front]};P.front[1]+=sin(t*2.1)*(5+10*a);P.back[1]-=sin(t*1.7+1)*(5+8*a);
  const brow=md==='surprised'?12:md==='excited'?6:md==='sad'?-4:0;
  return {m,open,blink,lx:sin(t*.7)*4,ly:0,brow,back:P.back,front:P.front,tilt:sin(t*1.3)*1.4,bob:sin(t*2.6)*3-a*5,htilt:sin(t*.9)*3}}
function drawSard(t,bi,md){const k=eo(bi.tb/.4);sarood(lerp(2250,1660,k),1250,1.0,cstate(t,md,bi))}
// ---------- story render ----------
function drawStory(t,s){const bi=beatOf(s,t),lt=t-s.s,md=moodOf(s,bi);const list=SH[s.id];const sh=list[min(bi.b,list.length-1)];
  let cam=camFor(sh,bi,t);let shk=0;if(fxHas(sh,'shake'))shk=bi.tb<.7?(1-bi.tb/.7)*.5:0;if(fxHas(sh,'impact'))shk=max(shk,bi.tb<1.6?1-bi.tb/1.6:0);
  S();if(shk){X.translate(sin(t*53)*22*shk,cos(t*47)*16*shk)}
  // whip-in on chapter start
  
  X.fillStyle='#000';X.fillRect(-40,-40,W+80,H+80);
  if(fxHas(sh,'real'))drawCard(sh[0],[.5,.5,lerp(1,1.06,bi.bp)],t,bi);else drawPhoto(sh[0],cam);
  RS();
  warm();
  if(fxHas(sh,'night'))grade('#0b1d3a',.18);
  if(fxHas(sh,'stars'))stars(t);
  if(fxHas(sh,'heat')){S();X.globalCompositeOperation='soft-light';X.fillStyle='rgba(255,120,30,.35)';X.fillRect(0,0,W,H);RS()}
  if(fxHas(sh,'sun'))sun(t);
  const sp=fxArg(sh,'spark');if(sp){const [x,y]=toScrAny(sp[0],sp[1])}
  const rt=fxArg(sh,'route');if(rt)route(rt,bi);
  const pn=fxArg(sh,'pin');if(pn){const [x,y]=toScr(pn[0],pn[1]);pinAt(x,y,bi.tb,'')}
  if(fxHas(sh,'fire'))fire(t,bi);
  if(fxHas(sh,'sand'))sand(t);
  if(fxHas(sh,'dust'))dust(t,.9);
  if(fxHas(sh,'speed'))speed(t);
  if(fxHas(sh,'impact'))impact(t,bi);
  if(fxHas(sh,'shatter'))shatter(t,bi);
  vignette(.38);
  if(fxHas(sh,'real')){S();box(W-430,40,380,84,42,'#e11d1d',0);T('لقطة حقيقية',W-240,86,46,'#fff');RS()}
  if(fxHas(sh,'side')){S();X.fillStyle=lg(W*.45,0,W,0,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.45)']]);X.fillRect(0,0,W,H);RS();drawSard(t,bi,md)}
  if(fxHas(sh,'flash')&&bi.tb<.2)grade('#fff',.75*(1-bi.tb/.2));
  if(bi.b>0&&bi.tb<.12)grade('#000',.25*(1-bi.tb/.12));
  // ONE text layer
  const card=s.kind==='item'&&lt<1.35;
  if(card)chapterCard(s.title,lt,1.35);
  else{const tx=sh[4]||'';const tb=bi.b===0&&s.kind==='item'?bi.tb-1.35:bi.tb;
    if(tx.startsWith('date:'))dateStamp(tx.slice(5),tb);else if(tx.startsWith('cnt:'))counter(tx.slice(4),tb);else if(tx.startsWith('stk:'))sticker(tx.slice(4),tb);else if(tx)kwPill(tx,tb)}
  grain(t)}
function bgWhite(t){X.fillStyle=BG;X.fillRect(0,0,W,H);S();X.globalAlpha=.07;for(let i=0;i<18;i++){const x=(R(i)*W+t*14*(R(i+3)+.3))%(W+100)-50,y=R(i+50)*H;circ(x,y,16+R(i+9)*30,ACC,0)}RS()}
function subBtn2(x,y,s,on){S();X.translate(x,y);X.scale(s,s);box(-230,-70,460,140,70,on?'#64748b':'#ef4444',7);T(on?'مشترك':'اشترك',0,4,64,'#fff');RS()}
function drawEndscreen(t,s){const lt=t-s.s;bgWhite(t);
  at(0,960,110,pop(lt,.1),()=>T('شكرًا إنك كملت للنهاية!',0,0,70,ACC));
  S();X.globalAlpha=.5;box(90,300,720,405,30,'#e7e0d4',0);circ(1240,500,140,'#e7e0d4',0);RS();
  T('شاهد كمان',450,760,44,L,0);
  at(0,800,960,pop(lt,.6),()=>likeBtn(0,0,.8,lt>2.5));at(0,1080,960,pop(lt,.8),()=>subBtn2(0,0,.62,lt>3.5));
  sarood(1660,1235,.95,cstate(t,'happy',{b:0,tb:lt,bp:0}));
  const fo=cl((lt-(s.e-s.s-1.2))/1.2);if(fo>0){S();X.globalAlpha=fo;X.fillStyle='#000';X.fillRect(0,0,W,H);RS()}}
function mark(){S();X.globalAlpha=.85;T('سَرد',90,1035,34,'#fff',6,'#14161a');RS()}
function render(t){const s=segAt(t);X.setTransform(1,0,0,1,0,0);X.direction='rtl';
  if(s.kind==='endscreen')drawEndscreen(t,s);else if(t>=s.e)drawStory(s.e-.01,s);else drawStory(t,s);
  if(s.kind!=='endscreen')mark()}
function frame(t,q){render(t);return C.toDataURL('image/jpeg',q||.9).split(',')[1]}
function events(){const ev=[];for(const s of SEGS){if(s.kind==='endscreen'){ev.push([s.s,'end']);continue}const list=SH[s.id];if(s.kind==='item')ev.push([s.s,'chapter']);
  (s.beats||[]).forEach((b,i)=>{const sh=list[min(i,list.length-1)];const f=sh[3]+' ';const tx=sh[4]||'';const t0=(i===0&&s.kind==='item')?b+1.35:b;
   if(i>0)ev.push([b,'cut']);
   if(f.includes('impact '))ev.push([b,'boom']);if(f.includes('fire '))ev.push([b,'fire']);if(f.includes('flash '))ev.push([b,'hit']);if(f.includes('punch '))ev.push([b,'punch']);if(f.includes('shake ')&&!f.includes('impact'))ev.push([b,'rumble']);
   if(f.includes('shatter '))ev.push([b,'glass']);if(f.includes('spark:'))ev.push([b+.2,'twinkle']);if(f.includes('route:'))ev.push([b+.2,'swoosh']);if(f.includes('pin:'))ev.push([b+.1,'pin']);if(f.includes('sand '))ev.push([b,'wind']);
   if(tx.startsWith('stk:'))ev.push([t0,'stk']);else if(tx.startsWith('cnt:'))ev.push([t0+.15,'count']);else if(tx.startsWith('date:'))ev.push([t0+.15,'type']);else if(tx)ev.push([t0+.12,'pop'])})}
 return ev}
