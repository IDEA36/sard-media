// ===== item illustrations: panel local coords 0..1160 x 0..730 =====
const PW=1160,PH=730;
function floor(col='#e9d5b5',wall='#fef9c3',fy=560){X.fillStyle=wall;X.fillRect(0,0,PW,fy);X.fillStyle=col;X.fillRect(0,fy,PW,PH-fy);ln([[0,fy],[PW,fy]],6)}
function sky(top='#7dd3fc',bot='#e0f2fe',gy=600,g='#86efac'){X.fillStyle=lg(0,0,0,gy,[[0,top],[1,bot]]);X.fillRect(0,0,PW,gy);X.fillStyle=g;X.fillRect(0,gy,PW,PH-gy);ln([[0,gy],[PW,gy]],6)}
function solid(c){X.fillStyle=c;X.fillRect(0,0,PW,PH)}
function dots(c,t){X.fillStyle=c;for(let i=0;i<60;i++){const x=(R(i)*PW+t*12)%PW,y=R(i+99)*PH;circ(x,y,6+R(i+7)*8,c,0)}}
function walkX(x0,x1,tb,dur){return lerp(x0,x1,eio(cl(tb/dur)))}
const KW={}; // keyword per item per beat
const ITEM={};
// 1 ديجافو
KW.dejavu={0:'الديجافو',4:'Déjà vu = «شُفته قبل»',5:'٢ من كل ٣ أشخاص',6:'أكثر شي عند الشباب',7:'نظام فحص الذاكرة',9:'عكسه: جامي فو'};
ITEM.dejavu=(b,tb,bp,t)=>{
  if(b<=3){floor('#fcd34d','#fef3c7');win(760,90,260,200);lamp(1050,560,1);sofa(820,560,.9,'#fb7185');
    if(b===0){kid(walkX(-80,420,tb,2.4),640,1.25,{c:'#22c55e',walk:tb*7*(tb<2.4),face:'smile'})}
    if(b===1){kid(420,640,1.25,{c:'#22c55e',face:tb>1.6?'shock':'smile'});kid(700,640,1.2,{thobe:1,face:'happy',ar:[40,-40]});bubble(760,230,230,110,'…',60);
      if(tb>1.6){const k=pop(tb,1.6);at(0,300,170,k,()=>{thought(0,0,330,200,'#fff');S();X.beginPath();X.ellipse(0,0,150,85,0,0,TAU);X.clip();X.fillStyle='#fef3c7';X.fillRect(-160,-90,320,180);kid(-50,80,.4,{c:'#22c55e'});kid(40,80,.4,{thobe:1});RS()})}}
    if(b===2){solid('#fffbeb');[[930,'نفس المكان',pin],[580,'نفس الكلام',null],[230,'نفس الإحساس',heart]].forEach(([x,l,fn],i)=>{const k=pop(tb,.1+i*.8);at(0,x,330,k,()=>{circ(0,0,140,'#fff',7);if(fn)fn(0,20,1.7);else bubble(0,-10,170,110,'...',56);T(l,0,210,48,L)})})}
    if(b===3){kid(560,640,1.3,{c:'#22c55e',face:'confused',ar:[-40,-150]});qmark(720+10*sin(tb*3),220,1.3);qmark(400,260,.8,'#60a5fa')}
    return}
  if(b===4){solid('#fff7ed');T('Déjà vu',580,230,150,'#2563eb',12,L,'center','AX');at(0,580,470,pop(tb,.8),()=>{box(-300,-80,600,160,40,'#facc15',7);T('شُفته قبل',0,4,90,L)});return}
  if(b===5){solid('#ecfeff');people(250,520,3,tb>0.8?2:0,2.4,'#f43f5e','#cbd5e1',3,140);return}
  if(b===6){solid('#f0fdf4');const H=[.95,.75,.5,.3];['١٥–٢٥','٣٠','٥٠','٧٠'].forEach((l,i)=>bar(190+i*220,540,150,380,H[i]*eo(tb/1.2-i*.15),'#fb923c',l+' سنة'));return}
  if(b===7){solid('#fdf2f8');fileCab(860,640,1.4);brain(380,330,1.5,'think');magnifier(620+60*sin(tb*2),300,1.1,.3);if(tb>1.5){at(0,860,180,pop(tb,1.5),()=>{circ(0,0,50,'#ef4444',6);T('!',0,4,80,'#fff')})}return}
  if(b===8){solid('#f0fdf4');brain(580,360,1.8,'happy');at(0,860,200,pop(tb,.6),()=>check(0,0,1.6));return}
  if(b===9){solid('#eef2ff');T('جامي فو',580,200,130,'#7c3aed',12);at(0,580,470,pop(tb,.6),()=>{box(-330,-80,660,160,40,'#fff',7);T('«ما شفته أبد!»',0,4,70,L)});return}
  // 10
  solid('#fff7ed');kid(300,650,1.3,{c:'#22c55e',face:'confused'});box(520,180,520,300,20,'#fff',7);ln([[560,260],[1000,260]],3,'#93c5fd');ln([[560,330],[1000,330]],3,'#93c5fd');ln([[560,400],[1000,400]],3,'#93c5fd');
  S();X.translate(780,320);X.rotate(sin(tb*6)*.08*cl(tb-.5));X.scale(1+.06*sin(tb*5),1);T('مدرسة',0,0,110,'#1d4ed8');RS();if(tb>1)qmark(1060,170,.7)};
