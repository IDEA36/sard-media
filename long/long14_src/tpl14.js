// long14 extra templates + live fx (Al Wahbah crater)
function smoke(t,k=1,x0=W/2,y0=H*.55,spread=500){S();for(let i=0;i<26;i++){const life=(t*.25+RN(i))%1;const x=x0+(RN(i+3)-.5)*spread+sin(t+i)*30,y=y0-life*520;const r=60+life*160;X.globalAlpha=.22*k*(1-life);const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r)}RS()}
function embers(t,k=1){S();X.globalCompositeOperation='screen';for(let i=0;i<70;i++){const life=(t*(.3+RN(i+7)*.4)+RN(i))%1;const x=RN(i+11)*W+sin(t*2+i)*40,y=H*(1.02-life*.9);X.globalAlpha=k*(1-life)*.9;circ(x,y,3+RN(i)*5,i%3?'#FFB347':'#FF6A2B',0)}RS()}
function stars(t){S();for(let i=0;i<90;i++){const x=RN(i+40)*W,y=RN(i+70)*H*.55;X.globalAlpha=.35+.65*abs(sin(t*(1+RN(i)*2)+i));circ(x,y,1.5+RN(i+5)*2.5,'#fff',0)}RS()}
function flash(t){const ph=(t%4.3);if(ph<.22){S();X.globalAlpha=(ph<.08||ph>.14&&ph<.2)?.35:.1;X.fillStyle='#E9E4FF';X.fillRect(0,0,W,H);RS()}}
function heat(t){S();X.globalCompositeOperation='screen';const a=.10+.07*sin(t*3.1)+.05*sin(t*7.3);const g=X.createRadialGradient(W/2,H*.75,50,W/2,H*.75,900);g.addColorStop(0,`rgba(255,120,40,${a})`);g.addColorStop(1,'rgba(255,80,0,0)');X.fillStyle=g;X.fillRect(0,0,W,H);RS()}
function walkers(t,n=5){S();for(let i=0;i<n;i++){const p=((t*.02+RN(i))%1);const x=W*(.38+p*.25),y=H*(.42+p*.18)+i*6;X.fillStyle='#14161a';X.globalAlpha=.85;X.fillRect(x,y,5,14);circ(x+2.5,y-4,4,'#14161a',0)}RS()}
const FX=(t,fx)=>(fx||'').split(' ').forEach(f=>{if(f==='smoke')smoke(t);if(f==='embers')embers(t);if(f==='stars')stars(t);if(f==='flash')flash(t);if(f==='heat')heat(t);if(f==='walk')walkers(t)});
const _img=TPL.img;TPL.img=(t,lt,kt,A)=>{const fx=A.fx||'';const base=fx.split(' ').filter(f=>/^(birds|shim|dust|rain|sun)$/.test(f)).join(' ');_img(t,lt,kt,Object.assign({},A,{fx:base,w:null}));FX(t,fx);if(A.real){S();box(60,50,330,84,42,'#E2513C',5,'#14161a');T('لقطة حقيقية',225,104,44,'#fff');RS()}if(A.w)pill(A.w,A.x||W/2,A.y||H-130,pp(kt,0,.35),A.pc||'#FFD23F')};
// underground cutaway: stage 0 water, 1 magma, 2 rising, 3 steam, 4 boom
TPL.cut=(t,lt,kt,A)=>{const st=A.st||0;const g=X.createLinearGradient(0,0,0,300);g.addColorStop(0,'#7EC8F5');g.addColorStop(1,'#FCE3B0');X.fillStyle=g;X.fillRect(0,0,W,300);
  // ground layers
  const Ly=[[300,'#2B2622'],[420,'#5A4636'],[560,'#7A5B40'],[700,'#4C3A2C']];Ly.forEach(([y,c],i)=>{X.fillStyle=c;X.fillRect(0,y,W,(Ly[i+1]?Ly[i+1][0]:H)-y)});
  S();X.globalAlpha=.25;for(let i=0;i<120;i++)circ(RN(i)*W,300+RN(i+9)*780,3+RN(i+3)*8,'#000',0);RS();
  // water layer
  const wk=st>=0?eo(cl((st===0?kt:9)/.9)):0;S();X.globalAlpha=.9*wk;X.fillStyle='#2A7FD4';X.beginPath();X.moveTo(0,590);for(let x=0;x<=W;x+=30)X.lineTo(x,590+sin(x/90+t*2)*8);X.lineTo(W,690);for(let x=W;x>=0;x-=30)X.lineTo(x,690+sin(x/70+t*2)*6);X.fill();RS();
  if(st===0&&!A.w)pill('موية جوفية',W/2,640,pp(kt,.3,.35),'#fff');
  // magma chamber + dyke
  if(st>=1){const mk=st===1?eo(cl(kt/.9)):1;const rise=st===2?eo(cl(kt/2.5)):st>=3?1:0;S();X.fillStyle='#E2513C';X.shadowColor='#FF8A3D';X.shadowBlur=60;X.beginPath();X.ellipse(W/2,H+60,520*mk,220*mk,0,0,TAU);X.fill();
    const top=lerp(H-120,690,rise);X.beginPath();X.moveTo(W/2-60,H);X.quadraticCurveTo(W/2-40+sin(t*3)*10,(top+H)/2,W/2-26,top);X.lineTo(W/2+26,top);X.quadraticCurveTo(W/2+40,(top+H)/2,W/2+60,H);X.fill();RS();
    S();X.globalCompositeOperation='screen';for(let i=0;i<30;i++){const x=W/2+(RN(i)-.5)*700*mk,y=H-RN(i+4)*140+sin(t*4+i)*8;circ(x,y,4+RN(i+2)*6,'#FFD23F',0)}RS();
    if(st===1&&!A.w)pill('صهارة… أكثر من ١٠٠٠ درجة!',W/2,H-260,pp(kt,.3,.35));if(st===2)pill('تطلع لفوق…',W/2+400,H-300,pp(kt,.2,.35),'#fff')}
  if(st>=3){const sk=st===3?eo(cl(kt/1.2)):1;S();for(let i=0;i<34;i++){const a=RN(i)*TAU,r=(60+RN(i+5)*260)*sk+sin(t*5+i)*12;const x=W/2+cos(a)*r*1.6,y=640+sin(a)*r*.35;X.globalAlpha=.55;circ(x,y,30+RN(i+2)*40,'#F4F7FF',0)}RS();
    if(st===3&&!A.w)pill('بخار… ضغط… ضغط!',W/2,170,pp(kt,.2,.35),'#fff');
    const shake=st===3?sin(t*60)*6*sk:0;X.translate(shake,0)}
  if(st===4){const b=cl(kt/1.4);S();X.fillStyle=`rgba(255,250,235,${(1-b)*.9})`;X.fillRect(0,0,W,H);RS();
    S();for(let i=0;i<40;i++){const a=-PI/2+(RN(i)-.5)*1.6,v=900+RN(i+3)*900;const x=W/2+cos(a)*v*b,y=300+sin(a)*v*b+900*b*b*.6;circ(x,y,10+RN(i)*22,'#2B2622',4,'#14161a')}RS();
    smoke(t,1.4,W/2,300,600);big('بووم!',W/2,H/2-80,300,'#FFD23F',pp(kt,0,.3),-.05)}
  if(A.w)pill(A.w,W/2,110,pp(kt,0,.35))};
