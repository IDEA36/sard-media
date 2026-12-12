// ===== long6 scenes: local coords 0..1160 x 0..730 (rendered full-screen) =====
const PW=1160,PH=730;
function solid(c){X.fillStyle=c;X.fillRect(-300,-200,PW+600,PH+400)}
function grad(a,b){X.fillStyle=lg(0,0,0,PH,[[0,a],[1,b]]);X.fillRect(-300,-200,PW+600,PH+400)}
const KW={},ITEM={};
const NIGHT=['#0f1640','#2b2a6e'],DAY=['#bfe6ff','#fff4d6'];
function stars(t,n=40){for(let i=0;i<n;i++){const x=R(i)*PW,y=R(i+40)*PH*.55;S();X.globalAlpha=.4+.6*abs(sin(t*1.5+i));sparkle(x,y,5+R(i+3)*7,'#fff7c2');RS()}}
function moon(x,y,r){circ(x,y,r,'#fde68a',6);circ(x+r*.45,y-r*.25,r*.85,'#2b2a6e',0)}
function zzz(x,y,t,s=1,col='#c7d2fe'){for(let i=0;i<3;i++){const p=(t*.6+i/3)%1;S();X.globalAlpha=1-p;T('z',x+p*90*s+i*10,y-p*140*s,(34+i*12)*s,col,6,L);RS()}}
// bedroom at night (or day) with a bed; sleeper lies with head at left
function room(t,night=true){
  grad(...(night?NIGHT:DAY));
  // window
  box(760,70,300,260,16,night?'#111a4a':'#9fdcff',8);S();X.beginPath();rr(760,70,300,260,16);X.clip();if(night){stars(t,14);moon(980,150,46)}else{circ(990,140,50,'#fde047',6)}RS();
  ln([[910,70],[910,330]],7);ln([[760,200],[1060,200]],7);
  pth('M730 60 Q760 200 735 360 L760 360 L760 60Z','#7c3aed',5);pth('M1090 60 Q1060 200 1085 360 L1060 360 L1060 60Z','#7c3aed',5);
  // floor
  X.fillStyle=night?'#3b2f63':'#e9c89b';X.fillRect(-300,560,PW+600,400);ln([[-300,560],[PW+300,560]],6);
  // lamp + small shelf
  box(60,380,120,180,12,night?'#4c3d7a':'#d6a46c',6);circ(120,345,40,night?'#fde047':'#fef3c7',6);ln([[120,385],[120,380]],6);
  if(night){S();X.globalAlpha=.18;circ(120,345,140,'#fde047',0);RS()}
}
function bed(x,y,s,blanket='#3b82f6'){S();X.translate(x,y);X.scale(s,s);
  box(-330,-40,660,90,14,'#8b5a2b',7);box(-350,-190,40,260,10,'#6b4423',7);box(310,-120,40,190,10,'#6b4423',7);
  box(-310,-70,620,50,18,'#fff',6);RS()}
function sleeper(x,y,s,o={}){ // lying kid, head at left; o.face, o.blanket, o.jump(0..1)
  S();X.translate(x,y-(o.jump||0)*120*s);X.rotate(-(o.jump||0)*.6);X.scale(s,s);
  box(-300,-130,90,60,26,'#fff',6); // pillow
  S();X.translate(-250,-118);X.rotate(-.25);circ(0,0,52,'#fff',6);pth('M-54 -10 Q-58 -66 0 -64 Q54 -66 56 -12 Q40 -40 0 -38 Q-36 -40 -54 -10Z','#2a211b',5);face(4,6,o.face||'sleepy');RS();
  pth(`M-190 -110 Q60 -150 300 -112 L310 -40 Q60 -20 -190 -40Z`,o.blanket||'#3b82f6',6);
  pth('M-150 -96 Q60 -124 280 -98',null,3,'rgba(255,255,255,.5)');RS()}