// 2 طرف اللسان
KW.tot={0:'على طرف لسانك',3:'ظاهرة طرف اللسان',4:'تقريبًا مرة بالأسبوع',5:'المعنى ✓  الصوت ✗',7:'لا تعصر مخك!'};
ITEM.tot=(b,tb,bp,t)=>{
  if(b<=2){floor('#a7f3d0','#ecfeff');desk(300,560,1.4,'#f59e0b');
    kid(560,640,1.35,{c:'#ef4444',face:b===2?'confused':'think',ar:b===2?[-30,-60+40*sin(tb*8)]:[100,-120],al:b===2?[200,250+40*sin(tb*8)]:[110,95]});
    if(b===0){bubble(850,200,330,140,'',40);T('م _ _ _ ؟',850,200,60,'#94a3b8')}
    if(b===1){bubble(850,200,330,140,'',40);T('م',940,200,80,'#2563eb');T('_ _ _',820,205,60,'#94a3b8');at(0,330,180,pop(tb,1),()=>{circ(0,0,70,'#fde047',6);T('م',0,4,80,L)})}
    if(b===2){bubble(850,190,420,150,'هذاك… هذاك اللي…!',44)}
    return}
  if(b===3){solid('#ecfeff');pth('M380 380 Q580 260 780 380 Q580 560 380 380Z','#fb7185',8);T('م _ _ _',580,390,60,'#fff',8);T('طرف اللسان',580,170,90,'#0f766e',10);return}
  if(b===4){solid('#fefce8');box(160,140,560,420,24,'#fff',7);box(160,140,560,90,24,'#ef4444',7);T('الأسبوع',440,186,50,'#fff');for(let i=0;i<7;i++){const x=200+i*72;box(x,280,56,56,10,i===3?'#fde047':'#f1f5f9',4);if(i===3&&tb>.8)circ(x+28,308,40,null,6,'#ef4444')}
    at(0,920,330,pop(tb,1.3),()=>{pth('M0 120 L0 -80 M-50 -30 L0 -90 L50 -30',null,16,'#16a34a');T('كل ما كبرت',0,170,40,L)});return}
  if(b===5){solid('#f5f3ff');brain(250,360,1.2,'think');bulb(560,330,.9,1);speaker(930,360,1.8);ln([[660,360],[760,360]],10,'#16a34a');ln([[790,360],[840,360]],10,'#ef4444');if(tb>1)cross(810,250,1);check(420,220,.9);return}
  if(b===6||b===7){solid('#fff1f2');brain(580,380,1.5,b===7?'shock':'sad');const sq=b===7?10*sin(tb*14):0;[[330+sq,1],[830-sq,-1]].forEach(([x,d])=>{circ(x,380,70,'#fff',7);for(let j=0;j<3;j++)pth(`M${x+d*20} ${340+j*28} L${x+d*60} ${340+j*28}`,null,5)});if(b===7)at(0,580,130,pop(tb,.3),()=>cross(0,0,1.4));else qmark(580,120,1);return}
  floor('#bbf7d0','#f0fdf4');sofa(420,560,1,'#60a5fa');kid(420,560,1.2,{c:'#ef4444',face:tb>1.8?'laugh':'smile'});if(tb>1.8){at(0,720,210,pop(tb,1.8),()=>{bulb(0,0,.9,1)});}kid(900,640,1.2,{thobe:1,face:tb>2.6?'laugh':'smile'});if(tb>2.6)bubble(950,200,300,110,'خلص النقاش!',40)};
// 3 دودة الأذن
KW.earworm={0:'نغمة علقت في راسك',3:'دودة الأذن',4:'٩ من كل ١٠',6:'سريعة · سهلة · تتكرر',7:'الحل: العلك!'};
function headNotes(x,y,s,t,n=5,alpha=1){S();X.globalAlpha=alpha;for(let i=0;i<n;i++){const a=t*1.6+i*TAU/n;note(x+cos(a)*120*s,y-40*s+sin(a)*60*s,.9*s,['#7c3aed','#ec4899','#f59e0b','#10b981','#3b82f6'][i%5])}RS()}
ITEM.earworm=(b,tb,bp,t)=>{
  if(b===0){solid('#fdf4ff');kid(580,690,1.6,{c:'#a855f7',face:'confused'});headNotes(580,330,1.2,t);return}
  if(b===1){floor('#f9a8d4','#fdf2f8');tv(120,120,420,280,()=>{solid('#fde68a');T('إعلان',330,260,70,L,6);note(260,250,.9);note(420,240,.9,'#ec4899')});kid(820,640,1.3,{c:'#a855f7',face:'smile'});headNotes(820,330,1,t,3);
    const k=cl(tb/4);circ(1040,110,50,k<.5?'#fde047':'#e5e7eb',6);T(k<.5?'الصبح':'الليل',1040,190,36,L);return}
  if(b===2){solid('#fdf2f8');const sc=Math.floor(cl(tb/1.1,0,2.99));const xs=[200,580,960];['في الفصل','في السيارة','وأنت تبي تنام'].forEach((l,i)=>{if(i>sc)return;at(0,xs[i],380,pop(tb,i*1.1),()=>{box(-170,-200,340,360,26,'#fff',6);if(i===0)desk(0,110,1);if(i===1)car(0,110,.9,'#f97316');if(i===2){box(-120,40,240,70,16,'#93c5fd',5);circ(-80,20,36,'#fff',5)}note(-40,-110,.8);note(60,-130,.8,'#ec4899');T(l,0,210,40,L)})});return}
  if(b===3){solid('#fef3c7');ell(400,380,140,200,'#fde68a',8);pth('M360 300 Q300 380 380 460',null,10);
    const wx=640+20*sin(tb*3);S();X.translate(wx,380);pth('M-160 40 Q-120 -40 -60 20 Q0 80 60 10 Q110 -50 150 10',null,60,L);pth('M-160 40 Q-120 -40 -60 20 Q0 80 60 10 Q110 -50 150 10',null,48,'#f472b6');circ(160,0,46,'#f472b6',6);face(160,2,'happy');pth('M120 -40 Q160 -90 200 -40',null,10,'#334155');RS();note(860,200,.9);note(960,280,.8,'#ec4899');return}
  if(b===4){solid('#ecfeff');people(170,420,10,tb>.8?9:0,1.35,'#a855f7','#cbd5e1',10,62);T('٩ من ١٠',580,600,90,'#7c3aed',10);return}
  if(b===5){solid('#f5f3ff');for(let i=0;i<4;i++){const a=t*1.2+i*TAU/4;note(580+cos(a)*220,360+sin(a)*130,1.1,['#7c3aed','#ec4899','#f59e0b','#10b981'][i])}pth('M360 360 A220 130 0 1 1 800 360',null,8,'#94a3b8');T('↻',580,370,120,'#7c3aed',8);return}
  if(b===6){solid('#fff7ed');['سريعة','سهلة','تتكرر'].forEach((l,i)=>{at(0,220+i*360,360,pop(tb,i*.8),()=>{circ(0,0,130,['#fb7185','#34d399','#60a5fa'][i],7);T(l,0,4,56,'#fff',8)})});return}
  if(b===7){sky('#93c5fd','#e0f2fe',600);building(420,600,1.2);at(0,900,380,pop(tb,1.4),()=>gum(0,0,2));return}
  if(b===8){solid('#f0fdf4');kid(450,690,1.6,{c:'#a855f7',face:'happy'});headNotes(450,330,1.2,t,4,1-cl(tb/2.5));gum(880,330,1.6);ell(450+0,690-252*1.6+22*1.6,10+6*abs(sin(tb*8)),8,'#f472b6',3);return}
  solid('#1e1b4b');door(580,600,1.3,0,'#7c3aed');qmark(580+90,230,1,'#fde047');T('الخدعة الجاية…',580,660,50,'#fff')};
