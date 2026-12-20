function flashes(t){S();X.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const k=Math.pow(max(0,sin(t*(2+R(i)*3)+i*7)),40);if(k<.05)continue;const x=R(i+100)*W,y=H*(.3+R(i+200)*.35);X.globalAlpha=k;glowC(x,y,26,'rgba(255,255,255,.95)')}RS()}
function glowC(x,y,r,c){X.fillStyle=rg(x,y,r,[[0,c],[1,'rgba(0,0,0,0)']]);X.fillRect(x-r,y-r,2*r,2*r)}
function fireworks(t){S();X.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const per=2.2+R(i)*1.2;const ph=((t+R(i+4)*per)%per)/per;const cx=W*(.15+R(i+9)*.7),cy=H*(.12+R(i+13)*.25);const col=['rgba(80,255,140,.9)','rgba(255,220,120,.9)','rgba(255,255,255,.9)'][i%3];if(ph>.75)continue;const rr2=eo(ph/.75)*170;X.globalAlpha=1-ph/.75;for(let k=0;k<26;k++){const a=k/26*TAU;glowC(cx+cos(a)*rr2,cy+sin(a)*rr2+ph*40,7,col)}}RS()}
function motes(t){S();X.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const x=(R(i)*W+t*(10+R(i+1)*25))%W,y=(R(i+2)*H-t*(6+R(i+4)*12)+H*5)%H;X.globalAlpha=.25+.25*sin(t+i);glowC(x,y,4+R(i+5)*5,'rgba(255,230,180,.9)')}RS()}
const KSA={shirt:'#f5f5f2',trim:'#127a3e',shorts:'#127a3e',num:'#127a3e'},ARG={shirt:'stripe',trim:'#74b9e8',shorts:'#1b1f2a',num:'#1b1f2a'},GKK={shirt:'#ff8a1f',trim:'#222',shorts:'#222',num:'#222'},GKA={shirt:'#9be15d',trim:'#222',shorts:'#222',num:'#222'},REF={shirt:'#e5243b',trim:'#111',shorts:'#111',num:'#111'};
let CAMP={cx:52,cy:34,z:1};
function proj(x,y,z=0){const d=(30+(68-y)*0.9)/CAMP.z;const k=1000/d;const dc=(30+(68-CAMP.cy)*0.9)/CAMP.z;const kc=1000/dc;return [W/2+(x-CAMP.cx)*k,H*.56+(18*k-18*kc)-z*k,k]}
function pitch(t){// sky/stands
 const g=X.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1a2e');g.addColorStop(.5,'#13283f');g.addColorStop(1,'#0b1a2e');X.fillStyle=g;X.fillRect(0,0,W,H);
 const [,fy]=proj(CAMP.cx,-3);const [,ny]=proj(CAMP.cx,71);
 // stands: blurred real stadium photo, panning with the camera, crowd shimmer
 const sx=-((CAMP.cx-52)*6)%200-200;X.drawImage(STB,sx,fy-560,W+420,560);
 S();X.globalCompositeOperation='lighter';for(let i=0;i<60;i++){const k=Math.pow(max(0,sin(t*(2+R(i)*3)+i*7)),30);if(k<.05)continue;X.globalAlpha=k*.8;glowC(R(i+3)*W,fy-40-R(i+9)*300,14,'rgba(255,255,255,.9)')}RS();
 X.fillStyle='#0d2238';X.fillRect(0,fy-12,W,14);
 // ad boards
 S();X.fillStyle='#103a5c';X.fillRect(0,fy-30,W,22);RS();
 // apron
 {const a=proj(-8,-4),b=proj(113,-4),c=proj(113,90),d=proj(-8,90);X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.lineTo(c[0],c[1]);X.lineTo(d[0],d[1]);X.closePath();X.fillStyle='#2b8336';X.fill();X.fillStyle='#2b8336';X.fillRect(0,max(a[1],0),W,H)}
 // grass with stripes
 for(let s=0;s<21;s++){const x0=s*5,x1=x0+5;const a=proj(x0,0),b=proj(x1,0),c=proj(x1,68),d=proj(x0,68);X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.lineTo(c[0],c[1]);X.lineTo(d[0],d[1]);X.closePath();X.fillStyle=s%2?'#2f8f3a':'#34a043';X.fill()}
 // outside pitch margins
 // lines
 X.strokeStyle='rgba(255,255,255,.85)';X.lineCap='round';
 const L2=(pts)=>{X.beginPath();pts.forEach((p,i)=>{const q=proj(p[0],p[1]);X.lineWidth=max(1.5,q[2]*.12);i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])});X.stroke()};
 L2([[0,0],[105,0],[105,68],[0,68],[0,0]]);L2([[52.5,0],[52.5,68]]);
 const circle=[];for(let i=0;i<=40;i++){const a=i/40*TAU;circle.push([52.5+cos(a)*9.15,34+sin(a)*9.15])}L2(circle);
 for(const side of[0,1]){const x0=side?105:0,sg=side?-1:1;L2([[x0,13.85],[x0+sg*16.5,13.85],[x0+sg*16.5,54.15],[x0,54.15]]);L2([[x0,24.85],[x0+sg*5.5,24.85],[x0+sg*5.5,43.15],[x0,43.15]]);const sp=proj(x0+sg*11,34);circ(sp[0],sp[1],max(2,sp[2]*.15),'#fff',0)}
 // goals
 for(const side of[0,1])goal(side?105:0,side?1:-1);
 // floodlight haze
 S();X.globalCompositeOperation='lighter';X.globalAlpha=.25;glowC(W*.2,fy-200,500,'rgba(255,255,255,.6)');glowC(W*.8,fy-200,500,'rgba(255,255,255,.6)');RS();
}
function goal(x,dir){const p=[[x,30.34,0],[x,30.34,2.44],[x,37.66,2.44],[x,37.66,0]].map(q=>proj(q[0],q[1],q[2]));const b=[[x+dir*2,30.34,0],[x+dir*2,30.34,1.6],[x+dir*2,37.66,1.6],[x+dir*2,37.66,0]].map(q=>proj(q[0],q[1],q[2]));
 S();X.strokeStyle='rgba(255,255,255,.35)';X.lineWidth=1;for(let i=0;i<=10;i++){const u=i/10;X.beginPath();X.moveTo(lerp(p[1][0],p[2][0],u),lerp(p[1][1],p[2][1],u));X.lineTo(lerp(b[1][0],b[2][0],u),lerp(b[1][1],b[2][1],u));X.lineTo(lerp(b[0][0],b[3][0],u),lerp(b[0][1],b[3][1],u));X.stroke()}
 X.strokeStyle='#fff';X.lineWidth=max(3,p[0][0]?proj(x,34)[2]*.12:3);X.beginPath();X.moveTo(p[0][0],p[0][1]);X.lineTo(p[1][0],p[1][1]);X.lineTo(p[2][0],p[2][1]);X.lineTo(p[3][0],p[3][1]);X.stroke();RS()}
