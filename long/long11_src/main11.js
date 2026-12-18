// long11 «السعودية ٢–١ الأرجنتين» — motion engine v11: AI stills with in-scene motion + drawn match re-enactments
let TL,SEGS,FPS;const ACC='#1f9d55',YEL='#FFD23F';
const IM={},IMD={};
const AD='٠١٢٣٤٥٦٧٨٩';const ar=n=>String(n).replace(/[0-9]/g,d=>AD[d]);
// ---------------- shot table ----------------
// shot = [scene, fx, text]  scene: 'img:<key>' or 'mg:<event>' or 'card:<kind>'
// text prefixes: date: / cnt:n:unit / stk: (big sticker) / real: (لقطة حقيقية) / plain = key point pill
const SH={
cold:[[['mg:siege','sb:2:1:90','الدقايق الأخيرة'],['img:stadium','crowd flash','٨٨ ألف… واقفين']],['img:fansksa2','crowd','قلوب تدق…'],['mg:siege2','sb:2:1:90','هجمة ورا هجمة'],['mg:whistle0','sb:2:1:90','آخر هجمة…'],['mg:whistle','sb:2:1:90 conf','stk:فازت!'],['img:trophy','shine','بطل العالم… بعدها بأسابيع'],['card:vs','','كيف صار هذا؟'],['card:rank','','ما خسر من ٣ سنين'],['img:stadium2','crowd flash','لحظة بلحظة'],['img:locker','dust','غرفة الملابس…'],['img:tunnel','walk','خلك معي']],
before:[['img:lusail','walk',''],['img:lusail2','walk','date:نوفمبر ٢٠٢٢ – قطر'],['card:vs','','أول مباراة… ضد مين؟'],['img:fansarg','crowd','ضد الأرجنتين!'],['mg:kick','','فريق ميسي!'],['card:streak','','cnt:36:مباراة بدون خسارة'],['card:rank2','',''],['card:rank3','',''],[['img:tv','tvglow','«النتيجة معروفة»'],['img:tv2','tvglow','٣؟ ٥؟']],['img:fansksa','crowd','بس فيه ناس… مصدقين']],
history:[['img:retro','grain2',''],'=',[['img:retro','grain2','date:كاس العالم ١٩٩٤'],['mg:solo','','سعيد العويران'],['mg:solo2','','لاعب… ورا لاعب!'],['img:stadium2','crowd flash','من أشهر أهداف التاريخ']],['card:r16','','دور الستة عشر'],['card:years','','سنين… من الدور الأول'],['card:five','','٢٠١٨: خسارة بخمسة'],['img:fansksa2','crowd','الكل كان خايف'],['img:stadium','crowd flash','بس هالمرة… مختلفة']],
stadium:[['img:lusail2','walk sun','date:الثلاثاء ٢٢ نوفمبر'],['img:fansksa','walk','الجماهير من بدري'],['img:fansksa2','crowd','أعلام خضرا!'],['img:stadium2','crowd flash','أطفال… وطبول'],['img:fansarg','crowd','الأزرق السماوي والأبيض'],['img:lusail','walk sun','ملعب لوسيل'],['card:crowd','','cnt:88012:متفرج'],[['img:locker','dust','غرفة الملابس'],['img:coachbk2','dust','أصعب يوم…']]],
coach:[['img:coachbk','dust','هيرفي رونار'],['img:board2','dust','مدرب فرنسي… قلبه أخضر'],['img:tunnel','walk','ما كان نجم كبير'],['card:england','','نادي صغير… ما نجح'],['img:coachbk2','dust','ما استسلم'],['card:africa','','بطل أفريقيا ×٢'],['img:board','dust','خطة جريئة!'],['img:locker2','dust','لو فشلت…'],['card:quote','','']],
kickoff:[['mg:kick','sb:0:0:0','stk:انطلقت!'],['mg:attack','sb:0:0:3','الأرجنتين تهاجم'],['mg:siege2','sb:0:0:7','تمريرة… تسديدة!'],['mg:var0','sb:0:0:10','الدقيقة ١٠'],['mg:var','sb:0:0:10','تقنية الفيديو'],['mg:penspot','sb:0:0:10','ضربة جزاء!'],['card:shirt','','مسك الفانيلة داخل المنطقة'],['mg:pen0','sb:0:0:10','ومين يسددها؟'],['mg:pen1','sb:0:0:10','ميسي'],['mg:pen2','sb:0:0:10 netcam',''],['img:fansarg','crowd','الأرجنتين ١ – ٠'],[['img:fansksa2','dim','الجماهير سكتت…'],['img:tv2','tvglow','«بدينا…»']]],
offside:[['mg:line0','sb:0:1:15','stk:خطة رونار'],['card:offside','','وش هو التسلل؟'],['card:offside2','','ورا آخر مدافع = ما ينحسب'],['img:board','dust','«لا ترجعون!»'],['mg:line','sb:0:1:18','كلكم… في خط واحد!'],['mg:off1','sb:0:1:22','الدقيقة ٢٢ – ميسي'],['mg:flag','sb:0:1:22','stk:تسلل!'],['mg:off2','sb:0:1:27','الدقيقة ٢٧ – لاوتارو'],['mg:freeze2','sb:0:1:27','stk:تسلل!'],['mg:off3','sb:0:1:35','الدقيقة ٣٥'],['mg:freeze3','sb:0:1:35','stk:تسلل ×٣'],['card:three','','٣ أهداف ملغية!'],['mg:line','sb:0:1:40','سور يتحرك']],
half:[['mg:ht','sb:0:1:45','نهاية الشوط الأول'],['card:shots','','ولا تسديدة!'],['img:locker2','dust','وش تحس؟'],'=',['img:locker','dust','اللحظة اللي انتشرت']],
speech:[['img:coachbk','dust','ما جلس'],['img:coachbk2','dust','صوته عالي'],['mg:kick','','«ميسي في نص الملعب»'],['card:phone','',''],['card:same','',''],'=',['img:locker2','dust','سكتوا…'],['img:tunnel','walk','بوجيه ثانية']],
cta:[['card:like','',''],['card:where','','وين كنت أنت؟']],
goal1:[['mg:press','sb:0:1:46','الشوط الثاني'],['mg:press','sb:0:1:47','ضغط… ركض'],['mg:g1a','sb:0:1:48','الدقيقة ٤٨'],[['mg:g1b','sb:0:1:48','يتردد لحظة…'],['mg:g1c','sb:0:1:48','صالح الشهري']],['mg:g1d','sb:1:1:48 netcam','stk:جوووول!'],'=','=',[['img:stadium','crowd conf flash','الجماهير تنط!'],['img:fansarg','','أيديهم على روسهم']],['card:score11','','ما كانت إلا البداية']],
goal2:[['mg:g2a','sb:1:1:53','الدقيقة ٥٣'],['mg:g2b','sb:1:1:53','سالم الدوسري'],[['mg:g2c','sb:1:1:53','يتخطى… ويلف'],['mg:g2d','sb:1:1:53','بيمينه… تلف!']],['mg:g2e','sb:2:1:53 netcam','stk:جوووول!'],'=',['mg:g2f','sb:2:1:53','ما لحقها!'],['img:stadium2','crowd conf flash','من أجمل أهداف كاس العالم'],['card:motm','','أفضل لاعب في المباراة']],
siege:[['mg:siege','sb:2:1:58','أطول ٤٠ دقيقة'],['mg:siege2','sb:2:1:61','بكل قوتها!'],[['mg:attack','sb:2:1:62','عرضيات… تسديدات'],['mg:gk','sb:2:1:62','محمد العويس']],['mg:save1','sb:2:1:63','stk:صدّها!'],['mg:save2','sb:2:1:70','والثانية… والثالثة'],['mg:block','sb:2:1:75','يرمون أجسامهم'],['card:cards','','cnt:6:بطاقات صفرا'],['card:clock','','ببطء… ببطء']],
injury:[['img:fansksa2','dim','لحظة خوّفت الكل'],['mg:high','sb:2:1:90','العويس + ياسر الشهراني'],['mg:collide','sb:2:1:90',''],['mg:down','sb:2:1:90','الملعب سكت'],['card:medic','','الطاقم الطبي'],['card:thumb','','رفع إبهامه'],['card:hero','','رجع للملاعب'],['img:fansksa','crowd','رمز للتضحية']],
whistle:[['card:clock2','','وقت بدل ضايع طويل'],['mg:siege','sb:2:1:99','تدافع بكل قلبها'],['mg:whistle0','sb:2:1:99','آخر هجمة…'],['mg:whistle','sb:2:1:99 conf','stk:النهاية!'],[['card:score','conf',''],['img:stadium','crowd conf flash','يبكي… يسجد… يركض']],['img:coachbk2','dust','يحضنهم واحد واحد']],
joy:[['img:street','cars','الشوارع انقلبت فرح!'],['img:street2','cars','الرياض… جدة… الدمام'],['img:fansksa2','crowd','حلا وقهوة… وأعلام'],['card:holiday','','إجازة يوم الأربعاء!'],['img:class','sun','ما فيه مدرسة!'],[['img:papers','dust','العالم كله يتكلم'],['card:headline','','']]],
twist:[['img:lusail2','walk','القصة ما خلصت'],['card:path','','وش صار للأرجنتين؟'],['img:trophy','shine','أبطال العالم!'],['card:date','','ملعب لوسيل'],['card:today','','اليوم بالضبط… قبل ٤ سنين'],['card:record','','ضد السعودية!'],['card:only','','الوحيد اللي غلبهم… منتخبنا']],
end:[['img:board','dust','وش نتعلم؟'],['img:tunnel','walk','الأسماء الكبيرة ما تلعب'],['card:lesson','',''],['card:ask','','أي لحظة تختار؟'],['card:pick','',''],'=','=',['card:sub','','اكتبها بالتعليقات']],
};
// ---------------- init ----------------
function init(tl){TL=tl;SEGS=tl.segs;FPS=tl.fps;C=document.getElementById('c');C.width=W;C.height=H;X=C.getContext('2d');
 for(const im of document.images){const k=im.id.slice(2);IM[k]=im;IMD[k]=[im.naturalWidth,im.naturalHeight]}
 GRAIN=document.createElement('canvas');GRAIN.width=GRAIN.height=256;const g=GRAIN.getContext('2d');const d=g.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);
 STB=document.createElement('canvas');STB.width=960;STB.height=300;const sg=STB.getContext('2d');sg.filter='blur(5px) brightness(.55) saturate(1.2)';sg.drawImage(IM['stadium'],0,0,1920,560,0,0,960,300);
}
let GRAIN,STB;
function segAt(t){for(const s of SEGS)if(t>=s.s&&t<s.e)return s;if(t<SEGS[0].s)return SEGS[0];for(let i=SEGS.length-1;i>=0;i--)if(t>=SEGS[i].s)return SEGS[i];return SEGS[0]}
function beatOf(s,t){let b=0;const B=s.beats||[s.s];for(let i=0;i<B.length;i++)if(t>=B[i]-0.05)b=i;const st=B[b],en=b+1<B.length?B[b+1]:s.e;return {b,tb:t-st,bp:cl((t-st)/max(.1,en-st)),dur:en-st}}
function fxHas(fx,k){return (' '+fx+' ').includes(' '+k+' ')||fx.split(' ').some(f=>f.startsWith(k+':'))}
function fxArg(fx,k){const f=fx.split(' ').find(f=>f.startsWith(k+':'));return f?f.slice(k.length+1).split(':').map(Number):null}
// ---------------- photo scenes with in-scene motion ----------------
function camOf(key,bi){const h=R(key.length*7+bi.b*3);const p=eio(cl(bi.tb/max(2,bi.dur)));const z0=1.04,z1=1.13;const dx=(h-.5)*.06;return [.5+dx*(1-p)-dx*p*.3,.5+(R(bi.b+11)-.5)*.04,lerp(z0,z1,p)]}
function photoRect(key,cam){const [iw,ih]=IMD[key];const cover=max(W/iw,H/ih);const s=cover*cam[2];const vw=W/s,vh=H/s;let sx=cl(cam[0]*iw-vw/2,0,iw-vw),sy=cl(cam[1]*ih-vh/2,0,ih-vh);return {sx,sy,s,vw,vh,iw,ih}}
function drawPhoto(key,cam,t,fx){const r=photoRect(key,cam);const img=IM[key];
 if(fxHas(fx,'crowd')){ // lower 55% of the frame: column strips bobbing like a jumping crowd
  const y0=H*.45;const sh0=y0/r.s;X.drawImage(img,r.sx,r.sy,r.vw,sh0,0,0,W,y0);
  const n=64,cw=W/n;for(let i=0;i<n;i++){const ph=R(i*3.1);const bob=max(0,sin(t*(7+ph*3)+ph*9))*sin(t*1.7+i*.4)*7;const sx=r.sx+(i*cw)/r.s;X.drawImage(img,sx,r.sy+sh0,cw/r.s+.5,r.vh-sh0,i*cw,y0-bob,cw+1,H-y0+12)}
 }else if(fxHas(fx,'walk')){ // people band drift: lower third slides slowly sideways, parallax against background
  const y0=H*.62;const sh0=y0/r.s;X.drawImage(img,r.sx,r.sy,r.vw,sh0,0,0,W,y0);const off=(t*16)%60;
  X.drawImage(img,r.sx,r.sy+sh0,r.vw,r.vh-sh0,-off*.0-6+sin(t*.8)*6,y0,W+12,H-y0);
 }else X.drawImage(img,r.sx,r.sy,r.vw,r.vh,0,0,W,H);
 
 if(fxHas(fx,'flash'))flashes(t);
 if(fxHas(fx,'cars')){carLights(t);fireworks(t)}
 if(fxHas(fx,'dust'))motes(t);
 if(fxHas(fx,'tvglow'))tvGlow(t);
 if(fxHas(fx,'shine'))shine(t);
 if(fxHas(fx,'sun'))sunRays(t);
 if(fxHas(fx,'grain2')){S();X.globalCompositeOperation='multiply';X.fillStyle='rgba(235,205,150,.35)';X.fillRect(0,0,W,H);RS();scratches(t)}
 if(fxHas(fx,'dim')){S();X.fillStyle='rgba(0,0,0,.35)';X.fillRect(0,0,W,H);RS()}
}
function flags(t){for(let i=0;i<7;i++){const bx=(R(i+20)*W*1.1)-40,by=H*(.55+R(i+3)*.35);const s=.8+R(i+8)*.7;S();X.translate(bx,by);X.scale(s,s);X.strokeStyle='#ddd';X.lineWidth=5;X.beginPath();X.moveTo(0,0);X.lineTo(-8,-260);X.stroke();
 X.beginPath();const fw=200,fh=120;for(let k=0;k<=20;k++){const u=k/20;X.lineTo(-8+u*fw,-260+sin(t*6+u*5+i)*14*u)}for(let k=20;k>=0;k--){const u=k/20;X.lineTo(-8+u*fw,-260+fh+sin(t*6+u*5+i+.4)*14*u)}X.closePath();X.fillStyle=i%3==2?'#f4f4f4':'#127a3e';X.fill();RS()}}