// 4 الباب
KW.door={0:'تدخل… وتنسى ليش!',2:'الباب هو السبب!',3:'دراسة: الباب يزيد النسيان',4:'حتى في لعبة كمبيوتر',5:'«نهاية مشهد»',8:'الحل: ارجع مكانك'};
ITEM.door=(b,tb,bp,t)=>{
  const room=()=>{X.fillStyle='#e0f2fe';X.fillRect(0,0,580,560);X.fillStyle='#fef3c7';X.fillRect(580,0,580,560);X.fillStyle='#d6d3d1';X.fillRect(0,560,PW,170);ln([[0,560],[PW,560]],6);door(580,560,1.3,.85);sofa(220,560,.7,'#fb7185');box(880,420,220,140,10,'#a78bfa',6);T('الصالة',200,80,40,L);T('غرفتك',960,80,40,L)};
  if(b===0||b===1){room();const x=b===0?walkX(160,860,tb,3.2):860;kid(x,650,1.1,{c:'#0ea5e9',walk:(b===0&&tb<3.2)?tb*8:0,face:b===1?'confused':'happy'});
    if(b===0&&tb<2.4){thought(x+120,230,170,110);bulb(x+120,240,.45,1)}
    if(b===1){qmark(x+130,250,.9);if(tb>1.2)qmark(x-130,280,.6,'#60a5fa')}return}
  if(b===2){room();S();X.globalAlpha=.5+.5*sin(tb*6)**2;circ(580,400,230,'rgba(253,224,71,.5)',0);RS();door(580,560,1.3,.85);pth('M300 150 Q420 120 480 220',null,12,'#ef4444');pth('M460 190 L480 222 L440 226',null,12,'#ef4444');return}
  if(b===3){solid('#f8fafc');box(60,80,500,420,20,'#e0f2fe',6);door(310,470,.9,.85);kid(walkX(120,470,tb,3),470,.8,{c:'#0ea5e9',walk:tb*8*(tb<3)});box(600,80,500,420,20,'#fef3c7',6);kid(walkX(660,1010,tb,3),470,.8,{c:'#f97316',walk:tb*8*(tb<3)});
    bar(240,690,140,140,tb>3?.35:.9,'#ef4444','');bar(780,690,140,140,.9,'#16a34a','');T('نسوا أكثر',460,630,36,'#ef4444');T('تذكروا',1000,630,36,'#16a34a');return}
  if(b===4){solid('#eef2ff');box(230,90,700,440,24,'#1f2937',10);box(260,120,640,380,10,'#a5b4fc',0);door(580,470,.9,.85,'#7c3aed');kid(walkX(330,820,tb,3),470,.7,{c:'#0ea5e9',walk:tb*8});box(500,530,160,60,8,'#64748b',6);box(380,590,400,30,8,'#94a3b8',6);return}
  if(b===5||b===6){solid('#f8fafc');fileCab(320,640,1.6,0,'#94a3b8');fileCab(860,640,1.6,0,'#60a5fa');T('الغرفة القديمة',320,140,40,L);T('الغرفة الجديدة',860,140,40,L);
    if(b===5){const k=eo(tb/1.5);box(160,300,320,140-k*60,10,'#fde68a',6);T('🔒',320,370,60)}
    if(b===6){const k=eo(tb/1.4);bulb(lerp(700,330,k),lerp(280,420,k),.6,1);T('الفكرة',lerp(700,330,k),lerp(180,320,k),36,L)}return}
  if(b===7){room();kid(860,650,1.1,{c:'#0ea5e9',face:'think'});qmark(980,250,.8);return}
  if(b===8){room();const x=walkX(860,200,tb,2.6);kid(x,650,1.1,{c:'#0ea5e9',walk:tb<2.6?tb*8:0,face:tb>2.6?'happy':'think'});if(tb>2.6)at(0,x+40,220,pop(tb,2.6),()=>bulb(0,0,.7,1));return}
  room();kid(300,650,1.1,{c:'#0ea5e9',face:'angry',ar:[20,10]});S();X.translate(580,280);face(0,0,tb>1?'sad':'shock');RS();if(tb>.6)bubble(300,170,280,100,'أنت السبب!',40,'#fff','br')};
