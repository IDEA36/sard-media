import glob, os, re, json, base64, subprocess, sys
bid,out=sys.argv[1],sys.argv[2]
files=glob.glob('/root/.claude/projects/**/tool-results/*.txt',recursive=True)
parts={};n=None
for f in files:
    t=open(f,encoding='utf-8',errors='ignore').read()
    if 'SARDP:'+bid not in t: continue
    try: t=''.join(x.get('text','') for x in json.loads(t))
    except Exception: pass
    m=re.search(r'SARDP:'+bid+r':(\d+):(\d+):([A-Za-z0-9+/=]+):END',t)
    if m: parts[int(m.group(1))]=m.group(3); n=int(m.group(2))
if n is None or len(parts)!=n: sys.exit(f'missing {sorted(parts)} of {n}')
open(out+'.opus','wb').write(base64.b64decode(''.join(parts[i] for i in range(n))))
subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.opus','-ar','44100','-ac','1','-c:a','libmp3lame','-b:a','192k',out],check=True)
d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout)
o=subprocess.run(['ffmpeg','-hide_banner','-i',out,'-af','silencedetect=noise=-38dB:d=0.6','-f','null','-'],capture_output=True,text=True).stderr
print('ok',out,round(d,1),'s; long silences:',re.findall(r'silence_start: ([0-9.]+)',o))