function flashes(t){S();X.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const k=Math.pow(max(0,sin(t*(2+R(i)*3)+i*7)),40);if(k<.05)continue;const x=R(i+100)*W,y=H*(.3+R(i+200)*.35);X.globalAlpha=k;glowC(x,y,26,'rgba(255,255,255,.95)')}RS()}
function glowC(x,y,r,c){X.fillStyle=rg(x,y,r,[[0,c],[1,'rgba(0,0,0,0)']]);X.fillRect(x-r,y-r,2*r,2*r)}
function carLights(t){S();X.globalCompositeOperation='lighter';for(let i=0;i<18;i++){const sp=180+R(i)*260;const dir=i%2?1:-1;const y=H*(.66+R(i+5)*.22);const x=((R(i+9)*W+t*sp*dir)%(W+400)+W+400)%(W+400)-200;const col=dir>0?'rgba(255,60,40,.9)':'rgba(255,240,200,.95)';glowC(x,y,40,col);glowC(x+50*dir,y,40,col);
 if((Math.floor(t*3+i)%4)==0){X.globalAlpha=.5;glowC(x+25,y-30,70,'rgba(255,200,90,.8)')}X.globalAlpha=1}RS()}
function fireworks(t){S();X.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const per=2.2+R(i)*1.2;const ph=((t+R(i+4)*per)%per)/per;const cx=W*(.15+R(i+9)*.7),cy=H*(.12+R(i+13)*.25);const col=['rgba(80,255,140,.9)','rgba(255,220,120,.9)','rgba(255,255,255,.9)'][i%3];if(ph>.75)continue;const rr2=eo(ph/.75)*170;X.globalAlpha=1-ph/.75;for(let k=0;k<26;k++){const a=k/26*TAU;glowC(cx+cos(a)*rr2,cy+sin(a)*rr2+ph*40,7,col)}}RS()}
function motes(t){S();X.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const x=(R(i)*W+t*(10+R(i+1)*25))%W,y=(R(i+2)*H-t*(6+R(i+4)*12)+H*5)%H;X.globalAlpha=.25+.25*sin(t+i);glowC(x,y,4+R(i+5)*5,'rgba(255,230,180,.9)')}RS()}
function tvGlow(t){const k=.12+.1*sin(t*9)+.06*sin(t*23);S();X.globalCompositeOperation='lighter';X.globalAlpha=k;glowC(W*.5,H*.4,900,'rgba(120,200,255,.8)');RS()}
function shine(t){const p=((t*.35)%1.6)-.3;S();X.globalCompositeOperation='lighter';const x=p*W;const g=X.createLinearGradient(x-200,0,x+200,0);g.addColorStop(0,'rgba(255,240,200,0)');g.addColorStop(.5,'rgba(255,240,200,.28)');g.addColorStop(1,'rgba(255,240,200,0)');X.fillStyle=g;X.save();X.transform(1,0,-.4,1,0,0);X.fillRect(x-200,0,400+H,H);X.restore();RS()}
function sunRays(t){S();X.globalCompositeOperation='lighter';X.globalAlpha=.35+.08*sin(t*.7);glowC(W*.85,H*.05,700,'rgba(255,215,150,.6)');RS()}
function scratches(t){S();X.strokeStyle='rgba(60,40,20,.35)';X.lineWidth=2;for(let i=0;i<5;i++){if(R(Math.floor(t*12)+i)<.5)continue;const x=R(Math.floor(t*12)*3+i)*W;X.beginPath();X.moveTo(x,0);X.lineTo(x+10,H);X.stroke()}RS()}
// ---------------- pitch engine (pseudo-3D broadcast camera) ----------------
const KSA={shirt:'#f5f5f2',trim:'#127a3e',shorts:'#127a3e',num:'#127a3e'},ARG={shirt:'stripe',trim:'#74b9e8',shorts:'#1b1f2a',num:'#1b1f2a'},GKK={shirt:'#ff8a1f',trim:'#222',shorts:'#222',num:'#222'},GKA={shirt:'#9be15d',trim:'#222',shorts:'#222',num:'#222'},REF={shirt:'#e5243b',trim:'#111',shorts:'#111',num:'#111'};
let CAMP={cx:52,cy:34,z:1};
function proj(x,y,z=0){const d=(30+(68-y)*0.9)/CAMP.z;const k=1000/d;const dc=(30+(68-CAMP.cy)*0.9)/CAMP.z;const kc=1000/dc;return [W/2+(x-CAMP.cx)*k,H*.56+(18*k-18*kc)-z*k,k]}
function pitch(t){// sky/stands
 const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1a2e');g.addColorStop(.5,'#13283f');g.addColorStop(1,'#0b1a2e');X.fillStyle=g;X.fillRect(0,0,W,H);
 const [,fy]=proj(CAMP.cx,-3);const [,ny]=proj(CAMP.cx,71);
 // stands: blurred real stadium photo, panning with the camera, crowd shimmer
 const sx=-((CAMP.cx-52)*6)%200-200;X.drawImage(STB,sx,fy-560,W+420,560);
 S();X.globalCompositeOperation='lighter';for(let i=0;i<60;i++){const k=Math.pow(max(0,sin(t*(2+R(i)*3)+i*7)),30);if(k<.05)continue;X.globalAlpha=k*.8;glowC(R(i+3)*W,fy-40-R(i+9)*300,14,'rgba(255,255,255,.9)')}RS();
 X.fillStyle='#0d2238';X.fillRect(0,fy-12,W,14);
 // ad boards
 S();X.fillStyle='#103a5c';X.fillRect(0,fy-30,W,22);RS();
 // apron
 {const a=proj(-8,-4),b=proj(113,-4),c=proj(113,90),d=proj(-8,90);X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.lineTo(c[0],c[1]);X.lineTo(d[0],d[1]);X.closePath();X.fillStyle='#2b8336';X.fill();X.fillStyle='#2b8336';X.fillRect(0,max(a[1],0),W,H)}
 // grass with stripes
 for(let s=0;s<21;s++){const x0=s*5,x1=x0+5;const a=proj(x0,0),b=proj(x1,0),c=proj(x1,68),d=proj(x0,68);X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.lineTo(c[0],c[1]);X.lineTo(d[0],d[1]);X.closePath();X.fillStyle=s%2?'#2f8f3a':'#34a043';X.fill()}
 // outside pitch margins
 // lines
 X.strokeStyle='rgba(255,255,255,.85)';X.lineCap='round';
 const L2=(pts)=>{X.beginPath();pts.forEach((p,i)=>{const q=proj(p[0],p[1]);X.lineWidth=max(1.5,q[2]*.12);i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])});X.stroke()};
 L2([[0,0],[105,0],[105,68],[0,68],[0,0]]);L2([[52.5,0],[52.5,68]]);
 const circle=[];for(let i=0;i<=40;i++){const a=i/40*TAU;circle.push([52.5+cos(a)*9.15,34+sin(a)*9.15])}L2(circle);
 for(const side of[0,1]){const x0=side?105:0,sg=side?-1:1;L2([[x0,13.85],[x0+sg*16.5,13.85],[x0+sg*16.5,54.15],[x0,54.15]]);L2([[x0,24.85],[x0+sg*5.5,24.85],[x0+sg*5.5,43.15],[x0,43.15]]);const sp=proj(x0+sg*11,34);circ(sp[0],sp[1],max(2,sp[2]*.15),'#fff',0)}
 // goals
 for(const side of[0,1])goal(side?105:0,side?1:-1);
 // floodlight haze
 S();X.globalCompositeOperation='lighter';X.globalAlpha=.25;glowC(W*.2,fy-200,500,'rgba(255,255,255,.6)');glowC(W*.8,fy-200,500,'rgba(255,255,255,.6)');RS();
}
function goal(x,dir){const p=[[x,30.34,0],[x,30.34,2.44],[x,37.66,2.44],[x,37.66,0]].map(q=>proj(q[0],q[1],q[2]));const b=[[x+dir*2,30.34,0],[x+dir*2,30.34,1.6],[x+dir*2,37.66,1.6],[x+dir*2,37.66,0]].map(q=>proj(q[0],q[1],q[2]));
 S();X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=1;for(let i=0;i<=10;i++){const u=i/10;X.beginPath();X.moveTo(lerp(p[1][0],p[2][0],u),lerp(p[1][1],p[2][1],u));X.lineTo(lerp(b[1][0],b[2][0],u),lerp(b[1][1],b[2][1],u));X.lineTo(lerp(b[0][0],b[3][0],u),lerp(b[0][1],b[3][1],u));X.stroke()}
 X.strokeStyle='#fff';X.lineWidth=max(3,p[0][0]?proj(x,34)[2]*.12:3);X.beginPath();X.moveTo(p[0][0],p[0][1]);X.lineTo(p[1][0],p[1][1]);X.lineTo(p[2][0],p[2][1]);X.lineTo(p[3][0],p[3][1]);X.stroke();RS()}
