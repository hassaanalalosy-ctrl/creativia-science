// Reel: "most of your body heat leaves through your head" is a myth (about 10%, BMJ 2008, Pretorius 2006); wet clothes are
// the real danger (water takes heat up to 25x faster than air, NWS). Engine 5 (cine). Rainy, colder week in Iraq, Dec 2026.
// Worlds: a thermal camera on a person on a cold night street, the head glowing → a 1950s archive film: a frozen test chamber →
// a soldier in a bulky arctic suit, head bare → the same scene through the thermal camera: only the head glows → infographic:
// a body, the head is about 10% → a thermal body in a T-shirt: every bare part glows by its area → a rainy street, a soaked
// jacket → split: air vs water pulling heat, 25x → the thermal figure gets a hat, gloves and boots, the glow goes → a wet
// jacket dripping on a hook, a dry sweater by the heater → the end card.
// Meaning colours: heat amber (body heat), cool cyan (cold, the suit), water blue, good green (the fix), bad red (myth, danger).
// Kreti: a sticker on the thermal camera's frame, a badge on the film reel can, a patch on the dry sweater, the end card.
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
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const badge = (col, icon, s = 104) => `<div style="width:${s}px;height:${s}px;border-radius:50%;background:rgba(6,8,12,.9);border:4px solid ${col};display:flex;align-items:center;justify-content:center">${iconSvg(col, s * 0.58, icon, 3)}</div>`;
  const HAT = 'M5 16 C5 9 19 9 19 16 Z M4 16 H20 V19 H4 Z M12 6 a2 2 0 1 0 0.01 0';
  const GLOVE = 'M7 21 V11 a1.5 1.5 0 0 1 3 0 V6 a1.5 1.5 0 0 1 3 0 V11 V5 a1.5 1.5 0 0 1 3 0 V13 L18 11 a1.5 1.5 0 0 1 2 2 L16 21 Z';
  const BOOT = 'M7 3 H13 V14 L20 16 V21 H5 V14 Z';

  // ---------------------------------------------------------------- the thermal palette: 0 (cold) → 1 (hot)
  const PAL = [[0, [8, 6, 30]], [0.2, [40, 20, 110]], [0.4, [150, 30, 150]], [0.6, [235, 80, 60]], [0.8, [255, 180, 40]], [1, [255, 250, 210]]];
  function tcol(v, a = 1) { v = clamp(v); let i = 0; while (i < PAL.length - 2 && v > PAL[i + 1][0]) i++; const [a0, c0] = PAL[i], [a1, c1] = PAL[i + 1], u = (v - a0) / (a1 - a0); return `rgba(${c0.map((c, k) => Math.round(lerp(c, c1[k], u))).join(',')},${a})`; }
  // a person, front view, every part filled with its temperature; T = {head, neck, torso, arms, hands, legs, feet}; suit = puffy outline
  function figure(x, y, s, T, opt = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.filter = `blur(${opt.blur !== undefined ? opt.blur : 7}px)`;
    const P = (v) => { ctx.fillStyle = tcol(v); };
    const puff = opt.suit ? 1.35 : 1;
    P(T.legs); rr(ctx, -95 * puff, 520, 85 * puff, 420, 40); ctx.fill(); rr(ctx, 10, 520, 85 * puff, 420, 40); ctx.fill();
    P(T.feet); rr(ctx, -110 * puff, 920, 110 * puff, 60, 26); ctx.fill(); rr(ctx, 10, 920, 110 * puff, 60, 26); ctx.fill();
    P(T.arms); rr(ctx, -175 * puff, 190, 66 * puff, 330, 32); ctx.fill(); rr(ctx, 110 * (puff > 1 ? 1.25 : 1), 190, 66 * puff, 330, 32); ctx.fill();
    P(T.hands); ctx.beginPath(); ctx.arc(-145 * puff, 545, 38, 0, TAU); ctx.arc(145 * puff, 545, 38, 0, TAU); ctx.fill();
    P(T.torso); rr(ctx, -118 * puff, 160, 236 * puff, 400, 70); ctx.fill();
    P(T.neck); rr(ctx, -34, 120, 68, 60, 20); ctx.fill();
    P(T.head); ctx.beginPath(); ctx.ellipse(0, 50, 72, 88, 0, 0, TAU); ctx.fill();
    if (T.hot !== undefined) { P(T.hot); ctx.beginPath(); ctx.ellipse(0, 40, 40, 50, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function thermalBg(lt, seed, base = 0.08) { // a cold scene behind the person: noisy dark blue, a few warm windows far away
    ctx.fillStyle = tcol(base); ctx.fillRect(0, 0, W, H);
    const r = rng(seed); ctx.save(); ctx.filter = 'blur(30px)';
    for (let i = 0; i < 10; i++) { ctx.fillStyle = tcol(0.12 + r() * 0.16, 0.7); ctx.beginPath(); ctx.ellipse(r() * W, 300 + r() * 1400, 120 + r() * 200, 80 + r() * 160, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function hud(lt, col = 'rgba(255,255,255,.75)') { // the thermal camera's frame: corners, crosshair, the colour bar
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6;
    for (const [x, y, dx, dy] of [[80, 580, 1, 1], [1000, 580, 1, 1], [80, 1700, 1, -1], [1000, 1700, 1, -1]]) { const sx = x < 500 ? 1 : -1; ctx.beginPath(); ctx.moveTo(x, y + dy * 70); ctx.lineTo(x, y); ctx.lineTo(x + sx * 70, y); ctx.stroke(); }
    const g = ctx.createLinearGradient(0, 1600, 0, 700); PAL.forEach(([p, c]) => g.addColorStop(p, `rgb(${c.join(',')})`)); ctx.fillStyle = g; rr(ctx, 110, 700, 26, 900, 13); ctx.fill();
    ctx.fillStyle = `rgba(255,80,80,${0.5 + 0.5 * Math.sin(lt * 6)})`; ctx.beginPath(); ctx.arc(900, 640, 12, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function heatWaves(x, y, lt, a, w = 1) { ctx.save(); ctx.strokeStyle = C.heat; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = C.heat; ctx.shadowBlur = 18;
    for (let i = 0; i < 3; i++) { const u = (lt * 0.6 + i / 3) % 1; ctx.globalAlpha = a * Math.sin(u * Math.PI); ctx.beginPath(); for (let k = 0; k < 8; k++) ctx.lineTo(x + (i - 1) * 50 * w + Math.sin(k * 0.9 + lt * 5) * 12, y - u * 80 - k * 11); ctx.stroke(); }
    ctx.restore(); }
  function rain(lt, n, a, seed, sp = 2000, len = 70, slant = -0.08) {
    const r = rng(seed); ctx.save(); ctx.strokeStyle = `rgba(200,215,240,${a})`; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x0 = r() * (W + 300), s = sp * (0.7 + r() * 0.6), y = ((r() * H + lt * s) % (H + 200)) - 100; const lw = 2 + r() * 2; if (y > 230 && y < 510) continue; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0 + y * slant, y); ctx.lineTo(x0 + (y + len) * slant, y + len); ctx.stroke(); }
    ctx.restore();
  }
  function tground(y, seed, feetX = 540, feetW = 150, lamp = false) { // a thermal ground plane with a kerb, a lamp post and a parked car (cold)
    ctx.save(); ctx.filter = 'blur(5px)';
    ctx.fillStyle = tcol(0.16); ctx.fillRect(-600, y, 2400, 1600);
    ctx.fillStyle = tcol(0.22); ctx.fillRect(-600, y - 10, 2400, 22);
    ctx.strokeStyle = tcol(0.2); ctx.lineWidth = 6; for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 90, y + 12); ctx.lineTo(540 + k * 400, y + 1600); ctx.stroke(); }
    const r = rng(seed), px = r() < 0.5 ? 170 : 910; if (lamp) { ctx.fillStyle = tcol(0.2); ctx.fillRect(px - 10, y - 1100, 20, 1110); ctx.fillStyle = tcol(0.85); ctx.beginPath(); ctx.ellipse(px, y - 1110, 46, 22, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = tcol(0.12); const cx = px < 500 ? 760 : 20; rr(ctx, cx, y - 260, 520, 230, 60); ctx.fill(); rr(ctx, cx + 80, y - 380, 340, 150, 50); ctx.fill(); ctx.fillStyle = tcol(0.3); ctx.beginPath(); ctx.arc(cx + 110, y - 30, 50, 0, TAU); ctx.arc(cx + 410, y - 30, 50, 0, TAU); ctx.fill();
    ctx.fillStyle = tcol(0.32, 0.8); ctx.beginPath(); ctx.ellipse(feetX, y + 6, feetW, 22, 0, 0, TAU); ctx.fill();
    ctx.restore();
    if (lamp) { ctx.save(); ctx.filter = 'blur(22px)'; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = tcol(0.5, 0.3); ctx.beginPath(); ctx.ellipse(px, y - 1110, 140, 80, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  }
  const WARM = { head: 0.92, neck: 0.85, torso: 0.42, arms: 0.4, hands: 0.7, legs: 0.36, feet: 0.5, hot: 1 };

  // ---------------------------------------------------------------- 1. hook: the thermal camera on a person in a winter coat, the head glows
  function hook(lt, t) {
    const k0 = { x: 540, y: 1250, z: 1.0 }, c = camera([k0, { t: 4, x: 540, y: 880, z: 1.35 }], lt);
    thermalBg(lt, 3);
    withCam(c, () => { tground(1790, 2, 540, 150, false); figure(540, 760, 1.05, { head: 0.95, neck: 0.8, torso: 0.3, arms: 0.28, hands: 0.55, legs: 0.26, feet: 0.3, hot: 1 }); heatWaves(540, 750, lt, 0.8); });
    hud(lt);
    if (window.KRETI_IMG) { ctx.globalAlpha = 0.85; ctx.drawImage(window.KRETI_IMG, 870, 1600, 64, 64); ctx.globalAlpha = 1; }
    film(lt, false); scrim(0.7);
    const tm = at('L0:خرافة');
    return rise((t - tm) / 0.35, badge(C.bad, X, 150), 'position:absolute;left:700px;top:720px');
  }

  // ---------------------------------------------------------------- 2-3. the 1950s archive film: a frozen test chamber, a soldier in an arctic suit
  const CHAMBER = layer(1400, 1600, g => {
    const wg = g.createLinearGradient(0, 0, 0, 1600); wg.addColorStop(0, '#6A645A'); wg.addColorStop(1, '#3A362E'); g.fillStyle = wg; g.fillRect(0, 0, 1400, 1600);
    g.strokeStyle = 'rgba(30,28,22,.6)'; g.lineWidth = 8; for (let x = 0; x < 1400; x += 200) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1200); g.stroke(); } // steel panels
    g.fillStyle = 'rgba(30,28,22,.6)'; for (let x = 20; x < 1400; x += 200) for (let y = 30; y < 1200; y += 120) { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
    // frost on the walls
    const r = rng(4); for (let i = 0; i < 700; i++) { const ex = r() < 0.5 ? r() * 160 : 1240 + r() * 160; g.fillStyle = `rgba(240,240,230,${0.15 + r() * 0.3})`; g.beginPath(); g.arc(r() < 0.4 ? r() * 1400 : ex, r() < 0.5 ? r() * 140 : r() * 1200, 1 + r() * 2.5, 0, TAU); g.fill(); }
    g.fillStyle = '#2A2620'; g.fillRect(0, 1200, 1400, 400); g.fillStyle = 'rgba(240,240,230,.25)'; g.fillRect(0, 1200, 1400, 20);
    // a big round gauge and a thermometer on the wall, a hanging lamp
    g.fillStyle = '#2A2620'; g.beginPath(); g.arc(960, 420, 110, 0, TAU); g.fill(); g.fillStyle = '#D8D0BC'; g.beginPath(); g.arc(960, 420, 92, 0, TAU); g.fill(); g.strokeStyle = '#2A2620'; g.lineWidth = 8; g.beginPath(); g.moveTo(960, 420); g.lineTo(905, 384); g.stroke();
    g.fillStyle = '#D8D0BC'; rr(g, 280, 300, 50, 400, 25); g.fill(); g.fillStyle = '#8A2A22'; rr(g, 292, 600, 26, 90, 13); g.fill(); g.beginPath(); g.arc(305, 700, 34, 0, TAU); g.fill();
    g.fillStyle = '#1A1814'; g.fillRect(376, 0, 8, 160); g.beginPath(); g.moveTo(300, 230); g.lineTo(460, 230); g.lineTo(410, 160); g.lineTo(350, 160); g.fill();
  });
  function soldier(x, y, s) { // a man in a bulky padded arctic suit, the hood down, the head bare
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 990, 260, 40, 0, 0, TAU); ctx.fill();
    const sg = ctx.createLinearGradient(-200, 0, 200, 0); sg.addColorStop(0, '#5A5A48'); sg.addColorStop(0.5, '#8A8A70'); sg.addColorStop(1, '#4A4A3A'); ctx.fillStyle = sg;
    rr(ctx, -140, 520, 125, 440, 60); ctx.fill(); rr(ctx, 15, 520, 125, 440, 60); ctx.fill(); // legs
    rr(ctx, -250, 190, 105, 360, 52); ctx.fill(); rr(ctx, 145, 190, 105, 360, 52); ctx.fill(); // arms
    rr(ctx, -165, 150, 330, 430, 100); ctx.fill(); // torso
    ctx.strokeStyle = 'rgba(30,30,20,.4)'; ctx.lineWidth = 6; for (let k = 230; k < 560; k += 60) { ctx.beginPath(); ctx.moveTo(-160, k); ctx.quadraticCurveTo(0, k + 18, 160, k); ctx.stroke(); }
    ctx.fillStyle = '#3A3A2E'; rr(ctx, -260, 530, 120, 80, 40); ctx.fill(); rr(ctx, 140, 530, 120, 80, 40); ctx.fill(); // mittens
    rr(ctx, -160, 940, 150, 70, 30); ctx.fill(); rr(ctx, 10, 940, 150, 70, 30); ctx.fill(); // boots
    ctx.fillStyle = '#6A6A54'; rr(ctx, -120, 110, 240, 90, 45); ctx.fill(); // the hood lying on the shoulders
    const hg = ctx.createLinearGradient(-70, 0, 70, 0); hg.addColorStop(0, '#B88A6A'); hg.addColorStop(1, '#8A5E44'); ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(0, 40, 72, 88, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2A2018'; ctx.beginPath(); ctx.ellipse(0, -10, 74, 46, 0, Math.PI, 0); ctx.fill(); // short hair
    ctx.fillStyle = '#2A2018'; ctx.beginPath(); ctx.arc(-26, 40, 7, 0, TAU); ctx.arc(26, 40, 7, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function oldFilm(lt) { // sepia, flicker, scratches, dust, the film perforations at the sides
    ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(150,110,60,.65)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const f = Math.floor(lt * 24), r = rng(f + 7); ctx.fillStyle = `rgba(255,240,200,${0.04 + r() * 0.06})`; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,245,220,.35)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { const x = r() * W; ctx.beginPath(); ctx.moveTo(x, 540); ctx.lineTo(x + (r() - 0.5) * 30, H); ctx.stroke(); }
    ctx.fillStyle = 'rgba(20,14,8,.6)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(r() * W, r() * H, 1 + r() * 4, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#0A0806'; ctx.fillRect(0, 0, 60, H); ctx.fillRect(W - 60, 0, 60, H);
    ctx.fillStyle = '#C8B898'; const off = (lt * 240) % 120; for (let y = -120 + off; y < H; y += 120) { rr(ctx, 14, y, 32, 60, 8); ctx.fill(); rr(ctx, W - 46, y, 32, 60, 8); ctx.fill(); }
  }
  function archive(lt, t, phase) {
    const k0 = phase ? { x: 700, y: 940, z: 1.05 } : { x: 700, y: 1000, z: 1.0 };
    const c = phase ? camera([k0, { t: at('L2:مكشوف') - at('L2') + 0.3, x: 700, y: 640, z: 1.45 }], lt) : camera([k0, { t: 3.8, x: 700, y: 940, z: 1.05 }], lt);
    ctx.fillStyle = '#1A1814'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.fillStyle = '#24211C'; ctx.fillRect(-200, -400, 1800, 720); ctx.fillStyle = '#3A362E'; for (let x = -200; x < 1600; x += 260) ctx.fillRect(x, -400, 60, 720); ctx.fillStyle = '#4A463C'; ctx.fillRect(-200, 250, 1800, 30);
      ctx.drawImage(CHAMBER, 0, 300);
      glow(380, 560, 420, 'rgba(255,240,200,A)', 0.35);
      // a film-can on a crate with the Kreti badge, a clipboard
      ctx.fillStyle = '#4A3A28'; ctx.fillRect(880, 1380, 260, 140); ctx.fillStyle = '#6A6A6A'; ctx.beginPath(); ctx.ellipse(1010, 1376, 110, 26, 0, 0, TAU); ctx.fill(); if (window.KRETI_IMG) { ctx.globalAlpha = 0.85; ctx.drawImage(window.KRETI_IMG, 986, 1352, 48, 48); ctx.globalAlpha = 1; }
      // breath of cold mist
      const r = rng(11); ctx.save(); ctx.filter = 'blur(20px)'; for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(230,230,220,.18)'; ctx.beginPath(); ctx.ellipse((r() * 1400 + lt * 30 * (r() - 0.3)) % 1400, 1300 + r() * 250, 220, 50, 0, 0, TAU); ctx.fill(); } ctx.restore();
      const qs = phase ? 1 : clamp((t - at('L1:عسكرية') + 0.1) / 0.7);
      if (qs > 0) soldier(700, 560 - (1 - E.back(qs)) * 700, 0.92);
      if (phase) { const qh = E.out(clamp((t - at('L2:مكشوف') + 0.3) / 0.6)); ctx.save(); ctx.strokeStyle = `rgba(255,240,200,${0.8 * qh})`; ctx.lineWidth = 8; ctx.setLineDash([22, 16]); ctx.beginPath(); ctx.arc(700, 597, 100 + 4 * Math.sin(lt * 4), 0, TAU); ctx.stroke(); ctx.restore(); }
    });
    oldFilm(lt); film(lt, true); scrim(0.75);
    if (!phase) return label(540, 1640, 'الخمسينات', C.gold, (t - at('L1:بالخمسينات')) / 0.4, 'c');
    return label(540, 1600, 'بدلة ثقيلة', C.cool, (t - at('L2:ثقيلة')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 4. the same chamber through the thermal camera: only the head glows
  function thermalSuit(lt, t) {
    const k0 = { x: 700, y: 640, z: 1.45 }, c = camera([k0, { t: 3.6, x: 700, y: 600, z: 1.55 }], lt);
    thermalBg(lt, 8, 0.05);
    withCam(c, () => {
      ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = tcol(0.1); ctx.fillRect(0, 1500, 1400, 500); ctx.restore(); // the lamp is warm
      figure(700, 557, 0.92, { head: 0.95, neck: 0.7, torso: 0.22, arms: 0.2, hands: 0.24, legs: 0.2, feet: 0.2, hot: 1 }, { suit: true });
      glow(700, 597, 260, 'rgba(255,200,90,A)', 0.35 + 0.1 * Math.sin(lt * 5));
    });
    hud(lt);
    film(lt, false); scrim(0.75);
    return label(540, 1640, 'المكان الوحيد المكشوف', C.heat, (t - at('L3:الوحيد')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 5. infographic: the head is about 10% of the heat
  function tenPct(lt, t) {
    const g0 = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1200); g0.addColorStop(0, '#1A1430'); g0.addColorStop(1, '#06050C'); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    const s = lerp(0.84, 0.8, E.out(clamp(lt / 4)));
    ctx.fillStyle = '#120E1E'; ctx.fillRect(0, 760 + 990 * s, W, 400); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, 760 + 990 * s, W, 5); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(330, 762 + 985 * s, 120, 14, 0, 0, TAU); ctx.fill();
    figure(330, 760, s, { head: 0.9, neck: 0.5, torso: 0.5, arms: 0.5, hands: 0.5, legs: 0.5, feet: 0.5 }, { blur: 3 });
    dim(0.35);
    figure(330, 760, s, { head: 0.95, neck: 0, torso: 0, arms: 0, hands: 0, legs: 0, feet: 0 }, { blur: 2 });
    // a ring: 10% of the circle
    const q = clamp((t - at('L4:10%') + 0.9) / 0.9), cx = 760, cy = 1180;
    ctx.save(); ctx.lineCap = 'butt'; ctx.lineWidth = 60; ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.arc(cx, cy, 170, 0, TAU); ctx.stroke();
    ctx.strokeStyle = C.good; ctx.shadowColor = C.good; ctx.shadowBlur = 24; ctx.beginPath(); ctx.arc(cx, cy, 170, -Math.PI / 2, -Math.PI / 2 + TAU * 0.1 * E.expo(q)); ctx.stroke(); ctx.restore();
    // a leader line from the head to the ring
    const ql = E.out(clamp((t - at('L4:الراس') + 0.1) / 0.6)); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(400, 800); ctx.lineTo(lerp(400, 640, ql), lerp(800, 1050, ql)); ctx.stroke(); ctx.restore();
    const v = Math.round(10 * E.expo(q));
    film(lt, false); scrim(0.75);
    return (q > 0 ? `<div style="position:absolute;left:600px;width:320px;top:1121px;text-align:center;font-weight:900;font-size:118px;line-height:1;color:${C.good};text-shadow:0 0 50px ${C.good}88">${num(v + '%')}</div>` : '')
      + label(760, 1460, 'تقريباً', '#fff', (t - at('L4:حوالي')) / 0.4, 'c') + label(330, 640, 'الراس', C.heat, (t - at('L4:الراس')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 6. a thermal body in a T-shirt and shorts: every bare part glows by its area
  function bare(lt, t) {
    const k0 = { x: 540, y: 1150, z: 1.15 }, c = camera([k0, { t: 4, x: 540, y: 1100, z: 1.0 }], lt);
    thermalBg(lt, 21);
    const q = E.out(clamp((t - at('L5:مكشوف') + 0.2) / 1.2));
    withCam(c, () => {
      tground(1585, 5);
      figure(540, 800, 0.8, { head: lerp(0.5, 0.92, q), neck: lerp(0.4, 0.85, q), torso: 0.32, arms: lerp(0.4, 0.86, q), hands: lerp(0.45, 0.88, q), legs: 0.3, feet: 0.3, hot: lerp(0.5, 1, q) });
      heatWaves(410, 1180, lt + 0.3, q * 0.8, 0.5); heatWaves(670, 1180, lt + 0.6, q * 0.8, 0.5);
    });
    hud(lt);
    film(lt, false); scrim(0.75);
    return label(540, 1640, 'حسب مساحته', C.gold, (t - at('L5:مساحته')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 7. a rainy street at night: a soaked jacket
  const STREET = layer(1800, 1200, g => {
    const r = rng(6); let x = -20;
    while (x < 1800) { const w = 140 + r() * 180, h = 400 + r() * 500; g.fillStyle = r() < 0.5 ? '#161A28' : '#1C2232'; g.fillRect(x, 1200 - h, w, h);
      for (let wy = 1200 - h + 40; wy < 1160; wy += 60) for (let wx = x + 24; wx < x + w - 30; wx += 50) if (r() < 0.3) { g.fillStyle = 'rgba(255,190,110,.7)'; g.fillRect(wx, wy, 24, 34); }
      x += w + 12; }
  });
  function wet(lt, t) {
    const k0 = { x: 540, y: 1150, z: 1.0 }, c = camera([k0, { t: 4, x: 560, y: 1080, z: 1.22 }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#05070E'); sky.addColorStop(1, '#141A2A'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { ctx.drawImage(STREET, -360, 100); glow(240, 700, 280, 'rgba(255,170,90,A)', 0.5); ctx.fillStyle = '#20222A'; ctx.fillRect(234, 700, 12, 800); ctx.fillStyle = '#FFE0A8'; ctx.beginPath(); ctx.arc(240, 700, 16, 0, TAU); ctx.fill(); });
    withCam(c, () => {
      const gg = ctx.createLinearGradient(0, 1300, 0, 2100); gg.addColorStop(0, '#1A1E2A'); gg.addColorStop(1, '#06070C'); ctx.fillStyle = gg; ctx.fillRect(-300, 1300, 1700, 900);
      // a person seen from behind, a soaked dark jacket, rain running down
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(560, 1700, 220, 30, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#1A1E2A'; rr(ctx, 470, 1300, 80, 400, 36); ctx.fill(); rr(ctx, 570, 1300, 80, 400, 36); ctx.fill();
      const jg = ctx.createLinearGradient(400, 0, 720, 0); jg.addColorStop(0, '#1E3A5A'); jg.addColorStop(0.5, '#3A6A9A'); jg.addColorStop(1, '#1A2E48'); ctx.fillStyle = jg;
      rr(ctx, 420, 860, 280, 480, 80); ctx.fill(); rr(ctx, 360, 900, 80, 380, 40); ctx.fill(); rr(ctx, 680, 900, 80, 380, 40); ctx.fill();
      ctx.fillStyle = '#2A1A12'; ctx.beginPath(); ctx.ellipse(560, 800, 70, 84, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#16304C'; rr(ctx, 470, 840, 180, 60, 30); ctx.fill();
      // wet sheen and water streams on the jacket, drops falling from the hem
      ctx.strokeStyle = 'rgba(170,210,255,.55)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { const x = 440 + i * 30, o = (lt * 120 + i * 47) % 300; ctx.beginPath(); ctx.moveTo(x, 900 + o); ctx.lineTo(x + 4, 960 + o); ctx.stroke(); }
      for (let i = 0; i < 8; i++) { const u = (lt * 1.3 + i / 8) % 1; ctx.fillStyle = `rgba(170,210,255,${0.8 * (1 - u)})`; ctx.beginPath(); ctx.ellipse(440 + i * 34, 1340 + u * 340, 6, 10, 0, 0, TAU); ctx.fill(); }
    });
    rain(lt, 120, 0.4, 7, 2300, 90);
    film(lt, false); scrim(0.7);
    return label(850, 620, 'هدوم مبلولة', C.water, (t - at('L6:المبلولة')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 8. split: air (right) vs water (left) pulling heat from an arm; 25 times
  function split(lt, t) {
    const qa = E.out(clamp((t - at('L7:الهوا') + 0.3) / 0.8)), qw = E.out(clamp((t - at('L7:الماي') + 0.1) / 0.8)), q25 = clamp((t - at('L7:25') + 0.8) / 0.8);
    for (const side of [0, 1]) { // side 0 = right (air), side 1 = left (water)
      ctx.save(); ctx.beginPath(); ctx.rect(side ? 0 : 540, 0, 540, H); ctx.clip(); const cx = side ? 270 : 810;
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, side ? '#0A2A4A' : '#1A2030'); g.addColorStop(1, side ? '#041426' : '#0A0C14'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      if (side) { ctx.strokeStyle = 'rgba(170,215,255,.6)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = 0; x <= 540; x += 20) ctx.lineTo(x, 900 + Math.sin(x / 40 + lt * 3) * 8); ctx.stroke();
        const r = rng(5); for (let i = 0; i < 22; i++) { const y = 1700 - ((r() * 800 + lt * (60 + r() * 80)) % 780); ctx.strokeStyle = 'rgba(170,215,255,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(40 + r() * 460, y, 6 + r() * 12, 0, TAU); ctx.stroke(); } }
      else { ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; const r = rng(9); for (let i = 0; i < 10; i++) { const y = 700 + r() * 1000, x = 560 + ((r() * 600 + lt * 260) % 600); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 90, y); ctx.stroke(); } }
      // a warm forearm (cross-section circle) in the middle
      const ag = ctx.createLinearGradient(cx - 80, 0, cx + 80, 0); ag.addColorStop(0, '#C88A62'); ag.addColorStop(0.5, '#E8B08A'); ag.addColorStop(1, '#B07450'); ctx.fillStyle = ag;
      rr(ctx, cx - 70, 1200, 140, 700, 60); ctx.fill(); rr(ctx, cx - 85, 1080, 170, 180, 70); ctx.fill();
      for (let k = 0; k < 4; k++) { rr(ctx, cx - 80 + k * 42, 960 + Math.abs(k - 1.5) * 18, 36, 150, 18); ctx.fill(); } rr(ctx, cx + 70, 1090, 40, 120, 20); ctx.fill();
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(cx, 1180, 260, 'rgba(255,162,67,A)', 0.35); ctx.restore();
      if (side) { ctx.fillStyle = 'rgba(88,174,255,.22)'; ctx.fillRect(0, 900, 540, H); }
      // heat arrows leaving: a few slow ones in air, many fast ones in water
      const n = side ? 16 : 4, sp = side ? 1.4 : 0.45, qq = side ? qw : qa;
      for (let i = 0; i < n; i++) { const an = i / n * TAU + (side ? 0.1 : 0.4), u = (lt * sp + i * 0.37) % 1, d0 = 160 + u * 200; const x1 = cx + Math.cos(an) * d0 * 0.9, y1 = 1180 + Math.sin(an) * d0, x2 = cx + Math.cos(an) * (d0 + 60) * 0.9, y2 = 1180 + Math.sin(an) * (d0 + 60); if (y2 < 600 || y1 < 600 || x2 < 40 || x2 > 1040 || Math.abs(x2 - cx) > 230) continue;
        ctx.globalAlpha = qq * Math.sin(u * Math.PI); ctx.strokeStyle = C.heat; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        const ah = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(ah - 0.5) * 24, y2 - Math.sin(ah - 0.5) * 24); ctx.moveTo(x2, y2); ctx.lineTo(x2 - Math.cos(ah + 0.5) * 24, y2 - Math.sin(ah + 0.5) * 24); ctx.stroke(); }
      ctx.globalAlpha = 1;
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(538, 880, 4, 840);
    if (q25 > 0) dim(0.45 * q25);
    film(lt, false); scrim(0.75);
    const v = Math.max(1, Math.round(25 * E.expo(q25)));
    return label(810, 640, 'هوا', '#fff', (t - at('L7:الهوا')) / 0.4, 'c') + label(270, 640, 'ماي', C.water, (t - at('L7:الماي')) / 0.4, 'c')
      + (q25 > 0 ? `<div style="position:absolute;left:0;right:0;top:710px;text-align:center;direction:rtl;font-weight:900;font-size:140px;line-height:1;color:${C.bad};text-shadow:0 0 50px ${C.bad}88">${num('×' + v)}</div>` : '');
  }

  // ---------------------------------------------------------------- 9. the thermal figure gets a hat, gloves and boots: the glow goes
  function cover(lt, t) {
    const k0 = { x: 540, y: 1100, z: 1.0 }, c = camera([k0, { t: 3, x: 540, y: 1020, z: 1.12 }], lt);
    thermalBg(lt, 31);
    const qh = E.out(clamp((t - at('L8:راسك') + 0.1) / 0.5)), qg = E.out(clamp((t - at('L8:وإيديك') + 0.1) / 0.5)), qf = E.out(clamp((t - at('L8:ورجليك') + 0.1) / 0.5));
    withCam(c, () => {
      tground(1585, 8);
      figure(540, 800, 0.8, { head: lerp(0.92, 0.3, qh), neck: 0.6, torso: 0.3, arms: 0.3, hands: lerp(0.86, 0.22, qg), legs: 0.28, feet: lerp(0.7, 0.2, qf), hot: lerp(1, 0.55, qh) });
      if (qh < 1) heatWaves(540, 780, lt, 1 - qh, 0.7);
      ctx.save(); ctx.filter = 'blur(3px)'; ctx.fillStyle = tcol(0.2);
      if (qh > 0) { const dy = (1 - E.back(qh)) * -160; ctx.beginPath(); ctx.ellipse(540, 832 + dy, 66, 62, 0, Math.PI, 0); ctx.fill(); rr(ctx, 470, 822 + dy, 140, 26, 12); ctx.fill(); ctx.beginPath(); ctx.arc(540, 766 + dy, 14, 0, TAU); ctx.fill(); }
      if (qg > 0) { const dy = (1 - E.back(qg)) * -120; for (const hx of [424, 656]) { rr(ctx, hx - 36, 1206 + dy, 72, 70, 26); ctx.fill(); rr(ctx, hx - 30, 1180 + dy, 60, 40, 14); ctx.fill(); } }
      if (qf > 0) { const dy = (1 - E.back(qf)) * -120; rr(ctx, 444, 1500 + dy, 100, 90, 20); ctx.fill(); rr(ctx, 536, 1500 + dy, 100, 90, 20); ctx.fill(); }
      ctx.restore();
    });
    hud(lt);
    film(lt, false); scrim(0.75);
    const ic = (q, path, y) => rise(q, badge(C.good, path, 116), `position:absolute;left:820px;top:${y}px`);
    return ic((t - at('L8:راسك')) / 0.4, HAT, 700) + ic((t - at('L8:وإيديك')) / 0.4, GLOVE, 880) + ic((t - at('L8:ورجليك')) / 0.4, BOOT, 1060);
  }

  // ---------------------------------------------------------------- 10. a wet jacket dripping on a hook, a dry sweater by the heater
  function swap(lt, t) {
    const k0 = { x: 540, y: 1150, z: 1.15 }, c = camera([k0, { t: 4, x: 540, y: 1120, z: 1.0 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2E2420'); wg.addColorStop(1, '#4A3628'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    const qd = E.out(clamp((t - at('L9:بدلها') + 0.2) / 0.7));
    withCam(c, () => {
      ctx.fillStyle = '#2A1C14'; ctx.fillRect(-200, 1500, 1500, 700);
      // the wet jacket on a hook (right), a puddle below
      ctx.save(); ctx.translate(40, 120); ctx.fillStyle = '#5A4028'; ctx.fillRect(760, 700, 120, 24); ctx.fillStyle = '#C8C0B0'; ctx.beginPath(); ctx.arc(820, 740, 14, 0, TAU); ctx.fill();
      const jg = ctx.createLinearGradient(680, 0, 960, 0); jg.addColorStop(0, '#1E3A5A'); jg.addColorStop(0.5, '#3A6A9A'); jg.addColorStop(1, '#1A2E48'); ctx.fillStyle = jg;
      ctx.beginPath(); ctx.moveTo(820, 750); ctx.lineTo(700, 820); ctx.lineTo(680, 1220); ctx.lineTo(960, 1220); ctx.lineTo(940, 820); ctx.closePath(); ctx.fill(); rr(ctx, 640, 830, 70, 360, 30); ctx.fill(); rr(ctx, 930, 830, 70, 360, 30); ctx.fill(); ctx.fillStyle = '#16304C'; rr(ctx, 760, 750, 120, 50, 20); ctx.fill(); ctx.restore();
      ctx.fillStyle = 'rgba(88,174,255,.35)'; ctx.beginPath(); ctx.ellipse(860, 1560, 200, 30, 0, 0, TAU); ctx.fill();
      for (let i = 0; i < 6; i++) { const u = (lt * 1.2 + i / 6) % 1; ctx.fillStyle = `rgba(170,210,255,${0.9 * (1 - u * 0.5)})`; ctx.beginPath(); ctx.ellipse(740 + i * 44, lerp(1345, 1550, u), 7, 11, 0, 0, TAU); ctx.fill(); }
      // the heater (left) and a dry folded sweater warmed beside it, with the Kreti patch
      glow(250, 1380, 420, 'rgba(255,140,60,A)', 0.4);
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(260, 1560, 200, 26, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3A4050'; rr(ctx, 100, 1180, 300, 380, 30); ctx.fill(); ctx.fillStyle = '#14161C'; rr(ctx, 130, 1250, 240, 230, 20); ctx.fill();
      for (let i = 0; i < 4; i++) { const fl = 1 + 0.15 * Math.sin(lt * 12 + i * 2); const fg = ctx.createLinearGradient(0, 1460, 0, 1320); fg.addColorStop(0, '#FF6A1A'); fg.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(175 + i * 50, 1440 - 40 * fl, 18, 60 * fl, 0, 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(lerp(500, 540, qd), 1560, 130, 16, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(lerp(500, 540, qd), 1560); ctx.fillStyle = '#C07A3A'; rr(ctx, -110, -80, 220, 80, 20); ctx.fill(); rr(ctx, -100, -150, 200, 74, 20); ctx.fill(); ctx.strokeStyle = 'rgba(80,40,10,.35)'; ctx.lineWidth = 4; for (let y = -140; y < 0; y += 20) { ctx.beginPath(); ctx.moveTo(-100, y); ctx.lineTo(100, y); ctx.stroke(); }
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, -20, -140, 44, 44); ctx.restore();
    });
    film(lt, true); scrim(0.7);
    return rise((t - at('L9:بدلها')) / 0.45, card(C.good, ICON.swap, 'بدلها بسرعة'), 'position:absolute;left:540px;top:600px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 11. the rainy street, the end card
  function end(lt, t) {
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#05070E'); sky.addColorStop(1, '#141A2A'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.filter = 'blur(8px)'; ctx.drawImage(STREET, -360 - lt * 8, 300); ctx.restore(); glow(240, 900, 280, 'rgba(255,170,90,A)', 0.5);
    rain(lt, 80, 0.3, 15, 1900, 60); dim(0.8); film(lt, false);
    return CINE.endCard((t - at('L10:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'dip' }, draw: (lt, t) => archive(lt, t, 0) },
    { from: 'L2', enter: { type: 'none' }, draw: (lt, t) => archive(lt, t, 1) },
    { from: 'L3', enter: { type: 'morph' }, draw: thermalSuit },
    { from: 'L4', enter: { type: 'zoom', x: 540, y: 955 }, draw: tenPct },
    { from: 'L5', enter: { type: 'reveal', x: 330, y: 820 }, draw: bare },
    { from: 'L6', enter: { type: 'whipD' }, draw: wet },
    { from: 'L7', enter: { type: 'zoom', x: 300, y: 1080 }, draw: split },
    { from: 'L8', enter: { type: 'whipL' }, draw: cover },
    { from: 'L9', enter: { type: 'pull', x: 870, y: 800 }, draw: swap },
    { from: 'L10', enter: { type: 'dip' }, draw: end }
  ];
})();