// crater depth vs 60-floor tower
TPL.depth=(t,lt,kt,A)=>{X.fillStyle='#8FD3F7';X.fillRect(0,0,W,H);const gy=250;X.fillStyle='#2B2622';X.fillRect(0,gy,W,H-gy);
  X.fillStyle='#F2E6CF';X.beginPath();X.moveTo(200,gy);X.lineTo(560,H-90);X.lineTo(1360,H-90);X.lineTo(1720,gy);X.fill();X.fillStyle='#FFFFFF';X.fillRect(560,H-110,800,30);
  const n=60,fh=(H-90-gy)/n;const k=eo(cl(lt/2.2));for(let i=0;i<n*k;i++){box(1500,H-90-(i+1)*fh,150,fh-1,0,i%2?'#F5EBDD':'#E9DCC8',0)}
  S();X.strokeStyle='#14161a';X.lineWidth=5;X.strokeRect(1500,H-90-n*fh*k,150,n*fh*k);RS();
  big(AR(60)+' دور',1575,gy-70,90,'#fff',pp(kt,.2,.35));at(0,880,H/2+40,pp(kt,0,.4),()=>{T('أكثر من ٢٠٠ متر',0,0,120,'#FFD23F',14,'#14161a')});
  walkers(t,6);if(A.w)pill(A.w,W/2,H-75,pp(kt,.4,.35),'#fff')};