// 5 الاهتزاز الوهمي
KW.phantom={0:'يهتز… وهو ما اهتز!',3:'الاهتزاز الوهمي',4:'٩ من ١٠ طلاب',5:'مخك: «أكيد رسالة!»',7:'غيّر مكان الجوال'};
function pocket(cx,cy,s,buzz){S();X.translate(cx,cy);X.scale(s,s);box(-300,-260,600,520,30,'#1e40af',8);pth('M-160 -140 Q0 -80 160 -140 L150 180 Q0 220 -150 180Z','#1d4ed8',7);ln([[-280,-200],[280,-200]],4,'#93c5fd');if(buzz){S();X.translate(sin(buzz*60)*6,0);phone(0,40,1,{scr:'#0f172a'});RS();for(let i=0;i<3;i++){pth(`M${-200-i*26} -40 Q${-220-i*26} 40 ${-200-i*26} 120 M${200+i*26} -40 Q${220+i*26} 40 ${200+i*26} 120`,null,8,'#fde047')}}RS()}
ITEM.phantom=(b,tb,bp,t)=>{
  if(b===0){solid('#dbeafe');pocket(580,380,1.1,tb);return}
  if(b===1){floor('#c7d2fe','#eef2ff');kid(380,650,1.35,{c:'#f97316',face:tb>1.4?'confused':'smile',ar:[-20,-80]});at(0,640,260,pop(tb,.4),()=>phone(0,0,1.3,{scr:'#e2e8f0',icon:'zero'}));if(tb>1.6)qmark(860,220,.9);return}
  if(b===2){floor('#c7d2fe','#eef2ff');box(720,440,360,26,8,'#a16207',6);ln([[760,466],[760,560]],10);ln([[1040,466],[1040,560]],10);phone(900,370,.6,{scr:'#e2e8f0',rot:-1.57});kid(330,650,1.35,{c:'#f97316',face:'laugh',al:[120,60]});return}
  if(b===3){solid('#eef2ff');phone(580,370,1.5,{buzz:1,scr:'#e0e7ff',bc:'#a5b4fc'});T('👻',580,350,90);return}
  if(b===4){solid('#fff7ed');people(170,420,10,tb>.8?9:0,1.35,'#f97316','#cbd5e1',10,62);T('٩ من ١٠',580,600,90,'#ea580c',10);return}
  if(b===5){solid('#f5f3ff');brain(350,330,1.4,'shock');pocket(860,420,.55,0);for(let i=0;i<3;i++)pth(`M${720-i*40} ${360+20*sin(t*8+i)} Q${680-i*40} 330 ${640-i*40} ${360+20*sin(t*8+i+1)}`,null,6,'#a855f7');bubble(380,110,320,100,'رسالة!',44);return}
  if(b===6){solid('#fef2f2');brain(580,380,1.6,'shock');clock(880,200,90,t*6);for(let i=0;i<4;i++)ln([[300-i*30,330+i*30],[200-i*30,330+i*30]],8,'#f87171');return}
  solid('#f0fdf4');box(150,150,380,420,30,'#fff',6);phone(340,360,.9,{scr:'#bbf7d0'});pth('M200 520 L480 200',null,10,'#ef4444');box(630,150,380,420,30,'#fff',6);pth('M740 300 Q740 230 820 230 Q900 230 900 300',null,14);box(680,300,280,220,30,'#92400e',7);box(700,360,240,40,10,'#b45309',5);at(0,820,300,pop(tb,1),()=>phone(0,-40,.5,{scr:'#bbf7d0'}));T('شنطة',820,520,40,'#fff',6)};
// 6 الإشباع الدلالي
KW.satiation={0:'كلمة تكررها… تفقد معناها',3:'الإشباع الدلالي (١٩٦٢)',4:'الخلايا تتعب من التكرار',6:'باب… باب… باب…'};
ITEM.satiation=(b,tb,bp,t)=>{
  if(b===0){solid('#fff7ed');spoon(400,420,1.6,-.4);T('ملعقة',800,360,120,'#ea580c',10);return}
  if(b===1){solid('#fff7ed');const n=Math.min(6,1+Math.floor(tb/(0.9)));for(let i=0;i<n;i++){const wob=i/6;S();X.translate(200+(i%3)*380,200+Math.floor(i/3)*300);X.rotate(sin(t*3+i)*.15*wob);X.scale(1+wob*.3*sin(t*4+i),1-wob*.25);X.globalAlpha=1-wob*.55;T('ملعقة',0,0,90,'#ea580c',8);RS()}return}
  if(b===2){solid('#fafaf9');['ة','ق','ع','ل','م'].forEach((ch,i)=>{const a=t*1.4+i*1.3;T(ch,580+cos(a)*260,360+sin(a*1.3)*150,110,'#a8a29e',8)});qmark(580,360,1.2);return}
  if(b===3){solid('#fff7ed');box(230,170,700,380,30,'#fff',7);T('الإشباع',580,290,100,'#ea580c',10);T('الدلالي',580,420,100,'#ea580c',10);at(0,980,150,pop(tb,1.5),()=>{circ(0,0,90,'#fde047',7);T('١٩٦٢',0,6,50,L)});return}
  if(b===4){solid('#f5f3ff');[[300,300],[600,420],[880,290]].forEach(([x,y],i)=>neuron(x,y,1.1,tb>1+i*.4?'sleepy':'smile'));if(tb>1.6){T('z',980,150+10*sin(t*3),60,'#7c3aed');T('z',1030,110+10*sin(t*3+1),44,'#7c3aed')}return}
  if(b===5){solid('#ecfdf5');spoon(580,430,1.8,0);sparkle(780,200,40,'#fde047');sparkle(380,260,30,'#fde047');return}
  solid('#fff7ed');door(330,600,1.4,0,'#0ea5e9');const n=Math.min(3,1+Math.floor(tb/0.8));for(let i=0;i<n;i++){S();X.translate(800,180+i*170);X.rotate(sin(t*3+i)*.1*i);X.globalAlpha=1-i*.25;T('باب',0,0,110,'#0369a1',8);RS()}};
