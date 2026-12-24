// Reel: a winter nosebleed: do not tilt the head back; why the nose bleeds in winter; what to do. 24 Dec 2026.
// Facts: tilting the head back sends the blood down the throat and can cause coughing or vomiting (Cleveland Clinic health
// essentials; HealthLinkBC). Dry air is the most common cause; heated indoor air is drier (Cleveland Clinic); the inside of the nose
// dries and becomes easy to damage (NHS; Mayo Clinic). Most nosebleeds are anterior, from small vessels at the front of the
// septum (Cleveland Clinic). What to do: sit, lean slightly forward, pinch the soft part just above the nostrils for 10–15 minutes
// without letting go, breathe through the mouth (NHS; Mayo Clinic; Cleveland Clinic). Prevention: humidifier, a little petroleum
// jelly or saline gel inside the nose (Mayo Clinic; Cleveland Clinic). Emergency: still bleeding after 15–20 minutes of pinching,
// or after an injury to the head or face (Cleveland Clinic; Mayo Clinic; NHS).
// Trend: winter in Iraq, heaters (صوبة) on in every house, cold dry nights.
// Worlds: a living room at night with a heater, a profile head (a flat illustrated figure, no hands) → zoom: x-ray cutaway, the
// blood runs down the throat to the stomach → pull: the room, the hygrometer falls to dry, moisture dots vanish → zoom: macro of the
// nose lining, it dries and cracks, tiny vessels near the surface, one bleeds → iris: the room, the head leans forward, press,
// 10-minute ring, breathing through the mouth → whipR: a humidifier mist, the jar of petroleum jelly → dip: 20-minute ring and the
// emergency card → reveal: the room calm, end card. Kreti: heater sticker, hygrometer, humidifier sticker. Drawn only.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }).concat((() => { const l = keys[keys.length - 1]; return [{ t: Math.max(prev + 0.5, (l.t || 0) + 3), x: l.x + 24, y: l.y - 10, z: l.z * 1.05, ease: E.inout }]; })()), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const box = (g, x, y, w, h, r, f) => { g.fillStyle = f; rr(g, x, y, w, h, r); g.fill(); };
  const lin = (g, x0, y0, x1, y1, ...s) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col.replace('A', a)); q.addColorStop(1, col.replace('A', 0)); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { if (a > 0) { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); } };
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const scrim = (a = 0.7) => { ctx.fillStyle = lin(ctx, 0, 180, 0, 640, `rgba(6,5,10,${a})`, 'rgba(6,5,10,0)'); ctx.fillRect(0, 0, W, 640); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.94);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const q = (a, t, d = 0.4) => (t - at(a) + 0.05) / d;
  const kreti = (g, x, y, s) => { if (window.KRETI_IMG) g.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); };
  const mix = (a, b, u) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join(''); };
  const vign = () => { const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); };
  const proj = c => (x, y) => [Math.round(W / 2 + (x - c.x) * c.z), Math.round(H / 2 + (y - c.y) * c.z)];
  const XMARK = 'M6 6 L18 18 M18 6 L6 18';
  const CROSS = 'M9 3 H15 V9 H21 V15 H15 V21 H9 V15 H3 V9 H9 Z';

  // ================================================================ the living room at night (world -400..1500 x 0..2000)
  const FLOOR = 1640;
  const ROOM = layer(1900, 2000, g => {
    // wall: warm plaster with a soft pattern band
    g.fillStyle = lin(g, 0, 0, 0, FLOOR, '#2A1E30', '#3A2836', '#4A3238'); g.fillRect(0, 0, 1900, FLOOR);
    const r = rng(3); g.fillStyle = 'rgba(255,255,255,.025)'; for (let k = 0; k < 2600; k++) g.fillRect(r() * 1900, r() * FLOOR, 3, 3);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 1180, 1900, 14);
    g.fillStyle = 'rgba(255,220,180,.05)'; for (let x = 0; x < 1900; x += 120) { g.beginPath(); g.moveTo(x, 1194); g.lineTo(x + 60, 1260); g.lineTo(x + 120, 1194); g.fill(); }
    // window on the left: the night outside, palm and stars
    const wx = 120, wy = 420, ww = 420, wh = 560;
    g.fillStyle = '#1A1220'; rr(g, wx - 26, wy - 26, ww + 52, wh + 52, 10); g.fill();
    g.fillStyle = lin(g, 0, wy, 0, wy + wh, '#060A1E', '#121A40', '#241C46'); g.fillRect(wx, wy, ww, wh);
    for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; g.beginPath(); g.arc(wx + r() * ww, wy + r() * wh * 0.6, 1 + r() * 2, 0, TAU); g.fill(); }
    g.fillStyle = '#0A0814'; for (let x = wx; x < wx + ww;) { const w = 50 + r() * 70, h = 80 + r() * 140; g.fillRect(x, wy + wh - h, w, h); for (let yy = wy + wh - h + 14; yy < wy + wh - 10; yy += 30) for (let xx = x + 8; xx < x + w - 10; xx += 22) if (r() > 0.75) { g.fillStyle = 'rgba(255,200,120,.7)'; g.fillRect(xx, yy, 8, 12); g.fillStyle = '#0A0814'; } x += w + 4; }
    g.strokeStyle = '#3A2C3A'; g.lineWidth = 14; g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh); g.moveTo(wx, wy + wh / 2); g.lineTo(wx + ww, wy + wh / 2); g.stroke();
    // curtains
    for (const [cx, d] of [[wx - 40, 1], [wx + ww + 40, -1]]) { g.fillStyle = lin(g, cx - 60, 0, cx + 60, 0, '#6A2A3A', '#8A3A4A', '#5A2232'); g.beginPath(); g.moveTo(cx - 60, wy - 70); g.lineTo(cx + 60, wy - 70); g.quadraticCurveTo(cx + 40 * d + 20, wy + wh / 2, cx + 60, wy + wh + 80); g.lineTo(cx - 60, wy + wh + 80); g.quadraticCurveTo(cx - 40 * d - 20, wy + wh / 2, cx - 60, wy - 70); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 4; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(cx + k * 22, wy - 60); g.quadraticCurveTo(cx + k * 18, wy + wh / 2, cx + k * 22, wy + wh + 70); g.stroke(); } }
    g.fillStyle = '#2A2028'; g.fillRect(wx - 120, wy - 84, ww + 240, 16);
    // a framed picture on the right wall
    g.fillStyle = '#2A1C14'; rr(g, 1240, 520, 300, 220, 8); g.fill(); g.fillStyle = lin(g, 0, 540, 0, 720, '#E8B87A', '#B86A4A'); g.fillRect(1262, 542, 256, 176); g.fillStyle = '#6A3A3A'; g.beginPath(); g.moveTo(1262, 718); g.lineTo(1340, 620); g.lineTo(1400, 680); g.lineTo(1460, 600); g.lineTo(1518, 718); g.fill();
    // floor: tiles with a rug (زولية)
    g.fillStyle = lin(g, 0, FLOOR, 0, 2000, '#4A3630', '#2A1E1C'); g.fillRect(0, FLOOR, 1900, 360);
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 3; for (let y = FLOOR; y < 2000; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1900, y); g.stroke(); }
    g.fillStyle = '#7A2A2E'; g.beginPath(); g.moveTo(260, FLOOR + 60); g.lineTo(1640, FLOOR + 60); g.lineTo(1760, 1980); g.lineTo(140, 1980); g.closePath(); g.fill();
    g.strokeStyle = '#D8A85A'; g.lineWidth = 8; g.beginPath(); g.moveTo(300, FLOOR + 84); g.lineTo(1600, FLOOR + 84); g.lineTo(1700, 1956); g.lineTo(200, 1956); g.closePath(); g.stroke();
    g.fillStyle = 'rgba(216,168,90,.5)'; for (let x = 360; x < 1560; x += 90) { g.beginPath(); g.moveTo(x, FLOOR + 150); g.lineTo(x + 30, FLOOR + 190); g.lineTo(x, FLOOR + 230); g.lineTo(x - 30, FLOOR + 190); g.fill(); }
    // skirting
    g.fillStyle = '#1E1418'; g.fillRect(0, FLOOR - 20, 1900, 24);
  });
  // a round kerosene heater (صوبة) at (x, floor y); glow 0..1
  function heater(x, y, s, lt, glowA = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 0, 150, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1C1C22'; for (const fx of [-100, 100]) rr(ctx, fx - 14, -30, 28, 30, 6), ctx.fill();
    ctx.fillStyle = lin(ctx, -130, 0, 130, 0, '#2A3A5A', '#5A7AAA', '#2A3A5A'); rr(ctx, -130, -150, 260, 120, 20); ctx.fill();
    ctx.fillStyle = '#F4F0FA'; ctx.beginPath(); ctx.arc(80, -90, 30, 0, TAU); ctx.fill(); kreti(ctx, 80, -90, 46);
    // the glowing chimney with a grill
    const fl = 0.85 + 0.15 * Math.sin(lt * 9) * Math.sin(lt * 3.7);
    ctx.fillStyle = lin(ctx, -95, 0, 95, 0, '#5A1A0A', '#FF7A2A', '#FFD08A', '#FF7A2A', '#5A1A0A'); rr(ctx, -95, -420, 190, 270, 30); ctx.fill();
    ctx.strokeStyle = 'rgba(40,20,10,.75)'; ctx.lineWidth = 7; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 26, -416); ctx.lineTo(k * 26, -154); ctx.stroke(); }
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-95, -390 + k * 44); ctx.lineTo(95, -390 + k * 44); ctx.stroke(); }
    ctx.fillStyle = '#2A2A30'; rr(ctx, -110, -446, 220, 34, 12); ctx.fill(); ctx.fillStyle = '#3A3A44'; ctx.beginPath(); ctx.ellipse(0, -452, 90, 16, 0, 0, TAU); ctx.fill();
    ctx.restore();
    add(() => { glow(x, y - 290 * s, 520 * s, 'rgba(255,140,60,A)', 0.42 * glowA * fl); glow(x, y - 290 * s, 160 * s, 'rgba(255,210,140,A)', 0.4 * glowA * fl); });
  }
  // heat shimmer above the heater
  function shimmer(x, y, lt, a) { if (a <= 0) return; add(() => { const r = rng(8); for (let k = 0; k < 7; k++) { const u = (r() + lt * 0.35) % 1, sx = x + (r() - 0.5) * 200; ctx.strokeStyle = `rgba(255,170,90,${0.35 * a * Math.sin(u * Math.PI)})`; ctx.lineWidth = 6; ctx.beginPath(); for (let j = 0; j < 12; j++) { const yy = y - u * 520 - j * 16, xx = sx + Math.sin(yy / 30 + k) * 14; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } }); }
  // a sofa on the right: the person sits on it (the head is drawn separately)
  function sofa(x, y) {
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 420, 26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, y - 520, 0, y, '#3A4A7A', '#2A3660'); rr(ctx, x - 400, y - 520, 800, 360, 60); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, y - 220, 0, y - 40, '#4A5A8E', '#33406C'); rr(ctx, x - 420, y - 230, 840, 190, 40); ctx.fill();
    for (const ax of [x - 430, x + 350]) { ctx.fillStyle = lin(ctx, 0, y - 330, 0, y, '#2E3A66', '#222C50'); rr(ctx, ax, y - 330, 90, 300, 40); ctx.fill(); }
    ctx.fillStyle = '#1A1A22'; for (const fx of [x - 360, x + 340]) rr(ctx, fx, y - 44, 24, 44, 6), ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y - 510); ctx.lineTo(x, y - 240); ctx.stroke();
  }
  // a hygrometer on the wall: needle u 0 (dry, left) .. 1 (humid, right)
  function hygro(x, y, s, u) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(8, 10, 150, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, -150, 0, 150, '#D8D2C8', '#A8A096'); ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fill();
    ctx.fillStyle = '#F6F2EA'; ctx.beginPath(); ctx.arc(0, 0, 128, 0, TAU); ctx.fill();
    const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
    ctx.lineWidth = 26; ctx.lineCap = 'butt';
    ctx.strokeStyle = C.heat; ctx.beginPath(); ctx.arc(0, 0, 100, a0, lerp(a0, a1, 0.33)); ctx.stroke();
    ctx.strokeStyle = C.good; ctx.beginPath(); ctx.arc(0, 0, 100, lerp(a0, a1, 0.33), lerp(a0, a1, 0.7)); ctx.stroke();
    ctx.strokeStyle = C.water; ctx.beginPath(); ctx.arc(0, 0, 100, lerp(a0, a1, 0.7), a1); ctx.stroke();
    ctx.strokeStyle = '#3A3440'; ctx.lineWidth = 4; for (let k = 0; k <= 10; k++) { const a = lerp(a0, a1, k / 10); ctx.beginPath(); ctx.moveTo(Math.cos(a) * 74, Math.sin(a) * 74); ctx.lineTo(Math.cos(a) * 84, Math.sin(a) * 84); ctx.stroke(); }
    kreti(ctx, 0, 60, 52);
    const a = lerp(a0, a1, clamp(u)); ctx.strokeStyle = '#B0202C'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-Math.cos(a) * 18, -Math.sin(a) * 18); ctx.lineTo(Math.cos(a) * 96, Math.sin(a) * 96); ctx.stroke();
    ctx.fillStyle = '#2A2430'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // moisture in the air: blue dots that fade as amt goes to 0
  function moisture(amt, lt, x0 = 300, x1 = 1500, y0 = 760, y1 = 1500) { if (amt <= 0.02) return; const r = rng(19); for (let k = 0; k < 70; k++) { const vis = r() < amt; const bx = lerp(x0, x1, r()), by = lerp(y0, y1, r()), ph = r() * TAU; if (!vis) continue; const x = bx + Math.sin(lt * 0.9 + ph) * 20, y = by + Math.cos(lt * 0.7 + ph) * 16; ctx.fillStyle = `rgba(110,180,255,${0.55 * clamp(amt * 1.5)})`; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.fill(); add(() => glow(x, y, 20, 'rgba(88,174,255,A)', 0.25 * amt)); } }

  // ================================================================ the head in profile (facing right). Origin = the front of the neck
  // base. rot: + leans forward (towards the face), - tilts back. Returns world points of the nostril and the mouth.
  const HEAD = new Path2D();
  HEAD.moveTo(-170, 60); HEAD.lineTo(-140, -190); HEAD.bezierCurveTo(-255, -260, -255, -520, -60, -575); HEAD.bezierCurveTo(90, -612, 192, -520, 200, -430);
  HEAD.lineTo(206, -396); HEAD.bezierCurveTo(200, -380, 206, -360, 216, -346); HEAD.lineTo(266, -276); HEAD.bezierCurveTo(282, -256, 272, -240, 246, -240);
  HEAD.bezierCurveTo(236, -240, 229, -233, 222, -229); HEAD.bezierCurveTo(234, -216, 234, -205, 222, -198); HEAD.bezierCurveTo(232, -190, 232, -178, 219, -170);
  HEAD.bezierCurveTo(224, -150, 226, -124, 200, -110); HEAD.bezierCurveTo(170, -94, 122, -94, 92, -110); HEAD.lineTo(64, -80); HEAD.lineTo(60, 60); HEAD.closePath();
  const HAIR = new Path2D();
  HAIR.moveTo(-150, -250); HAIR.bezierCurveTo(-262, -300, -262, -530, -60, -588); HAIR.bezierCurveTo(90, -626, 200, -530, 198, -470); HAIR.bezierCurveTo(150, -500, 60, -520, 0, -480); HAIR.bezierCurveTo(-60, -440, -90, -380, -80, -320); HAIR.bezierCurveTo(-110, -300, -130, -270, -150, -250); HAIR.closePath();
  const NOSTRIL = [236, -246], MOUTH = [226, -200], SOFT = [244, -268];
  const xf = (x, y, s, rot, px, py) => { const c = Math.cos(rot), sn = Math.sin(rot), X = px * s, Y = py * s; return [x + X * c - Y * sn, y + X * sn + Y * c]; };
  function head(x, y, s, rot, o = {}) {
    // shoulders and body (a sweater), not rotated much
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = lin(ctx, 0, 0, 0, 700 * s, '#5A3A8A', '#3A2660'); ctx.beginPath(); ctx.moveTo(-330 * s, 760 * s); ctx.bezierCurveTo(-330 * s, 200 * s, -260 * s, 70 * s, -60 * s, 50 * s); ctx.lineTo(120 * s, 50 * s); ctx.bezierCurveTo(300 * s, 80 * s, 360 * s, 200 * s, 380 * s, 760 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(-150 * s, 200 * s); ctx.quadraticCurveTo(-120 * s, 420 * s, -170 * s, 700 * s); ctx.moveTo(230 * s, 220 * s); ctx.quadraticCurveTo(200 * s, 420 * s, 250 * s, 700 * s); ctx.stroke();
    ctx.fillStyle = '#4A2E72'; ctx.beginPath(); ctx.ellipse(-20 * s, 58 * s, 150 * s, 40 * s, 0, 0, TAU); ctx.fill();
    ctx.rotate(rot); ctx.scale(s, s);
    // neck + head
    ctx.fillStyle = lin(ctx, -200, 0, 260, 0, '#B87A5A', '#D89A72', '#E4AA82'); ctx.fill(HEAD);
    if (o.xray > 0) { ctx.save(); ctx.globalAlpha = o.xray; ctx.fillStyle = '#16203A'; ctx.fill(HEAD); ctx.restore(); }
    ctx.save(); ctx.clip(HEAD); ctx.fillStyle = 'rgba(80,40,30,.18)'; ctx.beginPath(); ctx.ellipse(-120, -300, 160, 320, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = o.xray > 0 ? mix('#2A1A20', '#2A3A5A', o.xray) : '#2A1A20'; ctx.fill(HAIR);
    // ear
    ctx.fillStyle = mix('#C88A66', '#3A4A6A', o.xray || 0); ctx.beginPath(); ctx.ellipse(-30, -330, 40, 62, 0.2, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(90,40,30,.4)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(-26, -330, 20, 38, 0.2, -1, 2.4); ctx.stroke();
    if (!(o.xray > 0.5)) {
      // eye (closed when wincing), brow, nostril, mouth line
      ctx.strokeStyle = '#2A1A1A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); if (o.wince) { ctx.moveTo(130, -372); ctx.quadraticCurveTo(152, -362, 172, -372); } else { ctx.moveTo(132, -376); ctx.quadraticCurveTo(152, -388, 172, -376); } ctx.stroke();
      if (!o.wince) { ctx.fillStyle = '#2A1A1A'; ctx.beginPath(); ctx.arc(160, -372, 9, 0, TAU); ctx.fill(); }
      ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(116, o.wince ? -404 : -414); ctx.quadraticCurveTo(150, -428, 190, -414); ctx.stroke();
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(90,40,30,.7)'; ctx.beginPath(); ctx.arc(234, -252, 12, 0.3, 2.6); ctx.stroke();
      ctx.strokeStyle = '#7A3A34'; ctx.lineWidth = 6; ctx.beginPath(); if (o.open > 0) { ctx.fillStyle = '#4A1A20'; ctx.ellipse(220, -199, 10, 6 + 8 * o.open, 0, 0, TAU); ctx.fill(); } else { ctx.moveTo(206, -199); ctx.lineTo(226, -199); ctx.stroke(); }
    }
    // the inside (x-ray): the nasal cavity, the throat, the gullet down through the neck
    if (o.xray > 0) {
      ctx.save(); ctx.globalAlpha = o.xray;
      ctx.strokeStyle = 'rgba(190,220,255,.65)'; ctx.lineWidth = 4;
      ctx.stroke(HEAD);
      // skull hint
      ctx.strokeStyle = 'rgba(190,220,255,.35)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -240); ctx.bezierCurveTo(-230, -330, -210, -520, -50, -548); ctx.bezierCurveTo(100, -570, 180, -480, 182, -400); ctx.stroke();
      // airway: nostril → nasal cavity (floor) → back of the nose → throat → down the neck
      ctx.fillStyle = 'rgba(255,155,176,.28)'; ctx.beginPath(); ctx.moveTo(240, -250); ctx.bezierCurveTo(200, -300, 120, -330, 40, -320); ctx.bezierCurveTo(-10, -316, -30, -290, -20, -260); ctx.lineTo(0, -120); ctx.lineTo(10, 70); ctx.lineTo(60, 70); ctx.lineTo(52, -120); ctx.bezierCurveTo(60, -200, 80, -250, 130, -262); ctx.bezierCurveTo(180, -266, 214, -250, 232, -238); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,155,176,.85)'; ctx.lineWidth = 5; ctx.stroke();
      // turbinates
      ctx.strokeStyle = 'rgba(255,155,176,.6)'; ctx.lineWidth = 6; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(180 - k * 10, -292 + k * 12); ctx.quadraticCurveTo(110, -300 + k * 14, 60, -296 + k * 14); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
    const s2 = [NOSTRIL, MOUTH, SOFT].map(p => xf(x, y, s, rot, p[0], p[1]));
    return { nostril: s2[0], mouth: s2[1], soft: s2[2] };
  }
  // the blood path inside (local head units), drawn up to progress p, plus the gullet to the stomach in world units
  const PATHB = [[236, -246], [200, -268], [140, -284], [80, -290], [30, -284], [0, -260], [12, -200], [24, -120], [32, -40], [34, 60]];
  function bloodPath(x, y, s, rot, p, lt, stomachY) {
    if (p <= 0) return;
    const pts = PATHB.map(([a, b]) => xf(x, y, s, rot, a, b)); const last = pts[pts.length - 1]; if (stomachY) pts.push([last[0] + 6, stomachY - 80]);
    const segs = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
    let rem = L * clamp(p);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(255,40,60,.35)'; ctx.lineWidth = 34 * s; ctx.beginPath(); ctx.moveTo(...pts[0]); let tip = pts[0];
    for (let i = 1; i < pts.length && rem > 0; i++) { const u = Math.min(1, rem / segs[i - 1]); tip = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; ctx.lineTo(...tip); rem -= segs[i - 1]; }
    ctx.stroke(); ctx.strokeStyle = '#E0283E'; ctx.lineWidth = 16 * s; ctx.stroke();
    ctx.setLineDash([18, 26]); ctx.lineDashOffset = -lt * 120; ctx.strokeStyle = 'rgba(255,160,170,.9)'; ctx.lineWidth = 5 * s; ctx.stroke(); ctx.setLineDash([]);
    ctx.restore(); add(() => glow(tip[0], tip[1], 90, 'rgba(255,60,80,A)', 0.5));
  }
  function stomach(x, y, s, fill, wob) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(wob * 20) * 0.06 * wob); ctx.scale(s * (1 + 0.05 * Math.sin(wob * 26) * wob), s);
    const P = new Path2D(); P.moveTo(-20, -110); P.bezierCurveTo(-30, -60, -120, -50, -130, 20); P.bezierCurveTo(-140, 110, -20, 140, 60, 100); P.bezierCurveTo(140, 60, 150, -10, 110, -40); P.bezierCurveTo(70, -70, 30, -50, 20, -110); P.closePath();
    ctx.fillStyle = 'rgba(255,155,176,.85)'; ctx.fill(P); ctx.strokeStyle = '#FF9BB0'; ctx.lineWidth = 6; ctx.stroke(P);
    if (fill > 0) { ctx.save(); ctx.clip(P); ctx.fillStyle = 'rgba(200,20,40,.85)'; ctx.fillRect(-160, 130 - 170 * fill, 330, 200); ctx.restore(); }
    ctx.restore();
  }
  // a falling drop of blood
  function drop(x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#D4202E'; ctx.beginPath(); ctx.moveTo(x, y - r * 1.8); ctx.bezierCurveTo(x + r * 0.2, y - r, x + r, y - r * 0.4, x + r, y + r * 0.2); ctx.arc(x, y + r * 0.2, r, 0, Math.PI); ctx.bezierCurveTo(x - r, y - r * 0.4, x - r * 0.2, y - r, x, y - r * 1.8); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y, r * 0.18, r * 0.32, 0.3, 0, TAU); ctx.fill(); ctx.restore(); }
  function room(lt, o = {}) {
    ctx.drawImage(ROOM, -400, 0);
    if (!o.noHygro) hygro(1230, 900, 0.8, o.hum === undefined ? 0.6 : o.hum);
    heater(140, FLOOR + 40, 1.0, lt, o.heat === undefined ? 1 : o.heat);
    shimmer(140, FLOOR - 420, lt, o.heat === undefined ? 1 : o.heat);
    sofa(760, FLOOR + 60);
    add(() => glow(140, FLOOR - 300, 900, 'rgba(255,150,70,A)', 0.12));
  }
  const HX = 720, HY = 1320, HS = 0.9; // the person on the sofa: neck base (world), scale

  // ================================================================ scenes
  // 1. hook (L0): the room at night, the heater glowing; a drop falls from the nose; the head tilts back; the blood runs inside; X
  function hook(lt, t) {
    const T0 = at('L0'), tb = at('L0:ينزف') - T0, tw = at('L0:بالشتا') - T0, tr = at('L0:لورا') - T0, tg = at('L0:غلط') - T0;
    const back = E.inout(clamp((lt - tr + 0.5) / 0.7)), rot = lerp(0.02, -0.42, back);
    const c = camera([{ x: 640, y: 1100, z: 0.86 }, { t: tb + 0.2, x: 760, y: 1050, z: 1.06 }, { t: tw + 0.4, x: 560, y: 1080, z: 0.95 }, { t: tr + 0.3, x: 800, y: 1040, z: 1.32 }, { t: tg + 0.35, x: 820, y: 1060, z: 1.42 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { room(lt); const h = head(HX, HY, HS, rot, { wince: back > 0.3 });
      // drops falling before the tilt; after it a red trace runs back inside
      const n = h.nostril; for (let k = 0; k < 3; k++) { const u = (lt - tb - k * 0.55); if (u > 0 && back < 0.4) { const land = HY + 210, fy = n[1] + 12 + u * u * 900; if (fy < land) drop(n[0] + 4, fy, 13); else { ctx.fillStyle = '#8A1420'; ctx.beginPath(); ctx.ellipse(n[0] + 4 + k * 10, land + 6, 16, 6, 0, 0, TAU); ctx.fill(); } } }
      if (lt > tb - 0.3) { ctx.fillStyle = '#C81E2C'; ctx.beginPath(); ctx.ellipse(n[0] - 2, n[1] + 8, 9, 14, rot, 0, TAU); ctx.fill(); }
      if (back > 0.3) { ctx.save(); ctx.globalAlpha = 0.5 * clamp((back - 0.3) * 2); bloodPath(HX, HY, HS, rot, clamp((lt - tr) / 1.2), lt, null); ctx.restore(); }
    });
    film(lt, true); scrim(0.75);
    if (t > at('L1') - 0.35) return '';
    return (lt > tg - 0.2 ? rise(q('L0:غلط', t), card(C.bad, XMARK, 'لا ترجع راسك لورا'), center(1560)) : '');
  }

  // 2. inside (L1): the same head as an x-ray; the blood runs from the nose down the throat to the stomach; the stomach heaves
  function inside(lt, t) {
    const T0 = at('L1'), td = at('L1:الدم') - T0, tl = at('L1:للبلعوم') - T0, tq = at('L1:تقيؤ') - T0;
    const p = clamp((lt - td + 0.3) / (tq - td + 0.2)), wob = clamp((lt - tq + 0.2) / 1.2);
    const X = 470, Y = 1300, S = 1.05, R = -0.3, SY = 1720;
    const c = camera([{ x: 720, y: 1080, z: 1.15 }, { t: td + 0.3, x: 560, y: 1120, z: 1.05 }, { t: tl + 0.4, x: 520, y: 1180, z: 0.88 }, { t: tq + 0.3, x: 560, y: 1190, z: 0.84 }], lt);
    ctx.fillStyle = '#0A1022'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.fillStyle = lin(ctx, 0, 0, 0, 2000, '#0C1630', '#0A1020'); ctx.fillRect(-400, -200, 1900, 2400);
      ctx.strokeStyle = 'rgba(120,170,255,.07)'; ctx.lineWidth = 2; for (let x = -400; x < 1500; x += 60) { ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x, 2200); ctx.stroke(); } for (let y = -200; y < 2200; y += 60) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1500, y); ctx.stroke(); }
      head(X, Y, S, R, { xray: 1 });
      // the gullet from the neck to the stomach
      const nb = xf(X, Y, S, R, 34, 60); ctx.strokeStyle = 'rgba(255,155,176,.55)'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(nb[0], nb[1]); ctx.quadraticCurveTo(nb[0] + 20, (nb[1] + SY) / 2, nb[0] + 6, SY - 90); ctx.stroke();
      stomach(nb[0] + 30, SY, 1.0, clamp((p - 0.85) / 0.15) * 0.5, wob);
      bloodPath(X, Y, S, R, p, lt, SY);
    });
    vign(); film(lt, false); scrim(0.75);
    if (t > at('L2') - 0.35) return '';
    const pp = proj(c), th = pp(...xf(X, Y, S, R, 30, -170)), st = pp(X + 70, SY);
    return (lt > tl - 0.3 ? label(clamp(th[0] - 120, 200, 520), clamp(th[1], 700, 1600), 'البلعوم', C.bad, q('L1:للبلعوم', t), 'l') : '')
      + (lt > tq - 0.3 ? label(clamp(st[0] + 170, 560, 860), clamp(st[1], 900, 1620), 'المعدة', C.bad, q('L1:تقيؤ', t), 'r') : '');
  }

  // 3. the dry room (L2..L3): the heater roars, the hygrometer needle falls into dry, the moisture dots vanish
  function dry(lt, t) {
    const T0 = at('L2'), ts = at('L3:التدفئة') - T0, tj = at('L3:جاف') - T0;
    const hum = lerp(0.7, 0.12, E.inout(clamp((lt - ts) / (tj - ts + 0.4)))), heat = 0.7 + 0.3 * clamp((lt - ts + 0.3) / 0.5);
    const c = camera([{ x: 900, y: 1080, z: 1.0 }, { t: 0.9, x: 700, y: 1100, z: 0.88 }, { t: ts + 0.2, x: 240, y: 1320, z: 1.15 }, { t: tj - 0.1, x: 1120, y: 1060, z: 1.2 }, { t: tj + 0.6, x: 930, y: 1090, z: 1.5 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { room(lt, { hum, heat }); moisture(clamp((hum - 0.1) / 0.6), lt); head(HX, HY, HS, 0.02, {}); });
    film(lt, true); scrim(0.75);
    if (t > at('L3:والأنف') - 0.3) return '';
    const pp = proj(c), hg = pp(1230, 1040);
    return (lt > tj - 0.3 ? label(clamp(hg[0], 300, 800), clamp(hg[1] + 40, 1300, 1620), 'هوى جاف', C.heat, q('L3:جاف', t), 'c') : '');
  }

  // 4. macro (L3:وداخل .. L4): the lining inside the nose: moist pink, then dry and cracking; tiny vessels just under the surface; one bleeds
  const VESS = (() => { const r = rng(57), out = []; const grow = (x, y, a, n, w) => { const pts = [[x, y]]; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.9; x += Math.cos(a) * 46; y += Math.sin(a) * 46; pts.push([x, y]); if (w > 3 && r() < 0.3) grow(x, y, a + (r() < 0.5 ? 1 : -1), Math.floor(n * 0.6), w * 0.6); } out.push({ pts, w }); };
    for (let k = 0; k < 5; k++) grow(-100 + r() * 1300, 820 + r() * 860, r() * TAU, 9 + Math.floor(r() * 6), 10); return out; })();
  const CRK = (() => { const r = rng(71), out = []; for (let k = 0; k < 11; k++) { let x = -150 + r() * 1400, y = 700 + r() * 1000, a = r() * TAU; const pts = [[x, y]]; for (let i = 0; i < 8; i++) { a += (r() - 0.5) * 1.2; x += Math.cos(a) * 34; y += Math.sin(a) * 34; pts.push([x, y]); } out.push(pts); } return out; })();
  const BLEED = [560, 1260];
  function macro(lt, t) {
    const T0 = at('L3:والأنف'), tj = at('L3:يجف') - T0, tc = at('L3:الداخل') - T0, tv = at('L4:عروق') - T0, tq = at('L4:قريبة') - T0, tn = at('L4:السطح') - T0;
    const dryU = E.inout(clamp((lt - tj + 0.2) / 0.9)), crk = clamp((lt - tc + 0.1) / 0.8), ves = E.out(clamp((lt - tv + 0.3) / 0.6)), bl = clamp((lt - tn + 0.3) / 1.2);
    const c = camera([{ x: 540, y: 1200, z: 0.9 }, { t: tj + 0.3, x: 500, y: 1180, z: 1.05 }, { t: tc + 0.5, x: 700, y: 1160, z: 1.12 }, { t: tq + 0.3, x: 420, y: 1220, z: 1.0 }, { t: tn + 0.4, x: BLEED[0], y: BLEED[1] - 40, z: 1.5 }], lt);
    ctx.fillStyle = '#3A0E18'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the tissue surface: pink, glossy when moist, pale and matte when dry
      ctx.fillStyle = lin(ctx, 0, 300, 0, 2200, mix('#E07A8A', '#D8A0A0', dryU), mix('#B84A5E', '#B08080', dryU)); ctx.fillRect(-500, -200, 2100, 2500);
      const r = rng(13); for (let k = 0; k < 140; k++) { const x = -400 + r() * 1900, y = 400 + r() * 1700, rad = 40 + r() * 90; ctx.fillStyle = `rgba(${dryU > 0.5 ? '120,80,80' : '160,40,60'},${0.08 + r() * 0.08})`; ctx.beginPath(); ctx.ellipse(x, y, rad, rad * 0.6, r() * 3, 0, TAU); ctx.fill(); }
      // the vessels under the surface
      for (const v of VESS) { ctx.strokeStyle = `rgba(150,10,30,${0.35 + 0.5 * ves})`; ctx.lineWidth = v.w * (1 + 0.4 * ves); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); v.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); if (ves > 0) add(() => { ctx.strokeStyle = `rgba(255,60,80,${0.22 * ves * (0.7 + 0.3 * Math.sin(lt * 7))})`; ctx.lineWidth = v.w * 1.8; ctx.stroke(); }); }
      // moisture gloss (fades when dry)
      if (dryU < 1) add(() => { const r2 = rng(5); for (let k = 0; k < 40; k++) { const x = -300 + r2() * 1700, y = 500 + r2() * 1500; glow(x, y, 40 + r2() * 40, 'rgba(255,255,255,A)', 0.16 * (1 - dryU)); } });
      // cracks
      if (crk > 0) for (const pts of CRK) { const n = Math.max(1, Math.floor(pts.length * crk)); ctx.beginPath(); pts.slice(0, n + 1).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.strokeStyle = 'rgba(110,50,50,.55)'; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = 'rgba(255,235,230,.55)'; ctx.lineWidth = 2.5; ctx.stroke(); }
      // the bleed: a crack over a vessel, a drop swells and runs down
      if (bl > 0) { ctx.strokeStyle = 'rgba(70,20,26,.85)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(BLEED[0] - 90, BLEED[1] - 30); ctx.lineTo(BLEED[0] - 20, BLEED[1] + 6); ctx.lineTo(BLEED[0] + 40, BLEED[1] - 10); ctx.lineTo(BLEED[0] + 110, BLEED[1] + 20); ctx.stroke();
        const sw = E.out(clamp(bl * 2)), run = clamp(bl * 2 - 1); ctx.fillStyle = '#C8102A'; ctx.beginPath(); ctx.ellipse(BLEED[0], BLEED[1] + 10, 60 * sw, 40 * sw, 0, 0, TAU); ctx.fill(); if (run > 0) { const L = 280 * run; ctx.beginPath(); ctx.moveTo(BLEED[0] - 22, BLEED[1] + 20); for (let k = 0; k <= 10; k++) { const u = k / 10; ctx.lineTo(BLEED[0] - 22 + 10 * u + Math.sin(u * 5) * 8, BLEED[1] + 20 + L * u); } for (let k = 10; k >= 0; k--) { const u = k / 10; ctx.lineTo(BLEED[0] + 22 - 12 * u + Math.sin(u * 5) * 8, BLEED[1] + 20 + L * u); } ctx.closePath(); ctx.fill(); drop(BLEED[0] + Math.sin(5) * 8, BLEED[1] + 30 + L, 26); } add(() => glow(BLEED[0], BLEED[1], 220, 'rgba(255,40,60,A)', 0.45 * sw)); }
    });
    { const v = ctx.createRadialGradient(W / 2, H * 0.62, H * 0.22, W / 2, H * 0.62, H * 0.62); v.addColorStop(0, 'rgba(30,4,10,0)'); v.addColorStop(1, 'rgba(30,4,10,.85)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
    film(lt, false); scrim(0.92);
    if (t > at('L5') - 0.35) return '';
    const pp = proj(c), vb = pp(BLEED[0], BLEED[1] + 240);
    return (lt > tc - 0.2 && lt < tv - 0.2 ? label(540, 1600, 'جفاف وتشقق', C.bad, q('L3:الداخل', t), 'c') : '')
      + (lt > tv - 0.2 && lt < tn - 0.3 ? label(540, 1600, 'عروق قريبة من السطح', C.bad, q('L4:عروق', t), 'c') : '')
      + (lt > tn - 0.3 ? label(clamp(vb[0], 300, 780), clamp(vb[1], 1300, 1620), 'من هنا يبدأ النزيف', C.bad, q('L4:السطح', t), 'c') : '');
  }

  // 5. the right way (L5..L6): the head leans forward, drops fall on a tissue; press arrows on the soft part; a 10-minute ring; breathing
  function rightWay(lt, t) {
    const T0 = at('L5'), tj = at('L5:اجلس') - T0, tf = at('L5:لقدام') - T0, tb = at('L5:لقدام') - T0 + 0.6, tp = at('L6:واضغط') - T0, t10 = at('L7:10') - T0, tm = at('L7:فمك') - T0;
    const fwd = E.inout(clamp((lt - tf + 0.5) / 0.7)), rot = lerp(-0.1, 0.3, fwd), press = E.back(clamp((lt - tp + 0.1) / 0.4)), ring = clamp((lt - t10 + 0.2) / 1.6), br = clamp((lt - tm + 0.4) / 0.4);
    const c = camera([{ x: 700, y: 1180, z: 0.95 }, { t: tj + 0.3, x: 760, y: 1150, z: 1.05 }, { t: tb + 0.3, x: 860, y: 1180, z: 1.3 }, { t: tp + 0.4, x: 900, y: 1060, z: 1.55 }, { t: t10 + 0.5, x: 760, y: 1120, z: 1.12 }, { t: tm + 0.3, x: 900, y: 1080, z: 1.4 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    let h;
    withCam(c, () => { room(lt, { hum: 0.2 }); h = head(HX, HY, HS, rot, { open: br > 0 ? 0.6 : 0 });
      // a tissue on the knee below the nose
      const tx = h.nostril[0] + 30, ty = HY + 380; ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(tx, ty + 18, 110, 18, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#F6F2EE'; ctx.beginPath(); ctx.moveTo(tx - 100, ty); ctx.quadraticCurveTo(tx - 40, ty - 30, tx + 10, ty - 6); ctx.quadraticCurveTo(tx + 60, ty - 34, tx + 104, ty + 2); ctx.lineTo(tx + 90, ty + 16); ctx.lineTo(tx - 92, ty + 16); ctx.closePath(); ctx.fill();
      const nd = Math.min(3, Math.floor(clamp((lt - tf) / 1.6) * 3)); ctx.fillStyle = '#C81E2C'; for (let k = 0; k < nd; k++) { ctx.beginPath(); ctx.ellipse(tx - 30 + k * 26, ty - 2, 10, 5, 0, 0, TAU); ctx.fill(); }
      if (fwd > 0.6 && press < 0.5) { const u = ((lt - tf) * 1.4) % 1; const n = h.nostril; drop(n[0] + 6 + u * 24, lerp(n[1] + 16, ty - 14, u * u), 11, 1 - u * 0.3); }
      // press: two green arrows pressing on the soft part from both sides of the nose
      if (press > 0) { const [sx, sy] = h.soft, pr = clamp(press); ctx.save(); ctx.globalAlpha = clamp(press * 2); ctx.strokeStyle = C.good; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(sx, sy, 46 + 8 * Math.sin(lt * 6), 0, TAU); ctx.stroke();
        ctx.translate(sx + 70 + 40 * (1 - pr), sy - 10); ctx.fillStyle = C.good; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(40, -30); ctx.lineTo(40, -12); ctx.lineTo(110, -12); ctx.lineTo(110, 12); ctx.lineTo(40, 12); ctx.lineTo(40, 30); ctx.closePath(); ctx.fill(); ctx.restore(); add(() => glow(sx, sy, 90, 'rgba(124,242,154,A)', 0.4 * pr)); }
      // breathing through the mouth: soft wavy puffs
      if (br > 0) add(() => { const [mx, my] = h.mouth; for (let k = 0; k < 3; k++) { const u = (lt * 0.8 + k / 3) % 1; ctx.strokeStyle = `rgba(190,239,255,${0.6 * br * Math.sin(u * Math.PI)})`; ctx.lineWidth = 6; ctx.beginPath(); for (let j = 0; j < 8; j++) { const xx = mx + 10 + u * 90 + j * 8, yy = my + 20 + u * 70 + Math.sin(j + lt * 6) * 6; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } });
    });
    film(lt, true); scrim(0.75);
    if (t > at('L8') - 0.35) return '';
    const ringHtml = `<div style="position:relative;width:300px;height:300px"><svg width="300" height="300" viewBox="0 0 300 300"><circle cx="150" cy="150" r="130" fill="rgba(8,10,16,.94)" stroke="rgba(255,255,255,.15)" stroke-width="16"/><circle cx="150" cy="150" r="130" fill="none" stroke="${C.good}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(817 * E.out(ring)).toFixed(1)} 817" transform="rotate(-90 150 150)"/></svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-weight:900;font-size:86px;line-height:1;color:${C.good}">${num('10-15')}</div><div style="font-weight:800;font-size:44px;color:#fff;direction:rtl">دقيقة</div></div></div>`;
    return (lt > tj - 0.2 && lt < tp - 0.3 ? rise(q('L5:لقدام', t), card(C.good, ICON.check, 'راسك لقدام شوية'), center(1580)) : '')
      + (lt > t10 - 0.3 ? rise(q('L7:10', t), ringHtml, 'position:absolute;left:90px;top:1300px') : '')
      + (lt > tp - 0.2 && h ? (() => { const sp = proj(c)(...h.soft); return label(clamp(sp[0] + 20, 300, 780), clamp(sp[1] + 270, 700, 1300), 'اضغط هنا', C.good, q('L6:واضغط', t), 'c'); })() : '');
  }

  // 6. prevent (L7): the room by day-lamp; a humidifier puffs mist, the hygrometer comes back to the green; a jar of petroleum jelly
  function humidifier(x, y, lt, on) {
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y, 120, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, x - 100, 0, x + 100, 0, '#C8D4E4', '#F4F8FC', '#B8C4D8'); ctx.beginPath(); ctx.moveTo(x - 90, y); ctx.quadraticCurveTo(x - 120, y - 160, x - 60, y - 280); ctx.lineTo(x + 60, y - 280); ctx.quadraticCurveTo(x + 120, y - 160, x + 90, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(88,174,255,.35)'; ctx.beginPath(); ctx.moveTo(x - 84, y - 20); ctx.quadraticCurveTo(x - 108, y - 110, x - 92, y - 150); ctx.lineTo(x + 92, y - 150); ctx.quadraticCurveTo(x + 108, y - 110, x + 84, y - 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8A96AA'; ctx.beginPath(); ctx.ellipse(x, y - 282, 60, 14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#3A4458'; ctx.beginPath(); ctx.ellipse(x, y - 286, 22, 7, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#912EE8'; ctx.beginPath(); ctx.arc(x, y - 210, 34, 0, TAU); ctx.fill(); kreti(ctx, x, y - 210, 52);
    if (on > 0) add(() => { const r = rng(2); for (let k = 0; k < 14; k++) { const u = (r() + lt * 0.4) % 1, sx = x + Math.sin(u * 5 + k) * 40 * u + (r() - 0.5) * 30; glow(sx, y - 300 - u * 340, 20 + u * 30, 'rgba(200,230,255,A)', 0.3 * on * Math.sin(u * Math.PI)); } });
  }
  function jar(x, y, s, open) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 110, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, -100, 0, 100, 0, 'rgba(220,230,240,.55)', 'rgba(255,255,255,.8)', 'rgba(200,210,224,.55)'); rr(ctx, -100, -170, 200, 170, 30); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, -150, 0, -10, '#FFF4CC', '#F0DC9A'); rr(ctx, -88, -150, 176, 140, 24); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(-56, -90, 12, 44, 0, 0, TAU); ctx.fill();
    const lift = E.out(clamp(open)); ctx.save(); ctx.translate(lift * 240, lift * 164); ctx.fillStyle = lin(ctx, -110, 0, 110, 0, '#2E6ACB', '#5A9AF0', '#2A5AB0'); rr(ctx, -108, -220, 216, 56, 16); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 4; for (let k = -90; k <= 90; k += 18) { ctx.beginPath(); ctx.moveTo(k, -214); ctx.lineTo(k, -170); ctx.stroke(); } ctx.restore();
    ctx.restore();
  }
  function sideTables() {
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(1350, FLOOR + 60, 220, 22, 0, 0, TAU); ctx.fill(); box(ctx, 1150, 1360, 400, 30, 10, '#6A4A34'); ctx.fillStyle = '#4A3424'; for (const lx of [1180, 1500]) ctx.fillRect(lx, 1390, 24, FLOOR + 60 - 1390);
    box(ctx, 340, 1460, 360, 26, 10, '#6A4A34'); ctx.fillStyle = '#4A3424'; for (const lx of [360, 660]) ctx.fillRect(lx, 1486, 20, FLOOR + 60 - 1486);
  }
  function prevent(lt, t) {
    const T0 = at('L8'), tr = at('L8:رطب') - T0, tf = at('L8:فازلين') - T0;
    const on = clamp((lt - tr + 0.4) / 0.6), hum = lerp(0.15, 0.5, E.inout(clamp((lt - tr) / 1.6))), op = clamp((lt - tf + 0.3) / 0.6);
    const c = camera([{ x: 400, y: 1150, z: 1.0 }, { t: tr + 0.3, x: 520, y: 1180, z: 1.15 }, { t: tf - 0.2, x: 700, y: 1100, z: 0.95 }, { t: tf + 0.5, x: 1300, y: 1500, z: 1.4 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { room(lt, { hum, heat: 0.8, noHygro: true });
      // a side table with the humidifier, and the jar on the floor-side table near the heater-free corner
      sideTables();
      humidifier(520, 1460, lt, on); moisture(clamp((hum - 0.1) * 1.6) * on, lt, 300, 900, 760, 1300);
      jar(1350, 1360, 0.8, op); if (op > 0.5) add(() => glow(1350, 1300, 160, 'rgba(255,240,180,A)', 0.12 * op));
    });
    film(lt, true); scrim(0.75);
    if (t > at('L9') - 0.35) return '';
    return (lt > tr - 0.2 && lt < tf - 0.3 ? rise(q('L8:رطب', t), card(C.water, ICON.drop, 'رطب هوى الغرفة'), center(1600)) : '')
      + (lt > tf - 0.3 ? rise(q('L8:فازلين', t), card(C.good, ICON.check, 'شوية فازلين داخل الأنف'), center(1600)) : '');
  }

  // 7. warning (L8): the room blurred and dimmed; a 20-minute ring fills in red; the emergency card
  function warning(lt, t) {
    const T0 = at('L9'), t20 = at('L9:20') - T0, tw = at('L9:بعد') - T0, te = at('L9:للطوارئ') - T0;
    const ring = clamp((lt - t20 + 0.2) / 1.4);
    const c = camera([{ x: 760, y: 1150, z: 1.05 }, { t: t20 + 0.3, x: 560, y: 1080, z: 1.15 }, { t: te + 0.3, x: 820, y: 1120, z: 1.0 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.filter = 'blur(6px)'; withCam(c, () => { room(lt, { hum: 0.3 }); head(HX, HY, HS, 0.25, {}); const ea = clamp((lt - te + 0.8) / 0.4); if (ea > 0) add(() => { const blue = Math.sin(lt * 9) > 0; glow(330, 700, 420, blue ? 'rgba(80,140,255,A)' : 'rgba(255,50,70,A)', 0.55 * ea); }); }); ctx.restore(); dim(0.45);
    add(() => { const pulse = 0.5 + 0.5 * Math.sin(lt * 5); glow(540, 1100, 700, 'rgba(255,60,80,A)', 0.12 * clamp((lt - te + 0.5) / 0.5) * pulse); });
    film(lt, false); scrim(0.7);
    if (t > at('L10') - 0.35) return '';
    const v = Math.round(20 * E.expo(ring));
    const ringHtml = `<div style="position:relative;width:420px;height:420px"><svg width="420" height="420" viewBox="0 0 420 420"><circle cx="210" cy="210" r="180" fill="rgba(8,10,16,.94)" stroke="rgba(255,255,255,.15)" stroke-width="22"/><circle cx="210" cy="210" r="180" fill="none" stroke="${C.bad}" stroke-width="22" stroke-linecap="round" stroke-dasharray="${(1131 * E.out(ring)).toFixed(1)} 1131" transform="rotate(-90 210 210)"/></svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-weight:900;font-size:200px;line-height:1;color:${C.bad}">${num(v)}</div><div style="font-weight:800;font-size:56px;color:#fff;direction:rtl">دقيقة</div></div></div>`;
    return (lt > t20 - 0.3 ? rise(q('L9:20', t), ringHtml, 'position:absolute;left:330px;top:640px') : '')
      + (lt > tw - 0.2 && lt < te - 0.3 ? rise(q('L9:بعد', t), card(C.heat, ICON.warn, 'أو بعد ضربة'), center(1160)) : '')
      + (lt > te - 0.3 ? rise(q('L9:للطوارئ', t), card(C.bad, ICON.hospital, 'روح للطوارئ'), center(1160)) : '');
  }

  // 8. the end (L9): the room calm, the heater low, the humidifier misting; the camera pulls back; the end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10');
    const c = camera([{ x: 820, y: 1100, z: 1.3 }, { t: 1.4, x: 760, y: 1120, z: 0.95 }, { t: Math.max(2.2, tk + 0.3), x: 760, y: 900, z: 1.1 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { room(lt, { hum: 0.55, heat: 0.7 }); sideTables(); humidifier(520, 1460, lt, 1); jar(1350, 1360, 0.8, 0); head(HX, HY, HS, 0.02, {}); });
    dim(clamp((t - at('L10:كريتيفيا') + 0.35) / 0.5) * 0.92); film(lt, true); scrim(0.6);
    return (t < at('L10:كريتيفيا') - 0.4 ? rise(q('L10:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا أهلك'), center(1590)) : '') + endCard((t - at('L10:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 860, y: 1010 }, draw: inside },
    { from: 'L2', enter: { type: 'pull', x: 540, y: 1000 }, draw: dry },
    { from: 'L3:والأنف', enter: { type: 'zoom', x: 560, y: 960 }, draw: macro },
    { from: 'L5', enter: { type: 'iris', x: 540, y: 1100 }, draw: rightWay },
    { from: 'L8', enter: { type: 'whipR' }, draw: prevent },
    { from: 'L9', enter: { type: 'dip' }, draw: warning },
    { from: 'L10', enter: { type: 'reveal', x: 200, y: 900 }, draw: end }
  ];
  CINE.scenes.forEach(z => { const d = z.draw; z.draw = (lt, t) => d(Math.max(0, lt), t); });
})();
