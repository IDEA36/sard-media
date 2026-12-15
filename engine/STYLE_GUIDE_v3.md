# STYLE GUIDE v3 — "Cinematic real-story" long videos (analysis of the owner's 3 references)

Written 2026-12-15 for «سَرد | SARD» (@SARD14). Applies to every long video (9–11 min, 16:9, 1920x1080, 30 fps) from 2026-12-16, together with the owner direction at the end of engine/README.md.

How this was measured: each video was opened in the built-in browser (muted), the transcript panel was read, and a script stepped the <video> through the whole file every 0.5 s, drew each frame to a 48x27 canvas and logged a colour-histogram difference (a big jump = a shot change), brightness and saturation. A second pass compared frame pairs 0.5 s apart (every 3 s) and solved for the zoom/shift that best maps one onto the other, which classifies the camera move (push-in, pull-out, pan, locked). Screenshots were taken at ~25 timestamps per video. Audio was NOT listened to (muted on purpose), so music/SFX notes are inferred from the on-screen sound-words and the edit rhythm.

Shot-change numbers are given at two thresholds: "hard cuts" (histogram jump ≥ 0.30, conservative) and "all shot changes" (≥ 0.20, includes big re-framings and flashes).

---

## 0. TL;DR (the 12 things that matter)

1. All 3 references are the SAME genre: second-person «ماذا لو / تخيل» life stories in Saudi dialect, told as a chain of small everyday scenes with a recurring Saudi family (أمك، أبوك، جدك، أختك جود، صاحبك مازن، الجيران). Two are from **سردو | Sardo** (@Sardox10, 47K subs, 42 videos, near-daily uploads, 100K–1.1M views each). One is from **لميح | Lameeh** (@Lameeh1, 63.7K subs), a newer channel with the same format.
2. **The hook is a cold open on the most physical moment**: something breaks in the first 3 s (an alarm clock smashed, a phone falling and caught, a tower sinking under your weight). The narrator explains nothing until the title line, which lands at **0:28–0:50** («مبروك صرت مستذئب»، «مبروك تقدر تطلق شباك…»).
3. **Pacing**: average shot is **3–5 s** (12–20 cuts per minute). In the first minute it is **~2 s** (Lameeh: 27–35 shot changes in minute 1). Our «لما تاكل» long video averages **10–13 s per shot**, about 3x slower.
4. **The camera is almost never locked**. The dominant move is a slow push-in (+2–8 % scale per second). Short punch-ins (+7–8 % in 0.5 s) hit impacts, and pans are rare. Most of the energy comes from **cutting between angles** of the same scene: wide → close-up insert → low angle → over-the-shoulder → POV.
5. **Shot grammar = real cinema**: top-down establishing shot, macro inserts with shallow depth of field (blurred lamp bokeh), floor-level low angles, a mirror over-the-shoulder shot, a phone-screen POV, cut-aways to consequences (the neighbour downstairs wakes up), and split-screen cross-sections.
6. **Kinetic micro-events every 5–10 s**: shards and impact lines when something breaks, motion streaks, dust and debris, water splash, sparks, a squash-flat gag. Each one gets a sound-word sticker (طقق! / طراااخ!).
7. **Text on screen is minimal**: no subtitles. There are 1–3-word sound/reaction stickers (yellow/orange, thick white or black outline), speech bubbles for side characters, phone-UI inserts, small yellow location tags, and in-world signs. The only big text is the end-card question.
8. **Look**: mid-brightness (average luma 90–136 of 255), saturated (0.31–0.48), with lit scenes: practical lamps, moon, sunset rim light, film grain or a soft VHS texture, vignette, and sometimes letterbox bars. Our long videos sit at luma 144–210 with saturation 0.20–0.38: white backgrounds and flat light.
9. **Narration**: 2nd person, present tense, short clauses chained with «و…», very concrete actions (تمد يدك، تسحب، يطيح), a small joke every 8–12 s, no lecturing. The ASR transcript gives **~120–140 words/min** (true pace is a bit higher, ~140–155).
10. **Structure**: 12–20 chapters of 30–75 s. The stakes escalate from me alone at home, to family chaos, to friends and experiments, to the neighbourhood and the public, then a real rescue or show climax, then the power failing at the worst moment, then a warm or funny ending. The **CTA is a choice question with 2–3 options** on an end card.
11. **Thumbnails** (Sardo/Lameeh): glossy 3D render of the black round-head hero, extreme emotion, the power shown mid-action, a 2-word Arabic phrase in the 1st person («جسمي صار حديد!»، «انولدت خشب!») in white + yellow/cyan with a black outline, and "!" every time. Bendia uses a white catalogue grid or 2 caricature faces with labels.
12. **For us**: keep سرّود and our real-story direction, but copy the CRAFT: cold-open hook, 3–5 s shots, camera always moving, inserts and angles from multi-layer Canva plates, micro-events in code, sound-word stickers, warm lit palettes, end question with options.

---

## 1. Per-reference analysis

### 1.1 «ماذا لو انولدت وأنت خشب؟!» — لميح | Lameeh (_RZacypQOxE)

| Field | Value |
|---|---|
| Channel | لميح \| Lameeh — @Lameeh1 — 63.7K subs, 29 videos |
| Views / date / length | 22.4K in ~1 day / 2026-12-14 / 12:26 |
| Category | Film & Animation |
| Format | «ماذا لو» life story, 2nd person; you turn into whatever material your palm touches (wood, iron, water). 20 chapters. |
| Transcript size | ~1,715 words (ASR) → ~138 wpm |
| Shot changes | hard 156 (avg **4.8 s**) · all 280 (avg **2.65 s**) |
| Per minute (all) | 35, 28, 32, 21, 20, 14, 18, 19, 21, 24, 18, 21, 9 |
| First 30 s / 90 s | 19 / 45 shot changes |
| Look | luma 113, saturation 0.48 (the most saturated of the three), cool/teal bias with warm accents |

**Hook (0:00–0:31): flash-forward cold open, then rewind**
- 0:00 Close-up: hero (iron) on a railing above the city at night, gripping the rail. Hard cut at 1 s.
- 0:02–0:06 Wide shot of the city's biggest fountain tower lit in blue and purple, water jets firing, with a slow push-in. Narration: «هذا أنت… حديد فوق برج أكبر نافورة في المدينة… والبرج ينزل معك».
- 0:07 Two-shot: the friend speaks through an earpiece, «لا تغيّر… ناقصنا وزنك».
- 0:13–0:16 The crowd stands up from their chairs (wide shot, then a medium on the dad holding his phone).
- 0:18 POV over the dad's shoulder: the phone flips to vertical and shows the tower sinking.
- 0:20–0:27 A paradox line sets up the question: the kid who used to break the house chairs is the only one who can switch on the fountain.
- 0:28 «نرجع لأول شي…» rewinds to the birth (0:31 chapter «الولادة واللمسة الأولى»).

**Story beats (chapters):** iron atop the tower (cold open) → birth + first touch (a wooden name plaque, the wood "grain" crawls up the arm) → grandpa's chair breaks → friend Mazen → the wooden door → becoming water → flowing under the door → years pass → the event manager → the pool → upside down → stuck in a glass with a straw → the red button → grandpa returns → the show → the tower → becoming iron → floating → after the show → question. **Bookend**: the ending (11:04–11:46) replays the cold-open moment from the inside, with the same line from Mazen and the dad flipping his phone again. That closes the loop.

