import json, re, subprocess, numpy as np, wave, os
from script import SEG
SR=44100; FPS=30; END=15.0; GAP=0.45
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).copy()
def gaps(f,L):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-35dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    ss=[float(v) for v in re.findall(r'silence_start: (-?[0-9.]+)',o)]; se=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',o)]
    return [((a+b)/2,b-a) for a,b in zip(ss,se) if a>0.2 and b<L-0.1]
clean=lambda t: re.sub(r'\[[^\]]*\]\s*|<[^>]*>\s*','',t)
segs=[]; audio=[]; T=0.3
for c in [c for c in range(7) if os.path.exists(f"ch{c:02d}.mp3")]:
    S=[s for s in SEG if s[2]==c]; f=f'ch{c:02d}.mp3'; x=load(f); L=len(x)/SR; G=gaps(f,L)
    w=[len(clean(s[3])) for s in S]; cum=np.cumsum(w)/sum(w); edges=[0.0]
    for i in range(len(S)-1):
        exp=L*cum[i]; cand=[g for g in G if abs(g[0]-exp)<3.0]
        b=max(cand,key=lambda g:g[1]-abs(g[0]-exp)*0.15)[0] if cand else exp
        print(c,S[i+1][0],'exp',round(exp,2),'->',round(b,2)); edges.append(b)
    edges.append(L)
    for i,s in enumerate(S):
        sid,title,_,txt=s
        if sid=='end': T+=0.4
        a0,a1=edges[i],edges[i+1]; d=a1-a0
        piece=x[int(a0*SR):int(a1*SR)]; audio.append((T,piece))
        rs=[q for q in re.split(r'(?<=[.!؟?])\s+',txt) if clean(q).strip()]; sents=[clean(q) for q in rs]; ct=' '.join(sents)
        moods=[];cur='happy'
        for q in rs:
            m=re.findall(r'\[([a-z]+)',q)
            if m: cur=m[0]
            moods.append(cur)
        pos=0; bts=[]
        for q in sents:
            exp=d*pos/len(ct); cand=[g[0]-a0 for g in G if a0<g[0]<a1 and abs(g[0]-a0-exp)<0.9]
            v=round(T+(min(cand,key=lambda v:abs(v-exp)) if cand and pos>0 else exp),3)
            if bts and v<bts[-1]+0.6: v=round(max(T+exp,bts[-1]+0.6),3)
            bts.append(v); pos+=len(q)+1
        segs.append({'id':sid,'kind':'intro' if sid=='cold' else 'end' if sid=='end' else 'cta' if sid=='cta' else 'item','title':title,'s':round(T,3),'e':round(T+d,3),'beats':bts,'sents':sents,'moods':moods})
        T+=d
        if sid not in('cold','end'): T+=GAP
segs.append({'id':'endscreen','kind':'endscreen','s':round(T,3),'e':round(T+END,3)}); T+=END
v=np.zeros(int(T*SR)+SR,np.float32)
for t0,p in audio: i=int(t0*SR); v[i:i+len(p)]+=p
v=v/np.max(np.abs(v))*0.9
with wave.open('voice.wav','wb') as fh: fh.setnchannels(1);fh.setsampwidth(2);fh.setframerate(SR);fh.writeframes((v*32767).astype(np.int16).tobytes())
fr=SR//FPS; n=len(v)//fr; amp=np.sqrt(np.mean(v[:n*fr].reshape(n,fr)**2,axis=1)); amp=np.clip(amp/np.percentile(amp[amp>0.01],95),0,1)
json.dump({'segs':segs,'amp':[round(float(a),2) for a in amp],'laughs':[],'total':round(T,2),'fps':FPS},open('tl.json','w'),ensure_ascii=False)
print('total',round(T,1),'s =',round(T/60,2),'min')
