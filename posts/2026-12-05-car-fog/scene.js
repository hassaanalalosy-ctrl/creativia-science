// Reel: why the car windshield fogs up inside in winter and how to clear it (AAA Club Alliance "Best ways to defog";
// Consumer Reports "How to clear up a foggy car windshield"; University of Illinois Physics Van Q&A 1511). Engine 5 (cine).
// Worlds: the driver's seat on a rainy Baghdad night, the windshield fogged, a hand wipes a band → close on the band: streaks,
// the fog creeps back → outside in the rain: the car side, a driver breathing, the windows white → inside the breath: warm air,
// invisible water vapour → at the cold glass: the vapour slows and gathers into droplets, pull back = the fog → the climate panel:
// the A/C button lights → a blueprint cutaway: humid air through the cold coil, water drips out, dry air leaves → low on the dash:
// the defrost vents blow warm air up the glass, the fog clears from the bottom → the panel again: recirculation off, outside air
// in → the clear windshield, the wipers sweep, the car rolls → the end card.
// Meaning colours: cool (glass, cold), water (vapour, droplets), heat (warm breath, heater), good (A/C, dry air), bad.
// Kreti: a sticker on the windshield corner, a small logo on the climate panel, the plate frame outside, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const camera = (keys, lt) => CINE.camera(keys.map((k, i) => (i && !k.ease) ? Object.assign({}, k, { ease: E.inout }) : k), lt);
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a, g = ctx) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dim = a => { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620); };
  const kreti = (x, y, s, a = 0.92) => { if (window.KRETI_IMG) { ctx.globalAlpha = a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = 1; } };
  const SNOW = 'M12 2 V22 M3.5 7 L20.5 17 M3.5 17 L20.5 7 M9 3.5 L12 6 L15 3.5 M9 20.5 L12 18 L15 20.5';
  const RECIRC = 'M2 19 V16 L5 12 H16 L20 16 H22 V19 Z M8 8 C8 4 16 4 16 8 C16 10 13 11 11 11 M12 9 L10.5 11 L12 13';
  const OUTAIR = 'M3 15 H8 L10 11 H16 L18 15 H21 V18 H3 Z M2 7 H15 L12 4 M15 7 L12 10';
  const X = 'M6 6 L18 18 M18 6 L6 18';
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  function leader(x1, y1, x2, y2, col, q) { q = E.out(clamp(q)); if (q <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 0.85; ctx.lineWidth = 4; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, q), lerp(y1, y2, q)); ctx.stroke(); ctx.setLineDash([]); if (q > 0.95) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x2, y2, 9, 0, TAU); ctx.fill(); } ctx.restore(); }

  // ---------------------------------------------------------------- the hand: the back of a right hand, fingers up, palm on the glass
  // origin = the centre of the back of the hand; s = scale. Four fingers with two joints and nails, the thumb low on the left side,
  // knuckles, a sleeve from the lower right. Light from the upper left: the right side of each finger is a little darker.
  function finger(x, y, len, w, ang, skin, shade) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, skin); g.addColorStop(0.65, skin); g.addColorStop(1, shade);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w * 0.42, -len + w * 0.42); ctx.arc(0, -len + w * 0.42, w * 0.42, Math.PI, 0); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,226,206,.75)'; rr(ctx, -w * 0.27, -len + w * 0.12, w * 0.54, w * 0.62, w * 0.24); ctx.fill(); // the nail
    ctx.strokeStyle = 'rgba(110,60,40,.38)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const u of [0.36, 0.66]) { ctx.beginPath(); ctx.moveTo(-w * 0.28, -len * u); ctx.quadraticCurveTo(0, -len * u + 5, w * 0.28, -len * u); ctx.stroke(); }
    ctx.restore();
  }
  function handBack(x, y, s, rot = 0, opt = {}) {
    const skin = '#D99B74', shade = '#A8694A';
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    // the sleeve (a dark winter jacket) from the wrist down to the lower right, with folds and a knitted cuff
    ctx.save(); ctx.translate(30, 210); ctx.rotate(-0.38);
    const sg = ctx.createLinearGradient(-130, 0, 130, 0); sg.addColorStop(0, '#2C3446'); sg.addColorStop(0.5, '#3C465C'); sg.addColorStop(1, '#1C2230'); ctx.fillStyle = sg; rr(ctx, -125, 30, 250, 900, 70); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; for (const fy of [180, 330, 470]) { ctx.beginPath(); ctx.moveTo(-110, fy); ctx.quadraticCurveTo(0, fy + 30, 110, fy - 10); ctx.stroke(); }
    ctx.fillStyle = '#4A3A5A'; rr(ctx, -112, 0, 224, 70, 30); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (let k = -96; k < 100; k += 16) { ctx.beginPath(); ctx.moveTo(k, 6); ctx.lineTo(k, 64); ctx.stroke(); }
    ctx.restore();
    // the wrist and the back of the hand
    const pg = ctx.createLinearGradient(-110, 0, 110, 0); pg.addColorStop(0, skin); pg.addColorStop(0.7, skin); pg.addColorStop(1, shade);
    ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(-72, 200); ctx.lineTo(-100, 40); ctx.quadraticCurveTo(-108, -88, -86, -104); ctx.lineTo(92, -100); ctx.quadraticCurveTo(108, -60, 96, 40); ctx.lineTo(70, 200); ctx.closePath(); ctx.fill();
    // the thumb: starts low on the left side of the hand and points up and out
    ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(-80, 150); ctx.bezierCurveTo(-150, 120, -160, 30, -128, -10); ctx.bezierCurveTo(-110, -30, -96, -20, -92, 10); ctx.closePath(); ctx.fill();
    finger(-112, 90, 170, 52, -0.72, skin, shade);
    // four fingers: index, middle, ring, little (slightly spread)
    const F = [[-66, 176, -0.07, -90], [-22, 198, -0.02, -96], [22, 184, 0.03, -92], [62, 140, 0.12, -72]];
    for (const [fx, len, a, fy] of F) finger(fx, fy, len, fx > 50 ? 36 : 42, a, skin, shade);
    // knuckles and tendons
    ctx.strokeStyle = 'rgba(110,60,40,.3)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const [fx] of F) { ctx.beginPath(); ctx.arc(fx, -92, 13, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.beginPath(); ctx.moveTo(fx * 0.5, 150); ctx.quadraticCurveTo(fx * 0.8, 20, fx, -70); ctx.stroke(); }
    if (opt.wet) { ctx.fillStyle = 'rgba(220,236,255,.45)'; for (const [fx, len] of F) { ctx.beginPath(); ctx.ellipse(fx, -88 - len * 0.6, 9, 22, 0, 0, TAU); ctx.fill(); } }
    ctx.restore();
  }

  // ---------------------------------------------------------------- the rainy Baghdad street seen through the windshield
  const CITY = layer(1700, 1200, g => {
    const sky = g.createLinearGradient(0, 0, 0, 1200); sky.addColorStop(0, '#0A1022'); sky.addColorStop(0.7, '#1E2A48'); sky.addColorStop(1, '#2A2A3A'); g.fillStyle = sky; g.fillRect(0, 0, 1700, 1200);
    const r = rng(11); let x = -20;
    while (x < 1700) { const w = 150 + r() * 200, h = 240 + r() * 380; g.fillStyle = r() < 0.5 ? '#141A2C' : '#1B2236'; g.fillRect(x, 900 - h, w, h);
      g.fillStyle = '#232A40'; g.fillRect(x - 6, 900 - h - 14, w + 12, 14);
      if (r() < 0.5) { g.fillStyle = '#2A3048'; rr(g, x + w * 0.55, 900 - h - 70, 56, 56, 8); g.fill(); }
      for (let wy = 900 - h + 40; wy < 860; wy += 66) for (let wx = x + 24; wx < x + w - 34; wx += 54) if (r() < 0.3) { g.fillStyle = r() < 0.8 ? 'rgba(255,190,110,.8)' : 'rgba(170,210,255,.6)'; g.fillRect(wx, wy, 22, 32); }
      x += w + 14; }
    for (const px of [180, 1380]) { g.strokeStyle = '#0C0F18'; g.lineWidth = 18; g.beginPath(); g.moveTo(px, 920); g.quadraticCurveTo(px + 24, 700, px + 8, 520); g.stroke(); g.fillStyle = '#0C0F18'; for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.42; g.beginPath(); g.ellipse(px + 8 + Math.cos(a) * 95, 540 + Math.sin(a) * 50, 110, 18, a, 0, TAU); g.fill(); } }
    // the wet road with lamp reflections and the tail lights of a car ahead
    const rd = g.createLinearGradient(0, 900, 0, 1200); rd.addColorStop(0, '#1C1E2A'); rd.addColorStop(1, '#0C0D14'); g.fillStyle = rd; g.fillRect(0, 900, 1700, 300);
    g.filter = 'blur(8px)'; for (const [lx, col, w] of [[420, 'rgba(255,180,100,', 32], [1180, 'rgba(255,180,100,', 32], [788, 'rgba(255,60,60,', 18], [888, 'rgba(255,60,60,', 18]]) { g.fillStyle = col + '.35)'; g.fillRect(lx - w / 2, 905, w, 280); } g.filter = 'none';
    g.fillStyle = 'rgba(0,0,0,.6)'; g.beginPath(); g.ellipse(838, 902, 100, 10, 0, 0, TAU); g.fill(); g.fillStyle = '#0A0B10'; rr(g, 762, 868, 26, 34, 6); g.fill(); rr(g, 888, 868, 26, 34, 6); g.fill(); g.fillStyle = '#10121A'; rr(g, 790, 790, 96, 40, 14); g.fill(); rr(g, 758, 820, 160, 66, 12); g.fill(); g.fillStyle = '#FF3A3A'; rr(g, 768, 840, 34, 16, 6); g.fill(); rr(g, 874, 840, 34, 16, 6); g.fill(); g.fillStyle = '#E8E8E8'; rr(g, 818, 856, 40, 16, 3); g.fill();
    for (const lx of [420, 1180]) { g.fillStyle = '#10121A'; g.fillRect(lx - 6, 520, 12, 390); g.fillStyle = '#FFE0A8'; g.beginPath(); g.arc(lx, 518, 14, 0, TAU); g.fill(); glow(lx, 518, 160, 'rgba(255,190,120,A)', 0.5, g); }
    g.fillStyle = 'rgba(255,255,255,.45)'; for (let k = 0; k < 5; k++) { const w = 6 + k * 5, y = 1000 + k * 40 + k * k * 6; g.fillRect(640 - k * 60 - w / 2, y, w, 14 + k * 6); }
  });
  const CITY_BLUR = layer(1700, 1200, g => { g.filter = 'blur(22px)'; g.drawImage(CITY, 0, 0); g.filter = 'none'; });
  // the windshield: top edge y 470 (x 70..1010), bottom edge y 1440 (x -150..1230)
  const glassPath = () => { ctx.beginPath(); ctx.moveTo(70, 470); ctx.lineTo(1010, 470); ctx.quadraticCurveTo(1150, 900, 1230, 1440); ctx.lineTo(-150, 1440); ctx.quadraticCurveTo(-70, 900, 70, 470); ctx.closePath(); };
  const FOGDOTS = layer(1400, 1000, g => { const r = rng(5); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(235,242,255,${0.12 + r() * 0.35})`; g.beginPath(); g.arc(r() * 1400, r() * 1000, 1 + r() * 3.4, 0, TAU); g.fill(); } });
  // fog 0..1 over the whole glass; band: {x0, x1, y, h, fog} a wiped band (left..right reached), clearY: fog cleared below this y
  function windshield(lt, c, k0, o = {}) {
    const fog = o.fog === undefined ? 1 : o.fog, drive = o.drive || 0;
    ctx.fillStyle = '#07080D'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.save(); glassPath(); ctx.clip();
      const city = (img, a) => { ctx.globalAlpha = a; ctx.drawImage(img, -310 - drive * 40, 330 - drive * 60, 1700 * (1 + drive * 0.08), 1200 * (1 + drive * 0.08)); ctx.globalAlpha = 1; };
      const fogLayer = (f, seed) => { if (f <= 0.01) return; city(CITY_BLUR, f); ctx.fillStyle = `rgba(205,214,230,${0.62 * f})`; ctx.fillRect(-200, 440, 1500, 1020); ctx.globalAlpha = f; ctx.drawImage(FOGDOTS, -160, 450); ctx.globalAlpha = 1; };
      city(CITY, 1);
      // the fog, with a clear region below clearY (defrost) and a wiped band
      ctx.save(); ctx.beginPath(); ctx.rect(-300, 300, 1700, (o.clearY === undefined ? 1500 : o.clearY) - 300); ctx.clip(); fogLayer(fog); ctx.restore();
      if (o.clearY !== undefined && o.clearY < 1440) { const eg = ctx.createLinearGradient(0, o.clearY - 40, 0, o.clearY + 50); eg.addColorStop(0, 'rgba(205,214,230,0)'); eg.addColorStop(0.5, `rgba(205,214,230,${0.4 * fog})`); eg.addColorStop(1, 'rgba(205,214,230,0)'); ctx.fillStyle = eg; ctx.fillRect(-200, o.clearY - 40, 1500, 90); }
      if (o.band && o.band.x1 > o.band.x0) { // the wiped band: thin fog left behind and streaks
        const b = o.band, by = xx => b.y + Math.sin(xx * 0.008) * 34; ctx.save(); ctx.beginPath();
        const r0 = rng(33); for (let xx = b.x0; xx <= b.x1; xx += 22) { const rx = b.h * (0.36 + r0() * 0.1); ctx.moveTo(xx + rx, by(xx)); ctx.ellipse(xx, by(xx) + (r0() - 0.5) * 16, rx, b.h * (0.46 + r0() * 0.08), (r0() - 0.5) * 0.4, 0, TAU); }
        ctx.clip(); city(CITY, 1); fogLayer(b.fog || 0);
        ctx.strokeStyle = 'rgba(225,232,245,.22)'; ctx.lineCap = 'round'; ctx.filter = 'blur(3px)';
        for (let i = 0; i < 4; i++) { ctx.lineWidth = 14; ctx.beginPath(); for (let xx = b.x0; xx <= b.x1; xx += 30) { const yy = by(xx) - 62 + i * 40; xx === b.x0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke(); }
        ctx.filter = 'none'; ctx.restore();
      }
      // rain drops on the outside of the glass (visible where the glass is clear)
      if (o.rain) { const r = rng(21); for (let i = 0; i < 70; i++) { const x = -100 + r() * 1300, y = 470 + ((r() * 970 + lt * (20 + r() * 60)) % 970); ctx.fillStyle = 'rgba(200,215,240,.35)'; ctx.beginPath(); ctx.ellipse(x, y, 4 + r() * 5, 6 + r() * 7, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(x - 2, y - 3, 2, 0, TAU); ctx.fill(); } }
      if (o.wiper !== undefined) { const a = -1.4 + Math.abs(Math.sin(o.wiper)) * 1.25; for (const px of [260, 760]) { ctx.save(); ctx.translate(px, 1460); ctx.rotate(a); ctx.fillStyle = '#0A0B10'; rr(ctx, -6, -560, 12, 560, 6); ctx.fill(); ctx.fillStyle = '#16171E'; rr(ctx, -10, -560, 20, 340, 8); ctx.fill(); ctx.restore(); } }
      // the Kreti sticker on the lower left corner of the glass (inside), behind a little fog
      if (!o.noSticker) {
      ctx.fillStyle = 'rgba(16,12,26,.92)'; rr(ctx, 90, 1270, 100, 100, 20); ctx.fill(); ctx.strokeStyle = '#C08BFF'; ctx.lineWidth = 4; rr(ctx, 90, 1270, 100, 100, 20); ctx.stroke(); kreti(140, 1320, 76, 1); ctx.fillStyle = `rgba(215,224,240,${0.25 * fog})`; rr(ctx, 86, 1266, 108, 108, 22); ctx.fill(); }
      ctx.restore();
      // the frame: roof liner, A-pillars, mirror mount, the dashboard
      ctx.fillStyle = '#121219'; ctx.beginPath(); ctx.moveTo(-400, 0); ctx.lineTo(1500, 0); ctx.lineTo(1500, 470); ctx.lineTo(1010, 470); ctx.lineTo(70, 470); ctx.lineTo(-400, 470); ctx.fill();
      const lg = ctx.createLinearGradient(0, 330, 0, 470); lg.addColorStop(0, '#16161E'); lg.addColorStop(1, '#24242E'); ctx.fillStyle = lg; ctx.fillRect(-400, 330, 1900, 140);
      ctx.fillStyle = '#0D0D13'; ctx.beginPath(); ctx.moveTo(-400, 470); ctx.lineTo(70, 470); ctx.quadraticCurveTo(-70, 900, -150, 1440); ctx.lineTo(-400, 1440); ctx.fill();
      ctx.beginPath(); ctx.moveTo(1500, 470); ctx.lineTo(1010, 470); ctx.quadraticCurveTo(1150, 900, 1230, 1440); ctx.lineTo(1500, 1440); ctx.fill();
      dashboard(lt, o);
    });
  }
  function dashboard(lt, o = {}) {
    const dg = ctx.createLinearGradient(0, 1420, 0, 2100); dg.addColorStop(0, '#2A2A34'); dg.addColorStop(0.12, '#1A1A22'); dg.addColorStop(1, '#0B0B10'); ctx.fillStyle = dg;
    ctx.beginPath(); ctx.moveTo(-400, 1460); ctx.quadraticCurveTo(540, 1400, 1500, 1460); ctx.lineTo(1500, 2400); ctx.lineTo(-400, 2400); ctx.fill();
    // the defrost vent slot along the bottom of the glass
    ctx.fillStyle = '#060609'; rr(ctx, 120, 1440, 840, 22, 11); ctx.fill(); ctx.strokeStyle = '#2E2E38'; ctx.lineWidth = 3; for (let x = 140; x < 950; x += 26) { ctx.beginPath(); ctx.moveTo(x, 1443); ctx.lineTo(x + 8, 1459); ctx.stroke(); }
    // the gauge hood and two dials (behind the wheel)
    ctx.fillStyle = '#121218'; ctx.beginPath(); ctx.ellipse(330, 1560, 220, 90, 0, Math.PI, 0); ctx.fill();
    for (const dx of [250, 410]) { ctx.fillStyle = '#05060A'; ctx.beginPath(); ctx.arc(dx, 1600, 66, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(127,224,255,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(dx, 1600, 56, Math.PI * 0.8, Math.PI * 2.2); ctx.stroke(); ctx.strokeStyle = C.heat; ctx.beginPath(); ctx.moveTo(dx, 1600); ctx.lineTo(dx + Math.cos(-2.2) * 46, 1600 + Math.sin(-2.2) * 46); ctx.stroke(); }
    // the climate panel in the centre console
    panel(760, 1650, 0.55, o);
    // the steering wheel rim in the foreground
    ctx.save(); ctx.strokeStyle = '#0A0A0E'; ctx.lineWidth = 64; ctx.beginPath(); ctx.arc(330, 1990, 360, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(330, 1990, 384, Math.PI * 1.16, Math.PI * 1.7); ctx.stroke(); ctx.restore();
  }
  // the climate panel: origin = its centre, s = scale. o.ac 0..1 (A/C lit), o.press 0..1, o.heat 0..1 (knob to red), o.recirc 0..1 (lit)
  function panel(x, y, s, o = {}) {
    const ac = o.ac || 0, heat = o.heat === undefined ? 0.3 : o.heat, rc = o.recirc === undefined ? 1 : o.recirc;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.filter = 'blur(16px)'; rr(ctx, -330, -150, 660, 320, 40); ctx.fill(); ctx.filter = 'none';
    const pg = ctx.createLinearGradient(0, -160, 0, 160); pg.addColorStop(0, '#30303A'); pg.addColorStop(1, '#15151C'); ctx.fillStyle = pg; rr(ctx, -330, -160, 660, 320, 40); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 3; rr(ctx, -328, -158, 656, 316, 38); ctx.stroke();
    // the temperature knob on the left: blue to red arc, the pointer turns with heat
    const kx = -200; ctx.lineWidth = 14; ctx.lineCap = 'round';
    const ag = ctx.createLinearGradient(kx - 100, 0, kx + 100, 0); ag.addColorStop(0, C.cool); ag.addColorStop(1, C.hot); ctx.strokeStyle = ag; ctx.beginPath(); ctx.arc(kx, 0, 104, Math.PI * 0.75, Math.PI * 2.25); ctx.stroke();
    ctx.fillStyle = '#202028'; ctx.beginPath(); ctx.arc(kx, 0, 80, 0, TAU); ctx.fill(); ctx.strokeStyle = '#3A3A46'; ctx.lineWidth = 5; ctx.stroke();
    const pa = Math.PI * (0.75 + 1.5 * heat); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(kx + Math.cos(pa) * 26, Math.sin(pa) * 26); ctx.lineTo(kx + Math.cos(pa) * 66, Math.sin(pa) * 66); ctx.stroke();
    // three buttons: A/C (snowflake), defrost (windshield with waves), recirculation (car with an arrow)
    const btn = (bx, by, lit, col, path, press) => {
      ctx.save(); ctx.translate(bx, by + press * 6); ctx.fillStyle = '#0E0E14'; rr(ctx, -66, -52, 132, 104, 22); ctx.fill(); ctx.strokeStyle = '#3A3A46'; ctx.lineWidth = 4; rr(ctx, -66, -52, 132, 104, 22); ctx.stroke();
      ctx.save(); ctx.translate(-30, -36); ctx.scale(2.5, 2.5); ctx.strokeStyle = lit > 0.5 ? col : '#8A8A96'; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(new Path2D(path)); ctx.restore();
      ctx.fillStyle = lit > 0.01 ? col : '#3A3A44'; ctx.globalAlpha = 0.3 + 0.7 * lit; ctx.shadowColor = col; ctx.shadowBlur = 20 * lit; rr(ctx, -24, 34, 48, 8, 4); ctx.fill(); ctx.restore();
    };
    btn(30, -60, ac, C.good, SNOW, o.press || 0);
    btn(190, -60, 1, C.heat, 'M3 18 L6 6 H18 L21 18 Z M9 10 C10 12 8 13 9 15 M12 10 C13 12 11 13 12 15 M15 10 C16 12 14 13 15 15', 0);
    btn(110, 92, rc, C.bad, RECIRC, o.rpress || 0);
    ctx.fillStyle = '#fff'; ctx.font = '800 26px Rubik'; ctx.textAlign = 'center'; ctx.fillText('A/C', 30, 22 + (o.press || 0) * 6);
    kreti(250, 96, 60, 0.95);
    ctx.restore();
  }

  // ---------------------------------------------------------------- 1. hook: the fogged windshield, a hand wipes a band
  const HOOK_END = { x: 560, y: 1000, z: 1.16 };
  function hook(lt, t) {
    const k0 = { x: 540, y: 1060, z: 1.0 }, tw = at('L0:وتمسحه') - at('L0'), tEnd = at('L1') - at('L0');
    const c = camera([k0, { t: Math.max(0.6, tw), x: 520, y: 1030, z: 1.08, ease: E.inout }, Object.assign({ t: tEnd, ease: E.inout }, HOOK_END)], lt);
    const qw = E.inout(clamp((lt - tw + 0.2) / 1.6)), hx = lerp(250, 830, qw), hy = 1000 + Math.sin(qw * Math.PI * 3) * 26;
    const handIn = E.out(clamp((lt - tw + 0.9) / 0.7));
    windshield(lt, c, k0, { fog: lerp(0.5, 1, E.inout(clamp((t - at('L0:يتغبش') + 0.3) / 1.0))), band: { x0: 170, x1: lerp(170, hx + 40, clamp(qw * 1.05)), y: 1000, h: 190, fog: 0.05 } });
    withCam(c, () => { if (handIn > 0) handBack(hx, lerp(1700, hy + 60, handIn), 0.95, -0.12 + Math.sin(qw * TAU * 1.5) * 0.06); });
    film(lt, false); scrim(0.75);
    return '';
  }
  // ---------------------------------------------------------------- 2. close on the band: streaks, the fog creeps back
  function streaks(lt, t) {
    const k0 = { x: 560, y: 1000, z: 1.9 }, tr = at('L1:ترجع') - at('L1');
    const c = camera([k0, { t: Math.max(0.6, tr - 0.2), x: 640, y: 990, z: 2.05, ease: E.inout }, { t: tr + 0.8, x: 600, y: 1000, z: 2.45, ease: E.inout }, { t: tr + 2.6, x: 580, y: 1000, z: 2.55 }], lt);
    const qb = E.inout(clamp((t - at('L1:ترجع') + 0.2) / 1.8));
    windshield(lt, c, k0, { fog: 1, band: { x0: 170, x1: 870, y: 1000, h: 190, fog: lerp(0.05, 0.8, qb) } });
    film(lt, false); scrim(0.8);
    const q1 = (t - at('L1:خطوط')) / 0.4, [sx, sy] = proj(c, 560, 990);
    leader(380, 1290, sx - 40, sy + 30, C.bad, q1 * 1.2 - 0.3);
    return label(380, 1320, 'خطوط', C.bad, q1, 'c') + label(720, 1320, 'الغبشة ترجع', C.bad, (t - at('L1:ترجع')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 3. outside in the rain: the car side, a driver breathing, white windows
  const STREET = layer(1900, 1100, g => {
    const r = rng(3); let x = -40;
    while (x < 1900) { const w = 130 + r() * 170, h = 280 + r() * 460; g.fillStyle = r() < 0.5 ? '#121828' : '#182032'; g.fillRect(x, 1100 - h, w, h);
      for (let wy = 1100 - h + 30; wy < 1060; wy += 54) for (let wx = x + 20; wx < x + w - 30; wx += 46) if (r() < 0.3) { g.fillStyle = 'rgba(255,190,110,.7)'; g.fillRect(wx, wy, 22, 30); }
      x += w + 10; }
  });
  function rain(lt, n, a, seed, sp = 2000, len = 70, slant = -0.08) {
    const r = rng(seed); ctx.save(); ctx.strokeStyle = `rgba(200,215,240,${a})`; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x0 = r() * (W + 300), s = sp * (0.7 + r() * 0.6), y = ((r() * H + lt * s) % (H + 200)) - 100; if (y > 230 && y < 520) continue; ctx.lineWidth = 2 + r() * 2; ctx.beginPath(); ctx.moveTo(x0 + y * slant, y); ctx.lineTo(x0 + (y + len) * slant, y + len); ctx.stroke(); }
    ctx.restore();
  }
  // a silver saloon, side view facing left; origin top-left of a 1500 x 640 box; win: fog on the windows 0..1; driver: breath phase
  function car(lt, win, breathQ) {
    const bg = ctx.createLinearGradient(0, 180, 0, 640); bg.addColorStop(0, '#C9CED8'); bg.addColorStop(0.5, '#8E95A4'); bg.addColorStop(1, '#3A3F4A'); ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(40, 330); ctx.quadraticCurveTo(60, 260, 220, 240); ctx.lineTo(380, 230); ctx.quadraticCurveTo(470, 90, 620, 70); ctx.lineTo(1000, 70); ctx.quadraticCurveTo(1120, 80, 1220, 230); ctx.lineTo(1420, 250); ctx.quadraticCurveTo(1490, 270, 1490, 360); ctx.lineTo(1490, 560); ctx.lineTo(30, 560); ctx.closePath(); ctx.fill();
    // windows: the warm cabin inside, the driver, the fog
    const winPath = () => { ctx.beginPath(); ctx.moveTo(420, 230); ctx.quadraticCurveTo(500, 105, 630, 96); ctx.lineTo(990, 96); ctx.quadraticCurveTo(1090, 110, 1180, 230); ctx.closePath(); };
    ctx.save(); winPath(); ctx.clip();
    const ig = ctx.createLinearGradient(0, 90, 0, 240); ig.addColorStop(0, '#3A2A22'); ig.addColorStop(1, '#6A4A32'); ctx.fillStyle = ig; ctx.fillRect(400, 80, 800, 170);
    glow(700, 200, 260, 'rgba(255,170,90,A)', 0.4);
    // the driver: head and shoulders in profile facing left (towards the windshield), a jacket, short hair
    ctx.fillStyle = '#1E2434'; ctx.beginPath(); ctx.moveTo(640, 250); ctx.quadraticCurveTo(650, 190, 720, 180); ctx.quadraticCurveTo(790, 185, 800, 250); ctx.fill();
    ctx.fillStyle = '#B57A58'; ctx.fillRect(690, 158, 34, 30);
    ctx.fillStyle = '#C88A64'; ctx.beginPath(); ctx.ellipse(705, 128, 40, 48, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(668, 122); ctx.lineTo(654, 140); ctx.lineTo(668, 146); ctx.fill();
    ctx.fillStyle = '#1A1210'; ctx.beginPath(); ctx.ellipse(716, 100, 40, 28, 0.2, Math.PI, TAU); ctx.fill(); ctx.fillRect(724, 98, 22, 34);
    ctx.fillStyle = '#2A1A14'; ctx.beginPath(); ctx.arc(684, 118, 4, 0, TAU); ctx.fill();
    // the breath puffs from the mouth towards the windshield (left)
    for (let i = 0; i < 4; i++) { const u = ((lt * 0.45 + i / 4) % 1); ctx.fillStyle = `rgba(240,244,255,${0.35 * breathQ * Math.sin(u * Math.PI)})`; ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.ellipse(660 - u * 200, 150 - u * 30, 26 + u * 50, 16 + u * 24, 0, 0, TAU); ctx.fill(); ctx.filter = 'none'; }
    ctx.fillStyle = `rgba(215,222,236,${0.78 * win})`; ctx.fillRect(400, 80, 800, 170);
    const r = rng(4); for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,246,255,${(0.2 + r() * 0.3) * win})`; ctx.beginPath(); ctx.arc(420 + r() * 760, 100 + r() * 130, 1 + r() * 3, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = '#2A2E38'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(800, 96); ctx.lineTo(800, 236); ctx.stroke();
    ctx.strokeStyle = 'rgba(30,34,44,.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(800, 240); ctx.lineTo(800, 540); ctx.moveTo(420, 250); ctx.lineTo(420, 540); ctx.moveTo(1180, 250); ctx.lineTo(1180, 540); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, 380); ctx.lineTo(1490, 370); ctx.stroke();
    ctx.fillStyle = '#FFF2C0'; rr(ctx, 36, 300, 60, 34, 12); ctx.fill(); glow(40, 316, 140, 'rgba(255,240,190,A)', 0.5); ctx.fillStyle = '#C0202A'; rr(ctx, 1458, 290, 30, 50, 8); ctx.fill();
    // the plate frame with the Kreti mark at the back
    ctx.fillStyle = '#EDEFF4'; rr(ctx, 1380, 440, 100, 50, 8); ctx.fill(); kreti(1430, 465, 40, 1);
    for (const wx of [300, 1250]) { ctx.fillStyle = '#0A0B0E'; ctx.beginPath(); ctx.arc(wx, 560, 120, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#16171C'; ctx.beginPath(); ctx.arc(wx, 560, 98, 0, TAU); ctx.fill(); ctx.fillStyle = '#7A808C'; ctx.beginPath(); ctx.arc(wx, 560, 52, 0, TAU); ctx.fill(); }
  }
  const CAR_AT = { x: 0, y: 1020 };
  function outside(lt, t) {
    const tb = at('L2:تنفسك') - at('L2');
    const k0 = { x: 700, y: 1150, z: 0.95 }, c = camera([k0, { t: Math.max(0.5, tb - 0.3), x: 500, y: 1120, z: 1.1, ease: E.inout }, { t: tb + 0.9, x: CAR_AT.x + 430, y: CAR_AT.y + 140, z: 2.0, ease: E.inout }, { t: tb + 3, x: CAR_AT.x + 420, y: CAR_AT.y + 140, z: 2.1 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#05070E'); sky.addColorStop(0.55, '#141A2C'); sky.addColorStop(1, '#0A0C14'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.35), () => { ctx.drawImage(STREET, -420, 260); glow(120, 760, 280, 'rgba(255,170,90,A)', 0.5); glow(1000, 700, 240, 'rgba(255,170,90,A)', 0.4); });
    withCam(camD(c, k0, 0.7), () => { const gg = ctx.createLinearGradient(0, 1350, 0, 2200); gg.addColorStop(0, '#1A1C26'); gg.addColorStop(1, '#07080C'); ctx.fillStyle = gg; ctx.fillRect(-500, 1350, 2100, 1000);
      ctx.fillStyle = '#2A2C36'; ctx.fillRect(-500, 1370, 2100, 18); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(-500, 1370, 2100, 4); // the kerb
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = 'blur(12px)'; for (const [x, col] of [[120, 'rgba(255,170,90,.4)'], [1000, 'rgba(255,170,90,.35)'], [40, 'rgba(255,240,190,.35)']]) { ctx.fillStyle = col; ctx.fillRect(x - 30, 1480, 60, 420); } ctx.restore();
      const pr = rng(12); for (let i = 0; i < 5; i++) { const px = -200 + pr() * 1400, py = 1560 + pr() * 300; ctx.fillStyle = 'rgba(120,140,180,.12)'; ctx.beginPath(); ctx.ellipse(px, py, 160, 26, 0, 0, TAU); ctx.fill();
        for (let k = 0; k < 2; k++) { const u = (lt * 0.9 + k * 0.5 + i * 0.3) % 1; ctx.strokeStyle = `rgba(200,215,240,${0.35 * (1 - u)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(px + 40 * k, py, 10 + u * 60, 3 + u * 12, 0, 0, TAU); ctx.stroke(); } }
      ctx.fillStyle = '#14161E'; ctx.fillRect(110, 640, 14, 740); ctx.fillRect(990, 600, 14, 780); ctx.fillStyle = '#FFE0A8'; ctx.beginPath(); ctx.arc(117, 640, 14, 0, TAU); ctx.arc(997, 600, 14, 0, TAU); ctx.fill(); });
    withCam(c, () => { ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.ellipse(CAR_AT.x + 550, CAR_AT.y + 405, 600, 30, 0, 0, TAU); ctx.fill(); ctx.save(); ctx.translate(CAR_AT.x, CAR_AT.y); ctx.scale(0.72, 0.72); car(lt, 1, E.out(clamp((t - at('L2:تنفسك') + 0.6) / 0.5))); ctx.restore(); });
    rain(lt, 80, 0.32, 7, 2100, 80);
    film(lt, false); scrim(0.75);
    return '';
  }

  // ---------------------------------------------------------------- 4. inside the breath: warm air carries invisible water vapour
  const MOL = Array.from({ length: 46 }, (_, i) => { const r = rng(100 + i); return { y: 820 + r() * 700, ph: r(), sp: 0.7 + r() * 0.6, rot: r() * TAU, w: r() }; });
  function molecule(x, y, s, a, rot, col = C.water) { // H2O: a big oxygen and two small hydrogens
    if (a <= 0.01 || s <= 0.05) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, 0, 46 * s, 'rgba(88,174,255,A)', 0.5); ctx.restore();
    ctx.fillStyle = '#EAF4FF'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 20 * s, 16 * s, 11 * s, 0, TAU); ctx.fill(); }
    const g = ctx.createRadialGradient(-6 * s, -6 * s, 2, 0, 0, 22 * s); g.addColorStop(0, '#BFE2FF'); g.addColorStop(1, col); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 20 * s, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function breathAir(lt, t) {
    const tv = at('L3:بخار') - at('L3'), k0 = { x: 600, y: 1150, z: 1.15 };
    const c = camera([k0, { t: Math.max(0.5, tv - 0.2), x: 640, y: 1130, z: 1.0, ease: E.inout }, { t: tv + 1.2, x: 600, y: 1150, z: 1.25, ease: E.inout }, { t: tv + 3, x: 620, y: 1160, z: 1.32 }], lt);
    const bg = ctx.createRadialGradient(300, 1100, 100, 540, 1100, 1300); bg.addColorStop(0, '#5A2E1A'); bg.addColorStop(0.5, '#2A1610'); bg.addColorStop(1, '#0C0806'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qv = E.out(clamp((t - at('L3:بخار') + 0.1) / 0.8));
    withCam(c, () => {
      // warm air currents flowing to the right
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      for (let i = 0; i < 16; i++) { const y0 = 640 + i * 70, ph = lt * 1.2 + i; ctx.strokeStyle = `rgba(255,162,67,${0.08 + 0.06 * Math.sin(ph)})`; ctx.lineWidth = 26; ctx.beginPath(); for (let x = -200; x <= 1400; x += 40) { const y = y0 + Math.sin(x * 0.006 + ph) * 40; x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
      ctx.restore();
      // the lips at the left edge, breathing out
      ctx.fillStyle = '#A86A50'; ctx.beginPath(); ctx.ellipse(40, 1150, 170, 300, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#C47A68'; ctx.beginPath(); ctx.ellipse(170, 1110, 70, 46, 0.1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(170, 1200, 74, 50, -0.1, 0, TAU); ctx.fill(); ctx.fillStyle = '#3A1410'; ctx.beginPath(); ctx.ellipse(200, 1155, 30, 26, 0, 0, TAU); ctx.fill();
      // the water vapour: invisible at first (only a shimmer), then shown
      for (const m of MOL) { const u = (m.ph + lt * 0.16 * m.sp) % 1, x = lerp(60, 1300, u), y = m.y + Math.sin(lt * 1.6 + m.rot) * 22;
        if (qv < 0.05) { ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 18, 0, TAU); ctx.stroke(); }
        molecule(x, y, E.back(clamp(qv * 1.4 - m.w * 0.4)), clamp(u * 6), m.rot + lt * 2); }
    });
    film(lt, true); scrim(0.75);
    const q1 = (t - at('L3:دافي')) / 0.4, q2 = (t - at('L3:بخار')) / 0.4;
    return label(300, 1670, 'هوى دافي', C.heat, q1, 'c') + label(720, 1670, 'بخار مي', C.water, q2, 'c');
  }

  // ---------------------------------------------------------------- 5. at the cold glass: the vapour slows and gathers into droplets
  const DROPS = Array.from({ length: 22 }, (_, i) => { const r = rng(300 + i); return { y: 660 + r() * 1000, s: 0.5 + r() * 0.9, d: r() }; });
  function coldGlass(lt, t) {
    const td = at('L4:قطرات') - at('L4');
    const k0 = { x: 560, y: 1140, z: 1.2 }, c = camera([k0, { t: Math.max(0.5, td - 0.2), x: 640, y: 1140, z: 1.3, ease: E.inout }, { t: td + 1.6, x: 560, y: 1080, z: 0.75, ease: E.inout }, { t: td + 3.5, x: 560, y: 1080, z: 0.72 }], lt);
    const bg = ctx.createLinearGradient(0, 0, W, 0); bg.addColorStop(0, '#2A1610'); bg.addColorStop(0.6, '#141826'); bg.addColorStop(1, '#0A1424'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qd = E.out(clamp((t - at('L4:قطرات') + 0.3) / 1.2));
    withCam(c, () => {
      // the glass slab on the right: cold, cyan, with frost light
      const gg = ctx.createLinearGradient(820, 0, 1400, 0); gg.addColorStop(0, 'rgba(127,224,255,.55)'); gg.addColorStop(0.08, 'rgba(90,170,220,.35)'); gg.addColorStop(1, 'rgba(40,90,140,.5)'); ctx.fillStyle = gg; ctx.fillRect(820, -1000, 900, 4400);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(820, 1100, 500, 'rgba(127,224,255,A)', 0.25); ctx.restore();
      ctx.strokeStyle = C.cool; ctx.lineWidth = 6; ctx.shadowColor = C.cool; ctx.shadowBlur = 24; ctx.beginPath(); ctx.moveTo(820, -1000); ctx.lineTo(820, 3400); ctx.stroke(); ctx.shadowBlur = 0;
      // the rain outside, beyond the glass
      ctx.strokeStyle = 'rgba(200,215,240,.25)'; ctx.lineWidth = 3; const r = rng(2); for (let i = 0; i < 40; i++) { const x = 880 + r() * 700, y = ((r() * 2800 + lt * 1600) % 2800) - 400; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 60); ctx.stroke(); }
      // molecules travel right, slow down at the glass and join the droplets
      for (const m of MOL) { const u = (m.ph + lt * 0.2 * m.sp) % 1, x = lerp(-300, 790, E.out(u)), y = m.y + Math.sin(lt * 1.4 + m.rot) * 14 * (1 - u); molecule(x, y, 0.9, clamp((1 - u) * 5) * clamp(u * 8), m.rot + lt * 2 * (1 - u)); }
      // the droplets on the glass grow (domes seen from the side)
      for (const d of DROPS) { const rad = 18 + 46 * d.s * clamp(qd * 1.4 - d.d * 0.4); if (rad < 19 && qd < 0.05) continue;
        const dg = ctx.createRadialGradient(820 - rad * 0.4, d.y - rad * 0.4, 2, 820 - rad * 0.2, d.y, rad); dg.addColorStop(0, 'rgba(240,250,255,.95)'); dg.addColorStop(0.5, 'rgba(120,190,255,.7)'); dg.addColorStop(1, 'rgba(60,130,220,.55)'); ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(820, d.y, rad, Math.PI / 2, Math.PI * 1.5); ctx.fill(); }
      // pulled back: the droplets become the fog patch on a windshield seen from far
      if (c.z < 0.9) { const a = clamp((0.9 - c.z) / 0.25); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(215,224,240,.25)'; ctx.fillRect(820, -1000, 60, 4400); ctx.globalAlpha = 1; }
    });
    film(lt, false); scrim(0.75);
    const q1 = (t - at('L4:للزجاج')) / 0.4, q2 = (t - at('L4:قطرات')) / 0.4, [dx, dy] = proj(c, 790, 1180);
    leader(500, 1420, dx, dy, C.water, q2 * 1.2 - 0.3);
    return label(400, 660, 'زجاج بارد', C.cool, q1, 'c') + label(480, 1450, 'قطرات صغيرة', C.water, q2, 'c');
  }

  // ---------------------------------------------------------------- 6. the climate panel: the A/C button lights up
  function acPress(lt, t) {
    const ta = at('L5:المكيف') - at('L5');
    const k0 = { x: 740, y: 1500, z: 1.6 }, c = camera([k0, { t: Math.max(0.9, ta - 0.15), x: 770, y: 1500, z: 1.8, ease: E.inout }, { t: ta + 0.45, x: 777, y: 1490, z: 2.5, ease: E.inout }, { t: ta + 1.6, x: 770, y: 1480, z: 2.4, ease: E.inout }], lt);
    const qa = clamp((t - at('L5:المكيف') + 0.05) / 0.25), press = Math.sin(clamp((t - at('L5:المكيف') + 0.15) / 0.3) * Math.PI);
    windshield(lt, c, k0, { fog: 1, ac: qa, press, heat: 0.3 });
    film(lt, false); scrim(0.75);
    const qa2 = (t - at('L5:المكيف') - 0.1) / 0.4, [bx, by] = proj(c, 760 + 30 * 0.55, 1650 - 60 * 0.55 - 40);
    leader(540, 760, bx, by, C.good, qa2 * 1.2 - 0.3);
    return label(540, 720, 'زر المكيف A/C', C.good, qa2, 'c');
  }

  // ---------------------------------------------------------------- 7. blueprint cutaway: humid air through the cold coil, water out, dry air on
  const GRID = layer(1600, 2400, g => { g.fillStyle = '#0B2A4A'; g.fillRect(0, 0, 1600, 2400); g.strokeStyle = 'rgba(160,210,255,.12)'; g.lineWidth = 2; for (let x = 0; x < 1600; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2400); g.stroke(); } for (let y = 0; y < 2400; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(1600, y); g.stroke(); } });
  function coil(lt, t) {
    const tr = at('L6:الرطوبة') - at('L6'), tj = at('L6:جاف') - at('L6');
    const k0 = { x: 530, y: 880, z: 1.25 }, c = camera([k0, { t: Math.max(0.5, tr), x: 540, y: 1140, z: 1.15, ease: E.inout }, { t: Math.max(tr + 0.6, tj), x: 700, y: 1080, z: 1.2, ease: E.inout }, { t: tj + 2, x: 640, y: 1100, z: 1.05, ease: E.inout }], lt);
    withCam(camD(c, k0, 0.5), () => ctx.drawImage(GRID, -260, -240));
    const qr = E.out(clamp((t - at('L6:الرطوبة') + 0.2) / 0.6)), qj = E.out(clamp((t - at('L6:جاف') + 0.2) / 0.6));
    withCam(c, () => {
      ctx.strokeStyle = '#BFE2FF'; ctx.lineWidth = 6; ctx.setLineDash([]);
      // the duct
      ctx.strokeRect(-200, 880, 1480, 380); ctx.strokeStyle = 'rgba(191,226,255,.4)'; ctx.lineWidth = 3; ctx.strokeRect(-190, 890, 1460, 360);
      // the cold coil (evaporator): fins in the middle
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 1070, 260, 'rgba(127,224,255,A)', 0.35); ctx.restore();
      for (let k = 0; k < 13; k++) { const x = 440 + k * 16; ctx.strokeStyle = C.cool; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, 900); ctx.lineTo(x, 1240); ctx.stroke(); }
      ctx.strokeStyle = '#BFE2FF'; ctx.lineWidth = 8; for (let y = 930; y < 1240; y += 60) { ctx.beginPath(); ctx.moveTo(430, y); ctx.lineTo(650, y); ctx.stroke(); }
      // the drain under the coil, water drops falling
      ctx.strokeStyle = '#BFE2FF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(500, 1260); ctx.lineTo(500, 1460); ctx.lineTo(580, 1460); ctx.lineTo(580, 1260); ctx.stroke();
      for (let i = 0; i < 5; i++) { const u = (lt * 0.7 + i / 5) % 1, y = lerp(1250, 1440, u); ctx.globalAlpha = qr * (1 - u * 0.6); ctx.fillStyle = C.water; ctx.beginPath(); ctx.moveTo(540, y - 22); ctx.quadraticCurveTo(556, y, 540, y + 12); ctx.quadraticCurveTo(524, y, 540, y - 22); ctx.fill(); ctx.globalAlpha = 1; }
      // air in from the left with water molecules, out to the right dry (green streams)
      for (const m of MOL.slice(0, 26)) { const u = (m.ph + lt * 0.22 * m.sp) % 1, x = lerp(-180, 430, u), y = 920 + (m.y - 640) * 0.3; molecule(x, y, 0.65, clamp(u * 6) * clamp((1 - u) * 8), m.rot + lt); }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      for (let i = 0; i < 5; i++) { const y0 = 940 + i * 70; ctx.strokeStyle = `rgba(124,242,154,${0.5 * qj})`; ctx.lineWidth = 8; ctx.setLineDash([60, 40]); ctx.lineDashOffset = -lt * 300; ctx.beginPath(); ctx.moveTo(680, y0); ctx.lineTo(lerp(680, 1260, qj), y0); ctx.stroke(); }
      ctx.setLineDash([]); ctx.restore();
      ctx.fillStyle = C.good; ctx.globalAlpha = qj; ctx.beginPath(); ctx.moveTo(1250, 1020); ctx.lineTo(1310, 1070); ctx.lineTo(1250, 1120); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 160, 1290, 90, 60, 10); ctx.fill(); kreti(205, 1320, 44, 0.95);
    });
    film(lt, false); scrim(0.75);
    const [wx, wy] = proj(c, 540, 1520), [cx2, cy2] = proj(c, 540, 900);
    return label(Math.min(900, wx + 220), Math.min(1640, wy), 'رطوبة', C.water, (t - at('L6:الرطوبة')) / 0.4, 'c')
      + label(clamp(cx2, 260, 820), Math.max(640, cy2 - 130), 'برودة', C.cool, (t - at('L6:يسحب')) / 0.4, 'c')
      + label(clamp(proj(c, 980, 0)[0], 300, 800), Math.min(1600, proj(c, 0, 1330)[1] + 20), 'هوى جاف', C.good, (t - at('L6:جاف')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 8. low on the dash: warm air up the glass, the fog clears from the bottom
  function defrost(lt, t) {
    const th = at('L7:الحرارة') - at('L7'), tg = at('L7:الزجاج') - at('L7');
    const k0 = { x: 560, y: 1420, z: 1.45 }, c = camera([k0, { t: Math.max(0.5, th + 0.3), x: 600, y: 1360, z: 1.3, ease: E.inout }, { t: Math.max(th + 0.9, tg + 0.4), x: 540, y: 1150, z: 1.0, ease: E.inout }, { t: tg + 3, x: 540, y: 1080, z: 0.95, ease: E.inout }], lt);
    const qh = E.inout(clamp((t - at('L7:الحرارة') + 0.1) / 0.8)), qc = E.inout(clamp((t - at('L7:ووجه') + 0.2) / 2.6));
    const clearY = lerp(1440, 520, qc);
    windshield(lt, c, k0, { fog: 1, clearY, ac: 1, heat: lerp(0.3, 0.95, qh), rain: true });
    withCam(c, () => { // warm streams rising from the defrost slot up the glass
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      for (let i = 0; i < 9; i++) { const x0 = 260 + i * 85, ph = lt * 2 + i; ctx.strokeStyle = `rgba(255,162,67,${0.22 * clamp(qh * 2)})`; ctx.lineWidth = 16; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const y = Math.max(640, 1440 - k * 40 * clamp(qc * 1.3 + 0.2)), x = x0 + Math.sin(k * 0.5 + ph) * 18; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
      ctx.restore();
    });
    film(lt, false); scrim(0.75);
    return rise((t - at('L7:الحرارة')) / 0.4, card(C.heat, ICON.thermo, 'حرارة عالية'), 'position:absolute;left:0;right:0;top:640px;display:flex;justify-content:center')
      + rise((t - at('L7:ووجه')) / 0.4, card(C.cool, 'M3 18 L6 6 H18 L21 18 Z M9 10 C10 12 8 13 9 15 M12 10 C13 12 11 13 12 15 M15 10 C16 12 14 13 15 15', 'الهوى على الزجاج'), 'position:absolute;left:0;right:0;top:790px;display:flex;justify-content:center');
  }

  // ---------------------------------------------------------------- 9. recirculation off, outside air in
  function recirc(lt, t) {
    const to = at('L8:وطفي') - at('L8'), tj = at('L8:أجف') - at('L8');
    const k0 = { x: 760, y: 1480, z: 2.3 }, c = camera([k0, { t: Math.max(0.4, to + 0.1), x: 800, y: 1520, z: 2.6, ease: E.inout }, { t: Math.max(to + 0.8, tj + 0.3), x: 600, y: 1150, z: 1.4, ease: E.inout }, { t: tj + 2.4, x: 580, y: 1120, z: 1.3, ease: E.inout }], lt);
    const qo = clamp((t - at('L8:وطفي') - 0.05) / 0.2), rp = Math.sin(clamp((t - at('L8:وطفي') + 0.1) / 0.3) * Math.PI);
    windshield(lt, c, k0, { fog: 0.5, clearY: lerp(700, 520, clamp(lt / 3)), ac: 1, heat: 0.95, recirc: 1 - qo, rpress: rp });
    film(lt, false); scrim(0.75);
    const q1 = (t - at('L8:تدوير')) / 0.35, q2 = (t - at('L8:أجف')) / 0.4;
    return rise(q1, `<div style="display:flex;align-items:center;gap:26px;direction:rtl"><div style="position:relative;width:130px;height:130px;border-radius:50%;background:rgba(6,8,12,.9);border:4px solid ${C.bad};display:flex;align-items:center;justify-content:center">${iconSvg('#fff', 76, RECIRC, 2)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:${clamp((t - at('L8:وطفي')) / 0.2)}">${iconSvg(C.bad, 120, X, 2.4)}</div></div><div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">طفي تدوير الهوى</div></div>`, 'position:absolute;left:0;right:0;top:560px;display:flex;justify-content:center')
      + rise(q2, card(C.good, OUTAIR, 'هوى أجف من برا'), 'position:absolute;left:0;right:0;top:720px;display:flex;justify-content:center');
  }

  // ---------------------------------------------------------------- 10. the clear windshield: wipers sweep, the car rolls
  function clear(lt, t) {
    const tc = at('L9:يصفى') - at('L9');
    const k0 = { x: 540, y: 1000, z: 1.0 }, c = camera([k0, { t: Math.max(0.5, tc), x: 560, y: 980, z: 1.08, ease: E.inout }, { t: tc + 2.6, x: 540, y: 960, z: 1.2, ease: E.inout }], lt);
    const qc = E.inout(clamp((t - at('L9') + 0.2) / (tc + 0.4))), drive = E.in(clamp((lt - tc - 0.3) / 2.5));
    windshield(lt, c, k0, { fog: lerp(0.35, 0, qc), ac: 1, heat: 0.95, recirc: 0, rain: true, wiper: lt * 2.2, drive });
    film(lt, false); scrim(0.75);
    return rise((t - at('L9:يصفى')) / 0.4, card(C.good, ICON.check, 'زجاج صافي... يلا'), 'position:absolute;left:0;right:0;top:660px;display:flex;justify-content:center');
  }
  function end(lt, t) {
    const k0 = { x: 540, y: 960, z: 1.2 }, c = camera([k0, { t: 5, x: 540, y: 940, z: 1.3, ease: E.inout }], lt);
    windshield(lt, c, k0, { fog: 0, ac: 1, heat: 0.95, recirc: 0, rain: true, wiper: lt * 2.2, drive: 1 + lt * 0.1, noSticker: true });
    dim(0.62); film(lt, false); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 560, y: 1000 }, draw: streaks },
    { from: 'L2', enter: { type: 'pull', x: 480, y: 940 }, draw: outside },
    { from: 'L3', enter: { type: 'zoom', x: 560, y: 885 }, draw: breathAir },
    { from: 'L4', enter: { type: 'whipR' }, draw: coldGlass },
    { from: 'L5', enter: { type: 'pull', x: 600, y: 1050 }, draw: acPress },
    { from: 'L6', enter: { type: 'iris', x: 565, y: 1295 }, draw: coil },
    { from: 'L7', enter: { type: 'whipU' }, draw: defrost },
    { from: 'L8', enter: { type: 'morph' }, draw: recirc },
    { from: 'L9', enter: { type: 'reveal', x: 540, y: 900 }, draw: clear },
    { from: 'L10', enter: { type: 'none' }, draw: end }
  ];
})();
