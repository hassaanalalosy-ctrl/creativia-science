// Reel: car tyres do not protect you from lightning; the hard-topped metal body carries the current around the outside to the
// ground (NWS "Lightning and cars": tyres do not protect, the metal shell of hard-topped vehicles does; Live Science: "the charge
// goes around the outside of the vehicle", don't touch interior metal, open windows and convertibles protect less). Lightning can
// strike more than 10 miles (16 km) from a storm; "When thunder roars, go indoors"; hard-topped vehicle with windows up; never
// shelter under an isolated tree, lightning strikes the tallest object (CDC Lightning safety). Iraq: rain with thunder and
// lightning in the forecast, Dec 2026. Engine 5 (cine).
// Worlds: a night highway near Baghdad in the rain, a car, a bolt hits it → whipU: the whole bolt from the cloud, then the tyre →
// whipD: the car, its metal shell lights up as a cage → zoom into the roof: the current runs round the shell to the road →
// iris through the side window: the driver from behind, safe, lightning outside → dip: a wide plain, the storm far away, a bolt
// lands 16 km off → reveal: a house in the rain, someone walks in → whipR: inside the car door, the window closes, the metal handle
// glows red → whipL: a lone tree in a field, struck → pull: the road, end card.
// Meaning colours: light (lightning, current), good (metal shell, safe), bad (tyres, danger), sound (thunder), water (rain).
// Kreti: a sticker on the car's rear window, the house door plaque, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const TAU = Math.PI * 2;
  const camera = (keys, lt) => CINE.camera(keys.map((k, i) => (i && !k.ease) ? Object.assign({}, k, { ease: E.inout }) : k), lt);
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dim = a => { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620); };
  const kreti = (x, y, s, a = 0.92) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const HOUSE = 'M3 11 L12 4 L21 11 M5 10 V20 H19 V10 M10 20 V14 H14 V20';
  const NOHAND = 'M12 3 a9 9 0 1 0 0.01 0 M5.6 5.6 L18.4 18.4';
  const TREE = 'M12 3 C7 3 5 7 6 10 C3 11 4 16 8 15 H16 C20 16 21 11 18 10 C19 7 17 3 12 3 Z M12 15 V21';
  const WIN = 'M5 4 H19 V20 H5 Z M5 12 H19 M12 15 V9 M9.5 11.5 L12 9 L14.5 11.5';

  const OUTLINE = [[0, -362], [108, -362], [162, -340], [256, -244], [418, -222], [456, -172], [452, -84], [420, -60]];
  const OUTLINE2 = [[0, -362], [-122, -362], [-182, -342], [-262, -228], [-400, -222], [-452, -180], [-440, -70], [-420, -60]];
  // a person seen from behind (or a little from the side): head ~1/7 of the height, neck, shoulders, a jacket with a seam and folds,
  // tapered sleeves ending in hands (palm, a thumb), trousers, shoes; origin = between the feet on the ground, height ~ 340 * s
  function figure(x, y, s, o = {}) { const col = o.col || ['#4A5A7A', '#2A3650'], step = o.step || 0, skin = o.skin || '#B07A56', hair = o.hair || '#1A1412'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.38)'; ctx.beginPath(); ctx.ellipse(0, 2, 62, 12, 0, 0, TAU); ctx.fill();
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 15, -150); ctx.rotate(sd * step * 0.22); ctx.fillStyle = '#20242E'; ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(15, 0); ctx.lineTo(11, 140); ctx.lineTo(-11, 140); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#111318'; rr(ctx, -14, 134, 34, 18, 8); ctx.fill(); ctx.restore(); }
    const jg = ctx.createLinearGradient(0, -300, 0, -140); jg.addColorStop(0, col[0]); jg.addColorStop(1, col[1]); ctx.fillStyle = jg;
    ctx.beginPath(); ctx.moveTo(-44, -292); ctx.quadraticCurveTo(-56, -290, -54, -260); ctx.lineTo(-40, -140); ctx.lineTo(40, -140); ctx.lineTo(54, -260); ctx.quadraticCurveTo(56, -290, 44, -292); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -288); ctx.lineTo(0, -142); ctx.moveTo(-30, -200); ctx.quadraticCurveTo(-20, -190, -30, -175); ctx.moveTo(30, -210); ctx.quadraticCurveTo(22, -196, 32, -182); ctx.stroke();
    for (const sd of [-1, 1]) { const ar = o.phone && sd === 1 ? -2.5 : sd * (0.08 - step * 0.2); ctx.save(); ctx.translate(sd * 50, -282); ctx.rotate(ar); ctx.fillStyle = col[1]; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.lineTo(9, 120); ctx.lineTo(-9, 120); ctx.closePath(); ctx.fill();
      ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, 134, 11, 16, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-sd * 9, 126, 4, 9, sd * 0.5, 0, TAU); ctx.fill();
      if (o.phone && sd === 1) { ctx.fillStyle = '#0E1018'; rr(ctx, -12, 112, 24, 44, 5); ctx.fill(); ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, 136, 12, 10, 0, 0, TAU); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, 130, 50, 'rgba(160,220,255,A)', 0.4); ctx.restore(); }
      ctx.restore(); }
    ctx.fillStyle = skin; ctx.fillRect(-9, -312, 18, 24); ctx.fillStyle = col[1]; ctx.beginPath(); ctx.ellipse(0, -292, 24, 8, 0, 0, TAU); ctx.fill(); // neck and collar
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(-23, -334, 5, 9, 0, 0, TAU); ctx.ellipse(23, -334, 5, 9, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(0, -338, 23, 27, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  // ---------------------------------------------------------------- light: lightning flashes and bolts
  const flashAt = (t, times) => { let f = 0; for (const s of times) { const d = t - s; if (d >= 0 && d < 0.9) f = Math.max(f, d < 0.06 ? 1 : (d < 0.14 ? 0.35 : (d < 0.2 ? 0.8 : Math.exp(-(d - 0.2) * 7) * 0.7))); } return f; };
  function boltPath(x0, y0, x1, y1, seed, jag = 60) { const r = rng(seed), n = 14, p = [[x0, y0]];
    for (let i = 1; i < n; i++) { const u = i / n; p.push([lerp(x0, x1, u) + (r() - 0.5) * jag * 2, lerp(y0, y1, u) + (r() - 0.5) * jag * 0.4]); } p.push([x1, y1]); return p; }
  function bolt(x0, y0, x1, y1, seed, a, w = 10, grow = 1) { if (a <= 0.01) return;
    const main = boltPath(x0, y0, x1, y1, seed, Math.abs(y1 - y0) * 0.06 + 20), r = rng(seed + 7), m = Math.max(2, Math.ceil(main.length * grow));
    const draw = (p, lw) => { ctx.beginPath(); p.slice(0, m).forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.lineWidth = lw; ctx.stroke(); };
    const br = []; for (let k = 0; k < 4; k++) { const i = 2 + Math.floor(r() * (main.length - 5)); const [bx, by] = main[i]; const l = Math.abs(y1 - y0) * (0.12 + r() * 0.14); br.push({ i, p: boltPath(bx, by, bx + (r() - 0.5) * l * 1.4, by + l, seed + 30 + k, l * 0.1) }); }
    ctx.save(); { const m = ctx.getTransform(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 530, W, H - 530); ctx.clip(); ctx.setTransform(m); } ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = `rgba(150,190,255,${0.25 * a})`; draw(main, w * 5); ctx.strokeStyle = `rgba(190,220,255,${0.55 * a})`; draw(main, w * 2);
    for (const b of br) if (b.i < m) { ctx.strokeStyle = `rgba(170,205,255,${0.4 * a})`; ctx.beginPath(); b.p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.lineWidth = w * 0.7; ctx.stroke(); }
    ctx.strokeStyle = `rgba(255,255,255,${a})`; draw(main, w * 0.8); ctx.restore(); }
  function rain(lt, a = 1, seed = 1, slant = 0.18, area = [-400, -400, 1900, 2400]) { const r = rng(seed); ctx.strokeStyle = `rgba(180,200,235,${0.28 * a})`; ctx.lineWidth = 3; ctx.beginPath();
    for (let i = 0; i < 170; i++) { const x0 = area[0] + r() * (area[2] - area[0]), sp = 1600 + r() * 900, len = 40 + r() * 50, ph = r(); const y = area[1] + ((ph * (area[3] - area[1]) + lt * sp) % (area[3] - area[1])); const x = x0 - (y - area[1]) * slant; ctx.moveTo(x, y); ctx.lineTo(x - len * slant, y + len); } ctx.stroke(); }

  // ---------------------------------------------------------------- the world: night sky, storm clouds, a city far off, the wet highway
  const SKY = layer(2200, 1500, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1500); sg.addColorStop(0, '#05070F'); sg.addColorStop(0.6, '#121A2E'); sg.addColorStop(1, '#22283E'); g.fillStyle = sg; g.fillRect(0, 0, 2200, 1500);
    const r = rng(3); for (let i = 0; i < 26; i++) { const x = r() * 2200, y = 80 + r() * 560, s = 220 + r() * 300; const cg = g.createRadialGradient(x, y, 0, x, y, s); cg.addColorStop(0, 'rgba(46,52,74,.95)'); cg.addColorStop(1, 'rgba(46,52,74,0)'); g.fillStyle = cg; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
    for (let i = 0; i < 40; i++) { const x = r() * 2200, y = 60 + r() * 640, s = 90 + r() * 160; g.fillStyle = 'rgba(20,24,38,.55)'; g.beginPath(); g.ellipse(x, y, s * 1.6, s * 0.6, 0, 0, TAU); g.fill(); }
  });
  const CITY = layer(2400, 420, g => { // Baghdad far away: low blocks, a dome, a tower, palms, warm windows
    const r = rng(11); g.fillStyle = '#0B0F1C';
    for (let x = 0; x < 2400;) { const w = 60 + r() * 120, h = 60 + r() * 170; g.fillRect(x, 420 - h, w, h); for (let k = 0; k < 6; k++) if (r() < 0.6) { g.fillStyle = 'rgba(255,190,110,.55)'; g.fillRect(x + 10 + r() * (w - 24), 420 - h + 14 + r() * (h - 30), 9, 12); g.fillStyle = '#0B0F1C'; } x += w + 6; }
    g.beginPath(); g.arc(900, 300, 70, Math.PI, 0); g.fill(); g.fillRect(826, 300, 148, 120); g.fillRect(1010, 140, 26, 280); g.beginPath(); g.arc(1023, 140, 22, 0, TAU); g.fill(); // a dome and a minaret
    g.fillRect(1600, 110, 34, 310); g.beginPath(); g.ellipse(1617, 150, 60, 34, 0, 0, TAU); g.fill(); // a tower
    for (const px of [300, 420, 1300, 1420, 2000, 2120]) { g.strokeStyle = '#0B0F1C'; g.lineWidth = 12; g.beginPath(); g.moveTo(px, 420); g.quadraticCurveTo(px + 14, 300, px + 6, 220); g.stroke(); for (let k = 0; k < 8; k++) { const d = (k < 4 ? -1 : 1) * (0.5 + (k % 4) * 0.35); g.lineWidth = 7; g.beginPath(); g.moveTo(px + 6, 220); g.quadraticCurveTo(px + 6 + d * 60, 190 - (1.4 - Math.abs(d)) * 20, px + 6 + d * 110, 250 + Math.abs(d) * 30); g.stroke(); } }
  });
  const GROUND = 1500;
  function road(lt, speed = 1) {
    const rg = ctx.createLinearGradient(0, 1210, 0, 2300); rg.addColorStop(0, '#1A1E2A'); rg.addColorStop(1, '#0C0E14'); ctx.fillStyle = rg; ctx.fillRect(-1600, 1210, 4300, 1200);
    ctx.fillStyle = '#2A2E3A'; ctx.fillRect(-1600, 1200, 4300, 14); // the far kerb
    const off = (lt * 900 * speed) % 300; ctx.fillStyle = 'rgba(230,220,180,.75)'; for (let x = -1600 - off; x < 2700; x += 300) ctx.fillRect(x, 1680, 150, 12); // lane dashes slide past
    ctx.fillStyle = 'rgba(230,220,180,.6)'; ctx.fillRect(-1600, 1950, 4300, 10);
  }
  function backdrop(c, k0, lt, f) {
    withCam(camD(c, k0, 0.15), () => { ctx.drawImage(SKY, -560, -300); if (f > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(300, 300, 1300, 'rgba(150,180,255,A)', 0.5 * f); ctx.restore(); } });
    withCam(camD(c, k0, 0.4), () => ctx.drawImage(CITY, -660, 800));
  }
  function puddleShine(c, f) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 1780, 900, 'rgba(140,170,230,A)', 0.08 + 0.3 * f); ctx.restore(); }

  // ---------------------------------------------------------------- the car (side view, facing right); origin = ground under its centre
  function bodyPath(g) { g.beginPath(); g.moveTo(-440, -70); g.lineTo(-452, -180); g.quadraticCurveTo(-447, -216, -400, -222); g.lineTo(-262, -228); g.lineTo(-182, -342); g.quadraticCurveTo(-162, -362, -122, -362);
    g.lineTo(108, -362); g.quadraticCurveTo(140, -360, 162, -340); g.lineTo(256, -244); g.lineTo(418, -222); g.quadraticCurveTo(456, -212, 456, -172); g.lineTo(452, -84); g.quadraticCurveTo(448, -60, 420, -60); g.lineTo(-420, -60); g.closePath(); }
  function wheel(x, y, rot) { ctx.fillStyle = '#0A0A0E'; ctx.beginPath(); ctx.arc(x, y, 74, 0, TAU); ctx.fill(); ctx.fillStyle = '#16161C'; ctx.beginPath(); ctx.arc(x, y, 64, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 69, 0, TAU); ctx.stroke(); // tread edge
    ctx.fillStyle = '#8A909C'; ctx.beginPath(); ctx.arc(x, y, 40, 0, TAU); ctx.fill(); ctx.strokeStyle = '#4A505C'; ctx.lineWidth = 9; for (let k = 0; k < 5; k++) { const a = rot + k * TAU / 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); ctx.lineTo(x + Math.cos(a) * 38, y + Math.sin(a) * 38); ctx.stroke(); }
    ctx.fillStyle = '#C8CCD4'; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); }
  function car(x, y, s, o = {}) { const lt = o.lt || 0, cage = o.cage || 0, f = o.flash || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.filter = 'blur(14px)'; ctx.beginPath(); ctx.ellipse(0, 2, 470, 26, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    // body: dark red metal, a highlight line along the shoulder, reflections of the flash
    const bg = ctx.createLinearGradient(0, -362, 0, -60); bg.addColorStop(0, '#5A1E26'); bg.addColorStop(0.45, '#8A2A34'); bg.addColorStop(0.5, '#B8414C'); bg.addColorStop(0.56, '#7A242E'); bg.addColorStop(1, '#3A1218'); ctx.fillStyle = bg; bodyPath(ctx); ctx.fill();
    ctx.fillStyle = '#08080C'; for (const wx of [-280, 290]) { ctx.beginPath(); ctx.arc(wx, -70, 92, Math.PI, 0); ctx.fill(); } // wheel arches
    // windows: dark glass with a sky reflection
    const wg = ctx.createLinearGradient(0, -340, 0, -240); wg.addColorStop(0, `rgba(${90 + 120 * f},${110 + 120 * f},${150 + 100 * f},1)`); wg.addColorStop(1, '#141A28'); ctx.fillStyle = wg;
    ctx.beginPath(); ctx.moveTo(-222, -244); ctx.lineTo(-160, -332); ctx.lineTo(-14, -332); ctx.lineTo(-14, -244); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6, -332); ctx.lineTo(112, -332); ctx.quadraticCurveTo(134, -328, 148, -314); ctx.lineTo(222, -244); ctx.lineTo(6, -244); ctx.closePath(); ctx.fill();
    if (o.winDown) { ctx.fillStyle = '#141A28'; } // (not used)
    if (o.driver) { ctx.fillStyle = '#0A0C12'; ctx.beginPath(); ctx.ellipse(70, -292, 34, 40, 0, 0, TAU); ctx.fill(); ctx.fillRect(30, -262, 84, 20); } // the driver's head seen through the glass
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(-150, -326); ctx.lineTo(-110, -326); ctx.lineTo(-170, -250); ctx.lineTo(-200, -250); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2A0E12'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, -340); ctx.lineTo(-4, -70); ctx.stroke(); ctx.beginPath(); ctx.moveTo(250, -230); ctx.lineTo(250, -84); ctx.stroke(); // doors
    ctx.fillStyle = '#C8CCD4'; rr(ctx, 40, -216, 54, 12, 6); ctx.fill(); rr(ctx, -150, -216, 54, 12, 6); ctx.fill(); // handles
    ctx.fillStyle = '#FFE8A0'; ctx.shadowColor = '#FFE8A0'; ctx.shadowBlur = 30; rr(ctx, 420, -196, 34, 26, 8); ctx.fill(); ctx.fillStyle = '#FF3A3A'; ctx.shadowColor = '#FF3A3A'; rr(ctx, -452, -196, 22, 30, 6); ctx.fill(); ctx.shadowBlur = 0;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(560, -150, 260, 'rgba(255,230,160,A)', 0.25); ctx.restore(); // headlight beam glow
    // Kreti sticker on the rear side window
    ctx.fillStyle = 'rgba(16,12,26,.85)'; rr(ctx, -112, -318, 64, 64, 12); ctx.fill(); kreti(-80, -286, 52, 1);
    wheel(-280, -70, lt * 9); wheel(290, -70, lt * 9);
    if (f > 0) { ctx.save(); ctx.clip(); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(160,190,255,${0.22 * f})`; bodyPath(ctx); ctx.fill(); ctx.restore(); }
    if (cage > 0) { // the metal shell as a glowing cage
      ctx.save(); bodyPath(ctx); ctx.clip(); ctx.strokeStyle = `rgba(124,242,154,${0.18 * cage})`; ctx.lineWidth = 3; for (let k = -460; k < 460; k += 46) { ctx.beginPath(); ctx.moveTo(k, -370); ctx.lineTo(k + 120, -50); ctx.stroke(); ctx.beginPath(); ctx.moveTo(k + 120, -370); ctx.lineTo(k, -50); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = C.good; ctx.shadowBlur = 40 * cage; ctx.strokeStyle = `rgba(124,242,154,${0.9 * cage})`; ctx.lineWidth = 10; ctx.beginPath(); [...OUTLINE2.slice().reverse(), ...OUTLINE].forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.restore(); }
    ctx.restore(); }

  // ---------------------------------------------------------------- 1. hook: the car on the wet highway at night, a bolt hits it
  function hook(lt, t) {
    const ts = at('L0:الصاعقة') - at('L0'), tg = at('L0:غلط') - at('L0');
    const k0 = { x: 540, y: 1250, z: 0.95 }, c = camera([k0, { t: Math.max(0.6, ts - 0.2), x: 600, y: 1300, z: 1.1 }, { t: Math.max(ts + 0.5, tg - 0.3), x: 560, y: 1260, z: 1.0 }, { t: tg + 0.2, x: 700, y: 1440, z: 1.6 }, { t: tg + 2.4, x: 710, y: 1450, z: 1.68 }], lt);
    const f = flashAt(t, [at('L0:الصاعقة') - 0.02]), qb = clamp((t - at('L0:الصاعقة') + 0.08) / 0.1) * (1 - clamp((t - at('L0:الصاعقة') - 0.5) / 0.4));
    backdrop(c, k0, lt, f);
    withCam(c, () => { road(lt); puddleShine(c, f); car(540, GROUND, 1, { lt, flash: f, driver: true });
      bolt(380, -900, 560, GROUND - 362, 21, qb, 9, clamp((t - at('L0:الصاعقة') + 0.08) / 0.08));
      if (qb > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(560, GROUND - 362, 260, 'rgba(220,235,255,A)', 0.8 * qb); ctx.restore(); }
      rain(lt, 1, 2); });
    if (f > 0) { ctx.fillStyle = `rgba(220,230,255,${0.35 * f})`; ctx.fillRect(0, 0, W, H); }
    film(lt, false); scrim(0.75);
    const [tx, ty] = proj(c, 830, GROUND + 90);
    return label(clamp(tx, 200, 880), clamp(ty, 600, 1240), 'التايرات؟', C.bad, (t - at('L0:غلط') + 0.1) / 0.35, 'c');
  }

  // ---------------------------------------------------------------- 2. the whole bolt: kilometres of air vs a few centimetres of rubber
  function height(lt, t) {
    const tk = at('L1:كيلومترات') - at('L1'), tsn = at('L1:سانتيم') - at('L1');
    const k0 = { x: 540, y: -700, z: 0.42 }, c = camera([k0, { t: Math.max(0.6, tk + 0.4), x: 560, y: 200, z: 0.36 }, { t: Math.max(tk + 0.9, tsn - 0.8), x: 620, y: 800, z: 0.45 }, { t: tsn + 0.3, x: 820, y: 1460, z: 2.1, ease: E.inout }, { t: tsn + 2.6, x: 830, y: 1470, z: 2.2 }], lt);
    const f = flashAt(t, [at('L1') + 0.1]);
    const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, '#04060C'); sg.addColorStop(1, '#141A2C'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the storm cloud high above
      const r = rng(5); for (let i = 0; i < 30; i++) { const x = -500 + r() * 2100, y = -2500 + r() * 360, s = 260 + r() * 340; const cg = ctx.createRadialGradient(x, y, 0, x, y, s); cg.addColorStop(0, `rgba(${80 + 80 * f},${90 + 80 * f},${120 + 90 * f},.95)`); cg.addColorStop(1, 'rgba(40,46,66,0)'); ctx.fillStyle = cg; ctx.fillRect(x - s, y - s, 2 * s, 2 * s); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(400, -2300, 1200, 'rgba(150,180,255,A)', 0.4 * f + 0.06); ctx.restore();
      road(lt * 0.2); car(540, GROUND, 1, { lt: lt * 0.2, flash: f });
      const qb = 0.55 + 0.45 * Math.max(f, 0.3 + 0.2 * Math.sin(lt * 23) * Math.sin(lt * 7)); bolt(380, -2250, 560, GROUND - 362, 21, qb, 22);
      // a ruler along the bolt: kilometres
      const qr = E.out(clamp((t - at('L1:كيلومترات') + 0.2) / 0.8)); if (qr > 0) { ctx.strokeStyle = `rgba(189,239,255,${qr})`; ctx.lineWidth = 12; const y1 = lerp(GROUND - 380, -2250, qr); ctx.beginPath(); ctx.moveTo(-560, GROUND - 380); ctx.lineTo(-560, y1); ctx.stroke(); for (let y = GROUND - 380; y > y1; y -= 300) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(-520, y); ctx.stroke(); } }
      // a tiny gauge on the tyre: a few centimetres
      const qc = E.out(clamp((t - at('L1:سانتيم') + 0.1) / 0.5)); if (qc > 0) { ctx.strokeStyle = `rgba(255,93,108,${qc})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(290, -70 + GROUND, 82, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); ctx.beginPath(); ctx.moveTo(290, GROUND + 14); ctx.lineTo(290, GROUND + 40); ctx.stroke(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(850, GROUND - 12, 60, 'rgba(255,93,108,A)', 0.5 * qc); ctx.restore(); }
      rain(lt, 0.8, 4, 0.18, [-1200, -2400, 2400, 2200]);
    });
    if (f > 0) { ctx.fillStyle = `rgba(220,230,255,${0.25 * f})`; ctx.fillRect(0, 0, W, H); }
    film(lt, false); scrim(0.75);
    const [lx, ly] = proj(c, -560, 200), [gx, gy] = proj(c, 830, GROUND + 60);
    return (t < at('L1:سانتيم') - 0.3 ? label(clamp(lx + 40, 100, 700), clamp(ly, 640, 1600), 'كيلومترات', C.light, (t - at('L1:كيلومترات')) / 0.4, 'r') : '')
      + label(clamp(gx, 220, 860), clamp(gy, 600, 1660), 'كم سانتيم مطاط', C.bad, (t - at('L1:سانتيم') - 0.15) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 3. the car: its metal shell lights up as a cage
  function shell(lt, t) {
    const tj = at('L2:جسم') - at('L2'), th = at('L2:الحديد') - at('L2');
    const k0 = { x: 820, y: 1460, z: 2.1 }, c = camera([k0, { t: Math.max(0.6, tj), x: 700, y: 1320, z: 1.45 }, { t: Math.max(tj + 0.8, th + 0.3), x: 560, y: 1240, z: 1.05 }, { t: th + 2.4, x: 540, y: 1230, z: 1.0 }], lt);
    const f = flashAt(t, [at('L2:جسم') + 0.1]); backdrop(c, k0, lt, f);
    const q = E.inout(clamp((t - at('L2:جسم') + 0.1) / 0.9));
    withCam(c, () => { road(lt * 0.3); puddleShine(c, f); car(540, GROUND, 1, { lt: lt * 0.3, flash: f, cage: q, driver: true }); rain(lt, 0.8, 6); });
    film(lt, false); scrim(0.75);
    const [cx, cy] = proj(c, 540, GROUND - 420);
    return label(clamp(cx, 260, 820), clamp(cy - 40, 620, 1180), 'جسم الحديد', C.good, (t - at('L2:الحديد')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 4. inside the strike: the current runs round the outside of the shell to the road
  const along = (p, u) => { let L = 0; const seg = []; for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); seg.push(d); L += d; } let s = u * L; for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const v = s / seg[i]; return [lerp(p[i][0], p[i + 1][0], v), lerp(p[i][1], p[i + 1][1], v)]; } s -= seg[i]; } return p[p.length - 1]; };
  function current(lt, t) {
    const tb = at('L3:برا') - at('L3'), tg = at('L3:للأرض') - at('L3');
    const k0 = { x: 560, y: 1150, z: 1.7 }, c = camera([k0, { t: Math.max(0.6, tb), x: 600, y: 1280, z: 1.25 }, { t: Math.max(tb + 0.8, tg), x: 540, y: 1360, z: 1.12 }, { t: tg + 2.4, x: 540, y: 1350, z: 1.08 }], lt);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#060812'); bg.addColorStop(1, '#10121C'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qg = clamp((t - at('L3:للأرض') + 0.2) / 0.4);
    withCam(c, () => {
      road(0);
      // the car as an x-ray cutaway: a dark body, a bright shell edge, the cabin inside cool and calm
      ctx.save(); ctx.translate(540, GROUND); ctx.globalAlpha = 0.95; car(0, 0, 1, { lt: 0, cage: 0.35 });
      ctx.globalAlpha = 1;
      for (const P of [OUTLINE, OUTLINE2]) for (let i = 0; i < 8; i++) { const u = ((i / 8) + lt * 0.9) % 1; const [x, y] = along(P, u), [x2, y2] = along(P, Math.max(0, u - 0.05)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x, y, 24, 'rgba(189,239,255,A)', 0.9); ctx.strokeStyle = 'rgba(220,245,255,.8)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x, y); ctx.stroke(); ctx.restore(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.fill(); }
      // into the road: sparks from the sills down through the wet asphalt
      if (qg > 0) for (const sx of [-420, 420]) { bolt(sx, -60, sx + (sx > 0 ? 40 : -40), 6, 50 + (sx > 0 ? 1 : 2) + Math.floor(lt * 12), qg * (0.6 + 0.4 * Math.sin(lt * 40)), 5); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(sx, 6, 160, 'rgba(189,239,255,A)', 0.5 * qg); ctx.restore(); }
      ctx.restore();
      bolt(540, -800, 540, GROUND - 362, 33 + Math.floor(lt * 10) % 3, 0.6 + 0.3 * Math.sin(lt * 31), 10);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, GROUND - 362, 200, 'rgba(220,235,255,A)', 0.6); ctx.restore();
    });
    film(lt, false); scrim(0.75);
    const [ox, oy] = proj(c, 540 + 300, GROUND - 330), [gx, gy] = proj(c, 540 + 420, GROUND + 70);
    return label(clamp(ox, 200, 860), clamp(oy - 80, 620, 1200), 'من برا', C.light, (t - at('L3:برا')) / 0.4, 'c') + label(clamp(gx, 200, 840), clamp(gy, 1300, 1660), 'للأرض', C.light, (t - at('L3:للأرض')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 5. inside the car: the driver from behind, calm; lightning beyond the windscreen
  function driverBack(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#1E2230'; rr(ctx, -150, -60, 300, 360, 60); ctx.fill(); // the seat back
    ctx.fillStyle = '#262A3A'; rr(ctx, -80, -150, 160, 100, 30); ctx.fill(); // headrest
    ctx.fillStyle = '#A8704E'; ctx.fillRect(-34, -70, 68, 80); // neck (behind the collar)
    const jg = ctx.createLinearGradient(0, -60, 0, 260); jg.addColorStop(0, '#3A4A6A'); jg.addColorStop(1, '#22304A'); ctx.fillStyle = jg; ctx.beginPath(); ctx.moveTo(-190, 260); ctx.quadraticCurveTo(-200, 20, -110, -10); ctx.lineTo(110, -10); ctx.quadraticCurveTo(200, 20, 190, 260); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, 250); ctx.stroke();
    ctx.fillStyle = '#2A364E'; ctx.beginPath(); ctx.ellipse(0, -8, 70, 18, 0, 0, TAU); ctx.fill(); // collar
    ctx.fillStyle = '#B87A58'; ctx.beginPath(); ctx.ellipse(-78, -122, 16, 26, 0, 0, TAU); ctx.ellipse(78, -122, 16, 26, 0, 0, TAU); ctx.fill(); // ears
    ctx.fillStyle = '#1A1412'; ctx.beginPath(); ctx.ellipse(0, -132, 80, 96, 0, 0, TAU); ctx.fill(); // hair, back of the head
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.ellipse(-24, -182, 34, 20, -0.4, 0, TAU); ctx.fill();
    ctx.restore(); }
  function cabin(lt, t) {
    const tb = at('L4:بالداخل') - at('L4'), tv = at('L4:توصلك') - at('L4');
    const k0 = { x: 540, y: 860, z: 1.2 }, c = camera([k0, { t: Math.max(0.5, tb), x: 500, y: 900, z: 1.1 }, { t: Math.max(tb + 0.6, tv + 0.2), x: 560, y: 930, z: 1.0 }, { t: tv + 2.4, x: 540, y: 920, z: 1.05 }], lt);
    const f = flashAt(t, [at('L4') + 0.2, at('L4:توصلك') - 0.05]);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#05070E'); bg.addColorStop(1, '#0C0E16'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the windscreen: the night road ahead, a bolt far away, rain running down the glass
      ctx.save(); ctx.beginPath(); ctx.moveTo(-60, 560); ctx.quadraticCurveTo(540, 470, 1140, 560); ctx.lineTo(1180, 1240); ctx.lineTo(-100, 1240); ctx.closePath(); ctx.clip();
      const sg = ctx.createLinearGradient(0, 500, 0, 1240); sg.addColorStop(0, `rgb(${16 + 120 * f},${22 + 130 * f},${40 + 150 * f})`); sg.addColorStop(1, '#1A1E2C'); ctx.fillStyle = sg; ctx.fillRect(-200, 400, 1500, 900);
      ctx.fillStyle = '#0E1018'; ctx.beginPath(); ctx.moveTo(-200, 1240); ctx.lineTo(420, 960); ctx.lineTo(660, 960); ctx.lineTo(1300, 1240); ctx.closePath(); ctx.fill(); // the road ahead
      ctx.fillStyle = 'rgba(230,220,180,.6)'; for (let k = 0; k < 5; k++) { const u = ((k / 5) + lt * 0.6) % 1, y = lerp(970, 1240, u * u), w = lerp(4, 26, u); ctx.fillRect(540 - w / 2, y, w, lerp(8, 60, u)); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 990, 400, 'rgba(255,230,160,A)', 0.18); ctx.restore(); // headlights on the road
      bolt(860, 420, 900, 960, 61, f, 6); bolt(180, 420, 220, 960, 63, flashAt(t, [at('L4:توصلك') - 0.05]), 6);
      const r = rng(8); for (let i = 0; i < 60; i++) { const x = r() * 1200 - 60, y = 520 + ((r() * 720 + lt * (40 + r() * 80)) % 720); ctx.fillStyle = 'rgba(200,215,240,.35)'; ctx.beginPath(); ctx.ellipse(x, y, 6, 9, 0, 0, TAU); ctx.fill(); }
      ctx.restore();
      // the frame of the car: pillars, roof lining, dashboard
      ctx.fillStyle = '#12141C'; ctx.beginPath(); ctx.moveTo(-200, 400); ctx.lineTo(1300, 400); ctx.lineTo(1300, 560); ctx.quadraticCurveTo(540, 470, -200, 560); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-200, 560); ctx.lineTo(-60, 560); ctx.lineTo(-100, 1240); ctx.lineTo(-200, 1240); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(1300, 560); ctx.lineTo(1140, 560); ctx.lineTo(1180, 1240); ctx.lineTo(1300, 1240); ctx.closePath(); ctx.fill();
      const dg = ctx.createLinearGradient(0, 1200, 0, 1500); dg.addColorStop(0, '#1E2230'); dg.addColorStop(1, '#0C0E14'); ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(-200, 1240); ctx.quadraticCurveTo(540, 1180, 1300, 1240); ctx.lineTo(1300, 2200); ctx.lineTo(-200, 2200); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(120,200,255,.5)'; rr(ctx, 380, 1270, 140, 50, 10); ctx.fill(); // the dashboard screen
      // the metal shell outline glowing green around the cabin edges (the cage)
      const qv = E.out(clamp((t - at('L4:بالداخل') + 0.1) / 0.6)); if (qv > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = C.good; ctx.shadowBlur = 40; ctx.strokeStyle = `rgba(124,242,154,${0.8 * qv})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-100, 1240); ctx.lineTo(-60, 560); ctx.quadraticCurveTo(540, 470, 1140, 560); ctx.lineTo(1180, 1240); ctx.stroke(); ctx.restore(); }
      // the steering wheel in front of the driver, then the driver, then the arms reaching up to it (hands grip the rim)
      ctx.strokeStyle = '#0A0B10'; ctx.lineWidth = 30; ctx.beginPath(); ctx.ellipse(380, 1420, 250, 90, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(380, 1412, 250, 90, 0, Math.PI, TAU); ctx.stroke();
      driverBack(380, 1560, 1.25);
      for (const sd of [-1, 1]) { const sx = 380 + sd * 150, sy = 1555, hx = 380 + sd * 246, hy = 1410; ctx.fillStyle = '#2E3C58'; ctx.beginPath(); ctx.moveTo(sx - 34, sy); ctx.lineTo(sx + 34, sy); ctx.lineTo(hx + 20, hy + 30); ctx.lineTo(hx - 20, hy + 30); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lerp(sx, hx, 0.5) - 14, lerp(sy, hy, 0.5)); ctx.lineTo(lerp(sx, hx, 0.5) + 14, lerp(sy, hy, 0.5) - 6); ctx.stroke(); // a sleeve fold
        ctx.fillStyle = '#A8704E'; ctx.beginPath(); ctx.ellipse(hx, hy + 6, 30, 26, 0, 0, TAU); ctx.fill(); // the back of the hand over the rim; fingers wrap behind it
        ctx.strokeStyle = '#8A5A3E'; ctx.lineWidth = 3; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(hx - 18 + k * 12, hy - 12, 6, Math.PI, 0); ctx.stroke(); } // knuckles
        ctx.fillStyle = '#B87A58'; ctx.beginPath(); ctx.ellipse(hx - sd * 22, hy + 14, 9, 16, sd * 0.6, 0, TAU); ctx.fill(); } // thumb on the near side
    });
    film(lt, false); scrim(0.75);
    return rise((t - at('L4:توصلك')) / 0.4, card(C.good, ICON.shield, 'انت بأمان'), center(600));
  }

  // ---------------------------------------------------------------- 6. twist: a wide plain at dusk, the storm far off, a bolt lands 16 km away
  const PLAIN = layer(2600, 1400, g => {
    const sg = g.createLinearGradient(0, 0, 2600, 0); sg.addColorStop(0, '#141826'); sg.addColorStop(0.55, '#2A3A5A'); sg.addColorStop(1, '#4A6A9A'); g.fillStyle = sg; g.fillRect(0, 0, 2600, 1400);
    const r = rng(14); for (let i = 0; i < 24; i++) { const x = r() * 900, y = 100 + r() * 500, s = 200 + r() * 300; const cg = g.createRadialGradient(x, y, 0, x, y, s); cg.addColorStop(0, 'rgba(30,34,50,1)'); cg.addColorStop(1, 'rgba(30,34,50,0)'); g.fillStyle = cg; g.fillRect(x - s, y - s, 2 * s, 2 * s); }
    g.fillStyle = 'rgba(30,34,50,.9)'; g.beginPath(); g.moveTo(0, 180); g.quadraticCurveTo(700, 40, 1150, 200); g.quadraticCurveTo(800, 320, 0, 420); g.fill(); // the anvil top spreading right
    g.fillStyle = 'rgba(120,140,170,.18)'; for (let i = 0; i < 40; i++) { const x = 60 + r() * 700; g.fillRect(x, 500, 3, 700); } // rain curtain under the storm
    g.fillStyle = 'rgba(255,240,220,.6)'; for (let i = 0; i < 30; i++) g.fillRect(1400 + r() * 1100, 80 + r() * 500, 3, 3); // first stars over the clear side
  });
  function far(lt, t) {
    const tn = at('L5:16') - at('L5'), te = at('L5:العاصفة') - at('L5');
    const k0 = { x: 800, y: 1150, z: 0.72 }, c = camera([k0, { t: Math.max(0.6, tn - 0.2), x: 1000, y: 1130, z: 0.6 }, { t: Math.max(tn + 0.8, te), x: 1200, y: 1180, z: 0.62 }, { t: te + 2.4, x: 1250, y: 1200, z: 0.68 }], lt);
    const f = flashAt(t, [at('L5:العاصفة') - 0.05]);
    ctx.fillStyle = '#0E1220'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.8), () => { const tg = ctx.createLinearGradient(0, -900, 0, 320); tg.addColorStop(0, '#0A0C16'); tg.addColorStop(1, '#141826'); ctx.fillStyle = tg; ctx.fillRect(-1400, -900, 5200, 1230); ctx.drawImage(PLAIN, -200, 300); });
    withCam(c, () => {
      const gg = ctx.createLinearGradient(0, 1500, 0, 2400); gg.addColorStop(0, '#20261C'); gg.addColorStop(1, '#0E120C'); ctx.fillStyle = gg; ctx.fillRect(-1200, 1500, 4400, 1000); // the plain
      ctx.fillStyle = '#2A3020'; for (let i = 0; i < 60; i++) { const r = rng(400 + i); ctx.fillRect(-1200 + r() * 4400, 1500 + r() * 600, 30 + r() * 60, 4); }
      // a person standing at the clear edge (back view, small), a contact shadow
      figure(1950, 1560, 0.6, { col: ['#3A4A6A', '#22304A'] });
      // the distance arrow from the storm to the person
      const qa = E.out(clamp((t - at('L5:16') + 0.3) / 0.8)); if (qa > 0) { const x1 = lerp(500, 1890, qa); ctx.strokeStyle = 'rgba(255,93,108,.95)'; ctx.lineWidth = 10; ctx.setLineDash([30, 18]); ctx.beginPath(); ctx.moveTo(500, 1640); ctx.lineTo(x1, 1640); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = 'rgba(255,93,108,.95)'; ctx.beginPath(); ctx.moveTo(x1 + 30, 1640); ctx.lineTo(x1 - 10, 1615); ctx.lineTo(x1 - 10, 1665); ctx.fill(); }
      // the bolt out of the blue near the person
      const qb = clamp((t - at('L5:العاصفة') + 0.06) / 0.06) * (1 - clamp((t - at('L5:العاصفة') - 0.45) / 0.4)); bolt(1500, 1130, 1880, 1560, 77, qb, 9);
      if (qb > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(1880, 1560, 300, 'rgba(220,235,255,A)', 0.7 * qb); ctx.restore(); }
    });
    if (f > 0) { ctx.fillStyle = `rgba(220,230,255,${0.2 * f})`; ctx.fillRect(0, 0, W, H); }
    film(lt, false); scrim(0.75);
    // the number: counts up and lands on 16
    const qn = clamp((t - at('L5:16') + 0.25) / 0.7), n = Math.round(16 * E.expo(qn));
    return rise((t - at('L5:16') + 0.25) / 0.4, `<div style="direction:rtl;text-align:center;font-weight:900;color:${C.bad};text-shadow:0 0 50px ${C.bad}88"><div style="font-size:56px;color:#fff">أبعد من</div><div style="font-size:220px;line-height:1">${num(n)} كم</div></div>`, 'position:absolute;left:0;right:0;top:560px');
  }

  // ---------------------------------------------------------------- 7. a house in the rain: someone walks in through the lit door
  function house(lt, t) {
    const tb = at('L6:لبناية') - at('L6'), ts = at('L6:سيارة') - at('L6');
    const k0 = { x: 620, y: 1150, z: 0.82 }, c = camera([k0, { t: Math.max(0.6, tb), x: 600, y: 1130, z: 0.95 }, { t: Math.max(tb + 0.7, ts + 0.3), x: 560, y: 1160, z: 0.88 }, { t: ts + 2.4, x: 580, y: 1150, z: 0.92 }], lt);
    const f = flashAt(t, [at('L6:الرعد') - 0.3]);
    const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, '#070A14'); sg.addColorStop(1, '#161C2C'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    if (f > 0) { ctx.fillStyle = `rgba(150,170,220,${0.4 * f})`; ctx.fillRect(0, 0, W, H); }
    const qw = clamp((t - at('L6:لبناية') + 0.6) / 1.6);
    withCam(c, () => {
      ctx.fillStyle = '#12161E'; ctx.fillRect(-800, 1560, 2700, 800); ctx.fillStyle = '#1C2230'; ctx.fillRect(-800, 1560, 2700, 18);
      // the house: a beige brick front, a flat roof parapet, a lit door and two windows
      const hg = ctx.createLinearGradient(0, 640, 0, 1560); hg.addColorStop(0, '#8A7A62'); hg.addColorStop(1, '#5A4E40'); ctx.fillStyle = hg; ctx.fillRect(140, 640, 960, 920);
      ctx.fillStyle = '#4A4034'; ctx.fillRect(120, 620, 1000, 40); { const r = rng(31); ctx.fillStyle = 'rgba(0,0,0,.07)'; for (let i = 0; i < 70; i++) ctx.fillRect(140 + r() * 940, 660 + r() * 880, 30 + r() * 60, 3); } ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(140, 1520, 960, 40); // plaster texture, a dark plinth
      ctx.strokeStyle = '#2A2A30'; ctx.lineWidth = 8; for (let x = -300; x < 120; x += 40) { ctx.beginPath(); ctx.moveTo(x, 1320); ctx.lineTo(x, 1560); ctx.stroke(); } ctx.fillStyle = '#2A2A30'; ctx.fillRect(-300, 1310, 420, 16); // a metal garden gate
      for (const wx of [220, 820]) { ctx.fillStyle = '#FFB866'; ctx.shadowColor = '#FFB866'; ctx.shadowBlur = 40; ctx.fillRect(wx, 820, 200, 240); ctx.shadowBlur = 0; ctx.strokeStyle = '#2A241E'; ctx.lineWidth = 14; ctx.strokeRect(wx, 820, 200, 240); ctx.beginPath(); ctx.moveTo(wx + 100, 820); ctx.lineTo(wx + 100, 1060); ctx.stroke(); }
      ctx.fillStyle = '#FFD08A'; ctx.shadowColor = '#FFC070'; ctx.shadowBlur = 60; ctx.fillRect(520, 1160, 200, 400); ctx.shadowBlur = 0; ctx.fillStyle = '#5A3A24'; ctx.beginPath(); ctx.moveTo(520, 1160); ctx.lineTo(560, 1180); ctx.lineTo(560, 1540); ctx.lineTo(520, 1560); ctx.fill(); // the open door leaf
      ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 585, 1080, 70, 60, 10); ctx.fill(); kreti(620, 1110, 48, 1); // the door plaque
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(620, 1500, 380, 'rgba(255,200,130,A)', 0.3); ctx.restore();
      // a person walking from the street to the door (back view), umbrella-less, shoulders hunched in the rain
      const px = lerp(80, 610, E.inout(qw)), py = lerp(1700, 1555, E.inout(qw)), sc = lerp(1.15, 0.9, qw), step = Math.sin(lt * 9) * (qw < 1 ? 1 : 0);
      ctx.save(); ctx.globalAlpha = 1 - clamp((qw - 0.94) / 0.06); figure(px, py, sc, { step }); ctx.restore();
      rain(lt, 1, 9, 0.12);
    });
    film(lt, true); scrim(0.75);
    return '';
  }

  // ---------------------------------------------------------------- 8. inside the car door: the window closes, the metal by the handle stays untouched
  function door(lt, t) {
    const tw = at('L7:الشبابيك') - at('L7'), tl = at('L7:تلمس') - at('L7');
    const k0 = { x: 550, y: 1000, z: 1.05 }, c = camera([k0, { t: Math.max(0.5, tw + 0.4), x: 550, y: 940, z: 1.0 }, { t: Math.max(tw + 1.2, tl), x: 620, y: 1260, z: 1.2 }, { t: tl + 2.4, x: 620, y: 1280, z: 1.28 }], lt);
    const f = flashAt(t, [at('L7') + 0.3]);
    ctx.fillStyle = '#08090E'; ctx.fillRect(0, 0, W, H);
    const qw = E.inout(clamp((t - at('L7:الشبابيك') + 0.2) / 1.3)), qm = E.out(clamp((t - at('L7:تلمس') + 0.1) / 0.5));
    withCam(c, () => {
      // outside through the window: a rainy street, a lamp
      ctx.save(); ctx.beginPath(); ctx.moveTo(100, 560); ctx.lineTo(1000, 560); ctx.lineTo(1000, 1120); ctx.lineTo(100, 1120); ctx.closePath(); ctx.clip();
      const sg = ctx.createLinearGradient(0, 560, 0, 1120); sg.addColorStop(0, `rgb(${20 + 120 * f},${26 + 130 * f},${44 + 150 * f})`); sg.addColorStop(1, '#202634'); ctx.fillStyle = sg; ctx.fillRect(100, 560, 900, 560);
      ctx.fillStyle = '#0E1018'; ctx.fillRect(100, 900, 900, 220); ctx.fillStyle = '#2A2E3A'; ctx.fillRect(700, 640, 12, 260); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(706, 640, 160, 'rgba(255,200,130,A)', 0.5); ctx.restore();
      rain(lt, 1.2, 12, 0.1, [100, 560, 1000, 1120]);
      // the glass rising from the door
      const gy = lerp(1120, 560, qw); const gg = ctx.createLinearGradient(0, gy, 0, 1120); gg.addColorStop(0, 'rgba(160,190,230,.35)'); gg.addColorStop(1, 'rgba(120,150,200,.2)'); ctx.fillStyle = gg; ctx.fillRect(100, gy, 900, 1120 - gy);
      ctx.strokeStyle = 'rgba(220,235,255,.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(100, gy); ctx.lineTo(1000, gy); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(200, gy + 20); ctx.lineTo(300, gy + 20); ctx.lineTo(220, gy + 220); ctx.lineTo(120, gy + 220); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 26; i++) { const r = rng(90 + i), x = 120 + r() * 860, y = 580 + ((r() * 520 + lt * 60) % 520); if (y > gy) { ctx.fillStyle = 'rgba(210,225,245,.45)'; ctx.beginPath(); ctx.ellipse(x, y, 5, 8, 0, 0, TAU); ctx.fill(); } }
      ctx.restore();
      // the window frame and the door panel: fabric, an arm rest, the metal handle and window switch
      ctx.strokeStyle = '#1A1C24'; ctx.lineWidth = 40; ctx.strokeRect(80, 540, 940, 600);
      const dg = ctx.createLinearGradient(0, 1140, 0, 1900); dg.addColorStop(0, '#2A2E3A'); dg.addColorStop(1, '#14161E'); ctx.fillStyle = dg; ctx.fillRect(-100, 1140, 1300, 800);
      ctx.fillStyle = '#3A3E4C'; rr(ctx, 80, 1180, 940, 40, 18); ctx.fill(); // the sill trim
      ctx.fillStyle = '#22252F'; rr(ctx, 120, 1300, 860, 330, 40); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 3; for (let y = 1330; y < 1620; y += 24) { ctx.beginPath(); ctx.moveTo(150, y); ctx.lineTo(950, y); ctx.stroke(); } // fabric
      ctx.fillStyle = '#30343F'; rr(ctx, 200, 1500, 560, 90, 40); ctx.fill(); // arm rest
      ctx.fillStyle = qw > 0 && qw < 1 ? '#7CF29A' : '#4A4E5A'; rr(ctx, 260, 1515, 80, 46, 12); ctx.fill(); // the window switch lights while it moves
      // the metal handle and its trim: glows red when the line says don't touch
      ctx.fillStyle = '#9AA0AC'; rr(ctx, 600, 1240, 240, 54, 26); ctx.fill(); ctx.fillStyle = '#C8CCD4'; rr(ctx, 620, 1252, 200, 22, 11); ctx.fill();
      if (qm > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = C.bad; ctx.shadowBlur = 40; ctx.strokeStyle = `rgba(255,93,108,${qm})`; ctx.lineWidth = 8; rr(ctx, 590, 1230, 260, 74, 34); ctx.stroke(); ctx.restore(); }
    });
    film(lt, false); scrim(0.75);
    return rise((t - at('L7:الشبابيك')) / 0.4, card(C.good, WIN, 'سد الشبابيك'), center(580)) + rise((t - at('L7:تلمس')) / 0.4, card(C.bad, NOHAND, 'لا تلمس الحديد'), center(1580));
  }

  // ---------------------------------------------------------------- 9. a lone tree in an open field, struck at the top
  function tree(lt, t) {
    const tt = at('L8:شجرة') - at('L8'), th = at('L8:أعلى') - at('L8');
    const k0 = { x: 540, y: 1300, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, tt + 0.3), x: 600, y: 1240, z: 0.9 }, { t: Math.max(tt + 1, th - 0.2), x: 640, y: 1000, z: 0.82 }, { t: th + 0.3, x: 620, y: 1020, z: 0.95 }, { t: th + 2.4, x: 600, y: 1100, z: 0.9 }], lt);
    const f = flashAt(t, [at('L8') + 0.03, at('L8:أعلى') - 0.05]);
    const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, `rgb(${10 + 110 * f},${12 + 120 * f},${24 + 150 * f})`); sg.addColorStop(1, '#1A2030'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, { x: 540, y: 1300, z: 1 }, 0.3), () => { const r = rng(52); for (let i = 0; i < 22; i++) { const x = -400 + r() * 1900, y = 120 + r() * 320, sz = 220 + r() * 240; const cg = ctx.createRadialGradient(x, y, 0, x, y, sz); cg.addColorStop(0, `rgba(${40 + 120 * f},${46 + 120 * f},${66 + 140 * f},.95)`); cg.addColorStop(1, 'rgba(30,34,50,0)'); ctx.fillStyle = cg; ctx.fillRect(x - sz, y - sz, 2 * sz, 2 * sz); } }); // the storm cloud band
    withCam(c, () => {
      ctx.fillStyle = '#121810'; ctx.beginPath(); ctx.moveTo(-800, 1560); ctx.quadraticCurveTo(540, 1480, 1900, 1560); ctx.lineTo(1900, 2400); ctx.lineTo(-800, 2400); ctx.fill();
      { const r = rng(44); for (let i = 0; i < 14; i++) { const x = -700 + i * 90; ctx.fillStyle = '#20180E'; ctx.fillRect(x, 1470, 10, 90); } ctx.fillRect(-700, 1490, 1260, 6); ctx.fillStyle = '#18201A'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(900 + r() * 900, 1550, 50 + r() * 40, 34, 0, Math.PI, 0); ctx.fill(); } // a fence and low shrubs
        ctx.fillStyle = '#141820'; ctx.fillRect(1250, 1440, 260, 120); ctx.beginPath(); ctx.moveTo(1230, 1440); ctx.lineTo(1380, 1380); ctx.lineTo(1530, 1440); ctx.fill(); ctx.fillStyle = 'rgba(255,190,110,.6)'; ctx.fillRect(1300, 1470, 30, 30); } // a low farmhouse far right
      ctx.fillStyle = '#1A2216'; for (let i = 0; i < 80; i++) { const r = rng(600 + i); ctx.fillRect(-800 + r() * 2700, 1540 + r() * 500, 4, 18 + r() * 20); }
      // the tree: a trunk, branches, a crown of leaf clusters (a eucalyptus-like silhouette)
      ctx.fillStyle = '#1A140E'; ctx.beginPath(); ctx.moveTo(600, 1540); ctx.lineTo(640, 1540); ctx.lineTo(630, 1100); ctx.lineTo(612, 1100); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#1A140E'; ctx.lineWidth = 16; for (const [a, l] of [[-2.2, 240], [-1.0, 260], [-1.6, 300], [-2.6, 180], [-0.5, 180]]) { ctx.beginPath(); ctx.moveTo(620, 1120); ctx.lineTo(620 + Math.cos(a) * l, 1120 + Math.sin(a) * l); ctx.stroke(); }
      const r = rng(70); for (let i = 0; i < 40; i++) { const a = -Math.PI * (0.05 + r() * 0.9), d = 120 + r() * 220; const x = 620 + Math.cos(a) * d * 1.3, y = 960 + Math.sin(a) * d * 0.9; ctx.fillStyle = `rgba(${22 + 40 * f},${34 + 50 * f},${22 + 40 * f},1)`; ctx.beginPath(); ctx.ellipse(x, y, 90, 64, r(), 0, TAU); ctx.fill(); }
      const qb = clamp((t - at('L8:أعلى') + 0.06) / 0.06) * (1 - clamp((t - at('L8:أعلى') - 0.5) / 0.4)); bolt(500, -200, 620, 700, 91, qb, 12);
      if (qb > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(620, 700, 360, 'rgba(220,235,255,A)', 0.8 * qb); ctx.restore(); }
      // the tallest point: a small marker on the crown, a dashed line to the field
      rain(lt, 0.7, 15);
    });
    if (f > 0) { ctx.fillStyle = `rgba(220,230,255,${0.25 * f})`; ctx.fillRect(0, 0, W, H); }
    film(lt, false); scrim(0.75);
    return rise((t - at('L8:شجرة')) / 0.4, card(C.bad, TREE, 'لا توكف تحت شجرة وحدها'), center(1560));
  }

  // ---------------------------------------------------------------- 10. the road again, the car safe, end card
  function end(lt, t) {
    const tk = at('L9:كريتيفيا') - at('L9'); const k0 = { x: 760, y: 1380, z: 1.6 }, c = camera([k0, { t: Math.max(0.6, tk - 0.4), x: 640, y: 1250, z: 1.0 }, { t: tk + 3, x: 900, y: 1240, z: 0.94 }], lt);
    const f = 0; backdrop(c, k0, lt, f);
    withCam(c, () => { road(lt); puddleShine(c, f); car(540, GROUND, 1, { lt, flash: f, driver: true }); rain(lt, 1, 2); });
    dim(clamp((t - at('L9:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, false); scrim(0.7);
    return endCard((t - at('L9:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipU' }, draw: height },
    { from: 'L2', enter: { type: 'morph' }, draw: shell },
    { from: 'L3', enter: { type: 'zoom', x: 560, y: 870 }, draw: current },
    { from: 'L4', enter: { type: 'iris', x: 590, y: 790, color: 'rgba(189,239,255,A)' }, draw: cabin },
    { from: 'L5', enter: { type: 'dip' }, draw: far },
    { from: 'L6', enter: { type: 'reveal', x: 620, y: 1350 }, draw: house },
    { from: 'L7', enter: { type: 'whipR' }, draw: door },
    { from: 'L8', enter: { type: 'cut' }, draw: tree },
    { from: 'L9', enter: { type: 'pull', x: 540, y: 1300 }, draw: end }
  ];
})();
