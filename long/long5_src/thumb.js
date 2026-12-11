function drawThumb(){X.setTransform(1,0,0,1,0,0);X.fillStyle='#fff';X.fillRect(0,0,W,H);
  X.fillStyle=rg(700,600,900,[[0,'#fff8d6'],[1,'#ffffff']]);X.fillRect(0,0,W,H);
  const w1=TW('مخك ',200),w2=TW('يخدعك!',200);const x0=760+(w1+w2)/2;
  T('مخك',x0,165,200,L,0,L,'right');T('يخدعك!',x0-w1,165,200,'#e11d48',0,L,'right');
  const ids=['dejavu','phantom','door','earworm','faces','clock','spotlight','party'];
  ids.forEach((id,i)=>{const x=1075-(i%4)*285,y=i<4?470:790;S();X.globalAlpha=1;circ(x,y+8,128,'rgba(0,0,0,.12)',0);RS();iconC(id,x,y,125,1.3);
    box(x-118,y+108,236,58,29,'#fff',5);TF(ICONLAB[id],x,y+138,38,220,L)});
  sarood(1665,1080,1.15,{m:'laugh',open:1,blink:0,lx:-8,ly:0,brow:8,back:[172,178,1,0],front:[-75,-95,-1,0],tilt:0,bob:0,htilt:-4});
}
