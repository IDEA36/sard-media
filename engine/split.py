import json, subprocess, re, numpy as np, wave
L=json.load(open('script.json'))['L']
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','full.mp3'],capture_output=True,text=True).stdout)
out=subprocess.run(['ffmpeg','-hide_banner','-i','full.mp3','-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
ss=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',out)]; se=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',out)]
gaps=[(a+b)/2 for a,b in zip(ss,se) if a>0.3]
# speech start/end
st0=0.0; en0=dur
w=[len(re.sub(r'[^\w]','',x)) for x in L]; cum=np.cumsum(w)/sum(w)
bounds=[]; used=set()
for i in range(len(L)-1):
    exp=st0+(en0-st0)*cum[i]
    cands=[g for g in gaps if g not in used and (not bounds or g>bounds[-1])]
    g=min(cands,key=lambda x:abs(x-exp)); bounds.append(g); used.add(g)
import os
if os.environ.get("B"): bounds=[float(x) for x in os.environ["B"].split(",")]
edges=[0]+bounds+[dur]
print([round(x,2) for x in edges])
# build voice.wav with small lead and keep natural timing
SR=44100
raw=subprocess.run(['ffmpeg','-v','error','-i','full.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.float32); LEAD=0.15; TAIL=3.0
v=np.concatenate([np.zeros(int(LEAD*SR),np.float32),x,np.zeros(int(TAIL*SR),np.float32)]); v=v/np.max(np.abs(v))*0.9
with wave.open('voice.wav','wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((v*32767).astype(np.int16).tobytes())
fr=SR//30; n=len(v)//fr; amp=np.sqrt(np.mean(v[:n*fr].reshape(n,fr)**2,axis=1)); amp=np.clip(amp/np.percentile(amp[amp>0.01],95),0,1)
sent=[{'s':round(edges[i]+LEAD+(0.05 if i else 0),3),'e':round(edges[i+1]+LEAD,3),'text':L[i]} for i in range(len(L))]
json.dump({'sent':sent,'amp':[round(float(a),2) for a in amp],'total':round(len(v)/SR,2)},open('tl.json','w'),ensure_ascii=False)
for s in sent: print(round(s['s'],2),round(s['e'],2),s['text'][:30])
