const LAB={jerk:'الطيحة',grow:'تكبر',dream:'الأحلام',drool:'الريالة',snore:'الشخير',crust:'العماص',clock:'المنبه',talk:'تتكلم'};
function drawThumb(){X.setTransform(1,0,0,1,0,0);X.fillStyle='#fff';X.fillRect(0,0,W,H);
  X.fillStyle=rg(700,600,900,[[0,'#eef0ff'],[1,'#ffffff']]);X.fillRect(0,0,W,H);
  const a='وش يصير لجسمك ',b='وأنت نايم؟';let fs=120;while(TW(a,fs)+TW(b,fs)>1380)fs-=4;const w1=TW(a,fs),w2=TW(b,fs);const x0=740+(w1+w2)/2;
  T(a,x0,150,fs,L,0,L,'right');T(b,x0-w1,150,fs,'#e11d48',0,L,'right');
  const ids=['jerk','grow','dream','drool','snore','crust','clock','talk'];
  ids.forEach((id,i)=>{const x=1075-(i%4)*285,y=i<4?460:790;S();circ(x,y+8,128,'rgba(0,0,0,.12)',0);RS();iconC(id,x,y,125,1.3);
    box(x-110,y+108,220,58,29,'#fff',5);TF(LAB[id],x,y+138,40,200,L)});
  sarood(1665,1080,1.15,{m:'o',open:1,blink:0,lx:-8,ly:0,brow:12,back:[172,178,1,0],front:[-75,-95,-1,0],tilt:0,bob:0,htilt:-4});
}