function bigText(txt,x,y,size,col='#fff',bg='#ef4444',k=1){if(k<=0)return;if(y<160||y>560)y=180;at(0,x,y,k,()=>{const w=TW(txt,size)+80;box(-w/2,-size*.85,w,size*1.7,size*.6,bg,7);T(txt,0,size*.08,size,col)})}
function gauge(x,y,r,k,col,lab){circ(x,y,r,'#fff',8);X.beginPath();X.moveTo(x,y);X.arc(x,y,r-8,-PI/2,-PI/2+TAU*k);X.closePath();X.fillStyle=col;X.fill();circ(x,y,r*.55,'#fff',6);T(lab,x,y+6,r*.38,L)}
function arrowUp(x,y,s,col='#22c55e'){pth(`M${x} ${y-60*s} L${x+45*s} ${y} L${x+18*s} ${y} L${x+18*s} ${y+60*s} L${x-18*s} ${y+60*s} L${x-18*s} ${y} L${x-45*s} ${y}Z`,col,6)}
function bubbleT(x,y,txt,size=46,fill='#fff'){const w=TW(txt,size)+80;box(x-w/2,y-size,w,size*2,size*.7,fill,6);pth(`M${x-30} ${y+size-3} L${x-50} ${y+size+40} L${x+5} ${y+size-3}`,fill,6);X.fillStyle=fill;X.fillRect(x-28,y+size-8,30,10);T(txt,x,y+4,size,L)}
function eyeBig(x,y,s,open,look=0,lid='#f2c9a0'){S();X.translate(x,y);X.scale(s,s);ell(0,0,170,105,'#fff',8);
  S();X.beginPath();X.ellipse(0,0,166,101,0,0,TAU);X.clip();circ(look,0,62,'#7c4a1e',0);circ(look,0,30,L,0);circ(look+18,-18,12,'#fff',0);
  X.fillStyle=lid;X.fillRect(-200,-140,400,140*(1-open)+ (open<1?20:0));if(open<1)ln([[-170,-140+140*(1-open)+20],[170,-140+140*(1-open)+20]],6);RS();ell(0,0,170,105,null,8);RS()}
function germ(x,y,s,t,col='#84cc16'){S();X.translate(x,y+sin(t*5+x)*8);X.scale(s,s);for(let i=0;i<8;i++){const a=i*TAU/8+t;ln([[cos(a)*40,sin(a)*40],[cos(a)*62,sin(a)*62]],6)}circ(0,0,44,col,6);face(0,0,'happy');RS()}
function thermo(x,y,k,col='#ef4444'){box(x-28,y-260,56,280,28,'#fff',7);circ(x,y+40,50,col,7);box(x-14,y-240+(1-k)*240,28,260-(1-k)*240,14,col,0);for(let i=0;i<5;i++)ln([[x+28,y-220+i*50],[x+48,y-220+i*50]],5)}
function alarm(x,y,s,txt,ring=0){S();X.translate(x+sin(ring*40)*6*ring,y);X.scale(s,s);circ(-70,-95,34,'#ef4444',6);circ(70,-95,34,'#ef4444',6);ln([[-60,90],[-80,120]],10);ln([[60,90],[80,120]],10);
  circ(0,0,120,'#ef4444',8);box(-92,-48,184,96,18,'#111827',6);T(txt,0,6,70,'#4ade80',0,L,'center');RS()}
function toothbrush(x,y,s,r=0){S();X.translate(x,y);X.rotate(r);X.scale(s,s);box(-160,-14,260,28,14,'#22d3ee',6);box(90,-30,80,26,8,'#fff',5);for(let i=0;i<6;i++)ln([[96+i*13,-30],[96+i*13,-52]],5,'#93c5fd');RS()}
function football(x,y,r,rot=0){S();X.translate(x,y);X.rotate(rot);circ(0,0,r,'#fff',6);pth(`M0 ${-r*.35} L${r*.33} ${-r*.1} L${r*.2} ${r*.3} L${-r*.2} ${r*.3} L${-r*.33} ${-r*.1}Z`,L,0);RS()}
function lock(x,y,s,open=0){S();X.translate(x,y);X.scale(s,s);X.beginPath();X.arc(0,-50-open*30,48,PI,0);stk(18,'#475569');box(-75,-50,150,120,20,'#f59e0b',7);circ(0,0,14,L,0);box(-5,0,10,34,4,L,0);RS()}
function wave(x,y,w,amp,t,col='#60a5fa',lw=8){X.beginPath();for(let i=0;i<=60;i++){const xx=x+i*w/60;X.lineTo(xx,y+sin(i*.5-t*6)*amp)}stk(lw,col)}
function person(x,y,s,o={}){kid(x,y,s,Object.assign({c:'#10b981',hair:'#3f2a1d'},o))}

