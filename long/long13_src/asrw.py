import sys,json,re,subprocess,numpy as np,os
from faster_whisper import WhisperModel
M=WhisperModel('small',device='cpu',compute_type='int8')
for c in map(int,sys.argv[1:]):
    f=f'ch{c:02d}.mp3';j=f'ch{c:02d}.w.json'
    au=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    sg,_=M.transcribe(au,language='ar',word_timestamps=True)
    W=[[round(w.start,2),round(w.end,2),w.word.strip()] for s in sg for w in s.words]
    json.dump(W,open(j,'w'),ensure_ascii=False)
    t=' '.join(w[2] for w in W);bad=re.findall(r'[A-Za-z]+|اكسا\w*|سيريس|ورم\b|كيوري\w*|سربرايز|ويسبر|لافس',t);print(c,len(W),'BAD',bad,flush=True)
