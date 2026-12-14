let BGI=null;
async function loadBG(){BGI=new Image();BGI.src='canva_bg.jpg';await BGI.decode()}
function drawThumb(){X.setTransform(1,0,0,1,0,0);X.direction='rtl';
  X.fillStyle='#fff';X.fillRect(0,0,W,H);
  X.drawImage(BGI,-20,130,1599*1.17,903*1.17);
  // title banner
  const t1='وش يصير ',t2='في بطنك؟!';const fs=118;const w1=TW(t1,fs),w2=TW(t2,fs);const tw=w1+w2+90;const cx=1330,cy=110;
  S();X.translate(cx,cy);X.rotate(-.025);X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=26;X.shadowOffsetY=10;box(-tw/2,-88,tw,176,40,'#ffd400',0);X.shadowBlur=0;X.shadowOffsetY=0;box(-tw/2,-88,tw,176,40,null,10,'#111');
  T(t1,tw/2-45,10,fs,'#111',0,L,'right');T(t2,tw/2-45-w1,10,fs,'#e11d48',0,L,'right');RS();
  // corner ribbon
  S();X.translate(W,H);X.rotate(-PI/4);X.shadowColor='rgba(0,0,0,.45)';X.shadowBlur=20;X.fillStyle='#e11d48';X.fillRect(-520,-340,1040,140);X.shadowBlur=0;X.strokeStyle='#ffd400';X.lineWidth=8;X.strokeRect(-520,-334,1040,128);T('١٥ سر!',0,-255,84,'#fff');RS();
}