// 1 الطيحة اللي تصحيك
KW.jerk={0:'الرعشة النومية',4:'الرعشة النومية',5:'٧٠٪ من الناس',6:'مخك يفهمها غلط',8:'تزيد مع التعب والمنبهات'};
ITEM.jerk=(b,tb,bp,t)=>{
  if(b===2){grad('#7dd3fc','#e0f2fe');for(let i=0;i<14;i++){const y=(R(i)*PH*2-t*900)%(PH+300);ln([[R(i+5)*PW,PH-y],[R(i+5)*PW,PH-y+120]],6,'rgba(255,255,255,.9)')}
    cloud(200,200+((t*300)%500),1,'#fff',false);cloud(900,600-((t*260)%700),.8,'#fff',false);
    at(0,580,560,1,()=>{kid(0,0,1.0,{c:'#f59e0b',face:'shock',al:[200,250],ar:[-20,-70]})},sin(t*8)*.3);bigText('آآآآه!',580,90,70,'#fff','#ef4444',pop(tb,.1));return}
  room(t);bed(560,560,1.05);
  const jump=b===3?eob(tb/.35)*(1-cl((tb-1.6)/.6)):0;
  sleeper(560,560,1.05,{face:b>=3&&b<=4?'shock':'sleepy',jump});
  if(b<2||b>=6)zzz(380,380,t);
  if(b===3||b===4){for(let i=0;i<6;i++){const a=i*TAU/6;ln([[420+cos(a)*130,330+sin(a)*90],[420+cos(a)*170,330+sin(a)*120]],8,'#fde047')}bubbleT(420,170,'وش صار؟!',54)}
  if(b>=5&&b<=7){S();X.globalAlpha=.92;box(640,120,440,330,40,'#fff',7);RS();brain(860,290,1.1,b===7?'shock':'confused','#ff8fb1');
    if(b===5)bigText('٧٠٪',860,90,70,'#fff','#7c3aed',pop(tb,.2));if(b>=6){T(b===7?'امسك نفسك!':'أطيح؟!',860,440,46,'#ef4444',6,'#fff')}}
  if(b>=8){bigText('تعبان + منبهات = أكثر',580,90,52,'#fff','#2563eb',pop(tb,.1))}
};
// 2 تكبر وأنت نايم
KW.grow={0:'هرمون النمو',1:'أكبر دفعة: في النوم العميق',3:'«نام بدري!»',5:'يصلّح العضلات',7:'السهر = تفويت'};
ITEM.grow=(b,tb,bp,t)=>{
  if(b===3||b===4){room(t,false);person(360,620,1.3,{c:'#ec4899',face:'angry',ar:[-30,-80],hair:'#111'});bubbleT(560,170,'نام بدري!',70,'#fff');
    person(820,620,1.05,{c:'#f59e0b',face:b===4?'happy':'sad'});if(b===4)bigText('طلعت تعرف السالفة!',580,640,46,'#fff','#16a34a',pop(tb,.2));return}
  if(b>=7){grad('#0b1030','#1e1b4b');stars(t);box(200,140,760,460,40,'#111827',8);box(230,170,700,400,24,'#38bdf8',0);
    S();X.translate(580,520);kid(0,0,1.05,{c:'#f59e0b',face:'sleepy'});RS();phone(700,380,.7,{scr:'#38bdf8'});T('٣:٠٠',580,240,90,'#fff',8);bigText('السهر يفوّت شغل جسمك',580,660,44,'#fff','#ef4444',pop(tb,.2));return}
  room(t);
  // growth ruler on wall
  box(470,60,70,480,10,'#fef3c7',6);for(let i=0;i<10;i++)ln([[470,90+i*45],[500,90+i*45]],5);
  const g=b>=1?cl((t%6)/6):0;arrowUp(505,500-g*360,.8);
  bed(620,560,.95);sleeper(620,560,.95);zzz(470,400,t,.8);
  if(b>=1){for(let i=0;i<10;i++){const p=(t*.5+i/10)%1;S();X.globalAlpha=1-p;sparkle(600+R(i)*300,480-p*300,14,'#fde047');RS()}bigText('هرمون النمو',800,120,52,'#1e1b4b','#fde047',pop(tb,.1))}
  if(b>=5){for(let i=0;i<3;i++)at(0,700+i*130,300,pop(tb,i*.3),()=>{box(-50,-22,100,44,14,'#fda4af',5);ln([[-20,-22],[-20,22]],4);ln([[20,-22],[20,22]],4)},.4)}
};
// 3 أطول في الصباح
KW.taller={0:'الصبح أطول',2:'≈ ١ سم!',4:'الأقراص بين الفقرات',5:'الجاذبية تضغطها',6:'بالليل ترجع تنفخ'};
ITEM.taller=(b,tb,bp,t)=>{
  if(b>=4&&b<=6){solid('#f1f5f9');const sq=b===5?eo(tb/1.5)*.35:b===6?.35-eo(tb/1.5)*.35:0;
    for(let i=0;i<5;i++){const y=165+i*88;box(430,y,300,60-0,26,'#f8fafc',6);const dh=30*(1-sq);box(450,y+62,260,dh,dh/2,'#fb7185',5)}
    if(b===5)for(let i=0;i<4;i++){const x=320+i*170;pth(`M${x} 30 L${x} 90`,null,8,'#ef4444');pth(`M${x-18} 70 L${x} 95 L${x+18} 70`,null,8,'#ef4444')}
    return}
  grad('#fde68a','#fef3c7');box(520,40,120,640,12,'#fff',6);for(let i=0;i<16;i++)ln([[520,60+i*40],[i%2?545:565,60+i*40]],5);
  const k=b>=1?eo(tb/1):1;person(330,690,1.2+.04*k,{c:'#f59e0b',face:'happy'});person(830,690,1.2,{c:'#6366f1',face:'smile'});
  circ(180,200,44,'#fde047',6);moon(980,200,40);T('الصبح',180,275,44,L,0);T('الليل',980,275,44,L,0);
  ln([[230,330-12*k],[460,330-12*k]],6,'#ef4444');ln([[720,330],[960,330]],6,'#ef4444');
  if(b>=2)bigText('≈ ١ سم!',580,360,62,'#fff','#ef4444',pop(tb,.1));
  if(b>=7)bigText('صوّر الصبح!',580,620,52,'#fff','#16a34a',pop(tb,.1));
};
// 4 مخك ينظف نفسه
KW.clean={0:'تنظيف المخ',3:'وقت عمال النظافة',4:'سائل يغسل المخ',5:'+٦٠٪ مسافات',6:'راس صافي'};
ITEM.clean=(b,tb,bp,t)=>{
  const night=b>=2;grad(...(night?['#1e1b4b','#3730a3']:['#bae6fd','#e0f2fe']));if(night)stars(t,20);
  brain(580,420,2.0,b>=6?'happy':b>=2?'sleepy':'confused','#ff8fb1');
  const trash=b<4?1:b===4?1-cl(tb/3):0;
  for(let i=0;i<14;i++){const x=380+R(i)*400,y=270+R(i+9)*200;S();X.globalAlpha=trash;box(x,y,26,26,6,['#a16207','#65a30d','#78716c'][i%3],4);RS()}
  if(b===4||b===5){S();X.globalAlpha=.55;wave(240,560-(tb*30%60),680,18,t,'#38bdf8',26);wave(240,300+(tb*20%40),680,14,t+1,'#7dd3fc',20);RS()}
  if(b===3){for(let i=0;i<3;i++)at(0,250+i*330,630,pop(tb,i*.3),()=>{box(-80,-50,160,80,16,'#f97316',6);circ(-45,38,20,L,0);circ(45,38,20,L,0)})}
  if(b===5)gauge(980,150,110,.6*eo(tb/1.2),'#22c55e','+٦٠٪');
  if(b===1)bigText('زحمة تفكير طول اليوم',580,80,50,'#fff','#ef4444',pop(tb,.1));
  if(b>=7){S();X.globalAlpha=.9;box(60,380,400,140,30,'#fff',6);RS();T('بعد سهرة…',260,420,40,L,0);for(let i=0;i<8;i++)box(90+i*45,460,30,30,6,'#a16207',3)}
};
// 5 الأحلام وعيونك تتحرك
KW.dream={0:'عيونك تتحرك!',2:'نوم حركة العين السريعة',4:'دورة ≈ ساعة ونص',5:'≈ ساعتين أحلام كل ليلة'};
ITEM.dream=(b,tb,bp,t)=>{
  if(b<=2){grad('#312e81','#4c1d95');stars(t,16);const lk=sin(t*9)*60;eyeBig(380,360,1.25,.12,lk,'#f2c9a0');eyeBig(800,360,1.25,.12,lk,'#f2c9a0');
    if(b>=1){for(let i=0;i<3;i++){const a=((t*2+i)%3)/3;S();X.globalAlpha=1-a;pth(`M${300+lk} ${250-a*60} q80 -30 160 0`,null,5,'#fde047');RS()}}
    if(b===2)bigText('REM',580,600,80,'#fff','#ef4444',pop(tb,.1));return}
  if(b===3||b===4){solid('#f8fafc');X.beginPath();for(let i=0;i<=200;i++){const x=80+i*5;const y=400+sin(i/200*TAU*4.5)*130;X.lineTo(x,y)}stk(10,'#6366f1');
    for(let i=0;i<5;i++){const x=80+(i+.25)*222;circ(x,230,28,'#f472b6',5);T('حلم',x,185,32,'#db2777',0)}
    T('٩٠ دقيقة',190,560,48,'#4f46e5',0);ln([[80,500],[302,500]],8,'#4f46e5');return}
  grad('#0f172a','#1e293b');box(170,60,820,460,20,'#f8fafc',8);S();X.beginPath();rr(176,66,808,448,16);X.clip();grad('#c4b5fd','#fbcfe8');
  for(let i=0;i<4;i++)cloud(250+i*240+((t*40)%240),200+R(i)*200,.7,'#fff',true);kid(580+sin(t*2)*200,450,.9,{c:'#f59e0b',face:'happy',walk:t*8});RS();
  for(let i=0;i<9;i++){const x=150+i*110;ell(x,690,50,60,'#334155',0);circ(x,620,26,'#334155',0)}
  if(b>=5)bigText('≈ ٢ ساعة أحلام!',580,600,54,'#fff','#ef4444',pop(tb,.1));
};
// 6 تنسى حلمك
KW.forget={0:'تنسى حلمك بسرعة',4:'مادة الحفظ قليلة',5:'أغلبه يطير بدقايق',6:'اكتبه على طول!'};
ITEM.forget=(b,tb,bp,t)=>{
  room(t,false);
  const pop1=b<=1?1:b===2?1-cl(tb/.6):0;
  person(420,650,1.25,{c:'#f59e0b',face:b>=2&&b<=3?'sad':b>=6?'happy':'smile'});
  if(pop1>0){at(0,780,230,pop1,()=>{thought(0,0,520,300,'#fff');S();X.beginPath();X.ellipse(0,0,250,140,0,0,TAU);X.clip();grad('#c4b5fd','#fbcfe8');
    for(let i=0;i<5;i++)star(-200+i*100,-80+R(i)*160,24,'#fde047',3);S();X.translate(0,60);X.rotate(-.5);pth('M0 -140 Q40 -80 30 20 L-30 20 Q-40 -80 0 -140Z','#e5e7eb',5);circ(0,-60,18,'#38bdf8',4);RS();RS()})}
  else if(b<6){S();X.globalAlpha=.8;for(let i=0;i<10;i++){const p=cl(tb/1.2);circ(780+cos(i)*p*300,230+sin(i*2)*p*200,14*(1-p)+2,'#c4b5fd',0)}RS();T('؟؟؟',780,230,120,'#a78bfa',8)}
  
  if(b>=6){box(700,330,330,260,16,'#fffbeb',7);for(let i=0;i<5;i++)ln([[730,380+i*42],[730+cl((tb-.3-i*.3)/.4)*260,380+i*42]],5,'#2563eb');bigText('اكتبه على طول!',780,180,52,'#fff','#16a34a',pop(tb,.1))}
};
// 7 جسمك ينقفل
KW.lock={0:'جسمك ينقفل',3:'مخك يطفي العضلات',4:'إلا العيون والنفَس',5:'زر أمان'};
ITEM.lock=(b,tb,bp,t)=>{
  if(b<=2){grad('#86efac','#bbf7d0');X.fillStyle='#4ade80';X.fillRect(-300,520,PW+600,400);ln([[-300,520],[PW+300,520]],6);box(900,260,200,260,6,null,12,'#fff');
    const k=b>=1?eo(tb/.5):0;person(420,600,1.4,{c:'#f59e0b',face:'happy',walk:k*1.2});football(560+k*450,560-k*260+k*k*80,40,t*8);
    if(b===2){room(t);bed(560,560,1.05);sleeper(560,560,1.05,{face:'shock',jump:.25+.1*sin(t*20)});T('بوم!',900,200,90,'#ef4444',10,'#fff')}return}
  room(t);bed(560,560,1.05);sleeper(560,560,1.05);zzz(380,380,t);
  if(b>=3){S();X.globalAlpha=.85;box(560,150,480,260,36,'#fff',6);RS();brain(680,280,.8,'sleepy','#ff8fb1');T('العضلات: إطفاء',880,230,38,L,0);lock(880,330,.5,0)}
  if(b===4){for(let i=0;i<2;i++){const x=340+i*40;circ(x,415,18,'rgba(250,204,21,.6)',0)}bigText('العيون + النفَس فقط',580,500,48,'#fff','#7c3aed',pop(tb,.1))}
  if(b>=5)bigText(b>=6?'يحميك حتى من نفسك':'زر أمان',580,500,52,'#fff','#16a34a',pop(tb,.1));
};
// 8 تتكلم وأنت نايم
KW.talk={0:'الكلام أثناء النوم',2:'≈ نص الأطفال',3:'جزء صاحي + جزء نايم',5:'ما يضر'};
ITEM.talk=(b,tb,bp,t)=>{
  if(b===1){room(t,false);person(330,650,1.35,{c:'#0ea5e9',face:'laugh',ar:[-20,-60]});person(800,650,1.3,{c:'#f59e0b',face:'confused'});bubbleT(330,150,'«الكورة لي!»',54);bubbleT(820,190,'ما قلت شي!',48);return}
  room(t);bed(560,560,1.05);sleeper(560,560,1.05,{face:b===0?'happy':'sleepy'});
  if(b===0||b>=6)at(0,420,200,pop(tb,.2),()=>bubbleT(0,0,b>=6?'…سري هو…':'لا لا… الكورة لي!',50));
  if(b===2)people(300,300,10,5,1.2,'#f59e0b','#cbd5e1',10,60);
  if(b===3||b===4){S();X.globalAlpha=.9;box(620,90,480,300,36,'#fff',6);RS();S();X.beginPath();X.rect(860,90,240,300);X.clip();brain(860,240,1.2,'happy','#fde047');RS();S();X.beginPath();X.rect(620,90,240,300);X.clip();brain(860,240,1.2,'sleepy','#a5b4fc');RS();ln([[860,110],[860,370]],5);T('صاحي',980,360,34,L,0);T('نايم',740,360,34,L,0)}
};
// 9 الريالة
KW.drool={0:'الريالة!',2:'تبلع كل دقيقة تقريبًا',4:'الجاذبية تسوي الباقي',5:'علامة نوم عميق'};
ITEM.drool=(b,tb,bp,t)=>{
  if(b===2){solid('#f8fafc');S();X.translate(560,360);X.scale(1.9,1.9);circ(0,0,90,'#fff',6);pth('M-92 -10 Q-96 -94 0 -92 Q92 -94 94 -12 Q66 -56 0 -54 Q-60 -56 -92 -10Z','#2a211b',5);face(0,0,'smile');RS();for(let i=0;i<3;i++){const y=((t*200+i*100)%200);circ(560,420+y,14,'#93c5fd',4)}clock(950,200,90,t,t*.2,0);return}
  room(t,b>=1&&b<5?true:false);bed(560,560,1.05,'#22c55e');sleeper(560,560,1.05,{face:'sleepy',blanket:'#22c55e'});
  const k=b===1||b>=4?eo(tb/2):0;S();X.globalAlpha=.85;ell(310,470,30+k*70,14+k*22,'#93c5fd',4);RS();
  if(b===1||b===6)bigText('خريطة العالم!',580,120,58,'#fff','#2563eb',pop(tb,.1));
  if(b===3)T('…',380,420,60,L,0);
  if(b===5)bigText('نوم عميق ✓'.replace('✓',''),580,120,58,'#fff','#16a34a',pop(tb,.1));
};
// 10 تتقلب
KW.toss={0:'تتقلب طول الليل',2:'عشرات المرات بالليلة',3:'مخك يقول: تقلّب!',5:'مباراة مصارعة'};
ITEM.toss=(b,tb,bp,t)=>{
  grad('#1e1b4b','#312e81');stars(t,10);
  // top view bed
  box(300,60,560,620,30,'#f8fafc',8);box(330,90,500,120,26,'#fff',5);
  const ph=Math.floor((b>=2?t*1.5:0))%4;const ang=[0,.9,-.8,PI][ph];
  S();X.translate(580,380);X.rotate(ang*(b>=2?1:0));kid(0,140,1.05,{c:'#f59e0b',face:'sleepy',al:[160,120],ar:[20,60]});RS();
  if(b<5)pth('M320 330 L840 330 L840 650 L320 650Z','rgba(59,130,246,.85)',6);
  else{S();X.translate(990,620);X.rotate(.3);box(-120,-40,240,80,20,'#3b82f6',6);RS()}
  if(b===2){gauge(1000,170,100,cl(tb/2)*.8,'#f59e0b','×٣٠');}
  if(b===3||b===4){S();X.globalAlpha=.9;box(870,240,280,240,36,'#fff',6);RS();brain(1010,340,.7,'think','#ff8fb1');T('تقلّب!',1010,440,44,'#ef4444',0)}
  if(b>=5)bigText('مصارعة؟!',580,100,62,'#fff','#ef4444',pop(tb,.1));
};
// 11 الشخير
KW.snore={0:'الشخير',2:'الحلق يرتخي',3:'الهوا يهز الأنسجة',4:'أعلى من المكنسة!',5:'نام على جنبك'};
ITEM.snore=(b,tb,bp,t)=>{
  if(b===3){solid('#fef3c7');S();X.translate(580,360);box(-420,-90,840,180,90,'#fecaca',8);X.beginPath();X.moveTo(-420,0);for(let i=0;i<=80;i++){const x=-420+i*10.5;X.lineTo(x,sin(i*.4-t*12)*(18+20*(abs(x)<120?1:0)))}stk(14,'#be123c');RS();
    for(let i=0;i<6;i++){const p=(t*1.2+i/6)%1;pth(`M${150+p*860} ${300+sin(i)*30} l40 0`,null,8,'#38bdf8')}
    S();X.translate(960,560);ln([[0,0],[0,-180]],8);X.beginPath();X.moveTo(0,-180);for(let i=0;i<=20;i++)X.lineTo(i*9,-180+sin(i*.6-t*10)*12+i*1.5);X.lineTo(180,-100);for(let i=20;i>=0;i--)X.lineTo(i*9,-100+sin(i*.6-t*10)*12);X.closePath();X.fillStyle='#22c55e';X.fill();stk(5);RS();return}
  room(t);bed(560,560,1.05,'#a855f7');sleeper(560,560,1.05,{face:b>=5?'smile':'sleepy',blanket:'#a855f7'});
  const loud=b<5?1:.25;for(let i=0;i<3;i++){const p=(t*1.4+i/3)%1;S();X.globalAlpha=(1-p)*loud;X.beginPath();X.arc(330,420,60+p*260,-PI*.9,-PI*.1);stk(10,'#fde047');RS()}
  if(b<=1)T('خخخخخ…',380,200,70*(1+.1*sin(t*12)),'#fde047',8);
  if(b===1){S();X.translate(1000,400);box(-70,-120,140,240,14,'#64748b',6);for(let i=0;i<3;i++)box(-50,-90+i*60,100,40,8,'#fde047',4);ln([[-70,120],[70,120]],8);RS()}
  if(b===2){S();X.globalAlpha=.9;box(640,100,420,280,36,'#fff',6);RS();S();X.translate(850,240);X.beginPath();X.moveTo(-160,-50);X.quadraticCurveTo(0,-50+cl(tb/1)*35,160,-50);stk(12);X.beginPath();X.moveTo(-160,50);X.quadraticCurveTo(0,50-cl(tb/1)*35,160,50);stk(12);RS();T('الحلق يضيق',850,350,38,L,0)}
  if(b===4){gauge(950,200,110,.85,'#ef4444','dB');}
  if(b>=5)bigText('على جنبك = أخف',580,660,50,'#fff','#16a34a',pop(tb,.1));
};
// 12 حرارة جسمك تنزل
KW.temp={0:'حرارتك تنزل',1:'≈ درجة وحدة',2:'إشارة النوم',3:'الغرفة الحارة = أرق',4:'دش دافي = نوم أسرع'};
ITEM.temp=(b,tb,bp,t)=>{
  if(b===3){grad('#fb923c','#fde68a');circ(980,120,80,'#fde047',8);room;bed(520,600,1,'#f97316');sleeper(520,600,1,{face:'sad',blanket:'#f97316'});for(let i=0;i<5;i++){const y=(t*120+i*80)%400;pth(`M${200+i*150} ${500-y} q15 -20 0 -40 q-15 -20 0 -40`,null,6,'rgba(239,68,68,.6)')}return}
  if(b===4){solid('#e0f2fe');box(380,60,400,560,30,'#f8fafc',7);circ(580,120,40,'#94a3b8',6);for(let i=0;i<18;i++){const y=(t*400+R(i)*500)%480;circ(470+R(i+2)*220,160+y,6,'#60a5fa',0)}person(580,620,1.25,{c:'#f59e0b',face:'happy',hair:'#3f2a1d'});return}
  room(t);bed(560,560,1.05);sleeper(560,560,1.05);
  const k=b>=1?eo(tb/1.5):0;thermo(290,300,.75-.18*k,'#3b82f6');T(k>0?'−١°':'',420,170,64,'#fff',8);
  if(b===2)brain(600,260,.8,'sleepy','#a5b4fc');
  if(b>=5){S();X.translate(860,470);X.rotate(-.3);ell(0,0,60,26,'#fff',6);RS();for(let i=0;i<4;i++){const p=(t+i/4)%1;S();X.globalAlpha=1-p;pth(`M${900+p*120} ${420+i*20} l40 0`,null,6,'#7dd3fc');RS()}}
  if(b>=6)bigText('مكيف شخصي!',580,120,56,'#fff','#2563eb',pop(tb,.1));
};
// 13 ريحة الفم الصبح
KW.breath={0:'ريحة الفم الصبح',2:'الريق = غسالة صغيرة',3:'البكتيريا تسوي حفلة',4:'الفم المفتوح ينشف',5:'فرشة + موية'};
ITEM.breath=(b,tb,bp,t)=>{
  if(b===2||b===3){solid(b===3?'#1e1b4b':'#ecfeff');box(330,140,500,420,200,'#fda4af',8);ell(580,470,170,60,'#fb7185',5);
    if(b===2){for(let i=0;i<10;i++){const a=t*3+i;circ(580+cos(a)*150,340+sin(a)*90,12,'#67e8f9',4)}T('الريق ينظف',580,90,56,L,0)}
    else{for(let i=0;i<6;i++)germ(400+i*72,330+R(i)*90,.55,t+i);for(let i=0;i<20;i++){S();X.globalAlpha=.5+.5*sin(t*6+i);circ(R(i)*PW,R(i+7)*200,8,['#f472b6','#fde047','#60a5fa'][i%3],0);RS()}T('حفلة!',580,80,70,'#fde047',8)}return}
  room(t,false);
  person(380,650,1.3,{c:'#f59e0b',face:b<=1?'happy':'smile'});
  if(b<=1){S();X.globalAlpha=.75;cloud(560,330,.8,'#a3e635',false);RS();bubbleT(420,215,'صباح الخير!',44);
    person(720,650,1.2,{c:'#ec4899',face:'shock',hair:'#111'});person(850,660,1.1,{c:'#0ea5e9',face:'shock'})}
  if(b===4){S();X.globalAlpha=.85;box(640,120,440,300,36,'#fff',6);RS();ell(860,270,90,60,'#3a0d12',6);T('ينشف!',860,380,44,'#ef4444',0)}
  if(b>=5){toothbrush(760,300,1,sin(t*10)*.2);S();X.translate(900,520);box(-50,-110,100,180,20,'rgba(147,197,253,.6)',6);RS();bigText('فرشة + موية',580,110,56,'#fff','#16a34a',pop(tb,.1))}
};
// 14 العماص
KW.crust={0:'العماص',2:'كل رمشة تنظف',3:'وأنت نايم: ما فيه رمش',5:'جهاز تنظيف ذاتي'};
ITEM.crust=(b,tb,bp,t)=>{
  solid(b===3?'#1e1b4b':'#fdf2f8');if(b===3)stars(t,20);
  const blink=b===2?(t*1.3%1<.15?.1:1):b===3?.05:1;
  eyeBig(580,330,1.7,blink,b===0||b===1?-40:0);
  const k=b>=4?1:b===1?eo(tb/1):b===3?eo(tb/2)*.6:.3;
  for(let i=0;i<5;i++)circ(320+R(i)*40,340+R(i+3)*50,(12+R(i)*12)*k+2,'#fde68a',4);
  if(b===2){for(let i=0;i<8;i++){const p=(t*1.3)%1;circ(500+i*30,330+p*90,6,'#94a3b8',0)}}
  if(b>=5){S();X.translate(250,560);box(-90,-70,180,120,10,'#d97706',6);ln([[-90,-30],[90,-30]],5);T('توصيل',0,10,34,'#fff',0);RS();bigText(b>=6?'خدمة توصيل!':'تنظيف تلقائي',580,90,56,'#fff','#16a34a',pop(tb,.1))}
};
// 15 تصحى قبل المنبه
KW.clock={0:'تصحى قبل المنبه!',3:'ساعة جسمك الداخلية',4:'هرمونات الصحيان ترتفع',5:'دراسة: الجسم يجهز مسبقًا',6:'منبهك = جسمك'};
ITEM.clock=(b,tb,bp,t)=>{
  if(b===3||b===4){solid('#f8fafc');for(let i=0;i<3;i++){S();X.translate(330+i*230,330+(i%2)*120);X.rotate(t*(i%2?-1:1));for(let j=0;j<10;j++){X.rotate(TAU/10);box(-16,-120,32,40,6,'#94a3b8',5)}circ(0,0,95,'#cbd5e1',7);circ(0,0,25,'#fff',5);RS()}
    if(b===4){ln([[700,620],[1100,620]],6);X.beginPath();for(let i=0;i<=40;i++){X.lineTo(700+i*10,620-Math.pow(i/40,2)*cl(tb/2)*400)}stk(10,'#f59e0b');T('هرمونات الصحيان',900,240,44,L,0)}return}
  room(t,b>=6);bed(520,560,1);sleeper(520,560,1,{face:b>=1&&b<3?'shock':'sleepy'});
  alarm(640,270,.6,b===0?'6:00':'5:59',b>=6?1:0);
  if(b===1){bigText('5:59',580,110,80,'#fff','#ef4444',pop(tb,.1))}
  if(b===2){S();X.globalAlpha=.35;X.fillStyle='#000';X.fillRect(-300,-200,PW+600,PH+400);RS();T('…؟',300,250,90,'#fff',8)}
  if(b===5){S();X.globalAlpha=.9;box(90,150,520,230,36,'#fff',6);RS();T('دراسة',350,200,46,L,0);people(150,340,8,8,.85,'#6366f1','#cbd5e1',8,58)}
  if(b>=6)bigText('منبهك الحقيقي = جسمك',580,110,54,'#fff','#16a34a',pop(tb,.1));
};
const ORDER=['jerk','grow','taller','clean','dream','forget','lock','talk','drool','toss','snore','temp','breath','crust','clock'];
const ICONB={jerk:3,grow:1,taller:2,clean:4,dream:0,forget:0,lock:0,talk:0,drool:1,toss:2,snore:0,temp:1,breath:0,crust:1,clock:1};
const ACC='#4f46e5';
const FOC={jerk:[400,420,1.9],grow:[420,420,1.7],drool:[360,440,1.9],snore:[400,420,1.6],talk:[420,380,1.6],clock:[900,400,1.5],lock:[600,420,1.2],temp:[700,420,1.4],forget:[600,330,1.3],breath:[480,350,1.3]};
function iconC(id,x,y,r,t=2){S();X.beginPath();X.arc(x,y,r,0,TAU);X.fillStyle='#fff';X.fill();X.clip();X.translate(x,y);const f=FOC[id]||[PW/2,PH/2,1];const s=(2*r)/PH*1.15*f[2];X.scale(s,s);X.translate(-f[0],-f[1]);ITEM[id](ICONB[id],3.5,.5,t);RS();circ(x,y,r,null,8,'#fff');circ(x,y,r+5,null,4,L)}