function player(x,y,kit,num,t,run=1,face=1,pose=''){const [sx,sy,k]=proj(x,y);const s=k*1.6/40;if(sx<-100||sx>W+100)return;S();X.translate(sx,sy);X.scale(s,s);
 // shadow
 X.fillStyle='rgba(0,0,0,.28)';X.beginPath();X.ellipse(0,0,26,8,0,0,TAU);X.fill();
 const ph=t*11*run+x;const lg=sin(ph)*22*run;let lift=0;if(pose==='jump')lift=40;if(pose==='kneel')lift=-30;
 X.translate(0,-lift);
 // legs
 X.strokeStyle='#e8c39e';X.lineWidth=9;X.lineCap='round';if(pose!=='kneel'){X.beginPath();X.moveTo(-6,-46);X.lineTo(-6-lg*.5,0);X.moveTo(6,-46);X.lineTo(6+lg*.5,0);X.stroke();X.fillStyle='#111';circ(-6-lg*.5,0,6,'#111',0);circ(6+lg*.5,0,6,'#111',0)}
 // shorts
 box(-15,-58,30,18,5,kit.shorts,0);
 // shirt
 rr(-17,-100,34,46,9);if(kit.shirt==='stripe'){S();X.clip();X.fillStyle='#fff';X.fillRect(-17,-100,34,46);X.fillStyle='#74b9e8';for(let i=-2;i<3;i++)X.fillRect(i*12-3,-100,7,46);RS()}else{X.fillStyle=kit.shirt;X.fill()}
 // arms
 X.strokeStyle=kit.shirt==='stripe'?'#74b9e8':kit.shirt;X.lineWidth=9;const ag=pose==='arms'?-70:pose==='jump'?-60:sin(ph+PI)*18*run;X.beginPath();X.moveTo(-15,-92);X.lineTo(-24,-66+ag*.4);X.moveTo(15,-92);X.lineTo(24,-66-(pose==='arms'||pose==='jump'?-ag*.4:ag*.4));X.stroke();
 // number (back view)
 if(num!=null){X.font='bold 22px AX';X.textAlign='center';X.textBaseline='middle';X.fillStyle=kit.num;X.fillText(String(num),0,-78)}
 // head (no face, generic) + hair
 circ(0,-112,11,'#d9a77c',0);X.fillStyle='#2a1c12';X.beginPath();X.arc(0,-114,11.5,PI,TAU);X.fill();
 RS()}
