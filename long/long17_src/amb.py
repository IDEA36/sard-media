import numpy as np, json, wave
from scipy.signal import butter, sosfilt
SR=44100; rng=np.random.default_rng(7)
tl=json.load(open('tl.json')); T=tl['total']; N=int(T*SR)+SR; S=json.load(open('shots.json'))
out=np.zeros(N,np.float32)
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'bandpass',fs=SR,output='sos'),x).astype(np.float32)
def add(x,t0,g=1):
    i=int(max(0,t0)*SR); x=x[:max(0,N-i)]; out[i:i+len(x)]+=x*g
def fade(x,f=.25):
    n=min(int(f*SR),len(x)//2); x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n); return x
def noise(d): return rng.standard_normal(int(d*SR)).astype(np.float32)
def wind(d): y=bp(noise(d),250,900); t=np.arange(len(y))/SR; return y*(.6+.4*np.sin(t*.7+rng.random()*6))*.05
def water(d): y=bp(noise(d),900,4000); t=np.arange(len(y))/SR; return y*(.5+.5*np.abs(np.sin(t*9+np.sin(t*3))))*.025
def rain(d):
    y=bp(noise(d),1500,9000)*.05
    for _ in range(int(d*25)):
        i=rng.integers(0,len(y)-800); n=600; t=np.arange(n)/SR; y[i:i+n]+=np.sin(2*np.pi*rng.uniform(2500,5000)*t)*np.exp(-t*120)*.04
    return y
def birds(d):
    y=np.zeros(int(d*SR),np.float32)
    for _ in range(int(d*1.4)):
        i=rng.integers(0,max(1,len(y)-SR)); f0=rng.uniform(2500,4500)
        for c in range(rng.integers(2,5)):
            n=int(.07*SR); t=np.arange(n)/SR; fr=f0+rng.uniform(-600,900)*t/.07
            j=i+int(c*.11*SR)
            if j+n<len(y): y[j:j+n]+=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.sin(np.pi*t/.07)*.035
    return y
def crickets(d):
    t=np.arange(int(d*SR))/SR; return (np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0.3)*(np.sin(2*np.pi*.9*t)>0)*.012).astype(np.float32)
def drone(d):
    t=np.arange(int(d*SR))/SR; return ((np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*82.5*t))*.05*(1-np.exp(-t*2))).astype(np.float32)
def whoosh(g=1):
    d=rng.uniform(.3,.5); y=noise(d); t=np.arange(len(y))/SR; lo=rng.uniform(300,700)
    y=bp(y,lo,lo*5)*np.sin(np.pi*t/d)**2; return y*.09*g
def boom(): t=np.arange(int(1.2*SR))/SR; return (np.sin(2*np.pi*(48+30*np.exp(-t*8))*t)*np.exp(-t*3.5)*.35).astype(np.float32)
def ticks(d=.9):
    y=np.zeros(int(d*SR),np.float32)
    for k in range(int(d*14)):
        i=int(k/14*SR); n=300; tt=np.arange(n)/SR; y[i:i+n]+=np.sin(2*np.pi*(1800+k*40)*tt)*np.exp(-tt*300)*.05
    return y
def steps(d):
    y=np.zeros(int(d*SR),np.float32)
    for k in range(int(d*1.6)):
        i=int(k/1.6*SR)+int(.3*SR); n=int(.25*SR); tt=np.arange(n)/SR
        if i+n<len(y): y[i:i+n]+=bp(noise(.25),60,400)*np.exp(-tt*18)*.5
    return y
def gurgle(d):
    y=bp(noise(d),200,1200); t=np.arange(len(y))/SR; return y*(.5+.5*np.sin(t*14))*.04*np.minimum(1,t/1.5)

def hum(d): t=np.arange(int(d*SR))/SR; return (bp(noise(d),80,300)*.6+np.sin(2*np.pi*60*t).astype(np.float32)*.01)*.5
def drips(d):
    y=np.zeros(int(d*SR),np.float32)
    for k in range(int(d*1.5)):
        i=int((k/1.5+.2)*SR); n=int(.08*SR); tt=np.arange(n)/SR
        if i+n<len(y): y[i:i+n]+=np.sin(2*np.pi*(900-3000*tt)*tt)*np.exp(-tt*60)*.12
    return y
def clinks(d):
    y=np.zeros(int(d*SR),np.float32)
    for k in range(int(d*.8)):
        i=int(rng.uniform(0,max(.1,d-.5))*SR); n=int(.4*SR); tt=np.arange(n)/SR
        if i+n<len(y): y[i:i+n]+=(np.sin(2*np.pi*3200*tt)+.5*np.sin(2*np.pi*5100*tt))*np.exp(-tt*14)*.04
    return y
