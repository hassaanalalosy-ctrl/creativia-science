# Style 2 (approved look, 24 Dec 2026) — NOT used by the daily task yet
Outlined 2D cartoon characters inside a 3D set rendered in Blender. The owner liked the style, then approved the hands after a redraw.
- `approved/` is the reference. Any new frame must match it. `art/` holds the locked drawings (SVG + PNG): reuse them, never redraw a hand or the character from scratch.
- Hands: `hand(x, y, rot, scale, pose)` in `art.py`, poses open / point / grip / thumb. One drawn shape, a thumb and three full fingers, and a cuff at the wrist. Never tubes stacked together, never a ball with only a thumb. A new pose is drawn once, checked enlarged on its own, shown to the owner, then added here.
- Arms grow out of the shoulders (one silhouette with the body), never from the chest. A gripping hand wraps the handle. Liquid inside a tilted container stays level.
- Colours: characters, fire and splashes are composited over the render in 2D, so their colours stay exact. Outline #2B1A20.
- Set: `kitchen.py` renders the empty room once (`python3 kitchen.py`, a few minutes); `kitchen-compose.html` puts the drawings and the caption over it. `street.py` and `nose.py` still have their characters baked in and the driver has not been approved with the new hands.
- Motion (24 Dec 2026, waiting for the owner's approval of the three test reels `posts/s2-jathoom`, `s2-tea-iron`, `s2-yawn`): `kit.js` is the moving rig (person, head, brain, shade, iron, thief, dog, props, words). `cine.json` needs `"kit": true`, `"capStyle": "outline"` and `"images": {name: "style2/plates/<name>.jpg"}`; `CINE.S2.set(name, cam)` draws the set under the camera.
- Sets: `python3 plates.py <name> 28` (bed, brain, dining, gut, living, stage; `--lo` for a quick look) -> `plates/<name>.jpg`. Reuse a set before rendering a new one. `dining.jpg` had one black joint in the window painted out by hand.
- Camera: keep faces out of y 270-500 (captions). Big words stay at y 1530-1690, handle tag at 1700.
- Front arms: `over: 1`; a raised hand goes out to the side (|x| about 240-330), never on the shoulder or the face, or the arm looks like a stump. A held object is drawn in `mid()`, so the arm and the hand come over it.
- `browA`: people negative = angry, positive = worried; small characters 1 = worried, -1 = angry.