**Camera & editing:** every shot looks like a short animated clip (illustrated frame + continuous subtle motion: crowd idle, water, lights). The motion solver found **0 static frames**: something always moves. Camera moves are gentle push-ins (e.g. +3 % at 9:52). Most of the energy comes from 2-second cuts between wide, medium, close-up and POV. Inserts: the name plaque, the phone screen, a glass with the hero's face pressed against it.

**Key-moment visualisation:** the material change shows as a texture spreading over the body (wood grain, then iron sheen). Water-form hero = a blue glossy blob with a face. Stuck in a drinking glass = the hero's face squashed against glass with bubbles. In-world signs carry jokes («ممنوع الرش خارج الحوض»).

**Text/graphics:** chapter titles only in the description/chapters, a wooden name plaque «لميح» (channel name as a prop), signs, and floating icons at the end for the choice question (a wooden log vs a water drop).

**Colour/light:** night city in teal/purple/neon, warm string lights, Saudi interiors (arches, sadu patterns, majlis chairs), Gulf clothing (shmagh, abaya, thobe).

**Narration:** fast 2nd person, family banter, dad-joke tags (the dad keeps filming «من السرير» and saves a folder of "successful attempts").

**Ending/CTA (12:20):** «لو تقدر تتحول لشي واحد تلمسه الحين… أول مادة بتختار؟» A single choice question plus the description CTA «اكتبها بالتعليقات 👇» and «اشترك… عشان توصلك قصص ماذا لو الجاية».

---

### 1.2 «ماذا لو صحيت فجأة وتحولت إلى مستذئب؟!» — سردو | Sardo (GAybZ7Ph4TU)

| Field | Value |
|---|---|
| Channel | سردو \| Sardo — @Sardox10 — 47K subs, 42 videos |
| Views / date / length | 115K / 2026-11-14 / 14:50 |
| Format | «ماذا لو» transformation story in 2nd person. 12 chapters, a power used for everyday comedy and then for a real rescue. |
| Transcript size | ~1,738 words (ASR) → ~117 wpm (more pauses and gags than the others) |
| Shot changes | hard 140 (avg **6.3 s**) · all 213 (avg **4.2 s**) |
| Per minute (all) | 21, 19, 26, 24, 19, 14, 7, 16, 6, 9, 10, 11, 10, 12, 9 (front-loaded: the first 5 min cut 2x faster than the second half) |
| First 30 s / 90 s | 10 / 33 |
| Camera moves (295 samples) | push-in 18, pull-out 2, pan 9, locked-with-animation 126, cut/large-motion 109, fully static 31 |
| Look | luma 91, saturation 0.35, night blue with warm practical light; letterbox bars; film grain |

**Hook (0:00–0:35): something breaks before any explanation**
- 0:00–7.5 ONE continuous shot: a wide bedroom at night (moonlit window, posters) **pushes in** and slides to the bedside table. The arm comes out of the blanket and slams the ringing alarm (red "ringing" lines around it).
- 0:07 **Impact**: the clock shatters with shards, white impact lines and a dust puff (the table and floor tiles crack too, per the narration).
- 0:09 **Cut-away to the consequence**: the neighbour downstairs opens his eyes, the alarm clock next to him (a gag).
- 0:11–0:14 Side view in the hallway: he reaches for the light switch and pulls the whole switch plate off the wall. Sound sticker «طقق!».
- 0:17 **Insert close-up**: a hairy hand against the door, with the reaction sticker «شعر؟!».
- 0:19 Low angle on hairy legs and feet, sticker «ومنا بعد!».
- 0:23 Medium shot: wolf ears on the head, a scared face.
- 0:28 **Over-the-shoulder mirror shot**: he raises his arms, and the reflection is startled too and "steps back first" (a joke).
- 0:32 Title drop: «مبروك… صرت مستذئب».

**Story beats (chapter list):** waking up as a wolf → first howl… and mum's sandal (نعال) → super smell exposes everyone → hearing the whole neighbourhood → baqala trouble with a chicken → the barber vs super hair → testing strength at the gym → jumping over houses → the neighbour tries to catch me → a child trapped in a burning warehouse (rescue climax) → the power fades at the worst moment (a water tank falls, squash-flat gag) → back to human at sunrise, and the bill arrives (ending gag: the bill for damages, mum, dad «تعال شيل…»).

**Every camera/editing technique observed (with timestamps)**
- Continuous push-in plus lateral drift from wide to medium (0:00–0:07).
- Impact shatter with shards, radial impact lines and debris (0:07).
- Consequence cut-away to another room (0:09).
- Side-on staging like a theatre set (0:11, 1:40 street with cat and dog).
- Insert close-ups of hands and feet with reaction stickers (0:17, 0:19).
- Mirror over-the-shoulder (0:28).
- Big close-up with glowing yellow eyes and a dark vignette (2:30).
- Shop interior with colourful shelves as a backdrop (3:50); speech bubble for a side character (5:45 barber: «احسب المشوار علي»).
- Sound sticker «طراااخ» on impacts (7:00 table smash; 12:22 water tank, orange text with white outline).
- Phone-UI insert (8:50: a messaging screen held in front of the night street).
- A worried close-up of a side character (10:00).
- Sunrise backlight with bloom and rays behind the hero, the "power fades" beat (13:10).
- End card: night sky, moon, the question in white plus a yellow line (14:35).
- Push-in examples from the solver at 1:40, 2:49, 3:28, 4:07–4:43, 6:08–6:10, 11:22. A fast punch-in (+7 % in 0.5 s) at 4:13, and a pull-out at 6:46.

**Colour/light:** deep blue night interiors with warm lamp pools; streets with lamp halos; warehouse orange/fire; sunrise gold at the end. Film-grain/VHS texture and soft vignette on every frame, letterbox bars top and bottom (a cinematic cue).

**Narration:** «تخيّل تصحى من النوم وتحاول تطفي المنبّه… تضربه بيدك… ينكسر المنبّه والطاولة والبلاط». Rapid cause→effect chains, a gag every few lines (the cat says «مياو» when you try to howl; the cat and dog line up "like a band waiting for backup").

**Ending/CTA:** «لو صحيت مستذئب… وش أول قدرة بتجربها؟ القفز ولا القوة ولا حاسة الشم؟ اكتب اختيارك بالتعليقات» plus a final joke about mum's sandal. The end card repeats the question on screen.

---

### 1.3 «ماذا لو استطعت اطلاق الشباك العنكبوتية!» — سردو | Sardo (6EGqV6Jr7iA)

