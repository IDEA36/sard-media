# SARD (سَرد) daily video engine

Lives in the GitHub repo IDEA36/sard-media under engine/. Work in a fresh folder (e.g. /home/claude/epN) and copy everything from here into it. Nothing is read from or saved to the owner's PC except the ElevenLabs mp3 (see Voice).

## Brand
- Charcoal #1C1C1E (60%), off-white #F2F2F0 (30%), copper #D9622B (10%).
- Font Almarai (fonts/): ExtraBold for titles, Bold for body.
- Signature: the word سَرد + a copper vertical "cursor" bar.
- 1080x1920, 30 fps.

## Owner's rules (updated 2026-11-27, apply from 2026-11-28)

### Zero confirmations
- The owner taps NOTHING except "موافق — انشر" on the office approval card. Never ask him to confirm, approve, click or save anything on the PC or in chat. His standing instruction covers generating and downloading the daily Mansour voiceover from his own ElevenLabs account.
- Never write files to his PC. Final mp4, voice mp3 and script go to this repo (videos/, voices/, scripts/).
- The ElevenLabs download may be named ElevenLabs_<UTC>__s50_sim75_v4.mp3 (no voice name); list Downloads and take the newest ElevenLabs_*.mp3. Trim leading silence before split.py; pass B=<bounds> to split.py to set sentence bounds manually from silencedetect if the auto split looks wrong.

### 5:00 PM Riyadh = video is live, 100%
- The video must be public on YouTube and TikTok by 17:00 Riyadh. Earlier is better.
- If he approves, publish right away. If he has not decided by ~16:25, the publisher publishes it anyway (his standing instruction). If he tapped "لا — عدّل", do not publish that version: fix it from his note if there is one, or make a quick replacement, and publish before 17:00.

### Motion fills the WHOLE frame
- #STAGE is now the full 1080x1920 frame (it used to be a 1020px box in the middle). Scenes, backgrounds, characters and motion use the whole screen: full-bleed backgrounds, elements entering from edges, camera pushes and pans across the whole height.
- Keep key text and faces out of the TikTok UI zones: top 160px (search bar), right strip x>900 between y 700–1650 (buttons), bottom y>1600 (caption). Motion may pass through those zones; important content must not sit there.
- The watermark "سَرد|" may move per episode (any corner/edge that is clear of the UI zones and of that episode's motion). It must never be covered by the motion.

### Content: short, shocking, for everyone
- NOT lessons. No long explanations or numbers lists. One shocking idea per video that makes anyone say "مستحيل!" and share it.
- Length 20–30 seconds (6–9 short lines, ~250–380 characters). Fast, light, fun.
- Every day before writing: look at what is trending on TikTok right now (vidIQ tiktok trending / outlier search / trending sounds, Saudi + Arab + global) and prefer a topic that rides a current trend (e.g. a big game, film, event, viral moment, celebrity, product) with a little-known fact about it. Otherwise a universal shocking fact (food, body, animals, money, famous brands, everyday objects).
- Facts MUST be verified by web search; drop anything unverified.

### Hooks (the most important part)
- Line 1 (first 1.5 s) is the hook: a shocking claim, a direct challenge ("ما راح تصدق…", "لو عندك جوال لازم تعرف هذا"), or a question that can only be answered by watching to the end. No greetings, no intro.
- Visual hook: the very first frame already moves and shows something striking.
- Hold the answer/payoff to the last line; keep a mini-surprise every ~5 s.
- Mid-video "لايك؟" nudge (~45%) + closing "تابع سَرد… ولايك إذا عجبتك" with the animated follow/like tap.

### Still in force
- Saudi colloquial narration, ElevenLabs voice "Mansour - Saudi, Natural & Expressive" (v4). This is the brand voice: never change it. Never ttsmaker.
- NO caption bar; only occasional big keyword pops built into the motion.
- Clean, realistic, high-quality drawings, nothing overlapping.
- Transitions and SFX fresh every video (v.html TR list + new ones; bed.py TRS map).
- Done topics (don't repeat): ep1 Eiffel Tower, ep2 mosquito deadliest animal, ep3 Cleopatra/Moon landing, ep4 baqala + octopus story, ep5 Venus day longer than its year, ep6 GTA 6 day-one $3.79B (trend). Next episode number = highest N in videos/sard_epN_* + 1.

## Pipeline
1. script.json: {"L":[line, ...]} 6–9 short colloquial lines, 20–30 s.
2. Voice: ElevenLabs in Claude's built-in browser on the PC (already signed in). Check the voice is Mansour; dismiss promo dialogs ("Got it"). Paste all lines joined with " ... " into the FIRST block only, ctrl+Return, download Generation 1. It lands in C:\Users\LK\Downloads as ElevenLabs_<UTC>_Mansour*.mp3; device_stage_files it → full.mp3, and push a copy to voices/sard_epN_voice.mp3 in this repo. If a site-permission prompt blocks the browser, do not wait: send one ntfy notice and stop.
3. python3 split.py → voice.wav + tl.json.
4. Write fresh full-frame scenes in v.html (one per line). Check frames with python3 shots.py <t1> <t2> ... and look at them before the full render.
5. python3 bed.py → music.wav + sfx.wav.
6. Render: python3 rend.py 0 2 4 ... and python3 rend.py 1 3 5 ... in parallel; concat segNN.mp4 (concat demuxer, -c copy) → vid.mp4.
7. Mix:
   ffmpeg -i voice.wav -i music.wav -i sfx.wav -filter_complex "[1]volume=0.6[mu];[0]asplit[v][sc];[mu][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[m];[2]volume=0.85[s];[v][m][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -ac 2 mix.wav
   then mux with vid.mp4 (-c:v copy, aac) → sard_epN_<slug>.mp4.
