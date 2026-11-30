// Reel: the smell of rain is not from the rain (petrichor, geosmin). Rain wave in Iraq, early Dec 2026. Engine 5 (cine).
// Worlds: a Baghdad courtyard at dusk, the first heavy drops on dry dust → macro into the soil: grains and glowing threads of
// bacteria → they release geosmin molecules → the dry soil in cross-section, the sun above, molecules gathering in the gaps
// between grains → slow motion: a drop lands on the soil and traps air bubbles → the bubbles burst into a fine spray → the
// spray drifts up to a man smelling the air on a balcony → split screen: light rain makes more spray than heavy rain → a
// plate of river fish by the Tigris, the same molecule in it → a lemon squeezed over it, the acid breaks the molecule →
// the courtyard after the rain, the end card.
// Meaning colours: water blue (rain, drops, spray), gold (soil, earth smell), good green (bacteria, the fix), light (bubbles),
// heat amber (dry heat). Kreti: a tile on the courtyard wall, a sticker on the lemon bowl, the end card.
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
  const LEMON = 'M4 13 C4 8.5 7.5 6 12 6 C16.5 6 20 8.5 20 13 C20 17 16.5 19 12 19 C7.5 19 4 17 4 13 Z M20 13 L22 12.5 M4 13 L2 13.5 M12 6 C12.5 4 14.5 2.5 17 3 C16 5 14 6 12 6';

  // ---------------------------------------------------------------- shared: the courtyard (a Baghdadi house), the geosmin molecule
  const YARD = layer(1600, 1500, g => {
    // the house wall with a wooden window and a mashrabiya balcony, yellow brick
    const wg = g.createLinearGradient(0, 0, 0, 1100); wg.addColorStop(0, '#B8925E'); wg.addColorStop(1, '#8E6C42'); g.fillStyle = wg; g.fillRect(0, 0, 1600, 1100);
    g.strokeStyle = 'rgba(70,46,22,.25)'; g.lineWidth = 3; for (let y = 20; y < 1100; y += 34) { g.beginPath(); g.moveTo(0, y); g.lineTo(1600, y); g.stroke(); for (let x = (y / 34 % 2) * 40; x < 1600; x += 80) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 34); g.stroke(); } }
    g.fillStyle = '#4A2E18'; rr(g, 980, 180, 420, 520, 18); g.fill(); g.fillStyle = '#6A4426'; for (let y = 200; y < 690; y += 40) for (let x = 1000; x < 1390; x += 40) { g.beginPath(); g.arc(x + 20, y + 20, 13, 0, TAU); g.fill(); }
    g.fillStyle = '#3A2414'; g.fillRect(960, 690, 460, 30);
    g.fillStyle = '#3A2414'; rr(g, 220, 420, 300, 680, 150); g.fill(); g.fillStyle = '#2A1A0E'; rr(g, 240, 440, 260, 660, 130); g.fill(); // arched door
    for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#3A7A9A' : '#E8D4A8'; g.fillRect(560 + i * 50, 760, 46, 46); } // tile strip
    // dry dusty ground
    const gg = g.createLinearGradient(0, 1100, 0, 1500); gg.addColorStop(0, '#C9A878'); gg.addColorStop(1, '#9A7A50'); g.fillStyle = gg; g.fillRect(0, 1100, 1600, 400);
    const r = rng(5); for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(120,90,50,.35)' : 'rgba(230,210,170,.3)'; g.fillRect(r() * 1600, 1100 + r() * 400, 3 + r() * 5, 2 + r() * 3); }
    g.strokeStyle = 'rgba(90,64,34,.45)'; g.lineWidth = 3; for (let i = 0; i < 22; i++) { let x = r() * 1600, y = 1140 + r() * 340; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 120; y += (r() - 0.5) * 30; g.lineTo(x, y); } g.stroke(); }
    // a palm trunk and a pot plant
    g.fillStyle = '#5A4028'; g.fillRect(80, 200, 46, 920); for (let y = 220; y < 1100; y += 30) { g.fillStyle = 'rgba(40,26,14,.4)'; g.fillRect(80, y, 46, 8); }
    g.fillStyle = '#A0522D'; g.beginPath(); g.moveTo(980, 1080); g.lineTo(1140, 1080); g.lineTo(1110, 1200); g.lineTo(1010, 1200); g.fill();
    g.fillStyle = '#3E6A3A'; for (let i = 0; i < 9; i++) { g.save(); g.translate(1060, 1080); g.rotate(-2.6 + i * 0.32); g.beginPath(); g.ellipse(70, 0, 80, 16, 0, 0, TAU); g.fill(); g.restore(); }
  });
  function geosmin(x, y, s, a = 1, broken = 0) { // two fused rings (a decalin), an OH and two methyls
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
    const hex = (cx, cy, dx = 0) => { ctx.beginPath(); for (let k = 0; k < 6; k++) { const an = Math.PI / 6 + k * Math.PI / 3; ctx.lineTo(cx + dx + Math.cos(an) * 30, cy + Math.sin(an) * 30); } ctx.closePath(); ctx.stroke(); };
    ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.shadowColor = C.gold; ctx.shadowBlur = 14;
    hex(-26, 0, -broken * 30); hex(26, 0, broken * 30);
    ctx.beginPath(); ctx.moveTo(52 + broken * 30, -30); ctx.lineTo(70 + broken * 30, -58); ctx.moveTo(-52 - broken * 30, 30); ctx.lineTo(-70 - broken * 30, 58); ctx.stroke();
    ctx.fillStyle = '#FF7A7A'; ctx.shadowColor = '#FF7A7A'; ctx.beginPath(); ctx.arc(76 + broken * 30, -66, 10, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function drops(lt, n, a, seed, slant = -0.08, sp = 2200, len = 70) {
    const r = rng(seed); ctx.save(); ctx.strokeStyle = `rgba(210,225,245,${a})`; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x0 = r() * (W + 200), s = sp * (0.7 + r() * 0.6), y = ((r() * H + lt * s) % (H + 200)) - 100; ctx.lineWidth = 2 + r() * 3; ctx.beginPath(); ctx.moveTo(x0 + y * slant, y); ctx.lineTo(x0 + (y + len) * slant, y + len); ctx.stroke(); }
    ctx.restore();
  }

  // ---------------------------------------------------------------- 1. hook: the first heavy drops on the dry courtyard at dusk
  function hook(lt, t) {
    const k0 = { x: 760, y: 900, z: 1.0 }, c = camera([k0, { t: 4, x: 700, y: 1120, z: 1.22 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#2A2A3E'); sky.addColorStop(0.6, '#6A5A6A'); sky.addColorStop(1, '#C88A5A'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => { ctx.save(); ctx.filter = 'blur(26px)'; const r = rng(2); for (let i = 0; i < 10; i++) { ctx.fillStyle = 'rgba(60,58,76,.6)'; ctx.beginPath(); ctx.ellipse(r() * 1500 - 200 + lt * 12, 60 + r() * 360, 380, 120, 0, 0, TAU); ctx.fill(); } ctx.restore(); glow(840, 520, 380, 'rgba(255,190,120,A)', 0.5); });
    withCam(c, () => {
      ctx.drawImage(YARD, 0, 260); ctx.fillStyle = '#9A7A50'; ctx.fillRect(-400, 1755, 2400, 1000); ctx.fillRect(-400, 260, 400, 1500);
      if (window.KRETI_IMG) { ctx.fillStyle = '#E8D4A8'; ctx.fillRect(860, 1020, 46, 46); ctx.drawImage(window.KRETI_IMG, 864, 1024, 38, 38); }
      // the sun's warm light raking across the wall
      ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,170,90,.35)'; ctx.fillRect(0, 260, 1600, 1500); ctx.restore();
      // wet spots growing where each drop lands, with a small dust puff
      const r = rng(9);
      for (let i = 0; i < 60; i++) { const x = r() * 1600, y = 1380 + r() * 380, t0 = r() * 4.2; if (lt < t0) continue; const u = lt - t0, rad = 10 + 14 * E.out(clamp(u / 0.3)) + r() * 6;
        ctx.fillStyle = 'rgba(92,64,34,.55)'; ctx.beginPath(); ctx.ellipse(x, y, rad * 1.3, rad * 0.6, 0, 0, TAU); ctx.fill();
        if (u < 0.5) { ctx.fillStyle = `rgba(220,200,160,${0.5 * (1 - u * 2)})`; ctx.beginPath(); ctx.ellipse(x, y - 10 - u * 40, 20 + u * 60, 8 + u * 16, 0, 0, TAU); ctx.fill(); } }
    });
    drops(lt, 50, 0.45, 4, -0.06, 2000, 90);
    film(lt, true); scrim(0.7);
    return '';
  }

  // ---------------------------------------------------------------- 2-3. macro into the soil: grains, glowing threads of bacteria, geosmin rising
  const GRAINS = (() => { const r = rng(21), out = []; let tries = 0; while (out.length < 26 && tries++ < 5000) { const p = [r() * 1300 - 110, 700 + r() * 1300, 70 + r() * 90]; if (out.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > (q[2] + p[2]) * 0.92)) out.push(p); } return out; })();
  function grain(x, y, rad, seed, wet = 0) {
    const r = rng(seed); ctx.beginPath(); for (let k = 0; k < 9; k++) { const an = k / 9 * TAU, d = rad * (0.82 + r() * 0.3); ctx.lineTo(x + Math.cos(an) * d, y + Math.sin(an) * d * 0.85); } ctx.closePath();
    const g = ctx.createRadialGradient(x - rad * 0.3, y - rad * 0.3, rad * 0.1, x, y, rad); g.addColorStop(0, wet ? '#A07A4E' : '#E2C08A'); g.addColorStop(1, wet ? '#5A3E20' : '#8E6A3E'); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,210,.25)'; ctx.lineWidth = 3; ctx.stroke();
  }
  function threads(lt, a) { // Streptomyces: branching filaments between the grains
    ctx.save(); ctx.strokeStyle = 'rgba(124,242,154,.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = C.good; ctx.shadowBlur = 16;
    const r = rng(33);
    for (let i = 0; i < 9; i++) { let x = 80 + r() * 900, y = 820 + r() * 1000, an = r() * TAU; ctx.beginPath(); ctx.moveTo(x, y); const nk = Math.ceil(7 * clamp(a)); for (let k = 0; k < nk; k++) { an += (r() - 0.5) * 1.1; const L = 40 + r() * 30; x += Math.cos(an) * L; y += Math.sin(an) * L + Math.sin(lt * 2 + k + i) * 2; ctx.lineTo(x, y); if (k === 3) { ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an + 1.2) * 60, y + Math.sin(an + 1.2) * 60); ctx.moveTo(x, y); } } ctx.stroke(); }
    ctx.restore();
  }
  function soil(lt, t, phase) {
    const k0 = phase ? { x: 540, y: 1260, z: 1.12 } : { x: 540, y: 1300, z: 1.4 };
    const c = phase ? camera([k0, { t: 3.4, x: 540, y: 1150, z: 1.0 }], lt) : camera([k0, { t: 3.4, x: 540, y: 1260, z: 1.12 }], lt);
    const g = ctx.createRadialGradient(540, 1200, 100, 540, 1200, 1300); g.addColorStop(0, '#3A2A1A'); g.addColorStop(1, '#120C06'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const qb = phase ? 1 : E.out(clamp((t - at('L1:بكتيريا') + 0.3) / 0.8));
    withCam(camD(c, k0, 0.6), () => { ctx.filter = 'blur(8px)'; GRAINS.forEach(([x, y, rd], i) => { if (i % 3 === 0) grain(x * 1.3 - 200, y - 300, rd * 0.6, i + 70); }); ctx.filter = 'none'; });
    withCam(c, () => {
      GRAINS.forEach(([x, y, rd], i) => grain(x, y, rd, i + 1));
    });
    ctx.save(); ctx.beginPath(); ctx.rect(0, 560, W, H); ctx.clip();
    withCam(c, () => {
      threads(lt, qb);
      if (phase) { // geosmin molecules leave the threads and drift up
        const tg = at('L2:جيوسمين') - 0.4;
        for (let i = 0; i < 9; i++) { const u = clamp((t - tg - i * 0.18) / 2.6); if (u <= 0) continue; const r = rng(100 + i), x = 160 + r() * 760 + Math.sin(lt * 1.4 + i) * 30, y = lerp(1500 - r() * 500, 900 - r() * 120, E.out(u)); geosmin(x, y, (0.8 + r() * 0.4) * E.back(clamp(u * 3)), 1); }
      }
    });
    ctx.restore();
    film(lt, false); scrim(0.75);
    if (!phase) return label(540, 640, 'بكتيريا', C.good, (t - at('L1:بكتيريا') - 0.2) / 0.4, 'c');
    return label(540, 1640, 'ريحة الأرض', C.gold, (t - at('L2:ريحة')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 4. dry soil in cross-section: the sun bakes it, the molecules gather in the gaps
  function dry(lt, t) {
    const k0 = { x: 540, y: 1000, z: 1.3 }, c = camera([k0, { t: 3, x: 540, y: 1060, z: 1.0 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, 1000); sky.addColorStop(0, '#5A8AC0'); sky.addColorStop(1, '#E8C890'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const qg = E.out(clamp((t - at('L3:تتجمع') + 0.2) / 1.4));
    withCam(camD(c, k0, 0.5), () => { glow(860, 760, 300, 'rgba(255,220,140,A)', 0.9); ctx.fillStyle = '#FFE8B0'; ctx.beginPath(); ctx.arc(860, 760, 70, 0, TAU); ctx.fill(); });
    withCam(c, () => {
      // heat shimmer above the ground
      ctx.strokeStyle = 'rgba(255,162,67,.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      for (let i = 0; i < 5; i++) { const x = 140 + i * 200, u = (lt * 0.5 + i * 0.2) % 1; ctx.globalAlpha = Math.sin(u * Math.PI); ctx.beginPath(); for (let k = 0; k < 10; k++) ctx.lineTo(x + Math.sin(k + lt * 4) * 12, 1040 - u * 200 - k * 20); ctx.stroke(); }
      ctx.globalAlpha = 1;
      // the cracked crust on top and the grains below
      ctx.fillStyle = '#C9A070'; ctx.fillRect(-300, 1080, 1700, 60);
      ctx.strokeStyle = '#6A4A28'; ctx.lineWidth = 6; for (const x of [120, 430, 700, 980]) { ctx.beginPath(); ctx.moveTo(x, 1080); ctx.lineTo(x + 14, 1110); ctx.lineTo(x - 6, 1140); ctx.stroke(); }
      ctx.fillStyle = '#4A321A'; ctx.fillRect(-300, 1140, 1700, 900);
      const r = rng(44), pts = [];
      for (let row = 0; row < 6; row++) for (let col = 0; col < 8; col++) { const x = -60 + col * 160 + (row % 2) * 80 + (r() - 0.5) * 70, y = 1210 + row * 120 + (r() - 0.5) * 50; grain(x, y, 45 + r() * 30, row * 8 + col + 3); if (col < 7 && row < 5) pts.push([x + 80, y + 60]); }
      // molecules settle in the gaps
      pts.forEach(([x, y], i) => { const u = clamp(qg * 1.6 - (i % 9) * 0.07); if (u > 0) geosmin(x, lerp(y - 80, y, E.out(u)), 0.42 * E.back(clamp(u * 2)), 1); });
    });
    film(lt, true); scrim(0.7);
    return label(540, 640, 'جو ناشف', C.heat, (t - at('L3:الناشف')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 5-6. slow motion: a drop hits the soil, traps bubbles, they burst into a spray
  function impact(lt, t, phase) {
    const k0 = phase ? { x: 540, y: 1330, z: 1.3 } : { x: 540, y: 1150, z: 1.05 };
    const c = phase ? camera([k0, { t: 3.4, x: 540, y: 1100, z: 1.0 }], lt) : camera([k0, { t: at('L4:تضرب') - at('L4') + 0.3, x: 540, y: 1330, z: 1.3 }], lt);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1A2232'); g.addColorStop(1, '#0A0A10'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { ctx.filter = 'blur(14px)'; for (let i = 0; i < 7; i++) { const r = rng(60 + i); ctx.fillStyle = 'rgba(120,170,230,.25)'; ctx.beginPath(); ctx.arc(r() * 1200 - 60, 300 + r() * 900, 30 + r() * 30, 0, TAU); ctx.fill(); } ctx.filter = 'none'; });
    const th = at('L4:تضرب'), land = clamp((t - th) / 0.6), tb = at('L4:فقاعات') - 0.2, qb = clamp((t - tb) / 1.6);
    withCam(c, () => {
      // the soil surface (grains, top row)
      for (let i = 0; i < 8; i++) grain(-40 + i * 160, 1460 + (i % 2) * 20, 86, i + 90, phase ? 1 : land);
      ctx.fillStyle = '#2A1C10'; ctx.fillRect(-300, 1520, 1700, 600); ctx.save(); ctx.filter = 'brightness(0.6)'; for (let row = 1; row < 4; row++) for (let i = 0; i < 9; i++) grain(-110 + i * 160 + (row % 2) * 80, 1480 + row * 130, 80, row * 20 + i + 140, 1); ctx.restore();
      if (!phase) {
        // the drop: falls, then flattens into a dome on the soil
        const fall = E.in(clamp((t - th + 0.5) / 0.5)), y = lerp(880, 1300, fall), sq = E.out(land);
        const rx = lerp(110, 230, sq), ry = lerp(130, 120, sq), cy = lerp(y, 1360, sq);
        const dg = ctx.createRadialGradient(540 - rx * 0.3, cy - ry * 0.4, 10, 540, cy, Math.max(rx, ry)); dg.addColorStop(0, 'rgba(240,250,255,.95)'); dg.addColorStop(0.55, 'rgba(120,180,240,.6)'); dg.addColorStop(1, 'rgba(40,90,170,.85)');
        ctx.fillStyle = dg; ctx.beginPath(); if (sq > 0) { ctx.ellipse(540, cy + ry * 0.2, rx, ry, 0, Math.PI, 0); ctx.lineTo(540 + rx, 1440); ctx.lineTo(540 - rx, 1440); } else ctx.ellipse(540, cy, rx, ry, 0, 0, TAU); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(220,240,255,.7)'; ctx.lineWidth = 4; ctx.stroke();
        // trapped bubbles growing at the bottom, rising inside the drop
        if (qb > 0) for (let i = 0; i < 9; i++) { const r = rng(200 + i), bx = 540 + (r() - 0.5) * rx * 1.4, u = clamp(qb * 1.3 - r() * 0.3), by = lerp(1430, 1300, E.out(u)), br = 8 + 14 * u; ctx.strokeStyle = 'rgba(230,250,255,.95)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(bx - br * 0.35, by - br * 0.35, br * 0.25, 0, TAU); ctx.fill(); }
      } else {
        // the dome, bubbles reach the top and burst: a fine spray (aerosols) flies up, carrying the gold molecules
        const tp = at('L5:وتنفجر') - 0.2, qp = clamp((t - tp) / 2.4);
        const dg = ctx.createRadialGradient(470, 1260, 10, 540, 1340, 240); dg.addColorStop(0, 'rgba(240,250,255,.95)'); dg.addColorStop(0.55, 'rgba(120,180,240,.6)'); dg.addColorStop(1, 'rgba(40,90,170,.85)'); ctx.fillStyle = dg;
        ctx.beginPath(); ctx.ellipse(540, 1384, 230, 120, 0, Math.PI, 0); ctx.lineTo(770, 1440); ctx.lineTo(310, 1440); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(220,240,255,.7)'; ctx.lineWidth = 4; ctx.stroke();
        for (let i = 0; i < 5; i++) { const r = rng(300 + i), bx = 420 + r() * 240, u = clamp(qp * 2 - i * 0.2); if (u >= 1) continue; ctx.strokeStyle = `rgba(230,250,255,${1 - u})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, lerp(1330, 1270, u), 18 + u * 30, 0, TAU); ctx.stroke(); }
        for (let i = 0; i < 70; i++) { const r = rng(400 + i), u = clamp((qp - r() * 0.4) / 0.6); if (u <= 0) continue; const an = -Math.PI / 2 + (r() - 0.5) * 1.6, d = E.out(u) * (250 + r() * 400), x = 540 + Math.cos(an) * d * 0.8, y = 1270 + Math.sin(an) * d;
          ctx.fillStyle = `rgba(170,215,255,${0.9 - u * 0.4})`; ctx.beginPath(); ctx.arc(x, y, 4 + r() * 6, 0, TAU); ctx.fill(); if (i % 7 === 0) geosmin(x, y - 30, 0.35, 1 - u * 0.3); }
      }
    });
    film(lt, false); scrim(0.75);
    if (!phase) return label(540, 1640, 'فقاعات هوا', C.light, (t - tb - 0.4) / 0.4, 'c');
    return label(540, 1640, 'رذاذ ناعم', C.water, (t - at('L5:رذاذ')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 7. the spray drifts up to a man smelling the air on the balcony
  function nose(lt, t) {
    const k0 = { x: 560, y: 1200, z: 1.0 }, c = camera([k0, { t: 3.6, x: 560, y: 1080, z: 1.2 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#2E3046'); sky.addColorStop(1, '#8A7070'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => { ctx.globalAlpha = 0.7; ctx.drawImage(YARD, -500, 500, 2000, 1875); ctx.globalAlpha = 1; });
    const tn = at('L6:لأنفك'), qn = E.out(clamp((t - tn + 0.6) / 1));
    withCam(c, () => {
      // a man's head in profile (facing left), eyes closed, by a balcony rail
      ctx.fillStyle = '#2A1A10'; ctx.fillRect(-200, 1300, 1500, 36); for (let x = -200; x < 1300; x += 60) ctx.fillRect(x, 1300, 14, 400);
      ctx.save(); ctx.translate(620, 1080); ctx.scale(0.85, 0.85);
      const sg = ctx.createLinearGradient(-200, 0, 200, 0); sg.addColorStop(0, '#C89070'); sg.addColorStop(1, '#8A5A40'); ctx.fillStyle = sg;
      ctx.beginPath(); ctx.moveTo(60, -230); ctx.bezierCurveTo(-60, -240, -150, -150, -140, -60); ctx.lineTo(-180, 10); ctx.lineTo(-140, 30); ctx.bezierCurveTo(-150, 80, -130, 120, -90, 130); ctx.lineTo(-80, 200); ctx.lineTo(120, 260); ctx.lineTo(160, -120); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1A120C'; ctx.beginPath(); ctx.moveTo(60, -232); ctx.bezierCurveTo(-60, -250, -140, -170, -130, -110); ctx.bezierCurveTo(-40, -150, 80, -150, 170, -110); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#B07858'; ctx.beginPath(); ctx.ellipse(40, -40, 22, 34, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#2A1A10'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-96, -62); ctx.quadraticCurveTo(-80, -52, -64, -62); ctx.stroke(); // closed eye
      ctx.fillStyle = '#3A3A5A'; ctx.beginPath(); ctx.moveTo(-100, 200); ctx.lineTo(220, 200); ctx.lineTo(300, 600); ctx.lineTo(-200, 600); ctx.fill();
      ctx.restore();
      // the spray drifting up and into the nose
      for (let i = 0; i < 40; i++) { const r = rng(500 + i), u = (lt * 0.35 + r()) % 1, sx = 200 + r() * 600, sy = 1700; const x = lerp(sx, 478, E.inout(u) * qn), y = lerp(sy, 1090, u); ctx.fillStyle = `rgba(170,215,255,${0.6 * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.arc(x, y, 5, 0, TAU); ctx.fill(); if (i % 8 === 0) geosmin(x, y, 0.3, Math.sin(u * Math.PI)); }
    });
    drops(lt, 30, 0.25, 7, -0.05, 1800, 50);
    film(lt, true); scrim(0.7);
    return '';
  }

  // ---------------------------------------------------------------- 8. split screen: light rain makes more spray than heavy rain
  function split(lt, t) {
    const ql = E.out(clamp((t - at('L7:الخفيف')) / 1.2)), qh = E.out(clamp((t - at('L7:القوي') + 0.2) / 0.8));
    for (const side of [0, 1]) {
      ctx.save(); ctx.beginPath(); ctx.rect(side ? 0 : 540, 0, 540, H); ctx.clip(); ctx.translate(side ? -270 : 270, 0);
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, side ? '#1A1E2C' : '#2A3042'); g.addColorStop(1, '#0A0A10'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.filter = 'blur(24px)'; ctx.fillStyle = side ? 'rgba(20,22,30,.95)' : 'rgba(120,130,150,.6)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(200 + i * 170, 520 + (i % 2) * 40, 200, 90, 0, 0, TAU); ctx.fill(); } ctx.restore();
      for (let i = 0; i < 7; i++) grain(180 + i * 120, 1500 + (i % 2) * 14, 64, i + 120 + side * 10, 1);
      ctx.fillStyle = '#2A1C10'; ctx.fillRect(0, 1550, W, 400);
      if (!side) { drops(lt, 26, 0.6, 11, 0, 1500, 50); for (let i = 0; i < 46; i++) { const r = rng(600 + i), u = (lt * 0.5 + r()) % 1; ctx.fillStyle = `rgba(170,215,255,${0.85 * Math.sin(u * Math.PI) * ql})`; ctx.beginPath(); ctx.arc(260 + r() * 560, 1460 - u * 760, 4 + r() * 5, 0, TAU); ctx.fill(); } }
      else { drops(lt, 140, 0.55, 12, 0, 2600, 110); for (let i = 0; i < 8; i++) { const r = rng(700 + i), u = (lt * 0.5 + r()) % 1; ctx.fillStyle = `rgba(170,215,255,${0.7 * Math.sin(u * Math.PI) * qh})`; ctx.beginPath(); ctx.arc(260 + r() * 560, 1460 - u * 400, 4, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(80,110,150,.35)'; ctx.fillRect(0, 1450, W, 120); }
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(538, 560, 4, 1160);
    film(lt, false); scrim(0.75);
    return label(810, 640, 'مطر خفيف', C.water, (t - at('L7:الخفيف')) / 0.4, 'c') + label(270, 640, 'مطر قوي', C.light, (t - at('L7:القوي')) / 0.4, 'c')
      + rise((t - at('L7:أكثر')) / 0.4, `<div style="width:110px;height:110px;border-radius:50%;background:rgba(6,20,12,.88);border:4px solid ${C.good};display:flex;align-items:center;justify-content:center">${iconSvg(C.good, 64, ICON.check, 3)}</div>`, 'position:absolute;left:755px;top:720px');
  }

  // ---------------------------------------------------------------- 9-10. a plate of river fish by the Tigris; the lemon breaks the molecule
  function fishPlate(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 40, 420, 70, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#EDE6DA'; ctx.beginPath(); ctx.ellipse(0, 0, 420, 120, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#C8BEB0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 360, 96, 0, 0, TAU); ctx.stroke();
    // the fish (a carp, grilled), facing left
    const fg = ctx.createLinearGradient(0, -90, 0, 60); fg.addColorStop(0, '#C07A3A'); fg.addColorStop(1, '#7A4418'); ctx.fillStyle = fg;
    ctx.beginPath(); ctx.moveTo(-300, -10); ctx.bezierCurveTo(-200, -110, 160, -110, 240, -20); ctx.lineTo(330, -80); ctx.lineTo(310, 0); ctx.lineTo(330, 70); ctx.lineTo(240, 20); ctx.bezierCurveTo(160, 80, -200, 80, -300, -10); ctx.fill();
    ctx.strokeStyle = 'rgba(60,30,10,.5)'; ctx.lineWidth = 6; for (let k = -150; k < 200; k += 60) { ctx.beginPath(); ctx.moveTo(k, -60); ctx.lineTo(k + 30, 40); ctx.stroke(); }
    ctx.fillStyle = '#1A0E06'; ctx.beginPath(); ctx.arc(-240, -20, 10, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function river(lt, t, phase) {
    const k0 = phase ? { x: 520, y: 1300, z: 1.15 } : { x: 540, y: 1100, z: 1.0 };
    const c = phase ? camera([k0, { t: 3.4, x: 520, y: 1320, z: 1.22 }], lt) : camera([k0, { t: 3.6, x: 520, y: 1300, z: 1.15 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, 1000); sky.addColorStop(0, '#3A3050'); sky.addColorStop(1, '#E09060'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => {
      glow(300, 760, 260, 'rgba(255,190,120,A)', 0.7);
      const r = rng(8); ctx.fillStyle = '#2A2030'; let x = -300; while (x < 1500) { const w = 80 + r() * 140, h = 60 + r() * 180; ctx.fillRect(x, 880 - h, w, h + 40); x += w + 6; } // far bank
      const wg = ctx.createLinearGradient(0, 900, 0, 1250); wg.addColorStop(0, '#C08060'); wg.addColorStop(1, '#3A3048'); ctx.fillStyle = wg; ctx.fillRect(-300, 900, 1700, 400);
      ctx.strokeStyle = 'rgba(255,210,170,.4)'; ctx.lineWidth = 3; for (let i = 0; i < 18; i++) { const y = 930 + i * 18, o = (lt * 40 + i * 37) % 200; ctx.beginPath(); ctx.moveTo(-300 + o, y); ctx.lineTo(-180 + o, y); ctx.moveTo(300 + o, y); ctx.lineTo(380 + o, y); ctx.stroke(); }
    });
    withCam(c, () => {
      // the table by the river: wood, the plate, a bowl of lemons with the Kreti sticker
      ctx.fillStyle = '#5A3A22'; ctx.fillRect(-300, 1250, 1700, 800); ctx.strokeStyle = 'rgba(30,18,8,.5)'; ctx.lineWidth = 4; for (let y = 1290; y < 2000; y += 60) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(1400, y); ctx.stroke(); }
      fishPlate(500, 1420, 1.0);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(820, 1322, 120, 18, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2E6A8A'; ctx.beginPath(); ctx.ellipse(820, 1286, 100, 40, 0, 0, Math.PI); ctx.fill(); if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, 803, 1288, 32, 32);
      for (const [lx, ly] of [[790, 1262], [852, 1258]]) { ctx.fillStyle = '#F2D23A'; ctx.beginPath(); ctx.ellipse(lx, ly, 40, 32, 0, 0, TAU); ctx.fill(); }
      // the molecules inside the fish (gold), then on "يكسرها" they split and fade
      const tb = phase ? at('L9:يكسرها') - 0.2 : 1e9, br = E.out(clamp((t - tb) / 0.7));
      const qm = phase ? 1 : E.out(clamp((t - at('L8:الطين') + 0.6) / 0.8));
      for (let i = 0; i < 5; i++) geosmin(320 + i * 90, 1410 + (i % 2) * 20 - 6, 0.5, qm * (1 - br * 0.8), br);
      if (phase) { // the lemon half squeezed above the fish, drops falling
        const tl = at('L9:ليمون') - 0.3, ql = E.out(clamp((t - tl) / 0.5));
        ctx.save(); ctx.translate(560, lerp(1150, 1220, ql)); ctx.fillStyle = '#C89070'; for (const fx of [-60, -20, 20, 60]) { ctx.beginPath(); ctx.ellipse(fx, -74, 22, 34, 0, 0, TAU); ctx.fill(); } ctx.fillStyle = '#F2D23A'; ctx.beginPath(); ctx.ellipse(0, 0, 110, 70, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#FFF4A8'; ctx.beginPath(); ctx.ellipse(0, 0, 100, 26, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#E8C83A'; ctx.lineWidth = 4; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(k / 8 * TAU) * 90, Math.sin(k / 8 * TAU) * 22); ctx.stroke(); } ctx.restore();
        for (let i = 0; i < 8; i++) { const u = ((t - tl) * 1.4 + i / 8) % 1; if (t < tl + 0.2) break; ctx.fillStyle = 'rgba(255,244,168,.9)'; ctx.beginPath(); ctx.ellipse(480 + (i * 37) % 160, lerp(1250, 1390, u), 7, 11, 0, 0, TAU); ctx.fill(); }
      }
    });
    film(lt, true); scrim(0.7);
    if (!phase) { const [lx, ly] = proj(c, 500, 1600); return label(lx, Math.min(1650, ly), 'طعم طين', C.gold, (t - at('L8:الطين')) / 0.4, 'c'); }
    return rise((t - at('L9') - 0.1) / 0.45, `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,14,12,.9);border:3px solid ${C.good};box-shadow:0 0 40px ${C.good}44">${iconSvg(C.good, 70, LEMON)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">ليمون أو خل</div></div>`, 'position:absolute;left:540px;top:600px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 11. the courtyard after the rain, wet and shining, the end card
  function after(lt, t) {
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#141826'); sky.addColorStop(1, '#3A3446'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const y = lerp(380, 340, E.out(clamp(lt / 4)));
    ctx.save(); ctx.filter = 'brightness(0.55) saturate(0.8)'; ctx.drawImage(YARD, -260 - lt * 6, y); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const rg = ctx.createLinearGradient(0, y + 1100, 0, y + 1500); rg.addColorStop(0, 'rgba(150,180,220,.25)'); rg.addColorStop(1, 'rgba(150,180,220,0)'); ctx.fillStyle = rg; ctx.fillRect(0, y + 1100, W, 400); glow(700, y + 1200, 200, 'rgba(255,190,120,A)', 0.3); ctx.restore();
    drops(lt, 60, 0.25, 15, -0.05, 1800, 50);
    dim(0.6); film(lt, false);
    return CINE.endCard((t - at('L10:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 600, y: 1500 }, draw: (lt, t) => soil(lt, t, 0) },
    { from: 'L2', enter: { type: 'none' }, draw: (lt, t) => soil(lt, t, 1) },
    { from: 'L3', enter: { type: 'pull', x: 540, y: 1300 }, draw: dry },
    { from: 'L4', enter: { type: 'whipD' }, draw: (lt, t) => impact(lt, t, 0) },
    { from: 'L5', enter: { type: 'none' }, draw: (lt, t) => impact(lt, t, 1) },
    { from: 'L6', enter: { type: 'whipU' }, draw: nose },
    { from: 'L7', enter: { type: 'morph' }, draw: split },
    { from: 'L8', enter: { type: 'dip' }, draw: (lt, t) => river(lt, t, 0) },
    { from: 'L9', enter: { type: 'none' }, draw: (lt, t) => river(lt, t, 1) },
    { from: 'L10', enter: { type: 'iris', x: 570, y: 815 }, draw: after }
  ];
})();
