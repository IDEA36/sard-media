# SARD HANDOFF — read this first in a new chat (last update 2026-12-17)

Owner: Ibrahim (reply ONLY in short Saudi Arabic). Channel «سَرد | SARD» @SARD14 (UCYkh5AP4y4gckaT1-JzqtqA). Goal: 4000 watch hours before Feb 2027.
All rules: engine/README.md (read the 🛑 OWNER FEEDBACK sections at the bottom first — newest wins).

## Daily routine (every day)
1. One LONG real-story video 9–11 min (next: «السعودية ٢–١ الأرجنتين», then ماذا لو / قصص سعودية حقيقية). Style = long9 Wabar (hit) + long10 Well 7, but with the 12-17 fixes: in-scene MOTION, ambient SFX per scene, NO music, key-point text timed exactly with speech, real archival shots labelled «لقطة حقيقية».
2. «حيل البقالة» Short (next = الحلقة ١٥): names from comments of the latest baqala (ep14 = 2wodnYi33z4), full 60-name grid, random fair winner (append to data/names.json drawnWinners), template scripts/bq14/v.html + /home/claude/bq14 pipeline (bq.py, rend.py).
3. Shorts spaced 30 min apart. Mark every video NOT made for kids in Studio. Long gets custom thumbnail (realistic full-bleed + yellow title pill with one red word + red corner ribbon «قصة حقيقية»).
4. Notify via ntfy topic sard-ibrahim-5pm (fetch POST from the browser tab).

## Tools / how
- Voice: Google AI Studio generate-speech, voice Puck + custom kid-friendly Najdi style (see README). Capture via WebCodecs opus → long/long9_src/oggmux.py. ElevenLabs Mansour credits exhausted.
- Images: Canva Dream Lab in the built-in browser (owner's Canva Pro signed in) — method in README 2026-12-17. Real photos: Wikimedia Commons API (credit in description).
- Render: long/long10_src (main10.js + base.js from long6_src, mktl9.py, rend9.py, bed9.py), 30 fps, 2 parallel halves, final 2-pass ~1150k to stay <95 MB for GitHub raw hosting.
- Upload: vidIQ (3/day, resets 08:00Z): video_upload from raw.githubusercontent URL → social_post_draft_create → publish. If exhausted: YouTube Studio upload via built-in browser (method in README). Delete mp4s from repo after publishing.
- Never: click download buttons, approve permission prompts, enter passwords, buy views, made-for-kids, politics/religion rulings, real player likeness.

## Published log
- 12-16: long9 Wabar mJ-xo_ul77o (HIT), promo gN0BJiBV7i8, baqala13 jZ8eoj8y0FQ (winner سما).
- 12-17: long10 Well 7 VK34GLown5M, baqala14 2wodnYi33z4 (winner شيهانة).
