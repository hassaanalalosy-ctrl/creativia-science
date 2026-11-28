# Cine reels — engine 5 (the owner's chosen style, 29 Nov 2026)

Every reel is made in this style unless it needs real photos (then a story reel, engine 3, `guide/REELS.md`, at most about 4 a month).
The cartoon engine 4 (`guide/ANIMATION.md`) and its presenter character are retired for new reels.
Engine: `engine/cine.js` (driver: timing from the voice, frames, audio) + `engine/cine-runtime.js` (captions, transitions, helpers).
Spec: `posts/<id>/cine.json` + the reel's own world in `posts/<id>/scene.js`.
**Reference: `posts/2026-11-30-cooler-secret/`** (read both files before writing a new reel), and the thunder remake described in the owner's handoff (night storm, real lightning light, infographics).

## Owner rules for this style
- **No fixed character, no presenter.** The topic itself is the hero (the object, the place, the phenomenon). Kreti appears only as a logo placed naturally in the world (a sticker on a device, a sign, a label, a patch) plus the end card.
- **Iraqi dialect**, narrator **Ali Al-Bazzaz `7GuGTyc18I5wWanLbbNq`** (model eleven_v4). Write how Iraqis really speak (شلون، لعد، هسه، شوية، يعني، خلي، حتى). Numbers in `say` are spoken Iraqi words (خمسطعش، ميتين), in `show` they are digits.
- **On-screen text has no diacritics and no shadda** (the font draws the shadda inside the letter: owner noticed). `say` may keep a shadda where it helps the voice.
- Every element has its own space: nothing overlaps or touches text (no thermometer over a degree sign, no sun or object behind a number). Check every still.
- Facts verified in 2 sources (CONTENT_GUIDE.md); safe zone (below); house spelling إذاً.

## Topics (owner: our topics did not get views)
Trend first, relatable second, science always. Pick what Iraqis are living or talking about **this week**: the season (winter now: heaters, gas and kerosene safety, carbon monoxide, cold and flu, rain, fog, dry skin; summer: coolers, AC, generators, heat), daily life (generator, water tank, phone battery, tea, samoon, dates, cars), the body (what happens if…, myths people believe), food (what is really in it), viral news (a space mission, a weather event, a new phone feature), Arab and Iraqi heritage science. Each reel answers one question people actually ask. Check `log/posted.md` so no topic repeats.

## Script (25–40 s, 7–11 lines)
1. **Hook in the first 2 s**: a surprising claim + a question about something people own or do ("المبردة ما بيها ولا غاز… لعد شلون تبرد؟"). The first frame already moves and already shows the thing.
2. **Question chain**: each line answers the last one and opens the next. Short sentences (4–9 words).
3. **One twist** (an exception, a myth broken, a surprising number).
4. **Practical payoff**: 2–3 tips or a check people can do: this is what makes them save and share.
5. **End**: a save or share prompt + "وتابعنا على كريتيفيا ساينس!" (e.g. "احفظ الفيديو…", "دزه لواحد يحتاجه…").

## The world (`scene.js`)
Each reel builds one world on the canvas, cinematic, not flat: a gradient sky or room, far / mid / near layers with parallax, real light (sun bloom and rays, lamp glow, lightning flashes, screen glow), atmosphere (dust, steam, rain, sparks, bubbles), film grain and vignette (`film`).
- 4–7 scenes, each starting on a line (`from: "L3"` or `"L3:word"`); the runtime adds the transition (push in with blur, settle, soft flash).
- **Camera always moves**: one move per scene, one direction, fastest first, easing to rest. Punch in on the key moment.
- **Inside views and macros** explain mechanisms: cut the object open, go down to the molecules, slow motion for the key instant.
- **Infographic moments**: dim the world (0.6–0.7 black), then huge numbers (Rubik 900, 190–300 px, counting up with `E.expo` and landing exactly on the true number), labels with leader lines, gauges, thermometers, a split screen for comparisons, tip cards with icons.
- **Meaning colours** (same in captions and graphics): heat `heat` amber, cold `cool` cyan, water `water` blue, light `light`, sound `sound`, brand `brand` purple, good `good` green, bad `bad` red.
- Nothing fades in: things rise with a spring (`rise`, `label`), draw on, or drop. Actions land on the spoken word (use `at("L2:word")`).
- Draw heavy things (skylines, textures) once with `layer(w, h, draw)`; all randomness from `rng(seed)`; every frame is a function of time only.

### Runtime API (`CINE`)
`W`, `H` (1080 x 1920), `ctx` (draw the world here), `rng(seed)`, `clamp`, `lerp`, `E` (out, in, inout, back, expo), `C` (meaning colours), `ICON` (drop, window, swap, check, warn, clock, bolt, heart: 24-unit SVG paths), `at(anchor)` (seconds), `num(text)` (keeps numbers left-to-right), `rise(q, html, style)`, `label(x, y, text, colour, q, anchor 'r'|'l'|'c')`, `layer`, `film(t, warm)`, `endCard(q)`, `KRETI_IMG` (the logo as an image for the canvas). Scenes: `CINE.scenes = [{from, draw(localTime, t) { ...; return html }}]`; `noExit: true` on a scene turns off its exit push.

## Captions (automatic)
Karaoke at the top (y 300, Rubik 900 68 px): the chunk appears dim, every word lights up when it is spoken, marked words take their meaning colour. In `show` mark a word as `{word|cool}` (one word per mark; mark each word of a number and its unit). Chunks are cut at punctuation and at 5 words.

## Layout (1080 x 1920 units)
- Captions own y 300–480. Scene text from y 560 down.
- Instagram safe zone: nothing at y < 120, nothing at x > 954 below y 1260, nothing at y > 1725.

## Sound
- Every scene has its world sound. Make new effects with ElevenLabs through `"sfxGen": [{"name", "prompt" (English, say "no music, no voices"), "seconds"}]` and use them as `"file": "gen/<name>.mp3"`. **First check `assets/sfx/gen/index.json` and reuse what exists**; at most 3 new effects per reel (they cost credits).
- Library sounds (`assets/sfx/library.json`): whoosh on every scene change (at the line minus 0.2 s), pop on a number landing, soft bell ding on each tip and on the page name.
- Natural order: thunder after lightning, splash after the drop.
- Music: an ambient or cinematic track from `assets/music` at volume 0.10–0.14. The engine mixes to -14 LUFS.

## Make, check, publish
1. Write `cine.json` + `scene.js`. Check stills locally: `CHROME_PATH=<chromium> FRAMES="1.5,L1+1,L3:15+0.8,…" node engine/cine.js <id>` (timings are estimated without the voice; stills go to `posts/<id>/frames`, delete that folder before committing). Open them: overlaps, cut text, safe zone, spelling.
2. Commit "Cine reel spec: <slug>" and push. The Action makes the sounds and the voice and renders `reel.mp4` + `reel-cover.jpg` (`coverAt` = the strongest frame).
3. Poll up to 45 minutes for `reel-rendered.json` or `render-error.json`, then check 20 frames and the audio as RUN.md 3R says.
4. Schedule it in Metricool (RUN.md section 4).
