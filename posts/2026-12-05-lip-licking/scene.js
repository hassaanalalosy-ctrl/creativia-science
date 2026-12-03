// Reel: licking chapped lips makes them drier (Cleveland Clinic "How to get rid of chapped lips"; Ohio State Wexner "Kiss chapped
// lips goodbye"; Live Science "Why do lips get so chapped in winter?"; Healthline "Licking lips"). Engine 5 (cine). Winter, Dec 2026.
// Worlds: a winter balcony at dusk, a face in profile, cracked lips, the tongue licks them → macro on the lip: the saliva film
// evaporates and carries the lip's water up with it → down into the skin: a thin wall of cells, enzymes nibble at it, it reddens →
// pull out to a cutaway: cheek skin with an oil gland beside a hair vs the lip with almost none → a winter room at night: a
// kerosene heater, the hygrometer needle falls to dry, water leaves the lips → three tips on a shelf, a big 3 → the bathroom shelf:
// a petroleum-jelly balm (Kreti label), no perfume, no mint → macro: a flake of skin, the teeth come close, a red X → a bedroom at
// night: a glass of water, a humidifier misting → a clinic door with a green cross → the balcony again, healthy lips, the end card.
// Meaning colours: tissue (lips, skin), water (saliva, moisture), heat (dry heat), gold (enzymes, oil), cool (cold), good / bad.
// Kreti: a magnet on the balcony door, a sticker on the heater, the balm label, the humidifier, the clinic door, the end card.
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
  const X = 'M6 6 L18 18 M18 6 L6 18';
  const LEAF = 'M5 19 C5 10 11 4 20 4 C20 13 14 19 5 19 Z M5 19 L14 10';
  const SPRAY = 'M9 8 H15 V21 H9 Z M10 8 V5 H14 V8 M16 5 H19 M16 3 L19 1 M16 7 L19 9';
  const TUBE = 'M8 3 H16 V6 H8 Z M7 6 H17 L16 21 H8 Z';
  const GLASS = 'M6 3 H18 L16 21 H8 Z M7 9 H17';
  const MIST = 'M7 21 H17 V12 H7 Z M10 12 V9 M14 12 V9 M9 6 C9 4 11 4 11 2 M13 6 C13 4 15 4 15 2';
  const CROSS = 'M9 3 H15 V9 H21 V15 H15 V21 H9 V15 H3 V9 H9 Z';
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const xcard = (icon, text, qx) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${C.bad}"><div style="position:relative;width:66px;height:66px">${iconSvg('#fff', 66, icon, 2.2)}<div style="position:absolute;inset:-8px;opacity:${clamp(qx)}">${iconSvg(C.bad, 82, X, 2.6)}</div></div><div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  function leader(x1, y1, x2, y2, col, q) { q = E.out(clamp(q)); if (q <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 0.85; ctx.lineWidth = 4; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(lerp(x1, x2, q), lerp(y1, y2, q)); ctx.stroke(); ctx.setLineDash([]); if (q > 0.95) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x2, y2, 9, 0, TAU); ctx.fill(); } ctx.restore(); }
  function molecule(x, y, s, a, rot) { // H2O
    if (a <= 0.01 || s <= 0.05) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, 0, 46 * s, 'rgba(88,174,255,A)', 0.5); ctx.restore();
    ctx.fillStyle = '#EAF4FF'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 20 * s, 16 * s, 11 * s, 0, TAU); ctx.fill(); }
    const g = ctx.createRadialGradient(-6 * s, -6 * s, 2, 0, 0, 22 * s); g.addColorStop(0, '#BFE2FF'); g.addColorStop(1, C.water); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 20 * s, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function breath(x, y, lt, a, seed = 1) { ctx.save(); ctx.filter = 'blur(24px)'; for (let i = 0; i < 4; i++) { const u = (lt * 0.4 + i / 4 + seed * 0.13) % 1; ctx.fillStyle = `rgba(230,240,255,${0.2 * a * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.ellipse(x + u * 280, y - u * 70, 60 + u * 130, 40 + u * 60, 0, 0, TAU); ctx.fill(); } ctx.restore(); }

  // ---------------------------------------------------------------- the balcony at dusk and the face in profile (facing right)
  const SKY = layer(1700, 1300, g => {
    const sky = g.createLinearGradient(0, 0, 0, 1300); sky.addColorStop(0, '#0C1430'); sky.addColorStop(0.6, '#3A4470'); sky.addColorStop(0.85, '#B07A78'); sky.addColorStop(1, '#3A2A3A'); g.fillStyle = sky; g.fillRect(0, 0, 1700, 1300);
    const r = rng(4); let x = 0; g.filter = 'blur(3px)';
    while (x < 1700) { const w = 120 + r() * 170, h = 160 + r() * 340; g.fillStyle = r() < 0.5 ? '#1A1E34' : '#22264A'; g.fillRect(x, 1300 - h, w, h); for (let wy = 1300 - h + 30; wy < 1270; wy += 50) for (let wx = x + 16; wx < x + w - 24; wx += 40) if (r() < 0.3) { g.fillStyle = 'rgba(255,196,120,.8)'; g.fillRect(wx, wy, 16, 24); } x += w + 8; }
    g.fillStyle = '#1A1E34'; g.beginPath(); g.arc(1180, 980, 120, Math.PI, 0); g.fill(); g.fillRect(1060, 980, 240, 320); g.fillRect(1400, 760, 26, 540); g.beginPath(); g.arc(1413, 760, 22, 0, TAU); g.fill(); // a dome and a minaret
    g.filter = 'none';
  });
  // the face: lower half in profile facing right; origin = the corner of the mouth; s = scale; o.crack 0..1 (red glow), o.lick 0..1
  // (tongue out and back), o.wet 0..1 (saliva shine), o.heal 0..1 (smooth, healthy lips)
  function face(x, y, s, lt, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const skin = ctx.createLinearGradient(-500, 0, 200, 0); skin.addColorStop(0, '#8A5A42'); skin.addColorStop(0.7, '#C88A64'); skin.addColorStop(1, '#D89A72');
    ctx.fillStyle = skin; ctx.beginPath();
    ctx.moveTo(-700, -700); ctx.lineTo(10, -700); ctx.quadraticCurveTo(40, -420, 150, -260); // brow down to the nose
    ctx.quadraticCurveTo(200, -200, 176, -170); ctx.quadraticCurveTo(140, -140, 90, -150); // nose tip and base
    ctx.quadraticCurveTo(110, -100, 128, -62); // philtrum to the upper lip
    ctx.quadraticCurveTo(140, -30, 122, -6); ctx.lineTo(40, 2); ctx.lineTo(116, 14); // upper lip, mouth line, lower lip
    ctx.quadraticCurveTo(132, 50, 100, 82); ctx.quadraticCurveTo(70, 110, 80, 150); // lower lip to the chin fold
    ctx.quadraticCurveTo(110, 240, 60, 300); ctx.quadraticCurveTo(-40, 360, -180, 420); // chin and jaw
    ctx.lineTo(-170, 900); ctx.lineTo(-700, 900); ctx.closePath(); ctx.fill();
    // the jacket collar and scarf at the neck
    ctx.fillStyle = '#7A2430'; ctx.beginPath(); ctx.moveTo(-700, 560); ctx.quadraticCurveTo(-300, 470, -110, 520); ctx.lineTo(-90, 900); ctx.lineTo(-700, 900); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 6; for (const k of [0, 1, 2]) { ctx.beginPath(); ctx.moveTo(-600, 600 + k * 60); ctx.quadraticCurveTo(-300, 540 + k * 60, -110, 590 + k * 60); ctx.stroke(); }
    // the nostril, cheek shade, the ear far left
    ctx.fillStyle = 'rgba(80,40,28,.55)'; ctx.beginPath(); ctx.ellipse(118, -164, 22, 9, 0.3, 0, TAU); ctx.fill();
    { const bl = ctx.createRadialGradient(-120, -140, 10, -120, -140, 150); bl.addColorStop(0, 'rgba(210,110,90,.3)'); bl.addColorStop(1, 'rgba(210,110,90,0)'); ctx.fillStyle = bl; ctx.fillRect(-280, -300, 320, 320); }
    // the tongue (drawn before the lips, so it comes out between them): out over the lower lip, along to the upper lip, back in
    const lk = o.lick || 0; if (lk > 0.01) { const out = Math.sin(lk * Math.PI), sweep = lerp(26, -26, lk);
      ctx.fillStyle = '#5A1A1E'; ctx.beginPath(); ctx.ellipse(70, 6, 40, 10 + out * 14, 0, 0, TAU); ctx.fill(); // the mouth opening
      ctx.fillStyle = '#D9707A'; ctx.beginPath(); ctx.ellipse(70 + out * 64, 6 + sweep, 34 + out * 22, 15, -0.15, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,200,210,.5)'; ctx.beginPath(); ctx.ellipse(86 + out * 64, sweep, 14, 4, 0, 0, TAU); ctx.fill(); }
    // the eye, brow and lashes
    ctx.fillStyle = '#F4EEE8'; ctx.beginPath(); ctx.moveTo(-20, -440); ctx.quadraticCurveTo(10, -470, 44, -446); ctx.quadraticCurveTo(10, -424, -20, -440); ctx.fill();
    ctx.fillStyle = '#2A1A14'; ctx.beginPath(); ctx.arc(22, -446, 12, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2A1A14'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-24, -442); ctx.quadraticCurveTo(10, -478, 48, -448); ctx.stroke();
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(36 + k * 4, -452 - k * 2); ctx.lineTo(48 + k * 5, -462 - k * 3); ctx.stroke(); }
    ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-40, -500); ctx.quadraticCurveTo(10, -526, 60, -504); ctx.stroke();
    // the lips
    const heal = o.heal || 0, lc = heal > 0.5 ? '#C86A6A' : '#B86060';
    ctx.fillStyle = lc; ctx.beginPath(); ctx.moveTo(40, 0); ctx.quadraticCurveTo(80, -50, 124, -60); ctx.quadraticCurveTo(142, -30, 122, -6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(40, 4); ctx.lineTo(116, 14); ctx.quadraticCurveTo(134, 50, 100, 82); ctx.quadraticCurveTo(60, 60, 40, 4); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,210,.25)'; ctx.beginPath(); ctx.ellipse(100, 44, 16, 26, 0.3, 0, TAU); ctx.fill();
    // cracks and flakes (fade when healed)
    if (heal < 1) { const cr = rng(8), q = o.crack || 0, dq = o.draw === undefined ? 1 : o.draw; ctx.lineCap = 'round';
      for (let i = 0; i < 9; i++) { const up = i < 4, px = 60 + cr() * 60, py = up ? -40 + cr() * 30 : 20 + cr() * 50; ctx.strokeStyle = `rgba(${Math.round(lerp(90, 255, q))},${Math.round(lerp(30, 60, q))},${Math.round(lerp(30, 70, q))},${(0.8) * (1 - heal)})`; ctx.lineWidth = 3 + q * 2; if (q > 0.2) { ctx.shadowColor = C.bad; ctx.shadowBlur = 14 * q; }
        const ln = (10 + cr() * 8) * clamp(dq * 9 - i); ctx.beginPath(); ctx.moveTo(px - 4, py); ctx.lineTo(px, py + ln * 0.6); ctx.lineTo(px + 5, py + ln); ctx.stroke(); }
      ctx.shadowBlur = 0; ctx.fillStyle = `rgba(240,200,190,${0.8 * (1 - heal)})`; for (const [fx, fy] of [[118, 30], [96, -40], [86, 70]]) { ctx.beginPath(); ctx.ellipse(fx, fy, 9, 4, 0.8, 0, TAU); ctx.fill(); } }
    // the tongue: out over the lower lip and back along the upper lip
    if (o.wet > 0.01) { ctx.fillStyle = `rgba(200,230,255,${0.55 * o.wet})`; ctx.beginPath(); ctx.ellipse(106, -36, 10, 18, 0.4, 0, TAU); ctx.ellipse(108, 40, 12, 22, 0.2, 0, TAU); ctx.fill(); }
    // the eye area far up is out of frame; the ear on the left
    ctx.fillStyle = '#B87A58'; ctx.beginPath(); ctx.ellipse(-480, -330, 60, 100, 0.1, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(80,40,28,.4)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-470, -330, 40, -1.2, 1.6); ctx.stroke();
    ctx.fillStyle = '#1A1210'; ctx.beginPath(); ctx.moveTo(-700, -700); ctx.lineTo(-100, -700); ctx.quadraticCurveTo(-260, -520, -400, -480); ctx.quadraticCurveTo(-560, -460, -700, -300); ctx.fill(); // hair
    ctx.restore();
  }
  function balcony(lt, c, k0) {
    withCam(camD(c, k0, 0.3), () => ctx.drawImage(SKY, -310, -100));
    withCam(camD(c, k0, 0.6), () => { // the railing and a potted plant, cold light
      ctx.fillStyle = '#20202C'; ctx.fillRect(-300, 1500, 1700, 26); for (let x = -260; x < 1400; x += 90) ctx.fillRect(x, 1500, 12, 500);
      ctx.fillStyle = '#5A3A2A'; rr(ctx, 860, 1380, 150, 130, 14); ctx.fill(); ctx.fillStyle = '#2A4A3A'; for (let k = 0; k < 7; k++) { ctx.save(); ctx.translate(935, 1390); ctx.rotate(-1.2 + k * 0.4); ctx.beginPath(); ctx.ellipse(0, -90, 22, 90, 0, 0, TAU); ctx.fill(); ctx.restore(); } kreti(935, 1450, 56, 0.95);
    });
  }
  const FACE = { x: 640, y: 1060, s: 1.35 };

  function hook(lt, t) {
    const tl = at('L0:وتلحسها') - at('L0'), tz = at('L0:التشقق') - at('L0');
    const k0 = { x: 560, y: 1000, z: 0.95 }, c = camera([k0, { t: Math.max(0.6, tl), x: 640, y: 1040, z: 1.15, ease: E.inout }, { t: tz + 0.2, x: 760, y: 1070, z: 1.5, ease: E.inout }, { t: tz + 2, x: 770, y: 1070, z: 1.58 }], lt);
    balcony(lt, c, k0);
    const lick = clamp((lt - tl + 0.1) / 1.1), crack = E.out(clamp((t - at('L0:التشقق') + 0.1) / 0.5));
    withCam(c, () => { face(FACE.x, FACE.y, FACE.s, lt, { lick, wet: clamp((lt - tl - 0.4) / 0.4), crack, draw: clamp((t - at('L0:تتشقق') + 0.1) / 0.5) }); breath(FACE.x + 190, FACE.y + 20, lt, 0.8); });
    film(lt, false); scrim(0.75);
    return '';
  }

  // ---------------------------------------------------------------- 2. macro on the lip: the saliva film evaporates, takes the water
  const LIPTEX = layer(1500, 900, g => {
    const bg = g.createLinearGradient(0, 0, 0, 900); bg.addColorStop(0, '#C87070'); bg.addColorStop(1, '#7A3A40'); g.fillStyle = bg; g.fillRect(0, 0, 1500, 900);
    const r = rng(3); g.strokeStyle = 'rgba(90,30,36,.5)'; g.lineWidth = 5; for (let i = 0; i < 46; i++) { const x = r() * 1500; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 30, 300, x - 30, 600, x + 10, 900); g.stroke(); }
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,210,210,${0.08 + r() * 0.12})`; g.beginPath(); g.ellipse(r() * 1500, r() * 900, 20 + r() * 40, 8 + r() * 14, r(), 0, TAU); g.fill(); }
  });
  const MOL = Array.from({ length: 40 }, (_, i) => { const r = rng(200 + i); return { x: r() * 1300 - 100, ph: r(), sp: 0.6 + r() * 0.6, rot: r() * TAU, own: r() < 0.4 }; });
  function evaporate(lt, t) {
    const te = at('L1:يتبخر') - at('L1'), tr = at('L1:رطوبة') - at('L1');
    const k0 = { x: 540, y: 1320, z: 1.0 }, c = camera([k0, { t: Math.max(0.5, te), x: 520, y: 1250, z: 1.05, ease: E.inout }, { t: Math.max(te + 0.6, tr + 0.2), x: 560, y: 1020, z: 1.0, ease: E.inout }, { t: tr + 2, x: 560, y: 980, z: 1.08 }], lt);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#141A30'); bg.addColorStop(1, '#2A1A26'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qe = E.out(clamp((t - at('L1:يتبخر') + 0.2) / 1.6)), qr = clamp((t - at('L1:رطوبة') + 0.2) / 0.6);
    withCam(c, () => {
      ctx.drawImage(LIPTEX, -210, 1380);
      // the saliva film: a glossy layer that thins out
      ctx.fillStyle = `rgba(150,200,255,${0.5 * (1 - qe)})`; ctx.fillRect(-210, 1340, 1500, 50); ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - qe)})`; ctx.fillRect(-210, 1346, 1500, 6);
      // water molecules rising: the film's and, after "رطوبة", the lip's own (tissue rim)
      for (const m of MOL) { const u = ((m.ph + lt * 0.25 * m.sp) % 1), y = lerp(m.own ? 1440 : 1370, 860, u), x = m.x + Math.sin(lt + m.rot) * 30;
        const a = (m.own ? qr : clamp(qe * 2)) * clamp(u * 6) * clamp((1 - u) * 4); molecule(x, y, 0.9, a, m.rot + lt);
        if (m.own && a > 0.05) { ctx.strokeStyle = `rgba(255,155,176,${a})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 30, 0, TAU); ctx.stroke(); } }
      // a dryness gauge on the right
    });
    film(lt, false); scrim(0.75);
    const q1 = (t - at('L1:الريق')) / 0.4, q2 = (t - at('L1:رطوبة')) / 0.4;
    return label(540, 1620, 'طبقة ريق', C.water, q1, 'c') + label(540, 600, 'رطوبة الشفايف', C.tissue, q2, 'c');
  }

  // ---------------------------------------------------------------- 3. down into the skin: enzymes nibble a thin wall of cells
  const CELLS = Array.from({ length: 48 }, (_, i) => ({ row: Math.floor(i / 8), col: i % 8 }));
  function enzyme(x, y, s, lt, a) { if (a <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; const m = 0.35 + 0.3 * Math.abs(Math.sin(lt * 6));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, 0, 70, 'rgba(255,209,102,A)', 0.45); ctx.restore();
    ctx.fillStyle = C.gold; for (const [bx, by, br] of [[-18, -10, 24], [14, -18, 20], [20, 10, 22], [-10, 18, 20], [0, 0, 22]]) { ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,240,200,.6)'; ctx.beginPath(); ctx.arc(-16, -16, 8, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#7A5410'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(4, 34); ctx.lineTo(0, 46 + m * 10); ctx.moveTo(18, 30); ctx.lineTo(26, 42 + m * 10); ctx.stroke(); ctx.restore(); }
  function enzymes(lt, t) {
    const tz = at('L2:إنزيمات') - at('L2'), th = at('L2:تهيج') - at('L2');
    const k0 = { x: 400, y: 1150, z: 1.1 }, c = camera([k0, { t: Math.max(0.5, tz + 0.3), x: 520, y: 1120, z: 1.05, ease: E.inout }, { t: th + 0.4, x: 600, y: 1150, z: 1.35, ease: E.inout }, { t: th + 2.4, x: 620, y: 1160, z: 1.4 }], lt);
    const bg = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1200); bg.addColorStop(0, '#3A1A26'); bg.addColorStop(1, '#0E0810'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qz = E.out(clamp((t - at('L2:إنزيمات') + 0.2) / 0.6)), qh = E.out(clamp((t - at('L2:تهيج') + 0.1) / 0.6));
    withCam(c, () => {
      // three thin layers of flat cells (the lip's barrier), deeper tissue below
      const dg = ctx.createLinearGradient(0, 1250, 0, 2000); dg.addColorStop(0, '#B04A5A'); dg.addColorStop(1, '#4A1A24'); ctx.fillStyle = dg; ctx.fillRect(-300, 1250, 1700, 900);
      for (const cl of CELLS) { if (cl.row > 2) continue; const x = -200 + cl.col * 180 + (cl.row % 2) * 90, y = 1100 + cl.row * 52; const bite = cl.row === 0 ? clamp(qz * 1.2 - (cl.col % 3) * 0.2) : 0;
        ctx.fillStyle = `rgb(${Math.round(lerp(236, 255, qh))},${Math.round(lerp(170, 110, qh))},${Math.round(lerp(176, 110, qh))})`; rr(ctx, x, y, 170 - bite * 50, 46, 18); ctx.fill(); ctx.strokeStyle = 'rgba(120,40,50,.5)'; ctx.lineWidth = 3; rr(ctx, x, y, 170 - bite * 50, 46, 18); ctx.stroke(); }
      if (qh > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 5; k++) glow(100 + k * 240, 1180, 220, 'rgba(255,93,108,A)', 0.35 * qh * (0.7 + 0.3 * Math.sin(lt * 4 + k))); ctx.restore(); }
      for (let i = 0; i < 7; i++) { const qi = clamp(qz * 1.5 - i * 0.07), x = -100 + i * 200 + Math.sin(lt * 1.5 + i) * 30, y = lerp(760, 1040, E.out(qi)) - Math.abs(Math.sin(lt * 2 + i)) * 40; enzyme(x, y, 0.9 * E.back(qi), lt + i, qi > 0 ? 1 : 0); }
      // the saliva above (a blue sheen)
      { const sg = ctx.createLinearGradient(0, 600, 0, 1080); sg.addColorStop(0, 'rgba(88,174,255,0)'); sg.addColorStop(1, 'rgba(88,174,255,.16)'); ctx.fillStyle = sg; ctx.fillRect(-300, 600, 1700, 480); }
    });
    film(lt, false); scrim(0.75);
    const q1 = (t - at('L2:إنزيمات')) / 0.4, q2 = (t - at('L2:الرفيع')) / 0.4;
    return label(540, 600, 'إنزيمات هضم', C.gold, q1, 'c') + label(540, 1560, 'جلد رفيع', C.tissue, q2, 'c');
  }

  // ---------------------------------------------------------------- 4. cutaway: cheek skin with an oil gland vs the lip with almost none
  function skinBlock(x, y, w, h, gland, lt, q) {
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#E9B08C'); g.addColorStop(0.18, '#D08A70'); g.addColorStop(1, '#7A3A40'); ctx.fillStyle = g; rr(ctx, x, y, w, h, 30); ctx.fill();
    ctx.fillStyle = 'rgba(255,230,210,.5)'; ctx.fillRect(x + 10, y + 8, w - 20, gland ? 46 : 18); // the outer layer (thick on the cheek, thin on the lip)
    if (gland) { // a hair follicle with its oil gland, oil rising to the surface
      ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x + w * 0.45, y + h * 0.8); ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.4, x + w * 0.48, y - 120); ctx.stroke();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x + w * 0.6, y + h * 0.5, 140, 'rgba(255,209,102,A)', 0.5 * q); ctx.restore();
      ctx.fillStyle = C.gold; for (const [dx, dy, r] of [[0.6, 0.5, 46], [0.66, 0.42, 34], [0.58, 0.58, 38]]) { ctx.beginPath(); ctx.arc(x + w * dx, y + h * dy, r, 0, TAU); ctx.fill(); }
      for (let i = 0; i < 6; i++) { const u = (lt * 0.5 + i / 6) % 1; ctx.globalAlpha = q * (1 - u); ctx.beginPath(); ctx.arc(x + w * 0.5, lerp(y + h * 0.45, y + 10, u), 10, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
      ctx.fillStyle = `rgba(255,209,102,${0.5 * q})`; ctx.fillRect(x + 10, y - 4, w - 20, 12); // the oil film on top
    } else { ctx.fillStyle = 'rgba(255,93,108,.25)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(x + 60 + k * (w - 120) / 5, y + h * 0.35, 16, 0, TAU); ctx.fill(); } }
  }
  function cutaway(lt, t) {
    const tg = at('L3:غددها') - at('L3'), tq = at('L3:قليلة') - at('L3');
    const k0 = { x: 800, y: 1100, z: 1.6 }, c = camera([k0, { t: Math.max(0.6, tg - 0.1), x: 300, y: 1130, z: 1.3, ease: E.inout }, { t: Math.max(tg + 0.4, tq - 0.2), x: 300, y: 1130, z: 1.35, ease: E.inout }, { t: Math.max(tg + 1, tq + 0.4), x: 800, y: 1130, z: 1.3, ease: E.inout }, { t: tq + 2.6, x: 540, y: 1130, z: 0.98, ease: E.inout }], lt);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1A1424'); bg.addColorStop(1, '#0C0A12'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qg = E.out(clamp((t - at('L3:غددها') + 0.2) / 0.6));
    withCam(c, () => { skinBlock(40, 980, 480, 560, true, lt, qg); skinBlock(560, 980, 480, 560, false, lt, 1);
      ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 4; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(540, 820); ctx.lineTo(540, 1640); ctx.stroke(); ctx.setLineDash([]); });
    film(lt, false); scrim(0.75);
    const [ax] = proj(c, 280, 0), [bx] = proj(c, 800, 0), [, ly] = proj(c, 0, 1620), [gx, gy] = proj(c, 330, 1250);
    const q1 = (t - at('L3:غددها')) / 0.4, early = lt < tq - 0.1, mid = lt >= tq - 0.1 && lt < tq + 1.0, late = lt >= tq + 1.0;
    if (early) leader(380, 740, gx, gy, C.gold, q1 * 1.2 - 0.3);
    return (early ? label(380, 700, 'غدد دهنية', C.gold, q1, 'c') : '')
      + (mid ? label(540, 700, 'غدد قليلة جداً', C.bad, (lt - tq + 0.1) / 0.4, 'c') : '')
      + (late ? label(ax, Math.min(1640, ly + 50), 'جلد الوجه', '#fff', (lt - tq - 1.0) / 0.4, 'c') + label(bx, Math.min(1640, ly + 50), 'الشفايف', C.tissue, (lt - tq - 1.1) / 0.4, 'c') : '');
  }

  // ---------------------------------------------------------------- 5. a winter room at night: the heater dries the air, water leaves the lips
  const ROOM = layer(1600, 1700, g => {
    const wg = g.createLinearGradient(0, 0, 0, 1700); wg.addColorStop(0, '#2A2030'); wg.addColorStop(1, '#3A2A2A'); g.fillStyle = wg; g.fillRect(0, 0, 1600, 1700);
    g.fillStyle = '#4A3A34'; g.fillRect(0, 1300, 1600, 400); g.fillStyle = '#7A3030'; rr(g, 200, 1380, 1100, 260, 20); g.fill(); // the rug
    g.strokeStyle = 'rgba(255,220,160,.2)'; g.lineWidth = 6; rr(g, 230, 1400, 1040, 220, 16); g.stroke();
    g.fillStyle = '#0C1428'; rr(g, 980, 300, 420, 520, 10); g.fill(); g.strokeStyle = '#5A4A44'; g.lineWidth = 20; rr(g, 980, 300, 420, 520, 10); g.stroke(); g.beginPath(); g.moveTo(1190, 300); g.lineTo(1190, 820); g.stroke(); // the window
    const r = rng(7); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,200,130,.6)'; g.fillRect(1000 + r() * 380, 500 + r() * 300, 10, 14); }
  });
  function heater(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(0, 10, 150, 26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2A3A4A'; rr(ctx, -120, -120, 240, 130, 20); ctx.fill(); // the tank
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, -300, 300, 'rgba(255,140,60,A)', 0.55 + 0.05 * Math.sin(lt * 9)); ctx.restore();
    ctx.strokeStyle = '#8A8A96'; ctx.lineWidth = 6; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.moveTo(-90 + k * 22, -120); ctx.lineTo(-90 + k * 22, -480); ctx.stroke(); } // the guard
    ctx.fillStyle = '#FF8A3A'; ctx.shadowColor = '#FF8A3A'; ctx.shadowBlur = 40; rr(ctx, -60, -440, 120, 300, 40); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#2A3A4A'; ctx.beginPath(); ctx.ellipse(0, -480, 110, 30, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, -40, -100, 80, 60, 10); ctx.fill(); kreti(0, -70, 46, 1);
    ctx.restore(); }
  function hygro(x, y, r, v, lt) { // a round hygrometer: blue (humid) on the left to amber (dry) on the right; v 0..1 = dryness
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#E8E4DA'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8A6A4A'; ctx.lineWidth = 14; ctx.stroke();
    const ag = ctx.createLinearGradient(-r, 0, r, 0); ag.addColorStop(0, C.water); ag.addColorStop(1, C.heat); ctx.strokeStyle = ag; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(0, 0, r * 0.72, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    ctx.save(); ctx.translate(-r * 0.36, -r * 0.2); ctx.scale(2.2, 2.2); ctx.strokeStyle = C.water; ctx.lineWidth = 1.6; ctx.stroke(new Path2D('M0 -8 C0 -8 -5 -2 -5 1 a5 5 0 0 0 10 0 C5 -2 0 -8 0 -8 Z')); ctx.restore();
    ctx.save(); ctx.translate(r * 0.36, -r * 0.18); ctx.scale(2.2, 2.2); ctx.strokeStyle = C.heat; ctx.lineWidth = 1.6; ctx.stroke(new Path2D('M0 -6 a6 6 0 1 0 0.01 0 M0 -10 V-8 M0 8 V10 M-10 0 H-8 M8 0 H10')); ctx.restore();
    const a = Math.PI * (1.15 + 0.7 * v) + Math.sin(lt * 9) * 0.01; ctx.strokeStyle = '#1A1A22'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78); ctx.stroke();
    ctx.fillStyle = '#1A1A22'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fill(); ctx.restore(); }
  function dryRoom(lt, t) {
    const td = at('L4:الجاف') - at('L4'), ts = at('L4:يسحب') - at('L4');
    const k0 = { x: 640, y: 1000, z: 1.05 }, c = camera([k0, { t: Math.max(0.5, td + 0.3), x: 580, y: 880, z: 1.25, ease: E.inout }, { t: Math.max(td + 0.9, ts + 0.3), x: 400, y: 1060, z: 1.3, ease: E.inout }, { t: ts + 2.6, x: 500, y: 1000, z: 1.05, ease: E.inout }], lt);
    withCam(camD(c, k0, 0.5), () => ctx.drawImage(ROOM, -260, 140));
    const qd = E.inout(clamp((t - at('L4:الجاف') + 0.2) / 1.2)), qs = E.out(clamp((t - at('L4:يسحب') + 0.1) / 0.6));
    withCam(c, () => {
      heater(720, 1560, 0.9, lt);
      // heat shimmer above the heater, rising
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,162,67,.18)'; ctx.lineWidth = 14; for (let i = 0; i < 5; i++) { ctx.beginPath(); for (let k = 0; k <= 14; k++) { const y = 1100 - k * 30, x = 660 + i * 30 + Math.sin(k * 0.6 + lt * 3 + i) * 16; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(568, 772, 104, 0, TAU); ctx.fill(); ctx.fillStyle = '#8A8A96'; ctx.beginPath(); ctx.arc(560, 652, 6, 0, TAU); ctx.fill(); ctx.strokeStyle = '#6A6A76'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(560, 652); ctx.lineTo(500, 690); ctx.moveTo(560, 652); ctx.lineTo(620, 690); ctx.stroke();
      hygro(560, 760, 100, lerp(0.25, 0.92, qd), lt);
      face(240, 1120, 0.85, lt, { crack: 0.3 });
      for (const m of MOL.slice(0, 16)) { const u = ((m.ph + lt * 0.3 * m.sp) % 1); molecule(340 + u * 260 + Math.sin(lt + m.rot) * 20, 1120 - u * 420 + (m.x % 60), 0.6, qs * clamp(u * 6) * clamp((1 - u) * 4), m.rot + lt); }
    });
    film(lt, true); scrim(0.75);
    const [hx, hy] = proj(c, 560, 760), hr = 100 * c.z; return label(540, 1640, 'هوى جاف بالغرفة', C.heat, (t - at('L4:الجاف')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 6. three tips: a big 3 over the shelf
  function shelf(lt, c, k0) {
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#1E2A34'); wg.addColorStop(1, '#10161E'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => { ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 3; for (let x = -400; x < 1600; x += 120) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 2400); ctx.stroke(); } for (let y = -400; y < 2400; y += 120) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1600, y); ctx.stroke(); } glow(300, 700, 600, 'rgba(255,230,190,A)', 0.12); });
    withCam(c, () => { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(14px)'; ctx.fillRect(-200, 1500, 1500, 40); ctx.filter = 'none'; const sg = ctx.createLinearGradient(0, 1440, 0, 1500); sg.addColorStop(0, '#E8E2D8'); sg.addColorStop(1, '#A8A098'); ctx.fillStyle = sg; ctx.fillRect(-200, 1440, 1500, 60); });
  }
  function balm(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); // a squeeze tube of petroleum-jelly balm, cap down, Kreti label
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 4, 90, 14, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2A2A34'; rr(ctx, -46, -90, 92, 90, 14); ctx.fill();
    const tg = ctx.createLinearGradient(-80, 0, 80, 0); tg.addColorStop(0, '#D8D4E8'); tg.addColorStop(0.5, '#FFFFFF'); tg.addColorStop(1, '#B8B4CC'); ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-70, -90); ctx.lineTo(-90, -440); ctx.lineTo(90, -440); ctx.lineTo(70, -90); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#C8C4D8'; rr(ctx, -96, -470, 192, 34, 6); ctx.fill();
    ctx.fillStyle = '#912EE8'; rr(ctx, -66, -360, 132, 170, 16); ctx.fill(); kreti(0, -300, 84, 1); ctx.fillStyle = '#fff'; ctx.font = '800 24px Rubik'; ctx.textAlign = 'center'; ctx.fillText('LIP', 0, -214);
    ctx.restore(); }
  function jar(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); // a small tub of petroleum jelly, open, glossy
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 4, 140, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#5A8ABA'; rr(ctx, -120, -150, 240, 150, 24); ctx.fill(); ctx.fillStyle = '#F4ECD0'; ctx.beginPath(); ctx.ellipse(0, -150, 120, 30, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.ellipse(-30, -156, 40, 8, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E8F0FF'; rr(ctx, -80, -110, 160, 70, 12); ctx.fill(); ctx.strokeStyle = C.water; ctx.lineWidth = 6; ctx.stroke(new Path2D('M0 -100 C0 -100 -16 -80 -16 -68 a16 16 0 0 0 32 0 C16 -80 0 -100 0 -100 Z'));
    ctx.restore(); }
  function waterGlass(x, y, s, lt, fill) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 4, 90, 14, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.moveTo(-80, -300); ctx.lineTo(-64, 0); ctx.lineTo(64, 0); ctx.lineTo(80, -300); ctx.closePath(); ctx.clip();
    ctx.fillStyle = 'rgba(88,174,255,.55)'; const wy = lerp(0, -250, fill) + Math.sin(lt * 4) * 3; ctx.fillRect(-90, wy, 180, 400); ctx.fillStyle = 'rgba(200,230,255,.6)'; ctx.fillRect(-90, wy, 180, 6); ctx.restore();
    ctx.strokeStyle = 'rgba(220,240,255,.8)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-80, -300); ctx.lineTo(-64, 0); ctx.lineTo(64, 0); ctx.lineTo(80, -300); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-60, -280, 10, 240); ctx.restore(); }
  function three(lt, t) {
    const k0 = { x: 540, y: 1150, z: 1.0 }, t3 = at('L5:3') - at('L5'), c = camera([k0, { t: Math.max(0.4, t3), x: 540, y: 1180, z: 1.08, ease: E.inout }, { t: t3 + 2.2, x: 540, y: 1220, z: 1.2, ease: E.inout }], lt);
    shelf(lt, c, k0);
    const q3 = E.back(clamp((t - at('L5:3') + 0.1) / 0.5));
    withCam(c, () => { const a = (k, q) => { ctx.save(); ctx.globalAlpha = clamp(q * 3); ctx.translate(0, (1 - E.out(clamp(q))) * 60); k(); ctx.restore(); };
      a(() => balm(260, 1440, 0.62), clamp((t - at('L5:3') + 0.05) / 0.4)); a(() => jar(540, 1440, 0.7), clamp((t - at('L5:3') - 0.1) / 0.4)); a(() => waterGlass(820, 1440, 0.75, lt, 0.7), clamp((t - at('L5:3') - 0.25) / 0.4)); });
    film(lt, false); scrim(0.75);
    const n = Math.round(lerp(0, 3, E.expo(clamp((t - at('L5:3') + 0.15) / 0.5))));
    return q3 <= 0 ? '' : `<div style="position:absolute;left:0;right:0;top:600px;text-align:center;font-weight:900;font-size:300px;line-height:1;color:${C.gold};opacity:${clamp(q3 * 3)};transform:scale(${0.6 + 0.4 * q3});text-shadow:0 0 60px ${C.gold}88">${num(String(n))}</div>`;
  }
  function tipBalm(lt, t) {
    const tf = at('L6:فازلين') - at('L6'), k0 = { x: 545, y: 1200, z: 1.4 }, c = camera([k0, { t: Math.max(0.5, tf), x: 380, y: 1150, z: 1.6, ease: E.inout }, { t: tf + 1.4, x: 560, y: 1170, z: 1.3, ease: E.inout }, { t: tf + 3.4, x: 540, y: 1180, z: 1.2 }], lt);
    shelf(lt, c, k0);
    withCam(c, () => { balm(330, 1440, 0.62); jar(560, 1440, 0.7); });
    film(lt, false); scrim(0.75);
    return rise((t - at('L6:فازلين')) / 0.4, card(C.good, ICON.check, 'فازلين'), 'position:absolute;left:0;right:0;top:600px;display:flex;justify-content:center')
      + rise((t - at('L6:عطر')) / 0.4, xcard(SPRAY, 'بلا عطر', (t - at('L6:عطر') - 0.2) / 0.2), 'position:absolute;left:0;right:0;top:740px;display:flex;justify-content:center')
      + rise((t - at('L6:نعناع')) / 0.4, xcard(LEAF, 'بلا نعناع', (t - at('L6:نعناع') - 0.2) / 0.2), 'position:absolute;left:0;right:0;top:880px;display:flex;justify-content:center');
  }

  // ---------------------------------------------------------------- 8. macro: a flake of skin, the teeth come close, a red X
  function peel(lt, t) {
    const ta = at('L7:تقشر') - at('L7'), tj = at('L7:تجرحها') - at('L7');
    const k0 = { x: 600, y: 1150, z: 1.0 }, c = camera([k0, { t: Math.max(0.5, ta), x: 640, y: 1130, z: 1.15, ease: E.inout }, { t: Math.max(ta + 0.6, tj + 0.2), x: 700, y: 1170, z: 1.45, ease: E.inout }, { t: tj + 2, x: 690, y: 1170, z: 1.5 }], lt);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#20141C'); bg.addColorStop(1, '#0C080C'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qt = E.inout(clamp((t - at('L7:تقشر') + 0.4) / 0.8)) * (1 - E.inout(clamp((t - at('L7:تقشر') - 0.5) / 0.4))), qj = E.out(clamp((t - at('L7:تجرحها') + 0.1) / 0.5));
    withCam(c, () => {
      ctx.drawImage(LIPTEX, -210, 1150, 1500, 900);
      // the top teeth coming down from above (the upper lip lifted), soft-focus
      ctx.save(); ctx.filter = 'blur(2px)'; ctx.fillStyle = '#7A3A40'; ctx.fillRect(-200, lerp(480, 880, qt) - 400, 1500, 400);
      for (let k = 0; k < 6; k++) { const tx = 300 + k * 130, ty = lerp(480, 880, qt); const tg = ctx.createLinearGradient(0, ty - 20, 0, ty + 180); tg.addColorStop(0, '#E8E2D4'); tg.addColorStop(1, '#FFFFFF'); ctx.fillStyle = tg; rr(ctx, tx, ty - 20, 118, 200, 30); ctx.fill(); }
      ctx.restore();
      // the flake: a thin curl of skin lifting off the lip, then torn (a red crack under it)
      const lift = E.out(clamp((t - at('L7:تقشر') + 0.3) / 0.6)); ctx.fillStyle = '#F2C8C0'; ctx.beginPath(); ctx.moveTo(560, 1150); ctx.quadraticCurveTo(640, 1150 - 120 * lift, 760, 1150 - 160 * lift); ctx.lineTo(770, 1150 - 140 * lift); ctx.quadraticCurveTo(660, 1150 - 60 * lift, 600, 1160); ctx.fill();
      if (qj > 0) { ctx.strokeStyle = C.bad; ctx.lineWidth = 10 * qj; ctx.shadowColor = C.bad; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(560, 1162); ctx.lineTo(620, 1200); ctx.lineTo(690, 1176); ctx.lineTo(770, 1214); ctx.stroke(); ctx.shadowBlur = 0; }
    });
    film(lt, false); scrim(0.8);
    return rise((t - at('L7:لا')) / 0.35, xcard('M7 3 C4 3 4 7 5 10 C6 13 7 21 9 21 C11 21 10 15 12 15 C14 15 13 21 15 21 C17 21 18 13 19 10 C20 7 20 3 17 3 C15 3 14 4 12 4 C10 4 9 3 7 3 Z', 'لا تقشرها بأسنانك', (t - at('L7:تقشر')) / 0.2), 'position:absolute;left:0;right:0;top:1440px;display:flex;justify-content:center')
      + '';
  }

  // ---------------------------------------------------------------- 9. a bedroom at night: a glass of water, a humidifier misting
  const BED = layer(1600, 1700, g => {
    const wg = g.createLinearGradient(0, 0, 0, 1700); wg.addColorStop(0, '#14182A'); wg.addColorStop(1, '#22202E'); g.fillStyle = wg; g.fillRect(0, 0, 1600, 1700);
    g.fillStyle = '#0A1022'; rr(g, 160, 260, 460, 600, 10); g.fill(); g.strokeStyle = '#3A3A4A'; g.lineWidth = 18; rr(g, 160, 260, 460, 600, 10); g.stroke(); g.beginPath(); g.moveTo(390, 260); g.lineTo(390, 860); g.stroke();
    g.fillStyle = 'rgba(230,236,255,.85)'; g.beginPath(); g.arc(520, 380, 40, 0, TAU); g.fill(); // the moon in the window
    g.fillStyle = '#3A2A24'; g.fillRect(0, 1300, 1600, 400); g.fillStyle = '#3A2E4A'; for (let k = 0; k < 6; k++) { rr(g, 640 + k * 34, 230, 40, 700, 20); g.fill(); } // the curtain
  });
  function humidifier(x, y, s, lt, q) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 4, 120, 18, 0, 0, TAU); ctx.fill();
    const bg = ctx.createLinearGradient(-100, 0, 100, 0); bg.addColorStop(0, '#C8D0E0'); bg.addColorStop(0.5, '#F4F6FA'); bg.addColorStop(1, '#A8B0C0'); ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(-120, -200, -60, -280); ctx.lineTo(60, -280); ctx.quadraticCurveTo(120, -200, 100, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(88,174,255,.35)'; ctx.fillRect(-80, -130, 160, 110); ctx.fillStyle = '#3A3A4A'; ctx.beginPath(); ctx.ellipse(0, -282, 50, 14, 0, 0, TAU); ctx.fill();
    kreti(0, -190, 56, 0.95);
    ctx.save(); ctx.filter = 'blur(16px)'; for (let i = 0; i < 6; i++) { const u = (lt * 0.35 + i / 6) % 1; ctx.fillStyle = `rgba(230,240,255,${0.35 * q * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.ellipse(Math.sin(u * 5 + i) * 30 * u, -300 - u * 220, 40 + u * 90, 30 + u * 60, 0, 0, TAU); ctx.fill(); } ctx.restore();
    ctx.restore(); }
  function bedroom(lt, t) {
    const tm = at('L8:مي') - at('L8'), tj = at('L8:جهاز') - at('L8');
    const k0 = { x: 440, y: 1200, z: 1.35 }, c = camera([k0, { t: Math.max(0.5, tm + 0.3), x: 360, y: 1260, z: 1.6, ease: E.inout }, { t: Math.max(tm + 0.9, tj + 0.3), x: 640, y: 1180, z: 1.2, ease: E.inout }, { t: tj + 2.4, x: 600, y: 1150, z: 1.05, ease: E.inout }], lt);
    withCam(camD(c, k0, 0.6), () => { ctx.drawImage(BED, -260, 140); ctx.save(); ctx.beginPath(); ctx.rect(-100, 400, 460, 600); ctx.clip(); const r = rng(3); ctx.strokeStyle = 'rgba(200,215,240,.3)'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = -80 + r() * 420, y = 400 + ((r() * 600 + lt * 700) % 600); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 40); ctx.stroke(); } ctx.restore(); });
    const qm = 1, qh = E.out(clamp((t - at('L8:جهاز') + 0.1) / 0.8));
    withCam(c, () => {
      const tg = ctx.createLinearGradient(0, 1400, 0, 1460); tg.addColorStop(0, '#8A6A4A'); tg.addColorStop(1, '#5A3A2A'); ctx.fillStyle = tg; rr(ctx, 160, 1400, 760, 60, 10); ctx.fill(); ctx.fillStyle = '#4A3020'; ctx.fillRect(200, 1460, 40, 400); ctx.fillRect(840, 1460, 40, 400); // the night table
      waterGlass(360, 1400, 0.75, lt, lerp(0.1, 0.75, qm)); humidifier(700, 1400, 0.8, lt, qh);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(560, 1100, 500, 'rgba(255,200,140,A)', 0.12); ctx.restore();
    });
    film(lt, true); scrim(0.75);
    return rise((t - at('L8:مي')) / 0.4, card(C.water, GLASS, 'اشرب مي'), 'position:absolute;left:0;right:0;top:560px;display:flex;justify-content:center')
      + rise((t - at('L8:جهاز')) / 0.4, card(C.good, MIST, 'جهاز ترطيب'), 'position:absolute;left:0;right:0;top:700px;display:flex;justify-content:center');
  }

  // ---------------------------------------------------------------- 10. a clinic door at night with a green cross
  function clinic(lt, t) {
    const k0 = { x: 540, y: 800, z: 1.2 }, td = at('L9:طبيب') - at('L9'), c = camera([k0, { t: Math.max(0.6, td), x: 540, y: 1250, z: 1.05, ease: E.inout }, { t: td + 2, x: 540, y: 1300, z: 1.3, ease: E.inout }], lt);
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#060A16'); sky.addColorStop(1, '#141A2A'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.fillStyle = '#E8E2D4'; ctx.fillRect(-200, 560, 1500, 1100); ctx.fillStyle = '#C8C0B0'; for (let y = 600; y < 1660; y += 60) ctx.fillRect(-200, y, 1500, 3);
      // the green cross sign
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 760, 260, 'rgba(124,242,154,A)', 0.3 + 0.05 * Math.sin(lt * 3)); ctx.restore();
      ctx.save(); ctx.translate(540, 760); ctx.scale(7, 7); ctx.translate(-12, -12); ctx.fillStyle = C.good; ctx.shadowColor = C.good; ctx.shadowBlur = 8; ctx.fill(new Path2D(CROSS)); ctx.restore();
      // the door: glass with warm light inside, a step
      ctx.fillStyle = '#2A3040'; rr(ctx, 330, 980, 420, 680, 10); ctx.fill(); const op = E.inout(clamp((t - at('L9:طبيب') + 0.1) / 0.8)) * 90; ctx.fillStyle = '#FFE9C0'; ctx.fillRect(360, 1010, 360, 620); ctx.fillStyle = 'rgba(120,96,70,.55)'; rr(ctx, 470, 1300, 140, 120, 10); ctx.fill(); ctx.fillStyle = 'rgba(200,220,240,.55)'; rr(ctx, 360 - op, 1010, 170, 620, 6); ctx.fill(); rr(ctx, 550 + op, 1010, 170, 620, 6); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(380 - op, 1030, 16, 560); ctx.fillRect(570 + op, 1030, 16, 560);
      ctx.fillStyle = '#B8B0A0'; ctx.fillRect(280, 1660, 520, 40); ctx.fillStyle = '#3A3A46'; ctx.fillRect(-200, 1700, 1500, 400);
      ctx.fillStyle = 'rgba(16,12,26,.92)'; rr(ctx, 600, 1240, 90, 90, 14); ctx.fill(); kreti(645, 1285, 70, 1);
      // two potted plants by the door
      for (const px of [200, 880]) { ctx.fillStyle = '#5A3A2A'; rr(ctx, px - 60, 1560, 120, 110, 12); ctx.fill(); ctx.fillStyle = '#2A5A3A'; for (let k = 0; k < 6; k++) { ctx.save(); ctx.translate(px, 1570); ctx.rotate(-1 + k * 0.4); ctx.beginPath(); ctx.ellipse(0, -80, 18, 80, 0, 0, TAU); ctx.fill(); ctx.restore(); } }
    });
    film(lt, false); scrim(0.75);
    return '';
  }
  function end(lt, t) {
    const k0 = { x: 380, y: 1000, z: 1.25 }, c = camera([k0, { t: 5, x: 420, y: 990, z: 1.15, ease: E.inout }], lt);
    balcony(lt, c, k0);
    dim(0.6); film(lt, false); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 560, y: 965 }, draw: evaporate },
    { from: 'L2', enter: { type: 'morph' }, draw: enzymes },
    { from: 'L3', enter: { type: 'pull', x: 600, y: 790 }, draw: cutaway },
    { from: 'L4', enter: { type: 'iris', x: 740, y: 1130, color: 'rgba(255,162,67,A)' }, draw: dryRoom },
    { from: 'L5', enter: { type: 'whipU' }, draw: three },
    { from: 'L6', enter: { type: 'zoom', x: 240, y: 1040 }, draw: tipBalm },
    { from: 'L7', enter: { type: 'whipR' }, draw: peel },
    { from: 'L8', enter: { type: 'dip' }, draw: bedroom },
    { from: 'L9', enter: { type: 'iris', x: 540, y: 620, color: 'rgba(124,242,154,A)' }, draw: clinic },
    { from: 'L10', enter: { type: 'pull', x: 900, y: 960 }, draw: end }
  ];
})();
