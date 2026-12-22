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

## Full history & owner preferences (everything important from the long chat)
- Owner talks Saudi colloquial; hates long replies (token budget); wants everything automatic ("خلص لي كل شيء"), Arabic only, no English in replies or video.
- Character سرّود (silver/white Bendia-style kid presenter, glasses in pocket) lives in long/long6_src/base.js (sarood()). Only at the right side or off; owner prefers story scenes over presenter.
- Voice history: Zeno (rejected: radio/slow/English words), Mako (rejected: deep, laughs too much), Puck + kid-friendly Najdi style (current). Baqala used Mansour (ElevenLabs, credits gone) — owner likes Mansour.
- Content history: ant/"what if" fantasy rejected ("احترم عقولنا"); 14-things listicles rejected; drawn organs rejected (brain=gum, lungs=bananas). REAL stories win (Wabar meteor hit, Well 7). Length 9–11 min, never 4 min.
- Thumbnails matter most: realistic full-bleed, yellow pill title black text + one red word, diagonal red corner ribbon, tidy, no grey seams, curiosity for kids 10–15.
- Text rules: one text layer at a time, no emoji drawn, Saudi/Arabic-Indic numbers, end-screen zones clear.
- Safety rules: never buy views/comments, no money prizes, no fake giveaways, never "made for kids", no politics/religion rulings, kid-safe, don't promote other channels.
- Watch-hours: Shorts never count; Studio Earn page lags. Long videos are what count.
- Upcoming ideas list: السعودية ٢–١ الأرجنتين (next), Chile miners rescue, Hudson river landing, more Saudi true stories (pilot/soldier/captain), ماذا لو comparisons.
- Owner wants to SEE progress: send ntfy pings per stage + a short Arabic status.
- 12-19 long12 green Arabia published _K9_a0y9vvA (NOT_MFK set).
- 2026-12-22 DONE (manual): long15 «١٢ شي تسويها كل يوم… وما تدري ليش!» OS20OVhhoSo (7:20, NEW everyday-secrets series, in-house flat cartoon engine long/long15_src tpl15.js, Canva+AI Studio images locked) + baqala18 «حيل الكاشير» XU7MP_1JtUU (new supermarket template, winner ورد @Killua_yt_ff, reply NOT posted yet). Both NOT_MFK. Voice: Gemini 3.8 Flash TTS Puck, style in Style box only; 'لايك' cut (English). vidIQ credits 1 left.