function ball(x,y,z,t){const [sx,sy,k]=proj(x,y,0);const [bx,by]=proj(x,y,z);const r=max(5,k*.38);X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(sx,sy,r,r*.4,0,0,TAU);X.fill();S();X.translate(bx,by-r);X.rotate(t*8);circ(0,0,r,'#fff',max(1,r*.12),'#222');X.fillStyle='#222';for(let i=0;i<5;i++){const a=i/5*TAU;circ(cos(a)*r*.55,sin(a)*r*.55,r*.18,'#222',0)}RS()}
function trail(pts){if(pts.length<2)return;S();X.strokeStyle='rgba(255,230,120,.75)';X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();pts.forEach((p,i)=>{const q=proj(p[0],p[1],p[2]||0);i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])});X.stroke();RS()}
function bez(a,b,c,u){return [ (1-u)*(1-u)*a[0]+2*(1-u)*u*b[0]+u*u*c[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*b[1]+u*u*c[1],(1-u)*(1-u)*(a[2]||0)+2*(1-u)*u*(b[2]||0)+u*u*(c[2]||0)]}
function mv(a,b,u){return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)]}
// formations (Saudi defends the LEFT goal x=0 in first half view; we keep ARG attacking left the whole video for clarity)
function ksaBase(line=30){return [[1,4,34,GKK],[12,line,14],[5,line-1,27],[4,line-1,41],[13,line,54],[7,line+14,22],[23,line+12,34],[8,line+14,46],[10,line+26,16],[11,line+28,34],[9,line+26,52]]}
function argBase(){return [[23,100,34,GKA],[26,80,10],[13,82,26],[19,82,42],[3,80,58],[7,62,22],[5,64,36],[11,60,48],[10,44,30],[22,42,44],[21,45,14]]}
function drawTeams(t,ks,ag,extra=[]){const all=[];ks.forEach(p=>all.push([p[1],p[2],p[3]||KSA,p[0],p[4]??1,p[5]||'']));ag.forEach(p=>all.push([p[1],p[2],p[3]||ARG,p[0],p[4]??1,p[5]||'']));extra.forEach(e=>all.push(e));all.sort((a,b)=>a[1]-b[1]);for(const p of all)player(p[0],p[1],p[2],p[3],t,p[4],1,p[5])}
function jig(arr,t,amp=1.2){return arr.map((p,i)=>{const q=p.slice();q[1]+=sin(t*1.3+i)*amp;q[2]+=cos(t*1.1+i*2)*amp;return q})}
function offLine(x,col='#ffe14a',a=1){const p0=proj(x,0),p1=proj(x,68);S();X.globalAlpha=a;X.strokeStyle=col;X.lineWidth=6;X.shadowColor=col;X.shadowBlur=18;X.beginPath();X.moveTo(p0[0],p0[1]);X.lineTo(p1[0],p1[1]);X.stroke();RS()}
function ring(x,y,col,t){const [sx,sy,k]=proj(x,y);S();X.strokeStyle=col;X.lineWidth=5;X.globalAlpha=.6+.4*sin(t*8);X.beginPath();X.ellipse(sx,sy,k*1.3,k*.45,0,0,TAU);X.stroke();RS()}
function netFlash(tb,t0){const k=cl(1-(tb-t0)/.25);if(tb>t0&&k>0){S();X.fillStyle=`rgba(255,255,255,${k*.6})`;X.fillRect(0,0,W,H);RS()}}
function setCam(cx,cy,z){CAMP={cx,cy,z:z*1.4}}
// match scenes. u = local progress 0..1 across the beat, tb = seconds
function mg(ev,t,bi){const tb=bi.tb,u=cl(tb/max(1.5,bi.dur));let ks=ksaBase(),ag=argBase(),b=[52.5,34,0],extra=[];
 const ARGATK=(k)=>{ks=ksaBase(18);ag=argBase().map((p,i)=>i==0?p:[p[0],p[1]-50+k*4,p[2]]);};
 switch(ev){
 case 'kick':{setCam(lerp(52,48,u),34,1.05);ag=argBase().map(p=>[p[0],p[1]-6,p[2]]);ag[8]=[10,53,34];ag[9]=[22,53,37];const q=u<.3?mv([52.5,34],[53,37],u/.3):u<.6?mv([53,37],[64,36],(u-.3)/.3):mv([64,36],[60,48],(u-.6)/.4);b=[q[0],q[1],0];ag[6][1]=lerp(64,64,u);ks=ksaBase(32);break}
 case 'attack':case 'siege':case 'siege2':{ARGATK(ev==='siege2'?-1:0);setCam(lerp(36,26,u),34,1.15);const pts=[[40,20],[34,30],[28,14],[20,40],[14,30]];const n=pts.length-1;const s=min(n-1e-3,u*n);const i=Math.floor(s);const q=mv(pts[i],pts[i+1],eio(s-i));b=[q[0],q[1],ev==='siege2'&&i==2?sin((s-i)*PI)*3:0];ks=jig(ksaBase(14),t);break}
 case 'var0':case 'var':{setCam(lerp(30,22,u),40,1.2);ARGATK(0);extra.push([lerp(22,30,ev==='var'?u:0),lerp(40,64,ev==='var'?u:0),REF,null,ev==='var'?1:.2,''] );b=[11,36,0];break}
 case 'penspot':{setCam(18,34,1.5);ks=[[1,.5,34,GKK],[2,18,20],[3,19,26],[4,18,48],[5,19,52]];ag=[[10,14,36,ARG,.2],[7,20,44],[11,19,30]];extra.push([13,33,REF,null,.2,'arms']);b=[11,34,0];break}
 case 'pen0':case 'pen1':case 'pen2':{setCam(ev==='pen2'?8:16,34,ev==='pen2'?1.9:1.6);ks=[[1,.5,34+(ev==='pen2'?sin(u*PI)*-2.5:0),GKK,0]];ag=[[10,ev==='pen0'?lerp(16,14,u):13.5,ev==='pen0'?37:35.5,ARG,ev==='pen0'?.5:0]];const k=ev==='pen2'?eo(cl(tb/.5)):0;b=ev==='pen2'?[lerp(11,0,k),lerp(34,32,k),k*.8]:[11,34,0];if(ev==='pen2')netFlash(tb,.5);break}
 case 'line0':case 'line':{setCam(32,34,1.05);const k=eio(cl(u*1.4));ks=ksaBase(lerp(16,30,k));ag=argBase().map((p,i)=>i==0?p:[p[0],p[1]-28,p[2]]);b=[40,34,0];break}
 case 'off1':case 'off2':case 'off3':{const runner=ev==='off1'?10:22;setCam(lerp(36,16,u),34,1.2);const line=lerp(30,30,u);ks=ksaBase(line).map((p,i)=>i==0?[p[0],lerp(4,6,u),34+sin(u*4)*3,p[3]]:p);ag=argBase().map((p,i)=>i==0?p:[p[0],p[1]-30,p[2]]);const ri=runner==10?8:9;const st=[28,ev==='off3'?40:30],go=[10,ev==='off3'?38:32];const rp=mv(st,go,eio(u));ag[ri]=[runner,rp[0],rp[1]];const k=cl((u-.15)/.4);const pass=u<.15?[40,34]:mv([40,34],[rp[0]-1,rp[1]],k);const sh=cl((u-.6)/.25);b=sh>0?[lerp(rp[0]-1,0,sh),lerp(rp[1],33,sh),sh*1.5]:[pass[0],pass[1],0];if(u>.85)netFlash(tb,bi.dur*.85);break}
 case 'flag':case 'freeze2':case 'freeze3':{setCam(24,34,1.25);ks=ksaBase(30);ag=argBase().map((p,i)=>i==0?p:[p[0],p[1]-30,p[2]]);ag[ev==='flag'?8:9]=[ev==='flag'?10:22,27.8,32];b=[27.8,32,0];S();X.fillStyle='rgba(0,0,0,.25)';X.fillRect(0,0,W,H);RS();break}
 case 'ht':{setCam(52,34,.95);ks=ksaBase(30).map(p=>[p[0],lerp(p[1],52,eio(u)),lerp(p[2],66,eio(u)),p[3],.8]);ag=argBase().map(p=>[p[0],lerp(p[1],55,eio(u)),lerp(p[2],66,eio(u)),p[3],.8]);b=[52.5,34,0];break}
 case 'press':{setCam(lerp(58,64,u),34,1.1);ks=ksaBase(44).map(p=>[p[0],p[1]+6,p[2],p[3]]);ag=argBase();const q=mv([78,30],[70,44],u);b=[q[0],q[1],0];ks[9]=[11,lerp(68,74,u),lerp(32,40,u)];ks[8]=[10,lerp(64,68,u),lerp(20,26,u)];break}
 case 'g1a':case 'g1b':case 'g1c':case 'g1d':{const tt={g1a:0,g1b:1,g1c:2,g1d:3}[ev];const U=(tt+u)/4;setCam(lerp(70,92,eio(U)),34,lerp(1.1,1.5,U));ks=ksaBase(46);ag=argBase();const sp=mv([66,40],[86,36],cl(U*2.2));ks[9]=[11,sp[0],sp[1]];ag[2]=[13,lerp(84,88,U),lerp(30,34,U),ARG,tt==1?0:.6];const sh=cl((U-.62)/.18);b=sh>0?[lerp(sp[0]+1,105,sh),lerp(sp[1],38.5,sh),0]:[sp[0]+1,sp[1]+.3,0];if(tt==3)ag[0]=[23,104,lerp(34,32,cl(u*2)),GKA,0,'jump'];if(tt==3&&sh>=1)netFlash(tb,.05);if(tt==3)ks[9][4]=0,ks[9][5]='arms';break}
 case 'g2a':case 'g2b':case 'g2c':case 'g2d':case 'g2e':case 'g2f':{const tt={g2a:0,g2b:1,g2c:2,g2d:3,g2e:4,g2f:5}[ev];const U=(tt+u)/6;setCam(lerp(80,94,eio(U)),34,lerp(1.15,1.6,U));ks=ksaBase(50);ag=argBase();const path=[[84,46],[88,40],[90,44],[89,40]];const s=min(2.999,U*1.8*3);const i=Math.floor(s);const dp=U<.55?mv(path[i],path[i+1],s-i):path[3];ks[10]=[10,dp[0],dp[1]];ag[4]=[3,lerp(90,88,U),46,ARG,.8];ag[7]=[11,lerp(86,87,U),38,ARG,.8];const sh=cl((U-.55)/.25);b=sh>0?bez([dp[0]+1,dp[1],.2],[100,46,3.2],[105,31.4,2.2],sh):[dp[0]+1,dp[1]+.5,0];if(sh>0)trail([[dp[0]+1,dp[1],.2],...[.2,.4,.6,.8,1].filter(v=>v<=sh).map(v=>bez([dp[0]+1,dp[1],.2],[100,46,3.2],[105,31.4,2.2],v))]);ag[0]=[23,104,lerp(34,31.5,cl((U-.7)/.15)),GKA,0,sh>.5?'jump':''];if(tt>=4)ks[10][4]=0,ks[10][5]='arms';if(sh>=1)netFlash(tb,0);break}
 case 'gk':{setCam(10,34,1.7);ks=[[1,1.5,34+sin(t*2)*1.5,GKK,.6],[5,10,28],[4,10,40]];ag=[[10,22,30],[22,24,40]];b=[24,32,0];break}
 case 'save1':case 'save2':{setCam(8,34,1.7);ks=[[1,1.5,lerp(34,ev==='save1'?38:30,cl((u-.35)/.15)),GKK,0,u>.35?'jump':''],[13,8,30],[5,7,40]];ag=[[19,14,36],[10,18,30]];const sh=cl((u-.2)/.2);const tgt=ev==='save1'?[1.5,38,.9]:[1.5,30,1.4];b=sh<1?[lerp(14,tgt[0],sh),lerp(36,tgt[1],sh),sh*tgt[2]]:[lerp(1.5,8,cl((u-.4)/.3)),lerp(tgt[1],ev==='save1'?52:14,cl((u-.4)/.3)),lerp(1,0,cl((u-.4)/.3))];break}
 case 'block':{setCam(18,34,1.4);ks=ksaBase(10).map((p,i)=>[p[0],p[1],p[2],p[3],i==3?0:1,i==3&&u>.4?'jump':'']);ag=[[10,24,34],[22,22,44],[7,26,24]];const k=cl(u/.45);b=[lerp(24,11,k),lerp(34,41,k),0];break}
 case 'high':case 'collide':case 'down':{setCam(8,36,1.8);const k=ev==='high'?u*.6:ev==='collide'?.6+u*.4:1;b=[lerp(30,4,cl(k)),lerp(20,36,cl(k)),ev==='down'?0:sin(cl(k)*PI)*6+ (k>=1?2.3:0)];ks=[[1,lerp(1,3.2,cl(k)),36,GKK,0,k>.7?'jump':''],[13,lerp(8,4.2,cl(k)),lerp(40,36.8,cl(k)),KSA,0,k>.75?'jump':'']];if(ev==='down')ks=[[1,3,35,GKK,0,'kneel'],[13,4,37.5,KSA,0,'kneel']];ag=[[9,12,34],[22,14,42]];if(ev==='collide'&&u>.75){S();X.fillStyle=`rgba(255,255,255,${cl((u-.75)/.1)*.5})`;X.fillRect(0,0,W,H);RS()}break}
 case 'whistle0':case 'whistle':{setCam(40,34,1.0);if(ev==='whistle'){ks=ksaBase(18).map((p,i)=>[p[0],p[1],p[2],p[3],0,i%3==0?'kneel':'arms']);ag=argBase().map((p,i)=>i==0?p:[p[0],p[1]-44,p[2],ARG,0,''])}else{ARGATK(0);ks=jig(ksaBase(14),t)}extra.push([44,40,REF,null,0,'arms']);b=ev==='whistle'?[30,30,0]:[lerp(28,14,u),lerp(24,36,u),sin(u*PI)*3];break}
 case 'solo':case 'solo2':{const U=ev==='solo'?u*.5:.5+u*.5;setCam(lerp(30,90,eio(U)),34,1.15);const kit2={shirt:'#e8e8e8',trim:'#d22',shorts:'#d22',num:'#d22'};const p=lerp(25,100,eio(U));ks=[[10,p,34+sin(U*18)*5,KSA]];ag=[[3,45,38,kit2],[4,58,30,kit2],[6,70,40,kit2],[5,82,32,kit2],[1,103,34,GKA]].map((q,i)=>{const pass=p>q[1]+1;return [q[0],q[1]-(pass?2:0),q[2]+(pass?(i%2?3:-3):0),q[3],pass?.3:1,pass&&i<4?'kneel':''] });b=U>.9?[lerp(p+1,105,(U-.9)/.1),33,0]:[p+1,34+sin(U*18)*5,0];break}
 }
 pitch(t);
 if(ev==='line0'||ev==='line'){offLine(ksaBase(lerp(16,30,eio(cl(u*1.4))))[2][1],'#ffe14a',.9);}
 if(ev.startsWith('off')&&u>.45)offLine(30-1,'#ffe14a',.8);
 if(ev==='flag'||ev==='freeze2'||ev==='freeze3'){offLine(29,'#ffe14a',1);offLine(27.8,'#ff3b30',1);ring(27.8,32,'#ff3b30',t)}
 if(ev==='g1b')ring(86,32,'#ffe14a',t);if(ev==='g2b'||ev==='g2c')ring(ks[10][1],ks[10][2],'#ffe14a',t);if(ev==='gk')ring(1.5,34,'#ffe14a',t);if(ev==='solo')ring(ks[0][1],ks[0][2],'#ffe14a',t);
 if(ev==='var'||ev==='var0'){const m=proj(30,70);S();box(m[0]-60,m[1]-130,120,80,8,'#111',4,'#888');X.fillStyle=`rgba(80,180,255,${.6+.3*sin(t*10)})`;X.fillRect(m[0]-52,m[1]-122,104,64);RS()}
 drawTeams(t,ks,ag,extra);ball(b[0],b[1],b[2],t);
 if(ev==='g2c'||ev==='g2d'||ev==='g2b')arrowCurl(t,u);
}
function arrowCurl(t,u){}
// ---------------- cards (motion graphics on warm dark background) ----------------
function cardBg(t,col='#0f2a1c'){const g=X.createRadialGradient(W/2,H*.45,100,W/2,H/2,H*1.1);g.addColorStop(0,'#1d5c3a');g.addColorStop(1,col);X.fillStyle=g;X.fillRect(0,0,W,H);S();X.globalAlpha=.10;X.strokeStyle='#fff';X.lineWidth=3;for(let i=0;i<8;i++){X.beginPath();X.arc(W/2,H*1.4,400+i*160+((t*40)%160),PI,TAU);X.stroke()}RS();motes(t)}
function flagKSA(x,y,s,t){S();X.translate(x,y);X.scale(s,s);X.beginPath();for(let k=0;k<=20;k++){const u=k/20;X.lineTo(-150+u*300,-100+sin(t*4+u*5)*8*u)}for(let k=20;k>=0;k--){const u=k/20;X.lineTo(-150+u*300,100+sin(t*4+u*5+.3)*8*u)}X.closePath();X.fillStyle='#127a3e';X.fill();X.fillStyle='#fff';X.fillRect(-80,30+sin(t*4+2.5)*4,160,8);RS()}
function flagARG(x,y,s,t){S();X.translate(x,y);X.scale(s,s);for(let r=0;r<3;r++){X.beginPath();for(let k=0;k<=20;k++){const u=k/20;X.lineTo(-150+u*300,-100+r*66.7+sin(t*4+u*5)*8*u)}for(let k=20;k>=0;k--){const u=k/20;X.lineTo(-150+u*300,-100+(r+1)*66.7+sin(t*4+u*5)*8*u)}X.closePath();X.fillStyle=r==1?'#fff':'#74b9e8';X.fill()}circ(0,sin(t*4+2.5)*4,18,'#f6b40e',0);RS()}
function bigNum(txt,x,y,size,col='#fff',k=1){at(0,x,y,k,()=>T(txt,0,0,size,col,14,'#0b1a12'))}
function card(kind,t,bi){const tb=bi.tb,u=cl(tb/max(1.5,bi.dur));cardBg(t);const k=pop(tb,.05,.45);
 switch(kind){
 case 'score':flagKSA(1360,400,1.1*k,t);flagARG(560,400,1.1*k,t);bigNum('٢',1360,680,230,'#fff',pop(tb,.3));bigNum('١',560,680,230,'#fff',pop(tb,.45));bigNum('–',960,680,160,YEL,k);T('السعودية',1360,820,64,'#fff',10,'#0b1a12');T('الأرجنتين',560,820,64,'#fff',10,'#0b1a12');break;
 case 'score11':flagKSA(1360,400,1.1*k,t);flagARG(560,400,1.1*k,t);bigNum('١',560,680,230,'#fff',pop(tb,.3));bigNum('١',1360,680,230,'#fff',pop(tb,.3));bigNum('–',960,680,160,YEL,k);break;
 case 'vs':flagKSA(lerp(2120,1300,eo(tb/.6)),470,1.2,t);flagARG(lerp(-200,620,eo(tb/.6)),470,1.2,t);bigNum('ضد',960,470,150,YEL,pop(tb,.5));break;
 case 'rank':case 'rank2':case 'rank3':{const a=pop(tb,.1),b2=pop(tb,.35);flagARG(620,260,.6*a,t);flagKSA(1300,260,.6*b2,t);T('المركز',620,420,48,'#fff',8,'#0b1a12');T('المركز',1300,420,48,'#fff',8,'#0b1a12');bigNum('٣',620,560,170,'#fff',a);bigNum('٥١',1300,560,170,'#fff',b2);if(kind!=='rank2'){const w=eo(cl((tb-.6)/.8));S();X.strokeStyle=YEL;X.lineWidth=10;X.beginPath();X.moveTo(1200,720);X.lineTo(lerp(1200,720,w),720);X.stroke();RS();bigNum('٥٠ مركز',960,800,64,YEL,pop(tb,1.2))}break}
 case 'streak':{const n=36,cols=12;for(let i=0;i<n;i++){const kk=pop(tb,.05+i*.04,.3);const x=960-(i%cols-5.5)*120,y=300+Math.floor(i/cols)*130;at(0,x,y,kk,()=>{circ(0,0,46,'#74b9e8',5,'#fff');tick(0,0,1)})}break}
 case 'crowd':{for(let i=0;i<360;i++){const r=Math.floor(i/40);const x=(i%40)*49+(r%2)*24,y=180+r*62;const kk=pop(tb,i*.004,.3);const j=max(0,sin(t*8+i))*6;at(0,x,y-j,kk*.9,()=>{circ(0,-18,12,'#e8c39e',0);box(-14,-6,28,30,8,i%4?'#127a3e':'#fff',0)})}break}
 case 'england':{S();X.globalAlpha=.9;box(560,280,800,480,30,'rgba(0,0,0,.35)',0);RS();T('٢٠٠٤',960,420,120,YEL,12,'#0b1a12');T('بداية صعبة',960,600,90,'#fff',10,'#0b1a12');break}
 case 'africa':{for(let i=0;i<2;i++)at(0,760+i*400,520,pop(tb,.1+i*.3),()=>trophyIcon(0,0,1.4,t));T('٢٠١٢',760,820,70,'#fff',8,'#0b1a12');T('٢٠١٥',1160,820,70,'#fff',8,'#0b1a12');break}
 case 'quote':case 'phone':case 'same':case 'headline':{const q={quote:'«كلامه خلانا نبكي من الحماس»',phone:'«طلّعوا جوالاتكم… وتصوروا معه!»',same:'هو لاعب… وأنتم لاعبين',headline:'السعودية صدمت ميسي!'}[kind];if(kind==='phone')phoneIcon(960,430,1.6*k,t);if(kind==='headline')papersFly(t,tb);at(0,960,kind==='phone'?820:540,k,()=>TF(q,0,0,96,1600,'#fff',14,'#0b1a12'));break}
 case 'offside':case 'offside2':{offDiagram(t,tb,kind==='offside2');break}
 case 'three':{for(let i=0;i<3;i++)at(0,560+i*400,520,pop(tb,.1+i*.35),()=>{ballIcon(0,0,90,t);S();X.strokeStyle='#ff3b30';X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(-90,-90);X.lineTo(90,90);X.moveTo(90,-90);X.lineTo(-90,90);X.stroke();RS()});break}
 case 'shots':{ballIcon(960,470,140,t);bigNum('٠',960,800,200,YEL,pop(tb,.3));break}
 case 'cards':{for(let i=0;i<6;i++)at(0,560+i*160,520,pop(tb,.1+i*.25),()=>box(-55,-80,110,160,12,'#ffd000',6,'#0b1a12'),(i-2.5)*.08);break}
 case 'clock':case 'clock2':{const a=t*(kind==='clock'?.6:1.2);S();X.translate(960,480);circ(0,0,230,'#f4f1e8',14,'#0b1a12');for(let i=0;i<12;i++){X.save();X.rotate(i/12*TAU);X.fillStyle='#0b1a12';X.fillRect(-4,-210,8,30);X.restore()}X.rotate(a);X.fillStyle='#d22';X.fillRect(-5,-190,10,190);X.rotate(-a+a/12);X.fillStyle='#0b1a12';X.fillRect(-8,-130,16,130);circ(0,0,16,'#0b1a12',0);RS();if(kind==='clock2')bigNum('+٩٠',960,860,110,YEL,pop(tb,.3));break}
 case 'shirt':{S();X.translate(960,470);X.scale(1.6*k,1.6*k);const st=sin(tb*5)*.5+.5;X.beginPath();X.moveTo(-110,-120);X.lineTo(-40,-140);X.quadraticCurveTo(0,-110,40,-140);X.lineTo(110,-120);X.lineTo(150,-60);X.lineTo(105,-40);X.lineTo(100,130);X.lineTo(160+st*60,150);X.lineTo(-100,130);X.lineTo(-105,-40);X.lineTo(-150,-60);X.closePath();X.save();X.clip();X.fillStyle='#fff';X.fillRect(-200,-200,500,400);X.fillStyle='#74b9e8';for(let i=-4;i<5;i++)X.fillRect(i*44-12,-200,24,400);X.restore();stk(8,'#0b1a12');S();X.translate(150+st*60,140);box(-30,-26,60,52,20,'#f2c094',6,'#0b1a12');RS();RS();break}
 case 'medic':{medicIcon(960,480,1.5*k,t);break}
 case 'thumb':{thumbIcon(960,480,1.6*k,t);break}
 case 'hero':{shieldIcon(960,470,1.6*k,t);break}
 case 'holiday':{calIcon(960,470,1.5*k,t);break}
 case 'motm':{starIcon(960,470,1.5*k,t);T('سالم الدوسري',960,820,90,'#fff',12,'#0b1a12');break}
 case 'path':{const st=['الدور الأول','دور ١٦','ربع النهائي','نصف النهائي','النهائي'];for(let i=0;i<5;i++){const kk=pop(tb,.2+i*.35);at(0,1620-i*330,560,kk,()=>{circ(0,0,90,i==4?YEL:'#74b9e8',8,'#fff');TF(st[i],0,150,44,300,'#fff',8,'#0b1a12')});if(i<4){const w=eo(cl((tb-.4-i*.35)/.3));S();X.strokeStyle='#fff';X.lineWidth=8;X.beginPath();X.moveTo(1530-i*330,560);X.lineTo(1530-i*330-150*w,560);X.stroke();RS()}}break}
 case 'date':{calIcon(960,450,1.4*k,t,'١٨','ديسمبر');break}
 case 'today':{calIcon(1220,470,1.1*k,t,'١٨','٢٠٢٢');calIcon(700,470,1.1*pop(tb,.4),t,'١٨','٢٠٢٦');S();X.strokeStyle=YEL;X.lineWidth=10;X.beginPath();X.moveTo(1060,470);X.lineTo(lerp(1060,860,eo(cl((tb-.3)/.5))),470);X.stroke();RS();break}
 case 'record':{const r=['L','W','W','W','D','W','D'];for(let i=0;i<7;i++){const kk=pop(tb,.1+i*.12);at(0,960+(3-i)*200,480,kk,()=>{circ(0,0,80,r[i]=='L'?'#ff3b30':r[i]=='D'?'#94a3b8':'#22c55e',7,'#fff');if(r[i]=='W')tick(0,0,1.2);else if(r[i]=='L'){S();X.strokeStyle='#fff';X.lineWidth=14;X.lineCap='round';X.beginPath();X.moveTo(-28,-28);X.lineTo(28,28);X.moveTo(28,-28);X.lineTo(-28,28);X.stroke();RS()}else T('=',0,4,90,'#fff')})}T('سبع مباريات… خسارة وحدة',960,700,60,'#fff',8,'#0b1a12');break}
 case 'only':{flagKSA(960,480,1.5*k,t);break}
 case 'lesson':{const w=['الخطة','الشجاعة','التعب'];for(let i=0;i<3;i++)at(0,1460-i*500,520,pop(tb,.2+i*.6),()=>{circ(0,0,150,[YEL,'#22c55e','#74b9e8'][i],10,'#fff');T(['١','٢','٣'][i],0,8,140,'#0b1a12');T(w[i],0,230,64,'#fff',10,'#0b1a12')});break}
 case 'ask':{qIcon(960,480,1.5*k,t);break}
 case 'pick':{const w=['هدف الدوسري','صدّة العويس','كلمة رونار'];for(let i=0;i<3;i++)at(0,1460-i*500,520,pop(tb,.2+i*.7),()=>{box(-210,-130,420,260,30,'#0d2238',8,i==Math.floor(t*1.5)%3?YEL:'#fff');TF(w[i],0,0,56,380,'#fff')});break}
 case 'like':case 'sub':{const on=tb>1.2;likeBtn2(1320,520,1.2*k,on);subBtn3(640,520,1.2*pop(tb,.3),tb>2.2);break}
 case 'where':{tvIcon(960,470,1.4*k,t);break}
 case 'r16':{trophyIcon(960,460,1.6*k,t);bigNum('١٦',960,800,140,YEL,pop(tb,.3));break}
 case 'years':{for(let i=0;i<4;i++)at(0,480+i*320,520,pop(tb,.1+i*.25),()=>{box(-120,-120,240,240,24,'#0d2238',6,'#fff');T(['١٩٩٨','٢٠٠٢','٢٠٠٦','٢٠١٨'][i],0,0,64,'#fff')});break}
 case 'five':{bigNum('٠ – ٥',960,520,240,'#fff',k);break}
 }
}
function tick(x,y,s){S();X.translate(x,y);X.scale(s,s);X.strokeStyle='#fff';X.lineWidth=12;X.lineCap='round';X.lineJoin='round';X.beginPath();X.moveTo(-22,0);X.lineTo(-6,18);X.lineTo(24,-18);X.stroke();RS()}
function ballIcon(x,y,r,t){S();X.translate(x,y);X.rotate(t*.8);circ(0,0,r,'#fff',8,'#0b1a12');for(let i=0;i<5;i++){const a=i/5*TAU;circ(cos(a)*r*.55,sin(a)*r*.55,r*.2,'#0b1a12',0)}circ(0,0,r*.22,'#0b1a12',0);RS()}
function trophyIcon(x,y,s,t){S();X.translate(x,y);X.scale(s,s);const g=X.createLinearGradient(-80,0,80,0);g.addColorStop(0,'#b8860b');g.addColorStop(.5,'#ffe27a');g.addColorStop(1,'#b8860b');X.fillStyle=g;X.beginPath();X.moveTo(-70,-120);X.lineTo(70,-120);X.quadraticCurveTo(70,10,0,30);X.quadraticCurveTo(-70,10,-70,-120);X.fill();stk(6,'#5a3e00');X.fillRect(-14,30,28,50);box(-60,80,120,34,8,g,6,'#5a3e00');X.lineWidth=12;X.strokeStyle='#d4a017';X.beginPath();X.arc(-78,-70,34,PI*.5,PI*1.5);X.stroke();X.beginPath();X.arc(78,-70,34,-PI*.5,PI*.5);X.stroke();RS()}
function phoneIcon(x,y,s,t){S();X.translate(x,y);X.scale(s,s);X.rotate(sin(t*2)*.05);box(-90,-160,180,320,28,'#1b1f2a',8,'#fff');X.fillStyle='#3b82f6';X.fillRect(-74,-130,148,250);circ(0,-10,40,'rgba(255,255,255,.85)',0);if((t*2)%1<.15){X.fillStyle='rgba(255,255,255,.8)';X.fillRect(-74,-130,148,250)}RS()}
function papersFly(t,tb){for(let i=0;i<6;i++){const k=eo(cl((tb-i*.15)/.6));S();X.translate(lerp(R(i)*W,300+i*260,k),lerp(-300,260+(i%2)*80,k));X.rotate((R(i+3)-.5)*.5*(1-k)+(i-2.5)*.05);box(-160,-110,320,220,6,'#f4f1e8',4,'#333');X.fillStyle='#333';X.fillRect(-130,-80,260,22);for(let r=0;r<5;r++)X.fillRect(-130,-40+r*24,260-(r%2)*60,8);RS()}}
function offDiagram(t,tb,adv){S();X.translate(0,40);const gx=1700;X.strokeStyle='#fff';X.lineWidth=8;X.strokeRect(gx,320,70,300);T('المرمى',gx+35,680,40,'#fff');
 const dx=1200,ax=adv?lerp(1000,1380,eo(cl((tb-.3)/.8))):1000;player2(dx,620,KSA,'مدافع');player2(ax,620,ARG,'مهاجم');const lx=dx;S();X.strokeStyle=YEL;X.lineWidth=6;X.setLineDash([16,12]);X.beginPath();X.moveTo(lx,260);X.lineTo(lx,760);X.stroke();RS();
 if(adv&&ax>dx+20){at(0,ax,300,pop(tb,1.1),()=>{box(-150,-55,300,110,55,'#ff3b30',0);T('تسلل',0,4,60,'#fff')})}else if(!adv){at(0,700,300,pop(tb,.3),()=>{box(-170,-55,340,110,55,'#22c55e',0);T('سليم',0,4,60,'#fff')})}
 // passer
 ballIcon(lerp(520,adv?ax:ax-40,eo(cl((tb-.2)/.6))),600,22,t);player2(460,620,ARG,'');RS()}
