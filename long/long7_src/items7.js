// ===== long7 scenes «لما تاكل» — local 0..1160 x 0..730. LAYOUT RULES: focal content x 60..860, y 140..600;
// no captions inside scenes (KW pill carries text); bubbles y 170..420; top-right reserved for chapter tag.
const PW=1160,PH=730;
function solid(c){X.fillStyle=c;X.fillRect(-300,-200,PW+600,PH+400)}
function grad(a,b){X.fillStyle=lg(0,0,0,PH,[[0,a],[1,b]]);X.fillRect(-300,-200,PW+600,PH+400)}
const KW={},ITEM={};
function shadow(x,y,w,h=18){S();X.globalAlpha=.18;ell(x,y,w,h,'#000',0);RS()}
function soft(fn){S();X.shadowColor='rgba(0,0,0,.22)';X.shadowBlur=18;X.shadowOffsetY=8;fn();RS()}
function zzz(x,y,t,s=1,col='#c7d2fe'){for(let i=0;i<3;i++){const p=(t*.6+i/3)%1;S();X.globalAlpha=1-p;T('z',x+p*90*s+i*10,y-p*140*s,(34+i*12)*s,col,6,L);RS()}}
function bubbleT(x,y,txt,size=46,fill='#fff'){const w=TW(txt,size)+80;soft(()=>box(x-w/2,y-size,w,size*2,size*.7,fill,0));box(x-w/2,y-size,w,size*2,size*.7,null,6);pth(`M${x-30} ${y+size-3} L${x-50} ${y+size+40} L${x+5} ${y+size-3}`,fill,6);X.fillStyle=fill;X.fillRect(x-28,y+size-8,30,10);T(txt,x,y+4,size,L)}
function person(x,y,s,o={}){shadow(x,y+4,60*s,12*s);kid(x,y,s,Object.assign({c:'#10b981',hair:'#3f2a1d'},o))}
function germ(x,y,s,t,col='#84cc16',f='happy'){S();X.translate(x,y+sin(t*5+x)*8);X.scale(s,s);for(let i=0;i<8;i++){const a=i*TAU/8+t;ln([[cos(a)*40,sin(a)*40],[cos(a)*62,sin(a)*62]],6)}circ(0,0,44,col,6);face(0,0,f);RS()}
// --- rooms ---
function kitchen(t){X.fillStyle=lg(0,0,0,PH,[[0,'#fff7ed'],[1,'#ffedd5']]);X.fillRect(-300,-200,PW+600,PH+400);
  S();X.globalAlpha=.25;for(let i=-3;i<16;i++)for(let j=0;j<5;j++)box(i*90+(j%2)*45,40+j*70,84,64,6,'#fff',2,'#fdba74');RS();
  soft(()=>box(-300,420,PW+600,60,8,'#a16207',0));box(-300,420,PW+600,60,8,null,6);X.fillStyle='#78350f';X.fillRect(-300,480,PW+600,400);
  for(let i=0;i<8;i++)box(-200+i*200,500,180,180,10,'#92400e',5)}
function dining(t){X.fillStyle=lg(0,0,0,PH,[[0,'#e0f2fe'],[1,'#f0f9ff']]);X.fillRect(-300,-200,PW+600,PH+400);
  X.fillStyle='#d6a46c';X.fillRect(-300,600,PW+600,300);ln([[-300,600],[PW+300,600]],6)}
