function drawThumb(){X.setTransform(1,0,0,1,0,0);X.direction='rtl';X.fillStyle='#fff';X.fillRect(0,0,W,H);
  X.fillStyle=rg(700,560,900,[[0,'#fff7ed'],[1,'#ffffff']]);X.fillRect(0,0,W,H);
  const a='وش يصير ',b='للقمة؟';let fs=150;const w1=TW(a,fs),w2=TW(b,fs);const x0=720+(w1+w2)/2;
  T(a,x0,170,fs,L,0,L,'right');T(b,x0-w1,170,fs,'#e11d48',0,L,'right');
  S();X.translate(330,620);X.scale(2.1,2.1);burger(0,0,1.25);RS();
  pth('M560 600 L760 600 L760 540 L880 640 L760 740 L760 680 L560 680Z','#ef4444',8);
  S();X.translate(1130,640);X.scale(1.45,1.45);stomach(0,0,1,{fill:.55,acid:true,t:1.3,face:'shock'});RS();
  sarood(1700,1100,1.1,{m:'o',open:1,blink:0,lx:-8,ly:0,brow:12,back:[172,178,1,0],front:[-75,-95,-1,0],tilt:0,bob:0,htilt:-4});
}