// 7 باريدوليا
KW.faces={0:'وجوه في الأشياء!',2:'الباريدوليا',4:'أقل من ⅕ ثانية',5:'يفضّل يغلط… ولا يفوّت وجه',7:'حتى القرود!'};
ITEM.faces=(b,tb,bp,t)=>{
  if(b===0){solid('#f7fee7');outlet(200,360,.9);carFront(580,420,1);cloud(950,330,.9);return}
  if(b===1){const k=cl(Math.floor(tb/1.6),0,2);if(k===0){solid('#e2e8f0');outlet(580,370,1.7,.5+.5*sin(t*3))}else if(k===1){sky('#bae6fd','#f0f9ff',560,'#9ca3af');carFront(580,520,1.7,'#22c55e')}else{sky('#38bdf8','#bae6fd',730);cloud(580,330,2.2)}return}
  if(b===2){solid('#f7fee7');T('باريدوليا',580,200,130,'#65a30d',12);[[230,outlet],[580,carFront],[930,cloud]].forEach(([x,fn],i)=>at(0,x,470,pop(tb,.4+i*.4)*.55,()=>fn(0,0,1)));return}
  if(b===3){solid('#ecfccb');brain(400,370,1.5,'happy');for(let i=0;i<3;i++){S();X.globalAlpha=1-((t*.8+i/3)%1);circ(400,370,180+((t*.8+i/3)%1)*300,null,8,'#65a30d');RS()}at(0,900,370,.8,()=>outlet(0,0,1));return}
  if(b===4){solid('#fff');clock(250,300,130,t*4);T('٠٫١٧ ثانية',250,520,48,L);const k=eo(tb/1.5);box(500,220,560,40,20,'#e5e7eb',5);box(500,220,560*k,40,20,'#65a30d',5);T('وجه حقيقي',780,190,36,L);box(500,400,560,40,20,'#e5e7eb',5);box(500,400,560*k*.98,40,20,'#f59e0b',5);T('فيش',780,370,36,L);return}
  if(b===5){solid('#f7fee7');pth('M280 520 L880 520 M580 520 L580 260',null,12);const tl2=-.12;S();X.translate(580,260);X.rotate(tl2);ln([[-320,0],[320,0]],12);RS();at(0,280,240,.6,()=>outlet(0,0,1));at(0,880,180,.6,()=>{circ(0,0,90,'#fff',6);face(0,0,'happy')});check(280,90,1);cross(880,40,.8);return}
  if(b===6){solid('#fef3c7');qmark(580,350,2);return}
  solid('#ecfccb');monkey(380,400,1.6,'shock');at(0,850,380,.7,()=>outlet(0,0,1,.6));if(tb>.8)T('!',560,180,120,'#dc2626',10)};
// 8 وهم التكرار
KW.freq={0:'تشوفه في كل مكان',3:'وهم التكرار',4:'ما زادت… مخك صار يلقطها',5:'فلتر المخ',7:'ظاهرة بادر ماينهوف (١٩٩٤)'};
function street(){sky('#7dd3fc','#e0f2fe',420,'#94a3b8');X.fillStyle='#64748b';X.fillRect(0,470,PW,200);ln([[0,470],[PW,470]],6);for(let i=0;i<8;i++)box(i*160+40,560,90,16,8,'#fff',0);for(let i=0;i<5;i++)box(i*250,150+R(i)*60,200,270-R(i)*60,8,['#fca5a5','#fcd34d','#a7f3d0','#c4b5fd','#fdba74'][i],6)}
ITEM.freq=(b,tb,bp,t)=>{
  if(b===0){solid('#e0f2fe');eye(580,360,2.2,40*sin(t*1.5));return}
  if(b===1){street();const cols=['#ef4444','#3b82f6','#facc15','#3b82f6','#10b981','#3b82f6','#a855f7','#3b82f6'];for(let i=0;i<8;i++){const x=((i*260+t*120)%(PW+400))-200,y=i%2?600:530;const hi=cols[i]==='#3b82f6'&&tb>1.5;if(hi){S();X.globalAlpha=.5;circ(x,y-60,120,'rgba(253,224,71,.6)',0);RS()}car(x,y,.55,cols[i],{flip:i%2})}return}
  if(b===2){solid('#fefce8');box(140,170,360,420,20,'#fff',7);T('كلمة جديدة',320,240,40,L);T('«مذهل»',320,360,70,'#ca8a04',6);for(let i=0;i<3;i++)at(0,820,180+i*170,pop(tb,.8+i*.6),()=>bubble(0,0,320,110,'مذهل!',50));return}
  if(b===3){solid('#e0f2fe');T('وهم التكرار',580,330,130,'#1d4ed8',12);return}
  if(b===4){street();for(let i=0;i<3;i++)car(200+i*360,600,.6,i===1?'#3b82f6':'#ef4444',{});S();X.globalAlpha=.35;pth('M580 0 L380 640 L780 640Z','#fde047',0);RS();T('نفس العدد!',580,120,60,L,8,'#fff');return}
  if(b===5){solid('#f8fafc');pth('M330 120 L830 120 L640 380 L640 560 L520 600 L520 380Z','#cbd5e1',7);for(let i=0;i<10;i++){const y=(t*120+i*60)%260;circ(380+i*45,100-y*.2,14,['#ef4444','#22c55e','#f59e0b','#3b82f6'][i%4],4)}circ(580,630+10*sin(t*3),22,'#3b82f6',5);at(0,950,330,pop(tb,1.5),()=>{box(-130,-90,260,180,16,'#fff',6);T('انتبه لهذا!',0,0,40,'#dc2626')});return}
  if(b===6){solid('#e0f2fe');circ(580,380,200,'#60a5fa',8);pth('M440 300 Q520 260 560 330 Q600 400 700 380 M480 450 Q560 420 620 470',null,10,'#22c55e');for(let i=0;i<4;i++){const a=t+i*TAU/4;at(0,580+cos(a)*300,380+sin(a)*230,.6,()=>bubble(0,0,180,90,'🚙',50))}return}
  if(b===7){solid('#fefce8');S();X.rotate(-.04);box(200,120,760,500,10,'#f8fafc',7);box(200,120,760,110,10,'#1f2937',7);T('جريدة',580,176,60,'#fff');for(let i=0;i<7;i++)ln([[250,280+i*45],[i===2?700:900,280+i*45]],8,'#94a3b8');RS();at(0,880,560,pop(tb,1),()=>{circ(0,0,90,'#fde047',7);T('١٩٩٤',0,6,50,L)});return}
  if(b===8){solid('#e0f2fe');magnifier(580,330,2.2,t*.8);T('في كل مكان!',580,620,70,'#1d4ed8',8);return}
  solid('#0f172a');eye(580,360,2,0,'#f472b6');qmark(880,180,1,'#fde047')};
