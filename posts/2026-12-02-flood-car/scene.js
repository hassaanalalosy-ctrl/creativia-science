// Reel: 30 cm of moving water can carry a car away (rain and flood warnings in Iraq, early Dec 2026). Engine 5 (cine).
// Worlds: a Baghdad street at night in the rain, a car standing in moving floodwater, a depth pole at 30 cm → the car cut
// open in a glass section: its weight down, the water pushing up → the water rises, the tyres leave the road → from above:
// the current turns the car and carries it → at water level: a man's legs in 15 cm of fast water → under the surface: the
// road has collapsed under the murky water → infographic: 3 things → driver's view: a flooded street ahead, turn back
// (tip 1) → a pole and a fallen wire sparking into the water (tip 2) → a car stuck in the water, a man on its roof calling
// for help (tip 3) → the city skyline in the rain, the end card.
// Meaning colours: water blue (water, buoyancy), heat amber (the car's weight), bad red (danger), good green (the right way).
// Kreti: a sticker on the car's rear window, on the depth pole, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, camera, applyCam } = CINE;
  const TAU = Math.PI * 2;
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dim = a => { ctx.fillStyle = `rgba(4,6,14,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 200, 0, 600); g.addColorStop(0, `rgba(4,6,12,${a})`); g.addColorStop(1, 'rgba(4,6,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 600); };
  const UTURN = 'M7 20 V9 a5 5 0 0 1 10 0 V14 M13 11 L17 15 L21 11';
  const BOLTX = 'M13 2 L4 14 H11 L10 22 L20 9 H13 Z';
  const ROOF = 'M3 14 L7 9 H17 L21 14 V18 H3 Z M9 6 a2 2 0 1 0 0.01 0 M9 8 V11';

  // ---------------------------------------------------------------- shared pieces: night city, rain, water, the car
  const CITY = layer(2600, 1000, g => {
    const r = rng(11); let x = 0, k = 0;
    while (x < 2600) {
      const w = 120 + r() * 200, h = 260 + r() * 520, far = k % 2;
      g.fillStyle = far ? '#141A2A' : '#1C2234'; g.fillRect(x, 1000 - h, w, h);
      for (let wy = 1000 - h + 30; wy < 960; wy += 58) for (let wx = x + 18; wx < x + w - 30; wx += 44) if (r() < 0.32) { g.fillStyle = r() < 0.8 ? 'rgba(255,206,140,.75)' : 'rgba(170,210,255,.6)'; g.fillRect(wx, wy, 20, 28); }
      if (k % 5 === 2) { g.fillStyle = '#1C2234'; g.beginPath(); g.ellipse(x + w / 2, 1000 - h, w * 0.4, w * 0.46, 0, Math.PI, 0); g.fill(); g.fillRect(x + w + 8, 1000 - h - 260, 26, h + 260); g.fillRect(x + w, 1000 - h - 190, 42, 12); }
      if (k % 4 === 1) { const px = x + w + 4; g.strokeStyle = '#0E121C'; g.lineWidth = 10; g.beginPath(); g.moveTo(px, 1000); g.quadraticCurveTo(px + 10, 820, px + 6, 700); g.stroke(); g.fillStyle = '#0E121C'; for (let i = 0; i < 8; i++) { g.save(); g.translate(px + 6, 700); g.rotate(-2.8 + i * 0.5); g.beginPath(); g.ellipse(48, 0, 54, 9, 0, 0, TAU); g.fill(); g.restore(); } }
      x += w + 8; k++;
    }
  });
  function sky(lt, flash = 0) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05070F'); g.addColorStop(0.5, '#0E1426'); g.addColorStop(1, '#1A2236'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const cr = rng(7); ctx.save(); ctx.filter = 'blur(30px)'; for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(60,70,96,.35)'; ctx.beginPath(); ctx.ellipse((cr() * 1500 - 200 + lt * 14) % 1500 - 200, 140 + cr() * 420, 360, 110, 0, 0, TAU); ctx.fill(); } ctx.restore();
    if (flash > 0) { ctx.fillStyle = `rgba(200,215,255,${0.35 * flash})`; ctx.fillRect(0, 0, W, H); }
  }
  function rain(lt, n = 220, a = 0.35, slant = -0.18, seed = 3) {
    const r = rng(seed); ctx.save(); ctx.strokeStyle = `rgba(200,215,240,${a})`; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x0 = r() * (W + 300), sp = 1700 + r() * 900, y = ((r() * H + lt * sp) % (H + 200)) - 100, l = 40 + r() * 50; ctx.lineWidth = 1.5 + r() * 2; ctx.beginPath(); ctx.moveTo(x0 + y * slant, y); ctx.lineTo(x0 + (y + l) * slant, y + l); ctx.stroke(); }
    ctx.restore();
  }
  // water from surface y down; flow > 0 = moving right. Murky brown-blue with ripples and street-light reflections.
  function water(y, lt, flow = 1, x0 = -900, x1 = 2000, deep = 1400, lights = true) {
    const g = ctx.createLinearGradient(0, y, 0, y + deep); g.addColorStop(0, 'rgba(70,82,92,.92)'); g.addColorStop(0.15, 'rgba(52,56,52,.95)'); g.addColorStop(1, 'rgba(28,30,26,.98)'); ctx.fillStyle = g; ctx.fillRect(x0, y, x1 - x0, deep);
    if (lights) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = 'blur(10px)'; for (const lx of [-200, 420, 1040, 1660]) { if (lx + 60 < x0 || lx > x1) continue; const rg = ctx.createLinearGradient(0, y, 0, y + 320); rg.addColorStop(0, 'rgba(255,190,110,.4)'); rg.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = rg; ctx.fillRect(lx + 40 + Math.sin(lt * 3 + lx) * 6, y + 6, 46, 320); } ctx.restore(); }
    ctx.strokeStyle = 'rgba(190,210,225,.5)'; ctx.lineWidth = 4; ctx.beginPath();
    for (let x = x0; x <= x1; x += 20) ctx.lineTo(x, y + Math.sin(x * 0.02 - lt * 4 * flow) * 6 + Math.sin(x * 0.007 + lt * 1.3) * 4); ctx.stroke();
    const r = rng(41); ctx.strokeStyle = 'rgba(190,205,215,.28)'; ctx.lineWidth = 3;
    for (let i = 0; i < 40; i++) { const sx = x0 + ((r() * (x1 - x0) + lt * 260 * flow) % (x1 - x0)), sy = y + 30 + r() * 260, l = 40 + r() * 90; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + l / 2, sy - 6, sx + l, sy); ctx.stroke(); }
  }
  function car(x, y, s, rot = 0, haz = 0, sticker = true) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const bg = ctx.createLinearGradient(0, -190, 0, -20); bg.addColorStop(0, '#B8C4D4'); bg.addColorStop(1, '#5E6A7C'); ctx.fillStyle = bg;
    rr(ctx, -230, -118, 460, 92, 30); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-140, -114); ctx.lineTo(-86, -190); ctx.lineTo(96, -190); ctx.lineTo(160, -114); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#16202E'; ctx.beginPath(); ctx.moveTo(-120, -118); ctx.lineTo(-76, -176); ctx.lineTo(-4, -176); ctx.lineTo(-4, -118); ctx.fill(); ctx.beginPath(); ctx.moveTo(8, -118); ctx.lineTo(8, -176); ctx.lineTo(88, -176); ctx.lineTo(136, -118); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-210, -96); ctx.lineTo(210, -96); ctx.stroke();
    ctx.fillStyle = '#0A0C10'; for (const wx of [-136, 136]) { ctx.beginPath(); ctx.arc(wx, -26, 46, 0, TAU); ctx.fill(); ctx.fillStyle = '#7A808A'; ctx.beginPath(); ctx.arc(wx, -26, 18, 0, TAU); ctx.fill(); ctx.fillStyle = '#0A0C10'; }
    ctx.fillStyle = '#FFF4D8'; rr(ctx, 206, -104, 26, 22, 6); ctx.fill();
    ctx.fillStyle = haz ? `rgba(255,170,40,${haz})` : '#B0202A'; rr(ctx, -234, -104, 18, 26, 6); ctx.fill();
    if (sticker && window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, -104, -166, 34, 34);
    ctx.restore();
  }
  function tip(q, n, path, text, col = C.good, y = 600) {
    return rise(q, `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,14,12,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">`
      + `<div style="flex:none;width:84px;height:84px;border-radius:50%;background:${col};color:#06110B;font-weight:900;font-size:56px;display:flex;align-items:center;justify-content:center">${num(n)}</div>`
      + `${iconSvg(col, 70, path)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`,
      `position:absolute;left:540px;top:${y}px;translate:-50% 0`);
  }
  function streetLamps(c, k0, lt) { withCam(camD(c, k0, 0.8), () => { for (const lx of [-200, 420, 1040, 1660]) { ctx.fillStyle = '#0A0D14'; ctx.fillRect(lx - 7, 760, 14, 560); ctx.fillRect(lx - 7, 760, 70, 10); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(lx + 60, 780, 170, 'rgba(255,190,110,A)', 0.55); ctx.restore(); ctx.fillStyle = '#FFE2B0'; rr(ctx, lx + 44, 768, 34, 14, 6); ctx.fill(); } }); }

  // ---------------------------------------------------------------- 1. hook: a car in moving floodwater, the depth pole at 30
  function hook(lt, t) {
    const k0 = { x: 630, y: 1200, z: 1.3 }, c = camera([k0, { t: 4.2, x: 640, y: 1230, z: 1.45 }], lt);
    const fl = lt > 0.6 && lt < 0.75 ? 1 : lt > 0.82 && lt < 0.9 ? 0.6 : 0;
    sky(lt, fl);
    withCam(camD(c, k0, 0.4), () => ctx.drawImage(CITY, -900, 420));
    streetLamps(c, k0, lt);
    const t30 = at('L0:30'), q = E.out(clamp((t - t30 + 0.2) / 1.2)), lvl = 1380 - 86 * q; // 30 cm ≈ 86 units at this car size
    withCam(c, () => {
      ctx.fillStyle = '#20242C'; ctx.fillRect(-900, 1380, 2900, 700); // the road under the water
      car(520 + Math.sin(lt * 1.4) * 4 * q, 1380 - 2 * q, 0.95, Math.sin(lt * 1.1) * 0.01 * q);
      water(lvl, lt, 1.4);
      // the depth pole on the pavement, right
      ctx.fillStyle = '#E8E4DA'; ctx.fillRect(960, 1060, 18, 330); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#E8E4DA' : '#D0343C'; ctx.fillRect(960, 1380 - k * 43 - 43, 18, 43); }
      ctx.strokeStyle = C.water; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(940, 1294); ctx.lineTo(1000, 1294); ctx.stroke();
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, 950, 1020, 38, 38);
      // splashes from the rain on the water
      const sr = rng(5); ctx.strokeStyle = 'rgba(220,230,240,.5)'; ctx.lineWidth = 2; for (let i = 0; i < 26; i++) { const u = (lt * 2 + sr()) % 1, sx = sr() * 1900 - 500; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(sx, lvl + 30 + sr() * 200, 6 + u * 26, 2 + u * 6, 0, 0, TAU); ctx.stroke(); } ctx.globalAlpha = 1;
    });
    rain(lt, 240, 0.32);
    film(lt, false); scrim(0.75);
    const [px, py] = proj(c, 960, 1294);
    return label(Math.min(px - 30, 930), py, '30 سم', C.water, (t - t30 - 0.6) / 0.4, 'l');
  }

  // ---------------------------------------------------------------- 2-3. the car in a glass section: weight down, water pushes up, it floats
  function arrow(x, y0, y1, col, w = 16) { ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke(); const d = Math.sign(y1 - y0); ctx.beginPath(); ctx.moveTo(x - w * 1.8, y1 - d * w * 2); ctx.lineTo(x, y1 + d * w * 0.8); ctx.lineTo(x + w * 1.8, y1 - d * w * 2); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; }
  function tank(lt, t, phase) {
    const k0 = phase ? { x: 540, y: 1180, z: 1.1 } : { x: 540, y: 1220, z: 1.5 };
    const c = phase ? camera([k0, { t: 3.6, x: 540, y: 1100, z: 1.0 }], lt) : camera([k0, { t: 3.2, x: 540, y: 1180, z: 1.1 }], lt);
    const g = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1300); g.addColorStop(0, '#16223A'); g.addColorStop(1, '#05080F'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // blueprint grid behind
    withCam(camD(c, k0, 0.5), () => { ctx.strokeStyle = 'rgba(120,170,255,.08)'; ctx.lineWidth = 2; for (let x = -400; x < 1500; x += 80) { ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x, 2200); ctx.stroke(); } for (let y = -200; y < 2200; y += 80) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1500, y); ctx.stroke(); } });
    const tW = at('L1:طن'), tU = at('L1:يرفعها'), qW = E.back(clamp((t - tW + 0.1) / 0.5)), qU = E.out(clamp((t - tU + 0.1) / 0.9));
    const rise2 = phase ? E.inout(clamp((t - at('L2') + 0.1) / 2.4)) : 0, lift = phase ? E.inout(clamp((t - at('L2:تطوف') + 0.2) / 0.9)) : 0;
    const road = 1480, lvl = phase ? road - lerp(40, 140, rise2) - 40 * lift : road - lerp(0, 40, qU);
    withCam(c, () => {
      // the glass section: road, side walls
      ctx.fillStyle = '#2A2E36'; ctx.fillRect(60, road, 960, 60); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(60, road, 960, 6);
      ctx.strokeStyle = 'rgba(190,220,255,.35)'; ctx.lineWidth = 6; ctx.strokeRect(60, 900, 960, 640);
      const y = road - 30 * lift - (phase ? 0 : 10 * qU);
      car(540, y, 0.95, lift * Math.sin(lt * 2) * 0.03);
      // water inside the section
      ctx.save(); ctx.beginPath(); ctx.rect(63, 903, 954, 634); ctx.clip();
      const wg = ctx.createLinearGradient(0, lvl, 0, road); wg.addColorStop(0, 'rgba(88,174,255,.55)'); wg.addColorStop(1, 'rgba(40,90,170,.7)'); ctx.fillStyle = wg; ctx.fillRect(63, lvl, 954, road - lvl);
      ctx.strokeStyle = 'rgba(200,230,255,.8)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 63; x <= 1017; x += 16) ctx.lineTo(x, lvl + Math.sin(x * 0.03 - lt * 5) * 5); ctx.stroke();
      ctx.restore();
      // forces: the weight (amber, down) and the water's push (blue, up)
      const shrink = phase ? 1 - 0.75 * E.out(clamp((t - at('L2:تخف') + 0.1) / 0.8)) : 1;
      if (qW > 0) arrow(540, phase ? 960 : 880, (phase ? 960 : 880) + 120 * qW * shrink + 20, C.heat, 18);
      ctx.fillStyle = `rgba(0,0,0,${0.5 * (1 - lift)})`; ctx.beginPath(); ctx.ellipse(540, road + 4, 200 * (1 - 0.4 * lift), 16, 0, 0, TAU); ctx.fill();
      if (qU > 0) for (const ax of [250, 830]) arrow(ax, road + 200, road + 200 - 170 * qU * (1 + rise2 * 0.5), C.water, 14);
    });
    film(lt, false); scrim(0.75);
    let html = '';
    const [wx, wy] = proj(c, 540, 820);
    if (!phase) html += label(wx, Math.max(580, wy - 50), 'أكثر من طن', C.heat, (t - tW) / 0.4, 'c');
    if (phase) {
      // the water level counter on the left and the "on the road" bar on the right
      const cm = Math.round(lerp(15, 30, rise2));
      html += rise((t - at('L2') - 0.1) / 0.4, `<div style="direction:rtl;font-weight:900;font-size:130px;line-height:1;color:${C.water};text-shadow:0 0 40px ${C.water}88">${num(cm)}<span style="font-size:56px;margin-right:12px">سم</span></div>`, 'position:absolute;left:540px;top:570px;translate:-50% 0');
      const [lx, ly] = proj(c, 540, road + 150);
      html += label(lx, Math.min(1660, ly), lift > 0.5 ? 'العجلات ما تلمس الشارع' : 'الماي يدفع لفوق', lift > 0.5 ? C.bad : C.water, (t - at('L2') - 0.6) / 0.4, 'c');
    } else {
      const [lx, ly] = proj(c, 540, 1640);
      html += label(lx, Math.min(1660, ly), 'الماي يدفع لفوق', C.water, (t - tU) / 0.4, 'c');
    }
    return html;
  }

  // ---------------------------------------------------------------- 4. from above: the current turns the car and carries it
  function above(lt, t) {
    const k0 = { x: 540, y: 1000, z: 1.25 }, c = camera([k0, { t: 3.4, x: 640, y: 1000, z: 1.0 }], lt);
    ctx.fillStyle = '#0A0E16'; ctx.fillRect(0, 0, W, H);
    const tp = at('L3:يسحبها'), q = E.out(clamp((t - tp + 0.1) / 1.6));
    withCam(c, () => {
      // pavements and building roofs at the sides, the flooded street in the middle
      ctx.fillStyle = '#1A1F2A'; ctx.fillRect(-600, 200, 2400, 480); ctx.fillRect(-600, 1340, 2400, 600);
      const rr2 = rng(8); for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? '#222838' : '#1C2232'; ctx.fillRect(-600 + i * 210, 220 + rr2() * 60, 190, 400); ctx.fillRect(-600 + i * 210, 1380 + rr2() * 40, 190, 500); }
      const g = ctx.createLinearGradient(0, 680, 0, 1340); g.addColorStop(0, '#2E3A3C'); g.addColorStop(0.5, '#3A4644'); g.addColorStop(1, '#2E3A3C'); ctx.fillStyle = g; ctx.fillRect(-600, 680, 2400, 660);
      // current streaks
      const r = rng(13); ctx.lineCap = 'round';
      for (let i = 0; i < 70; i++) { const y = 700 + r() * 620, sp = 300 + r() * 300, x = ((r() * 2400 + lt * sp) % 2400) - 600, l = 60 + r() * 140; ctx.strokeStyle = `rgba(200,215,220,${0.15 + r() * 0.25})`; ctx.lineWidth = 3 + r() * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + l / 2, y + Math.sin(i) * 8, x + l, y); ctx.stroke(); }
      // debris
      for (let i = 0; i < 6; i++) { const x = ((i * 380 + lt * 380) % 2400) - 600, y = 760 + (i * 97) % 520; ctx.fillStyle = '#5A4A38'; ctx.save(); ctx.translate(x, y); ctx.rotate(lt + i); ctx.fillRect(-16, -5, 32, 10); ctx.restore(); }
      // the car from above, rotating and drifting with the current
      const cx = lerp(420, 900, q), cy = lerp(1010, 1060, q), rot = lerp(-0.05, 0.9, q);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
      ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(ctx, -200, -86, 420, 190, 50); ctx.fill();
      const bg = ctx.createLinearGradient(0, -90, 0, 90); bg.addColorStop(0, '#9AA6B6'); bg.addColorStop(1, '#6A7686'); ctx.fillStyle = bg; rr(ctx, -210, -92, 420, 184, 50); ctx.fill();
      ctx.fillStyle = '#16202E'; rr(ctx, -90, -74, 210, 148, 30); ctx.fill(); ctx.fillStyle = '#8A96A6'; rr(ctx, -60, -60, 140, 120, 18); ctx.fill();
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, -12, -18, 36, 36);
      ctx.fillStyle = '#FFF4D8'; rr(ctx, 196, -80, 12, 34, 4); ctx.fill(); rr(ctx, 196, 46, 12, 34, 4); ctx.fill();
      ctx.restore();
      // the current arrows
      ctx.strokeStyle = C.water; ctx.fillStyle = C.water; ctx.lineWidth = 12; const qa = E.out(clamp((t - at('L3:الجاري') + 0.1) / 0.5));
      if (qa > 0) for (const ay of [840, 1290]) { const ax = 120 + ((lt * 200) % 300), L = 300 * qa; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + L, ay); ctx.stroke(); ctx.beginPath(); ctx.moveTo(ax + L + 30, ay); ctx.lineTo(ax + L - 10, ay - 24); ctx.lineTo(ax + L - 10, ay + 24); ctx.fill(); }
    });
    rain(lt, 120, 0.22, 0.02, 9);
    film(lt, false); scrim(0.75);
    return label(540, 640, 'الماي الجاري', C.water, (t - at('L3:الجاري')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 5. at water level: 15 cm of fast water at a man's shins
  function legs(lt, t) {
    const k0 = { x: 520, y: 1150, z: 1.15 }, c = camera([k0, { t: 3.4, x: 520, y: 1250, z: 1.4 }], lt);
    sky(lt);
    withCam(camD(c, k0, 0.35), () => { ctx.globalAlpha = 0.8; ctx.filter = 'blur(6px)'; ctx.drawImage(CITY, -900, 280); ctx.filter = 'none'; ctx.globalAlpha = 1; });
    const t15 = at('L4:15'), tf = at('L4:توقعك'), push = E.out(clamp((t - tf + 0.1) / 0.6));
    const lvl = 1250;
    withCam(c, () => {
      ctx.fillStyle = '#3A3E44'; ctx.fillRect(-600, 1460, 2300, 600);
      // a man's legs (trousers and shoes), leaning as the water pushes on "توقعك"
      ctx.save(); ctx.translate(560, 1460); ctx.rotate(push * 0.16);
      for (const lx of [-70, 40]) { const lg = ctx.createLinearGradient(lx, 0, lx + 80, 0); lg.addColorStop(0, '#5A7AAE'); lg.addColorStop(0.6, '#3E5C8A'); lg.addColorStop(1, '#243A5C'); ctx.fillStyle = lg; rr(ctx, lx, -1200, 84, 1170, 32); ctx.fill(); ctx.strokeStyle = 'rgba(255,200,130,.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx + 4, -580); ctx.lineTo(lx + 4, -60); ctx.stroke(); ctx.fillStyle = '#E8ECF2'; rr(ctx, lx - 22, -46, 132, 52, 22); ctx.fill(); ctx.fillStyle = '#B8C0CC'; ctx.fillRect(lx - 22, -4, 132, 10); }
      ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.72; water(lvl, lt, 2.2, -600, 1700, 700, false); ctx.restore();
      { const r2 = rng(29); ctx.strokeStyle = 'rgba(200,220,235,.35)'; ctx.lineWidth = 4; for (let i = 0; i < 30; i++) { const y = lvl + 20 + r2() * 190, x = ((r2() * 2300 + lt * 700) % 2300) - 600, l = 80 + r2() * 120; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y); ctx.stroke(); } }
      // foam where the water hits the legs
      const fr = rng(17); ctx.fillStyle = 'rgba(230,236,240,.55)'; for (let i = 0; i < 40; i++) { const a = fr() * TAU, d = 20 + fr() * 50; ctx.beginPath(); ctx.arc(520 + 70 * (i % 2) + Math.cos(a) * d * 0.6 - 60, lvl + Math.sin(a) * 10 - 4, 4 + fr() * 7, 0, TAU); ctx.fill(); }
      // a ruler 15 cm beside the legs
      ctx.fillStyle = '#F2EEE4'; ctx.fillRect(360, 1250, 24, 210); for (let k = 0; k < 15; k++) { ctx.fillStyle = '#20242C'; ctx.fillRect(360, 1460 - k * 14 - 2, k % 5 ? 10 : 20, 3); }
      ctx.strokeStyle = C.water; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(340, 1250); ctx.lineTo(410, 1250); ctx.stroke();
    });
    rain(lt, 180, 0.28);
    film(lt, false); scrim(0.75);
    const [rx, ry] = proj(c, 340, 1250);
    return label(Math.max(190, rx - 10), ry, '15 سم', C.water, (t - t15 - 0.2) / 0.4, 'l')
      + rise((t - tf - 0.1) / 0.4, `<div style="width:140px;height:140px;border-radius:50%;background:rgba(30,6,12,.88);border:4px solid ${C.bad};display:flex;align-items:center;justify-content:center">${iconSvg(C.bad, 80, ICON.warn)}</div>`, 'position:absolute;left:800px;top:620px');
  }

  // ---------------------------------------------------------------- 6. under the surface: the road has collapsed under the murky water
  function under(lt, t) {
    const k0 = { x: 540, y: 900, z: 1.0 }, c = camera([k0, { t: 3.6, x: 560, y: 1150, z: 1.12 }], lt);
    sky(lt);
    const tc = at('L5:منهار'), qc = E.out(clamp((t - tc + 0.2) / 0.8)), qd = E.out(clamp((t - at('L5:أعمق') + 0.1) / 0.8));
    withCam(c, () => {
      ctx.drawImage(CITY, -900, 0);
      // water surface at 1000, the murky body below; the light falls off fast
      const sur = 1000;
      ctx.fillStyle = '#20242C'; ctx.fillRect(-600, 1500, 900, 700); ctx.fillRect(820, 1500, 1200, 700);
      // the collapse: a broken edge and a deep hole
      ctx.fillStyle = '#0B0D10'; ctx.beginPath(); ctx.moveTo(300, 1500); ctx.lineTo(330, 1560); ctx.lineTo(380, 1780); ctx.lineTo(760, 1780); ctx.lineTo(800, 1570); ctx.lineTo(820, 1500); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3A3E46'; ctx.save(); ctx.translate(560, 1660); ctx.rotate(0.5); ctx.fillRect(-140, -26, 280, 52); ctx.restore(); // a broken slab
      const g = ctx.createLinearGradient(0, sur, 0, 1900); g.addColorStop(0, 'rgba(80,88,80,.85)'); g.addColorStop(0.3, `rgba(48,52,44,${0.9 - qd * 0.35})`); g.addColorStop(1, `rgba(20,22,18,${0.97 - qd * 0.4})`); ctx.fillStyle = g; ctx.fillRect(-600, sur, 2400, 1000);
      // floating silt
      const sr = rng(23); ctx.fillStyle = 'rgba(160,150,120,.35)'; for (let i = 0; i < 120; i++) { const x = ((sr() * 1800 + lt * 90) % 1800) - 400, y = sur + 30 + sr() * 880; ctx.beginPath(); ctx.arc(x, y, 2 + sr() * 4, 0, TAU); ctx.fill(); }
      ctx.strokeStyle = 'rgba(200,215,225,.6)'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = -600; x <= 1800; x += 20) ctx.lineTo(x, sur + Math.sin(x * 0.02 - lt * 4) * 6); ctx.stroke();
      // the depth bracket: the water looks shallow from above but goes down into the hole
      if (qd > 0) { ctx.strokeStyle = C.water; ctx.lineWidth = 7; ctx.globalAlpha = qd; const x = 900; ctx.beginPath(); ctx.moveTo(x - 20, sur); ctx.lineTo(x + 20, sur); ctx.moveTo(x, sur); ctx.lineTo(x, lerp(sur, 1500, qd)); ctx.moveTo(x - 20, 1500); ctx.lineTo(x + 20, 1500); ctx.stroke(); ctx.globalAlpha = 1; }
      if (qc > 0) { ctx.strokeStyle = C.bad; ctx.lineWidth = 8; ctx.setLineDash([22, 16]); ctx.lineDashOffset = 0; ctx.globalAlpha = 1; ctx.save(); ctx.beginPath(); ctx.rect(-600, 1490, 2400, 290 * qc + 12); ctx.clip(); ctx.beginPath(); ctx.moveTo(300, 1500); ctx.lineTo(380, 1780); ctx.lineTo(760, 1780); ctx.lineTo(820, 1500); ctx.stroke(); ctx.restore(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
    });
    film(lt, false); scrim(0.75);
    const [hx, hy] = proj(c, 560, 1420);
    return label(hx, Math.min(1640, hy), 'حفرة مخفية', C.bad, (t - tc) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 7. three things to do
  function three(lt, t) {
    const k0 = { x: 540, y: 960, z: 1.15 }, c = camera([k0, { t: 3, x: 540, y: 960, z: 1.0 }], lt);
    sky(lt);
    withCam(c, () => { ctx.drawImage(CITY, -900, 380); water(1380, lt, 1, -900, 2000, 700); });
    rain(lt, 160, 0.25);
    dim(0.62); film(lt, false);
    const t3 = at('L6:3');
    const ic = [[UTURN, C.good], [BOLTX, C.bad], [ROOF, C.good]];
    return ic.map(([p, col], i) => rise((t - t3 - i * 0.16) / 0.4, `<div style="width:220px;height:220px;border-radius:50%;background:rgba(8,12,18,.86);border:4px solid ${col};box-shadow:0 0 40px ${col}55;display:flex;align-items:center;justify-content:center">${iconSvg(col, 120, p)}</div>`, `position:absolute;left:${740 - i * 300}px;top:${900 + (i % 2) * 120}px;translate:-50% 0`)).join('')
      + rise((t - t3 + 0.2) / 0.45, `<div style="font-weight:900;font-size:260px;color:#fff;text-shadow:0 0 60px ${C.water}">${num('3')}</div>`, 'position:absolute;left:540px;top:1260px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 8. tip 1: driver's view, a flooded street ahead: turn back
  function pov(lt, t) {
    const k0 = { x: 540, y: 960, z: 1.12 }, c = camera([k0, { t: 4, x: 540, y: 960, z: 1.0 }], lt);
    sky(lt);
    withCam(camD(c, k0, 0.3), () => ctx.drawImage(CITY, -760, 120, 2600, 1000));
    withCam(camD(c, k0, 0.6), () => {
      const hy = 1120; ctx.fillStyle = '#2A2E36'; ctx.beginPath(); ctx.moveTo(500, hy); ctx.lineTo(580, hy); ctx.lineTo(1600, H + 200); ctx.lineTo(-500, H + 200); ctx.fill();
      // the water across the road ahead, flowing
      ctx.save(); ctx.beginPath(); ctx.moveTo(-500, 1240); ctx.lineTo(1600, 1240); ctx.lineTo(1600, 1460); ctx.lineTo(-500, 1460); ctx.clip(); water(1250, lt, 2, -500, 1600, 220); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(400, 1400, 280, 'rgba(255,240,200,A)', 0.35); glow(680, 1400, 280, 'rgba(255,240,200,A)', 0.35); ctx.restore();
    });
    // the windscreen, wipers sweeping, dashboard
    withCam(camD(c, k0, 1.2), () => {
      ctx.fillStyle = '#07090D'; ctx.beginPath(); ctx.moveTo(-300, -300); ctx.lineTo(1400, -300); ctx.lineTo(1400, 260); ctx.quadraticCurveTo(540, 200, -300, 260); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-300, 260); ctx.lineTo(70, 240); ctx.lineTo(-40, 1560); ctx.lineTo(-300, 1560); ctx.fill(); ctx.beginPath(); ctx.moveTo(1400, 260); ctx.lineTo(1010, 240); ctx.lineTo(1120, 1560); ctx.lineTo(1400, 1560); ctx.fill();
      const dg = ctx.createLinearGradient(0, 1540, 0, 2000); dg.addColorStop(0, '#171A21'); dg.addColorStop(1, '#06070A'); ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(-300, 1560); ctx.quadraticCurveTo(540, 1480, 1400, 1560); ctx.lineTo(1400, 2300); ctx.lineTo(-300, 2300); ctx.fill();
      const wa = t > at('L7:ارجع') - 0.3 ? -1.45 : Math.sin(lt * 3.2) * 0.9 - 0.6; ctx.strokeStyle = '#05060A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (const px of [260, 700]) { ctx.beginPath(); ctx.moveTo(px, 1540); ctx.lineTo(px + Math.cos(-Math.PI / 2 + wa) * 520, 1540 + Math.sin(-Math.PI / 2 + wa) * 520); ctx.stroke(); }
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, 700, 1500, 56, 56);
    });
    // drops on the glass
    const dr = rng(19); for (let i = 0; i < 50; i++) { const x = dr() * W, y = 300 + dr() * 1200, r = 4 + dr() * 9; ctx.fillStyle = 'rgba(200,215,235,.25)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, TAU); ctx.fill(); }
    film(lt, false); scrim(0.7);
    const tr = at('L7:ارجع'), qa = E.out(clamp((t - tr + 0.1) / 0.6));
    const turn = qa > 0 ? `<svg style="position:absolute;inset:0" width="${W}" height="${H}"><path d="M640 1300 V1080 a110 110 0 0 0 -220 0 V1180" fill="none" stroke="${C.good}" stroke-width="22" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="${900 * (1 - qa)}" style="filter:drop-shadow(0 0 16px ${C.good})"/>${qa > 0.9 ? `<path d="M380 1150 L420 1210 L460 1150" fill="none" stroke="${C.good}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>` : ''}</svg>` : '';
    return turn + tip((t - at('L7') - 0.1) / 0.45, '1', UTURN, 'لا تدخل الماي، ارجع');
  }

  // ---------------------------------------------------------------- 9. tip 2: a pole and a fallen wire sparking into the water
  function wire(lt, t) {
    const k0 = { x: 620, y: 1160, z: 1.0 }, c = camera([k0, { t: 3.6, x: 560, y: 1180, z: 1.14 }], lt);
    const te = at('L8:كهرباء'), sp = t > te - 0.2 ? (Math.sin(t * 37) > 0.2 ? 1 : 0.3) : 0;
    sky(lt, sp * 0.25);
    withCam(camD(c, k0, 0.4), () => ctx.drawImage(CITY, -800, 300));
    withCam(c, () => {
      // the pole, the cross arm, wires; one wire hangs down into the water
      ctx.fillStyle = '#4A4238'; ctx.fillRect(760, 520, 34, 900); ctx.fillRect(640, 560, 280, 20); ctx.strokeStyle = 'rgba(255,190,110,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(794, 520); ctx.lineTo(794, 1400); ctx.stroke(); ctx.fillStyle = '#FFE2B0'; rr(ctx, 890, 580, 40, 16, 6); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(910, 600, 200, 'rgba(255,190,110,A)', 0.5); ctx.restore();
      ctx.strokeStyle = '#4A4A56'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-400, 640); ctx.quadraticCurveTo(250, 720, 660, 574); ctx.moveTo(900, 574); ctx.quadraticCurveTo(1300, 700, 1700, 620); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(660, 574); ctx.bezierCurveTo(560, 800, 460, 1200, 420, 1390); ctx.stroke();
      water(1380, lt, 0.8, -600, 1800, 700);
      if (sp > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(420, 1390, 260 * sp, 'rgba(140,200,255,A)', 0.8); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(420, 1390, 30 * sp, 0, TAU); ctx.fill(); const r = rng(Math.floor(t * 20)); ctx.strokeStyle = '#DDF2FF'; ctx.lineWidth = 4; for (let i = 0; i < 7; i++) { ctx.beginPath(); let x = 420, y = 1390; ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 120; y += (r() - 0.7) * 70; ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore(); }
      // the danger ring in the water around the wire
      const qr = E.out(clamp((t - te) / 0.8)); if (qr > 0) { ctx.strokeStyle = C.bad; ctx.lineWidth = 7; ctx.globalAlpha = qr; ctx.setLineDash([24, 18]); ctx.beginPath(); ctx.ellipse(420, 1420, 360 * qr, 70 * qr, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
    });
    rain(lt, 200, 0.28);
    film(lt, false); scrim(0.7);
    return tip((t - at('L8') - 0.1) / 0.45, '2', BOLTX, 'ابتعد عن الماي والأسلاك', C.bad);
  }

  // ---------------------------------------------------------------- 10. tip 3: a car stuck in the water, a man on its roof calling for help
  function roof(lt, t) {
    const k0 = { x: 540, y: 1180, z: 1.5 }, c = camera([k0, { t: 4, x: 540, y: 1130, z: 1.8 }], lt);
    sky(lt);
    withCam(camD(c, k0, 0.4), () => ctx.drawImage(CITY, -900, 300));
    streetLamps(c, k0, lt);
    const tr = at('L9:سطحها'), qm = E.out(clamp((t - tr + 0.3) / 0.8)), tc = at('L9:بالطوارئ'), qp = clamp((t - tc + 0.2) / 0.4);
    withCam(c, () => {
      ctx.fillStyle = '#20242C'; ctx.fillRect(-900, 1420, 2900, 700);
      car(540, 1420, 0.95, Math.sin(lt * 1.2) * 0.012, 0, true);
      // the man climbs up: a simple silhouette rising onto the roof, his phone glowing at his ear
      const my = lerp(1470, 1238, qm);
      ctx.save(); ctx.beginPath(); ctx.rect(-900, 0, 3000, 1246); ctx.clip(); ctx.fillStyle = '#3C4660'; ctx.shadowColor = 'rgba(160,210,255,.6)'; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.arc(520, my - 170, 30, 0, TAU); ctx.fill(); rr(ctx, 488, my - 136, 64, 110, 24); ctx.fill(); rr(ctx, 490, my - 40, 24, 50, 10); ctx.fill(); rr(ctx, 526, my - 40, 24, 50, 10); ctx.fill();
      ctx.save(); ctx.translate(548, my - 120); ctx.rotate(-0.8); rr(ctx, 0, -10, 70, 20, 10); ctx.fill(); ctx.restore();
      if (qp > 0) { ctx.globalCompositeOperation = 'screen'; glow(560, my - 176, 80, 'rgba(160,255,190,A)', 0.8 * qp); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#9CFFC0'; rr(ctx, 550, my - 196, 16, 30, 4); ctx.fill(); }
      ctx.restore();
      water(1330, lt, 1.2);
    });
    rain(lt, 220, 0.3);
    film(lt, false); scrim(0.7);
    const [px, py] = proj(c, 600, 1020);
    return tip((t - at('L9') - 0.1) / 0.45, '3', ROOF, 'اطلع على السطح واتصل')
      + rise(qp * 2.5, `<div style="width:120px;height:120px;border-radius:50%;background:rgba(6,20,12,.88);border:4px solid ${C.good};display:flex;align-items:center;justify-content:center">${iconSvg(C.good, 70, ICON.phone)}</div>`, `position:absolute;left:${Math.min(820, px + 60)}px;top:${Math.max(800, py - 160)}px`);
  }

  // ---------------------------------------------------------------- 11. the city in the rain, the end card
  function city(lt, t) {
    sky(lt);
    const y = lerp(700, 640, E.out(clamp(lt / 4)));
    ctx.drawImage(CITY, -700 - lt * 8, y);
    water(y + 1000, lt, 0.6, 0, W, 400);
    rain(lt, 200, 0.25);
    dim(0.62); glow(540, 1000, 420, 'rgba(4,6,14,A)', 0.6); film(lt, false);
    return CINE.endCard((t - at('L10:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 430, y: 1080 }, draw: (lt, t) => tank(lt, t, 0) },
    { from: 'L2', enter: { type: 'none' }, draw: (lt, t) => tank(lt, t, 1) },
    { from: 'L3', enter: { type: 'whipU' }, draw: above },
    { from: 'L4', enter: { type: 'cut' }, draw: legs },
    { from: 'L5', enter: { type: 'zoom', x: 540, y: 1420 }, draw: under },
    { from: 'L6', enter: { type: 'dip' }, draw: three },
    { from: 'L7', enter: { type: 'pull', x: 540, y: 1300 }, draw: pov },
    { from: 'L8', enter: { type: 'whipL' }, draw: wire },
    { from: 'L9', enter: { type: 'cut' }, draw: roof },
    { from: 'L10', enter: { type: 'reveal', x: 570, y: 830, color: 'rgba(88,174,255,A)' }, draw: city }
  ];
})();
