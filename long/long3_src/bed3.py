import numpy as np, wave, json, re
from scipy.signal import butter, lfilter
tl=json.load(open('tl.json')); SH=tl['shots']; TOT=tl['total']; SR=44100; N=int(SR*TOT); rng=np.random.default_rng(7)
M={}
for l in open('v.html').read().split('\n'):
    for k,a,b in re.findall(r"'(\d+,\d+)':\['(\w+)','(\w+)'",l): M[k]=(a,b)
lp=lambda x,f: lfilter(*butter(2,f/(SR/2)),x); hp=lambda x,f: lfilter(*butter(2,f/(SR/2),'high'),x); bp=lambda x,a,b: lfilter(*butter(2,[a/(SR/2),b/(SR/2)],'band'),x)
tt=lambda d: np.arange(int(d*SR))/SR; f=lambda m:440*2**((m-69)/12)
mus=np.zeros(N,np.float32); sfx=np.zeros(N,np.float32)
def put(buf,sig,t,g=1.):
    i=int(t*SR)
    if i>=N or i<0: return
    s=sig[:N-i]; buf[i:i+len(s)]+=(s*g).astype(np.float32)
bpm=112; beat=60/bpm; bar=beat*4
prog=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]]
kx=tt(.35); kick=np.sin(2*np.pi*(50+90*np.exp(-kx*35))*kx)*np.exp(-kx*9)
hx=tt(.06); hat=hp(rng.standard_normal(len(hx)),7000)*np.exp(-hx*60)
sx=tt(.2); snare=bp(rng.standard_normal(len(sx)),1500,6000)*np.exp(-sx*20)+np.sin(2*np.pi*190*sx)*np.exp(-sx*25)*.5
nb=int(TOT/bar)+1
for b in range(nb):
    c=prog[b%4]; t0=b*bar
    x=tt(bar); env=np.exp(-x*1.2)*.6+.4
    pad=sum(np.sin(2*np.pi*f(m)*x)+.3*np.sin(2*np.pi*f(m+12)*x*1.002) for m in c)*env
    put(mus,lp(pad,1800),t0,.02)
    for q in range(4):
        put(mus,kick,t0+q*beat,.22)
        if q in(1,3): put(mus,snare,t0+q*beat,.07)
        for e in range(2): put(mus,hat,t0+q*beat+e*beat/2,.05)
        bx=tt(beat*.9); put(mus,np.sin(2*np.pi*f(c[0]-24)*bx)*np.exp(-bx*3),t0+q*beat,.14)
    arp=[c[0]+12,c[1]+12,c[2]+12,c[1]+12,c[0]+24,c[2]+12,c[1]+12,c[2]+12]
    for e,m in enumerate(arp):
        px=tt(beat*.5); put(mus,(np.sign(np.sin(2*np.pi*f(m)*px))*.3+np.sin(2*np.pi*f(m)*px))*np.exp(-px*9),t0+e*beat/2,.025)
# freeze intervals -> muffled + quieter music
fr=np.zeros(N,np.float32)
for s in SH:
    a,b=M[f"{s['pi']},{s['si']}"]
    sn=s.get('snap')
    if b=='all': i0,i1=s['s'],s['e']
    elif b=='in' and sn: i0,i1=sn,s['e']
    elif b=='out' and sn: i0,i1=s['s'],sn
    else: continue
    fr[int(i0*SR):int(i1*SR)]=1
k=int(.15*SR); fr=np.convolve(fr,np.ones(k)/k,'same').astype(np.float32)
mus=mus*(1-fr)+lp(mus,500).astype(np.float32)*fr*.8
x=tt(2.0); shimmer_pad=sum(np.sin(2*np.pi*f(m)*x) for m in(84,88,91))*.3
# sfx
def whoosh(d=.5,up=True):
    x=tt(d); n=rng.standard_normal(len(x)); o=np.zeros_like(x); K=24
    for j in range(K):
        a,b2=j*len(x)//K,(j+1)*len(x)//K; fc=(300+2600*j/K) if up else (2900-2600*j/K); o[a:b2]=bp(n,fc*.6,fc*1.4)[a:b2]
    return o*np.sin(np.pi*np.linspace(0,1,len(x)))**1.5
def snapclick():
    x=tt(.08); return hp(rng.standard_normal(len(x)),2500)*np.exp(-x*90)*1.5+np.sin(2*np.pi*2200*x)*np.exp(-x*80)
def freeze():
    x=tt(1.6); o=np.zeros_like(x)
    for m in(96,91,88,84,79): o+=np.sin(2*np.pi*f(m)*x*(1-.15*x))*np.exp(-x*2.2)
    return o*.25+lp(rng.standard_normal(len(x)),200)*np.exp(-x*4)*.6
def unfreeze():
    x=tt(.9); return whoosh(.9,True)*.8+np.sin(2*np.pi*(300+900*x)*x)*np.exp(-(x-.9)**2*20)*.2
def boom(): x=tt(2.2); return np.sin(2*np.pi*(40+50*np.exp(-x*8))*x)*np.exp(-x*1.8)+lp(rng.standard_normal(len(x)),400)*np.exp(-x*2.5)*.8
def beep(): x=tt(.12); return np.sign(np.sin(2*np.pi*1800*x))*.4
def pop(): x=tt(.15); return np.sin(2*np.pi*(900-500*x/.15)*x)*np.exp(-x*25)
def crunch(): x=tt(.25); return bp(rng.standard_normal(len(x)),800,4000)*(np.abs(np.sin(x*80))>.5)*np.exp(-x*8)
def horn(): x=tt(.7); return (np.sign(np.sin(2*np.pi*420*x))+np.sign(np.sin(2*np.pi*530*x)))*.2*np.minimum(1,(.7-x)*10)
for i,s in enumerate(SH):
    a,b=M[f"{s['pi']},{s['si']}"]
    if i>0: put(sfx,whoosh(.45),s['s']-.22,.12)
    sn=s.get('snap')
    if sn:
        put(sfx,snapclick(),sn,.9)
        if b in('in',): put(sfx,freeze(),sn,.35)
        if b=='out': put(sfx,unfreeze(),sn,.3)
    d=s['e']-s['s']
    if a=='wake':
        for k in range(int(d/.25)):
            if k%2==0: put(sfx,beep(),s['s']+k*.25,.12)
    if a=='storm':
        for k in range(int(d/2.6)+1): put(sfx,boom(),s['s']+k*2.6,.5)
    if a=='goldbolt' and sn: put(sfx,boom(),s['s'],.4)
    if a=='danger': put(sfx,horn(),s['s']+d*.5,.35)
    if a=='home': 
        for k in range(4): put(sfx,crunch(),s['s']+d*.7+k*.3,.25)
    if a=='sister':
        for k in range(int(d/.9)): put(sfx,crunch(),s['s']+.3+k*.9,.18)
    if a=='cta': put(sfx,pop(),s['s']+2.45,.5)
    if a in('statues','frozenplaza','space','sink','touch'): put(sfx,shimmer_pad*np.minimum(1,tt(2.0)/.3),s['s'],.08)
fo=int(3*SR); mus[-fo:]*=np.linspace(1,0,fo).astype(np.float32)
def w(n,b):
    with wave.open(n,'wb') as fh: fh.setnchannels(1);fh.setsampwidth(2);fh.setframerate(SR);fh.writeframes((np.clip(b,-1,1)*32767).astype(np.int16).tobytes())
sfx=np.tanh(sfx*0.8)*0.85; w('music.wav',mus); w('sfx.wav',sfx); print('ok',np.abs(mus).max(),np.abs(sfx).max())
