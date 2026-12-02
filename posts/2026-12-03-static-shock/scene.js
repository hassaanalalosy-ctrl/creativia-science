// Reel: why the car door shocks you in winter (static electricity). Engine 5 (cine). Rainy, colder week in Iraq, Dec 2026.
// Worlds: a rainy night car park, a hand reaching the door handle, a blue spark → zoom through the spark into a warm living
// room: socked feet on a red rug, a wool sweater → macro: rug fibres, electrons hopping onto the sock → slow motion: a finger
// near a brass door knob, the arc → infographic: 20,000 volts → two gauges: high voltage, tiny current → the winter room,
// heater on, rain on the window, a hygrometer falls to dry → split: humid air carries the charge away, dry air lets it pile up
// → a key touches the knob first → the wardrobe: cotton yes, wool and synthetic no → getting out of the car with a hand on the
// door frame → the car park, the end card.
// Meaning colours: light (spark, electricity), cool (electrons), heat (friction, dry), water (humidity), good / bad.
// Kreti: a sticker on the car window, a fridge magnet in the room, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, camera, applyCam } = CINE;
  const TAU = Math.PI * 2;
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dim = a => { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 200, 0, 600); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 600); };
  const KEY = 'M7 10 a4 4 0 1 0 0.01 0 M11 12 H21 M18 12 V15 M15 12 V14';
  const X = 'M6 6 L18 18 M18 6 L6 18';
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const badge = (col, icon) => `<div style="width:104px;height:104px;border-radius:50%;background:rgba(6,8,12,.9);border:4px solid ${col};display:flex;align-items:center;justify-content:center">${iconSvg(col, 60, icon, 3)}</div>`;

  // ---------------------------------------------------------------- shared drawing
  // a jagged electric arc between two points, re-shaped every frame (seeded by time), with a bright core and a blue glow
  function spark(x1, y1, x2, y2, t, a = 1, w = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(a);
    glow((x1 + x2) / 2, (y1 + y2) / 2, 220 * w, 'rgba(140,200,255,A)', 0.55);
    for (let pass = 0; pass < 3; pass++) {
      const r = rng(Math.floor(t * 40) * 7 + pass * 101); const n = 9;
      ctx.beginPath(); ctx.moveTo(x1, y1);
      for (let k = 1; k < n; k++) { const u = k / n, j = (r() - 0.5) * 46 * w * Math.sin(u * Math.PI); ctx.lineTo(lerp(x1, x2, u) + j * (y2 - y1) / (Math.hypot(x2 - x1, y2 - y1) || 1), lerp(y1, y2, u) - j * (x2 - x1) / (Math.hypot(x2 - x1, y2 - y1) || 1)); }
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = pass === 0 ? 'rgba(120,190,255,.55)' : pass === 1 ? 'rgba(190,235,255,.9)' : '#FFFFFF';
      ctx.lineWidth = (pass === 0 ? 16 : pass === 1 ? 7 : 3) * w; ctx.lineJoin = 'round'; ctx.shadowColor = '#9FD8FF'; ctx.shadowBlur = 30; ctx.stroke();
    }
    ctx.restore();
  }
  // a right hand reaching along +x, index finger out (or holding a key); origin = fingertip
  function hand(x, y, s, rot, opt = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const skin = ctx.createLinearGradient(0, -80, 0, 90); skin.addColorStop(0, '#E2A882'); skin.addColorStop(1, '#9A6446');
    // sleeve (a dark winter jacket)
    ctx.fillStyle = opt.sleeve || '#2B3346'; rr(ctx, -900, -95, 640, 190, 40); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, -900, -95, 640, 40, 20); ctx.fill();
    ctx.fillStyle = skin;
    rr(ctx, -330, -78, 230, 150, 60); ctx.fill(); // palm
    if (opt.key) {
      for (let k = 0; k < 3; k++) { rr(ctx, -150, -60 + k * 42, 110, 40, 20); ctx.fill(); }
      ctx.fillStyle = '#C9CED8'; ctx.strokeStyle = '#8A909C'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(-120, -70, 34, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2B3346'; ctx.beginPath(); ctx.arc(-120, -70, 12, 0, TAU); ctx.fill();
      ctx.fillStyle = '#D8DCE4'; ctx.beginPath(); ctx.moveTo(-90, -78); ctx.lineTo(-6, -78); ctx.lineTo(0, -70); ctx.lineTo(-6, -62); ctx.lineTo(-90, -62); ctx.fill();
      ctx.fillStyle = '#9AA0AA'; for (const kx of [-60, -40, -24]) ctx.fillRect(kx, -62, 8, 10);
      ctx.fillStyle = skin; rr(ctx, -200, -100, 120, 46, 23); ctx.fill(); // thumb over the key
    } else {
      rr(ctx, -130, -70, 130, 46, 23); ctx.fill(); // index finger
      ctx.fillStyle = 'rgba(255,230,210,.5)'; ctx.beginPath(); ctx.ellipse(-22, -56, 14, 8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = skin;
      for (let k = 0; k < 3; k++) { rr(ctx, -150, -20 + k * 34, 70, 34, 17); ctx.fill(); }
      rr(ctx, -210, -100, 100, 42, 21); ctx.fill(); // thumb
    }
    ctx.strokeStyle = 'rgba(90,50,30,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-300, 20); ctx.quadraticCurveTo(-220, 40, -160, 10); ctx.stroke();
    ctx.restore();
  }
  function electron(x, y, r, a = 1) {
    ctx.save(); ctx.globalAlpha *= a; glow(x, y, r * 3, 'rgba(127,224,255,A)', 0.6);
    ctx.fillStyle = '#BFF2FF'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#06324A'; ctx.lineWidth = Math.max(2, r * 0.25); ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); ctx.stroke();
    ctx.restore();
  }
  function rain(lt, n, a, seed, sp = 2000, len = 70, slant = -0.08, opt = {}) {
    const r = rng(seed); ctx.save(); ctx.strokeStyle = `rgba(200,215,240,${a})`; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x0 = r() * (W + 300), s = sp * (0.7 + r() * 0.6), y = ((r() * H + lt * s) % (H + 200)) - 100; const lw = 2 + r() * 2; if (!opt.inside && y > 230 && y < 510) continue; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0 + y * slant, y); ctx.lineTo(x0 + (y + len) * slant, y + len); ctx.stroke(); }
    ctx.restore();
  }

  // the car park at night: a wet street, lamps and buildings, a dark red car side with a chrome handle
  const CITY = layer(1800, 1100, g => {
    const r = rng(3); let x = -40;
    while (x < 1800) { const w = 120 + r() * 160, h = 260 + r() * 460; g.fillStyle = r() < 0.5 ? '#141A2A' : '#1A2032'; g.fillRect(x, 1100 - h, w, h);
      for (let wy = 1100 - h + 30; wy < 1060; wy += 54) for (let wx = x + 20; wx < x + w - 30; wx += 46) if (r() < 0.33) { g.fillStyle = r() < 0.7 ? 'rgba(255,190,110,.75)' : 'rgba(170,210,255,.6)'; g.fillRect(wx, wy, 22, 30); }
      x += w + 10; }
  });
  const CAR = layer(1700, 1000, g => {
    const bg = g.createLinearGradient(0, 0, 0, 900); bg.addColorStop(0, '#9A2430'); bg.addColorStop(0.45, '#6A141E'); bg.addColorStop(1, '#2A060C'); g.fillStyle = bg;
    g.beginPath(); g.moveTo(0, 260); g.lineTo(180, 40); g.quadraticCurveTo(300, 0, 520, 0); g.lineTo(1300, 0); g.quadraticCurveTo(1480, 10, 1560, 200); g.lineTo(1700, 300); g.lineTo(1700, 900); g.lineTo(0, 900); g.closePath(); g.fill();
    // windows (dark glass with a reflection), door seams, a body line
    g.fillStyle = '#0C1220'; g.beginPath(); g.moveTo(230, 250); g.lineTo(360, 70); g.lineTo(820, 70); g.lineTo(820, 250); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(860, 70); g.lineTo(1290, 70); g.lineTo(1450, 250); g.lineTo(860, 250); g.closePath(); g.fill();
    g.fillStyle = 'rgba(160,190,230,.18)'; g.beginPath(); g.moveTo(420, 70); g.lineTo(520, 70); g.lineTo(400, 250); g.lineTo(300, 250); g.fill();
    g.strokeStyle = 'rgba(20,4,8,.8)'; g.lineWidth = 6; g.beginPath(); g.moveTo(840, 60); g.lineTo(840, 860); g.moveTo(230, 270); g.lineTo(230, 860); g.moveTo(1460, 270); g.lineTo(1460, 860); g.stroke();
    g.strokeStyle = 'rgba(255,140,150,.35)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 420); g.lineTo(1700, 400); g.stroke();
    // chrome handle on the front door
    const hg = g.createLinearGradient(0, 455, 0, 505); hg.addColorStop(0, '#F4F6FA'); hg.addColorStop(1, '#7A808C'); g.fillStyle = hg; rr(g, 560, 455, 190, 46, 23); g.fill();
    g.fillStyle = 'rgba(0,0,0,.45)'; rr(g, 580, 470, 150, 16, 8); g.fill();
    // wheel arches and tyres
    for (const wx of [330, 1350]) { g.fillStyle = '#0A0406'; g.beginPath(); g.arc(wx, 900, 160, Math.PI, 0); g.fill(); g.fillStyle = '#141418'; g.beginPath(); g.arc(wx, 880, 128, 0, TAU); g.fill(); g.fillStyle = '#5A5E68'; g.beginPath(); g.arc(wx, 880, 66, 0, TAU); g.fill(); g.fillStyle = '#2A2C32'; for (let k = 0; k < 5; k++) { g.save(); g.translate(wx, 880); g.rotate(k * TAU / 5); g.fillRect(-8, 14, 16, 46); g.restore(); } }
  });
  function carPark(lt, c, k0, opt = {}) {
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#05070E'); sky.addColorStop(0.5, '#141A2C'); sky.addColorStop(1, '#0A0C14'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.35), () => { ctx.drawImage(CITY, -360, 120); glow(180, 640, 300, 'rgba(255,170,90,A)', 0.55); glow(1050, 560, 260, 'rgba(255,170,90,A)', 0.45);
      ctx.fillStyle = '#2A2A30'; ctx.fillRect(170, 640, 12, 600); ctx.fillRect(1044, 560, 12, 680); ctx.fillStyle = '#FFE0A8'; ctx.beginPath(); ctx.arc(176, 640, 16, 0, TAU); ctx.arc(1050, 560, 16, 0, TAU); ctx.fill(); });
    withCam(camD(c, k0, 0.7), () => { // the wet ground with lamp reflections
      const gg = ctx.createLinearGradient(0, 1220, 0, 2200); gg.addColorStop(0, '#1A1C26'); gg.addColorStop(1, '#07080C'); ctx.fillStyle = gg; ctx.fillRect(-400, 1220, 1900, 1100);
      ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const [x, w] of [[180, 40], [1050, 36]]) { const rg = ctx.createLinearGradient(0, 1230, 0, 1900); rg.addColorStop(0, 'rgba(255,170,90,.45)'); rg.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = rg; ctx.fillRect(x - w, 1230, w * 2, 700); } ctx.restore();
    });
    withCam(c, () => {
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(540, 1818, 900, 50, 0, 0, TAU); ctx.fill();
      ctx.drawImage(CAR, -310, 920);
      // raindrops beading on the paint
      const r = rng(17); ctx.fillStyle = 'rgba(255,210,215,.35)'; for (let i = 0; i < 90; i++) { ctx.beginPath(); ctx.arc(-300 + r() * 1700, 1200 + r() * 600, 2 + r() * 4, 0, TAU); ctx.fill(); }
      if (window.KRETI_IMG && !opt.noKreti) { ctx.globalAlpha = 0.9; ctx.drawImage(window.KRETI_IMG, 380, 1100, 64, 64); ctx.globalAlpha = 1; }
      if (opt.inner) opt.inner();
    });
  }

  // ---------------------------------------------------------------- 1. hook: the hand reaches the handle, a blue spark
  function hook(lt, t) {
    const k0 = { x: 380, y: 1330, z: 1.0 }, c = camera([k0, { t: 4.2, x: 330, y: 1390, z: 1.3 }], lt);
    const ts = at('L0:منين-0.45'), qh = E.out(clamp(lt / (ts - 0.05))), qs = clamp((t - ts + 0.05) / 0.06) * (1 - clamp((t - ts - 0.25) / 0.35));
    carPark(lt, c, k0, { inner: () => {
      const fx = lerp(-260, 110, qh) - (t > ts ? E.out(clamp((t - ts) / 0.3)) * 60 : 0), fy = 1445;
      hand(fx, fy, 1.0, -0.05, {});
      spark(fx + 4, fy - 47, 254, 1398, t, qs, 1.1);
    } });
    if (qs > 0) { ctx.fillStyle = `rgba(180,220,255,${0.35 * qs})`; ctx.fillRect(0, 0, W, H); }
    rain(lt, 70, 0.35, 4, 2200, 80);
    film(lt, false); scrim(0.7);
    return '';
  }

  // ---------------------------------------------------------------- 2. the warm living room: socked feet on a red rug, a wool sweater
  const ROOM = layer(1600, 1500, g => {
    const wg = g.createLinearGradient(0, 0, 0, 1000); wg.addColorStop(0, '#3A2E2A'); wg.addColorStop(1, '#5A4434'); g.fillStyle = wg; g.fillRect(0, 0, 1600, 1000);
    // window with rain outside, curtains
    g.fillStyle = '#0E1626'; g.fillRect(980, 160, 420, 520); g.strokeStyle = '#2A1E16'; g.lineWidth = 22; g.strokeRect(980, 160, 420, 520); g.beginPath(); g.moveTo(1190, 160); g.lineTo(1190, 680); g.stroke();
    g.fillStyle = '#7A2A2E'; g.fillRect(930, 120, 70, 620); g.fillRect(1380, 120, 70, 620);
    // a sofa
    g.fillStyle = '#3E4A5E'; rr(g, 80, 520, 760, 300, 40); g.fill(); g.fillStyle = '#4C5A70'; rr(g, 60, 700, 800, 220, 40); g.fill();
    // a picture frame
    g.fillStyle = '#C8A060'; g.fillRect(300, 200, 260, 190); g.fillStyle = '#2A4A5A'; g.fillRect(318, 218, 224, 154);
    // floor and the red Iraqi rug with a border and a medallion
    g.fillStyle = '#4A3424'; g.fillRect(0, 1000, 1600, 500);
    g.fillStyle = '#8E1E22'; g.beginPath(); g.moveTo(140, 1060); g.lineTo(1460, 1060); g.lineTo(1600, 1500); g.lineTo(0, 1500); g.closePath(); g.fill();
    g.strokeStyle = '#D8B060'; g.lineWidth = 14; g.beginPath(); g.moveTo(190, 1090); g.lineTo(1410, 1090); g.lineTo(1540, 1480); g.lineTo(60, 1480); g.closePath(); g.stroke();
    g.fillStyle = '#1E2E5A'; g.beginPath(); g.ellipse(800, 1280, 300, 110, 0, 0, TAU); g.fill(); g.strokeStyle = '#D8B060'; g.lineWidth = 8; g.stroke();
    const r = rng(8); for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,200,180,.08)' : 'rgba(0,0,0,.12)'; g.fillRect(r() * 1600, 1070 + r() * 430, 2, 6); }
  });
  function sock(x, y, s, lift) { // a leg from the knee down with a grey wool sock, side view, toes to the left
    ctx.save(); ctx.translate(x, y - lift); ctx.scale(s, s);
    ctx.fillStyle = '#2A3040'; rr(ctx, -40, -1300, 120, 1220, 50); ctx.fill(); // trouser
    ctx.fillStyle = '#9A9AA6'; ctx.beginPath(); ctx.moveTo(-40, -110); ctx.lineTo(80, -110); ctx.lineTo(84, -10); ctx.quadraticCurveTo(80, 30, 40, 34); ctx.lineTo(-200, 34); ctx.quadraticCurveTo(-250, 30, -246, -6); ctx.quadraticCurveTo(-236, -40, -150, -50); ctx.lineTo(-40, -70); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,60,70,.45)'; ctx.lineWidth = 4; for (let k = -90; k < 20; k += 16) { ctx.beginPath(); ctx.moveTo(-40, k); ctx.lineTo(80, k); ctx.stroke(); }
    ctx.restore();
  }
  function room(lt, t) {
    const k0 = { x: 700, y: 1250, z: 1.15 }, c = camera([k0, { t: 4, x: 560, y: 1180, z: 1.0 }], lt);
    ctx.fillStyle = '#100C0A'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(ROOM, -260, 200); ctx.fillStyle = '#8E1E22'; ctx.fillRect(-400, 1699, 2000, 700); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-400, 1699, 2000, 700);
      glow(1180, 1500, 300, 'rgba(255,140,60,A)', 0.35);
      // heater glow from the right, a fridge-magnet Kreti on a small cabinet
      ctx.fillStyle = '#5A3A22'; rr(ctx, 820, 1000, 240, 260, 12); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(820, 1256, 240, 14); if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, 910, 1040, 60, 60);
      // feet walking across the rug (slide + lift), charge glints at each slide
      const ph = lt * 2.2;
      for (const k of [0, 1]) { const p = ph + k * 0.5, step = p % 1, x = 1000 - lt * 120 - k * 150, lift = Math.max(0, Math.sin(step * TAU)) * 40; sock(x, 1440 + k * 20, 1.0, lift);
        if (lift < 4) { const r = rng(Math.floor(p * 3) + k); for (let i = 0; i < 3; i++) electron(x - 120 + r() * 180, 1470 - r() * 30, 8, 0.8); } }
      // the wool sweater pulled off on "تنزع": crackles of light along the fabric
      const tw = at('L1:تنزع') - 0.2, qw = E.out(clamp((t - tw) / 0.8));
      { ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(260, 1010, 230, 26, 0, 0, TAU); ctx.fill(); ctx.translate(260, 900); ctx.scale(0.62, 0.42); ctx.translate(0, Math.sin(Math.min(1, qw) * Math.PI) * -40); ctx.fillStyle = '#B4662A'; rr(ctx, -180, -120, 360, 260, 40); ctx.fill(); rr(ctx, -260, -110, 120, 220, 40); ctx.fill(); rr(ctx, 140, -110, 120, 220, 40); ctx.fill();
        ctx.strokeStyle = 'rgba(80,40,10,.4)'; ctx.lineWidth = 5; for (let y = -100; y < 140; y += 26) { ctx.beginPath(); ctx.moveTo(-180, y); ctx.lineTo(180, y); ctx.stroke(); } ctx.restore();
        if (qw > 0 && qw < 0.98) { const sy = 900, sx = 260, r = rng(Math.floor(t * 12)); for (let i = 0; i < 4; i++) spark(sx - 150 + r() * 300, sy - 100 + r() * 200, sx - 150 + r() * 300, sy - 100 + r() * 200, t + i, 0.7, 0.3); } }
    });
    film(lt, true); scrim(0.7);
    const [lx, ly] = proj(c, 800, 1600);
    return label(lx, Math.min(1640, ly), 'السجادة', C.gold, (t - at('L1:الزولية')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 3. macro: rug fibres rub the sock, electrons hop across
  function macro(lt, t) {
    const k0 = { x: 540, y: 1200, z: 1.25 }, c = camera([k0, { t: 3.6, x: 540, y: 1140, z: 1.0 }], lt);
    const g0 = ctx.createRadialGradient(540, 1300, 100, 540, 1200, 1300); g0.addColorStop(0, '#3A0E12'); g0.addColorStop(1, '#0A0204'); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    const slide = lt * 90;
    withCam(c, () => {
      // the sock sole (woven grey loops) sliding over the fibres
      ctx.fillStyle = '#6E6E7A'; ctx.fillRect(-300, 100, 1700, 960);
      ctx.strokeStyle = '#8E8E9C'; ctx.lineWidth = 10; for (let y = 120; y < 1060; y += 46) for (let x = -300 - (slide % 60); x < 1400; x += 60) { ctx.beginPath(); ctx.arc(x, y, 22, Math.PI, 0); ctx.stroke(); }
      const sg = ctx.createLinearGradient(0, 960, 0, 1060); sg.addColorStop(0, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = sg; ctx.fillRect(-300, 960, 1700, 100);
      // rug fibres (red tufts) bending with the motion
      const r = rng(12);
      for (let i = 0; i < 46; i++) { const x = -260 + i * 34 + r() * 10, h = 560 + r() * 160, bend = Math.sin(lt * 3 + i) * 20 - 40; ctx.strokeStyle = i % 5 === 0 ? '#D8B060' : '#B02A30'; ctx.lineWidth = 22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, 1820); ctx.quadraticCurveTo(x + bend * 0.5, 1820 - h * 0.5, x + bend, 1820 - h); ctx.stroke(); }
      ctx.fillStyle = '#5A1418'; ctx.fillRect(-300, 1800, 1700, 300); // the rug backing weave
      // electrons hop from the fibres up into the sock and stay there (the body charges up)
      const q = clamp((t - at('L2:إلكترونات') + 0.4) / 2.6);
      for (let i = 0; i < 26; i++) { const rr2 = rng(200 + i), u = clamp(q * 1.6 - rr2() * 0.6); if (u <= 0) continue; const x = 60 + rr2() * 960, y = lerp(1240 + rr2() * 80, 760 + rr2() * 260, E.out(u)); electron(x, y, 16, 1); }
    });
    // a charge meter on the left: fills on "مشحون"
    const qm = E.out(clamp((t - at('L2:مشحون') + 0.3) / 0.8));
    ctx.fillStyle = 'rgba(8,10,16,.85)'; rr(ctx, 110, 640, 70, 520, 35); ctx.fill(); ctx.strokeStyle = C.light; ctx.lineWidth = 4; ctx.stroke();
    const fh = 480 * clamp(0.25 + 0.75 * qm) * clamp(lt / 1.2); const mg = ctx.createLinearGradient(0, 1140, 0, 660); mg.addColorStop(0, C.cool); mg.addColorStop(1, '#FFFFFF'); ctx.fillStyle = mg; rr(ctx, 130, 1140 - fh, 30, fh, 15); ctx.fill();
    film(lt, false); scrim(0.75);
    return label(540, 1640, 'إلكترونات', C.cool, (t - at('L2:إلكترونات')) / 0.4, 'c') + label(145, 1220, 'شحنة', C.light, (t - at('L2:مشحون')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 4. slow motion: a finger near a brass door knob, the arc
  function knobScene(lt, t, opt = {}) {
    const ck = opt.cam || [{ x: 560, y: 1160, z: 1.0 }, { t: 4, x: 640, y: 1180, z: 1.35 }], k0 = ck[0], c = camera(ck.map(k => Object.assign({}, k)), lt);
    const g0 = ctx.createLinearGradient(0, 0, W, 0); g0.addColorStop(0, '#2A2018'); g0.addColorStop(1, '#4A3A2A'); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // a wooden door with panels
      ctx.fillStyle = '#6A4426'; ctx.fillRect(560, 0, 900, 2200); ctx.strokeStyle = 'rgba(30,18,8,.6)'; ctx.lineWidth = 10; ctx.strokeRect(640, 120, 700, 700); ctx.strokeRect(640, 1500, 700, 700);
      for (let y = 0; y < 2200; y += 24) { ctx.strokeStyle = 'rgba(40,24,12,.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(560, y); ctx.lineTo(1460, y + 10); ctx.stroke(); }
      // the wall: plaster texture, a skirting board, a light switch, the door jamb
      ctx.fillStyle = '#5A4A3A'; ctx.fillRect(-600, 0, 1160, 2200); const wr = rng(77); for (let i = 0; i < 260; i++) { ctx.fillStyle = wr() < 0.5 ? 'rgba(255,240,220,.05)' : 'rgba(0,0,0,.08)'; ctx.fillRect(-600 + wr() * 1160, wr() * 2200, 6, 6); }
      ctx.fillStyle = '#3A2A1C'; ctx.fillRect(-600, 1900, 1160, 300);
      ctx.fillStyle = '#E8E0D0'; rr(ctx, 120, 900, 110, 170, 12); ctx.fill(); ctx.fillStyle = '#C8C0B0'; rr(ctx, 155, 945, 40, 80, 8); ctx.fill();
      ctx.fillStyle = '#4A2E18'; ctx.fillRect(510, 0, 56, 2200); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(560, 0, 18, 2200);
      // the brass knob on its rose plate, with a shadow on the door
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(714, 1198, 132, 0, TAU); ctx.fill();
      const rg2 = ctx.createRadialGradient(680, 1150, 10, 700, 1180, 140); rg2.addColorStop(0, '#C8A050'); rg2.addColorStop(1, '#5A4010'); ctx.fillStyle = rg2; ctx.beginPath(); ctx.arc(700, 1180, 130, 0, TAU); ctx.fill();
      ctx.fillStyle = '#8A6A2A'; ctx.beginPath(); ctx.ellipse(760, 1180, 40, 90, 0, 0, TAU); ctx.fill();
      const kg = ctx.createRadialGradient(700, 1140, 10, 720, 1180, 120); kg.addColorStop(0, '#FFF2C0'); kg.addColorStop(0.4, '#D8A840'); kg.addColorStop(1, '#6A4A10'); ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(700, 1180, 110, 0, TAU); ctx.fill();
      const fx = opt.fx(lt, t);
      hand(fx, 1200, 1.0, 0, { key: opt.key, sleeve: '#4A3A5A' });
      if (opt.arc) { const a = opt.arc(t); spark(fx + 4, opt.key ? 1130 : 1150, 594, opt.key ? 1150 : 1170, t, a, opt.key ? 0.7 : 1.2); }
    });
    // slow-motion feel: a light streak frame and an extra vignette
    film(lt, true); scrim(0.75);
    return opt.html ? opt.html(t, c) : '';
  }
  const arcScene = (lt, t) => knobScene(lt, t, {
    fx: (l, tt) => lerp(380, 470, E.out(clamp(l / (at('L3:شرارة') - at('L3') - 0.05)))),
    arc: tt => clamp((tt - at('L3:شرارة') + 0.05) / 0.12) * (0.75 + 0.25 * Math.sin(tt * 60)),
    html: (tt) => label(540, 1640, 'شرارة', C.light, (tt - at('L3:شرارة')) / 0.4, 'c')
  });

  // ---------------------------------------------------------------- 5. infographic: more than 20,000 volts
  function volts(lt, t) {
    knobScene(lt, t, { cam: [{ x: 520, y: 860, z: 1.15 }, { t: 3, x: 540, y: 900, z: 1.35 }], fx: () => 470, arc: tt => 0.85 + 0.15 * Math.sin(tt * 50) });
    dim(0.62);
    const tv = at('L4') + 0.2, q = clamp((t - tv) / Math.max(0.6, at('L4:فولت') - tv)), v = Math.round(20000 * E.expo(q) / 100) * 100;
    const big = q > 0 ? `<div style="position:absolute;left:0;right:0;top:780px;text-align:center;font-weight:900;font-size:190px;line-height:1;color:${C.heat};text-shadow:0 0 60px ${C.heat}88">${num('+' + v.toLocaleString('en-US'))}</div>` : '';
    return big + rise((t - at('L4:فولت')) / 0.4, `<div style="display:flex;align-items:center;gap:18px;direction:rtl">${iconSvg(C.light, 80, ICON.bolt, 2.2)}<div style="font-weight:900;font-size:96px;color:#fff">فولت</div></div>`, 'position:absolute;left:540px;top:1040px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 6. two gauges: very high voltage, tiny current, harmless
  function gauge(cx, cy, val, col) {
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(cx, cy, 170, Math.PI, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 4; for (let k = 0; k <= 10; k++) { const a = Math.PI + Math.PI * k / 10, r1 = k % 5 ? 120 : 108; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * 140, cy + Math.sin(a) * 140); ctx.stroke(); }
    ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 24; ctx.beginPath(); ctx.arc(cx, cy, 170, Math.PI, Math.PI + Math.PI * clamp(val)); ctx.stroke(); ctx.shadowBlur = 0;
    const an = Math.PI + Math.PI * clamp(val); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * 140, cy + Math.sin(an) * 140); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 18, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function meters(lt, t) {
    const g0 = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1200); g0.addColorStop(0, '#1A2232'); g0.addColorStop(1, '#06080E'); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    // a lab bench with two meters (the camera slides right to left)
    const dx = lerp(40, -20, E.out(clamp(lt / 4))), mz = 1 + 0.1 * E.out(clamp(lt / 3));
    ctx.save(); ctx.translate(540, 1150); ctx.scale(mz, mz); ctx.translate(-540, -1150); ctx.translate(dx, 0);
    ctx.fillStyle = '#20283A'; ctx.fillRect(-100, 1380, 1300, 600); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-100, 1380, 1300, 10);
    for (const x of [270, 810]) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x, 1392, 230, 22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2E3850'; rr(ctx, x - 230, 900, 460, 490, 40); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 4; ctx.stroke(); }
    const qv = E.out(clamp((t - at('L5') + 0.1) / 0.8)), qi = E.out(clamp((t - at('L5:ضعيف') + 0.2) / 0.8));
    for (const x of [270, 810]) { ctx.strokeStyle = x > 500 ? '#C0392B' : '#222'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x - 60, 1380); ctx.bezierCurveTo(x - 80, 1500, x + 120, 1480, x + 160, 1560); ctx.stroke(); ctx.strokeStyle = '#222'; ctx.beginPath(); ctx.moveTo(x + 60, 1380); ctx.bezierCurveTo(x + 60, 1470, x - 100, 1500, x - 140, 1580); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, x - 90, 1330, 180, 30, 8); ctx.fill(); }
    gauge(810, 1260, 0.95 * qv, C.heat); gauge(270, 1260, 0.06 * qi + 0.0001, C.good);
    ctx.restore();
    film(lt, false); scrim(0.75);
    return label(810, 800, 'جهد عالي', C.heat, (t - at('L5') - 0.2) / 0.4, 'c') + label(270, 800, 'تيار ضعيف', C.good, (t - at('L5:ضعيف')) / 0.4, 'c')
      + rise((t - at('L5:يضر') + 0.1) / 0.4, card(C.good, ICON.shield, 'ما يضر'), 'position:absolute;left:540px;top:1480px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 7. the winter room at night: heater on, rain outside, the hygrometer drops
  function winter(lt, t) {
    const k0 = { x: 540, y: 1000, z: 1.0 }, c = camera([k0, { t: 4, x: 600, y: 1060, z: 1.18 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2E2420'); wg.addColorStop(1, '#4A3628'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the window: a cold blue rainy night
      ctx.fillStyle = '#0C1628'; ctx.fillRect(140, 560, 400, 600); ctx.save(); ctx.beginPath(); ctx.rect(140, 560, 400, 600); ctx.clip(); rain(lt, 40, 0.5, 21, 1600, 50, -0.04, { inside: true });
      const r = rng(30); ctx.fillStyle = 'rgba(160,200,255,.25)'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(140 + r() * 400, 560 + ((r() * 600 + lt * 40 * r()) % 600), 4 + r() * 6, 0, TAU); ctx.fill(); } ctx.restore();
      ctx.strokeStyle = '#2A1E16'; ctx.lineWidth = 24; ctx.strokeRect(140, 560, 400, 600); ctx.beginPath(); ctx.moveTo(340, 560); ctx.lineTo(340, 1160); ctx.stroke();
      // floor, the heater with a warm flame
      ctx.fillStyle = '#2A1C14'; ctx.fillRect(-200, 1460, 1500, 700);
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(330, 1640, 200, 26, 0, 0, TAU); ctx.fill();
      glow(330, 1450, 420, 'rgba(255,140,60,A)', 0.4);
      ctx.fillStyle = '#3A4050'; rr(ctx, 170, 1260, 320, 380, 30); ctx.fill(); ctx.fillStyle = '#14161C'; rr(ctx, 200, 1330, 260, 230, 20); ctx.fill();
      for (let i = 0; i < 5; i++) { const fl = 1 + 0.15 * Math.sin(lt * 12 + i * 2); const fg = ctx.createLinearGradient(0, 1540, 0, 1400); fg.addColorStop(0, '#FF6A1A'); fg.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(240 + i * 45, 1520 - 40 * fl, 18, 60 * fl, 0, 0, TAU); ctx.fill(); }
      // warm shimmer rising (dry hot air)
      ctx.strokeStyle = 'rgba(255,162,67,.4)'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { const u = (lt * 0.5 + i * 0.33) % 1; ctx.globalAlpha = Math.sin(u * Math.PI); ctx.beginPath(); for (let k = 0; k < 8; k++) ctx.lineTo(260 + i * 70 + Math.sin(k + lt * 4) * 10, 1240 - u * 220 - k * 20); ctx.stroke(); } ctx.globalAlpha = 1;
      // the hygrometer on the wall: needle swings from wet to dry on "ناشف"
      const cx = 820, cy = 900, qd = E.out(clamp((t - at('L6:جاف') + 0.6) / 1.2));
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(cx + 10, cy + 16, 170, 0, TAU); ctx.fill();
      ctx.fillStyle = '#E8E0D0'; ctx.beginPath(); ctx.arc(cx, cy, 170, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8A7A5A'; ctx.lineWidth = 14; ctx.stroke();
      ctx.lineWidth = 26; ctx.lineCap = 'butt'; ctx.strokeStyle = C.heat; ctx.beginPath(); ctx.arc(cx, cy, 120, Math.PI * 0.8, Math.PI * 1.3); ctx.stroke(); ctx.strokeStyle = C.good; ctx.beginPath(); ctx.arc(cx, cy, 120, Math.PI * 1.3, Math.PI * 1.7); ctx.stroke(); ctx.strokeStyle = C.water; ctx.beginPath(); ctx.arc(cx, cy, 120, Math.PI * 1.7, Math.PI * 2.2); ctx.stroke();
      const an = lerp(Math.PI * 1.55, Math.PI * 0.95, qd); ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(an) * 130, cy + Math.sin(an) * 130); ctx.stroke(); ctx.fillStyle = '#1A1A1A'; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, TAU); ctx.fill();
      ICONDROP(cx + 205, cy + 20);
    });
    film(lt, true); scrim(0.75);
    const [lx, ly] = proj(c, 820, 1130);
    return label(lx, ly, 'هوا ناشف', C.heat, (t - at('L6:جاف')) / 0.4, 'c') + label(proj(c, 340, 1215)[0], proj(c, 340, 1215)[1], 'الشتا', C.cool, (t - at('L6:بالشتا')) / 0.4, 'c');
  }
  function ICONDROP(x, y) { ctx.fillStyle = C.water; ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.quadraticCurveTo(x + 16, y, x + 14, y + 8); ctx.arc(x, y + 8, 14, 0, Math.PI); ctx.quadraticCurveTo(x - 16, y, x, y - 22); ctx.fill(); }

  // ---------------------------------------------------------------- 8. split: humid air carries the charge away / dry air lets it pile up
  function bodyShape(cx, top, s, col) {
    ctx.save(); ctx.translate(cx, top); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(0, 70, 70, 0, TAU); ctx.fill();
    rr(ctx, -110, 160, 220, 420, 80); ctx.fill(); rr(ctx, -170, 180, 60, 340, 30); ctx.fill(); rr(ctx, 110, 180, 60, 340, 30); ctx.fill();
    rr(ctx, -95, 540, 80, 380, 40); ctx.fill(); rr(ctx, 15, 540, 80, 380, 40); ctx.fill();
    ctx.restore();
  }
  function split(lt, t) {
    const qw = E.out(clamp((t - at('L7:الرطوبة') + 0.2) / 1)), qd = E.out(clamp((t - at('L7:الجاف') + 0.2) / 1));
    for (const side of [0, 1]) { // side 0 = right half (humid), side 1 = left half (dry)
      ctx.save(); ctx.beginPath(); ctx.rect(side ? 0 : 540, 0, 540, H); ctx.clip(); const cx = side ? 270 : 810;
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, side ? '#2A1A10' : '#0E1E30'); g.addColorStop(1, side ? '#120A06' : '#060C16'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const zoom = 1 + 0.12 * E.out(clamp(lt / 3)); ctx.translate(cx, 1200); ctx.scale(zoom, zoom); ctx.translate(-cx, -1200);
      glow(cx, 1200, 360, side ? 'rgba(255,162,67,A)' : 'rgba(88,174,255,A)', 0.25);
      ctx.fillStyle = side ? '#1E140C' : '#0A1624'; ctx.fillRect(0, 1570, W, 400); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 1570, W, 6);
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(cx, 1576, 150, 18, 0, 0, TAU); ctx.fill();
      if (side) { glow(60, 1450, 300, 'rgba(255,140,60,A)', 0.35); } else { ctx.fillStyle = 'rgba(180,220,255,.08)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(620 + k * 70, 1500 - ((lt * 60 + k * 90) % 700), 60, 26, 0, 0, TAU); ctx.fill(); } }
      bodyShape(cx, 700, 0.95, side ? '#3A3040' : '#2A3448');
      if (!side) { // water molecules drift by and carry electrons off the body
        for (let i = 0; i < 18; i++) { const r = rng(300 + i), u = (lt * 0.3 + r()) % 1, y = 780 + r() * 760, x = Math.min(1020, lerp(cx - 40 + (r() - 0.5) * 160, cx + (r() < 0.5 ? -240 : 200), E.inout(u)));
          ctx.globalAlpha = Math.sin(u * Math.PI) * qw; ctx.fillStyle = C.water; ctx.beginPath(); ctx.arc(x, y, 22, 0, TAU); ctx.fill(); ctx.fillStyle = '#DDEEFF'; ctx.beginPath(); ctx.arc(x - 18, y - 14, 11, 0, TAU); ctx.arc(x + 18, y - 14, 11, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
          if (u > 0.15) electron(x, y + 30, 10, Math.sin(u * Math.PI) * qw); }
        for (let i = 0; i < 4; i++) { const r = rng(360 + i); electron(cx - 100 + r() * 200, 900 + r() * 500, 12, 1 - qw * 0.7); }
      } else { // dry: the electrons pile up all over the body
        const n = Math.round(8 + 34 * qd); for (let i = 0; i < n; i++) { const r = rng(400 + i), an = r() * TAU, rad = 60 + r() * 40, y = 760 + r() * 820, x = cx + (r() - 0.5) * (y < 860 ? 160 : 330) + Math.sin(lt * 3 + i) * 4; electron(x, y, 12, 1); }
      }
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(538, 560, 4, 1160);
    film(lt, false); scrim(0.75);
    return label(810, 640, 'رطب', C.water, (t - at('L7:الرطوبة')) / 0.4, 'c') + label(270, 640, 'ناشف', C.heat, (t - at('L7:الجاف')) / 0.4, 'c')
      + rise((t - at('L7:تتجمع')) / 0.4, badge(C.bad, ICON.warn), 'position:absolute;left:390px;top:720px');
  }

  // ---------------------------------------------------------------- 9. the key touches the knob first: the spark hits the key
  const keyScene = (lt, t) => knobScene(lt, t, {
    key: true, cam: [{ x: 600, y: 1150, z: 1.25 }, { t: 3.5, x: 620, y: 1140, z: 1.6 }],
    fx: l => lerp(380, 560, E.out(clamp(l / (at('L8:تضرب') - at('L8') + 0.1)))),
    arc: tt => clamp((tt - at('L8:تضرب') + 0.1) / 0.15) * (1 - clamp((tt - at('L8:تضرب') - 0.4) / 0.4)),
    html: tt => rise((tt - at('L8:بالمفتاح')) / 0.45, card(C.good, KEY, 'بالمفتاح أول'), 'position:absolute;left:540px;top:600px;translate:-50% 0')
  });

  // ---------------------------------------------------------------- 10. the wardrobe: cotton yes, wool and synthetic no
  function shirt(x, y, col, kind) {
    ctx.save(); ctx.translate(x, y);
    ctx.strokeStyle = '#B8BCC6'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -250); ctx.lineTo(0, -210); ctx.moveTo(-110, -150); ctx.lineTo(0, -210); ctx.lineTo(110, -150); ctx.stroke(); // hanger
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-120, -160); ctx.lineTo(-200, -90); ctx.lineTo(-160, (kind === 'wool' ? 120 : -10)); ctx.lineTo(-120, -40); ctx.lineTo(-120, 200); ctx.lineTo(120, 200); ctx.lineTo(120, -40); ctx.lineTo(160, (kind === 'wool' ? 120 : -10)); ctx.lineTo(200, -90); ctx.lineTo(120, -160); ctx.quadraticCurveTo(0, -110, -120, -160); ctx.fill();
    if (kind === 'wool') { ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 5; for (let k = -120; k < 200; k += 22) { ctx.beginPath(); ctx.moveTo(-120, k); ctx.lineTo(120, k); ctx.stroke(); } }
    if (kind === 'syn') { ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(-60, -120); ctx.lineTo(-20, -120); ctx.lineTo(-90, 180); ctx.lineTo(-120, 180); ctx.fill(); }
    if (kind === 'cotton') { ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(0, -150, 30, 0, Math.PI); ctx.fill(); }
    ctx.restore();
  }
  function wardrobe(lt, t) {
    const dx = lerp(-60, 30, E.out(clamp(lt / 3.4)));
    const g0 = ctx.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#2A2232'); g0.addColorStop(1, '#120E16'); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(dx, 0);
    ctx.fillStyle = '#3A2A30'; ctx.fillRect(-100, 560, 1300, 1000); ctx.fillStyle = '#2A1E22'; ctx.fillRect(-100, 560, 60, 1000); ctx.fillRect(1140, 560, 60, 1000); // back wall, side panels
    ctx.fillStyle = '#6A4A30'; ctx.fillRect(-100, 896, 1300, 30); ctx.fillStyle = '#1A1218'; ctx.fillRect(-100, 1560, 1300, 500); // rail, floor
    ctx.fillStyle = '#4A3424'; rr(ctx, 120, 1600, 260, 110, 14); ctx.fill(); rr(ctx, 700, 1600, 260, 110, 14); ctx.fill(); ctx.fillStyle = '#C8A060'; ctx.fillRect(230, 1645, 40, 10); ctx.fillRect(810, 1645, 40, 10); // drawers
    glow(540, 900, 600, 'rgba(255,220,170,A)', 0.18);
    const qa = E.out(clamp((t - at('L9') + 0.1) / 0.5));
    ctx.save(); ctx.translate(540, 1080); ctx.scale(0.66, 0.66); ctx.translate(-540, -1080); shirt(960, 1080 + (1 - qa) * 30, '#E8EEF4', 'cotton'); shirt(540, 1080 + (1 - qa) * 30, '#B4662A', 'wool'); shirt(120, 1080 + (1 - qa) * 30, '#4A6AD8', 'syn'); ctx.restore();
    // sparks crackle on the wool and the synthetic
    if (t > at('L9:الصوف')) { spark(500, 1050, 590, 1120, t, 0.5 + 0.3 * Math.sin(t * 25), 0.4); }
    if (t > at('L9:الصناعي')) { spark(230, 1000, 300, 1100, t + 3, 0.5 + 0.3 * Math.sin(t * 21), 0.4); }
    ctx.restore();
    film(lt, true); scrim(0.75);
    return label(817 + dx, 1380, 'قطن', C.good, (t - at('L9:قطن')) / 0.4, 'c') + label(540 + dx, 1380, 'صوف', C.bad, (t - at('L9:الصوف')) / 0.4, 'c') + label(263 + dx, 1380, 'صناعي', C.bad, (t - at('L9:الصناعي')) / 0.4, 'c')
      + rise((t - at('L9:قطن') - 0.1) / 0.4, badge(C.good, ICON.check), `position:absolute;left:${765 + dx}px;top:1440px`)
      + rise((t - at('L9:الصوف') - 0.1) / 0.4, badge(C.bad, X), `position:absolute;left:${488 + dx}px;top:1440px`)
      + rise((t - at('L9:الصناعي') - 0.1) / 0.4, badge(C.bad, X), `position:absolute;left:${211 + dx}px;top:1440px`);
  }

  // ---------------------------------------------------------------- 11. getting out of the car: a hand on the door frame, no spark
  function exitCar(lt, t) {
    const k0 = { x: 560, y: 1350, z: 1.15 }, c = camera([k0, { t: 4, x: 600, y: 1300, z: 1.0 }], lt);
    const qh = E.out(clamp((t - at('L10:خلي') + 0.4) / 0.7));
    carPark(lt, c, k0, { inner: () => {
      // the open door shows its metal frame edge (silver) and the warm cabin light
      ctx.fillStyle = '#140A0E'; ctx.fillRect(560, 980, 290, 760); ctx.fillStyle = '#3A2A2E'; rr(ctx, 600, 1280, 220, 380, 40); ctx.fill(); rr(ctx, 620, 1060, 180, 260, 50); ctx.fill(); glow(700, 1050, 200, 'rgba(255,210,150,A)', 0.25);
      const dg = ctx.createLinearGradient(850, 0, 1160, 0); dg.addColorStop(0, '#5A0E16'); dg.addColorStop(1, '#8A1E28'); ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(850, 990); ctx.lineTo(1160, 1040); ctx.lineTo(1160, 1700); ctx.lineTo(850, 1740); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0C1220'; ctx.beginPath(); ctx.moveTo(860, 1000); ctx.lineTo(1150, 1048); ctx.lineTo(1150, 1200); ctx.lineTo(860, 1180); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#2A0A10'; ctx.fillRect(880, 1300, 240, 18);
      const fg = ctx.createLinearGradient(520, 0, 560, 0); fg.addColorStop(0, '#5A606A'); fg.addColorStop(0.5, '#E8ECF2'); fg.addColorStop(1, '#5A606A'); ctx.fillStyle = fg; ctx.fillRect(520, 980, 44, 760);
      hand(lerp(300, 560, qh), 1290, 0.9, 0, { sleeve: '#2B3346' });
      ctx.fillStyle = '#C89070'; ctx.globalAlpha = qh; rr(ctx, 540, 1215, 40, 40, 16); ctx.fill(); rr(ctx, 540, 1255, 40, 36, 16); ctx.fill(); glow(548, 1250, 160, 'rgba(124,242,154,A)', 0.4); ctx.globalAlpha = 1;
    } });
    rain(lt, 60, 0.3, 5, 2100, 70);
    film(lt, false); scrim(0.7);
    return rise((t - at('L10:حديد')) / 0.45, card(C.good, ICON.hands, 'امسك الحديد'), 'position:absolute;left:540px;top:600px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 12. the car park in the rain, the end card
  function end(lt, t) {
    const k0 = { x: 540, y: 1200, z: 1.0 }, c = camera([k0, { t: 5, x: 540, y: 1140, z: 0.92 }], lt);
    ctx.save(); ctx.filter = 'blur(8px)'; carPark(lt, c, k0, { noKreti: true }); ctx.restore();
    rain(lt, 60, 0.25, 15, 1900, 60); dim(0.78); film(lt, false);
    return CINE.endCard((t - at('L11:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 400, y: 960 }, draw: room },
    { from: 'L2', enter: { type: 'morph' }, draw: macro },
    { from: 'L3', enter: { type: 'whipR' }, draw: arcScene },
    { from: 'L4', enter: { type: 'dip' }, draw: volts },
    { from: 'L5', enter: { type: 'reveal', x: 670, y: 1110, color: 'rgba(190,240,255,A)' }, draw: meters },
    { from: 'L6', enter: { type: 'pull', x: 820, y: 900, ox: 790, oy: 1200 }, draw: winter },
    { from: 'L7', enter: { type: 'zoom', x: 800, y: 770 }, draw: split },
    { from: 'L8', enter: { type: 'whipL' }, draw: keyScene },
    { from: 'L9', enter: { type: 'pull', x: 540, y: 1060 }, draw: wardrobe },
    { from: 'L10', enter: { type: 'reveal', x: 700, y: 620 }, draw: exitCar },
    { from: 'L11', enter: { type: 'dip' }, draw: end }
  ];
})();