// crater width with a whole neighbourhood inside
TPL.hood=(t,lt,kt,A)=>{X.fillStyle='#3A322C';X.fillRect(0,0,W,H);S();X.globalAlpha=.3;for(let i=0;i<200;i++)circ(RN(i)*W,RN(i+7)*H,3+RN(i+1)*9,'#000',0);RS();
  const R=430*(1+.03*eo(cl(lt/4)));circ(W/2,H/2,R+40,'#5A4636',0);circ(W/2,H/2,R,'#F4F1EA',8,'#14161a');
  const k=eo(cl(kt/1.5));S();X.beginPath();X.arc(W/2,H/2,R-12,0,TAU);X.clip();for(let gx=-9;gx<=9;gx++)for(let gy=-9;gy<=9;gy++){const id=gx*31+gy*7+300;if(RN(id)>k)continue;const x=W/2+gx*48,y=H/2+gy*48;if(gx%4===0||gy%4===0){X.fillStyle='#9A9A9A';X.fillRect(x-24,y-24,48,48)}else box(x-18,y-18,36,36,4,['#E9B872','#F5EBDD','#D98C5F','#BFD7EA'][Math.floor(RN(id+1)*4)],2,'#14161a')}RS();
  S();X.setLineDash([22,16]);X.strokeStyle='#FFD23F';X.lineWidth=8;X.beginPath();X.moveTo(W/2-R,H/2+R+70);X.lineTo(W/2+R,H/2+R+70);X.stroke();RS();
  if(A.w)pill(A.w,W/2,95,pp(kt,0,.35));big(A.n||'أكثر من ٢ كم',W/2,H/2+R+30,80,'#fff',pp(kt,.3,.35))};
// legend: two mountains, one walks and falls
TPL.mount=(t,lt,kt,A)=>{const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1B1F4A');g.addColorStop(1,'#5B3A6B');X.fillStyle=g;X.fillRect(0,0,W,H);stars(t);flash(t+1.3);X.fillStyle='#2A2232';X.fillRect(0,H-200,W,200);
  const mt=(x,y,s,c,lbl)=>{at(0,x,y,s*1.5,()=>{X.fillStyle=c;X.beginPath();X.moveTo(-260,0);X.lineTo(-40,-380);X.lineTo(20,-330);X.lineTo(260,0);X.fill();X.lineWidth=7;X.strokeStyle='#14161a';X.stroke();X.fillStyle='rgba(255,255,255,.12)';X.beginPath();X.moveTo(-40,-380);X.lineTo(20,-330);X.lineTo(-20,-200);X.fill()});if(lbl)pill(lbl,x,y+70,1,'#fff',undefined,48)};
  const st=A.st||0;mt(1520,H-200,1,'#6B5A7A','قطن');
  if(st===2)mt(1180,H-200,.9,'#4E4060','شليمان');
  let x=420,y=H-200,rot=0;if(st>=1){const p=eo(cl(kt/2.5));x=lerp(420,760,p)}if(st===2){const f=eo(cl((kt-.6)/1));x=760;rot=-f*1.2;y=H-200+f*40}
  if(st>=1){S();X.fillStyle='#0E0B12';X.beginPath();X.ellipse(420,H-190,240,40,0,0,TAU);X.fill();RS()}
  at(0,x,y,1,()=>{mt(0,0,1,'#8C6E5A',null)},rot);if(st<2)pill('طمية',x,y+70,1,'#FFD23F',undefined,48);
  if(st>=1)pill('حفرة!',420,H-110,pp(kt,1.2,.35),'#E2513C','#fff',44);if(A.w)pill(A.w,W/2,105,pp(kt,0,.35))};
