// Reel: the tile floor feels colder than the rug although both are at room temperature: tile conducts heat out of the foot much
// faster (thermal conductivity: wool ~0.04, glass/brick ~0.84 W/m·K, OpenStax College Physics 14.5 "Conduction"; tile vs mat:
// "because of high thermal conductivity, not low temperature", C. Baird, West Texas A&M "Science Questions with Surprising
// Answers"). Air trapped between wool fibres insulates. Engine 5 (cine). Winter, Dec 2026.
// Worlds: a living room at night, tiles on the left, a red rug on the right, floor cushions, a heater: a bare foot steps on the tile,
// frost spreads → morph: two thermometers, one on each, rise to the same line → zoom into the sole: heat leaves into the tile →
// whip to a split: heat races through a tile block, crawls through wool → zoom into the rug: wool fibres with trapped air → dip:
// a thermal view of the foot, its heat pouring into the floor → reveal: a rug unrolls over the tiles where the family sits → whip to
// the door: slippers, socks, toy blocks on the rug → iris: a floor mattress and a blanket on the tiles → the room, end card.
// Meaning colours: cool (tile, cold), heat (foot, warmth, rug), good (same temperature, insulation, tips), light (air), bad.
// Kreti: a floor cushion's tag, a toy block, the mattress label, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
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
  const kreti = (x, y, s, a = 0.92) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const RUG = 'M3 7 H21 V17 H3 Z M3 9 H21 M3 15 H21 M1 8 V16 M23 8 V16';
  const SOCK = 'M8 3 H14 V12 L19 15 C21 16 20 20 17 20 H9 C7 20 7 18 8 16 Z M8 7 H14';
  const BED = 'M2 17 H22 V20 H2 Z M3 13 H21 V17 H3 Z M4 10 H9 V13 H4 Z';

  // ---------------------------------------------------------------- the living room: back wall, a perspective floor of tiles, a rug
  const VP = { x: 540, y: 620 }, HZ = 1080; // vanishing point and the floor line
  const fx = (x, y) => VP.x + (x - VP.x) * (y - VP.y) / (HZ - VP.y); // a floor point: x measured at the floor line, pushed out with depth
  const WALL = layer(1700, 1200, g => {
    const wg = g.createLinearGradient(0, 0, 0, 1200); wg.addColorStop(0, '#2A2234'); wg.addColorStop(1, '#3A2E34'); g.fillStyle = wg; g.fillRect(0, 0, 1700, 1200);
    g.fillStyle = 'rgba(255,255,255,.025)'; for (let x = 0; x < 1700; x += 64) g.fillRect(x, 0, 2, 1200);
    g.fillStyle = '#0A1226'; rr(g, 980, 300, 380, 470, 8); g.fill(); const r = rng(9);
    for (let i = 0; i < 24; i++) { g.fillStyle = 'rgba(255,200,130,.55)'; g.fillRect(1000 + r() * 340, 520 + r() * 230, 12, 16); }
    g.fillStyle = 'rgba(230,236,255,.85)'; g.beginPath(); g.arc(1270, 380, 34, 0, TAU); g.fill();
    g.strokeStyle = '#5A4A44'; g.lineWidth = 20; rr(g, 980, 300, 380, 470, 8); g.stroke(); g.beginPath(); g.moveTo(1170, 300); g.lineTo(1170, 770); g.stroke();
    g.fillStyle = '#4A3A44'; for (let k = 0; k < 5; k++) { rr(g, 1370 + k * 30, 270, 36, 560, 18); g.fill(); } // a curtain
  });
  function floor(tq, lt) { // tiles everywhere; tq 0..1 = frost spreading from the step (left)
    const fg = ctx.createLinearGradient(0, HZ, 0, 2200); fg.addColorStop(0, '#8C929A'); fg.addColorStop(1, '#C8CED6'); ctx.fillStyle = fg; ctx.fillRect(-1200, HZ, 3600, 1900);
    ctx.strokeStyle = 'rgba(70,76,88,.55)'; ctx.lineWidth = 4;
    for (let k = -16; k <= 17; k++) { const x = VP.x + k * 150; ctx.beginPath(); ctx.moveTo(x, HZ); ctx.lineTo(fx(x, 3000), 3000); ctx.stroke(); }
    for (let i = 0; i < 11; i++) { const y = HZ + 1240 * Math.pow(i / 8, 1.7); ctx.beginPath(); ctx.moveTo(-1200, y); ctx.lineTo(2400, y); ctx.stroke(); }
    const sh = ctx.createLinearGradient(0, HZ, 0, 2200); sh.addColorStop(0, 'rgba(255,255,255,.0)'); sh.addColorStop(0.5, 'rgba(255,255,255,.12)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sh; ctx.fillRect(-600, HZ, 2300, 1200);
    ctx.fillStyle = '#4A3A34'; ctx.fillRect(-600, HZ - 22, 2300, 24); // skirting
  }
  function rugShape(x0, x1, y0, y1, unroll = 1, cols = ['#7A2028', '#A83038']) { // a rug lying on the floor in perspective, from floor-line x0..x1, depth y0..y1
    const xe = lerp(x1, x0, unroll); if (unroll <= 0.01) return;
    const p = [[fx(xe, y0), y0], [fx(x1, y0), y0], [fx(x1, y1), y1], [fx(xe, y1), y1]];
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(q[0] + 10, q[1] + 10) : ctx.moveTo(q[0] + 10, q[1] + 10)); ctx.fill();
    const rg = ctx.createLinearGradient(0, y0, 0, y1); rg.addColorStop(0, cols[0]); rg.addColorStop(1, cols[1]); ctx.fillStyle = rg; ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); // borders and a medallion
    const inset = (a, b, m) => [lerp(a, b, m)]; ctx.strokeStyle = '#E8C070'; ctx.lineWidth = 10; ctx.beginPath(); const m = 0.08, ya = lerp(y0, y1, m), yb = lerp(y1, y0, m), xa = lerp(x1, xe, m), xb = lerp(xe, x1, m);
    ctx.moveTo(fx(xb, ya), ya); ctx.lineTo(fx(xa, ya), ya); ctx.lineTo(fx(xa, yb), yb); ctx.lineTo(fx(xb, yb), yb); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = 'rgba(30,40,90,.7)'; ctx.lineWidth = 8; const cy = (y0 + y1) / 2, cx = (x0 + x1) / 2; ctx.beginPath(); ctx.ellipse(fx(cx, cy), cy, (x1 - x0) * 0.18 * (cy - VP.y) / (HZ - VP.y), (y1 - y0) * 0.22, 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(255,220,160,.12)'; for (let i = 0; i < 40; i++) { const r = rng(70 + i); const yy = lerp(y0, y1, r()), xx = lerp(x0, x1, r()); ctx.fillRect(fx(xx, yy), yy, 18, 4); }
    ctx.restore();
    if (unroll < 0.99) { const ry = (y1 - y0) / 2 + y0, rad = lerp(70, 26, unroll); ctx.fillStyle = '#6A1A22'; ctx.beginPath(); ctx.moveTo(fx(xe, y0), y0 - rad); ctx.lineTo(fx(xe, y1), y1 - rad); ctx.lineTo(fx(xe, y1) - rad * 1.6, y1); ctx.lineTo(fx(xe, y0) - rad * 1.2, y0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8A2A32'; ctx.beginPath(); ctx.ellipse(fx(xe, y1) - rad * 0.8, y1 - rad * 0.5, rad, rad * 0.9, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#E8C070'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(fx(xe, y1) - rad * 0.8, y1 - rad * 0.5, rad * 0.6, rad * 0.5, 0, 0, TAU); ctx.stroke(); }
  }
  function cushion(x, y, s, col, tag) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); // a floor cushion (مسند) against the wall
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 6, 160, 22, 0, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(0, -200, 0, 0); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); ctx.fillStyle = g; rr(ctx, -150, -200, 300, 200, 50); ctx.fill();
    ctx.strokeStyle = 'rgba(255,220,150,.5)'; ctx.lineWidth = 6; rr(ctx, -130, -180, 260, 160, 40); ctx.stroke();
    if (tag) { ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 70, -150, 64, 64, 12); ctx.fill(); kreti(102, -118, 50, 1); }
    ctx.restore(); }
  function heater(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(0, 6, 130, 22, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, -200, 340, 'rgba(255,140,60,A)', 0.4 + 0.04 * Math.sin(lt * 9)); ctx.restore();
    ctx.fillStyle = '#2A3A4A'; rr(ctx, -100, -100, 200, 106, 18); ctx.fill(); ctx.strokeStyle = '#8A8A96'; ctx.lineWidth = 5; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(-70 + k * 20, -100); ctx.lineTo(-70 + k * 20, -380); ctx.stroke(); }
    ctx.fillStyle = '#FF8A3A'; ctx.shadowColor = '#FF8A3A'; ctx.shadowBlur = 36; rr(ctx, -46, -350, 92, 230, 34); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#2A3A4A'; ctx.beginPath(); ctx.ellipse(0, -385, 92, 26, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  // a bare foot seen from the side, toes to the left; origin = the sole under the ball of the foot; with the trouser hem
  function foot(x, y, s, lift, heat = 0) { ctx.save(); ctx.translate(x, y - lift); ctx.scale(s, s);
    { const tg = ctx.createLinearGradient(0, -560, 0, -330); tg.addColorStop(0, 'rgba(42,52,72,0)'); tg.addColorStop(1, '#2A3448'); ctx.fillStyle = tg; } ctx.beginPath(); ctx.moveTo(40, -900); ctx.lineTo(250, -900); ctx.lineTo(240, -250); ctx.quadraticCurveTo(150, -230, 60, -250); ctx.closePath(); ctx.fill(); // trouser leg
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(150, -560); ctx.lineTo(150, -250); ctx.stroke();
    const sk = ctx.createLinearGradient(0, -260, 0, 0); sk.addColorStop(0, '#B87A58'); sk.addColorStop(1, '#D89A72'); ctx.fillStyle = sk;
    ctx.beginPath(); ctx.moveTo(80, -256); ctx.lineTo(200, -256); // ankle
    ctx.quadraticCurveTo(220, -150, 250, -90); ctx.quadraticCurveTo(275, -20, 230, 0); // heel
    ctx.quadraticCurveTo(150, -14, 60, -6); // arch (lifted a bit)
    ctx.lineTo(-90, 0); ctx.quadraticCurveTo(-150, 2, -160, -24); ctx.quadraticCurveTo(-162, -54, -120, -62); // big toe
    ctx.quadraticCurveTo(-40, -90, 40, -150); ctx.quadraticCurveTo(70, -200, 80, -256); ctx.closePath(); ctx.fill();
    for (const [tx, ty, tr] of [[-70, -48, 22], [-36, -58, 20], [-4, -70, 18]]) { ctx.fillStyle = '#C88A64'; ctx.beginPath(); ctx.arc(tx, ty, tr, Math.PI, 0); ctx.fill(); ctx.strokeStyle = 'rgba(120,70,48,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(tx, ty, tr, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } // the smaller toes behind
    ctx.fillStyle = 'rgba(120,70,48,.25)'; ctx.beginPath(); ctx.moveTo(250, -90); ctx.quadraticCurveTo(275, -20, 230, 0); ctx.quadraticCurveTo(150, -14, 60, -6); ctx.lineTo(60, -24); ctx.quadraticCurveTo(160, -30, 240, -30); ctx.closePath(); ctx.fill(); // shade under the heel
    ctx.fillStyle = 'rgba(120,70,48,.45)'; ctx.beginPath(); ctx.ellipse(170, -150, 18, 12, 0, 0, TAU); ctx.fill(); // ankle bone
    ctx.fillStyle = 'rgba(255,230,215,.6)'; ctx.beginPath(); ctx.ellipse(-140, -42, 16, 10, -0.2, 0, TAU); ctx.fill(); // the toenail
    ctx.strokeStyle = 'rgba(120,70,48,.4)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-100, -64); ctx.quadraticCurveTo(-96, -40, -100, -6); ctx.stroke(); // the toe joint
    if (heat > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(40, -20, 260, 'rgba(255,162,67,A)', 0.35 * heat); ctx.restore(); }
    ctx.restore(); }
  function room(lt, c, k0, o = {}) {
    withCam(camD(c, k0, 0.5), () => ctx.drawImage(WALL, -310, -120));
    withCam(c, () => {
      floor(0, lt);
      rugShape(560, 1260, 1150, 1900, o.unroll === undefined ? 1 : o.unroll);
      heater(-30, 1240, 0.9, lt);
      cushion(830, 1170, 0.9, ['#2A4A6A', '#1A3048'], true); cushion(1180, 1170, 0.9, ['#6A4A2A', '#4A301A'], false);
    });
  }

  function hook(lt, t) {
    const ty = at('L0:يثلج') - at('L0'), tz = at('L0:الزولية') - at('L0');
    const k0 = { x: 360, y: 1480, z: 1.3 }, c = camera([k0, { t: Math.max(0.5, tz + 0.1), x: 760, y: 1440, z: 1.15 }, { t: Math.max(tz + 0.9, ty - 0.1), x: 300, y: 1520, z: 1.4 }, { t: ty + 2.4, x: 280, y: 1540, z: 1.55 }], lt);
    room(lt, c, k0);
    const step = E.out(clamp((t - at('L0:يثلج') + 0.45) / 0.45)), qf = E.out(clamp((t - at('L0:يثلج') + 0.05) / 0.8));
    withCam(c, () => {
      // frost spreading from the contact on the tile
      if (qf > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(260, 1640, 380 * qf, 'rgba(127,224,255,A)', 0.45 * (1 - 0.4 * qf)); ctx.restore();
        ctx.strokeStyle = `rgba(220,245,255,${0.7 * qf})`; ctx.lineWidth = 3; const r = rng(5); for (let i = 0; i < 18; i++) { const a = r() * TAU, l = (60 + r() * 160) * qf; ctx.beginPath(); ctx.moveTo(260, 1640); ctx.lineTo(260 + Math.cos(a) * l * 1.6, 1640 + Math.sin(a) * l * 0.4); ctx.stroke(); } }
      foot(260, 1640, 0.9, lerp(260, 0, step));
    });
    film(lt, false); scrim(0.75);
    return '';
  }

  // ---------------------------------------------------------------- 2. two thermometers, one on the tile, one on the rug: the same line
  function thermo(x, y, s, v, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 70, 12, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3A3A44'; rr(ctx, -60, -30, 120, 34, 10); ctx.fill(); // the stand
    ctx.fillStyle = 'rgba(230,240,255,.9)'; rr(ctx, -34, -560, 68, 560, 34); ctx.fill(); ctx.fillStyle = 'rgba(200,210,230,1)'; rr(ctx, -16, -530, 32, 470, 16); ctx.fill();
    for (let k = 0; k < 9; k++) { ctx.fillStyle = '#5A6070'; ctx.fillRect(18, -500 + k * 50, 12, 4); }
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -40, 34, 0, TAU); ctx.fill(); const h = lerp(40, 380, v); rr(ctx, -12, -40 - h, 24, h, 12); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-26, -540, 8, 460);
    ctx.restore(); return -40 - lerp(40, 380, v); }
  function same(lt, t) {
    const tn = at('L1:الحرارة') - at('L1'), tl = at('L1:الفرق') - at('L1');
    const k0 = { x: 420, y: 1560, z: 1.25 }, c = camera([k0, { t: Math.max(0.6, tn - 0.2), x: 640, y: 1560, z: 1.05 }, { t: Math.max(tn + 0.6, tl), x: 640, y: 1520, z: 0.92 }, { t: tl + 2.4, x: 600, y: 1520, z: 0.98 }], lt);
    room(lt, c, k0);
    const q = E.inout(clamp((lt - 0.2) / Math.max(0.8, tn))), qe = E.out(clamp((t - at('L1:الحرارة') + 0.1) / 0.5));
    let yA, yB;
    withCam(c, () => { foot(130, 1700, 0.75, 0); yA = thermo(400, 1760, 0.65, 0.55 * q, C.heat); yB = thermo(950, 1760, 0.65, 0.55 * q, C.heat);
      if (qe > 0) { const ly = 1760 + yA * 0.65; ctx.strokeStyle = `rgba(124,242,154,${qe})`; ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.beginPath(); ctx.moveTo(420, ly); ctx.lineTo(lerp(420, 930, qe), ly); ctx.stroke(); ctx.setLineDash([]); } });
    film(lt, false); scrim(0.75);
    const [ax, ay] = proj(c, 400, 1840), [bx] = proj(c, 950, 0), [lx, ly] = proj(c, 675, 1760 + yA * 0.65);
    return label(clamp(lx, 220, 860), ly - 70, 'نفس الحرارة', C.good, (t - at('L1:الحرارة')) / 0.4, 'c')
      + label(clamp(ax, 150, 930), Math.min(1680, ay + 20), 'كاشي', C.cool, (lt - 0.6) / 0.4, 'c') + label(clamp(bx, 150, 930), Math.min(1680, ay + 20), 'زولية', C.heat, (lt - 0.8) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 3. the sole on the tile: heat flows down into it
  const PARTS = Array.from({ length: 70 }, (_, i) => { const r = rng(300 + i); return { x: r(), ph: r(), sp: 0.6 + r() * 0.8 }; });
  function heatDot(x, y, a, s = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x, y, 26 * s, 'rgba(255,162,67,A)', 0.7 * a); ctx.restore(); ctx.fillStyle = `rgba(255,220,150,${a})`; ctx.beginPath(); ctx.arc(x, y, 7 * s, 0, TAU); ctx.fill(); }
  function tileBlock(x, y, w, h) { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#DCE2EA'); g.addColorStop(0.08, '#B8C0CA'); g.addColorStop(1, '#7A828E'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    const r = rng(77); ctx.fillStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 60; i++) ctx.fillRect(x + r() * w, y + 20 + r() * (h - 20), 6 + r() * 14, 3); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x, y, w, 6); }
  function sole(lt, t) {
    const td = at('L2:أدفى') - at('L2'), tt = at('L2:تطلع') - at('L2');
    const k0 = { x: 540, y: 1100, z: 1.5 }, c = camera([k0, { t: Math.max(0.5, td + 0.2), x: 480, y: 1080, z: 1.3 }, { t: Math.max(td + 0.8, tt + 0.2), x: 600, y: 1260, z: 1.2 }, { t: tt + 2.4, x: 560, y: 1300, z: 1.32 }], lt);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#16121E'); bg.addColorStop(1, '#0C0A10'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qd = E.out(clamp((t - at('L2:أدفى') + 0.1) / 0.5)), qt = clamp((t - at('L2:تطلع') + 0.2) / 0.5);
    withCam(c, () => {
      tileBlock(-300, 1260, 1700, 800);
      // the sole: a thick slab of skin from the top, warm
      const sg = ctx.createLinearGradient(0, 700, 0, 1260); sg.addColorStop(0, '#B06A50'); sg.addColorStop(1, '#E8A880'); ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(-300, 700); ctx.lineTo(1400, 700); ctx.lineTo(1400, 1200); ctx.quadraticCurveTo(540, 1290, -300, 1200); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(140,70,50,.35)'; ctx.lineWidth = 4; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 130, 1180); ctx.quadraticCurveTo(-240 + i * 130, 1150, -180 + i * 130, 1190); ctx.stroke(); } // skin lines
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 1000, 600, 'rgba(255,162,67,A)', 0.2 + 0.25 * qd); ctx.restore();
      // heat dots wander in the skin, then flow down across the contact into the tile
      for (const p of PARTS) { const x = -260 + p.x * 1620; if (qt <= 0) { heatDot(x + Math.sin(lt * 2 + p.ph * 9) * 20, 900 + p.ph * 260 + Math.cos(lt * 1.6 + p.x * 9) * 20, qd * 0.9); continue; }
        const u = (p.ph + lt * 0.5 * p.sp) % 1; const y = lerp(900, 1900, u); heatDot(x, y, clamp(qt * 2) * clamp((1 - u) * 3) * (y > 1260 ? 1 : 0.9)); }
      // the tile surface warms just under the foot then the warmth spreads away
      if (qt > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 1300, 500, 'rgba(255,162,67,A)', 0.12 * qt); ctx.restore(); }
    });
    film(lt, false); scrim(0.75);
    const [, ty] = proj(c, 0, 1260);
    return label(540, 600, 'رجلك أدفى', C.heat, (t - at('L2:أدفى')) / 0.4, 'c') + label(540, Math.min(1680, Math.max(1400, ty + 220)), 'الحرارة تطلع للكاشي', C.heat, (t - at('L2:تطلع') - 0.1) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 4. the race: heat through a tile block vs through wool
  function woolBlock(x, y, w, h, lt) { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#C84050'); g.addColorStop(1, '#6A1A26'); ctx.fillStyle = g; rr(ctx, x, y, w, h, 24); ctx.fill();
    ctx.save(); rr(ctx, x, y, w, h, 24); ctx.clip(); ctx.strokeStyle = 'rgba(255,200,180,.35)'; ctx.lineWidth = 5; const r = rng(55);
    for (let i = 0; i < 40; i++) { const cx = x + r() * w, cy = y + r() * h; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = k * 1.3 + i, rad = 14 + k * 3; const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad * 0.6 + k * 4; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
    ctx.restore(); }
  function race(lt, t) {
    const ts = at('L3:يسحب') - at('L3'), tb = at('L3:بعشرات') - at('L3');
    const tw = at('L3:الصوف') - at('L3'); const k0 = { x: 780, y: 1300, z: 1.3 }, c = camera([k0, { t: Math.max(0.5, ts + 0.3), x: 760, y: 1320, z: 1.35 }, { t: Math.max(ts + 0.9, tw + 0.2), x: 340, y: 1300, z: 1.3 }, { t: Math.max(tw + 0.8, tb + 0.1), x: 540, y: 1180, z: 1.0 }, { t: tb + 2.4, x: 540, y: 1160, z: 1.04 }], lt);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#141826'); bg.addColorStop(1, '#0A0C14'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const go = clamp((t - at('L3:يسحب') + 0.2) / 0.4);
    withCam(c, () => { ctx.translate(0, 150);
      // two warm "feet" pads on top (the source), the blocks under them
      for (const bx of [80, 600]) { const pg = ctx.createLinearGradient(0, 780, 0, 900); pg.addColorStop(0, '#B06A50'); pg.addColorStop(1, '#E8A880'); ctx.fillStyle = pg; rr(ctx, bx, 780, 400, 120, 40); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(bx + 200, 860, 260, 'rgba(255,162,67,A)', 0.3); ctx.restore(); }
      ctx.save(); rr(ctx, 600, 900, 400, 720, 24); ctx.clip(); tileBlock(600, 900, 400, 720); ctx.restore(); // the tile on the right
      woolBlock(80, 900, 400, 720, lt); // wool on the left
      // heat: fast streaks down the tile, slow crawl in the wool
      for (let i = 0; i < 26; i++) { const r = rng(500 + i), x0 = r();
        const uT = (r() + lt * 1.4) % 1; heatDot(620 + x0 * 360, lerp(910, 1610, uT), go * clamp((1 - uT) * 4), 1);
        const uW = (r() + lt * 0.12) % 1; heatDot(100 + x0 * 360 + Math.sin(lt * 3 + i) * 12, lerp(910, 1000, uW), go * 0.9, 0.9); }
    });
    film(lt, false); scrim(0.75);
    const [ax, ay] = proj(c, 800, 1810), [bx] = proj(c, 280, 0);
    const qb = (t - at('L3:بعشرات')) / 0.4;
    return label(clamp(ax, 160, 920), Math.min(1680, ay + 10), 'الكاشي', C.cool, (lt - 0.3) / 0.4, 'c') + label(clamp(bx, 160, 920), Math.min(1680, ay + 10), 'الصوف', C.heat, (lt - 0.5) / 0.4, 'c')
      + rise(qb, card(C.bad, ICON.bolt, 'أسرع بعشرات المرات'), center(580));
  }

  // ---------------------------------------------------------------- 5. into the rug: wool fibres with trapped air
  const FIB = Array.from({ length: 22 }, (_, i) => { const r = rng(900 + i); return { x: r() * 1400 - 160, a: r() * TAU, len: 500 + r() * 600, col: r() < 0.5 ? '#B83848' : '#D85060' }; });
  const AIR = Array.from({ length: 40 }, (_, i) => { const r = rng(1200 + i); return { x: r() * 1300 - 110, y: 1030 + r() * 560, rad: 18 + r() * 34, ph: r() * TAU }; });
  function wool(lt, t) {
    const th = at('L4:هوى') - at('L4'), ta = at('L4:عازل') - at('L4');
    const k0 = { x: 540, y: 1250, z: 1.4 }, c = camera([k0, { t: Math.max(0.5, th), x: 460, y: 1200, z: 1.2 }, { t: Math.max(th + 0.7, ta), x: 640, y: 1220, z: 1.05 }, { t: ta + 2.4, x: 600, y: 1240, z: 1.12 }], lt);
    const bg = ctx.createRadialGradient(540, 1200, 100, 540, 1200, 1300); bg.addColorStop(0, '#3A1220'); bg.addColorStop(1, '#10060A'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qh = E.out(clamp((t - at('L4:هوى') + 0.1) / 0.5)), qa = E.out(clamp((t - at('L4:عازل') + 0.1) / 0.5));
    withCam(c, () => {
      for (const f of FIB) { ctx.strokeStyle = f.col; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); for (let k = 0; k <= 30; k++) { const u = k / 30, x = f.x + Math.sin(u * 9 + f.a + lt * 0.3) * 60, y = 980 + u * 1100; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
        ctx.strokeStyle = 'rgba(255,210,200,.25)'; ctx.lineWidth = 6; ctx.stroke(); }
      for (const a of AIR) { const s = a.rad * (1 + 0.06 * Math.sin(lt * 2 + a.ph)); ctx.fillStyle = `rgba(189,239,255,${0.18 + 0.2 * qh})`; ctx.beginPath(); ctx.arc(a.x, a.y, s, 0, TAU); ctx.fill(); ctx.strokeStyle = `rgba(220,248,255,${0.5 + 0.4 * qh})`; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(a.x - s * 0.35, a.y - s * 0.35, s * 0.2, 0, TAU); ctx.fill(); }
      // heat dots trying to pass: they bounce at the top layer
      for (let i = 0; i < 12; i++) { const r = rng(1500 + i), x = r() * 1200 - 60, b = Math.abs(Math.sin(lt * 2.4 + i)); heatDot(x, 955 - b * 70, 0.9 * qa + 0.4 * (1 - qa)); }
      if (qa > 0) { ctx.strokeStyle = `rgba(124,242,154,${0.8 * qa})`; ctx.lineWidth = 8; ctx.setLineDash([20, 14]); ctx.beginPath(); ctx.moveTo(-200, 975); ctx.lineTo(1300, 975); ctx.stroke(); ctx.setLineDash([]); }
    });
    film(lt, false); scrim(0.75);
    return t < at('L4:عازل') - 0.05 ? label(540, 1640, 'هوى محبوس', C.light, (t - at('L4:هوى')) / 0.4, 'c') : rise((t - at('L4:عازل')) / 0.4, card(C.good, ICON.shield, 'هوى عازل'), center(1560));
  }

  // ---------------------------------------------------------------- 6. twist: a thermal view of the foot, its heat pouring into the floor
  function thermal(lt, t) {
    const th = at('L5:حرارة') - at('L5'), k0 = { x: 520, y: 1260, z: 1.5 }, c = camera([k0, { t: Math.max(0.6, th), x: 560, y: 1300, z: 1.25 }, { t: Math.max(th + 0.6, at('L5:دتطلع') - at('L5') + 0.2), x: 600, y: 1340, z: 1.45 }, { t: at('L5:دتطلع') - at('L5') + 2.4, x: 580, y: 1330, z: 1.38 }], lt);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0A0620'); bg.addColorStop(1, '#14082A'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const q = E.out(clamp((t - at('L5:حرارة') + 0.1) / 0.6)), qo = clamp((t - at('L5:دتطلع') + 0.1) / 0.5);
    withCam(c, () => {
      // the floor in thermal colours: violet, with a warm print growing under the foot
      const fg = ctx.createLinearGradient(0, 1600, 0, 2200); fg.addColorStop(0, '#3A1A6A'); fg.addColorStop(1, '#1A0A3A'); ctx.fillStyle = fg; ctx.fillRect(-300, 1600, 1700, 700);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(560, 1620, 200 + 300 * qo, 'rgba(255,120,60,A)', 0.4 * qo); glow(560, 1620, 120 + 140 * qo, 'rgba(255,220,90,A)', 0.4 * qo); ctx.restore();
      // the foot as a heat map (clip the foot shape, fill with a gradient)
      ctx.save(); ctx.translate(560, 1600); ctx.scale(1.1, 1.1);
      const hm = ctx.createLinearGradient(0, -256, 0, 0); hm.addColorStop(0, 'rgba(255,93,58,0)'); hm.addColorStop(0.3, '#FF6A3D'); hm.addColorStop(0.65, '#FFB040'); hm.addColorStop(1, '#FFE680'); ctx.fillStyle = hm;
      ctx.beginPath(); ctx.moveTo(80, -256); ctx.lineTo(200, -256); ctx.quadraticCurveTo(220, -150, 250, -90); ctx.quadraticCurveTo(275, -20, 230, 0); ctx.quadraticCurveTo(150, -14, 60, -6); ctx.lineTo(-90, 0); ctx.quadraticCurveTo(-150, 2, -160, -24); ctx.quadraticCurveTo(-162, -54, -120, -62); ctx.quadraticCurveTo(-40, -90, 40, -150); ctx.quadraticCurveTo(70, -200, 80, -256); ctx.closePath(); ctx.fill();
      ctx.restore();
      // heat streams pouring down into the floor
      for (let i = 0; i < 16; i++) { const r = rng(700 + i), x = 420 + r() * 300, u = (r() + lt * 0.8) % 1; heatDot(x + Math.sin(u * 6 + i) * 16, lerp(1600, 2000, u), qo * clamp((1 - u) * 3), 1.2); }
    });
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 6; for (const [bx, by, sx, sy] of [[110, 560, 1, 1], [970, 560, -1, 1], [110, 1680, 1, -1], [970, 1680, -1, -1]]) { ctx.beginPath(); ctx.moveTo(bx, by + sy * 70); ctx.lineTo(bx, by); ctx.lineTo(bx + sx * 70, by); ctx.stroke(); }
    { const sb = ctx.createLinearGradient(0, 900, 0, 1500); sb.addColorStop(0, '#FFE680'); sb.addColorStop(0.4, '#FF6A3D'); sb.addColorStop(1, '#3A1A6A'); ctx.fillStyle = sb; rr(ctx, 120, 900, 26, 600, 13); ctx.fill(); }
    film(lt, false); scrim(0.75);
    const big = rise((t - at('L5:حرارة')) / 0.45, `<div style="direction:rtl;font-weight:900;font-size:104px;line-height:1.1;color:${C.heat};text-shadow:0 0 50px ${C.heat}88;text-align:center">حرارتك تطلع<br>مو برد يدخل</div>`, 'position:absolute;left:0;right:0;top:590px;text-align:center');
    return big;
  }

  // ---------------------------------------------------------------- 7. a rug unrolls over the tiles where the family sits
  function unroll(lt, t) {
    const tf = at('L6:افرش') - at('L6'), k0 = { x: 640, y: 1200, z: 1.05 }, c = camera([k0, { t: Math.max(0.6, tf + 0.6), x: 420, y: 1220, z: 1.1 }, { t: tf + 2.2, x: 560, y: 1210, z: 1.0 }, { t: tf + 4, x: 600, y: 1200, z: 1.05 }], lt);
    const u = E.inout(clamp((t - at('L6:افرش') + 0.1) / 1.6));
    withCam(camD(c, k0, 0.5), () => ctx.drawImage(WALL, -310, -120));
    withCam(c, () => { floor(0, lt); rugShape(560, 1260, 1150, 1900, 1); rugShape(-500, 540, 1250, 2100, u, ['#1E3A6A', '#2E5A8A']); heater(-30, 1240, 0.9, lt); cushion(830, 1170, 0.9, ['#2A4A6A', '#1A3048'], true); cushion(1180, 1170, 0.9, ['#6A4A2A', '#4A301A'], false); cushion(330, 1190, 0.8, ['#4A2A5A', '#301A3A'], false); });
    film(lt, true); scrim(0.75);
    return rise((t - at('L6:افرش')) / 0.4, card(C.heat, RUG, 'افرش زولية'), center(580));
  }

  // ---------------------------------------------------------------- 8. by the door: slippers, socks, toy blocks on the rug
  function slipper(x, y, s, col, flip = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 150, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E8DCC8'; rr(ctx, -150, -24, 300, 28, 14); ctx.fill(); // sole
    const g = ctx.createLinearGradient(0, -110, 0, -20); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-150, -20); ctx.quadraticCurveTo(-150, -100, -40, -100); ctx.lineTo(60, -90); ctx.quadraticCurveTo(80, -50, 60, -22); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(ctx, 70, -40, 70, 18, 8); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(-90, -80, 30, 14, -0.3, 0, TAU); ctx.fill(); ctx.restore(); }
  function sock(x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-30, -160); ctx.lineTo(30, -160); ctx.lineTo(30, -40); ctx.quadraticCurveTo(110, -30, 110, 10); ctx.quadraticCurveTo(110, 40, 60, 40); ctx.lineTo(-10, 40); ctx.quadraticCurveTo(-30, 40, -30, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-30, -160, 60, 30); ctx.fillRect(-30, -110, 60, 10); ctx.restore(); }
  function block(x, y, s, col, kr) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 70, 12, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = col; rr(ctx, -60, -120, 120, 120, 16); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.25)'; rr(ctx, -50, -110, 100, 20, 8); ctx.fill(); if (kr) kreti(0, -60, 80, 1); ctx.restore(); }
  function doorway(lt, t) {
    const tj = at('L7:جواريب') - at('L7'), ta = at('L7:الأطفال') - at('L7');
    const tn = at('L7:ونعال') - at('L7'); const k0 = { x: 640, y: 1300, z: 1.0 }, c = camera([k0, { t: Math.max(0.5, tn + 0.3), x: 640, y: 1360, z: 1.15 }, { t: Math.max(tn + 1, ta + 0.2), x: 360, y: 1380, z: 1.2 }, { t: ta + 2.4, x: 440, y: 1360, z: 1.08 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2A2234'); wg.addColorStop(1, '#3A2E34'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.6), () => { ctx.fillStyle = '#5A4436'; ctx.fillRect(560, 300, 440, 800); ctx.fillStyle = '#6A5242'; ctx.fillRect(590, 330, 380, 770); ctx.fillStyle = '#E8D8A0'; ctx.beginPath(); ctx.arc(620, 760, 14, 0, TAU); ctx.fill(); });
    const qj = E.out(clamp((t - at('L7:جواريب') + 0.1) / 0.5)), qa = E.out(clamp((t - at('L7:الأطفال') + 0.1) / 0.5));
    withCam(c, () => { floor(0, lt); rugShape(-500, 1300, 1150, 2000, 1);
      { const qn = E.out(clamp((t - at('L7:ونعال') + 0.15) / 0.4)); if (qn > 0) { ctx.save(); ctx.globalAlpha = clamp(qn * 3); ctx.translate(0, -(1 - qn) * 70); slipper(740, 1520, 0.8, ['#4A6A9A', '#2A4A7A'], 1); slipper(860, 1580, 0.8, ['#4A6A9A', '#2A4A7A'], 1); ctx.restore(); } }
      ctx.save(); ctx.globalAlpha = clamp(qj * 3); sock(560, 1500 - (1 - qj) * 40, 0.8, '#D8A040', 0.2); sock(450, 1520 - (1 - qj) * 40, 0.8, '#D8A040', -0.1); ctx.restore();
      ctx.save(); ctx.globalAlpha = clamp(qa * 3); ctx.translate(0, (1 - qa) * 50); block(120, 1600, 0.9, '#3A8ADA', true); block(250, 1620, 0.9, '#E85A66', false); block(185, 1490, 0.9, '#7CC26A', false); ctx.restore(); });
    film(lt, true); scrim(0.75);
    return rise((t - at('L7:جواريب')) / 0.4, card(C.good, SOCK, 'جواريب ونعال'), center(580));
  }

  // ---------------------------------------------------------------- 9. a floor mattress and a blanket on the tiles, a lamp
  function bedroom(lt, t) {
    const tf = at('L8:فراش') - at('L8'), tb = at('L8:بطانية') - at('L8');
    const th = at('L8:تحتكم') - at('L8'); const k0 = { x: 760, y: 1300, z: 1.2 }, c = camera([k0, { t: Math.max(0.6, tf), x: 520, y: 1380, z: 1.0 }, { t: Math.max(tf + 0.8, tb + 0.2), x: 470, y: 1420, z: 1.1 }, { t: Math.max(tb + 0.9, th + 0.2), x: 480, y: 1400, z: 1.0 }, { t: th + 2.2, x: 500, y: 1400, z: 1.04 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#141A2C'); wg.addColorStop(1, '#22202E'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.6), () => { ctx.fillStyle = '#0A1022'; rr(ctx, 120, 360, 380, 500, 10); ctx.fill(); ctx.strokeStyle = '#3A3A4A'; ctx.lineWidth = 18; rr(ctx, 120, 360, 380, 500, 10); ctx.stroke(); ctx.fillStyle = 'rgba(230,236,255,.85)'; ctx.beginPath(); ctx.arc(400, 460, 34, 0, TAU); ctx.fill(); });
    const qf = E.out(clamp((t - at('L8:فراش') + 0.1) / 0.6)), qb = E.out(clamp((t - at('L8:بطانية') + 0.1) / 0.7));
    withCam(c, () => { floor(0, lt);
      // a lamp glowing in the corner
      ctx.fillStyle = '#3A3036'; ctx.fillRect(950, 1120, 14, 240); ctx.fillStyle = '#E8D0A0'; ctx.beginPath(); ctx.moveTo(890, 1120); ctx.lineTo(1020, 1120); ctx.lineTo(990, 1020); ctx.lineTo(920, 1020); ctx.closePath(); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(955, 1100, 420, 'rgba(255,200,130,A)', 0.3); ctx.restore();
      // the mattress: a thick layer on the tiles (rises in), Kreti label
      ctx.save(); ctx.translate(0, (1 - qf) * 80); ctx.globalAlpha = clamp(qf * 3);
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(10px)'; ctx.fillRect(40, 1560, 860, 40); ctx.filter = 'none';
      const mg = ctx.createLinearGradient(0, 1400, 0, 1570); mg.addColorStop(0, '#E8E0F0'); mg.addColorStop(1, '#A8A0B8'); ctx.fillStyle = mg; rr(ctx, 40, 1400, 860, 170, 40); ctx.fill();
      ctx.strokeStyle = 'rgba(120,110,140,.5)'; ctx.lineWidth = 5; for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.moveTo(40 + k * 143, 1410); ctx.lineTo(40 + k * 143, 1560); ctx.stroke(); }
      ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 780, 1470, 80, 80, 14); ctx.fill(); kreti(820, 1510, 62, 1); ctx.restore();
      // the blanket spreads over it
      if (qb > 0) { const bw = 760 * qb; const bg2 = ctx.createLinearGradient(0, 1340, 0, 1440); bg2.addColorStop(0, '#5A3A8A'); bg2.addColorStop(1, '#3A2A6A'); ctx.fillStyle = bg2; ctx.beginPath(); ctx.moveTo(80, 1420); ctx.quadraticCurveTo(80 + bw / 2, 1330, 80 + bw, 1380); ctx.lineTo(80 + bw, 1440); ctx.lineTo(80, 1440); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,210,120,.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(80, 1430); ctx.lineTo(80 + bw, 1430); ctx.stroke(); }
      { const qh = clamp((t - at('L8:تحتكم') + 0.1) / 0.4); for (let i = 0; i < 8; i++) { const b = Math.abs(Math.sin(lt * 2.2 + i)); heatDot(130 + i * 100, 1360 - b * 70, 0.85 * qh); } }
    });
    film(lt, true); scrim(0.75);
    return rise((t - at('L8:فراش')) / 0.4, card(C.good, BED, 'فراش سميك تحتكم'), center(580));
  }
  function end(lt, t) {
    const th = at('L9:حافي') - at('L9'), tk = at('L9:كريتيفيا') - at('L9'); const k0 = { x: 600, y: 1350, z: 1.05 }, c = camera([k0, { t: Math.max(0.6, th), x: 640, y: 1280, z: 0.95 }, { t: Math.max(th + 0.8, tk), x: 620, y: 1250, z: 0.9 }, { t: tk + 3, x: 600, y: 1250, z: 0.93 }], lt);
    room(lt, c, k0); dim(0.87); film(lt, true); scrim(0.7);
    return endCard((t - at('L9:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'morph' }, draw: same },
    { from: 'L2', enter: { type: 'zoom', x: 250, y: 1150 }, draw: sole },
    { from: 'L3', enter: { type: 'whipD' }, draw: race },
    { from: 'L4', enter: { type: 'zoom', x: 300, y: 1250 }, draw: wool },
    { from: 'L5', enter: { type: 'dip' }, draw: thermal },
    { from: 'L6', enter: { type: 'reveal', x: 515, y: 1360 }, draw: unroll },
    { from: 'L7', enter: { type: 'whipD' }, draw: doorway },
    { from: 'L8', enter: { type: 'iris', x: 780, y: 880, color: 'rgba(255,200,130,A)' }, draw: bedroom },
    { from: 'L9', enter: { type: 'dip' }, draw: end }
  ];
})();
