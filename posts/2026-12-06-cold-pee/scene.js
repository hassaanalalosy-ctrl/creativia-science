// Reel: in the cold you pee more and feel less thirsty (cold-induced diuresis: skin vessels narrow, more blood in the core,
// higher pressure, the kidneys remove the extra fluid; thirst drops up to ~40% in the cold, Kenefick, UNH / GSSI; Moro & Phelps,
// The Conversation (RNZ); IFLScience; Oklahoma State Extension "Winter hydration": pale straw urine = hydrated). Engine 5, Dec 2026.
// Worlds: a hallway at night (frosty window, a heater, the bathroom door lights up, a full glass nobody drank) → through the cold
// window into the skin: a vessel under the skin narrows → pull out to the body: the blood gathers in the core, a pressure gauge →
// zoom into the kidneys: blood in, water out, the bladder fills → dip: a huge 40% over a thirst meter → morph: the brain's dashboard
// says "full" → whip to a rooftop water tank at dusk: a wide outlet, a trickle in, the level falls → cut to the kitchen: a tap fills
// a glass → reveal: three vials pale → dark on a bathroom shelf → iris: a coat rack by the door, a jacket, a scarf → the hallway, end.
// Meaning colours: cool (cold), tissue (vessels, blood, kidneys), water, heat (thirst, warm clothes), bad, good, gold (colour check).
// Kreti: a sticker on the bathroom door, the water tank's label, the tap filter, a patch on the jacket, the end card.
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
  const GLASS = 'M6 3 H18 L16 21 H8 Z M7 9 H17';
  const COAT = 'M9 3 L12 6 L15 3 L20 7 L18 11 L17 10 V21 H7 V10 L6 11 L4 7 Z M12 6 V21';
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  function arrow(x1, y1, x2, y2, col, w, q) { q = E.out(clamp(q)); if (q <= 0) return; const x = lerp(x1, x2, q), y = lerp(y1, y2, q), a = Math.atan2(y2 - y1, x2 - x1);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke();
    ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(w * 1.6, 0); ctx.lineTo(-w * 1.4, -w * 1.6); ctx.lineTo(-w * 1.4, w * 1.6); ctx.closePath(); ctx.fill(); ctx.restore(); }
  function drop(x, y, s, col = C.water, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
    const g = ctx.createLinearGradient(-10, -16, 10, 12); g.addColorStop(0, '#CDEBFF'); g.addColorStop(1, col); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -18); ctx.bezierCurveTo(4, -10, 11, -3, 11, 4); ctx.arc(0, 4, 11, 0, Math.PI); ctx.bezierCurveTo(-11, -3, -4, -10, 0, -18); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.ellipse(-4, 2, 3, 5, 0.3, 0, TAU); ctx.fill(); ctx.restore(); }
  function cell(x, y, s, a) { if (a <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; // a red blood cell (biconcave disc)
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 16); g.addColorStop(0, '#8A1A28'); g.addColorStop(0.55, '#D23A48'); g.addColorStop(1, '#E85A66'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 16, 12, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  function snow(lt, n, a, seed = 3) { const r = rng(seed); ctx.fillStyle = `rgba(220,240,255,${a})`; for (let i = 0; i < n; i++) { const x = r() * 1400 - 160, sp = 40 + r() * 80, y = ((r() * 2000 + lt * sp) % 2000) - 40; ctx.beginPath(); ctx.arc(x + Math.sin(lt + i) * 14, y, 2 + r() * 4, 0, TAU); ctx.fill(); } }

  // ---------------------------------------------------------------- 1. the hallway at night
  const HALL = layer(1700, 2100, g => {
    const wg = g.createLinearGradient(0, 0, 0, 2100); wg.addColorStop(0, '#22263A'); wg.addColorStop(1, '#2C2630'); g.fillStyle = wg; g.fillRect(0, 0, 1700, 2100);
    g.fillStyle = 'rgba(255,255,255,.03)'; for (let x = 0; x < 1700; x += 70) g.fillRect(x, 0, 2, 1500); // wallpaper lines
    g.fillStyle = '#3A3036'; g.fillRect(0, 1500, 1700, 600); g.fillStyle = 'rgba(255,255,255,.05)'; for (let x = 0; x < 1700; x += 140) for (let y = 1500; y < 2100; y += 140) g.fillRect(x, y, 136, 136); // floor tiles
    g.fillStyle = '#4A3E3A'; g.fillRect(0, 1488, 1700, 16); // skirting
    // the window on the left: night outside, frost on the edges
    g.fillStyle = '#0A1226'; rr(g, 120, 380, 420, 560, 8); g.fill();
    const r = rng(9); for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,200,130,.55)'; g.fillRect(150 + r() * 360, 640 + r() * 280, 12, 16); }
    g.fillStyle = '#111830'; for (let i = 0; i < 5; i++) { const h = 120 + r() * 160; g.fillRect(130 + i * 84, 940 - h, 80, h); }
    const fr = g.createRadialGradient(330, 660, 120, 330, 660, 360); fr.addColorStop(0, 'rgba(200,230,255,0)'); fr.addColorStop(1, 'rgba(200,230,255,.45)'); g.fillStyle = fr; g.fillRect(120, 380, 420, 560);
    g.strokeStyle = '#5A4A44'; g.lineWidth = 22; rr(g, 120, 380, 420, 560, 8); g.stroke(); g.beginPath(); g.moveTo(330, 380); g.lineTo(330, 940); g.moveTo(120, 640); g.lineTo(540, 640); g.stroke();
    // a wall clock
    g.fillStyle = '#E8E2D4'; g.beginPath(); g.arc(860, 720, 70, 0, TAU); g.fill(); g.strokeStyle = '#5A4A44'; g.lineWidth = 10; g.stroke();
    g.strokeStyle = '#2A2228'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(860, 720); g.lineTo(860, 676); g.moveTo(860, 720); g.lineTo(894, 740); g.stroke();
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.fillStyle = '#2A2228'; g.fillRect(860 + Math.cos(a) * 56 - 2, 720 + Math.sin(a) * 56 - 2, 4, 4); }
  });
  const DOOR = { x: 820, y: 640, w: 360, h: 860 };
  function bathDoor(lt, on) { // the bathroom door ajar: a warm light spill grows on the floor when the light comes on
    const { x, y, w, h } = DOOR;
    ctx.fillStyle = '#4A3A34'; ctx.fillRect(x - 26, y - 26, w + 52, h + 26); // frame
    ctx.fillStyle = on > 0 ? `rgb(${Math.round(lerp(20, 255, on))},${Math.round(lerp(22, 236, on))},${Math.round(lerp(30, 196, on))})` : '#14161E'; ctx.fillRect(x, y, w, h); // the gap shows the lit room
    if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x + 60, y + h, 520 * on, 'rgba(255,220,160,A)', 0.4 * on); ctx.restore();
      ctx.fillStyle = `rgba(255,226,170,${0.35 * on})`; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + 130, y + h); ctx.lineTo(x - 260, y + h + 420); ctx.lineTo(x - 520, y + h + 420); ctx.closePath(); ctx.fill(); }
    // the door leaf, opened inward, seen at an angle
    const dg = ctx.createLinearGradient(x + 120, 0, x + w, 0); dg.addColorStop(0, '#C8B49A'); dg.addColorStop(1, '#9A8670'); ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(x + 120, y + 30); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x + 120, y + h - 20); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(80,60,40,.35)'; ctx.lineWidth = 5; ctx.strokeRect(x + 170, y + 90, 150, 300); ctx.strokeRect(x + 170, y + 470, 150, 300);
    ctx.fillStyle = '#E8D8A0'; ctx.beginPath(); ctx.arc(x + 150, y + h * 0.53, 12, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(16,12,26,.92)'; rr(ctx, x + 200, y + 210, 92, 92, 16); ctx.fill(); kreti(x + 246, y + 256, 74, 1); // a sticker
  }
  function table(x, y, lt, shine) { // a small side table with a full glass of water nobody drank
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.ellipse(x, y + 330, 230, 30, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    ctx.fillStyle = '#6A4A34'; rr(ctx, x - 220, y, 440, 40, 10); ctx.fill(); ctx.fillStyle = '#4A3020'; ctx.fillRect(x - 190, y + 40, 28, 290); ctx.fillRect(x + 162, y + 40, 28, 290);
    glassOf(x, y, 0.8, lt, 0.82, shine);
  }
  function glassOf(x, y, s, lt, fill, shine = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 2, 84, 12, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.moveTo(-80, -300); ctx.lineTo(-64, 0); ctx.lineTo(64, 0); ctx.lineTo(80, -300); ctx.closePath(); ctx.clip();
    ctx.fillStyle = 'rgba(88,174,255,.55)'; const wy = lerp(0, -280, fill) + Math.sin(lt * 3) * 2; ctx.fillRect(-90, wy, 180, 400); ctx.fillStyle = 'rgba(210,236,255,.7)'; ctx.fillRect(-90, wy, 180, 6); ctx.restore();
    ctx.strokeStyle = 'rgba(220,240,255,.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-80, -300); ctx.lineTo(-64, 0); ctx.lineTo(64, 0); ctx.lineTo(80, -300); ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * shine})`; ctx.fillRect(-60, -280, 10, 240);
    if (shine > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, -150, 200, 'rgba(255,162,67,A)', 0.35 * shine); ctx.restore(); }
    ctx.restore(); }
  function heaterSmall(x, y, lt) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(0, 6, 130, 22, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, -200, 320, 'rgba(255,140,60,A)', 0.4 + 0.04 * Math.sin(lt * 9)); ctx.restore();
    ctx.fillStyle = '#2A3A4A'; rr(ctx, -100, -100, 200, 106, 18); ctx.fill(); ctx.strokeStyle = '#8A8A96'; ctx.lineWidth = 5; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(-70 + k * 20, -100); ctx.lineTo(-70 + k * 20, -380); ctx.stroke(); }
    ctx.fillStyle = '#FF8A3A'; ctx.shadowColor = '#FF8A3A'; ctx.shadowBlur = 36; rr(ctx, -46, -350, 92, 230, 34); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#2A3A4A'; ctx.beginPath(); ctx.ellipse(0, -385, 92, 26, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  function hallway(lt, t, c, k0, on, shine) {
    withCam(camD(c, k0, 0.55), () => { ctx.drawImage(HALL, -310, -100); ctx.save(); ctx.beginPath(); ctx.rect(-190, 280, 420, 560); ctx.clip(); snow(lt, 30, 0.5); ctx.restore(); });
    withCam(camD(c, k0, 0.8), () => bathDoor(lt, on));
    withCam(c, () => { heaterSmall(-60, 1720, lt); table(560, 1420, lt, shine); });
  }
  function hook(lt, t) {
    const tb = at('L0:للحمام') - at('L0'), tt = at('L0:تعطش') - at('L0'), ts = at('L0:صدفة') - at('L0');
    const k0 = { x: 300, y: 820, z: 1.15 }, c = camera([k0, { t: Math.max(0.5, tb), x: 760, y: 980, z: 1.0 }, { t: Math.max(tb + 0.6, tt + 0.1), x: 600, y: 1200, z: 1.3 }, { t: Math.max(tt + 0.8, ts + 0.3), x: 240, y: 640, z: 1.08 }, { t: ts + 2, x: 220, y: 630, z: 1.12 }], lt);
    const on = E.out(clamp((t - at('L0:للحمام') + 0.1) / 0.35)), shine = E.out(clamp((t - at('L0:تعطش') + 0.1) / 0.4));
    hallway(lt, t, c, k0, on, shine);
    film(lt, false); scrim(0.75);
    const [gx, gy] = proj(c, 560, 1120);
    return t > at('L0:صدفة') - 0.1 ? '' : label(gx, Math.max(600, gy - 30), 'كوب ما انشرب', C.heat, (t - at('L0:تعطش') - 0.2) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 2. into the skin: a vessel narrows in the cold
  const SKIN = layer(1600, 1400, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1400); sg.addColorStop(0, '#F0C0A0'); sg.addColorStop(0.08, '#E0A080'); sg.addColorStop(0.35, '#C87A6A'); sg.addColorStop(1, '#6A2A34'); g.fillStyle = sg; g.fillRect(0, 0, 1600, 1400);
    g.fillStyle = 'rgba(255,240,225,.6)'; g.fillRect(0, 0, 1600, 26); const r = rng(5);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,220,200,${0.06 + r() * 0.08})`; g.beginPath(); g.ellipse(r() * 1600, 60 + r() * 1300, 30 + r() * 50, 14 + r() * 20, r(), 0, TAU); g.fill(); }
    g.strokeStyle = 'rgba(120,50,60,.25)'; g.lineWidth = 3; for (let i = 0; i < 30; i++) { const x = r() * 1600; g.beginPath(); g.moveTo(x, 60); g.bezierCurveTo(x + 40, 400, x - 40, 800, x, 1400); g.stroke(); }
  });
  const CELLS = Array.from({ length: 30 }, (_, i) => { const r = rng(40 + i); return { ph: r(), dy: r() * 2 - 1, sp: 0.7 + r() * 0.5 }; });
  function skin(lt, t) {
    const tn = at('L1:تضيق') - at('L1'), th = at('L1:حرارتك') - at('L1');
    const k0 = { x: 300, y: 1060, z: 1.1 }, c = camera([k0, { t: Math.max(0.6, tn - 0.2), x: 640, y: 1100, z: 1.05 }, { t: Math.max(tn + 0.6, th), x: 560, y: 1140, z: 1.35 }, { t: th + 2.4, x: 560, y: 1150, z: 1.4 }], lt);
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0C1830'); bg.addColorStop(1, '#1A2440'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qn = E.inout(clamp((t - at('L1:تضيق') + 0.2) / 0.9)), qh = E.out(clamp((t - at('L1:حرارتك') + 0.1) / 0.6));
    withCam(camD(c, k0, 0.7), () => snow(lt, 60, 0.6, 7));
    withCam(c, () => {
      ctx.drawImage(SKIN, -260, 900);
      // cold air above the skin, blue haze
      const cg = ctx.createLinearGradient(0, 600, 0, 900); cg.addColorStop(0, 'rgba(127,224,255,0)'); cg.addColorStop(1, 'rgba(127,224,255,.25)'); ctx.fillStyle = cg; ctx.fillRect(-260, 600, 1600, 300);
      // the vessel: a tube under the surface that narrows
      const vy = 1180, rad = lerp(70, 28, qn);
      ctx.fillStyle = 'rgba(90,20,30,.55)'; ctx.fillRect(-260, vy - rad - 10, 1600, 2 * rad + 20);
      const vg = ctx.createLinearGradient(0, vy - rad, 0, vy + rad); vg.addColorStop(0, '#E85A66'); vg.addColorStop(0.5, '#B02A3A'); vg.addColorStop(1, '#7A1A26'); ctx.fillStyle = vg; ctx.fillRect(-260, vy - rad, 1600, 2 * rad);
      ctx.fillStyle = 'rgba(255,200,200,.35)'; ctx.fillRect(-260, vy - rad + 6, 1600, 6);
      for (const p of CELLS) { const x = -260 + ((p.ph * 1600 + lt * 260 * p.sp * lerp(1, 0.45, qn)) % 1600); cell(x, vy + p.dy * rad * 0.55, lerp(1, 0.7, qn), lerp(1, 0.6, qn)); }
      // squeeze arrows on the vessel when it narrows
      for (const ax of [160, 520, 880]) { arrow(ax, vy - 170, ax, vy - rad - 18, C.cool, 9, qn * 1.3 - 0.2); arrow(ax, vy + 170, ax, vy + rad + 18, C.cool, 9, qn * 1.3 - 0.2); }
      // the deeper vessel (warm, stays wide) glows below
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(560, 1700, 520, 'rgba(255,140,80,A)', 0.25 + 0.25 * qh); ctx.restore();
    });
    film(lt, false); scrim(0.75);
    const [, sy] = proj(c, 0, 900);
    return label(540, Math.max(600, sy - 80), 'هوى بارد', C.cool, (t - at('L1:تبرد')) / 0.4, 'c') + label(540, 1640, 'العروق تضيق', C.bad, (t - at('L1:تضيق') - 0.1) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 3. the body: blood gathers in the core, a pressure gauge
  function torso(x, y, s, lt, q) { // upper body, front view, cropped at the upper arms; q = how much blood moved to the core
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const body = new Path2D('M-60 -520 C-60 -470 -50 -440 -40 -420 L-200 -380 C-280 -360 -320 -300 -330 -220 L-360 200 L-250 220 L-220 -150 L-200 300 L200 300 L220 -150 L250 220 L360 200 L330 -220 C320 -300 280 -360 200 -380 L40 -420 C50 -440 60 -470 60 -520 Z');
    ctx.fillStyle = 'rgba(40,60,110,.55)'; ctx.fill(body); ctx.strokeStyle = 'rgba(150,200,255,.55)'; ctx.lineWidth = 6; ctx.stroke(body);
    ctx.fillStyle = 'rgba(40,60,110,.55)'; ctx.beginPath(); ctx.ellipse(0, -640, 100, 128, 0, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-100, -640, 16, 30, 0, 0, TAU); ctx.ellipse(100, -640, 16, 30, 0, 0, TAU); ctx.fill(); ctx.stroke();
    // the core glows warmer as the blood gathers there; the arms cool down
    ctx.save(); ctx.clip(body); ctx.globalCompositeOperation = 'lighter';
    glow(0, -120, 330, 'rgba(255,80,96,A)', 0.25 + 0.45 * q + 0.06 * Math.sin(lt * 6) * q);
    for (const sx of [-290, 290]) glow(sx, 0, 160, 'rgba(255,80,96,A)', 0.35 * (1 - q));
    for (const sx of [-290, 290]) glow(sx, 0, 160, 'rgba(127,224,255,A)', 0.35 * q);
    ctx.restore();
    // vessels: from the arms to the heart
    ctx.lineCap = 'round';
    for (const k of [-1, 1]) { ctx.strokeStyle = `rgba(${Math.round(lerp(232, 120, q))},${Math.round(lerp(80, 200, q))},${Math.round(lerp(96, 255, q))},.9)`; ctx.lineWidth = lerp(14, 7, q);
      ctx.beginPath(); ctx.moveTo(k * 300, 190); ctx.quadraticCurveTo(k * 300, -260, k * 70, -200); ctx.stroke(); }
    ctx.strokeStyle = '#E85A66'; ctx.lineWidth = lerp(14, 22, q); ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(0, 260); ctx.stroke();
    // blood cells streaming from the arms into the core
    for (let i = 0; i < 10; i++) for (const k of [-1, 1]) { const u = (lt * 0.5 + i / 10) % 1; const bx = k * lerp(300, 70, u), by = lerp(150, -200, Math.sqrt(u)); cell(bx, by, 1, q); }
    // the heart
    const hb = 1 + 0.08 * Math.pow(Math.max(0, Math.sin(lt * TAU)), 4); ctx.save(); ctx.translate(30, -180); ctx.scale(4.4 * hb, 4.4 * hb); ctx.translate(-12, -12); ctx.fillStyle = '#E85A66'; ctx.shadowColor = '#FF5D6C'; ctx.shadowBlur = 6; ctx.fill(new Path2D(ICON.heart)); ctx.restore();
    ctx.restore(); }
  function gauge(x, y, r, v, q) { if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp(q * 3); ctx.scale(0.7 + 0.3 * E.back(clamp(q)), 0.7 + 0.3 * E.back(clamp(q)));
    ctx.fillStyle = 'rgba(10,8,16,.9)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#3A3448'; ctx.lineWidth = 10; ctx.stroke();
    const ag = ctx.createLinearGradient(-r, 0, r, 0); ag.addColorStop(0, C.good); ag.addColorStop(0.5, C.gold); ag.addColorStop(1, C.bad); ctx.strokeStyle = ag; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(0, 0, r * 0.72, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    const a = Math.PI * (1.1 + 0.8 * v); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.66, Math.sin(a) * r * 0.66); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 12, 0, TAU); ctx.fill(); ctx.restore(); }
  function body(lt, t) {
    const tc = at('L2:يتجمع') - at('L2'), tp = at('L2:ضغط') - at('L2');
    const k0 = { x: 540, y: 1380, z: 1.5 }, c = camera([k0, { t: Math.max(0.6, tc + 0.4), x: 540, y: 1000, z: 1.0 }, { t: Math.max(tc + 1, tp - 0.1), x: 600, y: 960, z: 1.08 }, { t: tp + 2.4, x: 560, y: 920, z: 1.15 }], lt);
    const bg = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1300); bg.addColorStop(0, '#1A2040'); bg.addColorStop(1, '#070A16'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { ctx.strokeStyle = 'rgba(127,224,255,.06)'; ctx.lineWidth = 2; for (let x = -400; x < 1600; x += 90) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 2400); ctx.stroke(); } for (let y = -400; y < 2400; y += 90) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1600, y); ctx.stroke(); } });
    const q = E.inout(clamp((t - at('L2:يتجمع') + 0.3) / 1.2)), qp = clamp((t - at('L2:ضغط') + 0.15) / 0.5);
    withCam(c, () => { torso(540, 1380, 1.0, lt, q); });
    film(lt, false); scrim(0.75);
    gauge(860, 760, 120, lerp(0.2, 0.86, E.out(qp)), qp);
    return label(860, 920, 'ضغط أكثر', C.bad, (t - at('L2:ضغط') - 0.15) / 0.4, 'c') + label(230, 1560, 'الدم بوسط الجسم', C.tissue, (t - at('L2:يتجمع') - 0.2) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 4. the kidneys: blood in, water out, the bladder fills
  function kidney(x, y, s, flip, lt, q) { ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, 0, 220, 'rgba(255,155,176,A)', 0.18 + 0.12 * q); ctx.restore();
    const g = ctx.createRadialGradient(-30, -40, 10, 0, 0, 180); g.addColorStop(0, '#E87A7A'); g.addColorStop(0.7, '#A83A48'); g.addColorStop(1, '#6A1A26'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(40, -150); ctx.bezierCurveTo(-120, -170, -150, 40, -90, 140); ctx.bezierCurveTo(-30, 220, 80, 170, 70, 80); ctx.bezierCurveTo(40, 40, 40, -20, 70, -50); ctx.bezierCurveTo(110, -90, 100, -140, 40, -150); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,220,.35)'; ctx.beginPath(); ctx.ellipse(-60, -60, 26, 50, 0.4, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,200,200,.3)'; ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(30, 10); ctx.lineTo(-90 + k * 10, -100 + k * 40); ctx.stroke(); }
    ctx.restore(); }
  function kidneys(lt, t) {
    const tk = at('L3:والكلى') - at('L3'), tm = at('L3:المي') - at('L3'), tb = at('L3:للحمام') - at('L3');
    const k0 = { x: 540, y: 980, z: 1.05 }, c = camera([k0, { t: Math.max(0.6, tm), x: 420, y: 1020, z: 1.2 }, { t: Math.max(tm + 0.8, tb - 0.2), x: 540, y: 1180, z: 1.05 }, { t: tb + 2.4, x: 540, y: 1260, z: 1.12 }], lt);
    const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1300); bg.addColorStop(0, '#2A1420'); bg.addColorStop(1, '#0A060C'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qm = E.out(clamp((t - at('L3:المي') + 0.2) / 0.8)), fill = clamp((t - at('L3:المي')) / 2.6);
    withCam(c, () => {
      // the big vessels down the middle
      ctx.lineCap = 'round'; ctx.strokeStyle = '#B02A3A'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(500, 860); ctx.lineTo(500, 1380); ctx.stroke(); ctx.strokeStyle = '#4A6AB0'; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(580, 860); ctx.lineTo(580, 1380); ctx.stroke();
      for (const k of [-1, 1]) { ctx.strokeStyle = '#B02A3A'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(500, 900); ctx.lineTo(540 + k * 220, 900); ctx.stroke(); }
      for (let i = 0; i < 12; i++) { const u = (lt * 0.4 + i / 12) % 1; cell(500, lerp(860, 1380, u), 1, 0.9); }
      kidney(240, 900, 1.0, 1, lt, qm); kidney(840, 900, 1.0, -1, lt, qm);
      // ureters down to the bladder; drops run down them
      ctx.strokeStyle = 'rgba(255,214,120,.7)'; ctx.lineWidth = 12; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(540 + k * 240, 1010); ctx.quadraticCurveTo(540 + k * 220, 1300, 540 + k * 70, 1450); ctx.stroke(); }
      for (let i = 0; i < 6; i++) for (const k of [-1, 1]) { const u = (lt * 0.7 + i / 6) % 1; const v = 1 - u, px = v * v * (540 + k * 240) + 2 * v * u * (540 + k * 220) + u * u * (540 + k * 70), py = v * v * 1010 + 2 * v * u * 1300 + u * u * 1450; drop(px, py, 0.9, C.water, qm); }
      // the bladder fills
      ctx.save(); ctx.translate(540, 1560); const bs = lerp(0.85, 1.12, E.out(fill)); ctx.scale(bs, bs);
      ctx.fillStyle = '#3A2A2E'; ctx.beginPath(); ctx.ellipse(0, 0, 170, 140, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,214,140,.8)'; ctx.lineWidth = 8; ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 166, 136, 0, 0, TAU); ctx.clip(); ctx.fillStyle = '#E8C860'; ctx.fillRect(-180, lerp(120, -90, fill) + Math.sin(lt * 3) * 4, 360, 400); ctx.restore(); ctx.restore();
    });
    film(lt, false); scrim(0.75);
    const [kx, ky] = proj(c, 240, 900), [bx, by] = proj(c, 540, 1560);
    const sw = t < at('L3:المي') + 0.2; return (sw ? label(540, 580, 'الكلى', C.tissue, (t - at('L3:والكلى')) / 0.4, 'c') : label(540, 580, 'مي زايد يطلع', C.water, (t - at('L3:المي') - 0.2) / 0.4, 'c'));
  }

  // ---------------------------------------------------------------- 5. twist: thirst drops up to 40% (dimmed hallway glass behind)
  function forty(lt, t) {
    const t4 = at('L4:40') - at('L4'), k0 = { x: 1100, y: 900, z: 1.3 }, c = camera([k0, { t: Math.max(0.5, t4), x: 1140, y: 880, z: 1.45 }, { t: t4 + 2.6, x: 1080, y: 900, z: 1.3 }], lt);
    { const bg = ctx.createRadialGradient(540, 1100, 80, 540, 1100, 1200); bg.addColorStop(0, '#2A1A1E'); bg.addColorStop(1, '#08060A'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      withCam(c, () => { const r = rng(31); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) glow(700 + r() * 900, 400 + r() * 1100 + Math.sin(lt + i) * 20, 60 + r() * 90, 'rgba(255,162,67,A)', 0.08); ctx.restore(); }); }
    film(lt, false); scrim(0.6);
    const qs = clamp((t - at('L4:العطش') + 0.1) / 0.4), q = clamp((t - at('L4:العطش') + 0.1) / Math.max(0.6, at('L4:40') - at('L4:العطش') + 0.2)), n = Math.round(lerp(0, 40, E.expo(q)));
    // a thirst meter: a tall bar that drains by 40%
    const qb = E.inout(clamp((t - at('L4:يقل') + 0.1) / 0.9)), bh = 520, fillH = bh * lerp(1, 0.6, qb);
    { const qm = clamp((t - at('L4:العطش') + 0.1) / 0.45); ctx.save(); ctx.translate(540, 1600); const sc = 0.7 + 0.3 * E.back(qm) + 0.05 * E.out(clamp((t - at('L4:40') + 0.1) / 0.3)) * (1 - clamp((t - at('L4:40') - 0.3) / 0.4)); ctx.scale(sc, sc); ctx.translate(-540, -1600 + (1 - E.out(qm)) * 120); ctx.globalAlpha = clamp(qm * 4); }
    ctx.fillStyle = 'rgba(10,8,16,.85)'; rr(ctx, 470, 1050, 140, bh + 40, 30); ctx.fill(); ctx.strokeStyle = C.heat; ctx.lineWidth = 6; rr(ctx, 470, 1050, 140, bh + 40, 30); ctx.stroke();
    const fg = ctx.createLinearGradient(0, 1070 + bh - fillH, 0, 1070 + bh); fg.addColorStop(0, C.heat); fg.addColorStop(1, '#C86A20'); ctx.fillStyle = fg; rr(ctx, 490, 1070 + bh - fillH, 100, fillH, 20); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.setLineDash([12, 10]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(470, 1070); ctx.lineTo(610, 1070); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    const big = qs <= 0 ? '' : `<div style="position:absolute;left:0;right:0;top:610px;text-align:center;font-weight:900;font-size:250px;line-height:1;color:${C.bad};opacity:${clamp(qs * 3)};transform:scale(${0.6 + 0.4 * E.back(clamp(qs))});text-shadow:0 0 60px ${C.bad}88">${num(n + '%')}</div>`;
    return big + label(540, 1640, 'العطش يقل', C.heat, (t - at('L4:يقل')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 6. the brain's dashboard: "the blood is enough"
  function head(x, y, s, lt, q) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); // a head in profile facing right, a glowing brain inside
    const sk = ctx.createLinearGradient(-300, 0, 300, 0); sk.addColorStop(0, '#2A3050'); sk.addColorStop(1, '#3A4470'); ctx.fillStyle = sk;
    ctx.beginPath(); ctx.moveTo(-60, 520); ctx.lineTo(-70, 300); ctx.bezierCurveTo(-300, 260, -330, -100, -220, -260); ctx.bezierCurveTo(-120, -400, 160, -400, 240, -220); ctx.bezierCurveTo(280, -120, 270, -40, 300, 20); ctx.lineTo(330, 90); ctx.lineTo(290, 110); ctx.bezierCurveTo(300, 160, 290, 200, 260, 220); ctx.bezierCurveTo(250, 280, 200, 300, 120, 300); ctx.lineTo(110, 520); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,170,255,.4)'; ctx.lineWidth = 5; ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(-10, -140, 260, 'rgba(192,139,255,A)', 0.35 + 0.15 * q + 0.05 * Math.sin(lt * 4)); ctx.restore();
    const bg = ctx.createRadialGradient(-40, -180, 20, -10, -140, 230); bg.addColorStop(0, '#F0C8FF'); bg.addColorStop(1, '#A060D8'); ctx.fillStyle = bg;
    ctx.beginPath(); ctx.ellipse(-10, -140, 200, 150, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(80,30,120,.45)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; const r = rng(12);
    for (let i = 0; i < 9; i++) { const bx = -170 + r() * 320, by = -250 + r() * 200; ctx.beginPath(); ctx.moveTo(bx, by); ctx.bezierCurveTo(bx + 30, by - 30, bx + 60, by + 30, bx + 90, by); ctx.stroke(); }
    ctx.restore(); }
  function brain(lt, t) {
    const tk = at('L5:كافي') - at('L5'), tr = at('L5:محتاج') - at('L5');
    const k0 = { x: 520, y: 1100, z: 1.3 }, c = camera([k0, { t: Math.max(0.6, tk), x: 580, y: 1080, z: 1.15 }, { t: Math.max(tk + 0.7, tr + 0.1), x: 620, y: 1120, z: 1.0 }, { t: tr + 2.4, x: 600, y: 1100, z: 1.06 }], lt);
    const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1300); bg.addColorStop(0, '#1E1636'); bg.addColorStop(1, '#08060E'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qk = E.out(clamp((t - at('L5:كافي') + 0.1) / 0.5)), qr = E.out(clamp((t - at('L5:محتاج') + 0.1) / 0.5));
    withCam(c, () => {
      head(360, 1260, 1.25, lt, qk);
      // a signal line from the brain to the dashboard
      ctx.strokeStyle = `rgba(192,139,255,${0.6 * qk})`; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -lt * 60; ctx.beginPath(); ctx.moveTo(400, 1060); ctx.quadraticCurveTo(640, 900, 840, 1000); ctx.stroke(); ctx.setLineDash([]);
      // the dashboard: a blood volume bar reading full (green), a check
      ctx.fillStyle = 'rgba(10,8,16,.9)'; rr(ctx, 760, 1000, 300, 420, 30); ctx.fill(); ctx.strokeStyle = 'rgba(192,139,255,.6)'; ctx.lineWidth = 5; rr(ctx, 760, 1000, 300, 420, 30); ctx.stroke();
      ctx.fillStyle = '#2A2238'; rr(ctx, 850, 1050, 120, 300, 20); ctx.fill(); const fh = 280 * lerp(0.3, 0.95, qk); ctx.fillStyle = C.good; rr(ctx, 860, 1340 - fh, 100, fh, 16); ctx.fill();
      for (let i = 0; i < 4; i++) cell(910, 1330 - fh * (i + 0.5) / 4, 1.4, qk);
      if (qr > 0) { ctx.save(); ctx.translate(910, 1385); ctx.scale(2.2 * E.back(qr), 2.2 * E.back(qr)); ctx.translate(-12, -12); ctx.strokeStyle = C.good; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke(new Path2D(ICON.check)); ctx.restore(); }
    });
    film(lt, false); scrim(0.75);
    const [dx, dy] = proj(c, 910, 1000);
    return label(dx, dy - 100, 'الدم كافي', C.good, (t - at('L5:كافي')) / 0.4, 'c') + label(Math.min(880, dx), 1580, 'ما محتاج مي؟', C.water, (t - at('L5:محتاج')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 7. a rooftop water tank at dusk: a wide outlet, a trickle in
  const ROOF = layer(1700, 2100, g => {
    const sky = g.createLinearGradient(0, 0, 0, 1300); sky.addColorStop(0, '#141A3A'); sky.addColorStop(0.6, '#4A4A78'); sky.addColorStop(1, '#C08070'); g.fillStyle = sky; g.fillRect(0, 0, 1700, 1300);
    const r = rng(21); g.filter = 'blur(2px)'; let x = 0; while (x < 1700) { const w = 140 + r() * 160, h = 120 + r() * 260; g.fillStyle = r() < 0.5 ? '#2A2A46' : '#32304E'; g.fillRect(x, 1300 - h, w, h);
      g.fillStyle = '#5A6A7A'; if (r() < 0.6) { rr(g, x + 20, 1300 - h - 60, 70, 60, 8); g.fill(); } for (let wy = 1300 - h + 30; wy < 1280; wy += 46) for (let wx = x + 14; wx < x + w - 20; wx += 36) if (r() < 0.3) { g.fillStyle = 'rgba(255,196,120,.7)'; g.fillRect(wx, wy, 14, 20); } x += w + 6; }
    g.filter = 'none'; g.fillStyle = '#4A3E3A'; g.fillRect(0, 1300, 1700, 800); g.fillStyle = '#5A4C46'; g.fillRect(0, 1300, 1700, 40); // the roof parapet
    g.fillStyle = 'rgba(255,255,255,.04)'; for (let i = 0; i < 1700; i += 90) g.fillRect(i, 1340, 3, 760);
  });
  function tank(x, y, lt, level, qo, qi) { // a white plastic rooftop tank on a metal stand, cut open to show the level
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.filter = 'blur(12px)'; ctx.beginPath(); ctx.ellipse(0, 380, 330, 40, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    ctx.strokeStyle = '#3A3A44'; ctx.lineWidth = 18; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 220, 100); ctx.lineTo(k * 260, 380); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-240, 250); ctx.lineTo(240, 250); ctx.stroke();
    const tg = ctx.createLinearGradient(-260, 0, 260, 0); tg.addColorStop(0, '#B8C0CC'); tg.addColorStop(0.45, '#F4F6FA'); tg.addColorStop(1, '#9AA2B0'); ctx.fillStyle = tg; rr(ctx, -260, -460, 520, 570, 60); ctx.fill();
    ctx.fillStyle = '#D8DCE4'; ctx.beginPath(); ctx.ellipse(0, -460, 260, 46, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#9AA2B0'; ctx.beginPath(); ctx.ellipse(0, -470, 90, 22, 0, 0, TAU); ctx.fill();
    // the cut window showing the water inside
    ctx.save(); rr(ctx, -150, -380, 300, 440, 30); ctx.clip(); ctx.fillStyle = '#1A2030'; ctx.fillRect(-160, -390, 320, 460);
    const wy = lerp(50, -370, level) + Math.sin(lt * 3) * 4; const wg = ctx.createLinearGradient(0, wy, 0, 70); wg.addColorStop(0, '#7AC4FF'); wg.addColorStop(1, '#2A6ABA'); ctx.fillStyle = wg; ctx.fillRect(-160, wy, 320, 500); ctx.fillStyle = 'rgba(220,240,255,.8)'; ctx.fillRect(-160, wy, 320, 6); ctx.restore();
    ctx.strokeStyle = '#8A92A0'; ctx.lineWidth = 8; rr(ctx, -150, -380, 300, 440, 30); ctx.stroke();
    ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 160, -330, 80, 80, 14); ctx.fill(); kreti(200, -290, 64, 1);
    // the outlet: a wide pipe at the bottom, pouring
    ctx.fillStyle = '#6A7480'; rr(ctx, -330, 40, 110, 54, 12); ctx.fill();
    if (qo > 0) { ctx.fillStyle = `rgba(88,174,255,${0.75 * qo})`; ctx.beginPath(); ctx.moveTo(-330, 46); ctx.quadraticCurveTo(-420, 60, -430, 380); ctx.lineTo(-360, 380); ctx.quadraticCurveTo(-370, 120, -330, 90); ctx.fill();
      for (let i = 0; i < 6; i++) { const u = (lt * 1.5 + i / 6) % 1; drop(-400 + Math.sin(i) * 20, lerp(120, 380, u), 1.2, C.water, qo); }
      ctx.fillStyle = `rgba(88,174,255,${0.45 * qo})`; ctx.beginPath(); ctx.ellipse(-395, 386, 150 * qo, 18, 0, 0, TAU); ctx.fill(); }
    // the inlet: a thin pipe at the top, a trickle
    ctx.fillStyle = '#6A7480'; rr(ctx, 120, -560, 170, 30, 8); ctx.fill(); ctx.fillRect(120, -560, 26, 90); ctx.fillRect(264, -1500, 26, 960);
    if (qi > 0) for (let i = 0; i < 3; i++) { const u = (lt * 0.8 + i / 3) % 1; drop(133, lerp(-466, -420, u), 0.6, C.water, qi * (1 - u)); }
    ctx.restore(); }
  function roofTank(lt, t) {
    const to = at('L6:تطلع') - at('L6'), tq = at('L6:وتشرب') - at('L6'), tj = at('L6:للجفاف') - at('L6');
    const k0 = { x: 500, y: 1180, z: 1.3 }, c = camera([k0, { t: Math.max(0.5, to + 0.4), x: 300, y: 1360, z: 1.45 }, { t: Math.max(to + 1, tq + 0.3), x: 640, y: 900, z: 1.4 }, { t: tj + 2.4, x: 560, y: 860, z: 1.0 }], lt);
    withCam(camD(c, k0, 0.4), () => ctx.drawImage(ROOF, -310, -100));
    const qo = E.out(clamp((t - at('L6:تطلع') + 0.1) / 0.4)), qi = E.out(clamp((t - at('L6:وتشرب') + 0.1) / 0.4)), lvl = lerp(0.85, 0.2, E.inout(clamp((t - at('L6:تطلع')) / 3.4)));
    withCam(c, () => tank(600, 1200, lt, lvl, qo, qi));
    film(lt, true); scrim(0.75);
    const [ox, oy] = proj(c, 190, 1580), [ix, iy] = proj(c, 860, 640);
    const early = t < at('L6:للجفاف') - 0.05;
    return early ? label(Math.max(200, ox), Math.min(1660, oy), 'يطلع أكثر', C.water, (t - at('L6:تطلع') - 0.1) / 0.4, 'c') + label(300, 620, 'يدخل أقل', C.bad, (t - at('L6:وتشرب') - 0.1) / 0.4, 'c')
      : rise((t - at('L6:للجفاف')) / 0.4, card(C.bad, ICON.warn, 'جفاف'), center(580));
  }

  // ---------------------------------------------------------------- 8. the kitchen: a filter tap fills a glass
  function kitchen(lt, t) {
    const td = at('L7:اشرب') - at('L7'), tq = at('L7:عطشان') - at('L7'), k0 = { x: 540, y: 1000, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, td), x: 600, y: 1180, z: 1.05 }, { t: Math.max(td + 0.6, tq), x: 660, y: 1200, z: 1.12 }, { t: tq + 2.2, x: 620, y: 1190, z: 1.08 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#1E2A30'); wg.addColorStop(1, '#141C22'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => { ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let x = -300; x < 1500; x += 110) for (let y = 300; y < 1400; y += 110) { rr(ctx, x, y, 104, 104, 6); ctx.fill(); } // wall tiles
      ctx.fillStyle = '#0C1428'; rr(ctx, 120, 380, 360, 440, 8); ctx.fill(); ctx.strokeStyle = '#4A5A60'; ctx.lineWidth = 16; rr(ctx, 120, 380, 360, 440, 8); ctx.stroke(); ctx.fillStyle = 'rgba(230,236,255,.85)'; ctx.beginPath(); ctx.arc(390, 470, 30, 0, TAU); ctx.fill(); });
    const qf = clamp((t - at('L7:اشرب') + 0.1) / 2.2);
    withCam(c, () => {
      // the counter
      const cg = ctx.createLinearGradient(0, 1440, 0, 1520); cg.addColorStop(0, '#D8D0C4'); cg.addColorStop(1, '#9A9286'); ctx.fillStyle = cg; ctx.fillRect(-300, 1440, 1700, 80); ctx.fillStyle = '#3A3430'; ctx.fillRect(-300, 1520, 1700, 600);
      // the filter tap: a column from the counter with a spout
      ctx.save(); ctx.translate(0, 200); ctx.fillStyle = '#B8C0CC'; rr(ctx, 840, 860, 70, 380, 20); ctx.fill(); ctx.fillStyle = '#D8DCE4'; ctx.beginPath(); ctx.moveTo(870, 880); ctx.quadraticCurveTo(870, 760, 720, 780); ctx.lineTo(720, 830); ctx.quadraticCurveTo(830, 820, 830, 880); ctx.fill(); ctx.fillStyle = '#9AA2B0'; rr(ctx, 690, 820, 60, 40, 8); ctx.fill();
      ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 836, 1000, 78, 78, 14); ctx.fill(); kreti(875, 1039, 60, 1); ctx.restore();
      // the stream into the glass
      if (qf > 0 && qf < 0.98) { const sg = ctx.createLinearGradient(0, 860, 0, 1440); sg.addColorStop(0, 'rgba(160,210,255,.9)'); sg.addColorStop(1, 'rgba(88,174,255,.6)'); ctx.fillStyle = sg; ctx.fillRect(711 + Math.sin(lt * 20) * 1.5, 1060, 16, lerp(380, 120, qf)); }
      glassOf(720, 1440, 0.72, lt, lerp(0.05, 0.82, E.out(qf)));
    });
    film(lt, false); scrim(0.75);
    return rise((t - at('L7:اشرب')) / 0.4, card(C.water, GLASS, 'اشرب مي'), center(1390)) + rise((t - at('L7:عطشان')) / 0.4, card(C.heat, ICON.drop, 'حتى لو مو عطشان'), center(1540));
  }

  // ---------------------------------------------------------------- 9. the colour check: three vials on a bathroom shelf
  function vial(x, y, col, lt, q) { if (q <= 0) return; ctx.save(); ctx.translate(x, y + (1 - E.out(clamp(q))) * 60); ctx.globalAlpha = clamp(q * 3);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 4, 80, 12, 0, 0, TAU); ctx.fill();
    ctx.save(); rr(ctx, -64, -360, 128, 360, 40); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-70, -370, 140, 380); ctx.fillStyle = col; ctx.fillRect(-70, -250 + Math.sin(lt * 2 + x) * 3, 140, 260); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-70, -250 + Math.sin(lt * 2 + x) * 3, 140, 5); ctx.restore();
    ctx.strokeStyle = 'rgba(230,240,255,.8)'; ctx.lineWidth = 6; rr(ctx, -64, -360, 128, 360, 40); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(-46, -330, 10, 280);
    ctx.restore(); }
  function colours(lt, t) {
    const tf = at('L8:الفاتح') - at('L8'), tg = at('L8:والغامق') - at('L8');
    const k0 = { x: 540, y: 1150, z: 1.15 }, c = camera([k0, { t: Math.max(0.6, tf), x: 330, y: 1180, z: 1.4 }, { t: Math.max(tf + 0.8, tg), x: 760, y: 1180, z: 1.4 }, { t: tg + 2.4, x: 540, y: 1160, z: 1.1 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#20303A'); wg.addColorStop(1, '#101820'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => { ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let x = -300; x < 1500; x += 150) for (let y = 200; y < 1500; y += 150) { rr(ctx, x, y, 144, 144, 8); ctx.fill(); } glow(540, 600, 700, 'rgba(230,245,255,A)', 0.1); });
    withCam(c, () => {
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(14px)'; ctx.fillRect(-200, 1500, 1500, 40); ctx.filter = 'none';
      const sg = ctx.createLinearGradient(0, 1440, 0, 1500); sg.addColorStop(0, '#F0ECE4'); sg.addColorStop(1, '#B0A89E'); ctx.fillStyle = sg; ctx.fillRect(-200, 1440, 1500, 60);
      const q0 = clamp((t - at('L8:لون') + 0.2) / 0.4); vial(300, 1440, 'rgba(250,240,170,.85)', lt, q0); vial(540, 1440, 'rgba(240,200,80,.9)', lt, q0 - 0.2); vial(780, 1440, 'rgba(200,120,30,.95)', lt, q0 - 0.4);
      const qa = E.out(clamp((t - at('L8:الفاتح') + 0.1) / 0.4)), qb = E.out(clamp((t - at('L8:والغامق') + 0.1) / 0.4));
      if (qa > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(300, 1260, 200, 'rgba(124,242,154,A)', 0.4 * qa); ctx.restore(); }
      if (qb > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(780, 1260, 200, 'rgba(255,93,108,A)', 0.4 * qb); ctx.restore(); }
    });
    film(lt, false); scrim(0.75);
    const [ax] = proj(c, 300, 0), [bx] = proj(c, 780, 0), [, ly] = proj(c, 0, 1560);
    return label(540, 640, 'لون الإدرار', C.gold, (t - at('L8:لون')) / 0.4, 'c')
      + label(clamp(ax, 200, 880), Math.min(1660, ly), 'فاتح: زين', C.good, (t - at('L8:الفاتح')) / 0.4, 'c')
      + (t > at('L8:والغامق') - 0.05 ? label(clamp(bx, 200, 880), Math.min(1660, ly) - (Math.abs(bx - ax) < 360 ? 0 : 0), 'غامق: اشرب', C.bad, (t - at('L8:والغامق')) / 0.4, 'c') : '');
  }

  // ---------------------------------------------------------------- 10. a coat rack by the door, the heater glowing
  function coatRack(lt, t) {
    const tm = at('L9:ملابس') - at('L9'), tw = at('L9:دافية') - at('L9'), tr = at('L9:تضيق') - at('L9'), k0 = { x: 560, y: 1100, z: 1.35 }, c = camera([k0, { t: Math.max(0.6, tm), x: 480, y: 1000, z: 1.2 }, { t: Math.max(tm + 0.6, tw + 0.3), x: 600, y: 1250, z: 1.05 }, { t: Math.max(tw + 1, tr + 0.4), x: 620, y: 1270, z: 1.12 }, { t: tr + 2.4, x: 600, y: 1260, z: 1.08 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2A2234'); wg.addColorStop(1, '#3A2C2A'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.6), () => { ctx.fillStyle = '#5A4436'; ctx.fillRect(700, 360, 420, 1140); ctx.fillStyle = '#6A5242'; ctx.fillRect(730, 390, 360, 1110); ctx.fillStyle = '#E8D8A0'; ctx.beginPath(); ctx.arc(760, 960, 14, 0, TAU); ctx.fill(); // the front door
      ctx.fillStyle = '#3A3036'; ctx.fillRect(-300, 1500, 1700, 600); });
    const qw = E.out(clamp((t - at('L9:دافية') + 0.1) / 0.8));
    withCam(c, () => {
      heaterSmall(880, 1700, lt);
      // the rack: a pole with hooks
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(380, 1700, 170, 26, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#5A3A26'; ctx.fillRect(370, 920, 22, 780); ctx.fillRect(280, 1680, 200, 20); ctx.fillStyle = '#4A2E1E'; ctx.beginPath(); ctx.arc(381, 920, 22, 0, TAU); ctx.fill();
      // the jacket on a hook: body, sleeves, a hood, folds, a Kreti patch
      ctx.save(); ctx.translate(381, 980); ctx.scale(0.8, 0.8); ctx.rotate(Math.sin(lt * 1.2) * 0.01);
      const jg = ctx.createLinearGradient(-200, 0, 200, 0); jg.addColorStop(0, '#5A2A3A'); jg.addColorStop(0.5, '#8A3A4A'); jg.addColorStop(1, '#5A2030'); ctx.fillStyle = jg;
      ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(0, -40, 60, 0); ctx.lineTo(170, 70); ctx.lineTo(210, 520); ctx.lineTo(150, 530); ctx.lineTo(130, 200); ctx.lineTo(140, 640); ctx.lineTo(-140, 640); ctx.lineTo(-130, 200); ctx.lineTo(-150, 530); ctx.lineTo(-210, 520); ctx.lineTo(-170, 70); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 640); ctx.stroke(); for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 150, 260); ctx.quadraticCurveTo(k * 170, 300, k * 160, 340); ctx.stroke(); }
      ctx.fillStyle = '#C8B8A8'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(14, 90 + i * 90, 8, 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, -110, 150, 80, 80, 14); ctx.fill(); kreti(-70, 190, 62, 1);
      // a knitted scarf hanging over the shoulder
      ctx.fillStyle = '#D8A040'; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(0, 30, 50, 0); ctx.lineTo(90, 380); ctx.lineTo(40, 390); ctx.lineTo(20, 60); ctx.quadraticCurveTo(0, 70, -20, 60); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#B88030'; ctx.lineWidth = 3; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(44 + k * 8, 384); ctx.lineTo(46 + k * 8, 410); ctx.stroke(); }
      ctx.restore();
      // a warm glow wraps the jacket on "دافية"
      if (qw > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(381, 1240, 380, 'rgba(255,162,67,A)', 0.3 * qw); ctx.restore(); }
    });
    film(lt, true); scrim(0.75);
    return rise((t - at('L9:ملابس')) / 0.4, card(C.heat, COAT, 'البس دافي'), center(560));
  }
  function end(lt, t) {
    const ta = at('L10:شاركه') - at('L10'), tk = at('L10:كريتيفيا') - at('L10'), k0 = { x: 580, y: 1100, z: 1.25 }, c = camera([k0, { t: Math.max(0.6, ta), x: 540, y: 960, z: 1.1 }, { t: Math.max(ta + 0.8, tk), x: 520, y: 840, z: 1.0 }, { t: tk + 3, x: 540, y: 830, z: 1.04 }], lt);
    hallway(lt, t, c, k0, 1, 0); dim(0.8); film(lt, false); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 300, y: 850 }, draw: skin },
    { from: 'L2', enter: { type: 'pull', x: 120, y: 980 }, draw: body },
    { from: 'L3', enter: { type: 'zoom', x: 540, y: 1580 }, draw: kidneys },
    { from: 'L4', enter: { type: 'dip' }, draw: forty },
    { from: 'L5', enter: { type: 'morph' }, draw: brain },
    { from: 'L6', enter: { type: 'whipR' }, draw: roofTank },
    { from: 'L7', enter: { type: 'zoom', x: 300, y: 1370 }, draw: kitchen },
    { from: 'L8', enter: { type: 'morph' }, draw: colours },
    { from: 'L9', enter: { type: 'iris', x: 970, y: 1450, color: 'rgba(255,162,67,A)' }, draw: coatRack },
    { from: 'L10', enter: { type: 'pull', x: 580, y: 1400 }, draw: end }
  ];
})();
