// Reel: the smell of cooking gas is not the gas: LPG and natural gas are colourless and odourless, a mercaptan odorant is added so a
// leak is noticed (Queensland Government "Using natural gas and LPG safely"; Poison Control poison.org "natural gas"; ELGAS: ethyl
// mercaptan, smelt in parts per billion). LPG is heavier than air and collects in low spots (HSE "About LPG"; Queensland Gov).
// If you smell gas: no flames, don't switch electrical devices on or off, turn the gas off at the cylinder, open doors and windows;
// if the smell stays, leave and call emergency (Queensland Gov; poison.org). Iraq: LPG cylinders heat and cook in winter. Engine 5.
// Worlds: a kitchen at night, a gas cylinder by the stove, a faint wisp at the hose → zoom into the cylinder: clear molecules, no
// colour, no smell → pull: the kitchen, the wisp curls into a question mark → whipR: a filling plant at dusk, drops of odorant fall
// into the gas line → zoom into a nose: a few odour molecules among many clear ones, a receptor fires → dip: an alarm → whipD: a
// cutaway of the kitchen, the gas pools along the floor → reveal: a switch and a lighter, both crossed out → iris: the valve turns
// shut, the window opens → pull: outside the house, the family on the street, a call → morph: the kitchen, end card.
// Meaning colours: germ (the smell), light (clear gas), bad (danger), good (safe steps), cool (fresh air), tissue (nose).
// Kreti: the label on the cylinder, a sticker on the fridge, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const TAU = Math.PI * 2;
  const camera = (keys, lt) => CINE.camera(keys.map((k, i) => (i && !k.ease) ? Object.assign({}, k, { ease: E.inout }) : k), lt);
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dim = a => { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620); };
  const kreti = (x, y, s, a = 0.92) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const EGG = 'M12 3 C8 3 5 9 5 14 a7 7 0 0 0 14 0 C19 9 16 3 12 3 Z M8 12 L10 14 L12 11 L14 14 L16 12';
  const VALVE = 'M12 3 a4 4 0 1 0 0.01 0 M12 7 V14 M7 14 H17 V21 H7 Z M9 5 L15 5';
  const WIN = 'M4 4 H20 V20 H4 Z M12 4 V20 M15 9 L18 12 L15 15';
  const PHONE = ICON.phone;
  const SMELL = 'M6 20 C4 16 9 14 7 10 C5 6 9 4 9 4 M12 20 C10 16 15 14 13 10 C11 6 15 4 15 4 M18 20 C16 16 21 14 19 10';
  const FLOOR = 1600;

  // a person seen from behind (or a little from the side): head ~1/7 of the height, neck, shoulders, a jacket with a seam and folds,
  // tapered sleeves ending in hands (palm, a thumb), trousers, shoes; origin = between the feet on the ground, height ~ 340 * s
  function figure(x, y, s, o = {}) { const col = o.col || ['#4A5A7A', '#2A3650'], step = o.step || 0, skin = o.skin || '#B07A56', hair = o.hair || '#1A1412'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.38)'; ctx.beginPath(); ctx.ellipse(0, 2, 62, 12, 0, 0, TAU); ctx.fill();
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 15, -150); ctx.rotate(sd * step * 0.22); ctx.fillStyle = '#20242E'; ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(15, 0); ctx.lineTo(11, 140); ctx.lineTo(-11, 140); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#111318'; rr(ctx, -14, 134, 34, 18, 8); ctx.fill(); ctx.restore(); }
    const jg = ctx.createLinearGradient(0, -300, 0, -140); jg.addColorStop(0, col[0]); jg.addColorStop(1, col[1]); ctx.fillStyle = jg;
    ctx.beginPath(); ctx.moveTo(-44, -292); ctx.quadraticCurveTo(-56, -290, -54, -260); ctx.lineTo(-40, -140); ctx.lineTo(40, -140); ctx.lineTo(54, -260); ctx.quadraticCurveTo(56, -290, 44, -292); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -288); ctx.lineTo(0, -142); ctx.moveTo(-30, -200); ctx.quadraticCurveTo(-20, -190, -30, -175); ctx.moveTo(30, -210); ctx.quadraticCurveTo(22, -196, 32, -182); ctx.stroke();
    if (o.phone) { ctx.fillStyle = col[1]; ctx.beginPath(); ctx.moveTo(38, -284); ctx.lineTo(62, -280); ctx.lineTo(76, -214); ctx.lineTo(56, -208); ctx.closePath(); ctx.fill(); // upper arm down to the elbow
      ctx.beginPath(); ctx.moveTo(56, -210); ctx.lineTo(76, -216); ctx.lineTo(44, -322); ctx.lineTo(28, -316); ctx.closePath(); ctx.fill(); // forearm up to the ear
      ctx.fillStyle = '#0E1018'; rr(ctx, 22, -362, 16, 40, 4); ctx.fill(); ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(34, -330, 11, 14, 0.3, 0, TAU); ctx.fill(); ctx.fillStyle = '#9A6646'; ctx.fillRect(26, -342, 14, 3); ctx.fillRect(26, -335, 14, 3); // the hand round the phone, fingers wrapped
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(30, -345, 50, 'rgba(160,220,255,A)', 0.35); ctx.restore(); }
    for (const sd of [-1, 1]) { if (o.phone && sd === 1) continue; const ar = sd * (0.08 - step * 0.2); ctx.save(); ctx.translate(sd * 50, -282); ctx.rotate(ar); ctx.fillStyle = col[1]; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.lineTo(9, 120); ctx.lineTo(-9, 120); ctx.closePath(); ctx.fill();
      ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, 134, 11, 16, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-sd * 9, 126, 4, 9, sd * 0.5, 0, TAU); ctx.fill();
      if (o.phone && sd === 1) { ctx.fillStyle = '#0E1018'; rr(ctx, -12, 112, 24, 44, 5); ctx.fill(); ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, 136, 12, 10, 0, 0, TAU); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(0, 130, 50, 'rgba(160,220,255,A)', 0.4); ctx.restore(); }
      ctx.restore(); }
    ctx.fillStyle = skin; ctx.fillRect(-9, -312, 18, 24); ctx.fillStyle = col[1]; ctx.beginPath(); ctx.ellipse(0, -292, 24, 8, 0, 0, TAU); ctx.fill(); // neck and collar
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(-23, -334, 5, 9, 0, 0, TAU); ctx.ellipse(23, -334, 5, 9, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(0, -338, 23, 27, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  // ---------------------------------------------------------------- the smell: soft green-yellow wisps
  function wisp(x0, y0, lt, a, seed, len = 520, spread = 1) { if (a <= 0.01) return; const r = rng(seed);
    ctx.save(); { const m = ctx.getTransform(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 540, W, H - 540); ctx.clip(); ctx.setTransform(m); } ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 4; k++) { const ph = r() * TAU, sp = 0.6 + r() * 0.5; ctx.strokeStyle = `rgba(182,242,90,${0.16 * a})`; ctx.lineWidth = 34 - k * 6; ctx.lineCap = 'round'; ctx.beginPath();
      for (let i = 0; i <= 24; i++) { const u = i / 24, y = y0 - u * len, x = x0 + Math.sin(u * 5 + lt * sp * 2 + ph) * 60 * u * spread + (k - 1.5) * 14 * u; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    ctx.restore(); }
  // ---------------------------------------------------------------- the cylinder (Iraqi LPG bottle); origin = floor under its centre
  function cylinder(x, y, s, o = {}) { const turn = o.turn || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.ellipse(0, 4, 170, 22, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    ctx.fillStyle = '#3A4250'; rr(ctx, -140, -40, 280, 44, 10); ctx.fill(); // the foot ring
    const g = ctx.createLinearGradient(-160, 0, 160, 0); g.addColorStop(0, '#5A6478'); g.addColorStop(0.35, '#9AA6BE'); g.addColorStop(0.5, '#B8C4DA'); g.addColorStop(1, '#3A4256'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-160, -40); ctx.lineTo(-160, -520); ctx.quadraticCurveTo(-160, -640, 0, -650); ctx.quadraticCurveTo(160, -640, 160, -520); ctx.lineTo(160, -40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-160, -330); ctx.lineTo(160, -330); ctx.stroke(); // the weld seam
    ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, -70, -470, 140, 120, 16); ctx.fill(); kreti(0, -410, 90, 1); // the label
    ctx.fillStyle = '#3A4256'; ctx.beginPath(); ctx.moveTo(-110, -640); ctx.lineTo(-90, -760); ctx.lineTo(90, -760); ctx.lineTo(110, -640); ctx.closePath(); ctx.fill(); // the collar
    ctx.fillStyle = '#0E1018'; rr(ctx, -50, -720, 100, 50, 14); ctx.fill(); // the collar's handle hole
    ctx.fillStyle = '#C8A040'; rr(ctx, -22, -800, 44, 60, 8); ctx.fill(); // brass valve body
    ctx.fillStyle = '#8A7030'; ctx.fillRect(-6, -826, 12, 30); ctx.save(); ctx.translate(0, -828); ctx.strokeStyle = '#2A2E3A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, 0, 46, 15, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 6; for (let k = 0; k < 3; k++) { const a = turn + k * TAU / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 14); ctx.stroke(); } ctx.fillStyle = '#5A5E6C'; ctx.beginPath(); ctx.ellipse(0, 0, 10, 5, 0, 0, TAU); ctx.fill(); ctx.restore(); // the handwheel on its stem
    ctx.fillStyle = '#E8662A'; rr(ctx, 18, -790, 60, 36, 8); ctx.fill(); // the regulator
    ctx.restore(); }
  function hose(x0, y0, x1, y1, sag = 120) { ctx.strokeStyle = '#E8662A'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + 120, y0 + sag, x1 - 60, y1 + sag, x1, y1); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 4; ctx.stroke(); }

  // ---------------------------------------------------------------- the kitchen at night: tiled wall, a window, a stove, a fridge
  const WALL = layer(1800, 1700, g => {
    const wg = g.createLinearGradient(0, 0, 0, 1700); wg.addColorStop(0, '#1E2230'); wg.addColorStop(1, '#2A2C36'); g.fillStyle = wg; g.fillRect(0, 0, 1800, 1700);
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 3; for (let x = 0; x < 1800; x += 90) { g.beginPath(); g.moveTo(x, 700); g.lineTo(x, 1300); g.stroke(); } for (let y = 700; y < 1300; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(1800, y); g.stroke(); } // tiles behind the counter
    g.fillStyle = '#0A1226'; rr(g, 1080, 260, 420, 380, 8); g.fill(); const r = rng(9); for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(255,200,130,.5)'; g.fillRect(1100 + r() * 380, 450 + r() * 170, 10, 14); }
    g.fillStyle = 'rgba(230,236,255,.85)'; g.beginPath(); g.arc(1420, 330, 30, 0, TAU); g.fill(); g.strokeStyle = '#4A4A56'; g.lineWidth = 18; rr(g, 1080, 260, 420, 380, 8); g.stroke(); g.beginPath(); g.moveTo(1290, 260); g.lineTo(1290, 640); g.stroke();
    g.fillStyle = '#3A3036'; for (let k = 0; k < 4; k++) { rr(g, 1500 + k * 26, 230, 32, 460, 16); g.fill(); } // a curtain
    g.fillStyle = '#2A2A34'; rr(g, 120, 200, 760, 300, 10); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 4; for (const x of [370, 620]) { g.beginPath(); g.moveTo(x, 210); g.lineTo(x, 490); g.stroke(); } // wall cupboards
  });
  function counter() { ctx.fillStyle = '#3A3440'; ctx.fillRect(-400, 1300, 2600, FLOOR - 1300); ctx.fillStyle = '#5A5060'; ctx.fillRect(-400, 1290, 2600, 26); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 4; for (let x = -400; x < 2200; x += 260) { ctx.beginPath(); ctx.moveTo(x, 1320); ctx.lineTo(x, FLOOR); ctx.stroke(); ctx.fillStyle = '#8A8A96'; ctx.fillRect(x + 110, 1360, 40, 8); } }
  function floorK() { const fg = ctx.createLinearGradient(0, FLOOR, 0, 2300); fg.addColorStop(0, '#4A4652'); fg.addColorStop(1, '#2A2830'); ctx.fillStyle = fg; ctx.fillRect(-1200, FLOOR, 4000, 900); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (let k = -10; k < 20; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 160, FLOOR); ctx.lineTo(540 + k * 300, 2300); ctx.stroke(); } for (const y of [1680, 1800, 1980]) { ctx.beginPath(); ctx.moveTo(-1200, y); ctx.lineTo(2800, y); ctx.stroke(); } }
  function stove(x, y, lt, flame = 0) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-10, 0, 520, 14);
    const g = ctx.createLinearGradient(0, -420, 0, 0); g.addColorStop(0, '#D8D8E0'); g.addColorStop(1, '#9A9AA6'); ctx.fillStyle = g; rr(ctx, 0, -420, 500, 420, 14); ctx.fill();
    ctx.fillStyle = '#1A1A22'; rr(ctx, 50, -300, 400, 220, 16); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, 70, -280, 160, 40, 10); ctx.fill(); // oven door
    ctx.fillStyle = '#2A2A34'; ctx.fillRect(0, -440, 500, 24); for (const bx of [130, 370]) { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.ellipse(bx, -446, 80, 18, 0, 0, TAU); ctx.fill(); }
    for (let k = 0; k < 4; k++) { ctx.fillStyle = '#2A2A34'; ctx.beginPath(); ctx.arc(80 + k * 115, -360, 22, 0, TAU); ctx.fill(); ctx.fillStyle = '#D8D8E0'; ctx.fillRect(78 + k * 115, -378, 4, 16); }
    ctx.fillStyle = '#5A4436'; ctx.beginPath(); ctx.moveTo(310, -470); ctx.lineTo(430, -470); ctx.lineTo(450, -540); ctx.lineTo(290, -540); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#8A6A54'; rr(ctx, 300, -560, 140, 22, 8); ctx.fill(); // a teapot pan (قوري) sits on a burner, unlit
    ctx.restore(); }
  function fridge(x, y) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(x - 10, y, 380, 14); const g = ctx.createLinearGradient(x, 0, x + 360, 0); g.addColorStop(0, '#C8CCD8'); g.addColorStop(1, '#8A8E9A'); ctx.fillStyle = g; rr(ctx, x, y - 1050, 360, 1050, 22); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y - 700); ctx.lineTo(x + 360, y - 700); ctx.stroke(); ctx.fillStyle = '#5A5E6A'; ctx.fillRect(x + 30, y - 860, 14, 120); ctx.fillRect(x + 30, y - 640, 14, 160);
    ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, x + 220, y - 960, 90, 90, 16); ctx.fill(); kreti(x + 265, y - 915, 70, 1); }
  function kitchen(c, k0, lt, o = {}) {
    withCam(camD(c, k0, 0.7), () => ctx.drawImage(WALL, -360, 0));
    withCam(c, () => { floorK(); counter(); stove(560, FLOOR, lt); fridge(-420, FLOOR); hose(405, 822, 560, 1300, 140); ctx.fillStyle = '#C8A040'; rr(ctx, 548, 1288, 24, 24, 6); ctx.fill(); cylinder(330, FLOOR, 1, { turn: o.turn || 0 });
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(1290, 450, 500, 'rgba(160,180,230,A)', 0.12); glow(560, 1150, 600, 'rgba(255,200,140,A)', 0.08); ctx.restore();
      ctx.fillStyle = '#2A2A30'; ctx.fillRect(796, -200, 8, 300); ctx.fillStyle = '#E8C890'; ctx.beginPath(); ctx.moveTo(740, 100); ctx.lineTo(860, 100); ctx.lineTo(830, 50); ctx.lineTo(770, 50); ctx.closePath(); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(800, 110, 260, 'rgba(255,210,150,A)', 0.35); glow(800, 1300, 520, 'rgba(255,200,140,A)', 0.12); ctx.restore(); });
  }

  // ---------------------------------------------------------------- 1. hook: the kitchen at night, a wisp at the hose joint
  function hook(lt, t) {
    const tr = at('L0:ريحته') - at('L0'), k0 = { x: 520, y: 1150, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, tr - 0.2), x: 440, y: 1060, z: 1.25 }, { t: tr + 0.5, x: 400, y: 900, z: 1.7 }, { t: tr + 2.6, x: 410, y: 880, z: 1.85 }], lt);
    kitchen(c, k0, lt);
    withCam(c, () => wisp(400, 790, lt, 0.5 + 0.5 * clamp(lt / 1.2), 3, 300));
    film(lt, false); scrim(0.75);
    const [x, y] = proj(c, 400, 790);
    return label(clamp(x - 330, 150, 860), clamp(y + 60, 640, 1680), 'مو ريحته', C.bad, (t - at('L0:أصلاً')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 2. inside the cylinder: clear molecules, no colour, no smell
  const MOL = Array.from({ length: 22 }, (_, i) => { const r = rng(100 + i); return { x: 120 + r() * 840, y: 640 + r() * 760, a: r() * TAU, sp: 0.3 + r() * 0.6, liq: i > 14 }; });
  function molecule(x, y, a, s, col, al) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); ctx.globalAlpha = al;
    for (const [cx, cy] of [[-60, 0], [0, -20], [60, 0]]) { ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, TAU); ctx.fill(); ctx.stroke(); for (let k = 0; k < 3; k++) { const b = k * 2.1 + cx; ctx.beginPath(); ctx.arc(cx + Math.cos(b) * 40, cy + Math.sin(b) * 40, 11, 0, TAU); ctx.fill(); ctx.stroke(); } }
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-34, -8); ctx.lineTo(-26, -12); ctx.moveTo(26, -12); ctx.lineTo(34, -8); ctx.stroke(); ctx.restore(); }
  function inside(lt, t) {
    const tr = at('L1:ريحة') - at('L1'), tl = at('L1:لون') - at('L1');
    const k0 = { x: 540, y: 1000, z: 1.25 }, c = camera([k0, { t: Math.max(0.6, tr), x: 500, y: 960, z: 1.1 }, { t: Math.max(tr + 0.7, tl + 0.2), x: 600, y: 1060, z: 1.0 }, { t: tl + 2.4, x: 580, y: 1040, z: 1.05 }], lt);
    const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1100); bg.addColorStop(0, '#1A2030'); bg.addColorStop(1, '#080A12'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the steel wall cut open: a thick curved rim left and right
      for (const sx of [-1, 1]) { ctx.save(); ctx.translate(540, 1000); ctx.scale(sx, 1); const g = ctx.createLinearGradient(520, 0, 620, 0); g.addColorStop(0, '#9AA6BE'); g.addColorStop(1, '#3A4256'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(520, -1200); ctx.quadraticCurveTo(570, 0, 520, 1200); ctx.lineTo(640, 1200); ctx.quadraticCurveTo(690, 0, 640, -1200); ctx.closePath(); ctx.fill(); ctx.restore(); }
      // liquid gas pooled at the bottom: clear with a faint shimmer
      const lg = ctx.createLinearGradient(0, 1300, 0, 1760); lg.addColorStop(0, 'rgba(189,239,255,.16)'); lg.addColorStop(1, 'rgba(189,239,255,.05)'); ctx.fillStyle = lg; ctx.fillRect(-80, 1300 + Math.sin(lt * 2) * 6, 1240, 460);
      ctx.strokeStyle = 'rgba(220,248,255,.45)'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = -80; x <= 1160; x += 20) { const y = 1300 + Math.sin(x * 0.02 + lt * 2) * 8; x > -80 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      for (const m of MOL) { const y = m.liq ? 1380 + (m.y % 300) : m.y + Math.sin(lt * m.sp + m.a) * 40, x = m.x + Math.cos(lt * m.sp * 0.8 + m.a) * 50; molecule(x, y, m.a + lt * m.sp * 0.5, m.liq ? 0.7 : 0.85, 'rgba(220,240,255,.75)', 1); }
      // the "no smell" probe: a faint dashed nose-shaped sniff line that finds nothing
      const qs = E.out(clamp((t - at('L1:ريحة') + 0.1) / 0.5)); 
    });
    film(lt, false); scrim(0.75);
    return label(300, 1640, 'بلا ريحة', C.light, (t - at('L1:ريحة')) / 0.4, 'c') + label(780, 1640, 'بلا لون', C.light, (t - at('L1:لون')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 3. the kitchen again: the wisp curls into a question mark
  function question(lt, t) {
    const tq = at('L2:الريحة') - at('L2'), k0 = { x: 460, y: 900, z: 1.5 }, c = camera([k0, { t: Math.max(0.6, tq), x: 600, y: 860, z: 1.1 }, { t: tq + 2.4, x: 620, y: 880, z: 1.0 }], lt);
    kitchen(c, k0, lt); dim(0.35);
    const q = E.inout(clamp((t - at('L2') - 0.1) / 1.4));
    withCam(c, () => { wisp(400, 790, lt, 0.8, 3, 200);
      // the question mark drawn with the same soft smell strokes
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * q; let x, y; if (u < 0.6) { const a = Math.PI * 1.1 - u / 0.6 * Math.PI * 1.6; x = 780 + Math.cos(a) * 150; y = 860 - Math.sin(a) * 150; } else { const v = (u - 0.6) / 0.4; x = lerp(780 + Math.cos(-Math.PI * 0.5) * 150, 780, v); y = lerp(1010, 1110, v); } pts.push([x + Math.sin(lt * 2 + i * 0.3) * 6, y]); }
      for (let k = 0; k < 3; k++) { ctx.strokeStyle = `rgba(182,242,90,${0.3 - k * 0.07})`; ctx.lineWidth = 46 - k * 14; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
      if (q > 0.95) { glow(780, 1190, 60, 'rgba(182,242,90,A)', 0.7); ctx.fillStyle = 'rgba(210,255,150,.85)'; ctx.beginPath(); ctx.arc(780, 1190, 22, 0, TAU); ctx.fill(); }
      ctx.restore(); });
    film(lt, false); scrim(0.75);
    return '';
  }

  // ---------------------------------------------------------------- 4. the filling plant at dusk: drops of odorant into the gas line
  const PLANT = layer(2400, 1300, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1300); sg.addColorStop(0, '#1A1830'); sg.addColorStop(0.6, '#5A3A4A'); sg.addColorStop(1, '#C8704A'); g.fillStyle = sg; g.fillRect(0, 0, 2400, 1300);
    g.fillStyle = 'rgba(255,200,140,.7)'; g.beginPath(); g.arc(1400, 1150, 90, 0, TAU); g.fill();
    g.fillStyle = '#1A1620'; for (const [x, r] of [[300, 220], [800, 260], [1350, 200]]) { g.beginPath(); g.arc(x, 1040, r, 0, TAU); g.fill(); g.fillRect(x - r * 0.7, 1040, 20, 260); g.fillRect(x + r * 0.7 - 20, 1040, 20, 260); g.fillStyle = 'rgba(255,200,140,.15)'; g.beginPath(); g.arc(x - r * 0.3, 1000 - r * 0.4, r * 0.5, 0, TAU); g.fill(); g.fillStyle = '#1A1620'; } // storage spheres
    g.fillRect(1900, 600, 30, 700); g.fillRect(1980, 700, 24, 600); g.fillStyle = '#FF6A3D'; g.beginPath(); g.arc(1915, 590, 12, 0, TAU); g.fill(); // stacks
  });
  function plant(lt, t) {
    const tm = at('L3:ميركابتان') - at('L3'), te = at('L3:البيض') - at('L3');
    const k0 = { x: 760, y: 1000, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, tm - 0.2), x: 600, y: 1060, z: 1.1 }, { t: Math.max(tm + 0.8, te - 0.1), x: 560, y: 1100, z: 1.2 }, { t: te + 2.4, x: 540, y: 1090, z: 1.15 }], lt);
    ctx.fillStyle = '#100E18'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => ctx.drawImage(PLANT, -660, 100));
    const qd = clamp((t - at('L3:ميركابتان') + 0.4) / 0.4);
    withCam(c, () => {
      ctx.fillStyle = '#16141C'; ctx.fillRect(-1000, 1560, 3200, 900);
      // the gas line across the frame, with a glass section where the flow shows
      const pg = ctx.createLinearGradient(0, 1380, 0, 1500); pg.addColorStop(0, '#9AA0AC'); pg.addColorStop(0.5, '#5A606C'); pg.addColorStop(1, '#2A2E38'); ctx.fillStyle = pg; ctx.fillRect(-1000, 1380, 3200, 120);
      ctx.fillStyle = '#2A2E38'; for (const sx of [-200, 160, 960, 1300]) { ctx.fillRect(sx, 1500, 26, 60); ctx.fillRect(sx - 20, 1550, 66, 12); } // pipe supports
      ctx.fillStyle = 'rgba(189,239,255,.14)'; ctx.fillRect(300, 1384, 520, 112); ctx.strokeStyle = 'rgba(220,240,255,.6)'; ctx.lineWidth = 4; ctx.strokeRect(300, 1384, 520, 112);
      for (let i = 0; i < 14; i++) { const r = rng(200 + i), x = 300 + ((r() * 520 + lt * 260) % 520); molecule(x, 1410 + r() * 60, r() * TAU + lt, 0.22, 'rgba(220,240,255,.8)', 1); }
      // the odorant drops in: green-yellow drops, then yellow molecules mixed into the flow
      for (let i = 0; i < 4; i++) { const u = (i / 4 + lt * 0.9) % 1; const yy = lerp(1140, 1384, u * u); if (qd > 0) { ctx.fillStyle = `rgba(182,242,90,${0.95 * qd})`; ctx.beginPath(); ctx.moveTo(560, yy - 18); ctx.quadraticCurveTo(570, yy, 560, yy + 9); ctx.quadraticCurveTo(550, yy, 560, yy - 18); ctx.fill(); } }
      if (qd > 0) for (let i = 0; i < 6; i++) { const r = rng(260 + i), x = 560 + ((r() * 260 + lt * 260) % 260); molecule(x, 1420 + r() * 40, r() * TAU + lt, 0.22, `rgba(182,242,90,${qd})`, 1); }
      // the odorant tank on legs with a feed pipe and a small valve
      ctx.fillStyle = '#2A2E38'; ctx.fillRect(470, 1000, 14, 380); ctx.fillRect(636, 1000, 14, 380);
      const tg = ctx.createLinearGradient(440, 0, 680, 0); tg.addColorStop(0, '#5A6070'); tg.addColorStop(0.45, '#C8D0DE'); tg.addColorStop(1, '#3A404C'); ctx.fillStyle = tg; rr(ctx, 440, 760, 240, 300, 60); ctx.fill(); ctx.strokeStyle = '#2A2E38'; ctx.lineWidth = 6; rr(ctx, 440, 760, 240, 300, 60); ctx.stroke(); ctx.fillStyle = '#E8C030'; rr(ctx, 500, 880, 120, 70, 8); ctx.fill(); ctx.fillStyle = '#1A1A1A'; ctx.beginPath(); ctx.moveTo(560, 892); ctx.lineTo(590, 940); ctx.lineTo(530, 940); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#E8C030'; ctx.fillRect(557, 905, 6, 20); // a hazard label
      ctx.fillStyle = '#4A505C'; ctx.fillRect(548, 1060, 24, 110); ctx.fillStyle = '#C8A040'; rr(ctx, 530, 1100, 60, 30, 8); ctx.fill();
      
    });
    film(lt, true); scrim(0.75);
    const [tx, ty] = proj(c, 330, 900);
    return label(clamp(tx, 150, 860), clamp(ty, 620, 1200), 'ميركابتان', C.germ, (t - at('L3:ميركابتان')) / 0.4, 'c') + rise((t - at('L3:البيض')) / 0.4, card(C.gold, EGG, 'ريحة بيض خايس'), center(1560));
  }

  // ---------------------------------------------------------------- 5. inside the nose: a few odour molecules among many clear ones; a receptor fires
  function nose(lt, t) {
    const ts = at('L4:صغيرة') - at('L4'), k0 = { x: 540, y: 1100, z: 1.3 }, c = camera([k0, { t: Math.max(0.6, ts - 0.2), x: 600, y: 1000, z: 1.1 }, { t: ts + 0.5, x: 700, y: 880, z: 1.5 }, { t: ts + 2.6, x: 690, y: 870, z: 1.6 }], lt);
    const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1200); bg.addColorStop(0, '#5A1E30'); bg.addColorStop(1, '#1A0810'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const qf = clamp((t - at('L4:صغيرة') + 0.1) / 0.3);
    withCam(c, () => {
      // the roof of the nasal cavity: soft tissue folds, hair-like cilia hanging down
      ctx.fillStyle = '#C86A7A'; ctx.beginPath(); ctx.moveTo(-300, 400); ctx.lineTo(1400, 400); ctx.lineTo(1400, 760); for (let x = 1400; x >= -300; x -= 100) ctx.quadraticCurveTo(x - 50, 820 + Math.sin(x) * 20, x - 100, 760); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#A84A5C'; ctx.beginPath(); ctx.moveTo(-300, 1700); for (let x = -300; x <= 1400; x += 120) ctx.quadraticCurveTo(x + 60, 1600 + Math.sin(x * 0.7) * 30, x + 120, 1660); ctx.lineTo(1400, 2200); ctx.lineTo(-300, 2200); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 26; i++) { const x = -260 + i * 64, sway = Math.sin(lt * 2 + i) * 10; ctx.strokeStyle = '#E89AAA'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 790); ctx.quadraticCurveTo(x + sway, 850, x + sway * 1.5, 900); ctx.stroke(); ctx.fillStyle = '#F2B8C4'; ctx.beginPath(); ctx.arc(x + sway * 1.5, 905, 9, 0, TAU); ctx.fill(); }
      // air flowing past: many clear molecules, a few yellow-green ones; one docks at x 700
      for (let i = 0; i < 18; i++) { const r = rng(300 + i), x = -300 + ((r() * 1700 + lt * 220) % 1700); molecule(x, 1050 + r() * 480, r() * TAU + lt * 0.6, 0.45, 'rgba(230,240,255,.55)', 1); }
      for (let i = 0; i < 2; i++) { const r = rng(330 + i), x = -300 + ((r() * 1700 + lt * 220) % 1700); molecule(x, 1150 + r() * 300, r() * TAU + lt, 0.45, 'rgba(182,242,90,.95)', 1); }
      const dock = E.inout(clamp((t - at('L4:صغيرة') + 0.8) / 0.8)); molecule(lerp(380, 700, dock), lerp(1300, 960, dock), lt * 0.4, 0.45, 'rgba(182,242,90,1)', 1);
      if (qf > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(700, 900, 220, 'rgba(182,242,90,A)', 0.7 * qf); ctx.restore(); ctx.save(); { const m = ctx.getTransform(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(0, 560, W, H); ctx.clip(); ctx.setTransform(m); } ctx.strokeStyle = `rgba(255,240,180,${qf})`; ctx.lineWidth = 8; ctx.beginPath(); for (let k = 0; k <= 10; k++) { const y = 880 - k * 50 * qf; ctx.lineTo(700 + (k % 2 ? 20 : -20), y); } ctx.stroke(); ctx.restore(); }
    });
    film(lt, false); scrim(0.75);
    return label(540, 1640, 'كمية صغيرة جداً', C.good, (t - at('L4:صغيرة')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 6. twist: the smell is an alarm
  function alarm(lt, t) {
    const tn = at('L5:إنذار') - at('L5'), th = at('L5:تنقذ') - at('L5');
    const k0 = { x: 540, y: 1250, z: 1.1 }, c = camera([k0, { t: Math.max(0.4, tn), x: 540, y: 1220, z: 1.0 }, { t: tn + 0.35, x: 540, y: 1200, z: 1.2, ease: E.back }, { t: Math.max(tn + 0.9, th + 0.4), x: 540, y: 1220, z: 1.0 }, { t: th + 2.4, x: 540, y: 1215, z: 0.96 }], lt);
    const sh = Math.exp(-Math.max(0, t - at('L5:إنذار')) * 8) * (t > at('L5:إنذار') ? 1 : 0); ctx.save(); ctx.translate(Math.sin(t * 90) * 8 * sh, Math.cos(t * 70) * 6 * sh);
    kitchen(camera([{ x: 420, y: 980, z: 1.4 }, { t: 3, x: 460, y: 1000, z: 1.3 }], lt), { x: 420, y: 980, z: 1.4 }, lt); dim(0.72); ctx.restore();
    const qa = E.out(clamp((t - at('L5:إنذار') + 0.1) / 0.5)), pulse = 0.5 + 0.5 * Math.sin(lt * 7), qg = E.out(clamp((t - at('L5:تنقذ') + 0.1) / 0.6));
    withCam(c, () => {
      // the wisp rises from below and turns into a warning triangle
      ctx.save(); ctx.fillStyle = `rgba(255,40,60,${0.12 * qa * (1 - qg) * (0.5 + 0.5 * pulse)})`; ctx.fillRect(-2000, -2000, 5000, 6000); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(540, 1250, 520, 'rgba(255,93,108,A)', 0.25 * qa * (0.6 + 0.4 * pulse)); glow(540, 1250, 520, 'rgba(124,242,154,A)', 0.3 * qg); ctx.restore();
      if (qa > 0) { ctx.save(); ctx.translate(540, 1330); ctx.scale(0.6 + 0.4 * E.back(qa), 0.6 + 0.4 * E.back(qa)); ctx.lineJoin = 'round';
        ctx.fillStyle = 'rgba(30,8,12,.9)'; ctx.beginPath(); ctx.moveTo(0, -260); ctx.lineTo(260, 190); ctx.lineTo(-260, 190); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = qg > 0.5 ? C.good : C.bad; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 40; ctx.lineWidth = 26; ctx.stroke(); ctx.shadowBlur = 0;
        ctx.fillStyle = qg > 0.5 ? C.good : C.bad; rr(ctx, -18, -120, 36, 180, 18); ctx.fill(); ctx.beginPath(); ctx.arc(0, 120, 22, 0, TAU); ctx.fill(); ctx.restore(); }
    });
    film(lt, false); scrim(0.75);
    const big = (txt, col) => `<div style="direction:rtl;font-weight:900;font-size:110px;line-height:1.1;color:${col};text-shadow:0 0 50px ${col}88;text-align:center">${txt}</div>`;
    return t < at('L5:تنقذ') - 0.05 ? rise((t - at('L5:إنذار')) / 0.45, big('الريحة إنذار', C.bad), 'position:absolute;left:0;right:0;top:580px;text-align:center') : rise((t - at('L5:تنقذ')) / 0.45, big('تنقذ حياتك', C.good), 'position:absolute;left:0;right:0;top:580px;text-align:center');
  }

  // ---------------------------------------------------------------- 7. a cutaway of the kitchen: the gas sinks and pools along the floor
  function heavy(lt, t) {
    const tt = at('L6:أثقل') - at('L6'), tg = at('L6:الأرض') - at('L6');
    const k0 = { x: 540, y: 1100, z: 0.85 }, c = camera([k0, { t: Math.max(0.6, tt), x: 580, y: 1180, z: 0.95 }, { t: Math.max(tt + 0.8, tg - 0.1), x: 540, y: 1200, z: 1.0 }, { t: tg + 0.6, x: 540, y: 1380, z: 1.3 }, { t: tg + 2.4, x: 540, y: 1390, z: 1.35 }], lt);
    kitchen(c, k0, lt); dim(0.25);
    const qs = clamp((t - at('L6') + 0.1) / Math.max(1.2, tg + 0.5));
    withCam(c, () => {
      // down arrows from the hose, and a yellow-green layer rising from the floor
      for (let i = 0; i < 6; i++) { const u = (i / 6 + lt * 0.45) % 1, y = lerp(830, 1560, u), x = 470 + Math.sin(u * 7 + i) * 18; ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x, y, 60, 'rgba(182,242,90,A)', 0.45 * (1 - u * 0.6)); ctx.restore(); ctx.strokeStyle = `rgba(182,242,90,${0.7 * (1 - u * 0.5)})`; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y - 40); ctx.quadraticCurveTo(x + 10, y - 20, x, y); ctx.stroke(); }
      const hgt = 30 + 180 * E.out(qs); const lg = ctx.createLinearGradient(0, FLOOR + 60 - hgt, 0, FLOOR + 120); lg.addColorStop(0, 'rgba(182,242,90,0)'); lg.addColorStop(0.4, 'rgba(182,242,90,.35)'); lg.addColorStop(1, 'rgba(182,242,90,.5)'); ctx.fillStyle = lg;
      ctx.beginPath(); ctx.moveTo(-1200, FLOOR + 140); for (let x = -1200; x <= 2800; x += 60) ctx.lineTo(x, FLOOR + 60 - hgt + Math.sin(x * 0.01 + lt * 1.5) * 14); ctx.lineTo(2800, FLOOR + 140); ctx.closePath(); ctx.fill();
    });
    film(lt, false); scrim(0.75);
    const [, fy] = proj(c, 0, FLOOR);
    return (t < at('L6:الأرض') - 0.1 ? label(540, 600, 'أثقل من الهوى', C.bad, (t - at('L6:أثقل')) / 0.4, 'c') : '') + label(540, clamp(fy + 110, 1300, 1680), 'يتجمع قريب من الأرض', C.bad, (t - at('L6:الأرض')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 8. a light switch and a lighter, both crossed out
  function noSpark(lt, t) {
    const tn = at('L8:نار') - at('L7'), tz = at('L8:كهرباء') - at('L7');
    const k0 = { x: 540, y: 1150, z: 1.2 }, c = camera([k0, { t: Math.max(0.8, tn - 0.1), x: 420, y: 1150, z: 1.15 }, { t: Math.max(tn + 0.8, tz), x: 640, y: 1150, z: 1.1 }, { t: tz + 2.4, x: 550, y: 1150, z: 1.0 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#22242E'); wg.addColorStop(1, '#30323C'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    const qn = E.out(clamp((t - at('L8:نار') + 0.1) / 0.4)), qz = E.out(clamp((t - at('L8:كهرباء') + 0.1) / 0.4));
    withCam(c, () => {
      ctx.fillStyle = 'rgba(255,255,255,.03)'; for (let x = -200; x < 1300; x += 90) ctx.fillRect(x, 0, 2, 2400);
      ctx.fillStyle = '#3A3440'; ctx.fillRect(-400, 1400, 1900, 900); ctx.fillStyle = '#5A5060'; ctx.fillRect(-400, 1390, 1900, 24); // counter top
      // a lighter on the counter (left)
      ctx.save(); ctx.translate(320, 1390); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 4, 90, 12, 0, 0, TAU); ctx.fill(); ctx.rotate(-0.12);
      const lg = ctx.createLinearGradient(-50, 0, 50, 0); lg.addColorStop(0, '#C83A4A'); lg.addColorStop(0.5, '#F05A6A'); lg.addColorStop(1, '#A82A3A'); ctx.fillStyle = lg; rr(ctx, -50, -260, 100, 260, 22); ctx.fill();
      ctx.fillStyle = '#B8BCC8'; rr(ctx, -50, -320, 100, 66, 10); ctx.fill(); ctx.fillStyle = '#5A5E6A'; for (let k = 0; k < 4; k++) ctx.fillRect(-40 + k * 24, -312, 12, 50); ctx.fillStyle = '#3A3E4A'; ctx.beginPath(); ctx.arc(30, -340, 22, 0, TAU); ctx.fill(); ctx.restore();
      // a light switch on the wall (right)
      ctx.fillStyle = 'rgba(0,0,0,.3)'; rr(ctx, 686, 1036, 200, 260, 20); ctx.fill(); ctx.fillStyle = '#E8E4DC'; rr(ctx, 680, 1030, 200, 260, 20); ctx.fill(); ctx.fillStyle = '#C8C4BC'; rr(ctx, 740, 1090, 80, 140, 12); ctx.fill(); ctx.fillStyle = '#F8F4EC'; rr(ctx, 744, 1094, 72, 66, 10); ctx.fill();
      // red crosses over each, drawn on
      const cross = (x, y, q) => { if (q <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(x, y, 240, 'rgba(255,93,108,A)', 0.3 * q); ctx.restore(); ctx.strokeStyle = C.bad; ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(x, y, 160, -Math.PI / 2, -Math.PI / 2 + TAU * q); ctx.stroke(); if (q > 0.6) { const v = (q - 0.6) / 0.4; ctx.beginPath(); ctx.moveTo(x - 113, y - 113); ctx.lineTo(x - 113 + 226 * v, y - 113 + 226 * v); ctx.stroke(); } };
      cross(320, 1200, qn); cross(780, 1160, qz);
    });
    film(lt, false); scrim(0.75);
    return rise((t - at('L8:كهرباء')) / 0.4, card(C.bad, ICON.warn, 'لا نار ولا كهرباء'), center(1560));
  }

  // ---------------------------------------------------------------- 9. the valve turns shut, then the window opens to the night air
  function valve(lt, t) {
    const tv = at('L9:صمام') - at('L9'), tw = at('L9:وافتح') - at('L9');
    const k0 = { x: 330, y: 830, z: 2.0 }, c = camera([k0, { t: Math.max(0.6, tw - 0.6), x: 340, y: 840, z: 1.85 }, { t: tw + 0.3, x: 900, y: 760, z: 0.95 }, { t: tw + 2.4, x: 880, y: 770, z: 1.0 }], lt);
    const qv = E.inout(clamp((t - at('L9:صمام') + 0.2) / 0.9)), qw = E.inout(clamp((t - at('L9:وافتح') - 0.15) / 0.9));
    withCam(camD(c, k0, 0.7), () => { ctx.drawImage(WALL, -360, 0); if (qw > 0) { ctx.save(); ctx.beginPath(); ctx.rect(1089, 269, 192, 362); ctx.clip(); ctx.fillStyle = '#05080F'; ctx.fillRect(1090, 270, 190 * qw, 360); ctx.restore(); } });
    withCam(c, () => { floorK(); counter(); stove(560, FLOOR, lt); hose(405, 822, 560, 1300, 140); cylinder(330, FLOOR, 1, { turn: -qv * Math.PI * 1.5 });
      if (qv > 0.3) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(330, 790, 200, 'rgba(124,242,154,A)', 0.5 * (qv - 0.3)); ctx.restore(); }
      wisp(400, 790, lt, 0.7 * (1 - qv), 3, 300); });
    // the cool air coming in through the open window (screen-space, follows the parallax roughly)
    if (qw > 0) withCam(camD(c, k0, 0.7), () => { for (let i = 0; i < 6; i++) { const u = (i / 6 + lt * 0.5) % 1; ctx.strokeStyle = `rgba(127,224,255,${0.6 * qw * (1 - u)})`; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); const y = 330 + i * 50; ctx.moveTo(1200 - u * 500, y); ctx.quadraticCurveTo(1100 - u * 500, y + 30, 1000 - u * 500, y); ctx.stroke(); } });
    film(lt, false); scrim(0.75);
    return t < at('L9:وافتح') - 0.1 ? rise((t - at('L9:صمام')) / 0.4, card(C.good, VALVE, 'سد صمام القنينة'), center(590)) : rise((t - at('L9:وافتح')) / 0.4, card(C.cool, WIN, 'افتح الأبواب والشبابيك'), center(1560));
  }

  // ---------------------------------------------------------------- 10. outside: the family on the street at night, a phone call
  function person(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 0, 60, 12, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1A1E28'; ctx.fillRect(-28, -160, 24, 160); ctx.fillRect(4, -160, 24, 160);
    const jg = ctx.createLinearGradient(0, -340, 0, -150); jg.addColorStop(0, col[0]); jg.addColorStop(1, col[1]); ctx.fillStyle = jg; rr(ctx, -50, -340, 100, 196, 30); ctx.fill(); rr(ctx, -72, -320, 24, 150, 12); ctx.fill(); rr(ctx, 48, -320, 24, 150, 12); ctx.fill();
    ctx.fillStyle = '#A8704E'; ctx.fillRect(-12, -362, 24, 26); ctx.beginPath(); ctx.ellipse(0, -396, 32, 38, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#1A1412'; ctx.beginPath(); ctx.ellipse(0, -412, 34, 26, 0, Math.PI, 0); ctx.fill(); ctx.restore(); }
  function outside(lt, t) {
    const to = at('L10:اطلعوا') - at('L10'), td = at('L10:بالدفاع') - at('L10');
    const k0 = { x: 600, y: 1150, z: 1.15 }, c = camera([k0, { t: Math.max(0.6, to + 0.3), x: 520, y: 1180, z: 1.0 }, { t: Math.max(to + 1, td), x: 420, y: 1230, z: 1.15 }, { t: td + 2.4, x: 440, y: 1220, z: 1.1 }], lt);
    const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, '#060812'); sg.addColorStop(1, '#141A2A'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    const qo = E.out(clamp((t - at('L10:اطلعوا') + 0.2) / 0.8)), qp = E.out(clamp((t - at('L10:بالدفاع') + 0.1) / 0.5));
    withCam(camD(c, k0, 0.5), () => { const r = rng(4); for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(255,240,220,.6)'; ctx.fillRect(r() * 1800 - 300, r() * 700, 3, 3); } });
    withCam(c, () => {
      ctx.fillStyle = '#12161E'; ctx.fillRect(-800, 1560, 2800, 900); ctx.fillStyle = '#1C2230'; ctx.fillRect(-800, 1560, 2800, 18);
      const hg = ctx.createLinearGradient(0, 640, 0, 1560); hg.addColorStop(0, '#8A7A62'); hg.addColorStop(1, '#5A4E40'); ctx.fillStyle = hg; ctx.fillRect(500, 640, 900, 920); ctx.fillStyle = '#4A4034'; ctx.fillRect(480, 620, 940, 40);
      { const r = rng(31); ctx.fillStyle = 'rgba(0,0,0,.07)'; for (let i = 0; i < 60; i++) ctx.fillRect(500 + r() * 860, 660 + r() * 880, 30 + r() * 60, 3); } ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(500, 1520, 900, 40);
      ctx.fillStyle = '#0A0C12'; ctx.fillRect(1100, 820, 200, 240); ctx.strokeStyle = '#2A241E'; ctx.lineWidth = 14; ctx.strokeRect(1100, 820, 200, 240); // window open, dark
      ctx.fillStyle = '#2A2A30'; ctx.fillRect(700, 1160, 200, 400); ctx.fillStyle = '#5A3A24'; ctx.beginPath(); ctx.moveTo(700, 1160); ctx.lineTo(640, 1190); ctx.lineTo(640, 1530); ctx.lineTo(700, 1560); ctx.fill(); // the open front door, the house lights off
      ctx.fillStyle = '#2A2E38'; ctx.fillRect(-106, 900, 12, 700); ctx.fillRect(-106, 900, 70, 10); ctx.fillStyle = '#FFD9A0'; rr(ctx, -50, 905, 40, 16, 6); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(-30, 920, 520, 'rgba(255,200,130,A)', 0.3); ctx.restore(); // a street lamp
      // the family stepping out onto the street, away from the house
      const dx = lerp(260, 0, qo), st = qo < 1 ? Math.sin(lt * 9) : 0; figure(150 + dx, 1650, 1.0, { col: ['#7A4A5A', '#502A36'], step: st }); figure(330 + dx, 1700, 0.68, { col: ['#5A7A4A', '#36502A'], step: -st, hair: '#2A1A12' }); figure(470 + dx, 1640, 1.08, { col: ['#4A5A7A', '#2A3650'], step: st, phone: qp > 0 });
    });
    film(lt, false); scrim(0.75);
    return rise((t - at('L10:بالدفاع')) / 0.4, card(C.bad, PHONE, 'اتصلوا بالدفاع المدني'), center(1590));
  }

  // ---------------------------------------------------------------- 11. the kitchen, safe and quiet; end card
  function end(lt, t) {
    const tk = at('L11:كريتيفيا') - at('L11'); const k0 = { x: 540, y: 1150, z: 1.15 }, c = camera([k0, { t: Math.max(0.6, tk - 0.3), x: 700, y: 1130, z: 0.95 }, { t: tk + 3, x: 900, y: 1120, z: 0.9 }], lt);
    kitchen(c, k0, lt, { turn: -Math.PI * 1.5 }); dim(clamp((t - at('L11:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, true); scrim(0.7);
    return endCard((t - at('L11:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 460, y: 780 }, draw: inside },
    { from: 'L2', enter: { type: 'pull', x: 360, y: 1000 }, draw: question },
    { from: 'L3', enter: { type: 'whipR' }, draw: plant },
    { from: 'L4', enter: { type: 'zoom', x: 560, y: 1090 }, draw: nose },
    { from: 'L5', enter: { type: 'dip' }, draw: alarm },
    { from: 'L6', enter: { type: 'whipD' }, draw: heavy },
    { from: 'L7', enter: { type: 'morph' }, draw: noSpark },
    { from: 'L9', enter: { type: 'iris', x: 520, y: 930, color: 'rgba(124,242,154,A)' }, draw: valve },
    { from: 'L10', enter: { type: 'pull', x: 800, y: 1300 }, draw: outside },
    { from: 'L11', enter: { type: 'reveal', x: 800, y: 300 }, draw: end }
  ];
})();
