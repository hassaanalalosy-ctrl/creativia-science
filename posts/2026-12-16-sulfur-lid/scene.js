// Reel: why the sulphur smell in Baghdad gets stronger at night: the temperature inversion. 16 Dec 2026.
// Facts: Iraqi Ministry of Environment (smell noticed at night and dawn; incomplete burning of high-sulphur fuel and burning waste;
// cooler nights keep the gases low; advice: close the windows, go out less, people with breathing problems rest indoors). Iraq Green
// Observatory, Sep 2026 (Al-Mada, Shafaqna): heavy fuel oil in plants, refineries, factories + waste burning; inversion traps it.
// Utah DEQ / UCAR / NC DEQ / Physics Today: an inversion is warmer air on top of colder ground air, a lid; clear skies, calm wind and
// long winter nights strengthen it; strongest early morning, usually gone some hours after sunrise. EPA: SO2 from burning fuels with
// sulphur; people with asthma are sensitive. CDC NIOSH: disposable respirators filter particles, not gases or vapours.
// Drawn only. Worlds: Baghdad at night, a glass lid lands on it → zoom: the brick kiln → whipU: the same city by day, smoke climbs away
// → morph: night section, cold under warm → pull: a winter roof → whipD: the room, the window closes → iris: the mask and its fibres →
// reveal: the river bank from dawn haze to clear noon → end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, rise, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const box = (g, x, y, w, h, r, f) => { g.fillStyle = f; rr(g, x, y, w, h, r); g.fill(); };
  const lin = (g, x0, y0, x1, y1, ...s) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col.replace('A', a)); q.addColorStop(1, col.replace('A', 0)); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { if (a > 0) { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); } };
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const scrim = (a = 0.7) => { ctx.fillStyle = lin(ctx, 0, 180, 0, 640, `rgba(6,5,10,${a})`, 'rgba(6,5,10,0)'); ctx.fillRect(0, 0, W, 640); };
  const toS = c => (x, y) => ({ x: Math.round(W / 2 + (x - c.x) * c.z), y: Math.round(H / 2 + (y - c.y) * c.z) });
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.94);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const MOON = 'M20 14.5 A8.5 8.5 0 1 1 9.5 4 A7 7 0 0 0 20 14.5 Z', STAR = 'M12 3 L14.6 9 L21 9.6 L16.2 13.9 L17.6 20.3 L12 17 L6.4 20.3 L7.8 13.9 L3 9.6 L9.4 9 Z', STILL = 'M4 9 H20 M4 15 H20', HOME = 'M3 11 L12 4 L21 11 M6 9 V20 H18 V9 M10 20 V14 H14 V20', LUNG = 'M12 3 V12 M12 9 C9 9 5 12 5 18 C5 21 10 21 10 17 V11 M12 9 C15 9 19 12 19 18 C19 21 14 21 14 17 V11';
  const kreti = (g, x, y, s) => { if (window.KRETI_IMG) g.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); };
  const q = (a, t, d = 0.4) => (t - at(a) + 0.05) / d;

  // ---------------------------------------------------------------- smoke: soft lumpy sprites
  const puffs = (r0, g0, b0, seed) => [0, 1, 2].map(i => layer(256, 256, g => { const r = rng(seed + i); for (let k = 0; k < 22; k++) { const a = r() * TAU, d = r() * 62, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, s = 34 + r() * 30, li = (y < 128 ? 26 : -14) + r() * 14; const q0 = g.createRadialGradient(x, y, 0, x, y, s); q0.addColorStop(0, `rgba(${r0 + li | 0},${g0 + li | 0},${b0 + li | 0},.42)`); q0.addColorStop(1, `rgba(${r0},${g0},${b0},0)`); g.fillStyle = q0; g.fillRect(0, 0, 256, 256); } }));
  const DARK = puffs(58, 50, 54, 3), NIGHT = puffs(132, 112, 92, 13), DAY = puffs(120, 112, 112, 23);
  const puff = (set, k, x, y, s, a, rot = 0) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(set[k % 3], -s / 2, -s / 2, s, s); ctx.restore(); };
  // free: 1 = climbs away (day), 0 = stopped under the lid at lidY and spread sideways
  function plume(set, x, y, lt, o) {
    if (o.a !== undefined && o.a <= 0.01) return; const n = o.n || 34, r = rng(o.seed || 7);
    for (let i = 0; i < n; i++) { const j = r() - 0.5, u = ((lt * (o.sp || 0.09) + i / n) % 1 + 1) % 1, wob = Math.sin(lt * 0.9 + i * 1.7) * 14;
      if (o.free) { const s = (60 + 330 * u) * (o.k || 1); puff(set, i, x + (o.drift || 120) * u * u + j * 120 * u + wob * u, y - (o.h || 1400) * u, s, (o.a || 0.8) * clamp(u * 14) * Math.pow(1 - u, 1.2), i + lt * 0.1); }
      else { const p = 0.3, up = E.out(clamp(u / p)), v = clamp((u - p) / (1 - p)), dir = i % 2 ? 1 : -1, s = (54 + 130 * up * (0.7 + 0.6 * v)) * (o.k || 1), top = o.lidY + s * 0.36; puff(set, i, x + j * 50 * up + dir * v * (o.spread || 460) + wob * up, lerp(y, top, up) + v * v * (o.sink || 150) + j * 40 * v, s, (o.a || 0.8) * clamp(u * 14) * (1 - Math.pow(v, 3)), i + lt * 0.08); } }
  }

  // ================================================================ world: the city (day and night versions of one skyline)
  const STK = [[150, 1010], [300, 1060], [860, 980]]; // chimney tops
  const palm = (g, x, y, h, col, seed) => { const r = rng(seed); g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = h * 0.06; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + h * 0.06, y - h * 0.5, x + h * 0.02, y - h); g.stroke(); for (let k = 0; k < 13; k++) { const a = -Math.PI * (0.02 + 0.96 * k / 12) + (r() - 0.5) * 0.15, L = h * (0.42 + r() * 0.1), ex = x + Math.cos(a) * L, ey = y - h + Math.sin(a) * L * 0.75 + L * 0.28; g.fillStyle = col; g.beginPath(); g.moveTo(x + h * 0.02, y - h); g.quadraticCurveTo(x + Math.cos(a) * L * 0.55, y - h + Math.sin(a) * L * 1.05 - h * 0.05, ex, ey); g.quadraticCurveTo(x + Math.cos(a) * L * 0.5, y - h + Math.sin(a) * L * 0.8 + h * 0.03, x + h * 0.02, y - h + h * 0.03); g.fill(); if (h > 400) { const X0 = x + h * 0.02, Y0 = y - h, X1 = x + Math.cos(a) * L * 0.55, Y1 = y - h + Math.sin(a) * L * 1.05 - h * 0.05; for (let m = 3; m < 30; m++) { const v = m / 30, px = (1 - v) * (1 - v) * X0 + 2 * v * (1 - v) * X1 + v * v * ex, py = (1 - v) * (1 - v) * Y0 + 2 * v * (1 - v) * Y1 + v * v * ey, ln = h * 0.085 * Math.sin(Math.PI * (0.15 + v * 0.8)); g.lineWidth = h * 0.009; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(a) * ln * 0.5, py + ln); g.stroke(); } } } };
  function skyline(day) { return layer(1960, 2500, g => { g.translate(440, 300);
    const K = day ? { far: '#A9B4C0', mid: ['#CDB08F', '#BFA080', '#D6BC9C'], win: '#8C7258', near: ['#B5906C', '#A37E5C'], palm: '#4F7A46', riv: ['#8FB9CF', '#5F93B0'], rim: 'rgba(255,245,220,.5)' } : { far: '#25305E', mid: ['#1C2350', '#222A5A', '#181E45'], win: '#FFCF7E', near: ['#121634', '#0F1229'], palm: '#0C1428', riv: ['#24356B', '#0F1838'], rim: 'rgba(150,175,255,.22)' };
    const r = rng(11);
    // far: hazy blocks, the tall tower, refinery chimneys with bands
    g.fillStyle = K.far; for (let x = -440; x < 1520;) { const w = 60 + r() * 90, h = 70 + r() * 120; g.fillRect(x, 1370 - h, w, h + 60); x += w + 3; }
    g.fillRect(556, 960, 18, 420); g.beginPath(); g.ellipse(565, 1020, 44, 26, 0, 0, TAU); g.fill(); g.fillRect(531, 1034, 68, 12); g.fillRect(562, 880, 6, 90);
    for (const [x, y] of STK) { g.fillStyle = lin(g, x - 20, 0, x + 20, 0, day ? '#D9D2CC' : '#39437A', day ? '#A79C94' : '#1B2249'); g.beginPath(); g.moveTo(x - 13, y); g.lineTo(x + 13, y); g.lineTo(x + 23, 1400); g.lineTo(x - 23, 1400); g.closePath(); g.fill(); g.fillStyle = day ? '#C4503E' : '#6E2F4C'; g.fillRect(x - 14, y + 16, 28, 24); g.fillRect(x - 16, y + 66, 32, 24); }
    // mid: houses with lit windows, a dome and a minaret
    for (let x = -440; x < 1520;) { const w = 110 + r() * 110, h = 90 + r() * 150, c = K.mid[Math.floor(r() * 3)], y = 1500 - h; box(g, x, y, w, h + 10, 3, c); g.fillStyle = K.rim; g.fillRect(x, y, w, 5); g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(x + w - 16, y, 16, h); for (let yy = y + 22; yy < 1478; yy += 40) for (let xx = x + 14; xx < x + w - 34; xx += 36) { const on = r() > 0.42; if (day || on) { g.fillStyle = K.win; g.globalAlpha = day ? 0.6 : 0.5 + r() * 0.5; g.fillRect(xx, yy, 16, 22); g.globalAlpha = 1; } } if (r() > 0.45) box(g, x + 18, y - 24, 40, 24, 5, day ? '#C9D3DA' : '#2B346A'); x += w + 5; }
    const mc = day ? '#E6D3B0' : '#2A3468'; g.fillStyle = mc; g.fillRect(676, 1372, 150, 130); g.fillStyle = lin(g, 676, 0, 826, 0, day ? '#58B7B0' : '#2C5C88', day ? '#2E8A8A' : '#173355'); g.beginPath(); g.moveTo(684, 1374); g.bezierCurveTo(664, 1290, 728, 1272, 751, 1236); g.bezierCurveTo(774, 1272, 838, 1290, 818, 1374); g.closePath(); g.fill(); g.fillStyle = mc; g.fillRect(640, 1210, 24, 292); g.fillRect(632, 1270, 40, 12); g.beginPath(); g.moveTo(638, 1212); g.lineTo(652, 1160); g.lineTo(666, 1212); g.closePath(); g.fill();
    // the river and the bank
    g.fillStyle = lin(g, 0, 1500, 0, 1640, ...K.riv); g.fillRect(-440, 1500, 1960, 150); g.fillStyle = day ? 'rgba(255,255,255,.35)' : 'rgba(255,207,126,.28)'; for (let k = 0; k < 60; k++) { const x = r() * 1960 - 440, y = 1508 + r() * 120; g.fillRect(x, y, 20 + r() * 60, 3); }
    g.fillStyle = day ? '#7E9A5C' : '#0E1733'; g.beginPath(); g.moveTo(-440, 1640); g.quadraticCurveTo(300, 1612, 1520, 1646); g.lineTo(1520, 2200); g.lineTo(-440, 2200); g.closePath(); g.fill();
    [[-60, 150], [60, 190], [410, 160], [500, 200], [960, 180], [1050, 150], [1200, 190]].forEach(([x, h], i) => palm(g, x, 1660, h, K.palm, 40 + i));
    // near roofs
    for (const [x, y, w, c] of [[-440, 1730, 560, 0], [130, 1780, 420, 1], [560, 1716, 400, 0], [970, 1770, 560, 1]]) { box(g, x, y, w, 800, 4, lin(g, x, 0, x + w, 0, K.near[c], K.near[1 - c])); g.fillStyle = K.rim; g.fillRect(x, y, w, 7); for (let yy = y + 60; yy < 2180; yy += 110) for (let xx = x + 40; xx < x + w - 70; xx += 104) { g.fillStyle = day ? 'rgba(70,50,36,.55)' : (r() > 0.5 ? 'rgba(255,196,110,.85)' : 'rgba(40,50,100,.8)'); g.fillRect(xx, yy, 46, 60); } }
    box(g, 190, 1700, 110, 80, 10, day ? '#E8EDF0' : '#39447A'); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(190, 1726, 110, 6); g.fillRect(190, 1750, 110, 6); box(g, 1010, 1692, 96, 78, 10, day ? '#4D7FB0' : '#26305F');
  }); }
  const SKY_N = skyline(0), SKY_D = skyline(1);
  const STARS = (() => { const r = rng(77); return Array.from({ length: 130 }, () => [r() * 1960 - 440, r() * 1150 - 320, 0.8 + r() * 2, r() * 6]); })();
  const stars = (lt, a) => { for (const [x, y, s, p] of STARS) { ctx.fillStyle = `rgba(255,255,255,${a * (0.45 + 0.4 * Math.sin(lt * 2 + p))})`; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill(); } };
  const moon = (x, y, r) => { add(() => glow(x, y, r * 6, 'rgba(170,190,255,A)', 0.3)); ctx.fillStyle = '#F3EDD6'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(190,180,150,.5)'; for (const [a, b, s] of [[-0.3, -0.2, 0.22], [0.25, 0.3, 0.16], [0.3, -0.35, 0.12]]) { ctx.beginPath(); ctx.arc(x + a * r, y + b * r, s * r, 0, TAU); ctx.fill(); } };
  const fog = (y0, y1, col, a) => { if (a <= 0) return; ctx.fillStyle = lin(ctx, 0, y0, 0, y1, col.replace('A', 0), col.replace('A', a * 0.8), col.replace('A', a), col.replace('A', a * 0.7), col.replace('A', 0)); ctx.fillRect(-440, y0, 1960, y1 - y0); };

  // a huge glass pot lid over the city; p 0..1 = landed
  const LIDP = (y, R, h) => { const cx = 540; ctx.beginPath(); ctx.moveTo(cx - R, y); ctx.bezierCurveTo(cx - R, y - h * 0.62, cx - R * 0.62, y - h, cx, y - h); ctx.bezierCurveTo(cx + R * 0.62, y - h, cx + R, y - h * 0.62, cx + R, y); ctx.ellipse(cx, y, R, 52, 0, 0, Math.PI); ctx.closePath(); };
  function lid(p, lt) {
    if (p <= 0) return; const y = 1570 - 250 * (1 - p), cx = 540, R = 520, h = 780;
    ctx.save(); ctx.globalAlpha = clamp(p * 2);
    LIDP(y, R, h); ctx.fillStyle = lin(ctx, 0, y - h, 0, y + 50, 'rgba(255,200,130,.40)', 'rgba(255,170,90,.12)', 'rgba(255,214,160,.16)'); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,236,205,.9)'; ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(217,222,232,.4)'; ctx.beginPath(); ctx.ellipse(cx, y, R, 52, 0, Math.PI, TAU); ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#D9DEE8'; ctx.beginPath(); ctx.ellipse(cx, y, R, 52, 0, 0, Math.PI); ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(cx, y - 5, R, 52, 0, 0.2, 1.5); ctx.stroke();
    ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = 'rgba(255,255,255,.42)'; ctx.beginPath(); ctx.moveTo(cx - 462, y - 330); ctx.bezierCurveTo(cx - 440, y - 500, cx - 360, y - 640, cx - 220, y - 706); ctx.stroke(); ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(cx - 466, y - 250); ctx.lineTo(cx - 466, y - 180); ctx.stroke();
    ctx.fillStyle = lin(ctx, cx - 80, 0, cx + 80, 0, '#4A4552', '#8A8494', '#39343F'); rr(ctx, cx - 22, y - h - 36, 44, 42, 6); ctx.fill(); rr(ctx, cx - 84, y - h - 80, 168, 50, 25); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(ctx, cx - 60, y - h - 72, 80, 10, 5); ctx.fill();
    ctx.restore();
  }

  // ================================================================ world: the brick kiln (Nahrawan) at dusk
  const KILN = layer(1960, 2500, g => { g.translate(440, 300);
    const r = rng(31); g.fillStyle = 'rgba(58,36,62,.9)'; for (let x = -440; x < 1520;) { const w = 70 + r() * 110, h = 30 + r() * 70; g.fillRect(x, 1330 - h, w, h + 40); x += w + r() * 60; }
    for (const [x, h] of [[-80, 260], [1130, 300], [1280, 220]]) { g.beginPath(); g.moveTo(x - 10, 1350 - h); g.lineTo(x + 10, 1350 - h); g.lineTo(x + 18, 1350); g.lineTo(x - 18, 1350); g.fill(); }
    g.fillStyle = lin(g, 0, 1350, 0, 2200, '#8A5640', '#4A2C26', '#22141A'); g.fillRect(-440, 1350, 1960, 860);
    for (let k = 0; k < 130; k++) { g.fillStyle = `rgba(${r() > 0.5 ? '30,16,16' : '190,120,84'},${0.08 + r() * 0.12})`; g.beginPath(); g.ellipse(r() * 1960 - 440, 1390 + r() * 700, 20 + r() * 60, 4 + r() * 6, 0, 0, TAU); g.fill(); }
    // the chimney
    g.fillStyle = lin(g, 380, 0, 560, 0, '#5A2E24', '#B4684A', '#6E3A2C', '#4A241E'); g.beginPath(); g.moveTo(424, 620); g.lineTo(516, 620); g.lineTo(556, 1400); g.lineTo(384, 1400); g.closePath(); g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(30,12,10,.3)'; g.lineWidth = 3; for (let y = 640, i = 0; y < 1400; y += 22, i++) { g.beginPath(); g.moveTo(370, y); g.lineTo(570, y); g.stroke(); for (let x = 372 + (i % 2) * 22; x < 570; x += 44) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 22); g.stroke(); } } g.restore(); box(g, 412, 604, 116, 26, 5, '#3A1E1A'); box(g, 408, 820, 124, 16, 4, '#3A1E1A');
    // the kiln body: a long brick block with arches
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(420, 1712, 560, 26, 0, 0, TAU); g.fill();
    g.fillStyle = lin(g, 0, 1370, 0, 1710, '#A85F45', '#6E3A2E'); g.beginPath(); g.moveTo(-40, 1390); g.lineTo(820, 1390); g.lineTo(860, 1706); g.lineTo(-80, 1706); g.closePath(); g.fill(); g.save(); g.clip(); g.strokeStyle = 'rgba(40,16,12,.32)'; g.lineWidth = 3; for (let y = 1390, i = 0; y < 1710; y += 24, i++) { g.beginPath(); g.moveTo(-90, y); g.lineTo(880, y); g.stroke(); for (let x = -90 + (i % 2) * 26; x < 880; x += 52) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 24); g.stroke(); } } g.restore(); box(g, -60, 1366, 900, 30, 6, '#4A241E');
    for (const x of [70, 340, 610]) { g.fillStyle = '#2A100C'; g.beginPath(); g.moveTo(x - 78, 1706); g.lineTo(x - 78, 1570); g.arc(x, 1570, 78, Math.PI, 0); g.lineTo(x + 78, 1706); g.closePath(); g.fill(); g.strokeStyle = '#C47C58'; g.lineWidth = 14; g.beginPath(); g.arc(x, 1570, 84, Math.PI, 0); g.stroke(); }
    // stacks of fresh bricks
    for (const [bx, by, n, m] of [[-210, 1800, 6, 5], [60, 1856, 8, 4]]) for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { box(g, bx + i * 46 + (j % 2) * 12, by - j * 24, 42, 21, 3, ['#C77B54', '#B86C48', '#D08A62'][(i * 3 + j) % 3]); }
    // the fuel tank on legs, black oil running from its pipe
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(972, 1722, 130, 14, 0, 0, TAU); g.fill(); g.fillStyle = '#1A1014'; g.fillRect(884, 1600, 16, 120); g.fillRect(1044, 1600, 16, 120); box(g, 850, 1450, 246, 160, 78, lin(g, 0, 1450, 0, 1610, '#7C8490', '#4A505A', '#24272E')); g.fillStyle = 'rgba(255,255,255,.28)'; rr(g, 890, 1468, 150, 12, 6); g.fill(); for (const x of [905, 1030]) { g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x, 1452, 8, 156); } g.strokeStyle = '#2A2C33'; g.lineWidth = 18; g.lineJoin = 'round'; g.beginPath(); g.moveTo(860, 1570); g.lineTo(800, 1570); g.lineTo(800, 1640); g.lineTo(658, 1640); g.stroke();
    box(g, 928, 1500, 88, 88, 20, '#FFFFFF');
  });
  const flame = (x, y, w, h, lt, seed, a = 1) => { const r = rng(seed); add(() => glow(x, y - h * 0.4, h * 1.5, 'rgba(255,120,40,A)', 0.4 * a)); for (const [col, k] of [['#FF5A2A', 1], ['#FFA030', 0.72], ['#FFE08A', 0.42]]) { ctx.fillStyle = col; for (let i = 0; i < 5; i++) { const fx = x + (i - 2) * w * 0.2, p = r() * 6, hh = h * k * (0.65 + 0.35 * Math.sin(lt * 9 + p + i)) * (1 - Math.abs(i - 2) * 0.2), ww = w * 0.2 * (0.6 + k * 0.5), sw = Math.sin(lt * 7 + p) * w * 0.07; ctx.beginPath(); ctx.moveTo(fx - ww, y); ctx.bezierCurveTo(fx - ww, y - hh * 0.5, fx + sw - ww * 0.2, y - hh * 0.6, fx + sw, y - hh); ctx.bezierCurveTo(fx + sw + ww * 0.2, y - hh * 0.6, fx + ww, y - hh * 0.5, fx + ww, y); ctx.closePath(); ctx.fill(); } } };
  const HEAP = layer(560, 300, g => { const r = rng(55); g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(280, 276, 260, 18, 0, 0, TAU); g.fill(); for (let k = 0; k < 64; k++) { const u = r(), row = r(), x = 280 + (u - 0.5) * 460 * (1 - row * 0.75), y = 262 - row * 170, s = 26 + r() * 30; g.save(); g.translate(x, y); g.rotate((r() - 0.5) * 1.4); const c = ['#2C2A33', '#3B3944', '#57606E', '#7C5A44', '#4C6A7A', '#8A8478', '#23222A'][Math.floor(r() * 7)]; if (r() > 0.5) { g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, s, s * 0.8, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(-s * 0.3, -s * 0.3, s * 0.35, s * 0.16, -0.5, 0, TAU); g.fill(); } else box(g, -s, -s * 0.55, s * 2, s * 1.1, 5, c); g.restore(); } });
  const so2 = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (const [dx, dy, r, c, h] of [[-0.92, 0.5, 0.62, '#E2553F', '#FFB09A'], [0.92, 0.5, 0.62, '#E2553F', '#FFB09A'], [0, 0, 0.86, '#FFD166', '#FFF3C4']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(dx * s, dy * s, r * s, 0, TAU); ctx.fill(); ctx.fillStyle = h; ctx.beginPath(); ctx.arc(dx * s - r * s * 0.3, dy * s - r * s * 0.3, r * s * 0.28, 0, TAU); ctx.fill(); } ctx.restore(); };

  // ================================================================ world: a winter roof (near), the city low in its haze behind
  const ROOF = layer(1960, 2500, g => { g.translate(440, 300);
    // parapet and floor
    g.fillStyle = lin(g, 0, 1560, 0, 2200, '#3C3A60', '#1C1B36'); g.fillRect(-440, 1560, 1960, 700); g.fillStyle = lin(g, 0, 1420, 0, 1570, '#5A5684', '#3E3B64'); g.fillRect(-440, 1420, 1960, 150); g.fillStyle = '#7B77A8'; g.fillRect(-440, 1406, 1960, 20); for (let x = -420; x < 1520; x += 130) { g.fillStyle = 'rgba(18,16,40,.55)'; rr(g, x, 1456, 76, 78, 38); g.fill(); }
    g.strokeStyle = 'rgba(120,120,180,.16)'; g.lineWidth = 4; for (let k = -10; k < 22; k++) { g.beginPath(); g.moveTo(540 + (k * 110 - 540) * 0.8, 1570); g.lineTo(540 + (k * 110 - 540) * 2, 2200); g.stroke(); } for (const y of [1620, 1700, 1820, 1990]) { g.beginPath(); g.moveTo(-440, y); g.lineTo(1520, y); g.stroke(); }
    // water tank with the Kreti sticker, on a stand
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(170, 1716, 210, 22, 0, 0, TAU); g.fill(); for (const x of [40, 280]) box(g, x, 1600, 18, 112, 3, '#23223E'); box(g, 14, 1586, 312, 22, 5, '#4A4774'); box(g, 30, 1290, 280, 300, 34, lin(g, 30, 0, 310, 0, '#8E9AC8', '#C9D4F4', '#6E79AA')); for (const y of [1350, 1530]) { g.fillStyle = 'rgba(40,50,100,.28)'; g.fillRect(30, y, 280, 8); } box(g, 120, 1268, 100, 26, 10, '#5E689A'); box(g, 112, 1384, 124, 124, 28, '#FFFFFF');
    // laundry poles
    for (const x of [520, 1010]) { g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x + 8, 1730, 40, 7, 0, 0, TAU); g.fill(); g.fillStyle = '#23223E'; g.fillRect(x, 1250, 16, 480); g.fillRect(x - 46, 1262, 108, 12); }
    g.strokeStyle = '#A9B0DC'; g.lineWidth = 4; g.beginPath(); g.moveTo(528, 1268); g.quadraticCurveTo(770, 1300, 1018, 1268); g.stroke();
    const cloth = (x, y, w, h, c, d) => { g.fillStyle = lin(g, x, 0, x + w, 0, c, d, c, d); g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w - 4, y + h); g.quadraticCurveTo(x + w / 2, y + h + 10, x + 4, y + h); g.closePath(); g.fill(); for (const p of [10, w - 18]) box(g, x + p, y - 12, 9, 26, 3, '#F0D9A8'); };
    cloth(572, 1282, 130, 190, '#C9D6F4', '#A3B2DC'); cloth(730, 1288, 96, 250, '#8E5FB8', '#74489C'); cloth(854, 1284, 124, 170, '#E7A36A', '#C9844E');
  });

  // ================================================================ world: the room with a sliding window
  const ROOM = layer(1960, 2500, g => { g.translate(440, 300);
    g.fillStyle = lin(g, 0, -300, 0, 1640, '#5C4A5E', '#8C6A62'); g.beginPath(); g.rect(-440, -300, 1960, 1960); g.rect(230, 720, 620, 620); g.fill('evenodd');
    g.fillStyle = 'rgba(255,255,255,.03)'; for (let x = -440; x < 1520; x += 90) g.fillRect(x, -300, 44, 1960);
    g.fillStyle = '#4A3238'; g.fillRect(-440, 1626, 1960, 34); g.fillStyle = lin(g, 0, 1660, 0, 2200, '#7A4F3C', '#3A241E'); g.fillRect(-440, 1660, 1960, 560);
    g.fillStyle = '#8E3A44'; g.beginPath(); g.ellipse(540, 1880, 620, 130, 0, 0, TAU); g.fill(); g.strokeStyle = '#E0B070'; g.lineWidth = 10; g.beginPath(); g.ellipse(540, 1880, 570, 112, 0, 0, TAU); g.stroke(); g.strokeStyle = 'rgba(224,176,112,.5)'; g.lineWidth = 6; g.setLineDash([26, 22]); g.beginPath(); g.ellipse(540, 1880, 500, 92, 0, 0, TAU); g.stroke(); g.setLineDash([]);
    // window frame, sill
    g.fillStyle = '#E9E4E0'; g.beginPath(); g.rect(200, 690, 680, 680); g.rect(230, 720, 620, 620); g.fill('evenodd'); box(g, 170, 1362, 740, 40, 8, '#F6F1EC'); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(186, 1402, 708, 12);
    // curtains
    for (const s of [-1, 1]) { const x0 = s < 0 ? 40 : 1040; for (let k = 0; k < 6; k++) { const x = x0 + s * k * -26 * -1; g.fillStyle = lin(g, x - 18, 0, x + 18, 0, '#8A3F6B', '#B85F90', '#6E2E54'); g.beginPath(); g.moveTo(x - 18, 310); g.lineTo(x + 18, 310); g.quadraticCurveTo(x + 22, 1100, x + 16, 1600); g.lineTo(x - 20, 1600); g.quadraticCurveTo(x - 10, 1100, x - 18, 310); g.fill(); } } box(g, -140, 290, 1360, 20, 10, '#D8B070');
    // sofa under the window, small table with a lamp and an inhaler
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(360, 1740, 400, 24, 0, 0, TAU); g.fill(); box(g, 0, 1440, 680, 220, 46, lin(g, 0, 1440, 0, 1660, '#4E7A8C', '#365A6A')); box(g, 20, 1576, 640, 140, 30, '#5C8DA0'); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(338, 1580, 6, 130); box(g, -40, 1510, 90, 214, 36, '#42697A'); box(g, 630, 1510, 90, 214, 36, '#42697A'); box(g, 96, 1500, 140, 120, 26, '#E7A36A');
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(880, 1750, 130, 16, 0, 0, TAU); g.fill(); box(g, 764, 1560, 236, 22, 8, '#A9744C'); for (const x of [784, 964]) box(g, x, 1580, 16, 166, 3, '#7A5034');
    box(g, 930, 1540, 60, 20, 8, '#8A8494'); box(g, 954, 1470, 12, 76, 4, '#8A8494'); g.fillStyle = '#FFE2A8'; g.beginPath(); g.moveTo(912, 1480); g.lineTo(1008, 1480); g.lineTo(986, 1394); g.lineTo(934, 1394); g.closePath(); g.fill();
    // the inhaler: blue L-shaped body, metal canister on top, lighter mouthpiece
    g.save(); g.translate(845, 1560); box(g, -20, -128, 40, 50, 9, lin(g, -20, 0, 20, 0, '#B9C4D0', '#F3F7FB', '#93A0AE')); g.fillStyle = lin(g, -28, 0, 28, 0, '#2F86D6', '#63B4F4', '#2A72BC'); rr(g, -28, -96, 56, 96, 12); g.fill(); rr(g, -62, -36, 60, 36, 9); g.fill(); box(g, -70, -32, 16, 28, 5, '#DDEBF8'); box(g, -14, -76, 28, 24, 5, '#FFFFFF'); g.restore();
  });

  // ================================================================ world: the mask, then its fibres
  const MASK = layer(1000, 760, g => { g.translate(500, 380); g.lineCap = 'round';
    g.strokeStyle = '#F4F7FA'; g.lineWidth = 14; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 330, -170); g.bezierCurveTo(s * 500, -220, s * 500, 210, s * 330, 170); g.stroke(); }
    g.fillStyle = lin(g, 0, -230, 0, 230, '#BFE6F6', '#8CC9E4', '#6BAFD0'); g.beginPath(); g.moveTo(-340, -190); g.quadraticCurveTo(0, -236, 340, -190); g.lineTo(340, 190); g.quadraticCurveTo(0, 244, -340, 190); g.closePath(); g.fill();
    for (const y of [-92, 0, 92]) { g.strokeStyle = 'rgba(30,90,124,.4)'; g.lineWidth = 9; g.beginPath(); g.moveTo(-338, y); g.quadraticCurveTo(0, y + (y / 92) * 18 + 4, 338, y); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-338, y + 9); g.quadraticCurveTo(0, y + (y / 92) * 18 + 13, 338, y + 9); g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.moveTo(-340, -190); g.quadraticCurveTo(0, -236, 340, -190); g.lineTo(340, -160); g.quadraticCurveTo(0, -206, -340, -160); g.closePath(); g.fill(); box(g, -90, -208, 180, 12, 6, '#AEBCC8'); for (const s of [-1, 1]) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(s < 0 ? -340 : 322, -186, 18, 372); }
  });
  const FIB = (() => { const r = rng(91), o = []; for (let i = 0; i < 46; i++) { const L = i % 3; o.push({ L, x: -420 + r() * 1900, y: 1000 + L * 80 + (r() - 0.5) * 130, a: (r() - 0.5) * 2.2, len: 700 + r() * 500, w: 15 + r() * 11, b: (r() - 0.5) * 170 }); } return o; })();
  const FIBRE = layer(1960, 1100, g => { g.translate(440, -530); g.lineCap = 'round'; for (const L of [0, 1, 2]) for (const f of FIB.filter(z => z.L === L)) { g.save(); g.translate(f.x, f.y); g.rotate(f.a * 0.5); const p = () => { g.beginPath(); g.moveTo(-f.len / 2, 0); g.quadraticCurveTo(0, f.b, f.len / 2, 0); g.stroke(); }; g.strokeStyle = 'rgba(8,20,44,.45)'; g.lineWidth = f.w + 10; p(); g.strokeStyle = ['#5C9CC0', '#82BEDC', '#B6E0F2'][L]; g.lineWidth = f.w; p(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = f.w * 0.22; g.translate(0, -f.w * 0.22); p(); g.restore(); } });

  // ================================================================ world: the river bank (dawn haze → clear noon)
  const BANK = layer(1960, 2500, g => { g.translate(440, 300);
    g.fillStyle = lin(g, 0, 1560, 0, 2200, '#86A85A', '#5C8040', '#34502A'); g.beginPath(); g.moveTo(-440, 1600); g.quadraticCurveTo(300, 1540, 1520, 1620); g.lineTo(1520, 2200); g.lineTo(-440, 2200); g.closePath(); g.fill();
    g.fillStyle = lin(g, 0, 1640, 0, 2200, '#E6D2B2', '#C2A47E'); g.beginPath(); g.moveTo(470, 1578); g.quadraticCurveTo(600, 1660, 420, 1780); g.quadraticCurveTo(240, 1920, 120, 2200); g.lineTo(980, 2200); g.quadraticCurveTo(820, 1900, 800, 1780); g.quadraticCurveTo(760, 1650, 530, 1578); g.closePath(); g.fill();
    g.save(); g.clip(); g.strokeStyle = 'rgba(120,90,60,.35)'; g.lineWidth = 4; for (const y of [1660, 1730, 1820, 1940]) { g.beginPath(); g.moveTo(0, y); g.lineTo(1100, y); g.stroke(); } g.restore(); for (const [x, y] of [[20, 1700], [1060, 1720], [1240, 1660]]) { g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(x + 6, y + 14, 74, 12, 0, 0, TAU); g.fill(); }
    const r = rng(8); for (let k = 0; k < 90; k++) { const x = r() * 1960 - 440, y = 1640 + r() * 400; if (x > 120 && x < 960) continue; g.strokeStyle = r() > 0.5 ? '#9CC06A' : '#4A6C34'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4, y - 20, x + (r() - 0.5) * 26, y - 34); g.stroke(); }
    palm(g, 20, 1700, 620, '#3E6B38', 61); palm(g, 1060, 1720, 700, '#36602F', 62); palm(g, 1240, 1660, 480, '#4A7A42', 63);
    for (const [x, y] of [[20, 1700], [1060, 1720], [1240, 1660]]) for (let k = 0; k < 15; k++) { g.strokeStyle = k % 2 ? '#6E9448' : '#4A6C34'; g.lineWidth = 7; const gx = x - 48 + k * 7.4; g.beginPath(); g.moveTo(gx, y + 22); g.quadraticCurveTo(gx, y - 8, gx + (k - 7) * 3, y - 26 - (k % 3) * 9); g.stroke(); }
    // a bench beside the path, facing the river
    g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(190, 1796, 170, 14, 0, 0, TAU); g.fill(); for (const x of [60, 296]) { box(g, x, 1700, 14, 96, 3, '#39343F'); } for (const y of [1640, 1668]) box(g, 46, y, 280, 20, 6, '#B07A4C'); box(g, 36, 1716, 300, 22, 6, '#C48C5A'); for (const x of [60, 296]) box(g, x, 1636, 14, 70, 3, '#39343F');
  });

  // ================================================================ scenes
  // 1. hook (L0): over the night city, smoke from the chimneys; the glass lid lands on "غطاء" and the smoke flattens under it
  function hook(lt, t) {
    const tl = at('L0:غطاء') - at('L0') , p = E.spring(lt - tl + 0.12, 11, 0.72), on = clamp((lt - tl) / 0.5);
    const c = camera([{ x: 470, y: 1235, z: 1.3 }, { t: Math.max(1.3, tl - 0.7), x: 540, y: 1190, z: 1.1 }, { t: tl + 0.35, x: 540, y: 1110, z: 0.92, ease: E.out }, { t: tl + 2.6, x: 540, y: 1120, z: 0.96 }], lt);
    ctx.fillStyle = '#0B1030'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, -300, 0, 1400, '#070B24', '#1A2258', '#5A4A78'); ctx.fillRect(-440, -320, 1960, 1900); stars(lt, 0.9); moon(1010, 700, 40);
      const freeA = 1 - on; if (freeA > 0) for (const [i, [x, y]] of STK.entries()) plume(NIGHT, x, y, lt + 9, { free: 1, h: 900, drift: 130, seed: 7 + i, a: 0.75 * freeA, n: 40, k: 0.8 });
      if (on > 0) { ctx.save(); LIDP(1570, 516, 776); ctx.clip(); for (const [i, [x, y]] of STK.entries()) plume(NIGHT, x, y, lt + 9, { lidY: 835, seed: 7 + i, spread: 420, sink: 230, a: 0.8 * on, n: 40, k: 0.9 }); ctx.restore(); }
      ctx.drawImage(SKY_N, -440, -300); ctx.save(); LIDP(1570, 516, 776); ctx.clip(); fog(820, 1640, 'rgba(196,158,104,A)', 0.36 * on); for (const [i, [x, y]] of STK.entries()) plume(NIGHT, x, y, lt + 14, { lidY: 860, seed: 17 + i, spread: 420, sink: 420, a: 0.28 * on, n: 14, k: 1.3 }); ctx.restore();
      lid(p, lt); for (let k = 0; k < 8; k++) { const r = rng(1000 + k), u = (lt * 0.12 + k / 8) % 1; ctx.globalAlpha = clamp(u * 6) * clamp((1 - u) * 5) * 0.95; so2(60 + r() * 960 + Math.sin(lt + k) * 30, 1620 - 420 * u, 17 + r() * 9, k + lt * 0.7); } ctx.globalAlpha = 1; });
    film(lt, false); scrim(0.7); return '';
  }
  // 2. the kiln (L1–L2): fire, black oil, burning waste; then up the chimney as the sky goes dark
  function kiln(lt, t) {
    const T0 = at('L1'), to = at('L1:النفط') - T0, tw = at('L1:النفايات') - T0, t2 = at('L2') - T0, tn = at('L2:بالليل') - T0, nt = E.inout(clamp((t - at('L2') + 0.2) / 1.1));
    const c = camera([{ x: 340, y: 1500, z: 1.5 }, { t: Math.max(0.9, to + 0.2), x: 680, y: 1450, z: 1.14 }, { t: Math.max(to + 1.0, tw - 0.2), x: 1010, y: 1440, z: 1.1 }, { t: Math.max(tw + 0.9, t2 + 0.7), x: 540, y: 1010, z: 0.98 }, { t: tn + 1.6, x: 520, y: 500, z: 1.1 }], lt);
    ctx.fillStyle = '#1A1024'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, -300, 0, 1360, '#3A2A5E', '#A8506A', '#FF9A5A'); ctx.fillRect(-440, -700, 1960, 2100); if (nt > 0) { ctx.globalAlpha = nt; ctx.fillStyle = lin(ctx, 0, -700, 0, 1360, '#060A20', '#141C4A', '#3C3464'); ctx.fillRect(-440, -700, 1960, 2100); ctx.globalAlpha = 1; ctx.save(); ctx.translate(0, -60); stars(lt, nt * 0.9); ctx.restore(); if (nt > 0.3) { ctx.globalAlpha = clamp((nt - 0.3) * 2); moon(840, 640, 54); ctx.globalAlpha = 1; } } else add(() => glow(900, 1290, 520, 'rgba(255,170,90,A)', 0.5));
      plume(DARK, 470, 606, lt + 6, { free: 1, h: 950, drift: -260, sp: 0.13, n: 44, a: 0.95, k: 0.95, seed: 3 });
      ctx.fillStyle = '#22141A'; ctx.fillRect(-440, 2190, 1960, 400); if (nt > 0) { ctx.globalAlpha = nt * 0.8; } if (nt > 0) plume(NIGHT, 470, 606, lt + 2, { free: 1, h: 900, drift: -260, sp: 0.13, n: 30, a: 0.6 * nt, k: 0.9, seed: 4 }); ctx.globalAlpha = 1; ctx.drawImage(KILN, -440, -300); kreti(ctx, 972, 1544, 72);
      for (const x of [70, 340, 610]) flame(x, 1704, 120, 120, lt, x); ctx.fillStyle = '#0A0608'; ctx.beginPath(); ctx.ellipse(640, 1710, 36 + Math.sin(lt * 2) * 3, 12, 0, 0, TAU); ctx.fill(); ctx.fillRect(650, 1642, 12, 66); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(653, 1642 + (lt * 160) % 46, 3, 18);
      for (const [x, h] of [[1140, 190], [1240, 250], [1340, 180]]) flame(x, 1800, 130, h, lt, x); ctx.drawImage(HEAP, 960, 1640); for (const [x, y, h] of [[1170, 1800, 80], [1262, 1770, 110], [1345, 1830, 74]]) flame(x, y, 60, h, lt, x); plume(DARK, 1240, 1620, lt + 3, { free: 1, h: 760, drift: 150, sp: 0.16, n: 26, a: 0.75, k: 0.7, seed: 9 });
      for (let k = 0; k < 9; k++) { const u = (lt * 0.17 + k / 9) % 1, sy = (560 - 620 * u - c.y) * c.z + 960, a = clamp(u * 8) * clamp((1 - u) * 4) * clamp((sy - 590) / 90); ctx.globalAlpha = a; so2(470 - 200 * u * u + Math.sin(k * 4 + lt) * 70 * u, 560 - 620 * u, 17, k + lt * 0.6); } ctx.globalAlpha = 1;
      if (nt > 0) { ctx.fillStyle = lin(ctx, 0, 1100, 0, 1500, 'rgba(8,10,40,0)', `rgba(8,10,40,${0.5 * nt})`); ctx.fillRect(-440, 1100, 1960, 1500); } });
    film(lt, true); scrim(0.75); const L2 = t >= at('L2') - 0.05;
    if (t > at('L3') - 0.22) return '';
    return !L2 ? (t < at('L1:النفايات') - 0.35 ? rise(q('L1:النفط', t), card(C.gold, ICON.drop, 'النفط الأسود بيه كبريت'), center(1600)) : rise(q('L1:النفايات-0.3', t), card(C.bad, ICON.warn, 'وحرق النفايات'), center(1600))) : rise(q('L2:بالليل', t), card(C.brand, MOON, 'أقوى بالليل والفجر'), center(1600));
  }
  // 3. day (L3): the same skyline, the sun heats the ground, warm air rises and carries the smoke high away
  function day(lt, t) {
    const T0 = at('L3'), ts = at('L3:الأرض') - T0, tu = at('L3:يصعد') - T0, wr = clamp((t - at('L3:الأرض') + 0.1) / 0.8);
    const c = camera([{ x: 600, y: 900, z: 1.12 }, { t: Math.max(0.9, ts), x: 520, y: 1180, z: 1.06 }, { t: Math.max(ts + 0.7, tu - 0.1), x: 540, y: 1150, z: 1.12 }, { t: tu + 1.3, x: 540, y: 900, z: 0.92 }, { t: tu + 3, x: 540, y: 880, z: 0.95 }], lt);
    ctx.fillStyle = '#7FB6DE'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, -300, 0, 1400, '#3E86C6', '#8CC2E4', '#F2E3C4'); ctx.fillRect(-440, -320, 1960, 1900); add(() => { glow(715, 800, 520, 'rgba(255,200,110,A)', 0.3); glow(715, 800, 150, 'rgba(255,190,90,A)', 0.35); });
      add(() => { for (let k = 0; k < 7; k++) { const a = 1.7 + k * 0.2 + Math.sin(lt * 0.4) * 0.02; ctx.fillStyle = lin(ctx, 715, 800, 715 + Math.cos(a) * 1100, 800 + Math.sin(a) * 1100, 'rgba(255,215,140,.11)', 'rgba(255,215,140,0)'); ctx.beginPath(); ctx.moveTo(715, 800); ctx.lineTo(715 + Math.cos(a - 0.04) * 1200, 800 + Math.sin(a - 0.04) * 1200); ctx.lineTo(715 + Math.cos(a + 0.04) * 1200, 800 + Math.sin(a + 0.04) * 1200); ctx.closePath(); ctx.fill(); } }); ctx.fillStyle = '#FFE9A0'; ctx.beginPath(); ctx.arc(715, 800, 66, 0, TAU); ctx.fill();
      for (const [i, [x, y]] of STK.entries()) plume(DAY, x, y, lt + 8, { free: 1, h: 1350, drift: i === 2 ? 160 : 260, sp: 0.1, n: 34, a: 0.7, k: 0.95, seed: 21 + i });
      ctx.drawImage(SKY_D, -440, -300); add(() => { ctx.fillStyle = lin(ctx, 0, 1300, 0, 1760, 'rgba(255,150,60,0)', `rgba(255,150,60,${0.3 * wr})`, 'rgba(255,150,60,0)'); ctx.fillRect(-440, 1300, 1960, 460); });
      // warm air: curling arrows that climb
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (let k = 0; k < 5; k++) { if (k === 3) continue; const x = 120 + k * 205, u = (lt * 0.28 + k * 0.23) % 1, y = 1440 - 760 * u, a = wr * clamp(u * 6) * clamp((1 - u) * 3); if (a <= 0.02) continue; ctx.globalAlpha = a; for (const [cl, lw] of [['rgba(120,50,0,.35)', 24], ['#FFB25A', 15]]) { ctx.strokeStyle = cl; ctx.lineWidth = lw; ctx.beginPath(); for (let j = 0; j <= 14; j++) { const yy = y + j * 15, xx = x + Math.sin(yy * 0.022 + k) * 22; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); const hx = x + Math.sin(y * 0.022 + k) * 22; ctx.beginPath(); ctx.moveTo(hx - 30, y + 32); ctx.lineTo(hx, y - 4); ctx.lineTo(hx + 30, y + 32); ctx.stroke(); } } ctx.globalAlpha = 1; });
    film(lt, true); scrim(0.5);
    return t < at('L3:يصعد') - 0.1 ? rise(q('L3:الأرض', t), card(C.heat, ICON.sun, 'الأرض تسخن'), center(1600)) : rise(q('L3:يصعد', t), card(C.good, 'M12 20 V5 M6 11 L12 5 L18 11', 'الدخان يصعد ويتشتت'), center(1600));
  }
  // 4. night section (L4–L5): the ground cools, cold air below, a warm layer on top; smoke flattens; then down into the haze
  const DOTS = (() => { const r = rng(64); return Array.from({ length: 170 }, (_, i) => ({ up: i < 60, x: r() * 1400 - 160, y: r(), p: r() * 6, s: 5 + r() * 5 })); })();
  function night(lt, t) {
    const T0 = at('L4'), tc = at('L4:القريب') - T0, tw = at('L4:أدفى') - T0, t5 = at('L5:الغطاء') - T0, tt = at('L5:محبوس') - T0;
    const cold = E.inout(clamp((t - at('L4:تبرد') + 0.2) / 1.1)), warm = E.out(clamp((t - at('L4:فوقه') + 0.1) / 0.9)), trap = clamp((t - at('L5:والدخان')) / 1.4), LY = 862;
    const c = camera([{ x: 540, y: 1240, z: 1.16 }, { t: Math.max(1.2, tc), x: 520, y: 1240, z: 1.06 }, { t: Math.max(tc + 0.8, tw + 0.2), x: 540, y: 1040, z: 0.94 }, { t: Math.max(tw + 1.0, t5 + 0.5), x: 540, y: 1010, z: 1.02 }, { t: Math.max(t5 + 1.4, tt - 0.2), x: 560, y: 1130, z: 0.98 }, { t: tt + 1.1, x: 570, y: 1150, z: 1.08 }], lt);
    ctx.fillStyle = '#0B1030'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, -300, 0, 1400, '#070B24', '#1A2258', '#39407C'); ctx.fillRect(-440, -320, 1960, 1900); stars(lt, 0.9);
      // the warm layer: a glowing band with a wavy edge
      if (warm > 0) { const wy = x => LY + Math.sin(x * 0.006 + lt * 0.5) * 12; ctx.save(); ctx.globalAlpha = warm; ctx.beginPath(); ctx.moveTo(-440, 600); ctx.lineTo(1520, 600); for (let x = 1520; x >= -440; x -= 40) ctx.lineTo(x, wy(x)); ctx.closePath(); ctx.fillStyle = lin(ctx, 0, 600, 0, LY, 'rgba(255,150,70,0)', 'rgba(255,150,70,.36)', 'rgba(255,176,92,.62)'); ctx.fill(); ctx.strokeStyle = 'rgba(255,222,170,.95)'; ctx.lineWidth = 7 + 9 * clamp(1 - Math.abs(t - at('L5:الغطاء') - 0.2) / 0.6); ctx.beginPath(); for (let x = -440; x <= 1520; x += 40) x > -440 ? ctx.lineTo(x, wy(x)) : ctx.moveTo(x, wy(x)); ctx.stroke(); ctx.restore(); }
      for (const [i, [x, y]] of STK.entries()) { if (warm < 1) plume(NIGHT, x, y, lt + 9, { free: 1, h: 900, drift: 130, seed: 7 + i, a: 0.75 * (1 - warm), n: 40, k: 0.8 }); if (warm > 0) plume(NIGHT, x, y, lt + 9, { lidY: LY + 10, seed: 7 + i, spread: 560, sink: 120 + 220 * trap, a: 0.8 * warm, n: 40, k: 0.9 }); }
      ctx.drawImage(SKY_N, -440, -300);
      // cold air pools on the ground
      ctx.fillStyle = lin(ctx, 0, LY + 60, 0, 1640, 'rgba(70,160,255,0)', `rgba(70,170,255,${0.2 * cold})`, `rgba(110,215,255,${0.4 * cold})`); ctx.fillRect(-440, LY + 60, 1960, 1640 - LY - 60); ctx.fillStyle = lin(ctx, 0, 1640, 0, 2200, `rgba(110,215,255,${0.36 * cold})`, 'rgba(70,160,255,0)'); ctx.fillRect(-440, 1640, 1960, 560);
      for (const d of DOTS) { const a = d.up ? warm : cold; if (a <= 0.02) continue; const x = d.x + Math.sin(lt * (d.up ? 1.6 : 0.4) + d.p) * (d.up ? 34 : 12), y = d.up ? 660 + d.y * 210 + Math.cos(lt * 1.5 + d.p) * 16 : LY + 90 + (1 - Math.pow(d.y, 1.5)) * 560; const f = clamp(((y - c.y) * c.z + 960 - 550) / 70); if (f <= 0) continue; ctx.fillStyle = d.up ? `rgba(255,214,150,${0.85 * a * f})` : `rgba(170,235,255,${0.75 * a * f})`; ctx.beginPath(); ctx.arc(x, y, d.s, 0, TAU); ctx.fill(); }
      fog(LY, 2120, 'rgba(202,160,98,A)', 0.14 + 0.36 * trap);
      for (let k = 0; k < 16; k++) { const r = rng(300 + k), x = r() * 1500 - 220 + Math.sin(lt * 0.3 + k) * 40; puff(NIGHT, k, x, 1180 + r() * 420, 330 + r() * 160, 0.34 * trap, k); } });
    film(lt, false); scrim(0.75); const P = toS(c), L5 = t >= at('L5') - 0.05, w = P(540, 770), cl = P(540, 1250);
    const gone = clamp((t - at('L5:محبوس') + 0.35) / 0.25), y1 = clamp(w.y, 600, 1500), y2 = clamp(cl.y, 900, 1500);
    return (gone < 1 ? `<div style="opacity:${1 - gone}">` + label(540, y1, L5 ? 'هوى أدفى = الغطاء' : 'هوى أدفى', C.heat, q('L4:أدفى', t), 'c') + label(540, y2, 'هوى بارد وثقيل', C.cool, q('L4:القريب', t), 'c') + '</div>' : '') + rise(q('L5:محبوس', t), card(C.bad, ICON.warn, 'الدخان محبوس قريب منا'), center(1600));
  }
  // 5. the winter roof (L6): the moon crosses a long arc, clear stars, laundry that does not move, smoke that lies flat
  function roof(lt, t) {
    const T0 = at('L6'), tl = at('L6:طويل') - T0, tc = at('L6:صافية') - T0, tr = at('L6:راكد') - T0, m = clamp(lt / Math.max(2, tr + 0.8));
    const c = camera([{ x: 300, y: 1330, z: 1.3 }, { t: Math.max(1.1, tl - 0.1), x: 480, y: 1120, z: 0.96 }, { t: Math.max(tl + 0.7, tc + 0.1), x: 600, y: 1010, z: 1.04 }, { t: Math.max(tc + 0.8, tr + 0.2), x: 680, y: 1260, z: 1.2 }, { t: tr + 2.4, x: 690, y: 1270, z: 1.26 }], lt);
    ctx.fillStyle = '#0B1030'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, -300, 0, 1420, '#050920', '#152055', '#4A4A86'); ctx.fillRect(-440, -320, 1960, 1900); stars(lt, 1); for (const k of [8, 30, 57, 90]) { const [x, y] = STARS[k]; if ((y - c.y) * c.z + 960 < 540) continue; const a = 0.5 + 0.5 * Math.sin(lt * 3 + k); ctx.strokeStyle = `rgba(220,235,255,${a})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x + 20, y); ctx.moveTo(x, y - 20); ctx.lineTo(x, y + 20); ctx.stroke(); }
      const arc = u => ({ x: 130 + 820 * u, y: 985 - 235 * Math.sin(Math.PI * u) }); ctx.fillStyle = 'rgba(217,194,255,.75)'; for (let k = 0; k <= 26; k++) { const a = arc(k / 26); const yy = (a.y - c.y) * c.z + 960; if (k / 26 <= m && yy > 540) { ctx.beginPath(); ctx.arc(a.x, a.y, 5, 0, TAU); ctx.fill(); } } const M = arc(m); ctx.globalAlpha = clamp((lt - 0.55) / 0.4); if (lt > 0.56) moon(M.x, M.y, 48); ctx.globalAlpha = 1;
      ctx.save(); ctx.translate(0, 60); ctx.beginPath(); ctx.rect(-440, 800, 1960, 560); ctx.clip(); ctx.drawImage(SKY_N, -440, -300); ctx.restore();
      fog(1060, 1430, 'rgba(202,160,98,A)', 0.5); for (let k = 0; k < 12; k++) { const r = rng(500 + k); puff(NIGHT, k, r() * 1700 - 320 + lt * 5, 1170 + r() * 150, 300 + r() * 120, 0.42, k); }
      ctx.drawImage(ROOF, -440, -300); kreti(ctx, 174, 1446, 104); add(() => { ctx.fillStyle = lin(ctx, 0, 1400, 0, 2000, 'rgba(120,140,230,0)', 'rgba(120,140,230,.10)', 'rgba(120,140,230,0)'); ctx.fillRect(-440, 1400, 1960, 600); }); });
    film(lt, false); scrim(0.75);
    if (t > at('L7') - 0.22) return '';
    return t < at('L6:صافية') - 0.35 ? rise(q('L6:طويل', t), card(C.brand, MOON, 'ليل طويل'), center(1600)) : t < at('L6:راكد') - 0.35 ? rise(q('L6:صافية-0.3', t), card(C.light, STAR, 'سماء صافية'), center(1600)) : rise(q('L6:راكد-0.3', t), card(C.cool, STILL, 'هوى راكد'), center(1600));
  }
  // 6. the room (L7): haze drifts in, the pane slides shut on "سد", the air clears; then the inhaler
  function room(lt, t) {
    const T0 = at('L7'), ts = at('L7:سد') - T0, tg = at('L7:الطلعة') - T0, ta = at('L7:ربو') - T0, sh = E.inout(clamp((t - at('L7:سد') + 0.05) / 0.6)), cl = clamp((t - at('L7:سد') - 0.4) / 1.4);
    const c = camera([{ x: 540, y: 1060, z: 1.4 }, { t: Math.max(0.9, ts - 0.4), x: 540, y: 1190, z: 0.95 }, { t: ts + 0.8, x: 560, y: 1080, z: 1.14 }, { t: Math.max(ts + 1.4, tg + 0.1), x: 560, y: 1155, z: 0.98 }, { t: Math.max(tg + 0.9, ta + 0.1), x: 820, y: 1450, z: 1.85 }, { t: ta + 2, x: 826, y: 1455, z: 1.95 }], lt);
    ctx.fillStyle = '#2A2028'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.save(); ctx.beginPath(); ctx.rect(226, 716, 628, 628); ctx.clip(); ctx.fillStyle = lin(ctx, 0, 720, 0, 1340, '#0E1438', '#3A3C70', '#8A6E5A'); ctx.fillRect(226, 716, 628, 628); ctx.save(); ctx.translate(280, 380); ctx.scale(0.62, 0.62); ctx.drawImage(SKY_N, -440, -300); ctx.restore(); for (let k = 0; k < 14; k++) { const r = rng(700 + k); puff(NIGHT, k, 226 + ((r() * 800 + lt * 26) % 800) - 80, 900 + r() * 400, 280 + r() * 120, 0.5, k); } ctx.restore();
      ctx.drawImage(ROOM, -440, -300);
      // the fixed left pane and the sliding right pane
      const pane = (x, w) => { ctx.fillStyle = 'rgba(190,220,255,.10)'; ctx.fillRect(x, 720, w, 620); ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.beginPath(); ctx.moveTo(x + w * 0.2, 720); ctx.lineTo(x + w * 0.5, 720); ctx.lineTo(x + w * 0.2, 1340); ctx.lineTo(x, 1340); ctx.lineTo(x, 1180); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#CFC8C4'; ctx.lineWidth = 18; ctx.strokeRect(x + 9, 729, w - 18, 602); }; pane(230, 320); const px = lerp(248, 530, sh); pane(px, 320); box(ctx, px + 14, 1000, 12, 90, 6, '#7A7478');
      // haze coming in through the open half
      for (let k = 0; k < 15; k++) { const r = rng(800 + k), u = (lt * 0.2 + k / 15) % 1, a = 0.5 * Math.sin(u * Math.PI) * (1 - cl); puff(NIGHT, k, 700 + (r() - 0.3) * 260 * u, 1060 + r() * 160 + 360 * u, 200 + 260 * u, a, k + lt * 0.1); if (k < 7) { ctx.globalAlpha = a * 1.6; so2(690 + (r() - 0.5) * 300 * (0.5 + u), 1000 + 480 * u, 15, k + lt); ctx.globalAlpha = 1; } }
      add(() => { glow(960, 1450, 560, 'rgba(255,190,110,A)', 0.3); glow(960, 1440, 110, 'rgba(255,230,170,A)', 0.5); }); const ia = clamp((t - at('L7:ربو') + 0.5) / 0.5); if (ia > 0) { ctx.strokeStyle = C.bad; ctx.lineWidth = 7; ctx.globalAlpha = ia; ctx.beginPath(); ctx.ellipse(833, 1494, 84 * E.back(ia), 88 * E.back(ia), 0, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; } });
    film(lt, true); scrim(0.78);
    return t < at('L7:وقلل') - 0.1 ? rise(q('L7:سد', t), card(C.good, ICON.window, 'سد الشبابيك'), center(1600)) : t < at('L7:خصوصاً') - 0.05 ? rise(q('L7:وقلل', t), card(C.good, HOME, 'قلل الطلعة'), center(1600)) : rise(q('L7:خصوصاً', t), card(C.bad, LUNG, 'خصوصاً إذا عندك ربو'), center(1600));
  }
  // 7. the mask (L8): into its fibres; dust sticks, gas slips through
  const DUST = (() => { const r = rng(45); return Array.from({ length: 24 }, (_, i) => ({ x: -40 + r() * 1160, y: 985 + r() * 150, s: 24 + r() * 20, d: i / 24, rot: r() * 6, c: r() > 0.5 ? '#9A8A78' : '#7C6E62' })); })();
  function mask(lt, t) {
    const T0 = at('L8'), td = at('L8:تصفي') - T0, tg = at('L8:الغاز') - T0, ti = Math.max(0.75, td - 0.35), mz = clamp((lt - ti + 0.45) / 0.6), inn = clamp((lt - ti + 0.1) / 0.35);
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, '#5C4A5E', '#8C6A62', '#6A4C4A'); ctx.fillRect(0, 0, W, H); ctx.fillStyle = 'rgba(255,255,255,.035)'; for (let x = 0; x < W; x += 120) ctx.fillRect(x, 0, 60, H); add(() => glow(800, 900, 900, 'rgba(255,190,110,A)', 0.2));
    if (inn < 1) { const z = (0.96 + lt * 0.06) * (1 + 3.4 * E.in(mz)); ctx.save(); ctx.translate(540, 1060); ctx.scale(z * 0.94, z * 0.94); ctx.save(); ctx.filter = 'brightness(0) blur(12px)'; ctx.globalAlpha = 0.35; ctx.drawImage(MASK, -520, -340); ctx.restore(); ctx.drawImage(MASK, -500, -380); for (const s0 of [-1, 1]) { ctx.fillStyle = '#5B3A34'; ctx.beginPath(); ctx.arc(s0 * 446, -84, 25, 0, TAU); ctx.fill(); ctx.fillStyle = '#E8B878'; ctx.beginPath(); ctx.arc(s0 * 446, -88, 20, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(s0 * 446 - 6, -95, 6, 0, TAU); ctx.fill(); } ctx.restore(); }
    if (inn > 0) { ctx.save(); ctx.globalAlpha = inn; const c = camera([{ t: ti, x: 540, y: 1070, z: 1.5 }, { t: ti + 0.9, x: 500, y: 1010, z: 1.1 }, { t: Math.max(ti + 1.3, tg), x: 560, y: 1120, z: 1.06 }, { t: tg + 2.2, x: 560, y: 1190, z: 1.16 }], lt);
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, '#3A4A5E', '#16324E', '#0A1A30'); ctx.fillRect(0, 0, W, H); ctx.save(); ctx.filter = 'blur(9px)'; ctx.globalAlpha = inn * 0.3; ctx.drawImage(FIBRE, -520 - (c.x - 540) * 0.4, 400, 2200, 1235); ctx.restore(); ctx.globalAlpha = inn;
      withCam(c, () => { const gl = t >= at('L8:الغاز') - 0.5; const go = clamp((t - at('L8:الغاز') + 0.5) / 0.4);
        const gasAt = k => { const r = rng(900 + k), u = (lt * 0.22 + k / 26) % 1; return { x: 20 + r() * 1040 + Math.sin(u * 14 + k) * 46, y: 620 + u * 1060, rot: k + lt * 1.2, a: clamp(u * 8) * clamp((1 - u) * 8) * clamp(((620 + u * 1060 - c.y) * c.z + 960 - 560) / 70), back: k % 2 }; };
        if (gl) for (let k = 0; k < 26; k++) { const m = gasAt(k); if (m.back) { ctx.globalAlpha = inn * go * m.a; so2(m.x, m.y, 16, m.rot); } } ctx.globalAlpha = inn;
        ctx.drawImage(FIBRE, -440, 530);
        for (const d of DUST) { const u = clamp((lt - ti + 0.5 - d.d * 1.5) / 0.9), y = lerp(560, d.y, 1 - Math.pow(1 - u, 2)); if (u <= 0) continue; ctx.save(); ctx.globalAlpha = inn * clamp(((y - c.y) * c.z + 960 - 560) / 70); ctx.translate(d.x, y); ctx.rotate(d.rot + (1 - u) * 2); ctx.fillStyle = d.c; ctx.strokeStyle = 'rgba(30,22,18,.5)'; ctx.lineWidth = 5; ctx.beginPath(); for (let j = 0; j < 40; j++) { const a = j / 40 * TAU, rr0 = d.s * (0.94 + 0.1 * Math.sin(a * 3 + d.rot) + 0.07 * Math.sin(a * 5 + d.rot * 2) + 0.04 * Math.sin(a * 9)); j ? ctx.lineTo(Math.cos(a) * rr0, Math.sin(a) * rr0) : ctx.moveTo(Math.cos(a) * rr0, Math.sin(a) * rr0); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.arc(d.s * 0.25, d.s * 0.3, d.s * 0.22, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(-d.s * 0.3, -d.s * 0.35, d.s * 0.3, 0, TAU); ctx.fill(); ctx.restore(); }
        if (gl) for (let k = 0; k < 26; k++) { const m = gasAt(k); if (!m.back) { ctx.globalAlpha = inn * go * m.a; so2(m.x, m.y, 16, m.rot); } } ctx.globalAlpha = 1; }); ctx.restore(); }
    film(lt, false); scrim(0.75);
    return t < at('L8:الغاز') - 0.3 ? rise(q('L8:الغبار', t), card(C.good, ICON.check, 'الغبار يعلق بيها'), center(1600)) : rise(q('L8:الغاز', t), card(C.gold, ICON.warn, 'الغاز يعبر منها'), center(1600));
  }
  // 8. the river bank (L9–L10): the sun climbs, the haze thins, smoke rises away; then the end card
  function bank(lt, t) {
    const T0 = at('L9'), tn = at('L9:الظهر') - T0, tk = at('L10:كريتيفيا') - T0, d = E.inout(clamp((t - at('L9:الظهر') + 0.9) / 1.5));
    const c = camera([{ x: 420, y: 1300, z: 1.3 }, { t: Math.max(1.0, tn), x: 560, y: 1080, z: 0.98 }, { t: tn + 2.0, x: 560, y: 1150, z: 1.1 }, { t: Math.max(tn + 2.6, tk), x: 540, y: 1200, z: 1.2 }, { t: tk + 3, x: 540, y: 1210, z: 1.24 }], lt);
    ctx.fillStyle = '#7FB6DE'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, -300, 0, 1400, '#3A4A86', '#B07A8C', '#F0B27C'); ctx.fillRect(-440, -320, 1960, 1900); ctx.globalAlpha = d; ctx.fillStyle = lin(ctx, 0, -300, 0, 1400, '#3A86CC', '#8FCBEC', '#E2F1F2'); ctx.fillRect(-440, -320, 1960, 1900); ctx.globalAlpha = 1;
      const sx = lerp(280, 655, d), sy = 1230 - 310 * Math.sin(d * Math.PI / 2); add(() => { glow(sx, sy, 480, 'rgba(255,190,100,A)', 0.28); glow(sx, sy, 140, 'rgba(255,190,90,A)', 0.3); }); ctx.fillStyle = '#FFE9A0'; ctx.beginPath(); ctx.arc(sx, sy, 62, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(0, 40); for (const [i, [x, y]] of STK.entries()) { if (d < 1) plume(NIGHT, x, y, lt + 8, { lidY: 900, spread: 480, sink: 200, n: 34, a: 0.7 * (1 - d), k: 0.9, seed: 31 + i }); if (d > 0) plume(DAY, x, y, lt + 8, { free: 1, h: 1000, drift: 220, sp: 0.1, n: 50, a: 0.24 * d, k: 0.8, seed: 31 + i }); } ctx.beginPath(); ctx.rect(-440, 600, 1960, 1010); ctx.clip(); ctx.drawImage(SKY_D, -440, -300); ctx.restore();
      // a small wooden boat
      const bx = 620 + lt * 9, by = 1546; ctx.fillStyle = 'rgba(20,50,70,.35)'; ctx.beginPath(); ctx.ellipse(bx, by + 22, 110, 9, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#7A4A2E'; ctx.beginPath(); ctx.moveTo(bx - 120, by - 22); ctx.quadraticCurveTo(bx, by + 4, bx + 120, by - 22); ctx.quadraticCurveTo(bx + 70, by + 26, bx, by + 26); ctx.quadraticCurveTo(bx - 70, by + 26, bx - 120, by - 22); ctx.fill(); ctx.strokeStyle = '#B07A4C'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx - 116, by - 20); ctx.quadraticCurveTo(bx, by + 6, bx + 116, by - 20); ctx.stroke();
      fog(940, 1760, 'rgba(206,170,130,A)', 0.72 * (1 - d)); ctx.drawImage(BANK, -440, -300); ctx.fillStyle = `rgba(70,40,70,${0.3 * (1 - d)})`; ctx.fillRect(-440, -320, 1960, 2600); for (let k = 0; k < 12; k++) { const r = rng(600 + k); puff(NIGHT, k, r() * 1500 - 200 + lt * 14, 1280 + r() * 330, 360 + r() * 140, 0.5 * (1 - d), k); } add(() => { ctx.fillStyle = `rgba(255,230,170,${0.07 * d})`; ctx.fillRect(-440, -320, 1960, 2600); }); });
    dim(clamp((t - at('L10:كريتيفيا') + 0.35) / 0.5) * 0.97); film(lt, true); scrim(lerp(0.7, 0.45, d));
    return (t < at('L10') - 0.05 ? rise(q('L9:الظهر', t), card(C.good, ICON.sun, 'هوى الظهر عادةً أنظف'), center(1600)) : '') + endCard((t - at('L10:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 300, y: 1060 }, draw: kiln },
    { from: 'L3', enter: { type: 'whipU' }, draw: day },
    { from: 'L4', enter: { type: 'morph' }, draw: night },
    { from: 'L6', enter: { type: 'pull', x: 376, y: 1110 }, draw: roof },
    { from: 'L7', enter: { type: 'whipD' }, draw: room },
    { from: 'L8', enter: { type: 'iris', x: 540, y: 1000 }, draw: mask },
    { from: 'L9', enter: { type: 'reveal', x: 330, y: 900 }, draw: bank }
  ];
})();
