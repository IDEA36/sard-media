# cinematic music bed + transition SFX for the long video
import numpy as np, wave, json
from scipy.signal import butter, lfilter
tl=json.load(open('tl.json')); P=tl['paras']; TOT=tl['total']; SR=44100; N=int(SR*TOT); rng=np.random.default_rng(3)
lp=lambda x,f: lfilter(*butter(2,f/(SR/2)),x); hp=lambda x,f: lfilter(*butter(2,f/(SR/2),'high'),x); bp=lambda x,a,b: lfilter(*butter(2,[a/(SR/2),b/(SR/2)],'band'),x)
tt=lambda d: np.arange(int(d*SR))/SR
mus=np.zeros(N,np.float32); sfx=np.zeros(N,np.float32)
def put(buf,sig,t,g=1.):
    i=int(t*SR)
    if i>=N or i<0: return
    s=sig[:N-i]; buf[i:i+len(s)]+=(s*g).astype(np.float32)
f=lambda m:440*2**((m-69)/12)
# slow minor pads, 8s per chord, + soft pulse
ch=[[60,64,67],[55,59,62],[57,60,64],[53,57,60],[60,64,67],[53,57,60],[55,59,62],[55,59,62]]
bar=8.0
for b in range(int(TOT/bar)+1):
    c=ch[b%len(ch)]; x=tt(bar+1.5); e=np.minimum(1,x/1.5)*np.minimum(1,(bar+1.5-x)/1.5)
    s=sum(np.sin(2*np.pi*f(m)*x)+.25*np.sin(2*np.pi*f(m+12)*x*1.001) for m in c)
    put(mus,lp(s*e,1200),b*bar,.022); put(mus,np.sin(2*np.pi*f(c[0]-24)*x)*e,b*bar,.05)
    for k in range(8):
        x2=tt(.6); m=c[k%3]+12; put(mus,np.sin(2*np.pi*f(m)*x2)*np.exp(-x2*6),b*bar+k*1.0,.012)
kx=tt(.6); kick=np.sin(2*np.pi*(45+60*np.exp(-kx*30))*kx)*np.exp(-kx*6)
for k in range(int(TOT/2)): put(mus,kick,k*2.0,.05)
fo=int(4*SR); mus[-fo:]*=np.linspace(1,0,fo).astype(np.float32)
def whoosh(d=.6):
    x=tt(d); n=rng.standard_normal(len(x)); o=np.zeros_like(x); K=30
    for j in range(K):
        a,b2=j*len(x)//K,(j+1)*len(x)//K; fc=400+2500*j/K; o[a:b2]=bp(n,fc*.6,fc*1.4)[a:b2]
    return o*np.sin(np.pi*np.linspace(0,1,len(x)))**1.5
def boom():
    x=tt(2.0); return np.sin(2*np.pi*(40+50*np.exp(-x*8))*x)*np.exp(-x*2)+lp(rng.standard_normal(len(x)),300)*np.exp(-x*3)*.5
def hit():
    x=tt(1.2); return (np.sin(2*np.pi*110*x)+.5*np.sin(2*np.pi*220.5*x))*np.exp(-x*3)
for i,p in enumerate(P):
    if i==0: continue
    if p.get('title'): put(sfx,boom(),p['s'],.35); put(sfx,hit(),p['s']+.2,.15)
    else: put(sfx,whoosh(.5),p['s']-.25,.06)
WIND={'storm','whiteout','sniff','flip','lost','meet','stop','iceWater','detour'}
for p,S in zip(P,tl['scenes']):
    ks=[x.get('k') for x in (S if isinstance(S,list) else [S])]
    if any(k in WIND for k in ks) or any(x.get('wind') for x in (S if isinstance(S,list) else [S])):
        d=p['e']-p['s']+.6; x=tt(d); n=lp(rng.standard_normal(len(x)),700)*(0.6+0.4*np.sin(2*np.pi*x*.3))*np.minimum(1,x/.5)*np.minimum(1,(d-x)/.5)
        put(sfx,n,p['s']-.2,.22)
def w(n,b):
    with wave.open(n,'wb') as fh: fh.setnchannels(1);fh.setsampwidth(2);fh.setframerate(SR);fh.writeframes((np.clip(b,-1,1)*32767).astype(np.int16).tobytes())
w('music.wav',mus); w('sfx.wav',sfx); print('ok')
