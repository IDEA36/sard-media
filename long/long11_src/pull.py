import json,re,base64,glob,os,sys
# usage: pull.py out n   (joins last n javascript_tool results' SL:..:LS payloads, base64-decodes)
out,n=sys.argv[1],int(sys.argv[2])
fs=sorted(glob.glob('/root/.claude/projects/-home-claude-sard-media/*/tool-results/mcp-remote-devices-Claude_Browser__javascript_tool-*.txt'),key=os.path.getmtime)[-n:]
s=''.join(re.search(r'SL:(.*?):LS',json.load(open(f))[0]['text'],re.S).group(1) for f in fs)
open(out,'wb').write(base64.b64decode(s)); print(out,os.path.getsize(out))