function classroom(t){solid('#fef9c3');soft(()=>box(120,60,620,300,14,'#166534',0));box(120,60,620,300,14,null,8);for(let i=0;i<4;i++)ln([[170,120+i*60],[170+((i*137)%300)+200,120+i*60]],5,'rgba(255,255,255,.6)');X.fillStyle='#d6a46c';X.fillRect(-300,560,PW+600,300);ln([[-300,560],[PW+300,560]],6)}
function space(t){solid('#0b1030');for(let i=0;i<60;i++){S();X.globalAlpha=.5+.5*sin(t*2+i);circ(R(i)*PW,R(i+9)*PH,2+R(i+3)*3,'#fff',0);RS()}circ(1000,620,260,'#3b82f6',8);S();X.globalAlpha=.5;circ(940,560,80,'#22c55e',0);circ(1060,680,60,'#22c55e',0);RS()}
// --- food ---
function fries(x,y,s){S();X.translate(x,y);X.scale(s,s);for(let i=0;i<7;i++){S();X.rotate((i-3)*.08);box(-12+(i-3)*16,-150+((i*37)%30),24,140,6,'#facc15',4);RS()}pth('M-70 -40 L70 -40 L55 60 L-55 60Z','#ef4444',6);T('',0,10,30,'#fff');RS()}
function bread(x,y,s,bite=0){S();X.translate(x,y);X.scale(s,s);pth('M-90 20 Q-100 -60 0 -62 Q100 -60 90 20 Z','#f59e0b',6);box(-90,10,180,40,10,'#fde68a',6);if(bite){S();X.globalCompositeOperation='destination-out';circ(80,-30,40*bite,'#000',0);RS()}RS()}
function lemon(x,y,s){S();X.translate(x,y);X.scale(s,s);ell(0,0,90,64,'#fde047',7);ell(-20,-18,22,10,'rgba(255,255,255,.7)',0);pth('M80 -10 l26 -8 l-6 22Z','#65a30d',5);RS()}
function burger(x,y,s){S();X.translate(x,y);X.scale(s,s);pth('M-110 -10 Q-110 -110 0 -110 Q110 -110 110 -10Z','#f59e0b',7);for(let i=0;i<7;i++)ell(-70+i*24,-70+((i*13)%20),5,3,'#fff7ed',0);
  pth('M-118 -6 Q-60 18 0 -4 Q60 18 118 -6 L118 6 L-118 6Z','#22c55e',6);box(-112,4,224,34,14,'#7c2d12',6);box(-116,36,232,14,6,'#facc15',5);pth('M-108 50 L108 50 Q108 92 0 92 Q-108 92 -108 50Z','#f59e0b',7);RS()}
function kabsa(x,y,s,eaten=0){S();X.translate(x,y);X.scale(s,s);ell(0,30,230,70,'#e5e7eb',7);ell(0,10,200*(1-eaten*.6),56*(1-eaten*.5),'#f59e0b',6);
  for(let i=0;i<30;i++)ell(-150+R(i)*300*(1-eaten*.6),-10+R(i+5)*40,7,4,'#fde68a',0);if(eaten<.5){pth('M-40 -30 Q0 -90 50 -30 Q10 -10 -40 -30Z','#b45309',6)}RS()}
function soda(x,y,s){S();X.translate(x,y);X.scale(s,s);box(-50,-100,100,200,22,'#dc2626',7);box(-50,-60,100,50,0,'#fff',0);ln([[-50,-60],[50,-60]],5);ln([[-50,-10],[50,-10]],5);for(let i=0;i<5;i++)circ(-20+i*10,-130-i*18,6,'#bae6fd',3);RS()}
function bottle(x,y,s,k=1){S();X.translate(x,y);X.scale(s,s);box(-50,-150,100,300,30,'rgba(186,230,253,.55)',7);S();X.beginPath();rr(-46,-146,92,292,26);X.clip();X.fillStyle='#38bdf8';X.fillRect(-60,146-292*k,120,300);RS();box(-24,-185,48,40,8,'#2563eb',6);RS()}
function veg(x,y,s){S();X.translate(x,y);X.scale(s,s);pth('M-60 0 L60 0 L0 160Z','#f97316',6);for(let i=0;i<3;i++)pth(`M${-20+i*20} 0 q${-10+i*10} -50 ${-5+i*5} -70`,null,8,'#16a34a');circ(150,60,70,'#22c55e',6);circ(130,40,30,'#4ade80',0);RS()}
// --- body ---
function torso(x,y,s,hi,t){ // anatomical map; hi: mouth|throat|eso|stomach|small|large|liver
  S();X.translate(x,y);X.scale(s,s);
  soft(()=>pth('M-150 -360 Q-170 -160 -140 60 Q-120 260 0 280 Q120 260 140 60 Q170 -160 150 -360 Q60 -400 0 -400 Q-60 -400 -150 -360Z','#fde7d4',0));
  pth('M-150 -360 Q-170 -160 -140 60 Q-120 260 0 280 Q120 260 140 60 Q170 -160 150 -360 Q60 -400 0 -400 Q-60 -400 -150 -360Z',null,7);
  const g=k=>hi===k?1:.35;
  S();X.globalAlpha=g('liver');pth('M-120 -120 Q-60 -170 30 -130 Q-10 -60 -110 -60Z','#9f1239',5);RS();
  S();X.globalAlpha=g('eso');ln([[0,-400],[0,-150],[20,-120]],22,'#f472b6');ln([[0,-400],[0,-150],[20,-120]],5,L);RS();
  S();X.globalAlpha=g('stomach');pth('M10 -150 Q90 -180 110 -100 Q120 -30 40 -20 Q-10 -20 0 -60 Q30 -70 40 -100 Q30 -130 10 -130Z','#fb7185',6);RS();
  S();X.globalAlpha=g('small');X.beginPath();for(let i=0;i<=160;i++){const a=i/160*TAU*4;X.lineTo(sin(a)*80*(1-i/320),10+i*1.0+cos(a)*18)}stk(16,'#fda4af');RS();
  S();X.globalAlpha=g('large');X.beginPath();X.moveTo(-110,190);X.lineTo(-110,0);X.lineTo(110,0);X.lineTo(110,190);stk(26,'#f9a8d4');RS();
  if(hi){const P={liver:[-60,-110],eso:[0,-260],stomach:[60,-90],small:[0,80],large:[110,100],mouth:[0,-400]}[hi];if(P){S();X.globalAlpha=.5+.5*sin(t*5);circ(P[0],P[1],46,null,10,'#fde047');RS()}}
  RS()}
