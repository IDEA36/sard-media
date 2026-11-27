# Pull the Mansour voiceover captured in the ElevenLabs page (no download, no Save dialog).
# Usage: python3 voice_pull.py [out.mp3]
# Finds the newest /tmp/claude-tool-results/**/*.txt that contains SARDB64:<base64>:END,
# decodes the Ogg/Opus, converts it to MP3 (full.mp3) and trims leading silence.
import glob, os, re, json, base64, subprocess, sys
out = sys.argv[1] if len(sys.argv) > 1 else 'full.mp3'
files = sorted(glob.glob('/tmp/claude-tool-results/**/*.txt', recursive=True), key=os.path.getmtime, reverse=True)
for f in files:
    t = open(f, encoding='utf-8', errors='ignore').read()
    if 'SARDB64:' not in t: continue
    try: t = ''.join(x.get('text', '') for x in json.loads(t))
    except Exception: pass
    m = re.search(r'SARDB64:([A-Za-z0-9+/=]+):END', t)
    if not m: continue
    open('voice.opus', 'wb').write(base64.b64decode(m.group(1)))
    det = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'voice.opus', '-af', 'silencedetect=noise=-38dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: (-?[0-9.e-]+)', det)]
    en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', det)]
    ss = max(0.0, en[0] - 0.12) if st and en and st[0] < 0.05 else 0.0
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(ss), '-i', 'voice.opus',
                    '-ar', '44100', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '192k', out], check=True)
    print('trimmed leading silence', round(ss, 2))
    print('ok', f, os.path.getsize('voice.opus'), 'bytes ->', out); break
else:
    sys.exit('no SARDB64 payload found')
