import numpy as np, wave
from scipy.signal import butter,lfilter
SR=44100;D=12.0;N=int(SR*D);r=np.random.default_rng(1);t=np.arange(N)/SR
bp=lambda x,a,b:lfilter(*butter(2,[a/(SR/2),b/(SR/2)],'band'),x)
lp=lambda x,f:lfilter(*butter(2,f/(SR/2)),x)
# crowd bed: many filtered noise voices + chant rhythm (claps ~2.2 Hz)
crowd=bp(r.standard_normal(N),250,2500)*0.5+bp(r.standard_normal(N),600,4000)*0.3
env=0.55+0.15*np.sin(2*np.pi*.3*t)
crowd*=env
claps=np.zeros(N)
for k in range(int(6.4*2.2)):
    i=int((0.3+k/2.2)*SR); L=int(.06*SR); claps[i:i+L]+=bp(r.standard_normal(L),800,5000)*np.exp(-np.arange(L)/SR*60)*1.4
# drum (tabla-like) with chant
for k in range(int(6.4*1.1)):
    i=int((0.3+k/1.1)*SR); L=int(.3*SR); x=np.arange(L)/SR; claps[i:i+L]+=np.sin(2*np.pi*(70+60*np.exp(-x*20))*x)*np.exp(-x*10)*1.2
out=crowd*0.5+claps*0.6
# whistle 6.0
i=int(6.0*SR);L=int(.7*SR);x=np.arange(L)/SR;out[i:i+L]+=np.sin(2*np.pi*(2900+120*np.sign(np.sin(2*np.pi*28*x)))*x)*0.35*np.minimum(1,x*30)*np.minimum(1,(0.7-x)*20)
# kick 7.2, net swish 7.5
i=int(7.2*SR);L=int(.25*SR);x=np.arange(L)/SR;out[i:i+L]+=np.sin(2*np.pi*(90*np.exp(-x*15)+50)*x)*np.exp(-x*18)*1.0
i=int(7.5*SR);L=int(.6*SR);x=np.arange(L)/SR;out[i:i+L]+=bp(r.standard_normal(L),2000,9000)*np.exp(-x*7)*0.9
# huge roar from 7.5
i=int(7.5*SR);L=N-i;x=np.arange(L)/SR
roar=(bp(r.standard_normal(L),200,3000)+bp(r.standard_normal(L),500,6000)*.6)*np.minimum(1,x*3)*(1.6+0.3*np.sin(2*np.pi*.5*x))
out[i:]+=roar*0.6
out[-int(.8*SR):]*=np.linspace(1,0,int(.8*SR))
out/=np.abs(out).max()*1.05
with wave.open('a.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((out*32767).astype(np.int16).tobytes())
