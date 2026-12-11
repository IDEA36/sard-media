import numpy as np, wave, json
from scipy.signal import butter, lfilter
tl=json.load(open('tl.json')); TOT=tl['total']; SR=44100; N=int(SR*(TOT+1)); rng=np.random.default_rng(11)
lp=lambda x,f: lfilter(*butter(2,f/(SR/2)),x); hp=lambda x,f: lfilter(*butter(2,f/(SR/2),'high'),x); bp=lambda x,a,b: lfilter(*butter(2,[a/(SR/2),b/(SR/2)],'band'),x)
tt=lambda d: np.arange(int(d*SR))/SR; f=lambda m:440*2**((m-69)/12)
mus=np.zeros(N,np.float32); sfx=np.zeros(N,np.float32)
def put(buf,sig,t,g=1.):
    i=int(t*SR)
    if i>=N or i<0: return
    s=sig[:N-i]; buf[i:i+len(s)]+=(s*g).astype(np.float32)
bpm=118; beat=60/bpm; bar=beat*4
progs=[[[60,64,67],[67,71,74],[69,72,76],[65,69,72]],[[62,65,69],[67,71,74],[60,64,67],[65,69,72]]]
kx=tt(.3); kick=np.sin(2*np.pi*(55+80*np.exp(-kx*40))*kx)*np.exp(-kx*12)
hx=tt(.05); hat=hp(rng.standard_normal(len(hx)),8000)*np.exp(-hx*70)
cx=tt(.15); clap=bp(rng.standard_normal(len(cx)),1200,5000)*(np.exp(-cx*30)+.5*np.exp(-np.maximum(cx-.012,0)*30)*(cx>.012))
def pluck(m,d):
    x=tt(d); s=np.sin(2*np.pi*f(m)*x)+.35*np.sin(2*np.pi*2*f(m)*x)+.15*np.sin(2*np.pi*3*f(m)*x); return s*np.exp(-x*7)
def mallet(m,d):
    x=tt(d); return (np.sin(2*np.pi*f(m)*x)+.2*np.sin(2*np.pi*4*f(m)*x)*np.exp(-x*30))*np.exp(-x*5)
nb=int(TOT/bar)+1
segs=tl['segs']
def kind_at(t):
    for s in segs:
        if s['s']<=t<s['e']: return s['kind']
    return 'item'
for b in range(nb):
    t0=b*bar; sec=(b//8)%2; c=progs[sec][b%4]; k=kind_at(t0+.1)
    x=tt(bar); pad=sum(np.sin(2*np.pi*f(m)*x)+.25*np.sin(2*np.pi*f(m+12)*x*1.003) for m in c)*(.6+.4*np.exp(-x*1.5))
    put(mus,lp(pad,1500),t0,.016)
    for q in range(4):
        put(mus,kick,t0+q*beat,.20)
        if q in(1,3): put(mus,clap,t0+q*beat,.06)
        for e in range(2): put(mus,hat,t0+q*beat+e*beat/2,.035 if e else .02)
        put(mus,pluck(c[0]-24,beat*.9),t0+q*beat,.10)
        if q==2: put(mus,pluck(c[0]-24+7,beat*.45),t0+q*beat+beat/2,.06)
    arp=[c[0]+12,c[2]+12,c[1]+12,c[2]+12,c[0]+24,c[2]+12,c[1]+12,c[2]+12]
    for e,m in enumerate(arp): put(mus,mallet(m,beat*.6),t0+e*beat/2,.035)
def whoosh(d=.5,up=True):
    x=tt(d); n=rng.standard_normal(len(x)); o=np.zeros_like(x); K=20
    for j in range(K):
        a,b2=j*len(x)//K,(j+1)*len(x)//K; fc=(400+3000*j/K) if up else (3400-3000*j/K); o[a:b2]=bp(n,fc*.6,fc*1.4)[a:b2]
    return o*np.sin(np.pi*np.linspace(0,1,len(x)))**1.5
def popS(fr=700): x=tt(.12); return np.sin(2*np.pi*(fr*1.6-fr*x/.12)*x)*np.exp(-x*30)
def ding(m=88): x=tt(.9); return (np.sin(2*np.pi*f(m)*x)+.4*np.sin(2*np.pi*f(m+7)*x))*np.exp(-x*5)
def click(): x=tt(.05); return hp(rng.standard_normal(len(x)),3000)*np.exp(-x*120)
def boing(): x=tt(.45); return np.sin(2*np.pi*(220+180*np.sin(x*40)*np.exp(-x*6))*x)*np.exp(-x*6)
for s in segs:
    k=s['kind']
    if k=='card':
        put(sfx,whoosh(.55),s['s']-.25,.5); put(sfx,popS(500),s['s']+.1,.5); put(sfx,ding(84),s['s']+.45,.25); put(sfx,whoosh(.45,False),s['e']-.35,.3)
    if k in('item','intro','cta','end'):
        B=s.get('beats',[])
        for i,b in enumerate(B):
            if i>0: put(sfx,whoosh(.3),b-.15,.18); put(sfx,popS(900),b+.05,.22)
    if k=='intro': put(sfx,boing(),s['s']+.05,.4); put(sfx,ding(91),s['s']+.1,.3)
    if k=='cta':
        put(sfx,click(),s['s']+3.15,.8); put(sfx,ding(91),s['s']+3.2,.3); put(sfx,click(),s['s']+4.75,.8); put(sfx,ding(95),s['s']+4.8,.3)
    if k=='endscreen': put(sfx,ding(84),s['s']+.1,.3)
fo=int(3*SR); mus[int(TOT*SR)-fo:int(TOT*SR)]*=np.linspace(1,0,fo).astype(np.float32); mus[int(TOT*SR):]=0
def w(n,b):
    with wave.open(n,'wb') as fh: fh.setnchannels(1);fh.setsampwidth(2);fh.setframerate(SR);fh.writeframes((np.clip(b,-1,1)*32767).astype(np.int16).tobytes())
sfx=np.tanh(sfx*0.9)*0.8; w('music.wav',mus); w('sfx.wav',sfx); print('ok',np.abs(mus).max(),np.abs(sfx).max())
