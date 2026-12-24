const _img=TPL.img,_card=TPL.cardimg;
function realTag(lt){at(0,W-190,108,pp(lt,.15,.3),()=>{box(-150,-36,300,72,36,'rgba(20,22,26,.78)',4,'#FFD23F');circ(-108,0,10,'#E2513C',0);T('لقطة حقيقية',12,14,38,'#fff')})}
TPL.img=(t,lt,kt,A)=>{_img(t,lt,kt,A);if(A.real!==0)realTag(lt)};
TPL.cardimg=(t,lt,kt,A)=>{_card(t,lt,kt,A);if(A.real!==0)realTag(lt)};
