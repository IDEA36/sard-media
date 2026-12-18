import json, numpy as np, wave
from scipy.signal import butter, lfilter
SR=44100; tl=json.load(open('tl.json')); ev=json.load(open('events.json')); T=tl['total']; N=int(T*SR)+SR
r=np.random.default_rng(7); out=np.zeros(N)
def bp(x,a,b): return lfilter(*butter(2,[a/(SR/2),b/(SR/2)],'band'),x)
def lp(x,f): return lfilter(*butter(2,f/(SR/2)),x)
def hp(x,f): return lfilter(*butter(2,f/(SR/2),'high'),x)
def put(t,x,g=1.0):
    i=int(t*SR); j=min(N,i+len(x));
    if i<N and j>i: out[i:j]+=x[:j-i]*g
def env(L,a=.3,rl=.4):
    e=np.ones(L); A=min(L,int(a*SR)); R=min(L,int(rl*SR)); e[:A]=np.linspace(0,1,A); e[L-R:]*=np.linspace(1,0,R); return e
def noise(L): return r.standard_normal(L)
def crowd(L,lvl=1.0,muff=False):
    x=bp(noise(L),300,2200)*.6+bp(noise(L),700,3500)*.25
    t=np.arange(L)/SR; x*=0.75+0.25*np.sin(2*np.pi*.23*t+r.random()*6)
    if muff: x=lp(x,600)
    return x*lvl
def drums(L,bpm=120):
    x=np.zeros(L); step=int(SR*60/bpm)
    for i in range(0,L-int(.3*SR),step):
        n=int(.25*SR); tt=np.arange(n)/SR; x[i:i+n]+=np.sin(2*np.pi*(75+50*np.exp(-tt*25))*tt)*np.exp(-tt*12)
    return x
def claps(L,rate=2.0):
    x=np.zeros(L)
    for k in range(int(L/SR*rate)):
        i=int(k/rate*SR)+r.integers(0,800); n=int(.05*SR)
        if i+n<L: x[i:i+n]+=bp(noise(n),900,5000)*np.exp(-np.arange(n)/SR*70)
    return x
def roar(L): t=np.arange(L)/SR; return (bp(noise(L),200,3000)+bp(noise(L),500,6000)*.5)*np.minimum(1,t*4)*np.exp(-t*.25)
def whistle(n=.6):
    L=int(n*SR); t=np.arange(L)/SR; return np.sin(2*np.pi*(2900+150*np.sign(np.sin(2*np.pi*30*t)))*t)*np.minimum(1,t*40)*np.minimum(1,(n-t)*25)
def kick(): L=int(.22*SR); t=np.arange(L)/SR; return np.sin(2*np.pi*(95*np.exp(-t*14)+45)*t)*np.exp(-t*20)+bp(noise(L),1500,5000)*np.exp(-t*80)*.4
def swish(): L=int(.7*SR); t=np.arange(L)/SR; return bp(noise(L),1800,8000)*np.exp(-t*6)
def whoosh(d=.5): L=int(d*SR); t=np.arange(L)/SR; x=noise(L); f=np.sin(np.pi*t/d)**2; return bp(x,400,3000)*f*.6
def hit(): L=int(.9*SR); t=np.arange(L)/SR; return np.sin(2*np.pi*(55+40*np.exp(-t*8))*t)*np.exp(-t*4)+bp(noise(L),100,1200)*np.exp(-t*10)*.5
def horn(d=.5,f=420):
    L=int(d*SR); t=np.arange(L)/SR; x=np.sign(np.sin(2*np.pi*f*t))*.4+np.sin(2*np.pi*f*1.26*t)*.3; return lp(x,2500)*env(L,.02,.05)
def pop_fw():
    L=int(1.2*SR); t=np.arange(L)/SR; return (bp(noise(L),80,1500)*np.exp(-t*9))+bp(noise(L),2000,8000)*np.exp(-t*3)*.15*(r.random(L)<.03)
def birds(L):
    x=np.zeros(L)
    for k in range(int(L/SR*1.5)):
        i=r.integers(0,max(1,L-SR)); n=int(.12*SR); t=np.arange(n)/SR; f=3000+r.random()*1500
        x[i:i+n]+=np.sin(2*np.pi*(f+800*np.sin(2*np.pi*12*t))*t)*np.sin(np.pi*t/.12)*.3
    return x
