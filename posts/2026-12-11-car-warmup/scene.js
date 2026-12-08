// Reel: you do not need to idle a modern car for 15 minutes to warm it up in the cold. Old carburettor cars could not adjust
// the fuel to the cold and needed a warm-up (AAA Northeast "How long should you warm up your car"; Motor1 "No, you don't
// actually need to warm up your car"; Scientific American "Taking a look at winter car idling"). Fuel injection uses sensors to
// set the fuel for the temperature (Motor1; Scientific American). The oil reaches the whole engine in about 20-30 s (AAA).
// Twist: the engine warms faster when driven gently than when idling (EPA/DOE via Scientific American; Motor1); long idling
// only wastes fuel and adds emissions (Scientific American). Tips: start, put the belt on, drive off gently, no hard
// acceleration for the first minutes, clear the windscreen (AAA; Motor1; Scientific American).
// Trend: the polar cold wave over Iraq from 8 Dec 2026 (Shafaq News, 5 Dec 2026: very cold mornings, frost possible).
// Worlds: a frosty Baghdad street at dawn, a car idling, a stopwatch runs to 15:00 → whipU: the sky and the rooftops, every car
// puffing → zoom into the hood: an old carburettor (sepia blueprint), fat fuel drops that do not mix → morph: an old boxy car in
// sepia coughs and stalls → cut: a modern cutaway, the injector's fine mist and a temperature sensor → iris: the oil cap, oil
// races through the engine, 30 s → whipR: split, idling vs driving, two temperature gauges → dip: the fuel gauge falls, smoke →
// reveal: sunrise, the driver belts up, the car rolls → whipL: inside, the windscreen clears from the bottom, the rev needle
// stays low → pull: the street at sunrise, end card.
// Kreti: a sticker on the car's rear side window, a badge on the engine cover, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const TAU = Math.PI * 2;
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }).concat((() => { const l = keys[keys.length - 1]; return [{ t: Math.max(prev + 0.5, (l.t || 0) + 3), x: l.x + 45, y: l.y - 15, z: l.z * 1.07, ease: E.inout }]; })()), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { if (a <= 0) return; ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620); };
  const kreti = (x, y, s, a = 0.95) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const big = (txt, col, size = 110) => `<div style="direction:rtl;font-weight:900;font-size:${size}px;line-height:1.1;color:${col};text-shadow:0 0 50px ${col}88,0 4px 16px rgba(0,0,0,.7);text-align:center">${txt}</div>`;
  const SNOW = 'M12 2 V22 M3.5 7 L20.5 17 M3.5 17 L20.5 7 M9 3.5 L12 6 L15 3.5 M9 20.5 L12 18 L15 20.5';
  const SLOW = 'M4 16 a8 8 0 1 1 16 0 M12 16 L8 11 M3 20 H21';
  const BELT = 'M6 3 L18 21 M13 14 H20 V19 H13 Z M3 21 H10';
  const KEY = 'M8 15 a4 4 0 1 1 0.01 0 M11 12 L20 3 M16 7 L19 10 M14 9 L16 11';
  const WIPE = 'M3 18 Q12 6 21 18 M12 18 L17 9';
  const X = 'M6 6 L18 18 M18 6 L6 18';

  const ROADY = 1560, WALL = 1380;

  // ---------------------------------------------------------------- the sky at a frosty dawn, and the Baghdad houses
  const SKY = layer(3600, 1500, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1500); sg.addColorStop(0, '#0A1028'); sg.addColorStop(0.45, '#22305C'); sg.addColorStop(0.75, '#5A6690'); sg.addColorStop(0.9, '#B49AAE'); sg.addColorStop(1, '#E0B0A0'); g.fillStyle = sg; g.fillRect(0, 0, 3600, 1500);
    const r = rng(17); for (let i = 0; i < 110; i++) { g.fillStyle = `rgba(230,240,255,${(0.12 + r() * 0.45) * (1 - i / 130)})`; g.fillRect(r() * 3600, r() * 700, 2, 2); }
    for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(200,170,190,.10)'; g.beginPath(); g.ellipse(300 + k * 720, 900 + (k % 2) * 80, 420, 40, 0, 0, TAU); g.fill(); }
  });
  const HOUSES = layer(3600, 900, g => { // bottom of the layer = the wall line; two-storey brick houses with flat roofs and tanks
    const r = rng(23); let x = -10;
    while (x < 3600) {
      const w = 380 + r() * 260, h = 420 + r() * 260, tone = ['#6A5040', '#5E4A3E', '#74584A', '#584438'][Math.floor(r() * 4)];
      g.fillStyle = tone; g.fillRect(x, 900 - h, w, h);
      g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 2; for (let yy = 900 - h + 18; yy < 900; yy += 22) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, 900 - h, w, 16); g.fillStyle = '#3E3028'; g.fillRect(x - 8, 900 - h - 26, w + 16, 26); // the roof parapet
      // a water tank and a dish on the roof
      g.fillStyle = '#8A8E96'; rr(g, x + w * 0.62, 900 - h - 110, 90, 84, 10); g.fill(); g.fillStyle = '#5A5E66'; g.fillRect(x + w * 0.62 + 10, 900 - h - 28, 10, 22); g.fillRect(x + w * 0.62 + 70, 900 - h - 28, 10, 22);
      if (r() < 0.6) { g.strokeStyle = '#9AA0AA'; g.lineWidth = 6; g.beginPath(); g.arc(x + w * 0.22, 900 - h - 60, 34, Math.PI * 0.8, Math.PI * 1.9); g.stroke(); g.fillStyle = '#5A5E66'; g.fillRect(x + w * 0.22 - 3, 900 - h - 60, 6, 34); }
      // windows: upper floor with a balcony, lower floor with a gate
      for (let k = 0; k < 2; k++) { const wx = x + 50 + k * (w - 190); const wy = 900 - h + 70; g.fillStyle = r() < 0.45 ? '#FFC27A' : '#1A1C28'; g.fillRect(wx, wy, 90, 120); g.strokeStyle = '#2A2018'; g.lineWidth = 6; g.strokeRect(wx, wy, 90, 120); g.beginPath(); g.moveTo(wx + 45, wy); g.lineTo(wx + 45, wy + 120); g.stroke(); }
      g.fillStyle = '#3A2E26'; g.fillRect(x + 30, 900 - h + 200, w - 60, 14); for (let bx = x + 36; bx < x + w - 36; bx += 22) g.fillRect(bx, 900 - h + 214, 6, 60); g.fillRect(x + 30, 900 - h + 270, w - 60, 8);
      g.fillStyle = '#2A2A34'; rr(g, x + w * 0.5 - 70, 900 - 250, 140, 250, 10); g.fill(); g.strokeStyle = '#46464F'; g.lineWidth = 4; for (let gx = x + w * 0.5 - 56; gx < x + w * 0.5 + 60; gx += 24) { g.beginPath(); g.moveTo(gx, 900 - 240); g.lineTo(gx, 900); g.stroke(); }
      x += w + 20 + r() * 40;
    }
    // palms in front of some houses
    for (const px of [520, 1640, 2700]) { g.strokeStyle = '#2E2418'; g.lineWidth = 22; g.beginPath(); g.moveTo(px, 900); g.quadraticCurveTo(px + 30, 600, px + 10, 300); g.stroke(); g.fillStyle = '#26382A'; for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.42; g.beginPath(); g.ellipse(px + 10 + Math.cos(a) * 120, 320 + Math.sin(a) * 60, 140, 22, a, 0, TAU); g.fill(); } }
    // the generator wires across the street
    g.strokeStyle = 'rgba(20,20,26,.8)'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(0, 180 + k * 26); g.quadraticCurveTo(1800, 330 + k * 30, 3600, 150 + k * 22); g.stroke(); }
  });
  const GRID = layer(1200, 2000, g => { g.fillStyle = '#1E1810'; g.fillRect(0, 0, 1200, 2000); g.strokeStyle = 'rgba(230,200,150,.10)'; g.lineWidth = 2; for (let x = 0; x <= 1200; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2000); g.stroke(); } for (let y = 0; y <= 2000; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1200, y); g.stroke(); } });

  function frostAir(lt, a, seed = 5) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < 50; i++) { const sp = 20 + r() * 40, x = (r() * W + Math.sin(lt * 0.7 + i) * 30 + lt * 18) % W, y = (r() * H + lt * sp) % H; ctx.fillStyle = `rgba(210,235,255,${(0.12 + r() * 0.25) * a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2, 0, TAU); ctx.fill(); } }); }
  function sparkles(x0, x1, y, a, seed, lt, n = 40, dy = 10) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, r()), yy = y - r() * dy, tw = 0.5 + 0.5 * Math.sin(lt * (3 + r() * 4) + i); ctx.fillStyle = `rgba(220,245,255,${a * tw * 0.8})`; ctx.beginPath(); ctx.arc(x, yy, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); } }); }
  // exhaust: puffs leave (x, y) to the left and up and grow; k 0..1 strength; dark = sootier
  function exhaust(x, y, lt, k, seed = 3, dark = 0) { if (k <= 0.01) return; const r = rng(seed); for (let i = 0; i < 14; i++) { const ph = (lt * 0.55 + i / 14 + r() * 0.05) % 1, sz = 20 + ph * 150, px = x - ph * 380 - r() * 30, py = y - ph * 260 + Math.sin(lt * 2 + i) * 12; const c = dark ? `rgba(${70 - 30 * dark},${70 - 30 * dark},${76 - 30 * dark},A)` : 'rgba(225,230,240,A)'; glow(px, py, sz, c, k * 0.5 * (1 - ph)); } }

  // ---------------------------------------------------------------- the car (side view, facing right)
  function bodyPath(g) { g.beginPath(); g.moveTo(-440, -70); g.lineTo(-452, -180); g.quadraticCurveTo(-447, -216, -400, -222); g.lineTo(-262, -228); g.lineTo(-182, -342); g.quadraticCurveTo(-162, -362, -122, -362);
    g.lineTo(108, -362); g.quadraticCurveTo(140, -360, 162, -340); g.lineTo(256, -244); g.lineTo(418, -222); g.quadraticCurveTo(456, -212, 456, -172); g.lineTo(452, -84); g.quadraticCurveTo(448, -60, 420, -60); g.lineTo(-420, -60); g.closePath(); }
  function wheel(x, y, rot, old) { ctx.fillStyle = '#0A0A0E'; ctx.beginPath(); ctx.arc(x, y, 74, 0, TAU); ctx.fill(); ctx.fillStyle = '#16161C'; ctx.beginPath(); ctx.arc(x, y, 64, 0, TAU); ctx.fill();
    ctx.fillStyle = old ? '#B8B0A0' : '#8A909C'; ctx.beginPath(); ctx.arc(x, y, 40, 0, TAU); ctx.fill(); ctx.strokeStyle = old ? '#7A7266' : '#4A505C'; ctx.lineWidth = 9; for (let k = 0; k < 5; k++) { const a = rot + k * TAU / 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); ctx.lineTo(x + Math.cos(a) * 38, y + Math.sin(a) * 38); ctx.stroke(); }
    ctx.fillStyle = '#C8CCD4'; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); }
  // o: rot, frost 0..1, belt 0..1 (the belt on the driver), sticker, tilt, lights
  function car(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.tilt) ctx.rotate(o.tilt);
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.filter = 'blur(14px)'; ctx.beginPath(); ctx.ellipse(0, 6, 470, 26, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    const bg = ctx.createLinearGradient(0, -362, 0, -60); bg.addColorStop(0, '#1E3A5A'); bg.addColorStop(0.45, '#2C5682'); bg.addColorStop(0.5, '#4A7AAA'); bg.addColorStop(0.56, '#24486E'); bg.addColorStop(1, '#10223A');
    ctx.fillStyle = bg; bodyPath(ctx); ctx.fill();
    ctx.fillStyle = '#08080C'; for (const wx of [-280, 290]) { ctx.beginPath(); ctx.arc(wx, -70, 92, Math.PI, 0); ctx.fill(); }
    const wg = ctx.createLinearGradient(0, -340, 0, -240); wg.addColorStop(0, '#5A6A92'); wg.addColorStop(1, '#141A28'); ctx.fillStyle = wg;
    const rearW = () => { ctx.beginPath(); ctx.moveTo(-222, -244); ctx.lineTo(-160, -332); ctx.lineTo(-14, -332); ctx.lineTo(-14, -244); ctx.closePath(); };
    const frontW = () => { ctx.beginPath(); ctx.moveTo(6, -332); ctx.lineTo(112, -332); ctx.quadraticCurveTo(134, -328, 148, -314); ctx.lineTo(222, -244); ctx.lineTo(6, -244); ctx.closePath(); };
    rearW(); ctx.fill(); frontW(); ctx.fill();
    ctx.fillStyle = '#0A0C12'; ctx.beginPath(); ctx.ellipse(70, -292, 32, 38, 0, 0, TAU); ctx.fill(); ctx.fillRect(32, -262, 80, 18); // the driver's head
    if (o.belt > 0) { ctx.save(); frontW(); ctx.clip(); ctx.strokeStyle = '#7A7A84'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(18, -330); ctx.lineTo(lerp(18, 120, o.belt), lerp(-330, -244, o.belt)); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(-150, -326); ctx.lineTo(-110, -326); ctx.lineTo(-170, -250); ctx.lineTo(-200, -250); ctx.closePath(); ctx.fill();
    if (o.frost > 0) { ctx.save(); ctx.globalAlpha = o.frost; ctx.fillStyle = 'rgba(225,238,250,.82)'; rearW(); ctx.fill(); frontW(); ctx.fill(); ctx.fillStyle = 'rgba(230,240,252,.5)'; ctx.fillRect(-440, -228, 880, 6); ctx.restore(); }
    ctx.strokeStyle = '#0C1A2C'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, -340); ctx.lineTo(-4, -70); ctx.stroke(); ctx.beginPath(); ctx.moveTo(250, -230); ctx.lineTo(250, -84); ctx.stroke();
    ctx.fillStyle = '#C8CCD4'; rr(ctx, 40, -216, 54, 12, 6); ctx.fill(); rr(ctx, -150, -216, 54, 12, 6); ctx.fill();
    const li = o.lights === undefined ? 1 : o.lights;
    ctx.fillStyle = '#FFE8A0'; ctx.shadowColor = '#FFE8A0'; ctx.shadowBlur = 30 * li; rr(ctx, 420, -196, 34, 26, 8); ctx.fill();
    ctx.fillStyle = li > 0.3 ? '#E02A2A' : '#8A1E1E'; ctx.shadowColor = '#FF3A3A'; ctx.shadowBlur = 16 * li; rr(ctx, -452, -196, 22, 30, 6); ctx.fill(); ctx.shadowBlur = 0;
    add(() => glow(600, -160, 300, 'rgba(255,230,160,A)', 0.2 * li));
    ctx.fillStyle = '#2A2A30'; rr(ctx, -470, -98, 40, 18, 6); ctx.fill(); // the exhaust pipe
    if (o.sticker !== false) { ctx.fillStyle = 'rgba(16,12,26,.88)'; rr(ctx, -112, -318, 64, 64, 12); ctx.fill(); kreti(-80, -286, 52, 1); }
    wheel(-280, -70, o.rot || 0); wheel(290, -70, o.rot || 0);
    ctx.restore(); }
  // an old boxy saloon (1980s), sepia; shake 0..1
  function oldCar(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.shake) ctx.translate(Math.sin(o.t * 60) * 5 * o.shake, Math.cos(o.t * 47) * 4 * o.shake);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.filter = 'blur(14px)'; ctx.beginPath(); ctx.ellipse(0, 6, 470, 24, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    const bg = ctx.createLinearGradient(0, -330, 0, -60); bg.addColorStop(0, '#8A7458'); bg.addColorStop(0.5, '#C8A878'); bg.addColorStop(0.55, '#9A8060'); bg.addColorStop(1, '#4A3A28'); ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(-460, -70); ctx.lineTo(-460, -200); ctx.lineTo(-250, -206); ctx.lineTo(-200, -320); ctx.lineTo(140, -320); ctx.lineTo(220, -210); ctx.lineTo(460, -200); ctx.lineTo(460, -70); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2A241C'; ctx.beginPath(); ctx.moveTo(-226, -214); ctx.lineTo(-186, -304); ctx.lineTo(-20, -304); ctx.lineTo(-20, -214); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, -304); ctx.lineTo(130, -304); ctx.lineTo(194, -214); ctx.lineTo(0, -214); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#D8C8A8'; ctx.fillRect(-466, -110, 932, 16); ctx.fillStyle = '#E8D8B0'; rr(ctx, 430, -180, 34, 40, 6); ctx.fill(); ctx.fillStyle = '#9A3A2A'; rr(ctx, -466, -186, 22, 40, 6); ctx.fill();
    ctx.fillStyle = '#08080C'; for (const wx of [-290, 290]) { ctx.beginPath(); ctx.arc(wx, -70, 90, Math.PI, 0); ctx.fill(); }
    ctx.fillStyle = '#2A2A30'; rr(ctx, -486, -96, 40, 18, 6); ctx.fill();
    wheel(-290, -70, 0, true); wheel(290, -70, 0, true); ctx.restore(); }

  function street(c, k0, lt, o = {}) {
    const sun = o.sun || 0;
    ctx.fillStyle = '#0A1028'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.25), () => { ctx.drawImage(SKY, -1500, 0); if (sun > 0) add(() => { glow(1300, 1300, 900, 'rgba(255,190,120,A)', 0.45 * sun); glow(1300, 1300, 240, 'rgba(255,230,170,A)', 0.7 * sun); }); });
    withCam(camD(c, k0, 0.7), () => { ctx.drawImage(HOUSES, -1500, WALL - 900); if (o.sepia) { ctx.fillStyle = 'rgba(120,90,50,.25)'; ctx.fillRect(-1500, WALL - 900, 3600, 900); }
      add(() => { for (const lx of [-900, 300, 1500]) glow(lx, WALL - 420, 120, 'rgba(255,190,110,A)', 0.25 * (1 - sun)); }); });
    withCam(c, () => {
      // the pavement with a kerb, then the road; frost on both
      ctx.fillStyle = '#4A4A52'; ctx.fillRect(-2500, WALL, 6000, ROADY - WALL - 60); ctx.fillStyle = '#6A6A72'; ctx.fillRect(-2500, ROADY - 70, 6000, 14);
      ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (let x = -2500; x < 3500; x += 120) { ctx.beginPath(); ctx.moveTo(x, WALL); ctx.lineTo(x - 40, ROADY - 70); ctx.stroke(); }
      const rg = ctx.createLinearGradient(0, ROADY - 56, 0, 2600); rg.addColorStop(0, '#26262E'); rg.addColorStop(1, '#0E0E14'); ctx.fillStyle = rg; ctx.fillRect(-2500, ROADY - 56, 6000, 1600);
      ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let x = -2500; x < 3500; x += 300) ctx.fillRect(x, ROADY + 180, 150, 12);
      if (o.frost !== 0) { ctx.fillStyle = 'rgba(210,230,250,.10)'; ctx.fillRect(-2500, WALL, 6000, ROADY - WALL - 60); sparkles(-1500, 2500, WALL + 60, 0.7, 31, lt, 70, 40); }
      if (o.draw) o.draw();
    });
  }
  const ROT = lt => lt * 9;

  // ---------------------------------------------------------------- 1. hook: a car idles on a frosty dawn street; a stopwatch runs to 15:00
  function hook(lt, t) {
    const tr = at('L0:ربع') - at('L0'), tq = at('L0:قديمة') - at('L0');
    const k0 = { x: 520, y: 1260, z: 0.72 }, c = camera([k0, { t: Math.max(0.8, tr + 0.3), x: 180, y: 1400, z: 1.0 }, { t: Math.max(tr + 1.4, tq - 0.2), x: 260, y: 1380, z: 1.08 }, { t: tq + 0.4, x: 400, y: 1390, z: 1.0, ease: E.out }, { t: tq + 2.4, x: 410, y: 1395, z: 1.02 }], lt);
    street(c, k0, lt, { draw: () => { car(420, ROADY, 0.5, { frost: 1 }); exhaust(420 - 236, ROADY - 44, lt, 1, 3); } });
    frostAir(lt, 0.6); film(lt, false); scrim(0.88);
    const q = E.expo(clamp((t - at('L0:ربع') + 0.2) / Math.max(0.8, at('L0:ساعة') - at('L0:ربع') + 0.6))), secs = Math.round(q * 900), mm = String(Math.floor(secs / 60)).padStart(2, '0'), ss = String(secs % 60).padStart(2, '0');
    const watch = `<div style="display:flex;align-items:center;gap:20px;padding:14px 40px;border-radius:44px;background:rgba(8,10,16,.92);border:3px solid ${C.cool};box-shadow:0 0 40px ${C.cool}44">${iconSvg(C.cool, 70, ICON.clock, 2.4)}<div style="font-weight:900;font-size:84px;color:#fff;font-variant-numeric:tabular-nums;direction:rtl">${num(String(Math.floor(secs / 60)))} دقيقة</div></div>`;
    return rise((t - at('L0:ربع') + 0.2) / 0.4, watch, center(600));
  }
  // ---------------------------------------------------------------- 2. the sky over the rooftops, the cold wave; every parked car puffs
  function sky(lt, t) {
    const tq = at('L1:القطبية') - at('L1'), th = at('L1:ديحمي') - at('L1');
    const k0 = { x: 600, y: 560, z: 0.62 }, c = camera([k0, { t: Math.max(0.7, tq + 0.3), x: 640, y: 700, z: 0.6 }, { t: Math.max(tq + 1.2, th - 0.4), x: 700, y: 1100, z: 0.58 }, { t: th + 0.5, x: 760, y: 1320, z: 0.66, ease: E.out }, { t: th + 2.4, x: 780, y: 1330, z: 0.68 }], lt);
    const qw = E.out(clamp((t - at('L1') + 0.1) / 1.2)), qh = E.out(clamp((t - at('L1:ديحمي') + 0.2) / 0.8));
    street(c, k0, lt, { draw: () => { for (const [cx, sd] of [[-500, 4], [380, 5], [1300, 6], [2100, 7]]) { car(cx, ROADY, 0.42, { frost: 1, sticker: cx === 380 ? undefined : false, lights: 0.6 }); exhaust(cx - 198, ROADY - 37, lt + sd, 0.35 + 0.65 * qh, sd); } } });
    withCam(camD(c, k0, 0.4), () => add(() => { for (let k = 0; k < 6; k++) { const ph = lt * (0.5 + k * 0.07) + k; ctx.strokeStyle = `rgba(127,224,255,${0.12 * qw})`; ctx.lineWidth = 46 - k * 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, x = -600 + u * 2400 + ((ph * 300) % 400) - 200, y = 200 + k * 130 + u * 380 + Math.sin(u * 6 + ph) * 46; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }));
    frostAir(lt, 0.6 + 0.4 * qw, 9); film(lt, false); scrim(0.88);
    return rise((t - at('L1:القطبية')) / 0.4, card(C.cool, SNOW, 'موجة قطبية'), center(620));
  }
  // ---------------------------------------------------------------- 3. inside an old carburettor (sepia blueprint): fat fuel drops that do not mix with the air
  function carb(lt, t) {
    const tc = at('L2:كاربريتر') - at('L2'), tm = at('L2:الهوى') - at('L2');
    const k0 = { x: 540, y: 1000, z: 0.82 }, c = camera([k0, { t: Math.max(0.7, tc + 0.2), x: 520, y: 1060, z: 0.95 }, { t: Math.max(tc + 1.2, tm - 0.3), x: 560, y: 1200, z: 1.02 }, { t: tm + 0.4, x: 600, y: 1250, z: 1.05, ease: E.out }, { t: tm + 2.4, x: 605, y: 1255, z: 1.07 }], lt);
    const qa = E.out(clamp((t - at('L2:الهوى') + 0.3) / 0.6)), qf = E.out(clamp((t - at('L2:البنزين') + 0.3) / 0.6));
    ctx.fillStyle = '#1E1810'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.6), () => ctx.drawImage(GRID, -60, 0));
    ctx.save(); ctx.beginPath(); ctx.rect(0, 520, W, H); ctx.clip();
    withCam(c, () => {
      const L = '#E8D0A0', S = '#C8A878';
      ctx.lineWidth = 6; ctx.strokeStyle = L; ctx.lineJoin = 'round';
      // the throat: wide at the top, narrow waist (venturi), wide again, into the engine below
      const wall = side => { ctx.beginPath(); ctx.moveTo(540 + side * 240, 560); ctx.bezierCurveTo(540 + side * 240, 820, 540 + side * 110, 900, 540 + side * 110, 1100); ctx.bezierCurveTo(540 + side * 110, 1300, 540 + side * 200, 1380, 540 + side * 200, 1720); ctx.stroke(); };
      ctx.fillStyle = 'rgba(232,208,160,.06)'; ctx.beginPath(); ctx.moveTo(300, 560); ctx.bezierCurveTo(300, 820, 430, 900, 430, 1100); ctx.bezierCurveTo(430, 1300, 340, 1380, 340, 1720); ctx.lineTo(740, 1720); ctx.bezierCurveTo(740, 1380, 650, 1300, 650, 1100); ctx.bezierCurveTo(650, 900, 780, 820, 780, 560); ctx.closePath(); ctx.fill();
      wall(-1); wall(1);
      // the throttle plate (a tilted disc on a shaft) low in the throat
      ctx.save(); ctx.translate(540, 1460); ctx.rotate(-0.5); ctx.fillStyle = S; rr(ctx, -160, -8, 320, 16, 6); ctx.fill(); ctx.restore(); ctx.fillStyle = L; ctx.beginPath(); ctx.arc(540, 1460, 14, 0, TAU); ctx.fill();
      // the float bowl on the right with fuel, a float and the jet tube into the waist
      ctx.strokeStyle = L; rr(ctx, 820, 1020, 230, 360, 20); ctx.stroke();
      ctx.fillStyle = 'rgba(255,162,67,.35)'; ctx.fillRect(826, 1180, 218, 194); add(() => glow(935, 1280, 160, 'rgba(255,162,67,A)', 0.25 * (0.4 + 0.6 * qf)));
      ctx.fillStyle = S; rr(ctx, 860, 1150 + Math.sin(lt * 2) * 6, 150, 50, 20); ctx.fill();
      ctx.strokeStyle = L; ctx.beginPath(); ctx.moveTo(830, 1340); ctx.lineTo(600, 1340); ctx.lineTo(600, 1110); ctx.lineTo(560, 1100); ctx.stroke(); ctx.strokeStyle = 'rgba(255,162,67,.8)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(826, 1340); ctx.lineTo(606, 1340); ctx.lineTo(606, 1116); ctx.stroke();
      // air arrows coming down from the top
      for (let k = 0; k < 3; k++) { const x = 440 + k * 100, u = (lt * 0.7 + k * 0.3) % 1, y = lerp(380, 900, u); ctx.save(); ctx.globalAlpha = (0.3 + 0.7 * qa) * Math.sin(Math.PI * u); ctx.strokeStyle = C.cool; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y - 110); ctx.lineTo(x, y); ctx.moveTo(x - 26, y - 34); ctx.lineTo(x, y); ctx.lineTo(x + 26, y - 34); ctx.stroke(); ctx.restore(); }
      // cold: fat drops leave the jet, fall and stay drops (no mist)
      const r = rng(41); for (let i = 0; i < 12; i++) { const u = (lt * 0.45 + i / 12) % 1, x = 560 - u * 60 + (r() - 0.5) * 90 * u, y = 1110 + u * 560, rad = 14 + r() * 10; ctx.fillStyle = `rgba(255,162,67,${0.85 * (0.4 + 0.6 * qf)})`; ctx.beginPath(); ctx.moveTo(x, y - rad * 1.6); ctx.quadraticCurveTo(x + rad, y, x, y + rad); ctx.quadraticCurveTo(x - rad, y, x, y - rad * 1.6); ctx.fill(); }
      // a frost rim on the outside of the throat
      sparkles(300, 780, 600, 0.6, 51, lt, 40, 40);
    }); ctx.restore();
    film(lt, true); scrim(0.88);
    const [bx, by] = proj(c, 935, 1440), [ax, ay] = proj(c, 880, 760);
    return (t < at('L2:الهوى') - 0.15 ? label(540, 640, 'كاربريتر', C.light, (t - at('L2:كاربريتر')) / 0.4, 'c') : '')
      + label(clamp(ax, 200, 860), clamp(ay, 640, 1500), 'هوى', C.cool, (t - at('L2:الهوى')) / 0.4, 'c')
      + label(clamp(bx, 220, 860), clamp(by, 760, 1660), 'بنزين', C.heat, (t - at('L2:البنزين')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 4. an old boxy car in sepia: it coughs, shakes and stalls
  function stall(lt, t) {
    const tl = at('L3:لازم') - at('L3'), ts = at('L3:تطفى') - at('L3');
    const k0 = { x: 300, y: 1340, z: 0.74 }, c = camera([k0, { t: Math.max(0.7, tl), x: 420, y: 1360, z: 0.8 }, { t: Math.max(tl + 1, ts - 0.2), x: 480, y: 1380, z: 0.86 }, { t: ts + 0.3, x: 380, y: 1420, z: 1.05, ease: E.out }, { t: ts + 2.4, x: 370, y: 1424, z: 1.07 }], lt);
    const off = clamp((t - at('L3:تطفى')) / 0.3), shake = (1 - off) * (0.6 + 0.4 * Math.abs(Math.sin(lt * 3)));
    street(c, k0, lt, { sepia: true, draw: () => { oldCar(450, ROADY, 0.5, { shake, t: lt }); exhaust(450 - 243, ROADY - 44, lt, (1 - off) * (0.6 + 0.4 * Math.abs(Math.sin(lt * 5))), 8, 1); } });
    // the old photo look
    ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(150,110,60,.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    frostAir(lt, 0.4, 13); film(lt, true); scrim(0.88);
    // the rev gauge drops to zero at the stall
    const v = off > 0 ? lerp(0.22, 0, E.out(off)) : 0.18 + 0.08 * Math.sin(lt * 7);
    gauge(540, 1310, 140, v, off > 0.5 ? C.bad : C.gold, 'rev');
    return label(540, 660, 'سيارة قديمة', C.light, (t - at('L3') - 0.1) / 0.4, 'c') + rise((t - at('L3:تطفى') + 0.1) / 0.4, card(C.bad, ICON.warn, 'تطفى بنص الطريق'), center(1480));
  }
  // a dial: v 0..1 across a half circle; kind 'rev' (no letters) or 'temp' (C .. H) or 'fuel' (E .. F)
  function gauge(cx, cy, r, v, col, kind) { ctx.save(); ctx.lineCap = 'round';
    ctx.fillStyle = 'rgba(8,10,16,.9)'; ctx.beginPath(); ctx.arc(cx, cy, r + 30, Math.PI, 0); ctx.lineTo(cx + r + 30, cy + 40); ctx.lineTo(cx - r - 30, cy + 40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.stroke();
    if (kind === 'fuel') { ctx.strokeStyle = 'rgba(255,93,108,.6)'; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI * 1.18); ctx.stroke(); }
    if (kind === 'temp') { ctx.strokeStyle = 'rgba(127,224,255,.5)'; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI * 1.3); ctx.stroke(); }
    ctx.strokeStyle = col; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI + Math.PI * Math.max(0.001, v)); ctx.stroke();
    for (let k = 0; k <= 8; k++) { const a = Math.PI + k * Math.PI / 8; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (r - 32), cy + Math.sin(a) * (r - 32)); ctx.lineTo(cx + Math.cos(a) * (r - 52), cy + Math.sin(a) * (r - 52)); ctx.stroke(); }
    const a = Math.PI + Math.PI * v; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * (r - 40), cy + Math.sin(a) * (r - 40)); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 15, 0, TAU); ctx.fill();
    if (kind === 'temp' || kind === 'fuel') { // small icons at both ends instead of letters
      ctx.strokeStyle = kind === 'temp' ? C.cool : C.bad; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx - r - 4, cy + 26, 9, 0, TAU); ctx.stroke();
      ctx.strokeStyle = kind === 'temp' ? C.heat : C.good; ctx.beginPath(); ctx.arc(cx + r + 4, cy + 26, 9, 0, TAU); ctx.stroke(); ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(cx + r + 4, cy + 26, 5, 0, TAU); ctx.fill(); }
    ctx.restore(); }
  // ---------------------------------------------------------------- engine cutaway (modern): a cylinder, piston, valves, injector, sensor
  function cylinder(lt, o = {}) {
    const steel = '#5A6272', dark = '#2A303C', ph = lt * 2.2, py = 1300 + Math.sin(ph) * 90;
    // block walls
    ctx.fillStyle = '#3A404C'; ctx.fillRect(200, 800, 120, 900); ctx.fillRect(760, 800, 120, 900);
    ctx.fillStyle = '#141820'; ctx.fillRect(320, 800, 440, 900);
    // the head with two ports
    ctx.fillStyle = steel; ctx.beginPath(); ctx.moveTo(200, 800); ctx.lineTo(200, 640); ctx.lineTo(880, 640); ctx.lineTo(880, 800); ctx.lineTo(620, 800); ctx.lineTo(600, 760); ctx.lineTo(480, 760); ctx.lineTo(460, 800); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1A1E28'; ctx.beginPath(); ctx.moveTo(880, 690); ctx.lineTo(700, 690); ctx.quadraticCurveTo(640, 700, 620, 770); ctx.lineTo(660, 790); ctx.quadraticCurveTo(690, 740, 740, 740); ctx.lineTo(880, 740); ctx.closePath(); ctx.fill(); // intake port (right)
    // the piston with rings and the rod
    const pg = ctx.createLinearGradient(320, 0, 760, 0); pg.addColorStop(0, '#7A8292'); pg.addColorStop(0.5, '#AEB6C4'); pg.addColorStop(1, '#6A7282'); ctx.fillStyle = pg; rr(ctx, 330, py, 420, 180, 10); ctx.fill();
    ctx.fillStyle = dark; for (const ry of [24, 48, 72]) ctx.fillRect(330, py + ry, 420, 8);
    ctx.strokeStyle = '#5A6272'; ctx.lineWidth = 60; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, py + 120); ctx.lineTo(540 + Math.cos(ph) * 40, 1760); ctx.stroke();
    // the injector from the upper right, its nozzle in the port
    ctx.save(); ctx.translate(800, 610); ctx.rotate(-0.65); ctx.fillStyle = '#26303E'; rr(ctx, -40, -230, 80, 230, 16); ctx.fill(); ctx.fillStyle = C.good; ctx.globalAlpha = 0.6 + 0.4 * (o.inj || 0); rr(ctx, -40, -230, 80, 40, 12); ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = '#8A94A4'; rr(ctx, -16, 0, 32, 70, 10); ctx.fill(); ctx.restore();
    // the mist: a fine cone of tiny drops from the nozzle down into the port
    if (o.mist > 0) { const r = rng(61), nx = 842, ny = 666; add(() => { for (let i = 0; i < 220; i++) { const u = ((lt * 1.8 + r()) % 1), a = 2.57 + (r() - 0.5) * 0.55, d = 20 + u * 230; ctx.fillStyle = `rgba(255,190,110,${0.8 * o.mist * (1 - u)})`; ctx.beginPath(); ctx.arc(nx + Math.cos(a) * d, ny + Math.sin(a) * d, 2 + r() * 2.5, 0, TAU); ctx.fill(); } glow(nx - 60, ny + 40, 120, 'rgba(255,190,110,A)', 0.25 * o.mist); }); }
    // the sensor on the head with a wire to the control box (ECU) at the top right
    if (o.sensor > 0) { ctx.save(); ctx.globalAlpha = o.sensor; ctx.fillStyle = '#26303E'; rr(ctx, 300, 590, 70, 60, 10); ctx.fill(); add(() => glow(335, 620, 70, 'rgba(124,242,154,A)', 0.5)); ctx.strokeStyle = C.good; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(300, 620); ctx.bezierCurveTo(160, 620, 120, 760, 120, 880); ctx.stroke();
      ctx.fillStyle = '#1C2430'; rr(ctx, 20, 880, 200, 120, 18); ctx.fill(); ctx.strokeStyle = C.good; ctx.lineWidth = 4; rr(ctx, 20, 880, 200, 120, 18); ctx.stroke(); ctx.fillStyle = 'rgba(124,242,154,.5)'; for (let k = 0; k < 5; k++) ctx.fillRect(40 + k * 34, 905, 18, 12); kreti(120, 962, 44, 0.9); ctx.restore(); }
  }
  function injector(lt, t) {
    const tb = at('L4:بخاخات') - at('L4'), ts = at('L4:وحساسات') - at('L4'), tc = at('L4:البرد') - at('L4');
    const k0 = { x: 600, y: 900, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, tb + 0.2), x: 720, y: 780, z: 1.3 }, { t: Math.max(tb + 1.1, ts), x: 420, y: 800, z: 1.05 }, { t: Math.max(ts + 0.9, tc - 0.2), x: 500, y: 900, z: 0.9 }, { t: tc + 2.4, x: 495, y: 910, z: 0.88 }], lt);
    const qm = E.out(clamp((t - at('L4:بخاخات') + 0.2) / 0.5)), qs = E.out(clamp((t - at('L4:وحساسات') + 0.2) / 0.5)), qc = E.out(clamp((t - at('L4:البرد') + 0.2) / 0.5));
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0C1220'); bg.addColorStop(1, '#05070C'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => { ctx.strokeStyle = 'rgba(127,224,255,.06)'; ctx.lineWidth = 2; for (let x = -800; x < 2000; x += 80) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 2400); ctx.stroke(); } for (let y = -400; y < 2400; y += 80) { ctx.beginPath(); ctx.moveTo(-800, y); ctx.lineTo(2000, y); ctx.stroke(); } });
    withCam(c, () => { cylinder(lt, { mist: qm, inj: qm, sensor: qs }); if (qc > 0) sparkles(200, 880, 650, qc, 71, lt, 50, 30); });
    film(lt, false); scrim(0.88);
    const [nx, ny] = proj(c, 760, 880), [sx, sy] = proj(c, 335, 520);
    return label(clamp(nx, 220, 860), clamp(ny, 640, 1650), 'بخاخ', C.good, (t - at('L4:بخاخات')) / 0.4, 'c')
      + label(clamp(sx, 220, 860), clamp(sy, 640, 1650), 'حساس حرارة', C.good, (t - at('L4:وحساسات')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 6. oil races through the engine: about 30 seconds
  function oil(lt, t) {
    const tz = at('L5:30') - at('L5');
    const k0 = { x: 400, y: 1420, z: 1.0 }, c = camera([k0, { t: Math.max(0.7, tz * 0.5), x: 760, y: 1100, z: 0.95 }, { t: Math.max(1.2, tz - 0.3), x: 600, y: 860, z: 0.86 }, { t: tz + 0.3, x: 540, y: 790, z: 0.72, ease: E.out }, { t: tz + 2.6, x: 535, y: 785, z: 0.71 }], lt);
    const q = clamp((t - at('L5') + 0.1) / Math.max(0.8, tz + 0.1)), n = Math.round(lerp(20, 30, E.expo(clamp((t - at('L5:30') + 0.5) / 0.5))));
    ctx.fillStyle = '#080A10'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the engine block in section: four cylinders, the camshaft on top, the crankshaft and the oil pan below
      const bx = 140, bw = 800;
      ctx.fillStyle = '#2E3440'; rr(ctx, bx, 760, bw, 760, 30); ctx.fill(); ctx.fillStyle = '#3A414E'; rr(ctx, bx + 20, 680, bw - 40, 100, 24); ctx.fill();
      for (let k = 0; k < 4; k++) { const cx = bx + 110 + k * 193; ctx.fillStyle = '#12161E'; ctx.fillRect(cx - 70, 800, 140, 420); const py = 980 + Math.sin(lt * 3 + k * Math.PI / 2) * 70; ctx.fillStyle = '#9AA2B0'; rr(ctx, cx - 64, py, 128, 110, 8); ctx.fill(); ctx.strokeStyle = '#6A7282'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, py + 80); ctx.lineTo(cx, 1360); ctx.stroke(); }
      ctx.strokeStyle = '#7A8292'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(bx + 30, 1370); ctx.lineTo(bx + bw - 30, 1370); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx + 40, 730); ctx.lineTo(bx + bw - 40, 730); ctx.stroke();
      ctx.fillStyle = '#242A34'; ctx.beginPath(); ctx.moveTo(bx + 40, 1520); ctx.lineTo(bx + bw - 40, 1520); ctx.lineTo(bx + bw - 120, 1660); ctx.lineTo(bx + 120, 1660); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,162,67,.55)'; ctx.fillRect(bx + 130, 1600, bw - 260, 54); // oil in the pan
      kreti(bx + bw - 90, 1450, 56, 0.8);
      // channels: a path from the pump up the side, along the crank and up to the camshaft
      const path = [[bx + 200, 1620], [bx + 60, 1560], [bx + 60, 1370], [bx + bw - 60, 1370], [bx + bw - 60, 760], [bx + 60, 760], [bx + 60, 1360]];
      let total = 0; const seg = []; for (let i = 1; i < path.length; i++) { const d = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); seg.push(d); total += d; }
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.beginPath(); path.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
      const reach = total * E.inout(q); let acc = 0; ctx.strokeStyle = C.heat; ctx.lineWidth = 16; ctx.shadowColor = C.heat; ctx.shadowBlur = 24; ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]);
      let head = path[0];
      for (let i = 1; i < path.length; i++) { const d = seg[i - 1]; if (acc + d <= reach) { ctx.lineTo(path[i][0], path[i][1]); head = path[i]; acc += d; } else { const u = (reach - acc) / d; head = [lerp(path[i - 1][0], path[i][0], u), lerp(path[i - 1][1], path[i][1], u)]; ctx.lineTo(head[0], head[1]); break; } }
      ctx.stroke(); ctx.shadowBlur = 0; add(() => glow(head[0], head[1], 70, 'rgba(255,190,110,A)', 0.8 * (q < 1 ? 1 : 0.4)));
      // drops reaching each cylinder when the oil passes above it
      for (let k = 0; k < 4; k++) { const cx = bx + 110 + k * 193, need = (seg[0] + seg[1] + seg[2] + seg[3] + (bx + bw - 60 - cx)) / total; if (E.inout(q) > need) { const u = ((lt * 1.2 + k * 0.3) % 1); ctx.fillStyle = `rgba(255,170,80,${0.8 * (1 - u)})`; ctx.beginPath(); ctx.arc(cx, 780 + u * 180, 9, 0, TAU); ctx.fill(); } }
    });
    dim(0.25 * clamp((t - at('L5:30') + 0.4) / 0.5)); film(lt, true); scrim(0.88);
    return rise((t - at('L5:30') + 0.5) / 0.4, big(num(String(n)), C.good, 190), 'position:absolute;left:0;right:0;top:530px') + label(540, 810, 'ثانية', '#FFFFFF', (t - at('L5:ثانية')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 7. split: idling (top) vs driving (bottom); the driving gauge climbs faster
  function compare(lt, t) {
    const ta = at('L6:أسرع') - at('L6'), tw = at('L6:واقف') - at('L6');
    const qa = clamp((t - at('L6') - 0.2) / Math.max(1.5, at('L6:end') - at('L6'))), cam = camera([{ x: 0, y: 0, z: 1 }, { t: Math.max(0.8, ta), x: 20, y: -30, z: 1.05 }, { t: Math.max(ta + 0.9, tw), x: -20, y: 20, z: 1.08 }, { t: tw + 2.2, x: -30, y: 30, z: 1.1 }], lt);
    ctx.fillStyle = '#0A1028'; ctx.fillRect(0, 0, W, H);
    const half = (y0, h, moving) => { ctx.save(); ctx.beginPath(); ctx.rect(0, y0, W, h); ctx.clip(); const off = moving ? (lt * 520) % 1200 : 0;
      const k = { x: 540 + cam.x - 226, y: 1300 + cam.y, z: 0.62 * cam.z }; ctx.translate(0, y0 + h / 2 - H / 2);
      street(k, k, lt, { draw: () => { car(540 + cam.x, ROADY, 0.46, { rot: moving ? ROT(lt) * 1.4 : 0, sticker: !moving ? undefined : false }); if (!moving) exhaust(540 + cam.x - 217, ROADY - 40, lt, 0.9, 11); } });
      if (moving) { add(() => { for (let i = 0; i < 10; i++) { const y = H / 2 + 120 + i * 40 - 200, x = (W - ((lt * 1400 + i * 237) % (W + 400))); ctx.fillStyle = 'rgba(220,235,255,.18)'; ctx.fillRect(x, y, 220, 5); } }); }
      ctx.restore(); };
    half(0, H / 2, false); half(H / 2, H / 2, true);
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(0, H / 2 - 5, W, 10);
    film(lt, false); scrim(0.7);
    gauge(220, 830, 100, lerp(0.05, 0.3, E.inout(qa)), C.heat, 'temp');
    gauge(220, 1620, 100, lerp(0.05, 0.62, E.out(qa)), C.heat, 'temp');
    return label(220, 640, 'واقف', C.bad, (t - at('L6') - 0.3) / 0.4, 'c') + label(220, 1420, 'ماشي', C.good, (t - at('L6:ماشي')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 8. the fuel gauge falls while the car idles; smoke builds behind
  function fuel(lt, t) {
    const tf = at('L7:الفاضي') - at('L7'), ts = at('L7:ودخان') - at('L7');
    const k0 = { x: 380, y: 1260, z: 0.86 }, c = camera([k0, { t: Math.max(0.7, tf - 0.3), x: 300, y: 1230, z: 0.95 }, { t: Math.max(tf + 0.7, ts), x: 220, y: 1210, z: 0.9 }, { t: ts + 2.4, x: 180, y: 1200, z: 0.88 }], lt);
    const qs = E.out(clamp((t - at('L7:ودخان') + 0.3) / 1.2)), qf = E.inout(clamp((t - at('L7') + 0.2) / Math.max(1.5, at('L7:end') - at('L7'))));
    street(c, k0, lt, { draw: () => { car(420, ROADY, 0.5, { frost: 0.7 }); exhaust(420 - 236, ROADY - 44, lt, 1, 3); exhaust(420 - 236, ROADY - 44, lt + 0.5, qs, 9, 0.6); } });
    dim(0.5); film(lt, false); scrim(0.88);
    gauge(540, 850, 160, lerp(0.9, 0.55, qf), qf > 0.5 ? C.bad : C.heat, 'fuel');
    return label(540, 975, 'بنزين على الفاضي', C.bad, (t - at('L7:الفاضي')) / 0.4, 'c') + rise((t - at('L7:ودخان') + 0.1) / 0.4, card(C.bad, ICON.warn, 'دخان أكثر'), center(1340));
  }
  // ---------------------------------------------------------------- 9. sunrise: start, belt on, roll away gently
  function go(lt, t) {
    const ts = at('L8:شغلها') - at('L8'), tb = at('L8:الحزام') - at('L8'), tg = at('L8:الحزام') - at('L8') + 0.6;
    const k0 = { x: 560, y: 1330, z: 0.86 }, c = camera([k0, { t: Math.max(0.7, tb - 0.3), x: 470, y: 1300, z: 1.15 }, { t: Math.max(tb + 0.8, tg), x: 490, y: 1305, z: 1.17 }, { t: tg + 0.6, x: 760, y: 1330, z: 0.9, ease: E.out }, { t: tg + 2.4, x: 820, y: 1330, z: 0.86 }], lt);
    const qb = E.inout(clamp((t - at('L8:الحزام') + 0.4) / 0.6)), qz = E.inout(clamp((t - at('L8:الزجاج') + 0.3) / 0.8)), qg = clamp((t - at('L8:الحزام') - 0.6) / 3), cx = 420 + 520 * qg * qg;
    street(c, k0, lt, { sun: 0.6, draw: () => { car(cx, ROADY, 0.5, { belt: qb, frost: 1 - qz, rot: ROT(lt) * qg }); exhaust(cx - 236, ROADY - 44, lt, 0.5, 3); } });
    film(lt, true); scrim(0.88);
    const tip = (q, icon, text, top) => rise(q, card(C.good, icon, text), center(top));
    return tip((t - at('L8:شغلها')) / 0.4, KEY, 'شغلها', 1320) + tip((t - at('L8:الزجاج')) / 0.4, WIPE, 'نظف الزجاج', 1450) + tip((t - at('L8:الحزام')) / 0.4, BELT, 'البس الحزام', 1580);
  }
  // ---------------------------------------------------------------- 10. inside: the windscreen clears from the bottom, the rev needle stays low
  function gentle(lt, t) {
    const th = at('L9:بهدوء') - at('L9'), tz = at('L9:تدوس') - at('L9');
    const k0 = { x: 540, y: 900, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, th), x: 560, y: 960, z: 1.06 }, { t: Math.max(th + 1, tz - 0.2), x: 520, y: 980, z: 1.1 }, { t: tz + 0.4, x: 540, y: 860, z: 1.02, ease: E.out }, { t: tz + 2.4, x: 545, y: 850, z: 1.0 }], lt);
    const qz = 1.2;
    withCam(camD(c, k0, 0.4), () => { const sky = ctx.createLinearGradient(0, -200, 0, 1300); sky.addColorStop(0, '#2A3A6A'); sky.addColorStop(1, '#E0B090'); ctx.fillStyle = sky; ctx.fillRect(-600, -400, 2300, 1800); ctx.drawImage(HOUSES, -1300, 400, 3600, 900); ctx.fillStyle = '#2A2A32'; ctx.fillRect(-600, 1300, 2300, 600); ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 6; k++) { const u = ((lt * 0.4 + k / 6) % 1); ctx.fillRect(540 - 6 - u * 20, 1300 + u * 300, 12 + u * 30, 40 + u * 60); } add(() => glow(1100, 900, 500, 'rgba(255,190,120,A)', 0.4)); });
    withCam(c, () => {
      // the frost on the glass: clears from the bottom up as the defrost blows
      const fy = lerp(1250, 220, qz), r = rng(81);
      ctx.save(); ctx.beginPath(); ctx.rect(-200, 160, 1480, fy - 160); ctx.clip(); ctx.fillStyle = 'rgba(220,234,248,.86)'; ctx.fillRect(-200, 160, 1480, 1200); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; for (let i = 0; i < 60; i++) { const x = -200 + r() * 1480, y = 160 + r() * 1100, l = 20 + r() * 50; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y + l * 0.3); ctx.moveTo(x + l * 0.5, y + l * 0.15); ctx.lineTo(x + l * 0.6, y - l * 0.4); ctx.stroke(); } ctx.restore();
      add(() => { const g = ctx.createLinearGradient(0, fy - 60, 0, fy + 60); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-200, fy - 60, 1480, 120); });
      // the cabin: the windscreen frame (A pillars), the dash with a vent and the steering wheel
      ctx.fillStyle = '#0C0E14'; ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(1380, 0); ctx.lineTo(1380, 170); ctx.lineTo(-300, 170); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-300, 0); ctx.lineTo(-40, 0); ctx.lineTo(-200, 1300); ctx.lineTo(-300, 1300); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(1380, 0); ctx.lineTo(1120, 0); ctx.lineTo(1280, 1300); ctx.lineTo(1380, 1300); ctx.closePath(); ctx.fill();
      const dg = ctx.createLinearGradient(0, 1240, 0, 1900); dg.addColorStop(0, '#1C1F28'); dg.addColorStop(1, '#0A0B10'); ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(-300, 1260); ctx.quadraticCurveTo(540, 1200, 1380, 1260); ctx.lineTo(1380, 2200); ctx.lineTo(-300, 2200); ctx.closePath(); ctx.fill();
      add(() => { for (let k = 0; k < 4; k++) { const u = ((lt * 0.9 + k / 4) % 1); ctx.strokeStyle = `rgba(255,190,120,${0.25 * (1 - u)})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(360 + k * 110, 1250 - u * 260); ctx.lineTo(380 + k * 110, 1210 - u * 260); ctx.stroke(); } });
      ctx.strokeStyle = '#1A1C24'; ctx.lineWidth = 46; ctx.beginPath(); ctx.arc(330, 1820, 300, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      kreti(860, 1400, 60, 0.85);
    });
    film(lt, true); scrim(0.92);
    gauge(540, 1650, 120, 0.2 + 0.03 * Math.sin(lt * 2), C.good, 'rev');
    return rise((t - at('L9:بهدوء')) / 0.4, card(C.good, SLOW, 'سوق بهدوء'), center(1180)) + rise((t - at('L9:تدوس')) / 0.4, card(C.bad, X, 'لا تدوس قوي'), center(1320));
  }
  // ---------------------------------------------------------------- 11. the street at sunrise, the car drives away, end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10'), ty = at('L10:يسوق') - at('L10');
    const k0 = { x: 700, y: 1300, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, ty), x: 820, y: 1260, z: 0.7 }, { t: Math.max(ty + 0.6, tk - 0.2), x: 980, y: 1200, z: 0.6 }, { t: tk + 3, x: 1080, y: 1180, z: 0.55 }], lt);
    street(c, k0, lt, { sun: 1, frost: 0, draw: () => car(lerp(700, 2000, clamp(lt / 6)), ROADY, 0.5, { rot: ROT(lt) }) });
    dim(clamp((t - at('L10:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, true); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipU' }, draw: sky },
    { from: 'L2', enter: { type: 'zoom', x: 354, y: 1060 }, draw: carb },
    { from: 'L3', enter: { type: 'pull', x: 540, y: 960 }, draw: stall },
    { from: 'L4', enter: { type: 'cut' }, draw: injector },
    { from: 'L5', enter: { type: 'iris', x: 540, y: 700, color: 'rgba(255,162,67,A)' }, draw: oil },
    { from: 'L6', enter: { type: 'whipR' }, draw: compare },
    { from: 'L7', enter: { type: 'dip' }, draw: fuel },
    { from: 'L8', enter: { type: 'reveal', x: 900, y: 1200 }, draw: go },
    { from: 'L9', enter: { type: 'zoom', x: 670, y: 1030 }, draw: gentle },
    { from: 'L10', enter: { type: 'pull', x: 540, y: 1100 }, draw: end }
  ];
})();
