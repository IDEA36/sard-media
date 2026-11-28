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