function stomach(x,y,s,o={}){S();X.translate(x,y);X.scale(s,s);const k=o.fill??.5;
  const shp=()=>{X.beginPath();X.moveTo(-50,-210);X.lineTo(-50,-130);X.bezierCurveTo(-200,-150,-230,40,-130,130);X.bezierCurveTo(-30,210,150,170,200,70);X.lineTo(230,40);X.lineTo(200,0);X.bezierCurveTo(140,70,40,70,20,0);X.bezierCurveTo(10,-60,40,-100,40,-130);X.lineTo(40,-210);X.closePath()};
  soft(()=>{shp();X.fillStyle=o.col||'#fb7185';X.fill()});shp();stk(8);
  if(o.folds)for(let i=0;i<4;i++){X.beginPath();X.moveTo(-130+i*20,-20+i*40);X.quadraticCurveTo(0,-40+i*40,130-i*20,-10+i*40);stk(5,'rgba(120,20,40,.5)')}
  if(k>0){S();shp();X.clip();X.fillStyle=o.acid?'#84cc16':'#fcd34d';X.fillRect(-200,200-k*380,400,400);for(let i=0;i<10;i++){const p=((o.t||0)*.7+i/10)%1;circ(-120+R(i)*240,200-p*k*360,6+R(i+2)*8,'rgba(255,255,255,.6)',0)}RS()}
  if(o.shield){S();shp();stk(26,'rgba(56,189,248,.55)');RS()}
  if(o.face)face(-70,60,o.face);RS()}
function mouthBig(x,y,s,open,t,o={}){S();X.translate(x,y);X.scale(s,s);
  soft(()=>ell(0,0,300,200,'#f2c9a0',0));ell(0,0,300,200,null,8);
  const h=40+open*110;S();X.beginPath();X.ellipse(0,20,200,h,0,0,TAU);X.fillStyle='#7f1d1d';X.fill();X.clip();
  for(let i=0;i<8;i++){box(-175+i*44,20-h,38,40,8,'#fff',4);box(-175+i*44,20+h-40,38,40,8,'#fff',4)}ell(0,20+h*.7,150,h*.5,'#f87171',5);
  if(o.food)o.food();RS();X.beginPath();X.ellipse(0,20,200,h,0,0,TAU);stk(8);RS()}
function throat(x,y,s,closed,t){S();X.translate(x,y);X.scale(s,s);
  soft(()=>box(-260,-260,520,560,40,'#fde7d4',0));box(-260,-260,520,560,40,null,7);
  box(-170,-60,120,360,50,'#bae6fd',6);box(50,-60,120,360,50,'#fecaca',6); // air (front) food (back)
  T('هوا',-110,-10,40,L,0);T('أكل',110,-10,40,L,0);
  S();X.translate(-110,-60);X.rotate(-closed*1.1);box(-10,-10,150,26,13,'#f472b6',6);RS();RS()}
