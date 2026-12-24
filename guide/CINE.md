# Cine reels — engine 5 (the owner's chosen style, 29 Nov 2026)

> ## THE STYLE NOW: style 2 (owner, 25 Dec 2026: "I like this style, keep it running, always keep developing it and look for what is wrong")
> Every reel is **outlined 2D cartoon characters acting a small story inside a 3D rendered set**. Read `style2/README.md` first; it wins over anything below about how things look (no gradient worlds, no style shots, no photos, no old captions). What stays from this file: the voice, the Iraqi rules, sound levels, varied transitions, camera beats, safe zone, the review before render, making and publishing.
> - Start from a finished reel: copy the shape of `posts/s2-tea-iron/` and `posts/s2-wash-chicken/` (`cine.json` with `"kit": true, "capStyle": "outline", "images": {...}`, and `scene.js` using `CINE.S2`).
> - **Script**: a story with a character, a small joke and a twist, never the old formula "تسوي كذا؟ هذا غلط!" plus a lecture. 7-10 short lines, 30-45 s. The first picture already shows the problem. Near the end, one real question people want to answer in the comments, and a reason to send it to somebody.
> - Big outlined words (`S.word`) only for the one thing to remember in a scene, at y 1530-1690.
> - **Before the push, enlarge every hand and every face** (crop the stills to y 470-1550): thumb on the right side, fingers round the object, arms from the shoulders, no caption over a face, nothing cut off, no person cut flat at the waist without a table or podium in front.
> - **Keep developing it**: read `log/style-notes.md` before starting; after each reel add what you got wrong and one thing to try next (a new set, a new character, a better camera move, a better joke). Each reel tries exactly one new thing, and the rest follows what works.

Every reel is made in this style unless it needs real photos (then a story reel, engine 3, `guide/REELS.md`, at most about 4 a month).
The cartoon engine 4 (`guide/ANIMATION.md`) and its presenter character are retired for new reels.
Engine: `engine/cine.js` (driver: timing from the voice, frames, audio) + `engine/cine-runtime.js` (captions, transitions, helpers).
Spec: `posts/<id>/cine.json` + the reel's own world in `posts/<id>/scene.js`.
**Reference: `posts/2026-11-30-cooler-secret/`** (read both files before writing a new reel), and the thunder remake described in the owner's handoff (night storm, real lightning light, infographics).

