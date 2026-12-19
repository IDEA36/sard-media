import sys,subprocess,numpy as np,re
from faster_whisper import WhisperModel
M=WhisperModel('small',device='cpu',compute_type='int8')
for f in sys.argv[1:]:
    au=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    sg,_=M.transcribe(au,language='ar')
    t=' '.join(s.text for s in sg); print(f,'::',t)
    bad=re.findall(r'[A-Za-z]+|اكسا\w*|سيريس|ورم\b|كيوري\w*|سربرايز|ويسبر|لافس',t); print('BAD',bad)
