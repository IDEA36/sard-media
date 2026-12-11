<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:AX;src:url(fonts/Almarai-ExtraBold.ttf)}
@font-face{font-family:AB;src:url(fonts/Almarai-Bold.ttf)}
html,body{margin:0;background:#000}canvas{display:block}</style></head><body>
<canvas id="c"></canvas><canvas id="o" style="display:none"></canvas>
<script>
const W=1920,H=1080;let MODE='h';let C,X,O,OX,TL;
const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, eio=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, eob=t=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
function R(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function rr(x,y,w,h,r){X.beginPath();X.moveTo(x+r,y);X.arcTo(x+w,y,x+w,y+h,r);X.arcTo(x+w,y+h,x,y+h,r);X.arcTo(x,y+h,x,y,r);X.arcTo(x,y,x+w,y,r);X.closePath()}
function lg(x0,y0,x1,y1,st){const g=X.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>g.addColorStop(i/(st.length-1),c));return g}
function rg(x,y,r0,r1,st){const g=X.createRadialGradient(x,y,r0,x,y,r1);st.forEach((c,i)=>g.addColorStop(i/(st.length-1),c));return g}
function ell(x,y,rx,ry,f){X.beginPath();X.ellipse(x,y,rx,ry,0,0,TAU);X.fillStyle=f;X.fill()}
function glow(x,y,r,c,a=1){X.save();X.globalAlpha=a;X.fillStyle=rg(x,y,0,r,[c,'rgba(0,0,0,0)']);X.fillRect(x-r,y-r,2*r,2*r);X.restore()}
function shadow(x,y,w,a=.35){ell(x,y,w,w*.18,`rgba(0,0,0,${a})`)}

// ---------- characters ----------
const GOLD=['#FFF6C8','#FFD54A','#E0A112','#9A6200'];
function headBall(r,col){ // col: 'gold' or skin hex
  if(col==='gold'){X.fillStyle=rg(-r*.35,-r*.4,r*.1,r*1.15,GOLD);}
  else{X.fillStyle=rg(-r*.35,-r*.4,r*.1,r*1.2,[shade(col,40),col,shade(col,-45)]);}
  X.beginPath();X.arc(0,0,r,0,TAU);X.fill();
  X.lineWidth=r*.06;X.strokeStyle=col==='gold'?'#7A4A00':shade(col,-70);X.stroke();
  // specular + rim
  X.save();X.globalAlpha=.85;ell(-r*.38,-r*.5,r*.28,r*.16,'rgba(255,255,255,.9)');X.restore();
  X.save();X.beginPath();X.arc(0,0,r*.97,-.3,1.2);X.lineWidth=r*.08;X.strokeStyle='rgba(120,230,255,.55)';X.stroke();X.restore();
}
function shade(hex,a){if(hex.length===4)hex='#'+hex[1]+hex[1]+hex[2]+hex[2]+hex[3]+hex[3];let n=parseInt(hex.slice(1),16),r=cl((n>>16)+a,0,255),g=cl(((n>>8)&255)+a,0,255),b=cl((n&255)+a,0,255);return `rgb(${r|0},${g|0},${b|0})`}
function face(r,ex,look,blink){
  const lx=(look||0)*r*.12, ey=-r*.05, sx=r*.34;
  const lids=ex==='sleepy'?.55:0;
  for(const s of[-1,1]){
    if(ex==='wink'&&s===1){X.beginPath();X.arc(s*sx,ey+r*.05,r*.17,PI*1.1,PI*1.9);X.lineWidth=r*.07;X.strokeStyle='#2a1600';X.lineCap='round';X.stroke();continue}
    const ry=r*.27*(blink?0.12:1);
    ell(s*sx,ey,r*.22,ry,'#fff');X.lineWidth=r*.035;X.strokeStyle='rgba(60,30,0,.6)';X.beginPath();X.ellipse(s*sx,ey,r*.22,ry,0,0,TAU);X.stroke();
    if(!blink){const pr=ex==='shock'?r*.08:r*.11;ell(s*sx+lx,ey+r*.04,pr,pr*1.15,'#1d1d2b');ell(s*sx+lx-pr*.35,ey-pr*.25,pr*.35,pr*.35,'#fff')}
    if(lids){X.fillStyle=GOLD[2];X.beginPath();X.ellipse(s*sx,ey,r*.23,ry+1,0,PI,TAU);X.fill()}
  }
  // brows
  X.strokeStyle='#5a3300';X.lineWidth=r*.07;X.lineCap='round';
  for(const s of[-1,1]){X.beginPath();
    let y0=ey-r*.36,tilt=0; if(ex==='angry'||ex==='determined')tilt=.12; if(ex==='shock'||ex==='worry')tilt=-.1; if(ex==='shock')y0-=r*.07;
    X.moveTo(s*(sx-r*.17),y0+(ex==='angry'?r*tilt:-r*tilt*0));X.lineTo(s*(sx+r*.15),y0-r*tilt);X.stroke()}
  // mouth
  const my=r*.42;X.lineWidth=r*.06;X.strokeStyle='#4a1d00';
  if(ex==='happy'||ex==='laugh'){X.beginPath();X.moveTo(-r*.25,my-r*.05);X.quadraticCurveTo(0,my+r*.32,r*.25,my-r*.05);X.closePath();X.fillStyle='#7a1f1a';X.fill();X.stroke();ell(0,my+r*.12,r*.1,r*.05,'#e0656a')}
  else if(ex==='shock'){ell(0,my+r*.04,r*.11,r*.15,'#5a1414')}
  else if(ex==='angry'){X.beginPath();X.moveTo(-r*.2,my+r*.08);X.quadraticCurveTo(0,my-r*.08,r*.2,my+r*.08);X.stroke()}
  else if(ex==='worry'){X.beginPath();X.moveTo(-r*.2,my+r*.05);X.bezierCurveTo(-r*.07,my-r*.05,r*.07,my+r*.12,r*.2,my);X.stroke()}
  else if(ex==='eat'){ell(0,my+r*.03,r*.14,r*.09,'#5a1414');ell(r*.05,my+r*.02,r*.12,r*.06,'#6b3a1f')}
  else {X.beginPath();X.moveTo(-r*.2,my);X.quadraticCurveTo(0,my+r*.16,r*.2,my);X.stroke()}
}
// limb from point with angle a (0=down, +=towards +x) and bend b
function limb(x,y,a,b,L1,L2,w,col){
  const x1=x+sin(a)*L1,y1=y+cos(a)*L1,x2=x1+sin(a+b)*L2,y2=y1+cos(a+b)*L2;
  X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.lineJoin='round';X.beginPath();X.moveTo(x,y);X.lineTo(x1,y1);X.lineTo(x2,y2);X.stroke();
  X.strokeStyle='rgba(255,250,210,.55)';X.lineWidth=w*.3;X.beginPath();X.moveTo(x-w*.2,y);X.lineTo(x1-w*.2,y1);X.lineTo(x2-w*.2,y2);X.stroke();
  return [x2,y2,a+b];
}
const POSE={
 stand:{la:-.22,lb:.12,ra:.22,rb:-.12,ll:-.07,lk:0,rl:.07,rk:0},
 snap:{la:-.3,lb:.2,ra:2.5,rb:.55,ll:-.1,lk:0,rl:.1,rk:0},
 shock:{la:-2.5,lb:-.5,ra:2.5,rb:.5,ll:-.14,lk:0,rl:.14,rk:0},
 reach:{la:-.25,lb:.1,ra:1.45,rb:.05,ll:-.12,lk:0,rl:.18,rk:0},
 carry:{la:1.15,lb:.45,ra:1.3,rb:.35,ll:-.1,lk:.05,rl:.1,rk:-.05},
 tray:{la:1.15,lb:.25,ra:1.2,rb:-.15,ll:-.07,lk:0,rl:.07,rk:0},
 sit:{la:.5,lb:.6,ra:.6,rb:.5,ll:1.45,lk:-1.45,rl:1.3,rk:-1.3},
 lie:{la:-.3,lb:0,ra:.3,rb:0,ll:0,lk:0,rl:0,rk:0},
 point:{la:-.2,lb:.1,ra:1.9,rb:0,ll:-.08,lk:0,rl:.08,rk:0},
 think:{la:-.2,lb:.1,ra:2.6,rb:2.2,ll:-.08,lk:0,rl:.08,rk:0},
 cheer:{la:-2.7,lb:.2,ra:2.7,rb:-.2,ll:-.2,lk:.2,rl:.2,rk:-.2},
 jump:{la:-2.3,lb:-.3,ra:2.2,rb:.4,ll:-.6,lk:.9,rl:.5,rk:-.8},
 eat:{la:-.2,lb:.1,ra:2.2,rb:1.9,ll:-.08,lk:0,rl:.08,rk:0},
 write:{la:.9,lb:.6,ra:1.0,rb:.7,ll:1.45,lk:-1.45,rl:1.3,rk:-1.3},
 sneeze:{la:2.2,lb:1.6,ra:2.4,rb:.5,ll:-.1,lk:0,rl:.1,rk:0},
 trip:{la:2.0,lb:.3,ra:2.3,rb:.2,ll:-.5,lk:.3,rl:.4,rk:.2},
};
function mixP(a,b,t){const o={};for(const k in a)o[k]=lerp(a[k],b[k],t);return o}
function walkP(ph,amp=1,run=0){const s=sin(ph),A=(.5+run*.5)*amp;return{la:-s*A-.1,lb:.2+run*.8,ra:s*A+.1,rb:-.2-run*.8,ll:s*A*.9,lk:max(0,-s)*.6*(1+run)+.05,rl:-s*A*.9,rk:max(0,s)*.6*(1+run)+.05}}
// o:{x,y,s,head,shirt,pose,ex,look,flip,kind,lean,blink,legc}
function fig(o){
  const s=o.s||1,p=o.pose||POSE.stand,col=o.head||'gold',limbc=o.limb||(col==='gold'?'#E8AE1E':shade(col,-15));
  X.save();X.translate(o.x,o.y);shadow(0,0,110*s,.3*(o.sh??1));X.scale(o.flip?-s:s,s);X.rotate(o.lean||0);
  const hipY=-150,neck=-285,w=19, bob=o.bob||0; X.translate(0,bob);
  // legs
  const L1=78,L2=78;
  const lf=limb(-18,hipY,p.ll,p.lk,L1,L2,w,o.legc||limbc), rf=limb(18,hipY,p.rl,p.rk,L1,L2,w,o.legc||limbc);
  for(const f of[lf,rf]){X.save();X.translate(f[0],f[1]);X.rotate(-(f[2])*.5);ell(10,4,30,15,'#f7f7f7');ell(10,10,30,7,'#bfc6d0');X.restore()}
  // torso (tunic)
  const sh=o.shirt||'#FFFFFF', long=o.kind==='thobe'||o.kind==='abaya'?60:0;
  X.fillStyle=lg(-60,neck,60,hipY+40,[shade(sh.startsWith('#')?sh:'#ffffff',20),sh,shade(sh.startsWith('#')?sh:'#ffffff',-40)]);
  X.beginPath();X.moveTo(-34,neck+4);X.quadraticCurveTo(-50,hipY,-52,hipY+30+long);X.lineTo(52,hipY+30+long);X.quadraticCurveTo(50,hipY,34,neck+4);X.closePath();X.fill();
  X.lineWidth=3;X.strokeStyle='rgba(0,0,0,.25)';X.stroke();
  if(o.kind!=='abaya'&&!o.plain){ // collar band teal + shmagh check detail
    X.fillStyle=o.collar||'#13A8A0';rr(-26,neck+2,52,14,6);X.fill();
    if(col==='gold'){for(let i=0;i<4;i++)for(let j=0;j<3;j++){X.fillStyle=(i+j)%2?'#D43A3A':'#fff';X.fillRect(14+i*6,neck+40+j*6,6,6)}}
    X.fillStyle='rgba(0,0,0,.12)';X.fillRect(-2,neck+16,4,70);
  }
  if(o.kind==='abaya'){X.strokeStyle='#D9A441';X.lineWidth=4;X.beginPath();X.moveTo(0,neck+10);X.lineTo(0,hipY+85);X.stroke()}
  // arms
  const ac=o.armc||limbc;
  const lh=limb(-34,neck+18,p.la,p.lb,62,60,w*.9,ac), rh=limb(34,neck+18,p.ra,p.rb,62,60,w*.9,ac);
  ell(lh[0],lh[1],13,13,ac);ell(rh[0],rh[1],13,13,ac);
  o.hands=[lh,rh];
  // head
  const r=o.hr||72;X.save();X.translate(0,neck-r+8);
  if(o.scarf){X.beginPath();X.arc(0,4,r*1.2,0,TAU);X.fillStyle=o.scarf;X.fill()}
  if(o.flip)X.scale(-1,1);
  headBall(r,col);
  if(o.hair==='kid'){X.fillStyle='#2b1a10';X.beginPath();X.arc(0,-r*.2,r*1.0,PI*1.05,PI*1.95);X.quadraticCurveTo(0,-r*.55,-r*.95,-r*.45);X.fill()}
  if(o.hair==='pig'){for(const sx of[-1,1]){ell(sx*r*1.0,-r*.45,r*.32,r*.32,'#3a2010')}ell(r*.55,-r*.85,r*.22,r*.13,'#FF4FA3');ell(r*.85,-r*.75,r*.22,r*.13,'#FF4FA3')}
  if(o.shmagh){X.save();X.beginPath();X.arc(0,0,r*1.08,PI*.95,PI*2.05);X.lineTo(r*1.15,r*.7);X.lineTo(r*.85,r*.2);X.arc(0,0,r*.86,-.1,PI+.1,true);X.lineTo(-r*1.15,r*.7);X.closePath();X.fillStyle='#fff';X.fill();X.clip();X.strokeStyle='rgba(210,40,40,.8)';X.lineWidth=5;for(let i=-r*1.2;i<r*1.2;i+=14){X.beginPath();X.moveTo(i,-r*1.2);X.lineTo(i+r,r);X.stroke();X.beginPath();X.moveTo(i,-r*1.2);X.lineTo(i-r,r);X.stroke()}X.restore();X.strokeStyle='#111';X.lineWidth=9;X.beginPath();X.ellipse(0,-r*.62,r*.72,r*.16,0,0,TAU);X.stroke()}
  if(o.scarf){X.beginPath();X.arc(0,0,r*1.02,PI*1.02,PI*1.98);X.lineWidth=r*.28;X.strokeStyle=o.scarf;X.stroke()}
  face(r,o.ex||'smile',o.look||0,o.blink);
  if(o.beard){X.fillStyle='#eee';X.beginPath();X.moveTo(-r*.55,r*.35);X.quadraticCurveTo(0,r*1.25,r*.55,r*.35);X.quadraticCurveTo(0,r*.75,-r*.55,r*.35);X.fill()}
  if(o.glasses){X.save();X.rotate(o.glassTilt||0);X.strokeStyle='#222';X.lineWidth=6;for(const sx of[-1,1]){X.beginPath();X.arc(sx*r*.34,-r*.05,r*.25,0,TAU);X.stroke()}X.beginPath();X.moveTo(-r*.1,-r*.07);X.lineTo(r*.1,-r*.07);X.stroke();X.restore()}
  X.restore();
  X.restore();
  // hand world positions
  const m=(h)=>[o.x+(o.flip?-1:1)*h[0]*s*cos(o.lean||0),o.y+(h[1]+bob)*s];
  o.hw=[m(lh),m(rh)];return o;
}
function cat(x,y,s,mode,t=0){ // mode: sit|jump|fall
  X.save();X.translate(x,y);X.scale(s,s);
  if(mode!=='jump')shadow(0,0,70,.25);
  const body=mode==='jump'?[0,-60,95,38,-.25]:[0,-55,62,50,0];
  X.save();X.translate(body[0],body[1]);X.rotate(body[4]);
  X.fillStyle=rg(-20,-20,5,110,['#FFC27A','#F08A24','#A9520E']);X.beginPath();X.ellipse(0,0,body[2],body[3],0,0,TAU);X.fill();
  X.strokeStyle='#8a420a';X.lineWidth=6;for(let i=-1;i<=1;i++){X.beginPath();X.moveTo(i*24,-body[3]+6);X.lineTo(i*24+8,-body[3]+26);X.stroke()}
  // tail
  X.strokeStyle='#E07A1C';X.lineWidth=16;X.lineCap='round';X.beginPath();X.moveTo(-body[2]+8,0);X.quadraticCurveTo(-body[2]-50,mode==='jump'?-10:-60,-body[2]-30,mode==='jump'?30:-100);X.stroke();
  // legs
  X.strokeStyle='#E8892A';X.lineWidth=14;
  if(mode==='jump'){for(const k of[[60,15,110,25],[45,25,95,40],[-55,20,-110,10],[-40,25,-95,35]]){X.beginPath();X.moveTo(k[0],k[1]);X.lineTo(k[2],k[3]);X.stroke()}}
  else{for(const k of[-35,-12,14,36]){X.beginPath();X.moveTo(k,20);X.lineTo(k,52);X.stroke()}}
  // head
  const hx=mode==='jump'?95:40,hy=mode==='jump'?-30:-55;X.translate(hx,hy);
  X.fillStyle=rg(-10,-10,4,60,['#FFD39A','#F39A35','#B5600F']);X.beginPath();X.arc(0,0,42,0,TAU);X.fill();
  for(const sx of[-1,1]){X.beginPath();X.moveTo(sx*14,-36);X.lineTo(sx*36,-62);X.lineTo(sx*38,-20);X.fillStyle='#F08A24';X.fill()}
  for(const sx of[-1,1]){ell(sx*15,-4,10,mode==='jump'?14:11,'#fff');ell(sx*15,-2,5,8,'#123')}
  ell(0,10,6,4,'#e05a6a');X.strokeStyle='#5a2a00';X.lineWidth=3;X.beginPath();X.moveTo(-14,18);X.quadraticCurveTo(0,26,14,18);X.stroke();
  X.restore();X.restore();
}
// ---------- props ----------
function teaGlass(x,y,s=1,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.scale(s,s);X.beginPath();X.moveTo(-16,-40);X.quadraticCurveTo(-8,-10,-14,20);X.lineTo(14,20);X.quadraticCurveTo(8,-10,16,-40);X.closePath();X.fillStyle='rgba(220,240,255,.55)';X.fill();X.strokeStyle='rgba(255,255,255,.9)';X.lineWidth=3;X.stroke();X.beginPath();X.moveTo(-14,-22);X.quadraticCurveTo(-8,-6,-13,18);X.lineTo(13,18);X.quadraticCurveTo(8,-6,14,-22);X.closePath();X.fillStyle='#B8321C';X.fill();X.fillStyle='#E9C25A';X.fillRect(-14,-42,28,5);X.restore()}
function tray(x,y,s=1){X.save();X.translate(x,y);X.scale(s,s);ell(0,0,120,24,'#C9962F');ell(0,-4,112,18,'#F1C65B');X.restore()}
function ball(x,y,r,rot=0){X.save();X.translate(x,y);X.rotate(rot);X.fillStyle=rg(-r*.3,-r*.3,r*.1,r,['#fff','#eee','#9aa']);X.beginPath();X.arc(0,0,r,0,TAU);X.fill();X.fillStyle='#222';for(let i=0;i<5;i++){const a=i*TAU/5;X.beginPath();for(let k=0;k<5;k++){const b=a+k*TAU/5;X.lineTo(r*.62*cos(a)+r*.2*cos(b),r*.62*sin(a)+r*.2*sin(b))}X.fill()}X.beginPath();for(let k=0;k<5;k++){const b=k*TAU/5-PI/2;X.lineTo(r*.25*cos(b),r*.25*sin(b))}X.fill();X.restore()}
function plane(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle='#E8EEF7';X.beginPath();X.ellipse(0,0,120,18,0,0,TAU);X.fill();X.beginPath();X.moveTo(-10,0);X.lineTo(-60,70);X.lineTo(-30,70);X.lineTo(40,0);X.fill();X.beginPath();X.moveTo(-10,0);X.lineTo(-50,-60);X.lineTo(-25,-60);X.lineTo(30,0);X.fill();X.beginPath();X.moveTo(-95,0);X.lineTo(-125,-40);X.lineTo(-105,-40);X.lineTo(-80,0);X.fill();X.fillStyle='#2D9CDB';for(let i=0;i<8;i++)X.fillRect(10+i*11,-6,6,6);X.fillStyle='#FF5A3C';X.fillRect(-122,-40,18,10);X.restore()}
function cloud(x,y,s,c='rgba(255,255,255,.85)'){X.save();X.translate(x,y);X.scale(s,s);X.fillStyle=c;for(const k of[[0,0,60],[55,-20,70],[115,0,55],[60,15,60]]){X.beginPath();X.arc(k[0],k[1],k[2],0,TAU);X.fill()}X.restore()}
function palm(x,y,s){X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='#8B5A2B';X.lineWidth=22;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(10,-150,-10,-300);X.stroke();X.strokeStyle='#6d4420';X.lineWidth=4;for(let i=0;i<10;i++){X.beginPath();X.moveTo(-10,-i*30);X.lineTo(10,-i*30-6);X.stroke()}for(let i=0;i<7;i++){const a=-PI/2+(i-3)*.42;X.strokeStyle=i%2?'#1F9D55':'#27B864';X.lineWidth=18;X.beginPath();X.moveTo(-10,-300);X.quadraticCurveTo(-10+cos(a)*90,-300+sin(a)*90-40,-10+cos(a)*170,-300+sin(a)*130+40);X.stroke()}X.restore()}
function building(x,base,w,h,col,seed,night){X.fillStyle=lg(x,base-h,x+w,base,[shade(col,25),col,shade(col,-30)]);X.fillRect(x,base-h,w,h);X.fillStyle='rgba(0,0,0,.18)';X.fillRect(x+w-10,base-h,10,h);
 const cols=max(2,Math.floor(w/38)),rows=Math.floor(h/48);for(let i=0;i<cols;i++)for(let j=0;j<rows-1;j++){const lit=R(seed*31+i*7+j*13);X.fillStyle=night?(lit>.45?`rgba(255,${200+lit*50|0},120,.9)`:'rgba(20,30,60,.8)'):(lit>.5?'#BFE9FF':'#8FC9EC');X.fillRect(x+12+i*(w-20)/cols,base-h+18+j*48,(w-20)/cols-12,28)}
 if(R(seed)>.6){X.fillStyle=shade(col,-20);X.fillRect(x+w*.3,base-h-24,w*.4,24)}}
function tower(x,base,s,night){X.save();X.translate(x,base);X.scale(s,s);X.fillStyle=lg(-60,-700,60,0,night?['#3c4f8a','#1b2550']:['#cfe8ff','#6aa8d8']);X.beginPath();X.moveTo(-70,0);X.lineTo(-40,-640);X.lineTo(40,-640);X.lineTo(70,0);X.fill();X.fillStyle=night?'#ffd77a':'#fff';X.beginPath();X.arc(0,-680,26,0,TAU);X.fill();X.fillRect(-4,-760,8,80);for(let j=0;j<12;j++){X.fillStyle=night?'rgba(255,220,140,.7)':'rgba(255,255,255,.5)';X.fillRect(-44+j*2,-600+j*50,88-j*4,8)}X.restore()}
function city(base,night,seed=1,scale=1){const cs=night?['#2a3a6e','#34407a','#22305c','#3b2f6b']:['#E9A86A','#D98C5F','#F2C38B','#C9775A','#E6B07A'];let x=-40,i=0;while(x<W+40){const w=(90+R(seed+i)*130)*scale,h=(160+R(seed+i*3)*300)*scale;building(x,base,w,h,cs[i%cs.length],seed+i,night);x+=w+8;i++}}
// rain / sparkles
function rain(t,f,n=260,seed=5,col='rgba(190,230,255,.75)'){for(let i=0;i<n;i++){const x=R(seed+i)*W*1.1-40,sp=900+R(i*3)*600,y=((R(i*7)*H*1.3+(f?0:t*sp))%(H*1.3))-100;
  if(f){glow(x,y,10,'rgba(170,240,255,.9)',.7);ell(x,y,3,4,'#e8fbff')}else{X.strokeStyle=col;X.lineWidth=2;X.beginPath();X.moveTo(x,y);X.lineTo(x-6,y+34);X.stroke()}}}
function bolt(x0,y0,y1,seed,w=6,col='#fff',depth=0){let x=x0,y=y0;X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(x,y);let k=0;while(y<y1){x+=(R(seed+k)-.5)*70;y+=40+R(seed*3+k)*30;X.lineTo(x,y);
  if(depth<2&&R(seed*7+k)>.78){X.stroke();bolt(x,y,y+(y1-y)*.5,seed*13+k,w*.55,col,depth+1);X.strokeStyle=col;X.lineWidth=w;X.beginPath();X.moveTo(x,y)}k++}X.stroke()}
function dust(t,n,seed,col,f){for(let i=0;i<n;i++){const x=(R(seed+i)*W+(f?0:t*20*(R(i)-.5)))%W,y=(R(seed+i*5)*H+(f?0:-t*25))%H;glow((x+W)%W,(y+H)%H,6+R(i)*8,col,.6)}}
function sky(top,mid,bot){X.fillStyle=lg(0,0,0,H,[top,mid,bot]);X.fillRect(-200,-200,W+400,H+400)}
// ---------- text overlays ----------
function txt(s,x,y,size,fill,stroke,lw,font='AX'){X.font=`${size}px ${font}`;X.textAlign='center';X.textBaseline='middle';X.direction='rtl';if(stroke){X.lineJoin='round';X.lineWidth=lw;X.strokeStyle=stroke;X.strokeText(s,x,y)}X.fillStyle=fill;X.fillText(s,x,y)}
let KWX=960;function kw(s,lt,t0,col='#FFE14A',y=118,size=96){if(lt<t0)return;let k=eob(cl((lt-t0)/.35));X.save();X.font=`${size}px AX`;const mw=X.measureText(s).width;if(MODE==='v'&&mw>820)k*=820/mw;X.translate(MODE==='h'?W/2:KWX,y);X.scale(k,k);X.rotate(-.02);txt(s,0,6,size,'rgba(0,0,0,.35)',null);txt(s,0,0,size,col,'#111',18);X.restore()}
function bubble(s,x,y,lt,t0,dir=1,size=54){if(lt<t0)return;const k=eob(cl((lt-t0)/.3));X.save();X.translate(x,y);X.scale(k,k);X.font=`${size}px AX`;const w=X.measureText(s).width+70,h=size+44;
  X.fillStyle='rgba(0,0,0,.25)';rr(-w/2+6,-h/2+8,w,h,30);X.fill();X.fillStyle='#fff';rr(-w/2,-h/2,w,h,30);X.fill();X.beginPath();X.moveTo(dir*30,h/2-4);X.lineTo(dir*60,h/2+40);X.lineTo(dir*70,h/2-4);X.fill();X.lineWidth=5;X.strokeStyle='#111';rr(-w/2,-h/2,w,h,30);X.stroke();txt(s,0,4,size,'#111',null);X.restore()}
function brand(){X.save();X.globalAlpha=.9;const x=MODE==='h'?150:130,y=MODE==='h'?H-70:1830;txt('سَرد',x,y,50,'#F2F2F0','rgba(0,0,0,.6)',8);X.fillStyle='#D9622B';X.fillRect(x-80,y-30,9,58);X.restore()}
// ---------- freeze FX ----------
const S={};
function hero(o){return fig(Object.assign({head:'gold',shirt:'#FFFFFF',collar:'#13A8A0'},o))}
function snapPose(lt,sl,base=POSE.stand){if(sl==null)return base;const a=cl((lt-(sl-.7))/.35)-cl((lt-(sl+.6))/.4);return mixP(base,POSE.snap,eio(cl(a)))}

function bedroom(night,f){sky(night?'#1a1f4d':'#FFD9A8',night?'#2a2f6e':'#FFB98A',night?'#151838':'#F28C6B');
  X.fillStyle=night?lg(0,0,0,H,['#2b3270','#1d2152']):lg(0,0,0,H,['#7FD1C7','#4FB3A9']);X.fillRect(0,0,W,780);
  // window
  X.fillStyle=night?lg(0,150,0,550,['#0b1440','#2a3d8f']):lg(0,150,0,550,['#9fe0ff','#ffe7b3']);rr(1240,150,460,380,16);X.fill();X.lineWidth=18;X.strokeStyle='#fff';rr(1240,150,460,380,16);X.stroke();X.beginPath();X.moveTo(1470,150);X.lineTo(1470,530);X.moveTo(1240,340);X.lineTo(1700,340);X.stroke();
  if(night){X.fillStyle='#fff6d0';X.beginPath();X.arc(1600,230,40,0,TAU);X.fill();for(let i=0;i<14;i++)glow(1260+R(i)*420,170+R(i+5)*330,6,'#fff',.9)}else{glow(1350,250,140,'rgba(255,240,170,.9)')}
  // poster
  X.fillStyle='#FF6B6B';rr(260,170,240,320,10);X.fill();X.fillStyle='#FFE14A';X.beginPath();X.arc(380,300,70,0,TAU);X.fill();txt('بطل',380,430,52,'#fff',null);
  X.fillStyle=night?lg(0,780,0,H,['#4a3b7a','#2a2050']):lg(0,780,0,H,['#E9B872','#C98B4A']);X.fillRect(0,780,W,H-780);
  ell(960,940,520,90,night?'rgba(120,90,200,.6)':'rgba(255,120,90,.55)');
}
function bed(x,y){X.fillStyle='#7B4A2E';rr(x-20,y-260,40,300,10);X.fill();X.fillStyle=lg(0,y-120,0,y,['#5DA9FF','#2F6FD6']);rr(x,y-120,620,110,20);X.fill();X.fillStyle='#fff';rr(x+20,y-190,200,80,36);X.fill();X.fillStyle='#8B5A3C';rr(x,y-12,620,30,8);X.fill()}
function clock(x,y,shake,ring){X.save();X.translate(x+(ring?sin(shake*60)*6:0),y);X.rotate(ring?sin(shake*45)*.08:0);X.fillStyle='#FF3B3B';for(const s of[-1,1]){X.beginPath();X.arc(s*38,-62,22,0,TAU);X.fill()}X.beginPath();X.arc(0,0,70,0,TAU);X.fill();X.fillStyle='#fff';X.beginPath();X.arc(0,0,56,0,TAU);X.fill();X.strokeStyle='#222';X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(0,0);X.lineTo(0,-40);X.moveTo(0,0);X.lineTo(28,8);X.stroke();X.restore();
  if(ring){X.strokeStyle='#FFE14A';X.lineWidth=7;for(let i=0;i<3;i++){X.beginPath();X.arc(x,y,100+i*30+((shake*200)%30),-1.2,-.4);X.stroke();X.beginPath();X.arc(x,y,100+i*30+((shake*200)%30),PI+.4,PI+1.2);X.stroke()}}}
function sinkScene(lt,touch){X.fillStyle=lg(0,0,0,H,['#BDEBFF','#7CC8F0']);X.fillRect(0,0,W,H);
  for(let i=0;i<14;i++)for(let j=0;j<9;j++){X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=3;X.strokeRect(i*140,j*120,140,120)}
  X.fillStyle='#E8F7FF';rr(560,120,800,420,30);X.fill();X.fillStyle=lg(560,120,1360,540,['#d8f3ff','#9fd8f5','#e6f9ff']);rr(590,150,740,360,20);X.fill();X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=14;X.beginPath();X.moveTo(700,200);X.lineTo(820,320);X.stroke();
  X.fillStyle=lg(0,640,0,800,['#FFFFFF','#CFE3EE']);rr(460,640,1000,160,40);X.fill();ell(960,660,380,40,'#9cc3d6');
  X.fillStyle='#C8D3DC';rr(930,560,60,80,10);X.fill();rr(930,560,190,36,18);X.fill();
  // frozen water ribbon
  X.save();X.globalAlpha=.85;X.fillStyle=lg(1080,600,1120,660,['#E6FBFF','#7FE0FF']);X.beginPath();X.moveTo(1090,596);X.bezierCurveTo(1100,620,1080,640,1095,660);X.lineTo(1118,660);X.bezierCurveTo(1104,640,1124,620,1114,596);X.fill();X.restore();
  for(let i=0;i<9;i++){const y=600+i*14+(touch&&i==4?-10*cl(touch):0);glow(1104+sin(i)*8,y,24,'rgba(200,250,255,.9)',.85);ell(1104+sin(i)*8,y,9,12,'#F2FDFF')}}
function majlis(){X.fillStyle=lg(0,0,0,H,['#FFCF8A','#F59E5B']);X.fillRect(0,0,W,780);
  for(let i=0;i<9;i++){X.strokeStyle='rgba(255,255,255,.25)';X.lineWidth=6;X.beginPath();X.moveTo(i*240,0);X.lineTo(i*240+120,120);X.lineTo(i*240+240,0);X.stroke()}
  X.fillStyle='#fff3d6';rr(140,170,300,380,150);X.fill();X.fillStyle=lg(0,170,0,550,['#7fd6ff','#ffe1a6']);rr(165,195,250,330,125);X.fill();
  X.fillStyle='#B0302E';rr(1300,560,560,220,30);X.fill();X.fillStyle='#D9483F';rr(1320,480,520,130,30);X.fill();for(let i=0;i<3;i++){X.fillStyle='#FFD36B';rr(1360+i*160,500,120,80,20);X.fill()}
  glow(700,260,200,'rgba(255,240,180,.9)');X.fillStyle='#E2B646';X.fillRect(690,0,20,220);ell(700,250,60,40,'#FFE9A6');
  X.fillStyle=lg(0,780,0,H,['#9B2D20','#6B1A12']);X.fillRect(0,780,W,H);X.strokeStyle='#F2C14E';X.lineWidth=8;rr(220,830,1480,220,20);X.stroke();for(let i=0;i<8;i++){X.save();X.translate(330+i*180,940);X.rotate(PI/4);X.strokeStyle='#F2C14E';X.lineWidth=5;X.strokeRect(-30,-30,60,60);X.restore()}}
const GL=[[-70,-30],[-25,-34],[25,-30],[70,-34]];
function street(seed=2){sky('#2F9BFF','#7FD0FF','#FFE8B8');glow(1650,170,220,'rgba(255,245,190,.95)');X.fillStyle='#FFF7CF';X.beginPath();X.arc(1650,170,70,0,TAU);X.fill();for(let i=0;i<5;i++)cloud(i*450-80,120+R(i+seed)*140,.9,'rgba(255,255,255,.92)');
  city(640,0,seed,1);palm(120,720,.9);palm(1820,720,.9);X.fillStyle='#d9cdb8';X.fillRect(0,640,W,90);X.fillStyle='#bcae95';X.fillRect(0,720,W,14);
  X.fillStyle=lg(0,734,0,H,['#4b5563','#2b313b']);X.fillRect(0,734,W,H);X.fillStyle='#FFE14A';for(let i=0;i<10;i++)X.fillRect(i*220-60,900,130,16)}
function bus(x,y,s,door,eyes){X.save();X.translate(x,y);X.scale(s,s);shadow(0,0,380,.4);X.fillStyle=lg(0,-330,0,0,['#FFD84D','#F5B400']);rr(-400,-330,800,300,40);X.fill();X.fillStyle='#222';rr(-400,-70,800,30,10);X.fill();
  for(let i=0;i<5;i++){X.fillStyle=lg(0,-300,0,-180,['#bfe8ff','#5fb2e6']);rr(-370+i*140,-300,120,110,12);X.fill()}
  X.fillStyle=door?'#333':lg(0,-300,0,-60,['#bfe8ff','#5fb2e6']);rr(330,-300,60,250,8);X.fill();txt('مدرسة',-40,-140,54,'#222',null);
  for(const wx of[-260,250]){X.fillStyle='#1b1b1b';X.beginPath();X.arc(wx,-20,62,0,TAU);X.fill();X.fillStyle='#9aa3ad';X.beginPath();X.arc(wx,-20,26,0,TAU);X.fill()}
  // driver
  X.save();X.translate(310,-220);X.scale(.42,.42);headBall(70,'#A0663A');face(70,eyes||'sleepy',.8);X.restore();X.restore()}
function busInside(){X.fillStyle=lg(0,0,0,H,['#FFE7A0','#F5C34B']);X.fillRect(0,0,W,H);for(let i=0;i<4;i++){X.fillStyle=lg(0,120,0,460,['#9fe0ff','#e6fbff']);rr(80+i*470,120,400,320,24);X.fill();X.fillStyle='rgba(255,255,255,.5)';X.fillRect(120+i*470,180,60,200)}
  X.fillStyle='#C2410C';X.fillRect(0,880,W,200);}
function seat(x){X.fillStyle='#1E40AF';rr(x-120,560,240,320,30);X.fill();X.fillStyle='#2563EB';rr(x-120,760,260,90,20);X.fill()}
S.cta=(lt,d,sh)=>{X.fillStyle=rg(960,540,50,1200,['#FF6B3D','#C81E5B','#3B0D4F']);X.fillRect(0,0,W,H);for(let i=0;i<24;i++){X.save();X.translate(960,560);X.rotate(i*TAU/24+lt*.08);X.fillStyle='rgba(255,255,255,.07)';X.beginPath();X.moveTo(0,0);X.lineTo(1400,-90);X.lineTo(1400,90);X.fill();X.restore()}
  hero({x:600,y:1000,s:1.3,pose:POSE.point,ex:'happy',look:1});
  const k=eob(cl((lt-.6)/.4)),press=lt>2.4&&lt<2.8;X.save();X.translate(1250,600);X.scale(k*(press?.92:1),k*(press?.92:1));X.fillStyle=lt>2.6?'#555':'#FF0033';rr(-260,-80,520,160,80);X.fill();txt(lt>2.6?'مشترك ✓':'اشترك',0,4,84,'#fff',null);X.restore();
  if(lt>2.2&&lt<3.4){X.save();X.translate(lerp(1500,1290,cl((lt-2.2)/.25)),lerp(860,650,cl((lt-2.2)/.25)));X.fillStyle='#fff';X.strokeStyle='#111';X.lineWidth=5;X.beginPath();X.moveTo(0,0);X.lineTo(30,90);X.lineTo(48,62);X.lineTo(80,95);X.lineTo(95,80);X.lineTo(62,48);X.lineTo(90,30);X.closePath();X.fill();X.stroke();X.restore()}
  kw('الجاي أقوى بكثير!',lt,3.3,'#FFE14A',160,96);};
function classroom(){X.fillStyle=lg(0,0,0,H,['#BEE3F8','#90CDF4']);X.fillRect(0,0,W,H);X.fillStyle='#14532D';rr(360,200,1200,400,20);X.fill();X.strokeStyle='#8B5A2B';X.lineWidth=22;rr(360,200,1200,400,20);X.stroke();
  X.save();X.direction='ltr';X.font='64px AB';X.fillStyle='rgba(255,255,255,.85)';X.textAlign='left';X.fillText('12 × 7 = ?',460,320);X.fillText('48 ÷ 6 = ?',460,420);X.fillText('9 + 15 × 2 = ?',460,520);X.restore();
  X.fillStyle=lg(0,780,0,H,['#D69E5B','#A86E36']);X.fillRect(0,780,W,H)}
function desk(x,y,w=300){X.fillStyle='#C2783C';rr(x-w/2,y-20,w,40,8);X.fill();X.fillStyle='#8B4F22';X.fillRect(x-w/2+20,y+20,20,120);X.fillRect(x+w/2-40,y+20,20,120)}
function paper(x,y,r=0,glowA=0,txt9){X.save();X.translate(x,y);X.rotate(r);if(glowA)glow(0,0,160,'rgba(255,240,120,.9)',glowA);X.fillStyle='#fff';X.fillRect(-60,-80,120,160);X.fillStyle='#9ab';for(let i=0;i<6;i++)X.fillRect(-45,-60+i*22,90,6);if(txt9){X.save();X.rotate(-.2);txt('٩/١٠',0,10,64,'#E11D48',null);X.restore()}X.restore()}
function plaza(){sky('#36A3FF','#9AD9FF','#FFE2B6');for(let i=0;i<5;i++)cloud(i*420-60,110+R(i+9)*120,.9,'rgba(255,255,255,.9)');city(620,0,21,.9);palm(180,700,.85);palm(1760,700,.85);
  X.fillStyle=lg(0,620,0,H,['#F3D7A7','#D7AE76']);X.fillRect(0,620,W,H);for(let i=0;i<16;i++)for(let j=0;j<4;j++){X.strokeStyle='rgba(150,100,50,.25)';X.lineWidth=3;X.strokeRect(i*130-((j%2)*65),660+j*110,130,110)}}
function fountain(x,y,f,t){ell(x,y,240,46,'#9CC8DF');ell(x,y-8,210,34,'#5FB4E0');X.fillStyle='#E3E8EE';X.fillRect(x-24,y-190,48,180);ell(x,y-190,90,20,'#E3E8EE');
  for(let k=-4;k<=4;k++){X.strokeStyle=f?'rgba(220,250,255,.95)':'rgba(200,240,255,.8)';X.lineWidth=f?12:9;X.beginPath();X.moveTo(x,y-200);X.quadraticCurveTo(x+k*40,y-420+abs(k)*20+(f?0:sin(t*8+k)*6),x+k*55,y-30);X.stroke()}
  if(f)for(let i=0;i<30;i++)glow(x+(R(i)-.5)*460,y-380+R(i+3)*340,12,'rgba(200,250,255,.95)',.8)}
function pigeons(t,f){for(let i=0;i<9;i++){const x=200+i*190+(f?0:t*60),y=200+R(i)*180+(f?0:sin(t*3+i)*20);X.save();X.translate(x%W,y);X.fillStyle='#8a93a6';ell(0,0,30,16,'#8a93a6');X.strokeStyle='#5f677a';X.lineWidth=8;const w=f?.6:sin(t*20+i);X.beginPath();X.moveTo(-6,0);X.lineTo(-40,-30*w);X.moveTo(6,0);X.lineTo(40,-30*w);X.stroke();X.restore()}}
function car(x,y,s,blur){X.save();X.translate(x,y);X.scale(s,s);shadow(0,0,300,.45);X.fillStyle=lg(0,-220,0,0,['#4FA8FF','#1B5FD1']);X.beginPath();X.moveTo(-300,-40);X.lineTo(-290,-120);X.quadraticCurveTo(-200,-140,-150,-150);X.lineTo(-90,-230);X.lineTo(120,-230);X.lineTo(200,-150);X.quadraticCurveTo(290,-140,300,-100);X.lineTo(300,-40);X.closePath();X.fill();
  X.fillStyle='#bfe8ff';X.beginPath();X.moveTo(-70,-210);X.lineTo(10,-210);X.lineTo(10,-150);X.lineTo(-120,-150);X.fill();X.beginPath();X.moveTo(30,-210);X.lineTo(110,-210);X.lineTo(170,-150);X.lineTo(30,-150);X.fill();
  X.fillStyle='#FFF4B0';ell(-290,-90,14,22,'#FFF4B0');glow(-300,-90,120,'rgba(255,250,200,.7)');for(const wx of[-190,190]){X.fillStyle='#151515';X.beginPath();X.arc(wx,-30,58,0,TAU);X.fill();X.fillStyle='#b0b8c0';X.beginPath();X.arc(wx,-30,24,0,TAU);X.fill()}
  if(blur){X.strokeStyle='rgba(255,255,255,.6)';X.lineWidth=8;for(let i=0;i<5;i++){X.beginPath();X.moveTo(320,-200+i*40);X.lineTo(520+i*30,-200+i*40);X.stroke()}}X.restore()}
function crossStreet(){street(13);X.fillStyle='#fff';for(let i=0;i<6;i++)X.fillRect(760+i*70,760,40,300);}
function stormCity(st,f,flash){sky('#0B1030','#1E2A6B','#3B2A7A');if(flash)X.fillStyle=`rgba(200,220,255,${flash})`,X.fillRect(0,0,W,H);
  for(let i=0;i<6;i++)cloud(i*380-120,90+R(i+2)*80,1.6,'rgba(60,70,130,.9)');city(900,1,17,1);tower(1250,900,1.0,1);X.fillStyle='#0d1028';X.fillRect(0,900,W,H)}
function roof(){X.fillStyle=lg(0,880,0,H,['#4a4f6e','#24273d']);X.fillRect(0,880,W,H);X.fillStyle='#6b7194';X.fillRect(0,870,W,20)}
function nightRoom(){bedroom(1);bed(560,900)}
function choco(x,y,r=0){X.save();X.translate(x,y);X.rotate(r);X.fillStyle='#5a2d12';rr(-50,-30,100,60,8);X.fill();X.fillStyle='#7a4020';for(let i=0;i<3;i++)rr(-44+i*30,-24,26,22,4),X.fill();X.fillStyle='#E11D48';rr(-50,0,100,32,6);X.fill();X.restore()}