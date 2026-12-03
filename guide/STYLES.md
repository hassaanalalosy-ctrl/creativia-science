# Style library — extra looks for animated reels (owner request, Nov 2026)

A library of motion looks we can use inside animated reels, written in our own words from a public style collection
(Shaan Johari, "Animation styles you can build with Claude (or Codex)"). Use these as **recipes**, never copy another
channel's characters, logos, mascots, shots or music. Everything we make stays original and carries our identity
(Kreti hidden in the world, Arabic captions, Instagram safe zone, fact accuracy).

## When to use a style shot (owner rule: never at random)
A style shot is used only when its condition is true for the line being spoken. If no condition is true, the shot stays
in our cartoon world. At most 2 style shots per reel, each 3 to 6 seconds, its key beat on the word that says the fact.
| Style (built) | Use it only when the line… | Never for |
|---|---|---|
| `mathspace` | explains a mechanism whose shape IS the explanation: gravity bending space, an orbit, something rolling to the lowest energy, waves spreading | biology, chemistry, everyday stories, anything without a force or a field |
| `claycity` | names a specific real place or facility: "in this observatory", "at CERN in Geneva", "this lab", "the launch site" (the gold block = that place, the gold label = its name) | general cities, imaginary places, more than once per reel |
| `blueprint` | is about how an object or invention is built or designed, its parts or its size: a telescope, a rocket, a bulb, a microscope (measurements only with real numbers from the sources) | living things, ideas without an object, more than one object |
| `deeptime` | is about space events or time scales beyond a human life: black holes, star birth, Earth forming, "4.6 billion years ago" | anything on Earth today |

## Lessons from the collection (apply to EVERY animated shot, cartoon or style)
1. Frame one is already moving. No still first frame, no fade from black.
2. Camera moves are smooth and eased, no wobble; in cine reels a scene chains 2–3 motivated camera beats (owner, 3 Dec 2026, guide/CINE.md).
3. One idea per shot, one accent colour for the thing that matters; everything else calm and muted.
4. Nothing fades in. Things rise, spring (about 10% overshoot), draw on, drop and land with a small squash.
5. Rhythm: beats staggered about a third of a second apart; hold the key moment long enough to read it twice.
6. The action lands on the spoken word that says it.
7. Readable on a phone: big simple shapes, few words, equal-width digits; a counter lands exactly on the true number.
8. Depth: near layers move faster than far ones, with soft contact shadows.
9. Every style has a "never" list; check it in the 20-frame check like the overlap rules.

## How to use
- A reel is still a story (guide/ANIMATION.md). A style is chosen **per shot**: the toon world for the characters and
  the gags, and a style shot when the idea is better shown another way (an invisible force, a size, a mechanism, deep
  time, a place on Earth, a number). 1 or 2 style shots per reel is plenty; never more than 3 different looks in a reel.
- Pick the style by what the shot must explain (table below), not by taste.
- Every style has three parts: **look** (palette, shapes, type), **motion** (how it moves) and **never** (what breaks it).
  Follow all three. Frame one is always already moving.
- Built styles live in `engine/styles/<name>.js` and are used with a shot `{"type": "style", "style": "<name>", ...}`.
  If the style you need is not built yet, build it in `engine/styles/` from its recipe here (same interface as the
  built ones), render stills (`FRAMES=`), check them, then use it.
- Arabic text inside a style uses our fonts (Rubik for UI/sans, Playpen Sans Arabic for hand-written), not the Latin
  fonts named in a recipe. Numbers stay English digits.

