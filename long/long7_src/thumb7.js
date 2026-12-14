function tile(x,y,w,h,bg,lab,draw){S();X.shadowColor='rgba(0,0,0,.35)';X.shadowBlur=24;X.shadowOffsetY=10;box(x,y,w,h,26,bg,0);RS();
  S();X.beginPath();rr(x,y,w,h,26);X.clip();X.fillStyle=rg(x+w/2,y+h*.45,w*.7,[[0,'rgba(255,255,255,.55)'],[1,'rgba(255,255,255,0)']]);X.fillRect(x,y,w,h);S();X.translate(x+w/2,y+h*.46);draw();RS();RS();
  box(x,y,w,h,26,null,8);box(x+18,y+h-78,w-36,62,31,'#fff',6);TF(lab,x+w/2,y+h-38,44,w-70,L)}
function drawThumb(){X.setTransform(1,0,0,1,0,0);X.direction='rtl';X.fillStyle='#111827';X.fillRect(0,0,W,H);
  X.fillStyle=lg(0,0,0,H,[[0,'#1f2937'],[1,'#0b1220']]);X.fillRect(0,0,W,H);
  const W4=440,H4=430,gx=30,gy=40;
  const T8=[
   ['#fde047','الريق',()=>{lemon(0,0,1.25)}],
   ['#fb923c','اللقمة',()=>{burger(0,10,1.25)}],
   ['#f87171','الحازوقة',()=>{soda(0,0,1.15);T('هِك!',120,-110,60,'#fff',10,L)}],
   ['#86efac','البكتيريا',()=>{veg(-70,-90,1.0)}],
   ['#93c5fd','البلع',()=>{mouthBig(0,0,.62,.6,1,{food:()=>burger(0,40,.55)})}],
   ['#fca5a5','الكبسة',()=>{kabsa(0,30,.95,0)}],
   ['#c4b5fd','الريحة',()=>{fries(0,70,1.35)}],
   ['#fdba74','النعسة',()=>{S();X.scale(1.7,1.7);circ(0,0,70,'#fff',7);face(0,0,'sleepy');RS();zzz(70,-40,1.2,1.2,'#1e3a8a')}],
  ];
  T8.forEach((d,i)=>{const c=i%4,r=Math.floor(i/4);tile(gx+c*(W4+30),gy+r*(H4+40)+(r?60:0),W4,H4,d[0],d[1],d[2])});
  // center banner
  S();X.translate(W/2,H/2+30);X.rotate(-.03);X.shadowColor='rgba(0,0,0,.5)';X.shadowBlur=30;box(-560,-70,1120,140,70,'#e11d48',0);RS();
  S();X.translate(W/2,H/2+30);X.rotate(-.03);box(-560,-70,1120,140,70,null,8,'#fff');T('وش يصير لما تاكل؟',0,10,92,'#fff');RS();
}
