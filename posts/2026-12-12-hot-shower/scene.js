// Reel: a hot shower in the cold dries your skin. Remade 11 Dec 2026 (owner: the first version was weak).
// Facts: hot water strips the skin's natural oils, the warmer the drier (Cleveland Clinic; Harvard Health). The outer skin is
// like roof shingles held by a lipid-rich glue that keeps water in (Harvard Health "What to do about dry skin in winter").
// Winter air is dry and indoor heating takes more moisture out (Harvard Health; Cleveland Clinic). A short warm shower or bath
// can add moisture to the skin (AAD). Tips: warm not hot, 5 to 10 minutes (AAD; MedlinePlus), pat dry, leave the skin a little
// damp and put on moisturizer straight away (AAD; Harvard), a gentle fragrance-free cleanser (AAD; Harvard).
// Worlds: a night Iraqi bathroom (tiles, a wall water heater with the Kreti sticker, two taps red and blue, a frosty window)
// → hook: a hand turns the red tap all the way, steam; → cut: close on a forearm, the other hand scratches, flakes;
// → zoom into the skin: a macro wall of flat cells with golden glue, water drops held below; → reveal: hot water rains in,
// the glue melts, gaps open, the water escapes as vapour, the cells curl; → pull: a winter living room, a man with his
// tea glass by the kerosene heater, the room humidity dial falls; → whipR: the forearm under a short warm stream, a lens
// shows the cells drinking water; → morph: the hand turns the red tap down; → zoom: a timer, 5 to 10 minutes;
// → cut: a towel pats the arm, the other hand presses the cream pump; → whipR: the shelf, the scented soap out, the plain one in;
// → reveal: the door opens, the steam clears, end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const TAU = Math.PI * 2;
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620); };
  const kreti = (x, y, s, a = 0.95) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const big = (txt, col, size = 110) => `<div style="direction:rtl;font-weight:900;font-size:${size}px;line-height:1.1;color:${col};text-shadow:0 0 50px ${col}88,0 4px 16px rgba(0,0,0,.7);text-align:center">${txt}</div>`;
  const CROSS = 'M6 6 L18 18 M18 6 L6 18';
  const FLOWER = 'M12 9 a3 3 0 1 0 0.01 0 M12 9 C10 5 14 3 12 9 M15 12 C19 10 21 14 15 12 M12 15 C14 19 10 21 12 15 M9 12 C5 14 3 10 9 12';
  const SKIN = '#D7A076', SKIN_D = '#B07A52', SKIN_L = '#EBBF96', NAIL = '#F4D6C2', LINE = 'rgba(110,60,35,.42)';

  // ---------------------------------------------------------------- hands and arms (owner rule: a palm, four fingers with two joints, a thumb)
  // side view from the thumb side: wrist at the origin, the hand points along +x, the palm faces +y. o.curl bends the fingers
  // towards the palm (0 straight, ~1.2 a grip, ~1.8 a fist), o.thumb is the thumb's angle, o.flip mirrors the hand (palm up).
  function capsule(x0, y0, x1, y1, w, col) { ctx.lineCap = 'round'; ctx.strokeStyle = LINE; ctx.lineWidth = w + 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  function finger(bx, by, k, w, col, curl, nail = true) {
    const segs = [34 * k, 24 * k, 18 * k], cu = [0.45, 0.75, 0.6]; let a = 0, x = bx, y = by;
    for (let i = 0; i < 3; i++) { a += cu[i] * curl; const nx = x + Math.cos(a) * segs[i], ny = y + Math.sin(a) * segs[i]; capsule(x, y, nx, ny, w * (1 - 0.08 * i), col);
      if (i < 2) { ctx.strokeStyle = 'rgba(120,70,40,.45)'; ctx.lineWidth = 2; ctx.beginPath(); const px = nx + Math.sin(a) * w * 0.35, py = ny - Math.cos(a) * w * 0.35; ctx.arc(px, py, w * 0.18, a + 1.2, a + 2.6); ctx.stroke(); } // joint crease on the back
      if (i === 2 && nail) { ctx.save(); ctx.translate(x + Math.cos(a) * segs[i] * 0.55 + Math.sin(a) * w * 0.22, y + Math.sin(a) * segs[i] * 0.55 - Math.cos(a) * w * 0.22); ctx.rotate(a); ctx.fillStyle = NAIL; ctx.beginPath(); ctx.ellipse(0, 0, segs[i] * 0.36, w * 0.22, 0, 0, TAU); ctx.fill(); ctx.restore(); }
      x = nx; y = ny; }
  }
  function hand(x, y, rot, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, o.flip ? -s : s);
    const curl = o.curl === undefined ? 0.3 : o.curl, th = o.thumb === undefined ? 0.35 : o.thumb;
    finger(76, -15, 0.78, 11.5, '#A9724D', curl * 1.05, false); // little finger (furthest)
    finger(80, -11, 0.96, 12.5, '#B37C55', curl, false);        // ring
    finger(82, -6, 1.04, 13.5, '#C38C63', curl, false);          // middle
    // palm and back of the hand
    const pg = ctx.createLinearGradient(0, -26, 0, 26); pg.addColorStop(0, SKIN_L); pg.addColorStop(1, SKIN);
    ctx.fillStyle = pg; ctx.strokeStyle = LINE; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-4, -18); ctx.quadraticCurveTo(36, -27, 80, -17); ctx.quadraticCurveTo(88, -2, 84, 12); ctx.quadraticCurveTo(58, 26, 26, 25); ctx.quadraticCurveTo(4, 24, -4, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,95,60,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, -14); ctx.quadraticCurveTo(46, -10, 70, -12); ctx.stroke(); // tendon line
    ctx.fillStyle = 'rgba(255,230,200,.45)'; ctx.beginPath(); ctx.ellipse(76, -15, 8, 4, 0.2, 0, TAU); ctx.fill(); // knuckle light
    finger(84, 0, 1.0, 14, SKIN, curl);                    // index (nearest)
    // thumb: starts low at the side of the palm, two segments, opposes the fingers
    const ta = th + curl * 0.25; let tx = 20, ty = 12; const tl = [32, 25];
    for (let i = 0; i < 2; i++) { const a = ta + i * (0.35 + curl * 0.3), nx = tx + Math.cos(a) * tl[i], ny = ty + Math.sin(a) * tl[i]; capsule(tx, ty, nx, ny, i ? 14 : 18, SKIN_L);
      if (i === 1) { ctx.save(); ctx.translate(tx + Math.cos(a) * tl[i] * 0.6 + Math.sin(a) * 4, ty + Math.sin(a) * tl[i] * 0.6 - Math.cos(a) * 4); ctx.rotate(a); ctx.fillStyle = NAIL; ctx.beginPath(); ctx.ellipse(0, 0, 7, 4, 0, 0, TAU); ctx.fill(); ctx.restore(); }
      tx = nx; ty = ny; }
    ctx.restore(); }
  // a bare forearm from the elbow (x0,y0) to the wrist (x1,y1); o.wet shines, o.dry shows white flakes, o.red scratch marks
  function forearm(x0, y0, x1, y1, w0, w1, o = {}) { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(a);
    const g = ctx.createLinearGradient(0, -w0 / 2, 0, w0 / 2); g.addColorStop(0, SKIN_L); g.addColorStop(0.55, SKIN); g.addColorStop(1, SKIN_D);
    if (o.shadow !== false) { ctx.save(); ctx.translate(0, 16); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(-40, -w0 / 2); ctx.quadraticCurveTo(L * 0.35, -w0 / 2 - 8, L, -w1 / 2); ctx.lineTo(L, w1 / 2); ctx.quadraticCurveTo(L * 0.45, w0 / 2 + 4, -40, w0 / 2); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = g; ctx.strokeStyle = LINE; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-40, -w0 / 2); ctx.quadraticCurveTo(L * 0.35, -w0 / 2 - 8, L - 8, -w1 / 2 + 2); ctx.lineTo(L - 8, w1 / 2 - 2); ctx.quadraticCurveTo(L * 0.45, w0 / 2 + 4, -40, w0 / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (o.wet) { ctx.strokeStyle = `rgba(255,255,255,${0.45 * o.wet})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(L * 0.1, -w0 * 0.3); ctx.quadraticCurveTo(L * 0.5, -w0 * 0.38, L * 0.85, -w1 * 0.3); ctx.stroke(); const r = rng(9); ctx.fillStyle = `rgba(220,240,255,${0.7 * o.wet})`; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(r() * L, (r() - 0.6) * w1 * 0.7, 3 + r() * 4, 0, TAU); ctx.fill(); } }
    if (o.dry) { const r = rng(4); for (let i = 0; i < 40; i++) { const x = 20 + r() * (L - 40), y = (r() - 0.7) * w1 * 0.6; ctx.fillStyle = `rgba(250,245,240,${(0.5 + r() * 0.4) * o.dry})`; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8 + r() * 10, y - 3); ctx.lineTo(x + 4, y + 5); ctx.closePath(); ctx.fill(); }
      ctx.strokeStyle = `rgba(200,170,150,${0.5 * o.dry})`; ctx.lineWidth = 1.5; for (let i = 0; i < 26; i++) { const x = 30 + r() * (L - 60), y = (r() - 0.6) * w1 * 0.7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14, y + (r() - 0.5) * 10); ctx.lineTo(x + 26, y + (r() - 0.5) * 6); ctx.stroke(); } }
    if (o.red) { ctx.strokeStyle = `rgba(230,90,90,${0.55 * o.red})`; ctx.lineWidth = 5; for (let k = 0; k < 4; k++) { const x = L * (0.74 + k * 0.045); ctx.beginPath(); ctx.moveTo(x - 30, -w0 * 0.32); ctx.lineTo(x + 30, -w0 * 0.12); ctx.stroke(); } }
    if (o.cream) { ctx.fillStyle = `rgba(255,252,245,${0.95 * o.cream})`; ctx.beginPath(); ctx.ellipse(L * 0.55, -w0 * 0.28, 26 * o.cream, 12 * o.cream, -0.1, 0, TAU); ctx.fill(); ctx.strokeStyle = `rgba(255,255,255,${0.5 * o.cream})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(L * 0.2, -w0 * 0.25); ctx.lineTo(L * 0.8, -w1 * 0.25); ctx.stroke(); }
    ctx.restore(); }

  // ---------------------------------------------------------------- the bathroom (night, winter): tiles, a frosty window, the water heater, two taps, shelf
  const TX = -360, TY = -600;
  const TILES = layer(1800, 3000, g => {
    const bg = g.createLinearGradient(0, 0, 0, 3000); bg.addColorStop(0, '#5E8C8A'); bg.addColorStop(1, '#3E6463'); g.fillStyle = bg; g.fillRect(0, 0, 1800, 3000);
    const r = rng(17); for (let y = 0; y < 3000; y += 90) for (let x = 0; x < 1800; x += 90) { g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.05})`; g.fillRect(x + 3, y + 3, 84, 84); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 6, y + 6, 40, 4); }
    g.fillStyle = 'rgba(20,40,40,.55)'; for (let y = 0; y < 3000; y += 90) g.fillRect(0, y, 1800, 3); for (let x = 0; x < 1800; x += 90) g.fillRect(x, 0, 3, 3000);
    // a border row of darker tiles
    g.fillStyle = '#2E4E58'; g.fillRect(0, 1350, 1800, 60); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(0, 1352, 1800, 4); });
  function bathroom(c, k0, lt, o = {}) {
    ctx.fillStyle = '#16202A'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(TILES, TX, TY);
      // ceiling light pool
      add(() => glow(540, 120, 900, 'rgba(255,220,170,A)', 0.22));
      // the frosty window (high, left): night blue, rain streaks, frost in the corners
      ctx.fillStyle = '#E8E4DA'; rr(ctx, 60, 300, 250, 300, 10); ctx.fill();
      const wg = ctx.createLinearGradient(0, 320, 0, 580); wg.addColorStop(0, '#0C1A33'); wg.addColorStop(1, '#1E3A5E'); ctx.fillStyle = wg; ctx.fillRect(78, 318, 214, 264);
      ctx.strokeStyle = 'rgba(200,225,255,.35)'; ctx.lineWidth = 2; const rq = rng(3); for (let i = 0; i < 16; i++) { const x = 84 + rq() * 200, y0 = 320 + ((lt * 260 + rq() * 300) % 280); ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x - 4, y0 + 22); ctx.stroke(); }
      ctx.fillStyle = 'rgba(235,245,255,.55)'; for (const [fx, fy, sx, sy] of [[78, 582, 1, -1], [292, 582, -1, -1], [78, 318, 1, 1]]) { ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx + sx * 30, fy + sy * 10, fx + sx * 60, fy); ctx.quadraticCurveTo(fx + sx * 10, fy + sy * 20, fx, fy + sy * 60); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = '#E8E4DA'; ctx.fillRect(182, 318, 6, 264); ctx.fillRect(78, 446, 214, 6);
      // the wall water heater (upper right) with its red light and the Kreti sticker
      ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(ctx, 770, 330, 250, 420, 60); ctx.fill();
      const hg = ctx.createLinearGradient(760, 0, 1010, 0); hg.addColorStop(0, '#F4F2EE'); hg.addColorStop(0.7, '#DEDAD2'); hg.addColorStop(1, '#B8B2A8'); ctx.fillStyle = hg; rr(ctx, 760, 310, 250, 420, 60); ctx.fill();
      ctx.fillStyle = '#C9C3B8'; ctx.fillRect(760, 380, 250, 6); ctx.fillRect(760, 660, 250, 6);
      ctx.fillStyle = '#FF4A4A'; ctx.beginPath(); ctx.arc(820, 700, 9, 0, TAU); ctx.fill(); add(() => glow(820, 700, 40, 'rgba(255,80,80,A)', 0.8));
      kreti(890, 530, 96, 0.95);
      ctx.strokeStyle = '#8A8A8A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(830, 730); ctx.lineTo(830, 1020); ctx.lineTo(600, 1020); ctx.stroke(); // hot pipe to the taps
      // shower head and hose
      ctx.strokeStyle = '#9AA0A6'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(540, 1110); ctx.quadraticCurveTo(470, 900, 520, 640); ctx.stroke();
      ctx.fillStyle = '#B8BEC4'; ctx.beginPath(); ctx.ellipse(540, 620, 90, 28, -0.15, 0, TAU); ctx.fill(); ctx.fillStyle = '#7A8288'; ctx.beginPath(); ctx.ellipse(545, 632, 78, 16, -0.15, 0, TAU); ctx.fill();
      // the shelf (left) with bottles and a soap
      ctx.fillStyle = '#C9B79A'; ctx.fillRect(40, 1010, 260, 16); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(40, 1026, 260, 8);
      ctx.fillStyle = '#E86A9A'; rr(ctx, 70, 890, 56, 120, 14); ctx.fill(); ctx.fillStyle = '#F7F4EE'; rr(ctx, 150, 920, 60, 90, 12); ctx.fill(); ctx.fillStyle = '#6AA8D8'; rr(ctx, 230, 940, 44, 70, 10); ctx.fill();
      // the two taps (hot red, cold blue) and the spout
      taps(o.hotA || 0, o.coldA || 0);
      // the floor and the drain
      const fg = ctx.createLinearGradient(0, 1720, 0, 2400); fg.addColorStop(0, '#7E8C8E'); fg.addColorStop(1, '#4A5658'); ctx.fillStyle = fg; ctx.fillRect(TX, 1720, 1800, 900);
      ctx.fillStyle = 'rgba(88,174,255,.25)'; ctx.beginPath(); ctx.ellipse(540, 1820, 300, 40, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#30383A'; ctx.beginPath(); ctx.ellipse(540, 1820, 30, 9, 0, 0, TAU); ctx.fill();
      // the water from the shower head
      const flow = o.flow || 0; if (flow > 0) { const hot = o.hot === undefined ? 1 : o.hot, col = hot > 0.5 ? '255,190,140' : '170,215,255'; const r = rng(23);
        for (let i = 0; i < 60 * flow; i++) { const x0 = 470 + r() * 150, sp = 900 + r() * 500, y = 650 + ((lt * sp + r() * 1100) % 1100); ctx.strokeStyle = `rgba(${col},${0.25 + r() * 0.35})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + (y - 650) * 0.05, y); ctx.lineTo(x0 + (y - 650) * 0.05, y + 30); ctx.stroke(); } }
    });
    steam(c, k0, lt, o.steam || 0);
  }
  function taps(hotA, coldA) {
    ctx.fillStyle = '#AEB4BA'; rr(ctx, 380, 1090, 320, 40, 18); ctx.fill(); // the bar
    ctx.fillStyle = 'rgba(0,0,0,.2)'; rr(ctx, 380, 1104, 320, 40, 18); ctx.fill(); ctx.beginPath(); ctx.arc(434, 1126, 46, 0, TAU); ctx.arc(674, 1126, 46, 0, TAU); ctx.fill();
    for (const [x, col, a] of [[420, '#E04848', hotA], [660, '#3A7AD8', coldA]]) { ctx.save(); ctx.translate(x, 1110); ctx.fillStyle = '#C8CED4'; ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.fill(); ctx.rotate(a);
      ctx.fillStyle = '#E6EAEE'; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); rr(ctx, -12, -64, 24, 50, 10); ctx.fill(); }
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 20, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(-6, -6, 6, 0, TAU); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#B8BEC4'; rr(ctx, 520, 1120, 40, 90, 16); ctx.fill(); // spout
  }
  function steam(c, k0, lt, a) { if (a <= 0.01) return; const p = camD(c, k0, 1.1), r = rng(31);
    withCam(p, () => { for (let i = 0; i < 26; i++) { const x = 200 + r() * 700 + Math.sin(lt * 0.6 + i) * 40, y = 1500 - ((lt * (40 + r() * 40) + r() * 1200) % 1300), s = 90 + r() * 160; glow(x, y, s, 'rgba(240,242,245,A)', 0.22 * a); } });
    ctx.fillStyle = `rgba(220,226,232,${0.12 * a})`; ctx.fillRect(0, 0, W, H); }

  // ---------------------------------------------------------------- the skin macro: a wall of flat cells, golden glue between them, water drops held below
  // st: glue (0..1), heat (hot water rain), gap (0..1 cells pull apart), curl (0..1 edges lift), loss (0..1 drops escape), plump (0..1)
  const CELLS = (() => { const r = rng(52), out = []; for (let row = 0; row < 5; row++) for (let i = -3; i < 8; i++) out.push({ row, x: i * 236 + (row % 2) * 118 + r() * 20, w: 218 + r() * 22, h: 54, s: r() }); return out; })();
  const DROPS = (() => { const r = rng(61), out = []; for (let i = 0; i < 34; i++) out.push({ x: -300 + r() * 1700, y: 1280 + r() * 440, s: 16 + r() * 16, p: r() * TAU }); return out; })();
  function macro(c, lt, st = {}) {
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0A1424'); bg.addColorStop(0.4, '#1A2440'); bg.addColorStop(0.62, '#3A1A28'); bg.addColorStop(1, '#6A2A3C'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      const gl = st.glue === undefined ? 1 : st.glue, gap = st.gap || 0, curl = st.curl || 0, loss = st.loss || 0, plump = st.plump || 0;
      // the living layer below: soft round pink cells
      const r = rng(70); for (let i = 0; i < 70; i++) { const x = -400 + r() * 1900, y = 1270 + r() * 700, s = 60 + r() * 70; ctx.fillStyle = `rgba(${200 + r() * 40},${90 + r() * 40},${110 + r() * 30},.35)`; ctx.beginPath(); ctx.ellipse(x, y, s, s * 0.8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(120,40,70,.35)'; ctx.beginPath(); ctx.arc(x, y, s * 0.2, 0, TAU); ctx.fill(); }
      // water drops held in the skin (they float up through the gaps and fade when lost)
      for (const d of DROPS) { const lost = clamp(loss * 1.6 - (d.x + 300) / 1700 * 0.6), y = d.y - lost * (d.y - 600) + Math.sin(lt * 2 + d.p) * 6, a = 1 - clamp((lost - 0.6) / 0.4); if (a <= 0) continue;
        const s = d.s * (1 + 0.35 * plump); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(88,174,255,.9)'; ctx.beginPath(); ctx.moveTo(d.x, y - s * 1.3); ctx.quadraticCurveTo(d.x + s, y, d.x, y + s); ctx.quadraticCurveTo(d.x - s, y, d.x, y - s * 1.3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(d.x - s * 0.3, y - s * 0.1, s * 0.22, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
        if (lost > 0.55 && lost < 1) add(() => glow(d.x, y, 40, 'rgba(200,220,255,A)', 0.3 * Math.sin(Math.PI * (lost - 0.55) / 0.45))); }
      // the skin surface above the wall: a soft sheen, hairs rising through the wall
      ctx.fillStyle = 'rgba(246,220,196,.10)'; ctx.fillRect(-600, 860, 2300, 40); ctx.fillStyle = 'rgba(255,240,225,.25)'; ctx.fillRect(-600, 858, 2300, 4);
      for (const [hx, lean] of [[-120, 0.25], [700, -0.18], [1250, 0.1]]) { ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx, 1500); ctx.quadraticCurveTo(hx + lean * 200, 900, hx + lean * 420, 720 + Math.sin(lt + hx) * 10); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx - 4, 1400); ctx.quadraticCurveTo(hx - 4 + lean * 200, 900, hx - 4 + lean * 420, 730); ctx.stroke(); ctx.fillStyle = 'rgba(120,60,50,.5)'; ctx.beginPath(); ctx.ellipse(hx, 1450, 40, 70, 0, 0, TAU); ctx.fill(); }
      // the wall: rows of flat cells with golden glue between them
      for (const cl of CELLS) { const y = 900 + cl.row * 72, sp = 1 + gap * 0.18, x = 540 + (cl.x - 540) * sp, lift = curl * (8 + cl.s * 14);
        if (gl > 0.02) { add(() => glow(x + cl.w / 2, y + cl.h + 4, 70, 'rgba(255,209,102,A)', 0.22 * gl)); ctx.fillStyle = `rgba(255,209,102,${0.85 * gl})`; rr(ctx, x - 6, y - 6, cl.w + 12, cl.h + 12, 16); ctx.fill(); }
        ctx.save(); ctx.translate(x + cl.w / 2, y + cl.h / 2); ctx.rotate((cl.s - 0.5) * 0.12 * curl);
        const cg = ctx.createLinearGradient(0, -cl.h / 2, 0, cl.h / 2); cg.addColorStop(0, plump > 0 ? '#FFE9D8' : '#F6DCC4'); cg.addColorStop(1, curl > 0.3 ? '#CDA88C' : '#E2B896'); ctx.fillStyle = cg;
        ctx.beginPath(); ctx.moveTo(-cl.w / 2, cl.h / 2 - lift * 0.2); ctx.quadraticCurveTo(-cl.w / 2 - 4, -cl.h / 2 - lift, -cl.w / 2 + 20, -cl.h / 2 - lift * 0.6); ctx.lineTo(cl.w / 2 - 20, -cl.h / 2 - lift * 0.6); ctx.quadraticCurveTo(cl.w / 2 + 4, -cl.h / 2 - lift, cl.w / 2, cl.h / 2 - lift * 0.2); ctx.quadraticCurveTo(0, cl.h / 2 + 6 * (1 + plump), -cl.w / 2, cl.h / 2 - lift * 0.2); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(150,100,70,.5)'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-cl.w / 2 + 24, -cl.h / 2 + 6 - lift * 0.6, cl.w * 0.5, 5);
        ctx.restore(); }
      // melted glue running down
      if (st.melt > 0) { const rm = rng(14); for (let i = 0; i < 18; i++) { const x = -200 + rm() * 1500, y0 = 960 + rm() * 300, l = 150 * st.melt * (0.6 + rm() * 0.5); ctx.strokeStyle = `rgba(255,190,90,${0.75 * (1 - st.melt * 0.4)})`; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + l); ctx.stroke(); } }
      // the hot water rain on top
      if (st.heat > 0) { const rh = rng(44); const yTop = c.y + (600 - 960) / c.z; for (let i = 0; i < 70; i++) { const x = -300 + rh() * 1700, sp = 900 + rh() * 600, y = ((lt * sp + rh() * 1000) % 1000) - 100; if (y > 900 || y < yTop) continue; ctx.strokeStyle = `rgba(255,150,80,${(0.3 + rh() * 0.4) * st.heat})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 60); ctx.stroke(); }
        add(() => glow(540, 940, 900, 'rgba(255,120,60,A)', 0.22 * st.heat)); }
      // the escaping water: wisps stretching up above the wall
      if (loss > 0.15) for (const d of DROPS) { if (d.p > TAU * 0.5) continue; const u = clamp(loss * 1.4 - (d.x + 300) / 1700 * 0.4); if (u <= 0) continue; const y = 860 - u * 190, x = d.x + Math.sin(lt * 2 + d.p) * 20;
        ctx.strokeStyle = `rgba(200,225,255,${0.55 * Math.sin(Math.PI * clamp(u))})`; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + 90); ctx.quadraticCurveTo(x + 24, y + 40, x, y); ctx.quadraticCurveTo(x - 20, y - 40, x + 6, y - 80); ctx.stroke(); }
      // vapour above when the water escapes
      if (loss > 0.2) { const rv = rng(80); for (let i = 0; i < 24; i++) { const x = -200 + rv() * 1500, y = 880 - ((lt * (60 + rv() * 60) + rv() * 500) % 500); glow(x, y, 70, 'rgba(220,230,255,A)', 0.18 * (loss - 0.2)); } }
    });
  }

  function fgDrops(lt, a) { const r = rng(90); ctx.save(); ctx.filter = 'blur(8px)'; for (let i = 0; i < 5; i++) { const x = r() * W, y = 700 + r() * 1000 + Math.sin(lt + i) * 30, s = 30 + r() * 40; ctx.fillStyle = `rgba(88,174,255,${0.25 * a})`; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill(); } ctx.restore(); }
  // ---------------------------------------------------------------- the living room: a man sits by the kerosene heater with his tea glass; the humidity dial falls
  function room(c, k0, lt, t, o = {}) {
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#2A1E1A'); bg.addColorStop(1, '#3E2A20'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // wall with a painted lower half, a window with the cold blue night, a carpet
      ctx.fillStyle = '#6E5848'; ctx.fillRect(-500, 0, 2100, 1300); ctx.fillStyle = '#5A4438'; ctx.fillRect(-500, 1100, 2100, 220); ctx.fillStyle = '#4A362C'; ctx.fillRect(-500, 1100, 2100, 8);
      ctx.fillStyle = '#D8D0C4'; rr(ctx, -120, 380, 330, 420, 10); ctx.fill(); const wg = ctx.createLinearGradient(0, 400, 0, 780); wg.addColorStop(0, '#0A1630'); wg.addColorStop(1, '#1C3A60'); ctx.fillStyle = wg; ctx.fillRect(-100, 400, 290, 380); ctx.fillStyle = '#D8D0C4'; ctx.fillRect(40, 400, 8, 380);
      ctx.fillStyle = 'rgba(235,245,255,.5)'; ctx.beginPath(); ctx.moveTo(-100, 780); ctx.quadraticCurveTo(-40, 740, 40, 780); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(48, 780); ctx.quadraticCurveTo(120, 750, 190, 780); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8A3A3A'; ctx.fillRect(-150, 360, 60, 460); ctx.fillRect(220, 360, 60, 460); // curtains
      ctx.fillStyle = '#C8A060'; rr(ctx, 330, 560, 200, 150, 6); ctx.fill(); ctx.fillStyle = '#3A5A6A'; ctx.fillRect(344, 574, 172, 122); ctx.fillStyle = '#E8D8A0'; ctx.beginPath(); ctx.arc(470, 610, 18, 0, TAU); ctx.fill(); ctx.fillStyle = '#2A4A3A'; ctx.beginPath(); ctx.moveTo(344, 696); ctx.lineTo(400, 630); ctx.lineTo(450, 680); ctx.lineTo(516, 620); ctx.lineTo(516, 696); ctx.closePath(); ctx.fill(); // a framed picture
      // the humidity dial on the wall (no numbers: a needle and a dry zone)
      const hx = 720, hy = 760, need = lerp(-0.2, -1.15, o.dry || 0);
      ctx.fillStyle = '#2A2420'; ctx.beginPath(); ctx.arc(hx, hy, 118, 0, TAU); ctx.fill(); ctx.fillStyle = '#F2EEE6'; ctx.beginPath(); ctx.arc(hx, hy, 104, 0, TAU); ctx.fill();
      ctx.lineWidth = 16; ctx.strokeStyle = C.bad; ctx.beginPath(); ctx.arc(hx, hy, 80, Math.PI * 1.08, Math.PI * 1.35); ctx.stroke(); ctx.strokeStyle = C.good; ctx.beginPath(); ctx.arc(hx, hy, 80, Math.PI * 1.4, Math.PI * 1.75); ctx.stroke(); ctx.strokeStyle = C.water; ctx.beginPath(); ctx.arc(hx, hy, 80, Math.PI * 1.8, Math.PI * 1.95); ctx.stroke();
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(need); ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -88); ctx.stroke(); ctx.restore(); ctx.fillStyle = '#1A1A1A'; ctx.beginPath(); ctx.arc(hx, hy, 12, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3A9AE0'; ctx.beginPath(); ctx.moveTo(hx, hy + 30); ctx.quadraticCurveTo(hx + 16, hy + 54, hx, hy + 64); ctx.quadraticCurveTo(hx - 16, hy + 54, hx, hy + 30); ctx.fill();
      // the carpet (zooliya) and the floor cushion
      ctx.fillStyle = '#7A2A2E'; ctx.fillRect(-500, 1320, 2100, 800); ctx.strokeStyle = 'rgba(230,180,90,.35)'; ctx.lineWidth = 10; ctx.strokeRect(-420, 1370, 1940, 700); const rp = rng(5); ctx.fillStyle = 'rgba(230,180,90,.25)'; for (let i = 0; i < 40; i++) { const x = -380 + rp() * 1860, y = 1400 + rp() * 640; ctx.beginPath(); ctx.moveTo(x, y - 20); ctx.lineTo(x + 16, y); ctx.lineTo(x, y + 20); ctx.lineTo(x - 16, y); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = '#4A5A7A'; rr(ctx, 40, 1480, 420, 90, 30); ctx.fill(); ctx.fillStyle = '#3A4A66'; rr(ctx, 40, 1540, 420, 30, 14); ctx.fill();
      ctx.fillStyle = '#4A5A7A'; rr(ctx, 0, 1180, 120, 320, 40); ctx.fill(); // back cushion against the wall
      heater(860, 1640, lt, o.flame === undefined ? 1 : o.flame);
      sitter(250, 1500, 1.0, lt);
      // dry warm air waves from the heater
      ctx.strokeStyle = `rgba(255,170,90,${0.35 * (o.waves || 0)})`; ctx.lineWidth = 5; for (let k = 0; k < 4; k++) { const y = 1180 + k * 60; ctx.beginPath(); for (let x = 760; x > 430; x -= 20) ctx.lineTo(x, y + Math.sin(x * 0.03 + lt * 4 + k) * 12); ctx.stroke(); }
    });
    add(() => glow(W * 0.8, H * 0.82, 700, 'rgba(255,140,60,A)', 0.35));
  }
  function heater(x, y, lt, f) { // a round kerosene heater: a dark body, a glowing mesh window, a top grill, the Kreti sticker
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 6, 160, 24, 0, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(x - 150, 0, x + 150, 0); g.addColorStop(0, '#3A3E44'); g.addColorStop(0.5, '#6A7078'); g.addColorStop(1, '#2A2E34'); ctx.fillStyle = g; rr(ctx, x - 150, y - 420, 300, 420, 40); ctx.fill();
    ctx.fillStyle = '#1A1A1E'; rr(ctx, x - 110, y - 340, 220, 200, 20); ctx.fill();
    const fl = 0.85 + 0.15 * Math.sin(lt * 9) * Math.sin(lt * 5.3); ctx.fillStyle = `rgba(255,${120 + 60 * fl},40,${0.9 * f})`; rr(ctx, x - 96, y - 326, 192, 172, 14); ctx.fill();
    ctx.strokeStyle = 'rgba(40,20,10,.6)'; ctx.lineWidth = 2; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.moveTo(x - 96 + k * 24, y - 326); ctx.lineTo(x - 96 + k * 24, y - 154); ctx.stroke(); }
    add(() => glow(x, y - 240, 360, 'rgba(255,150,60,A)', 0.55 * f * fl));
    ctx.fillStyle = '#2A2E34'; ctx.beginPath(); ctx.ellipse(x, y - 420, 150, 30, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#555'; ctx.lineWidth = 3; for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(x + k * 30, y - 444); ctx.lineTo(x + k * 30, y - 396); ctx.stroke(); }
    kreti(x, y - 80, 70, 0.95); }
  // a seated man in side view facing right: wool jumper, trousers, socks, holding a tea glass (istikan) at his chest
  function sitter(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // legs: thighs forward on the cushion, shins down, feet on the carpet
    ctx.strokeStyle = '#2E3440'; ctx.lineCap = 'round'; ctx.lineWidth = 58; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(190, -40); ctx.stroke(); ctx.lineWidth = 48; ctx.beginPath(); ctx.moveTo(190, -40); ctx.lineTo(230, 120); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, -10); ctx.quadraticCurveTo(110, -4, 180, -18); ctx.stroke();
    ctx.fillStyle = '#D8D2C8'; rr(ctx, 206, 110, 80, 34, 14); ctx.fill(); // sock
    // torso: a brown wool jumper with a ribbed hem and folds
    const tg = ctx.createLinearGradient(-60, 0, 80, 0); tg.addColorStop(0, '#6A4A34'); tg.addColorStop(1, '#8A6448'); ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(-50, -330); ctx.quadraticCurveTo(10, -350, 60, -320); ctx.quadraticCurveTo(80, -200, 70, -40); ctx.lineTo(-56, -40); ctx.quadraticCurveTo(-70, -200, -50, -330); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5A3E2C'; ctx.fillRect(-56, -64, 126, 26); ctx.strokeStyle = 'rgba(40,25,15,.35)'; ctx.lineWidth = 3; for (let k = 0; k < 12; k++) { ctx.beginPath(); ctx.moveTo(-50 + k * 10, -62); ctx.lineTo(-50 + k * 10, -40); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, -300); ctx.quadraticCurveTo(14, -200, 4, -90); ctx.moveTo(40, -300); ctx.quadraticCurveTo(52, -210, 44, -110); ctx.stroke();
    // arm: upper arm down from the shoulder, elbow at the side, forearm forward and up to the glass
    ctx.strokeStyle = '#7A563E'; ctx.lineWidth = 44; ctx.beginPath(); ctx.moveTo(10, -300); ctx.lineTo(20, -180); ctx.stroke(); ctx.lineWidth = 38; ctx.beginPath(); ctx.moveTo(20, -180); ctx.lineTo(108, -214); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,25,15,.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(4, -200); ctx.quadraticCurveTo(20, -186, 36, -196); ctx.stroke(); ctx.fillStyle = '#5A3E2C'; ctx.save(); ctx.translate(108, -214); ctx.rotate(-0.36); ctx.fillRect(-10, -22, 18, 44); ctx.restore(); // cuff
    // the tea glass (istikan): waisted clear glass, dark red tea, a little steam
    const gx = 166, gy = -258; ctx.fillStyle = 'rgba(150,40,20,.9)'; ctx.beginPath(); ctx.moveTo(gx - 20, gy - 30); ctx.lineTo(gx + 20, gy - 30); ctx.quadraticCurveTo(gx + 10, gy, gx + 18, gy + 34); ctx.lineTo(gx - 18, gy + 34); ctx.quadraticCurveTo(gx - 10, gy, gx - 20, gy - 30); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx - 22, gy - 40); ctx.lineTo(gx + 22, gy - 40); ctx.quadraticCurveTo(gx + 10, gy, gx + 20, gy + 36); ctx.lineTo(gx - 20, gy + 36); ctx.quadraticCurveTo(gx - 10, gy, gx - 22, gy - 40); ctx.stroke(); ctx.fillStyle = '#D8C8A0'; ctx.fillRect(gx - 28, gy + 36, 56, 6);
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = `rgba(255,255,255,${0.25 * (0.5 + 0.5 * Math.sin(lt * 2 + k))})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(gx - 10 + k * 10, gy - 46); ctx.quadraticCurveTo(gx - 20 + k * 10 + Math.sin(lt * 2 + k) * 8, gy - 80, gx - 6 + k * 10, gy - 110); ctx.stroke(); }
    // the hand round the glass: fingers wrap the near side, the thumb on top
    hand(108, -214, -0.15, 0.62, { curl: 1.45, thumb: -0.5 });
    // neck and head in profile facing right: short hair, ear, nose, moustache
    ctx.fillStyle = SKIN_D; ctx.fillRect(-4, -372, 34, 44);
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(-30, -420); ctx.quadraticCurveTo(-30, -470, 14, -476); ctx.quadraticCurveTo(54, -474, 58, -440); ctx.lineTo(68, -418); ctx.quadraticCurveTo(70, -410, 60, -408); ctx.lineTo(60, -392); ctx.quadraticCurveTo(54, -366, 26, -364); ctx.quadraticCurveTo(-18, -366, -30, -400); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1E1612'; ctx.beginPath(); ctx.moveTo(-34, -410); ctx.quadraticCurveTo(-40, -486, 18, -486); ctx.quadraticCurveTo(60, -486, 58, -448); ctx.quadraticCurveTo(30, -462, 0, -452); ctx.quadraticCurveTo(-14, -430, -16, -404); ctx.closePath(); ctx.fill(); // hair
    ctx.fillStyle = SKIN_D; ctx.beginPath(); ctx.ellipse(-6, -416, 10, 16, 0, 0, TAU); ctx.fill(); // ear
    ctx.fillStyle = '#1A120C'; ctx.beginPath(); ctx.ellipse(42, -436, 4, 5, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#2A1C14'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(32, -450); ctx.lineTo(52, -452); ctx.stroke();
    ctx.fillStyle = '#2A1C14'; ctx.beginPath(); ctx.moveTo(42, -404); ctx.quadraticCurveTo(56, -410, 64, -402); ctx.quadraticCurveTo(54, -396, 42, -398); ctx.closePath(); ctx.fill(); // moustache
    ctx.restore(); }

  // ---------------------------------------------------------------- 1. hook: a hand turns the red tap all the way; hot water, steam; on "جلدك" a push to the dry skin
  function hook(lt, t) {
    const tj = at('L0:جلدك') - at('L0'), qa = E.inout(clamp((lt - 0.1) / 1.0));
    const k0 = { x: 430, y: 1130, z: 2.3 }, c = camera([k0, { t: 1.2, x: 470, y: 1050, z: 1.6 }, { t: Math.max(1.8, tj - 0.1), x: 520, y: 920, z: 1.05 }, { t: tj + 0.4, x: 330, y: 1170, z: 2.1, ease: E.out }, { t: tj + 2.5, x: 320, y: 1180, z: 2.2 }], lt);
    bathroom(c, k0, lt, { hotA: qa * 2.4, flow: clamp(lt / 0.8), hot: 1, steam: clamp((lt - 0.4) / 2) });
    const qd = E.out(clamp((t - at('L0:جلدك')) / 0.5));
    withCam(c, () => { forearm(-160, 1300, 312, 1168, 74, 54, { wet: 0.8, dry: qd, red: 0 }); hand(312, 1168, -0.5 + qa * 0.12, 1.15, { curl: 1.25, thumb: -0.5 }); });
    film(lt, true); scrim(0.75);
    return label(240, 1560, 'مي حار', C.heat, (t - at('L0:الحار') + 0.1) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 2. close on the forearm: the other hand scratches, white flakes fall, red marks
  function scratch(lt, t) {
    const tk = at('L1:يحك') - at('L1'), tq = at('L1:ويتقشر') - at('L1');
    const k0 = { x: 540, y: 1150, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, tk), x: 580, y: 1120, z: 1.25 }, { t: Math.max(tk + 0.5, tq + 0.2), x: 520, y: 1160, z: 1.6, ease: E.out }, { t: tq + 2.5, x: 510, y: 1170, z: 1.68 }], lt);
    bathroom(c, k0, lt, { steam: 0.8, flow: 0 }); dim(0.35);
    const sc = clamp((t - at('L1:يحك') + 0.2) / 0.3), sx = Math.sin(lt * 11) * 40 * sc, qf = clamp((t - at('L1:ويتقشر')) / 0.6);
    withCam(c, () => {
      ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(200,205,210,.25)'; rr(ctx, 120, 400, 840, 560, 30); ctx.fill(); ctx.restore(); // the fogged mirror behind
      forearm(-180, 1240, 640, 1130, 110, 84, { dry: 0.35 + 0.65 * qf, red: sc });
      hand(640, 1130, 0.12, 1.25, { curl: 0.35, thumb: 0.5 }); // the scratched arm's own hand, relaxed
      // the scratching hand comes from lower right, fingers curled, tips on the forearm
      ctx.save(); ctx.translate(sx, 0); forearm(1320, 640, 690, 960, 120, 90, {}); hand(690, 960, Math.PI - 0.62, 1.35, { curl: 1.0, thumb: 0.7, flip: true }); ctx.restore();
      // flakes falling
      const r = rng(66); for (let i = 0; i < 40 * qf; i++) { const x = 360 + r() * 420, y = 1170 + ((lt * (70 + r() * 70) + r() * 240) % 250), a = r() * TAU + lt; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = 'rgba(250,245,238,.9)'; ctx.fillRect(-6, -3, 12, 6); ctx.restore(); }
    });
    film(lt, true); scrim(0.75);
    return label(780, 1560, 'تقشر', C.bad, (t - at('L1:ويتقشر')) / 0.4, 'c') + label(300, 1560, 'حكة', C.bad, (t - at('L1:يحك')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 3–6. inside the skin
  function wall(lt, t) {
    const tj = at('L2:جدار') - at('L2');
    const k0 = { x: 540, y: 1300, z: 1.8 }, c = camera([k0, { t: Math.max(0.6, tj), x: 520, y: 1060, z: 1.2 }, { t: tj + 1.2, x: 600, y: 1040, z: 1.0, ease: E.out }, { t: tj + 3.5, x: 640, y: 1040, z: 0.98 }], lt);
    macro(c, lt, { glue: 0 });
    fgDrops(lt, 0.6); film(lt, false); scrim(0.7);
    return label(540, 1660, 'خلايا الجلد من برة', C.light, (t - at('L2:خلاياه')) / 0.4, 'c');
  }
  function glue(lt, t) {
    const td = at('L3:دهون') - at('L3'), tm = at('L3:المي') - at('L3'), qg = E.out(clamp((t - at('L3:دهون') + 0.1) / 0.7));
    const k0 = { x: 640, y: 1040, z: 0.98 }, c = camera([k0, { t: Math.max(0.6, td), x: 560, y: 1010, z: 1.35 }, { t: Math.max(td + 0.6, tm), x: 520, y: 1260, z: 1.25 }, { t: tm + 2.5, x: 500, y: 1280, z: 1.3 }], lt);
    macro(c, lt, { glue: qg });
    film(lt, false); scrim(0.7);
    return label(300, 640, 'دهون طبيعية', C.gold, (t - at('L3:دهون')) / 0.4, 'c') + label(760, 1620, 'مي محبوس', C.water, (t - at('L3:المي')) / 0.4, 'c');
  }
  function melt(lt, t) {
    const ty = at('L4:يشيل') - at('L4'), qm = E.inout(clamp((t - at('L4:يشيل') + 0.2) / 2.4));
    const k0 = { x: 520, y: 900, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, ty), x: 540, y: 980, z: 1.1 }, { t: ty + 1.2, x: 560, y: 1050, z: 1.4 }, { t: ty + 3, x: 570, y: 1180, z: 1.35 }], lt);
    macro(c, lt, { glue: 1 - qm, heat: clamp(lt / 0.4), melt: qm, gap: qm * 0.5 });
    film(lt, true); scrim(0.7);
    return label(540, 640, 'مي حار', C.heat, (t - at('L4') - 0.2) / 0.4, 'c');
  }
  function escape(lt, t) {
    const tv = at('L5:ويتبخر') - at('L5'), tj = at('L5:يجف') - at('L5'), ql = 0.8 * E.inout(clamp((t - at('L5') + 0.2) / Math.max(1.5, tv + 1.6))), qc = E.out(clamp((t - at('L5:يجف') + 0.1) / 0.8));
    const k0 = { x: 570, y: 1040, z: 1.45 }, c = camera([k0, { t: Math.max(0.6, tv - 0.2), x: 540, y: 980, z: 1.1 }, { t: Math.max(tv + 0.6, tj), x: 560, y: 1000, z: 0.95 }, { t: tj + 2.4, x: 600, y: 1010, z: 1.0 }], lt);
    macro(c, lt, { glue: 0.05, gap: 0.5, loss: ql, curl: qc, heat: 0.3 * (1 - ql) });
    film(lt, false); scrim(0.7);
    return rise((t - at('L5:يجف')) / 0.4, card(C.bad, ICON.warn, 'جلد جاف'), center(1560));
  }
  // ---------------------------------------------------------------- 7. winter living room: the heater, the man with his tea, the humidity dial falls
  function winter(lt, t) {
    const T0 = at('L6'), tt = at('L6:والتدفئة') - T0, tr = at('L6:رطوبة') - T0;
    const k0 = { x: 840, y: 1380, z: 1.9 }, c = camera([k0, { t: Math.max(0.7, tt - 0.2), x: 540, y: 1180, z: 0.92 }, { t: Math.max(tt + 0.6, tr - 0.1), x: 560, y: 1150, z: 0.98 }, { t: tr + 0.6, x: 600, y: 900, z: 1.25, ease: E.out }, { t: tr + 2.6, x: 610, y: 895, z: 1.28 }], lt);
    room(c, k0, lt, t, { dry: E.inout(clamp((t - at('L6:رطوبة') + 0.6) / 1.4)), waves: clamp((t - at('L6:والتدفئة')) / 0.6) });
    film(lt, true); scrim(0.75);
    return label(540, 1180, 'رطوبة الغرفة تنزل', C.water, (t - at('L6:رطوبة')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 8. the twist: the forearm under a short warm stream; a lens shows the cells drinking water
  function twist(lt, t) {
    const T0 = at('L7'), tr = at('L7:يرطب') - T0, qr = E.out(clamp((t - at('L7:يرطب') + 0.2) / 1.0)), ql = E.back(clamp((t - at('L7:الدافي')) / 0.5));
    const k0 = { x: 420, y: 1060, z: 1.25 }, c = camera([k0, { t: Math.max(0.7, tr - 0.3), x: 520, y: 960, z: 1.05 }, { t: tr + 0.5, x: 470, y: 920, z: 1.12, ease: E.out }, { t: tr + 2.5, x: 465, y: 915, z: 1.14 }], lt);
    bathroom(c, k0, lt, { flow: 1, hot: 0, steam: 0.25, hotA: 0.9, coldA: 1.2 });
    withCam(c, () => { forearm(-160, 1290, 560, 1200, 104, 80, { wet: 1 }); hand(560, 1200, 0.1, 1.2, { curl: 0.4, thumb: 0.5 }); });
    // the lens: a round window into the skin, the cells plump up with water
    if (ql > 0.01) { const lx = 380, ly = 860, R = 200 * ql; ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.clip(); ctx.translate(lx - 540 * 0.55, ly - 1060 * 0.55); ctx.scale(0.55, 0.55); macro({ x: 540, y: 1060, z: 1.0 }, lt, { glue: 1, plump: qr }); ctx.restore();
      ctx.strokeStyle = '#E6EAEE'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(lx, ly, R, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(124,242,154,.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(lx, ly, R + 10, 0, TAU); ctx.stroke();
      ctx.strokeStyle = '#E6EAEE'; ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx - R * 0.3, ly + R * 0.95); ctx.lineTo(lx - R * 0.45, ly + R * 1.4); ctx.stroke(); }
    film(lt, false); scrim(0.75);
    return rise((t - at('L7:يرطب')) / 0.4, card(C.good, ICON.drop, 'دافي وقصير'), center(1580));
  }
  // ---------------------------------------------------------------- 9. the hand turns the red tap down and opens the blue one a little
  function tapDown(lt, t) {
    const T0 = at('L8'), td = at('L8:دافي') - T0, qh = E.inout(clamp((t - at('L8:دافي') + 0.5) / 0.9)), qb = E.inout(clamp((t - at('L8:حار') + 0.1) / 0.7));
    const k0 = { x: 470, y: 1060, z: 1.5 }, c = camera([k0, { t: Math.max(0.6, td - 0.4), x: 450, y: 1100, z: 2.0 }, { t: td + 0.8, x: 540, y: 1080, z: 1.6 }, { t: td + 2.8, x: 550, y: 1070, z: 1.55 }], lt);
    bathroom(c, k0, lt, { hotA: 2.4 - qh * 1.4, coldA: qb * 1.0, flow: 1, hot: 1 - qh, steam: 0.5 * (1 - qh) });
    withCam(c, () => { const sl = E.inout(clamp((t - at('L8:حار') + 0.5) / 0.4)), hx = lerp(420, 660, sl), ang = lerp(-0.6 + (2.4 - qh * 1.4) * 0.2, -0.6 + qb * 0.3, sl);
      forearm(hx - 470, 1320, hx - 108, 1168, 96, 72, { wet: 0.6 }); hand(hx - 108, 1168, ang, 1.15, { curl: 1.25, thumb: -0.5 }); });
    film(lt, true); scrim(0.75);
    return label(320, 1300, 'دافي', C.good, (t - at('L8:دافي')) / 0.4, 'c') + label(780, 1300, 'مو حار', C.bad, (t - at('L8:حار')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 10. the timer: 5 to 10 minutes
  function timer(lt, t) {
    const T0 = at('L9'), t10 = at('L9:10') - T0, t5 = at('L9:5') - T0, n = t < at('L9:5') - 0.1 ? 0 : Math.round(lerp(5, 10, E.inout(clamp((t - at('L9:5')) / Math.max(0.5, t10 - t5)))));
    const k0 = { x: 540, y: 1060, z: 1.2 }, c = camera([k0, { t: Math.max(0.5, t5), x: 500, y: 1080, z: 1.45 }, { t: Math.max(t5 + 0.5, t10), x: 580, y: 1060, z: 1.5 }, { t: t10 + 2, x: 560, y: 1040, z: 1.25 }], lt);
    bathroom(c, k0, lt, { hotA: 1.0, coldA: 1.0, flow: 1, hot: 0, steam: 0.15 }); dim(0.82);
    const cx = 540, cy = 1080, R = 230, zz = c.z / 1.3; ctx.save(); ctx.translate(540, 1080); ctx.scale(zz, zz); ctx.translate(-540, -1080); ctx.lineWidth = 34; ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(124,242,154,.35)'; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 + TAU * (5 / 15), -Math.PI / 2 + TAU * (10 / 15)); ctx.stroke(); // the 5 to 10 band of a 15-minute dial
    if (n >= 5) { ctx.strokeStyle = 'rgba(124,242,154,.55)'; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + TAU * (5 / 15)); ctx.stroke(); ctx.strokeStyle = C.good; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 + TAU * (5 / 15), -Math.PI / 2 + TAU * (n / 15)); ctx.stroke(); }
    for (let k = 0; k < 15; k++) { const a = -Math.PI / 2 + TAU * k / 15; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (R - 50), cy + Math.sin(a) * (R - 50)); ctx.lineTo(cx + Math.cos(a) * (R - 30), cy + Math.sin(a) * (R - 30)); ctx.stroke(); }
    ctx.restore(); film(lt, false); scrim(0.75);
    return rise((t - at('L9:5') + 0.1) / 0.35, big(num(String(Math.max(5, n))), C.good, 220), 'position:absolute;left:0;right:0;top:940px')
      + rise((t - at('L9:دقايق')) / 0.35, card(C.good, ICON.clock, num('5') + ' إلى ' + num('10') + ' دقايق'), center(1420));
  }
  // ---------------------------------------------------------------- 11. the towel pats the arm, then the other hand presses the cream pump
  function towel(lt, t) {
    const T0 = at('L10'), tm = at('L10:المرطب') - T0, tf = at('L10:فوراً') - T0, qc = E.out(clamp((t - at('L10:المرطب') - 0.1) / 0.5));
    const k0 = { x: 520, y: 1160, z: 1.15 }, c = camera([k0, { t: Math.max(0.6, tm - 0.3), x: 480, y: 1180, z: 1.3 }, { t: tm + 0.5, x: 640, y: 1040, z: 1.25, ease: E.out }, { t: tf + 2.4, x: 650, y: 1030, z: 1.3 }], lt);
    bathroom(c, k0, lt, { steam: 0.3 }); dim(0.3);
    withCam(c, () => {
      forearm(-160, 1300, 600, 1220, 110, 84, { wet: 0.25 * (1 - qc), cream: qc }); hand(600, 1220, 0.08, 1.25, { curl: 0.35, thumb: 0.5 });
      if (t < at('L10:المرطب') - 0.15) { const pat = Math.abs(Math.sin(lt * 7)) * 26; // the towel pressed by a flat hand
        ctx.save(); ctx.translate(380, 1150 - pat); ctx.fillStyle = '#F2EFE8'; rr(ctx, -150, -60, 300, 110, 30); ctx.fill(); ctx.fillStyle = '#7FB8D8'; ctx.fillRect(-150, -30, 300, 12); ctx.fillRect(-150, 0, 300, 6); ctx.strokeStyle = 'rgba(150,140,130,.5)'; ctx.lineWidth = 3; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-120 + k * 50, -56); ctx.lineTo(-130 + k * 50, 46); ctx.stroke(); } ctx.restore();
        forearm(1200, 650, 560, 1012 - pat, 120, 90, {}); hand(560, 1012 - pat, Math.PI - 0.5, 1.3, { curl: 0.25, thumb: 0.6, flip: true }); }
      else { // the cream bottle on the shelf edge, the hand presses its pump
        const pr = Math.max(0, Math.sin(clamp((t - at('L10:المرطب') + 0.15) / 0.5) * Math.PI)) * 24; ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(630, 1138, 320, 14); ctx.fillStyle = '#E8E2D6'; ctx.fillRect(630, 1120, 320, 20); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(775, 1120, 80, 8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#F7F2FA'; rr(ctx, 700, 880, 150, 240, 30); ctx.fill(); ctx.fillStyle = '#C08BFF'; rr(ctx, 700, 1000, 150, 60, 0); ctx.fill(); kreti(775, 960, 70); ctx.fillStyle = '#DAD4E0'; ctx.fillRect(762, 840 + pr, 26, 40); ctx.fillRect(740, 830 + pr, 80, 18); ctx.fillRect(800, 836 + pr, 50, 12);
        forearm(1240, 420, 850, 690 + pr, 120, 90, {}); hand(850, 690 + pr, Math.PI - 1.2, 1.3, { curl: 0.6, thumb: 0.4, flip: true }); }
    });
    film(lt, true); scrim(0.75);
    return (t < at('L10:المرطب') - 0.15 ? label(280, 760, 'بخفة', C.good, (t - at('L10:بخفة')) / 0.4, 'c') : '') + rise((t - at('L10:فوراً')) / 0.4, card(C.good, ICON.clock, 'فوراً بعد الحمام'), center(1560));
  }
  // ---------------------------------------------------------------- 12. the soap shelf: the scented soap out, the plain one in
  function soap(lt, t) {
    const T0 = at('L11'), tl = at('L11:لطيف') - T0, ta = at('L11:عطر') - T0, qx = E.out(clamp((t - at('L11:عطر') + 0.1) / 0.4)), qp = E.inout(clamp((t - at('L11:لطيف')) / 0.8));
    const k0 = { x: 200, y: 960, z: 2.0 }, c = camera([k0, { t: Math.max(0.6, tl), x: 250, y: 960, z: 2.3 }, { t: Math.max(tl + 0.6, ta), x: 220, y: 940, z: 2.1 }, { t: ta + 2.4, x: 215, y: 935, z: 2.15 }], lt);
    bathroom(c, k0, lt, { steam: 0.15 });
    withCam(c, () => { // the plain soap bar lifts off the shelf in the hand
      ctx.fillStyle = '#C9B79A'; ctx.fillRect(290, 1010, 140, 16); ctx.fillStyle = '#B8C4C8'; ctx.beginPath(); ctx.ellipse(350, 1004, 62, 10, 0, 0, TAU); ctx.fill(); // shelf extension and the soap dish
      const by = 996 - qp * 110, hx = 430 + (1 - qp) * 90, hy = by + 16 + (1 - qp) * 60;
      forearm(420, 1460, hx, hy, 74, 54, {}); hand(hx, hy, Math.PI - 0.12, 0.8, { curl: 0.55, thumb: 0.2 });
      ctx.fillStyle = '#CDEBD2'; rr(ctx, 305, by - 34, 90, 36, 16); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(318, by - 28, 40, 5);
      // a red cross over the pink scented bottle
      if (qx > 0) { ctx.save(); ctx.translate(98, 940); ctx.scale(qx, qx); ctx.strokeStyle = 'rgba(10,8,16,.85)'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-34, -34); ctx.lineTo(34, 34); ctx.moveTo(34, -34); ctx.lineTo(-34, 34); ctx.stroke(); ctx.strokeStyle = C.bad; ctx.lineWidth = 9; ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.font = '700 20px Rubik'; });
    film(lt, true); scrim(0.75);
    return label(620, 1320, 'صابون لطيف', C.good, (t - at('L11:لطيف')) / 0.4, 'c') + rise((t - at('L11:عطر')) / 0.4, card(C.good, FLOWER + ' M4 4 L20 20', 'بلا عطر'), center(1640));
  }
  // ---------------------------------------------------------------- 13. the door opens, the steam clears, end card
  function end(lt, t) {
    const tk = at('L12:كريتيفيا') - at('L12'), k0 = { x: 360, y: 1150, z: 1.35 }, c = camera([k0, { t: Math.max(0.8, tk * 0.5), x: 300, y: 1180, z: 1.5 }, { t: Math.max(1.4, tk - 0.2), x: 520, y: 1000, z: 0.9 }, { t: tk + 3, x: 540, y: 980, z: 0.85 }], lt);
    bathroom(c, k0, lt, { steam: clamp(0.6 - lt * 0.2), flow: 0 });
    withCam(c, () => { const qd = E.inout(clamp(lt / 1.5)); ctx.fillStyle = '#E8E4DA'; ctx.fillRect(24, 744, 292, 980); ctx.fillStyle = '#FFE2B0'; ctx.fillRect(40, 760, 260, 960); add(() => glow(170, 1240, 520 * qd, 'rgba(255,200,130,A)', 0.55 * qd)); ctx.fillStyle = '#8A6448'; ctx.save(); ctx.translate(40, 760); ctx.transform(1 - 0.6 * qd, 0.15 * qd, 0, 1, 0, 0); ctx.fillRect(0, 0, 260, 960); ctx.fillStyle = '#C8A060'; ctx.beginPath(); ctx.arc(220, 480, 14, 0, TAU); ctx.fill(); ctx.restore(); });
    dim(clamp((t - at('L12:كريتيفيا') + 0.6) / 0.6) * 0.9); film(lt, true); scrim(0.75);
    return endCard((t - at('L12:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'cut' }, draw: scratch },
    { from: 'L2', enter: { type: 'zoom', x: 470, y: 1130 }, draw: wall },
    { from: 'L3', enter: { type: 'none' }, draw: glue },
    { from: 'L4', enter: { type: 'reveal', x: 540, y: 200, color: 'rgba(255,150,80,A)' }, draw: melt },
    { from: 'L5', enter: { type: 'none' }, draw: escape },
    { from: 'L6', enter: { type: 'pull', x: 860, y: 1400 }, draw: winter },
    { from: 'L7', enter: { type: 'whipL' }, draw: twist },
    { from: 'L8', enter: { type: 'morph' }, draw: tapDown },
    { from: 'L9', enter: { type: 'zoom', x: 420, y: 1110 }, draw: timer },
    { from: 'L10', enter: { type: 'cut' }, draw: towel },
    { from: 'L11', enter: { type: 'whipL' }, draw: soap },
    { from: 'L12', enter: { type: 'reveal', x: 200, y: 1200, color: 'rgba(255,200,130,A)' }, draw: end }
  ];
})();
