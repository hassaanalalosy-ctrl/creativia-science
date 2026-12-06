// Reel: shivering is the body's heater. When you get cold the brain (hypothalamus) makes the muscles contract fast and out of sync;
// no movement is done, the energy becomes heat. Strong shivering raises heat production about 4 to 5 times resting (National
// Academies "Nutritional Needs in Cold and High-Altitude Environments", ch. 9; Eyolfson et al. 2001, peak 4.9 x resting).
// Twist: if a person is still cold and the shivering stops, it is not improvement, it can mean severe hypothermia (Mayo Clinic first
// aid; Mass General Brigham). Hypothermia = body temperature below 35 C (CDC; Mass General Brigham). Signs: shivering, confusion,
// slurred speech, drowsiness, fumbling hands (CDC; Mayo); infants: bright red cold skin, very low energy (CDC; Mayo). What to do:
// remove wet clothing, dry warm layers, warm the centre of the body (chest, neck), get medical help (CDC; Mayo).
// Trend: Iraq's meteorological authority, 5 Dec 2026: first polar cold wave from 8 Dec, protect children and the elderly.
// Worlds: a cold Baghdad street at night, a man at a bus stop shivering, a warm glow inside → whipU: the sky, the cold wave → zoom:
// a thermal bust, the brain signals the muscles → morph: muscle fibres shivering, heat, x5 → dip: the street, the man no longer
// shivers, frost, red pulse → zoom: a body-temperature scale falls below 35 → whipL: four sign cards → reveal: a baby's cold room
// → iris: the thermal bust warms from the chest and neck, dry clothes → whipR: an ambulance arrives → pull: the street, end card.
// Kreti: a poster on the bus stop, the end card. Colours: cool (cold), heat (warmth), bad (danger), good (safe steps), tissue (brain).
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const TAU = Math.PI * 2;
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620); };
  const kreti = (x, y, s, a = 0.95) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const big = (txt, col, size = 110) => `<div style="direction:rtl;font-weight:900;font-size:${size}px;line-height:1.1;color:${col};text-shadow:0 0 50px ${col}88,0 4px 16px rgba(0,0,0,.7);text-align:center">${txt}</div>`;
  const SPEECH = 'M4 5 H20 V16 H10 L5 20 V16 H4 Z M8 9 H16 M8 12 H13';
  const ZZZ = 'M5 6 H11 L5 12 H11 M13 11 H19 L13 18 H19';
  const SHIRT = 'M8 3 L4 6 L6 10 L8 9 V21 H16 V9 L18 10 L20 6 L16 3 C15 5 9 5 8 3 Z';
  const FLOOR = 1600;

  // ---------------------------------------------------------------- the city behind: night sky, moon, rooftops with tanks, palms, a dome
  const SKY = layer(2200, 1500, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1500); sg.addColorStop(0, '#04060F'); sg.addColorStop(0.6, '#101830'); sg.addColorStop(1, '#26304A'); g.fillStyle = sg; g.fillRect(0, 0, 2200, 1500);
    const r = rng(17); for (let i = 0; i < 150; i++) { g.fillStyle = `rgba(230,240,255,${0.2 + r() * 0.6})`; const s = r() < 0.1 ? 4 : 2; g.fillRect(r() * 2200, r() * 900, s, s); }
    const mg = g.createRadialGradient(600, 260, 0, 600, 260, 240); mg.addColorStop(0, 'rgba(210,230,255,.35)'); mg.addColorStop(1, 'rgba(210,230,255,0)'); g.fillStyle = mg; g.fillRect(360, 20, 480, 480);
    g.fillStyle = '#E8F0FF'; g.beginPath(); g.arc(600, 260, 56, 0, TAU); g.fill();
    const rb = rng(23); let x = -40;
    while (x < 2240) { const w = 140 + rb() * 220, h = 180 + rb() * 280; g.fillStyle = '#0A0E1C'; g.fillRect(x, 1500 - h, w, h); g.fillRect(x - 4, 1500 - h - 14, w + 8, 14);
      if (rb() < 0.6) { const tx = x + 20 + rb() * (w - 70); g.fillRect(tx, 1500 - h - 70, 6, 56); g.fillRect(tx + 40, 1500 - h - 70, 6, 56); rr(g, tx - 6, 1500 - h - 120, 58, 56, 10); g.fill(); }
      for (let k = 0; k < 4; k++) if (rb() < 0.4) { g.fillStyle = `rgba(255,${180 + rb() * 40 | 0},120,.55)`; g.fillRect(x + 16 + rb() * (w - 40), 1500 - h + 40 + rb() * (h - 80), 18, 24); }
      x += w + 10 + rb() * 30; }
    g.fillStyle = '#0A0E1C'; g.beginPath(); g.arc(1500, 1160, 120, Math.PI, 0); g.fill(); g.fillRect(1376, 1160, 248, 340); g.fillRect(1680, 880, 34, 620); g.beginPath(); g.moveTo(1672, 885); g.lineTo(1697, 820); g.lineTo(1722, 885); g.fill();
    for (const [px, ph] of [[300, 440], [1000, 400], [1950, 460]]) { g.strokeStyle = '#0A0E1C'; g.lineWidth = 16; g.beginPath(); g.moveTo(px, 1500); g.quadraticCurveTo(px + 20, 1500 - ph / 2, px + 6, 1500 - ph); g.stroke(); g.fillStyle = '#0A0E1C'; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.45; g.beginPath(); g.ellipse(px + 6 + Math.cos(a) * 60, 1500 - ph + 30 + Math.sin(a) * 26, 70, 14, a, 0, TAU); g.fill(); } }
  });
  function icyAir(lt, a, seed = 5) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < 70; i++) { const sp = 40 + r() * 80, x = (r() * W + Math.sin(lt * 0.7 + i) * 30 + lt * 30) % W, y = (r() * H + lt * sp) % H; ctx.fillStyle = `rgba(210,235,255,${(0.2 + r() * 0.35) * a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); } }); }

  // ---------------------------------------------------------------- a man seen from behind, hunched, arms crossed in front (hands hidden), wool hat, scarf
  // origin = between the feet on the ground; height ~ 360 * s. o.shake 0..1, o.warm 0..1 (a thermal glow), o.frost 0..1, o.breath
  function man(x, y, s, t, o = {}) { const sh = o.shake || 0; ctx.save(); ctx.translate(x + Math.sin(t * 57) * 5 * sh, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 2, 70, 13, 0, 0, TAU); ctx.fill();
    ctx.translate(0, Math.sin(t * 43) * 2 * sh);
    for (const sd of [-1, 1]) { ctx.fillStyle = '#22262F'; ctx.beginPath(); ctx.moveTo(sd * 2, -160); ctx.lineTo(sd * 40, -160); ctx.quadraticCurveTo(sd * 40, -90, sd * 32, -70); ctx.lineTo(sd * 28, -14); ctx.lineTo(sd * 8, -14); ctx.lineTo(sd * 6, -80); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sd * 12, -86); ctx.quadraticCurveTo(sd * 22, -80, sd * 32, -86); ctx.stroke(); ctx.fillStyle = '#121418'; rr(ctx, sd < 0 ? -38 : 0, -18, 38, 20, 8); ctx.fill(); ctx.fillStyle = '#0A0B0E'; ctx.fillRect(sd < 0 ? -38 : 26, -6, 12, 8); }
    const jg = ctx.createLinearGradient(0, -320, 0, -140); jg.addColorStop(0, '#3E5674'); jg.addColorStop(1, '#25354C'); ctx.fillStyle = jg;
    // the puffer jacket: hunched shoulders (raised), a long body down to the hips
    ctx.beginPath(); ctx.moveTo(-46, -306); ctx.quadraticCurveTo(-66, -300, -64, -268); ctx.lineTo(-56, -146); ctx.quadraticCurveTo(0, -132, 56, -146); ctx.lineTo(64, -268); ctx.quadraticCurveTo(66, -300, 46, -306); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (const yy of [-270, -235, -200, -166]) { ctx.beginPath(); ctx.moveTo(-60, yy); ctx.quadraticCurveTo(0, yy + 8, 60, yy); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(0, -142); ctx.stroke();
    // upper arms pressed to the sides, bending forward at the elbows (forearms and hands are in front of the body, hidden)
    for (const sd of [-1, 1]) { ctx.fillStyle = '#2E4460'; ctx.beginPath(); ctx.moveTo(sd * 50, -296); ctx.quadraticCurveTo(sd * 78, -286, sd * 74, -250); ctx.lineTo(sd * 68, -196); ctx.quadraticCurveTo(sd * 60, -182, sd * 46, -190); ctx.lineTo(sd * 44, -280); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.moveTo(sd * 58, -250); ctx.quadraticCurveTo(sd * 66, -244, sd * 70, -232); ctx.stroke(); }
    if (o.warm > 0) add(() => { glow(0, -230, 140, 'rgba(255,162,67,A)', 0.3 * o.warm); glow(0, -320, 60, 'rgba(255,162,67,A)', 0.2 * o.warm); });
    // scarf, neck, head with a wool hat
    ctx.fillStyle = '#8A3040'; rr(ctx, -30, -330, 60, 30, 12); ctx.fill(); ctx.fillStyle = '#7A2836'; rr(ctx, 14, -318, 18, 60, 8); ctx.fill();
    ctx.fillStyle = '#B07A56'; ctx.beginPath(); ctx.ellipse(-24, -356, 5, 9, 0, 0, TAU); ctx.ellipse(24, -356, 5, 9, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1A1412'; ctx.beginPath(); ctx.ellipse(0, -358, 24, 27, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#C8C0B0'; ctx.beginPath(); ctx.moveTo(-26, -360); ctx.quadraticCurveTo(-28, -400, 0, -402); ctx.quadraticCurveTo(28, -400, 26, -360); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#A8A090'; rr(ctx, -27, -370, 54, 12, 5); ctx.fill(); ctx.fillStyle = '#D8D0C0'; ctx.beginPath(); ctx.arc(0, -404, 9, 0, TAU); ctx.fill();
    if (o.frost > 0) { const r = rng(88); add(() => { for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(215,240,255,${0.5 * o.frost})`; ctx.beginPath(); ctx.arc(-60 + r() * 120, -310 + r() * 30, 2 + r() * 2, 0, TAU); ctx.arc(-26 + r() * 52, -404 + r() * 12, 1.5 + r() * 2, 0, TAU); ctx.fill(); } }); }
    ctx.restore();
    // breath: a small cloud of vapour drifting from the left of his head (he looks slightly left)
    if (o.breath !== false) for (let k = 0; k < 3; k++) { const u = (t * 0.7 + k / 3) % 1; ctx.save(); ctx.globalAlpha = 0.45 * Math.sin(Math.PI * u); ctx.fillStyle = 'rgba(220,235,255,.7)'; ctx.filter = 'blur(5px)'; ctx.beginPath(); ctx.ellipse(x - (28 + 60 * u) * s, y - (348 + 14 * u) * s, (8 + 18 * u) * s, (6 + 10 * u) * s, 0, 0, TAU); ctx.fill(); ctx.filter = 'none'; ctx.restore(); }
  }
  // ---------------------------------------------------------------- the street at night: a wet road, a lamp, a bus stop with a Kreti poster
  function street(c, k0, lt, o = {}) {
    ctx.fillStyle = '#04060F'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.35), () => ctx.drawImage(SKY, -560, -60));
    withCam(c, () => {
      const rg = ctx.createLinearGradient(0, FLOOR - 120, 0, 2500); rg.addColorStop(0, '#1A1E28'); rg.addColorStop(1, '#0C0E14'); ctx.fillStyle = rg; ctx.fillRect(-1600, FLOOR - 120, 4400, 1200);
      ctx.fillStyle = '#2A2E38'; ctx.fillRect(-1600, FLOOR - 130, 4400, 16); ctx.fillStyle = '#3A3E48'; ctx.fillRect(-1600, FLOOR, 4400, 14); // kerb
      ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let x = -1600; x < 2800; x += 240) ctx.fillRect(x, FLOOR + 220, 120, 10); // lane marks
      add(() => { glow(-80, FLOOR + 160, 360, 'rgba(255,200,130,A)', 0.18); glow(1100, FLOOR + 200, 300, 'rgba(160,190,255,A)', 0.1); }); // reflections on the wet road
      // the street lamp
      ctx.fillStyle = '#2A2E38'; ctx.fillRect(-90, 620, 14, FLOOR - 620); ctx.fillRect(-90, 620, 120, 12); ctx.fillStyle = '#FFE2B0'; rr(ctx, 0, 626, 60, 20, 8); ctx.fill(); add(() => { glow(30, 650, 560, 'rgba(255,200,130,A)', 0.3); glow(30, 650, 120, 'rgba(255,230,180,A)', 0.6); });
      // the bus stop shelter: a roof, two posts, a back panel with a poster
      ctx.fillStyle = '#3A404C'; ctx.fillRect(360, 900, 14, FLOOR - 140 - 900); ctx.fillRect(980, 900, 14, FLOOR - 140 - 900); ctx.fillStyle = '#4A505C'; rr(ctx, 340, 880, 680, 34, 8); ctx.fill();
      ctx.fillStyle = 'rgba(140,170,210,.12)'; ctx.fillRect(374, 914, 606, FLOOR - 140 - 914); ctx.strokeStyle = 'rgba(200,220,255,.2)'; ctx.lineWidth = 3; ctx.strokeRect(374, 914, 606, FLOOR - 140 - 914);
      { const pa = o.poster === undefined ? 1 : o.poster; ctx.save(); ctx.globalAlpha = pa; ctx.fillStyle = 'rgba(16,12,26,.92)'; rr(ctx, 720, 980, 160, 220, 14); ctx.fill(); kreti(800, 1060, 110, 1); ctx.fillStyle = 'rgba(192,139,255,.5)'; ctx.fillRect(740, 1140, 120, 8); ctx.fillRect(760, 1160, 80, 8); ctx.restore(); }
      ctx.fillStyle = '#2A2E38'; rr(ctx, 420, FLOOR - 250, 300, 22, 8); ctx.fill(); ctx.fillRect(440, FLOOR - 230, 12, 100); ctx.fillRect(690, FLOOR - 230, 12, 100); // bench
      if (o.man !== false) man(o.mx || 560, FLOOR - 120, o.ms || 1.25, lt, o);
    });
  }

  // ---------------------------------------------------------------- 1. hook: the man shivers; at "مدفأة" a warm glow lights inside him
  function hook(lt, t) {
    const tm = at('L0:مدفأة') - at('L0');
    const k0 = { x: 560, y: 1150, z: 0.9 }, c = camera([k0, { t: Math.max(0.8, tm - 0.6), x: 560, y: 1230, z: 1.25 }, { t: tm + 0.3, x: 560, y: 1240, z: 1.45, ease: E.out }, { t: tm + 2.6, x: 590, y: 1230, z: 1.5 }], lt);
    const qw = E.out(clamp((t - at('L0:مدفأة') + 0.15) / 0.5));
    street(c, k0, lt, { shake: 1, warm: qw });
    icyAir(lt, 0.8); film(lt, false); scrim(0.75);
    return '';
  }
  // ---------------------------------------------------------------- 2. the sky: the polar wave sweeping over the city; the man small below
  function sky(lt, t) {
    const tq = at('L1:قطبية') - at('L1'), tk = at('L1:خطة') - at('L1');
    const k0 = { x: 560, y: 1240, z: 1.2 }, c = camera([k0, { t: Math.max(0.8, tq), x: 520, y: 640, z: 0.9 }, { t: Math.max(tq + 0.8, tk - 0.4), x: 540, y: 760, z: 0.85 }, { t: tk + 0.4, x: 560, y: 1200, z: 1.15 }, { t: tk + 2.4, x: 565, y: 1210, z: 1.2 }], lt);
    const qw = E.out(clamp((t - at('L1') + 0.2) / 1.2)), qk = E.out(clamp((t - at('L1:خطة') + 0.1) / 0.5));
    street(c, k0, lt, { shake: 1, warm: 0.25 + 0.5 * qk });
    withCam(camD(c, k0, 0.6), () => add(() => { for (let k = 0; k < 7; k++) { const ph = lt * (0.5 + k * 0.07) + k; ctx.strokeStyle = `rgba(127,224,255,${0.13 * qw})`; ctx.lineWidth = 50 - k * 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, x = -300 + u * 1700 + ((ph * 300) % 400) - 200, y = 60 + k * 150 + u * 520 + Math.sin(u * 6 + ph) * 50; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }));
    icyAir(lt, 0.6 + 0.4 * qw, 9); film(lt, false); scrim(0.75);
    return (t < at('L1:خطة') - 0.5 ? label(540, 700, 'موجة برد قطبية', C.cool, (t - at('L1:قطبية')) / 0.4, 'c') : '');
  }
  // ---------------------------------------------------------------- the thermal bust (scenes 3 and 9): head, neck, shoulders, chest; the arms leave the frame
  function bust(cx, cy, s, lt, o = {}) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    const cold = o.cold === undefined ? 1 : o.cold;
    const body = () => { ctx.beginPath(); ctx.ellipse(0, -300, 105, 128, 0, 0, TAU); ctx.moveTo(-52, -190); ctx.lineTo(-56, -120); ctx.quadraticCurveTo(-200, -110, -300, -60); ctx.quadraticCurveTo(-370, -20, -380, 80); ctx.lineTo(-400, o.bottom || 700); ctx.lineTo(400, o.bottom || 700); ctx.lineTo(380, 80); ctx.quadraticCurveTo(370, -20, 300, -60); ctx.quadraticCurveTo(200, -110, 56, -120); ctx.lineTo(52, -190); ctx.closePath(); };
    const bg = ctx.createLinearGradient(0, -430, 0, 700); bg.addColorStop(0, `rgba(${lerp(30, 90, 1 - cold)},${lerp(60, 40, 1 - cold)},${lerp(140, 60, 1 - cold)},.95)`); bg.addColorStop(1, 'rgba(14,20,50,.95)'); ctx.fillStyle = bg; body(); ctx.fill();
    ctx.strokeStyle = `rgba(127,224,255,${0.6 * cold + 0.15})`; ctx.lineWidth = 6; body(); ctx.stroke();
    ctx.save(); body(); ctx.clip();
    // ribs and spine as faint inner lines
    ctx.strokeStyle = 'rgba(160,200,255,.14)'; ctx.lineWidth = 5; for (let k = 0; k < 5; k++) { const y = 120 + k * 70; ctx.beginPath(); ctx.moveTo(-30, y); ctx.quadraticCurveTo(-200, y - 30, -260, y + 50); ctx.moveTo(30, y); ctx.quadraticCurveTo(200, y - 30, 260, y + 50); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, -190); ctx.lineTo(0, 700); ctx.stroke();
    // shiver muscles (shoulders, chest, upper arms) glowing amber
    const m = o.muscles || 0; if (m > 0) { const j = Math.sin(lt * 50) * 3 * m; add(() => { for (const [x, y, r] of [[-250, 40, 150], [250, 40, 150], [-150, 220, 170], [150, 220, 170], [-340, 260, 120], [340, 260, 120]]) glow(x + j, y, r, 'rgba(255,162,67,A)', 0.6 * m); }); }
    // warmth from the chest and the neck (tips scene)
    const wm = o.warm || 0; if (wm > 0) add(() => { glow(0, 160, 360 * wm + 40, 'rgba(255,162,67,A)', 0.7 * wm); glow(0, -150, 140 * wm + 20, 'rgba(255,190,110,A)', 0.7 * wm); });
    ctx.restore();
    // the brain and the hypothalamus spot
    const br = o.brain || 0; ctx.strokeStyle = `rgba(255,155,176,${0.35 + 0.5 * br})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -330, 70, 55, 0, 0, TAU); ctx.stroke(); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-60 + k * 36, -375); ctx.quadraticCurveTo(-45 + k * 36, -330, -60 + k * 36, -290); ctx.stroke(); }
    if (br > 0) add(() => { glow(0, -300, 160, 'rgba(255,155,176,A)', 0.6 * br); glow(0, -290, 40, 'rgba(255,230,240,A)', 0.9 * br); });
    // nerve signals running down from the brain to the muscles
    const nv = o.nerves || 0; if (nv > 0) { const paths = [[[0, -290], [0, -120], [-120, -40], [-250, 40]], [[0, -290], [0, -120], [120, -40], [250, 40]], [[0, -290], [0, 0], [-90, 120], [-150, 220]], [[0, -290], [0, 0], [90, 120], [150, 220]], [[0, -290], [0, -100], [-260, 80], [-340, 260]], [[0, -290], [0, -100], [260, 80], [340, 260]]];
      for (const p of paths) { ctx.strokeStyle = `rgba(255,209,102,${0.35 * nv})`; ctx.lineWidth = 4; ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke();
        for (let k = 0; k < 2; k++) { const u = ((lt * 1.6 + k * 0.5) % 1), seg = u * (p.length - 1), i = Math.min(p.length - 2, Math.floor(seg)), f = seg - i, x = lerp(p[i][0], p[i + 1][0], f), y = lerp(p[i][1], p[i + 1][1], f); add(() => glow(x, y, 30, 'rgba(255,230,150,A)', 0.9 * nv)); } } }
    // dry clothes: a jumper outline drawn on, and a scarf at the neck
    const dc = o.clothes || 0; if (dc > 0) { ctx.save(); ctx.globalAlpha = dc; ctx.strokeStyle = C.good; ctx.lineWidth = 10; ctx.setLineDash([2000]); ctx.lineDashOffset = 2000 * (1 - dc); ctx.beginPath(); ctx.moveTo(-60, -110); ctx.quadraticCurveTo(-210, -100, -300, -50); ctx.quadraticCurveTo(-360, -10, -370, 80); ctx.lineTo(-386, o.bottom || 700); ctx.moveTo(60, -110); ctx.quadraticCurveTo(210, -100, 300, -50); ctx.quadraticCurveTo(360, -10, 370, 80); ctx.lineTo(386, o.bottom || 700); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#A83246'; rr(ctx, -80, -175, 160, 56, 24); ctx.fill(); ctx.fillStyle = '#8A2838'; rr(ctx, 30, -140, 46, 150, 18); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.15)'; for (let k = 0; k < 4; k++) ctx.fillRect(36, -120 + k * 34, 34, 6); ctx.restore(); }
    ctx.restore(); }
  function thermalBg() { const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1200); bg.addColorStop(0, '#0E1636'); bg.addColorStop(1, '#03050E'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(127,224,255,.06)'; ctx.lineWidth = 2; for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } }
  // ---------------------------------------------------------------- 3. the thermal bust: the brain signals, the muscles contract and glow
  function signal(lt, t) {
    const tb = at('L2:المخ') - at('L2'), tc = at('L2:تنقبض') - at('L2'), th = at('L2:حرارة') - at('L2');
    const k0 = { x: 540, y: 850, z: 1.5 }, c = camera([k0, { t: Math.max(0.6, tb + 0.3), x: 540, y: 880, z: 1.35 }, { t: Math.max(tb + 1, tc), x: 540, y: 1100, z: 0.95 }, { t: Math.max(tc + 0.8, th), x: 520, y: 1160, z: 0.9 }, { t: th + 2.4, x: 525, y: 1150, z: 0.93 }], lt);
    thermalBg();
    const qb = E.out(clamp((t - at('L2:المخ') + 0.2) / 0.5)), qn = clamp((t - at('L2:المخ') - 0.2) / 0.6), qm = E.out(clamp((t - at('L2:تنقبض') + 0.1) / 0.5));
    withCam(c, () => bust(540, 1150, 1, lt, { brain: qb, nerves: qn, muscles: qm }));
    film(lt, false); scrim(0.75);
    const [bx, by] = proj(c, 540, 1150 - 430);
    return (t < at('L2:تنقبض') - 0.1 ? label(540, clamp(by - 50, 640, 1680), 'المخ', C.tissue, (t - at('L2:المخ')) / 0.4, 'c') : '') + label(540, 1560, 'العضلات تنقبض', C.heat, (t - at('L2:تنقبض')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 4. muscle fibres shivering; heat rises; up to 5 times
  const FIB = Array.from({ length: 9 }, (_, i) => ({ y: 640 + i * 110, ph: rng(500 + i)() * TAU }));
  function fibres(lt, t) {
    const tn = at('L3:5') - at('L3');
    const k0 = { x: 540, y: 1000, z: 1.3 }, c = camera([k0, { t: Math.max(0.6, tn * 0.5), x: 600, y: 980, z: 1.15 }, { t: Math.max(1.2, tn - 0.3), x: 540, y: 1040, z: 1.0 }, { t: tn + 0.4, x: 540, y: 1060, z: 0.95, ease: E.out }, { t: tn + 2.4, x: 545, y: 1065, z: 0.97 }], lt);
    const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1200); bg.addColorStop(0, '#4A1420'); bg.addColorStop(1, '#14040A'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qn = clamp((t - at('L3:5') + 0.6) / 1.0);
    withCam(c, () => {
      for (const f of FIB) { const sq = 1 + (0.02 + 0.05 * clamp(lt / 2)) * Math.sin(lt * (30 + 25 * clamp(lt / 2)) + f.ph); ctx.save(); ctx.translate(540, f.y); ctx.scale(sq, 1 / sq);
        const g = ctx.createLinearGradient(0, -46, 0, 46); g.addColorStop(0, '#E8707A'); g.addColorStop(0.5, '#B83848'); g.addColorStop(1, '#7A1E2C'); ctx.fillStyle = g; rr(ctx, -900, -46, 1800, 92, 46); ctx.fill();
        ctx.strokeStyle = 'rgba(255,220,220,.25)'; ctx.lineWidth = 3; for (let x = -880; x < 900; x += 26) { ctx.beginPath(); ctx.moveTo(x, -40); ctx.lineTo(x, 40); ctx.stroke(); } ctx.restore(); }
      add(() => { for (let i = 0; i < 26; i++) { const r = rng(600 + i), u = (r() + lt * (0.3 + r() * 0.3)) % 1, x = -100 + r() * 1300, y = 1700 - u * 1300; glow(x + Math.sin(lt * 3 + i) * 30, y, 60 + r() * 40, 'rgba(255,162,67,A)', 0.35 * Math.sin(Math.PI * u)); } glow(540, 1000, 700, 'rgba(255,162,67,A)', 0.12 + 0.1 * Math.sin(lt * 9)); });
      // heat waves rising
      if (qn <= 0) { ctx.strokeStyle = 'rgba(255,190,110,.35)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; } if (qn <= 0) for (let k = 0; k < 5; k++) { const u = (k / 5 + lt * 0.5) % 1, y = 1600 - u * 1000; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = 140 + k * 200 + Math.sin(i * 0.8 + lt * 4) * 16, yy = y - i * 10; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); }
    });
    if (qn > 0) dim(0.72 * clamp(qn * 2));
    film(lt, true); scrim(0.75);
    const n = Math.max(1, Math.round(1 + 4 * E.expo(qn)));
    return rise((t - at('L3:5') + 0.6) / 0.4, big(num('×' + n), C.heat, 260), 'position:absolute;left:0;right:0;top:900px')
      + label(540, 1260, 'الحرارة من الرجفة', C.heat, (t - at('L3:5') + 0.2) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 5. twist: the street; he no longer shivers, frost on him, a red pulse
  function still(lt, t) {
    const ts = at('L4:وقفت') - at('L4'), tt = at('L4:تحسن') - at('L4');
    const k0 = { x: 380, y: 1150, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, ts - 0.2), x: 560, y: 1160, z: 1.15 }, { t: ts + 0.3, x: 560, y: 1160, z: 1.3, ease: E.out }, { t: Math.max(ts + 1, tt), x: 570, y: 1165, z: 1.33 }, { t: tt + 2.4, x: 575, y: 1165, z: 1.36 }], lt);
    const qs = clamp((t - at('L4:وقفت') + 0.2) / 0.4), qt = E.out(clamp((t - at('L4:تحسن') + 0.1) / 0.5));
    street(c, k0, lt, { shake: 1 - qs, frost: 0.4 + 0.6 * qs, breath: qs < 0.5 });
    dim(0.2 * qs);
    if (qt > 0) { ctx.fillStyle = `rgba(255,40,60,${0.12 * qt * (0.5 + 0.5 * Math.sin(lt * 7))})`; ctx.fillRect(0, 0, W, H); }
    icyAir(lt, 0.8, 11); film(lt, false); scrim(0.75);
    return label(540, 1630, 'الرجفة وقفت', C.bad, (t - at('L4:وقفت')) / 0.4, 'c') + rise((t - at('L4:تحسن')) / 0.45, big('مو تحسن!', C.bad, 100), 'position:absolute;left:0;right:0;top:1430px');
  }
  // ---------------------------------------------------------------- 6. the body-temperature scale falls below 35
  function scale(lt, t) {
    const tl = at('L5:انخفاض') - at('L5'), tn = at('L5:35') - at('L5');
    const k0 = { x: 540, y: 1000, z: 1.25 }, c = camera([k0, { t: Math.max(0.6, tl + 0.4), x: 520, y: 1060, z: 1.1 }, { t: Math.max(tl + 1.2, tn - 0.2), x: 500, y: 1140, z: 1.0 }, { t: tn + 0.4, x: 520, y: 1120, z: 0.95, ease: E.out }, { t: tn + 2.4, x: 525, y: 1118, z: 0.97 }], lt);
    thermalBg();
    const q = E.inout(clamp((t - at('L5') + 0.1) / Math.max(1, tn + 0.3))), lv = lerp(37, 34.6, q);
    withCam(c, () => {
      const x = 360, yTop = 700, yBot = 1520, t0 = 38, t1 = 33, Y = d => lerp(yTop, yBot, (t0 - d) / (t0 - t1));
      ctx.fillStyle = 'rgba(0,0,0,.4)'; rr(ctx, x - 64, yTop - 70, 140, yBot - yTop + 230, 70); ctx.fill();
      ctx.fillStyle = '#E8ECF4'; rr(ctx, x - 70, yTop - 76, 140, yBot - yTop + 230, 70); ctx.fill();
      ctx.fillStyle = '#C8D0DC'; rr(ctx, x - 16, yTop - 40, 32, yBot - yTop + 60, 16); ctx.fill();
      // the danger band below 35
      ctx.fillStyle = 'rgba(127,224,255,.35)'; ctx.fillRect(x - 16, Y(35), 32, yBot + 20 - Y(35));
      ctx.fillStyle = '#2A2E3A'; ctx.font = '800 40px Rubik'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      for (let d = 33; d <= 38; d++) { const y = Y(d); ctx.fillRect(x - 56, y - 3, 30, 6); }
      ctx.fillStyle = C.good; ctx.fillRect(x + 90, Y(37) - 4, 50, 8); ctx.fillStyle = '#EAF2FF'; ctx.fillText('37', x + 150, Y(37));
      ctx.fillStyle = C.cool; ctx.fillRect(x + 90, Y(35) - 4, 50, 8); ctx.fillStyle = C.cool; ctx.fillText('35', x + 150, Y(35));
      const col = lv < 35 ? C.cool : '#FF6A6A'; ctx.fillStyle = col; rr(ctx, x - 11, Y(lv), 22, yBot + 30 - Y(lv), 11); ctx.fill(); ctx.beginPath(); ctx.arc(x, yBot + 80, 52, 0, TAU); ctx.fill();
      add(() => glow(x, yBot + 80, 180, lv < 35 ? 'rgba(127,224,255,A)' : 'rgba(255,106,106,A)', 0.5));
    });
    film(lt, false); scrim(0.75);
    return rise((t - at('L5:35') + 0.1) / 0.4, big(num('35°'), C.cool, 200), 'position:absolute;left:600px;right:0;top:900px')
      + label(780, 1220, 'تحت 35 = خطر', C.cool, (t - at('L5:35') - 0.2) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 7. the signs: four cards over the dim street
  function signs(lt, t) {
    const t1 = at('L6:ثقيل') - at('L6'), t4 = at('L6:وإيدين') - at('L6');
    const k0 = { x: 700, y: 820, z: 1.1 }, c = camera([k0, { t: Math.max(0.5, t1), x: 580, y: 780, z: 1.25 }, { t: Math.max(t1 + 0.8, t4 - 0.1), x: 560, y: 790, z: 1.3 }, { t: t4 + 0.6, x: 560, y: 820, z: 1.2 }, { t: t4 + 2.4, x: 555, y: 825, z: 1.18 }], lt);
    street(c, k0, lt, { shake: 0.3, frost: 0.6, mx: 560 }); dim(0.45);
    film(lt, false); scrim(0.75);
    const items = [['L6:ثقيل', C.bad, SPEECH, 'كلام ثقيل'], ['L6:تشوش', C.bad, ICON.sick, 'تشوش'], ['L6:نعاس', C.bad, ZZZ, 'نعاس'], ['L6:وإيدين', C.gold, ICON.hands, 'إيدين ما تمسك زين']];
    return items.map((it, i) => rise((t - at(it[0])) / 0.4, card(it[1], it[2], it[3]), center(590 + i * 128))).join('');
  }
  // ---------------------------------------------------------------- 8. a baby's room at night: a crib, a cold draft, red cold cheeks
  function baby(lt, t) {
    const tr = at('L7:أحمر') - at('L7'), th = at('L7:حيل') - at('L7');
    const k0 = { x: 560, y: 1150, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, tr - 0.3), x: 560, y: 1180, z: 1.15 }, { t: tr + 0.3, x: 500, y: 1200, z: 1.45, ease: E.out }, { t: Math.max(tr + 1, th - 0.1), x: 560, y: 1190, z: 1.25 }, { t: th + 2.4, x: 565, y: 1185, z: 1.22 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#141A2E'); wg.addColorStop(1, '#1C2034'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.8), () => { // the window with the cold night and frost in its corners
      ctx.fillStyle = '#05080F'; rr(ctx, 120, 830, 340, 280, 8); ctx.fill(); const r = rng(3); for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(230,240,255,.6)'; ctx.fillRect(130 + r() * 320, 840 + r() * 180, 3, 3); }
      add(() => glow(380, 900, 90, 'rgba(230,240,255,A)', 0.5)); ctx.fillStyle = '#F4F8FF'; ctx.beginPath(); ctx.arc(380, 900, 26, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#3A3E4A'; ctx.lineWidth = 16; rr(ctx, 120, 830, 340, 280, 8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(290, 830); ctx.lineTo(290, 1110); ctx.stroke();
      ctx.fillStyle = '#4A3A5A'; for (let k = 0; k < 4; k++) { const sw = Math.sin(lt * 1.5 + k) * 10; rr(ctx, 470 + k * 22 + sw, 810, 26, 340, 13); ctx.fill(); } // curtain moving in the draft
      add(() => { glow(130, 1100, 110, 'rgba(215,240,255,A)', 0.4); glow(450, 1100, 110, 'rgba(215,240,255,A)', 0.4); });
    });
    withCam(c, () => {
      ctx.fillStyle = '#2A2630'; ctx.fillRect(-800, 1480, 2800, 900); ctx.fillStyle = '#5A3A4A'; ctx.beginPath(); ctx.ellipse(580, 1600, 520, 70, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8A5A6A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(580, 1600, 480, 56, 0, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(580, 1490, 360, 26, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(1000, 1486, 50, 8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#E8D8B0'; ctx.beginPath(); ctx.moveTo(970, 1420); ctx.lineTo(1030, 1420); ctx.lineTo(1018, 1480); ctx.lineTo(982, 1480); ctx.closePath(); ctx.fill(); add(() => glow(1000, 1450, 160, 'rgba(255,210,150,A)', 0.35)); // a small night light on the floor
      // cold draft from the window
      add(() => { for (let i = 0; i < 5; i++) { const u = (i / 5 + lt * 0.35) % 1; ctx.strokeStyle = `rgba(127,224,255,${0.35 * (1 - u)})`; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); const y = 820 + i * 50; ctx.moveTo(460 + u * 300, y + u * 120); ctx.quadraticCurveTo(520 + u * 300, y + 30 + u * 120, 600 + u * 300, y + u * 140); ctx.stroke(); } });
      // the crib: wooden frame and bars, a mattress, the baby swaddled in a blanket, head on a pillow
      ctx.fillStyle = '#6A5038'; ctx.fillRect(260, 1040, 640, 22); for (let x = 300; x < 880; x += 56) ctx.fillRect(x, 1062, 12, 200); ctx.fillStyle = '#8A6A4A'; ctx.fillRect(260, 1040, 24, 450); ctx.fillRect(876, 1040, 24, 450); // back rail and bars, posts
      ctx.fillStyle = '#E8E4F0'; rr(ctx, 284, 1260, 592, 64, 16); ctx.fill();
      ctx.fillStyle = '#F4F0F8'; rr(ctx, 330, 1180, 210, 90, 40); ctx.fill(); // pillow
      ctx.fillStyle = '#7A9AC8'; ctx.beginPath(); ctx.moveTo(470, 1210); ctx.quadraticCurveTo(660, 1160, 800, 1215); ctx.quadraticCurveTo(850, 1250, 800, 1280); ctx.lineTo(480, 1285); ctx.quadraticCurveTo(440, 1250, 470, 1210); ctx.closePath(); ctx.fill(); // swaddled body
      ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 4; for (const x of [580, 660, 740]) { ctx.beginPath(); ctx.moveTo(x, 1190); ctx.quadraticCurveTo(x - 20, 1240, x, 1280); ctx.stroke(); }
      const qr0 = E.out(clamp((t - at('L7:أحمر') + 0.3) / 0.6)); ctx.fillStyle = `rgb(${lerp(216, 232, qr0) | 0},${lerp(168, 120, qr0) | 0},${lerp(136, 110, qr0) | 0})`; ctx.beginPath(); ctx.ellipse(445, 1200, 62, 58, 0, 0, TAU); ctx.fill(); // face (flushes red)
      ctx.fillStyle = '#7A9AC8'; ctx.beginPath(); ctx.arc(445, 1190, 72, Math.PI * 1.05, Math.PI * 1.95); ctx.lineTo(500, 1170); ctx.quadraticCurveTo(445, 1140, 390, 1170); ctx.closePath(); ctx.fill(); // the blanket hood
      ctx.strokeStyle = '#5A3A2A'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (const ex of [425, 465]) { ctx.beginPath(); ctx.moveTo(ex - 10, 1202); ctx.lineTo(ex + 10, 1204); ctx.stroke(); } ctx.fillStyle = '#7A3A3A'; ctx.beginPath(); ctx.ellipse(445, 1232, 7, 4, 0, 0, TAU); ctx.fill(); // limp half-closed eyes, a slack mouth
      const qr = E.out(clamp((t - at('L7:أحمر') + 0.2) / 0.5)); ctx.fillStyle = `rgba(255,70,80,${0.2 + 0.3 * qr})`; ctx.beginPath(); ctx.ellipse(410, 1218, 20, 13, 0, 0, TAU); ctx.ellipse(480, 1218, 20, 13, 0, 0, TAU); ctx.fill();
      if (qr > 0) add(() => glow(445, 1210, 120, 'rgba(255,93,108,A)', 0.3 * qr));
      ctx.fillStyle = '#9A7A58'; rr(ctx, 270, 1262, 620, 76, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(280, 1270, 600, 8); // the low front board
      ctx.fillStyle = 'rgba(16,12,26,.92)'; rr(ctx, 794, 1270, 62, 60, 12); ctx.fill(); kreti(825, 1300, 50, 1); // a Kreti sticker on the front board
    });
    film(lt, false); scrim(0.75);
    return label(540, 1550, 'جلد أحمر وبارد', C.bad, (t - at('L7:أحمر')) / 0.4, 'c') + label(540, 1650, 'ما بيه حيل', C.cool, (t - at('L7:حيل')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 9. what to do: dry warm clothes; the chest and neck warm up
  function warmup(lt, t) {
    const tj = at('L8:جافة') - at('L8'), tc = at('L8:الصدر') - at('L8');
    const k0 = { x: 540, y: 1250, z: 0.85 }, c = camera([k0, { t: Math.max(0.6, tj), x: 540, y: 1260, z: 0.9 }, { t: Math.max(tj + 1, tc - 0.2), x: 540, y: 1240, z: 0.95 }, { t: tc + 0.5, x: 540, y: 1160, z: 1.15 }, { t: tc + 2.4, x: 545, y: 1170, z: 1.12 }], lt);
    thermalBg();
    const qj = E.inout(clamp((t - at('L8:جافة') + 0.2) / 0.9)), qc = E.out(clamp((t - at('L8:الصدر') + 0.1) / 1.0));
    withCam(c, () => { bust(540, 1150, 0.95, lt, { cold: 1 - 0.7 * qc, clothes: qj, warm: qc, bottom: 380 }); add(() => glow(540, 1520, 380, 'rgba(127,224,255,A)', 0.06)); });
    film(lt, true); scrim(0.75);
    return (t < at('L8:الصدر') - 0.1 ? rise((t - at('L8:جافة')) / 0.4, card(C.good, SHIRT, 'ملابس جافة ودافية'), center(1600)) : rise((t - at('L8:الصدر')) / 0.4, card(C.heat, ICON.heart, 'دفي الصدر والرقبة'), center(1600)));
  }
  // ---------------------------------------------------------------- 10. an ambulance arrives on the street at night
  function ambulance(x, y, lt) { ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 8, 400, 26, 0, 0, TAU); ctx.fill();
    const bg = ctx.createLinearGradient(0, -420, 0, 0); bg.addColorStop(0, '#F4F4F8'); bg.addColorStop(1, '#C8CCD8'); ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(-380, -40); ctx.lineTo(-380, -400); ctx.lineTo(170, -400); ctx.lineTo(260, -260); ctx.lineTo(370, -230); ctx.lineTo(380, -40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1A2438'; ctx.beginPath(); ctx.moveTo(180, -380); ctx.lineTo(250, -270); ctx.lineTo(180, -270); ctx.closePath(); ctx.fill(); rr(ctx, -340, -360, 140, 110, 10); ctx.fill(); // windows
    ctx.fillStyle = '#D83A3A'; ctx.fillRect(-380, -200, 760, 34); ctx.fillStyle = '#2A6AD8'; ctx.fillRect(-380, -160, 760, 12);
    ctx.fillStyle = '#D83A3A'; ctx.fillRect(-120, -340, 26, 90); ctx.fillRect(-152, -308, 90, 26); // a red cross shape (no text)
    ctx.fillStyle = '#9AA0AC'; ctx.fillRect(-380, -60, 760, 20);
    for (const wx of [-230, 230]) { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(wx, -30, 66, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A5E6A'; ctx.beginPath(); ctx.arc(wx, -30, 30, 0, TAU); ctx.fill(); }
    const fl = Math.sin(lt * 14) > 0; ctx.fillStyle = fl ? '#FF3A4A' : '#5A1A20'; rr(ctx, -60, -436, 60, 36, 8); ctx.fill(); ctx.fillStyle = fl ? '#2A3A6A' : '#3A8AFF'; rr(ctx, 10, -436, 60, 36, 8); ctx.fill();
    add(() => { glow(-30, -420, 380, fl ? 'rgba(255,58,74,A)' : 'rgba(58,138,255,A)', 0.45); glow(370, -120, 260, 'rgba(255,240,200,A)', 0.5); });
    ctx.restore(); }
  function call(lt, t) {
    const ta = at('L9:بالإسعاف') - at('L9');
    const k0 = { x: 620, y: 1200, z: 0.8 }, c = camera([k0, { t: Math.max(0.8, ta - 0.4), x: 560, y: 1260, z: 0.95 }, { t: ta + 0.6, x: 520, y: 1300, z: 1.05 }, { t: ta + 2.6, x: 510, y: 1305, z: 1.08 }], lt);
    street(c, k0, lt, { man: false });
    const qa = E.out(clamp((t - at('L9:اتصل') + 0.1) / 1.6));
    withCam(c, () => ambulance(lerp(1700, 520, qa), FLOOR + 160, lt));
    if (Math.sin(lt * 14) > 0) { ctx.fillStyle = 'rgba(255,58,74,.06)'; ctx.fillRect(0, 0, W, H); }
    film(lt, false); scrim(0.75);
    return rise((t - at('L9:بالإسعاف')) / 0.4, card(C.bad, ICON.phone, 'اتصلوا بالإسعاف فوراً'), center(1600));
  }
  // ---------------------------------------------------------------- 11. the street, the man warm (a soft glow), end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10'), ta = at('L10:أهلك') - at('L10'), k0 = { x: 560, y: 1200, z: 1.0 }, c = camera([k0, { t: Math.max(0.5, ta), x: 560, y: 1180, z: 1.3 }, { t: Math.max(ta + 0.6, tk - 0.2), x: 600, y: 1170, z: 0.95 }, { t: tk + 3, x: 640, y: 1150, z: 0.85 }], lt);
    street(c, k0, lt, { warm: 0.7, shake: 0.2, poster: 1 - clamp((t - at('L10:كريتيفيا') + 0.6) / 0.4) }); dim(clamp((t - at('L10:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, true); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'morph' }, draw: sky },
    { from: 'L2', enter: { type: 'zoom', x: 560, y: 760 }, draw: signal },
    { from: 'L3', enter: { type: 'whipD' }, draw: fibres },
    { from: 'L4', enter: { type: 'dip' }, draw: still },
    { from: 'L5', enter: { type: 'zoom', x: 560, y: 900 }, draw: scale },
    { from: 'L6', enter: { type: 'whipL' }, draw: signs },
    { from: 'L7', enter: { type: 'reveal', x: 290, y: 760 }, draw: baby },
    { from: 'L8', enter: { type: 'iris', x: 540, y: 1100, color: 'rgba(255,162,67,A)' }, draw: warmup },
    { from: 'L9', enter: { type: 'whipR' }, draw: call },
    { from: 'L10', enter: { type: 'pull', x: 540, y: 950 }, draw: end }
  ];
})();