// frying pan splash (kitchen analogy)
TPL.pan=(t,lt,kt,A)=>{stripes('cream',t);S();X.translate(W/2-150,H/2+120);X.fillStyle='#2F3237';X.beginPath();X.ellipse(0,0,420,130,0,0,TAU);X.fill();X.fillStyle='#45494F';X.beginPath();X.ellipse(0,-14,380,108,0,0,TAU);X.fill();X.fillStyle='#2F3237';X.fillRect(400,-30,420,60);X.lineWidth=7;X.strokeStyle='#14161a';X.strokeRect(400,-30,420,60);
  const hot=.5+.5*sin(t*6);X.fillStyle=`rgba(255,90,40,${.25+.2*hot})`;X.beginPath();X.ellipse(0,-14,360,96,0,0,TAU);X.fill();RS();
  if(kt>0){S();for(let i=0;i<60;i++){const life=((kt*1.3+RN(i))%1),a=-PI/2+(RN(i+2)-.5)*2.2,v=200+RN(i+4)*500;const x=W/2-150+cos(a)*v*life,y=H/2+100+sin(a)*v*life+500*life*life;X.globalAlpha=1-life;circ(x,y,5+RN(i)*7,'#7EC8F5',0)}RS();smoke(t,1,W/2-150,H/2,700);big('تشششش!',W/2+420,H/2-260,150,'#fff',pp(kt,0,.3),-.06)}
  if(A.w)pill(A.w,W/2,H-90,pp(kt,.3,.35))};
// seismograph line
TPL.seis=(t,lt,kt,A)=>{paper(t);S();X.strokeStyle='#E2513C';X.lineWidth=5;X.beginPath();for(let x=0;x<=W;x+=4){const u=x/W*8-lt*2;const amp=(A.big&&abs(x-W*.6)<300?120:12)*(.6+.4*sin(u*3));const y=H/2+sin(u*23+RN(Math.floor(x/8))*6)*amp*RN(Math.floor(x/4)+1);x?X.lineTo(x,y):X.moveTo(x,y)}X.stroke();RS();
  box(W-260,H/2-90,180,180,20,'#2F3237',6,'#14161a');circ(W-170,H/2,30,'#E2513C',4,'#14161a');if(A.w)pill(A.w,W/2,130,pp(kt,0,.35),'#FFD23F');if(A.n)big(A.n,W/2,H-170,130,'#24315E',pp(kt,.3,.35))};
// world badge
TPL.badge=(t,lt,kt,A)=>{rays('teal',t);at(0,W/2,H/2-40,pp(kt,0,.5),()=>{X.rotate(sin(t)*.03);circ(0,0,300,'#FFD23F',10,'#14161a');circ(0,0,250,null,6,'#14161a');T(A.n||'١٠٠',0,-10,190,'#14161a');T(A.s||'موقع',0,120,70,'#14161a')});if(A.w)pill(A.w,W/2,H-110,pp(kt,.4,.35),'#fff')};
const _init14=init;init=function(a,b){_init14(a,b);SHOTS.forEach(s=>{const cap=s.tpl==='img'?1.8:0.7;if(s.kt-s.s>cap)s.kt=s.s+cap})};
