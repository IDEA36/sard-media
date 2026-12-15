// long8 «ماذا لو صحيت وأنت بحجم نملة؟!» — image-based story engine
let TL,SEGS,FPS;const BG='#f6f7fb',ACC='#16a34a';
const IM={};['cat','room','drop','desk'].forEach(k=>{IM[k]=document.getElementById('i_'+k)});
const IW=1599,IH=903;
// shot: [img,[cx,cy,z],[cx,cy,z],mode,ix,iy,cs,fx,ix2,iy2]
const SH={
 intro:[['cat',[.66,.16,1.9],[.66,.15,2.3],'off',0,0,0,'dark'],['cat',[.6,.3,1.3],[.6,.3,1.45],'off'],['cat',[.5,.5,1],[.5,.5,1.1],'tiny',.42,.67,.1],['cat',[.42,.62,1.8],[.42,.62,2.2],'tiny',.42,.67,.1,'shake'],['room',[.5,.5,1],[.5,.52,1.15],'tiny',.55,.84,.09],['cat',[.66,.15,2.2],[.66,.15,2.6],'off',0,0,0,'dark']],
 room:[['room',[.3,.7,1.6],[.3,.7,1.4],'tiny',.25,.84,.1],['room',[.12,.42,1.6],[.12,.34,1.8],'tiny',.17,.63,.08],['room',[.38,.58,1.5],[.42,.58,1.6],'tiny',.56,.74,.1],['room',[.5,.75,1.7],[.5,.75,2],'tiny',.5,.84,.1,'shout'],['room',[.5,.6,1.1],[.5,.6,1],'tiny',.5,.84,.07],['room',[.75,.3,1.2],[.7,.3,1.3],'side'],['room',[.5,.55,1],[.5,.55,1.08],'tiny',.48,.86,.06]],
 carpet:[['room',[.5,.85,1.8],[.6,.85,1.9],'run',.5,.9,.12],['cat',[.4,.75,1.4],[.35,.7,1.6],'tiny',.38,.67,.09],['cat',[.25,.8,2],[.3,.8,2.2],'tiny',.27,.72,.07],['room',[.5,.5,1],[.5,.5,1.1],'side'],['cat',[.2,.7,1.5],[.55,.7,1.5],'run',.25,.68,.09,'',.5,.68]],
 strength:[['drop',[.15,.6,2.2],[.12,.6,2.4],'tiny',.2,.69,.12],['drop',[.12,.6,2],[.12,.58,2.2],'lift',.16,.67,.13],['drop',[.13,.6,1.8],[.13,.6,1.7],'lift',.16,.67,.13],['drop',[.5,.5,1.1],[.5,.5,1.2],'side'],['drop',[.5,.45,1.2],[.5,.45,1.1],'side'],['drop',[.8,.62,2],[.8,.6,2.3],'lift',.75,.69,.12]],
 drop:[['drop',[.3,.7,1.6],[.35,.68,1.7],'tiny',.3,.71,.08],['drop',[.42,.5,1],[.42,.5,1.25],'tiny',.26,.67,.06],['drop',[.3,.62,1.9],[.3,.62,2.2],'reach',.28,.67,.1],['drop',[.3,.62,2.2],[.3,.62,2.3],'reach',.28,.67,.1,'shake'],['drop',[.45,.5,1.1],[.45,.5,1.2],'side'],['drop',[.4,.55,1.2],[.4,.55,1.1],'side'],['drop',[.3,.62,2],[.32,.62,1.7],'cheer',.24,.67,.1],['drop',[.42,.5,1],[.42,.52,1.1],'tiny',.22,.67,.05]],
 desk:[['desk',[.5,.5,1],[.5,.45,1.1],'tiny',.3,.5,.07],['desk',[.42,.75,1.6],[.42,.55,1.6],'climb',.43,.9,.08,'',.43,.6],['desk',[.3,.3,1.6],[.35,.3,1.75],'tiny',.38,.37,.09],['desk',[.52,.47,1.8],[.52,.47,2.1],'tiny',.53,.46,.1,'shake'],['desk',[.6,.5,1.3],[.7,.75,1.4],'fall',.55,.45,.07,'',.72,.78],['desk',[.75,.6,1],[.75,.7,1.2],'fall',.62,.3,.05,'',.78,.72],['desk',[.8,.75,1.8],[.8,.75,2],'cheer',.8,.81,.1],['desk',[.5,.5,1.1],[.5,.5,1.2],'side'],['desk',[.7,.4,1.2],[.7,.45,1.3],'side'],['desk',[.75,.6,1.1],[.75,.6,1.2],'side']],
 cold:[['room',[.7,.7,1.6],[.68,.7,1.7],'shiver',.62,.82,.1],['room',[.6,.4,1.1],[.6,.4,1.2],'side'],['room',[.73,.55,1.6],[.73,.55,2],'tiny',.67,.75,.1,'glow'],['room',[.73,.6,1.8],[.73,.6,1.9],'sit',.68,.75,.1,'glow']],
 cat:[['cat',[.5,.6,1],[.5,.6,1.1],'tiny',.4,.67,.07,'dark'],['cat',[.62,.2,1.6],[.64,.17,2],'off',0,0,0,'shake'],['cat',[.66,.14,2.4],[.66,.14,2.9],'off',0,0,0,'shake'],['cat',[.32,.75,1.6],[.18,.75,1.6],'run',.42,.69,.09,'',.18,.69],['cat',[.62,.42,1.4],[.6,.45,1.6],'tiny',.5,.5,.07,'shake'],['cat',[.6,.3,1.1],[.6,.3,1.2],'side'],['cat',[.45,.6,1.5],[.45,.6,1.55],'freeze',.45,.67,.09],['cat',[.6,.3,1.2],[.55,.4,1.1],'freeze',.42,.67,.06],['cat',[.4,.65,1.6],[.4,.65,1.8],'cheer',.4,.69,.1]],
 end:[['room',[.85,.15,1.6],[.8,.2,1.3],'off',0,0,0,'sunset'],['room',[.5,.5,1],[.5,.5,1.1],'side',0,0,0,'bright'],['desk',[.5,.5,1],[.5,.5,1.1],'side'],['cat',[.5,.5,1],[.5,.5,1.1],'side'],['room',[.5,.5,1.05],[.5,.5,1.15],'side']]
};
const KW={
 intro:{0:'ماذا لو صرت بحجم نملة؟!',1:'هذي قطوتكم!',3:'صرت بحجم نملة!',4:'وكل شي… علم حقيقي'},
 room:{1:'رجل السرير = برج',2:'النعال = باصين',5:'صوتك يطلع حاد وضعيف',6:'محد يسمعك…'},
 carpet:{1:'الزولية صارت غابة!',3:'٤ أمتار = كأنها ٢ كيلو!'},
 strength:{0:'حبة غبار = صخرة',1:'ترتفع بسهولة!',3:'كل ما صغرت… صرت أقوى لوزنك',4:'النملة تشيل ١٠ أضعاف وزنها',5:'بطل خارق صغير!'},
 drop:{1:'قطرة = كرة جيلي عملاقة',3:'القطرة تمسكك!',4:'التوتر السطحي',5:'حشرات تعلق في القطرة',7:'انتبه من الموية!'},
 desk:{2:'القلم = جذع شجرة',4:'وتطيح!',5:'كأنها ناطحة سحاب',6:'ولا فيك شي!',8:'الهوا يبطّئ الصغير الخفيف',9:'النملة تطيح… وتكمل طريقها'},
 cold:{1:'الجسم الصغير يبرد بسرعة',2:'الفانوس = شمس صغيرة'},
 cat:{1:'القطوة!',4:'رجلها = جبل!',5:'عيونها تنتبه للحركة',6:'لا تتحرك أبد!',8:'نجحت!'},
 end:{1:'رجعت لحجمك!',3:'وين أول مكان بتروح له؟',4:'اكتبه بالتعليقات واشترك'}
};
function init(tl){TL=tl;SEGS=tl.segs;FPS=tl.fps;C=document.getElementById('c');C.width=W;C.height=H;X=C.getContext('2d')}
function segAt(t){for(const s of SEGS)if(t>=s.s&&t<s.e)return s;if(t<SEGS[0].s)return SEGS[0];for(let i=SEGS.length-1;i>=0;i--)if(t>=SEGS[i].s)return SEGS[i];return SEGS[0]}
function ampAt(t){return TL.amp[Math.floor(t*FPS)]||0}
function beatOf(s,t){let b=0;const B=s.beats||[s.s];for(let i=0;i<B.length;i++)if(t>=B[i]-0.05)b=i;const st=B[b],en=b+1<B.length?B[b+1]:s.e;return {b,tb:t-st,bp:cl((t-st)/max(.1,en-st)),dur:en-st}}
function moodOf(s,bi){return (s.moods&&s.moods[bi.b])||'happy'}
let CAM=null;
function camAt(sh,bp){const a=sh[1],b=sh[2],k=eio(bp);return [lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)]}
function drawImg(img,cam){const z=max(1,cam[2]);const sw=IW/z,shh=IH/z;let sx=cam[0]*IW-sw/2,sy=cam[1]*IH-shh/2;sx=cl(sx,0,IW-sw);sy=cl(sy,0,IH-shh);CAM={sx,sy,sw,sh:shh};X.drawImage(img,sx,sy,sw,shh,0,0,W,H)}
function toScr(ix,iy){return [(ix*IW-CAM.sx)/CAM.sw*W,(iy*IH-CAM.sy)/CAM.sh*H]}
function zs(){return IW/CAM.sw}
function motes(t,warm=1){S();for(let i=0;i<40;i++){const x=(R(i)*W+t*(10+R(i+7)*25))%W,y=(R(i+3)*H+sin(t*.5+i)*30-t*(6+R(i+5)*10)%H+H)%H;X.globalAlpha=.25+.35*sin(t*1.7+i*3)**2;circ(x,y,1.5+R(i+9)*3.5,warm?'#ffe8b0':'#fff',0)}RS()}
function vignette(k=.55){const g=X.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*1.05);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(10,6,2,${k})`);X.fillStyle=g;X.fillRect(0,0,W,H)}
function grade(c,a){S();X.fillStyle=c;X.globalAlpha=a;X.fillRect(0,0,W,H);RS()}
// character state
function cstate(t,mode,md,bi){const a=ampAt(t),a2=ampAt(t-.08);let m='smile',open=1;
  if(a>.1){m='talk';open=cl((a+a2)/1.4)*(md==='whispers'?.5:md==='surprised'?1.3:1)}else if(md==='sad')m='sad';else if(md==='surprised')m='o';
  const blink=((t+.37)%3.7)<.13||((t+1.9)%9.1)<.12;
  let P=POSE.rest;
  if(mode==='side'){const G=['explain','point','open2','explain','think','shrug'];P=POSE[md==='excited'?'cheer':md==='whispers'?'think':md==='surprised'?'open2':G[(bi.b)%G.length]]}
  else if(mode==='lift'||mode==='cheer')P=POSE.cheer;else if(mode==='fall')P=POSE.open2;else if(mode==='reach')P=POSE.point;
  else if(mode==='freeze')P=POSE.rest;else if(mode==='run'||mode==='climb'){P=sin(t*14)>0?POSE.explain:POSE.shrug}
  else if(md==='surprised')P=POSE.open2;else if(md==='sad'||mode==='shiver')P=POSE.rest;else if(md==='excited')P=POSE.cheer;
  P={back:[...P.back],front:[...P.front]};
  if(mode!=='freeze'){P.front[1]+=sin(t*2.1)*(5+10*a);P.back[1]-=sin(t*1.7+1)*(5+8*a)}
  const brow=md==='surprised'?12:md==='excited'?6:md==='sad'?-4:0;
  return {m:mode==='freeze'?'o':m,open,blink:mode==='freeze'?false:blink,lx:sin(t*.7)*4,ly:md==='sad'?4:0,brow,back:P.back,front:P.front,tilt:mode==='shiver'?sin(t*40)*3:sin(t*1.3)*1.4,bob:(mode==='run'||mode==='climb')?-abs(sin(t*14))*30:sin(t*2.6)*3-a*5,htilt:sin(t*.9)*3+(md==='whispers'?8:0)}}
function rock(x,y,r){pth(`M${x-r} ${y} L${x-r*.7} ${y-r*.8} L${x+r*.1} ${y-r} L${x+r*.9} ${y-r*.6} L${x+r} ${y+r*.2} L${x+r*.4} ${y+r*.8} L${x-r*.6} ${y+r*.7}Z`,lg(x-r,y-r,x+r,y+r,[[0,'#d6c3a0'],[1,'#8a7350']]),r*.12)}
function drawTiny(t,sh,bi,md,lt){const mode=sh[3];let ix=sh[4],iy=sh[5];
  if(sh[8]!==undefined&&sh[8]!==''&&sh[9]!==undefined){const k=mode==='fall'?eio(bi.bp):bi.bp;ix=lerp(sh[4],sh[8],k);iy=lerp(sh[5],sh[9],k)}
  const [x,y]=toScr(ix,iy);const s=sh[6]*1.6*zs();const st=cstate(t,mode,md,bi);
  const pin=pop(bi.tb,.05,.3);
  S();X.translate(x,y);if(mode==='fall'){X.rotate(sin(t*6)*.5)}
  if(mode==='sit'){X.translate(0,s*120)}
  // soft glow so the tiny hero reads on busy backgrounds
  S();X.globalAlpha=.55;circ(0,-s*380,s*420,rg(0,-s*380,s*420,[[0,'rgba(255,240,200,.55)'],[1,'rgba(255,240,200,0)']]),0);RS();
  sarood(0,0,s*pin,st);
  if(mode==='lift'){const up=eob(cl(bi.tb/.6));rock(0,-s*(980+120*up)+sin(t*3)*s*10,s*240)}
  RS();
  if(mode==='reach'){S();X.globalAlpha=.6;for(let i=0;i<3;i++){X.beginPath();X.arc(x+s*260,y-s*480,s*(60+i*40+(t*80%40)),0,TAU);stk(3,'#e0f2fe')}RS()}
  if(sh[7]==='shout'){const k=pop(bi.tb,.1,.35);at(0,W/2,250,k,()=>bubble(0,0,360,150,'يمّه!',80,'#fff','bl'))}
}
function drawSide(t,sh,bi,md,prevSide){const k=eo(bi.tb/.45);const st=cstate(t,'side',md,bi);
  // frosted panel on the right so he reads on the photo
  S();X.globalAlpha=.0;RS();
  const x=lerp(2250,1700,prevSide?1:k);sarood(x,1250,1.0,st)}
let SIDEPREV=false;
function topTag(title,k){if(!title||k<=0)return;S();X.globalAlpha=k;const w=TW(title,44)+120;const x=W-40-w;X.shadowColor='rgba(0,0,0,.35)';X.shadowBlur=18;box(x,34,w,86,43,'#fff',0);X.shadowBlur=0;box(x,34,w,86,43,null,5);box(x+w-56,56,14,42,6,ACC,0);T(title,x+(w-40)/2,79,44,L);RS()}
function kwPill(txt,tb){if(!txt)return;const k=pop(tb,.15,.4);if(k<=0)return;const w=min(1500,TW(txt,62)+120);at(0,W/2,975,k,()=>{X.shadowColor='rgba(0,0,0,.35)';X.shadowBlur=20;box(-w/2,-60,w,120,60,'#fde047',0);X.shadowBlur=0;box(-w/2,-60,w,120,60,null,7);TF(txt,0,4,62,w-70,L)})}
function drawStory(t,s){const bi=beatOf(s,t),lt=t-s.s,md=moodOf(s,bi);const list=SH[s.id]||SH.room;const sh=list[min(bi.b,list.length-1)];
  let cam=camAt(sh,bi.bp);
  let shk=0;if(sh[7]==='shake'){shk=(bi.tb<.8?1-bi.tb/.8:.15)}
  S();if(shk){X.translate(sin(t*53)*14*shk,cos(t*47)*10*shk)}
  X.fillStyle='#000';X.fillRect(-30,-30,W+60,H+60);drawImg(IM[sh[0]],cam);RS();
  motes(t);
  if(sh[7]==='dark')grade('#05070f',.35);if(sh[7]==='sunset')grade('#3b1d05',.25+.3*bi.bp);if(sh[7]==='bright')grade('#fff7e0',.12);
  if(sh[7]==='glow'){S();X.globalCompositeOperation='lighter';const [gx,gy]=toScr(.73,.55);circ(gx,gy,260+20*sin(t*3),rg(gx,gy,280,[[0,'rgba(255,190,90,.45)'],[1,'rgba(255,190,90,0)']]),0);RS()}
  vignette(md==='whispers'?.75:.5);
  const mode=sh[3];
  if(mode==='side'){S();X.globalAlpha=.35;X.fillStyle='#000';X.fillRect(0,0,W,H);RS();drawSide(t,sh,bi,md,bi.b>0&&list[bi.b-1]&&list[bi.b-1][3]==='side')}
  else if(mode!=='off')drawTiny(t,sh,bi,md,lt);
  SIDEPREV=mode==='side';
  // cut flash on each new beat
  if(bi.b>0&&bi.tb<.12){grade('#fff',.35*(1-bi.tb/.12))}
  if(s.kind==='item')topTag(s.title,eo(lt/.4));
  kwPill((KW[s.id]||{})[bi.b],bi.tb);
  // chapter in: zoom-flash
  if(lt<.35){grade('#fff',.6*(1-lt/.35))}
}
function bgWhite(t){X.fillStyle=BG;X.fillRect(0,0,W,H);S();X.globalAlpha=.06;for(let i=0;i<18;i++){const x=(R(i)*W+t*14*(R(i+3)+.3))%(W+100)-50,y=R(i+50)*H;circ(x,y,16+R(i+9)*30,ACC,0)}RS()}
function likeBtn2(x,y,s,on){likeBtn(x,y,s,on)}
function subBtn2(x,y,s,on){S();X.translate(x,y);X.scale(s,s);box(-230,-70,460,140,70,on?'#64748b':'#ef4444',7);T(on?'مشترك':'اشترك',0,4,64,'#fff');RS()}
function drawEndscreen(t,s){const lt=t-s.s;bgWhite(t);
  at(0,960,110,pop(lt,.1),()=>T('شكرًا إنك كملت للنهاية!',0,0,70,ACC));
  S();X.globalAlpha=.5;box(90,300,720,405,30,'#e5e7eb',0);circ(1240,500,140,'#e5e7eb',0);RS();
  T('شاهد كمان',450,760,44,L,0);
  at(0,800,960,pop(lt,.6),()=>likeBtn2(0,0,.8,lt>2.5));at(0,1080,960,pop(lt,.8),()=>subBtn2(0,0,.62,lt>3.5));
  sarood(1660,1235,.95,cstate(t,'side','happy',{b:0,tb:lt,bp:0}));
  const fo=cl((lt-(s.e-s.s-1.2))/1.2);if(fo>0){S();X.globalAlpha=fo;X.fillStyle='#000';X.fillRect(0,0,W,H);RS()}}
function mark(){S();X.globalAlpha=.85;T('سَرد',90,1035,34,'#fff',0,L,'center');box(132,1017,7,36,3,ACC,0);RS()}
function render(t){const s=segAt(t);X.setTransform(1,0,0,1,0,0);X.direction='rtl';
  if(s.kind==='endscreen')drawEndscreen(t,s);else if(t>=s.e){/* gap between chapters: hold last frame of segment */drawStory(s.e-.01,s)}else drawStory(t,s);
  if(s.kind!=='endscreen')mark()}
function frame(t,q){render(t);return C.toDataURL('image/jpeg',q||.9).split(',')[1]}
// vertical (9:16) render for the clip short
function initV(tl){TL=tl;SEGS=tl.segs;FPS=tl.fps;C=document.getElementById('c');C.width=1080;C.height=1920;X=C.getContext('2d')}