function player(x,y,kit,num,t,run=1,face=1,pose=''){const [sx,sy,k]=proj(x,y);const s=k*1.6/40;if(sx<-100||sx>W+100)return;S();X.translate(sx,sy);X.scale(s,s);
 // shadow
 X.fillStyle='rgba(0,0,0,.28)';X.beginPath();X.ellipse(0,0,26,8,0,0,TAU);X.fill();
 const ph=t*11*run+x;const lg=sin(ph)*22*run;let lift=0;if(pose==='jump')lift=40;if(pose==='kneel')lift=-30;
 X.translate(0,-lift);
 // legs
 X.strokeStyle='#e8c39e';X.lineWidth=9;X.lineCap='round';if(pose!=='kneel'){X.beginPath();X.moveTo(-6,-46);X.lineTo(-6-lg*.5,0);X.moveTo(6,-46);X.lineTo(6+lg*.5,0);X.stroke();X.fillStyle='#111';circ(-6-lg*.5,0,6,'#111',0);circ(6+lg*.5,0,6,'#111',0)}
 // shorts
 box(-15,-58,30,18,5,kit.shorts,0);
 // shirt
 rr(-17,-100,34,46,9);if(kit.shirt==='stripe'){S();X.clip();X.fillStyle='#fff';X.fillRect(-17,-100,34,46);X.fillStyle='#74b9e8';for(let i=-2;i<3;i++)X.fillRect(i*12-3,-100,7,46);RS()}else{X.fillStyle=kit.shirt;X.fill()}
 // arms
 X.strokeStyle=kit.shirt==='stripe'?'#74b9e8':kit.shirt;X.lineWidth=9;const ag=pose==='arms'?-70:pose==='jump'?-60:sin(ph+PI)*18*run;X.beginPath();X.moveTo(-15,-92);X.lineTo(-24,-66+ag*.4);X.moveTo(15,-92);X.lineTo(24,-66-(pose==='arms'||pose==='jump'?-ag*.4:ag*.4));X.stroke();
 // number (back view)
 if(num!=null){X.font='bold 22px AX';X.textAlign='center';X.textBaseline='middle';X.fillStyle=kit.num;X.fillText(String(num),0,-78)}
 // head (no face, generic) + hair
 circ(0,-112,11,'#d9a77c',0);X.fillStyle='#2a1c12';X.beginPath();X.arc(0,-114,11.5,PI,TAU);X.fill();
 RS()}
