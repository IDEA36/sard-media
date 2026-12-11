# Reassemble the newest SARDP:<id>:<i>:<n>:<b64>:END parts from tool-result files → out.mp3
import glob, os, re, json, base64, subprocess, sys
out=sys.argv[1]
files=sorted(glob.glob('/root/.claude/projects/**/tool-results/*',recursive=True),key=os.path.getmtime,reverse=True)
parts={}; want=None
WID=sys.argv[2] if len(sys.argv)>2 else None
for f in files:
    t=open(f,encoding='utf-8',errors='ignore').read()
    if 'SARDP:' not in t: continue
    try: t=''.join(x.get('text','') for x in json.loads(t))
    except Exception: pass
    m=re.search(r'SARDP:([a-z0-9]+):(\d+):(\d+):([A-Za-z0-9+/=]+):END',t)
    if not m: continue
    sid,i,n,data=m.group(1),int(m.group(2)),int(m.group(3)),m.group(4)
    if WID and sid!=WID: continue
    if want is None: want=(sid,n)
    if sid!=want[0]: continue
    parts.setdefault(i,data)
    if len(parts)==n: break
sid,n=want
if len(parts)!=n: sys.exit(f'missing parts {sorted(parts)} of {n}')
open('voice.opus','wb').write(base64.b64decode(''.join(parts[i] for i in range(n))))
subprocess.run(['ffmpeg','-v','error','-y','-i','voice.opus','-ar','44100','-ac','1','-c:a','libmp3lame','-b:a','192k',out],check=True)
d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout)
print('ok',sid,n,'parts ->',out,round(d,1),'s')