## Owner rules for this style
- **No fixed character, no presenter.** The topic itself is the hero (the object, the place, the phenomenon). Kreti appears only as a logo placed naturally in the world (a sticker on a device, a sign, a label, a patch) plus the end card.
- **Iraqi dialect**, narrator **the owner's own cloned voice "Hassaan" `sF6WikvVDXayF64N9CRT`** (owner's choice, 3 Dec 2026; model eleven_v4; not the second clone "Hassaan creative", not Ali Al-Bazzaz any more). Follow `guide/IRAQI.md` exactly (natural Baghdadi speech, the owner's spelling). Numbers in `say` are spoken Iraqi words (خمسطعش، ميتين), in `show` they are digits. **The voice is recorded in one take** for the whole script (owner, 2 Dec 2026: line-by-line clips sounded like an AI reading announcements) with looser settings (stability 0.3, style 0.45, speed 1.05); `engine/voice.js` does this for cine.json and cuts the lines from the take by its timestamps, so line `gap` values no longer apply. Write the script as one flowing talk: punctuation and "…" make the pauses. Do not use eleven_v3 or emotion tags: through the API they changed the owner's voice and sounded bad (3 Dec 2026). Write `say` with plain letters; put a vowel only on the words the voice misreads (اگُلك، گُل، الصُدُگ, see IRAQI.md).
- **On-screen text has no diacritics and no shadda** (the font draws the shadda inside the letter: owner noticed). `say` may keep a shadda where it helps the voice.
- Every element has its own space: nothing overlaps or touches text (no thermometer over a degree sign, no sun or object behind a number). Check every still.
- Facts verified in 2 sources (CONTENT_GUIDE.md); safe zone (below); house spelling إذاً.

## Topics (owner: our topics did not get views)
**Always search for what is trending in Iraq right now that has a science side** (web search in Arabic and English: Iraqi news of the last days, health warnings, weather, viral posts; example: meningitis in Nov 2026). Trend first, relatable second, science always. Pick what Iraqis are living or talking about **this week**: the season (winter now: heaters, gas and kerosene safety, carbon monoxide, cold and flu, rain, fog, dry skin; summer: coolers, AC, generators, heat), daily life (generator, water tank, phone battery, tea, samoon, dates, cars), the body (what happens if…, myths people believe), food (what is really in it), viral news (a space mission, a weather event, a new phone feature), Arab and Iraqi heritage science. Each reel answers one question people actually ask. Check `log/posted.md` so no topic repeats.

## Script (25–40 s, 7–11 lines)
1. **Hook in the first 2 s**: a surprising claim + a question about something people own or do ("المبردة ما بيها غاز… لعد شلون تبرد؟"). The first frame already moves and already shows the thing.
2. **Question chain**: each line answers the last one and opens the next. Short sentences (4–9 words).
3. **One twist** (an exception, a myth broken, a surprising number).
4. **Practical payoff**: 2–3 tips or a check people can do: this is what makes them save and share.
5. **End**: a save or share prompt + "وتابعنا على كريتيفيا ساينس!" (e.g. "احفظ الفيديو…", "دزه لواحد يحتاجه…").

## Scenes (owner, 29 Nov 2026: the cooler reel had only 4 real scenes with text on them)
- **6–8 scenes** for a 35–45 s reel (owner, 12 Dec 2026: fewer scenes, they cost a lot of usage; a scene may cover 2–3 lines with several camera beats), a new world or a new camera position every 3–5 s. Each scene is a place or a view with its own depth, not a diagram with text on it.
- **Foreground, midground, background always built properly**: things sit where they belong (windows inside walls, objects on surfaces with contact shadows), consistent light direction, parallax between layers.
- **Style shots** from `guide/STYLES.md` add detail where they fit their rule (blueprint for how a device is built, mathspace for a mechanism's shape, deeptime for space/deep time, claycity for a place): `CINE.style(name, localTime, {start, end, ...options})` returns the full-screen layer for the scene's html. Add a new blueprint object to `engine/styles/blueprint.js` when needed.

## The world (`scene.js`)
Each reel builds one world on the canvas, cinematic, not flat: a gradient sky or room, far / mid / near layers with parallax, real light (sun bloom and rays, lamp glow, lightning flashes, screen glow), atmosphere (dust, steam, rain, sparks, bubbles), film grain and vignette (`film`).
- Each scene starts on a line (`from: "L3"` or `"L3:word"`) and says how the camera enters it (`enter`, next section).
- **Camera always moves, with more than one move per scene** (owner, 3 Dec 2026): chain 2–3 camera beats inside a scene, each motivated by the action: e.g. a push in, then a slow orbit-like parallax slide, then a punch-in on the key word; or a crane down, a pan to the next object, a pull back to reveal. Each beat eases in and out and flows into the next on one smooth curve (camera keys), never a jerk and never a still frame. A scene with only one slow push is not enough.
- **Shots from the other engines**: when a moment explains better in another look, add a style shot (`engine/styles/`: blueprint for how a device is built, mathspace for forces and fields, deeptime for space and deep time, claycity for a place) or a ready block from the installed skills (HyperFrames registry, Remotion elements, GSAP), as long as the reel keeps one look overall.
- **Inside views and macros** explain mechanisms: cut the object open, go down to the molecules, slow motion for the key instant.
- **Infographic moments**: dim the world (0.6–0.7 black), then huge numbers (Rubik 900, 190–300 px, counting up with `E.expo` and landing exactly on the true number), labels with leader lines, gauges, thermometers, a split screen for comparisons, tip cards with icons.
- **Meaning colours** (same in captions and graphics): heat `heat` amber, cold `cool` cyan, water `water` blue, light `light`, sound `sound`, brand `brand` purple, good `good` green, bad `bad` red.
- Nothing fades in: things rise with a spring (`rise`, `label`), draw on, or drop. Actions land on the spoken word (use `at("L2:word")`).
- Draw heavy things (skylines, textures) once with `layer(w, h, draw)`; all randomness from `rng(seed)`; every frame is a function of time only.

### Runtime API (`CINE`)
`W`, `H` (1080 x 1920), `ctx` (draw the world here), `rng(seed)`, `clamp`, `lerp`, `E` (out, in, inout, back, expo), `C` (meaning colours), `ICON` (drop, window, swap, check, warn, clock, bolt, heart: 24-unit SVG paths), `at(anchor)` (seconds), `num(text)` (keeps numbers left-to-right), `rise(q, html, style)`, `label(x, y, text, colour, q, anchor 'r'|'l'|'c')`, `layer`, `film(t, warm)`, `endCard(q)`, `KRETI_IMG` (the logo as an image for the canvas). Scenes: `CINE.scenes = [{from, draw(localTime, t) { ...; return html }}]`; `noExit: true` on a scene turns off its exit push.

## Real footage — CANCELLED for photos (owner, 12 Dec 2026)
**Owner, 12 Dec 2026: "the photos idea is very bad, cancel it".** Never use still photos (Commons or Pexels photos) in reels. Reels are drawn motion graphics only. Real video clips (Pexels videos) only if the owner adds the PEXELS_API_KEY secret and asks for them again; until then do not use `media` at all.

### Old notes (11 Dec 2026, kept for reference, not to be followed)
The owner found the drawn hands and people weak (the hot-shower remake). Keep the motion style, the captions, the infographics and the varied transitions, but **show the hard things with real footage**: hands doing something (turning a tap, scratching, putting on cream, holding a glass), people and bodies, real motion (water, steam, flames, weather, traffic), real places and real objects. Drawn worlds stay for what cannot be filmed: inside the body, molecules, mechanisms, x-rays, maps, numbers, comparisons.
- A reel mixes both: about half the scenes real footage, the rest motion graphics, joined by the same transitions (a zoom from a real hand into the drawn skin macro, a reveal from a real heater into the drawn air waves). Real scenes still get camera moves (`zoom`/`panX`/`panY` keys over time), labels, cards, numbers and meaning colours on top, and a scrim under the captions.
- Sources (licence first): **Pexels** videos and photos (free to use, no attribution needed; we still log the author) through `"pexels": "<English search>"` / `"pexelsPhoto"`, or a free-licence file by `"url"` (Wikimedia Commons: give `"page"`, `"author"`, `"licence"`). Never a news photo, a film or TV still, a logo, or footage of an identifiable public figure. Portrait clips first; a landscape clip is cropped to the centre.
- In `cine.json`: `"media": [{"name": "tap", "pexels": "hand turning shower tap", "pick": 0, "start": 1.0, "dur": 4}]` (`pick` = which search result, `start`/`dur` = the part of the clip to use). `engine/mediafetch.js` downloads them in the Action (secret `PEXELS_API_KEY`); `engine/cine.js` cuts them into frames.
- **Wikimedia Commons search (works now, no key):** `"commons": "<English search>"` (photos) or `"commonsVideo"`, with `"pick"`. The Action writes `media-candidates.json` (the top 12 file titles per entry) and `media-credits.json` (author + licence from the file): pick by title, re-render, and put every author and licence in the caption. 12 Dec 2026: the Pexels key was still missing (media fetch failed), so heater-strip used Commons.
- If the render fails with "PEXELS_API_KEY is not set" (the owner has not added the key yet), switch those entries to free-licence Commons files (`"url"` with `page`, `author`, `licence`) and render again; never fall back to drawn hands.
- In `scene.js`: `CINE.media(name, localTime, {zoom, panX, panY, speed, offset, loop, x, y, w, h, radius, alpha, filter})` draws the clip frame for that time (full screen by default; a rect and `radius` for a window or a lens). Grade real footage towards the reel's palette with `filter` (e.g. `'saturate(.85) contrast(1.05)'`) and add `film()` on top so both worlds feel like one film.
- Locally the footage cannot be downloaded, so stills show a grey "media: name" placeholder: check the layout with it, and check the real clips in the 20 rendered frames. If a clip is wrong (a different subject, a watermark, a face that should not be there, text in it), change `pick` or the search and render again.
- Put the media credits (author, Pexels / Commons) in the caption's source line when a Commons file is used; Pexels needs none, but never claim the footage as our own.

## People: bodies and hands (owner, 3 Dec 2026)
Prefer real footage for hands and people (section above). When a drawn person is still needed, keep the same flat illustrated style, but draw people with believable anatomy; the owner found the hands and bodies bad (a hand that was a blob with stubs, an arm like a tube):
- **Hands**: a palm, four fingers and a thumb. Fingers have two visible joints, taper slightly, and are about as long as the palm; the thumb starts low at the side of the palm and opposes the fingers. A hand is about as long as the face. Knuckles show as a gentle line, nails as a lighter shape on the fingertips when seen from the back.
- **Gripping an object** (phone, cup, door handle): the fingers wrap round it and disappear behind it, the thumb stays on the other side; the object sits inside the hand, never floating in front of a mitten.
- **Arms**: a sleeve with folds, the forearm narrows towards the wrist, the elbow bends naturally; arms come from the shoulders. Skin keeps one tone with a darker shade on the side away from the light.
- **Bodies**: real proportions (head about one seventh of the height), shoulders, a neck, clothes with seams and folds, a contact shadow on the ground.
- Before drawing, look at the reference reels and frames in the repo and the style references (guide/STYLES.md) for how hands and bodies are drawn in this flat style, and copy the method, not the picture. Draw a hand once as a reusable function in the reel's `scene.js` (poses: grip, point, open, pinch) and check it big in a still before using it.
- The art director checks every hand and body in the stills.

## Transitions (owner: never the same transition again and again)
Every scene declares `enter: {type, x, y}` = how the camera gets into it, caused by something on screen (motion craft: `.claude/skills/hyperframes/references/motion.md`, "Transitions with a cause"):
- `zoom` through a point of the old scene (a door, a grill, the temple of a head, a drop): the camera flies in, the new world opens;
- `pull` back out of a point of the new scene (from one germ to the whole micro world, from a window to the street);
- `whipL` / `whipR` / `whipU` / `whipD`: a fast pan with a smear, matching the direction of motion on screen (look up to the sky = `whipU`);
- `iris` from a point (a light, an eye, a phone screen); `reveal`: a soft light wipe from a point (light floods in, a colour spreads: the same place changing state);
- `morph`: a blur swap on one stage (the same place, a different thing); `dip`: darken, then cut; `cut`: a hard cut on action; `none`: the same world continues.
Rules: never the same type twice in a row; 4–6 kinds per reel; each one motivated by what is on screen. The engine adds a quiet sound made for each type.

## Captions (automatic)
At the top (y 300, Rubik 900 68 px): **words appear one by one as they are spoken** (each sharpens from a small blur), marked words take their meaning colour. Words not yet spoken are not drawn at all (no dim preview: translucent Arabic text shows its letter joins). In `show` mark a word as `{word|cool}` (one word per mark; mark each word of a number and its unit). Chunks are cut at punctuation and at 5 words.

## Layout (1080 x 1920 units)
- Captions own y 300–480. Scene text from y 560 down.
- Instagram safe zone: nothing at y < 120, nothing at x > 954 below y 1260, nothing at y > 1725.

## Sound
- **Quiet** (owner: the effects were too loud and annoying): ambience 0.10–0.18, actions 0.12–0.3, never above 0.45; music 0.08–0.12. The engine ducks music and effects under the voice.
- **Each sound fits exactly what is on screen** (a heartbeat on a head, fluid under the skin, a sneeze on the sneeze, rain on a wet street). No generic whoosh library sound: the engine already adds a fitting quiet sound to each transition type.
- Make new effects with ElevenLabs through `"sfxGen": [{"name", "prompt" (English, say "no music, no voices"), "seconds"}]` and use them as `"file": "gen/<name>.mp3"`. **First check `assets/sfx/gen/index.json` and reuse what exists**; at most 5 new effects per reel (they cost credits).
- Library sounds (`assets/sfx/library.json`) only where they fit: a soft pop on a card or number landing, a soft bell on a tip or the page name.
- Natural order: thunder after lightning, splash after the drop.
- **Never make the voice say a sound** (طق، بوم، طخ، ششش…): the real sound effect plays alone in a short pause, and the word may appear on screen as a big pop, not in the caption (owner, 3 Dec 2026: the real sound is stronger).
- Music: an ambient or cinematic track from `assets/music` at volume 0.10–0.14. The engine mixes to -14 LUFS.

## Review before render (owner rule)
After the first stills, before pushing the reel, run two reviewers as subagents (Agent tool, in parallel, each reads the files and the stills and only reports). Owner, 11 Dec 2026: the art director and the motion designer are merged into one reviewer to save usage; the script editor stays separate.
1. **Art director + motion designer** (one reviewer, picture and motion together): every scene's composition, foreground / midground / background, light, colour, typography size and contrast, overlaps, safe zone, richness of each world, believable hands and bodies; each seam's transition (motivated, varied, 4–6 kinds), each scene's camera move and the actions on the spoken words, sound fit and levels (reference `.claude/skills/hyperframes/references/motion.md`).
2. **Script editor** (dialect and writing, before the voice is made): every `say` and `show` line against `guide/IRAQI.md` and this checklist, facts unchanged:
   - Does the first line stop the scroll by itself (a surprising claim + a question about something people own or do)?
   - Is every line something a Baghdadi would say aloud to a friend? Read it aloud; cut any word that sounds written.
   - No sound words spoken (طق، بوم، طخ…): the sound effect plays instead.
   - The owner's corrections are all applied (the tables in IRAQI.md: مي، سانتيم، تْطوف، يسوق، اگُلك، گُل، الصُدُگ, light Iraqi, no heavy local words).
   - Words the voice may misread have their vowels in `say`; nothing else gets vowels.
   - Short lines (4–9 words), one idea each, a question chain, one twist, a practical payoff, total under about 45 seconds.
   - The ending asks for a save or a share and ends with "وتابعنا على كريتيفيا ساينس!".
   The editor returns the corrected lines; apply them before making the voice.
Apply every fix that is right, render the stills again, look at all of them yourself, and only then push.
Give each reviewer the timing of the lines, the stills of every scene and of transition mid-points, and the owner's past complaints (scenes that are text on diagrams, objects floating, overlaps, translucent text, repeated transitions, loud or unfitting sounds). Expect the first review to find 15–20 fixes; that is normal.

## Make, check, publish
1. Write `cine.json` + `scene.js`. Check stills locally: `CHROME_PATH=<chromium> FRAMES="1.5,L1+1,L3:15+0.8,…" node engine/cine.js <id>` (timings are estimated without the voice; stills go to `posts/<id>/frames`, delete that folder before committing). Take stills of every scene and of transition mid-points. Then the review above.
2. Commit "Cine reel spec: <slug>" and push. The Action makes the sounds and the voice and renders `reel.mp4` + `reel-cover.jpg` (`coverAt` = the strongest frame).
3. Poll up to 45 minutes for `reel-rendered.json` or `render-error.json`, then check 20 frames and the audio as RUN.md 3R says.
4. Schedule it in Metricool (RUN.md section 4).