def road(d): return bp(noise(d),60,500)*.12
def fizz(d): y=bp(noise(d),3000,10000); t=np.arange(len(y))/SR; return y*(.5+.5*(rng.random(len(y))>.97))*.05
def tickt(d):
    y=np.zeros(int(d*SR),np.float32)
    for k in range(int(d*2)):
        i=int(k/2*SR); n=400; tt=np.arange(n)/SR
        if i+n<len(y): y[i:i+n]+=np.sin(2*np.pi*(2500 if k%2 else 1900)*tt)*np.exp(-tt*400)*.07
    return y
def snap(): n=int(.15*SR); tt=np.arange(n)/SR; return (bp(noise(.15),1500,7000)*np.exp(-tt*60)*1.2).astype(np.float32)
def room(d): return bp(noise(d),200,1500)*.018
def sneezeS():
    n=int(.5*SR); tt=np.arange(n)/SR; y=bp(noise(.5),500,6000)*np.exp(-np.maximum(0,tt-.08)*12)*(tt>.05)
    inh=bp(noise(.5),300,2000)*(tt<.08)*tt/.08*.3; return ((y+inh)*.5).astype(np.float32)

def meow():
    n=int(.55*SR);t=np.arange(n)/SR;f=520+380*np.sin(np.pi*t/.55)-200*t;ph=2*np.pi*np.cumsum(f)/SR
    y=(np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph))*np.sin(np.pi*t/.55)**1.5;return (bp(y.astype(np.float32),300,4000)*.12).astype(np.float32)
def caw():
    y=np.zeros(int(1.1*SR),np.float32)
    for k in range(2):
        n=int(.28*SR);t=np.arange(n)/SR;ph=2*np.pi*np.cumsum(700-300*t)/SR;c=np.sign(np.sin(ph))*(1+.5*np.sin(2*np.pi*90*t))*np.sin(np.pi*t/.28)
        i=int(k*.42*SR);y[i:i+n]+=bp(c.astype(np.float32),500,3000)*.06
    return y
def buzz(d):
    t=np.arange(int(d*SR))/SR;f=220+12*np.sin(t*5);ph=2*np.pi*np.cumsum(f)/SR;return (bp(np.sign(np.sin(ph)).astype(np.float32),180,2500)*.012*(.6+.4*np.sin(t*1.3))).astype(np.float32)
def chirp():
    y=np.zeros(int(1*SR),np.float32)
    for k in range(3):
        n=int(.16*SR);t=np.arange(n)/SR;f=5000+3000*np.sin(t*40+k);y[int(k*.2*SR):int(k*.2*SR)+n]+=np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.16)*.03
    return y
def rumble(d):
    t=np.arange(int(d*SR))/SR;return (np.sin(2*np.pi*(38+6*np.sin(t*2))*t)*np.sin(np.pi*t/d)*.25).astype(np.float32)
WATERY=('lake','hippo','walk','kid','sahara','plant','aqua')
prev=None
for i,(s,e,tpl,fx,kt) in enumerate(S):
    d=e-s+.5
    if d<=.3: continue
    k=''
    # ambience bed (everyday objects episode)
    if tpl=='quest': add(fade(drone(d)),s)
    elif tpl in('bed','catKitchen'): add(fade(room(d)),s); add(fade(birds(d)),s,.5)
    elif tpl=='catTalk': add(meow(),kt+.1,.8)
    elif tpl=='ants': add(fade(fizz(d)),s,.25); add(fade(room(d)),s,.7)
    elif tpl in('yard','masks'): add(fade(birds(d)),s,.6); add(caw(),kt+.1,.7)
    elif tpl in('garden','danceMap'): add(fade(buzz(d)),s,.8); add(fade(birds(d)),s,.5)
    elif tpl in('farm','faces'): add(fade(wind(d)),s,.8); add(fade(birds(d)),s,.6)
    elif tpl in('sea','whistle'): add(fade(water(d)),s,1.3); add(chirp(),kt+.2,.7)
    elif tpl in('zoo','feetPhone'): add(fade(crickets(d)),s,1.2); add(rumble(min(d,3)),kt,.9)
    elif tpl in('clockBig',): add(tickt(d),s)
    if tpl=='phoneBig' and kt<e: add(ticks(.4),kt,.7)
    # transition accents (varied, not a pop)
    if tpl in('clue','date') or (tpl=='word' and i%5==0): add(boom(),kt-.05)
    elif tpl=='num': add(ticks(),kt)
    if tpl!=prev or i%2==0: add(whoosh(.8 if tpl==prev else 1),s-.2)
    prev=tpl
out=np.clip(out,-1,1)
with wave.open('amb.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes())
print('amb ok')
