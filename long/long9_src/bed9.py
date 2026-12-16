import numpy as np, wave, json
from scipy.signal import butter, lfilter
tl=json.load(open('tl.json')); EV=json.load(open('events.json')); TOT=tl['total']; SR=44100; N=int(SR*TOT); rng=np.random.default_rng(7)
mus=np.zeros(N); sfx=np.zeros(N)
lp=lambda x,f: lfilter(*butter(2,f/(SR/2)),x); hp=lambda x,f: lfilter(*butter(2,f/(SR/2),'high'),x); bp=lambda x,a,b: lfilter(*butter(2,[a/(SR/2),b/(SR/2)],'band'),x)
tt=lambda d: np.arange(int(d*SR))/SR
def put(buf,sig,t,g=1.):
    i=int(t*SR)
    if i>=N or i<0: return
    s=sig[:N-i]; buf[i:i+len(s)]+=s*g
f=lambda m:440*2**((m-69)/12)
# adventure bed: D dorian-ish, 96 bpm, pad + plucked arp + soft drum
beat=60/96; bar=4*beat; ch=[[50,57,62,65],[48,55,60,64],[46,53,58,62],[48,55,60,67]]
for b in range(int(TOT/bar)+1):
    c=ch[b%4]; x=tt(bar+.4); e=np.minimum(1,x/.6)*np.minimum(1,(bar+.4-x)/.5)
    s=sum(np.sin(2*np.pi*f(m)*x+.3*np.sin(2*np.pi*.5*x))+.25*np.sin(2*np.pi*f(m+12)*x*1.003) for m in c)
    put(mus,lp(s*e,1100),b*bar,.025); put(mus,np.sin(2*np.pi*f(c[0]-12)*x)*e,b*bar,.07)
for k in range(int(TOT/(beat/2))):
    t0=k*beat/2; c=ch[int(t0/bar)%4]; m=[c[1],c[2],c[3],c[2],c[1]+12,c[2],c[3],c[2]][k%8]+12; x=tt(.4)
    put(mus,(np.sin(2*np.pi*f(m)*x)+.3*np.sin(4*np.pi*f(m)*x))*np.exp(-x*9),t0,.028)
kx=tt(.35); kick=np.sin(2*np.pi*(45+90*np.exp(-kx*30))*kx)*np.exp(-kx*9); hx=tt(.06); hat=hp(rng.standard_normal(len(hx)),7000)*np.exp(-hx*70)
sx=tt(.2); snare=(hp(rng.standard_normal(len(sx)),1500)*.6+np.sin(2*np.pi*190*sx))*np.exp(-sx*18)
for k in range(int(TOT/beat)):
    t0=k*beat
    if 1<t0<TOT-15: put(mus,kick,t0,.12 if k%2==0 else .07); put(mus,hat,t0+beat/2,.02)
    if 1<t0<TOT-15 and k%4==2: put(mus,snare,t0,.035)
def whoosh(d=.45):
    x=tt(d); n=rng.standard_normal(len(x)); o=np.zeros_like(x); K=40
    for j in range(K):
        a,b2=j*len(x)//K,(j+1)*len(x)//K; fc=400+3000*j/K; o[a:b2]=bp(n,fc*.6,fc*1.4)[a:b2]
    return o*np.sin(np.pi*np.linspace(0,1,len(x)))**1.5
def boom(d=2.5):
    x=tt(d); return (np.sin(2*np.pi*(35+70*np.exp(-x*6))*x)*np.exp(-x*2.2)+lp(rng.standard_normal(len(x)),400)*np.exp(-x*3)*.8)
def hit():
    x=tt(.8); return np.sin(2*np.pi*(55+120*np.exp(-x*20))*x)*np.exp(-x*6)+hp(rng.standard_normal(len(x)),2000)*np.exp(-x*25)*.4
def popf(fr=900):
    x=tt(.14); return np.sin(2*np.pi*fr*(1+1.2*np.exp(-x*40))*x)*np.exp(-x*30)
def twinkle():
    o=np.zeros(int(.9*SR))
    for k,m in enumerate([88,95,100,107]):
        x=tt(.5); put_i=int(k*.09*SR); s=np.sin(2*np.pi*f(m)*x)*np.exp(-x*9); o[put_i:put_i+len(s)]+=s[:len(o)-put_i]
    return o
def tick():
    x=tt(.025); return np.sin(2*np.pi*2600*x)*np.exp(-x*220)
def wind(d=3.):
    x=tt(d); return bp(rng.standard_normal(len(x)),300,1400)*np.sin(np.pi*np.linspace(0,1,len(x)))*(.6+.4*np.sin(2*np.pi*.7*x))
def glass():
    o=np.zeros(int(1.2*SR))
    for k in range(30):
        x=tt(.3); fr=2500+rng.random()*5000; s=np.sin(2*np.pi*fr*x)*np.exp(-x*(20+rng.random()*30)); i=int(rng.random()*.6*SR); o[i:i+len(s)]+=s*.5
    o[:int(.05*SR)]+=hp(rng.standard_normal(int(.05*SR)),3000)
    return o
def fire_s(d=1.8):
    x=tt(d); return lp(rng.standard_normal(len(x)),900)*np.minimum(1,x/.8)*np.exp(-np.maximum(0,x-1.2)*5)*1.2+whoosh(d)*.6
def riser(d=1.):
    x=tt(d); return bp(rng.standard_normal(len(x)),800,5000)*(x/d)**2
for t,k in EV:
    if k=='cut': put(sfx,whoosh(.3),t-.12,.05)
    elif k=='chapter': put(sfx,riser(.8),t-.8,.12); put(sfx,hit(),t,.35); put(sfx,whoosh(.5),t,.12)
    elif k=='boom': put(sfx,boom(),t,.9); put(sfx,hit(),t,.6)
    elif k=='fire': put(sfx,fire_s(),t,.35)
    elif k=='hit': put(sfx,hit(),t,.35)
    elif k=='punch': put(sfx,whoosh(.25),t-.1,.12); put(sfx,hit(),t,.2)
    elif k=='rumble': put(sfx,boom(1.2),t,.35)
    elif k=='glass': put(sfx,glass(),t,.35)
    elif k=='twinkle': put(sfx,twinkle(),t,.12)
    elif k=='swoosh': put(sfx,whoosh(1.),t,.1)
    elif k=='pin': put(sfx,popf(600),t+.3,.25)
    elif k=='wind': put(sfx,wind(),t,.05)
    elif k=='stk': put(sfx,popf(700),t,.3); put(sfx,hit(),t,.25)
    elif k=='count':
        for j in range(12): put(sfx,tick(),t+j*.09,.25)
        put(sfx,popf(1200),t+1.1,.2)
    elif k=='type':
        for j in range(8): put(sfx,tick(),t+j*.06,.2)
    elif k=='pop': put(sfx,popf(950),t,.12)
    elif k=='end': pass
mus[-int(3*SR):]*=np.linspace(1,0,int(3*SR))
def w(name,x):
    x=np.clip(x,-1,1)
    with wave.open(name,'wb') as fh: fh.setnchannels(1);fh.setsampwidth(2);fh.setframerate(SR);fh.writeframes((x*32767).astype(np.int16).tobytes())
w('mus.wav',mus/ max(1e-6,np.abs(mus).max())*.9); w('sfx.wav',sfx/max(1e-6,np.abs(sfx).max())*.9)
print('bed ok',TOT)