// 9 الساعة الواقفة
KW.clock={0:'الساعة اللي وقفت',3:'وهم الساعة الواقفة',4:'لحظة ما يشوف فيها مخك',6:'مخك يعدّل الماضي!',7:'مجلة علمية · ٢٠٠١',8:'جرّبها اليوم!'};
ITEM.clock=(b,tb,bp,t)=>{
  const sec=s=>-PI/2+TAU*Math.floor(s)/60;
  if(b===0){solid('#fff7cc');clock(580,370,250,sec(t));return}
  if(b===1){solid('#fff7cc');kid(250,690,1.3,{c:'#14b8a6',face:tb>1?'shock':'smile',look:6});
    const st=tb<1?sec(t):tb<2.8?sec(t-1-(tb-1)):sec(t-2);
    pth(`M330 250 Q520 80 720 180`,null,6,'#94a3b8');clock(780,370,230,st);if(tb>1&&tb<2.8){T('!!',1060,140,90,'#dc2626',8)}return}
  if(b===2){solid('#fff7cc');clock(580,370,250,sec(t));T('تك… تك…',580,690,50,L);return}
  if(b===3){solid('#fff7cc');clock(330,370,220,sec(2));T('وهم',830,280,110,'#0d9488',10);T('الساعة الواقفة',830,430,80,'#0d9488',8);return}
  if(b===4){solid('#ecfeff');eye(330,360,1.5,lerp(-50,50,eo((tb%2)/.4)));ln([[520,360],[700,360]],10,'#94a3b8');box(720,240,340,240,16,tb%2<.4?'#0f172a':'#fff',7);if(tb%2>.4)clock(890,360,100,sec(t));return}
  if(b===5){solid('#f8fafc');for(let i=0;i<5;i++){box(120+i*190,230,170,260,10,'#1f2937',6);const k=i===2?eo((tb-1)/1):1;if(i!==2||k>0){S();X.globalAlpha=k;box(130+i*190,250,150,220,6,'#fff',0);clock(205+i*190,360,60,sec(i));RS()}}T(tb<1?'فراغ؟':'مخك عبّاه!',580,600,60,'#dc2626',6);return}
  if(b===6){solid('#fefce8');brain(400,380,1.5,'happy');T('⏪',830,360,180);return}
  if(b===7){solid('#f8fafc');box(380,90,400,540,14,'#fff',8);box(380,90,400,130,14,'#dc2626',8);T('مجلة علمية',580,155,48,'#fff');clock(580,400,110,sec(t));at(0,880,560,pop(tb,.8),()=>{circ(0,0,90,'#fde047',7);T('٢٠٠١',0,6,50,L)});return}
  floor('#fde68a','#fffbeb');clock(580,250,170,sec(t));kid(830,690,1.2,{c:'#14b8a6',face:'happy',ar:[-60,-110]});at(0,330,520,pop(tb,.6),()=>check(0,0,1.4))};
// 10 تأثير الأضواء
KW.spotlight={0:'تحس إن الكل يطالعك',2:'تأثير الأضواء',3:'توقعوا: النص',4:'الحقيقة: الربع بس!',6:'كل واحد مشغول بنفسه',8:'اضحك… وكمّل!'};
function spotOn(x,y,w,a=.35){S();X.globalAlpha=a;pth(`M${x-40} 0 L${x+40} 0 L${x+w} ${y} L${x-w} ${y}Z`,'#fef08a',0);RS()}
ITEM.spotlight=(b,tb,bp,t)=>{
  if(b===0){solid('#1e1b4b');spotOn(580,640,220,.5);kid(580,640,1.35,{c:'#f43f5e',face:'shock'});for(let i=0;i<6;i++){const x=120+i*185;if(Math.abs(x-580)<120)continue;eye(x,690,.35,0)}return}
  if(b===1){floor('#fcd34d','#fef3c7');board(330,60,500,180,'الفصل');for(let i=0;i<4;i++)desk(150+i*290,690,.8,'#d97706');const k=cl(tb/1.2);S();X.translate(580,640);X.rotate(k*.5);kid(0,0,1.2,{c:'#f43f5e',face:'shock'});RS();if(tb>1.4)T('!',760,180,100,'#dc2626',8);return}
  if(b===2){solid('#312e81');spotOn(580,660,260,.55);kid(580,660,1.35,{c:'#f43f5e',face:'sad'});T('تأثير الأضواء',580,90,70,'#fde047',8);return}
  if(b===3){solid('#fdf2f8');kid(250,680,1.3,{c:'#facc15',face:'sad'});box(160,400,180,80,10,'#fff',4);T('😬',250,440,50);bar(620,620,160,420,.5*eo(tb/1),'#f472b6','توقعوا');T('٥٠٪',700,140,70,'#db2777',8);return}
  if(b===4){solid('#fdf2f8');bar(380,620,160,420,.5,'#f472b6','توقعوا');bar(700,620,160,420,.25*eo(tb/1),'#22c55e','الحقيقة');T('٢٥٪',780,300,80,'#16a34a',8);T('٥٠٪',460,140,60,'#db2777',6);return}
  if(b===5){solid('#fff1f2');qmark(580,360,2.2);return}
  if(b===6){solid('#1e1b4b');for(let i=0;i<4;i++){const x=180+i*270;spotOn(x,660,120,.45);kid(x,660,.95,{c:['#f43f5e','#22c55e','#3b82f6','#f59e0b'][i],face:'think'})}return}
  if(b===7){floor('#fcd34d','#fef3c7');kid(580,660,1.35,{c:'#f43f5e',face:'smile'});for(let i=0;i<3;i++)kid(180+i*400*(i>0?1.05:1)+(i===1?600:0),660,.9,{c:'#94a3b8',face:'blink'});return}
  sky('#7dd3fc','#e0f2fe',600);kid(580,680,1.4,{c:'#f43f5e',face:'laugh',ar:[-30,-90],al:[210,270]});sparkle(380,200,40,'#fde047');sparkle(800,180,30,'#fde047')};
