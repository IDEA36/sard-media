import json, re, subprocess, numpy as np, wave, os, difflib
from script import SEG
SR=44100; FPS=30; END=15.0; GAP=0.35
clean=lambda t: re.sub(r'\[[^\]]*\]\s*|<[^>]*>\s*','',t)
def norm(s):
    s=re.sub('[\u064B-\u0652\u0640]','',s);s=re.sub('[أإآ]','ا',s).replace('ة','ه').replace('ى','ي');return re.sub('[^\u0621-\u064A0-9]','',s)
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
M=None
def words(c):
    global M
    j=f'ch{c:02d}.w.json'
    if os.path.exists(j) and os.path.getmtime(j)>os.path.getmtime(f'ch{c:02d}.mp3'): return json.load(open(j))
    if M is None:
        from faster_whisper import WhisperModel; M=WhisperModel('small',device='cpu',compute_type='int8')
    au=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'ch{c:02d}.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    W=[];step=25*16000
    for o in range(0,len(au),step):
        sg,_=M.transcribe(au[o:o+step+8000],language='ar',word_timestamps=True,condition_on_previous_text=False)
        for s_ in sg:
            for w in s_.words:
                st=w.start+o/16000
                if W and st<W[-1][0]+0.05: continue
                if o and w.start>25.2: continue
                W.append([round(st,2),round(w.end+o/16000,2),w.word.strip()])
    bad=[w for w in W if re.search('[A-Za-z]',w[2])]
    if bad: print('LATIN',c,bad)
    json.dump(W,open(j,'w'),ensure_ascii=False);return W
segs=[];audio=[];T=0.3;ALLW=[]
for c in [c for c in range(4) if os.path.exists(f"ch{c:02d}.mp3")]:
    S=[s for s in SEG if s[2]==c]; x=load(f'ch{c:02d}.mp3'); L=len(x)/SR; W=words(c)
    sents=[];owner=[]
    for k,s in enumerate(S):
        for q in re.split(r'(?<=[.!؟?])\s+',s[3]):
            q2=clean(q).strip()
            if q2: sents.append(q2);owner.append(k)
    toks=[];tsent=[]
    for i,q in enumerate(sents):
        for w in q.split():
            n=norm(w)
            if n: toks.append(n);tsent.append(i)
    asr=[norm(w[2]) for w in W]
    sm=difflib.SequenceMatcher(None,toks,asr,autojunk=False);mp={}
    for a,b,n in sm.get_matching_blocks():
        for k in range(n): mp[a+k]=b+k
    st=[]
    for i in range(len(sents)):
        idx=[k for k in range(len(toks)) if tsent[k]==i]
        hit=[(mp[k],k-idx[0]) for k in idx if k in mp]
        if hit:
            b,off=hit[0]; b=max(0,b-off); st.append(W[min(b,len(W)-1)][0])
        else: st.append(None)
    # interpolate missing
    for i in range(len(st)):
        if st[i] is None:
            p=next((j for j in range(i-1,-1,-1) if st[j] is not None),None);n=next((j for j in range(i+1,len(st)) if st[j] is not None),None)
            a=st[p] if p is not None else 0;bb=st[n] if n is not None else L;st[i]=a+(bb-a)*((i-(p if p is not None else -1))/((n if n is not None else len(st))-(p if p is not None else -1)))
    for i in range(1,len(st)): st[i]=max(st[i],st[i-1]+0.5)
    st[0]=0.0
    print(c,'matched',len(mp),'/',len(toks))
    for k,s in enumerate(S):
        ii=[i for i in range(len(sents)) if owner[i]==k]
        a0=max(0,st[ii[0]]-0.1) if k>0 else 0.0
        a1=max(0,st[ii[-1]+1]-0.1) if ii[-1]+1<len(st) else L
        sid=s[0]
        if sid=='end': T+=0.4
        piece=x[int(a0*SR):int(a1*SR)];audio.append((T,piece))
        for w in W:
            if a0<=w[0]<a1: ALLW.append([round(T+w[0]-a0,2),round(T+w[1]-a0,2),w[2]])
        bts=[round(T+max(0,st[i]-0.1-a0) if i!=ii[0] else T,3) for i in ii]
        segs.append({'id':sid,'kind':'intro' if sid=='cold' else 'end' if sid=='end' else 'cta' if sid=='cta' else 'item','title':s[1],'s':round(T,3),'e':round(T+a1-a0,3),'beats':bts,'sents':[sents[i] for i in ii]})
        T+=a1-a0
        if sid not in('cold','end'): T+=GAP
segs.append({'id':'endscreen','kind':'endscreen','s':round(T,3),'e':round(T+END,3)}); T+=END
v=np.zeros(int(T*SR)+SR,np.float32)
for t0,p in audio: i=int(t0*SR); v[i:i+len(p)]+=p
v=v/np.max(np.abs(v))*0.9
with wave.open('voice.wav','wb') as fh: fh.setnchannels(1);fh.setsampwidth(2);fh.setframerate(SR);fh.writeframes((v*32767).astype(np.int16).tobytes())
fr=SR//FPS; n=len(v)//fr; amp=np.sqrt(np.mean(v[:n*fr].reshape(n,fr)**2,axis=1)); amp=np.clip(amp/np.percentile(amp[amp>0.01],95),0,1)
json.dump({'segs':segs,'amp':[round(float(a),2) for a in amp],'total':round(T,2),'fps':FPS},open('tl.json','w'),ensure_ascii=False)
json.dump(ALLW,open('words.json','w'),ensure_ascii=False)
print('total',round(T,1),'s =',round(T/60,2),'min')
