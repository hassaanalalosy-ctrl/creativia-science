# Style 2: what we learned (read before every reel, add to it after)
## Top 3 changes (review of 31 Dec 2026, from 8 frames of 4 reels + Instagram watch and skip)
1. **The damage moves in the first 2 seconds.** wash-chicken (bacteria jump from the chicken onto the salad and the plates by second 5) and celebration-bullet (the gunman with the gun in frame 1) had the lowest skip of the week (33.2%, 33.4%) and the longest watch (20.0 s, 17.4 s). warm-bath opened on a smiling man in a tub, jathoom on a calm sleeper with a tiny monster: 40–41% skip, under 12 s watch. Frame 1 must already show the habit going wrong, big, in the middle of the frame.
2. **Stay in the real place; no brain control room.** The brain set (monitor, lever, brain in a cap) explained jathoom, warm-bath and yawn, all watched 11.6–12.5 s; warm-bath also reused the bedroom of jathoom. wash-chicken stayed in a kitchen and a lab and showed the number with 7 little sinks. Show the cause where the habit happens (inside the sponge, under the bread crust, in the pot), and change the set on every turn.
3. **Captions of 2–4 words, never one lone word.** Frames show «وما», «هذا», «راح», «ينقلها» alone on screen (jathoom, wash-chicken): a single word means nothing to a viewer with the sound off. Group the caption by phrase.
## Mistakes already made: check for them
- **A hand drawn in front of the thing it holds** (gun, phone screen): the palm is behind it, only the finger tips show (owner, 25 Dec; `S.gun`, `S.grab`, `S.behindHold`).
- **The same purple studio in every reel** for numbers and explanations (owner, 25 Dec: "it is the same scenes, it must change"). Every scene now has a real place (style2/README.md).
- **A story that cannot happen**: a bullet falling on a man inside his house; an engine standing on a podium (owner, 25 Dec).
- **A harmless hero where the story needs a bad guy** (owner, 25 Dec: the one who fires must look evil and hold the gun).
- **Big words repeating the caption, texts over each other or over the body** (owner, 25 Dec). Run CHECK=1.
- Thumb on the outer side of a raised hand; an empty fist in the air; a fist beside the object instead of fingers round it (owner, 24 Dec).
- Caption over a forehead when the camera zooms on a face: lower the zoom or move the camera up (smaller y).
- A person ending in a flat cut above the floor: put them behind a table, the podium (`S.behind`) or the frame edge.
- A pasted extra `S.hand` with no arm: always give the hand to `person()`.
- A big word or tag over a hand, a face or another word; anything within 60 px of the frame edge.
- Worried eyebrows drawn as angry (see `browA` in style2/README.md).
- burn (30 Dec): a pot hanging over the counter lip (put it on a board on the worktop); a hand hidden behind the tap stream (stop the stream above the hand); a ring that flew off by itself (the other hand takes it); a key action drawn too small (tube and hand at chest height); people's hair under the caption when zooming (lower them to y 965-975 and keep z under ~1.1); a person mouth 'o' does not exist (use wavy/panic). The owner's script ran 49.6 s in the real voice: over the 45 s target.
- A number that sounds strong but misleads: 26% of people who washed chicken got bacteria on the salad, but the ones who did not wash it got 31%, so it proves nothing. Read the whole study.
- chicken-2 (1 Jan): marks followed by punctuation (`{زفر|bad}!`) printed the raw braces: put the punctuation inside the mark (`{زفر!|bad}`). An anchor like `L3:مي` matches the first word that CONTAINS it («المي»): anchor on a unique word. The chicken stayed in the sink while he washed his hands (message upside down): move it to a board first. A towel drawn before the chicken hid under it: draw the pressing hand again after the thing it presses. The real voice ran 48.5 s for 9 lines (est. 45): cut one clause next time.
## What works
- The thing in the topic has a face and a problem. The number is shown with little characters, not a chart.
- One set seen twice (start and end) with something changed.
- A second person through the reel (burn: the mother brings the toothpaste and the ice, and at the end puts the paste back on the brush), with no quoted line.
## Try next (one per reel)
- Tried in burn: the mother as a second person. Tried in chicken-2: a running joke with the dog (sniffs the fresh chicken, runs from the sour one, waits at the lunch table) + comment bubbles with little angry faces flying round his head (no fake text). Next: a chase across two sets. Night to day in one shot. Let the dog get the piece of chicken at the end.
## Places used (newest last)
- tea-iron: dining, gut, class, cafe, majlis, living, patio · jathoom: bed, brain · yawn: living, bus, room, hospital, brain, garage · warm-bath: bath, bed, brain, room · wash-chicken: sink, lab, kitchen, patio · celebration-bullet: alley, sky, terrace, hospital, roof, majlis · phone-rice: dining, shop, sink, majlis, room, patio · car-heater: car, garage, dash · feel-wet: bath, alley (rain), hall (new), skin (new), brain, sink, yard (new), lab, majlis · burn: sink, skin, basin (new), dining, hospital · chicken-2: sink, kitchen, butcher (new: poultry shop, counter in front), living, patio
