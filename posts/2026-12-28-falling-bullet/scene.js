// Reel: a bullet fired into the air comes back. 28 Dec 2026, before New Year's Eve.
// Facts: a rifle bullet fired straight up reaches about 2.7-3 km (HowStuffWorks 2743 m; Astronomy.com about 3050 m); the Burj Khalifa is
// 828 m, so more than three times. It stops, tumbles and falls at about 90 m/s = 324 km/h; about 61 m/s = 220 km/h is enough to go
// through the skull (ABC News; SoundThinking; Wikipedia "Celebratory gunfire"). Fired at an angle it keeps more of its speed and lands
// far away (same sources). Iraq's Ministry of Health: 43 gunshot injuries on New Year's night 2026 (Xinhua, 1 Jan 2026).
// Never drawn: a person shooting, a weapon, blood.
// Worlds: a Baghdad roof on New Year's Eve, the bullet comes down through a plastic chair → pull: the height against the tower ×3 →
// zoom: the top of the flight among the stars → whipU: the fall, then the head as an x-ray → whipL: two districts and the arc →
// dip: 43 lights on a hospital wall → whipR: a warm room under a roof → reveal: end card. Kreti: roof tank, wall picture. Drawn only.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }).concat((() => { const l = keys[keys.length - 1]; return [{ t: Math.max(prev + 0.5, (l.t || 0) + 3), x: l.x + 24, y: l.y - 10, z: l.z * 1.05, ease: E.inout }]; })()), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const box = (g, x, y, w, h, r, f) => { g.fillStyle = f; rr(g, x, y, w, h, r); g.fill(); };
  const poly = (g, f, ...p) => { g.fillStyle = f; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  const lin = (g, x0, y0, x1, y1, ...s) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col.replace('A', a)); q.addColorStop(1, col.replace('A', 0)); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { if (a > 0) { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); } };
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const par = (c, d, x0 = 540, y0 = 1000) => ({ x: x0 + (c.x - x0) * d, y: y0 + (c.y - y0) * d, z: 1 + (c.z - 1) * d }); // a slower camera for far layers
  const scrim = (a = 0.7) => { ctx.fillStyle = lin(ctx, 0, 180, 0, 640, `rgba(6,5,10,${a})`, 'rgba(6,5,10,0)'); ctx.fillRect(0, 0, W, 640); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.94);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const q = (a, t, d = 0.4) => (t - at(a) + 0.05) / d;
  const kreti = (g, x, y, s) => { if (window.KRETI_IMG) g.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); };
  const mix = (a, b, u) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join(''); };
  const vign = (a = 0.5) => { const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); };
  const proj = c => (x, y) => [Math.round(W / 2 + (x - c.x) * c.z), Math.round(H / 2 + (y - c.y) * c.z)];
  const XMARK = 'M6 6 L18 18 M18 6 L6 18';
  const bigNum = (v, col, size, sub) => `<div style="text-align:center"><div style="font-weight:900;font-size:${size}px;line-height:1.05;color:${col};text-shadow:0 0 60px ${col}88,0 6px 20px rgba(0,0,0,.7)">${num(v)}</div>${sub ? `<div style="direction:rtl;font-weight:800;font-size:60px;color:#fff;text-shadow:0 4px 16px rgba(0,0,0,.8)">${sub}</div>` : ''}</div>`;
  // the profile head (from the nosebleed reel, a different man): origin = the front of the neck base, faces right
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
    ctx.fillStyle = lin(ctx, 0, 0, 0, 700 * s, o.top || '#3F7A6A', o.top2 || '#1F4A48'); ctx.beginPath(); ctx.moveTo(-330 * s, 760 * s); ctx.bezierCurveTo(-330 * s, 200 * s, -260 * s, 70 * s, -60 * s, 50 * s); ctx.lineTo(120 * s, 50 * s); ctx.bezierCurveTo(300 * s, 80 * s, 360 * s, 200 * s, 380 * s, 760 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(-150 * s, 200 * s); ctx.quadraticCurveTo(-120 * s, 420 * s, -170 * s, 700 * s); ctx.moveTo(230 * s, 220 * s); ctx.quadraticCurveTo(200 * s, 420 * s, 250 * s, 700 * s); ctx.stroke();
    ctx.fillStyle = o.xray ? '#2A3F66' : '#F0E6D6'; ctx.beginPath(); ctx.ellipse(-20 * s, 58 * s, 150 * s, 40 * s, 0, 0, TAU); ctx.fill();
    ctx.rotate(rot); ctx.scale(s, s);
    // neck + head
    ctx.fillStyle = lin(ctx, -200, 0, 260, 0, '#A86E50', '#CC8E68', '#DCA27C'); ctx.fill(HEAD);
    if (o.xray > 0) { ctx.save(); ctx.globalAlpha = o.xray; ctx.fillStyle = '#16203A'; ctx.fill(HEAD); ctx.restore(); }
    ctx.save(); ctx.clip(HEAD); ctx.fillStyle = 'rgba(80,40,30,.18)'; ctx.beginPath(); ctx.ellipse(-120, -300, 160, 320, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = o.xray > 0 ? mix('#2A1A20', '#2A3A5A', o.xray) : '#2A1A20'; ctx.fill(HAIR);
    if (!(o.xray > 0.5)) { // a short beard, and the flush of a held sneeze
      ctx.save(); ctx.clip(HEAD); ctx.fillStyle = 'rgba(44,28,26,.8)'; ctx.beginPath(); ctx.moveTo(-60, -260); ctx.bezierCurveTo(-30, -170, 60, -150, 140, -186); ctx.bezierCurveTo(170, -206, 196, -216, 214, -222); ctx.lineTo(206, -214); ctx.bezierCurveTo(186, -206, 184, -190, 208, -188); ctx.lineTo(240, -180); ctx.lineTo(240, -90); ctx.lineTo(80, -90); ctx.bezierCurveTo(0, -100, -60, -170, -78, -240); ctx.closePath(); ctx.fill();
      if (o.flush > 0) { glow(120, -300, 150, 'rgba(255,60,50,A)', 0.55 * o.flush); glow(60, -80, 120, 'rgba(255,60,50,A)', 0.4 * o.flush); } ctx.restore(); }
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
      if (o.skull) { ctx.globalAlpha = 1; const k = o.skull; ctx.strokeStyle = mix('#6E8CC0', '#FFF4EC', k); ctx.lineWidth = 22; ctx.stroke(); add(() => { ctx.strokeStyle = `rgba(255,90,90,${0.5 * k})`; ctx.lineWidth = 44; ctx.stroke(); }); ctx.fillStyle = 'rgba(214,176,196,.5)'; for (const [a, b, c1, d] of [[-90, -400, 96, 84], [20, -450, 110, 80], [100, -390, 70, 62], [-20, -350, 120, 60]]) { ctx.beginPath(); ctx.ellipse(a, b, c1, d, 0, 0, TAU); ctx.fill(); } }
      if (o.airway !== false) { // airway: nostril → nasal cavity (floor) → back of the nose → throat → down the neck
      ctx.fillStyle = 'rgba(255,155,176,.28)'; ctx.beginPath(); ctx.moveTo(240, -250); ctx.bezierCurveTo(200, -300, 120, -330, 40, -320); ctx.bezierCurveTo(-10, -316, -30, -290, -20, -260); ctx.lineTo(0, -120); ctx.lineTo(10, 70); ctx.lineTo(60, 70); ctx.lineTo(52, -120); ctx.bezierCurveTo(60, -200, 80, -250, 130, -262); ctx.bezierCurveTo(180, -266, 214, -250, 232, -238); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,155,176,.85)'; ctx.lineWidth = 5; ctx.stroke();
      // turbinates
      ctx.strokeStyle = 'rgba(255,155,176,.6)'; ctx.lineWidth = 6; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(180 - k * 10, -292 + k * 12); ctx.quadraticCurveTo(110, -300 + k * 14, 60, -296 + k * 14); ctx.stroke(); } }
      ctx.restore();
    }
    ctx.restore();
    const s2 = [NOSTRIL, MOUTH, SOFT].map(p => xf(x, y, s, rot, p[0], p[1]));
    return { nostril: s2[0], mouth: s2[1], soft: s2[2] };
  }
  const ROOF = 'M3 12 L12 4 L21 12 M6 10 V20 H18 V10', ARC = 'M3 19 C6 4 18 4 21 17 M21 17 L17 14 M21 17 L22 12', UPA = 'M12 20 V5 M6 11 L12 5 L18 11', DOWN = 'M12 4 V19 M6 13 L12 19 L18 13';
  // the bullet: a copper jacket, a groove, a flat base; the nose points up at rot 0; about 100 tall at s 1
  function bullet(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = lin(ctx, -17, 0, 17, 0, '#6E3A1C', '#E8A468', '#FFD9A8', '#C87A42', '#5E2E16'); ctx.beginPath(); ctx.moveTo(-17, 44); ctx.lineTo(-17, -4); ctx.bezierCurveTo(-16, -34, -6, -52, 0, -58); ctx.bezierCurveTo(6, -52, 16, -34, 17, -4); ctx.lineTo(17, 44); ctx.quadraticCurveTo(0, 52, -17, 44); ctx.fill(); ctx.fillStyle = 'rgba(70,30,10,.6)'; ctx.fillRect(-17, 14, 34, 7); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-6, -8, 2.6, 26, 0.06, 0, TAU); ctx.fill(); ctx.restore(); }
  const STARS = (() => { const r = rng(77); return Array.from({ length: 170 }, () => [r() * 2600 - 760, r() * 2400 - 300, 1 + r() * 2.8, r() * TAU]); })();
  const stars = (lt, a = 1) => { for (const [x, y, s, p] of STARS) { ctx.fillStyle = `rgba(240,244,255,${a * (0.45 + 0.35 * Math.sin(lt * 2 + p))})`; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill(); } };
  const FW = ['255,120,90', '255,210,110', '120,220,255', '190,130,255', '130,255,170'];
  function fireworks(lt, list, a = 1) { add(() => { for (const [i, [x, y, R, t0]] of list.entries()) { const cyc = 2.6, u0 = (lt + t0) / cyc, n = Math.floor(u0), u = (u0 - n) * cyc, z = rng(100 + i * 13 + n * 7), col = FW[(i + n) % 5], ox = x + (z() - 0.5) * 90, oy = y + (z() - 0.5) * 80; if (u < 0.35) { const k = u / 0.35; ctx.strokeStyle = `rgba(255,230,180,${0.7 * a})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ox, lerp(y + 620, oy, k) + 50); ctx.lineTo(ox, lerp(y + 620, oy, k)); ctx.stroke(); continue; } const b = (u - 0.35) / 1.7; if (b > 1) continue; const e = E.out(b), al = a * (1 - b) * (1 - b); glow(ox, oy, R * 1.5, `rgba(${col},A)`, 0.4 * al); ctx.lineCap = 'round'; for (let k = 0; k < 34; k++) { const an = k / 34 * TAU + z() * 0.1, d = R * (k % 2 ? 1 : 0.68) * e, g = 70 * b * b; ctx.strokeStyle = `rgba(${col},${al})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ox + Math.cos(an) * d * 0.72, oy + Math.sin(an) * d * 0.72 + g * 0.6); ctx.lineTo(ox + Math.cos(an) * d, oy + Math.sin(an) * d + g); ctx.stroke(); ctx.fillStyle = `rgba(255,250,235,${al})`; ctx.beginPath(); ctx.arc(ox + Math.cos(an) * d, oy + Math.sin(an) * d + g, 4.5, 0, TAU); ctx.fill(); } } }); }
  // ================================================================ the city at night (x -700..1900, ground line 1420), then the roof in front
  const CITY = layer(2600, 1300, g => { g.translate(700, -300); const r = rng(19); for (const [c, h0, h1, lit] of [['#2A2C5A', 260, 330, 0.35], ['#1C1E44', 140, 260, 0.5]]) for (let x = -700; x < 1900;) { const w = 90 + r() * 130, h = h0 + r() * h1, y = 1460 - h; g.fillStyle = c; g.fillRect(x, y, w, h + 200); if (r() > 0.5) { g.fillRect(x + w * 0.3, y - 34, 44, 34); g.fillRect(x + w * 0.7, y - 60, 5, 60); } for (let yy = y + 20; yy < 1440; yy += 44) for (let xx = x + 14; xx < x + w - 24; xx += 36) if (r() < lit) { g.fillStyle = ['rgba(255,208,130,.85)', 'rgba(255,184,110,.7)', 'rgba(190,214,255,.6)'][r() * 3 | 0]; g.fillRect(xx, yy, 17, 22); } x += w + 5; }
    for (const [x, h] of [[150, 760], [1250, 700]]) { g.fillStyle = '#23254E'; g.fillRect(x, 1460 - h, 30, h); g.fillRect(x - 12, 1460 - h * 0.8, 54, 16); g.beginPath(); g.moveTo(x - 4, 1462 - h); g.lineTo(x + 15, 1384 - h); g.lineTo(x + 34, 1462 - h); g.fill(); g.fillStyle = '#7CF29A'; g.fillRect(x + 6, 1468 - h * 0.8, 18, 5); } g.fillStyle = '#23254E'; g.beginPath(); g.arc(330, 1130, 92, Math.PI, 0); g.fill(); g.fillRect(238, 1130, 184, 330); });
  function sky(lt, c, o = {}) { ctx.fillStyle = lin(ctx, 0, 0, 0, 1500, '#070922', '#1A1C50', o.warm || '#5A3A78'); ctx.fillRect(-900, -900, 3200, 3000); stars(lt); }
  function roof(lt) { // our roof: parapet, tiles, a water tank with Kreti, a string of bulbs, a plastic chair
    ctx.fillStyle = lin(ctx, 0, 1380, 0, 1520, '#6A5670', '#4A3C58'); ctx.fillRect(-800, 1380, 2800, 150); ctx.fillStyle = '#8A7490'; ctx.fillRect(-800, 1366, 2800, 24); for (let x = -780; x < 1960; x += 150) { ctx.fillStyle = 'rgba(20,14,34,.35)'; rr(ctx, x, 1410, 110, 90, 8); ctx.fill(); }
    ctx.fillStyle = lin(ctx, 0, 1530, 0, 2200, '#5E4E66', '#2C2438'); ctx.fillRect(-800, 1530, 2800, 900); ctx.strokeStyle = 'rgba(16,10,30,.35)'; ctx.lineWidth = 5; for (let k = -9; k < 12; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 150, 1530); ctx.lineTo(540 + k * 300, 2300); ctx.stroke(); } for (const y of [1590, 1680, 1810, 1990]) { ctx.beginPath(); ctx.moveTo(-800, y); ctx.lineTo(2000, y); ctx.stroke(); }
    ctx.fillStyle = '#2A2438'; for (const x of [-210, 30]) ctx.fillRect(x, 1420, 18, 180); box(ctx, -260, 1130, 340, 310, 40, lin(ctx, -260, 0, 80, 0, '#8E94B0', '#E6EAF6', '#7C829E')); ctx.fillStyle = 'rgba(40,44,70,.25)'; for (let k = 0; k < 3; k++) ctx.fillRect(-260, 1200 + k * 80, 340, 9); box(ctx, -150, 1100, 120, 36, 12, '#7C829E'); box(ctx, -156, 1236, 130, 130, 28, '#F6F2FA'); kreti(ctx, -91, 1301, 100);
    const P = u => [lerp(80, 1700, u), 1090 + Math.sin(u * Math.PI * 3) * 46 * -1 + 60 * Math.sin(u * Math.PI)]; ctx.strokeStyle = '#15122A'; ctx.lineWidth = 5; ctx.beginPath(); for (let k = 0; k <= 60; k++) { const [x, y] = P(k / 60); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); for (let k = 1; k < 16; k++) { const [x, y] = P(k / 16), col = FW[k % 5]; ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.ellipse(x, y + 18, 11, 16, 0, 0, TAU); ctx.fill(); add(() => glow(x, y + 18, 76, `rgba(${col},A)`, 0.55 + 0.2 * Math.sin(lt * 3 + k))); } }
  function chair(x, y, s, hole) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(10, 300, 210, 26, 0, 0, TAU); ctx.fill(); const wv = '#EDEFF8', sh = '#B4B8D4'; for (const [a, b, d] of [[-120, -150, 290], [130, 160, 290], [-86, -100, 250], [96, 112, 250]]) { ctx.strokeStyle = d > 270 ? wv : sh; ctx.lineWidth = 24; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a, 60); ctx.lineTo(b, d); ctx.stroke(); }
    ctx.fillStyle = lin(ctx, 0, -260, 0, 30, '#F8F9FF', '#C4C8E0'); ctx.beginPath(); ctx.moveTo(-120, 20); ctx.lineTo(-128, -190); ctx.quadraticCurveTo(-120, -262, -40, -268); ctx.lineTo(50, -268); ctx.quadraticCurveTo(128, -262, 136, -190); ctx.lineTo(128, 20); ctx.closePath(); ctx.fill(); for (let k = 0; k < 5; k++) box(ctx, -86 + k * 38, -214, 16, 190, 8, '#5E5E8A'); ctx.fillStyle = lin(ctx, 0, 0, 0, 80, '#FFFFFF', '#B8BCD8'); ctx.beginPath(); ctx.moveTo(-140, 14); ctx.lineTo(148, 14); ctx.lineTo(176, 76); ctx.quadraticCurveTo(6, 100, -166, 76); ctx.closePath(); ctx.fill();
    if (hole > 0) { ctx.save(); ctx.translate(20, 46); ctx.scale(hole, hole); ctx.strokeStyle = '#3A3A5C'; ctx.lineWidth = 6; ctx.beginPath(); for (const [a, b] of [[-86, -12], [-60, 22], [70, -20], [92, 12], [30, 34], [-20, -28]]) { ctx.moveTo(0, 0); ctx.lineTo(a * 0.5, b * 0.6 + 4); ctx.lineTo(a, b); } ctx.stroke(); ctx.fillStyle = '#0E0C1C'; ctx.beginPath(); ctx.ellipse(0, 0, 24, 11, 0, 0, TAU); ctx.fill(); ctx.restore(); } ctx.restore(); }
  const FWL = [[180, 560, 220, 0.4], [820, 460, 270, 1.5], [1150, 700, 190, 2.3], [520, 760, 170, 3.1]];

  // ================================================================ scenes
  // 1. hook (L0): fireworks over the city; a streak goes up from the houses; it comes back through the chair on our roof
  function hook(lt, t) {
    const T0 = at('L0'), tu = at('L0:تنضرب') - T0, tw = at('L0:وين') - T0, tb = at('L0:ترجع') - T0 + 0.12, up = clamp((lt - tu) / 0.9), dn = clamp((lt - tb + 0.32) / 0.32), hit = lt - tb, sh = hit > 0 ? 16 * Math.exp(-hit * 7) : 0, CX = 660, CY = 1500;
    const c = camera([{ x: 640, y: 1060, z: 1.25 }, { t: Math.max(0.5, tu + 0.2), x: 600, y: 940, z: 1.0 }, { t: tw + 0.1, x: 620, y: 860, z: 1.06 }, { t: tb - 0.1, x: 650, y: 1240, z: 1.05 }, { t: tb + 0.45, x: 670, y: 1370, z: 1.5, ease: E.out }], lt);
    ctx.fillStyle = '#070922'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(Math.sin(lt * 70) * sh, Math.cos(lt * 57) * sh);
    withCam(par(c, 0.6), () => { sky(lt); fireworks(lt, FWL, 0.9); ctx.drawImage(CITY, -700, 300);
      if (up > 0 && lt < tw + 0.6) { const y1 = lerp(1200, -300, E.in ? E.in(up) * 0.4 + up * 0.6 : up), y0 = Math.min(1200, y1 + 620); add(() => { ctx.strokeStyle = lin(ctx, 0, y1, 0, y0, 'rgba(255,240,190,1)', 'rgba(255,150,60,0)'); ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(930, y1); ctx.lineTo(924, y0); ctx.stroke(); glow(930, y1, 90, 'rgba(255,220,140,A)', 0.9); if (up < 0.25) glow(924, 1200, 200, 'rgba(255,190,90,A)', 0.9 * (1 - up * 4)); }); } });
    withCam(c, () => { roof(lt); chair(CX, CY, 1, clamp(hit / 0.06));
      if (dn > 0 && hit < 0) { const y = lerp(300, CY + 46, dn); add(() => { ctx.strokeStyle = lin(ctx, 0, y - 700, 0, y, 'rgba(255,120,110,0)', 'rgba(255,190,170,.95)'); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(CX + 20, y - 700); ctx.lineTo(CX + 20, y); ctx.stroke(); }); bullet(CX + 20, y, 1, Math.PI + 0.4); }
      if (hit > 0) { const r = rng(8); add(() => glow(CX + 20, CY + 46, 300, 'rgba(255,200,150,A)', 0.9 * Math.exp(-hit * 6))); for (let k = 0; k < 26; k++) { const vx = (r() - 0.5) * 900, vy = -300 - r() * 700, s = Math.min(hit, 1.1), x = CX + 20 + vx * s, y = Math.min(CY + 306, CY + 40 + vy * s + 1300 * s * s); ctx.save(); ctx.translate(x, y); ctx.rotate(k + s * 9); ctx.fillStyle = k % 3 ? '#F2F4FF' : '#B4B8D4'; ctx.fillRect(-9, -5, 10 + r() * 14, 8); ctx.restore(); } const s = Math.min(hit, 0.7); bullet(CX + 20 + 150 * E.out(s / 0.7), CY + 290 - Math.abs(Math.sin(s * 8)) * 50 * (1 - s / 0.7), 0.8, 1.5 + (1 - s / 0.7) * 6); } }); ctx.restore();
    film(lt, false); scrim(0.75);
    return t > at('L1') - 0.4 ? '' : lt > tb + 0.25 ? rise((hit - 0.25) / 0.35, card(C.bad, ICON.warn, 'الرصاصة ترجع للناس'), center(1640)) : '';
  }

  // 2. how high (L1): true scale, 1 m = 3 px; a tower of 828 m, three on top of each other, the bullet near 2.8 km
  const TOWER = (g, x, y, s, a, ghost) => { g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); g.fillStyle = ghost ? 'rgba(150,186,250,.72)' : lin(g, -190, 0, 190, 0, '#5A78B8', '#C8DCFF', '#6A88C8'); const st = [[0, 190], [260, 176], [560, 150], [900, 122], [1240, 94], [1560, 68], [1840, 44], [2080, 24], [2260, 10], [2484, 2]]; g.beginPath(); g.moveTo(-190, 0); for (let i = 0; i < st.length - 1; i++) { g.lineTo(-st[i][1], -st[i][0]); g.lineTo(-st[i][1] * 0.96, -st[i + 1][0]); g.lineTo(-st[i + 1][1], -st[i + 1][0]); } for (let i = st.length - 1; i > 0; i--) { g.lineTo(st[i][1], -st[i][0]); g.lineTo(st[i - 1][1] * 0.96, -st[i][0]); g.lineTo(st[i - 1][1], -st[i - 1][0]); } g.closePath(); g.fill(); if (!ghost) { g.fillStyle = 'rgba(255,226,160,.75)'; const r = rng(3); for (let k = 0; k < 150; k++) { const yy = r() * 1700, w = 170 * (1 - yy / 2300); g.fillRect((r() - 0.5) * 2 * w * 0.85, -yy - 20, 9, 16); } } g.restore(); };
  function height(lt, t) {
    const T0 = at('L1'), tk = at('L1:كيلومتر') - T0, tm = at('L1:ثلاث') - T0, te = at('L1:خليفة') - T0, u = E.out(clamp((lt + 0.1) / Math.max(1.2, tk + 0.2))), by = lerp(-60, -9000, u), z1 = 0.115;
    const c = camera([{ x: 450, y: -900, z: 0.62 }, { t: 0.45, x: 450, y: -1900, z: 0.42 }, { t: Math.max(1.3, tk + 0.2), x: 380, y: -5500, z: z1 }, { t: tm + 0.4, x: 330, y: -5450, z: z1 }], lt);
    ctx.fillStyle = '#070922'; ctx.fillRect(0, 0, W, H); { ctx.fillStyle = lin(ctx, 0, 0, 0, H, '#04051A', '#131746', '#4A3A80'); ctx.fillRect(0, 0, W, H); ctx.save(); ctx.scale(0.8, 0.8); stars(lt); ctx.restore(); }
    withCam(c, () => { const lw = 1 / c.z; // the height lines
      for (let k = 0; k <= 3; k++) { ctx.fillStyle = `rgba(190,210,255,${k ? 0.35 : 0.8})`; ctx.fillRect(-6000, -k * 3000 - 1.5 * lw, 13000, 3 * lw); }
      ctx.fillStyle = '#0C0E2C'; ctx.fillRect(-6000, 0, 13000, 4000); { const r = rng(5); ctx.fillStyle = '#1C2050'; for (let x = -5600; x < 6400;) { const w = 120 + r() * 160, h = 60 + r() * 260; ctx.fillRect(x, -h, w, h); x += w + 14; } }
      TOWER(ctx, -400, 0, 1, 1, false); for (const k of [1, 2]) { const a = E.back(clamp((lt - tm + 0.15 - (k - 1) * 0.28) / 0.35)); if (a > 0) TOWER(ctx, -400, -2484 * k + (1 - a) * 500, 1, clamp(a), true); }
      add(() => { ctx.strokeStyle = lin(ctx, 0, by, 0, 0, 'rgba(255,214,130,1)', 'rgba(255,130,60,.25)'); ctx.lineWidth = Math.max(12, 9 * lw); ctx.beginPath(); ctx.moveTo(1300, by); ctx.lineTo(1300, 0); ctx.stroke(); glow(1300, by, 70 * lw, 'rgba(255,220,140,A)', 0.9); }); bullet(1300, by, Math.max(0.8, 0.95 * lw), 0); });
    film(lt, false); scrim(0.7);
    if (t > at('L2') - 0.35) return ''; const p = proj(c), b = p(1300, by), tw = p(-400, 0), km = (3 * u).toFixed(1).replace('.0', '');
    return (lt > 0.5 ? label(clamp(b[0] + 0, 560, 760), clamp(b[1] + 110, 640, 1500), num(km) + ' كيلومتر', C.gold, (lt - 0.5) / 0.3, 'c') : '') + (lt > tm - 0.2 ? label(clamp(tw[0], 200, 460), clamp(tw[1] + 46, 1300, 1720), 'برج خليفة ' + num('3×'), C.light, (lt - tm + 0.2) / 0.3, 'c') : '');
  }

  // 3. the top (L2): moon, stars, clouds far below; it slows, stands still, turns over and starts down
  const MOON = layer(520, 520, g => { const q0 = g.createRadialGradient(210, 200, 20, 260, 260, 230); q0.addColorStop(0, '#FFFDF2'); q0.addColorStop(0.7, '#E6E2D2'); q0.addColorStop(1, '#A8A6B0'); g.fillStyle = q0; g.beginPath(); g.arc(260, 260, 220, 0, TAU); g.fill(); g.save(); g.clip(); const r = rng(9); for (let k = 0; k < 26; k++) { g.fillStyle = `rgba(130,128,150,${0.12 + r() * 0.2})`; g.beginPath(); g.ellipse(60 + r() * 400, 60 + r() * 400, 14 + r() * 50, 10 + r() * 40, r() * 3, 0, TAU); g.fill(); } g.restore(); });
  const PUFF = layer(256, 256, g => { const r = rng(3); for (let k = 0; k < 22; k++) { const a = r() * TAU, d = r() * 62; glow(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 34 + r() * 30, 'rgba(255,255,255,A)', 0.2, g); } });
  function top(lt, t) {
    const T0 = at('L2'), ts = at('L2:توقف') - T0, td = at('L2:تنزل') - T0, up = E.out(clamp(lt / Math.max(0.8, ts))), fall = Math.max(0, lt - ts - 0.45), by = lerp(1480, 940, up) + 420 * fall * fall, rot = 0.1 * Math.sin(lt * 2) + Math.PI * 1.06 * E.inout(clamp((lt - ts - 0.2) / 1.1));
    const c = camera([{ x: 540, y: 1120, z: 1.0 }, { t: ts, x: 540, y: 960, z: 1.35 }, { t: Math.max(ts + 0.6, td), x: 540, y: 1060, z: 1.1 }], lt);
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, '#03041A', '#0E1240', '#2C2A6A'); ctx.fillRect(0, 0, W, H);
    withCam(par(c, 0.35), () => { stars(lt); add(() => glow(800, 720, 480, 'rgba(255,248,220,A)', 0.4)); ctx.drawImage(MOON, 620, 540, 360, 360); });
    withCam(par(c, 0.7), () => { const r = rng(12); for (let k = 0; k < 34; k++) { const x = -500 + r() * 2100 + lt * 16, y = 1640 + r() * 420, s = 420 + r() * 420; ctx.save(); ctx.globalAlpha = 0.5; ctx.drawImage(PUFF, x - s / 2, y - s / 3, s, s * 0.6); ctx.restore(); } });
    withCam(c, () => { const v = 1 - up; if (v > 0.03) add(() => { ctx.strokeStyle = lin(ctx, 0, by, 0, by + 700, `rgba(255,214,130,${0.9 * v})`, 'rgba(255,140,60,0)'); ctx.lineWidth = 40; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, by + 90); ctx.lineTo(540, by + 90 + 700 * v); ctx.stroke(); }); add(() => glow(540, by, 330, 'rgba(180,200,255,A)', 0.3)); bullet(540, by, 2.7, rot);
      const s = clamp((lt - ts + 0.1) / 0.3) * clamp((ts + 1.1 - lt) / 0.3); if (s > 0) { ctx.globalAlpha = s; ctx.strokeStyle = C.cool; ctx.lineWidth = 9; ctx.setLineDash([30, 24]); ctx.lineDashOffset = -lt * 60; ctx.beginPath(); ctx.arc(540, by, 240, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; } });
    vign(0.5); film(lt, false); scrim(0.6);
    return t > at('L3') - 0.3 ? '' : lt < ts - 0.1 ? '' : lt < ts + 1 ? rise(q('L2:توقف', t), card(C.cool, ICON.clock, 'سرعتها صفر'), center(1600)) : rise((lt - ts - 1) / 0.35, card(C.bad, DOWN, 'وتبدي تنزل'), center(1600));
  }

  // 4. the fall (L3): clouds rush up, the number climbs to 300+; then the x-ray of a head, a red ring on the crown
  function fall(lt, t) {
    const T0 = at('L3'), tn = at('L3:300') - T0, th = at('L3:وهاي') - T0, tk = at('L3:تخترق') - T0, x1 = E.inout(clamp((lt - th + 0.25) / 0.6)), v = Math.round(320 * E.out(clamp((lt + 0.1) / Math.max(0.7, tn + 0.25)))), c = camera([{ x: 540, y: 960, z: 0.92 }, { t: Math.max(0.6, tn), x: 540, y: 1000, z: 1.08 }, { t: th + 0.2, x: 540, y: 1080, z: 0.98 }, { t: tk + 0.2, x: 540, y: 1010, z: 1.24 }], lt);
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, '#080A2A', '#1C1E5A', '#5A3A78'); ctx.fillRect(0, 0, W, H);
    withCam(c, () => { const r = rng(6); for (let k = 0; k < 16; k++) { const u = (r() + lt * (0.9 + r() * 0.5)) % 1, x = -300 + r() * 1700, s = 420 + r() * 520; ctx.save(); ctx.globalAlpha = 0.34 * (1 - 0.7 * x1) * Math.sin(u * Math.PI); ctx.drawImage(PUFF, x - s / 2, lerp(2300, -500, u) - s / 2, s, s * 1.3); ctx.restore(); } ctx.lineCap = 'round'; for (let k = 0; k < 60; k++) { const u = (r() + lt * (1.6 + r())) % 1, x = -200 + r() * 1500, y = lerp(2300, -400, u); ctx.strokeStyle = `rgba(220,228,255,${(0.1 + 0.3 * r()) * (1 - 0.8 * x1)})`; ctx.lineWidth = 3 + 4 * r(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 180); ctx.stroke(); }
      if (x1 > 0) { ctx.save(); ctx.translate(0, (1 - x1) * 900); head(500, 1690, 1.18, 0, { xray: 1, airway: false, skull: 0.15 + 0.85 * clamp((t - at('L3:الجمجمة') + 0.3) / 0.35), top: '#1E2A5A', top2: '#0E1436' }); ctx.restore(); }
      const by = lerp(1040, 700 + 90 * E.inout(clamp((lt - tk + 0.2) / 0.5)), x1), bx = lerp(540, 500, x1) + Math.sin(lt * 9) * 6 * (1 - x1), rot = Math.PI * 0.8 + 7 * Math.min(lt, th) + 2.2 * Math.max(0, lt - th); add(() => { ctx.strokeStyle = lin(ctx, 0, by - 900, 0, by, 'rgba(255,90,90,0)', 'rgba(255,150,120,.75)'); ctx.lineWidth = lerp(90, 46, x1); ctx.beginPath(); ctx.moveTo(bx, by - 900); ctx.lineTo(bx, by - 40); ctx.stroke(); glow(bx, by, 300, 'rgba(255,120,90,A)', 0.5); }); bullet(bx, by, lerp(3, 1.35, x1), rot);
      const a = clamp((lt - tk + 0.1) / 0.3); if (a > 0) { const cx = 500, cy = 975; add(() => glow(cx, cy, 300, 'rgba(255,40,60,A)', 0.55 * a * (0.8 + 0.2 * Math.sin(lt * 12)))); ctx.globalAlpha = a; for (let k = 0; k < 3; k++) { const u = (lt * 1.1 + k / 3) % 1; ctx.strokeStyle = `rgba(255,90,100,${0.85 * (1 - u)})`; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy + 60, 120 + 170 * u, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke(); } ctx.globalAlpha = 1; } });
    vign(0.55); film(lt, false); scrim(0.75);
    if (t > at('L4') - 0.35) return '';
    return (lt < th - 0.2 ? rise((lt - 0.15) / 0.35, `<div style="text-align:center"><div style="font-weight:900;font-size:220px;line-height:1;color:${v >= 300 ? C.bad : '#fff'};text-shadow:0 0 60px rgba(255,90,90,.5),0 6px 20px rgba(0,0,0,.7)">${num((v >= 300 ? '+300' : String(v)))}</div><div style="direction:rtl;font-weight:800;font-size:58px;color:#fff;text-shadow:0 4px 16px rgba(0,0,0,.8)">كيلومتر بالساعة</div></div>`, 'position:absolute;left:0;right:0;top:1380px') : '') + (lt > tk - 0.1 ? rise(q('L3:تخترق', t), card(C.bad, ICON.warn, num('220') + ' كيلومتر بالساعة تكفي'), center(1640)) : '');
  }

  // 5. two districts (L4-L5): straight up against at an angle; the arc lands far away, on another street
  function arc(lt, t) {
    const T0 = at('L4'), tm = at('L4:مايلة') - T0, tf = at('L4:أسرع') - T0, tb = at('L4:بعيد') - T0, t5 = at('L5') - T0, th = at('L5:بحي') - T0, A = u => [lerp(150, 1625, u), lerp(1190, 1495, u) - 4 * 860 * u * (1 - u)], ua = clamp((lt - 0.35) / Math.max(0.7, tf - 0.45)), ub = clamp((lt - tf + 0.1) / Math.max(0.5, tb - tf + 0.25)), u1 = 0.5 * (1 - (1 - ua) * (1 - ua)) + 0.5 * ub * ub, gone = clamp((lt - tb - 0.35) / 0.3);
    const c = camera([{ x: 260, y: 1180, z: 1.05 }, { t: Math.max(0.8, tm), x: 620, y: 1000, z: 0.62 }, { t: tb, x: 960, y: 1010, z: 0.58 }, { t: Math.max(tb + 0.6, th), x: 1640, y: 1300, z: 1.12 }], lt);
    ctx.fillStyle = '#070922'; ctx.fillRect(0, 0, W, H);
    withCam(par(c, 0.4, 900), () => { ctx.fillStyle = lin(ctx, 0, -600, 0, 1700, '#050722', '#1A1C50', '#6A3E7C'); ctx.fillRect(-2400, -1600, 6600, 4600); ctx.save(); ctx.translate(-300, -300); ctx.scale(1.4, 1.1); stars(lt); ctx.restore(); fireworks(lt, [[-100, 640, 200, 0.5], [900, 520, 240, 1.7], [1500, 700, 180, 2.6]], 0.6); });
    withCam(c, () => { ctx.save(); ctx.globalAlpha = 0.9; for (const k of [-1, 0, 1]) ctx.drawImage(CITY, -700 + k * 1300 - 400, 0 + 210, 2600, 1300); ctx.restore(); ctx.fillStyle = lin(ctx, 0, 1496, 0, 2300, '#4A4468', '#2A2646', '#141430'); ctx.fillRect(-2400, 1496, 6600, 1500); ctx.fillStyle = '#6A6488'; ctx.fillRect(-2400, 1490, 6600, 12); for (let k = 0; k < 26; k++) box(ctx, -2300 + k * 250, 1720, 130, 14, 4, 'rgba(236,236,250,.4)');
      const house = (x, w, h, col, lit) => { box(ctx, x, 1500 - h, w, h, 6, lin(ctx, 0, 1500 - h, 0, 1500, col[0], col[1])); ctx.fillStyle = col[2]; ctx.fillRect(x - 12, 1488 - h, w + 24, 18); box(ctx, x + w * 0.66, 1440 - h, 70, 52, 12, '#8A8EB0'); for (let yy = 1540 - h; yy < 1420; yy += 96) for (let xx = x + 26; xx < x + w - 60; xx += 86) { box(ctx, xx, yy, 48, 58, 5, lit((xx + yy) | 0) ? '#FFD48A' : '#20224A'); ctx.fillStyle = 'rgba(20,16,40,.5)'; ctx.fillRect(xx + 22, yy, 4, 58); } };
      house(-20, 330, 300, ['#6A4A6E', '#3E2E52', '#8A6A8C'], n => n % 3 !== 0); house(-360, 300, 380, ['#4A4A7E', '#2C2C54', '#6A6A9E'], n => n % 2 === 0); house(420, 280, 240, ['#5A5282', '#363058', '#7A72A2'], n => n % 4 !== 0);
      house(1090, 290, 330, ['#4A5A86', '#2A3458', '#6A7AA6'], n => n % 3 === 0); house(1960, 340, 380, ['#6E5468', '#40304A', '#8E748A'], n => n % 2 === 0);
      // the other street: a lamp, a swing for children, a bench, nobody there
      ctx.fillStyle = '#15152E'; ctx.fillRect(1900, 1040, 14, 456); ctx.fillRect(1826, 1040, 88, 10); box(ctx, 1814, 1046, 54, 14, 6, '#FFEBC0'); add(() => { glow(1840, 1056, 90, 'rgba(255,226,170,A)', 0.9); ctx.fillStyle = lin(ctx, 0, 1060, 0, 1500, 'rgba(255,220,150,.32)', 'rgba(255,220,150,.05)'); ctx.beginPath(); ctx.moveTo(1816, 1060); ctx.lineTo(1866, 1060); ctx.lineTo(1960, 1500); ctx.lineTo(1650, 1500); ctx.fill(); });
      ctx.strokeStyle = '#E8604E'; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1420, 1496); ctx.lineTo(1480, 1200); ctx.lineTo(1540, 1496); ctx.moveTo(1740, 1496); ctx.lineTo(1800, 1200); ctx.lineTo(1860, 1496); ctx.moveTo(1480, 1200); ctx.lineTo(1800, 1200); ctx.stroke(); for (const [x, ph, col] of [[1560, 0, '#4E9AE0'], [1690, 1.2, '#E9A93E']]) { const an = 0.2 * Math.sin(lt * 2 + ph), ex = x + Math.sin(an) * 210; ctx.strokeStyle = '#C8CCE4'; ctx.lineWidth = 5; for (const k of [-26, 26]) { ctx.beginPath(); ctx.moveTo(x + k, 1204); ctx.lineTo(ex + k, 1204 + Math.cos(an) * 210); ctx.stroke(); } box(ctx, ex - 40, 1410, 80, 14, 7, col); }
      // the straight path (dim) and the arc (bright); speed marks on the way down
      const s1 = clamp(lt / 0.9); ctx.setLineDash([26, 22]); ctx.strokeStyle = `rgba(190,205,255,${0.55 * (1 - clamp((lt - tm) / 0.6) * 0.6)})`; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(150, 1200); ctx.lineTo(150, 1200 - 800 * s1); ctx.stroke(); ctx.setLineDash([]);
      add(() => { ctx.lineWidth = 16; ctx.lineCap = 'round'; for (let k = 0; k < 60; k++) { const a = k / 60 * u1, b = (k + 1) / 60 * u1, p0 = A(a), p1 = A(b); ctx.strokeStyle = a > 0.5 ? `rgba(255,90,80,${0.35 + 0.6 * k / 60})` : `rgba(255,200,110,${0.25 + 0.6 * k / 60})`; ctx.beginPath(); ctx.moveTo(...p0); ctx.lineTo(...p1); ctx.stroke(); } const p = A(u1); glow(p[0], p[1], 110, 'rgba(255,170,110,A)', 0.8); }); if (gone < 1) { ctx.globalAlpha = 1 - gone; const p = A(u1), p2 = A(Math.min(1, u1 + 0.01)), p3 = A(Math.max(0, u1 - 0.01)); bullet(p[0], p[1], 0.75 / Math.max(0.6, c.z), Math.atan2(p2[1] - p3[1], p2[0] - p3[0]) + Math.PI / 2); ctx.globalAlpha = 1; }
      const a = clamp((lt - tb) / 0.3); if (a > 0) { const [x, y] = A(1), k = (lt * 0.8) % 1; ctx.strokeStyle = C.bad; ctx.lineWidth = 10; ctx.globalAlpha = a; ctx.beginPath(); ctx.ellipse(x, 1500, 120, 26, 0, 0, TAU); ctx.stroke(); ctx.globalAlpha = a * (1 - k); ctx.beginPath(); ctx.ellipse(x, 1500, 120 + 140 * k, 26 + 30 * k, 0, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; } });
    film(lt, false); scrim(0.75);
    if (t > at('L6') - 0.35) return '';
    return lt < tf - 0.2 ? rise(q('L4:مايلة', t), card(C.heat, ARC, 'إذا انضربت مايلة'), center(1600)) : lt < t5 ? rise(q('L4:أسرع', t), card(C.bad, ICON.bolt, 'ترجع بسرعة أعلى'), center(1600)) : rise(q('L5:بحي', t), card(C.heat, ICON.warn, 'ساحة أطفال بحي ثاني'), center(1600));
  }

  // 6. the number (L6): a hospital at night, 43 windows light up red
  function count(lt, t) {
    const T0 = at('L6'), tn = at('L6:43') - T0, u = clamp((lt - tn + 0.9) / 1), n = Math.round(43 * u), c = camera([{ x: 600, y: 1250, z: 1.12 }, { t: Math.max(1, tn - 0.8), x: 540, y: 1195, z: 0.93 }, { t: tn + 0.5, x: 540, y: 1200, z: 0.96 }], lt);
    ctx.fillStyle = '#070922'; ctx.fillRect(0, 0, W, H);
    withCam(par(c, 0.5), () => { sky(lt); fireworks(lt, [[-60, 520, 170, 0.2], [1180, 560, 190, 1.4]], 0.5); });
    withCam(c, () => { box(ctx, 60, 760, 960, 830, 10, lin(ctx, 0, 760, 0, 1590, '#A8B4D0', '#6A7698')); ctx.fillStyle = '#D8E0F2'; ctx.fillRect(40, 742, 1000, 26); box(ctx, 470, 640, 140, 110, 14, '#F4F6FC'); ctx.fillStyle = '#E03A4A'; ctx.fillRect(528, 660, 24, 70); ctx.fillRect(505, 683, 70, 24); add(() => glow(540, 695, 220, 'rgba(255,80,90,A)', 0.35));
      let i = 0; const order = Array.from({ length: 45 }, (_, k) => k), r = rng(43); for (let k = 44; k > 0; k--) { const j = r() * (k + 1) | 0; [order[k], order[j]] = [order[j], order[k]]; } const rank = []; order.forEach((o, k) => { rank[o] = k; }); for (let row = 0; row < 5; row++) for (let k = 0; k < 9; k++, i++) { const x = 98 + k * 101, y = 800 + row * 112, on = rank[i] < n; box(ctx, x, y, 76, 86, 6, '#3A4468'); box(ctx, x + 6, y + 6, 64, 74, 4, on ? C.bad : '#22294A'); if (on) { add(() => glow(x + 38, y + 43, 84, 'rgba(255,70,90,A)', 0.4)); ctx.fillStyle = '#FFE8E8'; ctx.beginPath(); ctx.arc(x + 38, y + 32, 11, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 16, y + 74); ctx.quadraticCurveTo(x + 18, y + 48, x + 38, y + 48); ctx.quadraticCurveTo(x + 58, y + 48, x + 60, y + 74); ctx.fill(); } }
      box(ctx, 420, 1400, 240, 190, 8, '#FFE9B8'); ctx.fillStyle = '#6A7698'; ctx.fillRect(537, 1400, 6, 190); box(ctx, 380, 1370, 320, 34, 8, '#E03A4A'); ctx.fillStyle = lin(ctx, 0, 1590, 0, 2200, '#3A3C5E', '#181930'); ctx.fillRect(-900, 1590, 2900, 900); ctx.fillStyle = '#5A5E84'; ctx.fillRect(-900, 1590, 2900, 10);
      // an ambulance
      const ax = lerp(1500, 830, E.out(clamp(lt / 1.8))), bl = Math.sin(lt * 14) > 0; ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(ax, 1712, 220, 20, 0, 0, TAU); ctx.fill(); box(ctx, ax - 90, 1500, 300, 180, 16, '#F6F8FE'); box(ctx, ax - 200, 1570, 130, 110, 24, '#E6EAF6'); poly(ctx, '#2A3458', [ax - 182, 1610], [ax - 160, 1580], [ax - 100, 1580], [ax - 100, 1624], [ax - 184, 1624]); ctx.fillStyle = '#E03A4A'; ctx.fillRect(ax - 200, 1640, 410, 14); ctx.fillRect(ax + 50, 1540, 16, 56); ctx.fillRect(ax + 30, 1560, 56, 16); for (const w of [-130, 130]) { ctx.fillStyle = '#0E0F18'; ctx.beginPath(); ctx.arc(ax + w, 1684, 34, 0, TAU); ctx.fill(); ctx.fillStyle = '#A8AEC4'; ctx.beginPath(); ctx.arc(ax + w, 1684, 15, 0, TAU); ctx.fill(); } box(ctx, ax - 60, 1482, 70, 20, 8, bl ? '#FF4A4A' : '#4A8AFF'); add(() => glow(ax - 25, 1488, 260, bl ? 'rgba(255,60,60,A)' : 'rgba(70,130,255,A)', 0.5)); });
    film(lt, false); scrim(0.85);
    return t > at('L7') - 0.3 ? '' : lt > tn - 0.9 ? rise((lt - tn + 0.9) / 0.35, `<div style="display:flex;justify-content:center;align-items:center;gap:26px;direction:rtl;margin:0 auto;width:720px;padding:14px 0;border-radius:44px;background:rgba(8,10,16,.94);border:3px solid ${C.bad}"><div style="font-weight:900;font-size:150px;line-height:1.05;color:${C.bad}">${num(String(n))}</div><div style="font-weight:800;font-size:54px;color:#fff">إصابة بليلة وحدة</div></div>`, 'position:absolute;left:0;right:0;top:1520px') : '';
  }

  // 7. the room (L7): the bullet crossed out; then inside, under the concrete roof, tea and lights, fireworks in the window
  const ROOM = layer(2000, 2200, g => { g.translate(460, 0); g.fillStyle = lin(g, 0, 420, 0, 1600, '#C8785A', '#E0A070', '#B86E54'); g.fillRect(-460, 420, 2000, 1200); g.fillStyle = 'rgba(255,240,210,.07)'; for (let x = -460; x < 1540; x += 120) g.fillRect(x, 420, 60, 1200); // the roof slab, cut open so its thickness shows
    g.fillStyle = lin(g, 0, 300, 0, 440, '#9A9AA8', '#6E6E80'); g.fillRect(-460, 290, 2000, 140); const r = rng(5); for (let k = 0; k < 260; k++) { g.fillStyle = `rgba(${r() > 0.5 ? '230,230,240' : '50,50,66'},.35)`; g.beginPath(); g.arc(-460 + r() * 2000, 296 + r() * 128, 3 + r() * 7, 0, TAU); g.fill(); } g.fillStyle = '#4A4A5C'; g.fillRect(-460, 424, 2000, 14); g.strokeStyle = '#7A4A36'; g.lineWidth = 9; g.beginPath(); g.moveTo(-460, 395); g.lineTo(1540, 395); g.stroke();
    box(g, 560, 620, 440, 520, 14, '#F2E4CC'); g.fillStyle = lin(g, 0, 640, 0, 1120, '#0A0C30', '#2A2A66', '#5A3A78'); g.fillRect(584, 644, 392, 472); box(g, 40, 640, 330, 250, 12, '#6A3E2A'); box(g, 58, 658, 294, 214, 6, '#2A1848'); g.fillStyle = lin(g, 0, 1600, 0, 2200, '#7A4A3A', '#3E241E'); g.fillRect(-460, 1600, 2000, 600); g.fillStyle = 'rgba(255,230,190,.35)'; g.fillRect(-460, 1590, 2000, 12);
    // a sofa and cushions
    box(g, -200, 1200, 1100, 360, 60, '#2F6A78'); box(g, -240, 1290, 180, 320, 60, '#3A7E8E'); box(g, 760, 1290, 180, 320, 60, '#3A7E8E'); box(g, -90, 1380, 870, 190, 34, '#4A96A6'); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(340, 1390, 5, 170); for (const [x, c, a] of [[20, '#E9A93E', -0.2], [600, '#D8584E', 0.18]]) { g.save(); g.translate(x + 60, 1320); g.rotate(a); box(g, -80, -80, 160, 160, 30, c); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 6; rr(g, -56, -56, 112, 112, 18); g.stroke(); g.restore(); } });
  function room(lt, open) { if (!open) { ctx.fillStyle = '#0A0C30'; ctx.fillRect(-460, -400, 2000, 700); stars(lt, 0.8); } ctx.drawImage(ROOM, -460, 0); ctx.save(); ctx.beginPath(); ctx.rect(584, 644, 392, 472); ctx.clip(); fireworks(lt, [[700, 800, 120, 0.3], [880, 760, 100, 1.6]], 1); ctx.fillStyle = '#14143A'; const r = rng(4); for (let x = 584; x < 976;) { const w = 40 + r() * 50, h = 60 + r() * 110; ctx.fillRect(x, 1116 - h, w, h); x += w + 3; } ctx.restore(); ctx.fillStyle = '#F2E4CC'; ctx.fillRect(774, 644, 12, 472); ctx.fillRect(584, 872, 392, 12); kreti(ctx, 205, 765, 150);
    for (const s of [0, 1]) { ctx.fillStyle = lin(ctx, s ? 930 : 540, 0, s ? 1040 : 640, 0, '#8A2E48', '#C84E68', '#8A2E48'); ctx.beginPath(); const x0 = s ? 940 : 530, x1 = s ? 1040 : 620; ctx.moveTo(x0, 600); ctx.lineTo(x1, 600); ctx.quadraticCurveTo(x1 + (s ? 20 : -14), 900, x1 + (s ? 12 : -30), 1200); ctx.lineTo(x0 + (s ? 30 : -12), 1200); ctx.quadraticCurveTo(x0 + (s ? 14 : -20), 900, x0, 600); ctx.fill(); } box(ctx, 500, 584, 560, 18, 9, '#5A3424');
    for (let k = 0; k < 15; k++) { const u = k / 14, x = lerp(-420, 1500, u), y = 480 + 60 * Math.abs(Math.sin(u * Math.PI * 4)), col = FW[k % 5]; ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.ellipse(x, y, 10, 15, 0, 0, TAU); ctx.fill(); add(() => glow(x, y, 60, `rgba(${col},A)`, 0.28)); }
    // the low table: a cake with candles, two glasses of tea
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(400, 1880, 460, 40, 0, 0, TAU); ctx.fill(); for (const x of [60, 720]) ctx.fillStyle = '#4A2A1E', ctx.fillRect(x, 1700, 26, 180); box(ctx, 0, 1670, 810, 42, 14, lin(ctx, 0, 1670, 0, 1712, '#A8643E', '#6E3E28')); box(ctx, 260, 1656, 290, 18, 9, '#F4F0E8'); box(ctx, 290, 1560, 230, 100, 18, '#F6E2D0'); ctx.fillStyle = '#8A3E2E'; ctx.beginPath(); ctx.moveTo(290, 1580); for (let k = 0; k < 7; k++) ctx.quadraticCurveTo(306 + k * 33, 1622 + (k % 2) * 14, 323 + k * 33, 1584); ctx.lineTo(520, 1566); ctx.quadraticCurveTo(405, 1536, 290, 1566); ctx.fill(); for (let k = 0; k < 4; k++) { const x = 340 + k * 44; box(ctx, x - 4, 1508, 8, 46, 3, FW[k] ? `rgb(${FW[k]})` : '#fff'); add(() => { glow(x, 1498, 34, 'rgba(255,170,70,A)', 0.45); }); ctx.fillStyle = '#FFE9A0'; ctx.beginPath(); ctx.ellipse(x, 1498, 6, 13 + 2 * Math.sin(lt * 13 + k), 0, 0, TAU); ctx.fill(); }
    for (const x of [140, 650]) { ctx.fillStyle = '#F4F0E8'; ctx.beginPath(); ctx.ellipse(x, 1666, 62, 12, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(180,60,24,.92)'; ctx.beginPath(); ctx.moveTo(x - 30, 1584); ctx.quadraticCurveTo(x - 20, 1626, x - 28, 1660); ctx.lineTo(x + 28, 1660); ctx.quadraticCurveTo(x + 20, 1626, x + 30, 1584); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 32, 1566); ctx.quadraticCurveTo(x - 20, 1626, x - 28, 1660); ctx.moveTo(x + 32, 1566); ctx.quadraticCurveTo(x + 20, 1626, x + 28, 1660); ctx.stroke(); add(() => { for (let k = 0; k < 4; k++) { const u = (lt * 0.4 + k / 4) % 1; glow(x + Math.sin(u * 7 + k) * 12, 1560 - u * 130, 22 + 24 * u, 'rgba(255,255,255,A)', 0.13 * Math.sin(u * Math.PI)); } }); }
    add(() => { glow(400, 1300, 1000, 'rgba(255,190,110,A)', 0.2); }); }
  function safe(lt, t) {
    const T0 = at('L7'), tx = at('L7:تضرب') - T0, ti = at('L7:ادخل') - T0, tr = at('L7:سقف') - T0, sh = clamp((lt - tr + 0.15) / 0.4);
    const c = camera([{ x: 540, y: 60, z: 1.0 }, { t: Math.max(0.5, tx), x: 540, y: 20, z: 1.12 }, { t: Math.max(tx + 0.6, ti - 0.45), x: 540, y: 26, z: 1.18 }, { t: Math.max(tx + 0.8, ti + 0.3), x: 460, y: 1130, z: 1.06 }, { t: tr + 0.4, x: 480, y: 960, z: 0.86 }], lt);
    ctx.fillStyle = '#0A0C30'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, -1200, 0, 300, '#050720', '#1E1E56'); ctx.fillRect(-600, -1400, 2400, 1720); ctx.save(); ctx.translate(0, -1300); stars(lt); ctx.restore(); fireworks(lt, [[120, -420, 170, 0.4], [960, -380, 190, 1.7]], 0.55); room(lt, true);
      const b = clamp((ti - lt) / 0.4); if (b > 0) { ctx.globalAlpha = b; add(() => glow(540, 20, 420, 'rgba(255,120,110,A)', 0.4)); bullet(540, 20, 3.1, 0.5); const k = E.back(clamp((lt - tx + 0.1) / 0.35)); if (k > 0) { ctx.strokeStyle = 'rgba(40,0,8,.7)'; ctx.lineWidth = 46 * k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(540, 20, 250, 0, TAU); ctx.moveTo(540 - 177, 20 - 177); ctx.lineTo(540 + 177, 20 + 177); ctx.stroke(); ctx.strokeStyle = C.bad; ctx.lineWidth = 30 * k; ctx.stroke(); } ctx.globalAlpha = 1; }
      if (sh > 0) { ctx.save(); ctx.globalAlpha = sh; ctx.strokeStyle = C.good; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(-460, 286); ctx.lineTo(1540, 286); ctx.stroke(); add(() => { ctx.fillStyle = lin(ctx, 0, 286, 0, 140, 'rgba(124,242,154,.4)', 'rgba(124,242,154,0)'); ctx.fillRect(-460, 140, 2000, 146); }); ctx.restore(); } });
    film(lt, true); scrim(0.7);
    return t > at('L8') - 0.3 ? '' : lt < ti - 0.3 ? rise(q('L7:تضرب', t), card(C.bad, XMARK, 'لا تضرب بالهوى'), center(1600)) : rise(q('L7:ادخل', t), card(C.good, ROOF, 'احتفل تحت سقف'), center(1640));
  }

  // 8. the end (L8)
  function end(lt, t) {
    const T0 = at('L8'), tk = at('L8:كريتيفيا') - T0, c = camera([{ x: 780, y: 880, z: 1.6 }, { t: 1.7, x: 480, y: 1160, z: 0.98 }, { t: Math.max(2.3, tk + 0.3), x: 480, y: 1120, z: 0.94 }], lt);
    ctx.fillStyle = '#0A0C30'; ctx.fillRect(0, 0, W, H); withCam(c, () => room(lt)); dim(0.72 * clamp((t - at('L8:كريتيفيا') + 0.4) / 0.5)); film(lt, true); scrim(0.7);
    return (t < at('L8:كريتيفيا') - 0.5 ? rise(q('L8:تنقذ-0.3', t), card(C.good, ICON.heart, 'شاركه قبل رأس السنة'), center(1600)) : '') + endCard((t - at('L8:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'pull', x: 540, y: 1100 }, draw: height },
    { from: 'L2', enter: { type: 'zoom', x: 700, y: 640 }, draw: top },
    { from: 'L3', enter: { type: 'whipU' }, draw: fall },
    { from: 'L4', enter: { type: 'whipL' }, draw: arc },
    { from: 'L6', enter: { type: 'dip' }, draw: count },
    { from: 'L7', enter: { type: 'whipR' }, draw: safe },
    { from: 'L8', enter: { type: 'reveal', x: 540, y: 1100, color: 'rgba(255,200,130,A)' }, draw: end }
  ];
  CINE.scenes.forEach(z => { const d = z.draw; z.draw = (lt, t) => d(Math.max(0, lt), t); });
})();
