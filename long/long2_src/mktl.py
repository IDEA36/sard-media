# build tl.json for the long video: chapters audio ch00.mp3..chNN.mp3 (or a fake timeline with FAKE=1)
import json, os, re, subprocess, numpy as np, wave, sys
d=json.load(open('script.json')); SC=json.load(open('scenes.json'))
SR=44100; GAP=2.4; LEAD=.4; FPS=30
paras=[]; scenes=[]; audio=[]; T=LEAD
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
FAKE=os.environ.get('FAKE')
for ci,c in enumerate(d['chapters']):
    if ci>0:  # chapter title card in a silent gap
        paras.append({'s':round(T,3),'e':round(T+GAP,3),'text':c['t'],'title':1}); scenes.append({'k':'title','kw':c['t'],'sub':f'الفصل {ci}','cam':'zin'}); T+=GAP
    P=c['P']; w=[len(re.sub(r'[^\w]','',p)) for p in P]
    if FAKE:
        L=sum(w)/10.5; x=None
    else:
        f=f'ch{ci:02d}.mp3'; L=dur(f)
        raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
        x=np.frombuffer(raw,np.float32).copy()
        out=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-38dB:d=0.22','-f','null','-'],capture_output=True,text=True).stderr
        ss=[float(v) for v in re.findall(r'silence_start: (-?[0-9.]+)',out)]; se=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',out)]
        gaps=[(a+b)/2 for a,b in zip(ss,se) if a>0.3 and b<L-0.2]
    cum=np.cumsum(w)/sum(w); bounds=[]
    for i in range(len(P)-1):
        exp=L*cum[i]
        if FAKE: bounds.append(exp); continue
        cands=[gg for gg in gaps if (not bounds or gg>bounds[-1]+0.8)]
        gg=min(cands,key=lambda v:abs(v-exp)) if cands else exp
        if abs(gg-exp)>2.5: gg=exp
        bounds.append(gg)
    edges=[0]+bounds+[L]
    for i,p in enumerate(P):
        paras.append({'s':round(T+edges[i],3),'e':round(T+edges[i+1],3),'text':p,'ch':ci,'pi':i}); scenes.append(SC.get(f'{ci},{i}',{'k':'question'}))
    audio.append((T,x)); T+=L
T+=3.0
if not FAKE:
    v=np.zeros(int(T*SR),np.float32)
    for t0,x in audio: i=int(t0*SR); v[i:i+len(x)]+=x
    v=v/np.max(np.abs(v))*0.9
    with wave.open('voice.wav','wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((v*32767).astype(np.int16).tobytes())
    fr=SR//FPS; n=len(v)//fr; amp=np.sqrt(np.mean(v[:n*fr].reshape(n,fr)**2,axis=1)); amp=np.clip(amp/np.percentile(amp[amp>0.01],95),0,1); amp=[round(float(a),2) for a in amp]
else: amp=[]
json.dump({'paras':paras,'scenes':scenes,'amp':amp,'total':round(T,2)},open('tl.json','w'),ensure_ascii=False)
print('total',round(T,1),'s =',round(T/60,1),'min; paras',len(paras))