// 11 عقل الدرج
KW.stairs={0:'الرد اللي يجيك متأخر',2:'أقوى رد في التاريخ!',3:'عقل الدرج',4:'ديدرو · قبل +٢٥٠ سنة',5:'متوتر ← مخك مشغول',7:'بالألماني: «نكتة الدرج»'};
ITEM.stairs=(b,tb,bp,t)=>{
  if(b===0||b===1){floor('#a5f3fc','#ecfeff');kid(380,660,1.3,{c:'#6366f1',face:b===1?'sad':'smile'});kid(780,660,1.3,{thobe:1,face:'laugh',ar:[40,-40]});bubble(840,200,280,110,'ههههه!',44,'#fff','br');if(b===1)bubble(330,210,200,110,'…',60);return}
  if(b===2){solid('#e0e7ff');box(140,350,360,280,30,'#fff',6);circ(260,420,40,'#fff',5);T('🛏️',320,520,90);kid(820,680,1.3,{c:'#6366f1',face:'happy',ar:[-60,-100]});at(0,580,190,pop(tb,.8),()=>{bulb(0,0,.8,1)});for(let i=0;i<4;i++)sparkle(400+i*180,120+R(i)*80,26,'#facc15');return}
  if(b===3){solid('#ecfeff');stairs(220,640,1.2,7,'#c084fc');T('عقل الدرج',600,170,120,'#7c3aed',10);return}
  if(b===4){solid('#fef3c7');stairs(180,660,1.1,7,'#d6d3d1');const k=cl(tb/4);const sx=180+(7-k*6)*70*1.1,sy=660-(7-k*6)*55*1.1;kid(sx,sy,.8,{c:'#7c2d12',face:k>.7?'happy':'sad',hair:'#e5e7eb'});if(k>.7)at(0,sx+90,sy-280,pop(tb,2.8),()=>bulb(0,0,.5,1));at(0,920,180,pop(tb,.6),()=>{circ(0,0,100,'#fde047',7);T('+٢٥٠',0,-10,50,L);T('سنة',0,40,32,L)});return}
  if(b===5){solid('#fee2e2');brain(400,380,1.5,'shock','#fca5a5');heart(880,330,1.6+.15*sin(t*14));T('توتر!',880,520,60,'#dc2626',6);return}
  if(b===6){solid('#dcfce7');S();X.globalAlpha=.4;circ(580,380,280,'rgba(134,239,172,.8)',0);RS();brain(580,380,1.6,'happy');return}
  solid('#ecfeff');stairs(220,640,1.2,7,'#93c5fd');T('😂',820,260,170);T('نكتة الدرج',820,520,70,'#1d4ed8',8)};
// 12 تأثير الحفلة
KW.party={0:'تسمع اسمك وسط الزحمة',3:'تأثير الحفلة (١٩٥٣)',4:'مخك يخفي الضجة',5:'حارس صغير يراقب',6:'اسمك = إنذار!'};
function crowd(t){for(let r=0;r<2;r++)for(let i=0;i<9;i++){const x=40+i*135+r*60,y=620-r*120;kid(x,y,.75-r*.12,{c:['#f43f5e','#22c55e','#3b82f6','#f59e0b','#a855f7','#14b8a6'][(i+r)%6],thobe:(i+r)%3===0,face:'smile',ar:[60+20*sin(t*3+i),-30]})}}
ITEM.party=(b,tb,bp,t)=>{
  if(b===0||b===1){solid(b===0?'#fdf4ff':'#fae8ff');for(let i=0;i<6;i++)circ(100+i*190,70,26,['#fde047','#f472b6','#60a5fa'][i%3],5);crowd(t);for(let i=0;i<5;i++){const x=150+i*220,y=230+40*sin(t*2+i);bubble(x,y,150,80,['بلا بلا','…','هههه','؟؟','…'][i],30,'#fff',i%2?'br':'bl')}return}
  if(b===2){solid('#fae8ff');crowd(t);S();X.globalAlpha=.85;box(0,0,PW,PH,0,'rgba(250,232,255,.7)',0);RS();kid(900,640,1.2,{c:'#ef4444',face:tb>1.2?'shock':'smile',look:tb>1.2?-8:0});kid(200,640,1,{thobe:1,face:'happy',al:[200,-110]});at(0,330,240,pop(tb,.5),()=>bubble(0,0,300,110,'يا محمد!',50,'#fde047','br'));if(tb>1.2)T('!',1000,250,100,'#dc2626',8);return}
  if(b===3){solid('#fdf4ff');T('تأثير الحفلة',580,250,120,'#a21caf',10);at(0,580,500,pop(tb,1.2),()=>{circ(0,0,100,'#fde047',7);T('١٩٥٣',0,6,52,L)});return}
  if(b===4){solid('#f5f3ff');brain(330,380,1.4,'happy');for(let i=0;i<4;i++){const x=700+i*100;box(x-8,150,16,420,8,'#e5e7eb',4);const k=lerp(.2,.85,eo(tb/2));circ(x,150+420*k,30,'#a855f7',6)}T('الضجة',850,630,40,L);return}
  if(b===5){solid('#0f172a');brain(580,420,1.4,'smile');S();X.translate(800,280);X.scale(.9,.9);kid(0,0,1,{c:'#2563eb',face:'think',ar:[-10,-20]});RS();S();X.globalAlpha=.4+.3*sin(t*4);pth('M870 120 L1100 20 L1100 240Z','#fde047',0);RS();if(tb>1.6)at(0,300,180,pop(tb,1.6),()=>{circ(0,0,80,'#ef4444',7);T('!',0,6,90,'#fff')});return}
  floor('#d6d3d1','#fef3c7');for(let i=0;i<5;i++)box(60+i*220,470,180,90,20,'#b91c1c',5);for(let i=0;i<4;i++)kid(150+i*220,560,.85,{thobe:1,face:'smile'});kid(1060,640,1.05,{c:'#ef4444',face:'shock',look:-8});at(0,250,200,pop(tb,.5),()=>bubble(0,0,280,100,'يا محمد…',44,'#fde047','br'))};
