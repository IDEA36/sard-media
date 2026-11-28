# SARD long-form stories (YouTube only, 10–15 min, 16:9)

Owner's order 2026-11-28: long REAL stories for YouTube (watch hours for monetization). Alternate days: an adult story (traders, old/new wars, big real events, business feuds…) and a kids story. True stories only, every fact verified. Saudi colloquial, Mansour voice, our identity.

## Visual rules (owner)
- Every character has a real face (eyes, brows, mouth) — no blank faces, no stick figures. Background people too (tinyFace()).
- Backgrounds are detailed and believable: streets with shops/lamps/trees, stadium with crowd/flags/floodlights, workshop with shelves/tools, bunker with bricks/shelves, factories by a river, offices… even details nobody will stare at.
- No real logos, no real-person likeness, no religious symbols.

## Pipeline (example: Adidas vs Puma, scripts in this folder)
1. script.json {title, chapters:[{t, P:[paragraphs]}]}: 9–10 chapters, ~7,000 chars ≈ 10 min (Mansour ≈ 12 chars/s). Hook chapter first, mid CTA, closing question + CTA.
2. scenes.json: "ci,pi" → template + params (see TPL in lv.html: town, cityhalf, brothers, workshop, laundry, olympics, medals, football, studs, pele, pact, war, bunker, villa, arrest, split, wedding, necks, cemetery, peace, shoes, compare, chain, question, cta, title). Add new templates per story (keep the detailed style).
3. Voice per chapter (ElevenLabs, built-in browser, NO download):
   - Install the fetch hook (engine/README step 2b).
   - Set text: window.__sardSet = el.focus(); execCommand('selectAll'); execCommand('insertText',false,txt). THEN sync the editor's state with real keys (click in the box, ctrl+End, type " ", BackSpace) — otherwise ElevenLabs generates the PREVIOUS text. Check the "N / 100,000" counter equals the chapter length, then click Generate via JS.
   - Results over ~260 KB get cut by the device bridge: split base64 into 180,000-char parts (window.__sardPart(i) → 'SARDP:id:i:n:…:END'), one javascript_tool call per part, then python3 vpull2.py chNN.mp3.
   - Each generation makes 2 takes (credits are charged per character).
4. python3 mktl.py (2.4 s title card between chapters; paragraph bounds from silences) → tl.json + voice.wav; python3 lbed.py → music.wav + sfx.wav.
5. Check frames: python3 lshots.py <para indexes>. Render 24 fps in two halves in parallel: python3 lrend.py 0 T/2 segA & python3 lrend.py T/2 T segB (~5 fps each).
6. Concat, mix (voice + music .5 sidechain + sfx), loudnorm -14. Keep the mp4 under 95 MB (GitHub limit 100 MB): -c:v libx264 -crf 24.
7. Thumbnail 1280x720 (thumb.py): two big faces with emotion, 2-line hook text, brand mark. Description with chapter timestamps + sources + hashtags.
8. Publish YouTube only (vidIQ draft → office card → publish on approval or after 10 min).

## Owner feedback on long story 1 (2026-11-28) — apply to EVERY long video from now on
Long videos are NOT part of the daily plan. Make one only when the owner orders it in chat, then publish the normal way (office card → publish on approval or after 10 min).
1. Nothing may cover anything else. Before rendering, check frames for any text over text, text over a face, or text cut by the frame edge.
   - The keyword pop (orange, top center) overlapped the speech bubble and the owner never even noticed it. Give speech bubbles and the kw pop separate zones, or drop the kw pop when a bubble is on screen.
   - Labels at the bottom (e.g. "نهر آمباخ") sat too low and were cut off while sliding up. Keep all text inside the safe area (≥ 90 px from every edge) and show it fully at once (a quick fade, no slow slide from off-screen).
2. Brand mark: the orange bar covered the letter د in "سَرد" for the whole video. Draw the bar beside the word, never on top of it, and keep the mark fully inside the frame.
3. NO progress bar in long videos (YouTube already shows one). The progress bar is for Shorts only.
4. No looping shots. A scene must never repeat the same walk/motion while the voice keeps talking (the stadium scene looped). Every paragraph gets its own shot. If a paragraph is long, split it into 2–3 different shots (new angle, new action, new framing) — one motion per shot, played once.
5. Realism and variety:
   - Never draw the same building or element twice in one shot (the two factories were the same shape). Vary shape, size, roofline, signage, windows and age.
   - Add real-world detail: river with banks, stones, reeds, reflections, a proper bridge with railings, a street with lamps, people and carts in the distance, depth (near/mid/far layers).
6. Clean words in the script. Avoid words that sound crude or dirty in Saudi usage, e.g. say "الأحذية" not "الجزمة/الجزم", and pick the polite word every time. عبدالله checks the script for this before the voice step.

## ElevenLabs editor changed (2026-11-29): Eleven v4 + Tiptap "dialogueNode" editor
execCommand no longer updates the real text. Set the text through the Tiptap editor instance instead (counter then matches exactly):
```js
window.__sardSet2=function(txt){const ed=document.querySelector('.ProseMirror').editor;const vid=(ed.getJSON().content[0].attrs||{}).voiceId||'5HAezIQAaoSgJypcI0NP';ed.commands.setContent({type:'doc',content:[{type:'dialogueNode',attrs:{type:'div',voiceId:vid},content:[{type:'text',text:txt}]}]},true);return ed.getText().length};
// chapter texts pushed to the repo first (long/<name>_text/chNN.txt), the page fetches them (CORS ok):
window.__sardGo=async function(i){const t=await fetch('https://raw.githubusercontent.com/IDEA36/sard-media/main/long/long2_text/ch'+String(i).padStart(2,'0')+'.txt?x='+Date.now()).then(r=>r.text());const n=window.__sardSet2(t.trim());await new Promise(r=>setTimeout(r,600));const c=(document.body.innerText.match(/([\d,]+) \/ 100,000/)||[])[1];if(String(n)!==String(c).replace(/,/g,''))return ['mismatch',n,c];return [n,c,window.__sardClick()]};
window.__sardWait=async function(){for(let k=0;k<110;k++){if(window.__sardResp.filter(x=>x.size>0).length>=2)break;await new Promise(r=>setTimeout(r,1000))}const L=window.__sardResp.map(x=>x.size);if(!L.length)return 'none';return [L, await window.__sardB64()]};
```
Per chapter: `await __sardGo(i); await __sardWait()` (one call) → one javascript_tool call per `__sardPart(k)` → `python3 vpull2.py chNN.mp3`.

## Kids story engine (long2, Togo & Balto) — files in long/long2_src
kids.js adds a snow world on top of lv.html: dog() with full face, team(), musher(), crate(), Nome town with 7 different buildings, sea ice, blizzard, clinic, map, etc. Renderer v3: sub-shots (a scene entry can be a list → paragraph split into equal shots), labels at the TOP (never over characters), keyword at the top, no progress bar, brand mark bar left of the word. shots2.py = contact sheets of every sub-shot (check before voice).
