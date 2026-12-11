import json,re,subprocess,numpy as np,wave
P=json.load(open('paras.json')); SR=44100; LEAD=0.35; TAIL=8.0
def clean(s): return re.sub(r'[^\w]','',s)
L=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','full.mp3'],capture_output=True,text=True).stdout)
out=subprocess.run(['ffmpeg','-hide_banner','-i','full.mp3','-af','silencedetect=noise=-30dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
ss=[float(v) for v in re.findall(r'silence_start: (-?[0-9.]+)',out)]; se=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',out)]
gaps=[((a+b)/2,b-a) for a,b in zip(ss,se) if a>0.2 and b<L-0.1]
full=''.join(clean(p.replace('|','').replace('*','')) for p in P); N=len(full)
# positions (char index) of paragraph starts, cuts, snaps
marks=[]; pos=0
for pi,p in enumerate(P):
    marks.append(('para',pos,pi))
    for ch in re.split(r'([|*])',p):
        if ch=='|': marks.append(('cut',pos,pi))
        elif ch=='*': marks.append(('snap',pos,pi))
        else: pos+=len(clean(ch))
def snapgap(t,tol):
    c=[g for g in gaps if abs(g[0]-t)<tol]
    return min(c,key=lambda g:abs(g[0]-t)-0.3*g[1])[0] if c else t
res=[]
for j,(k,c,pi) in enumerate(marks):
    t=L*c/N
    prev=res[-1] if res else None
    if k=='para': t=0 if c==0 else snapgap(t,2.5)
    elif k=='cut':
        if prev and prev[0]=='snap' and marks[j-1][1]==c: t=prev[1]-LEAD+0.12
        else: t=snapgap(t,1.5)
    else:
        lo=t-0.4
        if prev and c-marks[j-1][1]<=7 and prev[0] in('cut','para'): lo=prev[1]-LEAD+0.35
        g=[x for x in gaps if lo<x[0]<lo+1.4]; t=(g[0][0]-0.05) if g else lo+0.25
    if prev: t=max(t,prev[1]-LEAD+0.05)
    res.append((k,round(t+LEAD,3),pi))
T=L+LEAD+TAIL
# build shots
shots=[]; 
bounds=[r for r in res if r[0] in('para','cut')]
for i,(k,t,pi) in enumerate(bounds):
    e=bounds[i+1][1] if i+1<len(bounds) else T
    shots.append({'s':0 if i==0 else t,'e':e,'pi':pi})
for k,t,pi in res:
    if k=='snap':
        sh=[s for s in shots if s['s']<=t<s['e']][0]; sh['snap']=t
# shot index within paragraph
from collections import Counter
cnt=Counter()
for s in shots: s['si']=cnt[s['pi']]; cnt[s['pi']]+=1
x=subprocess.run(['ffmpeg','-v','error','-i','full.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(x,np.float32); v=np.zeros(int(T*SR),np.float32); i0=int(LEAD*SR); v[i0:i0+len(x)]=x; v=v/np.max(np.abs(v))*0.9
with wave.open('voice.wav','wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((v*32767).astype(np.int16).tobytes())
json.dump({'shots':shots,'total':round(T,3)},open('tl.json','w'),ensure_ascii=False)
for s in shots: print(s)
print('total',T)
