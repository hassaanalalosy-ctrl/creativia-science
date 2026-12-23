// Reel: hot water on a frozen windshield can crack it; why the glass freezes when the air is above zero. 23 Dec 2026.
// Facts: hot water can crack the glass by thermal shock (AAA; FOX Weather; PBS NewsHour/engineer: liquid much hotter than the glass
// cracks it). On clear calm nights a car roof or windshield radiates its heat to the sky and gets colder than the air, so frost forms
// while the thermometer reads above freezing, e.g. upper 30s °F ≈ 3 °C (NWS training page "Dew Frost"; Farmers' Almanac; PBS).
// Clouds send the heat back, so frost on roofs and cars is a clear-night thing (NWS; Farmers' Almanac).
// Tips: cover the windshield overnight with an old sheet or towel held by the wipers (AAA; FOX Weather); a roof or carport cuts the
// radiative cooling (Farmers' Almanac); set the heater to defrost and use a plastic scraper, never metal (AAA; FOX Weather).
// Trend: clear cold nights and foggy mornings in Iraq this week (Iraqi Meteorological Authority via Iraqi News, 20 Dec 2026).
// Worlds: the frosted windshield at dawn, the kettle pours, the glass cracks → zoom: the glass cut open, hot part expands, the crack →
// pull: the clear night street, frost grows, heat rises to the sky → dip: two thermometers → morph: clouds roll in and send the
// heat back → whipL: a sheet on the glass, the car under a roof → reveal: morning, the defrost and the plastic scraper → pull: the
// street in the sun, end card. Kreti: the kettle sticker, the number plate, the rear window sticker. Drawn only.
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
  const XMARK = 'M6 6 L18 18 M18 6 L6 18';

  // ================================================================ the car seen from the front (world 0..1080): windshield, hood
  const WS = [[262, 880], [818, 880], [958, 1330], [122, 1330]]; // windshield corners (top narrower)
  const wsPath = g => { g.beginPath(); WS.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
  // frost on the windshield, drawn once: a pale icy film with fern crystals, thicker at the edges
  const FROST = layer(W, H, g => {
    g.save(); wsPath(g); g.clip();
    g.fillStyle = 'rgba(214,234,250,.62)'; g.fillRect(0, 0, W, H);
    const r = rng(77);
    for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.35})`; g.beginPath(); g.arc(100 + r() * 880, 870 + r() * 470, 1 + r() * 3, 0, TAU); g.fill(); }
    const fern = (x, y, a, len, depth) => { if (depth > 3 || len < 10) return; const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; g.strokeStyle = `rgba(255,255,255,${0.75 - depth * 0.15})`; g.lineWidth = Math.max(1, 4 - depth); g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
      const n = 4; for (let i = 1; i <= n; i++) { const u = i / (n + 1), bx = lerp(x, x2, u), by = lerp(y, y2, u); fern(bx, by, a + 0.9, len * 0.36, depth + 1); fern(bx, by, a - 0.9, len * 0.36, depth + 1); } };
    for (let k = 0; k < 46; k++) { const edge = r(); let x, y; if (edge < 0.5) { x = 110 + r() * 860; y = r() < 0.5 ? 880 + r() * 50 : 1330 - r() * 50; } else { const s = r() < 0.5; y = 880 + r() * 450; x = s ? lerp(262, 122, (y - 880) / 450) + r() * 40 : lerp(818, 958, (y - 880) / 450) - r() * 40; } fern(x, y, r() * TAU, 70 + r() * 90, 0); }
    g.restore();
  });
  const FT = layer(W, H, () => {}), ftx = FT.getContext('2d');
  // frost with melted holes [{x, y, r}], strokes [{x0, x1, y, h}] (scraper lanes) and a melt line from the bottom (y above which frost stays)
  function frost(amount, holes = [], melt = 2000, lanes = []) {
    if (amount <= 0.01) return;
    ftx.setTransform(1, 0, 0, 1, 0, 0); ftx.globalCompositeOperation = 'source-over'; ftx.clearRect(0, 0, W, H); ftx.globalAlpha = 1; ftx.drawImage(FROST, 0, 0);
    ftx.globalCompositeOperation = 'destination-out';
    holes.forEach(h => { if (h.r <= 0) return; const g = ftx.createRadialGradient(h.x, h.y, h.r * 0.55, h.x, h.y, h.r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ftx.fillStyle = g; ftx.fillRect(h.x - h.r, h.y - h.r, 2 * h.r, 2 * h.r); });
    if (melt < 1400) { const g = ftx.createLinearGradient(0, melt - 60, 0, melt + 40); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); ftx.fillStyle = g; ftx.fillRect(0, melt - 60, W, 2000); }
    lanes.forEach(l => { ftx.fillStyle = '#000'; ftx.fillRect(Math.min(l.x0, l.x1), l.y - l.h / 2, Math.abs(l.x1 - l.x0), l.h); });
    ftx.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.globalAlpha = clamp(amount); ctx.drawImage(FT, 0, 0); ctx.restore();
  }
  // cracks from a point: seeded branching polylines, drawn up to progress p
  const CRACKS = (() => { const r = rng(31), out = []; const grow = (x, y, a, n, d) => { const pts = [[x, y]]; for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.7; x += Math.cos(a) * (26 + r() * 22); y += Math.sin(a) * (26 + r() * 22); pts.push([x, y]); if (d < 2 && r() < 0.22) grow(x, y, a + (r() < 0.5 ? 0.9 : -0.9), Math.floor(n * 0.5), d + 1); } out.push({ pts, d }); };
    for (let k = 0; k < 7; k++) grow(0, 0, k / 7 * TAU + r() * 0.4, 7 + Math.floor(r() * 6), 0); return out; })();
  function cracks(x, y, p) { if (p <= 0) return; ctx.save(); wsPath(ctx); ctx.clip(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const c of CRACKS) { const n = Math.max(1, Math.floor(c.pts.length * clamp(p * (1.2 - c.d * 0.2)))); ctx.beginPath(); c.pts.slice(0, n + 1).forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
      ctx.strokeStyle = 'rgba(20,30,40,.55)'; ctx.lineWidth = 7 - c.d * 2; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 3.4 - c.d; ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 16 * clamp(p * 3), 0, TAU); ctx.stroke();
    add(() => glow(0, 0, 160, 'rgba(255,93,108,A)', 0.4 * clamp(p * 2))); ctx.restore(); }
  // a yard at dawn behind the front view
  const YARD = layer(1700, 2300, g => { g.fillStyle = lin(g, 0, 0, 0, 1100, '#1A2350', '#4A4A86', '#B07A8C', '#F0B48A'); g.fillRect(0, 0, 1700, 1100);
    const r = rng(9); g.fillStyle = '#3E3058'; for (let x = 0; x < 1700;) { const w = 90 + r() * 140, h = 160 + r() * 260; g.fillRect(x, 1100 - h, w, h + 40); for (let yy = 1120 - h; yy < 1080; yy += 40) for (let xx = x + 16; xx < x + w - 18; xx += 34) if (r() > 0.7) { g.fillStyle = 'rgba(255,200,120,.65)'; g.fillRect(xx, yy, 12, 16); g.fillStyle = '#3E3058'; } x += w + 8; }
    for (const px of [240, 1320]) { g.strokeStyle = '#2A2240'; g.lineWidth = 16; g.beginPath(); g.moveTo(px, 1140); g.quadraticCurveTo(px + 24, 900, px + 8, 720); g.stroke(); g.fillStyle = '#2A2240'; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.5; g.beginPath(); g.ellipse(px + 8 + Math.cos(a) * 70, 740 + Math.sin(a) * 34, 80, 15, a, 0, TAU); g.fill(); } }
    g.fillStyle = lin(g, 0, 1060, 0, 1500, '#8A6A5A', '#5E463C'); g.fillRect(0, 1060, 1700, 440); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 3; for (let y = 1060; y < 1500; y += 44) { g.beginPath(); g.moveTo(0, y); g.lineTo(1700, y); g.stroke(); for (let x = ((y / 44) & 1) * 50; x < 1700; x += 100) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 44); g.stroke(); } }
    g.fillStyle = lin(g, 0, 1500, 0, 2300, '#4A4852', '#26252C'); g.fillRect(0, 1500, 1700, 800); });
  function frontCar(o = {}) {
    const lt = o.lt || 0, day = o.day || 0;
    ctx.drawImage(YARD, -310, -220);
    if (day > 0) { ctx.save(); ctx.globalAlpha = 0.45 * day; ctx.fillStyle = lin(ctx, 0, -220, 0, 880, '#F6C896', 'rgba(246,200,150,0)'); ctx.fillRect(-310, -220, 1700, 1100); ctx.restore(); }
    add(() => glow(980, 760, 700, 'rgba(255,190,130,A)', 0.18 + 0.25 * day));
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(540, 1870, 640, 40, 0, 0, TAU); ctx.fill();
    // roof and pillars
    ctx.fillStyle = lin(ctx, 0, 790, 0, 890, '#E4E8F0', '#B8BECC'); ctx.beginPath(); ctx.moveTo(230, 892); ctx.quadraticCurveTo(260, 800, 330, 796); ctx.lineTo(750, 796); ctx.quadraticCurveTo(820, 800, 850, 892); ctx.closePath(); ctx.fill();
    // hood and front
    ctx.fillStyle = lin(ctx, 0, 1320, 0, 1700, '#EEF0F6', '#C4CAD8', '#9AA0B2'); ctx.beginPath(); ctx.moveTo(90, 1330); ctx.lineTo(990, 1330); ctx.quadraticCurveTo(1060, 1400, 1066, 1640); ctx.lineTo(14, 1640); ctx.quadraticCurveTo(20, 1400, 90, 1330); ctx.fill();
    ctx.strokeStyle = 'rgba(80,86,104,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(330, 1350); ctx.quadraticCurveTo(300, 1500, 280, 1620); ctx.moveTo(750, 1350); ctx.quadraticCurveTo(780, 1500, 800, 1620); ctx.stroke();
    ctx.fillStyle = lin(ctx, 0, 1640, 0, 1840, '#B4BAC8', '#7A8092'); rr(ctx, 0, 1630, 1080, 210, 50); ctx.fill();
    for (const hx of [130, 950]) { ctx.fillStyle = '#20242E'; rr(ctx, hx - 110, 1660, 220, 74, 30); ctx.fill(); ctx.fillStyle = lin(ctx, hx - 100, 0, hx + 100, 0, '#FFF6DC', '#E8DCC0'); rr(ctx, hx - 96, 1670, 192, 54, 24); ctx.fill(); }
    box(ctx, 330, 1660, 420, 86, 26, '#1A1C24'); ctx.strokeStyle = '#3A3E4C'; ctx.lineWidth = 5; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(350, 1676 + k * 18); ctx.lineTo(730, 1676 + k * 18); ctx.stroke(); }
    box(ctx, 400, 1770, 280, 64, 10, '#F4F2EA'); ctx.strokeStyle = '#2A2C36'; ctx.lineWidth = 4; rr(ctx, 400, 1770, 280, 64, 10); ctx.stroke(); box(ctx, 404, 1774, 56, 56, 8, '#912EE8'); kreti(ctx, 432, 1802, 50); ctx.fillStyle = '#2A2C36'; for (let k = 0; k < 5; k++) rr(ctx, 480 + k * 38, 1790, 26, 24, 4), ctx.fill();
    // mirrors
    for (const [mx, s] of [[70, -1], [1010, 1]]) { ctx.fillStyle = '#C4CAD8'; rr(ctx, mx - 60, 1170, 120, 80, 22); ctx.fill(); ctx.fillStyle = '#2E3A50'; rr(ctx, mx - 48 + s * 6, 1182, 96, 56, 16); ctx.fill(); }
    // the glass: the dark cabin behind it, the dashboard, the seats, the wheel (left-hand drive: on the viewer's right)
    ctx.save(); wsPath(ctx); ctx.clip();
    ctx.fillStyle = lin(ctx, 0, 880, 0, 1330, '#6A7896', '#3A4660'); ctx.fillRect(0, 860, W, 500);
    ctx.fillStyle = '#262E42'; for (const sx of [360, 720]) { rr(ctx, sx - 110, 980, 220, 300, 60); ctx.fill(); }
    ctx.strokeStyle = '#161A24'; ctx.lineWidth = 26; ctx.beginPath(); ctx.ellipse(720, 1250, 120, 50, 0, Math.PI, TAU); ctx.stroke();
    ctx.fillStyle = '#1A1E28'; ctx.fillRect(0, 1260, W, 90);
    if (o.defrost > 0) add(() => { glow(540, 1320, 520, 'rgba(255,150,70,A)', 0.4 * o.defrost); });
    // sky reflection streaks
    ctx.fillStyle = `rgba(255,220,200,${0.1 + 0.08 * day})`; ctx.beginPath(); ctx.moveTo(300, 880); ctx.lineTo(420, 880); ctx.lineTo(260, 1330); ctx.lineTo(140, 1330); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(470, 880); ctx.lineTo(510, 880); ctx.lineTo(350, 1330); ctx.lineTo(310, 1330); ctx.closePath(); ctx.fill();
    ctx.restore();
    // frost, then the rubber frame and pillars on top
    frost(o.frost === undefined ? 1 : o.frost, o.holes, o.melt, o.lanes);
    ctx.strokeStyle = '#1A1C24'; ctx.lineWidth = 16; wsPath(ctx); ctx.stroke();
    ctx.strokeStyle = '#C4CAD8'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(240, 884); ctx.lineTo(96, 1336); ctx.moveTo(840, 884); ctx.lineTo(984, 1336); ctx.stroke();
    // wipers resting on the bottom of the glass
    ctx.strokeStyle = '#121418'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(250, 1312); ctx.lineTo(560, 1262); ctx.moveTo(600, 1312); ctx.lineTo(900, 1268); ctx.stroke();
  }
  // a kettle: centre (x, y), tilt a (negative tips the spout down), scale s; returns the spout tip in world units
  function kettle(x, y, a, s) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(10, 150, 150, 18, 0, 0, TAU); ctx.fill();
    // handle (goes up and off to the right, as if held there)
    ctx.strokeStyle = '#2A2C34'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, -110); ctx.quadraticCurveTo(10, -230, 130, -170); ctx.quadraticCurveTo(200, -130, 170, -40); ctx.stroke();
    // spout
    ctx.fillStyle = lin(ctx, -220, 0, -90, 0, '#9AA0B0', '#D8DCE6', '#A8AEBC'); ctx.beginPath(); ctx.moveTo(-100, 70); ctx.quadraticCurveTo(-170, 40, -222, -46); ctx.lineTo(-196, -58); ctx.quadraticCurveTo(-150, 0, -96, 10); ctx.closePath(); ctx.fill();
    // body
    ctx.fillStyle = lin(ctx, -140, 0, 150, 0, '#8A90A0', '#F2F4F8', '#C8CCD6', '#7A8090'); ctx.beginPath(); ctx.moveTo(-110, -100); ctx.quadraticCurveTo(-160, 60, -140, 140); ctx.lineTo(150, 140); ctx.quadraticCurveTo(170, 60, 120, -100); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2A2C34'; rr(ctx, -150, 128, 310, 26, 10); ctx.fill();
    ctx.fillStyle = lin(ctx, -100, 0, 110, 0, '#B8BECC', '#EEF0F6', '#A0A6B4'); ctx.beginPath(); ctx.ellipse(5, -100, 118, 26, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2A2C34'; ctx.beginPath(); ctx.ellipse(5, -122, 30, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-70, 20, 16, 70, 0.1, 0, TAU); ctx.fill();
    ctx.fillStyle = '#F4F0FA'; ctx.beginPath(); ctx.arc(40, 40, 40, 0, TAU); ctx.fill(); kreti(ctx, 40, 40, 62);
    ctx.restore();
    const tx = -214 * s, ty = -56 * s; return [x + Math.cos(a) * tx - Math.sin(a) * ty, y + Math.sin(a) * tx + Math.cos(a) * ty];
  }
  function steam(x, y, lt, amt, n = 10, spread = 120) { if (amt <= 0) return; const r = rng(5); add(() => { for (let k = 0; k < n; k++) { const u = (r() + lt * 0.5) % 1, sx = x + (r() - 0.5) * spread + Math.sin(u * 6 + k) * 30; glow(sx, y - u * 420, 50 + u * 90, 'rgba(230,236,245,A)', 0.16 * amt * Math.sin(u * Math.PI)); } }); }
  function stream(x0, y0, x1, y1, a, lt = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(170,215,255,.85)'; ctx.lineWidth = 28; ctx.beginPath(); ctx.moveTo(x0, y0); for (let k = 1; k <= 16; k++) { const u = k / 16, bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * (x0 - 40) + u * u * x1, by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * lerp(y0, y1, 0.3) + u * u * y1; ctx.lineTo(bx + Math.sin(u * 9 + lt * 14) * 4 * u, by); } ctx.stroke();
    ctx.fillStyle = 'rgba(190,225,255,.9)'; const r = rng(Math.floor(lt * 12)); for (let k = 0; k < 8; k++) { const an = -Math.PI * (0.1 + r() * 0.8), d = 20 + r() * 60; ctx.beginPath(); ctx.arc(x1 + Math.cos(an) * d, y1 + Math.sin(an) * d * 0.6, 3 + r() * 5, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(200,230,255,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x1, y1 + 8, 70, 22, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 - 3, y0); ctx.quadraticCurveTo(x0 - 44, lerp(y0, y1, 0.3), x1 - 4, y1); ctx.stroke(); ctx.restore(); add(() => glow(x1, y1, 120, 'rgba(255,170,90,A)', 0.4 * a)); }

  // ================================================================ the street at night (world -1100..3000 x 0..2000), side view
  const SKYN = layer(4200, 1300, g => { g.fillStyle = lin(g, 0, 0, 0, 1300, '#04060F', '#0A1030', '#1A2050', '#2A2A5A'); g.fillRect(0, 0, 4200, 1300); const r = rng(5); for (let i = 0; i < 420; i++) { const b = r(); g.fillStyle = `rgba(255,255,255,${0.25 + b * 0.65})`; g.beginPath(); g.arc(r() * 4200, r() * 1000, 0.8 + b * 2.4, 0, TAU); g.fill(); } });
  const SKYD = layer(4200, 1300, g => { g.fillStyle = lin(g, 0, 0, 0, 1300, '#2A4A8A', '#6A8AC0', '#E8B090', '#FFD8A8'); g.fillRect(0, 0, 4200, 1300); });
  const SKYLINE = layer(4200, 520, g => { const r = rng(17);
    g.fillStyle = '#20183A'; for (let x = -20; x < 4200;) { const w = 60 + r() * 110, h = 90 + r() * 170; g.fillRect(x, 400 - h, w, h + 120); x += w + 6; }
    g.fillStyle = '#1A1430'; g.beginPath(); g.arc(1300, 270, 90, Math.PI, 0); g.fill(); g.fillRect(1210, 270, 180, 250); g.fillRect(1430, 60, 30, 460); g.beginPath(); g.moveTo(1424, 64); g.lineTo(1445, 0); g.lineTo(1466, 64); g.fill(); g.fillRect(1420, 150, 50, 16);
    for (const px of [180, 620, 980, 1700, 2300, 2900, 3500]) { g.strokeStyle = '#161028'; g.lineWidth = 14; g.beginPath(); g.moveTo(px, 520); g.quadraticCurveTo(px + 20, 380, px + 6, 250); g.stroke(); g.fillStyle = '#161028'; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.5; g.beginPath(); g.ellipse(px + 6 + Math.cos(a) * 60, 270 + Math.sin(a) * 30, 70, 14, a, 0, TAU); g.fill(); } }
    g.fillStyle = '#140F24'; for (let x = 0; x < 4200;) { const w = 110 + r() * 130, h = 120 + r() * 120; g.fillRect(x, 520 - h, w, h); for (let yy = 530 - h; yy < 500; yy += 36) for (let xx = x + 14; xx < x + w - 16; xx += 30) if (r() > 0.72) { g.fillStyle = 'rgba(255,200,120,.75)'; g.fillRect(xx, yy, 12, 16); g.fillStyle = '#140F24'; } x += w + 10; } });
  const WALLL = layer(4200, 360, g => { g.fillStyle = lin(g, 0, 0, 0, 360, '#4A3A44', '#34282E'); g.fillRect(0, 0, 4200, 360); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 3; for (let y = 0; y < 360; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(4200, y); g.stroke(); for (let x = ((y / 40) & 1) * 45; x < 4200; x += 90) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 40); g.stroke(); } } g.fillStyle = '#2A1E24'; g.fillRect(0, 0, 4200, 18); });
  const ROAD = layer(4200, 1100, g => { g.fillStyle = '#6A6470'; g.fillRect(0, 0, 4200, 60); g.fillStyle = '#4A4450'; g.fillRect(0, 56, 4200, 14); g.fillStyle = lin(g, 0, 70, 0, 700, '#2A2832', '#18171E'); g.fillRect(0, 70, 4200, 1030); g.fillStyle = 'rgba(255,255,255,.4)'; for (let x = 0; x < 4200; x += 220) g.fillRect(x, 400, 120, 12); const r = rng(9); g.fillStyle = 'rgba(255,255,255,.05)'; for (let k = 0; k < 1500; k++) g.fillRect(r() * 4200, 70 + r() * 490, 3, 3); });
  const CLOUDS = layer(2600, 900, g => { const r = rng(23); for (let k = 0; k < 46; k++) { const x = r() * 2600, y = 260 + r() * 420, rx = 160 + r() * 240, ry = 80 + r() * 90; const q = g.createRadialGradient(x, y - ry * 0.3, 10, x, y, rx); q.addColorStop(0, 'rgba(150,158,196,.98)'); q.addColorStop(0.6, 'rgba(96,104,146,.92)'); q.addColorStop(1, 'rgba(60,66,100,0)'); g.fillStyle = q; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
    });
  const GROUND = 1500;
  function street(lt, o = {}) {
    const day = o.day || 0;
    ctx.drawImage(SKYN, -1100, -200); if (day > 0) { ctx.save(); ctx.globalAlpha = day; ctx.drawImage(SKYD, -1100, -200); ctx.restore(); }
    if (day < 1) { ctx.save(); ctx.globalAlpha = 1 - day; ctx.fillStyle = '#F2F0E0'; ctx.beginPath(); ctx.arc(880, 800, 46, 0, TAU); ctx.fill(); ctx.fillStyle = '#121838'; ctx.beginPath(); ctx.arc(902, 788, 40, 0, TAU); ctx.fill(); add(() => glow(880, 800, 200, 'rgba(220,230,255,A)', 0.18)); ctx.restore(); }
    if (day > 0) add(() => { glow(200, 1000 - day * 120, 600, 'rgba(255,200,130,A)', 0.4 * day); });
    if (o.clouds > 0) { const cx = lerp(1300, -800, E.out(clamp(o.clouds))); ctx.save(); ctx.globalAlpha = clamp(o.clouds * 1.4); ctx.drawImage(CLOUDS, cx, 300); ctx.restore(); }
    ctx.drawImage(SKYLINE, -1100, 620);
    ctx.fillStyle = lin(ctx, 0, 960, 0, 1160, 'rgba(60,60,110,0)', `rgba(${day ? '230,170,150' : '60,60,110'},.3)`); ctx.fillRect(-1100, 960, 4200, 200);
    ctx.drawImage(WALLL, -1100, 1140);
    ctx.drawImage(ROAD, -1100, GROUND - 60);
  }
  // a saloon car seen from the side, facing left; (x, y) = the middle of the car on the ground. ice 0..1 frosts the windows,
  // sheet 0..1 drops an old sheet over the windshield, heat 0..1 = warm glow on the glass, cold 0..1 = blue glass
  function tyre(cx, cy, R, ice) {
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(cx, cy + R + 4, R * 1.05, 14, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, cx, cy - R, cx, cy + R, '#2E2C34', '#1A191E', '#121116'); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, cx, cy - R * 0.6, cx, cy + R * 0.6, '#E4E6EE', '#9A9EAC', '#62667A'); ctx.beginPath(); ctx.arc(cx, cy, R * 0.58, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3A3E4C'; for (let k = 0; k < 5; k++) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(k / 5 * TAU); ctx.beginPath(); ctx.moveTo(R * 0.12, -R * 0.07); ctx.lineTo(R * 0.5, -R * 0.15); ctx.lineTo(R * 0.5, R * 0.15); ctx.lineTo(R * 0.12, R * 0.07); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#C8CCD8'; ctx.beginPath(); ctx.arc(cx, cy, R * 0.13, 0, TAU); ctx.fill();
  }
  const WIN1 = (x, y) => { ctx.beginPath(); ctx.moveTo(x - 220, y - 270); ctx.quadraticCurveTo(x - 150, y - 378, x - 70, y - 386); ctx.lineTo(x + 40, y - 386); ctx.lineTo(x + 40, y - 270); ctx.closePath(); };
  const WIN2 = (x, y) => { ctx.beginPath(); ctx.moveTo(x + 64, y - 386); ctx.lineTo(x + 160, y - 386); ctx.quadraticCurveTo(x + 260, y - 380, x + 320, y - 276); ctx.lineTo(x + 64, y - 270); ctx.closePath(); };
  function car(x, y, o = {}) {
    const R = 104, fx = x - 300, bx = x + 290, wy = y - R, ice = o.ice || 0, day = o.day || 0;
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(x, y + 6, 520, 26, 0, 0, TAU); ctx.fill();
    const body = new Path2D(); body.moveTo(x - 500, y - 120); body.quadraticCurveTo(x - 510, y - 210, x - 440, y - 236); body.lineTo(x - 250, y - 262); body.quadraticCurveTo(x - 170, y - 392, x - 60, y - 402); body.lineTo(x + 170, y - 402); body.quadraticCurveTo(x + 290, y - 396, x + 360, y - 280); body.lineTo(x + 470, y - 262); body.quadraticCurveTo(x + 520, y - 240, x + 510, y - 140); body.lineTo(x + 500, y - 70); body.lineTo(x - 490, y - 70); body.closePath();
    ctx.fillStyle = lin(ctx, 0, y - 400, 0, y - 70, mix('#9AA2BC', '#E9ECF2', day), mix('#6A7290', '#C9CEDA', day), mix('#3A4058', '#8A90A2', day)); ctx.fill(body);
    if (ice > 0) { ctx.save(); ctx.clip(body); ctx.fillStyle = `rgba(220,238,255,${0.35 * ice})`; ctx.fillRect(x - 520, y - 410, 1040, 60); ctx.restore(); }
    ctx.fillStyle = '#121116'; for (const wx of [fx, bx]) { ctx.beginPath(); ctx.arc(wx, wy + 6, R * 1.2, Math.PI, 0); ctx.lineTo(wx + R * 1.2, y - 64); ctx.lineTo(wx - R * 1.2, y - 64); ctx.closePath(); ctx.fill(); }
    // windows: dark glass, then the frost film and crystals, then the cold tint
    for (const P of [WIN1, WIN2]) { P(x, y); ctx.fillStyle = lin(ctx, 0, y - 390, 0, y - 270, mix('#2A3A5A', '#3A4E6E', day), '#141C30'); ctx.fill(); }
    if (o.cold > 0) add(() => { WIN1(x, y); ctx.save(); ctx.clip(); glow(x - 90, y - 330, 260, 'rgba(110,200,255,A)', 0.45 * o.cold); ctx.restore(); });
    if (o.heat > 0) add(() => { WIN1(x, y); ctx.save(); ctx.clip(); glow(x - 90, y - 330, 260, 'rgba(255,160,80,A)', 0.45 * o.heat); ctx.restore(); });
    if (ice > 0) { const r = rng(61); for (const P of [WIN1, WIN2]) { ctx.save(); P(x, y); ctx.clip(); ctx.fillStyle = `rgba(214,234,250,${0.6 * ice})`; ctx.fillRect(x - 240, y - 400, 600, 140); ctx.strokeStyle = `rgba(255,255,255,${0.8 * ice})`; ctx.lineWidth = 2.5; for (let k = 0; k < 30; k++) { const sx = x - 230 + r() * 560, sy = y - 390 + r() * 120, a = r() * TAU, l = 10 + r() * 8; ctx.beginPath(); for (let m = 0; m < 3; m++) { const b = a + m * Math.PI / 3; ctx.moveTo(sx - Math.cos(b) * l, sy - Math.sin(b) * l); ctx.lineTo(sx + Math.cos(b) * l, sy + Math.sin(b) * l); } ctx.stroke(); } ctx.restore(); } }
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(x - 140, y - 290); ctx.lineTo(x - 70, y - 380); ctx.lineTo(x - 30, y - 380); ctx.lineTo(x - 100, y - 290); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x + 250, y - 300, 20, 0, TAU); ctx.fill(); kreti(ctx, x + 250, y - 300, 32);
    ctx.strokeStyle = 'rgba(20,24,40,.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 230, y - 262); ctx.lineTo(x - 236, y - 80); ctx.moveTo(x + 52, y - 268); ctx.lineTo(x + 52, y - 80); ctx.moveTo(x + 330, y - 262); ctx.quadraticCurveTo(x + 336, y - 170, x + 300, y - 84); ctx.stroke();
    box(ctx, x - 90, y - 236, 54, 12, 6, '#5A6072'); box(ctx, x + 180, y - 236, 54, 12, 6, '#5A6072'); box(ctx, x - 250, y - 296, 40, 30, 8, '#7A8092');
    ctx.fillStyle = mix('#8A8270', '#FFE6A8', day); rr(ctx, x - 506, y - 214, 46, 30, 10); ctx.fill(); ctx.fillStyle = '#A82A34'; rr(ctx, x + 478, y - 230, 30, 40, 8); ctx.fill();
    // the old sheet: drops from above and drapes over the windshield and the front window, tucked at the bottom
    if (o.sheet > 0) { const s = E.out(clamp(o.sheet)), dy = (1 - s) * -380; ctx.save(); ctx.translate(0, dy); ctx.globalAlpha = clamp(o.sheet * 3);
      const sh = new Path2D(); sh.moveTo(x - 262, y - 250); sh.quadraticCurveTo(x - 190, y - 400, x - 70, y - 414); sh.lineTo(x + 70, y - 414); sh.quadraticCurveTo(x + 96, y - 330, x + 80, y - 206); sh.quadraticCurveTo(x + 40, y - 190, x + 10, y - 214); sh.quadraticCurveTo(x - 30, y - 196, x - 70, y - 216); sh.quadraticCurveTo(x - 120, y - 194, x - 160, y - 220); sh.quadraticCurveTo(x - 220, y - 200, x - 270, y - 236); sh.closePath();
      ctx.save(); ctx.translate(6, 12); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fill(sh); ctx.restore();
      ctx.fillStyle = lin(ctx, x - 260, 0, x + 70, 0, '#E8DCC4', '#F6EEDC', '#D8CCB2'); ctx.fill(sh); ctx.save(); ctx.clip(sh); ctx.strokeStyle = 'rgba(200,120,110,.5)'; ctx.lineWidth = 10; for (let k = -6; k < 10; k++) { ctx.beginPath(); ctx.moveTo(x - 300 + k * 50, y - 430); ctx.lineTo(x - 300 + k * 50 + 120, y - 220); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(120,100,80,.3)'; ctx.lineWidth = 6; for (const fxx of [-180, -60, 30]) { ctx.beginPath(); ctx.moveTo(x + fxx, y - 400); ctx.quadraticCurveTo(x + fxx + 20, y - 320, x + fxx - 6, y - 232); ctx.stroke(); } ctx.restore(); ctx.restore(); }
    ctx.restore && 0;
    tyre(fx, wy, R, ice); tyre(bx, wy, R, ice);
  }
  // a carport: two posts and a sloped metal roof over a car at x
  function carport(x, y, day) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(x - 640, y - 4, 1280, 16);
    for (const px of [x - 580, x + 580]) { ctx.fillStyle = lin(ctx, px - 16, 0, px + 16, 0, '#5A5E6C', '#8A90A2', '#4A4E5C'); ctx.fillRect(px - 16, y - 640, 32, 640); }
    ctx.fillStyle = lin(ctx, 0, y - 700, 0, y - 620, mix('#6A7080', '#B8BECC', day), mix('#3A3E4C', '#7A8092', day)); ctx.beginPath(); ctx.moveTo(x - 680, y - 640); ctx.lineTo(x + 680, y - 690); ctx.lineTo(x + 680, y - 650); ctx.lineTo(x - 680, y - 600); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4; for (let k = -12; k <= 12; k++) { const xx = x + k * 54; ctx.beginPath(); ctx.moveTo(xx, y - 664 - k * 1.9); ctx.lineTo(xx, y - 626 - k * 1.9); ctx.stroke(); } }
  // heat rising from the glass (x, y) up to the sky top ty: wavy amber ribbons; back 0..1 turns them back down at the cloud base by
  function heatRibbons(x, y, ty, a, lt, back = 0) { if (a <= 0) return; add(() => {
    const wave = (x0, y0, y1, k, dir, al) => { ctx.strokeStyle = `rgba(255,162,67,${0.85 * al})`; ctx.lineWidth = 9; ctx.setLineDash([46, 30]); ctx.lineDashOffset = -lt * 160 * dir; ctx.beginPath(); const s = y0 > y1 ? -12 : 12; for (let yy = y0; s < 0 ? yy >= y1 : yy <= y1; yy += s) { const xx = x0 + Math.sin(yy / 46 + k) * 22; yy === y0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke(); ctx.setLineDash([]);
      const ey = y1, ex = x0 + Math.sin(ey / 46 + k) * 22, d = s < 0 ? -1 : 1; ctx.fillStyle = `rgba(255,162,67,${al})`; ctx.beginPath(); ctx.moveTo(ex, ey + d * 26); ctx.lineTo(ex - 20, ey - d * 8); ctx.lineTo(ex + 20, ey - d * 8); ctx.closePath(); ctx.fill(); };
    for (let k = 0; k < 3; k++) { const ox = (k - 1) * 80; wave(x + ox, y, ty, k, 1, a); if (back > 0) wave(x + ox + 40, ty + 30, lerp(ty + 60, y - 30, back), k + 2, -1, a * clamp(back * 2)); glow(x + ox, ty, 70, 'rgba(255,162,67,A)', 0.4 * a); } }); }
  function thermo(x, y, h, lev, col, zeroLev) {
    box(ctx, x - 48, y, 96, h, 48, 'rgba(14,12,22,.96)'); ctx.strokeStyle = '#C8C4E0'; ctx.lineWidth = 6; rr(ctx, x - 48, y, 96, h, 48); ctx.stroke();
    box(ctx, x - 22, y + 24 + (1 - lev) * (h - 64), 44, lev * (h - 64) + 40, 22, col); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y + h + 12, 72, 0, TAU); ctx.fill(); add(() => glow(x, y + h + 12, 140, 'rgba(255,255,255,A)', 0.08));
    for (let k = 0; k < 9; k++) { ctx.strokeStyle = '#C8C4E0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 48, y + 40 + k * (h - 80) / 8); ctx.lineTo(x + 72, y + 40 + k * (h - 80) / 8); ctx.stroke(); }
    const zy = y + 24 + (1 - zeroLev) * (h - 64); ctx.strokeStyle = C.cool; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 100, zy); ctx.lineTo(x - 56, zy); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = '800 40px Rubik'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText('0°', x - 110, zy); return zy; }

  // ================================================================ scenes
  const P = [600, 1120]; // where the hot water hits the glass (front view)
  // 1. hook (L0): the frosted windshield at dawn; a kettle comes in from the right and pours; steam; at "ينكسر" the glass cracks
  function hook(lt, t) {
    const T0 = at('L0'), th = at('L0:حار') - T0, tn = at('L0:انتبه') - T0, tk = at('L0:ينكسر') - T0;
    const inK = E.out(clamp((lt + 0.1) / 0.7)) - E.inout(clamp((lt - tk - 0.15) / 0.6)), tilt = E.inout(clamp((lt - th + 0.6) / 0.5)), pour = clamp((lt - th + 0.2) / 0.25) * (1 - clamp((lt - tk + 0.1) / 0.3)), melt = clamp((lt - th) / 1.6), crk = E.out(clamp((lt - tk + 0.05) / 0.5));
    const c = camera([{ x: 560, y: 1080, z: 1.22 }, { t: th + 0.2, x: 560, y: 1060, z: 1.08 }, { t: tn + 0.3, x: 580, y: 1080, z: 1.16 }, { t: tk + 0.35, x: P[0], y: P[1] + 20, z: 1.34 }], lt);
    ctx.fillStyle = '#1A2350'; ctx.fillRect(0, 0, W, H);
    let tip;
    withCam(c, () => { frontCar({ lt, holes: [{ x: P[0], y: P[1], r: 230 * melt }, { x: P[0] - 30, y: P[1] + 90, r: 120 * melt }] });
      cracks(P[0], P[1], crk);
      tip = kettle(lerp(1450, 1010, inK), lerp(860, 900, inK), lerp(0.15, -0.5, tilt), 1.1);
      stream(tip[0], tip[1], P[0] + 10, P[1] - 10, pour, lt);
      steam(P[0], P[1], lt, clamp(melt * 2) * (1 - crk * 0.5)); });
    film(lt, false); scrim(0.75);
    if (t > at('L1') - 0.35) return '';
    return lt > tk - 0.25 ? label(540, 1640, 'صدمة حرارية', C.bad, q('L0:ينكسر', t), 'c') : '';
  }

  // 2. inside the glass (L1): the glass cut open; molecules; the hot top-left part spreads apart, the cold part stays tight; a crack splits it
  function glass(lt, t) {
    const T0 = at('L1'), tm = at('L1:تمدد') - T0, tb = at('L1:الباقي') - T0, tc = at('L1:ويتشقق') - T0;
    const hot = E.inout(clamp((lt - tm + 0.5) / 0.9)), crack = E.expo(clamp((lt - tc + 0.1) / 0.6)), side = clamp((lt - tb + 0.4) / 0.6);
    const c = camera([{ x: 540, y: 1180, z: 0.95 }, { t: tm + 0.4, x: 330, y: 1170, z: 1.18 }, { t: tb + 0.4, x: 760, y: 1170, z: 1.12 }, { t: tc + 0.3, x: 500, y: 1170, z: 1.42 }], lt);
    ctx.fillStyle = '#0C1424'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.fillStyle = lin(ctx, 0, 300, 0, 2200, '#0E1830', '#0A1020'); ctx.fillRect(-600, -200, 2400, 2600);
      add(() => { glow(260, 1000, 600, 'rgba(255,150,70,A)', 0.25 * hot); glow(820, 1200, 600, 'rgba(90,170,255,A)', 0.18); });
      // the slab edge
      const y0 = 900, y1 = 1500, split = 500 + Math.sin(lt * 3) * 2;
      ctx.fillStyle = lin(ctx, 0, y0, 0, y1, 'rgba(160,210,240,.32)', 'rgba(90,150,200,.22)'); ctx.fillRect(-600, y0, 2400, y1 - y0);
      ctx.strokeStyle = 'rgba(200,235,255,.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-600, y0); ctx.lineTo(1800, y0); ctx.moveTo(-600, y1); ctx.lineTo(1800, y1); ctx.stroke();
      // frost on top of the cold part
      const rf = rng(3); ctx.fillStyle = 'rgba(230,244,255,.85)'; for (let k = 0; k < 90; k++) { const fx = lerp(split + 40, 1800, rf()), fy = y0 - 6 - rf() * 22; ctx.beginPath(); ctx.arc(fx, fy, 3 + rf() * 6, 0, TAU); ctx.fill(); }
      // hot water lying on the hot part, steam
      ctx.fillStyle = 'rgba(120,190,255,.7)'; ctx.beginPath(); ctx.moveTo(-600, y0); for (let x = -600; x <= split - 30; x += 20) ctx.lineTo(x, y0 - 26 - Math.sin(x / 40 + lt * 4) * 6); ctx.lineTo(split - 30, y0); ctx.closePath(); ctx.fill();
      steam(150, y0 - 30, lt, 0.8 + 0.4 * hot, 12, 600);
      ctx.fillStyle = lin(ctx, 0, 1560, 0, 2200, '#1C1E28', '#0E0F14'); ctx.beginPath(); ctx.moveTo(-600, 1600); ctx.quadraticCurveTo(540, 1540, 1800, 1600); ctx.lineTo(1800, 2400); ctx.lineTo(-600, 2400); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#08090C'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-200, 1560); ctx.lineTo(700, 1528); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-600, 1602); ctx.quadraticCurveTo(540, 1542, 1800, 1602); ctx.stroke();
      // molecules
      const r = rng(11);
      for (let gy = y0 + 34; gy < y1 - 20; gy += 52) for (let gx = -580; gx < 1800; gx += 52) {
        const left = gx < split, hx = left ? hot * (1 - clamp((split - gx) / 900) * 0) : 0, j = r();
        let px = gx, py = gy + ((gx / 52) & 1) * 0;
        if (left) { px = split - (split - gx) * (1 + 0.12 * hx) + Math.sin(lt * 18 + j * 9) * 6 * hx; py = gy + Math.cos(lt * 16 + j * 7) * 5 * hx; }
        if (crack > 0 && Math.abs(gx - split) < 80) px += (gx < split ? -1 : 1) * 26 * crack;
        if (py < y0 + 14 || py > y1 - 14) continue;
        const col = left ? mix('#7FE0FF', '#FFA243', hx) : '#7FE0FF';
        add(() => glow(px, py, 22, left && hx > 0.3 ? 'rgba(255,162,67,A)' : 'rgba(127,224,255,A)', 0.35));
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px, py, 9, 0, TAU); ctx.fill();
      }
      // expansion arrows on the hot part
      if (hot > 0.1) { ctx.strokeStyle = C.heat; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.globalAlpha = clamp(hot * 1.4); ctx.lineWidth = 12; for (const [ax, dir] of [[90, -1], [370, 1]]) { const len = 80 * hot, Y = 1200; ctx.fillStyle = 'rgba(10,8,16,.8)'; ctx.beginPath(); ctx.arc(ax + dir * len * 0.5, Y, 62, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(ax, Y); ctx.lineTo(ax + dir * len, Y); ctx.lineTo(ax + dir * (len - 24), Y - 24); ctx.moveTo(ax + dir * len, Y); ctx.lineTo(ax + dir * (len - 24), Y + 24); ctx.stroke(); } ctx.globalAlpha = 1; }
      // the crack: a jagged split down the slab at the border
      if (crack > 0) { const rc = rng(41); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath(); let yy = y0 - 10, xx = split; ctx.moveTo(xx, yy); while (yy < lerp(y0, y1 + 10, crack)) { yy += 26; xx = split + (rc() - 0.5) * 40; ctx.lineTo(xx, yy); } ctx.stroke(); add(() => glow(split, (y0 + y1) / 2, 300, 'rgba(255,93,108,A)', 0.5 * crack)); }
    });
    vign(); film(lt, hot > 0.5); scrim(0.75);
    if (t > at('L2') - 0.35) return '';
    const p = proj(c), [hx, hy] = p(230, 1400), [cx, cy] = p(820, 1400);
    return (lt > tm - 0.3 ? label(clamp(hx, 200, 520), clamp(hy, 1100, 1640), 'ساخن يتمدد', C.heat, q('L1:تمدد', t), 'c') : '')
      + (lt > tb - 0.3 ? label(clamp(cx, 600, 880), clamp(cy, 1100, 1640), 'بعده بارد', C.cool, q('L1:الباقي', t), 'c') : '');
  }

  // 3. the clear night (L2-L3): the street under the stars; frost grows on the car glass; heat ribbons rise from the glass to the sky
  const GX = 540 - 90, GY = GROUND - 330; // the side windshield's centre (car at x 540)
  function night(lt, t) {
    const T0 = at('L2'), tj = at('L2:يجمد') - T0, tz = at('L2:الصفر') - T0, t3 = at('L3') - T0, th = at('L3:حرارته') - T0, ts = at('L3:للسما') - T0, ta = at('L3:الهوى') - T0;
    const ice = lerp(0.25, 1, E.inout(clamp((lt - tj + 0.3) / 1.2))), rib = clamp((lt - th + 0.4) / 0.6), cold = E.inout(clamp((lt - ta + 0.5) / 0.7));
    const c = camera([{ x: 560, y: 1200, z: 1.0 }, { t: tj + 0.3, x: GX, y: GY, z: 1.45 }, { t: tz + 0.4, x: 520, y: 1160, z: 1.08 }, { t: th + 0.3, x: 500, y: 980, z: 0.95 }, { t: ts + 0.5, x: 520, y: 640, z: 0.9 }, { t: ta + 0.3, x: GX, y: GY + 10, z: 1.5 }], lt);
    ctx.fillStyle = '#04060F'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { street(lt); car(540, GROUND + 60, { ice, cold }); heatRibbons(GX, GY - 60, 300, rib * (1 - cold), lt); });
    film(lt, false); scrim(0.75);
    if (t > at('L4') - 0.35) return '';
    const p = proj(c), [gx, gy] = p(GX, GROUND + 140);
    return (lt > tz - 0.3 && lt < t3 - 0.2 ? label(540, 1640, 'الجو: ' + num('+3°'), C.heat, q('L2:الصفر', t), 'c') : '')
      + (lt > ts - 0.2 && lt < ta - 0.3 ? label(540, 1640, 'الحرارة تطلع للسما', C.heat, q('L3:للسما', t), 'c') : '')
      + (lt > ta - 0.3 ? label(clamp(gx, 300, 780), clamp(gy, 1360, 1640), 'أبرد من الهوى', C.cool, q('L3:الهوى', t), 'c') : '');
  }

  // 4. the numbers (L4): the street blurred behind; two thermometers: the air at +3, the glass under the zero line
  function number(lt, t) {
    const T0 = at('L4'), t3 = at('L4:3') - T0, tz = at('L4:الصفر') - T0;
    const up = E.expo(clamp((lt - t3 + 0.2) / 0.9)), down = E.inout(clamp((lt - tz + 0.6) / 0.8));
    const c = camera([{ x: 540, y: 1120, z: 0.92 }, { t: t3 + 0.2, x: 680, y: 1080, z: 1.06 }, { t: tz + 0.2, x: 420, y: 1100, z: 1.06 }, { t: tz + 1.4, x: 540, y: 1110, z: 0.98 }], lt);
    ctx.fillStyle = '#04060F'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.filter = 'blur(14px)'; withCam({ x: GX, y: GY, z: 1.3 }, () => { street(lt); car(540, GROUND + 60, { ice: 1, cold: 1 }); }); ctx.restore(); dim(0.66);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 1396, 0, 1440, '#C8DCEE', '#6A8098'); ctx.fillRect(-300, 1396, 1700, 22); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-300, 1418, 1700, 12);
      ctx.fillStyle = 'rgba(0,0,0,.4)'; for (const x of [330, 760]) { ctx.beginPath(); ctx.ellipse(x, 1396, 100, 10, 0, 0, TAU); ctx.fill(); }
      const zl = 0.42; thermo(760, 760, 560, lerp(zl, zl + 0.16, up), mix('#B8BCC8', C.heat, up), zl); thermo(330, 760, 560, lerp(zl, zl - 0.2, down), mix('#B8BCC8', C.cool, down), zl);
      add(() => { glow(760, 900, 260, 'rgba(255,162,67,A)', 0.15 * up); glow(330, 1100, 260, 'rgba(127,224,255,A)', 0.2 * down); }); });
    film(lt, false); scrim(0.7);
    if (t > at('L5') - 0.35) return '';
    const p = proj(c), [ax, ay] = p(760, 700), [gx, gy] = p(330, 700), [bx, by] = p(760, 1470), [cx, cy] = p(330, 1470);
    const v = Math.round(3 * up);
    return label(clamp(ax, 560, 860), clamp(ay, 620, 900), 'الهوى', C.heat, q('L4', t, 0.5), 'c') + label(clamp(gx, 220, 520), clamp(gy, 620, 900), 'الجام', C.cool, q('L4', t, 0.6), 'c')
      + (lt > t3 - 0.3 ? rise(q('L4:3', t), `<div style="display:flex;align-items:baseline;gap:12px;direction:rtl;padding:4px 30px;border-radius:36px;background:rgba(10,6,12,.94);border:3px solid ${C.heat};box-shadow:0 0 40px ${C.heat}55"><div style="font-weight:900;font-size:130px;line-height:1.05;color:${C.heat}">${num('+' + v + '°')}</div></div>`, `position:absolute;top:${clamp(by, 1460, 1560)}px;left:${clamp(bx, 620, 800)}px;translate:-50% 0`) : '')
      + (lt > tz - 0.6 ? rise(q('L4:الصفر', t, 0.5), `<div style="padding:22px 30px;border-radius:36px;background:rgba(10,6,12,.94);border:3px solid ${C.cool};box-shadow:0 0 40px ${C.cool}55;font-weight:900;font-size:56px;color:${C.cool};white-space:nowrap;direction:rtl">تحت الصفر</div>`, `position:absolute;top:${clamp(cy + 22, 1480, 1580)}px;left:${clamp(cx, 230, 420)}px;translate:-50% 0`) : '');
  }

  // 5. clouds (L5): the same street; clouds roll in over the stars; the heat rises and comes back down; the glass stays clear
  function clouds(lt, t) {
    const T0 = at('L5'), tg = at('L5:الغيم') - T0, tr = at('L5:الحرارة') - T0, tb = at('L5:البطانية') - T0, tn = at('L5:نادراً') - T0;
    const cl = clamp((lt - tg + 0.8) / 1.6), back = E.inout(clamp((lt - tr + 0.1) / 1.0)), ice = lerp(0.85, 0, E.inout(clamp((lt - tb) / 1.2)));
    const c = camera([{ x: 560, y: 960, z: 0.9 }, { t: tr + 0.2, x: 520, y: 1000, z: 0.98 }, { t: tb + 0.4, x: GX + 20, y: GY - 40, z: 1.32 }, { t: tn + 0.4, x: 540, y: 1180, z: 1.0 }], lt);
    ctx.fillStyle = '#04060F'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { street(lt, { clouds: cl }); car(540, GROUND + 60, { ice, heat: back * 0.6 }); heatRibbons(GX, GY - 60, 900, clamp((lt - tr + 0.5) / 0.5), lt, back); });
    film(lt, back > 0.5); scrim(0.75);
    if (t > at('L6') - 0.35) return '';
    return (lt > tb - 0.2 && lt < tn - 0.3 ? label(540, 1640, 'الحرارة ترجع للجام', C.heat, q('L5:البطانية', t), 'c') : '')
      + (lt > tn - 0.3 ? rise(q('L5:نادراً', t), card(C.good, ICON.check, 'الليل الغايم: نادراً يجمد'), center(1580)) : '');
  }

  // 6. the tips (L6): the clear night; an old sheet drops over the windshield; the camera slides right to a car under a carport roof
  function tips(lt, t) {
    const T0 = at('L6'), tg = at('L6:غطي') - T0, tq = at('L6:قديم') - T0, tk = at('L6:أو') - T0, ts = at('L6:سقف') - T0;
    const sheet = clamp((lt - tg + 0.1) / 0.6);
    const c = camera([{ x: 560, y: 1120, z: 1.0 }, { t: tg + 0.3, x: 450, y: 1150, z: 1.3 }, { t: tq + 0.4, x: 520, y: 1130, z: 1.12 }, { t: ts + 0.2, x: 1900, y: 1080, z: 0.92, ease: E.inout }, { t: ts + 1.3, x: 1920, y: 1120, z: 1.02 }], lt);
    ctx.fillStyle = '#04060F'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { street(lt); car(540, GROUND + 60, { ice: 0, sheet }); carport(1920, GROUND + 60, 0); car(1920, GROUND + 60, { ice: 0 });
      add(() => glow(1920, GROUND - 640, 420, 'rgba(255,214,150,A)', 0.25)); box(ctx, 1880, GROUND - 638, 80, 18, 6, '#3A3E4C'); ctx.fillStyle = '#FFE8B8'; ctx.beginPath(); ctx.ellipse(1920, GROUND - 616, 34, 8, 0, 0, TAU); ctx.fill(); });
    film(lt, true); scrim(0.75);
    if (t > at('L7') - 0.3) return '';
    return (lt > tg - 0.2 && lt < tk - 0.1 ? rise(q('L6:غطي', t), card(C.good, ICON.check, 'غطي الجام بشرشف'), center(1590)) : '')
      + (lt > ts - 0.3 ? rise(q('L6:سقف', t), card(C.good, ICON.check, 'أو خليها تحت سقف'), center(1590)) : '');
  }

  // 7. the morning (L7): the front view in daylight; the defrost warms the glass from the bottom; a plastic scraper clears lanes; plastic yes, metal no
  function morning(lt, t) {
    const T0 = at('L7'), th = at('L7:التدفئة') - T0, tm = at('L7:بمكشطة') - T0, tp = at('L7:بلاستيك') - T0, ti = at('L7:حديد') - T0;
    const def = clamp((lt - th + 0.3) / 0.6), melt = lerp(1400, 1180, E.inout(clamp((lt - th) / 2.2))), scr = clamp((lt - tm + 0.2) / 1.6);
    const lanes = []; const lane = (k, u) => { if (u <= 0) return null; const y = 930 + k * 52, x0 = 200, x1 = lerp(200, 880, E.inout(clamp(u))); lanes.push({ x0, x1, y, h: 58 }); return [x1, y]; };
    let blade = null; for (let k = 0; k < 4; k++) { const b = lane(k, scr * 4 - k); if (b && scr * 4 - k < 1.0) blade = b; }
    const c = camera([{ x: 540, y: 1060, z: 1.06 }, { t: th + 0.3, x: 540, y: 1110, z: 1.16 }, { t: tm + 0.3, x: 560, y: 1050, z: 1.22 }, { t: ti + 0.3, x: 540, y: 1060, z: 1.14 }], lt);
    ctx.fillStyle = '#4A4A86'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { frontCar({ lt, day: 1, defrost: def, melt, lanes });
      if (blade) { const [bx, by] = blade; ctx.save(); ctx.translate(bx, by); ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(ctx, -10, -40, 40, 90, 8); ctx.fill(); ctx.fillStyle = '#2E86D8'; rr(ctx, -6, -46, 28, 92, 6); ctx.fill(); ctx.fillStyle = '#5AB0FF'; ctx.fillRect(-6, -46, 8, 92); ctx.fillStyle = '#1E5A9A'; rr(ctx, -920, -16, 914, 32, 14); ctx.fill(); ctx.restore(); }
      if (def > 0) add(() => { const r = rng(4); for (let k = 0; k < 18; k++) { const u = (r() + lt * 0.6) % 1; ctx.strokeStyle = `rgba(255,170,90,${0.3 * def * Math.sin(u * Math.PI)})`; ctx.lineWidth = 6; const sx = 200 + r() * 680; ctx.beginPath(); ctx.moveTo(sx, 1320 - u * 200); ctx.quadraticCurveTo(sx + 20, 1300 - u * 220, sx - 10, 1280 - u * 240); ctx.stroke(); } }); });
    film(lt, true); scrim(0.7);
    if (t > at('L8') - 0.3) return '';
    const chip = (txt, col, icon, qq) => qq <= 0 ? '' : `<div style="opacity:${clamp(qq)};transform:translateY(${(1 - E.back(clamp(qq))) * 30}px);display:flex;align-items:center;gap:14px;padding:16px 30px;border-radius:40px;background:rgba(8,10,16,.94);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 60, icon, 2.6)}<div style="font-weight:800;font-size:52px;color:#fff;white-space:nowrap">${txt}</div></div>`;
    return (lt > th - 0.3 && lt < tp - 0.3 ? rise(q('L7:التدفئة', t), card(C.heat, ICON.sun, 'التدفئة على الجام'), center(1470)) : '')
      + (lt > tp - 0.3 ? `<div style="position:absolute;left:0;right:0;top:1480px;display:flex;justify-content:center;gap:24px;direction:rtl">${chip('بلاستيك', C.good, ICON.check, q('L7:بلاستيك', t))}${chip('حديد', C.bad, XMARK, q('L7:حديد', t))}</div>` : '');
  }

  // 8. the end (L8): the street in the morning sun, clear glass; the camera pulls back and rises; the end card
  function end(lt, t) {
    const tk = at('L8:كريتيفيا') - at('L8');
    const c = camera([{ x: GX, y: GY, z: 1.4 }, { t: 1.4, x: 560, y: 1160, z: 1.0 }, { t: Math.max(2.2, tk + 0.3), x: 600, y: 760, z: 1.15 }], lt);
    ctx.fillStyle = '#2A4A8A'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { street(lt, { day: 1 }); car(540, GROUND + 60, { day: 1 }); });
    dim(clamp((t - at('L8:كريتيفيا') + 0.35) / 0.5) * 0.92); film(lt, true); scrim(0.6);
    return (t < at('L8:كريتيفيا') - 0.4 ? rise(q('L8:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا كل واحد عنده سيارة'), center(1590)) : '') + endCard((t - at('L8:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 600, y: 1210 }, draw: glass },
    { from: 'L2', enter: { type: 'pull', x: 450, y: 1130 }, draw: night },
    { from: 'L4', enter: { type: 'dip' }, draw: number },
    { from: 'L5', enter: { type: 'morph' }, draw: clouds },
    { from: 'L6', enter: { type: 'whipL' }, draw: tips },
    { from: 'L7', enter: { type: 'reveal', x: 200, y: 700 }, draw: morning },
    { from: 'L8', enter: { type: 'pull', x: 450, y: 1170 }, draw: end }
  ];
  CINE.scenes.forEach(z => { const d = z.draw; z.draw = (lt, t) => d(Math.max(0, lt), t); });
})();