def room(L): return lp(noise(L),400)*.15
def clink():
    L=int(.3*SR); t=np.arange(L)/SR; return (np.sin(2*np.pi*3100*t)+np.sin(2*np.pi*4700*t)*.6)*np.exp(-t*18)*.3
def tick():
    L=int(.03*SR); return bp(noise(L),2000,6000)*np.exp(-np.arange(L)/SR*150)
for e in ev:
    if e[1]!='shot': continue
    t0,_,ty,arg,fx,txt,d=e; L=int(d*SR)
    if L<=0: continue
    E=env(L,.25,.3)
    if ty=='mg':
        put(t0,crowd(L,.55)*E)
        if arg in('solo','solo2'): put(t0,lp(crowd(L,.5),1800)*E)
        if arg in('kick','whistle','var0','ht','flag'): put(t0+.3,whistle(1.0 if arg in('whistle','ht') else .5),.45)
        if arg=='whistle': put(t0+.4,roar(L),.9); put(t0+1.2,whistle(.6),.4)
        if arg in('pen2','g1d','g2e'): put(t0+d*.5,kick(),.9); put(t0+d*.56,swish(),.7); put(t0+d*.56,roar(int(max(1,d*.5)*SR)),1.0 if arg!='pen2' else .35); put(t0+d*.56,hit(),.6)
        if arg in('pen0','pen1'): put(t0,crowd(L,.4)*E,-0.5)
        if arg in('off1','off2','off3'): put(t0+d*.6,kick(),.8); put(t0+d*.75,swish(),.5); put(t0+d*.75,roar(int(1.2*SR)),.5)
        if arg in('freeze2','freeze3','flag'): put(t0+.2,hit(),.5)
        if arg in('save1','save2'): put(t0+d*.2,kick(),.8); put(t0+d*.38,kick(),.6); put(t0+d*.4,roar(int(1.5*SR)),.6)
        if arg in('attack','siege','siege2','g2c','g2d','g1c','press','block'): 
            for k in range(3): put(t0+.4+k*d/3,kick(),.35)
        if arg=='collide': put(t0+d*.75,hit(),.5)
        if arg=='down': put(t0,crowd(L,.2,True)*E)
    elif ty=='img':
        k=arg.rstrip('2')
        if k in('stadium','fansksa','lusail'):
            put(t0,crowd(L,.5)*E); put(t0,drums(L,118)*E,.35); put(t0,claps(L,1.97)*E,.25)
            if 'conf' in fx: put(t0,roar(L)*E,.7)
            if 'dim' in fx or 'still' in fx: out[int(t0*SR):int(t0*SR)+L]*=0.4
        elif k=='fansarg': put(t0,crowd(L,.5)*E); put(t0,claps(L,2.3)*E,.3)
        elif k in('locker','coachbk','board','tunnel'): put(t0,room(L)*E); put(t0,crowd(L,.25,True)*E)
        elif k=='tv': put(t0,room(L)*E); put(t0,lp(hp(crowd(L,.35),400),3000)*E)
        elif k=='street':
            put(t0,crowd(L,.45)*E)
            for j in range(int(d*2)): put(t0+r.random()*d,horn(.25+r.random()*.6,350+r.random()*200),.35)
            for j in range(int(d*.6)): put(t0+r.random()*d,pop_fw(),.5)
        elif k=='class': put(t0,birds(L)*E); put(t0,room(L)*E,.5)
        elif k=='papers': put(t0,room(L)*E); put(t0+.5,clink(),1); put(t0,bp(noise(int(.4*SR)),1500,7000)*np.exp(-np.arange(int(.4*SR))/SR*8),.25)
        elif k=='trophy': put(t0,crowd(L,.35)*E); put(t0,roar(L)*E,.4)
        elif k=='retro': put(t0,lp(crowd(L,.5),1500)*E); put(t0,(r.random(L)<.002)*r.standard_normal(L)*.2)
    else:
        put(t0,whoosh(.45),.35)
        if arg in('clock','clock2'):
            for j in range(int(d)): put(t0+j,tick(),.6)
        if arg in('score','score11','only'): put(t0,roar(L)*E,.5)
        if arg in('street','holiday'): put(t0,crowd(L,.3)*E)
        if txt.startswith('cnt:'):
            for j in range(12): put(t0+.15+j*.1,tick(),.35)
    if txt.startswith('stk:'): put(t0,hit(),.55)
out=out/np.max(np.abs(out))*0.9
with wave.open('sfx.wav','wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((out*32767).astype(np.int16).tobytes())
print('ok',T)
