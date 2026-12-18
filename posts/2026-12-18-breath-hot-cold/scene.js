// Reel: the same breath warms your hands and cools your tea. 18 Dec 2026.
// Facts: BBC Science Focus (Robert Matthews): slow breath lets the warm, moist breath settle on the hands; pursed lips make a fast
// stream that blows away the warm layer by the skin and pulls in the cooler surrounding air. CBS News Pittsburgh "Hey Ray" + Science
// Times (Aug 2026): both breaths leave the body at about the same temperature; the fast narrow stream drags in room air (Bernoulli),
// the slow wide one mixes less. Exhaled breath is a little over 30 °C (PMC6760615: 31.5-34.1 °C; Frontiers in Medicine 2021:
// 31.7 ± 0.8 °C). Blowing on soup or tea clears the vapour above it, so more evaporates and it cools faster (Indiana Public Media
// "A Moment of Science"; IFLScience). Fast air on wet skin evaporates the water, which takes heat (Science Times).
// Trend: the Iraqi winter (cold nights, tea on every balcony). Drawn only.
// Worlds: a Baghdad balcony at night, a hand in a warm breath and an istikan of tea in a cold jet → zoom: inside the breath, warm
// particles, 30+ degrees, a speed dial → whipL: a slow wide warm stream reaches the hand → morph: the same stage, a fast narrow jet
// sucks in blue room air → zoom: the tea surface, the vapour lid blown off, molecules leave → whipR: a wet hand, drops evaporate,
// cold spreads → pull: the balcony, the tips → reveal: the skyline, the end card. Kreti: a sticker on the thermos.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }).concat((() => { const l = keys[keys.length - 1]; return [{ t: Math.max(prev + 0.5, (l.t || 0) + 3), x: l.x + 40, y: l.y - 15, z: l.z * 1.06, ease: E.inout }]; })()), lt); };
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
  const WIND = 'M3 8 H15 a3 3 0 1 0 -3 -3 M3 12 H19 a3 3 0 1 1 -3 3 M3 16 H10', TOWEL = 'M5 4 H19 V20 H5 Z M5 8 H19 M9 13 H15', SLOWI = 'M4 12 C7 8 10 16 13 12 S19 8 20 12', FAST = 'M3 12 H21 M15 6 L21 12 L15 18 M3 7 H9 M3 17 H9';

  // ---------------------------------------------------------------- the hand (the back of a right hand, fingers up, a sleeve from the
  // lower right; the method of the frostbite reel). opt.warm 0..1 = an amber warmth glow, opt.cold 0..1 = a bluish cold flush,
  // opt.wet 0..1 = water drops on the back (they shrink as it dries)
  const SKIN = '#D99B74', SHADE = '#A8694A';
  function finger(x, y, len, w, ang, skin, shade) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, skin); g.addColorStop(0.65, skin); g.addColorStop(1, shade);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w * 0.42, -len + w * 0.42); ctx.arc(0, -len + w * 0.42, w * 0.42, Math.PI, 0); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,226,206,.75)'; rr(ctx, -w * 0.27, -len + w * 0.12, w * 0.54, w * 0.62, w * 0.24); ctx.fill();
    ctx.strokeStyle = 'rgba(110,60,40,.38)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const u of [0.36, 0.66]) { ctx.beginPath(); ctx.moveTo(-w * 0.28, -len * u); ctx.quadraticCurveTo(0, -len * u + 5, w * 0.28, -len * u); ctx.stroke(); }
    ctx.restore();
  }
  const FING = [[-66, 176, -0.07, -90], [-22, 198, -0.02, -96], [22, 184, 0.03, -92], [62, 140, 0.12, -72]];
  const DROPS = (() => { const r = rng(31); return Array.from({ length: 16 }, () => ({ x: -80 + r() * 160, y: -60 + r() * 220, s: 9 + r() * 12 })); })();
  function hand(x, y, s, rot = 0, opt = {}) {
    const cold = opt.cold || 0, warm = opt.warm || 0;
    const skin = mix(mix(SKIN, '#C49AA6', Math.min(0.45, cold)), '#F0A878', warm * 0.6), shade = mix(mix(SHADE, '#7A5A70', cold), '#C8704A', warm * 0.5);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.save(); ctx.translate(30, 210); ctx.rotate(-0.38);
    ctx.fillStyle = lin(ctx, -130, 0, 130, 0, '#2E3A5A', '#46557E', '#1E2640'); rr(ctx, -125, 30, 250, 900, 70); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; for (const fy of [180, 330, 470]) { ctx.beginPath(); ctx.moveTo(-110, fy); ctx.quadraticCurveTo(0, fy + 30, 110, fy - 10); ctx.stroke(); }
    ctx.fillStyle = '#C8C0B8'; rr(ctx, -112, 0, 224, 70, 30); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 3; for (let k = -96; k < 100; k += 16) { ctx.beginPath(); ctx.moveTo(k, 6); ctx.lineTo(k, 64); ctx.stroke(); }
    ctx.restore();
    const pg = ctx.createLinearGradient(-110, 0, 110, 0); pg.addColorStop(0, skin); pg.addColorStop(0.7, skin); pg.addColorStop(1, shade);
    ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(-72, 200); ctx.lineTo(-100, 40); ctx.quadraticCurveTo(-108, -88, -86, -104); ctx.lineTo(92, -100); ctx.quadraticCurveTo(108, -60, 96, 40); ctx.lineTo(70, 200); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-80, 150); ctx.bezierCurveTo(-150, 120, -160, 30, -128, -10); ctx.bezierCurveTo(-110, -30, -96, -20, -92, 10); ctx.closePath(); ctx.fill();
    finger(-112, 90, 170, 52, -0.72, skin, shade);
    for (const [fx, len, a, fy] of FING) finger(fx, fy, len, fx > 50 ? 36 : 42, a, skin, shade);
    ctx.strokeStyle = 'rgba(110,60,40,.3)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const [fx] of FING) { ctx.beginPath(); ctx.arc(fx, -92, 13, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.beginPath(); ctx.moveTo(fx * 0.5, 150); ctx.quadraticCurveTo(fx * 0.8, 20, fx, -70); ctx.stroke(); }
    if (opt.wet) for (const d of DROPS) { const s2 = d.s * opt.wet; if (s2 < 1) continue; ctx.fillStyle = 'rgba(170,215,255,.55)'; ctx.beginPath(); ctx.ellipse(d.x, d.y, s2, s2 * 1.15, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(d.x - s2 * 0.35, d.y - s2 * 0.4, s2 * 0.3, 0, TAU); ctx.fill(); }
    ctx.restore();
    add(() => { if (warm > 0) glow(x, y - 60 * s, 330 * s, 'rgba(255,150,60,A)', 0.55 * warm); if (cold > 0) glow(x, y - 40 * s, 300 * s, 'rgba(110,200,255,A)', 0.26 * cold); });
  }

  // ---------------------------------------------------------------- the lower face in profile, facing right (origin = the mouth).
  // open 0..1 = lips apart (a slow warm breath), purse 0..1 = lips pushed forward into a small round hole (a fast jet). A scarf below.
  function lips(x, y, s, open = 0, purse = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const pf = 26 * purse, og = 22 * open * (1 - purse);
    ctx.fillStyle = lin(ctx, -320, 0, 90, 0, SHADE, SKIN, SKIN, '#E8B08A'); ctx.beginPath(); ctx.moveTo(-420, -420); ctx.lineTo(-10, -420); ctx.quadraticCurveTo(10, -300, 66, -170); ctx.quadraticCurveTo(96, -110, 58, -92); ctx.quadraticCurveTo(26, -86, 18, -70);
    ctx.quadraticCurveTo(30, -50, 44 + pf, -32 - og * 0.3); ctx.quadraticCurveTo(52 + pf, -14 - og, 30 + pf * 0.6, -6 - og); ctx.lineTo(4, -2); ctx.lineTo(30 + pf * 0.6, 6 + og); ctx.quadraticCurveTo(50 + pf, 14 + og, 40 + pf * 0.6, 40 + og);
    ctx.quadraticCurveTo(14, 60 + og, 16, 82 + og); ctx.quadraticCurveTo(48, 110 + og, 34, 150 + og); ctx.quadraticCurveTo(10, 186 + og, -60, 190 + og); ctx.lineTo(-90, 420); ctx.lineTo(-420, 420); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#C0605A'; ctx.beginPath(); ctx.moveTo(18, -46); ctx.quadraticCurveTo(46 + pf, -32 - og * 0.3, 50 + pf, -12 - og); ctx.quadraticCurveTo(36 + pf, -4 - og, 6, -4); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(6, 4); ctx.quadraticCurveTo(40 + pf, 4 + og, 48 + pf, 18 + og); ctx.quadraticCurveTo(44 + pf, 40 + og, 20, 44 + og); ctx.closePath(); ctx.fill();
    if (og > 2 || purse > 0.2) { ctx.fillStyle = '#3A1416'; ctx.beginPath(); ctx.ellipse(36 + pf, 4, 6 + 6 * purse, Math.max(4, og * 0.9 + 4 * purse), 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,230,210,.35)'; ctx.beginPath(); ctx.ellipse(26, -150, 10, 40, -0.4, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(80,30,20,.35)'; ctx.beginPath(); ctx.ellipse(40, -98, 16, 7, 0.2, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, 170, 0, 420, '#7A2E44', '#4E1C2E'); ctx.beginPath(); ctx.moveTo(-420, 230); ctx.quadraticCurveTo(-150, 160, 40, 210); ctx.quadraticCurveTo(90, 260, 60, 330); ctx.lineTo(70, 420); ctx.lineTo(-420, 420); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 6; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-380, 270 + k * 34); ctx.quadraticCurveTo(-120, 220 + k * 34, 50, 260 + k * 38); ctx.stroke(); }
    ctx.restore();
  }
  const MOUTH = (x, y, s, purse) => [x + (40 + 26 * purse) * s, y + 4 * s];

  // ---------------------------------------------------------------- particles: a stream of breath along a line. Each particle runs from
  // (x0,y0) to (x1,y1); w0/w1 = the stream's width at both ends; c0 → c1 = its colour from start to end (rgb arrays)
  function stream(lt, o) {
    const r = rng(o.seed || 1), n = o.n || 160, dx = o.x1 - o.x0, dy = o.y1 - o.y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    add(() => { for (let i = 0; i < n; i++) { const u = (r() + lt * (o.speed || 0.4) * (0.8 + 0.4 * r())) % 1, side = r() - 0.5, wob = Math.sin(lt * 3 + i) * (o.wob || 10), w = lerp(o.w0, o.w1, u), px = o.x0 + dx * u + nx * (side * w + wob), py = o.y0 + dy * u + ny * (side * w + wob);
      const c = (o.c0).map((v, k) => Math.round(lerp(v, o.c1[k], clamp(u * (o.mixAt || 1))))), a = (o.a ?? 1) * Math.pow(Math.sin(u * Math.PI), 0.6) * (o.fade ? 1 - u * 0.6 : 1), s = (o.size || 7) * (0.6 + r() * 0.8);
      if (o.streak) { ctx.strokeStyle = `rgba(${c},${0.7 * a})`; ctx.lineWidth = s * 0.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - dx / L * o.streak, py - dy / L * o.streak); ctx.stroke(); }
      else { ctx.fillStyle = `rgba(${c},${0.75 * a})`; ctx.beginPath(); ctx.arc(px, py, s, 0, TAU); ctx.fill(); } } });
  }
  // room air pulled into a jet: particles start far to the sides and spiral into the jet line, then ride along it
  function entrain(lt, o) {
    const r = rng(o.seed || 5), n = o.n || 70, dx = o.x1 - o.x0, dy = o.y1 - o.y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    add(() => { for (let i = 0; i < n; i++) { const u = (r() + lt * (o.speed || 0.35)) % 1, along = r() * 0.8, sgn = r() > 0.5 ? 1 : -1, d0 = 160 + r() * 260, pull = E.inout(clamp(u * 1.4)), d = d0 * (1 - pull), aa = clamp(along + u * 0.45), px = o.x0 + dx * aa + nx * sgn * d, py = o.y0 + dy * aa + ny * sgn * d, a = (o.a ?? 1) * Math.sin(u * Math.PI);
      ctx.fillStyle = `rgba(127,224,255,${0.75 * a})`; ctx.beginPath(); ctx.arc(px, py, 6 + 4 * r(), 0, TAU); ctx.fill();
      if (o.arrows && i % 9 === 0 && u < 0.6) { ctx.strokeStyle = `rgba(127,224,255,${0.5 * a})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - nx * sgn * 40 + dx / L * 20, py - ny * sgn * 40 + dy / L * 20); ctx.stroke(); } } });
  }

  // ---------------------------------------------------------------- the istikan of tea on its saucer (x, y = the saucer centre)
  // o.steam 0..1, o.blow 0..1 = a jet from the left bends and clears the steam
  function tea(lt, x, y, s, o = {}) {
    const st = o.steam === undefined ? 1 : o.steam, bl = o.blow || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 12, 150, 26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, -20, 0, 20, '#F4F1EC', '#B8B2C4'); ctx.beginPath(); ctx.ellipse(0, 0, 140, 30, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#D8A84A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -2, 118, 22, 0, 0, TAU); ctx.stroke();
    const G = g => { g.beginPath(); g.moveTo(-46, -4); g.bezierCurveTo(-52, -60, -30, -90, -34, -120); g.bezierCurveTo(-40, -160, -58, -190, -56, -226); g.lineTo(56, -226); g.bezierCurveTo(58, -190, 40, -160, 34, -120); g.bezierCurveTo(30, -90, 52, -60, 46, -4); g.closePath(); };
    ctx.save(); G(ctx); ctx.clip(); ctx.fillStyle = lin(ctx, -60, 0, 60, 0, '#6A160C', '#C2401E', '#E2682E', '#8A1E10'); ctx.fillRect(-70, -200, 140, 210); ctx.fillStyle = 'rgba(255,190,120,.5)'; ctx.fillRect(-70, -204, 140, 8); ctx.restore();
    ctx.strokeStyle = 'rgba(240,248,255,.7)'; ctx.lineWidth = 4; G(ctx); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; rr(ctx, -40, -210, 10, 160, 5); ctx.fill(); ctx.strokeStyle = 'rgba(240,248,255,.85)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -226, 56, 9, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = '#C9CCD6'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(18, -150); ctx.lineTo(76, -290); ctx.stroke();
    ctx.restore();
    // steam wisps: rise and sway; the jet bends them to the right and thins them
    add(() => { const r = rng(44); for (let k = 0; k < 7; k++) { const ph = r() * TAU, x0 = x + (r() - 0.5) * 70 * s; ctx.strokeStyle = `rgba(255,255,255,${0.16 * st * (1 - 0.85 * bl)})`; ctx.lineWidth = (16 + r() * 14) * s; ctx.lineCap = 'round'; ctx.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20, yy = y - 230 * s - u * 330 * s, xx = x0 + Math.sin(ph + u * 5 + lt * 1.6) * 22 * s * (0.4 + u) - bl * u * u * 300 * s; j ? ctx.lineTo(xx, yy + bl * u * 120 * s) : ctx.moveTo(xx, yy); } ctx.stroke(); } });
  }

  // ---------------------------------------------------------------- world 1: a Baghdad balcony at night (world 0..1080 x -200..2300)
  const SKY = layer(1600, 1500, g => { g.fillStyle = lin(g, 0, 0, 0, 1500, '#080B26', '#1E1E52', '#4A2E66', '#7A4466'); g.fillRect(0, 0, 1600, 1500); const r = rng(3); for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; g.beginPath(); g.arc(r() * 1600, r() * 900, 0.8 + r() * 2.2, 0, TAU); g.fill(); } });
  const CITY = layer(1600, 700, g => { const r = rng(17);
    g.fillStyle = '#231E44'; for (let x = -20; x < 1600;) { const w = 70 + r() * 120, h = 120 + r() * 230; g.fillRect(x, 520 - h, w, h + 200); x += w + 4; }
    g.fillStyle = '#18142F'; for (let x = 0; x < 1600;) { const w = 110 + r() * 160, h = 160 + r() * 300; g.fillRect(x, 640 - h, w, h + 100); for (let yy = 660 - h; yy < 620; yy += 44) for (let xx = x + 14; xx < x + w - 22; xx += 36) if (r() > 0.55) { g.fillStyle = r() > 0.3 ? 'rgba(255,200,120,.75)' : 'rgba(170,200,255,.55)'; g.fillRect(xx, yy, 14, 20); g.fillStyle = '#18142F'; } x += w + 8; }
    g.fillStyle = '#120F26'; g.beginPath(); g.arc(1180, 330, 110, Math.PI, 0); g.fill(); g.fillRect(1070, 330, 220, 320); g.fillRect(1320, 90, 34, 560); g.beginPath(); g.moveTo(1316, 92); g.lineTo(1337, 20); g.lineTo(1358, 92); g.fill(); g.fillRect(1308, 200, 58, 16);
    for (const [px, h] of [[160, 430], [520, 360], [880, 400]]) { g.strokeStyle = '#100D22'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, 700); g.quadraticCurveTo(px + 20, 700 - h / 2, px + 6, 700 - h); g.stroke(); for (let k = 0; k < 11; k++) { const a = -Math.PI * (0.05 + 0.9 * k / 10), L = 150; g.fillStyle = '#100D22'; g.beginPath(); g.moveTo(px + 6, 700 - h); g.quadraticCurveTo(px + 6 + Math.cos(a) * L * 0.6, 700 - h + Math.sin(a) * L * 1.1 - 20, px + 6 + Math.cos(a) * L, 700 - h + Math.sin(a) * L * 0.7 + 50); g.quadraticCurveTo(px + 6 + Math.cos(a) * L * 0.5, 700 - h + Math.sin(a) * L * 0.8 + 10, px + 6, 700 - h + 10); g.fill(); } } });
  const FLOOR = layer(1600, 1100, g => { g.fillStyle = lin(g, 0, 0, 0, 1100, '#4A3A52', '#2E2438', '#1A1422'); g.fillRect(0, 0, 1600, 1100); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 3; for (let k = 0; k < 14; k++) { const y = 20 + k * k * 6; g.beginPath(); g.moveTo(0, y); g.lineTo(1600, y); g.stroke(); } for (let k = -12; k < 24; k++) { g.beginPath(); g.moveTo(800 + k * 60, 0); g.lineTo(800 + k * 200, 1100); g.stroke(); } });
  function balcony(lt, o = {}) {
    ctx.drawImage(SKY, -260, -400); add(() => glow(840, 120, 200, 'rgba(230,235,255,A)', 0.25)); ctx.fillStyle = '#F2F0E6'; ctx.beginPath(); ctx.arc(840, 120, 46, 0, TAU); ctx.fill(); ctx.fillStyle = '#1A1A44'; ctx.beginPath(); ctx.arc(864, 108, 42, 0, TAU); ctx.fill();
    ctx.drawImage(CITY, -260 + lt * 4, 520);
    add(() => glow(540, 1100, 900, 'rgba(255,150,90,A)', 0.12));
    // the parapet and its railing
    ctx.fillStyle = lin(ctx, 0, 1150, 0, 1420, '#5A4660', '#3A2C42'); ctx.fillRect(-300, 1170, 1700, 250); ctx.fillStyle = '#7A6280'; ctx.fillRect(-300, 1150, 1700, 26);
    ctx.fillStyle = '#2A2030'; for (let x = -280; x < 1400; x += 64) { rr(ctx, x, 1176, 14, 240, 6); ctx.fill(); }
    ctx.drawImage(FLOOR, -260, 1410);
    // a warm lamp on the wall at the left
    box(ctx, -60, 860, 70, 110, 18, '#2A2030'); ctx.fillStyle = '#FFD9A0'; rr(ctx, -46, 878, 42, 72, 14); ctx.fill(); add(() => { glow(-25, 914, 160, 'rgba(255,200,120,A)', 0.7); glow(-25, 914, 620, 'rgba(255,170,100,A)', 0.22); });
    // the low table with the tray, the thermos (Kreti sticker) and the istikan
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(720, 1660, 330, 40, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3A2418'; for (const lx of [500, 940]) { rr(ctx, lx - 14, 1430, 28, 230, 8); ctx.fill(); }
    ctx.fillStyle = lin(ctx, 0, 1380, 0, 1450, '#9A6440', '#6A4028'); ctx.beginPath(); ctx.ellipse(720, 1420, 320, 56, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#B87A50'; ctx.beginPath(); ctx.ellipse(720, 1410, 320, 50, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, 1380, 0, 1430, '#E0C070', '#A8843A'); ctx.beginPath(); ctx.ellipse(740, 1404, 240, 38, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#C8A458'; ctx.beginPath(); ctx.ellipse(740, 1400, 222, 32, 0, 0, TAU); ctx.fill();
    // thermos
    ctx.fillStyle = lin(ctx, 870, 0, 1010, 0, '#6A1E2E', '#B23A50', '#5A1624'); rr(ctx, 872, 1150, 136, 250, 30); ctx.fill(); box(ctx, 890, 1118, 100, 40, 12, '#2A2030'); box(ctx, 926, 1096, 28, 26, 8, '#2A2030'); ctx.strokeStyle = '#2A2030'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(1008, 1190); ctx.quadraticCurveTo(1052, 1250, 1008, 1320); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.18)'; rr(ctx, 886, 1166, 16, 210, 8); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(940, 1270, 40, 0, TAU); ctx.fill(); kreti(ctx, 940, 1270, 64);
    tea(lt, 690, 1404, 1, { steam: o.steam, blow: o.blow });
  }

  // ================================================================ scenes
  // 1. hook (L0): the hand warms in a slow amber breath; then the tea's steam is blown away by a fast blue jet
  function hook(lt, t) {
    const T0 = at('L0'), tw = at('L0:تدفى') - T0, tc = at('L0:يبرد') - T0, ts = at('L0:شلون') - T0;
    const warm = clamp((lt - tw + 0.5) / 0.8), blow = clamp((lt - tc + 0.4) / 0.5) * (1 - 0.6 * clamp((lt - ts - 0.6) / 0.8));
    const c = camera([{ x: 360, y: 1030, z: 1.2 }, { t: Math.max(0.9, tw + 0.3), x: 330, y: 1000, z: 1.3 }, { t: tc + 0.2, x: 640, y: 1180, z: 1.25 }, { t: ts + 0.2, x: 560, y: 1150, z: 1.0 }], lt);
    ctx.fillStyle = '#080B26'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { balcony(lt, { blow });
      const pu = clamp((lt - tc + 0.6) / 0.3), [mx, my] = MOUTH(-30, 1040, 0.8, pu), drop = E.in(clamp((lt - tc + 0.7) / 0.45));
      stream(lt, { x0: mx, y0: my, x1: 330, y1: 900, w0: 40, w1: 200, speed: 0.32, n: 150, c0: [255, 190, 120], c1: [255, 150, 70], a: 0.85 * warm * (1 - drop), size: 9, seed: 2 });
      hand(360, 1000 + 1500 * drop, 0.8, 0.1, { warm });
      stream(lt, { x0: mx, y0: my, x1: 700, y1: 1110, w0: 10, w1: 60, speed: 1.4, n: 120, c0: [230, 245, 255], c1: [127, 224, 255], a: blow, size: 5, streak: 40, seed: 4 });
      entrain(lt, { x0: mx, y0: my, x1: 700, y1: 1110, n: 40, a: 0.7 * blow, speed: 0.5 });
      lips(-30, 1040, 0.8, warm * (1 - pu), pu); });
    film(lt, true); scrim(0.75);
    const p = (x, y) => [Math.round(W / 2 + (x - c.x) * c.z), Math.round(H / 2 + (y - c.y) * c.z)];
    const [hx, hy] = p(560, 860), [tx, ty] = p(720, 1570);
    if (t > at('L1') - 0.4) return '';
    return (lt < tc - 0.1 ? label(clamp(hx, 200, 700), clamp(hy, 600, 1650), 'دافي', C.heat, q('L0:تدفى', t), 'c') : '') + (lt > tc - 0.2 ? label(clamp(tx, 260, 760), clamp(ty, 600, 1650), 'يبرد', C.cool, q('L0:يبرد', t), 'c') : '');
  }

  // 2. inside the breath (L1-L2): warm particles fly through the dark; 30+ degrees; then a speed dial: the secret is speed
  function inside(lt, t) {
    const T0 = at('L1'), tn = at('L1:30') - T0, t2 = at('L2') - T0, tsp = at('L2:بالسرعة') - T0, sp = clamp((lt - tsp + 0.3) / 0.7);
    const c = camera([{ x: 540, y: 1000, z: 1.15 }, { t: tn + 0.4, x: 600, y: 960, z: 1.0 }, { t: t2 + 0.3, x: 560, y: 1020, z: 0.96 }, { t: tsp + 0.4, x: 540, y: 1260, z: 1.35 }], lt);
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, '#1A0E1E', '#2A1426', '#120A16'); ctx.fillRect(0, 0, W, H);
    withCam(c, () => { add(() => { glow(200, 960, 700, 'rgba(255,140,60,A)', 0.25); for (let k = 0; k < 9; k++) { const r = rng(70 + k); glow(r() * 1300 - 100, 600 + r() * 900, 60 + r() * 90, 'rgba(255,200,150,A)', 0.08); } });
      stream(lt, { x0: -300, y0: 820, x1: 1400, y1: 1040, w0: 380, w1: 620, speed: 0.22 + 0.5 * sp, n: 260, c0: [255, 200, 130], c1: [255, 150, 80], a: 0.9, size: 11, streak: 6 + 60 * sp, seed: 8 });
      // the speed dial
      const gx = 540, gy = 1290, gr = 150, v = lerp(0.12, 0.88, E.out(sp)), A = u => Math.PI * (0.8 + 1.4 * u), ga = clamp((lt - t2 + 0.1) / 0.5);
      if (ga > 0) { ctx.save(); ctx.globalAlpha = ga; ctx.translate(gx, gy); ctx.scale(lerp(0.8, 1, E.back(ga)), lerp(0.8, 1, E.back(ga))); ctx.translate(-gx, -gy);
        ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(gx, gy + 330, 170, 26, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2A2638'; rr(ctx, gx - 16, gy + 150, 32, 180, 10); ctx.fill(); rr(ctx, gx - 110, gy + 310, 220, 26, 12); ctx.fill(); ctx.fillStyle = '#3A3550'; ctx.beginPath(); ctx.arc(gx, gy, gr + 42, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(8,8,15,.96)'; ctx.beginPath(); ctx.arc(gx, gy, gr + 30, 0, TAU); ctx.fill(); ctx.lineCap = 'butt'; ctx.lineWidth = 22; ctx.strokeStyle = '#2C2A40'; ctx.beginPath(); ctx.arc(gx, gy, gr, A(0), A(1)); ctx.stroke(); ctx.strokeStyle = sp > 0.5 ? C.light : C.heat; ctx.beginPath(); ctx.arc(gx, gy, gr, A(0), A(v)); ctx.stroke();
        for (let k = 0; k <= 10; k++) { const a = A(k / 10); ctx.strokeStyle = '#C8C4E0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * 108, gy + Math.sin(a) * 108); ctx.lineTo(gx + Math.cos(a) * 126, gy + Math.sin(a) * 126); ctx.stroke(); }
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(A(v)) * 110, gy + Math.sin(A(v)) * 110); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(gx, gy, 16, 0, TAU); ctx.fill(); ctx.restore(); } });
    dim(0.25 * clamp((lt - tn + 0.6) / 0.5) * (1 - clamp((lt - t2 + 0.3) / 0.4)));
    film(lt, true); scrim(0.75);
    if (t > at('L3') - 0.3) return '';
    if (lt < t2 - 0.2) { const n = Math.round(30 * E.expo(clamp((lt - 0.6) / Math.max(0.9, tn))));
      return rise((t - at('L1') - 0.6) / 0.4, `<div style="display:flex;align-items:baseline;gap:24px;direction:rtl;padding:14px 50px;border-radius:48px;background:rgba(10,6,12,.92);border:3px solid ${C.heat};box-shadow:0 0 60px ${C.heat}55"><div style="font-weight:800;font-size:58px;color:#fff;white-space:nowrap">أكثر من</div><div style="font-weight:900;font-size:220px;line-height:1;color:${C.heat};text-shadow:0 0 50px ${C.heat}88">${num(n)}</div><div style="font-weight:800;font-size:58px;color:#fff">درجة</div></div>`, center(980)); }
    return rise(q('L2:بالسرعة', t), card(C.light, FAST, 'السر بالسرعة'), center(1560));
  }

  // 3. the slow wide stream (L3): from the left a broad, slow warm flow reaches the hand; it stays warm and settles on the skin
  function slow(lt, t) {
    const T0 = at('L3'), tr = at('L3:راحتك') - T0, td = at('L3:دافي') - T0, warm = clamp((lt - tr) / 1.2);
    const c = camera([{ x: 360, y: 1060, z: 0.95 }, { t: tr, x: 520, y: 1040, z: 1.0 }, { t: td + 0.3, x: 700, y: 1060, z: 1.2 }], lt);
    ctx.fillStyle = '#140C1C'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 500, 0, 1700, '#22142C', '#2E1A30', '#160E1C'); ctx.fillRect(-300, 300, 1700, 1700); add(() => glow(-100, 1000, 520, 'rgba(255,160,80,A)', 0.35));
      for (let k = 0; k < 6; k++) { ctx.strokeStyle = `rgba(255,200,140,${0.08})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-300, 860 + k * 50); ctx.bezierCurveTo(200, 820 + k * 60, 500, 880 + k * 46, 760, 930 + k * 30); ctx.stroke(); }
      ctx.save(); ctx.globalAlpha = 0.3; ctx.filter = 'blur(10px)'; ctx.drawImage(CITY, -400 + lt * 12, 700); ctx.restore();
      lips(-120, 1000, 1, 1, 0);
      stream(lt, { x0: -60, y0: 1004, x1: 780, y1: 1000, w0: 60, w1: 380, speed: 0.22, n: 220, c0: [255, 196, 120], c1: [255, 160, 80], a: 0.95, size: 10, seed: 12, wob: 18 });
      hand(820, 1090, 0.95, -0.05, { warm: 0.3 + 0.7 * warm }); });
    film(lt, true); scrim(0.7);
    if (t > at('L4') - 0.3) return '';
    return rise(q('L3:راحتك', t), card(C.heat, SLOWI, 'بطيء وعريض = دافي'), center(1580));
  }

  // 4. the fast narrow jet (L4): the same stage; a thin bright jet; blue room air spirals into it and the jet turns cold
  function fast(lt, t) {
    const T0 = at('L4'), tq = at('L4:بقوة') - T0, ty = at('L4:يسحب') - T0, jet = clamp((lt - tq + 0.5) / 0.4), pull = clamp((lt - ty + 0.4) / 0.8);
    const c = camera([{ x: 600, y: 1040, z: 1.2 }, { t: tq + 0.2, x: 520, y: 1020, z: 0.95 }, { t: ty + 0.5, x: 470, y: 1000, z: 1.05 }, { t: ty + 2, x: 640, y: 1020, z: 1.15 }], lt);
    ctx.fillStyle = '#0C1020'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 400, 0, 1700, '#141A34', '#1A2240', '#0C1020'); ctx.fillRect(-400, 200, 1900, 1800);
      const r = rng(9); add(() => { for (let k = 0; k < 160; k++) { const x = r() * 1700 - 300, y = 500 + r() * 1100; ctx.fillStyle = `rgba(127,224,255,${0.12 + 0.12 * Math.sin(lt * 2 + k)})`; ctx.beginPath(); ctx.arc(x + Math.sin(lt * 0.7 + k) * 10, y, 4 + r() * 4, 0, TAU); ctx.fill(); } });
      ctx.save(); ctx.globalAlpha = 0.25; ctx.filter = 'blur(12px)'; ctx.drawImage(CITY, -300 - lt * 10, 640); ctx.restore();
      lips(-200, 996, 1, 0, clamp((lt - at('L4:تضم') + T0 + 0.2) / 0.4));
      stream(lt, { x0: -134, y0: 1000, x1: 1300, y1: 1000, w0: 14, w1: 150 + 120 * pull, speed: 1.6, n: 260, c0: [255, 200, 140], c1: [127, 224, 255], mixAt: 0.6 + 1.6 * pull, a: jet, size: 6, streak: 70, seed: 14, wob: 4 });
      entrain(lt, { x0: -100, y0: 1000, x1: 1300, y1: 1000, n: 110, a: pull, speed: 0.45, arrows: true, seed: 6 });
      add(() => glow(-130, 1000, 120, 'rgba(255,240,220,A)', 0.4 * jet)); });
    film(lt, false); scrim(0.7);
    if (t > at('L5') - 0.3) return '';
    return (lt < ty - 0.15 ? rise(q('L4:بقوة', t), card(C.light, FAST, 'سريع وضيق'), center(1580)) : '')
      + (pull > 0.3 ? label(560, 1330, 'هوى الغرفة البارد', C.cool, (lt - ty - 0.2) / 0.5, 'c') : '');
  }

  // 5. the tea surface (L5): a lid of hot vapour sits on the tea; the jet sweeps it away, more molecules leap out, the tea cools
  function surface(lt, t) {
    const T0 = at('L5'), tb = at('L5:البخار') - T0, te = at('L5:يتبخر') - T0, tc = at('L5:ويبرد') - T0, sweep = clamp((lt - tb + 0.2) / 0.9), cool = clamp((lt - tc + 0.3) / 1.0);
    const c = camera([{ x: 540, y: 1100, z: 1.25 }, { t: tb + 0.3, x: 520, y: 1000, z: 1.05 }, { t: te + 0.4, x: 600, y: 1060, z: 1.12 }, { t: tc + 0.8, x: 560, y: 1120, z: 1.0 }], lt);
    ctx.fillStyle = '#120A10'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { // the inside of the istikan from the side: glass walls, the tea, the air above
      ctx.fillStyle = lin(ctx, 0, 300, 0, 1200, '#1A1626', '#2A2030'); ctx.fillRect(-400, 200, 1900, 1100);
      const tcol = mix('#C2401E', '#8A2A3A', cool * 0.5); ctx.fillStyle = lin(ctx, 0, 1200, 0, 2000, tcol, '#5A140A'); ctx.fillRect(-400, 1200, 1900, 900);
      ctx.strokeStyle = 'rgba(255,200,140,.6)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = -400; x <= 1500; x += 20) { const y = 1200 + Math.sin(x * 0.02 + lt * 4) * 6 * (1 + sweep * 2); x === -400 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
      ctx.fillStyle = lin(ctx, -120, 0, 40, 0, 'rgba(220,240,255,.35)', 'rgba(220,240,255,0)'); ctx.fillRect(-120, 300, 160, 1800); ctx.fillStyle = lin(ctx, 1040, 0, 1200, 0, 'rgba(220,240,255,0)', 'rgba(220,240,255,.35)'); ctx.fillRect(1040, 300, 160, 1800); ctx.fillStyle = 'rgba(255,255,255,.6)'; rr(ctx, -70, 340, 14, 820, 7); ctx.fill(); rr(ctx, 1110, 420, 10, 700, 5); ctx.fill(); ctx.save(); ctx.translate(1000, 1250); ctx.rotate(0.22); ctx.fillStyle = '#C9CCD6'; rr(ctx, -13, -800, 26, 1500, 13); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; rr(ctx, -9, -800, 8, 1500, 4); ctx.fill(); ctx.restore();
      // the vapour lid
      add(() => { const r = rng(21); for (let k = 0; k < 26; k++) { const bx = -200 + r() * 1500, by = 1080 + r() * 110, s = 90 + r() * 40, push = sweep * (500 + r() * 700) * E.in(clamp(sweep * 1.3)); glow(bx + push, by - push * 0.18, s, 'rgba(255,230,210,A)', 0.12 * (1 - 0.8 * sweep)); } });
      // molecules leaving the surface: few before, many after the sweep
      add(() => { const r = rng(5); const n = Math.round(14 + 50 * clamp((lt - te + 0.4) / 0.6)); for (let i = 0; i < 64; i++) { const u = (r() + lt * 0.7) % 1, x0 = -200 + r() * 1500, on = i < n; if (!on) continue; const y = 1200 - u * 520, x = x0 + sweep * u * u * 600; ctx.fillStyle = `rgba(255,215,180,${0.85 * (1 - u)})`; ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill(); ctx.strokeStyle = `rgba(255,215,180,${0.35 * (1 - u)})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.lineTo(x - sweep * u * 40, y + 46); ctx.stroke(); } });
      stream(lt, { x0: -400, y0: 980, x1: 1500, y1: 1080, w0: 40, w1: 120, speed: 1.5, n: 180, c0: [230, 245, 255], c1: [127, 224, 255], a: clamp((lt - tb + 0.6) / 0.4), size: 5, streak: 70, seed: 19 });
      add(() => glow(540, 1500, 700, 'rgba(127,224,255,A)', 0.25 * cool)); });
    film(lt, true); scrim(0.7);
    if (t > at('L6') - 0.3) return '';
    return (lt < te - 0.1 ? label(300, 800, 'بخار حار', C.heat, q('L5:البخار', t), 'c') : rise(q('L5:يتبخر', t), card(C.cool, ICON.drop, 'يتبخر أكثر'), center(1580)))
      + (lt > tc - 0.2 ? label(420, 1440, 'يبرد أسرع', C.cool, q('L5:ويبرد', t), 'c') : '');
  }

  // 6. the wet hand (L6): drops on the back of the hand; the jet dries them; cold spreads over the skin
  function wet(lt, t) {
    const T0 = at('L6'), tb = at('L6:يبردها') - T0, tv = at('L6:يتبخر') - T0, dry = clamp((lt - tb + 0.2) / 2.2), cold = clamp((lt - tb + 0.1) / 1.2);
    const tm = at('L6:مبلولة') - T0, th = at('L6:حرارتها') - T0; const c = camera([{ x: 520, y: 1000, z: 1.0 }, { t: tm + 0.3, x: 600, y: 1040, z: 1.3 }, { t: tb + 0.6, x: 700, y: 980, z: 1.3 }, { t: th + 0.4, x: 560, y: 1000, z: 1.15 }], lt);
    ctx.fillStyle = '#0E1222'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 300, 0, 1800, '#1A2036', '#22283E', '#10121E'); ctx.fillRect(-400, 200, 1900, 1800); add(() => glow(900, 700, 500, 'rgba(255,220,160,A)', 0.12));
      ctx.save(); ctx.globalAlpha = 0.3; ctx.filter = 'blur(10px)'; ctx.drawImage(CITY, -400 + lt * 8, 640); ctx.restore();
      hand(600, 1080, 1.05, 0.05, { wet: 1 - dry, cold });
      lips(-150, 856, 0.9, 0, 1);
      stream(lt, { x0: -95, y0: 860, x1: 620, y1: 960, w0: 20, w1: 110, speed: 1.6, n: 140, c0: [230, 245, 255], c1: [127, 224, 255], a: clamp((lt - tb + 0.5) / 0.4), size: 5, streak: 60, seed: 23 });
      add(() => { const r = rng(40); for (let k = 0; k < 30; k++) { const u = (r() + lt * 0.6) % 1, d = DROPS[k % DROPS.length], x = 600 + d.x * 1.05 + u * 160, y = 1080 + d.y * 1.05 - u * 260; ctx.fillStyle = `rgba(210,235,255,${0.5 * (1 - u) * dry * (1 - dry * 0.5)})`; ctx.beginPath(); ctx.arc(x, y, 6 + u * 10, 0, TAU); ctx.fill(); } }); });
    film(lt, false); scrim(0.7);
    if (t > at('L7') - 0.3) return '';
    return lt < tv - 0.15 ? rise(q('L6:مبلولة', t), card(C.water, ICON.drop, 'إيد مبلولة'), center(1600)) : rise(q('L6:يتبخر', t), card(C.cool, ICON.thermo, 'المي يتبخر وياخذ الحرارة'), center(1600));
  }

  // 7. back on the balcony (L7-L8): the tips; dry hands, cupped near the mouth, a slow warm breath; for tea a fast jet
  function tips(lt, t) {
    const T0 = at('L7'), tn = at('L7:نشف') - T0, tl = at('L8:ولمها') - T0, th = at('L8:بهدوء') - T0, t8 = at('L9') - T0, tf = at('L9:بسرعة') - T0;
    const warm = clamp((lt - th + 0.4) / 0.8), blow = clamp((lt - tf + 0.5) / 0.4);
    const c = camera([{ x: 420, y: 1060, z: 0.9 }, { t: tl + 0.2, x: 330, y: 1040, z: 1.15 }, { t: th + 0.6, x: 330, y: 1020, z: 1.2 }, { t: t8 + 0.5, x: 650, y: 1200, z: 1.2 }, { t: tf + 0.6, x: 640, y: 1180, z: 1.28 }], lt);
    ctx.fillStyle = '#080B26'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { balcony(lt, { blow });
      const pu = clamp((lt - t8 + 0.2) / 0.4), [mx, my] = MOUTH(-30, 1040, 0.8, pu), drop = E.in(clamp((lt - t8 + 0.3) / 0.6));
      stream(lt, { x0: mx, y0: my, x1: 330, y1: 900, w0: 40, w1: 190, speed: 0.3, n: 140, c0: [255, 190, 120], c1: [255, 150, 70], a: 0.85 * warm * (1 - drop), size: 9, seed: 2 });
      hand(360, 1000 + 1500 * drop, 0.8, 0.1, { warm: 0.2 + 0.8 * warm });
      stream(lt, { x0: mx, y0: my, x1: 700, y1: 1110, w0: 10, w1: 60, speed: 1.4, n: 120, c0: [230, 245, 255], c1: [127, 224, 255], a: blow, size: 5, streak: 40, seed: 4 });
      lips(-30, 1040, 0.8, warm * (1 - pu), pu); });
    film(lt, true); scrim(0.75);
    if (t > at('L10') - 0.2) return '';
    const pos = 'position:absolute;left:0;right:0;top:1580px;display:flex;justify-content:center';
    return lt < tl - 0.1 ? rise(q('L7:نشف', t), card(C.good, TOWEL, 'نشف إيدك أول'), pos) : lt < th - 0.1 ? rise(q('L8:ولمها', t), card(C.good, ICON.hands, 'لمها قدام فمك'), pos) : lt < t8 - 0.1 ? rise(q('L8:بهدوء', t), card(C.good, SLOWI, 'طلع النفس بهدوء'), pos) : rise(q('L9:ضم', t), card(C.cool, FAST, 'للجاي: انفخ بسرعة'), pos);
  }

  // 8. the end (L9): the camera rises over the balcony to the skyline; the end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10');
    const c = camera([{ x: 620, y: 1180, z: 1.1 }, { t: 1.6, x: 560, y: 980, z: 0.9 }, { t: Math.max(2.2, tk + 0.3), x: 540, y: 900, z: 0.85 }], lt);
    ctx.fillStyle = '#080B26'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => balcony(lt, {}));
    dim(clamp((t - at('L10:كريتيفيا') + 0.35) / 0.5) * 0.92); film(lt, true); scrim(0.6);
    return (t < at('L10:كريتيفيا') - 0.4 ? rise(q('L10:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا واحد بردان'), center(1600)) : '') + endCard((t - at('L10:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 260, y: 820 }, draw: inside },
    { from: 'L3', enter: { type: 'whipL' }, draw: slow },
    { from: 'L4', enter: { type: 'morph' }, draw: fast },
    { from: 'L5', enter: { type: 'iris', x: 600, y: 1000 }, draw: surface },
    { from: 'L6', enter: { type: 'whipR' }, draw: wet },
    { from: 'L7', enter: { type: 'pull', x: 400, y: 1000 }, draw: tips },
    { from: 'L10', enter: { type: 'reveal', x: 540, y: 700 }, draw: end }
  ];
  CINE.scenes.forEach(z => { const d = z.draw; z.draw = (lt, t) => d(Math.max(0, lt), t); });
})();
