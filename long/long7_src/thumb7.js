function stomachHQ(x,y,s,t){S();X.translate(x,y);X.scale(s,s);
  const shp=()=>{X.beginPath();X.moveTo(-50,-210);X.lineTo(-50,-130);X.bezierCurveTo(-200,-150,-230,40,-130,130);X.bezierCurveTo(-30,210,150,170,200,70);X.lineTo(230,40);X.lineTo(200,0);X.bezierCurveTo(140,70,40,70,20,0);X.bezierCurveTo(10,-60,40,-100,40,-130);X.lineTo(40,-210);X.closePath()};
  X.shadowColor='rgba(0,0,0,.35)';X.shadowBlur=30;X.shadowOffsetY=12;shp();X.fillStyle=lg(-200,-200,200,200,[[0,'#ff9fb2'],[1,'#e11d48']]);X.fill();X.shadowBlur=0;X.shadowOffsetY=0;
  S();shp();X.clip();X.fillStyle=lg(0,0,0,200,[[0,'#bef264'],[1,'#4d7c0f']]);X.fillRect(-260,10,520,260);
  pth('M-260 10 Q-180 -10 -100 10 T60 10 T260 10 L260 30 L-260 30Z','#d9f99d',0);
  for(let i=0;i<14;i++)circ(-170+R(i)*330,40+R(i+3)*120,6+R(i+7)*12,'rgba(255,255,255,.55)',0);
  S();X.globalAlpha=.25;ell(-90,-60,60,90,'#fff',0);RS();RS();
  shp();stk(9,'#1c1c1e');RS()}
function bodyCut(x,y,s){S();X.translate(x,y);X.scale(s,s);
  X.shadowColor='rgba(0,0,0,.3)';X.shadowBlur=30;
  circ(0,-470,130,'#f2c9a0',0);X.shadowBlur=0;circ(0,-470,130,null,9);
  pth('M-130 -520 Q-140 -640 0 -630 Q140 -640 130 -520 Q100 -580 0 -575 Q-100 -580 -130 -520Z','#2a211b',6);
  circ(-45,-490,24,'#fff',6);circ(45,-490,24,'#fff',6);circ(-45,-488,11,L,0);circ(45,-488,11,L,0);
  ell(0,-410,48,40,'#7f1d1d',7);
  pth('M-60 -340 L60 -340 L70 -300 L-70 -300Z','#f2c9a0',7);
  X.shadowColor='rgba(0,0,0,.3)';X.shadowBlur=30;pth('M-60 -330 Q-200 -320 -260 -240 Q-290 -150 -240 -40 Q-200 60 -210 160 Q-200 280 0 300 Q200 280 210 160 Q200 60 240 -40 Q290 -150 260 -240 Q200 -320 60 -330Z','#ffe4d0',0);X.shadowBlur=0;pth('M-60 -330 Q-200 -320 -260 -240 Q-290 -150 -240 -40 Q-200 60 -210 160 Q-200 280 0 300 Q200 280 210 160 Q200 60 240 -40 Q290 -150 260 -240 Q200 -320 60 -330Z',null,9);
  ln([[0,-370],[0,-200],[20,-170]],30,'#f472b6');ln([[0,-370],[0,-200],[20,-170]],7,L);
  X.beginPath();for(let i=0;i<=200;i++){const a=i/200*TAU*4.5;X.lineTo(sin(a)*130*(1-i/400),90+i*.75+cos(a)*26)}stk(30,'#fda4af');X.beginPath();for(let i=0;i<=200;i++){const a=i/200*TAU*4.5;X.lineTo(sin(a)*130*(1-i/400),90+i*.75+cos(a)*26)}stk(6,'rgba(190,18,60,.6)');
  RS();stomachHQ(x+40*s,y-60*s,.85*s,1)}
function drawThumb(){X.setTransform(1,0,0,1,0,0);X.direction='rtl';
  X.fillStyle=rg(800,600,1100,[[0,'#fff3c4'],[.6,'#ffc65c'],[1,'#ff8a00']]);X.fillRect(0,0,W,H);
  S();X.globalAlpha=.18;X.translate(800,560);for(let i=0;i<18;i++){X.rotate(TAU/18);pth('M0 0 L1400 -120 L1400 120Z','#fff',0)}RS();
  bodyCut(700,760,.9);
  S();X.translate(440,330);X.rotate(-.25);burger(0,0,.95);RS();
  for(let i=0;i<5;i++)pth(`M${700-i*0} ${300+i*0}`,null,1);
  // title
  const a='رحلة ',b='اللقمة!';let fs=170;const w1=TW(a,fs),w2=TW(b,fs);const x0=1880;
  X.lineJoin='round';
  T(a,x0,190,fs,'#fff',22,L,'right');T(a,x0,190,fs,L,0,L,'right');
  T(b,x0-w1,190,fs,'#fff',22,L,'right');T(b,x0-w1,190,fs,'#e11d48',0,L,'right');
  sarood(1620,1240,1.05,{m:'o',open:1,blink:0,lx:-10,ly:0,brow:12,back:[172,178,1,0],front:[-80,-95,-1,0],tilt:0,bob:0,htilt:-4});
}
