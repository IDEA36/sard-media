# procedural epic/energetic score, unique seed per video
import numpy as np, json, wave, sys
SR=44100; rng=np.random.default_rng(int(sys.argv[1]) if len(sys.argv)>1 else 12)
tl=json.load(open('tl.json')); T=tl['total']; N=int(T*SR)+SR
BPM=124; beat=60/BPM; s16=beat/4
key=50  # D
prog=[[0,3,7],[-4,0,3],[-2,2,5],[-5,-2,2]]  # i VI VII v (D minor epic)
f=lambda m:440*2**((m-69)/12)
out=np.zeros(N,np.float32)
def env(n,a,d,s=0.0,r=0.0):
    t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4));return e*np.exp(-t/d)*(1-s)+s*e
def saw(fr,n,det=0):
    t=np.arange(n)/SR;y=0
    for d in (-det,0,det): y=y+2*((t*fr*(1+d))%1)-1
    return y/3
def lp(x,a):  # one-pole lowpass
    from scipy.signal import lfilter; return lfilter([a],[1,a-1],x).astype(np.float32)
def add(x,t0):
    i=int(t0*SR);
    if i>=N:return
    x=x[:N-i];out[i:i+len(x)]+=x
bar=beat*4; nb=int(T/bar)+1
# section intensity from segments (build/drop)
def inten(t):
    for s in tl['segs']:
        if s['s']<=t<s['e']:
            return {'intro':1.0,'cta':.6,'end':.8,'endscreen':.9}.get(s['kind'],.85 if s['id'] not in('quiz','why','water') else .65)
    return .8
# cache notes
for b in range(nb):
    t0=b*bar; ch=prog[b%4]; I=inten(t0)
    # ostinato strings 16ths
    pat=[0,2,1,2,0,2,1,2,0,2,1,2,0,1,2,1]
    for k in range(16):
        m=key+12+ch[pat[k]]+(12 if (b//8)%2 and k%4==3 else 0); n=int(s16*SR*.9)
        add(lp(saw(f(m),n,.004),.18)*env(n,.004,.09)*.10*I,t0+k*s16)
    # pad
    n=int(bar*SR)
    pad=sum(saw(f(key+ch[j]),n,.006) for j in range(3))/3
    add(lp(pad,.05)*env(n,.3,9,1)*.07,t0)
    # bass
    for k in range(8):
        n=int(beat/2*SR*.85); add(lp(saw(f(key-12+ch[0]),n),.12)*env(n,.003,.15)*.16*I,t0+k*beat/2)
    # taiko/kick
    for k,(v,acc) in enumerate([(1,1),(0,0),(.6,0),(0,0),(1,1),(0,0),(.7,1),(.5,0)]):
        if v and I>.5:
            n=int(.5*SR);t=np.arange(n)/SR;fr=55+90*np.exp(-t*30)
            y=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*7)
            add((y*.42*v*I).astype(np.float32),t0+k*beat/2)
    # snare/clap on 2,4
    for k in (1,3):
        n=int(.25*SR);y=rng.standard_normal(n).astype(np.float32);y=y-lp(y,.1);add(y*env(n,.001,.06)*.13*I,t0+k*beat)
    # hats
    for k in range(8):
        n=int(.05*SR);y=rng.standard_normal(n).astype(np.float32);y=y-lp(y,.6);add(y*env(n,.001,.012)*.06*I,t0+k*beat/2+beat/4)
    # brass stab every 4 bars
    if b%4==0:
        n=int(beat*1.5*SR);y=sum(saw(f(key+ch[j]),n,.003) for j in range(3))/3;add(lp(y,.25)*env(n,.02,.5)*.12*I,t0)
# risers + impacts at segment starts
for s in tl['segs']:
    if s['kind'] in('item','cta','end'):
        n=int(1.2*SR);t=np.arange(n)/SR;y=rng.standard_normal(n).astype(np.float32);y=(lp(y,.08)*(1-t/1.2)+(y-lp(y,.3))*(t/1.2))*(t/1.2)**2*.12;add(y,s['s']-1.2)
        n=int(1.5*SR);t=np.arange(n)/SR;y=np.sin(2*np.pi*45*t)*np.exp(-t*3)*.25;add(y.astype(np.float32),s['s'])
# fade out end
fo=int(3*SR);e=int(T*SR);out[e-fo:e]*=np.linspace(1,0,fo);out[e:]=0
fi=int(1.0*SR);out[:fi]*=np.linspace(0,1,fi)
out=np.tanh(out*1.3)/1.3
with wave.open('music.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out/np.abs(out).max()*.9*32767).astype(np.int16).tobytes())
print('music',T)