function tube(x,y,s,t,k){S();X.translate(x,y);X.scale(s,s);for(let i=0;i<=20;i++){const yy=-300+i*30;const sq=abs(((i/20)-k))<.08?.55:1;box(-60*sq,yy,120*sq,32,10,'#f9a8d4',4)}ell(0,-300+k*600,48,56,'#a16207',6);RS()}
function lungs(x,y,s,d){S();X.translate(x,y);X.scale(s,s);pth('M-30 -200 Q-200 -200 -200 0 Q-200 120 -40 100Z','#fda4af',7);pth('M30 -200 Q200 -200 200 0 Q200 120 40 100Z','#fda4af',7);
  X.beginPath();X.moveTo(-230,150-d*40);X.quadraticCurveTo(0,60-d*80,230,150-d*40);stk(26,'#dc2626');RS()}
function mapBadge(x,y,hi,t){S();X.globalAlpha=.97;box(x-110,y-160,220,330,30,'#fff',6);RS();torso(x,y+50,.36,hi,t)}

// 1 saliva
KW.saliva={0:'ريقك يسيل قبل ما تاكل',3:'مخك: جهزوا الفم!',4:'≈ لتر ريق كل يوم',5:'تخيل ليمونة…',8:'الريق يحمي أسنانك'};
ITEM.saliva=(b,tb,bp,t)=>{
  if(b===4){solid('#ecfeff');bottle(420,380,1.3,eo(tb/2));T('١ لتر',420,400,70,'#fff',8,'#1e3a8a');return}
  if(b>=5&&b<=7){solid('#fefce8');lemon(200,330,1.4);mouthBig(660,360,.7,.5,t);pth('M620 440 q6 40 0 70',null,8,'#7dd3fc');return}
  if(b===3){solid('#fdf2f8');brain(430,330,2.0,'happy','#ff8fb1');for(let i=0;i<3;i++){const p=(t+i/3)%1;S();X.globalAlpha=1-p;X.beginPath();X.arc(430,330,180+p*200,0,TAU);stk(8,'#f472b6');RS()}return}
  kitchen(t);person(250,470,1.05,{c:'#ec4899',face:'happy',hair:'#111',ar:[-30,-40]});soft(()=>box(-300,420,PW+600,60,8,'#a16207',0));box(-300,420,PW+600,60,8,null,6);soft(()=>box(150,380,220,40,8,'#334155',0));ell(330,378,90,18,'#1f2937',6);fries(330,372,.45);
  for(let i=0;i<3;i++){S();X.globalAlpha=.6;X.beginPath();X.moveTo(380,250+i*30);for(let k=0;k<12;k++)X.lineTo(400+k*30,250+i*30+sin(k+t*4)*14);stk(7,'#fb923c');RS()}
  person(720,600,1.2,{c:'#f59e0b',face:b>=1?'laugh':'smile'});
  if(b>=2){pth('M738 338 q6 30 0 60',null,7,'#7dd3fc');circ(738,400+(t*60%30),9,'#7dd3fc',3)}
};
// 2 amylase
KW.amylase={0:'الهضم يبدأ في فمك',2:'يصير حلو!',3:'النشا ← سكر',5:'لازم يتكسر صغير',7:'قطع + طحن'};
ITEM.amylase=(b,tb,bp,t)=>{
  solid('#fff1f2');const chew=abs(sin(t*5));
  mouthBig(430,380,1.15,b<=3?chew*.6:.35,t,{food:()=>{if(b<=1)bread(0,40,.9);else for(let i=0;i<5;i++){box(-130+i*55,20+R(i)*30,44,44,8,b>=2?'#fff':'#f59e0b',5);if(b>=2)sparkle(-100+i*55,10,14,'#fde047')}}});
  if(b<=1)bread(780,560,.9,b===1?.6:0);
};
// 3 flap
KW.flap={0:'الباب السري في حلقك',1:'طريق للهوا وطريق للأكل',3:'يتسكر في أقل من ثانية',4:'تسولف وأنت تاكل؟',6:'لا تتكلم وفمك مليان'};
ITEM.flap=(b,tb,bp,t)=>{
  if(b>=4&&b<=6){dining(t);person(300,620,1.15,{c:'#f59e0b',face:b===5?'shock':'laugh',ar:[-20,-60]});person(640,620,1.1,{c:'#0ea5e9',face:'shock'});soft(()=>box(60,500,820,40,10,'#92400e',0));box(60,500,820,40,10,null,6);box(100,540,30,200,6,'#78350f',5);box(810,540,30,200,6,'#78350f',5);kabsa(470,470,.6,.2);
    if(b===4)bubbleT(330,220,'وبعدين قال لي…!',46);if(b===5){for(let i=0;i<6;i++){const a=i*TAU/6;ln([[300+cos(a)*120,300+sin(a)*90],[300+cos(a)*160,300+sin(a)*120]],8,'#ef4444')}}return}
  solid('#fdf2f8');const cl2=b>=2?abs(sin(t*2)):0;throat(440,380,.9,cl2,t);
  if(b>=2){const p=(t*.5)%1;circ(555,80+p*500,26,'#a16207',5)}
};
// 4 wave
KW.wave={0:'تبلع وأنت مقلوب!',2:'موجات تعصر الأكل',3:'مثل معجون الأسنان',4:'رواد الفضاء يبلعون عادي',7:'≈ ١٠ ثواني',9:'الحرقة'};
ITEM.wave=(b,tb,bp,t)=>{
  if(b===4||b===5){space(t);S();X.translate(420,320);X.rotate(sin(t)*.3+PI*.1);person(0,120,1.1,{c:'#f8fafc',face:'happy'});RS();burger(560,180,.45);return}
  if(b===3){solid('#ecfeff');S();X.translate(430,360);X.rotate(-.2);box(-280,-60,520,120,30,'#e0f2fe',7);box(240,-30,60,60,10,'#2563eb',6);RS();const p=(t*.8)%1;S();X.globalAlpha=1;box(140+p*-300,280,60,160,20,'#fff',5);RS();return}
  if(b>=9){solid('#fff7ed');torso(430,470,.85,'eso',t);for(let i=0;i<5;i++){const y=(t*120+i*40)%120;pth(`M${410+i*10} ${210-y} q10 -20 0 -40`,null,6,'#f97316')}return}
  solid('#fdf2f8');tube(430,370,1.0,t,(t*.45)%1);
  if(b>=7){clock(820,320,90,t,t*.3,0)}
};
// 5 hiccup
KW.hiccup={0:'الحازوقة!',2:'الحجاب الحاجز',4:'تتضايق… وتنط فجأة',6:'حازوقة سنين!',7:'تروح لحالها'};
ITEM.hiccup=(b,tb,bp,t)=>{
  if(b<=1){dining(t);soda(700,520,.8);person(400,640,1.2,{c:'#f59e0b',face:(t*1.4%1)<.2?'shock':'smile'});if((t*1.4%1)<.3){S();X.globalAlpha=1;bubbleT(470,220,'هِك!',60);RS()}return}
  solid('#fff1f2');const jump=(t*1.2%1)<.15?1:0;lungs(430,400,1.0,b>=4?jump:.3+.2*sin(t*2));
  if(b===4||b===5){soda(800,480,.7)}
  if(b===6){clock(800,260,100,t*20,t*4,0)}
};
// 6 stretch
KW.stretch={0:'معدتك تنفخ!',1:'فاضية = قد قبضتك',2:'تشيل أكثر من لتر',3:'العزايم تختبرها',4:'طيات مثل الأكورديون',7:'تضغط تحت الرئة'};
ITEM.stretch=(b,tb,bp,t)=>{
  if(b===3){dining(t);person(480,560,1.0,{c:'#f59e0b',face:'laugh'});soft(()=>box(80,520,820,30,10,'#92400e',0));box(80,520,820,30,10,null,6);for(let i=0;i<3;i++)kabsa(230+i*270,500,.6,0);return}
  solid('#fff7ed');const k=b===1?.0:b>=2?eo(cl(tb/2)):0.5;const sc=.6+.7*k;
  if(b===1){S();X.translate(250,360);X.scale(1.4,1.4);circ(0,0,70,'#f2c9a0',7);for(let i=0;i<4;i++)ell(-45+i*30,-50,16,24,'#f2c9a0',5);RS()}
  stomach(b===1?620:440,380,b===1?.55:sc,{fill:b>=2?.65:.2,t,folds:b===4,face:b>=7?'shock':'happy'});
  if(b>=7)lungs(440,150,.45,.2);
};
// 7 acid
KW.acid={0:'في بطنك حمض!',2:'يتآكل بعض المعادن',3:'يقتل أغلب الجراثيم',5:'طبقة مخاط = درع',7:'تعصر مثل الغسالة'};
ITEM.acid=(b,tb,bp,t)=>{
  solid('#f7fee7');stomach(430,390,1.25,{fill:.55,acid:true,t,shield:b>=5,face:b>=5?'happy':'smile'});
  if(b===2){S();X.translate(430,420);X.scale(2.4,2.4);X.rotate(t);const k=1-cl(tb/3)*.6;for(let i=0;i<6;i++){X.rotate(TAU/6);box(-14*k,-60*k,28*k,24*k,4,'#94a3b8',4)}circ(0,0,40*k,'#94a3b8',5);circ(0,0,16*k,'#f7fee7',4);RS()}
  if(b===3||b===4)for(let i=0;i<4;i++)germ(330+i*70,360+R(i)*80,.45,t,'#a3a3a3',(t+i)%2<1?'shock':'sad');
  if(b>=6){S();X.translate(800,560);person(0,0,.9,{c:'#fde047',face:'happy'});RS()}
};
// 8 renew
KW.renew={0:'معدتك تبدل بطانتها',2:'خلايا جديدة كل كم يوم',3:'مو نفس سطح الأسبوع الماضي',6:'الأمعاء أسرع!'};
ITEM.renew=(b,tb,bp,t)=>{
  solid('#fdf2f8');S();X.translate(440,380);for(let i=0;i<8;i++)for(let j=0;j<5;j++){const id=i*5+j;const fresh=b>=2&&((t*2+R(id)*6)%6)<1.2;box(-360+i*92,-230+j*92,84,84,18,fresh?'#fb7185':'#fda4af',5);if(fresh)sparkle(-318+i*92,-188+j*92,14,'#fff')}RS();
  if(b===3){soft(()=>box(330,260,240,220,20,'#fff',0));box(330,260,240,220,20,null,6);box(330,260,240,56,20,'#ef4444',6);T('٧ أيام',450,400,60,L,0)}
};
// 9 gurgle
KW.gurgle={0:'بطنك يقرقر!',3:'هوا وسوائل تتحرك',4:'حتى وبطنك فاضي',5:'حملة تنظيف',8:'جوعان = صوت أعلى'};
ITEM.gurgle=(b,tb,bp,t)=>{
  if(b<=2||b>=8){classroom(t);person(200,560,1.25,{c:'#64748b',face:'smile',hair:'#111',ar:[-10,-80]});for(let i=0;i<3;i++){soft(()=>box(380+i*170,500,140,30,8,'#92400e',0))}
    person(540,560,1.0,{c:'#f59e0b',face:b>=2?'shock':'smile'});person(380,560,.95,{c:'#0ea5e9',face:b>=2?'laugh':'smile'});person(720,560,.95,{c:'#a855f7',face:b>=2?'laugh':'smile'});
    if(b>=1)for(let i=0;i<3;i++){const p=(t*1.3+i/3)%1;S();X.globalAlpha=1-p;X.beginPath();X.arc(540,470,40+p*140,-PI*.2,PI*.2);stk(8,'#f59e0b');X.beginPath();X.arc(540,470,40+p*140,PI*.8,PI*1.2);stk(8,'#f59e0b');RS()}
    if(b===1)bubbleT(560,150,'قررررر!',58);return}
  solid('#fff7ed');torso(440,470,.85,'small',t);
  if(b===5||b===6){const p=(t*.3)%1;S();X.translate(360+p*160,470);X.rotate(.4);box(-6,-90,12,120,6,'#a16207',4);box(-40,20,80,40,8,'#facc15',5);RS()}
  if(b>=3&&b<=4)for(let i=0;i<8;i++){const p=(t*.5+i/8)%1;circ(380+R(i)*120,520-p*120,8+R(i)*6,'rgba(186,230,253,.9)',3)}
};
// 10 full
KW.full={0:'الشبع يوصل متأخر',2:'≈ ٢٠ دقيقة',3:'تكمل الصحن الثاني!',5:'كل على مهلك',6:'هرمون الجوع',8:'جسمك عنده ساعة أكل'};
ITEM.full=(b,tb,bp,t)=>{
  if(b===3||b===4){dining(t);for(let i=0;i<4;i++){const k=pop(tb,i*.4);if(k>0)at(0,440,560-i*40,k,()=>ell(0,0,200,40,'#e5e7eb',6))}person(700,620,1.15,{c:'#f59e0b',face:b===4?'sad':'laugh'});return}
  solid('#f0f9ff');stomach(240,470,.6,{fill:.8,t,face:'happy'});brain(720,260,1.0,b>=2?'confused':'happy','#ff8fb1');
  const p=cl(b===1||b===2?(t*.15)%1:0);S();X.translate(320+p*330,380-p*100);X.rotate(-.3);box(-50,-34,100,68,8,'#fff',5);pth('M-50 -34 L0 6 L50 -34',null,5);RS();
  if(b===2||b>=6)clock(700,520,80,t*3,t*.4,0);
};
// 11 intestine
KW.intestine={0:'أمعاءك أطول منك!',2:'أطول منك ×٣',3:'هنا يتفكك الأكل',5:'المعدة تطبخ والأمعاء توزّع',7:'الغليظة تسحب الموية'};
ITEM.intestine=(b,tb,bp,t)=>{
  if(b===2){solid('#fdf2f8');person(160,640,1.2,{c:'#f59e0b',face:'shock'});const k=eo(tb/2);box(260,420,600*k,40,20,'#fda4af',6);for(let i=1;i<=3;i++)if(k*3>=i)T('×'+AR(i),260+i*200-100,380,44,L,0);return}
  solid('#fff7ed');torso(440,470,.85,b>=7?'large':'small',t);
  if(b>=5&&b<=6){for(let i=0;i<5;i++){const p=(t*.4+i/5)%1;box(700,180+p*360,50,40,8,['#f59e0b','#22c55e','#ef4444'][i%3],4)}ln([[690,170],[690,560]],6);ln([[760,170],[760,560]],6)}
};
// 12 villi
KW.villi={0:'داخل أمعاءك سجادة!',1:'نتوءات مثل الشعر',3:'المساحة = غرفة كبيرة',5:'تمسك الفيتامينات'};
ITEM.villi=(b,tb,bp,t)=>{
  if(b===3||b===4){dining(t);soft(()=>box(260,200,600,380,10,'#fda4af',0));S();X.beginPath();rr(260,200,600,380,10);X.clip();for(let i=0;i<40;i++)for(let j=0;j<10;j++){const x=270+i*15,y=210+j*40;pth(`M${x} ${y+30} q${4+sin(t*3+i)*4} -24 0 -30`,null,5,'#be185d')}RS();person(140,620,.9,{c:'#f59e0b',face:'shock'});return}
  solid('#fff1f2');X.fillStyle='#fecdd3';X.fillRect(-300,520,PW+600,300);
  for(let i=0;i<8;i++){const x=90+i*95,sw=sin(t*2+i)*10;S();X.translate(x,520);X.rotate(sw*.01);soft(()=>box(-30,-300,60,300,30,'#fb7185',0));box(-30,-300,60,300,30,null,5);if(b>=2)for(let k=0;k<6;k++)ln([[-30,-260+k*45],[-46,-272+k*45]],5,'#be123c');RS()}
  if(b>=5)for(let i=0;i<8;i++){const p=(t*.5+i/8)%1;circ(80+R(i)*760,300+p*200,10,['#22c55e','#f59e0b','#3b82f6'][i%3],3)}
};
// 13 bacteria
KW.bacteria={0:'في بطنك مدينة!',2:'تريليونات!',3:'أغلبها صديقة',5:'حلويات بس؟ تزعل!',6:'خضار وفواكه = وجبتها',8:'بطنك يسولف مع مخك'};
ITEM.bacteria=(b,tb,bp,t)=>{
  solid(b===5?'#fef2f2':'#f0fdf4');X.fillStyle='#bbf7d0';X.fillRect(-300,440,PW+600,400);
  for(let i=0;i<5;i++){const x=110+i*170;S();X.translate(0,-120);soft(()=>box(x-60,380-((i*53)%80),120,180+((i*53)%80),10,['#a7f3d0','#bae6fd','#fde68a'][i%3],0));box(x-60,380-((i*53)%80),120,180+((i*53)%80),10,null,5);for(let k=0;k<3;k++)box(x-36,410-((i*53)%80)+k*50,24,26,4,'#fff',3);RS()}
  for(let i=0;i<6;i++)germ(110+i*135,500,.7,t+i,['#22c55e','#38bdf8','#f59e0b'][i%3],b===5?'sad':'happy');
  if(b===5){S();X.translate(760,280);for(let i=0;i<3;i++){box(-60+i*20,-40-i*30,120,40,14,['#f472b6','#a78bfa','#fde047'][i],5)}RS()}
  if(b>=6&&b<=7)veg(700,180,.8);
  if(b>=8){brain(760,240,.7,'happy','#ff8fb1');ln([[700,300],[560,480]],6,'#f472b6')}
};
// 14 liver
KW.liver={0:'الكبد مدير المصنع',2:'يفحص وينظف السموم',2.5:'',3:'يقدر يرجع ينمو!',5:'من أكبر الأعضاء'};
ITEM.liver=(b,tb,bp,t)=>{
  solid('#fff7ed');S();X.translate(420,400);X.scale(2.2,2.2);soft(()=>pth('M-120 -40 Q-60 -110 70 -80 Q130 -60 90 10 Q30 60 -110 30Z','#9f1239',0));pth('M-120 -40 Q-60 -110 70 -80 Q130 -60 90 10 Q30 60 -110 30Z',null,4);face(-10,-20,b>=4?'laugh':'happy');
  pth('M-50 -95 Q0 -140 50 -95Z','#facc15',3);RS();
  if(b===1||b===2){for(let i=0;i<4;i++){const p=(t*.4+i/4)%1;box(-60+p*300,620,70,40,8,['#f59e0b','#22c55e','#3b82f6','#a3a3a3'][i],4)}}
  if(b===2){for(let i=0;i<3;i++)germ(780,220+i*120,.4,t+i,'#a3a3a3','shock')}
  if(b===3){const k=eo(tb/2);S();X.globalAlpha=.6;X.translate(420,400);X.scale(2.2*k,2.2*k);pth('M-120 -40 Q-60 -110 70 -80 Q130 -60 90 10 Q30 60 -110 30Z','#fda4af',3);RS()}
  if(b>=5)torso(760,450,.42,'liver',t);
};
// 15 sleepy
KW.sleepy={0:'النعسة بعد الغدا',2:'جسمك يركز على الهضم',4:'الوجبة الكبيرة = نعسة أقوى',5:'الخفيفة = نشاط',7:'لا تنسدح على طول'};
ITEM.sleepy=(b,tb,bp,t)=>{
  dining(t);soft(()=>box(80,520,620,30,10,'#92400e',0));kabsa(390,500,.8,b>=1?.8:.2);
  const sl=b>=1&&b<5?1:0;S();X.translate(660,620);X.rotate(sl*.12*sin(t));person(0,0,1.25,{c:'#f59e0b',face:sl?'sleepy':b>=5?'happy':'smile'});RS();
  if(sl)zzz(700,240,t);
  if(b===2||b===3){torso(220,330,.45,'stomach',t);for(let i=0;i<4;i++){const p=(t*.6+i/4)%1;circ(220+cos(i)*80*(1-p),300+sin(i)*60*(1-p),8,'#ef4444',0)}}
};
const ORDER=['saliva','amylase','flap','wave','hiccup','stretch','acid','renew','gurgle','full','intestine','villi','bacteria','liver','sleepy'];
const ORG={saliva:'mouth',amylase:'mouth',flap:'eso',wave:'eso',hiccup:'eso',stretch:'stomach',acid:'stomach',renew:'stomach',gurgle:'small',full:'stomach',intestine:'small',villi:'small',bacteria:'large',liver:'liver',sleepy:'stomach'};
const ICONB={saliva:2,amylase:0,flap:2,wave:4,hiccup:2,stretch:2,acid:0,renew:2,gurgle:1,full:3,intestine:0,villi:1,bacteria:0,liver:0,sleepy:1};
const ACC='#f97316';
const FOC={saliva:[720,520,1.4],flap:[440,330,1.1],hiccup:[430,360,1.1],stretch:[440,380,1.2],acid:[430,390,1.0],gurgle:[540,470,1.3],full:[440,480,1.0],sleepy:[600,520,1.2],wave:[420,320,1.1],amylase:[430,380,1.0],renew:[440,380,1.0],intestine:[440,420,1.0],villi:[440,400,1.0],bacteria:[440,500,1.0],liver:[420,400,1.0]};
function iconC(id,x,y,r,t=2){S();X.beginPath();X.arc(x,y,r,0,TAU);X.fillStyle='#fff';X.fill();X.clip();X.translate(x,y);const f=FOC[id]||[PW/2,PH/2,1];const s=(2*r)/PH*1.15*f[2];X.scale(s,s);X.translate(-f[0],-f[1]);ITEM[id](ICONB[id],3.5,.5,t);RS();circ(x,y,r,null,8,'#fff');circ(x,y,r+5,null,4,L)}
