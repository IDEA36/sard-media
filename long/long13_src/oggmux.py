import json,re,base64,glob,os,sys,struct,subprocess
# usage: oggmux.py out.wav nslices
out,n=sys.argv[1],int(sys.argv[2])
import os
D='/root/.claude/projects/-home-claude-sard-media/*/tool-results/'
fs=sorted([f for f in glob.glob(D+'mcp-remote-devices-Claude_Browser__javascript_tool-*.txt')+glob.glob(D+'toolu_*.json') if 'SL:' in open(f).read(200)],key=os.path.getmtime)[-n:]
s=''.join(re.search(r'SL:(.*?):LS',json.load(open(f))[0]['text'],re.S).group(1) for f in fs)
m=re.search(r'OPUSPK:(\d+):([A-Za-z0-9+/=]+):END',s);data=base64.b64decode(m.group(2))
pk=[];o=0
while o<len(data):
    L=(data[o]<<8)|data[o+1];pk.append(data[o+2:o+2+L]);o+=2+L
assert len(pk)==int(m.group(1)),(len(pk),m.group(1))
def crc(d):
    c=0
    for b in d:
        c^=b<<24
        for _ in range(8): c=((c<<1)^0x04C11DB7)&0xffffffff if c&0x80000000 else (c<<1)&0xffffffff
    return c
import zlib
# fast crc table
T=[]
for i in range(256):
    c=i<<24
    for _ in range(8): c=((c<<1)^0x04C11DB7)&0xffffffff if c&0x80000000 else (c<<1)&0xffffffff
    T.append(c)
def crc(d):
    c=0
    for b in d: c=((c<<8)&0xffffffff)^T[((c>>24)^b)&255]
    return c
seq=0
def page(packets,gran,flag):
    global seq
    lac=b''
    for p in packets:
        L=len(p)
        while L>=255: lac+=b'\xff';L-=255
        lac+=bytes([L])
    h=b'OggS'+bytes([0,flag])+struct.pack('<qIII',gran,0x5A4D,seq,0)+bytes([len(lac)])+lac
    body=b''.join(packets);pg=h+body;c=crc(pg);pg=pg[:22]+struct.pack('<I',c)+pg[26:];seq+=1;return pg
head=b'OpusHead'+bytes([1,1])+struct.pack('<HIhB',312,48000,0,0)
tags=b'OpusTags'+struct.pack('<I',4)+b'sard'+struct.pack('<I',0)
ogg=page([head],0,2)+page([tags],0,0)
gran=312;i=0
while i<len(pk):
    grp=pk[i:i+40];i+=40;gran+=960*len(grp)
    ogg+=page(grp,gran,4 if i>=len(pk) else 0)
open('/home/claude/w13/x.opus','wb').write(ogg)
af="highpass=f=60"
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/home/claude/w13/x.opus','-af',af,'-ar','44100','-b:a','192k',out],check=True)
print(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout.strip())
