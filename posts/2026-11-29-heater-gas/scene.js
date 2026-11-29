// Reel: carbon monoxide from winter heaters (أول أوكسيد الكاربون) — Iraqi winter, cold wave. Engine 5 (cine).
// Worlds: a living room at night with a kerosene heater (the invisible gas) → macro: the CO molecule in the flame →
// a courtyard at night with the four sources (kerosene, gas, charcoal, generator) → inside a blood vessel (CO takes the
// oxygen's seat) → a dizzy living room (symptoms) → a bedroom at night filling with gas (the danger) → the house from
// outside (protect it) → the heater goes off before bed (tip 1) → the window opens, generator and brazier outside (tip 2)
// → the front door opens to fresh air, a call to the ambulance (tip 3) → Baghdad at night, the end card.
// Meaning colours: heat amber (fire, fuels), bad red (CO, danger), cool cyan (oxygen, fresh air), good green (protection).
// Kreti: a sticker on the heater, on the generator, on the phone, and the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, camera, applyCam } = CINE;
  const TAU = Math.PI * 2;
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dim = a => { ctx.fillStyle = `rgba(4,6,14,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (name, col, size = 56, sw = 2, path) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path || ICON[name]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const bokeh = (seed, n, col, t, drift = 10) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = (r() * W + t * drift * (0.5 + r())) % W, y = r() * H, s = 30 + r() * 110; glow(x, y, s, col, 0.05 + r() * 0.1); } };
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = () => { const g = ctx.createLinearGradient(0, 200, 0, 600); g.addColorStop(0, 'rgba(6,5,12,.72)'); g.addColorStop(1, 'rgba(6,5,12,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 600); };
  const SPIRAL = 'M12 12 m-1 0 a1 1 0 1 1 2 0 a3 3 0 1 1 -5 -1 a5 5 0 1 1 8 4 a7.5 7.5 0 1 1 -12.5 -5';
  const MOON = 'M20 14 A8 8 0 1 1 10 4 A6.5 6.5 0 0 0 20 14 Z';
  const DOOR = 'M6 21 V3 H16 V21 M16 5 L20 3 V21 M13 12 V12.5 M3 21 H21';
  const WIND = 'M3 8 H14 a3 3 0 1 0 -3 -3 M3 12 H18 a3 3 0 1 1 -3 3 M3 16 H10';
  const CALL = 'M5 4 H9 L11 9 L8.5 10.5 a11 11 0 0 0 5 5 L15 13 L20 15 V19 a2 2 0 0 1 -2 2 A16 16 0 0 1 3 6 a2 2 0 0 1 2 -2 Z';

  // ---------------------------------------------------------------- shared drawings
  // the round kerosene heater (Iraqi "صوبة"): base at (0,0), about 470 units tall
  function heater(x, y, s, fl, lt) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (fl > 0) { glow(0, -300, 520, 'rgba(255,150,60,A)', 0.32 * fl); }
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.ellipse(0, 4, 175, 26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1E1A1A'; rr(ctx, -150, -34, 300, 34, 12); ctx.fill();
    // fuel tank, red enamel
    const tg = ctx.createLinearGradient(-130, 0, 130, 0); tg.addColorStop(0, '#5E1712'); tg.addColorStop(0.35, '#D0453A'); tg.addColorStop(0.55, '#E8685A'); tg.addColorStop(1, '#6A1A14');
    ctx.fillStyle = tg; rr(ctx, -132, -176, 264, 146, 22); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-60, -170, 14, 132);
    // the knob and the fuel gauge
    ctx.fillStyle = '#2A2424'; ctx.beginPath(); ctx.arc(92, -104, 20, 0, TAU); ctx.fill(); ctx.fillStyle = '#E9E2D6'; ctx.beginPath(); ctx.arc(-92, -104, 16, 0, TAU); ctx.fill();
    if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, -30, -136, 60, 60);
    // glass chimney with the glowing mesh and the blue flame ring
    const f = fl * (0.92 + 0.08 * Math.sin(lt * 9));
    ctx.fillStyle = 'rgba(40,30,30,.9)'; rr(ctx, -112, -196, 224, 22, 8); ctx.fill();
    ctx.save(); rr(ctx, -100, -420, 200, 226, 14); ctx.clip();
    const gg = ctx.createLinearGradient(0, -420, 0, -196); gg.addColorStop(0, `rgba(255,${120 + 60 * f},40,${0.25 + 0.6 * f})`); gg.addColorStop(1, `rgba(255,${180 + 50 * f},90,${0.15 + 0.7 * f})`);
    ctx.fillStyle = 'rgba(30,22,22,.85)'; ctx.fillRect(-100, -420, 200, 226); ctx.fillStyle = gg; ctx.fillRect(-80, -410, 160, 206);
    ctx.strokeStyle = `rgba(120,40,10,${0.35 + 0.3 * f})`; ctx.lineWidth = 3; for (let k = -10; k < 12; k++) { ctx.beginPath(); ctx.moveTo(-80 + k * 18, -410); ctx.lineTo(-80 + k * 18 + 100, -204); ctx.stroke(); ctx.beginPath(); ctx.moveTo(80 - k * 18, -410); ctx.lineTo(80 - k * 18 - 100, -204); ctx.stroke(); }
    ctx.fillStyle = `rgba(90,160,255,${0.85 * f})`; ctx.shadowColor = '#5AA0FF'; ctx.shadowBlur = 30 * f; ctx.fillRect(-90, -222, 180, 18); ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(-84, -420, 16, 226);
    ctx.restore();
    ctx.strokeStyle = 'rgba(230,220,210,.35)'; ctx.lineWidth = 4; rr(ctx, -100, -420, 200, 226, 14); ctx.stroke();
    // top cap with the grill and the handle
    ctx.fillStyle = '#2B2626'; rr(ctx, -122, -458, 244, 42, 14); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.6)'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.arc(-88 + k * 22, -437, 6, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = '#3A3434'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-80, -458); ctx.quadraticCurveTo(0, -560, 80, -458); ctx.stroke();
    ctx.restore();
  }
  // a molecule of carbon monoxide: grey carbon + red oxygen
  function co(x, y, r, rot, a = 1) {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
    const ball = (bx, rad, c0, c1) => { const g = ctx.createRadialGradient(bx - rad * 0.35, -rad * 0.35, rad * 0.1, bx, 0, rad); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, 0, rad, 0, TAU); ctx.fill(); };
    ball(-r * 0.62, r, '#9C9AA6', '#2C2A33');
    ball(r * 0.7, r * 0.9, '#FF8F8F', '#A3142A');
    ctx.restore();
  }
  // a molecule of oxygen (two cyan atoms)
  function o2(x, y, r, rot, a = 1) {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
    for (const d of [-0.62, 0.62]) { const g = ctx.createRadialGradient(d * r - r * 0.3, -r * 0.3, 2, d * r, 0, r); g.addColorStop(0, '#E4FBFF'); g.addColorStop(1, '#2FA6D8'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d * r, 0, r, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  // the invisible gas: faint ghost ribbons rising from a point
  function wisps(x, y, lt, a, spread = 1, seed = 4) {
    const r = rng(seed); ctx.save(); ctx.filter = 'blur(10px)'; ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const ph = r() * TAU, sp = 0.6 + r() * 0.6, len = 500 + r() * 500, dx = (r() - 0.5) * 300 * spread;
      ctx.strokeStyle = `rgba(200,185,230,${a * (0.5 + r() * 0.5)})`; ctx.lineWidth = 26 + r() * 30; ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 1; k <= 12; k++) { const u = k / 12; ctx.lineTo(x + dx * u + Math.sin(lt * sp + ph + u * 5) * 60 * u, y - len * u); }
      ctx.stroke();
    }
    ctx.restore();
  }
  // a room wall with a night window and curtains (world coords)
  function wall(top, bottom, col0, col1, win) {
    const wg = ctx.createLinearGradient(0, top, 0, bottom); wg.addColorStop(0, col0); wg.addColorStop(1, col1); ctx.fillStyle = wg; ctx.fillRect(-500, top, 2100, bottom - top);
    ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let x = -500; x < 1600; x += 64) ctx.fillRect(x, top, 2, bottom - top);
    if (!win) return;
    const { x, y, w, h, open = 0, glass = 1 } = win;
    const sky = ctx.createLinearGradient(0, y, 0, y + h); sky.addColorStop(0, '#060A1E'); sky.addColorStop(1, '#1A2350'); ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
    const r = rng(7); ctx.fillStyle = '#fff'; for (let i = 0; i < 26; i++) { ctx.globalAlpha = 0.3 + r() * 0.6; ctx.fillRect(x + r() * w, y + r() * h * 0.6, 3, 3); } ctx.globalAlpha = 1;
    ctx.fillStyle = '#E8E4D8'; ctx.beginPath(); ctx.arc(x + w * 0.72, y + h * 0.22, 26, 0, TAU); ctx.fill();
    ctx.fillStyle = '#0A0D1A'; ctx.fillRect(x, y + h * 0.7, w, h * 0.3); // roofs outside
    ctx.fillStyle = 'rgba(255,214,150,.8)'; ctx.fillRect(x + w * 0.2, y + h * 0.78, 14, 18); ctx.fillRect(x + w * 0.6, y + h * 0.82, 14, 18);
    // the sliding sash (glass with a frame), moves right when it opens
    ctx.fillStyle = `rgba(150,190,230,${0.18 * glass})`; ctx.fillRect(x + open * w * 0.5, y, w * 0.5, h);
    ctx.fillStyle = '#C9C2B2'; ctx.fillRect(x - 16, y - 16, w + 32, 16); ctx.fillRect(x - 16, y + h, w + 32, 18); ctx.fillRect(x - 16, y, 16, h); ctx.fillRect(x + w, y, 16, h);
    ctx.fillRect(x + w * 0.5 - 6 + open * w * 0.5, y, 12, h); ctx.fillRect(x + open * w * 0.5, y + h / 2 - 5, w * 0.5, 10);
    ctx.fillStyle = '#5A2430'; ctx.beginPath(); ctx.moveTo(x - 60, y - 40); ctx.quadraticCurveTo(x - 10, y + h * 0.5, x - 50, y + h + 50); ctx.lineTo(x - 110, y + h + 50); ctx.lineTo(x - 110, y - 40); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + w + 60, y - 40); ctx.quadraticCurveTo(x + w + 10, y + h * 0.5, x + w + 50, y + h + 50); ctx.lineTo(x + w + 110, y + h + 50); ctx.lineTo(x + w + 110, y - 40); ctx.fill();
  }
  function floor(y, col) { ctx.fillStyle = col || '#1A1310'; ctx.fillRect(-500, y, 2100, 1400); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-500, y, 2100, 18); }
  function rug(x, y, w, h) {
    ctx.fillStyle = '#5A1A1C'; rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#C8A15A'; ctx.lineWidth = 6; rr(ctx, x + 26, y + 20, w - 52, h - 40, 10); ctx.stroke();
    ctx.fillStyle = 'rgba(200,161,90,.35)'; for (let k = 0; k < Math.floor((w - 120) / 110); k++) { const cx = x + 100 + k * 110, cy = y + h / 2; ctx.beginPath(); ctx.moveTo(cx - 40, cy); ctx.lineTo(cx, cy - 40); ctx.lineTo(cx + 40, cy); ctx.lineTo(cx, cy + 40); ctx.fill(); }
  }
  // a seated person (silhouette) facing right, holding the head; rim light from the right
  function seated(x, y, s, hold, rim) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#0B0908'; ctx.beginPath(); ctx.moveTo(-190, 520); ctx.lineTo(-175, 60); ctx.quadraticCurveTo(-150, -150, 0, -170); ctx.quadraticCurveTo(150, -150, 175, 60); ctx.lineTo(190, 520); ctx.fill();
    ctx.fillRect(-36, -260, 72, 110); ctx.beginPath(); ctx.ellipse(10, -330, 96, 116, 0.08 + 0.1 * hold, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(100, -345); ctx.lineTo(126, -305); ctx.lineTo(98, -296); ctx.fill();
    // the arm going up to the temple
    ctx.strokeStyle = '#0B0908'; ctx.lineWidth = 64; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(130, -60); ctx.lineTo(lerp(170, 200, hold), lerp(140, -120, hold)); ctx.lineTo(lerp(170, 110, hold), lerp(300, -300, hold)); ctx.stroke();
    ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(10, -330, 96, 116, 0.08 + 0.1 * hold, -1.3, 0.5); ctx.stroke();
    ctx.restore();
  }
  // a bed with a sleeper under a blanket, head on the left pillow
  function bed(x, y, lt, glowCol) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(380, 250, 470, 40, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3B2618'; rr(ctx, -90, -260, 60, 520, 14); ctx.fill(); // headboard
    ctx.fillStyle = '#4A3020'; rr(ctx, -40, 120, 860, 110, 14); ctx.fill(); ctx.fillRect(-20, 220, 30, 40); ctx.fillRect(780, 220, 30, 40);
    ctx.fillStyle = '#D8D2C8'; rr(ctx, -40, 40, 860, 96, 26); ctx.fill();
    ctx.fillStyle = '#ECE6DA'; ctx.beginPath(); ctx.ellipse(70, 10, 120, 54, -0.05, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2A1E1A'; ctx.beginPath(); ctx.ellipse(90, -34, 62, 70, 0.4, 0, TAU); ctx.fill(); // head
    const br = Math.sin(lt * 1.3) * 6;
    const bg = ctx.createLinearGradient(0, -90, 0, 140); bg.addColorStop(0, '#6E3B6E'); bg.addColorStop(1, '#3E1F44'); ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(150, 110); ctx.bezierCurveTo(160, -50 - br, 360, -90 - br, 520, -40 - br * 0.6); ctx.bezierCurveTo(680, -20, 800, 20, 830, 110); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = glowCol; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(380, -80 - br); ctx.bezierCurveTo(520, -50, 700, -10, 820, 90); ctx.stroke();
    ctx.restore();
  }
  // a tip card: number badge, icon, text
  function tip(q, n, icon, path, text, col = C.good, y = 590) {
    return rise(q, `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,14,12,.86);border:3px solid ${col};box-shadow:0 0 40px ${col}44">`
      + `<div style="flex:none;width:84px;height:84px;border-radius:50%;background:${col};color:#06110B;font-weight:900;font-size:56px;display:flex;align-items:center;justify-content:center">${num(n)}</div>`
      + `${iconSvg(icon, col, 70, 2.2, path)}<div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">${text}</div></div>`,
      `position:absolute;left:540px;top:${y}px;translate:-50% 0`);
  }

  // ---------------------------------------------------------------- 1. hook: a living room at night, the heater on
  function hook(lt, t) {
    ctx.fillStyle = '#07070D'; ctx.fillRect(0, 0, W, H);
    const k0 = { x: 540, y: 1040, z: 1.0 }, c = camera([k0, { t: 4.6, x: 540, y: 1100, z: 1.18 }], lt);
    withCam(camD(c, k0, 0.8), () => {
      wall(-400, 1460, '#121626', '#2A2230', { x: 90, y: 700, w: 300, h: 360 });
      // a framed picture and a shelf with a radio on the right wall
      ctx.fillStyle = '#6B4A2A'; rr(ctx, 650, 640, 280, 200, 8); ctx.fill(); ctx.fillStyle = '#2E3C3A'; ctx.fillRect(666, 656, 248, 168); ctx.fillStyle = '#4B6A52'; ctx.beginPath(); ctx.moveTo(666, 824); ctx.lineTo(760, 720); ctx.lineTo(840, 790); ctx.lineTo(914, 730); ctx.lineTo(914, 824); ctx.fill();
      ctx.fillStyle = '#3B2A1E'; ctx.fillRect(640, 1060, 320, 18); ctx.fillStyle = '#7A5A3A'; rr(ctx, 700, 990, 140, 70, 10); ctx.fill(); ctx.fillStyle = '#2A1E16'; ctx.beginPath(); ctx.arc(740, 1025, 22, 0, TAU); ctx.fill();
    });
    withCam(c, () => {
      floor(1460); rug(80, 1600, 920, 300);
      // a floor cushion (دوشك) along the left wall
      ctx.fillStyle = '#3A2A44'; rr(ctx, -120, 1470, 420, 120, 30); ctx.fill(); ctx.fillStyle = '#4A3656'; rr(ctx, -120, 1340, 360, 140, 40); ctx.fill();
      // the heater light on the floor and wall
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(560, 1500, 700, 'rgba(255,140,60,A)', 0.28); ctx.restore();
      heater(560, 1660, 1.0, 1, lt);
      wisps(560, 1180, lt, 0.16, 1.2, 4);
    });
    withCam(camD(c, k0, 1.6), () => { ctx.filter = 'blur(14px)'; ctx.fillStyle = '#3A2418'; rr(ctx, -120, 1640, 460, 40, 10); ctx.fill(); ctx.fillRect(-60, 1680, 26, 400); ctx.fillRect(280, 1680, 26, 400); ctx.fillStyle = 'rgba(220,240,255,.6)'; ctx.beginPath(); ctx.moveTo(150, 1560); ctx.quadraticCurveTo(158, 1600, 152, 1636); ctx.lineTo(196, 1636); ctx.quadraticCurveTo(190, 1600, 198, 1560); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#B2441E'; ctx.fillRect(156, 1585, 38, 48); ctx.filter = 'none'; });
    film(lt, true); scrim();
    return '';
  }

  // ---------------------------------------------------------------- 2. macro: the CO molecule rising from the flame
  function molecule(lt, t) {
    const k0 = { x: 540, y: 1080, z: 1.3 }, c = camera([k0, { t: 3, x: 540, y: 1040, z: 1.0 }], lt);
    const g = ctx.createRadialGradient(540, 1900, 100, 540, 1500, 1500); g.addColorStop(0, '#5A2208'); g.addColorStop(0.45, '#22100C'); g.addColorStop(1, '#08060C'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { bokeh(12, 18, 'rgba(255,150,70,A)', lt, 8); const r = rng(5); ctx.filter = 'blur(6px)'; for (let i = 0; i < 12; i++) co(r() * 1200 - 60, ((r() * 2200) - lt * 60 * (0.5 + r())) % 2200 + 100, 26 + r() * 20, lt * 0.4 + i, 0.5); ctx.filter = 'none'; });
    // the flame below (the inside of the heater)
    const fl = ctx.createLinearGradient(0, 1700, 0, H); fl.addColorStop(0, 'rgba(255,140,40,0)'); fl.addColorStop(1, 'rgba(255,170,60,.55)'); ctx.fillStyle = fl; ctx.fillRect(0, 1650, W, 300);
    const tc = at('L1:الكاربون'), q = E.spring(t - at('L1') + 0.15, 9, 0.7);
    withCam(c, () => { glow(540, 1080, 420, 'rgba(255,93,108,A)', 0.18); co(540, 1080 + (1 - q) * 300, 150 * q, -0.12 + Math.sin(lt * 0.8) * 0.06, 1); });
    withCam(camD(c, k0, 1.6), () => { const r = rng(9); ctx.filter = 'blur(12px)'; for (let i = 0; i < 3; i++) co(r() * 1100, ((r() * 2000) - lt * 120) % 2000 + 200, 90, lt * 0.3 + i, 0.6); ctx.filter = 'none'; });
    film(lt, false); scrim();
    const [cx, cy] = proj(c, 540 - 93, 1080 - 150), [ox, oy] = proj(c, 540 + 105, 1080 - 135);
    const ql = (t - tc) / 0.4;
    let html = '';
    if (ql > 0) html += `<svg style="position:absolute;inset:0;opacity:${clamp(ql * 3)}" width="${W}" height="${H}"><path d="M300 700 L${cx} ${cy}" stroke="#C9C7D2" stroke-width="3" fill="none"/><circle cx="${cx}" cy="${cy}" r="8" fill="#C9C7D2"/><path d="M790 700 L${ox} ${oy}" stroke="#FFB3B8" stroke-width="3" fill="none"/><circle cx="${ox}" cy="${oy}" r="8" fill="#FFB3B8"/></svg>`;
    html += label(300, 670, 'كاربون', '#E2E0EA', ql, 'c') + label(790, 670, 'أوكسجين', '#FFB3B8', (t - tc - 0.15) / 0.4, 'c');
    html += rise((t - tc - 0.25) / 0.45, num('CO'), `position:absolute;left:0;right:0;top:1360px;text-align:center;font-weight:900;font-size:230px;color:#fff;text-shadow:0 0 60px ${C.bad}AA,0 6px 20px rgba(0,0,0,.7)`);
    return html;
  }

  // ---------------------------------------------------------------- 3. the courtyard: four things that burn
  const BRICK = layer(2600, 1100, g => { const r = rng(3); g.fillStyle = '#3A2C26'; g.fillRect(0, 0, 2600, 1100); for (let y = 0; y < 1100; y += 46) for (let x = (y / 46 % 2) * 50; x < 2600; x += 100) { g.fillStyle = `rgba(${120 + r() * 40},${85 + r() * 25},${60 + r() * 20},.55)`; g.fillRect(x + 3, y + 3, 94, 40); } });
  function gasHeater(x, y, lt, on) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(60, 4, 260, 24, 0, 0, TAU); ctx.fill();
    const bg = ctx.createLinearGradient(-150, 0, 150, 0); bg.addColorStop(0, '#8A8F96'); bg.addColorStop(0.5, '#E4E6EA'); bg.addColorStop(1, '#7E838A'); ctx.fillStyle = bg; rr(ctx, -150, -430, 300, 430, 22); ctx.fill();
    for (let k = 0; k < 3; k++) { const f = on * (0.85 + 0.15 * Math.sin(lt * 7 + k)); const pg = ctx.createLinearGradient(0, -400, 0, -120); pg.addColorStop(0, `rgba(255,${90 + 40 * f},40,${0.4 + 0.6 * f})`); pg.addColorStop(1, `rgba(255,60,30,${0.3 + 0.6 * f})`); ctx.fillStyle = pg; rr(ctx, -120, -400 + k * 96, 240, 80, 8); ctx.fill(); ctx.strokeStyle = 'rgba(80,20,10,.5)'; ctx.lineWidth = 2; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-120 + i * 20, -400 + k * 96); ctx.lineTo(-120 + i * 20, -320 + k * 96); ctx.stroke(); } }
    glow(0, -260, 360, 'rgba(255,110,50,A)', 0.3 * on);
    // the blue gas cylinder beside it, with the hose
    const cg = ctx.createLinearGradient(190, 0, 330, 0); cg.addColorStop(0, '#173E8C'); cg.addColorStop(0.45, '#3F7BE8'); cg.addColorStop(1, '#14357A'); ctx.fillStyle = cg; rr(ctx, 190, -300, 140, 300, 50); ctx.fill();
    ctx.fillStyle = '#B8BCC4'; rr(ctx, 240, -340, 40, 44, 8); ctx.fill(); ctx.strokeStyle = '#1A1A1A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(260, -330); ctx.bezierCurveTo(240, -420, 160, -40, 150, -60); ctx.stroke();
    ctx.restore();
  }
  function brazier(x, y, lt) { // منقلة: a metal bowl on legs with glowing charcoal
    ctx.save(); ctx.translate(x, y);
    glow(0, -200, 380, 'rgba(255,90,30,A)', 0.35);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(0, 4, 200, 24, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2A2522'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-120, -150); ctx.lineTo(-160, 0); ctx.moveTo(120, -150); ctx.lineTo(160, 0); ctx.moveTo(0, -150); ctx.lineTo(0, 0); ctx.stroke();
    const r = rng(21);
    for (let i = 0; i < 26; i++) { const cx = (r() - 0.5) * 300, cy = -200 - r() * 70, s = 24 + r() * 22, h = 0.6 + 0.4 * Math.sin(lt * 3 + i); ctx.fillStyle = `rgb(${200 + 55 * h},${60 + 60 * h},${20})`; ctx.beginPath(); ctx.ellipse(cx, cy, s, s * 0.75, r() * 3, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(40,30,28,.75)'; ctx.beginPath(); ctx.ellipse(cx + s * 0.3, cy - s * 0.2, s * 0.6, s * 0.4, 0, 0, TAU); ctx.fill(); }
    const bg = ctx.createLinearGradient(0, -200, 0, -130); bg.addColorStop(0, '#5A524C'); bg.addColorStop(1, '#2A2522'); ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-200, -205); ctx.lineTo(200, -205); ctx.lineTo(150, -130); ctx.lineTo(-150, -130); ctx.closePath(); ctx.fill();
    const sr = rng(22); ctx.fillStyle = '#FFC070'; for (let i = 0; i < 10; i++) { const u = ((lt * 0.6 + sr()) % 1); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.arc((sr() - 0.5) * 240 + Math.sin(lt * 2 + i) * 20, -260 - u * 400, 4, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    ctx.restore();
  }
  function generator(x, y, lt, on) {
    ctx.save(); ctx.translate(x, y);
    const sh = on ? Math.sin(lt * 60) * 2 : 0; ctx.translate(sh, 0);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(0, 4, 260, 26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1C1C1E'; rr(ctx, -200, -250, 400, 230, 16); ctx.fill(); // engine block
    ctx.fillStyle = '#2E2E32'; ctx.beginPath(); ctx.arc(-80, -130, 70, 0, TAU); ctx.fill(); ctx.strokeStyle = '#4A4A50'; ctx.lineWidth = 6; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(-80, -130); ctx.lineTo(-80 + Math.cos(k / 8 * TAU + lt * 10 * on) * 62, -130 + Math.sin(k / 8 * TAU + lt * 10 * on) * 62); ctx.stroke(); }
    const tg = ctx.createLinearGradient(0, -330, 0, -250); tg.addColorStop(0, '#FFCC3A'); tg.addColorStop(1, '#C98A10'); ctx.fillStyle = tg; rr(ctx, -170, -330, 300, 86, 20); ctx.fill(); // fuel tank
    ctx.strokeStyle = '#E0A020'; ctx.lineWidth = 20; ctx.lineJoin = 'round'; rr(ctx, -230, -350, 460, 350, 24); ctx.stroke(); // the yellow frame
    if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, 70, -190, 56, 56);
    ctx.fillStyle = '#6A6A70'; rr(ctx, 160, -200, 90, 40, 10); ctx.fill(); // exhaust
    ctx.restore();
  }
  function fuels(lt, t) {
    const w = ['L2:نفط', 'L2:غاز', 'L2:فحم', 'L2:مولدة'].map(a => at(a) - at('L2'));
    const xs = [1500, 1000, 520, 20];
    const keys = [{ t: 0, x: 720, y: 1200, z: 0.55 }];
    xs.forEach((x, k) => keys.push({ t: Math.max(keys[keys.length - 1].t + 0.25, w[k] + 0.05), x, y: 1260, z: 1.08 }));
    const c = camera(keys, lt, E.inout), k0 = keys[0];
    ctx.fillStyle = '#05060E'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.85), () => {
      const sky = ctx.createLinearGradient(0, -300, 0, 600); sky.addColorStop(0, '#04050E'); sky.addColorStop(1, '#141A3A'); ctx.fillStyle = sky; ctx.fillRect(-1200, -600, 4400, 1300);
      ctx.drawImage(BRICK, -900, 500);
      ctx.fillStyle = '#251A14'; rr(ctx, 700, 760, 260, 440, 8); ctx.fill(); ctx.fillStyle = 'rgba(255,214,150,.65)'; ctx.fillRect(740, 800, 180, 140); // a lit window in the wall
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-900, 500, 2600, 30);
      ctx.fillStyle = '#4A3A30'; ctx.fillRect(-900, 470, 2600, 34); // the parapet cap
      ctx.fillStyle = '#B9BEC6'; rr(ctx, 1180, 340, 200, 130, 18); ctx.fill(); ctx.fillStyle = '#5A5E66'; ctx.fillRect(1205, 466, 14, 10); ctx.fillRect(1340, 466, 14, 10); // a water tank on the roof
      ctx.strokeStyle = '#0A0A10'; ctx.lineWidth = 5; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-900, 120 + k * 40); ctx.quadraticCurveTo(400, 300 + k * 50, 1700, 80 + k * 30); ctx.stroke(); } // the generator cables across the sky
    });
    withCam(c, () => {
      const fg = ctx.createLinearGradient(0, 1500, 0, 2500); fg.addColorStop(0, '#3A302A'); fg.addColorStop(1, '#16110E'); ctx.fillStyle = fg; ctx.fillRect(-1200, 1500, 4400, 1200); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { const y = 1500 + Math.pow(i / 8, 1.6) * 1000; ctx.beginPath(); ctx.moveTo(-1200, y); ctx.lineTo(3200, y); ctx.stroke(); } for (let i = -20; i < 30; i++) { ctx.beginPath(); ctx.moveTo(i * 140, 1500); ctx.lineTo(i * 140 + (i * 140 - 780) * 1.2, 2500); ctx.stroke(); }
      ctx.save(); ctx.globalCompositeOperation = 'screen'; [[xs[0], 'rgba(255,150,60,A)'], [xs[1] - 60, 'rgba(255,110,50,A)'], [xs[2], 'rgba(255,90,30,A)']].forEach(([x, col]) => { ctx.save(); ctx.translate(x, 1640); ctx.scale(1, 0.35); glow(0, 0, 420, col, 0.35); ctx.restore(); }); ctx.restore();
      heater(xs[0], 1500, 0.85, 1, lt); gasHeater(xs[1] - 60, 1500, lt, 1); brazier(xs[2], 1500, lt); generator(xs[3], 1500, lt, 1);
      // exhaust smoke from the generator
      const sr = rng(30); for (let i = 0; i < 8; i++) { const u = (lt * 0.5 + sr()) % 1; ctx.fillStyle = `rgba(150,150,160,${0.25 * (1 - u)})`; ctx.beginPath(); ctx.arc(xs[3] + 250 + u * 180, 1310 - u * 300, 30 + u * 70, 0, TAU); ctx.fill(); }
      // CO molecules start rising from each one on its word
      xs.forEach((x, k) => { const st = w[k] - 0.1; if (lt < st) return; const mr = rng(40 + k); for (let i = 0; i < 6; i++) { const u = ((lt - st) * 0.35 + i / 6) % 1, a = clamp((lt - st) * 3) * (1 - u); co(x + (k === 3 ? 260 : 0) + (mr() - 0.5) * 200 + Math.sin(lt + i) * 30, 1080 - u * 650, 24, lt + i, a); } });
    });
    film(lt, false); scrim();
    let html = '';
    ['نفط', 'غاز', 'فحم', 'مولدة'].forEach((s, k) => { const [sx, sy] = proj(c, xs[k], 1640); if (Math.abs(sx - 540) > 330 || lt < w[k]) return; const [, sy2] = proj(c, xs[k], 1570); html += label(sx, Math.min(1660, sy2), s, C.heat, (lt - w[k]) / 0.35, 'c'); });
    return html;
  }

  // ---------------------------------------------------------------- 4. inside the blood: CO takes the oxygen's seat
  function rbc(x, y, r, a = 1) {
    ctx.save(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#FF6A6A'); g.addColorStop(1, '#9A0E1E'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.92, 0, 0, TAU); ctx.fill();
    const d = ctx.createRadialGradient(x, y, 0, x, y, r * 0.55); d.addColorStop(0, 'rgba(90,0,14,.55)'); d.addColorStop(1, 'rgba(90,0,14,0)'); ctx.fillStyle = d; ctx.beginPath(); ctx.ellipse(x, y, r * 0.55, r * 0.5, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,190,190,.4)'; ctx.lineWidth = r * 0.04; ctx.beginPath(); ctx.ellipse(x, y, r * 0.95, r * 0.87, 0, 3.6, 5.4); ctx.stroke();
    ctx.restore();
  }
  function blood(lt, t) {
    const k0 = { x: 540, y: 1150, z: 1.0 }, c = camera([k0, { t: 3.6, x: 560, y: 1120, z: 1.15 }], lt);
    const g = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1300); g.addColorStop(0, '#4A0A16'); g.addColorStop(1, '#14030A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.45), () => { const r = rng(8); ctx.filter = 'blur(9px)'; for (let i = 0; i < 14; i++) rbc(((r() * 1600) + lt * 90) % 1600 - 260, 560 + r() * 1300, 60 + r() * 40, 0.55); ctx.filter = 'none'; });
    // the vessel walls
    withCam(camD(c, k0, 0.9), () => { const wg = ctx.createLinearGradient(0, 520, 0, 700); wg.addColorStop(0, '#8A2434'); wg.addColorStop(1, 'rgba(138,36,52,0)'); ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(-300, 400); for (let x = -300; x <= 1400; x += 50) ctx.lineTo(x, 640 + Math.sin(x * 0.006 + 1) * 40); ctx.lineTo(1400, 400); ctx.fill();
      const wb = ctx.createLinearGradient(0, 1800, 0, 1600); wb.addColorStop(0, '#8A2434'); wb.addColorStop(1, 'rgba(138,36,52,0)'); ctx.fillStyle = wb; ctx.beginPath(); ctx.moveTo(-300, 2200); for (let x = -300; x <= 1400; x += 50) ctx.lineTo(x, 1660 + Math.sin(x * 0.007) * 40); ctx.lineTo(1400, 2200); ctx.fill(); });
    const tA = at('L3:ياخذ') - 0.1, rel = clamp((t - tA) / 1.4);
    const slots = [[-120, -95], [120, -95], [-120, 95], [120, 95]];
    const X = 540 + Math.sin(lt * 0.9) * 12, Y = 1160;
    withCam(c, () => {
      rbc(X, Y, 240);
      slots.forEach(([dx, dy], k) => {
        const u = clamp((t - tA - k * 0.22) / 0.55);
        // the oxygen leaves, the CO arrives from the right and sits
        o2(X + dx + E.in(u) * (dx > 0 ? 160 : -160), Y + dy - E.in(u) * 320, 34, 0.4 + k, 1 - u);
        if (t > tA - 0.6 + k * 0.22) { const v = E.out(clamp((t - tA + 0.6 - k * 0.22) / 0.8)); co(lerp(1500, X + dx, v), lerp(Y + dy - 200, Y + dy, v), 32, -0.4 + k * 0.3, clamp(v * 2)); }
      });
    });
    withCam(camD(c, k0, 1.7), () => { ctx.filter = 'blur(14px)'; rbc(((lt * 260) % 1700) - 300, 1680, 160, 0.7); rbc(((lt * 200 + 900) % 1700) - 300, 650, 130, 0.6); ctx.filter = 'none'; });
    film(lt, false); scrim();
    const [ax, ay] = proj(c, X + 120 + 30, Y - 95 - 30);
    let html = '';
    const q1 = (t - at('L3') - 0.2) / 0.4, q2 = (t - tA - 0.4) / 0.4;
    if (q1 > 0 && rel < 0.5) html += `<svg style="position:absolute;inset:0;opacity:${clamp(q1 * 3) * (1 - clamp(rel * 2))}" width="${W}" height="${H}"><path d="M760 700 L${ax} ${ay}" stroke="${C.cool}" stroke-width="3" fill="none"/><circle cx="${ax}" cy="${ay}" r="8" fill="${C.cool}"/></svg>`;
    html += `<div style="opacity:${1 - clamp(rel * 2)}">${label(760, 670, 'أوكسجين', C.cool, q1, 'c')}</div>`;
    html += rise(q2, `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:14px 40px;border-radius:40px;background:rgba(20,4,10,.86);border:3px solid ${C.bad}"><span style="font-weight:900;font-size:72px;color:${C.bad}">${num('CO')}</span>${iconSvg('swap', '#fff', 64, 2.4)}<span style="font-weight:900;font-size:64px;color:${C.cool};text-decoration:line-through;text-decoration-thickness:6px">أوكسجين</span></div>`, 'position:absolute;left:540px;top:1470px;translate:-50% 0');
    return html;
  }

  // ---------------------------------------------------------------- 5. symptoms: the room spins
  function symptoms(lt, t) {
    const k0 = { x: 560, y: 1150, z: 1.25 }, c = camera([k0, { t: 3.4, x: 540, y: 1180, z: 1.0 }], lt);
    const ts = at('L4:صداع'), td = at('L4:ودوخة'), tn = at('L4:ولوعة');
    const sway = clamp((t - td) / 0.6) * Math.sin(lt * 2.2) * 0.035;
    ctx.fillStyle = '#0B0A12'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(540, 1100); ctx.rotate(sway); ctx.translate(-540, -1100);
    withCam(camD(c, k0, 0.8), () => { wall(-400, 1440, '#1C1A24', '#30283A'); });
    withCam(c, () => {
      floor(1440); rug(-40, 1560, 1000, 300);
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(900, 1400, 600, 'rgba(255,140,60,A)', 0.25); ctx.restore();
      heater(800, 1660, 0.62, 1, lt);
      ctx.fillStyle = '#3A2A44'; rr(ctx, 60, 1660, 560, 150, 30); ctx.fill();
      seated(330, 1520, 0.95, E.out(clamp((t - ts + 0.3) / 0.5)), 'rgba(255,190,130,.8)');
      // headache: a red pulse at the temple; dizziness: rings around the head
      const pu = clamp((t - ts) / 0.3) * (0.5 + 0.5 * Math.sin(lt * 7));
      glow(430, 1190, 160, 'rgba(255,93,108,A)', 0.5 * pu);
      const dz = clamp((t - td) / 0.4); if (dz > 0) { ctx.strokeStyle = `rgba(255,209,102,${0.7 * dz})`; ctx.lineWidth = 6; for (let k = 0; k < 3; k++) { const a0 = lt * 3 + k * TAU / 3; ctx.beginPath(); ctx.ellipse(345, 1060, 170, 46, 0, a0, a0 + 1.2); ctx.stroke(); } }
    });
    ctx.restore();
    const nz = clamp((t - tn) / 0.5); if (nz > 0) { ctx.fillStyle = `rgba(120,160,40,${0.12 * nz})`; ctx.fillRect(0, 0, W, H); }
    ctx.filter = 'none'; film(lt, true); scrim();
    const it = [['head', null, 'صداع', ts, 830], ['', SPIRAL, 'دوخة', td, 540], ['sick', null, 'لوعة', tn, 250]];
    let html = '';
    it.forEach(([ic, p, tx, a, x]) => { html += rise((t - a) / 0.4, `<div style="width:140px;height:140px;border-radius:50%;background:rgba(20,8,12,.85);border:4px solid ${C.bad};display:flex;align-items:center;justify-content:center;margin:0 auto">${iconSvg(ic, C.bad, 80, 2.2, p)}</div><div style="direction:rtl;font-weight:800;font-size:46px;color:#fff;margin-top:12px;text-shadow:0 3px 12px rgba(0,0,0,.8)">${tx}</div>`, `position:absolute;left:${x - 130}px;top:580px;width:260px;text-align:center`); });
    return html;
  }

  // ---------------------------------------------------------------- 6. the danger: a closed bedroom at night fills with gas
  function bedroom(lt, t, mode) { // mode 'gas' (scene 6) or 'off' (tip 1)
    const isGas = mode === 'gas';
    const k0 = isGas ? { x: 540, y: 1100, z: 1.0 } : { x: 600, y: 1150, z: 1.0 };
    const c = isGas ? camera([k0, { t: 4.5, x: 590, y: 1200, z: 1.22 }], lt) : camera([k0, { t: 3, x: 700, y: 1300, z: 1.25 }], lt);
    const off = isGas ? 0 : E.inout(clamp((t - at('L7:شغالة') - 0.1) / 0.9));
    const fl = 1 - off;
    ctx.fillStyle = '#05060E'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.8), () => {
      wall(-400, 1400, '#0E1226', '#1C1A30', { x: 600, y: 780, w: 320, h: 360 });
      // a closed door on the left with a towel under it
      ctx.fillStyle = '#3A2618'; rr(ctx, 40, 640, 300, 760, 6); ctx.fill(); ctx.fillStyle = '#4A321F'; rr(ctx, 70, 680, 240, 300, 6); ctx.fill(); rr(ctx, 70, 1010, 240, 340, 6); ctx.fill(); ctx.fillStyle = '#C9B060'; ctx.beginPath(); ctx.arc(300, 1040, 12, 0, TAU); ctx.fill();
    });
    withCam(c, () => {
      floor(1400, '#151018');
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(820, 1560, 650, 'rgba(255,140,60,A)', 0.32 * fl); ctx.restore();
      bed(180, 1330, lt, `rgba(255,170,110,${0.5 * fl + 0.1})`);
      heater(820, 1730, 0.55, fl, lt);
      if (!isGas) { // the cold blue of the night replaces the orange as the heater goes off
        ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(780, 760, 700, 'rgba(120,170,255,A)', 0.16 * off); ctx.restore();
      }
    });
    if (isGas) { // the gas fills the room from the top down; it gets heavier as the line goes on
      const lvl = E.inout(clamp(lt / 4.2)), d = at('L5:تختنق');
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = 'blur(24px)';
      const r = rng(13); for (let i = 0; i < 16; i++) { const y = 500 + r() * 1300 * lvl, x = ((r() * 1400) + lt * 30 * (r() - 0.5)) % 1400 - 160; ctx.fillStyle = `rgba(180,150,220,${0.08 + 0.06 * lvl})`; ctx.beginPath(); ctx.ellipse(x, y, 260, 90, 0, 0, TAU); ctx.fill(); }
      ctx.restore();
      const pa = clamp((t - d) / 0.4) * (0.25 + 0.15 * Math.sin(lt * 6));
      const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.72); vg.addColorStop(0, 'rgba(255,0,40,0)'); vg.addColorStop(1, `rgba(255,30,60,${pa})`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    }
    film(lt, false); scrim();
    if (isGas) { const [hx, hy] = proj(c, 270, 1290); const q = (t - at('L5:نايم')) / 0.4; return (q > 0 ? `<svg style="position:absolute;inset:0;opacity:${clamp(q * 3)}" width="${W}" height="${H}"><path d="M300 720 L${hx} ${hy}" stroke="${C.bad}" stroke-width="3"/><circle cx="${hx}" cy="${hy}" r="8" fill="${C.bad}"/></svg>` : '') + label(300, 690, 'نايم', C.bad, q, 'c'); }
    return tip((t - at('L7') - 0.1) / 0.45, '1', 'moon', MOON, 'طفي الصوبة قبل النوم', C.good);
  }

  // ---------------------------------------------------------------- 7. the house from outside: protect it
  const HOUSES = layer(2000, 900, g => { const r = rng(11); let x = 0; while (x < 2000) { const w = 220 + r() * 200, h = 260 + r() * 300; g.fillStyle = '#0B0F22'; g.fillRect(x, 900 - h, w, h); for (let wy = 900 - h + 40; wy < 860; wy += 80) for (let wx = x + 30; wx < x + w - 40; wx += 70) if (r() < 0.35) { g.fillStyle = 'rgba(255,214,150,.75)'; g.fillRect(wx, wy, 26, 34); } g.fillStyle = '#0B0F22'; if (r() < 0.5) { g.fillRect(x + w * 0.3, 900 - h - 60, 70, 60); } x += w + 10; } });
  function house(lt, t) {
    const k0 = { x: 540, y: 1150, z: 1.35 }, c = camera([k0, { t: 3.2, x: 540, y: 1050, z: 1.0 }], lt);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#03040C'); g.addColorStop(0.6, '#121838'); g.addColorStop(1, '#1C1A34'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const r = rng(2); ctx.fillStyle = '#fff'; for (let i = 0; i < 80; i++) { ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(lt + i)); ctx.fillRect(r() * W, r() * 800, 2, 2); } ctx.globalAlpha = 1;
    withCam(camD(c, k0, 0.5), () => ctx.drawImage(HOUSES, -460, 650));
    withCam(c, () => {
      // the house: two floors, flat roof with a water tank, lit windows, a palm
      ctx.fillStyle = '#2E2620'; ctx.fillRect(-400, 1640, 1900, 600);
      const hg = ctx.createLinearGradient(220, 0, 860, 0); hg.addColorStop(0, '#4A3C30'); hg.addColorStop(1, '#2E251E'); ctx.fillStyle = hg; ctx.fillRect(220, 900, 640, 740);
      ctx.fillStyle = '#3A3028'; ctx.fillRect(200, 880, 680, 30);
      ctx.fillStyle = '#C9CCD2'; rr(ctx, 700, 790, 120, 90, 14); ctx.fill(); ctx.fillStyle = '#5A5E66'; ctx.fillRect(720, 880, 10, 20); ctx.fillRect(790, 880, 10, 20);
      [[280, 980], [560, 980], [280, 1260], [560, 1260]].forEach(([x, y], k) => { const lit = k !== 1; ctx.fillStyle = lit ? 'rgba(255,200,120,.92)' : '#141826'; ctx.fillRect(x, y, 200, 180); if (lit) glow(x + 100, y + 90, 220, 'rgba(255,190,110,A)', 0.25); ctx.fillStyle = '#2A2018'; ctx.fillRect(x + 96, y, 8, 180); ctx.fillRect(x, y + 86, 200, 8); });
      ctx.fillStyle = '#5A3A22'; rr(ctx, 470, 1460, 140, 180, 6); ctx.fill();
      ctx.fillStyle = '#4A4440'; ctx.fillRect(-400, 1636, 1900, 16); // the kerb
      ctx.fillStyle = '#15151C'; ctx.fillRect(1010, 1000, 14, 640); ctx.fillRect(1010, 1000, 80, 12); glow(1080, 1030, 260, 'rgba(255,200,120,A)', 0.35); ctx.fillStyle = '#FFD9A0'; ctx.fillRect(1060, 1010, 40, 14); // a street lamp
      ctx.fillStyle = '#0C0E16'; rr(ctx, 930, 1540, 330, 90, 30); ctx.fill(); rr(ctx, 990, 1480, 200, 80, 30); ctx.fill(); ctx.fillStyle = '#05060A'; ctx.beginPath(); ctx.arc(990, 1630, 30, 0, TAU); ctx.arc(1190, 1630, 30, 0, TAU); ctx.fill(); // a parked car
      // the green shield outline draws around the house on "تحمي"
      const q = E.out(clamp((t - at('L6:تحمي') + 0.1) / 0.9));
      if (q > 0) { ctx.save(); ctx.strokeStyle = C.good; ctx.lineWidth = 10; ctx.shadowColor = C.good; ctx.shadowBlur = 30; ctx.lineCap = 'round'; ctx.setLineDash([2200 * q, 3000]);
        ctx.beginPath(); ctx.moveTo(540, 620); ctx.lineTo(900, 740); ctx.lineTo(900, 1300); ctx.quadraticCurveTo(880, 1620, 540, 1720); ctx.quadraticCurveTo(200, 1620, 180, 1300); ctx.lineTo(180, 740); ctx.closePath(); ctx.stroke(); ctx.restore(); }
    });
    // light rain
    const rr2 = rng(5); ctx.strokeStyle = 'rgba(180,200,255,.25)'; ctx.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = rr2() * W, y = (rr2() * H + lt * 1400) % H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 40); ctx.stroke(); }
    film(lt, false); scrim();
    return '';
  }

  // ---------------------------------------------------------------- 9. tip 2: the window opens, the generator and the brazier stay outside
  function windowTip(lt, t) {
    const k0 = { x: 540, y: 1080, z: 1.15 }, c = camera([k0, { t: 4, x: 540, y: 1060, z: 1.0 }], lt);
    const op = E.inout(clamp((t - at('L8:الشباك') + 0.1) / 0.8));
    ctx.fillStyle = '#04060E'; ctx.fillRect(0, 0, W, H);
    // outside: the yard at night, the generator and the brazier far from the house
    withCam(camD(c, k0, 0.55), () => {
      const sky = ctx.createLinearGradient(0, 500, 0, 1300); sky.addColorStop(0, '#060A1E'); sky.addColorStop(1, '#1A2350'); ctx.fillStyle = sky; ctx.fillRect(-300, 300, 1700, 1100);
      ctx.drawImage(BRICK, -600, 1180, 2600, 600);
      ctx.fillStyle = '#211A16'; ctx.fillRect(-600, 1420, 2400, 600);
      ctx.save(); ctx.translate(330, 1440); ctx.scale(0.55, 0.55); generator(0, 0, lt, 1); ctx.restore();
      ctx.save(); ctx.translate(760, 1440); ctx.scale(0.55, 0.55); brazier(0, 0, lt); ctx.restore();
      const sr = rng(31); for (let i = 0; i < 6; i++) { const u = (lt * 0.5 + sr()) % 1; ctx.fillStyle = `rgba(150,150,160,${0.22 * (1 - u)})`; ctx.beginPath(); ctx.arc(470 + u * 120, 1340 - u * 220, 18 + u * 40, 0, TAU); ctx.fill(); }
    });
    // inside: the wall with a big window opening onto the yard
    withCam(c, () => {
      const x = 170, y = 920, w = 740, h = 700;
      ctx.save(); ctx.beginPath(); ctx.rect(-500, -400, 2100, 2800); ctx.rect(x + w, y, -w, h); ctx.fillStyle = '#22202E'; ctx.fill('evenodd'); ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let xx = -500; xx < 1600; xx += 64) { if (xx > x && xx < x + w) continue; ctx.fillRect(xx, -400, 2, 2800); }
      ctx.fillStyle = 'rgba(160,200,240,.14)'; ctx.fillRect(x + w * 0.5 * op, y, w * 0.5, h);
      ctx.fillStyle = '#CFC8B8'; ctx.fillRect(x - 24, y - 24, w + 48, 24); ctx.fillRect(x - 24, y + h, w + 48, 30); ctx.fillRect(x - 24, y, 24, h); ctx.fillRect(x + w, y, 24, h);
      ctx.fillRect(x + w * 0.5 - 8 + w * 0.5 * op, y, 16, h); ctx.fillRect(x + w * 0.5 * op, y + h / 2 - 6, w * 0.5, 12);
      ctx.fillStyle = '#5A2430'; ctx.beginPath(); ctx.moveTo(x - 50, y - 60); ctx.quadraticCurveTo(x - 10 - 30 * op, y + h * 0.5, x - 40, y + h + 60); ctx.lineTo(x - 140, y + h + 60); ctx.lineTo(x - 140, y - 60); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + w + 50, y - 60); ctx.quadraticCurveTo(x + w + 10, y + h * 0.5, x + w + 40, y + h + 60); ctx.lineTo(x + w + 140, y + h + 60); ctx.lineTo(x + w + 140, y - 60); ctx.fill();
      ctx.fillStyle = '#8A7A5A'; ctx.fillRect(x - 160, y - 72, w + 320, 12);
      // the sill with an istikan of tea
      ctx.fillStyle = '#D8D0C0'; rr(ctx, x - 50, y + h + 24, w + 100, 26, 6); ctx.fill();
      ctx.fillStyle = 'rgba(220,240,255,.6)'; ctx.beginPath(); ctx.moveTo(x + 560, y + h - 50); ctx.quadraticCurveTo(x + 568, y + h - 10, x + 562, y + h + 22); ctx.lineTo(x + 606, y + h + 22); ctx.quadraticCurveTo(x + 600, y + h - 10, x + 608, y + h - 50); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#B2441E'; ctx.fillRect(x + 566, y + h - 26, 38, 46);
      // cold air flows in
      if (op > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.strokeStyle = `rgba(127,224,255,${0.45 * op})`; ctx.lineWidth = 5; ctx.lineCap = 'round'; const ar = rng(17);
        for (let i = 0; i < 14; i++) { const y0 = y + 80 + ar() * (h - 160), u = (lt * 0.8 + ar()) % 1, x0 = x + w * 0.75 - u * 700; ctx.globalAlpha = Math.sin(u * Math.PI); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 - 60, y0 - 20, x0 - 120, y0 + 20, x0 - 200, y0); ctx.stroke(); } ctx.restore(); }
    });
    film(lt, false); scrim();
    return tip((t - at('L8') - 0.1) / 0.45, '2', '', WIND, 'افتح الشباك شوية، والمولدة برا', C.cool);
  }

  // ---------------------------------------------------------------- 10. tip 3: out to the fresh air, call the ambulance
  function door(lt, t) {
    const k0 = { x: 540, y: 1100, z: 1.0 }, c = camera([k0, { t: 4.5, x: 540, y: 1080, z: 1.22 }], lt);
    const op = E.inout(clamp((t - at('L9:اطلعوا') + 0.2) / 0.7)), tc = at('L9:بالإسعاف');
    ctx.fillStyle = '#05060E'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the night outside through the doorway
      const dx = 300, dy = 760, dw = 480, dh = 900;
      const sky = ctx.createLinearGradient(0, dy, 0, dy + dh); sky.addColorStop(0, '#0A1030'); sky.addColorStop(1, '#22305A'); ctx.fillStyle = sky; ctx.fillRect(dx, dy, dw, dh);
      ctx.drawImage(HOUSES, dx - 300, dy + 300, 1200, 540);
      ctx.fillStyle = '#1C2236'; ctx.fillRect(dx, dy + 820, dw, dh - 820);
      ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(dx + dw / 2, dy + 500, 600, 'rgba(127,224,255,A)', 0.25 * op); ctx.restore();
      // the walls of the hall, warm
      ctx.save(); ctx.beginPath(); ctx.rect(-500, -400, 2100, 2800); ctx.rect(dx + dw, dy, -dw, dh); const wg = ctx.createLinearGradient(0, 0, 0, 1700); wg.addColorStop(0, '#1E1820'); wg.addColorStop(1, '#3A2C28'); ctx.fillStyle = wg; ctx.fill('evenodd'); ctx.restore();
      ctx.fillStyle = '#1A130F'; ctx.fillRect(-500, dy + dh, 2100, 800);
      ctx.fillStyle = '#C9C2B2'; ctx.fillRect(dx - 24, dy - 24, dw + 48, 24); ctx.fillRect(dx - 24, dy, 24, dh); ctx.fillRect(dx + dw, dy, 24, dh);
      // the door swings open (inward to the left): its visible width shrinks
      const dwid = dw * (1 - 0.82 * op); ctx.fillStyle = '#5A3A22'; ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + dwid, dy + 40 * op); ctx.lineTo(dx + dwid, dy + dh - 40 * op); ctx.lineTo(dx, dy + dh); ctx.fill();
      ctx.fillStyle = '#C9B060'; ctx.beginPath(); ctx.arc(dx + dwid - 40 * (1 - op), dy + dh * 0.52, 14, 0, TAU); ctx.fill();
      // two people stepping out (silhouettes against the cold light)
      const sp = clamp((t - at('L9:اطلعوا')) / 1.5);
      [[560, 0.8], [690, 0.7]].forEach(([x, s], k) => { const yy = dy + dh - 20; ctx.save(); ctx.translate(x - sp * 20, yy); ctx.scale(s * (1 - 0.3 * sp), s * (1 - 0.3 * sp)); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 0, 130, 20, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#07080E'; ctx.fillRect(-70, -200, 50, 200); ctx.fillRect(20, -200, 50, 200); ctx.translate(0, -180); ctx.beginPath(); ctx.ellipse(0, -560, 70, 84, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-110, -380); ctx.quadraticCurveTo(-90, -470, 0, -475); ctx.quadraticCurveTo(90, -470, 110, -380); ctx.lineTo(120, 0); ctx.fill(); ctx.restore(); });
    });
    // the phone in the hand (foreground), calling the ambulance
    const pq = E.spring(t - tc + 0.4, 10, 0.75);
    if (pq > 0) { ctx.save(); ctx.translate(280, 1700 - 380 * pq); ctx.rotate(-0.12);
      ctx.strokeStyle = '#0A0B12'; ctx.lineWidth = 120; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-200, 700); ctx.lineTo(-20, 120); ctx.stroke();
      rr(ctx, -110, -200, 220, 420, 30); ctx.fillStyle = '#10141E'; ctx.fill(); rr(ctx, -96, -184, 192, 388, 22); const sg = ctx.createLinearGradient(0, -184, 0, 204); sg.addColorStop(0, '#2A0A10'); sg.addColorStop(1, '#5A1420'); ctx.fillStyle = sg; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(-14, -120, 28, 90); ctx.fillRect(-45, -89, 90, 28);
      ctx.fillStyle = C.good; ctx.beginPath(); ctx.arc(0, 110, 46, 0, TAU); ctx.fill(); ctx.save(); ctx.translate(-26, 84); ctx.scale(2.2, 2.2); ctx.fillStyle = '#06110B'; ctx.fill(new Path2D(CALL)); ctx.restore();
      const pr = (lt * 1.4) % 1; ctx.strokeStyle = `rgba(124,242,154,${1 - pr})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 110, 46 + pr * 50, 0, TAU); ctx.stroke();
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, 60, 150, 34, 34);
      ctx.restore(); }
    film(lt, false); scrim();
    return tip((t - at('L9:اطلعوا') - 0.1) / 0.45, '3', '', DOOR, 'اطلع للهوا واتصل بالإسعاف', C.good);
  }

  // ---------------------------------------------------------------- 11. Baghdad at night by the Tigris, the end card
  const SKY_FAR = layer(W + 300, 700, g => { const r = rng(9); let x = -40; g.fillStyle = 'rgba(30,24,70,.9)'; while (x < W + 300) { const w = 60 + r() * 110, h = 80 + r() * 220; g.fillRect(x, 700 - h, w, h); x += w + 4; } });
  const CITY = layer(W + 300, 700, g => {
    const r = rng(4); let x = -20, k = 0;
    while (x < W + 300) {
      const w = 70 + r() * 130, h = 120 + r() * 280; g.fillStyle = '#0B1124'; g.fillRect(x, 700 - h, w, h);
      for (let wy = 700 - h + 22; wy < 690; wy += 46) for (let wx = x + 14; wx < x + w - 24; wx += 34) if (r() < 0.32) { g.fillStyle = r() < 0.8 ? 'rgba(255,214,150,.85)' : 'rgba(170,210,255,.8)'; g.fillRect(wx, wy, 16, 22); }
      g.fillStyle = '#0B1124';
      if (k === 3) { g.beginPath(); g.ellipse(x + w / 2, 700 - h, w * 0.42, w * 0.5, 0, Math.PI, 0); g.fill(); g.fillRect(x + w + 10, 700 - h - 220, 22, h + 220); g.fillRect(x + w + 2, 700 - h - 160, 38, 10); }
      if (k === 6) { g.fillRect(x + w / 2 - 14, 120, 28, 580); g.beginPath(); g.ellipse(x + w / 2, 150, 46, 40, 0, 0, TAU); g.fill(); g.fillRect(x + w / 2 - 3, 40, 6, 80); g.fillStyle = 'rgba(255,80,90,.9)'; g.beginPath(); g.arc(x + w / 2, 42, 6, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,214,150,.8)'; for (let i = 0; i < 8; i++) g.fillRect(x + w / 2 - 38 + i * 10, 150, 5, 8); g.fillStyle = '#0B1124'; }
      if (k % 4 === 1) { const px = x + w + 3; g.strokeStyle = '#0B1124'; g.lineWidth = 7; g.beginPath(); g.moveTo(px, 700); g.quadraticCurveTo(px + 8, 560, px + 4, 470); g.stroke(); for (let i = 0; i < 8; i++) { g.save(); g.translate(px + 4, 470); g.rotate(-2.8 + i * 0.5); g.beginPath(); g.ellipse(36, 0, 40, 7, 0, 0, TAU); g.fill(); g.restore(); } }
      x += w + 6; k++;
    }
  });
  function city(lt, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05030E'); g.addColorStop(0.55, '#1A1140'); g.addColorStop(1, '#2C1A4A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const r = rng(2); ctx.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(lt + i)); ctx.fillRect(r() * W, r() * 900, 2, 2); } ctx.globalAlpha = 1;
    const y = lerp(1320, 1260, E.out(clamp(lt / 4)));
    ctx.drawImage(SKY_FAR, -150 - lt * 2.5, y - 120 + (1320 - y) * 0.5);
    ctx.drawImage(CITY, -150 - lt * 6, y);
    const ry = y + 700; ctx.fillStyle = '#0A0E24'; ctx.fillRect(0, ry, W, H - ry);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const rr2 = rng(31);
    for (let i = 0; i < 60; i++) { const x = rr2() * W, w = 10 + rr2() * 40, col = rr2() < 0.8 ? 'rgba(255,214,150,' : 'rgba(170,210,255,'; ctx.fillStyle = col + (0.15 + rr2() * 0.25) + ')'; ctx.fillRect(x + Math.sin(lt * 2 + i) * 6, ry + 10 + rr2() * 200, w, 4); }
    ctx.restore();
    dim(0.25); film(lt, false);
    return CINE.endCard((t - at('L10:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 560, y: 1290 }, draw: molecule },
    { from: 'L2', enter: { type: 'pull', x: 950, y: 960 }, draw: fuels },
    { from: 'L3', enter: { type: 'zoom', x: 810, y: 720 }, draw: blood },
    { from: 'L4', enter: { type: 'whipL' }, draw: symptoms },
    { from: 'L5', enter: { type: 'dip' }, draw: (lt, t) => bedroom(lt, t, 'gas') },
    { from: 'L6', enter: { type: 'pull', x: 700, y: 850 }, draw: house },
    { from: 'L7', enter: { type: 'iris', x: 760, y: 1230 }, draw: (lt, t) => bedroom(lt, t, 'off') },
    { from: 'L8', enter: { type: 'whipR' }, draw: windowTip },
    { from: 'L9', enter: { type: 'cut' }, draw: door },
    { from: 'L10', enter: { type: 'reveal', x: 540, y: 1100, color: 'rgba(192,139,255,A)' }, draw: city }
  ];
})();
