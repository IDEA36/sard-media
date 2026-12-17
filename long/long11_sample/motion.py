import cv2, numpy as np, subprocess, math
W,H,FPS,DUR=1920,1080,30,12.0
rng=np.random.default_rng(5)
def load(p): return cv2.resize(cv2.imread(p),(W,H),interpolation=cv2.INTER_CUBIC)
ST=load('img/stadium.jpg'); NET=load('img/net.jpg')
def png(p):
    a=cv2.imread(p,cv2.IMREAD_UNCHANGED); return a
TX={k:png(f't_{k}.png') for k in ['date','fans','score','hit']}
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# masks: crowd band and flags (upper-right/left areas) for stadium
crowd=np.clip((yy-H*.35)/(H*.1),0,1)*np.clip((H*.86-yy)/(H*.08),0,1)
flags=np.clip((H*.42-yy)/(H*.1),0,1)
conf=[(rng.random()*W,rng.random()*H,rng.uniform(60,160),rng.uniform(0,6.28),rng.choice([0,1])) for _ in range(160)]
flash=[(rng.uniform(.05,.95)*W,rng.uniform(.38,.62)*H,rng.uniform(0,6)) for _ in range(70)]
def overlay(img,a,cx,cy,k=1.0,alpha=1.0):
    if k<=0.01 or alpha<=0: return
    h,w=a.shape[:2]; a2=cv2.resize(a,(max(1,int(w*k)),max(1,int(h*k))),interpolation=cv2.INTER_AREA); h,w=a2.shape[:2]
    x0,y0=int(cx-w/2),int(cy-h/2); x1,y1=x0+w,y0+h
    sx0,sy0=max(0,-x0),max(0,-y0); x0,y0=max(0,x0),max(0,y0); x1,y1=min(W,x1),min(H,y1)
    if x1<=x0 or y1<=y0: return
    s=a2[sy0:sy0+(y1-y0),sx0:sx0+(x1-x0)]; al=s[...,3:4].astype(np.float32)/255*alpha
    img[y0:y1,x0:x1]=(img[y0:y1,x0:x1]*(1-al)+s[...,:3]*al).astype(np.uint8)
def pop(t,t0,d=.35):
    u=(t-t0)/d
    if u<0: return 0
    if u>=1: return 1
    c1=1.70158;c3=c1+1;return 1+c3*(u-1)**3+c1*(u-1)**2
def cam(img,z,cx=.5,cy=.5,dx=0,dy=0):
    M=np.float32([[z,0,(1-z)*W*cx+dx],[0,z,(1-z)*H*cy+dy]]); return cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
def stadium(t):
    # in-scene motion: crowd jumps (vertical bob by column groups), flags wave
    ph=(xx/37).astype(np.int32)%7
    bob=(np.sin(t*9+ph*0.9)*np.maximum(0,np.sin(t*2.3+ph))*7*crowd).astype(np.float32)
    wave=(np.sin(t*5+yy/40+xx/90)*9*flags).astype(np.float32)
    f=cv2.remap(ST,xx+wave,yy-bob-wave*.4,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    f=cam(f,1+0.07*t/6.5,.5,.55)
    # phone flashes in stands
    for (x,y,o) in flash:
        k=max(0,math.sin(t*3+o*7))**30
        if k>.05: cv2.circle(f,(int(x),int(y)),int(3+6*k),(255,255,255),-1,cv2.LINE_AA)
    # confetti
    ov=f.copy()
    for i,(x,y,sp,o,c) in enumerate(conf):
        Y=(y+t*sp)%H; X=x+math.sin(t*2+o)*30; ang=t*4+o
        col=(60,170,40) if c==0 else (240,240,240)
        pts=cv2.boxPoints(((X,Y),(14,7),math.degrees(ang))).astype(np.int32); cv2.fillPoly(ov,[pts],col,cv2.LINE_AA)
    f=cv2.addWeighted(ov,.85,f,.15,0)
    # floodlight shimmer
    g=f.astype(np.float32)*(1+0.04*math.sin(t*13)); f=np.clip(g,0,255).astype(np.uint8)
    overlay(f,TX['date'],W-380,110,0.8*pop(t,.4))
    if t>3.2: overlay(f,TX['fans'],420,520,pop(t,3.2),alpha=min(1,(6.3-t)/0.3))
    return f
def netshot(t):
    lt=t-6.5; bx,by=int(W*.65),int(H*.43)
    imp=1.0  # impact time (local)
    # net bulge: radial push around ball after impact
    k=max(0,math.sin(min(1,(lt-imp)/0.5)*math.pi))*(lt>imp)
    d=np.sqrt((xx-bx)**2+(yy-by)**2); fall=np.exp(-(d/260)**2)*40*k
    ang=np.arctan2(yy-by,xx-bx)
    f=cv2.remap(NET,xx-np.cos(ang)*fall,yy-np.sin(ang)*fall,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
    z=1.25-0.25*min(1,lt/imp)**2+ (0.12*math.exp(-(lt-imp)*5) if lt>imp else 0)
    sh=(math.sin(lt*60)*14*math.exp(-(lt-imp)*4)) if lt>imp else 0
    f=cam(f,z,bx/W,by/H,sh,sh*.6)
    if 0<lt-imp<0.15: f=cv2.addWeighted(f,0.4,np.full_like(f,255),0.6,0)
    if lt>imp: overlay(f,TX['hit'],W/2,H*.62,pop(t,6.5+imp,.3),alpha=max(0,min(1,(6.5+imp+1.6-t)/0.3)))
    if lt>imp+1.7: overlay(f,TX['score'],W/2,H*.82,pop(t,6.5+imp+1.7,.4))
    return f
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','v.mp4'],stdin=subprocess.PIPE)
for i in range(int(DUR*FPS)):
    t=i/FPS
    f=stadium(t) if t<6.5 else netshot(t)
    if 6.35<t<6.65: f=cv2.addWeighted(f,1-abs(t-6.5)/.15 if abs(t-6.5)<.15 else 1,np.zeros_like(f),0,0) if False else f
    ff.stdin.write(f.tobytes())
ff.stdin.close(); ff.wait(); print('ok')