function player2(x,y,kit,lab){S();X.translate(x,y);X.scale(2.4,2.4);rr(-17,-100,34,46,9);if(kit.shirt==='stripe'){S();X.clip();X.fillStyle='#fff';X.fillRect(-17,-100,34,46);X.fillStyle='#74b9e8';for(let i=-2;i<3;i++)X.fillRect(i*12-3,-100,7,46);RS()}else{X.fillStyle=kit.shirt;X.fill()}box(-15,-58,30,18,5,kit.shorts,0);X.strokeStyle='#e8c39e';X.lineWidth=9;X.lineCap='round';X.beginPath();X.moveTo(-6,-46);X.lineTo(-8,0);X.moveTo(6,-46);X.lineTo(8,0);X.stroke();circ(0,-112,11,'#d9a77c',0);X.fillStyle='#2a1c12';X.beginPath();X.arc(0,-114,11.5,PI,TAU);X.fill();RS();if(lab)T(lab,x,y+80,40,'#fff',8,'#0b1a12')}
function medicIcon(x,y,s,t){S();X.translate(x,y);X.scale(s,s);box(-150,-110,300,220,30,'#fff',8,'#0b1a12');X.fillStyle='#e5243b';X.fillRect(-25,-75,50,150);X.fillRect(-75,-25,150,50);RS()}
function thumbIcon(x,y,s,t){S();X.translate(x,y);X.scale(s,s);X.rotate(sin(t*3)*.06);box(-70,-20,140,150,30,'#f2c094',8,'#0b1a12');box(-40,-150,60,150,30,'#f2c094',8,'#0b1a12');RS()}
function shieldIcon(x,y,s,t){S();X.translate(x,y);X.scale(s,s);X.beginPath();X.moveTo(0,-150);X.lineTo(130,-100);X.quadraticCurveTo(130,80,0,160);X.quadraticCurveTo(-130,80,-130,-100);X.closePath();X.fillStyle='#127a3e';X.fill();stk(10,'#fff');star(0,0,60,YEL,0);RS()}
function calIcon(x,y,s,t,big='٢٣',small='نوفمبر'){S();X.translate(x,y);X.scale(s,s);box(-150,-150,300,300,30,'#fff',8,'#0b1a12');X.fillStyle='#e5243b';rr(-150,-150,300,80,30);X.fill();X.fillRect(-150,-100,300,30);T(small,0,-110,44,'#fff');T(big,0,40,130,'#0b1a12');RS()}
function starIcon(x,y,s,t){S();X.translate(x,y);X.scale(s,s);X.rotate(sin(t)*.1);star(0,0,150,YEL,10);RS()}
function qIcon(x,y,s,t){S();X.translate(x,y+sin(t*2)*10);X.scale(s,s);circ(0,0,150,YEL,10,'#0b1a12');T('؟',0,10,200,'#0b1a12');RS()}
function tvIcon(x,y,s,t){S();X.translate(x,y);X.scale(s,s);box(-220,-140,440,280,20,'#1b1f2a',10,'#fff');X.fillStyle='#2f8f3a';X.fillRect(-200,-120,400,240);X.strokeStyle='#fff';X.lineWidth=4;X.strokeRect(-180,-100,360,200);X.beginPath();X.moveTo(0,-100);X.lineTo(0,100);X.stroke();ballIcon(sin(t*2)*120,cos(t*3)*40,16,t);X.fillStyle='#1b1f2a';X.fillRect(-60,140,120,20);RS()}
function likeBtn2(x,y,s,on){S();X.translate(x,y);X.scale(s,s);box(-190,-80,380,160,80,on?'#2563eb':'#fff',8,'#0b1a12');T('لايك',30,6,64,on?'#fff':'#0b1a12');X.fillStyle=on?'#fff':'#0b1a12';rr(-140,-30,40,70,8);X.fill();rr(-100,-50,50,90,14);X.fill();RS()}
function subBtn3(x,y,s,on){S();X.translate(x,y);X.scale(s,s);box(-210,-80,420,160,80,on?'#64748b':'#ef4444',8,'#0b1a12');T(on?'مشترك':'اشترك',0,6,70,'#fff');RS()}
// ---------------- overlays ----------------
function scoreBug(fx){const a=fxArg(fx,'sb');if(!a)return;const [ks,ag,mn]=a;S();X.translate(50,44);box(0,0,700,96,18,'rgba(8,16,26,.88)',0);
 X.fillStyle='#127a3e';X.fillRect(690-24,10,14,76);T('السعودية',578,50,34,'#fff');box(408,12,72,72,12,'#127a3e',0);T(ar(ks),444,50,50,'#fff');
 X.fillStyle='#74b9e8';X.fillRect(10,10,14,76);T('الأرجنتين',125,50,36,'#fff');box(218,12,72,72,12,'#74b9e8',0);T(ar(ag),254,50,50,'#0b1a12');
 box(300,22,100,52,12,'#e5243b',0);T(ar(mn)+"'",350,50,36,'#fff');RS()}
