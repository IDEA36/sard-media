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
- (old note) The ElevenLabs download may be named ElevenLabs_<UTC>__s50_sim75_v4.mp3 (no voice name); list Downloads and take the newest ElevenLabs_*.mp3. Trim leading silence before split.py; pass B=<bounds> to split.py to set sentence bounds manually from silencedetect if the auto split looks wrong.

### Publishing (owner's order 2026-11-27)
- When the approval card is placed, wait for him: poll the office card every ~30 s. The moment he taps "موافق — انشر", publish immediately. If he has not decided within 10 minutes, publish anyway (his standing instruction). If he taps "لا — عدّل", do not publish that version; send one ntfy notice asking for his note.
- Daily schedule: the video must be live on YouTube and TikTok by 17:00 Riyadh, 100% (production starts 12:47, so it normally goes live ~14:00–14:30).
- When he orders a video in chat ("نزل مقطع الحين"), do the same right away: make it, card + ntfy, publish on approval or after 10 minutes.

### Motion fills the WHOLE frame
- #STAGE is now the full 1080x1920 frame (it used to be a 1020px box in the middle). Scenes, backgrounds, characters and motion use the whole screen: full-bleed backgrounds, elements entering from edges, camera pushes and pans across the whole height.
- Keep key text and faces out of the TikTok UI zones: top 160px (search bar), right strip x>900 between y 700–1650 (buttons), bottom y>1600 (caption). Motion may pass through those zones; important content must not sit there.
- The watermark "سَرد|" may move per episode (any corner/edge that is clear of the UI zones and of that episode's motion). It must never be covered by the motion.

### TikTok cover (owner's order 2026-11-27) — every video
- Every TikTok post gets an eye-catching COVER that works like a hook, so his profile grid isn't grey: big 2-line hook text (one word in copper) inside a dark rounded box near the top, a bold full-bleed illustration of the topic below, a copper pill with a teaser question at the bottom, small "سَرد|" mark. Keep text inside the profile-grid crop (y 240–1680). Never reveal the answer on the cover. Example: engine/cover_example.py → scripts/sard_ep6_cover.png.
- Render cover.png (1080x1920), then make the TikTok version with the cover as its first frames (TikTok uses the first frame as the cover):
  ffmpeg -loop 1 -framerate 30 -t 0.1 -i cover.png -f lavfi -t 0.1 -i anullsrc=r=44100:cl=stereo -i sard_epN_<slug>.mp4 -filter_complex "[0:v]scale=1080:1920,format=yuv420p,setsar=1[c];[2:v]setsar=1[m];[c][1:a][m][2:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k sard_epN_<slug>_tt.mp4
- Push both to videos/, upload both with vidiq_video_upload, and give the TIKTOK destination its own media = the _tt upload (YouTube keeps the plain video; YouTube needs no cover).

### Mood & formats (owner's order 2026-11-28, updated)
- Stay with OUR identity (dark charcoal + off-white + copper, Almarai, سَرد mark, Mansour). Reference videos the owner sends are only examples of a mood — never copy their idea or look.
- Alternate one format per day: a FACT day (shocking real/new or trend fact), then a STORY day, and so on. Check the last episode in the office log / Done topics to pick today's format.
- Stories may be fictional but must be LOGICAL and believable — something that could plausibly happen (a real-life situation with a smart or funny twist), never absurd fantasy (no charging a phone from the sun). Think: a clever shopkeeper, a kid who outsmarts a scam, a grandpa's old habit that turns out genius. The ending must land: a surprise that makes sense, or a laugh.
- Use more color inside our palette and scenes (warm rooms, streets, skies) to grab the eye, but keep the brand look. Facts and numbers must be verified.

### Words to avoid (owner's order 2026-11-28)
- Never write words that can sound insulting in Saudi usage. Example: "قطوتك تربيك" (implies the viewer isn't well raised) — say "قطوتك تعتني فيك" / "تهتم فيك" instead. Avoid تربيك/ما تربيت/قليل أدب/غبي and any word that mocks the viewer; when in doubt pick the polite wording. عبدالله checks every script for this.
- Avoid crude/dirty-sounding words too: say "الأحذية" not "الجزمة/الجزم"; always pick the polite word (owner, 2026-11-28).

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
- Done topics (don't repeat): ep1 Eiffel Tower, ep2 mosquito deadliest animal, ep3 Cleopatra/Moon landing, ep4 baqala + octopus story, ep5 Venus day longer than its year, ep6 GTA 6 day-one $3.79B (trend), ep7 story: charging the phone from the sun (charger was in his pocket), ep8 fact: cats meow only for humans (purr hides a baby-cry), ep9 (owner's reference, Saudi current event): what happens in the minutes after the Riyadh emergency alert + Civil Defense safety steps (civic, no politics). ep10 story: «صورة بصورة» — fake bank-transfer screenshot at Abu Saleh's baqala (he "pays" back with a photo of the carton). ep11 SERIES «حيل البقالة» الحلقة ٢: حيلة الفكّة (quick-change: bought water for 1 SAR, walked out +50; next day Abu Saleh puts everything on the table and recounts). Next series episode = الحلقة ٣ (teased as «حيلة أذكى»). ep12 baqala ep3 charger trick, ep13 Saudi-now red alert rain (Al-Jumum). ep14 Saudi-now: Traffic dept caught 2,089 cars in disabled parking (fine 500–900 SAR). ep16 Saudi-now + سؤال اليوم: cold starts (Tabuk/Sakaka 7°C) + Civil Defense: no charcoal inside rooms; question = emergency number outside the 4 regions (998). Next episode number = highest N in videos/sard_epN_* + 1.



## 🗓️ DAILY PLAN FROM 2026-12-01 (owner's order 2026-11-30 — overrides the alternating plan below)
**2026-12-01 ONLY: token limit resets 19:00 Riyadh. Any run that starts BEFORE 19:00 Riyadh on 2026-12-01 must exit immediately and do nothing. The full daily work runs at 19:01 Riyadh (one-time task); publish as soon as ready, ignore the 17:00 deadline that day.**

**UPDATE 2026-11-30 (owner): TikTok is PAUSED. Publish NOTHING to TikTok until the owner says so. YouTube @SARD14 only.**
Goal: YouTube Partner Program — 1,000 subs + 10M Shorts views/90d (or 4,000 long-form hours).
Every daily run makes TWO YouTube Shorts (15–25 s, loop ending back to the first frame, end with a question to make people comment):
1. «وش صاير بالسعودية؟» — today's real Saudi trend → YouTube ONLY.
2. «حيل البقالة» (Abu Saleh) next episode with the names wall + draw + mention → YouTube ONLY.
One office card per video (or one card listing both); same 10-min auto-publish rule. Both live by 17:00 Riyadh.
Long videos: NONE for now (owner will discuss later). Shorts only.
ElevenLabs: warn the owner via ntfy when credits < 5,000.

## 🎯 COMMAND + REWARD RULE (owner, 2026-12-04) — EVERY video, both series
Every short = TWO videos per day (series «حيل البقالة» + daily «وش صاير بالسعودية؟»), both YouTube only.
The FIRST 2 seconds must give a COMMAND with a REWARD (never ask "write your opinion" — nobody cares). Never ask without a reward.
- Series: «اكتب اسمك واشترك… واسمك يطلع في الحلقة الجاية» + draw at start (see SERIES FORMAT v2). Names list must be NEAT: ordered grid, big font, title «قائمة متابعينا».
- Daily Saudi-now = «سؤال اليوم»: 0–2 s «جاوب صح بالتعليقات واشترك… وأول 5 أسماء تطلع بكرة في «لوحة الأذكياء»!» Then the news/info (the answer is hidden inside it → they watch to the end). Last 2 s: repeat the question + «اكتب الجواب واسمك». Next day's daily video opens with «لوحة الأذكياء» = first 5 real correct commenters from yesterday (read comments with vidiq_video_comments), then today's question.
- No money/Robux/gift giveaways (YouTube contest rules + minors). Rewards = name/feature on screen only.
- Never mark videos "made for kids" (comments would be disabled). Content stays family-friendly for all ages.

## 📆 SCHEDULE v7 (owner, 2026-12-11) — overrides earlier schedules
- Day A (long day): 1 long video (~10 min, PLAN v6 Bendia-style with سرّود) + 1 promo Short cut from it (link to the long video). NO حيل البقالة that day.
- Day B (next day): 1 «حيل البقالة» Short (SERIES FORMAT v2, centered draw). No long video.
- Alternate A/B every day. Even day-of-month (Riyadh) = A, odd = B.
- ElevenLabs budget: generate long narration in chunks (~1,200 chars each) so a mistake only costs one chunk; stop and ntfy the owner if credits < chunk size.

## 🛠️ OWNER FEEDBACK on long5 (2026-12-11) — MUST apply to every long video
1. ONE fixed clean background: WHITE (or very light grey) for the whole video. No pink/green/yellow/sky backgrounds. Variety comes from MOTION, not colours. Section transitions = one accent colour that matches the palette, smooth and premium (wipe/zoom), not random colours.
2. NO "teacher next to a box" layout. Each item takes the FULL SCREEN: the number appears, zooms in, and we "enter the world" of that item. سرّود moves around: half-body bottom corner in one shot, full body in another, INSIDE the scene in another (e.g. standing in the wedding hall), then returns.
3. Scenes must look more REAL and rich (e.g. a wedding = a luxurious hall with chandeliers, guests, stage) — in our cartoon line style, middle ground between realistic and simple (like Bendia).
4. NO emoji glyphs (they look cheap). Draw every face/object yourself in the same style.
5. Numbers in SAUDI DIALECT in the voice script: ثلطعش، أربعطعش، خمسطعش، إحدعش، اثنعش… never فصحى «ثلاثة عشر». Write numbers as words in the script.
6. Face animation: mouth not a repeating loop — vary mouth shapes by the actual sound (open/closed/wide/round), pauses = mouth closed, expressions (surprised, smiling, thinking) follow the meaning of the sentence; blinking irregular.
7. Hands: always gently moving while explaining (no frozen raised hand); fewer big gestures, more continuous small natural motion; count with fingers when counting.
8. Round thumbnail-icons/illustrations must be CLEAR and complete (not cropped).
9. Each episode: same idea/format, but its own look (different accent colour, scene designs) — not a carbon copy.
10. END SCREEN (owner): keep the last ~20 s with the empty areas for YouTube's end-screen elements (previous video + logo, he places them in Studio) in the SAME positions as long5; add a neat designed row at the BOTTOM with Like + Subscribe buttons (tidy, centered, white theme).
11. Description: chapters/timestamps (00:00 …) for every item; a mid-video comment question.
12. Own review notes (Claude): hook frame at 0:15 was a dull dark tint — keep the hook bright and full-screen; the subscribe button text was covered by the cursor; end screen needs a clear designed layout (next video + subscribe) on the white theme.

## ⭐ PLAN v6 (owner, 2026-12-11) — overrides PLAN v4/v5 for long videos
- 2026-12-12 DAILY RUN: owner order = make NOTHING new (no voice). Only publish the pending clip draft from data/names.json longVideos['2026-12-11'].clipDraft after 08:00Z, then stop. The 10-min special video is made separately.
- 2026-12-12 also: the 10-min special «شرح كل خدعة يسويها مخك عليك كل يوم» (videos/sard_long5_brain_tricks.mp4) was sent to the owner to upload himself. After 08:10Z check the channel (vidiq_user_videos / Studio): if it is NOT there, publish the fallback draft longVideos['2026-12-12'].fallbackDraft (vidiq_social_post_publish); if it IS there, leave the draft unpublished. Remove the mp4 from GitHub only after it is live on YouTube.
- OUR CHARACTER «سرّود» (approved): brand/sarood_character.html + brand/sarood_final.png — slim, tall, tailored navy blazer over black tee, dark pants, white sneakers, glossy SILVER round head, big white eyes, curly dark hair, sunglasses hooked vertically in the blazer breast pocket, white cartoon hands with fingers (normal size). Mouth shapes: smile / talk / laugh — switch with the voice (lip-sync by audio loudness). Arms built as shoulder→elbow→wrist joints so they can move; fingers can count (show 1, 2, 3… when the script counts).
- LONG FORMAT = like Bendia (@BendiaIlyes, 1.37M subs): «شرح كل…» / «مستويات…» list videos, ~10 min, 10–15 items, each item: big label/number, illustration, سرّود explaining with gestures, a surprising fact. White/clean bright backgrounds with bold coloured illustrations, black outlines (not dark/boring). Hook in the first 10 s, curiosity before every item («والرقم ٧… ما راح تصدق»), mid-video CTA (like/subscribe), end CTA + question for comments.
- VOICE: Mansour ElevenLabs v4 with emotion tags ([excited], [whispers], [sad], [laughs], [curious]) so the voice rises and falls with each moment — never one flat rhythm.

## 🧲 SHORTS → LONG BRIDGE (owner, 2026-12-10) — first long video got only 5–7 views in 4 h
- NEVER buy views (fake engagement policy; risk to the channel and to YPP).
- Every Short published from now on: in YouTube Studio (built-in browser) → the Short → «Related video» = today's long video; pinned/first comment «القصة كاملة هنا 👇» + link. Also set it on the top-performing recent Shorts (e.g. 3yyAhVMgSxo, Mo-R6ZadQXs) to point at the newest long video.
- Long video: end screen (subscribe + another video) and the clip-short daily.
- Thumbnail quality is the bottleneck: try Canva generate-image (LANDSCAPE_16_9) for a vivid 3D-style background with the golden hero, then add the 2 big words; compare with Sardo thumbnails at small size before upload. Flat 2D thumbnails are not enough.
- Check impressions/CTR in Studio after 48 h before judging a video.

## 🔥 LONG-VIDEO STYLE v5 (owner, 2026-12-09) — overrides the style part of PLAN v4
Model channel: «سردو | Sardo» (UCI7JmDnOHVAgu7Pe4ye6Z6g, 42k subs in ~17 videos; e.g. «ماذا لو تدربت في جاذبية 100 ضعف الأرض؟!» 949k, «ماذا لو اختفى التعب من حياتك؟» 815k, «ماذا لو اصبح جسمك حديدي!» 526k). Learn the FORMAT, never copy their stories, character or thumbnails.
- TOPIC: «ماذا لو…» + a superpower / body change / extreme rule that happens to YOU (جسمك صار…، ما تتعب، كل دقيقة أسرع، جاذبية ١٠٠ ضعف، تكبر عملاق…). Kids/teens love power fantasies.
- NARRATION: second person in Saudi dialect («تصحى الصبح وتكتشف إن…»), fast, funny, escalating: tiny test → everyday chaos → bigger challenges (race a car, lift a bus, a gym/arena) → one huge final challenge → twist/ending + question to comments. No filler, a new event every 10–15 s. 3–5 min for now (they do 10–15; grow later).
- CHARACTER (ours, owner 2026-12-09): «سرّود» — same stick-figure style as the model channel but GOLDEN/chrome: big round glossy GOLD head with a shiny highlight, big white expressive eyes, gold limbs, white thobe-style shirt or teal hoodie with a small shmagh-pattern detail, white sneakers. ONE hero in EVERY long video, short and thumbnail = our identity. Audience: 10–15 year olds.
- THUMBNAILS must be as catchy as the model channel's (same composition rules below), but with our golden hero.
- GOAL: 4,000 public watch hours within 12 months → long videos daily, strong retention.
- LOOK: vivid 3D-ish cartoon scenes (strong gradients, rim light, motion lines, dust/sparks), saturated blue/orange/cyan, dynamic camera (push-ins, shakes on impacts), sound effects on every action, upbeat music bed.
- THUMBNAIL (most important): hero big in the centre doing the power, 2–3 other figures reacting (tired/fallen/shocked) for contrast, background bright gym/street/sky; 2 HUGE words top-left/right in Arabic with "!" (cyan or yellow fill, thick black outline), e.g. «جسمي صار حديد!»، «محد يقدر!»، «كلهم تعبوا!». No small text. Check it at small size.
- TITLE: «ماذا لو …!» or «ماذا لو …؟!» short and clear. First 3 s of the video = exactly the title's promise.

## 📅 FROM 2027-01-01 (owner): daily 1 long + 1 short only (short type to be agreed later). Until then keep PLAN v4. ElevenLabs stays Starter ($6) — if credits run out, ntfy the owner and pause voice work (don't switch models without asking).

## 🎬 PLAN v4 (owner, 2026-12-09) — LONG VIDEOS FIRST — overrides v3 schedule
Channel is ~1000 subs. Focus = LONG videos (watch hours). Audience now: kids/teens (views first); later adults.
DAILY:
- ONE long video, 3–5 min (owner: keep it short to save tokens/credits), every day. Style reference = fvEICCwTPwk «ماذا لو كان العالم كله مبنى واحداً» (5,510 views) — NOTE: this is ANOTHER channel that is also called «سرد | SARD», NOT ours; learn the style, never copy its story/images: «ماذا لو…» / سرد قبل النوم fantasy stories; a cute Saudi kid character (white thobe, round head, simple face) in rich, glowing, colourful, cinematic AI-style scenes (deep night blues + warm gold lights, clouds, moon, epic scale); calm warm narrator (Mansour, ElevenLabs v4); 16:9 1920x1080.
  - First 20–30 s = a strong event (the strangest moment of the story first), first 3 s match title+thumbnail. No stretching/filler. Every shot different (no looping shot), slow push-ins/parallax, sound design, music bed.
  - Title: «ماذا لو…» + strange idea. Thumbnail: the kid small in front of a huge glowing strange thing + 2–3 big bold words (yellow/white, black outline) e.g. «وُلدت في مبنى عملاق». Description like fvEICCwTPwk (question for comments, #ماذا_لو #قصص_قبل_النوم #سرد).
  - Images: try Canva generate-image (LANDSCAPE_16_9) or vidIQ image tools if credits exist; otherwise our SVG engine with rich gradients/glow. Same character in every scene.
  - Not "made for kids" (keep comments). Family-friendly, no politics, nothing scary/violent.
- SHORTS: every OTHER day (odd day-of-month = shorts day): the two shorts of v3 (حيل البقالة + سؤال اليوم). PLUS every day 1 extra short = the most shocking 20–40 s moment cut from today's long video, vertical crop/re-layout, ending «القصة كاملة في القناة 👆», long-video link in the description. vidIQ free plan = 3 YouTube uploads/day → long + clip (+1). On shorts day: long + series + quiz (clip next day).
- 24 h after each long video: check CTR/views in YouTube Studio (built-in browser). If CTR low vs impressions, change thumbnail or title once and log it.

## 🚀 DAILY PIPELINE v3 (owner, 2026-12-08) — overrides everything older below
Every day, fully automatic, NO approval card, NO waiting, NO TikTok. Owner must not be asked anything.
1. Read comments in the built-in browser (YouTube innertube JS, see below) — vidIQ credits may be 0 (free tools still work: video_upload, social_post_*).
   - Yesterday's quiz video: walk ALL comments "newest first", reverse, take the FIRST 5 different authors whose FIRST comment is correct → «لوحة الأذكياء» (use @handle if no name given). Skip @SARD14 and anyone whose first answer was wrong.
   - Yesterday's series episode: collect top-level comments, random winner (not drawn before, see data/names.json drawnWinners), names list ≤60 (winner included, sorted).
2. Two shorts, ~21 s each, Mansour voice (ElevenLabs v4, __gen helper), templates:
   - scripts/sard_template_baqala_v.html  → «حيل البقالة» next episode (centered draw grid, winner card, short funny story, CTA). Change colours + story each day.
   - scripts/sard_template_quiz_v.html    → «وش صاير بالسعودية؟ | سؤال اليوم» (board of yesterday's 5, empty slots, question, 3 options, hint, CTA). Questions: Saudi, fun, verifiable, kid-friendly, no politics.
3. Commit ONLY the 2 final mp4 to videos/ (owner accepted the GitHub risk), push, vidiq_video_upload raw URL, vidiq_social_post_draft_create YouTube public (series now, quiz publishAt +2h), vidiq_social_post_publish at once (owner pre-approved all daily posts). Free plan = 3 uploads/day.
4. After both are completed: git rm the 2 mp4 and push (keep the repo light). Update data/names.json (drawnWinners). ntfy owner with both links. Reply to the winner's comment via built-in browser if possible.

## 🔥 SERIES FORMAT v2 (owner, 2026-12-01) — overrides older episode rules
- DRAW GRID (owner 2026-12-06): use scripts/sard_template_baqala_v.html. Grid is CENTERED (5 columns, big cards with shadow, max 60 names incl. the winner, sorted). Never the old left-shifted 6-column grid.
- Quiz videos: use scripts/sard_template_quiz_v.html (opens with «لوحة الأذكياء» = first 5 correct answers by time from yesterday's quiz, then empty slots «بكرة دورك», question, 3 options, hint, CTA).
- NO VIDEO FILES ON GITHUB (account was flagged for hosting videos). Keep only code/scripts here.
Goal of every episode = SUBSCRIBE + COMMENT A NAME. Total length ≤ 20 s (the 18 s names announcement 6bBcpMfGWv8 is our best video: most views/likes/comments, 40+ subs).
- 0.0–2 s: a direct request on screen + voice: «اكتب اسمك!» then the reason «…عشان يطلع في الحلقة الجاية». Bright, moving first frame.
- 2–8 s: THE DRAW at the START: a neat, ordered, readable list titled «قائمة متابعينا» (alphabetical grid, big font), a highlight that spins slowly through the names, slows down with suspense (tick sounds), stops on the winner → big card «بطل الحلقة: @handle» styled like their comment.
- Then a SHORT, fast trick story (≤ 8 s) with a strong hook — attractive to kids/teens (bright colours, fast cuts, funny moment). No slow intros, no dull objects (e.g. a broken charger).
- Last 2–3 s: «اشترك واكتب اسمك… يمكن تكون البطل الجاي!»
- Still: caption «برعاية @handle» + YouTube reply to the winner's comment. Never repeat a previous video's exact layout/text (algorithm).

## 📣 MARKETING PLAN (owner approved 2026-11-30) — applies to every daily run
### Two alternating formats (still one per day)
- STORY day = the series «حيل البقالة» (Abu Saleh's baqala). Every episode = one REAL con/trick that happens in Saudi shops (fake transfer screenshot, quick-change «الفكة», fake bill, "I paid already", wrong-item return, etc.) and how Abu Saleh beats it smartly. Same cast and same store every time (reuse scripts/sard_ep10_v.html / sard_ep11_v.html: store(), counter(), register(), abuSaad() = Abu Saleh, cust()). Episode 1 = ep10 (صورة التحويل), episode 2 = ep11 (الفكة). Number every episode: badge «حيل البقالة | الحلقة N» on the video top-left (y≈300) AND on the TikTok cover, and "الحلقة N" in the title/caption. End with a cliffhanger for the next one ("الحلقة الجاية: حيلة أذكى…") — never promise a date.
- SAUDI-NOW day = the separate series «وش صاير بالسعودية؟»: TODAY's top Saudi trend/news — real, new, immediate (search news first: Saudi news sites + what's trending in KSA today). It can be about security events (explain what happens + safety, like ep9, never political sides), a trending person/clip (talk about the TREND, not attacking the person: no defamation, no mockery, no private individuals' names, only facts already public), new laws/services/prices, etc. (search the latest Saudi news first, pick what most Saudis are talking about today and need to understand), explained like ep9. No politics. Badge «وش صاير بالسعودية؟» on video + cover.
### Hook rules (the first second decides everything)
1. Frame 1 already moving and full of colour: the most surprising picture of the story + 3–5 huge words. No logo, no intro, no "السلام".
2. First spoken words in the first 0.2 s, and they must be a PARADOX or a number that doesn't make sense yet ("اشترى بريال… وطلع كسبان خمسين!", "جوالك صاح… إنذار!"). The viewer must need the answer.
3. Every 1–1.5 s something changes on screen (cut, zoom, object flies in, number counts). Never a still shot.
4. RE-HOOK in the middle (40–55 %): a twist line ("بس بكرة… رجع نفس الرجال!") with a sound hit.
5. Payoff only at the end; the last line ends on a question to the viewer.
### Engagement tricks
- Last line always asks the viewer a direct question to answer in comments ("لو أنت مكانه… كان انتبهت؟ اكتب 👇").
- Caption = hook question + "شاركه مع صاحب بقالة/أهلك" + 4–6 hashtags (#سرد #السعودية + topic + #اكسبلور).
- Shareable value: every video teaches one useful thing people will send to family/friends (protect yourself, know your rights, how something works).
### Growth mechanics (owner approved 2026-11-30) — EVERY video from 2026-12-01
- «اسمك في الحلقة» — ONLY in the baqala series «حيل البقالة» (owner 2026-11-30); «وش صاير بالسعودية؟» is a separate series without names. Every baqala episode ends with: "اكتب اسمك بالتعليقات وتابع… ونكتب اسمك على جدار بقالة أبو صالح في الحلقة الجاية" (TikTok uses its own end card too).
- NAME WALL + «بطل اليوم» DRAW — every «حيل البقالة» episode (owner's rules 2026-11-30, TikTok AND YouTube):
  1. Before writing the episode, read ALL new comments since the last draw on both platforms (vidiq_video_comments on our YouTube ids incl. replies — every page; vidiq_tiktok_comment_list on our TikTok URLs) and merge them into data/names.json (format [firstName, @handle, commentId]; ONE entry per account no matter how many times they commented; skip rude/political/ads/numbers). The first batch (49 real people) is already there.
  2. Wall «زبائن بقالة أبو صالح»: show EVERY real name in data/names.json as small colourful cards (dense grid, the camera pans/scrolls over it; if more than ~60, show the newest 60 + a counter «+N»). Abu Saleh's fictional regulars (office/state.regulars) are used ONLY when there are fewer than 8 real names, and never labelled as commenters.
  3. Draw «بطل حلقة اليوم 🎉»: spin/shuffle over the wall, then pick ONE winner uniformly at random among real entries not already in drawnWinners (python random, seed printed in the log). Append the winner to drawnWinners. Regulars can never win.
  4. MENTION the winner (owner: so we are never liars):
     - In the video: a winner card that looks like their comment — avatar circle with their first letter, their exact @handle, their comment text (trimmed), and «🎉 بطل حلقة اليوم». Voice: «والفايز اليوم… <name>! مبروك 🎉».
     - In the caption/description: «برعاية @handle 🎉».
     - YouTube: reply to the winner's comment with vidiq_reply_to_comment: «مبروك يا <name>! 🎉 أنت بطل حلقة اليوم من حيل البقالة 👉 <video link>» (one reply only; never repeat after an uncertain result).
     - TikTok winners (no handle from the API): show their name + «من تعليقات تيك توك».
  5. The episode opens with «واليوم… قصة <name>» and tells a logical fictional baqala story starring the winner.
  6. Every episode ends with: «اكتب اسمك بالتعليقات وتابع… يمكن تكون بطل الحلقة الجاية!».
- Public goal: "إذا وصلنا ٥٠٠ متابع… تنزل حلقة خاصة: أخطر حيلة" — mention it in the end card/caption until reached; when reached, make that special episode (real promise, keep it).
- NEVER fake giveaways, fake prizes or fake numbers.
### Posting cadence (owner's order)
- TikTok: MAX ONE post per Riyadh day. office/state.tiktokNext = the next free Riyadh date (YYYY-MM-DD). When drafting: if tiktokNext <= today → TikTok destination posts now and set tiktokNext = tomorrow; else give the TikTok destination publishAt = tiktokNext at 17:00 Riyadh (14:00Z) and set tiktokNext = that day + 1. A TikTok destination with status "scheduled" is a success.
- YouTube: immediate, back-to-back is fine (free plan: 3 uploads/day).
- Long YouTube videos: paused until the channel has a few hundred subscribers (they got <100 views). Then 1/week for adults, very colourful thumbnail.

## ⚠️ FIRST CHECK EVERY DAILY RUN (owner's order 2026-11-29)
Before producing anything, read office/state. If it has `dailyDone` equal to today's Riyadh date (YYYY-MM-DD), today's daily video was already made and published from the chat on the owner's order → do NOT make another one; just exit (no card, no ntfy).

### Content direction (owner's order 2026-11-29) — replaces "Content: short, shocking, for everyone" where they differ
- Analyse the SAUDI market, not the international one: what is happening in Saudi Arabia right now, what Saudis are searching/talking about (trends in KSA), and what people NEED to know at this moment. Every fact real, strong and useful, and preferably shocking.
- Format like the owner's reference (Saudi explainer, ~45–60 s): a real current event → "what actually happens behind it" step by step with maps/diagrams → what YOU should do. Big bold captions, a timeline bar of steps at the top, in our identity (charcoal/off-white/copper, Almarai, سَرد mark, Mansour).
- NO politics (owner's order, media-authority rules): never name countries/groups/parties in a conflict, no political opinions, nothing banned or sensitive. Keep current-event videos civic and educational only (how things work + official safety guidance).
- NEVER promote or advertise any other account/person at the end. End with our own follow + like ask only.
- Long YouTube stories: target ADULTS again. Thumbnails must be very strong and COLOURFUL (bright saturated colours, big faces/objects, 2–4 huge words); the kids' thumbnail with dark night colours got no views.

## Pipeline
1. script.json: {"L":[line, ...]} 6–9 short colloquial lines, 20–30 s.
2. Voice (NO download — a download opens a Windows "Save As" dialog that needs the owner; never click any download button in ElevenLabs):
   a. Built-in browser tab on https://elevenlabs.io/app/speech-synthesis/text-to-speech (signed in). Check the voice is "Mansour - Saudi, Natural & Expressive"; dismiss promo dialogs ("Got it"); close the history panel if open.
   b. Install the capture hook with javascript_tool (re-run after any page reload):
      window.__sardFmt='opus_48000_64';window.__sardResp=[];if(!window.__sardHookV2){window.__sardHookV2=true;const of=window.fetch;window.fetch=async function(a,o){let u=(a&&a.url)||String(a);try{if(/\/v1\/text-to-(dialogue|speech)\/.*stream/.test(u)&&window.__sardFmt){const U=new URL(u);U.searchParams.set('output_format',window.__sardFmt);u=U.toString();a=(a&&a.url)?new Request(u,a):u}}catch(e){};const r=await of.call(this,a,o);try{if(/text-to-(dialogue|speech)/.test(u)){r.clone().blob().then(b=>{if(b.size>0)window.__sardResp.push({u:u.slice(0,140),ct:r.headers.get('content-type'),size:b.size,b})})}}catch(e){};return r}};'ok'
   c. Click in the text box, ctrl+a, Delete, type all lines joined with " ... " (one block), click "Generate speech" / "Regenerate speech". Wait until window.__sardResp has an entry with size>0 (ct audio/opus).
   d. Return it padded so the tool result is saved to a file (never into context):
      const b=window.__sardResp.filter(x=>x.size>0)[0].b;const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));'SARDB64:'+btoa(s)+':END'+' '.repeat(Math.max(0,130000-s.length))
   e. python3 voice_pull.py → full.mp3 (leading silence trimmed). Push a copy to voices/sard_epN_voice.mp3.
   If ElevenLabs asks to sign in or credits are out: one ntfy notice and stop.
3. python3 split.py → voice.wav + tl.json.
4. Write fresh full-frame scenes in v.html (one per line). Check frames with python3 shots.py <t1> <t2> ... and look at them before the full render.
5. python3 bed.py → music.wav + sfx.wav.
6. Render: python3 rend.py 0 2 4 ... and python3 rend.py 1 3 5 ... in parallel; concat segNN.mp4 (concat demuxer, -c copy) → vid.mp4.
7. Mix:
   ffmpeg -i voice.wav -i music.wav -i sfx.wav -filter_complex "[1]volume=0.6[mu];[0]asplit[v][sc];[mu][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[m];[2]volume=0.85[s];[v][m][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100" -ac 2 mix.wav
   then mux with vid.mp4 (-c:v copy, aac) → sard_epN_<slug>.mp4.

## 🎬 long6 (2026-12-12 evening) — DONE, do not remake
- «شرح كل شي يصير لجسمك وأنت نايم» JTj2gMzPlm0, public 2026-12-12 18:30Z; promo short zSWOn1qCJpQ (jerk item, 9:16) public 19:00Z. vidIQ 3/3 uploads used today.
- Engine for all future long videos: long/long6_src (white base, full-screen scenes, سرّود side/in/off modes, mood per sentence from voice tags, endscreen zones kept + like/sub row).
- Voice was Google AI Studio (Daro) for THIS episode only — owner has NOT adopted it as the channel voice. Ask before using again.

## 🎙️ VOICE v2 — Google AI Studio (owner 2026-12-14: adopted, NO ElevenLabs subscription)
- aistudio.google.com/generate-speech (signed in hheemmoozaid@gmail.com, built-in browser). Model Gemini 3.8 Flash TTS. Voice = **Mako** (masculine, "Energetic and colorful"). Style (block "Style" box): "Charismatic young Saudi YouTuber from Riyadh, pure Najdi Saudi dialect (never fusha). HIGH energy hype storyteller: fast lively pace, big dramatic swings, loud excited peaks, sudden whispers, real anger, real sadness, explosive laughs, punchy emphasis on key words, smiling voice. Never flat, never calm narrator."
- Script tags: emotions in [brackets] ([excited] [whispers] [sad] [angry] [laughing] [curious] [surprised] [calm] [happy]); sounds in <angle> from the Expression list (<laugh> <gasp> <sigh> <shout> <cough> <yawn> <cheer> <short pause> <long pause>).
- Capture: window.__job(text) in the page (fills textarea, clicks Run, waits, re-encodes data:audio/wav to opus via MediaRecorder in real time) → read window.__b → scr/pullm.py masters it (atempo 1.06, presence EQ, compressor, loudnorm). Free tier ≈ 10+ requests/day; a 10-min episode = 7 chunks of ~1,200 chars.
- Voice Design / Replication are paid → not used.

## 🎨 LAYOUT RULES v2 (owner 2026-12-14 — overlapping text = unacceptable)
- ONE text layer at a time: the yellow KW pill at the bottom carries the message; scenes have NO big captions (only short labels inside objects). Speech bubbles only in the upper-middle, never under the chapter tag.
- Chapter tag = compact pill TOP-RIGHT. Scene focal content stays in local x 60–860 (left ¾); سرّود only at the RIGHT (half body) or off — never between scene characters, never small on the left.
- People stand BEHIND tables (draw person, then table, then food) — never on plates.
- Cards show a body/journey mini-map when the topic allows.
- THUMBNAILS: different template every episode (Bendia: tile grid / ranked columns / one big object + 2–3 words / A→B arrow). Max 3–4 words, one word red.
- Engine for long videos: long/long7_src (items7.js/main7.js). long7 = «شرح كل شي يصير لجسمك لما تاكل».
- 2026-12-14 DONE: baqala 11 DXl4MwgF8_A (winner ليان, public 13:00Z), long7 ZTUz0lG3dzs (public 17:00Z), promo OUgsJY_28tw (17:30Z). vidIQ 3/3 used. Next baqala = الحلقة ١٢ (names from DXl4MwgF8_A comments).
- THUMBNAIL v3 (owner 2026-12-14, LOVED IT): background picture made with Canva generate-image (semi-realistic, rich, glossy objects like Bendia; no text, no people), then our own Arabic text on top: yellow pill title with black + one red word, and a diagonal red corner ribbon (e.g. «١٥ سر!») bottom-right. Grab the 1600px image from the canva.com/M/<id> page (built-in browser, signed in) → OffscreenCanvas JPEG → pull. Upload to Studio via #file-loader + DataTransfer in page JS (vidIQ credits = 0). Drawn-by-code thumbnails were rejected.
- Studio: vidIQ uploads leave «made for kids» unanswered → in Studio set VIDEO_MADE_FOR_KIDS_NOT_MFK before changing visibility.

## 🧭 OWNER FEEDBACK 2026-12-14 (evening) — apply from the NEXT episode
VOICE (not approved yet; tomorrow's episode is the test):
- Laughs far too often and too long → max 1–2 short laughs per 10 min, NO <laugh>/[laughing] tags otherwise; never in shorts except one tiny chuckle.
- Too deep/heavy ("gang boss") → lighter, younger, friendly, kid-appeal, light humour but no silly jokes. Try a medium / medium-high pitch male voice (test Enzo "crisp, eager", Zeno "medium-high", Gero "clear, friendly") with style: "friendly young Saudi big-brother talking to 10–15 year olds, light and warm, energetic but not shouting, smiling, Najdi dialect". Drop atempo/heavy compression that thickens the voice; keep loudnorm only.
THUMBNAIL = most important thing:
- Canva-generated realistic picture + our Arabic text; must look tidy: NO grey/white seams or tilted background panels — the background must fill the full frame edge to edge (generate full-bleed, or fill with the image's own colour), everything framed and aligned.
- Curiosity / slightly scary-mysterious hooks that make kids ask "what is this story?!" (no horror/gore).
FORMAT VARIETY (viewer must NOT predict the episode):
- Stop doing "15 things about X" every time. Rotate formats: real stories (e.g. a famous case told as a story), "12 problems you ignore", rankings/levels, A→B evolution, "what if", mysteries, comparisons, one-topic deep dive. Change the whole structure, not just the topic. Study Bendia's catalogue for variety.
- Avoid religious rulings (fatwa topics) — tell stories/facts, not "حكم".
VISUALS / MOTION:
- Hand-drawn props look fake (brain = chewing gum, lungs = bananas, throat "door" unclear). Use REAL-looking images: generate key scene pictures with Canva generate-image (semi-realistic, consistent style) and animate them (zoom/pan/parallax, arrows, highlights); keep code drawing for UI, text, سرّود.
- Processes (chewing, swallowing, epiglottis) must look like reality: anatomical cutaways that are clear.
- Opening hook was good; keep strong openings.

## 🗓️ 2026-12-15 run notes
- DONE: long8 «ماذا لو صحيت وأنت بحجم نملة؟!» oSqtHY8907g (4:26, engine long/long8_src: Canva photos + Ken-Burns + tiny سرّود inside the scene + side mode for facts), baqala 12 M3h3XZ8OFg0 (winner غدي @غديالعون), quiz pNj2sssvQjs (answer السروات, public 13:00Z). Clip short = vidIQ draft 327eea4d… → publish after 2026-12-16T08:00Z (see names.json longVideos['2026-12-15'].clipShort). Next baqala = الحلقة ١٣.
- Canva: generate-image works only ~4 times/run (AI credits), create-design = no credits. Full-res grab: put media ids as page backgrounds of scratch design DAHdyWFaF0U (edit-design-v2 set_background), open its edit URL in the built-in browser, grab the 1599px images from the editor DOM (OffscreenCanvas→JPEG→base64, ≤250k chars per JS result).
- AI Studio TTS capture: the finished wav appears as <audio src=data:…> only after playback ends; re-encode in page with MediaRecorder (opus 96k) and pull in 250k-char slices. Voice used today: Zeno + friendly big-brother style (owner to judge).

## ⛔ HARD RULE — LONG VIDEO LENGTH (owner 2026-12-15: «ليه الطويل 4 دقايق بس؟»)
- long8 came out 4:26 because the run wrote only ~2,300 chars (3 voice chunks). NEVER again.
- Every long video: script ≥ 6,500 clean chars (no tags) → 7 voice chunks → final 9–11 min. Check `len(clean text)` BEFORE any voice generation; if < 6,500, keep writing.
- Canva images are limited (~4/run): reuse each image across several beats (different crops/zooms, highlights, arrows) and fill the rest with code scenes + سرّود — never shorten the script to fit the images.
- If the run can't reach 9 min (quota/time), DO NOT publish a short "long" video: publish the shorts, save the long as a draft for the next run, and notify the owner via ntfy.

## 🎬 OWNER DIRECTION 2026-12-15 (MANDATORY from 2026-12-16) — "cinematic real stories"
CONTENT: channel = stories & curiosities told like real life. Rotate: (1) REAL true stories, especially Saudi (historical events, a real Saudi person/soldier/pilot/captain incident that was published in news) — fact-checked with sources; (2) comparisons; (3) "ماذا لو"; (4) curiosities lists only sometimes. Never predictable. NOT gloomy, NOT dark backgrounds, NOT boring premises (e.g. "run from the cat" = rejected). Warm, close to kids' hearts, fun, surprising.
LENGTH: 9–11 min (up to 15). Never shorter.
VISUALS: everything moves — background AND foreground: constant camera motion (push-in, pull-out, pan from top/side, whip transitions, punch-zoom on the strong moment: something breaks/falls/explodes), small kinetic details kids love (a clock shatters, glass cracks, paper flies), infographic overlays, maps, numbers. Cinematic, like real footage. NOT "one still picture + سرّود talking in the middle".
VOICE: test a different voice each day until the owner approves one. Must be: close to kids, warm, a bit fast, energetic, natural like a real person talking (not a radio announcer, not slow, not one flat rhythm, not "fakhm"). ZERO English words anywhere in the script (no English terms, no brand names in English, no "REM", no "OK"); write numbers/terms in Arabic. Check pronunciation glitches (e.g. extra letters like «أفكارس»).
THUMBNAILS: compare with reference channels; bright, full-bleed, curiosity, clean framing.
GOAL: at least one long video ≥ 1,000 views.
REFERENCE VIDEOS (study camera/editing): _RZacypQOxE, GAybZ7Ph4TU, 6EGqV6Jr7iA — see engine/STYLE_GUIDE_v3.md (analysis) once written.

## 📌 EDITORIAL PLAN (owner 2026-12-15: «أنت اختار كل شيء… اللي يضرب معانا»)
- Follow engine/STYLE_GUIDE_v3.md for EVERY long video (pacing 14–17 shots/min, 22+ in minute one, camera always moving, impact every 8–12 s, warm saturated lighting, depth from split Canva layers, almost no on-screen text).
- Order of long episodes (verify every fact against the guide's sources before voicing):
  1. 2026-12-16 «نيزك وبار — حجر نزل من السما!» (real Saudi story, mysterious, no real-person likeness issues).
  2. «البئر رقم ٧» (1938, Dammam No.7).
  3. a «ماذا لو» second-person story in Sardo style (warm family, escalating stakes).
  4. «السعودية ٢ – الأرجنتين ١» — NO drawn/generated likeness of real players; show crowd, ball, scoreboard, fans, stadium.
  then rotate: real story → comparison → ماذا لو → real story…
- Live progress for the owner: at each stage (script ready, voice done, render done, uploaded) send a short ntfy (topic sard-ibrahim-5pm) so he can follow the "company" live.

- 2026-12-16 DONE (owner's PC was off, morning run missed; manual session): long9 «نيزك وبار» mJ-xo_ul77o (9:42, public ~15:10Z, NEW engine long/long9_src/main9.js = cinematic photo engine: Wikimedia Commons real photos, angle-cut every ≤3.6 s, punch-in, handheld drift, warm grade+grain, map routes/pins on Arabic satellite map, counters, date stamps, stickers, fireball/impact/shatter/sand/stars micro-events, synth SFX bed9.py; ONE text layer at a time). Voice = Puck + custom kid-friendly Najdi style (owner to judge). Promo short gN0BJiBV7i8 scheduled 15:40Z (+30 min, owner asked shorts spaced 30 min). long8 ant clip 95BcJGEs4qo was published by the scheduled run. vidIQ 3/3 used today. Both set NOT made for kids; long thumbnail uploaded in Studio. Next: 12-17 = baqala الحلقة ١٣ (names from M3h3XZ8OFg0) + quiz; next long = «البئر رقم ٧».
- Canva AI credits EXHAUSTED → use Wikimedia Commons (credit in description) for real photos.
- Upload size: GitHub raw limit 100 MB → final long encode 2-pass ~1180k video + 96k AAC (≈93 MB for 9.7 min).

## 🛑 OWNER FEEDBACK 2026-12-16 on long9 (MANDATORY for every next long)
- NO background music at all (voice + light SFX only).
- NOT Google/Wikimedia real photos as the main visuals. Story scenes = AI-generated, semi-realistic look-alike scenes (e.g. Messi story: AI stadium + a Messi-like figure, not real photos). Insert a FEW real archival shots, labelled on screen «لقطة حقيقية», so viewers pause to look.
- Camera: calm. No fast zoom-in/zoom-out, no left/right swings, no shaky "رجة". Gentle slow push only.
- No fake glint/sparkle effects. Don't repeat the same location (desert after desert) — vary scenes.
- Narration must be gripping (storytelling craft), not a list of facts.
- Reference to study: https://youtu.be/b_ximEFoOvg
- Owner wants SHORT replies (his tokens), and do everything he asks without long talk.
- Shorts spaced 30 min apart. Baqala voice = Mansour (ElevenLabs, only ~330 credits/month free → keep script ≤330 chars incl. tags).
- vidIQ 3/day exhausted → upload via YouTube Studio in the built-in browser: open /videos/upload?d=ud, set input[type=file] with DataTransfer of a fetched raw-GitHub blob, fill #textbox via execCommand insertText, NOT_MFK radio, next×3, schedule (date via calendar click, time field type "7:10 ص").
- 2026-12-16: baqala 13 jZ8eoj8y0FQ (winner سما @ماجدالمالكيماجدالمالكي, 60-name full grid) scheduled 16:10Z; Mansour voice.

- 2026-12-17 DONE: long10 «البئر اللي غيّر السعودية!» VK34GLown5M (10:11) + baqala 14 2wodnYi33z4 (winner شيهانة, 60 names, Google Puck voice; ElevenLabs Mansour credits exhausted). Owner said long9 (Wabar) HIT → keep that storytelling pattern.
- IMAGES NOW: Canva Dream Lab in built-in browser (owner's Canva Pro account «التميز بلس», signed in). Method: tab at canva.com/dream-lab/create, resize_window 5000x3000 so grid thumbnails load at 1811px; submit prompt = focus textarea[aria-label="تعليمات نصية للصورة"] + execCommand insertText + real Return key; read via window.__groups()/__find (scroll document) and encode to 1600x900 JPEG in-page. Never click download buttons.
- NEXT long: السعودية ٢–١ الأرجنتين (owner request). Avoid real player likeness; use jersey backs/silhouettes/crowd.

## 🛑 OWNER FEEDBACK 2026-12-17 on long10 (MANDATORY from 2026-12-18)
- MOTION, not stills: every AI scene must MOVE inside the frame (image-to-video clips): drillers working + rig running; cars and camels driving; ship sailing with crew moving; city with moving cars; students walking to school; camp people waking/walking; sea creatures swimming; wind turbines spinning; oil gushing up then falling back. Camera pans alone are NOT enough. Real archival shots («لقطة حقيقية») may stay still.
- AMBIENT SOUND per scene (no music): drilling machines, desert wind, crickets at night camp, car engines on sand, school bell + kids chatter, sea waves/gulls, crowd cheering, turbine hum. Voice stays on top.
- On-screen text = short KEY POINTS (رؤوس أقلام), NOT subtitles of what is said; must appear EXACTLY when the word is spoken (not one shot late); vary position (not always bottom-center).
- Remove the repeated "pop/زط" sound on every text; keep only strong hits (like «يفور!» which he liked).
- Sticker/text colours that clash looked bad; keep clean palette (yellow/white/black + one accent).
- Don't reuse the identical image repeatedly; if a place repeats, show a different moment/angle with movement.
- Goal: viewer never bored — something moves and sounds every second.
- Owner 2026-12-17: don't depend on Canva/external sites — build motion in our OWN engine; pull useful skills/tools/CC0 sound packs from GitHub (git clone works; pip/npm blocked). Plan: depth/parallax 2.5D on AI stills (split layers), procedural motion (smoke, oil, water ripples, wheels, turbines, dust, crowds sway, walking via mesh warp), CC0 ambience from GitHub sound repos; AI video only as a supplement.
- 2026-12-17 sample long11 (long/long11_sample: motion.py OpenCV remap motion + aud.py synth crowd). Owner: lower the crowd hiss/noise volume (keep it softer under voice). Match actions (shots, goals, saves) must be MOTION-GRAPHICS animation (drawn players, ball flying, net) re-enacting what really happened — not real photos. Players generic/stylized (number + kit colours), no real-person likeness.
- 2026-12-18 DONE: long11 «السعودية ٢–١ الأرجنتين» QaT9vFBg0pk (9:31, engine long/long11_src: drawn pitch re-enactments + Dream Lab stills with in-scene motion + procedural ambient bed, no music) + clip IiU1M_-6m18 (11:30Z). Dream Lab images download directly from media.canva.com signed URLs in the container (curl works). long10 CTR 1.9%/1.3k → title changed once. vidIQ 2/3 used.

## 📊 ANALYSIS 2026-12-18 (owner asked) — reference «الدقيقة 91» 25VuNlMqtxE (259K views, 9 min) + our channel
- Our longs: Wabar mJ-xo_ul77o 7.3K (HIT: mystery + Saudi + space, curiosity title «حجر نزل من السما على السعودية!»); Well7 VK34GLown5M 57/day; food 589, sleep 453; ماذا لو ~200–330; ant 18. Argentina QaT9vFBg0pk just published by the scheduled run.
- Reference style = FLAT 2D MOTION-GRAPHICS EXPLAINER (not photos): bold team-colour backgrounds (vertical stripes), ONE huge Arabic keyword/number per shot (white/yellow, very big), new visual every 3–5 s, animated props (contracts, suitcase of money, flip-clock dates, scoreboards, gauges, checklists, timelines, line maps, puzzle pieces, rocket, ECG line, spotlight silhouette «؟»), counters that roll, cut-out character figures, crests/icons. Question title «لماذا…؟», numbered reasons «السبب الأول/الثالث» cards, chapters every 60–90 s, pinned question in description, brand end card.
- NEW DIRECTION: build this flat motion-graphics system in our own engine (canvas/cairo): templates for keyword-shot, number-counter, date-flip, contract-paper, scoreboard, timeline, map-route, checklist, versus, reason-card; team/theme colour palettes; pop/slide/stamp animations every shot; light SFX (whoosh, tick, stamp, cash) + scene ambience; no music.
- Voice fixes (owner: Google voice sounds mic-muffled, pauses, low energy, says English like «سيريس»): trim every silence to ≤0.25 s, +8% tempo, presence EQ + compression, and run ASR (faster-whisper) on every chunk to catch English/garbled words and regenerate that line. Scripts: zero English words or Latin letters. Preferred long-term: ElevenLabs Mansour if owner buys a plan.
- 🎵 OWNER 2026-12-18 (overrides "no music"): LONG videos get strong, energetic/epic background MUSIC (different track per video, low under voice, ducked) PLUS scene ambience SFX. Shorts unchanged.
- OWNER 2026-12-18: tomorrow's long must be produced and delivered in chat FIRST (not uploaded); publish next day after approval. Liked the 12-18 Argentina voice.

## 🛑🛑 2026-12-18 (owner, angry): ZERO English words — ever
- The TTS READ OUT the emotion tags ([excited]→«اكسايتد», [serious]→«سيريس», [warm]→«ورم»). NEVER put [english tags] in TTS text again. Put tone only in the Style box, in plain words.
- Before delivering: ASR every chunk and search for transliterated English too (اكسا/سيريس/ورم/كيوري/سربرايز/ويسبر/لافس), not just Latin letters. Cut or regenerate.
- No English words in my replies either.

## ⚽ Next long (day after 12-19): FOOTBALL in the «الدقيقة 91» style (ref 25VuNlMqtxE)
- Many bright team colours, striped backgrounds, big keyword per shot, numbered reasons, scoreboards/contracts/timelines, generic players (no real likeness).
- Background music: match the type of music that channel uses (energetic sports-explainer beat), unique track.

- 2026-12-19 DONE (scheduled run): baqala 16 ZK_3ExpolwE (winner ضي @ضيالنمري, replied in Studio), quiz XvJrpSKyjgI (answer النفود; board from pNj2sssvQjs). long12 «فرس نهر بالسعودية؟!» rendered 9:10 → videos/sard_long12_green_arabia.mp4 + long/sard_long12_thumbnail.jpg + long/long12_src/meta_final.txt, NOT published (owner order: approval first). On «نزله»: upload raw URL, publish public, set thumbnail + NOT_MFK in Studio, cut clip short, then git rm the mp4. 12-18 long CTR 1.6%/7.9k → title changed once. vidIQ 2/3 used.
- AI Studio TTS (new UI 12-19): Audio → «Create new dialog», speaker Puck, Style box text (no [tags] in text). In page: window.__job/__bg + WebCodecs opus encode (__enc) → slices __sl(i) padded to ≥130k chars → long/long12_src/oggmux.py. Dream Lab history keeps old generations: resize 5000x3000, read img.currentSrc (/v2/files/ signed) and curl them.

- 2026-12-20 DONE (scheduled run, even day = long + clip): long13 «هدف العويران ١٩٩٤» XwwZ7Esj8BI (9:19, engine long/long13_src: flat motion-graphics + pseudo-3D pitch re-enactments (solo run/header/penalty/long shot/save), scoreboards, flags, group tables, music + crowd ambience; voice Puck via AI Studio, helpers __job/__full/__enc/__sl now saved in long13_src notes) + clip short q1GUEHDrXnQ (publishAt 11:20Z). Both NOT_MFK in Studio. long12 _K9_a0y9vvA CTR check due after 12-20 19:45Z → next run. vidIQ 2/3 used.

## 🌠 2026-12-20 OWNER DECISION: next longs copy the WABAR hit (mJ-xo_ul77o, 13.4K views, breakout 114)
- Formula: real Saudi place + sky/space/nature mystery + "حجر نزل من السما على السعودية!" style title (shock statement + emoji), realistic thumbnail, same storytelling/visual style as Wabar (long9/long10 engine).
- Overrides the football-91 plan for now. Green-Arabia (_K9_a0y9vvA) got 23 views day 1; Messi 297.
- Next topic candidate: فوهة الوعبة (giant crater in Saudi — meteor or volcano?).

- 2026-12-21 DONE (scheduled run, odd day): long14 «حفرة عملاقة في السعودية… مين سوّاها؟!» UytVFG4pq5o (9:29, فوهة الوعبة, engine long/long14_src) + baqala 17 LnB0bzsWovA (winner راكان @Sal-c5n3v, reply posted) + quiz WGCuURbVGWg (answer حرة كشب, publishAt 11:50Z, board حور/آية/حبيبة). All NOT_MFK. Clip short = vidIQ draft 5768949d… → next run publishes it after 08:00Z (names.json longVideos['2026-12-21'].clipShort). XwwZ7Esj8BI CTR 3.2%/62 → title changed once. Canva Dream Lab credits used up until 31 Dec (4th prompt refused). Comments: read in Studio comments page (public watch page hides comments: restricted mode). Next baqala = الحلقة ١٨ (names from LnB0bzsWovA).

## 🧭 2026-12-22 OWNER NEW DIRECTION (overrides Wabar/football plans)
- Daily output = ONE long + ONE baqala names short. Nothing else.
- Long topics: NOT dry science/geography. Everyday-life info that touches everyone, light & funny, credible, short per fact, every shot grabs.
- Model: «شرح خفيف» (UCmlZS8rACiEuiqoWa9VnE6w, Saudi, 10K subs) — «أشياء نستخدمها كل يوم… لكنها صُنعت لشيء آخر!» 291K views, 8 min.
- Many kids watch on adult accounts: keep everything kid-safe, but channel stays NOT made for kids.
- Monetization: YouTube «inauthentic content» (mass-produced / template with little variation). Baqala must vary: new story, new trick, real voice/commentary, different scenes each episode; never the same template with only a name swap.
- Series proposal: «أشياء تسويها كل يوم… وما تدري ليش!» (everyday objects/habits secrets).
- 12-22: Baqala template must change: new look/scenes/structure each episode. Before applying for YPP (only when ~4K hrs): set the most identical/weak shorts (early سؤال اليوم + look-alike baqala) to PRIVATE (not delete). Shorts watch time doesn't count to 4K anyway.

## 📝 2026-12-22 OWNER RULE (from 12-23 on) — names short OPENING is fixed, template varies
- First seconds of EVERY names short MUST be: «اكتب اسمك!» hook → why: «عشان يطلع اسمك في قائمة المتابعين» → «وهذي قائمة متابعين أمس» (show yesterday's names list) → then draw/winner → then the new story/trick.
- This opening is what brought the views. Keep it every day; only change look/setting/story/colors after it.

- 2026-12-23 DONE (scheduled run): long16 «ماذا لو انقطع الإنترنت عن العالم كله… يوم كامل؟!» VKAEFvcdF1E (7:00, engine long/long16_src, Puck voice) + baqala19 wj-0h31ygzY (new fixed opening: اكتب اسمك → ليش → قائمة متابعين أمس → سحب; winner كيان @عليالقحطاني-ط8ث, trick = swapped price sticker) + clip vaZQNDAhxTE. vidIQ 3/3. Bridge dropped before Studio steps → NEXT RUN FIRST: set long/sard_long16_thumbnail.jpg on VKAEFvcdF1E, NOT_MFK on all 3, reply to كيان's comment on XU7MP_1JtUU. AI Studio TTS once improvised extra sentences after the text → style box now ends with "Read ONLY the given text… do not add anything"; always ASR-check chunk tails.

## 🛑 2026-12-24 OWNER RULE (overrides 12-22 everyday-series & all older plans)
- EXACTLY 2 uploads/day: 1 long in the WABAR style (mJ-xo_ul77o, 16.5K views) + 1 names short. NO promo/clip shorts, NO سؤال اليوم, NO ماذا لو.
- Long = real Saudi/Arab dramatic story/mystery, realistic cinematic images (NOT flat cartoons), Wabar-like opening & realistic thumbnail. Owner hated the cartoon thumbnail of OS20OVhhoSo.
- Names short opening fixed (see 12-22 rule). Space uploads ≥3h.
- Data 12-14→12-24: Wabar 16.5K; every other long <600. Names shorts eps 13/15 = 5.7K/6.7K, eps 16–18 collapsed (<100) when 3–4 shorts/day were posted → cannibalization.
- Scheduled task trig_01HeLKV2qJAmja9fd9WV8EEC prompt rewritten 12-24 to these rules.
- 12-24: Canva team التميز بلس (Education) AI image quota EXHAUSTED (Dream Lab 99%, MCP generate-image 'exceeded your credit quota'); renews 2026-12-31. Owner says use التميز بلس. Until then: real public-domain photos (Wikimedia/NASA/Saudi gov) labelled «لقطة حقيقية» + Ken Burns.
- 12-24 trend check (vidIQ outliers, small AR channels, 3 months): «ليش العالم خايف من السعودية؟ (فيلم وثائقي)» C_SuTpOSQAs 60K/380x (1.4K-sub channel); Saudi true-crime (سجل الجريمة 116K/118x) and Saudi «real horror» (ما وراء القمر 137K) also hit but clash with kid-safe rule — owner to decide. Proposed direction: Saudi-pride/mystery documentaries like Wabar + C_SuTpOSQAs.
- 12-24 long18 d5ZQQEiV4tA (Hegra/الحِجر) = template for Wabar-style real-photo longs while Canva is out: Wikimedia photos fetched IN THE BUILT-IN BROWSER (commons.wikimedia.org tab; container IP is 429-rate-limited), canvas-encoded 1920x1080 q.62, pulled ≤~800k chars per call; credits in description; tpl18 adds «لقطة حقيقية» tag; must 2-pass encode to <95MB for GitHub (photos are heavy).

## 💎 2026-12-24 OWNER RULE — variety + PREMIUM look
- Longs ~10 min, STRONG topics, VARY every day — NOT only geography/science. Rotate: Saudi mega-projects & engineering (جدة تاور، ذا لاين، المكعب…), true Saudi/Arab success & brand stories (البيك، المراعي…), real survival/rescue stories, big real mysteries/events, «ليش العالم يحسد/يخاف من السعودية» style documentaries. Clean, kid-safe, no politics/religion rulings.
- Design must look PREMIUM/cinematic, not childish: dark rich grading, letterbox, film grain, subtle light leaks, elegant lower-thirds and number counters, real photos/footage with slow camera moves; NO cartoon kids, NO rays/stripes/bubbly pills, NO flat cartoon objects in longs.
- Thumbnail premium: real dramatic photo, cinematic contrast, bold short title (one red word), clean — not cartoon.