## Which style for which science shot
| What the shot must show | Style |
|---|---|
| Something a camera can't film: sound, heat, magnetism, germs, air | our cartoon world (toon sets), or mathspace for fields and waves |
| How a mechanism works under the hood: forces, waves, energy landscapes, orbits, math | **mathspace** (built) |
| Space and deep time: black holes, stars dying, planets forming, "4 billion years ago" | **deeptime** (built) |
| How a machine or organ works (air through an engine, blood through the heart) | blueprint-grid (clay cutaway on blue grid) |
| An invention or a design: sketch becomes a technical drawing | **blueprint** (built) |
| Size comparisons (cell → ant → human → whale → building) | scale-lineup |
| Hidden layers ("what you see is the tip"): Earth's layers, ocean depths | iceberg |
| An abstract idea as a place (immunity, a neural network, DNA) | glow-world |
| Where on Earth something happened | red-relief (map) or globe-arcs (spread around the world) |
| A place or a facility (an observatory, a lab, a launch site) | **claycity** (built) |
| A process in steps (water cycle, digestion, recycling) | isometric-flow |
| History of a discovery over years | timeline |
| A number that changes over time (CO2, temperature, population) | stat-chart or ranking-bars |
| Comparing two things (Mars vs Earth) | versus |
| Waves, sound, signals, electricity | oscilloscope |
| A calm statement or a mood shot | glow-orb |
| A funny short story beat (a character's day) | ink-doodle, pov-doodle or paint-comic |
| "What if…" in a moody room | neon-silhouette |
| Opening a news story (a real study, article) | headline-highlight or paper-desk |
| A title card or chapter card | blue-editorial, swiss-grid, ink-wash, retro-crt |

## The styles
The owner rejected the crayon/notebook look (Nov 2026): never use it.


### Built in the engine
**mathspace — Math Space.** Pure black, no texture. Thin crisp blue lines (#58C4DD) with a small dot at each grid
crossing; low ground teal (#5CD0B3), high ridges pale blue (#9CDCEB); a near-black skin under the lines so surfaces
read as solid. One pure yellow thing to follow (#FFFF00) and its trace; nothing else glows. No text in the picture.
Motion: the camera is already swooping at frame one; the grid bends into the shape (hills, a well, a wave); arrows
grow along the slope; the yellow ball drops in with a ring of light and rolls the steepest way, overshoots and settles.
Never: bloom on everything, gradients, grain, lens flares, a pause between the shape settling and the action.

**deeptime — Deep Time.** Letterboxed (black bars top and bottom), near-black space (#070504) with fine stars. One
fire ramp only: ember #613821 → burnt orange #B26D3C → amber #EEB86F → near-white #FCFADA. A black shadow rimmed by a
thin white-gold ring (#FFF1E0). One small grey caption ticks the time ("قبل 4.6 مليار سنة"). Motion: already turning
and pushing in at frame one, dust drifting past the lens, the event happens once (a star torn into a stream, a disk
forming, a planet colliding) and settles into a slow spin. Never: any second colour, lens flares, light streaks, big
titles, a globe with continents.

**claycity — Clay City.** Endless matte grey clay blocks on a street grid (roofs #D2D2D1, pavements #8B8C8E, streets
#646668, parks #989E95), low side sun, long soft shadows, haze in the distance. The only colour is gold (#F9CB21): one
block rises with a small overshoot while a light line runs up its walls and turns them gold, the kerb lights, gold spills
on the street, and the place name rises in gold above the roof. Camera: one arc round the block, one direction, slow push.
Options: `label`, `event`, `seed`. Never: windows, cars, people, a second colour, a map, the camera changing direction.

**blueprint — Pencil to Blueprint.** Graph paper (#ECECE6, grid #7FA3C4), graphite (#25262B); one object in side view
on a ground line, label top-right in Arabic. The sketch goes down in a real order (construction lines, outlines, joints as
circles, hatching), holds, then blueprint ink (#1C4C8F, tide line #143C76) floods out from inside with a wet edge and the
lines turn white (#EEF4FB); measurements appear last. Options: `object` (rocket, telescope, bulb — add new objects as
stroke lists in the file), `label`, `dims`, `sketch`. Never: a cut or crossfade between sketch and blueprint, glow on the
lines, more than one object, invented measurements.

### Science-ready recipes (build when a reel needs them)
**blueprint-grid — How it works on a blue grid.** Deep engineering blue (#1E5A9C pool → #0B417D → #042D61 edges) with
a fine slightly uneven grid. Matte white clay model (#EAEEF2) with one quarter cut away (cut faces #BCC8D5), thin dark
panel lines. Glowing orange flow lines with bright tips run through it, turn red where hot. Motion: model already
turning slowly; flow pours in from one side at ~1 s and travels the path. Never: exploding parts, real textures or
brands, particle storms.

**(built as `blueprint`) pencil-blueprint — Sketch to blueprint.** Graph paper (#ECECE6, grid #7FA3C4), graphite (#25262B). One object in
side view on a ground line, label top-left. Motion: the sketch goes down in a real order (construction lines, outlines,
joints as circles, hatching), holds a moment, then blueprint blue ink (#1C4C8F, tide line #143C76) floods out from
inside with a wet edge and the lines turn white (#EEF4FB), measurements appear. Never: a cut or crossfade between the
two, glow on the lines, a different object.

**scale-lineup — Size comparison.** Matte white clay objects (#F1F2F4, details #D6DBE1) in a soft cool grey studio
with no hard horizon; the person is a graphite scale figure (#6A717B). A plain near-black label under each object with
its size. Motion: one straight pull-back for the whole shot; each object rises out of the floor as the view reaches it,
smallest to biggest. Never: measuring arrows, a camera that pans to chase objects, labels at different heights.

**iceberg — Hidden layers.** Pale sky (#F2F8FC → #CFE5F4), sea from light aqua #A6DDEF down to #205A93, faceted white
ice (#FFFFFF lit, #A5CBE6 shade) always lighter than the water, a crisp white waterline. Motion: start on the tip, dive
through the surface and pull down the mass while layer labels snap on one by one. Never: clip-art or photo-real ice,
dark murky sea, bubbles or fish.

**glow-world — An idea as a place.** Deep violet space (#140C40 → #2A1E78), violet grid island (#3C30A0) with a dot
texture, flat shapes with rounded corners and two or three flat tones each, a hot accent (magenta #FF5FB2 or warm
orange → yellow → white inside), teal (#3BE3C6) only as a tiny accent. Motion: the whole world on frame one, energy
pulses along lines, the object splits or opens to show the inside lighting up, near rocks slide faster than far stars.
Never: outlines, 3D-render gradients, glossy reflections, lens flares.

**red-relief — Where it happened (map).** Black sea (#030303) under thin white grid lines, charcoal embossed land lit
low from one side (#0A0A0A → #A8A8A8), one region flooding glowing red (#9A0A14 → #FF5A50) with a red edge, a neon red
route (#FF2933). Motion: slow push and turn, place name writes on, the region floods outward, a card drops, the route
draws to the next place. Never: a globe, satellite imagery, a second highlight colour.

**globe-arcs — Spread around the world.** Dark navy (#0E1830 → #05070C) behind a dot-matrix globe (land as tiny dots
#C9D6EE), one warm orange (#FF8A3D) for arcs and pins. Motion: the globe turns ~40° on a long ease; arcs launch every
third of a second, land with a ripple and a pin, a number steps up. Never: neon halos, a flat map pretending to be a
globe.

**(built as `claycity`) clay-city — A place.** Matte grey clay blocks on a street grid (roofs #D2D2D1, pavements #8B8C8E, streets #646668,
parks #989E95), one low side sun with long shadows; the only colour is one gold block (#F9CB21). Motion: one steady arc
round the block with a slow push; the block pushes up and turns gold as a light line runs up its walls; the name rises
letter by letter. Never: windows, cars, people, more than one colour, the camera changing direction.

**hologram — A facility in ice-blue.** Near-black (#03070D) with deep-navy haze, a translucent ice-blue model (roofs
#85C9FB, walls #69B3E8 → #0C3F78, glowing cyan edges), one red accent (#CF3538) for the thing that matters. Motion:
orbit ~35° while pushing in, ease to a stop; the key object scans red and a route draws. Never: textures, faces, more
than one red story, HUD clutter.

**isometric-flow — A process in steps.** Soft cool off-white (#EEF2F7 → #E3E9F1), a white rounded slab, dark slate
road (#3A4458) with white dashes, one colour per step (mint #36C39A, blue #3B6CF6, coral #FF6A4D), white pill labels.
Orthographic camera only. Motion: steps pop up out of the ground a third of a second apart (hop past height, small
squash), labels pop a beat later, the road dashes draw, something travels the road. Never: perspective camera, fades,
overlapping labels.

**timeline — Years of a discovery.** Cool off-white floor in perspective (#F5F6F8 → #E3E6EB) with a faint grid fading
into haze, ink #0E1116, greys #6A717C / #B7BEC8, one electric blue (#2442F5) for the filled line, playhead and the NOW
card. Motion: the camera walks the years in one long eased move; milestone cards stand up as the line fills. Never:
fading flat cards, a constant-speed fill, a second accent.

**stat-chart — A number over time.** Near-black (#0A0B0D), faint white grid, white number and headline, grey labels,
the line soft white before the key event and hot orange (#FF5B1F) after it. Motion: the big number always shows the
value under the line's tip (creeps, then takes off at the event, slows into the final figure); a dot rides the tip.
Never: a counter that overshoots the real number, gradients, glow, orange before the event.

**ranking-bars — Who is ahead over time.** White to faint cool grey, one hero bar in orange-red (#FF5A36), five muted
bars (slate blue #7F93B5, sage #9DB89E, soft teal #84B5B1, grey #A7AFBC, dusty rose #D3A8AE), big pale year. Motion:
the year ticks every ~0.66 s with only the changing digit rolling; bars glide with a quick start and soft landing and
swap places cleanly. Never: teleporting bars, every bar bright, glow.

**versus — Two things compared.** Near-black split screen with a slanted seam, cool blue light from the left and warm
light from the right, blue (#3D7BFF) for one side and orange (#FF7A30) for the other only. Motion: names slam in from
their sides, VS badge pops, rows build one by one with bars growing outward from the centre and a check chip for the
winner. Never: fades, bars growing from the wrong place.

**oscilloscope — Waves and signals.** Scope screen #030805 with a faint lift, graticule #0D2216, phosphor green
#46FF8C with a near-white core #D7FFF3. One continuous line for the whole piece: sine wave → Lissajous figure → damped
ring-down → letters grow out of the line. Never: neon glow, boxes or corner labels, letters appearing from nowhere.

**glow-orb — A calm statement.** Near-black #070304, deep rose halo #531829, orb pink #F696DE → white, thin outline
circles drifting with parallax, one short line of type. Motion: the orb takes one deep breath on a spring then breathes
slowly. Never: fades, flooding the frame with colour, sparkles.

**ink-doodle — A short story beat.** Thin wobbly near-black ink (#1D1B1A) with round ends, flat simple colours (sky
#A9E2EC, grass #7DB25C, pavement #D2CEC5), a round-headed stick person (the boldest drawing in frame). Lines boil
gently; slow push-in; one small physical gag. Never: thick outlines, shading, detailed faces.

**pov-doodle — "Your life as…".** Thick wobbly dark-brown marker (#33201C) with breathing width, a big white round
head with very expressive eyebrows, muted fills (grey-green wall #B2B392, teal #5B8E86, sand #CDBD95), dry-brush paper
texture. Never: thin black vector lines, bright colours, a white background.

**paint-comic — A crude funny comic.** Jagged aliased lines (draw small, scale up nearest-neighbour), MS-Paint flat
colours, round-headed stick figure with a wide-eyed face, a plain black caps label on top. Pictures are held, not
tweened; hard cuts or jump-zooms between them. Never: smooth tweening, WordArt.

**neon-silhouette — "What if…".** A dusky plum room, a sunset sky (indigo #2F2A57 → rose #B3687C → orange #EE8F67 →
peach #FFD7A0), the character a near-black silhouette with a thin hot coral rim light (#FF5A44), a warm lamp cone with
dust. Two white eyes do the acting. Slow push-in with layered parallax. Never: detailed faces, thick outlines,
3D shading.

**headline-highlight / paper-desk — Opening a real study or article.** Headline-highlight: an article card flies in on
a 3D tilt over a drifting wall of blurred cards (#15181C), the camera pushes in and a lime highlighter (#C9F52A) sweeps
the key line. Paper-desk: top-down green cutting mat (#2D684C), printed sheets land with weight, tape slaps on, red
marker (#D4231B) circles and yellow highlighter (#FFE024). Never: a flat screenshot with a box drawn on it, fades,
real news brands (show the journal or institute name only as text, as our sources rule says).

**Title cards.** blue-editorial: one electric ultramarine field (#2433F0) with huge italic serif and small heavy sans
words that get sliced and rearranged. swiss-grid: paper #F0F0E8, ink #101010, signal red #F03820, a strict module
grid, a circle stepping cell to cell. ink-wash: rice paper #EEEAE0, ink that spreads with a wet edge, one seal red
#B8352A. retro-crt: an old tube switching on (line → split → picture) with warm phosphor bloom. risograph: two inks
(fluorescent pink #FF48B0, blue #3255A4) with grain and misregistration, animated on twos. magazine-layout: cool paper
#EAEDED, a duotone photo, a red pen note that writes along the letter strokes. apple-one-take: one carrier object that
morphs state to state with no cuts on #EEEEEC, one red dot.

**Other recipes in the collection (rarely needed for science).** frosted-glass UI over a blurred photo (close to our
identity already), product turntable, exploded teardown (good for "what's inside a phone/battery"), money stack,
card flip, receipt, text thread, milestone trophy, donut breakdown (percent shares, e.g. "what air is made of"),
3D map route, app mockup, screen-recording zoom, notification stack, before/after slider (e.g. a glacier then and now),
social post receipt, day counter, locked tip cards (good for "3 facts" reveals), toy soldiers (rules of a game),
live leaderboard, and a set of shop sale templates (not used on this page).
