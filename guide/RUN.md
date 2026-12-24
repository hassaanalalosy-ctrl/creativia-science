# Run procedure — Creativia Science (scheduled task, once a day)

This repository is for **@creativia.sci only**. Never touch the `creativia-content` repository or the @creativia.mag Metricool brand from this task.

Plan (owner, 11 Dec 2026, to save usage: one reel was taking about 6% of the weekly limit): **one reel every day at 21:00 Asia/Baghdad**, **three posts a week: Sunday, Tuesday and Thursday at 15:00** (owner, 25 Dec 2026; it was one a day; carousel mostly, strongest topics only), **2 stories every day**, and an **extra post for a truly huge trend**. (Before 11 Dec: two reels a day at 15:00 and 21:00 and posts on Tuesday and Friday at 18:00; slots already filled under that plan stay as they are.) Everything goes to Instagram AND Facebook.
Reels are **style 2 reels (owner, 25 Dec 2026): cartoon characters in a 3D set, `style2/README.md` + `guide/CINE.md` (engine 5)**: light Iraqi dialect, narrator the owner's cloned voice "Hassaan". A story reel (engine 3, `guide/REELS.md`) only when the topic needs real photos or direct information (about 4 a month). The cartoon engine 4 (`guide/ANIMATION.md`) is retired.
Each run creates **at most one reel (with the day's two stories) + one post, plus at most one extra post**. Do not edit or delete anything else in Metricool.

## 1. Setup
- Attach `hassaanalalosy-ctrl/creativia-science` with push access (add_repo) and `git clone --depth 1` it to `/home/claude/creativia-science`.
- Read `style2/README.md`, `guide/CINE.md` (reference reels `posts/s2-tea-iron/` and `posts/s2-wash-chicken/`), `log/style-notes.md`, `guide/ALGORITHM.md` (answer its 5 questions before every script), `guide/CONTENT_GUIDE.md`, `guide/REELS.md`, `log/topics.md` (if it exists), `log/insights.md`, `log/posted.md` and `log/schedule.json`.
- Load the Metricool tools with ToolSearch (query "metricool"). Brand/blog id: **7909822** (the "Creativia Science" brand: Instagram @creativia.sci + its Facebook Page; never use 7656023, that is @creativia.mag), timezone Asia/Baghdad.

## 2. Pick the slots (or stop)
Slot keys in `log/schedule.json`: `<date>` = the 21:00 reel (older entries with this key may be posts), `<date>@post` = the post (15:00 on Sundays, Tuesdays and Thursdays only, from 27 Dec 2026; the posts of 25 and 26 Dec stay). `<date>@15` keys are old 15:00 reels: do not create new ones.
- Starting from tomorrow (Baghdad date; today too if the slot is more than 4 hours away), walk forward up to 7 days for posts (**only dates that are a Sunday, Tuesday or Thursday; every other day has no post slot and must stay empty**; check the weekday with `date -d`) and **up to 3 days for reels** (owner's weekly review changes the topics every Thursday night, so reels are never made far ahead), and list the empty slot keys in time order. No empty reel slot within 3 days: make no reel today, only the post.
- Take the first **empty reel slot** (section 3R) and the first **empty `@post` slot** (section 3, 15:00 that day; a different topic and category from the reel).
- If nothing is empty, stop: reply in one Arabic line "الجدول مكتمل حتى <last filled date>، لا جديد اليوم" and end the run without changes.
- Post format comes from the content guide's rotation (carousels mostly, a single post now and then).

## 3. Make the post
- Research and choose a topic exactly as the content guide says (web search + page fetches; verify facts in 2 sources).
- Write `posts/<id>/spec.json` (id = `<slot date>-<short-slug>`), following the guide's structure, voice and credit rules. Default 6 to 7 slides.
- Commit "Post spec: <slug>" and push to main. The GitHub Action "Render slides" renders it.
- Poll every 15 seconds (`git fetch origin main`) for up to 30 minutes (the render job can wait in GitHub's queue) until `posts/<id>/rendered.json` or `posts/<id>/render-error.json` exists on origin/main, then `git reset --hard origin/main`.
- If render-error.json appears (usually a bad image URL): replace the failing image URL in the spec with another credited image of the same work, delete render-error.json, push again and wait again. Give up after 2 attempts: delete the post folder, push, and reply with the error.
- Every post explains its idea with vector illustrations (`art`, see the content guide); real photos only for real, specific things.
- Open every rendered slide image with the Read tool and check it: text not cut off, no overlapping elements, images loaded, numbers in English digits, credits present. If something is wrong, fix the spec and re-render (delete rendered.json, push).

## 3R. Make a reel (one per run)
- **Style 2 reel (always)**: follow `style2/README.md` and `guide/CINE.md` exactly (topic, Iraqi script, the world in `scene.js`, sounds), write `posts/<id>/cine.json` + `posts/<id>/scene.js`, check stills locally, then continue with the render, polling, 20-frame check and Metricool steps below. Every scene in a real place of the story, at least 4 places, one of them new; never a plain studio; run the text check `CHECK=1` (style2/README.md). Drawn motion graphics only: no photos and no `media` (owner, 12 Dec 2026). 6–8 scenes (owner: fewer scenes to save usage).
- Stories (section 3S) go with the 21:00 reel only.
- For a story reel (only when real photos are needed):
- Choose a topic as `guide/REELS.md` says, and write `posts/<id>/reel.json` as a **story reel, `"engine": 3`** (see REELS.md, reference `posts/test-tunnel-2/reel.json`), music from the library, `"voice": true`, `"voiceId": "sF6WikvVDXayF64N9CRT"` (the owner's cloned voice "Hassaan", Iraqi), and every beat with an Iraqi `say` and a plain `show`.
- Also write `posts/<id>/stories.json` (section 3S) in the same commit.
- Commit "Reel spec: <slug>" and push. The GitHub Action renders `reel.mp4` (with music, sound effects and voice) and `reel-cover.jpg`, then the stories (about 4 to 8 minutes).
- Poll every 30 seconds for up to 45 minutes (GitHub sometimes queues the render job for 15 to 20 minutes before it starts; a story reel then takes about 8 to 10 minutes) until `posts/<id>/reel-rendered.json` or `posts/<id>/render-error.json` exists on origin/main, then `git reset --hard origin/main`.
- Check it: extract 20 frames spread across the video with ffmpeg (`ffmpeg -ss <sec> -i reel.mp4 -frames:v 1 -vf scale=270:480 f.png`) and open them with the Read tool. Text must not overlap, be cut off, or sit in the bottom fifth. Check the audio exists (`ffprobe` shows an audio stream). Fix the spec and re-render if needed (delete reel-rendered.json, push).

## 3S. Stories (every slot day)
Write `posts/<id>/stories.json` together with the post spec:
```json
{"mode": "dark",
 "alert": {"title": "the post's hook in under 60 characters"},
 "fact": {"tag": "معلومة سريعة", "icon": "bolt", "title": "a surprising science fact, under 40 characters", "lines": 2, "body": "1 to 2 short sentences explaining it", "image": "optional credited image URL", "credit": "optional"}}
```
- The fact is a DIFFERENT short science fact (not the day's post), verified in 2 sources, not already in `log/posted.md` (log it there too). `lines` = number of lines the title takes (1 or 2).
- `mode`: same as the post.
- The Action renders `story-alert.png` (with the post cover) and `story-fact.png`. Open both with Read and check them.

## Language check (owner: very important — this is a science page)
Before writing ANY spec, proofread every Arabic text that will appear on screen: reel `show` lines, labels, units, notes, counters, slide titles, bodies, points, tags, story alert and fact texts, and the caption. **Posts, carousels and stories: correct Standard Arabic. Reels (cine): Iraqi dialect as the owner chose (natural Iraqi spelling, no diacritics or shadda on screen); still check hamzas, ة/ه, ى/ي, إذاً and that every word is spelled one consistent way.** For Standard Arabic text check:
- hamzas (أ إ ء ؤ ئ, همزة الوصل في اسم/ابن/امرأة), ta marbuta vs ha (ة/ه), alif maqsura vs ya (ى/ي);
- tanween on accusatives (ضوءاً، تقريباً، جداً) and house spelling **إذاً** (never write إذن);
- number agreement with the counted noun (3 قلوب، 8 دقائق، 243 يوماً، مئة فيل);
- gender/number agreement of verbs and adjectives, case after prepositions and إنّ/كان, no dialect words;
- punctuation: Arabic comma ، and question mark ؟.
Re-read the whole text once more after any edit. A `show` fix keeps the same word count as `say`; `say` is re-voiced only if a word in it is actually wrong (cost credits).

## Instagram safe zone (owner: very important)
Instagram draws its own buttons over every reel. In screen units (360 x 640, the 1080 x 1920 video divided by 3; cine reels use 1080 units: y < 120, x > 954 below y 1260, y > 1725) keep all text, numbers, labels, pops and important drawings out of:
- the top bar: y < 40 (the "Reels" title and camera button);
- the action buttons on the right: x > 318 from y ≈ 420 down to the bottom (like, comment, share, save);
- the name and caption at the bottom: y > 575.
The engines already place captions inside this area (story reels: captions `right:58px`, header at y 43–62, frames from y 82; animated reels: the caption pill at the top). Never move text back into these zones, and check the zones on the 20 frames.

## Overlap rule (owner: very important)
Nothing may sit on top of anything else in any slide, reel frame or story: no text over text, no Kreti over text, cards or images, no element over the handle or the badge, no button or handle inside or across another text, nothing cut off. Check every image/frame you open for this. If anything overlaps, shorten the text or fix the spec and re-render BEFORE scheduling. Story alert titles must be under 60 characters; fact titles under 40.

## 4. Put it in Metricool
Call createScheduledPost with blogId 7909822, date `<slot date>T<slot time>:00+03:00` (reels 21:00, posts 15:00; older plan: reels 15:00 and 21:00, posts 18:00), and info:
- `media`: raw URLs pinned to the commit that holds the rendered files (`sha=$(git log -1 --format=%H -- posts/<id>)`): `https://raw.githubusercontent.com/hassaanalalosy-ctrl/creativia-science/<sha>/posts/<id>/slides/NN.png` in order. Never use `main` in these URLs (it is cached and can serve an old version).
- `providers`: `[{"network":"instagram"},{"network":"facebook"}]` — the same post goes to both.
- `instagramData`: `{"type":"POST"}`; `facebookData`: `{"type":"POST"}`
- `text`: the caption (reels: Arabic caption of 2–4 short lines with a question that invites comments, then at most 5 hashtags); `publicationDate`: `{"dateTime":"<slot date>T<slot time>:00","timezone":"Asia/Baghdad"}`
- **Reels:** `media` = the pinned URL of `posts/<id>/reel.mp4`, `videoThumbnailUrl` = the pinned URL of `posts/<id>/reel-cover.jpg`, `instagramData` = `{"type":"REEL","showReelOnFeed":true,"isAiGenerated":true}` (**owner, 25 Dec 2026: `isAiGenerated` is ALWAYS true on every reel**, because the narrator is a cloned AI voice and Meta stops recommending unlabelled realistic AI audio; after creating, check that the answer says `isAiGenerated: true`; music is already inside the video; never send audioConfiguration), `facebookData` = `{"type":"REEL","title":"<reel title>"}`.
- **Stories (two more createScheduledPost calls, with the 21:00 reel of that date):**
  - Quick fact at `<slot>T13:00:00+03:00`: `media` = pinned URL of `story-fact.png`, `providers` = instagram + facebook, `instagramData` = `{"type":"STORY"}`, `facebookData` = `{"type":"STORY"}`, no `text`, `"draft": false, "autoPublish": true`.
  - New-post alert at `<slot>T21:15:00+03:00`: same, with `story-alert.png`.
  - If the slot date is today and 13:00 has passed, skip the fact story for that day.
- **Publish directly (owner approved, no review): `"draft": false, "autoPublish": true`.** The post goes live on its own at the scheduled time.
- **TikTok (owner, 6 Dec 2026): every reel also goes to TikTok (VIDEOS ONLY: since 8 Dec 2026 the owner said no single-image posts and no carousels on TikTok), at the same time as Instagram and Facebook.** Make it a separate createScheduledPost call (same date), `providers` = `[{"network":"tiktok"}]`, `"draft": false, "autoPublish": true`, `tiktokData` = `{"privacyOption":"PUBLIC_TO_EVERYONE","title":"<the hook, at most 85 characters>","isAigc":true,"autoAddMusic":false}` (a title is required; `isAigc` true because the voice and the pictures are made with AI; never schedule a single-image post or a carousel on TikTok).
  - Reels: `media` = the same pinned `reel.mp4`.
  - TikTok `text`: the hook, one or two short lines of the fact, "تابع كريتيفيا ساينس، كل يوم معلومة علمية جديدة 🔬", then `#كريتيفيا_ساينس #علوم #معلومة #العراق #science #fyp`. Stories do not go to TikTok.
- **TikTok backlog (owner, 6 Dec 2026): all the older VIDEOS (reels only) go to TikTok too, three a day at 12:00, 17:00 and 23:00**, listed in `log/tiktok-queue.json` (each entry: date, time, media, text, title, done), oldest first (owner: get the weaker old ones out of the way first). Every run: schedule every entry that is not `done` and whose date is today (time still ahead) or within the next two days, exactly with its media, text and title and the TikTok settings above; set `"done": true` on each one Metricool accepted; commit "TikTok backlog <dates>". If an entry's time has already passed, move it to the next free backlog time (12:00, 17:00 or 23:00) after the last entry.

### Replacing images of an existing post
GitHub's raw links on `main` are cached for a few minutes, so after a re-render never reuse the `main` URL. Use the commit that holds the new image: `git log -1 --format=%H -- posts/<id>/slides/NN.png`, then `https://raw.githubusercontent.com/hassaanalalosy-ctrl/creativia-science/<that sha>/posts/<id>/slides/NN.png`. Download it once and compare it with the local file before sending it to Metricool.

## 5. Record and clean up
- Add `"<slot key>": "<id>"` to `log/schedule.json` (keys as in section 2) and a line to `log/posted.md`: `- <slot> · <category> · <Arabic one-line topic> · <id>`.
- Delete `posts/*/slides` folders of posts whose slot date is more than 30 days ago (Metricool keeps its own copy).
- After a reel, add to `log/style-notes.md`: what was wrong and fixed, and one idea to try next (short; keep the file under 60 lines, merge old lines).
- Commit "Schedule <id>" and push.

## 6. Reply (this is what the owner sees in the notification)
Two or three lines in Arabic: the slot date, the topic, number of slides (or "ريل" and its length, music and whether it has voice), that the two stories are scheduled, and the Metricool planner link of the main post.

## Extra posts (huge trends, same day)
Every run, before the slot work, check the last 24 hours of science and tech news. If something is a truly HUGE trend that everyone is talking about (owner's example: a flying car shown by a big company; also a landmark discovery, a major space mission moment, a Nobel science prize) and it is confirmed by reliable outlets, make ONE extra post about it **for today**: a `single` post or a short carousel (fast to make), scheduled today at 12:00 Asia/Baghdad, or at the next full hour if 12:00 has passed, never within an hour of another post or reel (15:00, 18:00 on post days, 21:00); skip it if no hour is free before 22:00. On Instagram and Facebook like every post, no stories. Log it with key `<date>-extra`. Say clearly what is confirmed and what is only a claim or a prototype. At most 3 extra posts in any 7 days; skip if nothing is clearly huge (most days nothing is).

## Results review (every Thursday night)
A separate scheduled task reviews the results every Thursday night (`guide/REVIEW.md`), rewrites the topic plan `log/topics.md` and writes `log/insights.md`. **When `log/topics.md` exists, take the next reel's topic and first line from its "Next 7 reels" (the first one not used yet), and mark it `used <date>` there.** Only a truly fresh Iraqi event of that day may go before it. Check its facts yourself all the same. When the list is empty, choose with `log/insights.md`. Read it before choosing topics, hooks and formats, and follow its "Do more" / "Do less" lines (they never override the plan, the voice or the identity).
