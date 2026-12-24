// Reel: burning cooking oil: never pour water on it. 25 Dec 2026.
// Facts: water is denser than oil, sinks to the bottom of the pan, flashes to steam (Royal Institution, P. Wothers; Science ABC; Kidde);
// steam takes about 1700 times the volume of the water (Royal Institution; tec-science); it throws burning oil up, the fireball can
// reach the ceiling (Science ABC). What to do: turn the heat off, never move the pan, slide a METAL lid over it from the side,
// leave it covered until it is cool (Cambridge Fire Dept; Illinois Extension; FireRescue1; Lincoln County NC); if it is large or you
// cannot contain it, get out and call the fire service (ADT; Tasting Table/US Fire Administration).
// Worlds: a kitchen at night, a burning pan, a hand tips a jug → zoom: the pan cut open, water sinks through the oil, flashes to steam
// → morph: one drop against its steam, true scale (diameter x12 = volume x1700) → pull: the kitchen, the fireball to the ceiling
// → dip: the right way: the knob, the lid from the side, the clock → whipR: the hallway, the door closes on the glow →
// reveal: the calm kitchen, end card. Kreti: the cooker badge, the calendar on the wall. Drawn only.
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
  // a hand closed round a bar: the origin is the middle of the bar, the arm goes off to +x, four jointed fingers wrap over the bar
  // towards -x, the thumb lies along the top. Call it AFTER drawing the bar; sleeve = [light, dark].
  function gripHand(x, y, s, rot, o = {}) {
    const slv = o.sleeve || ['#5A6EA8', '#2A3866'], L = o.len || 900;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(o.flip ? -s : s, s);
    // forearm in a sleeve with folds, narrowing to the wrist, then the cuff
    ctx.fillStyle = lin(ctx, 0, -100, 0, 110, slv[0], slv[1]); ctx.beginPath(); ctx.moveTo(128, -48); ctx.quadraticCurveTo(320, -92, L, -124); ctx.lineTo(L, 136); ctx.quadraticCurveTo(330, 96, 128, 56); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(8,10,30,.28)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (const [a, b] of [[210, -58], [270, 34], [380, -70], [470, 40]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(a + 34, b + 18, a + 24, b + 48); ctx.stroke(); }
    box(ctx, 112, -56, 40, 120, 16, slv[0]);
    // wrist and the back of the hand
    ctx.fillStyle = lin(ctx, 0, -70, 0, 74, '#E2B08A', '#B57C59'); ctx.beginPath(); ctx.moveTo(118, -42); ctx.quadraticCurveTo(84, -66, 36, -70); ctx.quadraticCurveTo(0, -70, -6, -40); ctx.lineTo(-6, 52); ctx.quadraticCurveTo(4, 76, 40, 74); ctx.quadraticCurveTo(88, 70, 118, 50); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,70,44,.35)'; ctx.lineWidth = 4; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(14, -36 + j * 31); ctx.quadraticCurveTo(44, -32 + j * 29, 74, -20 + j * 21); ctx.stroke(); }
    // four fingers over the bar: two joints each, a nail on the tip
    for (let j = 0; j < 4; j++) { const w = [82, 92, 88, 70][j], yy = -66 + j * 34; ctx.fillStyle = 'rgba(70,34,20,.28)'; rr(ctx, 26 - w - 4, yy + 5, w + 8, 31, 15); ctx.fill(); box(ctx, 26 - w, yy, w, 31, 15, lin(ctx, 0, yy, 0, yy + 31, '#E8BA96', '#C98F69'));
      ctx.strokeStyle = 'rgba(120,70,44,.5)'; ctx.lineWidth = 3; for (const k of [0.36, 0.68]) { ctx.beginPath(); ctx.moveTo(26 - w * k, yy + 6); ctx.quadraticCurveTo(26 - w * k - 4, yy + 15, 26 - w * k, yy + 25); ctx.stroke(); } box(ctx, 26 - w + 4, yy + 8, 14, 15, 6, '#F6D8C4'); }
    // the thumb
    ctx.strokeStyle = 'rgba(70,34,20,.25)'; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(48, -56); ctx.quadraticCurveTo(24, -92, -18, -100); ctx.stroke(); ctx.strokeStyle = '#DDA982'; ctx.lineWidth = 31; ctx.beginPath(); ctx.moveTo(48, -58); ctx.quadraticCurveTo(24, -94, -18, -102); ctx.stroke(); ctx.fillStyle = '#F6D8C4'; ctx.beginPath(); ctx.ellipse(-22, -106, 11, 7, 0.1, 0, TAU); ctx.fill();
    ctx.restore(); }
  // fire: tongues of flame from a base line, three warm passes; every tongue breathes on its own clock
  function fire(x, y, w, h, lt, a = 1, seed = 1, n = 9) {
    if (a <= 0.02 || h <= 4) return;
    ctx.save(); ctx.globalAlpha *= clamp(a);
    for (const [k, col0, col1, sw, sh] of [[0, 'rgba(255,70,20,.0)', 'rgba(255,80,24,.88)', 1.15, 1], [1, 'rgba(255,150,40,.1)', 'rgba(255,150,40,.95)', 0.86, 0.76], [2, 'rgba(255,226,120,.2)', 'rgba(255,232,140,.98)', 0.56, 0.5]]) {
      const r = rng(seed * 10 + k); ctx.fillStyle = lin(ctx, 0, y - h * sh, 0, y, col0, col1, col1);
      for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, ph = r() * TAU, sp = 5 + r() * 5, cx = x + (u - 0.5) * w * sw, bw = w * sw / n * (1.3 + r() * 0.5), env = Math.pow(Math.sin(Math.PI * clamp(u, 0.06, 0.94)), 0.7), hh = h * sh * env * (0.66 + 0.24 * Math.sin(lt * sp + ph) + 0.12 * Math.sin(lt * sp * 2.3 + ph * 2)), lean = Math.sin(lt * 3.1 + ph + u * 4) * bw * 0.55;
        ctx.beginPath(); ctx.moveTo(cx - bw / 2, y); ctx.bezierCurveTo(cx - bw * 0.72, y - hh * 0.35, cx + lean - bw * 0.2, y - hh * 0.62, cx + lean, y - hh); ctx.bezierCurveTo(cx + lean + bw * 0.16, y - hh * 0.6, cx + bw * 0.74, y - hh * 0.34, cx + bw / 2, y); ctx.closePath(); ctx.fill(); } }
    ctx.restore();
    add(() => { glow(x, y - h * 0.35, Math.max(w, h) * 1.1, 'rgba(255,130,40,A)', 0.34 * a * (0.9 + 0.1 * Math.sin(lt * 17))); const r = rng(seed + 90); for (let k = 0; k < 16; k++) { const u = (lt * (0.5 + r() * 0.5) + r()) % 1, ex = x + (r() - 0.5) * w + Math.sin(u * 7 + k) * 24, ey = y - h * 0.3 - u * h * 1.2; ctx.fillStyle = `rgba(255,190,90,${0.9 * a * (1 - u)})`; ctx.beginPath(); ctx.arc(ex, ey, 2.5 + r() * 3, 0, TAU); ctx.fill(); } });
  }
  // a rolling fireball: hot puffs born at (x, y), rising and swelling, white-yellow to orange to smoke; u = 0..1 its life
  const PUFFS = [['#FFF2B8', '#FFC24A'], ['#FFB03A', '#FF6A1E'], ['#F0501A', '#A82A10'], ['#5A3A34', '#2A2024']].map((cs, i) => layer(256, 256, g => { g.filter = 'blur(7px)'; const r = rng(7 + i); for (let k = 0; k < 26; k++) { const a = r() * TAU, d = r() * 66, px = 128 + Math.cos(a) * d, py = 128 + Math.sin(a) * d, s = 24 + r() * 34, q = g.createRadialGradient(px - s * 0.2, py - s * 0.3, 2, px, py, s); q.addColorStop(0, cs[0]); q.addColorStop(0.55, cs[1]); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = 0.75; g.fillStyle = q; g.fillRect(px - s, py - s, 2 * s, 2 * s); } }));
  function fireball(x, y, R, u, lt, ceil = -1e9) {
    if (u <= 0) return; const r = rng(41), up = E.out(clamp(u));
    for (let k = 0; k < 46; k++) { const b = r() * 0.35, v = clamp((u - b) / (1 - b)); const an = r() * TAU, sp = r(); if (v <= 0) continue; const age = v * (0.75 + sp * 0.5), sz = R * (0.5 + 0.9 * E.out(v)) * (0.6 + 0.5 * r()), px = x + Math.cos(an) * R * 0.95 * E.out(v) * (0.4 + sp * 0.6) + Math.sin(lt * 2 + k) * 10; let py = y - R * 2.1 * E.out(v) * (0.35 + sp * 0.75) + Math.sin(an) * R * 0.35 * v; if (py - sz * 0.3 < ceil) py = ceil + sz * 0.3;
      const c = age * 2.4 + sp * 0.5, i = clamp(Math.floor(c), 0, 3); ctx.save(); ctx.globalAlpha = clamp((1.35 - age) * 1.5) * (i === 3 ? 0.55 : 0.95); ctx.translate(px, py); ctx.rotate(an + lt * 0.6 * (sp - 0.5)); ctx.drawImage(PUFFS[i], -sz / 2, -sz / 2, sz, sz); ctx.restore(); }
    add(() => { glow(x, y - R * 0.9 * up, R * 2.4, 'rgba(255,140,50,A)', 0.55 * clamp(1.3 - u)); glow(x, y - R * 0.6 * up, R * 1.1, 'rgba(255,230,150,A)', 0.5 * clamp(1 - u)); }); }
  const SHUT = 'M4 20 H20 M7 20 V4 H17 V20 M14 12 H14.5', OFF = 'M12 3 V11 M7 6 a8 8 0 1 0 10 0', LID = 'M3 14 H21 M5 14 C5 8 19 8 19 14 M12 9 V6 M10 6 H14';
  const PX = 540, PY = 1150; // the pan's mouth centre
  // ================================================================ the kitchen at night (world -460..1540 x 0..2200): ceiling, tiles, window, cooker
  const KIT = layer(2000, 2200, g => { g.translate(460, 0); const r = rng(12);
    g.fillStyle = lin(g, 0, 330, 0, 1300, '#6B5468', '#8A6A72', '#A07C74'); g.fillRect(-460, 330, 2000, 1000); // upper wall
    g.fillStyle = lin(g, 0, 0, 0, 330, '#2C2236', '#4A3848'); g.fillRect(-460, 0, 2000, 330); g.fillStyle = '#7E6474'; g.fillRect(-460, 322, 2000, 22); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-460, 344, 2000, 10);
    // tiles from y 760 down, each a little different
    for (let y = 760; y < 1300; y += 90) for (let x = -460; x < 1540; x += 90) { const v = r(); g.fillStyle = `hsl(${186 + v * 10},${22 + v * 10}%,${40 + v * 7}%)`; rr(g, x + 2, y + 2, 86, 86, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,.09)'; g.fillRect(x + 8, y + 8, 60, 5); if ((x / 90 + y / 90 | 0) % 7 === 0) { g.fillStyle = 'rgba(255,214,150,.35)'; g.beginPath(); g.moveTo(x + 45, y + 18); g.lineTo(x + 72, y + 45); g.lineTo(x + 45, y + 72); g.lineTo(x + 18, y + 45); g.fill(); } }
    g.fillStyle = '#4A3A48'; g.fillRect(-460, 750, 2000, 12);
    // window (left): night city, curtain
    box(g, -330, 470, 380, 420, 10, '#EBDCC8'); g.fillStyle = lin(g, 0, 490, 0, 870, '#0B1030', '#2A2A5C', '#5A3E66'); g.fillRect(-310, 490, 340, 380); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.5})`; g.fillRect(-306 + r() * 330, 494 + r() * 200, 3, 3); } g.fillStyle = '#120E24'; for (let x = -310; x < 20;) { const w = 44 + r() * 50, h = 80 + r() * 130; g.fillRect(x, 870 - h, Math.min(w, 30 - x), h); g.fillStyle = 'rgba(255,205,125,.8)'; for (let yy = 884 - h; yy < 860; yy += 26) if (r() > 0.45) g.fillRect(x + 8 + r() * 18, yy, 9, 12); g.fillStyle = '#120E24'; x += w + 3; } g.fillStyle = '#EBDCC8'; g.fillRect(-146, 490, 12, 380); g.fillRect(-310, 672, 340, 12); box(g, -350, 884, 420, 24, 6, '#F6EAD8');
    g.fillStyle = lin(g, -400, 0, -270, 0, '#B8504E', '#DB7A6A', '#A84446'); g.beginPath(); g.moveTo(-400, 440); g.lineTo(-250, 440); g.quadraticCurveTo(-270, 700, -330, 900); g.lineTo(-400, 900); g.fill(); box(g, -420, 426, 560, 18, 9, '#5A3E3A');
    // shelf (right) with jars, and a rail with a ladle and a spatula
    box(g, 830, 640, 560, 22, 6, '#6A4632'); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(830, 662, 560, 14); [['#D8783C', 92], ['#E8C24A', 112], ['#8A5A3C', 84], ['#5E9A5A', 104], ['#C84E44', 90]].forEach(([c, h], i) => { const x = 856 + i * 104; box(g, x, 640 - h, 76, h, 12, 'rgba(230,240,250,.28)'); box(g, x + 5, 652 - h + 18, 66, h - 34, 8, c); box(g, x - 2, 630 - h, 80, 20, 7, '#4A3630'); });
    box(g, 870, 830, 330, 10, 5, '#C8CCD6'); for (const [x, t] of [[930, 0], [1040, 1], [1140, 0]]) { g.strokeStyle = '#D8DCE4'; g.lineWidth = 9; g.beginPath(); g.moveTo(x, 836); g.lineTo(x, 980); g.stroke(); if (t) box(g, x - 28, 976, 56, 80, 10, '#B8BECA'); else { g.fillStyle = '#B8BECA'; g.beginPath(); g.arc(x, 994, 36, 0, Math.PI); g.fill(); } }
    // the counter both sides and the floor
    g.fillStyle = lin(g, 0, 1330, 0, 1960, '#7A4E3C', '#4E3028'); g.fillRect(-460, 1310, 2000, 640); box(g, -480, 1284, 660, 40, 8, lin(g, 0, 1284, 0, 1324, '#E8DCCB', '#A8988A')); box(g, 900, 1284, 700, 40, 8, lin(g, 0, 1284, 0, 1324, '#E8DCCB', '#A8988A')); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-460, 1324, 2000, 14);
    for (const x of [-440, -140, 920, 1230]) { box(g, x, 1370, 270, 520, 12, lin(g, 0, 1370, 0, 1890, '#94604A', '#6A4032')); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 4; rr(g, x + 24, 1400, 222, 460, 8); g.stroke(); box(g, x + 116, 1420, 40, 12, 6, '#E0C090'); }
    g.fillStyle = lin(g, 0, 1940, 0, 2200, '#5A4650', '#30242E'); g.fillRect(-460, 1940, 2000, 260); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 4; for (let x = -460; x < 1540; x += 150) { g.beginPath(); g.moveTo(x, 1940); g.lineTo(540 + (x - 540) * 1.5, 2200); g.stroke(); }
    // onions and a board on the left counter
    box(g, -300, 1262, 330, 24, 8, '#C89A62'); for (const [x, c] of [[-240, '#C8783E'], [-160, '#B8602E'], [-80, '#D8A05A']]) { const q = g.createRadialGradient(x - 12, 1216, 4, x, 1228, 46); q.addColorStop(0, '#FFE0B0'); q.addColorStop(0.5, c); q.addColorStop(1, '#5A2A1A'); g.fillStyle = q; g.beginPath(); g.ellipse(x, 1228, 40, 35, 0, 0, TAU); g.fill(); g.strokeStyle = '#7A9A4A'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 1194); g.lineTo(x + 8, 1170); g.stroke(); }
    // the cooker
    g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(176, 1240, 728, 720); box(g, 190, 1236, 700, 716, 18, lin(g, 190, 0, 890, 0, '#C8CCD6', '#F4F6FA', '#B4B8C4')); box(g, 180, 1214, 720, 36, 10, lin(g, 0, 1214, 0, 1250, '#4A4E5A', '#23252E'));
    box(g, 216, 1266, 648, 104, 14, '#2A2C36'); box(g, 250, 1420, 580, 400, 24, '#1A1C24'); box(g, 290, 1500, 500, 270, 18, '#0C0D14'); g.fillStyle = 'rgba(255,190,110,.12)'; rr(g, 310, 1520, 460, 230, 14); g.fill(); box(g, 300, 1446, 480, 22, 11, '#C8CCD6'); box(g, 250, 1850, 580, 70, 12, '#A8ACB8'); box(g, 500, 1284, 80, 68, 14, '#F4F0FA'); });
  function knob(x, y, a, col = '#E8EAF0') { ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.arc(4, 6, 34, 0, TAU); ctx.fill(); ctx.fillStyle = lin(ctx, 0, -34, 0, 34, '#F4F6FA', '#9A9EAC'); ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.fill(); ctx.rotate(a); box(ctx, -7, -32, 14, 42, 6, '#2A2C36'); box(ctx, -4, -29, 8, 14, 4, col); ctx.restore(); }
  function burner(on, lt) { // the grate under the pan and its gas flame
    ctx.fillStyle = '#15161C'; ctx.beginPath(); ctx.ellipse(PX, 1218, 130, 16, 0, 0, TAU); ctx.fill(); if (on > 0) add(() => { const r = rng(4); for (let k = 0; k < 15; k++) { const x = PX - 112 + k * 16, h = (22 + 10 * Math.sin(lt * 14 + r() * 6)) * on; ctx.fillStyle = 'rgba(70,140,255,.85)'; ctx.beginPath(); ctx.moveTo(x - 7, 1216); ctx.quadraticCurveTo(x - 6, 1216 - h * 0.6, x, 1216 - h); ctx.quadraticCurveTo(x + 6, 1216 - h * 0.6, x + 7, 1216); ctx.fill(); } glow(PX, 1210, 170, 'rgba(80,150,255,A)', 0.35 * on); });
    ctx.fillStyle = '#0C0D12'; for (const dx of [-150, -60, 60, 150]) ctx.fillRect(PX + dx - 6, 1194, 12, 26); ctx.fillRect(PX - 170, 1190, 340, 9); }
  function panBack() { ctx.fillStyle = '#101116'; ctx.beginPath(); ctx.ellipse(PX, PY, 206, 38, 0, 0, TAU); ctx.fill(); ctx.fillStyle = lin(ctx, 0, PY - 26, 0, PY + 30, '#8A5A1A', '#F0B440'); ctx.beginPath(); ctx.ellipse(PX, PY + 6, 188, 28, 0, 0, TAU); ctx.fill(); }
  function panFront() { // rim, side wall, the long handle to the left
    ctx.fillStyle = lin(ctx, 90, 0, 340, 0, '#1C1D24', '#3A3C48'); ctx.beginPath(); ctx.moveTo(346, PY + 10); ctx.lineTo(120, PY - 12); ctx.quadraticCurveTo(78, PY - 12, 78, PY + 10); ctx.quadraticCurveTo(80, PY + 28, 120, PY + 30); ctx.lineTo(352, PY + 44); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(120, PY - 2, 210, 5);
    ctx.fillStyle = lin(ctx, PX - 206, 0, PX + 206, 0, '#0E0F14', '#4A4C58', '#24252E', '#0C0D12'); ctx.beginPath(); ctx.moveTo(PX - 206, PY); ctx.quadraticCurveTo(PX - 196, PY + 56, PX - 158, PY + 66); ctx.lineTo(PX + 158, PY + 66); ctx.quadraticCurveTo(PX + 196, PY + 56, PX + 206, PY); ctx.ellipse(PX, PY, 206, 38, 0, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8A8E9C'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(PX, PY, 206, 38, 0, 0.05, Math.PI - 0.05); ctx.stroke(); }
  function kitchen(lt, o = {}) { const on = o.gas === undefined ? 1 : o.gas, F = o.fire === undefined ? 1 : o.fire;
    ctx.drawImage(KIT, -460, 0); kreti(ctx, 540, 1318, 56);
    // the hanging lamp
    ctx.fillStyle = '#1E1826'; ctx.fillRect(716, 340, 8, 100); poly(ctx, lin(ctx, 640, 0, 800, 0, '#C84E44', '#F08A6A', '#A83A3A'), [690, 436], [750, 436], [806, 500], [634, 500]); add(() => { glow(720, 506, 110, 'rgba(255,226,170,A)', 0.8); glow(720, 700, 620, 'rgba(255,205,140,A)', 0.2); });
    for (const [i, x] of [270, 370, 690, 790].entries()) { knob(x, 1318, i === 1 ? lerp(0, -1.7, on) : 0, i === 1 && on > 0.3 ? '#FF7A3A' : '#8A8E9C'); }
    // fire light on the wall and the counter
    add(() => glow(PX, 1000, 900, 'rgba(255,120,40,A)', 0.2 * F * (0.9 + 0.1 * Math.sin(lt * 13))));
    burner(on, lt); panBack(); if (F > 0) fire(PX, PY + 14, 350, (o.h || 330) * F, lt, clamp(F * 2), 3, 9); }
  // a glass jug with a handle on its right, held by a hand; water = its level 0..1; returns the lip point
  function jug(x, y, a, s, water, hand = true) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    const P = new Path2D(); P.moveTo(-96, -150); P.quadraticCurveTo(-126, -158, -140, -172); P.quadraticCurveTo(-100, -176, -78, -166); P.lineTo(92, -166); P.quadraticCurveTo(104, 0, 80, 150); P.quadraticCurveTo(0, 172, -80, 150); P.quadraticCurveTo(-108, 0, -96, -150); P.closePath();
    ctx.strokeStyle = 'rgba(200,226,246,.9)'; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(92, -112); ctx.bezierCurveTo(190, -120, 190, 96, 88, 84); ctx.stroke();
    ctx.save(); ctx.clip(P); ctx.fillStyle = 'rgba(214,234,250,.26)'; ctx.fillRect(-160, -190, 320, 380); ctx.rotate(-a); const lv = lerp(150, -60, water); ctx.fillStyle = lin(ctx, 0, lv, 0, lv + 200, 'rgba(120,196,255,.92)', 'rgba(50,130,235,.92)'); ctx.fillRect(-300, lv, 600, 500); ctx.fillStyle = 'rgba(220,242,255,.9)'; ctx.fillRect(-300, lv, 600, 7); ctx.restore();
    ctx.strokeStyle = 'rgba(232,246,255,.95)'; ctx.lineWidth = 7; ctx.stroke(P); ctx.fillStyle = 'rgba(255,255,255,.5)'; rr(ctx, -72, -120, 16, 190, 8); ctx.fill();
    if (hand) gripHand(162, -14, 0.92, -a - 0.32, { len: 1100 }); ctx.restore();
    const tx = -138 * s, ty = -170 * s; return [x + Math.cos(a) * tx - Math.sin(a) * ty, y + Math.sin(a) * tx + Math.cos(a) * ty]; }
  function stream(x0, y0, x1, y1, u, lt) { // water falling from the lip; u = how far it has got
    if (u <= 0) return; const P = v => { const w = 1 - v; return [w * w * x0 + 2 * w * v * (x0 - 40) + v * v * x1, w * w * y0 + 2 * w * v * lerp(y0, y1, 0.25) + v * v * y1]; };
    ctx.lineCap = 'round'; for (const [c, w] of [['rgba(70,150,245,.95)', 34], ['rgba(170,220,255,.95)', 16], ['#F2FAFF', 5]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); for (let k = 0; k <= 18; k++) { const v = k / 18 * clamp(u), [px, py] = P(v); k ? ctx.lineTo(px + Math.sin(v * 9 - lt * 16) * 5 * v, py) : ctx.moveTo(px, py); } ctx.stroke(); } }

  // ================================================================ scenes
  // 1. hook (L0): the pan burns; the hand tips the jug on "تصب"; on "كرة" the fire explodes upwards
  function hook(lt, t) {
    const T0 = at('L0'), tp = at('L0:تصب') - T0, tb = at('L0:كرة') - T0, tilt = E.inout(clamp((lt - tp + 0.55) / 0.8)), u = clamp((lt - tb + 0.1) / 1.5);
    const c = camera([{ x: 520, y: 1080, z: 1.5 }, { t: Math.max(0.9, tp - 0.4), x: 610, y: 1010, z: 1.12 }, { t: tb - 0.1, x: 600, y: 1030, z: 1.26 }, { t: tb + 0.5, x: 560, y: 940, z: 0.92, ease: E.out }], lt);
    const sh = clamp(1 - Math.abs(u - 0.12) * 4) * 14; ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(Math.sin(lt * 61) * sh, Math.cos(lt * 53) * sh); withCam(c, () => { kitchen(lt, { h: 330 + 60 * Math.sin(lt * 2) });
      const jx = lerp(1240, 868, E.out(clamp(lt / Math.max(0.6, tp - 0.3)))) + 760 * E.inout(clamp((lt - tb - 0.05) / 0.5)), jy = 760, a = -1.02 * tilt, lip = jug(jx, jy, a, 0.92, lerp(0.92, 0.5, clamp((lt - tp) / 1)));
      if (lt < tb + 0.1) stream(lip[0], lip[1], PX + 40, PY + 4, clamp((lt - tp - 0.1) / 0.35), lt);
      panFront(); if (u > 0) fireball(PX, PY - 20, 330, u, lt, 344); }); ctx.restore();
    film(lt, true); scrim(0.82);
    return t > at('L1') - 0.45 ? '' : rise(q('L0:مي', t), card(C.bad, XMARK, 'لا تصب مي على الدهن'), center(1600));
  }

  // 2. inside the pan (L1-L3), cut open: the water sinks through the hot oil, touches the bottom, flashes to steam
  const STEAM = layer(256, 256, g => { g.filter = 'blur(6px)'; const r = rng(23); for (let k = 0; k < 26; k++) { const a = r() * TAU, d = r() * 70, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, s = 22 + r() * 34, q = g.createRadialGradient(x - s * 0.25, y - s * 0.35, 2, x, y, s); q.addColorStop(0, '#FFFFFF'); q.addColorStop(0.55, 'rgba(206,228,242,.9)'); q.addColorStop(1, 'rgba(170,200,224,0)'); g.globalAlpha = 0.7; g.fillStyle = q; g.fillRect(x - s, y - s, 2 * s, 2 * s); } });
  const OILB = (() => { const r = rng(33); return Array.from({ length: 60 }, () => [-160 + r() * 1400, r(), 3 + r() * 9, r() * TAU]); })();
  const BLOBS = [[430, 0, 66], [560, 0.14, 80], [690, 0.3, 56], [330, 0.42, 48], [790, 0.5, 44]];
  function inside(lt, t) {
    const T0 = at('L1'), tw = at('L2') - T0, t1 = at('L1:المي') - T0, th = at('L2:أثقل') - T0, tn = at('L2:ينزل') - T0, tc = at('L3:الحرارة') - T0, tv = at('L3:بخار') - T0;
    const c = camera([{ x: 540, y: 820, z: 0.94 }, { t: Math.max(0.8, tw - 0.1), x: 560, y: 940, z: 1.06 }, { t: tn + 0.5, x: 540, y: 1190, z: 1.02 }, { t: tc + 0.4, x: 520, y: 1290, z: 1.16 }, { t: tv + 0.4, x: 540, y: 1240, z: 1.0, ease: E.out }], lt);
    const SY = 1000, BY = 1540, blow = E.out(clamp((lt - tv) / 0.6)), SYF = x => SY + Math.sin(x * 0.02 + lt * 3) * 7 - 250 * blow * Math.exp(-Math.pow((x - 540) / 400, 2)) * (1 + 0.12 * Math.sin(lt * 9 + x * 0.02)), hot = clamp((lt - tc + 0.4) / 0.6);
    ctx.fillStyle = '#120C10'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 200, 0, 1000, '#1A1016', '#5A2414', '#A8481A'); ctx.fillRect(-700, -200, 2500, 1300);
      fire(540, SY + 8, 1420, 400, lt, 1, 8, 15);
      // the oil: golden, clear, brighter near the bottom where it is hottest
      ctx.fillStyle = lin(ctx, 0, SY, 0, BY, '#F8CC5A', '#E09A28', mix('#C0701A', '#F0561A', hot)); ctx.beginPath(); ctx.moveTo(-170, BY); for (let x = -170; x <= 1250; x += 20) ctx.lineTo(x, SYF(x)); ctx.lineTo(1250, BY); ctx.fill();
      ctx.strokeStyle = 'rgba(255,244,190,.9)'; ctx.lineWidth = 7; ctx.beginPath(); for (let x = -170; x <= 1250; x += 20) { const y = SYF(x); x > -170 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      add(() => { for (let k = 0; k < 7; k++) { const x = -100 + k * 200; ctx.strokeStyle = 'rgba(255,220,120,.16)'; ctx.lineWidth = 26; ctx.beginPath(); for (let y = SY + 40; y <= BY - 20; y += 20) { const xx = x + Math.sin(y * 0.016 + lt * 1.4 + k) * 30; y > SY + 40 ? ctx.lineTo(xx, y) : ctx.moveTo(xx, y); } ctx.stroke(); } glow(540, BY + 30, 900, 'rgba(255,90,20,A)', 0.2 + 0.35 * hot); });
      for (const [x, u0, s, ph] of OILB) { const u = (u0 + lt * 0.16) % 1; ctx.fillStyle = `rgba(255,240,180,${0.5 * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.arc(x + Math.sin(lt + ph) * 14, lerp(BY - 10, SY + 20, u), s, 0, TAU); ctx.fill(); }
      // the water: heavy blue blobs that sink on "ينزل", then burst into steam on "بخار"
      for (const [i, [x, d, s]] of BLOBS.entries()) { const v = Math.min(0.3, 0.3 * clamp((lt - t1 - d * 0.8) / Math.max(0.5, tw - t1))) + 0.7 * clamp((lt - tw - 0.1 - d) / Math.max(0.9, tn - tw + 0.45)), y = lerp(SY - 330, BY - s * 0.72, v < 0.3 ? v : 0.3 + 0.7 * E.inout((v - 0.3) / 0.7)), wob = Math.sin(lt * 5 + i) * 0.1, land = clamp((v - 0.9) * 10), b = clamp((lt - tv - i * 0.07) / 0.5); if (v <= 0) continue;
        if (b < 1) { ctx.save(); ctx.globalAlpha = 1 - b; ctx.translate(x, y); ctx.scale(1 + wob + 0.35 * land, 1 - wob - 0.25 * land); const g = ctx.createRadialGradient(-s * 0.3, -s * 0.4, 4, 0, 0, s); g.addColorStop(0, '#DDF2FF'); g.addColorStop(0.45, '#58AEFF'); g.addColorStop(1, '#1E5CC8'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(230,246,255,.85)'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
        if (b > 0) { const r = rng(300 + i); for (let k = 0; k < 9; k++) { const an = -Math.PI * r(), R = s * (0.5 + 1.5 * E.out(b)) * (0.5 + r()), rise0 = Math.max(0, lt - tv - i * 0.07) * (420 + r() * 380), bx = x + Math.cos(an) * R * 0.9, by = y + Math.sin(an) * R * 0.7 - rise0; ctx.fillStyle = 'rgba(244,250,255,.4)'; ctx.beginPath(); ctx.arc(bx, by, R * 0.75, 0, TAU); ctx.fill(); ctx.drawImage(STEAM, bx - R * 1.4, by - R * 1.4, R * 2.8, R * 2.8); } } }
      // the steel: the bottom glows when the line says how hot it is; the gas flame under it
      ctx.fillStyle = lin(ctx, 0, BY, 0, BY + 70, mix('#5A5E6A', '#FF7A2A', hot * 0.8), '#23252E'); ctx.beginPath(); ctx.moveTo(-250, 900); ctx.lineTo(-170, 900); ctx.lineTo(-170, BY); ctx.lineTo(1250, BY); ctx.lineTo(1250, 900); ctx.lineTo(1330, 900); ctx.lineTo(1330, BY + 40); ctx.quadraticCurveTo(1320, BY + 76, 1280, BY + 76); ctx.lineTo(-200, BY + 76); ctx.quadraticCurveTo(-246, BY + 76, -250, BY + 40); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0E0A12'; ctx.fillRect(-900, BY + 76, 3000, 900); { const r = rng(6); glow(540, BY + 150, 900, 'rgba(60,120,255,A)', 0.35); for (let k = 0; k < 24; k++) { const x = -160 + k * 62, h = 90 + 34 * Math.sin(lt * 12 + r() * 6); ctx.fillStyle = lin(ctx, 0, BY + 80, 0, BY + 190, '#8FD0FF', '#3E8BFF', '#1B4FC8'); ctx.beginPath(); ctx.moveTo(x - 22, BY + 190); ctx.quadraticCurveTo(x - 18, BY + 190 - h * 0.6, x, BY + 190 - h); ctx.quadraticCurveTo(x + 18, BY + 190 - h * 0.6, x + 22, BY + 190); ctx.fill(); } } });
    film(lt, true); scrim(0.88);
    if (t > at('L4') - 0.4) return ''; const p = proj(c), o = p(200, 1130), w = p(560, 1290);
    return (lt > tw - 0.2 && lt < tc - 0.4 ? label(clamp(o[0], 170, 400), clamp(o[1], 620, 1500), 'دهن', C.gold, q('L2', t), 'c') : '') + (lt > th - 0.1 && lt < tn + 0.1 ? '' : '') + (lt > tn && lt < tc - 0.3 ? rise(q('L2:ينزل', t), card(C.water, ICON.drop, 'المي ينزل لتحت'), center(1600)) : '') + (lt > tc - 0.1 && lt < tv - 0.25 ? rise(q('L3:الحرارة', t), card(C.heat, ICON.thermo, 'أسخن بكثير من درجة الغليان'), center(1600)) : '') + (lt > tv - 0.1 ? rise(q('L3:بخار', t), card(C.light, ICON.swap, 'مي ← بخار بلحظة'), center(1600)) : '');
  }

  // 3. one drop against its own steam (L4), true scale: 12 times wider = about 1700 times the volume
  function scale(lt, t) {
    const T0 = at('L4'), tk = at('L4:أكبر') - T0, tn = at('L4:1700') - T0, g = E.inout(clamp((lt - 0.25) / Math.max(0.9, tn - 0.05))), v = Math.round(lerp(1, 1700, Math.pow(g, 3)));
    const c = camera([{ x: 540, y: 1250, z: 2.0 }, { t: Math.max(0.9, tk), x: 540, y: 1160, z: 1.12 }, { t: tn + 0.3, x: 540, y: 1100, z: 0.96 }], lt);
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, '#160D14', '#3A1A14', '#7A3214'); ctx.fillRect(0, 0, W, H);
    withCam(c, () => { const r = rng(9); ctx.save(); ctx.translate(540, 1560); ctx.scale(1.5, 1.5); ctx.translate(-540, -1284); ctx.drawImage(KIT, -460, 0); ctx.restore(); ctx.fillStyle = 'rgba(28,12,16,.66)'; ctx.fillRect(-900, -900, 3000, 3200); add(() => { for (let k = 0; k < 26; k++) { const u = (r() + lt * 0.12) % 1; glow(-200 + r() * 1500, lerp(2100, 300, u), 30 + r() * 80, 'rgba(255,150,50,A)', 0.16 * Math.sin(u * Math.PI)); } });
      ctx.fillStyle = lin(ctx, 0, 1560, 0, 1700, '#6A6E7C', '#23252E'); ctx.fillRect(-600, 1560, 2300, 700); ctx.fillStyle = 'rgba(255,120,40,.5)'; ctx.fillRect(-600, 1560, 2300, 8);
      const R = 27 * lerp(1, 12, g), cy = 1560 - R; // the steam
      add(() => glow(540, cy, R * 1.7, 'rgba(189,239,255,A)', 0.35)); const gr = ctx.createRadialGradient(540 - R * 0.35, cy - R * 0.4, R * 0.05, 540, cy, R); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.5, 'rgba(214,238,250,.55)'); gr.addColorStop(0.86, 'rgba(170,214,240,.42)'); gr.addColorStop(1, 'rgba(240,252,255,.95)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(540, cy, R, 0, TAU); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(540, cy, R, 0, TAU); ctx.clip(); const z = rng(14); for (let k = 0; k < 20; k++) { const a = z() * TAU + lt * (0.4 + z() * 0.5) * (k % 2 ? 1 : -1), d = Math.sqrt(z()) * R * 0.85, sz = R * (0.9 + z() * 0.7); ctx.globalAlpha = 0.85; ctx.drawImage(STEAM, 540 + Math.cos(a) * d - sz / 2, cy + Math.sin(a) * d - sz / 2, sz, sz); } ctx.restore();
      // the drop itself, always the same size, beside it
      const dx = 540 - R - 62; ctx.fillStyle = '#58AEFF'; ctx.beginPath(); ctx.arc(dx, 1533, 27, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(dx - 9, 1523, 7, 0, TAU); ctx.fill(); });
    film(lt, true); scrim(0.8);
    if (t > at('L5') - 0.35) return ''; const p = proj(c), R = 27 * lerp(1, 12, g), d = p(540 - R - 62, 1600);
    return label(clamp(d[0], 130, 460), clamp(d[1] + 40, 1300, 1660), 'قطرة مي', C.water, q('L4', t), 'c') + (lt > tk - 0.2 ? label(640, clamp(d[1] + 40, 1300, 1660), 'بخارها', C.light, q('L4:أكبر', t), 'c') : '') + rise((lt - 0.3) / 0.4, bigNum('×' + v, g > 0.98 ? C.bad : '#FFFFFF', 210), 'position:absolute;left:0;right:0;top:560px');
  }

  // 4. the kitchen in slow motion (L5): the steam throws the burning oil up; the fire rolls under the ceiling
  function burst(lt, t) {
    const T0 = at('L5'), tm = at('L5:المشتعل') - T0, tc = at('L5:للسقف') - T0, u = 0.62 * clamp((lt - 0.05) / Math.max(1.2, tc)) + 0.2 * clamp((lt - tc) / 2);
    const c = camera([{ x: 540, y: 1080, z: 1.6 }, { t: Math.max(0.7, tm), x: 560, y: 960, z: 1.05 }, { t: tc + 0.1, x: 540, y: 800, z: 0.92 }, { t: tc + 0.9, x: 540, y: 740, z: 1.06 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { kitchen(lt * 0.6, { h: 300 }); add(() => { ctx.fillStyle = `rgba(255,110,30,${0.2 * clamp(u * 3)})`; ctx.fillRect(-460, 330, 2000, 1000); }); fireball(PX, PY - 10, 420, u, lt * 0.5, 352); panFront();
      // burning droplets thrown out on arcs, falling back
      const r = rng(55); for (let k = 0; k < 44; k++) { const vx = (r() - 0.5) * 1150, vy = -(700 + r() * 900), b = r() * 0.5, s = Math.max(0, lt * 0.75 - b); if (s <= 0) continue; const x = PX + vx * s, y = PY + vy * s + 820 * s * s; if (y > 1290 || y < 356) continue; const px = x - vx * 0.03, py = y - (vy + 1640 * s) * 0.03; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,110,30,.85)'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill(); } 
      if (lt > tc - 0.2) add(() => glow(540, 380, 900 * clamp((lt - tc + 0.2) * 2), 'rgba(255,130,40,A)', 0.5)); });
    film(lt, true); scrim(0.9);
    return t > at('L6') - 0.3 ? '' : rise(q('L5:للسقف', t), card(C.bad, ICON.warn, 'النار ممكن توصل للسقف'), center(1600));
  }

  // 5. the right way (L6-L8): the gas off; the metal lid slides over from the side; the fire dies; leave it until it is cool
  function right(lt, t) {
    const T0 = at('L6'), to = at('L6:طفي') - T0, tm = at('L6:تحرك') - T0, tg = at('L7:غطيها') - T0, ts = at('L7:الجنب') - T0, td = at('L7:تنطفي') - T0, tl = at('L8') - T0, tb = at('L8:تبرد') - T0;
    const gas = 1 - E.inout(clamp((lt - to) / 0.5)), sl = E.inout(clamp((lt - tg - 0.1) / Math.max(0.9, ts - tg + 0.3))), F = lerp(1, 0.75, 1 - gas) * (1 - clamp((lt - ts + 0.25) / Math.max(0.5, td - ts + 0.2))), cool = clamp((lt - tl) / Math.max(1, tb - tl + 0.3));
    const c = camera([{ x: 460, y: 1130, z: 1.25 }, { t: to + 0.1, x: 400, y: 1240, z: 1.75 }, { t: tm, x: 430, y: 1090, z: 1.18 }, { t: tg + 0.5, x: 460, y: 1080, z: 1.02 }, { t: ts + 0.5, x: 520, y: 1110, z: 1.35 }, { t: tl + 0.2, x: 560, y: 1080, z: 1.22 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    const lx = lerp(-420, PX, sl);
    withCam(c, () => { kitchen(lt, { gas, fire: Math.max(0, F * (1 - clamp((sl - 0.6) / 0.35))), h: 250 }); panFront();
      if (sl > 0) { // the lid: a steel dome with a rim, held by its side handle; the arm comes from the lower left
        ctx.save(); ctx.translate(lx, PY - 6 - 40 * Math.sin(sl * Math.PI) * 0.3); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 14, 214, 38, 0, 0, TAU); ctx.fill(); const hold = 1 - E.inout(clamp((lt - td - 0.1) / 0.6));
        ctx.fillStyle = lin(ctx, -212, 0, 212, 0, '#8A90A0', '#F4F6FA', '#A8AEBC', '#6A7080'); ctx.beginPath(); ctx.moveTo(-216, 0); ctx.bezierCurveTo(-190, -104, 190, -104, 216, 0); ctx.ellipse(0, 0, 216, 38, 0, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 214, 37, 0, 0.1, Math.PI - 0.1); ctx.stroke(); ctx.fillStyle = '#23252E'; rr(ctx, -30, -100, 60, 30, 12); ctx.fill(); rr(ctx, -46, -116, 92, 22, 11); ctx.fill();
        if (hold > 0) { ctx.save(); ctx.translate(-(1 - hold) * 1200, -(1 - hold) * 120); gripHand(-6, -112, 0.72, 0.2, { flip: true, len: 1500 }); ctx.restore(); } ctx.restore(); }
      if (sl > 0.985 && F > 0.02) { for (const s of [-1, 1]) fire(PX + s * 205, PY + 8, 60, 90 * F, lt, 1, 20 + s, 3); }
      if (F < 0.1 && sl > 0.9) { const r = rng(2); for (let k = 0; k < 8; k++) { const u = (r() + lt * 0.3) % 1; glow(PX + (k % 2 ? 1 : -1) * 200 + Math.sin(u * 6 + k) * 20, PY - 10 - u * 260, 30 + 50 * u, 'rgba(210,214,226,A)', 0.2 * Math.sin(u * Math.PI) * (1 - 0.6 * cool)); } }
      // "do not move it": the handle marked
      const mv = clamp((lt - tm + 0.1) / 0.3) * clamp((tg - 0.1 - lt) / 0.25); if (mv > 0) { ctx.save(); ctx.globalAlpha = mv; ctx.strokeStyle = C.bad; ctx.lineWidth = 9; rr(ctx, 60, PY - 34, 290, 86, 40); ctx.stroke(); ctx.lineWidth = 14; ctx.lineCap = 'round'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(205 - 30 * s, PY - 118); ctx.lineTo(205 + 30 * s, PY - 58); ctx.stroke(); } ctx.restore(); }
      // the knob: a green ring and a turn arrow
      const kn = clamp((lt - to + 0.2) / 0.3) * clamp((tm - 0.2 - lt) / 0.25); if (kn > 0) { ctx.save(); ctx.globalAlpha = kn; ctx.strokeStyle = C.good; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(370, 1318, 58, -2.6, 0.5); ctx.stroke(); const a = 0.5; ctx.beginPath(); ctx.moveTo(370 + Math.cos(a) * 58 - 24, 1318 + Math.sin(a) * 58 - 10); ctx.lineTo(370 + Math.cos(a) * 58, 1318 + Math.sin(a) * 58 + 4); ctx.lineTo(370 + Math.cos(a) * 58 + 16, 1318 + Math.sin(a) * 58 - 22); ctx.stroke(); ctx.restore(); } });
    film(lt, true); scrim(0.8);
    if (t > at('L9') - 0.3) return '';
    const p1 = proj(c), clockH = `<div style="position:relative;width:260px;height:260px"><svg width="260" height="260" viewBox="0 0 260 260"><circle cx="130" cy="130" r="112" fill="rgba(8,10,16,.95)" stroke="rgba(255,255,255,.18)" stroke-width="14"/><circle cx="130" cy="130" r="112" fill="none" stroke="${C.cool}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${(704 * cool).toFixed(1)} 704" transform="rotate(-90 130 130)"/><path d="M130 130 L130 62" stroke="#fff" stroke-width="10" stroke-linecap="round" transform="rotate(${(cool * 360).toFixed(1)} 130 130)"/><path d="M130 130 L172 130" stroke="${C.cool}" stroke-width="10" stroke-linecap="round" transform="rotate(${(cool * 60).toFixed(1)} 130 130)"/><circle cx="130" cy="130" r="10" fill="#fff"/></svg></div>`;
    return (lt < tm - 0.25 ? rise(q('L6:طفي', t), card(C.good, OFF, 'طفي الطباخ'), center(1600)) : lt < tg - 0.2 ? rise(q('L6:تحرك-0.1', t), card(C.bad, XMARK, 'لا تحرك المقلاة'), center(1600)) : lt < tl - 0.2 ? rise(q('L7:غطيها', t), card(C.good, LID, 'غطاء معدن من الجنب'), center(1600)) : rise(q('L8', t), card(C.cool, ICON.clock, 'لا تشيله قبل ما تبرد'), center(1600))) + (lt > tl - 0.1 ? rise(q('L8', t), clockH, 'position:absolute;left:410px;top:560px') : '');
  }

  // 6. too big (L9): the hallway; the kitchen door is open on the fire; it closes; the light stays behind it
  function outside(lt, t) {
    const T0 = at('L9'), tx = at('L9:اطلع') - T0, ts = at('L9:الباب') - T0, tc = at('L9:واتصل') - T0, sh = E.inout(clamp((lt - ts + 0.15) / 0.7)), DX = 330, DW = 420, DY0 = 700, DY1 = 1640;
    const c = camera([{ x: 540, y: 1140, z: 1.7 }, { t: tx + 0.3, x: 560, y: 1150, z: 1.0 }, { t: ts + 0.2, x: 500, y: 1180, z: 1.18 }, { t: tc + 0.2, x: 800, y: 1190, z: 1.06 }], lt);
    ctx.fillStyle = '#0E0A14'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 200, 0, 1640, '#241C34', '#3A2C44', '#4A3848'); ctx.fillRect(-700, -200, 2500, 1840); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(-700, 1290, 2500, 10); ctx.fillStyle = '#2E2338'; ctx.fillRect(-700, 1300, 2500, 340); ctx.fillStyle = '#5A4658'; ctx.fillRect(-700, 1604, 2500, 36);
      ctx.fillStyle = lin(ctx, 0, 1640, 0, 2300, '#6A5048', '#2A1E22'); ctx.fillRect(-700, 1640, 2500, 900); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; for (let k = -8; k < 14; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 130, 1640); ctx.lineTo(540 + k * 260, 2300); ctx.stroke(); }
      // the opening: the kitchen burning beyond
      ctx.save(); ctx.beginPath(); ctx.rect(DX, DY0, DW, DY1 - DY0); ctx.clip(); ctx.fillStyle = lin(ctx, 0, DY0, 0, DY1, '#FF9A3A', '#C8481A', '#5A1E14'); ctx.fillRect(DX, DY0, DW, DY1 - DY0); box(ctx, DX + 70, 1310, 300, 330, 10, '#2A1418'); fire(DX + 210, 1320, 440, 520, lt, 1, 70, 8); const r = rng(8); for (let k = 0; k < 8; k++) { const u = (r() + lt * 0.4) % 1; ctx.save(); ctx.globalAlpha = 0.7 * Math.sin(u * Math.PI); const s = 260 + 160 * u; ctx.drawImage(PUFFS[3], DX + r() * DW - s / 2, 900 - 240 * u - s / 2, s, s); ctx.restore(); } ctx.restore();
      box(ctx, DX - 34, DY0 - 34, 34, DY1 - DY0 + 34, 4, '#8A6A54'); box(ctx, DX + DW, DY0 - 34, 34, DY1 - DY0 + 34, 4, '#8A6A54'); box(ctx, DX - 34, DY0 - 34, DW + 68, 34, 4, '#9A7A60');
      // the door leaf swings shut (hinge on the right), seen narrowing in perspective
      const w = lerp(120, DW, sh), k = lerp(70, 0, sh), hx = DX + DW; poly(ctx, lin(ctx, hx - w, 0, hx, 0, '#8A5A3E', '#B47E58', '#7A4C34'), [hx, DY0], [hx - w, DY0 - k], [hx - w, DY1 + k], [hx, DY1]); for (const [a, b] of [[0.1, 0.44], [0.54, 0.9]]) { const L = u => [hx - w * u, DY0 - k * u, DY1 + k * u]; const p0 = L(0.16), p1 = L(0.84); const Y = (p, v) => lerp(p[1], p[2], v); poly(ctx, 'rgba(60,30,20,.35)', [p0[0], Y(p0, a)], [p1[0], Y(p1, a)], [p1[0], Y(p1, b)], [p0[0], Y(p0, b)]); } { const p = [hx - w * 0.9, lerp(DY0, DY1, 0.52)]; ctx.fillStyle = '#F0D8A0'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 20 * (0.4 + 0.6 * sh), 20, 0, 0, TAU); ctx.fill(); }
      const light = 1 - 0.86 * sh; add(() => { glow(DX + DW / 2, 1200, 900, 'rgba(255,130,50,A)', 0.42 * light); ctx.fillStyle = lin(ctx, 0, 1640, 0, 2200, `rgba(255,140,50,${0.55 * light})`, 'rgba(255,140,50,0)'); ctx.beginPath(); ctx.moveTo(DX, 1640); ctx.lineTo(hx, 1640); ctx.lineTo(hx + 260, 2200); ctx.lineTo(DX - 260, 2200); ctx.fill(); if (sh > 0.9) { ctx.fillStyle = `rgba(255,150,60,${0.7 + 0.2 * Math.sin(lt * 11)})`; ctx.fillRect(DX, 1634, DW, 8); glow(DX + DW / 2, 1644, 340, 'rgba(255,140,50,A)', 0.4); } });
      // the hallway: a coat rail and a phone table on the right
      box(ctx, 960, 800, 260, 190, 8, '#8A6A54'); ctx.fillStyle = lin(ctx, 0, 814, 0, 976, '#E8A878', '#8A4A5A'); ctx.fillRect(976, 816, 228, 158); ctx.fillStyle = '#4A2E48'; ctx.beginPath(); ctx.moveTo(976, 974); ctx.lineTo(1050, 890); ctx.lineTo(1100, 940); ctx.lineTo(1150, 880); ctx.lineTo(1204, 974); ctx.fill(); ctx.fillStyle = '#8A2E38'; ctx.beginPath(); ctx.moveTo(240, 1720); ctx.lineTo(1240, 1720); ctx.lineTo(1420, 1960); ctx.lineTo(60, 1960); ctx.fill(); ctx.strokeStyle = 'rgba(240,190,110,.7)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(274, 1744); ctx.lineTo(1206, 1744); ctx.lineTo(1356, 1936); ctx.lineTo(124, 1936); ctx.closePath(); ctx.stroke();
      box(ctx, 960, 1380, 300, 22, 8, '#8A6048'); ctx.fillStyle = '#5A3C30'; ctx.fillRect(990, 1402, 20, 238); ctx.fillRect(1210, 1402, 20, 238); box(ctx, 1040, 1180, 116, 200, 18, '#14141C'); box(ctx, 1050, 1194, 96, 172, 10, lt > tc - 0.1 ? '#1E6A4A' : '#23253A'); if (lt > tc - 0.1) { ctx.save(); ctx.translate(1098, 1280); ctx.scale(2.4, 2.4); ctx.translate(-12, -12); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.2; ctx.stroke(new Path2D('M6 4 L10 4 L11.5 8.5 L9.5 10 C10.5 12.5 11.8 13.8 14.2 14.8 L15.8 12.8 L20 14.4 V18.2 C20 19.4 19 20 18 20 C11 19.6 4.4 13 4 6 C4 5 4.8 4 6 4 Z')); ctx.restore(); add(() => { for (let k = 0; k < 3; k++) { const u = (lt * 1.1 + k / 3) % 1; ctx.strokeStyle = `rgba(124,242,154,${0.7 * (1 - u)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1098, 1280, 90 + 110 * u, 0, TAU); ctx.stroke(); } }); } });
    film(lt, true); scrim(0.75);
    if (t > at('L10') - 0.3) return '';
    return lt < ts - 0.2 ? rise(q('L9:اطلع', t), card(C.good, SHUT, 'اطلع فوراً'), center(1600)) : lt < tc - 0.15 ? rise(q('L9:الباب', t), card(C.good, SHUT, 'سد الباب وراك'), center(1600)) : rise(q('L9:واتصل', t), card(C.good, ICON.phone, 'الدفاع المدني'), center(1600));
  }

  // 7. the end (L10): the kitchen calm, the lid on the pan, a wisp of steam; the end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10'), c = camera([{ x: 560, y: 1120, z: 1.35 }, { t: 1.5, x: 540, y: 1040, z: 0.98 }, { t: Math.max(2.2, tk + 0.3), x: 540, y: 980, z: 0.9 }], lt);
    ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { kitchen(lt, { gas: 0, fire: 0 }); panFront(); ctx.save(); ctx.translate(PX, PY - 6); ctx.fillStyle = lin(ctx, -212, 0, 212, 0, '#8A90A0', '#F4F6FA', '#A8AEBC', '#6A7080'); ctx.beginPath(); ctx.moveTo(-216, 0); ctx.bezierCurveTo(-190, -104, 190, -104, 216, 0); ctx.ellipse(0, 0, 216, 38, 0, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#23252E'; rr(ctx, -46, -116, 92, 40, 11); ctx.fill(); ctx.restore(); });
    dim(0.72 * clamp((t - at('L10:كريتيفيا') + 0.4) / 0.5)); film(lt, true); scrim(0.7);
    return (t < at('L10:كريتيفيا') - 0.5 ? rise(q('L10:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا أهل البيت'), center(1600)) : '') + endCard((t - at('L10:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 520, y: 1250 }, draw: inside },
    { from: 'L4', enter: { type: 'morph' }, draw: scale },
    { from: 'L5', enter: { type: 'pull', x: 540, y: 1150 }, draw: burst },
    { from: 'L6', enter: { type: 'dip' }, draw: right },
    { from: 'L9', enter: { type: 'whipR' }, draw: outside },
    { from: 'L10', enter: { type: 'reveal', x: 540, y: 1100, color: 'rgba(255,214,150,A)' }, draw: end }
  ];
})();