| Field | Value |
|---|---|
| Channel | سردو \| Sardo — @Sardox10 |
| Views / date / length | 149K / 2026-11-08 / 16:18 |
| Format | «ماذا لو» power story, 16 chapters, family (sister Jood, friend Mazen) → neighbourhood rooftops → town missions (car stuck in sand, rolling rock, egg race, a bus that won't stop, a stadium-stairs rescue) → spider-dance ending |
| Transcript size | ~2,254 words (ASR) → ~138 wpm |
| Shot changes | hard 220 (avg **4.4 s**) · all 326 (avg **3.0 s**) |
| Per minute (all) | 30, 21, 18, 28, 20, 17, 21, 20, 23, 21, 21, 20, 20, 13, 13, 13, 7 (steady ~20/min for 12 minutes) |
| First 30 s / 90 s | 16 / 40 |
| Camera moves (325 samples) | push-in 15, pull-out 4, pan 14, locked-with-animation 91, cut/large-motion 118, static 83 |
| Look | luma 136 (the brightest), saturation 0.31, warm (+16 red-blue bias); daytime exteriors in pastel sand tones |

**Hook (0:00–0:56)**
- 0:00 **Top-down god's-eye shot**, slightly rotated (a dutch angle): the hero asleep, the phone buzzing on the nightstand. A slow rotation/push.
- 0:05 Side angle: the arm stretches out of the blanket.
- 0:08 **Macro insert with shallow depth of field**: the phone vibrating towards the table edge, lamp bokeh behind it.
- 0:10 Close-up with the foreground hand blurred: the phone on the nightstand.
- 0:13 Medium shot: the phone falls, and the hand reaches out.
- 0:15 **Floor-level low angle**: the phone about to hit the tiles, with streak lines.
- 0:17–0:19 **Web shot**: a white line from the palm catches the phone and yanks it back.
- 0:23 Close-up: the phone smacks the forehead (a bump mark), and the alarm stops. «على الأقل سكت».
- 0:38 He pulls the pillow, the blanket comes too, and a TV remote lost for a week drops into his lap (payoff gag).
- 0:47 Title drop: «مبروك… تقدر تطلق شباك عنكبوت من كفوفك. كيف؟ من متى؟ ليه؟ ما أدري… أنت توك صاحي».

**Every technique observed:** top-down rotating establishing shot (0:00); macro inserts with depth of field and bokeh (0:08, 0:10); foreground-blur framing (0:10); floor-level low angle on a falling object (0:15); web-line action with a yank and recoil gag (0:19–0:23); close-up hands POV (4:00, the "where did the power come from?" beat); side-scrolling rooftop traversal with a pendulum swing and a landing pose (6:20–6:21); a yellow **location tag** pill on a desert slope (10:20, «مقرابل…»); clean daytime street with a car stuck in sand (9:20); stadium stairwell rescue with web lines strung between rails (13:20); end shot of a hero hanging upside down in a city street with the question in a yellow box (16:10). Solver: pans at 4:34–4:49 (side tracking), push-ins at 1:55, 2:31, 7:31, 7:52 (fast +8 %), 10:43, 12:04. Pull-outs at 1:01 and 12:13.

**Narration ending:** callback to the alarm («الشراب للحين بالسقف»), then the question «لو صحيت بكرة وتقدر تطلق شباك وتمشي على الجدران… وش أول شي بتجربه؟» and a final optional joke question about the spider dancing.

---

## 2. Channel-level patterns

### 2.1 سردو | Sardo (@Sardox10) — 47K subs, 42 videos, ~1 upload/day
Last 30 uploads (views):
- 1.1M «ماذا لو تدربت في جاذبية 100 ضعف الأرض؟!»
- 948K «ماذا لو اختفى التعب من حياتك؟»
- 689K «ماذا لو اصبح جسمك حديدي!»
- 616K «ماذا لو انولدت أقوى رجل بالعالم! وأنت طفل؟»
- 615K «ماذا لو اختفى الكسل من حياتك!» (3 days old)
- 593K «ماذا لو أصبحت من العمالقة!»
- 389K «ماذا لو صارت عيونك تطلق ليزر؟!»
- 379K «…تفكيك كل جزء من جسمك!»
- 331K «…جسمك مطاط؟!»
- 315K «…نينجا؟ وتحكمت بالظل!»
- 303K «…التحكم بالجاذبية!»
- 293K «…قوة الأفاتار!»
- 279K «…التحكم بالماء!»

The weakest were 29–39K: «الباكرومز»، «لعبة الحبار»، «في زمن مختلف».
- **Topics that win**: YOUR BODY or YOUR energy changes (strength, no tiredness, no laziness, iron body, giant, a superpower as a baby). Self-improvement fantasy beats pop-culture crossovers (Squid Game, Backrooms underperformed).
- **Title formula**: «ماذا لو» + 2nd person verb (اختفى/أصبح/صحيت/انولدت) + an extreme quantity or condition («100 ضعف»، «كل دقيقة»، «لا نهائية») + «!» or «؟!». 4–9 words, no emoji.
- **Length**: 9:30–16:00, sometimes 22–32 min.
- **Thumbnails** (grid screenshot): glossy 3D render of the black round-head stick hero (orange hoodie protagonist), body language at its peak (running with motion streaks, flexing, smug grin), 1–3 side characters reacting (tired, fallen, scared). 2-word Arabic phrase in the first person or as an exclamation («انولدت بلا كسل!»، «كل الحديد يلحقني!»، «أوقفت الجاذبية!»، «أنا الماء!»، «آخر كلمة»), white + one yellow or cyan word, thick black outline, always «!». Bright saturated backgrounds (blue sky, sunset, neon), with the hero's face on one third and the text on the opposite third. Thumbnails are 3D while the video is flat 2D.

### 2.2 لميح | Lameeh (@Lameeh1) — 63.7K subs, 29 videos, ~4–5 uploads/week
- Best: 183K «تخيل لو دخلت ماب الكيبورد في روبلوكس!», 62K «…خطوة بوزن فيل؟!», 42K «…توقف الوقت وتدربت 10 سنوات!». Most are 3–30K. A newer copy of the Sardo format, with Saudi décor (sadu, arches, shmagh) and richer illustrated AI-style scenes.
- **Title formula**: «ماذا لو انولدت وأنت…؟!» / «ماذا لو انولدت وعندك…؟!» (born with X), a paradox or number («10 سنوات»، «بوزن فيل»).
- **Thumbnails**: same 3D black round-head hero (red sadu sweater), 2–3 words («انولدت خشب!»، «أول خطوة!»، «لكمت الموجة!»، «جدي طار من الصورة!»), white plus a yellow or green word, black outline, with an action pose and a reacting family member in an abaya or shmagh.

### 2.3 Bendia (@BendiaIlyes) — 1.38M subs, Arabic explainer
- Top recent: 8.2M «شرح جميع معجزات الأنبياء في 15 دقيقة», 5.7M «شرح لكل شعور جسدي غريب لا يمكنك تفسيره», 5.4M (religious), 5.2M «شرح كل مستوى من مستويات الذكاء», 4.2M «ماذا سيحدث لك بعد الموت؟», 3.6M, 3.3M «…مستويات الثروة», 3.1M «كيف مات أشرس محاربي التاريخ». Weekly-ish cadence, 11–20 min.
- **Title formula**: «شرح كل/جميع + category + (في 15 دقيقة)» / «مستويات…» / «كيف…» / superlatives «أغلى/أخطر/أسوأ». Many of the top topics are religion, death or horror, and **none of those are allowed for us** (kid-safe, no rulings).
- **Thumbnails**: either a **catalogue grid** (6–12 labelled tiles of caricature faces/objects on white) or **2 caricature characters side by side** with labels and extreme expressions. There are also price-tag columns ($400B / $3T / $100T), which we can't use because they contain English digits and signs. Text is labels, not sentences.

### 2.4 Cross-channel rules we adopt
- Title = one clear promise in ≤ 9 words with «؟!» or «!»; the first 3 s of the video must show exactly that promise.
- Thumbnail = ONE hero emotion + ONE visible event + ≤ 3 words (one coloured word), full-bleed and saturated, legible at 160 px wide.
- Upload cadence: the format channels win by volume (5–7 long videos a week). Our 1 long video every 2 days (schedule v7) must compensate with packaging and retention.

---

## 3. Our current long videos vs the references — what we do wrong

| Metric | Lameeh | Wolf | Spider | **Ours: لما تاكل (ZTUz0lG3dzs)** | **Ours: وأنت نايم (JTj2gMzPlm0)** | **Ours: بحجم نملة (oSqtHY8907g)** |
|---|---|---|---|---|---|---|
| Length | 12:26 | 14:50 | 16:18 | 10:18 | 9:54 | 4:27 |
| Avg shot (hard / all) | 4.8 / 2.7 s | 6.3 / 4.2 s | 4.4 / 3.0 s | **12.9 / 10.1 s** | ~8.6 / 7.9 s* | 6.1 / 4.6 s |
| Shot changes in minute 1 | 27–35 | 14–21 | 20–30 | **7–8** | – | ~10 |
| Avg brightness (0–255) | 113 | 91 | 136 | **210** | 144 | 89 |
| Saturation | 0.48 | 0.35 | 0.31 | **0.20** | 0.38 | 0.55 |

(*sleep video sampled at 1 s.)

What we do wrong (from screenshots and metrics):
1. **Presenter layout**: سرّود stands in a corner next to an object on a flat white or pastel background (hamburger, stomach diagram, colour wheel). The references never show a narrator. YOU are inside the scene, and the camera is in the world.
2. **Too few shots**: one illustration holds for 10–13 s. The references give every 1–2 sentences a new angle, and the hook minute gets 20–35 shot changes, against our 7–8.
3. **No cinematography**: no establishing → insert → reaction coverage, no low or high angles, no depth of field, no foreground layer, no lighting. Our frames are evenly lit flat vectors.
4. **Text clutter and English**: chapter pill + bottom keyword pill + labels on every frame; the sleep video shows "dB" (English) on screen.
5. **The lecture premise** («شرح كل شي يصير لجسمك…») is a list, not a story: no protagonist goal, no escalation, no climax. The references are about YOU in a situation that gets worse and then better.
6. **Brightness**: near-white frames (luma 210) read as "slides". The references sit at mid-tones with lit pools of colour.
7. **Hooks** explain rather than show. The references open on a physical event (break, fall, catch) and explain only at 0:30–0:50.
8. **The ant episode was the right direction** (Canva semi-real plates, darker and more saturated, 4.6 s shots), but سرّود is pasted on without shadow or light match, camera moves are only Ken-Burns, and it was 4:27 long.

---

## 4. IMPLEMENTATION SPEC (our pipeline: HTML render(t) + Canva stills + AI Studio TTS + ffmpeg)

### 4.1 Pacing numbers (hard targets, checked by script)
- Average shot length over the whole video: **3.5–5.0 s** (14–17 shots/min). Never hold one framing > **7 s**: a new angle, insert or strong camera move must come before that.
- Hook minute (0:00–1:00): **≥ 22 shots** (avg ≤ 2.7 s). The first shot may be a continuous push of 5–8 s **only** if it ends in an impact.
- **Micro-event** (break / fall / splash / spark / pop) every **8–12 s** on average; at least **one** in the first 8 s.
- New chapter every **40–75 s** (12–16 chapters in 10 min). **Re-hook** line at ~35 %, ~60 % and ~85 %.
- Narration: target **145–155 words/min** in the final mix (≈ 1,450–1,650 words for 10–11 min; README rule ≥ 6,500 clean characters still holds).
- Brightness: mean frame luma **95–140**; mean saturation **≥ 0.35**. No full-white backgrounds.
- QA script: reuse the browser scanner idea offline. Run ffmpeg `select='gt(scene,0.3)'` on the final mp4 to count cuts per minute, and `signalstats` for YAVG/SATAVG. Fail the render if a minute has < 10 cuts or any gap between cuts is > 7 s.

### 4.2 Shot-list template (per minute of story)
Each minute = 2–3 story beats. For every beat, plan these shots (≈ 15 shots/min):

| # | Shot | Dur | Camera | Purpose |
|---|---|---|---|---|
| 1 | ESTABLISH (wide / top-down / exterior) | 3–5 s | slow push-in 1.00→1.06 or drift 3 % of width | where are we |
| 2 | ACTION medium | 2–4 s | push 1.03→1.08, slight pan toward the action | what happens |
| 3 | INSERT macro (hand, object, screen) | 1.5–2.5 s | static + depth-of-field blur on BG + small push | the detail kids love |
| 4 | ANGLE CHANGE (low angle / over-shoulder / POV) | 2–3 s | tilt/rotate 1–3°, push | energy |
| 5 | MICRO-EVENT impact | 1–2 s | punch-in +10–15 % in 6 frames, shake 0.4 s, 1-frame flash | the hit |
| 6 | REACTION close-up (hero or side character) | 1.5–2.5 s | tiny push + sound-word sticker | the laugh |
| 7 | CUT-AWAY / CONSEQUENCE (neighbour, parent, crowd, map) | 2–3 s | pan or push | the joke or the stakes |

For REAL STORIES replace 1 or 7 with an **info shot** every ~30 s: a map fly-in, a date stamp, a number counter, a then-vs-now split, or a newspaper-style "headline card" (Arabic only).

Chapter skeleton for a 10-min real story (16 chapters):
1. **Cold open (0:00–0:35)**: the most dramatic moment, present tense, 2nd person («تخيّل إنك واقف…»), ending on the paradox question.
2. Rewind «نرجع لأول القصة…» with the date stamp and map.
3–5. Setup: who, where, daily life, the goal (warm family details).
6. The first obstacle (micro-event).
7. A failed attempt (comedy or tension).
8. **Re-hook** (~35 %): «بس اللي صار بعدها… ما أحد توقعه».
9–11. Escalation: bigger stakes, a time pressure (countdown graphic).
12. **Darkest moment** (~60 %), kid-safe: tension, not gore.
13. The clever idea or turn (the hero's choice).
14. **Climax** (~85 %): bookend back to the cold-open frame, now understood.
15. Aftermath: the real outcome + 1–2 verified numbers.
16. **End card**: a choice question with 2–3 options + «اشترك…» (end-screen zones kept clear for the last 20 s per README).

### 4.3 Camera-move library (code these in render(t))
All moves are functions of the local shot time `u = (t - shotStart) / shotDur` ∈ [0,1] that return `{s, x, y, r}` (scale, translate in px at 1920x1080, rotation in degrees), applied to a `#CAM` wrapper. Every layer gets parallax: `layerOffset = cam.x * depth`, `layerScale = 1 + (cam.s - 1) * depth` (depth: BG 0.3, MG 0.7, FG 1.3).

Easing helpers: `EIO` (cubic in-out, already in v.html), `EO = 1-(1-x)^3`, `EXPO = x==1?1:1-2^(-10x)`, `BACK` (already BK).

| Move | Params (defaults) | Use |
|---|---|---|
| `push(u, s0=1.0, s1=1.08, ease=EIO)` | +4–10 % per shot, focus point fx,fy | default for every shot |
| `pull(u, s0=1.12, s1=1.0, ease=EO)` | reveal | reveal of scale (crowd, desert, stadium) |
| `pan(u, dx=-0.06W..0.06W, ease=EIO)` with s≥1.08 | side tracking | walking, cars, rooftops |
| `tilt(u, dy)` (vertical pan) | 5–15 % of H | tall things (tower, well, rocket) |
| `orbitFake(u)` = pan + r 0→2° + parallax | 3–4 s | "3D" feel on a still |
| `punch(t, tHit, amp=0.12, attack=0.2s, release=0.6s)` | scale += amp·EXPO-attack then EO-release | impacts, reveals, key word |
| `shake(t, tHit, amp=14px, freq=18Hz, decay=0.45s, rot=0.6°)` | sum of 3 sines with random phase × e^(-k·dt) | hits, explosions, a falling object landing |
| `whip(u)` (transition) | x moves 0.35W in 6–8 frames + horizontal blur 0→24 px→0 | between locations |
| `dollyZoomFake` | BG scale 1.0→1.15 while FG scale 1.0→0.95 | shock moment («لحظة…!») |
| `handheld(t, amp=3px, rot=0.15°)` | low-frequency noise, always on in tense scenes | realism |
| `rackFocus(u)` | blur FG 0→8 px while BG 8→0 px over 0.5 s | inserts → wide |
| `topDownSpin(u)` | r 8°→2°, s 1.15→1.05 | establishing shots of rooms, maps |

Reference code (drop into each episode's main js):
```js
const EO=x=>1-Math.pow(1-cl(x),3), EXPO=x=>{x=cl(x);return x>=1?1:1-Math.pow(2,-10*x)};
function push(u,s0=1,s1=1.08,fx=.5,fy=.5){const p=EIO(u),s=lerp(s0,s1,p);return{s,x:(.5-fx)*1920*(s-1),y:(.5-fy)*1080*(s-1),r:0}}
function pan(u,dx=-120,dy=0,s=1.1){const p=EIO(u);return{s,x:dx*p,y:dy*p,r:0}}
function punch(t,th,a=.12,at=.2,rel=.6){if(t<th)return 0;const d=t-th;return d<at?a*EXPO(d/at):a*(1-EO((d-at)/rel))}
function shake(t,th,A=14,f=18,dec=.45){if(t<th)return{x:0,y:0,r:0};const d=t-th,k=Math.exp(-d/dec*3);
 return{x:A*k*(Math.sin(d*f*6.28)+.5*Math.sin(d*f*1.7*6.28+1.3)),y:A*k*.7*Math.sin(d*f*1.3*6.28+2.1),r:.6*k*Math.sin(d*f*.9*6.28)}}
function handheld(t,A=3){return{x:A*(Math.sin(t*1.1)+.6*Math.sin(t*2.3+1)),y:A*(Math.sin(t*1.7+2)+.5*Math.sin(t*3.1)),r:.15*Math.sin(t*.9)}}
function applyCam(el,c,depth=1){el.style.transform=`translate(${c.x*depth}px,${c.y*depth}px) rotate(${c.r*depth}deg) scale(${1+(c.s-1)*depth})`}
```
Rules: never two consecutive shots with the same move and direction; alternate push-in / pan / pull. Scale never < 1.0 on a plate (no edges showing). Generate plates at **2560x1440** (or upscale with Canva upscale-image) so a 1.15 zoom stays sharp.

### 4.4 Faking depth/parallax from Canva stills
Per scene, make **one** Canva generate-image plate (LANDSCAPE_16_9, semi-realistic, same style prompt prefix each time, no text, no people unless needed). Then split it:
1. **Canva `separate-image-layers`** on the plate → foreground objects + background. Use **`remove-background`** for a single subject (a car, a phone, a rock, a well rig).
2. If splitting fails, generate **two prompts with the same seed wording**: "empty room/landscape plate" (BG) and "the object alone on a plain background" (FG → remove-background).
3. Stack in HTML: `BG (depth .3) → MG (.7) → سرّود/characters (1.0) → FG props (1.3) → particles/dust (1.6) → light layer (screen-blend gradients) → grain/vignette`.
4. **Inpaint holes**: when the FG is removed from the BG, cover the hole with a blurred copy of the BG (`filter: blur(18px)`) under the FG so parallax never shows a gap. Keep parallax travel small (≤ 40 px).
5. **Fake depth of field** for inserts: BG layer `filter: blur(6–10px) brightness(.9)`, FG sharp. Add 3–6 bokeh circles (radial-gradient, screen blend, opacity .3–.6) from light sources.
6. **Light match for سرّود**: a drop shadow under the feet (ellipse, blur 12 px, opacity .35), a rim light (inner glow in the plate's key-light colour), and a colour grade overlay on the character (`mix-blend-mode: multiply` with the scene's ambient colour at 15–25 %).
7. **One plate = 4–6 shots**: wide (s 1.0), medium (s 1.35 on a focus point), insert (s 2.0 on a detail + DOF), low angle (translateY +8 % + rotate 2° + FG prop big in the corner), top-down (only if the plate is top-down). With ~4 Canva images per run, also build code-drawn scenes in the same palette for maps, UI, numbers and diagrams.
8. **Atmosphere layers** (code): drifting dust motes, heat shimmer (SVG `feTurbulence` displacement, scale 4–8), god rays (rotated linear gradients, screen blend, opacity .15–.3, slow sway), fog bands (blurred white ellipses, opacity .1–.2, x drift 10 px/s).
9. Grade every frame: a vignette (radial black 0→35 %), **film grain** (pre-rendered 512 px noise tile, overlay blend, opacity .06–.10, jitter its offset each frame), and optional letterbox bars (2.39:1, 132 px top/bottom) for "flashback/true story" chapters only.

### 4.5 Kinetic micro-events (code)
All are deterministic with a seeded RNG (`mulberry32(seed)`) so renders are repeatable.
- **Shatter** (clock, glass, plate): precompute 14–24 Voronoi-ish shards (random points → triangles fan from the impact point). On hit: each shard gets v = (dir·(300–900 px/s)), spin ±(180–540°/s), gravity 2400 px/s², fade after 0.6 s. Add a white impact star (6–8 radial lines scaling 0.6→1.3 in 0.15 s), a 1-frame white flash (opacity .7) and punch +0.12 + shake.
- **Crack** (glass, ground, wall): a recursive branch polyline (depth 3, 2–3 children, angle ±35°). Reveal with `stroke-dasharray`/`dashoffset` over 0.25–0.4 s, plus small dust puffs at the branch ends.
- **Falling object + bounce**: y(t) with gravity, ground collision with restitution 0.35, 2 bounces, squash 1.2x/0.8y for 3 frames on contact, dust ring (ellipse scaling 0.3→1.4, opacity .5→0).
- **Sparks**: 30–60 particles, life 0.3–0.7 s, additive (`mix-blend-mode: screen`), colour #FFE08A→#FF7A1A, streak = line from p to p - v·0.03.
- **Paper/sand flutter**: sin sway x = A·sin(ωt+φ), rotation following the derivative, slow fall 120 px/s.
- **Water splash**: 20 droplets as arcs + a crown ring + ripple ellipses expanding (3 rings, 0.6 s apart).
- **Smoke/dust plume** (kid-safe, no fire injuries): 12 blurred grey circles rising, scale 0.5→2, opacity .5→0.
- **Speed lines**: 20 thin white lines from the edges toward the subject, length jitter, 0.4 s.
- **Number counter**: digits roll (each digit a vertical strip translateY with EO) + a tick SFX per step.
- **Clock/timer**: a hand sweep, and on "time running out" the face cracks (crack effect) and a red pulse vignette.
- **Squash-flat gag** (comedy beat, like the wolf video's water-tank moment): the character scaleY 1→0.15 in 2 frames, then a cartoon "pop" back with BACK easing.
- **Sound-word sticker** («طاخ!»، «فشش!»، «طقق!»، «بوووم!»): Almarai ExtraBold 110–150 px, fill #FFD23F or #FF8A2B, 10 px black stroke + 6 px white outer stroke, rotate ±8°, pop-in with BACK 0.18 s, hold 0.6 s, fade 0.15 s. Max 1 per 15 s, never with another text layer on screen.

### 4.6 Transition set (rotate, never the same twice in a row)
1. **Hard cut on action** (default, 70 % of cuts): cut mid-motion, 2–4 frames before the motion peak.
2. **Whip pan** (location change): 7 frames, motion blur 24 px, whoosh SFX.
3. **Punch-through** (zoom into an object until it fills the screen, cut to the inside): 0.4 s, scale ×4 with EXPO.
4. **Match cut** (a round clock face → the sun; a phone screen → a real place).
5. **Eye-blink / iris** (wake up, faint, flashback): two black ellipses closing and opening, 0.35 s each (seen in Sardo).
6. **Dip to black + date stamp** for time jumps («بعد ٣ سنين…»), 0.5 s.
7. **Light-leak flash** (memory/glory moment): an orange-white radial burst, screen blend, 0.3 s.
8. **Foreground wipe**: an object or character passes close to the camera (FG layer, scale 1.6) and reveals the next shot.
9. **Map fly** (between cities/countries): zoom out to the map, a dashed route draws, zoom in on the new pin (1.2–1.8 s).
10. **Glitch/static** only for "phone/TV/news" beats, 4 frames.

### 4.7 Infographics & maps (Arabic only, our palette)
- **Map**: a simplified KSA outline (SVG path), charcoal land #2A2A2E with a copper coast stroke on a dark-teal sea #0F2A33. Sequence: globe tilt → Arabian Peninsula → region → pin drop (BACK easing, pin shadow) → city label pill (Almarai ExtraBold, off-white on charcoal). Routes = dashed copper lines drawn with dashoffset; moving vehicle icons follow the path.
- **Date stamp**: a big year in Arabic-Indic digits («١٩٣٨») with a typewriter tick and a thin copper underline; 1.2 s on screen.
- **Counters & comparisons**: horizontal bars growing (EO 0.8 s), silhouettes for scale (a 312 m fountain vs a stacked football pitch), and a then/now split screen with a sliding divider.
- **Timeline ribbon**: a copper line across the bottom third with milestone dots that light up as the story passes them (reuse every chapter).
- **Headline card** (for real events): a newspaper-style card with an Arabic headline we write ourselves (never a fake screenshot of a real outlet's page, no logos) plus a source line «المصدر: …» in small Arabic text.
- **Leader-line callouts** for labelling a part of a picture: a dot, a line drawing in, and a 1–3-word label.
- No English anywhere: no "km", "dB", "%" written in Latin → write «كم», «ديسيبل», «٪» or words.

### 4.8 Caption & on-screen text rules
- **No burned-in subtitles** (none of the references use them).
- ONE text element at a time (README layout rule v2): a sound-word sticker OR a label OR a number pop OR a speech bubble.
- Chapter title: a small pill top-right for 2.5 s at each chapter start only (not permanent). Mirror the chapter names into the description with timestamps.
- Speech bubbles: max 6 words, for side characters (mum, neighbour, the friend's earpiece).
- Phone-UI inserts (chat, call screen, map app) are great for real stories; all text is in Arabic.
- Numbers on screen use Arabic-Indic digits; in the voice script they are written as Saudi-dialect words (README rule).
- End card: the question in 2 lines (white + one copper/yellow line) with 2–3 option chips; leave the YouTube end-screen zones empty (same positions as long5).

### 4.9 Colour & light recipe per scene
- Choose a **key light colour** per scene (warm lamp #FFB35C, moon #9DB7FF, sunset #FF8A4C, daylight #FFF1D6) and a **shadow colour** (navy #1B2140, teal #12343B, purple #2B1E3F).
- Average luma 95–140: night scenes 80–100 with bright practical lights, day scenes 130–150 (never > 160).
- Global grade: lift the shadows toward the shadow colour (overlay at 12 %) and add the key colour to the highlights (screen at 10 %), with a vignette and grain (see 4.4).
- Keep the brand accent copper #D9622B for UI pills, map routes and option chips. Scenes can use full colour.

### 4.10 Sound design (to pair with ffmpeg mix)
- A music bed at −24 LUFS under the voice (light orchestral/adventure for real stories, playful pizzicato for comedy chapters). Duck −6 dB under the voice and drop the music to silence for 0.5–1 s before every big reveal.
- SFX on **every** cut-on-action and micro-event: whoosh (whip), hit, glass break, crack, tick, pop, crowd gasp/cheer, wind, water. Aim for 8–15 SFX per minute, peaks −10 dBFS, never over the voice's key words.
- Room tone/ambience per location (desert wind, stadium crowd, office hum) at −30 LUFS.

### 4.11 Voice direction — Google AI Studio TTS
Style box text (paste as-is; this text is instructions, not spoken):
> Warm, friendly young Saudi storyteller (early twenties) talking to kids aged 10–15 like a cool older brother. Pure Najdi Saudi dialect, never fusha, never radio-announcer. Natural conversational speed, slightly fast (about 150 words per minute), smiling voice, light and medium-high pitch, not deep, not heavy. Short dramatic pauses before reveals, a soft whisper on secrets, a quick excited rise on surprises, genuine sympathy on sad moments. Clear diction on every word, no mumbling, no shouting, at most one short laugh in the whole episode.

Script rules:
- 2nd person present tense in the cold open and climaxes («تخيّل… تمد يدك… تحس…»). Narrator past tense with «تخيّل نفسك مكانه» bridges for real-story chapters.
- Sentences of 6–14 words, one action each; use «و…» chains for speed and «…» for the pauses before reveals.
- **Zero English words**: brand and place names in Arabic script (أرامكو، ناسا), technical terms translated (مكوك فضائي، محطة الفضاء الدولية), numbers as Saudi words (ألف وتسعمية وثمانية وثلاثين), no "OK/REM/GPS".
- Tags: [excited] [whispers] [curious] [surprised] [sad] [calm]. At most 1 tag per 2–3 sentences; no <laugh> except once.
- Pronunciation pass: read the AI Studio output back for extra letters (e.g. «أفكارس») and stress on names; re-generate only the bad chunk.
- Chunking: ~1,200 characters per chunk, and each chunk ends at a sentence end so the timeline splits cleanly.

---

## 5. Fifteen next-episode ideas (kid-safe, verified sources)

Notes: true-story facts below are only what the listed sources state. When the script needs extra detail, re-check it against the source before voicing. No religious rulings, no politics, no horror/gore; tense moments stay tension, not injury.

### 1) «السعودية ٢ – الأرجنتين ١: اليوم اللي صدم العالم» (true, Saudi)
- Source: https://www.aljazeera.com/news/2022/11/22/saudi-arabia-beat-argentina-with-inspired-second-half-performance (Al Jazeera, 22 Nov 2022: Messi penalty first half; Saleh Al-Shehri 48'; Salem Al-Dawsari's curler a few minutes later; 2–1).
- Thumbnail (≤4 words): «فزنا على ميسي!»
- Hook (20 s): «تخيّل إنك في الملعب… والشوط الأول خلص وإحنا خسرانين هدف من ميسي نفسه. الكل يقول خلاص انتهت. [whispers] بس في غرفة الملابس… صار شي. [excited] أول دقايق الشوط الثاني… الشهري يسجّل! وبعدها بشوي الدوسري يلف الكورة لف… والملعب كله ينفجر! كيف فريق ما أحد حاسب حسابه… قلب المباراة على أقوى منتخب بالعالم؟ خلني أرجعك لأول القصة.»

### 2) «البئر رقم سبعة: البئر اللي غيّر السعودية» (true, Saudi)
- Source: https://www.aramco.com/en/who-we-are/overview/our-history (commercial oil at Dammam No. 7 "Prosperity Well" in 1938, after years of effort with little result; chief geologist Max Steineke advised to keep drilling).
- Thumbnail: «البئر رقم ٧»
- Hook: «تخيّل إنك تحفر في الصحرا… سنة ورا سنة… والنتيجة؟ ولا شي. الكل تعب، والفلوس قاعدة تخلص، وفيه ناس يقولون وقفوا الحفر. [whispers] بس واحد بس قال: كمّلوا. [excited] وفي ألف وتسعمية وثمانية وثلاثين… البئر رقم سبعة يتكلم! هالبئر اسمه اليوم بئر الخير… وهذي قصته من أول ضربة.»

### 3) «هدف العويران: الركضة اللي ما يقدر أحد ينساها» (true, Saudi)
- Source: https://www.arabnews.com/node/1653611/amp (Arab News: 1994 World Cup vs Belgium, RFK Stadium, Washington, ~52,000 fans; solo run from the Saudi half past several defenders; Saudi reached the round of 16 for the first time).
- Thumbnail: «ركض من نصّنا!»
- Hook: «الكورة عندك… وأنت في نص ملعبك. قدامك لاعبين بلجيكا واحد ورا الثاني. [excited] تتخطى الأول… الثاني… الثالث… ونص الملعب قاعد يركض وراك! خمسين ألف شخص واقفين، وأنت لحالك قدام الحارس… كيف لاعب سعودي سوّا أحد أجمل أهداف كأس العالم؟ تعال نعيشها خطوة خطوة.»

### 4) «ماذا لو عشت تسع أيام في محطة الفضاء مع ريانة برناوي؟» (what-if grounded in fact)
- Source: https://axiomspace.com/astronaut/rayyanah-barnawi (Ax-2 mission specialist; first Saudi female astronaut; 9 days 5 h 27 min in space; biomedical researcher at King Faisal Specialist Hospital; stem-cell and breast-cancer research on the station).
- Thumbnail: «صحيت فوق الأرض!»
- Hook: «تخيّل تصحى… وما فيه تحت ولا فوق. مخدتك طايرة، وقطرة موية تدور قدام عيونك مثل الكورة. [surprised] تطل من الشباك… وتشوف الأرض كلها. وجنبك وحدة سعودية… [calm] جاية تسوي تجارب علمية تساعد المرضى. تسع أيام بنعيشها معها… يوم بيوم.»

### 5) «أول سعودي في الفضاء ضد أول سعودية: وش تغيّر؟» (comparison)
- Sources: https://www.arabnews.com/node/1661441 (Prince Sultan bin Salman: Discovery launch 17 June 1985, 7 days, 7-person crew, helped deploy Arabsat-1B, landed 24 June after 111 orbits) + https://axiomspace.com/astronaut/rayyanah-barnawi.
- Thumbnail: «١٩٨٥ ضد ٢٠٢٣»
- Hook: «رحلتين للفضاء… بينهم قرابة أربعين سنة. الأولى: مكوك فضائي، سبع أيام، ومية وإحدعش لفة حول الأرض. الثانية: محطة فضاء كاملة وتجارب على الخلايا. [curious] مين أكل أحسن؟ مين نام أريح؟ ومين شاف أكثر؟ مقارنة ما راح تتوقع نهايتها.»

### 6) «ماذا لو انولدت في تبوك قبل ١٢٠ ألف سنة؟» (what-if, real science)
- Source: https://www.kcl.ac.uk/news/dramatic-climate-change-allowed-humans-and-elephants-to-walk-together (Alathar site, Nefud Desert: ~120,000-year-old human and animal footprints including elephants around an ancient lake; Science Advances, Sept 2020).
- Thumbnail: «فيل جنب بيتي!»
- Hook: «تصحى الصبح… وبدل الرمل فيه بحيرة خضرا قدامك. تمشي حافي على الطين… [whispers] وتحس الأرض تهتز. تلتفت… فيل! فيل في شمال السعودية! [excited] هذا مو خيال… العلماء لقوا آثار أقدام ناس وفيلة مع بعض عمرها مية وعشرين ألف سنة. تعال نعيش يوم هناك.»

### 7) «نيزك وبار: لقوا نجمة طايحة بدل المدينة الضايعة» (true mystery, Saudi)
- Source: https://www.arabnews.com/node/2214286/amp (Philby searching for the legendary lost city of Ubar in the Empty Quarter found impact craters; age debated, 450–6,400 years; in 1966 an Aramco team found the largest exposed iron piece, more than 2,000 kg, now in the National Museum in Riyadh).
- Thumbnail: «حجر نزل من السما!»
- Hook: «مستكشف يدوّر على مدينة أسطورية ضايعة في الربع الخالي… يمشي أيام في الرمل… [whispers] ويلقى حفر غريبة وزجاج أسود. مو مدينة… هذي ضربة شي نزل من السما! [excited] وبعدين يلقون قطعة حديد وزنها فوق ألفين كيلو. وينها اليوم؟ قريبة منك أكثر مما تتخيل.»

### 8) «المها العربي: الحيوان اللي رجع من الانقراض» (true, Saudi angle)
- Sources: https://www.scientificamerican.com/blog/extinction-countdown/arabian-oryx-makes-history-as-first-species-to-be-upgraded-from-extinct-in-the-wild-to-vulnerable/ (last wild oryx shot 1972; reintroduced, including in Saudi Arabia; ~1,000 in the wild; first species upgraded from Extinct in the Wild to Vulnerable) + https://en.wikipedia.org/wiki/Mahazat_as-Sayd_Protected_Area (Saudi reintroduction site).
- Thumbnail: «رجع بعد ما انتهى!»
- Hook: «سنة ألف وتسعمية واثنين وسبعين… آخر مها عربي في البرية اختفى. خلاص؟ انتهى؟ [whispers] لا… فيه ناس خبّوا كم واحد في حدايق ومحميات. [excited] وبعد سنين… يرجعون يطلقونهم في الصحرا، والحين صاروا بالألوف. كيف تنقذ حيوان من النهاية؟ هذي القصة.»

### 9) «الطبيب اللي فصل التوائم: أكثر من خمسين معجزة جراحية» (true, Saudi, gentle)
- Source: https://www.arabnews.pk/saudi-arabia/successful-separation-of-conjoined-twins-in-riyadh-puts-humanitarian-feats-of-saudi-surgeons-in-the-limelight-2334416 (Saudi programme led by Dr. Abdullah Al-Rabeeah: 58 separation surgeries, ~130 cases, more than 30 years).
- Thumbnail: «توأم صاروا اثنين!» (illustrated, no medical imagery)
- Hook: «تخيّل إنك توأم… بس مو أي توأم. أنت وأخوك ملزوقين، كل خطوة مع بعض، كل نومة مع بعض. [calm] وفي الرياض فيه فريق أطباء… سوّا هالعملية الصعبة أكثر من خمسين مرة لأطفال من دول كثيرة. [curious] كيف يخططون لعملية ممكن تاخذ يوم كامل؟ تعال ندخل الغرفة بهدوء.» (Keep visuals symbolic: a hands/puzzle metaphor, no surgery imagery.)

### 10) «أطول نافورة في العالم… عندنا في جدة!» (comparison)
- Source: https://www.arabnews.com/node/1541131 (King Fahd's Fountain, 312 m per Guinness; an 18-ton plume; visible from all over Jeddah).
- Thumbnail: «موية بطول ٣١٢م!» → on screen use «٣١٢ متر!»
- Hook: «لو توقف ثلاث ملاعب كورة فوق بعض… [surprised] هذا تقريباً ارتفاع موية تطلع من البحر في جدة! ثلاثمية واثنعش متر، ووزن الموية اللي فوق بالجو بنفس اللحظة… ثمنطعش طن! كيف ترتفع؟ وليش ما تطيح على الناس؟ ونقارنها بأشياء تعرفها… واحد واحد.»

### 11) «طلاب سعوديين رجعوا بـ ٢٣ جائزة من أمريكا» (true, recent, Saudi)
- Source: https://saudigazette.com.sa/article/651871/SAUDI-ARABIA/Saudi-students-win-23-awards-at-ISEF-2025-in-Ohio (ISEF 2025, Columbus, Ohio: 23 awards = 14 grand + 9 special; e.g. Maryam Al-Muhaysh second place in energy).
- Thumbnail: «عمرهم مثلك… وفازوا!»
- Hook: «طلاب ثانوي… عمرهم قريب من عمرك. [excited] يسافرون لأكبر معرض علوم للطلاب في العالم… ويرجعون بثلاث وعشرين جائزة! [curious] وش اخترعوا؟ وكيف بدت فكرة وحدة منهم من مشكلة صغيرة في البيت؟ لو عندك فكرة… هالقصة لك.» (Say «معرض العلوم والهندسة الدولي» — no English acronym.)

### 12) «معجزة النهر: طيارة نزلت على الموية وما أحد تأذى» (true)
- Source: https://www.cbsnews.com/newyork/news/nyc-marks-10-years-since-flight-1549s-miracle-on-the-hudson/ (15 Jan 2009; birds knocked out both engines; 155 aboard, all survived; Capt. Chesley "Sully" Sullenberger; ~4 min 49 s aloft; ferries pulled passengers from the water and wings).
- Thumbnail: «طيارة فوق النهر!»
- Hook: «الطيارة توها طالعة… وفجأة: طيور! [surprised] المحرك الأول يطفي… والثاني بعده. مية وخمسة وخمسين شخص في الجو، والقبطان عنده دقايق بس. [whispers] ما فيه مطار قريب… فيه نهر. [excited] قرار واحد… وكلهم طلعوا واقفين على جناح الطيارة فوق الموية! تعال نعيش الأربع دقايق ثانية بثانية.»

### 13) «٦٩ يوم تحت الأرض… وكلهم طلعوا» (true)
- Source: https://www.history.com/this-day-in-history/chilean-miners-are-rescued-after-69-days-underground (5 Aug 2010 collapse; nearly half a mile deep; 22 Aug a drill reached them, note «we are fine in the refuge, the 33»; 13-ft capsule; all 33 rescued 12–13 Oct 2010).
- Thumbnail: «ورقة من تحت الأرض!»
- Hook: «ثلاثة وثلاثين رجّال… تحت الأرض بعمق أكثر من ضعف طول برج المملكة. الكل فوق يقول: ما فيه أمل. [whispers] بعد سبعطعش يوم… الحفّارة تطلع… وعليها ورقة صغيرة مربوطة. [excited] مكتوب فيها: إحنا بخير! كيف عاشوا؟ وكيف طلعوا واحد واحد في كبسولة ضيقة؟»

### 14) «فريق الكورة اللي علق في الكهف» (true; handle the volunteer diver's death briefly and respectfully, no imagery)
- Source: https://www.npr.org/2018/07/10/627555371/divers-hope-to-rescue-remaining-boys-trapped-in-thai-cave (all 12 boys and their coach rescued from Tham Luang cave, Thailand, July 2018, after about 2 weeks).
- Thumbnail: «١٢ ولد في الكهف!»
- Hook: «بعد التمرين… قال المدرب: نروح نشوف الكهف. ضحك، صور، مغامرة… [whispers] وفجأة المطر يسكّر المدخل بالموية. اثنعش ولد ومدربهم… في الظلام. [excited] والعالم كله يتجمع: غواصين من كل مكان. كيف تطلّع ولد ما يعرف يغوص… من كهف مليان موية؟»

### 15) «مدائن الحِجر: بيوت محفورة في الجبل» (true, Saudi history)
- Sources: https://english.aawsat.com/culture/5320864-hegra-highlights-status-saudi-arabia%E2%80%99s-first-unesco-world-heritage-site (Hegra, Saudi Arabia's first UNESCO World Heritage Site, inscribed 2008; Nabataean carved rock facades) + https://whc.unesco.org/en/list/1293 (UNESCO listing; check dates before voicing).
- Thumbnail: «بيت داخل صخرة!»
- Hook: «تخيّل تمشي في العلا… وقدامك جبل. تقرب… [surprised] وتلقى باب! واجهة كاملة منحوتة في الصخر، بنقوش وأعمدة. [curious] مين نحتها؟ وكيف بدون مكاين؟ وليش أول موقع سعودي في قائمة التراث العالمي هو هذا بالذات؟ يلا ندخل.»

**Top 5 to make first:** #1 الأرجنتين، #2 البئر رقم ٧، #7 نيزك وبار، #13 عمال المنجم، #12 معجزة النهر (hooks are physical moments → cold-open friendly, and Saudi pride for #1/#2/#7).

---

## 6. Per-episode checklist (copy into each run log)
- [ ] Title ≤ 9 words with «!/؟!»; thumbnail ≤ 4 words, one hero emotion, one event, full-bleed, legible at 160 px.
- [ ] Cold open 0:00–0:35 shows the most physical moment; first micro-event before 0:08; title line by 0:50.
- [ ] Script ≥ 6,500 clean chars; ~1,500 words; no English; numbers as Saudi words; facts match the source URL.
- [ ] Shot list: ≥ 22 shots in minute 1, 14–17/min after; no framing > 7 s; a camera move on every shot.
- [ ] One micro-event per 8–12 s; 1 sound-word sticker per ≤ 15 s; one text layer at a time.
- [ ] Each Canva plate split into BG/FG and used for 4–6 angles; سرّود has a shadow + light match.
- [ ] Grade: luma 95–140, saturation ≥ 0.35, grain + vignette.
- [ ] Bookend: the climax returns to the cold-open frame.
- [ ] End: a choice question with 2–3 options, end-screen zones clear, chapters in the description.
- [ ] QA: ffmpeg scene-cut count per minute and signalstats YAVG/SATAVG pass before upload.
