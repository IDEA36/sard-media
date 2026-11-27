import numpy as np, wave, json
from scipy.signal import butter, lfilter
tl=json.load(open('tl.json')); S=tl['sent']; TOT=tl['total']; SR=44100; N=int(SR*TOT); rng=np.random.default_rng(9)
mus=np.zeros(N); sfx=np.zeros(N)
lp=lambda x,f: lfilter(*butter(2,f/(SR/2)),x); hp=lambda x,f: lfilter(*butter(2,f/(SR/2),'high'),x); bp=lambda x,a,b: lfilter(*butter(2,[a/(SR/2),b/(SR/2)],'band'),x)
tt=lambda d: np.arange(int(d*SR))/SR
def put(buf,sig,t,g=1.):
    i=int(t*SR)
    if i>=N or i<0: return
    s=sig[:N-i]; buf[i:i+len(s)]+=s*g
f=lambda m:440*2**((m-69)/12)
beat=60/104; bar=4*beat; ch=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]]
for b in range(int(TOT/bar)+1):
    c=ch[b%4]; x=tt(bar+.3); s=sum(np.sin(2*np.pi*f(m)*x)+.3*np.sin(2*np.pi*f(m+12)*x) for m in c)
    e=np.minimum(1,x/.5)*np.minimum(1,(bar+.3-x)/.4); put(mus,lp(s*e,900),b*bar,.03); put(mus,np.sin(2*np.pi*f(c[0]-12)*x)*e,b*bar,.06)
for k in range(int(TOT/(beat/2))):
    t0=k*beat/2; c=ch[int(t0/bar)%4]; m=[c[0],c[2],c[1],c[2]][k%4]+12; x=tt(.3); put(mus,np.sin(2*np.pi*f(m)*x)*np.exp(-x*14),t0,.035)
kx=tt(.3); kick=np.sin(2*np.pi*(48+80*np.exp(-kx*35))*kx)*np.exp(-kx*10); hx=tt(.05); hat=hp(rng.standard_normal(len(hx)),8000)*np.exp(-hx*80)
for k in range(int(TOT/beat)):
    t0=k*beat
    if .3<t0<TOT-3: put(mus,kick,t0,.15); put(mus,hat,t0+beat/2,.025)
fo=int(3*SR); mus[-fo:]*=np.linspace(1,0,fo)
def whoosh(d=.45):
    x=tt(d); n=rng.standard_normal(len(x)); o=np.zeros_like(x); K=40
    for j in range(K):
        a,b2=j*len(x)//K,(j+1)*len(x)//K; fc=500+3000*j/K; o[a:b2]=bp(n,fc*.6,fc*1.4)[a:b2]
    return o*np.sin(np.pi*np.linspace(0,1,len(x)))**1.5
def thud():
    x=tt(.5); return np.sin(2*np.pi*(60+90*np.exp(-x*25))*x)*np.exp(-x*9)
def pop(fr=900):
    x=tt(.14); return np.sin(2*np.pi*fr*(1+1.2*np.exp(-x*40))*x)*np.exp(-x*32)
def ding(fr=1318):
    x=tt(1.); return (np.sin(2*np.pi*fr*x)+.4*np.sin(2*np.pi*fr*2.01*x))*np.exp(-x*4)
def buzz(d=1.5):
    x=tt(d); s=np.sign(np.sin(2*np.pi*(520+30*np.sin(2*np.pi*7*x))*x)); return lp(s,2500)*np.minimum(1,x/.2)*np.minimum(1,(d-x)/.3)
def tick():
    x=tt(.025); return np.sin(2*np.pi*2600*x)*np.exp(-x*220)
st=[0]+[s['s']-.1 for s in S[1:]]
def shutter():
    o=np.zeros(int(.5*SR))
    for k in range(8):
        x=tt(.03); c=hp(rng.standard_normal(len(x)),3000)*np.exp(-x*150); i=int(k*.04*SR); o[i:i+len(c)]+=c
    return o
def static(d=.4):
    x=tt(d); return hp(rng.standard_normal(len(x)),1500)*np.sign(np.sin(2*np.pi*12*x))*.6
def riser(d=.6):
    x=tt(d); return np.sin(2*np.pi*np.cumsum(np.linspace(300,1400,len(x)))/SR)*np.linspace(0,1,len(x))*.5
def flipsnd():
    x=tt(.18); return bp(rng.standard_normal(len(x)),800,3000)*np.exp(-x*25)
TRS={1:(whoosh(.4),.2),2:(pop(600),.35),3:(riser(.4),.25),4:(thud(),.45),5:(shutter(),.35),6:(flipsnd(),.5),7:(static(.4),.18),8:(whoosh(.6),.22),9:(pop(900),.35),10:(riser(.5),.2),11:(riser(.7),.3)}
for i,(sg,gn) in TRS.items(): put(sfx,sg,st[i]-.05,gn)
A=lambda i,dt,sig,g: put(sfx,sig,st[i]+dt,g)
A(0,2.0,thud(),.4); A(0,2.6,ding(1568),.15)
for k in range(4): A(1,.2+k*.25,pop(500+k*60),.15)
A(1,2.6,thud(),.35)
for k,dt in enumerate([.3,1,1.7]): A(2,dt,pop(700),.3)
A(2,2.8,thud(),.5)
A(3,.8,ding(1568),.3); A(3,3,pop(800),.25)
A(4,.2,pop(1000),.2)
for k in range(12): A(5,.25+k*.13,tick(),.25)
for k in range(3): A(5,1.9+k*.25,pop(900+k*150),.3)
A(6,.8,pop(1200),.25)
for k in range(3): A(6,2.2+k*.2,ding(2093),.12)
for k,dt in enumerate([1.2,2,2.8]): A(7,dt,pop(800+k*100),.3)
for k in range(10): A(8,1.2+k*.18,pop(1300+k*40),.15)
A(8,2.6,ding(1760),.3)
A(9,1.6,thud(),.4)
A(10,4.2,whoosh(.6),.25); A(10,4.6,ding(1318),.3)
A(11,1.3,pop(1200),.35); A(11,1.35,ding(1568),.2); A(11,2.55,pop(1400),.35); A(11,2.6,ding(2093),.25)
for n,b in (('music.wav',mus),('sfx.wav',sfx)):
    with wave.open(n,'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(b,-1,1)*32767).astype(np.int16).tobytes())
print('ok')
