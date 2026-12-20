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
def crowd(d,g=1):
    y=bp(noise(d),300,2500); t=np.arange(len(y))/SR; return y*(.7+.3*np.sin(t*.9+rng.random()*6))*.035*g
def roar(d=3.0):
    y=bp(noise(d),250,3000); t=np.arange(len(y))/SR; return y*np.minimum(1,t/.25)*np.exp(-t*.6)*.22
def whistle(d=.9):
    t=np.arange(int(d*SR))/SR; f=2900+60*np.sin(2*np.pi*35*t); return (np.sin(2*np.pi*f*t)*.09*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)).astype(np.float32)
def kick(): t=np.arange(int(.15*SR))/SR; return (np.sin(2*np.pi*(90+60*np.exp(-t*40))*t)*np.exp(-t*30)*.35+bp(noise(.15),800,3000)*np.exp(-t*50)*.15).astype(np.float32)
def room(d): y=bp(noise(d),150,600); return y*.012
prev=None
for i,(s,e,tpl,fx,kt,u1) in enumerate(S):
    d=e-s+.5
    if d<=.3: continue
    if tpl in('play','stadium','score'): add(fade(crowd(d,1.4 if 'fans' in fx else 1)),s)
    elif tpl=='tv': add(fade(room(d)),s); add(fade(crowd(d,.35)),s)
    elif tpl=='quest': add(fade(drone(d)),s)
    else: add(fade(wind(d)),s,.35)
    if 'conf' in fx: add(roar(),kt)
    if fx.startswith('solo') and u1>=1: add(roar(3.5),s+(e-s)*.8)
    if fx.startswith(('header','pen','long')): add(kick(),s+(e-s)*.4); add(roar(3),s+(e-s)*.65)
    if fx.startswith('solo'):
        for k in range(int((e-s)*2.2)): add(kick()*.35,s+.3+k/2.2)
    if fx.startswith(('whistle','kick')): add(whistle(),s+.3)
    if tpl in('reason','date') or (tpl=='word' and i%5==0): add(boom(),kt-.05)
    elif tpl=='num': add(ticks(),kt)
    if tpl!=prev or i%2==0: add(whoosh(.8 if tpl==prev else 1),s-.2)
    prev=tpl
out=np.clip(out,-1,1)
with wave.open('amb.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes())
print('amb ok')