const POS=[[960,960],[560,190],[1360,190],[960,190],[520,940],[1400,940]];
function kwPill(txt,tb,bi,slot){const k=pop(tb,.08,.4);if(k<=0)return;const out=cl((bi.dur-tb)/.25);const [x,y]=POS[slot];const sz=60;const w=min(1500,TW(txt,sz)+110);at(0,x,y,k,()=>{X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=24;box(-w/2,-56,w,112,56,YEL,0);X.shadowBlur=0;box(-w/2,-56,w,112,56,null,6,'#14161a');TF(txt,0,5,sz,w-70,'#14161a')},0,out)}
function sticker(txt,tb){const k=pop(tb,.02,.3);if(k<=0)return;at(0,W/2,H*.5,k*(1+.03*sin(tb*6)),()=>{T(txt,0,0,190,YEL,26,'#14161a')},-.05)}
function dateStamp(txt,tb){const k=pop(tb,.1,.45);if(k<=0)return;const w=TW(txt,80)+120;at(0,W/2,920,k,()=>{X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=30;box(-w/2,-70,w,140,24,'rgba(20,14,8,.82)',0);X.shadowBlur=0;box(-w/2,-70,w,140,24,null,5,YEL);T(txt,0,6,80,YEL)})}
function counter(arg,tb){const i=arg.indexOf(':');const n=+arg.slice(0,i),unit=arg.slice(i+1);const p=eo(cl((tb-.15)/1.2));const v=Math.round(n*p);const k=pop(tb,.05,.35);const s=n>=10000?ar(v.toLocaleString('en-US')).replace(/,/g,'٬'):ar(v);at(0,W/2,880,k,()=>{X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=30;const w=max(TW(s,130),TW(unit,56))+160;box(-w/2,-120,w,220,30,'rgba(10,20,14,.85)',0);X.shadowBlur=0;T(s,0,-30,130,YEL);T(unit,0,62,56,'#fff')})}
function chapterCard(title,lt){if(!title||lt>1.6)return;const a=cl(lt/.2)*cl((1.6-lt)/.3);S();X.globalAlpha=a;const w=TW(title,52)+90;box(W-60-w,40,w,84,42,'rgba(18,122,62,.92)',0);T(title,W-60-w/2,84,52,'#fff');RS()}
function realTag(){S();box(W-330,H-120,270,70,35,'rgba(0,0,0,.6)',4,'#fff');T('لقطة حقيقية',W-195,H-84,38,'#fff');RS()}
function confetti(t){S();for(let i=0;i<120;i++){const x=(R(i)*W+sin(t*2+i)*40),y=(R(i+5)*H+t*(120+R(i+2)*160))%(H+40)-20;X.translate(x,y);X.rotate(t*4+i);X.fillStyle=i%3?'#22c55e':i%2?'#fff':YEL;X.fillRect(-9,-4,18,8);X.setTransform(1,0,0,1,0,0)}RS()}
function vignette(k=.45){const g=X.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*1.05);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${k})`);X.fillStyle=g;X.fillRect(0,0,W,H)}
function grain(t){S();X.globalAlpha=.05;X.globalCompositeOperation='overlay';const ox=Math.floor(R(Math.floor(t*30))*256),oy=Math.floor(R(Math.floor(t*30)+.5)*256);X.translate(-ox,-oy);X.fillStyle=X.createPattern(GRAIN,'repeat');X.fillRect(0,0,W+256,H+256);RS()}
// ---------------- story render ----------------
function resolve(s,t){const list=SH[s.id]||[['card:ask','','']];const B=s.beats||[s.s];let b=0;for(let i=0;i<B.length;i++)if(t>=B[i]-0.05)b=i;b=min(b,list.length-1);let b0=b;while(b0>0&&list[b0]==='=')b0--;let b1=b+1;while(b1<B.length&&list[b1]==='=')b1++;const st=B[b0],en=b1<B.length?B[b1]:s.e;let e=list[b0];let tb=t-st,dur=max(.1,en-st),key=b0*10;
 if(Array.isArray(e[0])){const n=e.length,d=dur/n;const k=min(n-1,Math.floor(max(0,tb)/d));e=e[k];tb-=k*d;dur=d;key+=k}
 return {sh:e,bi:{b:key,tb,dur,bp:cl(tb/dur)},start:t-tb}}
function shotOf(s,bi){return resolve(s,s.beats[min(bi.b,s.beats.length-1)]+.01).sh}
function drawShot(sh,t,bi){const [sc,fx]=sh;const [ty,arg]=sc.split(':');
 if(ty==='img')drawPhoto(arg,camOf(arg,bi),t,fx);else if(ty==='mg'){S();const z=1+.03*eio(cl(bi.tb/max(2,bi.dur)));X.translate(W/2,H/2);X.scale(z,z);X.translate(-W/2,-H/2);mg(arg,t,bi);RS();if(fxHas(fx,'netcam'))netPunch(t,bi)}else card(arg,t,bi);
 if(fxHas(fx,'conf'))confetti(t);}
function netPunch(t,bi){// last 45% of the beat: cut to the real-looking net image with bulge + punch-in (goal moment)
 const k=cl((bi.bp-.55)/.45);if(k<=0)return;const z=1.25-.18*eo(k*2)+.06*Math.exp(-max(0,k-.15)*8);S();X.globalAlpha=cl(k*8);const r=photoRect('net',[.6,.45,z]);X.drawImage(IM['net'],r.sx,r.sy,r.vw,r.vh,0,0,W,H);if(k<.12){X.fillStyle=`rgba(255,255,255,${(1-k/.12)*.7})`;X.fillRect(0,0,W,H)}RS()}
function drawStory(t,s){const R0=resolve(s,t),bi=R0.bi,lt=t-s.s;const sh=R0.sh;
 drawShot(sh,t,bi);
 if(R0.start>s.s+.05&&bi.tb<.25){const P=resolve(s,R0.start-.02);const pb=P.bi;pb.tb+=bi.tb+.02;pb.bp=cl(pb.tb/pb.dur);S();X.globalAlpha=1-bi.tb/.25;drawShot(P.sh,t,pb);RS()}
 vignette(.4);grain(t);
 scoreBug(sh[1]);
 const txt=sh[2]||'';const slot=[0,2,1,0,3,0][(bi.b+s.id.length)%6];
 if(txt.startsWith('stk:'))sticker(txt.slice(4),bi.tb);else if(txt.startsWith('date:'))dateStamp(txt.slice(5),bi.tb);else if(txt.startsWith('cnt:'))counter(txt.slice(4),bi.tb);else if(txt)kwPill(txt,bi.tb,bi,sh[0].startsWith('card')?0:(fxArg(sh[1],'sb')&&slot==1?2:slot));
 if(s.kind==='item')chapterCard(s.title,lt);
}
function drawEndscreen(t,s){const lt=t-s.s;cardBg(t);S();X.globalAlpha=.9;box(140,170,800,450,24,'rgba(0,0,0,.25)',4,'rgba(255,255,255,.5)');RS();S();X.beginPath();X.arc(1440,395,190,0,TAU);X.fillStyle='rgba(0,0,0,.25)';X.fill();X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=4;X.stroke();RS();T('شاهد القصة الجاية',540,700,48,'#fff',8,'#0b1a12');
 likeBtn2(760,900,.9,lt>1.5);subBtn3(1160,900,.9,lt>2.5)}
function mark(){S();X.globalAlpha=.85;T('سَرد',1830,1030,34,'#fff',6,'#14161a');X.fillStyle='#d9622b';X.fillRect(1872,1012,6,36);RS()}
function render(t){const s=segAt(t);X.setTransform(1,0,0,1,0,0);X.direction='rtl';X.globalAlpha=1;
 if(s.kind==='endscreen')drawEndscreen(t,s);else drawStory(t,s);
 // fade from black at very start
 if(t<.4){S();X.fillStyle=`rgba(0,0,0,${1-t/.4})`;X.fillRect(0,0,W,H);RS()}
 if(s.kind!=='endscreen')mark()}
function frame(t,q){render(t);return C.toDataURL('image/jpeg',q||.9).split(',')[1]}
// events for sound design: [time, kind]
function events(){const ev=[];for(const s of SEGS){if(s.kind==='endscreen'){ev.push([s.s,'end']);continue}let last=-1;for(let t=s.s;t<s.e;t+=.05){const r=resolve(s,t);if(Math.abs(r.start-last)<.02)continue;last=r.start;const [ty,arg]=r.sh[0].split(':');ev.push([r.start,'shot',ty,arg,r.sh[1],r.sh[2]||'',r.bi.dur])}}return ev}
