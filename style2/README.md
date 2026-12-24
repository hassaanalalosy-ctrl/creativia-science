# Style 2 (approved look, 24 Dec 2026) — NOT used by the daily task yet
Outlined 2D cartoon characters inside a 3D set rendered in Blender. The owner liked the style, then approved the hands after a redraw.
- `approved/` is the reference. Any new frame must match it. `art/` holds the locked drawings (SVG + PNG): reuse them, never redraw a hand or the character from scratch.
- Hands: `hand(x, y, rot, scale, pose)` in `art.py`, poses open / point / grip / thumb. One drawn shape, a thumb and three full fingers, and a cuff at the wrist. Never tubes stacked together, never a ball with only a thumb. A new pose is drawn once, checked enlarged on its own, shown to the owner, then added here.
- Arms grow out of the shoulders (one silhouette with the body), never from the chest. A gripping hand wraps the handle. Liquid inside a tilted container stays level.
- Colours: characters, fire and splashes are composited over the render in 2D, so their colours stay exact. Outline #2B1A20.
- Set: `kitchen.py` renders the empty room once (`python3 kitchen.py`, a few minutes); `kitchen-compose.html` puts the drawings and the caption over it. `street.py` and `nose.py` still have their characters baked in and the driver has not been approved with the new hands.
- Next: a 5-second motion test of the kitchen, only when the owner asks for it.
