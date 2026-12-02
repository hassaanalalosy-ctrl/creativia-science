// Reel: why the phone dies in the cold although it still has charge (Apple support 118431; Fortune 2019 with Linda Nazar,
// U. Waterloo; Battery University BU-410). Engine 5 (cine). Winter in Iraq, Dec 2026.
// Worlds: a cold Baghdad street at dawn under a street lamp, a gloved hand holds a phone at 30%, it flickers and dies → an x-ray
// of the same phone: the battery is still full → the phone cut open: the cell between its two electrodes, lithium ions swimming
// in the liquid → pull out: the circuit, electrons run round the board → the cold arrives: frost, the liquid thickens, the ions
// crawl → a frosty balcony ledge: an ammeter needle falls, the phone dies at 30% → split: a warm room vs a frosty balcony, the
// warm phone wakes → a frozen balcony socket at night: a red X on the charger → a room with a kerosene heater: a red X on the
// phone above it → a person in an open winter coat: a gloved hand slips the phone into the inner pocket, body warmth → a warm
// room at night: the dead phone warms little by little and wakes → the end card.
// Meaning colours: cool (cold, frost), light (ions, electricity), water (the liquid), heat (warmth), good / bad.
// Kreti: a shop sign on a wall bracket, the label on the cell, a patch on the coat, a poster on the room wall, the end card.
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
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 200, 0, 600); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 600); };
  const X = 'M6 6 L18 18 M18 6 L6 18';
  const POCKET = 'M5 4 H19 V14 C19 18 16 20 12 20 C8 20 5 18 5 14 Z M5 8 H19';
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const badge = (col, icon, s = 130) => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:rgba(6,8,12,.9);border:4px solid ${col};display:flex;align-items:center;justify-content:center">${iconSvg(col, s * 0.58, icon, 3)}</div>`;
  const kreti = (x, y, s, a = 0.9) => { if (window.KRETI_IMG) { ctx.globalAlpha = a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = 1; } };

  // ---------------------------------------------------------------- shared: the phone (front), origin = its centre
  // o: pct 0..1 (charge shown), on 0..1 (screen brightness), frost 0..1, xray 0..1 (battery inside shown, still full)
  function phone(x, y, s, o = {}) {
    const pct = o.pct === undefined ? 0.3 : o.pct, on = o.on === undefined ? 1 : o.on, frost = o.frost || 0, xr = o.xray || 0;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.filter = 'blur(18px)'; rr(ctx, -180, -360, 380, 780, 60); ctx.fill(); ctx.filter = 'none';
    const bg = ctx.createLinearGradient(-190, 0, 190, 0); bg.addColorStop(0, '#2A2E3A'); bg.addColorStop(0.5, '#4A5062'); bg.addColorStop(1, '#22252F');
    ctx.fillStyle = bg; rr(ctx, -190, -390, 380, 780, 64); ctx.fill();
    ctx.fillStyle = '#05060A'; rr(ctx, -172, -372, 344, 744, 50); ctx.fill();
    // the screen
    if (on > 0.01) {
      ctx.save(); rr(ctx, -172, -372, 344, 744, 50); ctx.clip(); ctx.globalAlpha = on;
      const sg = ctx.createLinearGradient(0, -372, 0, 372); sg.addColorStop(0, '#2B1E5A'); sg.addColorStop(0.6, '#3B2A7A'); sg.addColorStop(1, '#0E1830'); ctx.fillStyle = sg; ctx.fillRect(-172, -372, 344, 744);
      glow(60, -120, 260, 'rgba(192,139,255,A)', 0.35);
      // the big battery icon and its percent
      const low = pct < 0.15, col = low ? C.bad : C.good;
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; rr(ctx, -110, -40, 200, 110, 22); ctx.stroke(); ctx.fillStyle = '#fff'; rr(ctx, 94, -6, 18, 42, 6); ctx.fill();
      ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 20; if (pct > 0.005) { rr(ctx, -98, -28, Math.max(18, 176 * pct), 86, 14); ctx.fill(); } ctx.shadowBlur = 0;
      if (!o.htmlPct && !o.noText) { ctx.fillStyle = '#fff'; ctx.font = '900 96px Rubik'; ctx.textAlign = 'center'; ctx.fillText(Math.round(pct * 100) + '%', 0, 200); }
      ctx.restore();
    }
    // x-ray: the battery inside, still full of charge
    if (xr > 0.01) {
      ctx.save(); ctx.globalAlpha = xr; rr(ctx, -172, -372, 344, 744, 50); ctx.clip();
      ctx.fillStyle = 'rgba(10,30,60,.92)'; ctx.fillRect(-172, -372, 344, 744);
      ctx.strokeStyle = 'rgba(127,224,255,.5)'; ctx.lineWidth = 3; for (let k = -340; k < 372; k += 40) { ctx.beginPath(); ctx.moveTo(-172, k); ctx.lineTo(172, k); ctx.stroke(); }
      ctx.fillStyle = 'rgba(127,224,255,.25)'; rr(ctx, -130, -300, 120, 90, 14); ctx.fill(); rr(ctx, 20, -300, 110, 50, 10); ctx.fill(); // chips
      ctx.strokeStyle = C.light; ctx.lineWidth = 6; ctx.shadowColor = C.light; ctx.shadowBlur = 24; rr(ctx, -130, -170, 260, 460, 26); ctx.stroke();
      const fq = o.fill === undefined ? 1 : o.fill;
      for (let k = 0; k < 5; k++) { const a = clamp(fq * 5 - k); if (a <= 0) continue; ctx.globalAlpha = xr * a; ctx.fillStyle = C.good; rr(ctx, -108, 210 - k * 86, 216, 66, 12); ctx.fill(); }
      ctx.restore();
    }
    if (frost > 0.01) { // frost creeping in from the edges
      ctx.save(); rr(ctx, -190, -390, 380, 780, 64); ctx.clip(); const r = rng(77);
      for (let i = 0; i < 380; i++) { const ex = r(), side = r(), px = side < 0.5 ? (r() < 0.5 ? -190 + ex * 90 : 190 - ex * 90) : -190 + r() * 380, py = side < 0.5 ? -390 + r() * 780 : (r() < 0.5 ? -390 + ex * 120 : 390 - ex * 120); if (r() > frost * 1.1) continue;
        ctx.fillStyle = `rgba(220,240,255,${0.25 + r() * 0.4})`; ctx.beginPath(); ctx.arc(px, py, 2 + r() * 6, 0, TAU); ctx.fill(); }
      const fg = ctx.createRadialGradient(0, 0, 200, 0, 0, 480); fg.addColorStop(0, 'rgba(200,235,255,0)'); fg.addColorStop(1, `rgba(200,235,255,${0.45 * frost})`); ctx.fillStyle = fg; ctx.fillRect(-190, -390, 380, 780);
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, -186, -386, 60, 772, 40); ctx.fill(); // edge sheen
    ctx.fillStyle = '#05060A'; rr(ctx, -50, -360, 100, 26, 13); ctx.fill(); // the camera notch
    ctx.restore();
  }
  // a gloved hand from the bottom holding the phone (drawn after the phone so the fingers wrap its sides)
  // back: the coat sleeve from the lower right and the gloved palm behind the phone; front: the fingertips and the thumb over its edges
  function handBack(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.save(); ctx.translate(120, 380); ctx.rotate(-0.42); const cg = ctx.createLinearGradient(-200, 0, 200, 0); cg.addColorStop(0, '#1C2436'); cg.addColorStop(0.5, '#34405A'); cg.addColorStop(1, '#151B2A'); ctx.fillStyle = cg; rr(ctx, -170, 0, 340, 1000, 90); ctx.fill();
    ctx.fillStyle = '#4A3A5A'; rr(ctx, -175, -20, 350, 90, 40); ctx.fill(); ctx.restore(); // the knitted cuff
    const gg = ctx.createRadialGradient(0, 200, 40, 0, 200, 300); gg.addColorStop(0, '#6E5A82'); gg.addColorStop(1, '#3E3050'); ctx.fillStyle = gg;
    ctx.beginPath(); ctx.ellipse(10, 230, 240, 230, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function handFront(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const fg = (cx, cy, w, h, a) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); const g = ctx.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, '#4A3A5E'); g.addColorStop(1, '#7A6492'); ctx.fillStyle = g; rr(ctx, -w / 2, -h / 2, w, h, w / 2); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4; for (let k = -h / 2 + 14; k < h / 2; k += 16) { ctx.beginPath(); ctx.moveTo(-w / 2 + 6, k); ctx.lineTo(w / 2 - 6, k); ctx.stroke(); } ctx.restore(); };
    for (let k = 0; k < 4; k++) fg(-196, 40 + k * 78, 66, 104, 0.25); // four fingertips curl over the left edge
    fg(196, 200, 74, 200, -0.35); // the thumb on the right edge
    ctx.restore();
  }
  function breath(x, y, lt, a = 1) { ctx.save(); ctx.filter = 'blur(26px)'; for (let i = 0; i < 4; i++) { const u = (lt * 0.4 + i / 4) % 1; ctx.fillStyle = `rgba(230,240,255,${0.22 * a * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.ellipse(x + u * 260, y - u * 90, 80 + u * 140, 50 + u * 60, 0, 0, TAU); ctx.fill(); } ctx.restore(); }
  function thermometer(x, y, s, level, col) { // level 0..1 (0 = far below zero)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(240,245,255,.9)'; rr(ctx, -26, -300, 52, 330, 26); ctx.fill(); ctx.beginPath(); ctx.arc(0, 40, 50, 0, TAU); ctx.fill();
    ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(0, 40, 36, 0, TAU); ctx.fill(); rr(ctx, -12, lerp(20, -280, level), 24, lerp(20, -280, level) * -1 + 40, 12); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#5A6478'; ctx.lineWidth = 5; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(26, -260 + k * 40); ctx.lineTo(k === 3 ? 56 : 44, -260 + k * 40); ctx.stroke(); }
    ctx.restore();
  }
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  // the screen dies on time td: two or three flickers in the last 0.3 s, then dark (the charge stays at 30%)
  const screenOn = (t, td) => { if (t < td - 0.3) return 1; if (t >= td) return 0; const u = (t - (td - 0.3)) / 0.3; return Math.sin(u * 26) > 0 ? 1 - 0.3 * u : 0.12; };
  // a dashed leader line in screen space from a label to a point
  function leader(x1, y1, x2, y2, col, q) { q = E.out(clamp(q)); if (q <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 0.85; ctx.lineWidth = 4; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, q), lerp(y1, y2, q)); ctx.stroke(); ctx.setLineDash([]); if (q > 0.95) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x2, y2, 9, 0, TAU); ctx.fill(); } ctx.restore(); }

  // ---------------------------------------------------------------- 1. hook: a cold Baghdad street at dawn, a street lamp, the phone dies at 30%
  const STREET = layer(1600, 1300, g => {
    const r = rng(3); let x = -10;
    while (x < 1600) { const w = 170 + r() * 220, h = 300 + r() * 420; g.fillStyle = r() < 0.5 ? '#1E2236' : '#262A40'; g.fillRect(x, 1300 - h, w, h);
      g.fillStyle = '#2E3248'; g.fillRect(x - 6, 1300 - h - 18, w + 12, 18); // flat roof parapet
      if (r() < 0.6) { g.fillStyle = '#3A3E54'; rr(g, x + w * 0.6, 1300 - h - 80, 60, 62, 8); g.fill(); g.fillRect(x + w * 0.6 + 26, 1300 - h - 18, 8, 18); } // the water tank on the roof
      for (let wy = 1300 - h + 50; wy < 1240; wy += 80) for (let wx = x + 30; wx < x + w - 40; wx += 64) if (r() < 0.28) { g.fillStyle = 'rgba(255,196,120,.75)'; g.fillRect(wx, wy, 26, 38); }
      x += w + 18; }
    for (const [px, ph] of [[260, 760], [1180, 820]]) { g.strokeStyle = '#12141F'; g.lineWidth = 22; g.beginPath(); g.moveTo(px, 1300); g.quadraticCurveTo(px + 30, 1300 - ph / 2, px + 10, 1300 - ph); g.stroke();
      g.fillStyle = '#12141F'; for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.42; g.beginPath(); g.ellipse(px + 10 + Math.cos(a) * 110, 1300 - ph + Math.sin(a) * 60 + 30, 130, 22, a, 0, TAU); g.fill(); } }
    g.strokeStyle = 'rgba(10,10,16,.8)'; g.lineWidth = 4; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, 520 + k * 46); g.quadraticCurveTo(800, 640 + k * 50, 1600, 500 + k * 40); g.stroke(); } // generator wires
  });
  function streetBg(lt, c, k0, warm = 1) {
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0C1430'); sky.addColorStop(0.55, '#3A4A7A'); sky.addColorStop(0.8, `rgba(${Math.round(lerp(150, 230, warm))},140,120,1)`); sky.addColorStop(1, '#1A1A28'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.35), () => {
      glow(760, 1180, 520, 'rgba(255,190,140,A)', 0.35 * warm); ctx.drawImage(STREET, -260, 200);
      // the Kreti shop sign on a wall bracket
      ctx.fillStyle = '#1A1C28'; ctx.fillRect(640, 1060, 70, 12); ctx.fillRect(640, 1040, 12, 50);
      ctx.fillStyle = '#1C2030'; ctx.fillRect(690, 1072, 4, 22); ctx.fillRect(850, 1072, 4, 22);
      glow(772, 1150, 150, 'rgba(192,139,255,A)', 0.45); ctx.fillStyle = '#2E2448'; rr(ctx, 682, 1094, 180, 110, 14); ctx.fill(); ctx.strokeStyle = '#C08BFF'; ctx.lineWidth = 4; rr(ctx, 682, 1094, 180, 110, 14); ctx.stroke(); kreti(772, 1149, 80, 1);
      // the wet street with reflections
      const sg = ctx.createLinearGradient(0, 1500, 0, 2000); sg.addColorStop(0, '#1A1C2A'); sg.addColorStop(1, '#0A0B12'); ctx.fillStyle = sg; ctx.fillRect(-300, 1500, 1800, 900);
      ctx.save(); ctx.filter = 'blur(14px)'; ctx.globalCompositeOperation = 'screen';
      for (const [rx, col, w] of [[110, 'rgba(255,200,130,.35)', 70], [772, 'rgba(192,139,255,.3)', 90], [420, 'rgba(255,196,120,.15)', 30], [1000, 'rgba(255,196,120,.15)', 30]]) { ctx.fillStyle = col; ctx.fillRect(rx - w / 2, 1510, w, 340); }
      ctx.restore();
      // the street lamp, the light source
      ctx.fillStyle = '#14161F'; ctx.fillRect(100, 640, 18, 870); ctx.fillRect(100, 640, 90, 12); ctx.fillStyle = '#FFE6B0'; ctx.beginPath(); ctx.ellipse(186, 664, 30, 14, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(186, 680, 300, 'rgba(255,200,130,A)', 0.55); const cone = ctx.createLinearGradient(0, 680, 0, 1500); cone.addColorStop(0, 'rgba(255,210,150,.22)'); cone.addColorStop(1, 'rgba(255,210,150,0)'); ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(160, 680); ctx.lineTo(212, 680); ctx.lineTo(420, 1500); ctx.lineTo(-40, 1500); ctx.fill(); ctx.restore();
    });
    ctx.save(); ctx.filter = 'blur(40px)'; const r = rng(9); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(200,215,240,.12)'; ctx.beginPath(); ctx.ellipse(((r() * 1600 + lt * 30) % 1600) - 200, 1250 + r() * 400, 420, 70, 0, 0, TAU); ctx.fill(); } ctx.restore();
  }
  function kerb() { ctx.save(); ctx.filter = 'blur(6px)'; ctx.fillStyle = '#2A2C36'; ctx.fillRect(-300, 1760, 1800, 60); ctx.fillStyle = '#16171E'; ctx.fillRect(-300, 1820, 1800, 400); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-300, 1760, 1800, 6); ctx.restore(); }
  const HOOK_END = { x: 540, y: 1020, z: 1.22 };
  function hook(lt, t) {
    const k0 = { x: 540, y: 1100, z: 1.0 }, tDie = at('L0:ينطفي');
    const c = camera([k0, { t: Math.max(0.5, tDie - 0.3), x: 540, y: 1040, z: 1.12 }, Object.assign({ t: tDie + 0.3, ease: E.out }, HOOK_END)], lt);
    streetBg(lt, c, k0);
    const on = screenOn(t, tDie);
    withCam(c, () => { kerb(); breath(260, 900, lt, 0.8); handBack(540, 1080, 0.86); phone(540, 1080, 0.86, { pct: 0.3, on, frost: 0.35, rot: -0.05, htmlPct: true }); handFront(540, 1080, 0.86); });
    film(lt, false); scrim(0.7);
    const a = -0.05, lx = -Math.sin(a) * 166 * 0.86, ly = Math.cos(a) * 166 * 0.86, [sx, sy] = proj(c, 540 + lx, 1080 + ly);
    return on <= 0.2 ? '' : `<div style="position:absolute;left:${sx}px;top:${sy}px;transform:translate(-50%,-50%) rotate(${a}rad);opacity:${on};font-weight:900;font-size:${(96 * 0.86 * c.z).toFixed(1)}px;line-height:1;color:#fff">${num('30%')}</div>`;
  }

  // ---------------------------------------------------------------- 2. x-ray of the same phone: the battery is still full
  function xray(lt, t) {
    const k0 = HOOK_END, c = camera([k0, { t: 4, x: 540, y: 1060, z: 1.3 }], lt);
    streetBg(lt, c, k0, 0.8); dim(0.55);
    const q = E.out(clamp((t - at('L1:البرد') + 0.3) / 0.7));
    withCam(c, () => { kerb(); handBack(540, 1080, 0.86); phone(540, 1080, 0.86, { pct: 0, on: 0, frost: 0.35, rot: -0.05, xray: clamp(lt / 0.5), fill: q }); handFront(540, 1080, 0.86); });
    film(lt, false); scrim(0.75);
    return label(540, 1490, 'الشحن موجود', C.good, (t - at('L1:البرد') - 0.2) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 3-5. the phone cut open: the cell, two electrodes, the liquid, lithium ions
  const N_ION = 24;
  const ionR = rng(41), IONS = Array.from({ length: N_ION }, () => ({ y: 790 + ionR() * 780, ph: ionR(), w: 0.7 + ionR() * 0.6, j: ionR() * TAU }));
  function travel(lt, t0, t1, slow) { let d = 0; const n = 80, dt = lt / n; for (let i = 0; i < n; i++) { const tt = (i + 0.5) * dt, u = clamp((tt - t0) / Math.max(0.01, t1 - t0)); d += lerp(1, slow, E.out(u)) * dt; } return d; }
  const BOKEH = layer(1080, 1920, g => { g.fillStyle = '#070912'; g.fillRect(0, 0, 1080, 1920); const r = rng(17); g.filter = 'blur(18px)'; for (let i = 0; i < 40; i++) { g.fillStyle = r() < 0.6 ? `rgba(255,190,120,${0.15 + r() * 0.2})` : `rgba(192,139,255,${0.12 + r() * 0.15})`; g.beginPath(); g.arc(r() * 1080, r() * 1920, 20 + r() * 50, 0, TAU); g.fill(); } });
  function cell(tt, opt) { // world: the phone frame 20..1060 x 590..1770, the cell 60..1020 x 720..1640, the board at the bottom
    const cold = opt.cold || 0, sp = opt.speed === undefined ? 1 : opt.speed;
    // the open phone frame (metal) and its dark inside
    const fg = ctx.createLinearGradient(20, 0, 1060, 0); fg.addColorStop(0, '#3A3E4A'); fg.addColorStop(0.5, '#8A90A0'); fg.addColorStop(1, '#2E323C'); ctx.fillStyle = fg; rr(ctx, 20, 590, 1040, 1180, 80); ctx.fill();
    ctx.fillStyle = '#0C0E14'; rr(ctx, 46, 616, 988, 1128, 60); ctx.fill();
    // the board at the bottom with its chip
    ctx.fillStyle = '#0E2A20'; rr(ctx, 70, 1662, 940, 80, 16); ctx.fill(); ctx.fillStyle = '#1A3A2C'; for (let x = 100; x < 1000; x += 70) { ctx.fillRect(x, 1676, 34, 18); } ctx.fillStyle = '#2A2E38'; rr(ctx, 490, 1672, 100, 60, 8); ctx.fill();
    // the cell casing (a pouch), its cut edge glowing
    ctx.fillStyle = '#222838'; rr(ctx, 60, 712, 960, 936, 30); ctx.fill();
    const lg = ctx.createLinearGradient(0, 740, 0, 1620); lg.addColorStop(0, `rgba(${lerp(40, 150, cold)},${lerp(110, 190, cold)},${lerp(200, 230, cold)},.6)`); lg.addColorStop(1, `rgba(${lerp(20, 120, cold)},${lerp(60, 160, cold)},${lerp(140, 210, cold)},.75)`); ctx.fillStyle = lg; ctx.fillRect(270, 740, 540, 880);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const r = rng(5);
    for (let i = 0; i < 14; i++) { const x = 300 + r() * 480, y = 760 + ((r() * 860 + tt * 40 * lerp(1, 0.15, cold)) % 840); ctx.fillStyle = `rgba(160,210,255,${0.06 + 0.1 * cold})`; ctx.beginPath(); ctx.ellipse(x, y, 40 + 50 * cold, 18 + 34 * cold, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
    // snowflakes inside the liquid: behind the ions, soft
    if (cold > 0.01) { ctx.save(); ctx.filter = 'blur(3px)'; ctx.strokeStyle = `rgba(220,245,255,${0.55 * cold})`; ctx.lineWidth = 5; for (const [fx, fy, fs] of [[360, 860, 40], [690, 1010, 50], [430, 1300, 34], [640, 1480, 44], [330, 1560, 28]]) { const s = fs * E.out(cold); for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(fx - Math.cos(a) * s, fy - Math.sin(a) * s); ctx.lineTo(fx + Math.cos(a) * s, fy + Math.sin(a) * s); ctx.stroke(); } } ctx.restore(); }
    // left electrode (metal oxide on aluminium foil), right electrode (graphite layers on copper foil), as stacked foils
    ctx.fillStyle = '#C8CCD4'; ctx.fillRect(74, 740, 14, 880); ctx.fillStyle = '#3A2A50'; ctx.fillRect(88, 740, 182, 880);
    for (let yy = 764; yy < 1610; yy += 50) for (let xx = 110; xx < 260; xx += 50) { const g = ctx.createRadialGradient(xx - 6, yy - 6, 2, xx, yy, 20); g.addColorStop(0, '#B08AE0'); g.addColorStop(1, '#4A2E6A'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(xx + ((yy / 50) % 2) * 18, yy, 18, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#20242E'; ctx.fillRect(810, 740, 182, 880); for (let yy = 748; yy < 1612; yy += 30) { ctx.fillStyle = (yy / 30) % 2 < 1 ? '#4A5060' : '#363A46'; ctx.fillRect(814, yy, 174, 18); }
    ctx.fillStyle = '#C8784A'; ctx.fillRect(992, 740, 14, 880);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 5; ctx.setLineDash([18, 16]); ctx.beginPath(); ctx.moveTo(540, 740); ctx.lineTo(540, 1620); ctx.stroke(); ctx.setLineDash([]); // separator
    // the glowing cut edge of the cell
    ctx.save(); ctx.strokeStyle = cold > 0.5 ? C.cool : C.light; ctx.lineWidth = 6; ctx.shadowColor = C.light; ctx.shadowBlur = 26; rr(ctx, 60, 712, 960, 936, 30); ctx.stroke(); ctx.restore();
    if (cold > 0.01) { const fr = rng(12); for (let i = 0; i < 420; i++) { const a = fr(), px = 60 + fr() * 960, e = fr(), py = fr() < 0.5 ? 712 + e * 40 : 1608 + e * 40; if (a > cold) continue; ctx.fillStyle = `rgba(225,245,255,${0.3 + fr() * 0.5})`; ctx.beginPath(); ctx.arc(px, py, 2 + fr() * 5, 0, TAU); ctx.fill(); } }
    // the ions
    for (const ion of IONS) {
      const u = ((ion.ph + opt.dist * 0.22 * ion.w) % 1), x = lerp(800, 280, u), y = ion.y + Math.sin(tt * 2 + ion.j) * 16 * lerp(1, 0.3, cold);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const tr = ctx.createLinearGradient(x, y, x + 90 * sp, y); tr.addColorStop(0, 'rgba(189,239,255,.5)'); tr.addColorStop(1, 'rgba(189,239,255,0)'); ctx.fillStyle = tr; ctx.fillRect(x, y - 8, 90 * sp, 16);
      glow(x, y, 46, 'rgba(189,239,255,A)', 0.55); ctx.restore();
      ctx.fillStyle = '#E8FBFF'; ctx.beginPath(); ctx.arc(x, y, 17, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#1A5A7A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x + 8, y); ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(10,12,18,.85)'; rr(ctx, 480, 1596, 120, 36, 12); ctx.fill(); kreti(540, 1614, 30, 0.95); // the Kreti label on the cell
    // the gloved fingertips holding the open phone (foreground, soft)
    ctx.save(); ctx.filter = 'blur(5px)'; ctx.fillStyle = '#5A4870'; for (const [hx, hy] of [[10, 1500], [10, 1600], [1070, 1520], [1070, 1620]]) { rr(ctx, hx - 50, hy - 40, 100, 80, 40); ctx.fill(); } ctx.restore();
  }
  const absT = t => t - at('L2');
  const INSIDE_END = { x: 540, y: 900, z: 1.02 }, CIRCUIT_END = { x: 540, y: 960, z: 0.84 };
  function inside(lt, t) {
    const k0 = { x: 540, y: 980, z: 1.3 }, c = camera([k0, Object.assign({ t: 4.2 }, INSIDE_END)], lt);
    ctx.drawImage(BOKEH, 0, 0);
    withCam(c, () => cell(absT(t), { dist: absT(t) }));
    film(lt, false); scrim(0.8);
    const qa = (t - at('L2:أيونات')) / 0.4, qs = (t - at('L2:بسائل')) / 0.4;
    const [ax, ay] = proj(c, 620, 900), [bx, by] = proj(c, 420, 1150);
    leader(770, 625, ax, ay, C.light, qa * 1.2 - 0.3); leader(300, 625, bx, by, C.water, qs * 1.2 - 0.3);
    return label(770, 595, 'أيونات ليثيوم', C.light, qa, 'c') + label(300, 595, 'سائل', C.water, qs, 'c');
  }
  function circuit(lt, t) {
    const c = camera([INSIDE_END, Object.assign({ t: 4 }, CIRCUIT_END)], lt);
    ctx.drawImage(BOKEH, 0, 0);
    const qw = E.out(clamp((t - at('L3:الكهرباء') + 0.6) / 0.6));
    withCam(c, () => {
      cell(absT(t), { dist: absT(t) });
      // the trace on the board from both electrodes to the chip, electrons running
      ctx.save(); ctx.strokeStyle = '#C8A060'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(180, 1640); ctx.lineTo(180, 1700); ctx.lineTo(490, 1700); ctx.moveTo(590, 1700); ctx.lineTo(900, 1700); ctx.lineTo(900, 1640); ctx.stroke(); ctx.restore();
      for (let i = 0; i < 14; i++) { const u = (lt * 0.4 + i / 14) % 1; let px, py; if (u < 0.5) { const v = u / 0.5; px = 900 - v * 310; py = 1700; } else { const v = (u - 0.5) / 0.5; px = 490 - v * 310; py = 1700; }
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(px, py, 26, 'rgba(255,209,102,A)', 0.8 * qw); ctx.restore(); ctx.globalAlpha = qw; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(px, py, 8, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
      if (qw > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 1702, 160, 'rgba(255,209,102,A)', 0.6 * qw); ctx.restore(); ctx.fillStyle = `rgba(255,230,150,${qw})`; rr(ctx, 500, 1680, 80, 44, 8); ctx.fill(); }
    });
    film(lt, false); scrim(0.75);
    const q1 = (t - at('L3:طرف')) / 0.4, q2 = (t - at('L3:لطرف')) / 0.4, q3 = (t - at('L3:الكهرباء')) / 0.4;
    const [l1x, l1y] = proj(c, 900, 760), [l2x, l2y] = proj(c, 180, 760), [cx3, cy3] = proj(c, 540, 1724);
    leader(840, 625, l1x, l1y, '#fff', q1 * 1.2 - 0.3); leader(240, 625, l2x, l2y, '#fff', q2 * 1.2 - 0.3); leader(540, 1640, cx3, cy3 + 4, C.gold, q3 * 1.2 - 0.3);
    return label(840, 595, 'طرف', '#fff', q1, 'c') + label(240, 595, 'طرف', '#fff', q2, 'c') + label(540, 1672, 'كهرباء', C.gold, q3, 'c');
  }
  function cold(lt, t) {
    const c = camera([CIRCUIT_END, { t: 4, x: 640, y: 1060, z: 1.1 }], lt);
    ctx.drawImage(BOKEH, 0, 0);
    const tc = at('L4:يثخن') - at('L4'), d0 = at('L4') - at('L2');
    const qc = E.out(clamp((lt + 0.2) / (tc + 0.6)));
    withCam(c, () => cell(d0 + lt, { dist: d0 + travel(lt, 0, tc + 0.8, 0.12), speed: lerp(1, 0.12, qc), cold: qc }));
    film(lt, false); scrim(0.92);
    return '';
  }

  // ---------------------------------------------------------------- 6. a frosty balcony ledge at night: an ammeter needle falls, the phone dies at 30%
  const NIGHT = layer(1400, 900, g => { const r = rng(23); g.filter = 'blur(10px)'; for (let i = 0; i < 50; i++) { g.fillStyle = `rgba(255,${180 + r() * 40},120,${0.2 + r() * 0.3})`; g.beginPath(); g.arc(r() * 1400, 300 + r() * 560, 6 + r() * 18, 0, TAU); g.fill(); } });
  function nightBalcony(lt, c, k0, ledgeY) {
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#04060E'); sky.addColorStop(1, '#122038'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => ctx.drawImage(NIGHT, -160, 500));
    const r = rng(8); ctx.fillStyle = 'rgba(235,245,255,.55)'; for (let i = 0; i < 50; i++) { const y = (r() * H + lt * (70 + r() * 50)) % H; ctx.beginPath(); ctx.arc(r() * W, y, 2 + r() * 3, 0, TAU); ctx.fill(); }
    withCam(c, () => {
      ctx.strokeStyle = '#1E2638'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-200, ledgeY - 330); ctx.lineTo(1300, ledgeY - 330); ctx.stroke(); for (let x = -160; x < 1300; x += 110) { ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, ledgeY - 330); ctx.lineTo(x, ledgeY); ctx.stroke(); }
      ctx.fillStyle = '#5A6274'; ctx.fillRect(-200, ledgeY, 1500, 40); ctx.fillStyle = '#2A303E'; ctx.fillRect(-200, ledgeY + 40, 1500, 900);
      const fr = rng(31); for (let i = 0; i < 260; i++) { ctx.fillStyle = `rgba(230,245,255,${0.3 + fr() * 0.5})`; ctx.beginPath(); ctx.arc(-200 + fr() * 1500, ledgeY + fr() * (fr() < 0.6 ? 40 : 400), 2 + fr() * 4, 0, TAU); ctx.fill(); }
    });
  }
  function meter(lt, t) {
    const k0 = { x: 540, y: 1100, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, at('L5:يضعف') - at('L5') + 0.4), x: 610, y: 1180, z: 1.15 }], lt);
    nightBalcony(lt, c, k0, 1400);
    const qn = E.out(clamp((t - at('L5:يضعف') + 0.5) / 0.9)), ang = Math.PI + lerp(0.78, 0.12, qn) * Math.PI;
    withCam(c, () => {
      // the phone leaning on the railing, frosty
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(310, 1402, 150, 14, 0, 0, TAU); ctx.fill();
      phone(300, 1160, 0.62, { pct: 0.3, on: screenOn(t, at('L5:ينطفي')), frost: 0.6, rot: 0.06 });
      // the ammeter: a bakelite box with a glass face
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(760, 1402, 220, 16, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#1A1A20'; rr(ctx, 560, 1040, 400, 360, 40); ctx.fill(); ctx.fillStyle = '#2E2E36'; rr(ctx, 560, 1040, 400, 30, 15); ctx.fill();
      ctx.fillStyle = '#EDE6D6'; rr(ctx, 590, 1080, 340, 290, 24); ctx.fill();
      const gx = 760, gy = 1320; ctx.lineCap = 'butt'; ctx.lineWidth = 22;
      ctx.strokeStyle = C.bad; ctx.beginPath(); ctx.arc(gx, gy, 180, Math.PI * 1.12, Math.PI * 1.38); ctx.stroke();
      ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.arc(gx, gy, 180, Math.PI * 1.40, Math.PI * 1.60); ctx.stroke();
      ctx.strokeStyle = C.good; ctx.beginPath(); ctx.arc(gx, gy, 180, Math.PI * 1.62, Math.PI * 1.88); ctx.stroke();
      ctx.strokeStyle = '#2A2A30'; ctx.lineWidth = 4; for (let k = 0; k <= 10; k++) { const a = Math.PI * (1.12 + 0.076 * k); ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * 150, gy + Math.sin(a) * 150); ctx.lineTo(gx + Math.cos(a) * 166, gy + Math.sin(a) * 166); ctx.stroke(); }
      ctx.strokeStyle = '#1A1A20'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(ang) * 170, gy + Math.sin(ang) * 170); ctx.stroke(); ctx.fillStyle = '#1A1A20'; ctx.beginPath(); ctx.arc(gx, gy, 18, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.ellipse(700, 1130, 120, 30, -0.3, 0, TAU); ctx.fill(); // glass glint
      const fr = rng(4); for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(230,245,255,${0.4 + fr() * 0.4})`; ctx.beginPath(); ctx.arc(560 + fr() * 400, 1040 + (fr() < 0.5 ? fr() * 26 : 330 + fr() * 30), 2 + fr() * 3, 0, TAU); ctx.fill(); }
    });
    film(lt, false); scrim(0.8);
    const [lx, ly] = proj(c, 760, 990);
    return label(lx, ly, 'التيار', '#fff', (t - at('L5:التيار')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 7. split: a warm room (left) vs a frosty balcony (right); the warm phone wakes
  function split(lt, t) {
    const qw = E.out(clamp((t - at('L6:يدفى') + 0.3) / 1.4)), push = 1 + 0.1 * E.out(clamp((t - at('L6:يدفى')) / 2.5));
    for (const side of [0, 1]) { // side 0 = right (cold), 1 = left (warm)
      ctx.save(); ctx.beginPath(); ctx.rect(side ? 0 : 540, 0, 540, H); ctx.clip(); const cx = side ? 270 : 810;
      if (side) { ctx.translate(270, 1260); ctx.scale(push, push); ctx.translate(-270, -1260); }
      const g = ctx.createLinearGradient(0, 0, 0, H);
      if (side) { g.addColorStop(0, '#2A160C'); g.addColorStop(1, '#4A2A16'); } else { g.addColorStop(0, '#06101E'); g.addColorStop(1, '#0E1C30'); }
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      if (side) { // the warm room: heater glow from the left, a small table, a carpet edge
        glow(-40, 1400, 640, 'rgba(255,140,60,A)', 0.5 + 0.1 * Math.sin(lt * 6)); glow(270, 1150, 420, 'rgba(255,170,90,A)', 0.2 + 0.25 * qw);
        ctx.fillStyle = '#2A1A10'; ctx.fillRect(0, 1640, 540, 400); ctx.fillStyle = '#6A2E24'; ctx.fillRect(0, 1660, 540, 40);
        ctx.fillStyle = '#6A4428'; ctx.fillRect(60, 1480, 440, 26); ctx.fillStyle = '#4A2E1A'; ctx.fillRect(90, 1506, 22, 140); ctx.fillRect(448, 1506, 22, 140);
      } else { // the frosty balcony: the rail and the ledge, snow
        ctx.strokeStyle = '#22304A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(540, 1180); ctx.lineTo(1080, 1180); ctx.stroke(); for (let x = 580; x < 1080; x += 100) { ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, 1180); ctx.lineTo(x, 1480); ctx.stroke(); }
        ctx.fillStyle = '#5A6274'; ctx.fillRect(540, 1480, 540, 30); ctx.fillStyle = '#1E2432'; ctx.fillRect(540, 1510, 540, 500);
        const r = rng(8); for (let i = 0; i < 60; i++) { const y = (r() * H + lt * (90 + r() * 60)) % H; ctx.fillStyle = 'rgba(235,245,255,.6)'; ctx.beginPath(); ctx.arc(560 + r() * 520, y, 2 + r() * 4, 0, TAU); ctx.fill(); }
      }
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(cx, 1482, 150, 14, 0, 0, TAU); ctx.fill();
      phone(cx, 1268, 0.55, { pct: 0.3, on: side ? clamp((qw - 0.3) * 3) : 0, frost: side ? 0.7 * (1 - qw) : 0.8, rot: side ? -0.05 : 0.04 });
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(538, 600, 4, 900);
    film(lt, false); scrim(0.75);
    return label(810, 640, 'بارد', C.cool, lt / 0.4, 'c') + label(270, 640, 'دافي', C.heat, (t - at('L6:يدفى')) / 0.4, 'c')
      + rise((t - at('L6:مؤقت')) / 0.45, card(C.good, ICON.clock, 'مؤقت'), 'position:absolute;left:540px;top:1550px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 8. a frozen balcony at night: no charging below zero
  function balcony(lt, t) {
    const k0 = { x: 560, y: 1120, z: 1.18 }, c = camera([k0, { t: 4, x: 520, y: 1080, z: 1.02 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#04060E'); sky.addColorStop(1, '#101A30'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { ctx.save(); ctx.filter = 'blur(6px)'; ctx.drawImage(STREET, -300, 250); ctx.restore(); dim(0.35); });
    const qp = E.out(clamp((t - at('L7:تشحنه') + 0.5) / 0.6)), qx = clamp((t - at('L7:تشحنه') + 0.05) / 0.3);
    const qt = E.out(clamp((t - at('L7:الصفر') + 0.3) / 0.8));
    withCam(c, () => {
      const wg = ctx.createLinearGradient(0, 740, 0, 1700); wg.addColorStop(0, '#2A3448'); wg.addColorStop(1, '#1A2234'); ctx.fillStyle = wg; ctx.fillRect(560, 740, 800, 980);
      ctx.fillStyle = '#141A28'; ctx.fillRect(-200, 1560, 1600, 500); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-200, 1560, 1600, 5);
      ctx.strokeStyle = '#3A4458'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-200, 1240); ctx.lineTo(560, 1240); ctx.stroke(); for (let x = -160; x < 560; x += 80) { ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, 1240); ctx.lineTo(x, 1560); ctx.stroke(); }
      const r = rng(21); for (let i = 0; i < 240; i++) { ctx.fillStyle = `rgba(220,240,255,${0.2 + r() * 0.4})`; ctx.beginPath(); ctx.arc(560 + r() * 800, r() < 0.5 ? 740 + r() * 80 : 740 + r() * 980, 1.5 + r() * 3, 0, TAU); ctx.fill(); }
      ctx.fillStyle = '#E4E8F0'; rr(ctx, 760, 1080, 150, 150, 20); ctx.fill(); ctx.fillStyle = '#2A2E38'; for (const sx of [810, 860]) { rr(ctx, sx - 8, 1130, 16, 44, 6); ctx.fill(); }
      thermometer(880, 1000, 0.62, lerp(0.5, 0.12, qt), C.cool);
      // the table, the phone standing on it, the charger: from the socket down to the floor, up the table, the plug on the table
      ctx.fillStyle = '#3A3226'; ctx.fillRect(140, 1420, 400, 26); ctx.fillRect(170, 1446, 20, 114); ctx.fillRect(490, 1446, 20, 114);
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(300, 1420, 70, 8, 0, 0, TAU); ctx.fill();
      phone(300, 1311, 0.28, { pct: 0.3, on: 0.9, frost: 0.8 });
      const px = lerp(470, 370, qp * (1 - 0.45 * qx));
      ctx.strokeStyle = '#E8ECF4'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(835, 1150); ctx.bezierCurveTo(835, 1500, 650, 1580, 560, 1556); ctx.bezierCurveTo(530, 1500, 545, 1420, 540, 1416); ctx.lineTo(px + 44, 1410); ctx.stroke();
      ctx.fillStyle = '#E8ECF4'; rr(ctx, px - 4, 1392, 50, 28, 8); ctx.fill(); ctx.fillStyle = '#9AA0AA'; ctx.fillRect(px - 20, 1400, 18, 10);
      breath(150, 1000, lt, 0.5);
    });
    film(lt, false); scrim(0.75);
    const [tx, ty] = proj(c, 690, 920);
    return label(tx, ty, 'تحت الصفر', C.cool, (t - at('L7:الصفر')) / 0.4, 'c')
      + rise((t - at('L7:تشحنه')) / 0.35, badge(C.bad, X, 140), 'position:absolute;left:300px;top:860px')
      + rise((t - at('L7:تشحنه') - 0.4) / 0.45, card(C.bad, ICON.warn, 'يضر البطارية'), 'position:absolute;left:540px;top:600px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 9. a room with a kerosene heater: never put the phone on it
  function heater(lt, t) {
    const k0 = { x: 540, y: 1180, z: 1.05 }, c = camera([k0, { t: Math.max(0.6, at('L8:الصوبة') - at('L8') + 0.2), x: 540, y: 1060, z: 1.18 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#24170F'); wg.addColorStop(1, '#3E2818'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    const qn = E.out(clamp((t - at('L8:الصوبة') + 0.7) / 0.6)), qb = E.out(clamp((t - at('L8:الصوبة') + 0.05) / 0.5));
    withCam(c, () => {
      // back wall with a night window, the floor line, a sofa edge, a rug
      ctx.fillStyle = '#5A3A24'; rr(ctx, 720, 640, 300, 360, 10); ctx.fill(); const ng = ctx.createLinearGradient(0, 660, 0, 980); ng.addColorStop(0, '#0A1430'); ng.addColorStop(1, '#1A2A50'); ctx.fillStyle = ng; ctx.fillRect(738, 658, 264, 324); ctx.fillStyle = '#5A3A24'; ctx.fillRect(866, 658, 8, 324);
      ctx.fillStyle = '#20140C'; ctx.fillRect(-300, 1640, 1700, 600); ctx.fillStyle = 'rgba(255,200,140,.1)'; ctx.fillRect(-300, 1640, 1700, 5);
      ctx.fillStyle = '#5A1E1C'; rr(ctx, -260, 1260, 420, 420, 80); ctx.fill(); ctx.fillStyle = '#6E2622'; rr(ctx, -260, 1220, 380, 140, 60); ctx.fill(); // the sofa arm
      ctx.fillStyle = '#5A2A22'; rr(ctx, 160, 1660, 760, 110, 30); ctx.fill(); ctx.strokeStyle = 'rgba(255,210,150,.25)'; ctx.lineWidth = 6; rr(ctx, 180, 1672, 720, 86, 24); ctx.stroke();
      glow(540, 1300, 560, 'rgba(255,130,50,A)', 0.45 + 0.05 * Math.sin(lt * 7));
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(540, 1660, 230, 26, 0, 0, TAU); ctx.fill();
      const bg = ctx.createLinearGradient(330, 0, 750, 0); bg.addColorStop(0, '#3A4050'); bg.addColorStop(0.5, '#7A8296'); bg.addColorStop(1, '#2E333F'); ctx.fillStyle = bg;
      rr(ctx, 360, 1250, 360, 410, 40); ctx.fill(); ctx.fillStyle = '#1A1C22'; rr(ctx, 340, 1220, 400, 50, 20); ctx.fill();
      ctx.fillStyle = '#140C08'; rr(ctx, 410, 1330, 260, 200, 20); ctx.fill();
      for (let i = 0; i < 5; i++) { const fl = 1 + 0.15 * Math.sin(lt * 12 + i * 2); const fg = ctx.createLinearGradient(0, 1520, 0, 1350); fg.addColorStop(0, '#3A6AFF'); fg.addColorStop(0.4, '#FF6A1A'); fg.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(440 + i * 50, 1490 - 30 * fl, 18, 70 * fl, 0, 0, TAU); ctx.fill(); }
      ctx.strokeStyle = '#2A2E38'; ctx.lineWidth = 6; for (let x = 350; x < 740; x += 30) { ctx.beginPath(); ctx.moveTo(x, 1224); ctx.lineTo(x, 1266); ctx.stroke(); }
      ctx.save(); ctx.strokeStyle = C.heat; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const u = (lt * 0.7 + i / 4) % 1; ctx.globalAlpha = 0.6 * Math.sin(u * Math.PI); ctx.beginPath(); for (let k = 0; k < 6; k++) ctx.lineTo(420 + i * 80 + Math.sin(k * 0.9 + lt * 5) * 12, 1200 - u * 100 - k * 12); ctx.stroke(); } ctx.restore();
      // the phone comes down over the heater, then is pulled back up on the X; its shadow on the heater top
      const py = lerp(900, 1090, qn) - 160 * E.out(qb);
      ctx.fillStyle = `rgba(0,0,0,${0.5 * clamp((py - 880) / 210)})`; ctx.beginPath(); ctx.ellipse(540, 1222, 150, 14, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(540, py); ctx.rotate(Math.PI / 2); phone(0, 0, 0.34, { pct: 0.3, on: 0.9, noText: true }); ctx.restore();
      ctx.fillStyle = '#34405A'; rr(ctx, 760, py - 70, 500, 140, 60); ctx.fill(); ctx.fillStyle = '#C08A68'; ctx.beginPath(); ctx.ellipse(712, py + 10, 70, 60, 0, 0, TAU); ctx.fill(); for (let k = 0; k < 4; k++) { rr(ctx, 618 + k * 8, py - 70 + k * 30, 70, 30, 15); ctx.fill(); } rr(ctx, 650, py - 96, 80, 34, 17); ctx.fill();
    });
    film(lt, true); scrim(0.75);
    return rise((t - at('L8:الصوبة')) / 0.35, badge(C.bad, X, 140), 'position:absolute;left:180px;top:760px')
      + rise((t - at('L8:تخرب')) / 0.45, card(C.bad, ICON.warn, 'ضرر دائم'), 'position:absolute;left:540px;top:590px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 10. a person in an open winter coat: a gloved hand slips the phone into the inner pocket
  function jacket(lt, t) {
    const k0 = { x: 540, y: 1120, z: 1.0 }, c = camera([k0, { t: 4, x: 520, y: 1160, z: 1.08 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2A2420'); wg.addColorStop(1, '#3A3028'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    const qd = E.out(clamp((t - at('L9:الداخلي') + 0.7) / 0.8)), qh = E.out(clamp((t - at('L9:جسمك') + 0.2) / 0.8));
    withCam(camD(c, k0, 0.5), () => { ctx.fillStyle = '#4A3A2C'; ctx.fillRect(880, 640, 30, 1400); ctx.fillStyle = '#1E1812'; ctx.fillRect(910, 640, 300, 1400); glow(150, 800, 400, 'rgba(255,200,140,A)', 0.25); }); // a door frame, a warm lamp glow
    withCam(c, () => {
      // shoulders and the sweater
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.filter = 'blur(30px)'; rr(ctx, 160, 720, 800, 1400, 200); ctx.fill(); ctx.filter = 'none';
      const sw = ctx.createLinearGradient(420, 0, 700, 0); sw.addColorStop(0, '#7A3A2A'); sw.addColorStop(0.5, '#A85A3A'); sw.addColorStop(1, '#6A3222'); ctx.fillStyle = sw; rr(ctx, 400, 700, 320, 1400, 60); ctx.fill();
      ctx.strokeStyle = 'rgba(60,20,10,.3)'; ctx.lineWidth = 6; for (let x = 420; x < 720; x += 30) { ctx.beginPath(); ctx.moveTo(x, 760); ctx.lineTo(x, 2100); ctx.stroke(); }
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(560, 1150, 520, 'rgba(255,162,67,A)', 0.1 + 0.4 * qh); ctx.restore();
      // the right side of the coat (outside, green) with the Kreti patch
      const jg = ctx.createLinearGradient(680, 0, 960, 0); jg.addColorStop(0, '#2E5A44'); jg.addColorStop(1, '#16281E'); ctx.fillStyle = jg;
      ctx.beginPath(); ctx.moveTo(700, 700); ctx.quadraticCurveTo(900, 690, 960, 760); ctx.lineTo(980, 2100); ctx.lineTo(720, 2100); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#C8C8D0'; for (let y = 720; y < 2100; y += 30) ctx.fillRect(704, y, 10, 14);
      ctx.fillStyle = '#1E3A2E'; rr(ctx, 770, 860, 130, 130, 22); ctx.fill(); kreti(835, 925, 90, 0.95);
      // the left side folded open: its lining and the inner pocket
      const lg = ctx.createLinearGradient(100, 0, 420, 0); lg.addColorStop(0, '#2A2034'); lg.addColorStop(1, '#4A3A58'); ctx.fillStyle = lg;
      ctx.beginPath(); ctx.moveTo(420, 700); ctx.quadraticCurveTo(200, 690, 110, 780); ctx.lineTo(60, 2100); ctx.lineTo(410, 2100); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 3; for (let y = 800; y < 2100; y += 50) { ctx.beginPath(); ctx.moveTo(90, y); ctx.lineTo(410, y - 30); ctx.stroke(); }
      ctx.fillStyle = '#16281E'; ctx.beginPath(); ctx.moveTo(400, 700); ctx.lineTo(440, 700); ctx.lineTo(430, 2100); ctx.lineTo(390, 2100); ctx.fill();
      const pkX = 150, pkY = 1200, pkW = 230, pkH = 280;
      // the phone held by a gloved hand, coming down into the pocket
      const py = lerp(900, pkY + 96, qd);
      phone(pkX + pkW / 2, py, 0.36, { pct: 0.3, on: 0.9, rot: 0.03 });
      ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, pkX + 4, pkY + 8, pkW, pkH, 26); ctx.fill();
      const pg = ctx.createLinearGradient(0, pkY, 0, pkY + pkH); pg.addColorStop(0, '#5A4A6A'); pg.addColorStop(1, '#3E3050'); ctx.fillStyle = pg; rr(ctx, pkX, pkY, pkW, pkH, 26); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); rr(ctx, pkX + 12, pkY + 14, pkW - 24, pkH - 28, 18); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#6A5A7A'; rr(ctx, pkX, pkY, pkW, 22, 10); ctx.fill();
      // the gloved hand on the top of the phone, rising away at the end
      const hy = py - 150 - 80 * clamp((t - at('L9:جسمك')) / 0.6);
      const gg = ctx.createLinearGradient(pkX, 0, pkX + 260, 0); gg.addColorStop(0, '#4A3A5E'); gg.addColorStop(1, '#7A6492'); ctx.fillStyle = gg;
      rr(ctx, pkX + 40, hy - 70, 150, 120, 50); ctx.fill(); for (let k = 0; k < 4; k++) { rr(ctx, pkX + 44 + k * 36, hy + 20, 32, 70, 16); ctx.fill(); }
      ctx.fillStyle = '#1C2436'; ctx.save(); ctx.translate(pkX + 115, hy - 60); ctx.rotate(-0.5); rr(ctx, -70, -320, 140, 330, 50); ctx.fill(); ctx.restore(); // the sleeve going up-left
      if (qh > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(pkX + pkW / 2, pkY + 120, 280, 'rgba(255,162,67,A)', 0.45 * qh); ctx.restore(); }
    });
    film(lt, true); scrim(0.88);
    return rise((t - at('L9:الداخلي')) / 0.4, badge(C.good, POCKET, 124), 'position:absolute;left:770px;top:1400px');
  }

  // ---------------------------------------------------------------- 11. a warm room at night: the dead phone warms little by little and wakes
  function room(lt, t) {
    const k0 = { x: 540, y: 1120, z: 1.0 }, c = camera([k0, { t: 4.2, x: 550, y: 1180, z: 1.15 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2E2018'); wg.addColorStop(1, '#4A3222'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    const tw = at('L10:يدفى') + 0.9, qw = E.out(clamp((t - at('L10:يدفى') + 0.2) / 2.2)), on = clamp((t - tw) / 0.3);
    withCam(camD(c, k0, 0.5), () => {
      ctx.fillStyle = '#5A4030'; rr(ctx, 640, 780, 280, 400, 12); ctx.fill(); const ng = ctx.createLinearGradient(0, 800, 0, 1160); ng.addColorStop(0, '#0A1430'); ng.addColorStop(1, '#1A2A50'); ctx.fillStyle = ng; ctx.fillRect(656, 796, 248, 368);
      ctx.save(); ctx.beginPath(); ctx.rect(656, 796, 248, 368); ctx.clip(); const sr = rng(4); ctx.fillStyle = 'rgba(235,245,255,.8)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(656 + sr() * 248, 796 + ((sr() * 368 + lt * 50) % 368), 2 + sr() * 3, 0, TAU); ctx.fill(); } ctx.restore();
      ctx.fillStyle = '#5A4030'; ctx.fillRect(776, 796, 8, 368); ctx.fillRect(656, 976, 248, 8);
      ctx.fillStyle = '#3A2A1E'; rr(ctx, 290, 780, 150, 180, 8); ctx.fill(); ctx.fillStyle = '#E8DCC8'; ctx.fillRect(302, 792, 126, 156); kreti(365, 870, 96, 1); // the poster
    });
    withCam(c, () => {
      glow(170, 1120, 440, 'rgba(255,180,100,A)', 0.45);
      ctx.fillStyle = '#2A1C14'; ctx.fillRect(160, 1060, 20, 400); ctx.fillStyle = '#E8C890'; ctx.beginPath(); ctx.moveTo(100, 1060); ctx.lineTo(240, 1060); ctx.lineTo(212, 980); ctx.lineTo(128, 980); ctx.fill(); // the lamp on the table
      const tg = ctx.createLinearGradient(0, 1380, 0, 1460); tg.addColorStop(0, '#7A5032'); tg.addColorStop(1, '#4A3020'); ctx.fillStyle = tg; ctx.fillRect(60, 1380, 960, 80); ctx.fillStyle = '#2A1A10'; ctx.fillRect(-200, 1460, 1500, 700);
      ctx.fillStyle = '#3A2414'; ctx.fillRect(100, 1460, 30, 200); ctx.fillRect(950, 1460, 30, 200); // table legs
      ctx.fillStyle = '#5A2A22'; ctx.beginPath(); ctx.ellipse(540, 1700, 520, 70, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,210,150,.25)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(540, 1700, 480, 56, 0, 0, TAU); ctx.stroke(); // the rug
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(560, 1384, 160, 14, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3A3E4A'; ctx.beginPath(); ctx.moveTo(470, 1384); ctx.lineTo(650, 1384); ctx.lineTo(620, 1340); ctx.lineTo(500, 1340); ctx.fill();
      phone(560, 1200, 0.38, { pct: 0.3, on, frost: 0.75 * (1 - qw), rot: -0.08 });
      if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.25 * on; ctx.fillStyle = '#7A6AD0'; ctx.beginPath(); ctx.ellipse(560, 1420, 70, 16, 0, 0, TAU); ctx.fill(); ctx.restore(); } // the screen's reflection on the table
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(560, 1200, 260, 'rgba(255,162,67,A)', 0.25 * qw); ctx.restore();
    });
    film(lt, true); scrim(0.75);
    return rise((t - at('L10:شوية')) / 0.45, card(C.heat, ICON.clock, 'شوية شوية'), 'position:absolute;left:540px;top:1560px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 12. the end card over the warm room
  function end(lt, t) {
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2E2018'); wg.addColorStop(1, '#4A3222'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    glow(200, 1200, 600, 'rgba(255,180,100,A)', 0.35 + 0.03 * Math.sin(lt * 3)); dim(0.7); film(lt, true);
    return CINE.endCard((t - at('L11:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'morph' }, draw: xray },
    { from: 'L2', enter: { type: 'zoom', x: 540, y: 1100 }, draw: inside },
    { from: 'L3', enter: { type: 'none' }, draw: circuit },
    { from: 'L4', enter: { type: 'reveal', x: 540, y: 900, color: 'rgba(200,235,255,A)' }, draw: cold },
    { from: 'L5', enter: { type: 'pull', x: 300, y: 1160 }, draw: meter },
    { from: 'L6', enter: { type: 'morph' }, draw: split },
    { from: 'L7', enter: { type: 'whipR' }, draw: balcony },
    { from: 'L8', enter: { type: 'reveal', x: 540, y: 1260, color: 'rgba(255,150,70,A)' }, draw: heater },
    { from: 'L9', enter: { type: 'whipD' }, draw: jacket },
    { from: 'L10', enter: { type: 'pull', x: 560, y: 1150 }, draw: room },
    { from: 'L11', enter: { type: 'dip' }, draw: end }
  ];
})();