// 13 زيغارنيك
KW.zeig={0:'الخدعة اللي تصير لك الحين',3:'تأثير زيغارنيك',4:'الطلبات اللي ما انحاسبت',5:'الناقص ينحفظ أكثر',6:'مخك ما يرتاح لين يكمّل',7:'ابدأ ولو ٥ دقايق!'};
ITEM.zeig=(b,tb,bp,t)=>{
  if(b===0||b===1){solid('#fff7ed');box(150,110,860,500,26,'#1f2937',8);box(170,130,820,400,10,'#f97316',0);T('سرد',580,320,110,'#fff',8);box(200,560,760,16,8,'#64748b',0);box(200,560,760*cl(.9+.02*tb),16,8,'#ef4444',0);circ(200+760*.92,568,18,'#ef4444',4);
    if(b===1){const k=sin(tb*3);tap(580+120*k,450,1.3,0);T('✋',300,250,1)}return}
  if(b===2){solid('#fff7ed');for(let i=0;i<13;i++){const x=110+(i%7)*155,y=210+Math.floor(i/7)*240;circ(x,y,62,i<12?'#bbf7d0':'#fde047',6);T(i<12?AR(i+1):'؟',x,y+4,56,L)}return}
  if(b===3){solid('#fff7ed');T('تأثير زيغارنيك',580,320,110,'#c2410c',10);return}
  if(b===4){floor('#fcd34d','#fff7ed');for(let i=0;i<3;i++){box(150+i*320,460,220,24,8,'#a16207',5);ln([[200+i*320,484],[200+i*320,560]],8);ln([[330+i*320,484],[330+i*320,560]],8)}waiter(580,650,1.2,tb>1.5?'happy':'think');[0,1,2,3].forEach(i=>slip(260+i*210,170,.9,i%2===1,i%2===0?.6+.4*sin(t*4):0));return}
  if(b===5){solid('#f8fafc');box(160,120,420,480,20,'#fff',7);['مهمة ١','مهمة ٢','مهمة ٣','مهمة ٤'].forEach((l,i)=>{T(l,420,200+i*100,40,L);if(i%2)check(230,200+i*100,.6);else{circ(230,200+i*100,24,null,5)}});brain(860,360,1.3,'think');bubble(860,140,260,100,'٢ و ٤ !',44);return}
  if(b===6){solid('#fef3c7');brain(580,400,1.6,'confused');S();X.translate(580,150);X.rotate(t*4);for(let i=0;i<8;i++){X.rotate(PI/4);circ(60,0,12,`rgba(194,65,12,${.2+i*.1})`,0)}RS();return}
  solid('#fff7ed');tv(150,140,420,300,()=>{solid('#38bdf8');T('يتبع…',360,290,60,'#fff',8)});box(700,180,340,260,14,'#fde68a',7);T('واجب',870,250,56,L);clock(870,360,60,t*2);at(0,870,560,pop(tb,.8),()=>{box(-170,-50,340,100,40,'#22c55e',6);T('٥ دقايق',0,4,50,'#fff')})};
const ORDER=['dejavu','tot','earworm','door','phantom','satiation','faces','freq','clock','spotlight','stairs','party','zeig'];
const ICONB={dejavu:3,tot:2,earworm:3,door:1,phantom:0,satiation:1,faces:1,freq:1,clock:0,spotlight:1,stairs:2,party:2,zeig:4};
const ICONLAB={dejavu:'ديجافو',tot:'طرف اللسان',earworm:'دودة الأذن',door:'نسيان الباب',phantom:'الاهتزاز الوهمي',satiation:'الإشباع الدلالي',faces:'باريدوليا',freq:'وهم التكرار',clock:'الساعة الواقفة',spotlight:'تأثير الأضواء',stairs:'عقل الدرج',party:'تأثير الحفلة',zeig:'زيغارنيك'};
const COL={dejavu:'#FFE66D',tot:'#7FE0D8',earworm:'#FF9ED8',door:'#8EE3B5',phantom:'#AFC0FF',satiation:'#FFC59E',faces:'#C8EE8F',freq:'#8CCBFA',clock:'#FFE98A',spotlight:'#FFB38A',stairs:'#A6E4F0',party:'#F5A8E2',zeig:'#FFCB7A'};
// draw an item's representative frame into a circle (icons / thumbnail)
function iconC(id,x,y,r,t=2){S();X.beginPath();X.arc(x,y,r,0,TAU);X.clip();X.translate(x,y);const s=(2*r)/PH*1.05;X.scale(s,s);X.translate(-PW/2,-PH/2);ITEM[id](ICONB[id],3.5,.5,t);RS();circ(x,y,r,null,7)}