function ball(x,y,z,t){const [sx,sy,k]=proj(x,y,0);const [bx,by]=proj(x,y,z);const r=max(5,k*.38);X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(sx,sy,r,r*.4,0,0,TAU);X.fill();S();X.translate(bx,by-r);X.rotate(t*8);circ(0,0,r,'#fff',max(1,r*.12),'#222');X.fillStyle='#222';for(let i=0;i<5;i++){const a=i/5*TAU;circ(cos(a)*r*.55,sin(a)*r*.55,r*.18,'#222',0)}RS()}
function trail(pts){if(pts.length<2)return;S();X.strokeStyle='rgba(255,230,120,.75)';X.lineWidth=5;X.setLineDash([12,10]);X.beginPath();pts.forEach((p,i)=>{const q=proj(p[0],p[1],p[2]||0);i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])});X.stroke();RS()}
function bez(a,b,c,u){return [ (1-u)*(1-u)*a[0]+2*(1-u)*u*b[0]+u*u*c[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*b[1]+u*u*c[1],(1-u)*(1-u)*(a[2]||0)+2*(1-u)*u*(b[2]||0)+u*u*(c[2]||0)]}
function mv(a,b,u){return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)]}
// formations (Saudi defends the LEFT goal x=0 in first half view; we keep ARG attacking left the whole video for clarity)
function ksaBase(line=30){return [[1,4,34,GKK],[12,line,14],[5,line-1,27],[4,line-1,41],[13,line,54],[7,line+14,22],[23,line+12,34],[8,line+14,46],[10,line+26,16],[11,line+28,34],[9,line+26,52]]}
function argBase(){return [[23,100,34,GKA],[26,80,10],[13,82,26],[19,82,42],[3,80,58],[7,62,22],[5,64,36],[11,60,48],[10,44,30],[22,42,44],[21,45,14]]}
function drawTeams(t,ks,ag,extra=[]){const all=[];ks.forEach(p=>all.push([p[1],p[2],p[3]||KSA,p[0],p[4]??1,p[5]||'']));ag.forEach(p=>all.push([p[1],p[2],p[3]||ARG,p[0],p[4]??1,p[5]||'']));extra.forEach(e=>all.push(e));all.sort((a,b)=>a[1]-b[1]);for(const p of all)player(p[0],p[1],p[2],p[3],t,p[4],1,p[5])}
function jig(arr,t,amp=1.2){return arr.map((p,i)=>{const q=p.slice();q[1]+=sin(t*1.3+i)*amp;q[2]+=cos(t*1.1+i*2)*amp;return q})}
function offLine(x,col='#ffe14a',a=1){const p0=proj(x,0),p1=proj(x,68);S();X.globalAlpha=a;X.strokeStyle=col;X.lineWidth=6;X.shadowColor=col;X.shadowBlur=18;X.beginPath();X.moveTo(p0[0],p0[1]);X.lineTo(p1[0],p1[1]);X.stroke();RS()}
function ring(x,y,col,t){const [sx,sy,k]=proj(x,y);S();X.strokeStyle=col;X.lineWidth=5;X.globalAlpha=.6+.4*sin(t*8);X.beginPath();X.ellipse(sx,sy,k*1.3,k*.45,0,0,TAU);X.stroke();RS()}
function netFlash(tb,t0){const k=cl(1-(tb-t0)/.25);if(tb>t0&&k>0){S();X.fillStyle=`rgba(255,255,255,${k*.6})`;X.fillRect(0,0,W,H);RS()}}
function setCam(cx,cy,z){CAMP={cx,cy,z:z*1.4}}
function tvGlow(t){const k=.12+.1*sin(t*9)+.06*sin(t*23);S();X.globalCompositeOperation='lighter';X.globalAlpha=k;glowC(W*.5,H*.4,900,'rgba(120,200,255,.8)');RS()}
function shine(t){const p=((t*.35)%1.6)-.3;S();X.globalCompositeOperation='lighter';const x=p*W;const g=X.createLinearGradient(x-200,0,x+200,0);g.addColorStop(0,'rgba(255,240,200,0)');g.addColorStop(.5,'rgba(255,240,200,.28)');g.addColorStop(1,'rgba(255,240,200,0)');X.fillStyle=g;X.save();X.transform(1,0,-.4,1,0,0);X.fillRect(x-200,0,400+H,H);X.restore();RS()}
