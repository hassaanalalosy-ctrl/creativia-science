// Reel: why high beams make fog worse (winter fog in Iraq). Engine 5 (cine).
// Worlds: the driver's seat on a foggy highway at dawn (high beams = a white wall) → the landscape in cross-section: fog is a
// cloud lying on the ground → the same land on a clear night: the ground cools and cools the air → macro: vapour becomes tiny
// droplets → one droplet scatters the light in every direction → back in the car: the glare → the light switch → low beams,
// the road comes back (tip 1) → the road from the side: slow down, keep a gap (tip 2) → the car off the road, hazard lights
// (tip 3) → Baghdad in the morning fog, the end card.
// Meaning colours: light pale cyan (light), water blue (droplets, fog), cool cyan (cooling), good green (the right way),
// bad red (the glare in your eyes), heat amber (hazard lights). Kreti: a sticker on the dashboard, on the car, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, camera, applyCam } = CINE;
  const TAU = Math.PI * 2;
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dim = a => { ctx.fillStyle = `rgba(4,6,14,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (name, col, size = 56, sw = 2, path) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path || ICON[name]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 200, 0, 600); g.addColorStop(0, `rgba(6,8,14,${a})`); g.addColorStop(1, 'rgba(6,8,14,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 600); };
  const LOW = 'M10 6 C5 6 4 9 4 12 C4 15 5 18 10 18 Z M13 8 L20 10 M13 12 L20 14 M13 16 L20 18';
  const HIGH = 'M10 6 C5 6 4 9 4 12 C4 15 5 18 10 18 Z M13 8 H20 M13 12 H20 M13 16 H20';
  const FOGL = 'M10 6 C5 6 4 9 4 12 C4 15 5 18 10 18 Z M13 8 H20 M13 12 H20 M13 16 H20 M16 5 C14 9 18 15 16 19';
  const GAP = 'M3 12 H21 M3 12 L6 9 M3 12 L6 15 M21 12 L18 9 M21 12 L18 15';
  const HAZ = 'M12 4 L21 19 H3 Z M12 9 L16.5 16.5 H7.5 Z';

  // ---------------------------------------------------------------- the driver's view: road in fog, headlights, cabin
  // lo / hi: 0..1 for low and high beams. speed: lane dash speed.
  function roadPOV(lt, c, k0, lo, hi, speed = 1) {
    const hy = 900;
    // fog sky
    const sky = ctx.createLinearGradient(0, 0, 0, hy + 60); sky.addColorStop(0, '#2A3140'); sky.addColorStop(1, '#8D96A2'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => {
      // palms and poles fading into the fog, two depths
      const r = rng(4);
      for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, d = 0.15 + r() * 0.85, x = 540 + side * (60 + d * 520) + (r() - 0.5) * 40, y = hy + 6 + d * 60, h = 60 + d * 420;
        ctx.globalAlpha = 0.06 + d * 0.32; ctx.strokeStyle = '#2A3038'; ctx.lineWidth = 3 + d * 10; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 6 * side, y - h * 0.6, x, y - h); ctx.stroke();
        ctx.fillStyle = '#2A3038'; for (let k = 0; k < 7; k++) { ctx.save(); ctx.translate(x, y - h); ctx.rotate(-2.8 + k * 0.5); ctx.beginPath(); ctx.ellipse(h * 0.14, 0, h * 0.16, h * 0.025 + 2, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
      ctx.globalAlpha = 1;
    });
    withCam(camD(c, k0, 0.6), () => {
      // the road: asphalt, edge lines, the dashed centre line coming at us
      ctx.fillStyle = '#4A5058'; ctx.beginPath(); ctx.moveTo(520, hy); ctx.lineTo(560, hy); ctx.lineTo(1700, H + 200); ctx.lineTo(-620, H + 200); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#5E6670'; ctx.beginPath(); ctx.moveTo(-1400, H + 200); ctx.lineTo(520, hy); ctx.lineTo(-620, H + 200); ctx.fill(); ctx.beginPath(); ctx.moveTo(2500, H + 200); ctx.lineTo(560, hy); ctx.lineTo(1700, H + 200); ctx.fill();
      ctx.strokeStyle = 'rgba(235,235,225,.85)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(522, hy); ctx.lineTo(-560, H + 200); ctx.moveTo(558, hy); ctx.lineTo(1640, H + 200); ctx.stroke();
      for (let k = 0; k < 9; k++) { const s0 = ((k / 9) + lt * 0.35 * speed) % 1, s1 = s0 + 0.045; const y0 = hy + (H + 200 - hy) * Math.pow(s0, 2.4), y1 = hy + (H + 200 - hy) * Math.pow(Math.min(1, s1), 2.4); const w0 = 3 + 40 * Math.pow(s0, 2.4), w1 = 3 + 40 * Math.pow(s1, 2.4);
        ctx.fillStyle = 'rgba(240,235,200,.9)'; ctx.beginPath(); ctx.moveTo(540 - w0 / 2, y0); ctx.lineTo(540 + w0 / 2, y0); ctx.lineTo(540 + w1 / 2, y1); ctx.lineTo(540 - w1 / 2, y1); ctx.fill(); }
      // a car far ahead: two faint tail lights
      glow(510, hy + 40, 26, 'rgba(255,60,60,A)', 0.7); glow(570, hy + 40, 26, 'rgba(255,60,60,A)', 0.7);
      // the fog: thick far away, thinner near; then the low-beam pools on the road
      const fg = ctx.createLinearGradient(0, hy - 500, 0, H); fg.addColorStop(0, 'rgba(170,180,190,0)'); fg.addColorStop(0.2, 'rgba(170,180,190,.92)'); fg.addColorStop(0.3, 'rgba(160,170,182,.7)'); fg.addColorStop(0.55, 'rgba(140,150,162,.28)'); fg.addColorStop(1, 'rgba(120,130,140,.1)');
      ctx.fillStyle = fg; ctx.fillRect(-800, hy - 500, 2700, H);
      if (lo > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = 'blur(40px)';
        for (const sx of [-1, 1]) { const g = ctx.createRadialGradient(540 + sx * 170, 1520, 40, 540 + sx * 130, 1400, 560); g.addColorStop(0, `rgba(255,244,215,${0.55 * lo})`); g.addColorStop(1, 'rgba(255,244,215,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(540 + sx * 340, H + 100); ctx.lineTo(540 + sx * 60, 1180); ctx.lineTo(540 + sx * 220, 1180); ctx.lineTo(540 + sx * 900, H + 100); ctx.fill(); }
        ctx.restore(); }
    });
    if (hi > 0) { // the high beams light the fog itself: a white wall that hides the road
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(540, 1000, 60, 540, 1050, 1000); g.addColorStop(0, `rgba(250,252,255,${0.95 * hi})`); g.addColorStop(0.5, `rgba(235,240,248,${0.7 * hi})`); g.addColorStop(1, `rgba(220,228,240,${0.25 * hi})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.restore(); ctx.fillStyle = `rgba(225,230,238,${0.45 * hi})`; ctx.fillRect(0, 0, W, H);
    }
  }
  function cabin(c, k0, ind) { // the windscreen frame, dashboard, steering wheel; ind = 'high' | 'low' | ''
    withCam(camD(c, k0, 1.25), () => {
      ctx.fillStyle = '#0B0D12';
      ctx.beginPath(); ctx.moveTo(-300, -300); ctx.lineTo(1400, -300); ctx.lineTo(1400, 230); ctx.quadraticCurveTo(540, 170, -300, 230); ctx.fill(); // roof
      ctx.beginPath(); ctx.moveTo(-300, 230); ctx.lineTo(60, 210); ctx.lineTo(-60, 1500); ctx.lineTo(-300, 1500); ctx.fill(); // left pillar
      ctx.beginPath(); ctx.moveTo(1400, 230); ctx.lineTo(1020, 210); ctx.lineTo(1140, 1500); ctx.lineTo(1400, 1500); ctx.fill(); // right pillar
      // the mirror
      ctx.fillStyle = '#14171E'; rr(ctx, 450, 240, 180, 60, 18); ctx.fill(); ctx.fillRect(532, 200, 16, 44);
      // dashboard
      const dg = ctx.createLinearGradient(0, 1480, 0, 2000); dg.addColorStop(0, '#1A1D24'); dg.addColorStop(1, '#07080B'); ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(-300, 1500); ctx.quadraticCurveTo(540, 1430, 1400, 1500); ctx.lineTo(1400, 2300); ctx.lineTo(-300, 2300); ctx.fill();
      ctx.strokeStyle = 'rgba(200,210,230,.12)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-300, 1500); ctx.quadraticCurveTo(540, 1430, 1400, 1500); ctx.stroke();
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, 760, 1500, 64, 64);
      // gauges behind the wheel (left-hand drive) and the beam indicator
      glow(300, 1640, 150, 'rgba(120,200,255,A)', 0.22);
      ctx.strokeStyle = 'rgba(150,210,255,.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(190, 1660, 70, Math.PI * 0.8, Math.PI * 2.2); ctx.stroke(); ctx.beginPath(); ctx.arc(420, 1660, 70, Math.PI * 0.8, Math.PI * 2.2); ctx.stroke();
      if (ind) { const col = ind === 'high' ? '#4AA8FF' : '#7CF29A'; ctx.save(); ctx.translate(278, 1580); ctx.scale(2.1, 2.1); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.shadowColor = col; ctx.shadowBlur = 10; ctx.stroke(new Path2D(ind === 'high' ? HIGH : LOW)); ctx.restore(); }
      // steering wheel
      ctx.strokeStyle = '#05060A'; ctx.lineWidth = 56; ctx.beginPath(); ctx.ellipse(300, 1900, 340, 250, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    });
  }

  // ---------------------------------------------------------------- 1. hook: high beams in the fog
  function hook(lt, t) {
    const k0 = { x: 540, y: 960, z: 1.0 }, c = camera([k0, { t: 5, x: 540, y: 980, z: 1.08 }], lt);
    const th = at('L0:العالي'), hi = E.out(clamp((t - th) / 0.25));
    roadPOV(lt, c, k0, 1 - hi * 0.3, hi, 1);
    cabin(c, k0, hi > 0.5 ? 'high' : 'low');
    const tg = at('L0:غلط'), p = clamp((t - tg) / 0.3) * (1 - clamp((t - tg - 0.8) / 0.6));
    if (p > 0) { const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.72); vg.addColorStop(0, 'rgba(255,0,40,0)'); vg.addColorStop(1, `rgba(255,40,70,${0.45 * p})`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); }
    film(lt, false); scrim();
    return '';
  }

  // ---------------------------------------------------------------- 2-3. the land in cross-section: fog is a cloud on the ground; on a clear night the ground cools
  const LAND = layer(2400, 800, g => {
    g.translate(0, 300); const r = rng(8); const gg = g.createLinearGradient(0, 0, 0, 500); gg.addColorStop(0, '#3E4A34'); gg.addColorStop(1, '#1E2418'); g.fillStyle = gg; g.fillRect(0, 60, 2400, 440);
    g.fillStyle = '#4A5440'; for (let i = 0; i < 60; i++) g.fillRect(r() * 2400, 60 + r() * 30, 40 + r() * 80, 6);
    g.fillStyle = '#3A3E44'; g.fillRect(0, 92, 2400, 36); g.fillStyle = 'rgba(240,235,200,.7)'; for (let x = 0; x < 2400; x += 90) g.fillRect(x, 108, 44, 5); // the road
    for (let i = 0; i < 14; i++) { const x = 60 + i * 170 + r() * 60, h = 160 + r() * 140; g.strokeStyle = '#1C2116'; g.lineWidth = 12; g.beginPath(); g.moveTo(x, 70); g.quadraticCurveTo(x + 10, 70 - h * 0.6, x + 4, 70 - h); g.stroke(); g.fillStyle = '#1C2116'; for (let k = 0; k < 8; k++) { g.save(); g.translate(x + 4, 70 - h); g.rotate(-2.9 + k * 0.48); g.beginPath(); g.ellipse(42, 0, 48, 9, 0, 0, TAU); g.fill(); g.restore(); } }
  });
  function cloudBlob(x, y, w, h, a, seed, col = '255,255,255') {
    const r = rng(seed); ctx.save(); ctx.filter = 'blur(18px)';
    for (let i = 0; i < 14; i++) { const cx = x + (r() - 0.5) * w, cy = y + (r() - 0.5) * h * 0.5, s = h * (0.35 + r() * 0.4); ctx.fillStyle = `rgba(${col},${a * (0.5 + r() * 0.4)})`; ctx.beginPath(); ctx.ellipse(cx, cy, s * 1.6, s, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function carSide(x, y, s, body, lights, haz) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 6, 230, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = body; rr(ctx, -220, -110, 440, 80, 26); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-130, -108); ctx.lineTo(-80, -180); ctx.lineTo(90, -180); ctx.lineTo(150, -108); ctx.fill();
    ctx.fillStyle = '#1C2430'; ctx.beginPath(); ctx.moveTo(-112, -112); ctx.lineTo(-72, -166); ctx.lineTo(0, -166); ctx.lineTo(0, -112); ctx.fill(); ctx.beginPath(); ctx.moveTo(12, -112); ctx.lineTo(12, -166); ctx.lineTo(84, -166); ctx.lineTo(128, -112); ctx.fill();
    ctx.fillStyle = '#0B0C10'; for (const wx of [-130, 130]) { ctx.beginPath(); ctx.arc(wx, -28, 42, 0, TAU); ctx.fill(); ctx.fillStyle = '#6A707A'; ctx.beginPath(); ctx.arc(wx, -28, 16, 0, TAU); ctx.fill(); ctx.fillStyle = '#0B0C10'; }
    if (lights) { ctx.fillStyle = '#FFF4D8'; rr(ctx, 200, -96, 24, 22, 6); ctx.fill(); }
    ctx.fillStyle = haz ? `rgba(255,170,40,${haz})` : '#B0202A'; rr(ctx, -226, -96, 18, 26, 6); ctx.fill();
    if (haz) { ctx.fillStyle = `rgba(255,170,40,${haz})`; rr(ctx, 204, -70, 18, 14, 4); ctx.fill(); }
    ctx.restore();
  }
  function land(lt, t, night) {
    const k0 = night ? { x: 540, y: 620, z: 1.0 } : { x: 300, y: 1150, z: 2.4 };
    const c = night ? camera([k0, { t: 2.6, x: 540, y: 1000, z: 1.0 }], lt) : camera([k0, { t: 3.2, x: 540, y: 1000, z: 1.0 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    if (night) { sky.addColorStop(0, '#020410'); sky.addColorStop(0.6, '#0A1430'); sky.addColorStop(1, '#14204A'); } else { sky.addColorStop(0, '#6A7C96'); sky.addColorStop(0.55, '#B8C2CE'); sky.addColorStop(1, '#D8DCE0'); }
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => {
      if (night) { const r = rng(3); ctx.fillStyle = '#fff'; for (let i = 0; i < 160; i++) { ctx.globalAlpha = 0.3 + 0.6 * Math.abs(Math.sin(lt * 1.3 + i)); ctx.fillRect(r() * 1600 - 260, r() * 1300 - 300, 3, 3); } ctx.globalAlpha = 1; ctx.fillStyle = '#E8E4D8'; ctx.beginPath(); ctx.arc(540, 800, 36, 0, TAU); ctx.fill(); }
      else { glow(820, 560, 300, 'rgba(255,240,210,A)', 0.5); cloudBlob(540, 790, 700, 190, 0.95, 11); }
    });
    withCam(c, () => {
      ctx.drawImage(LAND, -700, 880);
      ctx.fillStyle = night ? '#0E1208' : '#2A3222'; ctx.fillRect(-900, 1680, 2800, 900);
      if (!night) {
        carSide(320 + lt * 40, 1290, 0.34, '#8A2A2A', true);
        cloudBlob(540, 1200, 2200, 260, 0.9, 12, '236,240,244'); // the fog lying on the ground
        cloudBlob(540, 1290, 2200, 140, 0.6, 13, '236,240,244');
      } else {
        // the ground cools: it turns blue; heat leaves up into the clear sky; the air just above turns cool
        const tc = at('L2:تبرد'), q = E.out(clamp((t - tc + 0.2) / 1.2)), qa = E.out(clamp((t - at('L2:الهوا')) / 1));
        ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(90,170,255,${0.35 * q})`; ctx.fillRect(-900, 1240, 2800, 960); ctx.fillStyle = `rgba(127,224,255,${0.3 * qa})`; ctx.fillRect(-900, 1130, 2800, 120);
        const ag = ctx.createLinearGradient(0, 1250, 0, 1000); ag.addColorStop(0, `rgba(127,224,255,${0.32 * qa})`); ag.addColorStop(1, 'rgba(127,224,255,0)'); ctx.fillStyle = ag; ctx.fillRect(-900, 1000, 2800, 250); ctx.restore();
        ctx.strokeStyle = C.heat; ctx.lineWidth = 7; ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) { const x = [130, 300, 780, 950][i], u = ((lt * 0.45) + i * 0.17) % 1, a = Math.sin(u * Math.PI) * (1 - q * 0.3); ctx.globalAlpha = a; ctx.beginPath(); for (let k = 0; k <= 10; k++) { const yy = 1250 - u * 420 - k * 22; ctx.lineTo(x + Math.sin(k * 1.2 + lt * 3) * 12, yy); } ctx.stroke(); ctx.beginPath(); const ty = 1250 - u * 420 - 220; ctx.moveTo(x - 18, ty + 20); ctx.lineTo(x, ty); ctx.lineTo(x + 18, ty + 20); ctx.stroke(); }
        ctx.globalAlpha = 1;
        if (qa > 0) cloudBlob(540, 1220, 1800, 80, 0.4 * qa, 41, '200,225,245');
      }
    });
    film(lt, false); scrim(night ? 0.7 : 0.55);
    if (!night) {
      const tg = at('L1:غيمة'); const [cx, cy] = proj(camD(c, k0, 0.5), 540, 790), [fx, fy] = proj(c, 760, 1150);
      return label(cx, Math.max(640, cy), 'غيمة', C.water, (t - tg) / 0.4, 'c') + label(fx, Math.min(1620, fy + 330), 'ضباب', C.water, (t - tg - 0.35) / 0.4, 'c')
        + (t > tg + 0.35 ? `<svg style="position:absolute;inset:0;opacity:${clamp((t - tg - 0.35) * 4)}" width="${W}" height="${H}"><path d="M${fx} ${Math.min(1620, fy + 330) - 40} L${fx} ${fy + 40}" stroke="${C.water}" stroke-width="3"/></svg>` : '');
    }
    const [gx, gy] = proj(c, 540, 1500);
    return label(gx, Math.min(1640, gy), 'الكاع تبرد', C.cool, (t - at('L2:تبرد')) / 0.4, 'c') + label(540, 660, 'حرارة تطلع للسما', C.heat, (t - at('L2') - 0.3) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 4. macro: vapour becomes tiny droplets on specks of dust
  function drop(x, y, r, a = 1) {
    ctx.save(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, 'rgba(240,250,255,.95)'); g.addColorStop(0.5, 'rgba(120,180,240,.55)'); g.addColorStop(1, 'rgba(40,90,170,.85)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(220,240,255,.7)'; ctx.lineWidth = Math.max(1.5, r * 0.04); ctx.beginPath(); ctx.arc(x, y, r * 0.96, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.42, r * 0.18, r * 0.1, -0.6, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function condense(lt, t) {
    const k0 = { x: 540, y: 1100, z: 1.0 }, c = camera([k0, { t: 3.4, x: 540, y: 1080, z: 1.2 }], lt);
    const g = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1300); g.addColorStop(0, '#1C2A44'); g.addColorStop(1, '#070C18'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const tq = at('L3:قطرات') - 0.4, q = E.out(clamp((t - tq) / 1.2));
    const r = rng(19), seeds = []; let tries = 0; while (seeds.length < 9 && tries++ < 4000) { const p = [160 + r() * 760, 700 + r() * 800, 0.6 + r() * 0.8]; if (seeds.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 190)) seeds.push(p); }
    withCam(camD(c, k0, 0.5), () => { const br = rng(4); ctx.filter = 'blur(8px)'; for (let i = 0; i < 10; i++) drop(br() * 1200 - 60, br() * 2000, 30 + br() * 30, 0.35 * q); ctx.filter = 'none'; });
    withCam(c, () => {
      // vapour: fast tiny molecules; each one near a speck gets pulled in as the droplet grows
      const vr = rng(7);
      for (let i = 0; i < 160; i++) { const x0 = vr() * 1200 - 60, y0 = 500 + vr() * 1300, ph = vr() * TAU, s = seeds[i % 9], pull = clamp(q * 1.4 - vr() * 0.4);
        const x = lerp(x0 + Math.sin(lt * 5 + ph) * 26, s[0], E.inout(pull)), y = lerp(y0 + Math.cos(lt * 4 + ph) * 26, s[1], E.inout(pull));
        ctx.fillStyle = `rgba(190,225,255,${0.7 * (1 - pull)})`; ctx.beginPath(); ctx.arc(x, y, 5, 0, TAU); ctx.fill(); }
      seeds.forEach(([x, y, s], i) => { ctx.fillStyle = '#8A6A4A'; ctx.beginPath(); ctx.arc(x, y, 9 * s, 0, TAU); ctx.fill(); if (q > 0) drop(x + Math.sin(lt + i) * 6, y, (16 + 50 * s) * q, 0.9); });
    });
    film(lt, false); scrim();
    return `<div style="opacity:${(1 - clamp((t - tq) / 0.4)).toFixed(2)}">${label(540, 680, 'بخار ماي', C.light, (t - at('L3') - 0.2) / 0.4, 'c')}</div>`
      + label(540, 1660, 'قطرات زغيرة', C.water, (t - tq - 0.8) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 5. one droplet scatters the light in every direction
  function scatter(lt, t) {
    const k0 = { x: 540, y: 1100, z: 1.25 }, c = camera([k0, { t: 3, x: 540, y: 1100, z: 1.0 }], lt);
    const g = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1200); g.addColorStop(0, '#14203A'); g.addColorStop(1, '#04070F'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const tl = at('L4:الضوه') - 0.2, q = clamp((t - tl) / 0.5), tb = at('L4:ترجعه'), qb = E.out(clamp((t - tb) / 0.9));
    withCam(c, () => {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      // the incoming beam from the headlight (bottom right)
      glow(960, 1640, 220, 'rgba(255,246,220,A)', 0.8); if (q > 0) { const len = E.out(q); const bg = ctx.createLinearGradient(960, 1640, 700, 1220); bg.addColorStop(0, 'rgba(255,246,220,.95)'); bg.addColorStop(1, 'rgba(255,246,220,.6)'); ctx.strokeStyle = bg; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(960, 1640); ctx.lineTo(lerp(960, 700, len), lerp(1640, 1220, len)); ctx.stroke(); }
      // scattered rays out of the droplet in all directions
      if (qb > 0) for (let k = 0; k < 18; k++) { const an = k / 18 * TAU + 0.2, L = 160 + 300 * qb; if (Math.sin(an) < -0.55) continue; ctx.strokeStyle = `rgba(220,240,255,${0.55 * (1 - 0.4 * (k % 3) / 2)})`; ctx.lineWidth = 10 - (k % 3) * 2; ctx.beginPath(); ctx.moveTo(540 + Math.cos(an) * 230, 1100 + Math.sin(an) * 230); ctx.lineTo(540 + Math.cos(an) * (230 + L), 1100 + Math.sin(an) * (230 + L)); ctx.stroke(); }
      if (qb > 0) glow(540, 1100, 420, 'rgba(220,240,255,A)', 0.4 * qb);
      ctx.restore();
      drop(540, 1100, 230, 1);
      // the headlight lamp, and the ray that comes back to the driver
      ctx.fillStyle = '#1A1E26'; rr(ctx, 900, 1600, 150, 90, 30); ctx.fill(); ctx.fillStyle = '#FFF6DC'; rr(ctx, 915, 1612, 110, 60, 24); ctx.fill();
      if (qb > 0) { ctx.strokeStyle = C.bad; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = C.bad; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(720, 1260); ctx.lineTo(lerp(720, 890, qb), lerp(1260, 1540, qb)); ctx.stroke(); ctx.shadowBlur = 0; }
    });
    film(lt, false); scrim();
    return '';
  }

  // ---------------------------------------------------------------- 6. back in the car: the light comes back into your eyes
  function glare(lt, t) {
    const k0 = { x: 540, y: 1000, z: 1.0 }, c = camera([k0, { t: 3.6, x: 540, y: 960, z: 1.06 }], lt);
    roadPOV(lt, c, k0, 0.7, 0.85, 1);
    { const a = 0.7 * (1 - clamp((lt - 0.2) / 1.4)); if (a > 0) { ctx.fillStyle = `rgba(40,44,52,${a})`; rr(ctx, 470, 940, 140, 70, 14); ctx.fill(); glow(490, 990, 30, 'rgba(255,60,60,A)', a); glow(590, 990, 30, 'rgba(255,60,60,A)', a); } }
    // light streaks coming back at the viewer on "بعيونك"
    const tb = at('L5:بعيونك') - 0.1, qb = clamp((t - tb) / 1.2);
    if (qb > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const r = rng(5); for (let i = 0; i < 26; i++) { const an = r() * TAU, u = (qb * 1.2 + r()) % 1, d0 = 80 + u * 900; if (Math.sin(an) < -0.45) continue; ctx.strokeStyle = `rgba(255,255,255,${0.5 * Math.sin(u * Math.PI)})`; ctx.lineWidth = 4 + u * 10; ctx.beginPath(); ctx.moveTo(540 + Math.cos(an) * d0, 1000 + Math.sin(an) * d0); ctx.lineTo(540 + Math.cos(an) * (d0 + 160), 1000 + Math.sin(an) * (d0 + 160)); ctx.stroke(); } ctx.restore(); }
    cabin(c, k0, 'high');
    film(lt, false); scrim(0.8);
    const [ex, ey] = [540, 1180], qe = (t - tb - 0.2) / 0.4;
    return rise(qe, `<div style="width:150px;height:150px;border-radius:50%;background:rgba(30,6,12,.86);border:4px solid ${C.bad};display:flex;align-items:center;justify-content:center">${iconSvg('', C.bad, 86, 2, 'M2 12 C5 6 9 4 12 4 C15 4 19 6 22 12 C19 18 15 20 12 20 C9 20 5 18 2 12 Z M12 9 a3 3 0 1 0 0.01 0 M4 4 L20 20')}</div>`, `position:absolute;left:${ex - 75}px;top:${ey - 75}px`);
  }

  // ---------------------------------------------------------------- 7. the light switch on the dashboard
  function knob(lt, t) {
    const k0 = { x: 540, y: 1180, z: 1.0 }, c = camera([k0, { t: 2.6, x: 540, y: 1180, z: 1.15 }, { t: 2.9, x: 540, y: 1190, z: 1.24 }], lt);
    const tk = at('L7') - 0.25, turn = E.back(clamp((t - tk) / 0.25));
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0C0E14'); g.addColorStop(1, '#1C2028'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.6), () => { ctx.filter = 'blur(12px)'; ctx.fillStyle = 'rgba(160,170,190,.35)'; ctx.fillRect(-200, 300, 1500, 500); ctx.filter = 'none'; }); // the fogged windscreen behind
    withCam(c, () => {
      // dashboard panel with a soft texture
      const pg = ctx.createLinearGradient(0, 760, 0, 1700); pg.addColorStop(0, '#2A2E36'); pg.addColorStop(1, '#14161C'); ctx.fillStyle = pg; rr(ctx, 80, 760, 920, 860, 60); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 2; for (let y = 800; y < 1600; y += 14) { ctx.beginPath(); ctx.moveTo(100, y); ctx.lineTo(980, y); ctx.stroke(); }
      // the round switch: positions around it (off, low, high, fog)
      const pos = [['', -2.4], [LOW, -1.7], [HIGH, -1.0], [FOGL, -0.3]];
      pos.forEach(([p, an], k) => { const x = 540 + Math.cos(an) * 300, y = 1200 + Math.sin(an) * 300; ctx.save(); ctx.translate(x - 36, y - 36); ctx.scale(3, 3); const col = (turn > 0.5 ? k === 1 : k === 2) ? (turn > 0.5 ? '#7CF29A' : '#4AA8FF') : 'rgba(220,225,235,.75)'; ctx.strokeStyle = col; ctx.lineWidth = 1.6; if (p) ctx.stroke(new Path2D(p)); else { ctx.beginPath(); ctx.arc(12, 12, 6, 0, TAU); ctx.stroke(); } ctx.restore(); });
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.arc(546, 1212, 190, 0, TAU); ctx.fill();
      const kg = ctx.createRadialGradient(500, 1150, 20, 540, 1200, 190); kg.addColorStop(0, '#6A707C'); kg.addColorStop(1, '#22262E'); ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(540, 1200, 180, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 4; for (let k = 0; k < 36; k++) { const a = k / 36 * TAU; ctx.beginPath(); ctx.moveTo(540 + Math.cos(a) * 168, 1200 + Math.sin(a) * 168); ctx.lineTo(540 + Math.cos(a) * 180, 1200 + Math.sin(a) * 180); ctx.stroke(); }
      const an = lerp(-1.0, -1.7, turn); ctx.strokeStyle = turn > 0.5 ? '#7CF29A' : '#4AA8FF'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(540 + Math.cos(an) * 60, 1200 + Math.sin(an) * 60); ctx.lineTo(540 + Math.cos(an) * 150, 1200 + Math.sin(an) * 150); ctx.stroke(); ctx.shadowBlur = 0;
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, 840, 1480, 70, 70);
      // the steering column and the wiper stalk below the panel
      ctx.fillStyle = '#0C0E12'; rr(ctx, 300, 1640, 480, 420, 60); ctx.fill(); ctx.fillStyle = '#1E2229'; ctx.save(); ctx.translate(720, 1700); ctx.rotate(-0.25); rr(ctx, 0, -18, 260, 36, 18); ctx.fill(); ctx.restore();
    });
    film(lt, false); scrim();
    return '';
  }

  // ---------------------------------------------------------------- 8. tip 1: low beams, the road comes back
  function tip(q, n, path, text, col = C.good, y = 600) {
    return rise(q, `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,14,12,.88);border:3px solid ${col};box-shadow:0 0 40px ${col}44">`
      + `<div style="flex:none;width:84px;height:84px;border-radius:50%;background:${col};color:#06110B;font-weight:900;font-size:56px;display:flex;align-items:center;justify-content:center">${num(n)}</div>`
      + `${iconSvg('', col, 70, 2, path)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`,
      `position:absolute;left:540px;top:${y}px;translate:-50% 0`);
  }
  function lowBeams(lt, t) {
    const k0 = { x: 540, y: 960, z: 1.0 }, c = camera([k0, { t: 4, x: 540, y: 1000, z: 1.1 }], lt);
    roadPOV(lt, c, k0, 1, 0, 0.8);
    cabin(c, k0, 'low');
    film(lt, false); scrim();
    return tip((t - at('L7') - 0.1) / 0.45, '1', LOW, 'ضوه واطي أو ضوه ضباب');
  }

  // ---------------------------------------------------------------- 9. tip 2: the road from the side, slow down and keep a gap
  function gap(lt, t) {
    const k0 = { x: 500, y: 1420, z: 1.6 }, c = camera([k0, { t: 3.2, x: 540, y: 1420, z: 1.35 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#4E5A6C'); sky.addColorStop(1, '#9AA4B0'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const tm = at('L8:مسافة'), qg = E.inout(clamp((t - tm + 0.2) / 1.0)), slow = 1 - 0.6 * E.out(clamp((t - at('L8:سرعتك')) / 1.2));
    withCam(camD(c, k0, 0.4), () => { ctx.drawImage(LAND, -900 - (lt * 60 * slow), 810, 2400, 672); });
    withCam(c, () => {
      ctx.fillStyle = '#3E444C'; ctx.fillRect(-800, 1400, 2700, 160); ctx.fillStyle = '#2A3022'; ctx.fillRect(-800, 1560, 2700, 600);
      ctx.fillStyle = 'rgba(240,235,200,.8)'; const off = (lt * 500 * slow) % 200; for (let x = -600; x < 2100; x += 200) ctx.fillRect(x - off, 1474, 100, 8);
      // the car ahead (left, the direction of travel) and ours behind (right); the gap grows on "مسافة"
      const ax = lerp(660, 720, qg), bx = lerp(360, 300, qg);
      carSide(ax, 1450, 0.55, '#3A5A8A', true); glow(ax - 125, 1405, 50, 'rgba(255,60,60,A)', 0.6);
      carSide(bx, 1450, 0.55, '#8A2A2A', true); ctx.save(); ctx.globalCompositeOperation = 'screen'; const hg = ctx.createLinearGradient(bx + 120, 0, ax - 125, 0); hg.addColorStop(0, 'rgba(255,244,215,.35)'); hg.addColorStop(1, 'rgba(255,244,215,0)'); ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(bx + 120, 1395); ctx.lineTo(ax - 125, 1365); ctx.lineTo(ax - 125, 1445); ctx.lineTo(bx + 120, 1408); ctx.fill(); ctx.restore();
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, bx - 15, 1395, 26, 26);
      // the gap bracket between the two
      if (qg > 0) { ctx.strokeStyle = C.good; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.globalAlpha = clamp(qg * 3); const y = 1560, x0 = bx + 125, x1 = ax - 125; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.moveTo(x0, y - 22); ctx.lineTo(x0, y + 22); ctx.moveTo(x1, y - 22); ctx.lineTo(x1, y + 22); ctx.stroke(); ctx.globalAlpha = 1; }
      // fog in front
      const fr = rng(15); ctx.save(); ctx.filter = 'blur(26px)'; for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(220,226,232,.2)'; ctx.beginPath(); ctx.ellipse(((fr() * 2000) - lt * 40 * slow) % 2000 - 400, 1250 + fr() * 150, 320, 90, 0, 0, TAU); ctx.fill(); } ctx.restore();
    });
    { // the speedometer: the needle drops on "سرعتك"
      const gx = 540, gy = 1530, an = lerp(-0.35, -1.25, 1 - slow > 0 ? (1 - slow) / 0.6 : 0) - Math.PI / 2 + 1.2; ctx.fillStyle = 'rgba(8,12,18,.85)'; ctx.beginPath(); ctx.arc(gx, gy, 130, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(200,215,235,.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(gx, gy, 108, Math.PI * 0.8, Math.PI * 2.2); ctx.stroke();
      for (let k = 0; k <= 8; k++) { const a = Math.PI * 0.8 + k / 8 * Math.PI * 1.4; ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * 92, gy + Math.sin(a) * 92); ctx.lineTo(gx + Math.cos(a) * 108, gy + Math.sin(a) * 108); ctx.stroke(); }
      const na = Math.PI * 0.8 + Math.PI * 1.4 * lerp(0.75, 0.42, (1 - slow) / 0.6); ctx.strokeStyle = C.good; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(na) * 90, gy + Math.sin(na) * 90); ctx.stroke(); ctx.fillStyle = C.good; ctx.beginPath(); ctx.arc(gx, gy, 12, 0, TAU); ctx.fill(); }
    film(lt, false); scrim(0.6);
    return tip((t - at('L8') - 0.1) / 0.45, '2', GAP, 'خفف السرعة وخلي مسافة');
  }

  // ---------------------------------------------------------------- 10. tip 3: off the road, hazard lights on
  function shoulder(lt, t) {
    const k0 = { x: 560, y: 1520, z: 1.7 }, c = camera([k0, { t: 3.2, x: 540, y: 1520, z: 1.4 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#3A4454'); sky.addColorStop(1, '#8A949F'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const th = at('L9:الفلاشر'), blink = t > th ? (((t - th) % 0.8) < 0.5 ? 1 : 0.15) : 0;
    const pull = E.inout(clamp((t - at('L9:طلع') + 0.1) / 1.4));
    withCam(camD(c, k0, 0.45), () => { ctx.globalAlpha = 0.55; ctx.filter = 'blur(5px)'; ctx.drawImage(LAND, -900, 830, 2400, 672); ctx.filter = 'none'; ctx.globalAlpha = 1; });
    withCam(c, () => {
      ctx.fillStyle = '#3E444C'; ctx.fillRect(-800, 1360, 2700, 150); ctx.fillStyle = '#6B6455'; ctx.fillRect(-800, 1510, 2700, 150); { const gr = rng(9); ctx.fillStyle = 'rgba(40,36,30,.5)'; for (let i = 0; i < 260; i++) ctx.fillRect(gr() * 2700 - 800, 1512 + gr() * 146, 4, 3); } ctx.fillStyle = '#2A3022'; ctx.fillRect(-800, 1660, 2700, 600);
      ctx.fillStyle = 'rgba(240,235,200,.85)'; ctx.fillRect(-800, 1506, 2700, 8);
      // our car moves from the lane onto the shoulder, then blinks
      const x = lerp(760, 540, pull), y = lerp(1450, 1625, pull);
      { const tq = clamp((t - th - 0.4) / 0.4); if (tq > 0) { const tx = 220, ty = 1640; ctx.globalAlpha = tq; ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(tx, ty + 4, 50, 8, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#E8343C'; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(tx, ty - 80); ctx.lineTo(tx + 44, ty); ctx.lineTo(tx - 44, ty); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1; } }
      carSide(x, y, 0.85, '#8A2A2A', true, blink);
      if (blink > 0.5) { ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(x - 190, y - 70, 160, 'rgba(255,170,40,A)', 0.7); glow(x + 185, y - 55, 120, 'rgba(255,170,40,A)', 0.5); ctx.restore(); }
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, x - 30, y - 90, 40, 40);
      const fr = rng(25); ctx.save(); ctx.filter = 'blur(26px)'; for (let i = 0; i < 10; i++) { ctx.fillStyle = 'rgba(220,226,232,.22)'; ctx.beginPath(); ctx.ellipse(((fr() * 2000) + lt * 30) % 2000 - 400, 1250 + fr() * 120, 320, 90, 0, 0, TAU); ctx.fill(); } ctx.restore();
    });
    film(lt, false); scrim(0.6);
    return tip((t - at('L9') - 0.1) / 0.45, '3', HAZ, 'طلع سيارتك وشغل الفلاشر', C.heat);
  }

  // ---------------------------------------------------------------- 11. Baghdad in the morning fog, the end card
  const CITY = layer(W + 300, 700, g => {
    const r = rng(4); let x = -20, k = 0;
    while (x < W + 300) {
      const w = 70 + r() * 130, h = 120 + r() * 280; g.fillStyle = '#4A5262'; g.fillRect(x, 700 - h, w, h);
      for (let wy = 700 - h + 22; wy < 690; wy += 46) for (let wx = x + 14; wx < x + w - 24; wx += 34) if (r() < 0.25) { g.fillStyle = 'rgba(255,224,170,.55)'; g.fillRect(wx, wy, 16, 22); }
      g.fillStyle = '#4A5262';
      if (k === 3) { g.beginPath(); g.ellipse(x + w / 2, 700 - h, w * 0.42, w * 0.5, 0, Math.PI, 0); g.fill(); g.fillRect(x + w + 10, 700 - h - 220, 22, h + 220); g.fillRect(x + w + 2, 700 - h - 160, 38, 10); }
      if (k === 6) { g.fillRect(x + w / 2 - 14, 120, 28, 580); g.beginPath(); g.ellipse(x + w / 2, 150, 46, 40, 0, 0, TAU); g.fill(); g.fillRect(x + w / 2 - 3, 40, 6, 80); }
      if (k % 4 === 1) { const px = x + w + 3; g.strokeStyle = '#4A5262'; g.lineWidth = 7; g.beginPath(); g.moveTo(px, 700); g.quadraticCurveTo(px + 8, 560, px + 4, 470); g.stroke(); for (let i = 0; i < 8; i++) { g.save(); g.translate(px + 4, 470); g.rotate(-2.8 + i * 0.5); g.beginPath(); g.ellipse(36, 0, 40, 7, 0, 0, TAU); g.fill(); g.restore(); } }
      x += w + 6; k++;
    }
  });
  function city(lt, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2A2440'); g.addColorStop(0.55, '#6A6A84'); g.addColorStop(1, '#A8A8B8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    glow(820, 1380, 220, 'rgba(255,220,180,A)', 0.5);
    const y = lerp(1320, 1260, E.out(clamp(lt / 4)));
    ctx.drawImage(CITY, -150 - lt * 6, y);
    ctx.fillStyle = '#5A6072'; ctx.fillRect(0, y + 700, W, H);
    cloudBlob(540 - lt * 10, y + 560, 1800, 260, 0.75, 31, '220,222,232'); cloudBlob(540 + lt * 8, y + 720, 1800, 220, 0.7, 32, '220,222,232');
    dim(0.42); film(lt, false);
    return CINE.endCard((t - at('L10:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'pull', x: 590, y: 1300 }, draw: (lt, t) => land(lt, t, false) },
    { from: 'L2', enter: { type: 'morph' }, draw: (lt, t) => land(lt, t, true) },
    { from: 'L3', enter: { type: 'zoom', x: 540, y: 1180 }, draw: condense },
    { from: 'L4', enter: { type: 'cut' }, draw: scatter },
    { from: 'L5', enter: { type: 'pull', x: 540, y: 1000 }, draw: glare },
    { from: 'L6', enter: { type: 'zoom', x: 300, y: 1620 }, draw: knob },
    { from: 'L7', enter: { type: 'cut' }, draw: lowBeams },
    { from: 'L8', enter: { type: 'whipR' }, draw: gap },
    { from: 'L9', enter: { type: 'morph' }, draw: shoulder },
    { from: 'L10', enter: { type: 'reveal', x: 274, y: 1000, color: 'rgba(255,170,40,A)' }, draw: city }
  ];
})();
