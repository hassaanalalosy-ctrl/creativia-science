// Reel: drying clothes in the room puts the water in the wall. 21 Dec 2026.
// Facts: one load of washing releases about 2 litres of water into the home (MEARU, Glasgow School of Art, via UPI; Platform Housing
// leaflet). Condensation forms on cold surfaces (windows, outside walls) and black mould follows; dry outside if you can, otherwise one
// room with the inner door closed and a window open (Centre for Sustainable Energy; Norwich City Council). Mould comes back while the
// moisture stays. Clothes dry in cold weather if the air is dry; near-saturated air (fog) stops evaporation (MetService blog).
// Keep anything that can burn 3 feet (about 1 m) from heaters (NFPA rule, mass.gov). Trend: cold foggy December mornings after the rain.
// Worlds: the living room at night with the rack → zoom: the laundry corner, two litres → morph: the room with visible vapour → pull:
// the wall corner, mould and the roller → whipU: the roof, sun then fog → iris: one room, door and window → whipR: the heater →
// reveal: the roof, the end card. Kreti: the print on the white T-shirt. Drawn only.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }).concat((() => { const l = keys[keys.length - 1]; return [{ t: Math.max(prev + 0.5, (l.t || 0) + 3), x: l.x + 30, y: l.y - 12, z: l.z * 1.05, ease: E.inout }]; })()), lt); };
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
  const DROP = 'M12 3 C12 3 5 11 5 15 a7 7 0 0 0 14 0 C19 11 12 3 12 3 Z', DOORI = 'M6 21 V3 H18 V21 M3 21 H21 M14.5 12 V12.5', WINO = 'M4 3 H20 V21 H4 Z M12 3 V21 M8 12 H4 M20 12 H16', FLAME = 'M12 3 C13 8 18 10 18 15 a6 6 0 0 1 -12 0 C6 12 8 11 9 8 C10 10 11 10 12 3 Z', SHIRT = 'M8 3 L3 6 L5 11 L7 10 V21 H17 V10 L19 11 L21 6 L16 3 C15 6 9 6 8 3 Z';

  // ---------------------------------------------------------------- clothes: each hangs from (x, y) = the rail; sway = shear, wet 0..1
  function hang(x, y, s, sway, f) { ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, sway, 1, 0, 0); ctx.scale(s, s); f(); ctx.restore(); }
  function hanger() { ctx.strokeStyle = '#B9BECC'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 4, 10, Math.PI * 0.9, Math.PI * 2.4); ctx.moveTo(4, 14); ctx.lineTo(0, 30); ctx.lineTo(-62, 58); ctx.moveTo(0, 30); ctx.lineTo(62, 58); ctx.stroke(); }
  const shirtPath = () => { const p = new Path2D(); p.moveTo(-34, 38); p.quadraticCurveTo(0, 66, 34, 38); p.lineTo(82, 56); p.lineTo(134, 142); p.lineTo(92, 168); p.lineTo(76, 144); p.quadraticCurveTo(72, 240, 82, 332); p.quadraticCurveTo(0, 346, -82, 332); p.quadraticCurveTo(-72, 240, -76, 144); p.lineTo(-92, 168); p.lineTo(-134, 142); p.lineTo(-82, 56); p.closePath(); return p; };
  const SP = shirtPath();
  function folds(w, y0, y1) { ctx.strokeStyle = 'rgba(0,0,0,.13)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (const [a, b] of [[-0.55, -0.4], [-0.1, -0.16], [0.42, 0.5]]) { ctx.beginPath(); ctx.moveTo(a * w, y0); ctx.quadraticCurveTo((a + b) / 2 * w + 10, (y0 + y1) / 2, b * w, y1); ctx.stroke(); } }
  function wetness(w, y0, y1, wet) { if (wet <= 0) return; ctx.fillStyle = lin(ctx, 0, y0, 0, y1, 'rgba(10,30,70,0)', `rgba(10,30,70,${0.5 * wet})`); ctx.fillRect(-w * 1.6, y0, w * 3.2, y1 - y0 + 20); }
  function shirt(x, y, s, cols, o = {}) { hang(x, y, s, o.sway || 0, () => { if (!o.line) hanger(); ctx.fillStyle = lin(ctx, -120, 0, 120, 60, ...cols); ctx.fill(SP); ctx.save(); ctx.clip(SP); folds(76, 160, 330); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-140, 40, 60, 320); wetness(90, 170, 340, o.wet || 0); ctx.restore(); ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-34, 38); ctx.quadraticCurveTo(0, 66, 34, 38); ctx.stroke(); if (o.print) { ctx.fillStyle = '#F4ECFF'; ctx.beginPath(); ctx.arc(0, 170, 46, 0, TAU); ctx.fill(); kreti(ctx, 0, 170, 74); } if (o.line) pegs(-60, 60, 52); drips(82, 336, o.wet || 0, o.lt || 0, x, o.floor ? (o.floor - y) / s : 700); }); }
  function pegs(a, b, y) { for (const px of [a, b]) box(ctx, px - 6, y - 26, 12, 40, 4, '#E8B86A'); }
  function towel(x, y, s, cols, o = {}) { hang(x, y, s, o.sway || 0, () => { ctx.fillStyle = lin(ctx, -80, 0, 80, 0, ...cols); ctx.beginPath(); ctx.moveTo(-76, -6); ctx.lineTo(76, -6); ctx.lineTo(80, 296); ctx.quadraticCurveTo(0, 308, -80, 296); ctx.closePath(); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-90, 214, 180, 12); ctx.fillRect(-90, 236, 180, 22); folds(70, 20, 300); wetness(80, 120, 300, o.wet || 0); ctx.restore(); if (o.line) pegs(-52, 52, 8); drips(76, 302, o.wet || 0, o.lt || 0, x + 7, o.floor ? (o.floor - y) / s : 700); }); }
  function pants(x, y, s, cols, o = {}) { hang(x, y, s, o.sway || 0, () => { const p = new Path2D(); p.moveTo(-66, -4); p.lineTo(66, -4); p.quadraticCurveTo(84, 180, 80, 384); p.lineTo(16, 388); p.lineTo(0, 130); p.lineTo(-16, 388); p.lineTo(-80, 384); p.quadraticCurveTo(-84, 180, -66, -4); p.closePath(); ctx.fillStyle = lin(ctx, -80, 0, 80, 0, ...cols); ctx.fill(p); ctx.save(); ctx.clip(p); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(-90, -4, 180, 26); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-46, 60); ctx.lineTo(-52, 384); ctx.moveTo(46, 60); ctx.lineTo(52, 384); ctx.stroke(); wetness(90, 200, 390, o.wet || 0); ctx.restore(); if (o.line) pegs(-44, 44, 8); drips(70, 388, o.wet || 0, o.lt || 0, x + 3, o.floor ? (o.floor - y) / s : 700); }); }
  function drips(w, y0, wet, lt, seed, floor) { if (wet < 0.4) return; const r = rng(Math.floor(seed) + 3); for (let k = 0; k < 3; k++) { const px = (r() * 2 - 1) * w * 0.8, ph = r(), u = (lt * 0.8 + ph) % 1, hangU = clamp(u / 0.4), fall = clamp((u - 0.4) / 0.6); const y = y0 + (floor - y0) * fall * fall; ctx.fillStyle = 'rgba(150,215,255,.95)'; ctx.beginPath(); ctx.ellipse(px, y + 4, 5 * hangU, 8 * hangU + fall * 5, 0, 0, TAU); ctx.fill(); } }
  const BLUE = ['#5C9BE6', '#3F7DCC', '#2C5FA8'], WHITE = ['#FFFFFF', '#E6E9F4', '#C2C8DC'], RED = ['#E8736A', '#D0504C', '#A83A3C'], NAVY = ['#51618E', '#3C4A74', '#2A3558'], GREEN = ['#7FC7A0', '#5AAB82', '#3E8463'];
  // the folding rack: rail from x-330 to x+330 at y, feet on the floor
  function rack(x, y, floor, lt, wet, o = {}) {
    ctx.fillStyle = 'rgba(0,0,0,.38)'; ctx.beginPath(); ctx.ellipse(x, floor + 6, 400, 22, 0, 0, TAU); ctx.fill();
    if (wet > 0.3) { ctx.fillStyle = `rgba(120,190,240,${0.3 * wet})`; for (const [dx, w] of [[-220, 70], [10, 90], [210, 64]]) { ctx.beginPath(); ctx.ellipse(x + dx, floor + 10, w, 10, 0, 0, TAU); ctx.fill(); } }
    ctx.lineCap = 'round'; const legs = (c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + sx * 330, y); ctx.lineTo(x + sx * 330 - 60, floor); ctx.moveTo(x + sx * 330, y); ctx.lineTo(x + sx * 330 + 60, floor); ctx.stroke(); } }; legs('#6E7488', 15); legs('#C4C9D8', 7);
    ctx.strokeStyle = '#8A90A4'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 330 + 36, floor - 190); ctx.lineTo(x + 330 + 36, floor - 190); ctx.stroke();
    ctx.strokeStyle = '#6E7488'; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(x - 345, y); ctx.lineTo(x + 345, y); ctx.stroke(); ctx.strokeStyle = '#E2E6F0'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - 345, y - 3); ctx.lineTo(x + 345, y - 3); ctx.stroke();
    const sw = k => Math.sin(lt * 1.3 + k) * 0.018 + (o.sway || 0) * (1 + 0.4 * Math.sin(lt * 4 + k)); const p = { wet, lt, floor };
    pants(x - 246, y, 0.98, NAVY, { ...p, sway: sw(0) }); shirt(x - 66, y, 1.0, BLUE, { ...p, sway: sw(1) }); shirt(x + 138, y, 1.0, WHITE, { ...p, sway: sw(2), print: 1 }); towel(x + 276, y, 0.86, RED, { ...p, sway: sw(3) });
  }

  // ---------------------------------------------------------------- the living room at night (world -400..1500 x 0..2000)
  const FL = 1500;
  const ROOM = layer(1900, 2100, g => {
    g.fillStyle = lin(g, 0, 0, 0, FL, '#5A5470', '#7C6C78', '#94786E'); g.fillRect(0, 0, 1900, FL); const r = rng(8);
    for (let k = 0; k < 1500; k++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,240,220' : '20,10,30'},${r() * 0.05})`; g.fillRect(r() * 1900, r() * FL, 4 + r() * 14, 3); }
    g.fillStyle = lin(g, 0, 0, 0, 120, 'rgba(20,14,34,.6)', 'rgba(20,14,34,0)'); g.fillRect(0, 0, 1900, 120);
    g.fillStyle = '#E4D8CC'; g.fillRect(0, FL - 44, 1900, 44); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, FL - 46, 1900, 4);
    // tiled floor in perspective
    g.fillStyle = lin(g, 0, FL, 0, 2100, '#6E5C58', '#3E3236'); g.fillRect(0, FL, 1900, 600); g.strokeStyle = 'rgba(255,240,220,.13)'; g.lineWidth = 3; for (let k = -16; k <= 16; k++) { g.beginPath(); g.moveTo(950 + k * 110, FL); g.lineTo(950 + k * 260, 2100); g.stroke(); } for (let k = 0, y = FL; y < 2100; k++) { g.beginPath(); g.moveTo(0, y); g.lineTo(1900, y); g.stroke(); y += 34 + k * 20; }
    // the rug
    g.fillStyle = '#7E2A3A'; g.beginPath(); g.moveTo(430, FL + 56); g.lineTo(1470, FL + 56); g.lineTo(1610, FL + 260); g.lineTo(290, FL + 260); g.closePath(); g.fill(); g.strokeStyle = '#E2B871'; g.lineWidth = 8; g.beginPath(); g.moveTo(462, FL + 74); g.lineTo(1438, FL + 74); g.lineTo(1556, FL + 240); g.lineTo(344, FL + 240); g.closePath(); g.stroke(); g.fillStyle = '#E2B871'; for (let k = 0; k < 9; k++) { const cx = 510 + k * 110; g.beginPath(); g.moveTo(cx, FL + 122); g.lineTo(cx + 36, FL + 157); g.lineTo(cx, FL + 192); g.lineTo(cx - 36, FL + 157); g.closePath(); g.fill(); } });
  // outside through the window: a cold blue night over the city
  const NIGHT = layer(440, 560, g => { g.fillStyle = lin(g, 0, 0, 0, 560, '#0A1536', '#1D3A6E', '#4A6E9E'); g.fillRect(0, 0, 440, 560); const r = rng(6); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; g.beginPath(); g.arc(r() * 440, r() * 300, 1 + r() * 1.8, 0, TAU); g.fill(); } g.fillStyle = '#101C3A'; for (let x = 0; x < 440;) { const w = 50 + r() * 60, h = 90 + r() * 140; g.fillRect(x, 560 - h, w, h); for (let y = 574 - h; y < 540; y += 26) for (let xx = x + 10; xx < x + w - 12; xx += 20) if (r() > 0.7) { g.fillStyle = 'rgba(255,205,130,.8)'; g.fillRect(xx, y, 8, 11); g.fillStyle = '#101C3A'; } x += w + 4; } });
  const WX = 20, WY = 620, WW = 380, WH = 500; // the window opening in world units
  const BEADS = (() => { const r = rng(77), a = []; for (let k = 0; k < 230; k++) a.push([r(), r(), 2.5 + r() * r() * 11, r()]); return a; })();
  function beads(x, y, w, h, q, lt, organic) { // drops growing on a cold surface
    for (const [u, v, s, d] of BEADS) { const e = organic ? Math.hypot((u - 0.42) / 0.58, (v - 0.45) / 0.55) + 0.22 * Math.sin(u * 17 + v * 11) : 0; if (e > 1) continue; const g = clamp(q * 1.8 - d * 0.8) * (organic ? clamp((1 - e) * 3) : 1); if (g <= 0.05) continue; const slide = s > 8 ? Math.max(0, lt * 26 * (s / 10) - d * 30) % (h * (1 - v) + 1) : 0; const px = x + u * w, py = y + v * h + slide, R = s * g; if (py > y + h - 6) continue;
      if (slide > 6) { ctx.strokeStyle = 'rgba(210,235,255,.28)'; ctx.lineWidth = R * 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py - Math.min(slide, 90)); ctx.lineTo(px, py); ctx.stroke(); }
      ctx.fillStyle = 'rgba(120,180,230,.75)'; ctx.beginPath(); ctx.ellipse(px, py, R, R * 1.15, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(px - R * 0.3, py - R * 0.4, R * 0.28, 0, TAU); ctx.fill(); } }
  function win(o = {}) { // o.fog 0..1 beads, o.open 0..1 the sash slides
    box(ctx, WX - 34, WY - 34, WW + 68, WH + 68, 10, '#EDE4DA'); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(WX - 6, WY - 6, WW + 12, WH + 12); ctx.drawImage(NIGHT, WX, WY, WW, WH);
    const half = WW / 2, op = (o.open || 0) * (half - 20); const sash = (x) => { ctx.fillStyle = 'rgba(160,200,240,.16)'; ctx.fillRect(x, WY, half, WH); if (o.fog) { ctx.save(); ctx.beginPath(); ctx.rect(x, WY, half, WH); ctx.clip(); ctx.fillStyle = `rgba(200,222,240,${0.34 * o.fog})`; ctx.fillRect(x, WY, half, WH); ctx.translate(x - WX, 0); beads(WX, WY, half, WH, o.fog, o.lt || 0); ctx.restore(); } ctx.strokeStyle = '#D6DAE2'; ctx.lineWidth = 16; ctx.strokeRect(x + 8, WY + 8, half - 16, WH - 16); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(x + 30, WY + 200); ctx.lineTo(x + 120, WY + 20); ctx.lineTo(x + 150, WY + 20); ctx.lineTo(x + 30, WY + 270); ctx.fill(); };
    sash(WX + half); sash(WX + op); box(ctx, WX - 50, WY + WH + 24, WW + 100, 30, 8, '#F6EEE4'); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(WX - 40, WY + WH + 54, WW + 80, 10); }
  function damp(x, y, R, q) { if (q <= 0) return; const r = rng(12); for (let k = 0; k < 22; k++) { const a = r() * TAU, d = Math.sqrt(r()) * R * 0.75, rb = R * (0.35 + r() * 0.4) * E.out(q), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 1.1; const g = ctx.createRadialGradient(px, py, 0, px, py, rb); g.addColorStop(0, `rgba(58,44,42,${0.17 * q})`); g.addColorStop(0.6, `rgba(58,44,42,${0.1 * q})`); g.addColorStop(1, 'rgba(58,44,42,0)'); ctx.fillStyle = g; ctx.fillRect(px - rb, py - rb, rb * 2, rb * 2); } }
  function lamp(x, on = 1) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, FL + 8, 74, 12, 0, 0, TAU); ctx.fill(); box(ctx, x - 6, 860, 12, FL - 860, 4, '#4A3A34'); box(ctx, x - 60, FL - 12, 120, 16, 8, '#4A3A34'); ctx.fillStyle = lin(ctx, 0, 700, 0, 870, '#FFE9BE', '#FFC878'); ctx.beginPath(); ctx.moveTo(x - 60, 700); ctx.lineTo(x + 60, 700); ctx.lineTo(x + 104, 870); ctx.lineTo(x - 104, 870); ctx.closePath(); ctx.fill(); add(() => { glow(x, 800, 620, 'rgba(255,190,110,A)', 0.42 * on); glow(x, 880, 260, 'rgba(255,220,160,A)', 0.3 * on); }); }
  // rising vapour: from the clothes (x0..x1, y) up and to the left, q = how visible
  function vapour(lt, x0, x1, y, q, o = {}) { if (q <= 0) return; const r = rng(31), tx = o.tx !== undefined ? o.tx : x0 - 200, ty = o.ty || 640, N = o.n || 90; add(() => { for (let k = 0; k < N; k++) { const a = r(), b = r(), c = r(), ph = r(), u = (lt * (0.16 + 0.1 * c) + ph) % 1; const sx = o.mouths ? o.mouths[k % o.mouths.length] + (a - 0.5) * 36 : lerp(x0, x1, a), sy = o.mouths ? y : y + b * 260, ex = tx + (b - 0.5) * (o.spread || 360), ey = ty + (c - 0.5) * (o.spreadY || 420); const m = E.inout(u), px = lerp(sx, ex, m) + Math.sin(u * 7 + k * 1.7) * (40 + 40 * c), py = lerp(sy, ey, u) - Math.sin(u * Math.PI) * (60 + 180 * a); const al = Math.sin(u * Math.PI) * q; glow(px, py, 90 + 70 * c, 'rgba(110,200,255,A)', (o.g || 0.034) * al); ctx.fillStyle = `rgba(200,242,255,${0.42 * al})`; ctx.beginPath(); ctx.arc(px, py, 1.6 + 1.6 * c, 0, TAU); ctx.fill(); } }); }
  const bgRoom = () => { ctx.fillStyle = '#2A2230'; ctx.fillRect(-900, -400, 2900, 2900); ctx.fillStyle = '#3E3236'; ctx.fillRect(-900, 2090, 2900, 700); ctx.drawImage(ROOM, -400, 0); };

  // 1. hook (L0): the wet clothes in the warm room; pan to the cold window and the damp patch spreading on the wall
  function hook(lt, t) {
    const T0 = at('L0'), tm = at('L0:المي') - T0, tw = at('L0:بالحايط') - T0;
    const wq = 0.35 + 0.65 * clamp((lt - tm + 0.3) / 1.3);
    const c = camera([{ x: 590, y: 1040, z: 1.3 }, { t: Math.max(0.6, tm - 0.1), x: 530, y: 1040, z: 1.12 }, { t: tw + 0.5, x: 490, y: 1040, z: 1.03 }], lt);
    ctx.fillStyle = '#2A2230'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { bgRoom(); lamp(1130); damp(560, 720, 250, wq); win({ fog: 0.35 + 0.65 * wq, lt });
      ctx.save(); beads(440, 590, 300, 340, wq * 0.95, lt, true); ctx.restore(); rack(790, 960, FL + 80, lt, 1); vapour(lt + 3, 520, 1040, 1000, 0.35, { tx: 300, n: 40 }); });
    film(lt, true); scrim(0.75);
    if (t > at('L1') - 0.45) return '';
    const p = proj(c), [x, y] = p(205, 1290);
    return lt > tw - 0.15 ? label(clamp(x, 250, 760), clamp(y, 1180, 1640), 'وماكو تسريب!', C.bad, q('L0:بالحايط', t), 'c') : '';
  }

  // 2. two litres (L1): the laundry corner, the washing machine, the basket; two bottles fill, then empty into the air
  const LAUN = layer(1500, 2100, g => { g.fillStyle = lin(g, 0, 0, 0, 1720, '#1E3A4E', '#3C6A78'); g.fillRect(0, 0, 1500, 1720); g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = 4; for (let y = 40; y < 1720; y += 110) { g.beginPath(); g.moveTo(0, y); g.lineTo(1500, y); g.stroke(); for (let x = 0; x < 1500; x += 110) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 110); g.stroke(); } }
    // the tiled floor and the machine
    g.fillStyle = '#3A3E4A'; g.fillRect(0, 1720, 1500, 380); g.strokeStyle = 'rgba(255,255,255,.12)'; for (let q = -12; q < 13; q++) { g.beginPath(); g.moveTo(750 + q * 110, 1720); g.lineTo(750 + q * 220, 2100); g.stroke(); } for (const yy of [1722, 1770, 1850, 1970]) { g.beginPath(); g.moveTo(0, yy); g.lineTo(1500, yy); g.stroke(); }
    g.save(); g.translate(0, 460); g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(1095, 1264, 250, 16, 0, 0, TAU); g.fill();
    g.fillStyle = lin(g, 860, 0, 1330, 0, '#F4F6FA', '#C6CCD8'); g.beginPath(); g.roundRect(860, 660, 470, 600, 26); g.fill(); g.fillStyle = '#AEB6C6'; g.fillRect(860, 750, 470, 5); g.fillStyle = '#5A6278'; g.beginPath(); g.arc(1240, 706, 26, 0, TAU); g.fill(); g.fillStyle = '#7FE0FF'; g.beginPath(); g.roundRect(900, 688, 130, 36, 8); g.fill(); g.fillStyle = '#8E96A8'; g.beginPath(); g.arc(1095, 990, 184, 0, TAU); g.fill(); g.fillStyle = lin(g, 0, 830, 0, 1150, '#1A2A40', '#3E5E80'); g.beginPath(); g.arc(1095, 990, 146, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(1040, 920, 60, 30, -0.7, 0, TAU); g.fill(); g.restore();
    // the counter
    g.fillStyle = lin(g, 0, 1336, 0, 1720, '#7A563A', '#4A3222'); g.fillRect(0, 1336, 836, 384); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 1336, 836, 16); g.fillStyle = '#2A1C14'; g.fillRect(0, 1690, 836, 30); for (const x of [250, 545]) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, 1352, 6, 338); g.fillStyle = '#D8C49A'; g.fillRect(x - 34, 1400, 10, 60); } g.fillStyle = lin(g, 0, 1240, 0, 1330, '#D9B98C', '#A67C4E'); g.fillRect(0, 1240, 850, 96); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 1240, 850, 7); });
  function bottle(x, base, lev, lt, cap) { const w = 150, h = 430, y = base - h; ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, base + 2, 100, 13, 0, 0, TAU); ctx.fill(); const p = new Path2D(); p.moveTo(x - 28, y); p.lineTo(x + 28, y); p.lineTo(x + 28, y + 50); p.quadraticCurveTo(x + w / 2, y + 90, x + w / 2, y + 150); p.lineTo(x + w / 2, base - 18); p.quadraticCurveTo(x + w / 2, base, x + w / 2 - 18, base); p.lineTo(x - w / 2 + 18, base); p.quadraticCurveTo(x - w / 2, base, x - w / 2, base - 18); p.lineTo(x - w / 2, y + 150); p.quadraticCurveTo(x - w / 2, y + 90, x - 28, y + 50); p.closePath();
    ctx.fillStyle = 'rgba(200,230,250,.2)'; ctx.fill(p); ctx.save(); ctx.clip(p); const ly = base - lev * (h - 80); ctx.fillStyle = lin(ctx, 0, ly, 0, base, '#7CC4FF', '#2F7FD8'); ctx.beginPath(); ctx.moveTo(x - w, base); for (let k = -10; k <= 10; k++) ctx.lineTo(x + k * 10, ly + Math.sin(k * 0.6 + lt * 5) * 5 * clamp(lev * 6)); ctx.lineTo(x + w, base); ctx.closePath(); if (lev > 0.01) ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - w / 2 + 16, y + 130, 14, h - 170); ctx.restore(); ctx.strokeStyle = 'rgba(230,245,255,.85)'; ctx.lineWidth = 5; ctx.stroke(p); if (cap) box(ctx, x - 34, y - 34, 68, 40, 8, '#4FA0F0'); ctx.strokeStyle = '#4FA0F0'; ctx.lineWidth = cap ? 1 : 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 32, y); ctx.lineTo(x + 32, y); ctx.stroke(); }
  function litres(lt, t) {
    const T0 = at('L1'), t2 = at('L1:لترين') - T0, td = at('L1:تنشف') - T0, tw = at('L1:يروح') - T0;
    const f = lt < td ? E.inout(clamp((lt - 0.5) / Math.max(0.8, t2 - 0.3))) : 1 - 0.92 * E.inout(clamp((lt - td + 0.1) / 1.6));
    const c = camera([{ x: 895, y: 1420, z: 1.5 }, { t: Math.max(0.9, t2 - 0.4), x: 560, y: 1130, z: 1.05 }, { t: t2 + 0.6, x: 500, y: 1100, z: 1.2 }, { t: tw + 0.2, x: 540, y: 1060, z: 1.0 }], lt);
    ctx.fillStyle = '#16303E'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = '#1E3A4E'; ctx.fillRect(-900, -300, 3000, 1600); ctx.fillStyle = '#2E2018'; ctx.fillRect(-900, 1330, 3000, 1300); ctx.drawImage(LAUN, -200, 0);
      ctx.save(); ctx.translate(895, 1450); ctx.rotate(lt * 2.2); ctx.beginPath(); ctx.arc(0, 0, 140, 0, TAU); ctx.clip(); [[BLUE[1], 0], [RED[1], 2.1], [WHITE[1], 4.2]].forEach(([col, a]) => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 66, Math.sin(a) * 66, 70, 44, a + 0.6, 0, TAU); ctx.fill(); }); ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.ellipse(850, 1380, 56, 26, -0.7, 0, TAU); ctx.fill();
      add(() => { glow(480, 800, 560, 'rgba(160,220,255,A)', 0.22); });
      bottle(330, 1240, f, lt, lt < td); bottle(540, 1240, f, lt + 1, lt < td);
      const ev = clamp((lt - td) / 0.6); vapour(lt, 330, 620, 806, ev, { mouths: [330, 540], tx: 450, ty: 300, spread: 700, spreadY: 200, n: 70 }); });
    film(lt, false); scrim(0.75);
    if (t > at('L2') - 0.3) return '';
    const p = proj(c), [x] = p(435, 0), v = (2 * E.expo(clamp((lt - t2 + 0.35) / 0.8)));
    return (lt > t2 - 0.35 && lt < td + 0.1 ? rise(q('L1:لترين', t), `<div style="display:flex;align-items:baseline;gap:20px;direction:rtl;padding:4px 40px;border-radius:40px;background:rgba(6,14,26,.94);border:3px solid ${C.water};box-shadow:0 0 50px ${C.water}55"><div style="font-weight:900;font-size:170px;line-height:1.05;color:${C.water}">${num(v >= 1.95 ? '2' : v.toFixed(1))}</div><div style="font-weight:800;font-size:60px;color:#fff">لتر</div></div>`, `position:absolute;top:1430px;left:${clamp(x, 330, 740)}px;translate:-50% 0`) : '')
      + (lt > td + 0.1 ? label(380, 1540, 'راح للهوى', C.cool, q('L1:يروح', t), 'c') : '');
  }

  // 3. the invisible vapour (L2-L3): the same room seen as if vapour glowed; it drifts to the cold window and turns back to water
  function journey(lt, t) {
    const T0 = at('L2'), ti = at('L2:ما') - T0, t3 = at('L3') - T0, tw = at('L3:للشباك') - T0, tl = at('L3:الحايط') - T0, tr = at('L3:يرجع') - T0;
    const see = lt < ti ? 1 : lt < t3 - 0.1 ? 1 - 0.8 * clamp((lt - ti) / 0.4) : clamp(0.2 + (lt - t3 + 0.1) / 0.5), cond = clamp((lt - tw + 0.1) / 2.0);
    const c = camera([{ x: 820, y: 1120, z: 1.3 }, { t: 0.9, x: 640, y: 1040, z: 0.98 }, { t: t3, x: 520, y: 1000, z: 1.05 }, { t: tw + 0.5, x: 260, y: 835, z: 1.45 }, { t: tl + 0.5, x: 410, y: 835, z: 1.48 }, { t: tr + 0.5, x: 380, y: 830, z: 1.58 }], lt);
    ctx.fillStyle = '#1A1628'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { bgRoom(); lamp(1130, 0.6); ctx.fillStyle = 'rgba(14,16,40,.42)'; ctx.fillRect(-900, -400, 2900, 2900);
      add(() => { glow(1000, 900, 800, 'rgba(255,150,80,A)', 0.16); glow(210, 870, 620, 'rgba(90,170,255,A)', 0.3); });
      damp(560, 760, 250, clamp((lt - tl + 0.3) / 1.4)); win({ fog: cond, lt: lt - tw }); beads(434, 600, 300, 340, clamp((lt - tl + 0.2) / 1.5), lt - tl, true);
      rack(790, 960, FL + 80, lt, 0.5); vapour(lt + 5, 520, 1040, 980, see, { tx: 260, ty: 820, n: 130 }); });
    film(lt, false); scrim(0.75);
    if (t > at('L4') - 0.35) return '';
    return (lt > 0.2 && lt < t3 - 0.15 ? label(540, 1600, 'بخار المي', C.cool, q('L2:بخار', t), 'c') : '')
      + (lt > tw - 0.1 && lt < tr - 0.15 ? rise(q('L3:للشباك', t), card(C.cool, ICON.thermo, 'سطح بارد'), 'position:absolute;top:1540px;left:340px;translate:-50% 0') : '')
      + (lt > tr - 0.15 ? rise(q('L3:يرجع', t), card(C.water, DROP, 'البخار رجع مي'), 'position:absolute;top:1540px;left:340px;translate:-50% 0') : '');
  }

  // 4. the corner (L4-L5): the wall stays wet, black mould grows; a roller paints over it, and it comes back
  const PLAST = layer(1700, 2300, g => { g.fillStyle = lin(g, 0, 0, 1700, 600, '#B9AEA8', '#D9CEC4', '#C6B8AC'); g.fillRect(0, 0, 1700, 2300); const r = rng(44); for (let k = 0; k < 2600; k++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,250,240' : '60,40,50'},${r() * 0.07})`; g.beginPath(); g.ellipse(r() * 1700, r() * 2300, 4 + r() * 26, 2 + r() * 6, r() * 3, 0, TAU); g.fill(); }
    // the side wall (a corner at x 330), the ceiling line
    g.fillStyle = lin(g, 0, 0, 330, 0, '#6E6570', '#8E8288'); g.fillRect(0, 0, 330, 2300); g.fillStyle = lin(g, 330, 0, 470, 0, 'rgba(30,20,40,.45)', 'rgba(30,20,40,0)'); g.fillRect(330, 0, 140, 2300); g.fillStyle = '#EDE6DE'; g.fillRect(330, 1760, 1400, 90); g.fillStyle = '#A89EA0'; g.beginPath(); g.moveTo(330, 1760); g.lineTo(0, 1900); g.lineTo(0, 2000); g.lineTo(330, 1850); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(330, 1754, 1400, 6); g.fillStyle = '#3E3236'; g.beginPath(); g.moveTo(330, 1850); g.lineTo(1700, 1850); g.lineTo(1700, 2300); g.lineTo(0, 2300); g.lineTo(0, 2000); g.fill(); });
  const MOLD = (() => { const r = rng(91), a = [], cs = [[260, 760, 1], [330, 960, 0.9], [220, 1130, 0.8], [470, 840, 0.7], [540, 1030, 0.55], [400, 1210, 0.7], [230, 1230, 0.7]]; for (const [cx, cy, s] of cs) for (let k = 0; k < 70; k++) { const an = r() * TAU, d = Math.pow(r(), 0.8) * 150 * s; a.push([Math.max(140, cx + Math.cos(an) * d), cy + 110 + Math.sin(an) * d, 3 + r() * 15 * s * (1 - d / 240), clamp(d / 170 * 0.6 + (1 - s) * 0.6 + r() * 0.15)]); } return a; })();
  function mould(q2, dimv = 1) { for (const [x, y, s, d] of MOLD) { const g = clamp(q2 * 1.7 - d * 0.8); if (g <= 0) continue; ctx.fillStyle = `rgba(44,54,40,${0.25 * dimv})`; ctx.beginPath(); ctx.arc(x, y, s * g * 2, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(20,24,20,${0.86 * dimv})`; ctx.beginPath(); ctx.arc(x, y, s * g, 0, TAU); ctx.fill(); } }
  function roller(x, y) { ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#8A90A4'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(130, 0); ctx.lineTo(166, 0); ctx.lineTo(166, 120); ctx.lineTo(20, 160); ctx.lineTo(20, 230); ctx.stroke(); box(ctx, -2, 220, 44, 210, 18, '#D8483E'); box(ctx, 6, 400, 28, 900, 8, '#C9A06A'); ctx.fillStyle = lin(ctx, 0, -44, 0, 44, '#FFFFFF', '#F2EEE8', '#BDB4AE'); rr(ctx, -130, -44, 260, 88, 20); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.1)'; ctx.lineWidth = 3; for (let k = -5; k <= 5; k++) { ctx.beginPath(); ctx.moveTo(k * 23, -40); ctx.lineTo(k * 23 + 6, 40); ctx.stroke(); } ctx.restore(); }
  function corner(lt, t) {
    const T0 = at('L4'), tm = at('L4:عفن') - T0, tp = at('L5:تصبغه') - T0, tb = at('L5:يرجع') - T0, ta = at('L5:بالهوى') - T0;
    const grow = E.out(clamp((lt - tm + 0.9) / 1.6)), pq = clamp((lt - tp + 0.5) / Math.max(0.9, tb - tp + 0.4)), back = E.out(clamp((lt - tb) / 1.2));
    const c = camera([{ x: 420, y: 1080, z: 1.5 }, { t: 0.9, x: 520, y: 1080, z: 1.12 }, { t: tm + 0.6, x: 430, y: 1040, z: 1.42 }, { t: tp + 0.3, x: 560, y: 1080, z: 1.0 }, { t: tb + 0.5, x: 440, y: 1050, z: 1.3 }, { t: ta + 0.6, x: 560, y: 1060, z: 1.02 }], lt);
    ctx.fillStyle = '#8E8288'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = '#6E6570'; ctx.fillRect(-900, -300, 1000, 2900); ctx.fillStyle = '#C6B8AC'; ctx.fillRect(1400, -300, 900, 2060); ctx.fillStyle = '#3E3236'; ctx.fillRect(-900, 1850, 3200, 900); ctx.drawImage(PLAST, -200, 0);
      damp(300, 1000, 420, 1); damp(260, 1350, 260, 0.9); ctx.save(); ctx.beginPath(); ctx.rect(136, 560, 900, 1190); ctx.clip(); beads(136, 680, 700, 900, 0.9, lt * 0.6, true); mould(grow); ctx.restore();
      if (pq > 0) { // two strokes of fresh paint: down the left, up the right
        const s1 = clamp(pq * 2), s2 = clamp(pq * 2 - 1); ctx.fillStyle = '#F4EFE8'; const y0 = 700, y1 = 1480; ctx.beginPath(); ctx.roundRect(140, y0, 270, Math.max(1, (y1 - y0) * s1), 18); ctx.fill(); if (s2 > 0) { const yy = y1 - (y1 - y0) * s2; ctx.beginPath(); ctx.roundRect(396, yy, 270, y1 - yy, 18); ctx.fill(); }
        ctx.save(); ctx.beginPath(); ctx.rect(140, y0, 530, y1 - y0); ctx.clip(); if (back > 0) { damp(300, 1000, 420, back * 0.6); mould(back * 0.95, clamp(back * 1.6)); } ctx.restore();
        const rx = s2 > 0 ? 531 : 275, ry = s2 > 0 ? y1 - (y1 - y0) * s2 : y0 + (y1 - y0) * s1, off = E.in(clamp((lt - tb + 0.1) / 0.5)) * 1500; roller(rx + off, ry + 10); }
      vapour(lt + 4, 700, 1100, 900, clamp((lt - ta + 0.3) / 0.6), { tx: 380, ty: 900, spread: 700, spreadY: 800, n: 90, g: 0.02 });
      add(() => glow(1000, 600, 900, 'rgba(255,190,120,A)', 0.16)); });
    film(lt, true); scrim(0.78);
    if (t > at('L6') - 0.25) return '';
    return (lt > tm - 0.15 && lt < tp - 0.5 ? rise(q('L4:عفن', t), card(C.bad, ICON.warn, 'عفن أسود'), center(1600)) : '')
      + (lt > tb + 0.45 && lt < ta - 0.1 ? rise((lt - tb - 0.45) / 0.35, card(C.bad, ICON.swap, 'رجع من جديد'), center(1600)) : '')
      + (lt > ta - 0.1 ? rise(q('L5:بالهوى', t), card(C.cool, DROP, 'السبب: رطوبة الهوى'), center(1600)) : '');
  }

  // 5. the roof (L6): a cold sunny morning, the clothes on the line in the breeze; then the fog rolls in and they stay wet
  const RSKY = layer(1900, 1500, g => { g.fillStyle = lin(g, 0, 0, 0, 1500, '#2E6FB8', '#7FB6E4', '#FFE3BC'); g.fillRect(0, 0, 1900, 1500); });
  const RCITY = layer(1900, 520, g => { const r = rng(17); g.fillStyle = '#8FA2BE'; for (let x = -20; x < 1900;) { const w = 60 + r() * 110, h = 90 + r() * 170; g.fillRect(x, 400 - h, w, h + 120); x += w + 6; } g.fillStyle = '#6E86AC'; g.beginPath(); g.arc(1300, 270, 90, Math.PI, 0); g.fill(); g.fillRect(1210, 270, 180, 250); g.fillRect(1430, 60, 30, 460); g.beginPath(); g.moveTo(1424, 64); g.lineTo(1445, 0); g.lineTo(1466, 64); g.fill(); g.fillStyle = '#B08E74'; for (let x = 0; x < 1900;) { const w = 120 + r() * 130, h = 110 + r() * 110; g.fillStyle = r() > 0.5 ? '#B08E74' : '#9C7C68'; g.fillRect(x, 520 - h, w, h); g.fillStyle = 'rgba(50,40,60,.55)'; for (let yy = 536 - h; yy < 500; yy += 44) for (let xx = x + 16; xx < x + w - 20; xx += 38) g.fillRect(xx, yy, 16, 22); x += w + 8; } });
  const ROOF = layer(1900, 1000, g => { g.fillStyle = lin(g, 0, 0, 0, 200, '#D8B48E', '#B88E6C'); g.fillRect(0, 0, 1900, 200); g.strokeStyle = 'rgba(90,50,30,.25)'; g.lineWidth = 3; for (let y = 24; y < 200; y += 34) { g.beginPath(); g.moveTo(0, y); g.lineTo(1900, y); g.stroke(); for (let x = ((y / 34 | 0) & 1) * 40; x < 1900; x += 80) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 34); g.stroke(); } } g.fillStyle = '#EAD0AE'; g.fillRect(0, 0, 1900, 24); g.fillStyle = lin(g, 0, 200, 0, 1000, '#C9AE92', '#8A7260'); g.fillRect(0, 200, 1900, 800); g.strokeStyle = 'rgba(80,50,40,.2)'; for (let k = -14; k <= 14; k++) { g.beginPath(); g.moveTo(950 + k * 120, 200); g.lineTo(950 + k * 270, 1000); g.stroke(); } for (let k = 0, y = 200; y < 1000; k++) { g.beginPath(); g.moveTo(0, y); g.lineTo(1900, y); g.stroke(); y += 40 + k * 24; } });
  function tank(x, y) { ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 120, 16, 0, 0, TAU); ctx.fill(); box(ctx, x - 90, y - 60, 14, 64, 3, '#6A6E7C'); box(ctx, x + 76, y - 60, 14, 64, 3, '#6A6E7C'); ctx.fillStyle = lin(ctx, x - 110, 0, x + 110, 0, '#E8ECF2', '#B8C0CE', '#8A92A4'); rr(ctx, x - 110, y - 250, 220, 195, 24); ctx.fill(); ctx.strokeStyle = 'rgba(60,70,90,.3)'; ctx.lineWidth = 4; for (const k of [-190, -150, -110]) { ctx.beginPath(); ctx.moveTo(x - 110, y + k); ctx.lineTo(x + 110, y + k); ctx.stroke(); } }
  function roof(lt, o = {}) {
    const fog = o.fog || 0, wind = 1 - fog; ctx.drawImage(RSKY, -400, -100); add(() => glow(980, 860, 620, 'rgba(255,214,140,A)', 0.4 * (1 - fog))); ctx.fillStyle = `rgba(255,252,236,${1 - fog * 0.8})`; ctx.beginPath(); ctx.arc(980, 800, 62, 0, TAU); ctx.fill();
    ctx.drawImage(RCITY, -400, 760); if (fog) { ctx.fillStyle = `rgba(206,214,224,${0.86 * fog})`; ctx.fillRect(-900, -400, 3000, 1700); }
    ctx.drawImage(ROOF, -400, 1240); tank(1090, 1480);
    // the line and its two posts
    for (const px of [20, 1230]) { ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(px + 30, 1604, 60, 9, 0, 0, TAU); ctx.fill(); box(ctx, px - 10, 880, 20, 724, 6, '#5E6476'); box(ctx, px - 6, 880, 6, 724, 3, '#9AA2B6'); }
    const ly = x => 906 + 40 * Math.sin((x - 20) / 1210 * Math.PI); ctx.strokeStyle = '#F2F2F4'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = 20; x <= 1230; x += 30) x === 20 ? ctx.moveTo(x, ly(x)) : ctx.lineTo(x, ly(x)); ctx.stroke();
    const sw = k => (0.10 + 0.07 * Math.sin(lt * 3.1 + k) + 0.03 * Math.sin(lt * 7 + k * 2)) * wind * (o.wind === undefined ? 1 : o.wind), p = { line: 1, wet: clamp((fog - 0.3) / 0.7), lt, floor: 1610 };
    towel(170, ly(170), 1.05, RED, { ...p, sway: sw(0) }); shirt(400, ly(400) - 48, 1.12, BLUE, { ...p, sway: sw(0.8) }); shirt(690, ly(690) - 48, 1.12, WHITE, { ...p, sway: sw(1.6), print: 1 }); pants(930, ly(930), 1.0, NAVY, { ...p, sway: sw(2.4) }); towel(1110, ly(1110), 0.85, GREEN, { ...p, sway: sw(3) });
    ctx.fillStyle = 'rgba(40,24,30,.16)'; for (const [x, w] of [[260, 90], [500, 120], [790, 120], [1010, 84]]) { ctx.beginPath(); ctx.ellipse(x - 70, 1650, w, 14, 0, 0, TAU); ctx.fill(); }
    if (fog) { const r = rng(9); ctx.save(); for (let k = 0; k < 16; k++) { const x = ((r() * 2600 + lt * (30 + r() * 50)) % 2600) - 700, y = 620 + r() * 1100, R = 240 + r() * 260; const g = ctx.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(226,232,238,${0.36 * fog})`); g.addColorStop(1, 'rgba(226,232,238,0)'); ctx.fillStyle = g; ctx.fillRect(x - R, y - R, 2 * R, 2 * R); } ctx.restore(); }
  }
  function outside(lt, t) {
    const T0 = at('L6'), tn = at('L6:انشر') - T0, tb = at('L6:بارد') - T0, tf = at('L6:بالضباب') - T0;
    const fog = E.inout(clamp((lt - tf + 0.75) / 0.9));
    const c = camera([{ x: 700, y: 980, z: 1.25 }, { t: tn + 0.3, x: 560, y: 1100, z: 1.0 }, { t: tb + 0.3, x: 640, y: 1080, z: 1.2 }, { t: tf + 0.6, x: 560, y: 1110, z: 0.98 }], lt);
    ctx.fillStyle = '#7FB6E4'; ctx.fillRect(0, 0, W, H); withCam(c, () => roof(lt, { fog })); film(lt, fog < 0.5); scrim(0.62);
    if (t > at('L7') - 0.2) return '';
    return (lt > tn - 0.1 && lt < tf - 0.35 ? rise(q('L6:انشر', t), card(C.good, ICON.sun, 'الهوى الجاف ينشف الملابس'), center(1590)) : '')
      + (lt > tf - 0.35 ? rise((lt - tf + 0.35) / 0.4, card(C.bad, ICON.warn, 'الضباب: هوى مليان مي'), center(1590)) : '');
  }

  // 6. one room (L7): the door swings shut, the window slides open, the vapour leaves
  function door(x, y, w, h, cl) { box(ctx, x - 22, y - 22, w + 44, h + 22, 6, '#E8DED2'); ctx.fillStyle = lin(ctx, x, 0, x + w, 0, '#FFDFA6', '#E8B878'); ctx.fillRect(x, y, w, h); ctx.fillStyle = 'rgba(120,70,40,.4)'; ctx.fillRect(x, y + h - 130, w, 130); // the lit corridor behind
    const ww = lerp(w * 0.22, w, cl), sk = (1 - cl) * 70; const p = new Path2D(); p.moveTo(x + w, y); p.lineTo(x + w - ww, y - sk * 0.3); p.lineTo(x + w - ww, y + h + sk * 0.6); p.lineTo(x + w, y + h); p.closePath(); ctx.fillStyle = lin(ctx, x + w - ww, 0, x + w, 0, '#8A5A3A', '#6E442C'); ctx.fill(p); ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(40,20,10,.45)'; ctx.lineWidth = 6; for (const [a, b] of [[0.08, 0.4], [0.5, 0.42]]) ctx.strokeRect(x + w - ww * 0.84, y + h * a, ww * 0.68, h * b); ctx.fillStyle = '#E8C070'; ctx.beginPath(); ctx.arc(x + w - ww * 0.9, y + h * 0.5, 13, 0, TAU); ctx.fill(); ctx.restore(); }
  function oneRoom(lt, t) {
    const T0 = at('L7'), td = at('L7:بابها') - T0, tw = at('L7:وافتح') - T0;
    const cl = E.inout(clamp((lt - td + 0.55) / 0.7)), op = E.inout(clamp((lt - tw + 0.1) / 0.8));
    const c = camera([{ x: 620, y: 1080, z: 0.96 }, { t: Math.max(0.8, td - 0.7), x: 700, y: 1080, z: 1.0 }, { t: td + 0.25, x: 960, y: 1080, z: 1.24 }, { t: tw + 0.6, x: 455, y: 1060, z: 1.06 }, { t: tw + 1.5, x: 480, y: 1050, z: 1.0 }], lt);
    ctx.fillStyle = '#2A2230'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { bgRoom(); door(1010, 760, 330, FL - 760, cl); win({ fog: 0.6 * (1 - op), lt, open: op }); add(() => { glow(700, 560, 700, 'rgba(255,200,130,A)', 0.28); });
      ctx.save(); ctx.translate(700, FL + 80); ctx.scale(0.82, 0.82); ctx.translate(-700, -(FL + 80)); rack(690, 960, FL + 80, lt, 0.4, { sway: 0.05 * op }); ctx.restore();
      vapour(lt + 3, 480, 900, 1080, 0.9, { tx: lerp(500, 60, op), ty: lerp(700, 800, op), spread: lerp(700, 130, op), spreadY: 380, n: 110 }); });
    film(lt, true); scrim(0.78);
    if (t > at('L8') - 0.25) return '';
    return (lt > td - 0.3 && lt < tw - 0.1 ? rise((lt - td + 0.3) / 0.4, card(C.good, DOORI, 'سد الباب'), center(1590)) : '')
      + (lt > tw + 0.1 ? rise((lt - tw - 0.1) / 0.3, card(C.good, WINO, 'افتح الشباك: البخار يطلع'), center(1590)) : '');
  }

  // 7. the heater (L8): a shirt hangs over the heater and starts to scorch; then it slides one metre away
  function heater(x, base, lt) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x, base + 6, 190, 20, 0, 0, TAU); ctx.fill(); box(ctx, x - 150, base - 30, 30, 34, 6, '#2A2A32'); box(ctx, x + 120, base - 30, 30, 34, 6, '#2A2A32'); ctx.fillStyle = lin(ctx, x - 180, 0, x + 180, 0, '#5A6076', '#8A92AA', '#4A5064'); rr(ctx, x - 180, base - 420, 360, 396, 28); ctx.fill(); box(ctx, x - 146, base - 380, 292, 270, 14, '#1E1214');
    const fl = 0.85 + 0.15 * Math.sin(lt * 13) * Math.sin(lt * 7.3); for (let k = 0; k < 3; k++) { const y = base - 336 + k * 82; box(ctx, x - 126, y, 252, 26, 13, '#FF8A3A'); box(ctx, x - 120, y + 7, 240, 9, 4, '#FFE2A0'); add(() => glow(x, y + 13, 190, 'rgba(255,110,40,A)', 0.42 * fl)); } ctx.strokeStyle = 'rgba(210,216,230,.75)'; ctx.lineWidth = 5; for (let k = 0; k <= 8; k++) { ctx.beginPath(); ctx.moveTo(x - 140 + k * 35, base - 380); ctx.lineTo(x - 140 + k * 35, base - 110); ctx.stroke(); } ctx.fillStyle = '#C4C9D8'; ctx.beginPath(); ctx.arc(x + 100, base - 68, 24, 0, TAU); ctx.fill(); ctx.strokeStyle = '#3A3E4C'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + 100, base - 68); ctx.lineTo(x + 112, base - 84); ctx.stroke(); add(() => glow(x, base - 220, 620, 'rgba(255,120,50,A)', 0.3 * fl)); }
  function fire(lt, t) {
    const T0 = at('L8'), th = at('L8:الصوبة') - T0, tm = at('L8:متر') - T0, tx = at('L8:حريق') - T0;
    const mv = E.inout(clamp((lt - tm + 0.6) / 0.9)), hot = clamp((lt - 0.1) / 1.4) * (1 - mv), burn = clamp((lt - 0.1) / 1.4) * (1 - 0.35 * mv), HX = 790, sx = lerp(790, 60, mv), base = FL + 70;
    const c = camera([{ x: 820, y: 1120, z: 1.45 }, { t: th + 0.4, x: 760, y: 1120, z: 1.2 }, { t: tm + 0.4, x: 425, y: 1120, z: 0.88 }, { t: tx + 0.4, x: 425, y: 1110, z: 0.91 }], lt);
    ctx.fillStyle = '#2A1A20'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { bgRoom(); ctx.fillStyle = 'rgba(30,10,20,.35)'; ctx.fillRect(-900, -400, 2900, 2900); box(ctx, 290, 640, 290, 220, 8, '#6E442C'); ctx.fillStyle = lin(ctx, 0, 660, 0, 840, '#F6B26A', '#F9DFA8'); ctx.fillRect(308, 658, 254, 184); ctx.fillStyle = '#FFF3D0'; ctx.beginPath(); ctx.arc(500, 720, 24, 0, TAU); ctx.fill(); ctx.fillStyle = '#4E8FA8'; ctx.fillRect(308, 792, 254, 50); ctx.strokeStyle = '#4A3A2A'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(390, 806); ctx.quadraticCurveTo(400, 760, 392, 722); ctx.stroke(); ctx.strokeStyle = '#3E6A44'; ctx.lineWidth = 8; for (let k = 0; k < 7; k++) { const a = Math.PI + k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(392, 722); ctx.quadraticCurveTo(392 + Math.cos(a) * 30, 714 + Math.sin(a) * 26, 392 + Math.cos(a) * 52, 728 + Math.sin(a) * 22); ctx.stroke(); }
      heater(HX, base, lt);
      // a small one-post stand with the shirt
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(sx, base + 26, 130, 14, 0, 0, TAU); ctx.fill(); box(ctx, sx - 170, 760, 340, 14, 7, '#C4C9D8'); box(ctx, sx - 172, 760, 14, base + 22 - 760, 6, '#A2A8BA'); box(ctx, sx + 158, 760, 14, base + 22 - 760, 6, '#A2A8BA'); box(ctx, sx - 210, base + 14, 90, 14, 7, '#A2A8BA'); box(ctx, sx + 120, base + 14, 90, 14, 7, '#A2A8BA');
      const sway = Math.sin(lt * 1.6) * 0.03 + 0.12 * Math.sin(Math.PI * mv); shirt(sx, 768, 1.12, WHITE, { sway, print: 1 });
      if (burn > 0) { hang(sx, 768, 1.12, sway, () => { ctx.save(); ctx.clip(SP); ctx.fillStyle = lin(ctx, 0, 190, 0, 345, 'rgba(120,60,20,0)', `rgba(110,50,14,${0.75 * burn})`, `rgba(40,16,8,${0.92 * burn})`); ctx.fillRect(-140, 190, 280, 170); ctx.restore(); });
        add(() => { const r = rng(6); for (let k = 0; k < 16; k++) glow(sx - 86 + k * 11.5, 1140 + r() * 10, 16 + r() * 20, 'rgba(255,120,30,A)', hot * (0.6 + 0.4 * Math.sin(lt * 9 + k))); });
        const r = rng(2); for (let k = 0; k < 14; k++) { const u = (lt * 0.45 + r()) % 1, x = sx - 60 + r() * 120 + Math.sin(u * 6 + k) * 26, y = 1100 - u * 560, R = 26 + u * 80; const g = ctx.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(190,180,186,${0.22 * hot * (1 - u)})`); g.addColorStop(1, 'rgba(190,180,186,0)'); ctx.fillStyle = g; ctx.fillRect(x - R, y - R, R * 2, R * 2); } }
      if (mv > 0.75) { const a = (mv - 0.75) * 4, x0 = sx + 190, x1 = lerp(x0, HX - 196, a), y = base - 130; ctx.strokeStyle = C.good; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.moveTo(x0 + 26, y - 24); ctx.lineTo(x0, y); ctx.lineTo(x0 + 26, y + 24); if (a > 0.9) { ctx.moveTo(x1 - 26, y - 24); ctx.lineTo(x1, y); ctx.lineTo(x1 - 26, y + 24); } ctx.stroke(); } });
    film(lt, true); scrim(0.78);
    if (t > at('L9') - 0.2) return '';
    const p = proj(c), [mx, my] = p((60 + 190 + HX - 196) / 2, base - 215);
    return (lt > th - 0.1 && lt < tm - 0.5 ? rise(q('L8:الصوبة', t), card(C.bad, FLAME, 'لا تنشر على الصوبة'), center(1590)) : '')
      + (mv > 0.8 ? label(clamp(mx, 300, 760), my, 'متر واحد', C.good, (mv - 0.8) * 5, 'c') : '')
      + (lt > tm + 0.2 ? rise((lt - tm - 0.2) / 0.4, card(C.good, ICON.check, 'متر على الأقل'), center(1590)) : '');
  }

  // 8. the end (L9): the sunny roof again, the camera rises with the shirt to the sky; the end card
  function end(lt, t) {
    const tk = at('L9:كريتيفيا') - at('L9');
    const c = camera([{ x: 700, y: 1100, z: 1.3 }, { t: 1.5, x: 600, y: 1080, z: 1.02 }, { t: Math.max(2.2, tk + 0.3), x: 760, y: 820, z: 1.2 }], lt);
    ctx.fillStyle = '#7FB6E4'; ctx.fillRect(0, 0, W, H); withCam(c, () => roof(lt + 2)); dim(clamp((t - at('L9:كريتيفيا') + 0.35) / 0.5) * 0.92); film(lt, true); scrim(0.62);
    return (t < at('L9:كريتيفيا') - 0.4 ? rise(q('L9:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا أهل البيت'), center(1590)) : '') + endCard((t - at('L9:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 700, y: 1150 }, draw: litres },
    { from: 'L2', enter: { type: 'morph' }, draw: journey },
    { from: 'L4', enter: { type: 'pull', x: 420, y: 900 }, draw: corner },
    { from: 'L6', enter: { type: 'whipU' }, draw: outside },
    { from: 'L7', enter: { type: 'iris', x: 540, y: 1100 }, draw: oneRoom },
    { from: 'L8', enter: { type: 'whipR' }, draw: fire },
    { from: 'L9', enter: { type: 'reveal', x: 900, y: 800 }, draw: end }
  ];
  CINE.scenes.forEach(z => { const d = z.draw; z.draw = (lt, t) => d(Math.max(0, lt), t); });
})();
