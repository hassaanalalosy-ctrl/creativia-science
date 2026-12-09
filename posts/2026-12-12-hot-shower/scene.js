// Reel: a hot shower in the cold is bad for dry winter skin. The skin's outer layer holds in moisture with natural oils (lipids);
// hot water and long showers irritate and dry the skin (Harvard Health "Banishing dry winter skin"; Cleveland Clinic "Tips to
// combat dry skin in winter": the warmer the water, the drier the skin). Cold, dry air and indoor heating take moisture out of the
// air and the skin: itchy, flaky, cracked skin (AAD "Cold weather and your skin"; Cleveland Clinic). Fix: warm, not hot, water;
// 5 to 10 minutes (AAD "Dry skin: self-care"; Cleveland Clinic; Harvard: at most 10); pat dry and moisturize within 3 minutes
// while the skin is damp (Cleveland Clinic; AAD); a gentle fragrance-free cleanser only where needed (Harvard; AAD).
// Trend: the polar cold wave over Iraq from 8 Dec 2026 (Shafaq News).
// Worlds: a hot shower, a frosted window → whipU: the steamy bathroom window in the freezing night → zoom into the skin wall:
// bricks of cells, golden fat, water below → morph: hot water washes the fat off, water escapes → cut: dry, flaky skin →
// iris: a heater and the humidity gauge → dip: the tap, hot to warm → whipR: the 5 to 10 minute dial → reveal: towel and
// cream jar, 3 minutes → whipL: a gentle fragrance-free soap → pull: end card.
// Kreti: a sticker on the shampoo bottle, on the cream jar and soap bottle, on the tap, on the wall, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const TAU = Math.PI * 2;
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }).concat((() => { const l = keys[keys.length - 1]; return [{ t: Math.max(prev + 0.5, (l.t || 0) + 3), x: l.x + 45, y: l.y - 15, z: l.z * 1.07, ease: E.inout }]; })()), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { if (a <= 0) return; ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620); };
  const kreti = (x, y, s, a = 0.95) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const big = (txt, col, size = 110) => `<div style="direction:rtl;font-weight:900;font-size:${size}px;line-height:1.1;color:${col};text-shadow:0 0 50px ${col}88,0 4px 16px rgba(0,0,0,.7);text-align:center">${txt}</div>`;
  const SNOW = 'M12 2 V22 M3.5 7 L20.5 17 M3.5 17 L20.5 7 M9 3.5 L12 6 L15 3.5 M9 20.5 L12 18 L15 20.5';
  const SLOW = 'M4 16 a8 8 0 1 1 16 0 M12 16 L8 11 M3 20 H21';
  const BELT = 'M6 3 L18 21 M13 14 H20 V19 H13 Z M3 21 H10';
  const KEY = 'M8 15 a4 4 0 1 1 0.01 0 M11 12 L20 3 M16 7 L19 10 M14 9 L16 11';
  const WIPE = 'M3 18 Q12 6 21 18 M12 18 L17 9';
  const X = 'M6 6 L18 18 M18 6 L6 18';

  // ---------------------------------------------------------------- colours, icons, helpers
  const CHECK = ICON.check;
  const SKYN = layer(3600, 1500, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1500); sg.addColorStop(0, '#070B1E'); sg.addColorStop(0.5, '#172552'); sg.addColorStop(0.85, '#3A4478'); sg.addColorStop(1, '#6A5A84'); g.fillStyle = sg; g.fillRect(0, 0, 3600, 1500);
    const r = rng(41); for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(230,240,255,${(0.15 + r() * 0.5) * (1 - i / 170)})`; g.fillRect(r() * 3600, r() * 800, 2, 2); }
    g.fillStyle = 'rgba(190,200,230,.12)'; g.beginPath(); g.arc(2400, 300, 120, 0, TAU); g.fill(); g.fillStyle = '#E8EEFF'; g.beginPath(); g.arc(2400, 300, 52, 0, TAU); g.fill();
  });
  const SKIN = '#E9B596', SKIND = '#C98C6C', LIPID = '#FFD25C', WATERC = '#5AB8FF';
  const SOAP = 'M5 8 a3 3 0 1 1 6 0 M12 5 a2.5 2.5 0 1 1 5 0 M4 14 H20 V19 a2 2 0 0 1 -2 2 H6 a2 2 0 0 1 -2 -2 Z M9 11 V14';
  const TOWEL = 'M5 4 H19 V20 H5 Z M5 9 H19 M5 14 H19 M9 4 V9';
  const JAR = 'M7 6 H17 V9 H7 Z M6 9 H18 V19 a2 2 0 0 1 -2 2 H8 a2 2 0 0 1 -2 -2 Z M10 13 H14';
  const LEAF = 'M5 19 C5 10 10 5 19 5 C19 14 14 19 5 19 Z M5 19 L12 12';
  const DROP = ICON.drop;
  const tl = (k, name) => at(`L${k}:${name}`) - at(`L${k}`);
  const gauge = (cx, cy, r, v, col) => { ctx.save(); ctx.lineCap = 'round';
    ctx.fillStyle = 'rgba(8,10,16,.9)'; ctx.beginPath(); ctx.arc(cx, cy, r + 30, Math.PI, 0); ctx.lineTo(cx + r + 30, cy + 40); ctx.lineTo(cx - r - 30, cy + 40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI + Math.PI * Math.max(0.001, v)); ctx.stroke();
    for (let k = 0; k <= 8; k++) { const a = Math.PI + k * Math.PI / 8; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (r - 32), cy + Math.sin(a) * (r - 32)); ctx.lineTo(cx + Math.cos(a) * (r - 52), cy + Math.sin(a) * (r - 52)); ctx.stroke(); }
    const a = Math.PI + Math.PI * v; ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * (r - 40), cy + Math.sin(a) * (r - 40)); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 15, 0, TAU); ctx.fill(); ctx.restore(); };

  // ---------------------------------------------------------------- tiles and the night sky for the bathroom window
  const TILES = layer(1500, 2400, g => {
    const bg = g.createLinearGradient(0, 0, 0, 2400); bg.addColorStop(0, '#5E9AA8'); bg.addColorStop(1, '#2E5A6A'); g.fillStyle = bg; g.fillRect(0, 0, 1500, 2400);
    const r = rng(9); for (let y = 0; y < 2400; y += 120) for (let x = (y / 120 % 2) * 60 - 60; x < 1500; x += 120) { g.fillStyle = `rgba(255,255,255,${0.05 + r() * 0.09})`; g.fillRect(x + 4, y + 4, 112, 112); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x + 8, y + 8, 40, 6); }
    g.strokeStyle = 'rgba(20,40,50,.5)'; g.lineWidth = 5; for (let y = 0; y <= 2400; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(1500, y); g.stroke(); } for (let y = 0; y < 2400; y += 120) for (let x = (y / 120 % 2) * 60; x <= 1500; x += 120) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 120); g.stroke(); }
  });
  const BRICK = layer(3000, 1600, g => {
    g.fillStyle = '#3A2C3C'; g.fillRect(0, 0, 3000, 1600); const r = rng(31);
    for (let y = 0; y < 1600; y += 70) for (let x = (y / 70 % 2) * 110 - 110; x < 3000; x += 220) { const t = r(); g.fillStyle = `rgb(${86 + t * 30},${58 + t * 20},${60 + t * 22})`; g.fillRect(x + 5, y + 5, 210, 60); }
  });
  function steamUp(x, y, lt, k, seed = 2, spread = 160, rise2 = 600) { if (k <= 0.01) return; const r = rng(seed); for (let i = 0; i < 14; i++) { const ph = (lt * 0.3 + i / 14 + r() * 0.04) % 1, px = x + (r() - 0.5) * spread + Math.sin(ph * 5 + i) * 40, py = y - ph * rise2; glow(px, py, 50 + ph * 150, 'rgba(240,244,250,A)', k * 0.34 * Math.sin(ph * Math.PI)); } }

  // ---------------------------------------------------------------- the bathroom: tiles, a frosted window, the shower
  function bath(c, k0, lt, o = {}) {
    ctx.fillStyle = '#0C1A22'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.6), () => { ctx.drawImage(TILES, -210, -300); ctx.fillStyle = 'rgba(8,16,24,.25)'; ctx.fillRect(-210, -300, 1500, 2400); });
    withCam(c, () => {
      // the frosted window (night, cold outside), left
      ctx.fillStyle = '#E8EEF2'; rr(ctx, 40, 470, 300, 340, 14); ctx.fill(); const wg = ctx.createLinearGradient(0, 490, 0, 790); wg.addColorStop(0, '#1A2A58'); wg.addColorStop(1, '#4A5A8A'); ctx.fillStyle = wg; rr(ctx, 62, 492, 256, 296, 8); ctx.fill();
      ctx.fillStyle = 'rgba(235,242,250,.55)'; rr(ctx, 62, 492, 256, 296, 8); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; const rf = rng(12); for (let i = 0; i < 14; i++) { const x = 70 + rf() * 240, y = 500 + rf() * 280, l = 14 + rf() * 28; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y + l * 0.4); ctx.moveTo(x + l * 0.5, y + l * 0.2); ctx.lineTo(x + l * 0.6, y - l * 0.35); ctx.stroke(); }
      // the shower: pipe, head, water
      if (o.head !== false) {
      ctx.fillStyle = '#B8C0CC'; ctx.fillRect(720, 0, 26, 520); const hg = ctx.createLinearGradient(0, 520, 0, 640); hg.addColorStop(0, '#E8ECF2'); hg.addColorStop(1, '#8C94A2'); ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(700, 560, 190, 54, -0.12, 0, TAU); ctx.fill(); ctx.fillStyle = '#6E7686'; ctx.beginPath(); ctx.ellipse(700, 584, 176, 30, -0.12, 0, TAU); ctx.fill();
      ctx.fillStyle = '#B8C0CC'; rr(ctx, 700, 520, 60, 34, 12); ctx.fill(); }
      const wa = o.water === undefined ? 1 : o.water, hot = o.cold ? 0 : 1;
      if (wa > 0.01) { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 46; i++) { const x = 560 + i * 6.4 + Math.sin(i * 3.7) * 4, u = (lt * 2.6 + i * 0.173) % 1, y0 = 600 + u * 940; ctx.strokeStyle = hot ? `rgba(255,170,120,${0.5 * wa})` : `rgba(160,220,255,${0.5 * wa})`; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(x - (i - 23) * 1.2, y0); ctx.lineTo(x - (i - 23) * 1.2, y0 + 70); ctx.stroke(); } ctx.restore(); }
      // floor, drain, a shelf with a bottle carrying the Kreti sticker
      const fg = ctx.createLinearGradient(0, 1540, 0, 2300); fg.addColorStop(0, '#9AA8B2'); fg.addColorStop(1, '#46525C'); ctx.fillStyle = fg; ctx.fillRect(-210, 1540, 1500, 800); ctx.fillStyle = 'rgba(80,170,230,.35)'; ctx.beginPath(); ctx.ellipse(700, 1640, 340, 56, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#3A4650'; ctx.beginPath(); ctx.ellipse(700, 1660, 50, 14, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#D8DEE6'; rr(ctx, 90, 1000, 260, 18, 6); ctx.fill(); ctx.fillStyle = '#E8902A'; rr(ctx, 130, 880, 80, 120, 14); ctx.fill(); ctx.fillStyle = '#F4F1EA'; rr(ctx, 142, 856, 56, 30, 8); ctx.fill(); ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 142, 920, 56, 56, 10); ctx.fill(); kreti(170, 948, 46, 1);
      ctx.fillStyle = '#4A90C8'; rr(ctx, 250, 900, 70, 100, 12); ctx.fill(); ctx.fillStyle = '#F4F1EA'; rr(ctx, 262, 880, 46, 24, 6); ctx.fill();
      ctx.fillStyle = '#C86A5A'; ctx.fillRect(360, 700, 14, 360); ctx.fillStyle = '#E8E0D0'; rr(ctx, 340, 700, 90, 300, 12); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(346, 740 + k * 44); ctx.lineTo(424, 740 + k * 44); ctx.stroke(); }
      steamUp(620, 1500, lt, o.steam === undefined ? 1 : o.steam, 3, 420, 1100);
      add(() => glow(700, 1100, 700, hot ? 'rgba(255,150,90,A)' : 'rgba(150,200,255,A)', 0.16 * wa));
    });
  }

  // ---------------------------------------------------------------- the skin wall: bricks of cells, golden fat as mortar, water underneath
  // wash 0..1: the fat is washed away and the gaps open; dry 0..1: bricks curl and crack
  function skinWall(lt, o = {}) {
    const wash = o.wash || 0, dry = o.dry || 0, r = rng(17);
    const dg = ctx.createLinearGradient(0, 1080, 0, 2000); dg.addColorStop(0, '#8A2E3E'); dg.addColorStop(1, '#4A1626'); ctx.fillStyle = dg; ctx.fillRect(-900, 1080, 3000, 1200);
    ctx.fillStyle = 'rgba(255,160,160,.12)'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(-700 + r() * 2600, 1160 + r() * 780, 50 + r() * 80, 0, TAU); ctx.fill(); }
    // water drops held under the barrier; with wash they rise and leave through the gaps
    for (let i = 0; i < 30; i++) { const bx = -600 + (i % 10) * 220 + r() * 60, by = 1200 + Math.floor(i / 10) * 190 + r() * 60, up = wash * (0.4 + r() * 0.6) * 520 * ((lt * 0.35 + r()) % 1), a = 1 - wash * 0.7 * ((lt * 0.35 + r()) % 1);
      ctx.fillStyle = `rgba(110,190,255,${0.85 * Math.max(0.2, a)})`; ctx.beginPath(); ctx.arc(bx, by - up, 18 + r() * 12, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(bx - 6, by - up - 6 , 5, 0, TAU); ctx.fill(); }
    // the bricks (flat dead cells), 4 rows; the gap between them is the mortar
    const gap = 12 + wash * 22 + dry * 14;
    for (let row = 0; row < 4; row++) for (let col = -5; col < 9; col++) {
      const x = -700 + col * 232 + (row % 2) * 116, y = 880 + row * 76, curl = dry * (r() < 0.45 ? 1 : 0) * (8 + r() * 26) , tone = r();
      ctx.save(); ctx.translate(x + 110, y + 36); ctx.rotate(curl * 0.012 * (col % 2 ? 1 : -1)); ctx.translate(-110, -36 - curl * 0.6);
      const bg = ctx.createLinearGradient(0, 0, 0, 68); bg.addColorStop(0, dry ? `rgb(${236 - dry * 20},${186 - dry * 40},${156 - dry * 40})` : '#F2C0A0'); bg.addColorStop(1, dry ? '#B8806A' : SKIND); ctx.fillStyle = bg; rr(ctx, 0, 0, 220 - gap, 68 - gap * 0.4, 14); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.2)'; rr(ctx, 10, 6, 100, 8, 4); ctx.fill();
      if (dry > 0.2 && tone < 0.4) { ctx.strokeStyle = `rgba(110,40,40,${dry * 0.8})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(60, 4); ctx.lineTo(80, 30); ctx.lineTo(62, 60); ctx.stroke(); }
      ctx.restore();
    }
    // the golden fat mortar: glow lines between the bricks, fading as it is washed away
    const fat = 1 - wash; if (fat > 0.02) { add(() => { ctx.strokeStyle = `rgba(255,210,90,${0.8 * fat})`; ctx.lineWidth = 12 - wash * 6; for (let row = 0; row < 4; row++) { ctx.beginPath(); ctx.moveTo(-900, 880 + row * 76 + 68 - 4); ctx.lineTo(2100, 880 + row * 76 + 68 - 4); ctx.stroke(); } for (let row = 0; row < 4; row++) for (let col = -5; col < 9; col++) { const x = -700 + col * 232 + (row % 2) * 116 + 214; ctx.beginPath(); ctx.moveTo(x, 880 + row * 76); ctx.lineTo(x, 880 + row * 76 + 66); ctx.stroke(); } glow(540, 980, 700, 'rgba(255,210,90,A)', 0.2 * fat); }); }
    if (wash > 0.05) { // golden specks flowing away with the water
      add(() => { for (let i = 0; i < 40; i++) { const u = (lt * 0.5 + i * 0.137) % 1, x = -300 + (i % 14) * 140 + u * 400 * wash, y = 820 + (i % 4) * 76 - u * 500 * wash; ctx.fillStyle = `rgba(255,210,90,${0.8 * wash * (1 - u)})`; ctx.beginPath(); ctx.arc(x, y, 4 + (i % 3) * 3, 0, TAU); ctx.fill(); } }); }
  }
  function skinBg(c, k0, lt, tint) { const g = ctx.createRadialGradient(W / 2, H * 0.4, 100, W / 2, H * 0.5, 1500); g.addColorStop(0, tint || '#3A1A2A'); g.addColorStop(1, '#0C0810'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); withCam(camD(c, k0, 0.4), () => { const r = rng(5); for (let i = 0; i < 18; i++) glow(-700 + r() * 2600, -100 + r() * 1800, 90 + r() * 160, 'rgba(255,150,150,A)', 0.05 + r() * 0.05); }); }

  // ---------------------------------------------------------------- 1. hook: a hot shower in a bathroom, a frosted window, steam
  function hook(lt, t) {
    const tg = tl(0, 'غلط');
    const k0 = { x: 560, y: 900, z: 0.78 }, c = camera([k0, { t: Math.max(0.8, tg - 1.0), x: 640, y: 780, z: 1.0 }, { t: Math.max(tg, 1.8), x: 690, y: 700, z: 1.3 }, { t: tg + 0.5, x: 700, y: 760, z: 1.45, ease: E.out }, { t: tg + 2.4, x: 700, y: 790, z: 1.5 }], lt);
    bath(c, k0, lt, {}); film(lt, true); scrim(0.85);
    withCam(c, () => { const q = clamp((lt - tg) / 0.4); if (q > 0) { ctx.save(); ctx.globalAlpha = E.out(q); ctx.strokeStyle = C.bad; ctx.lineWidth = 12; ctx.shadowColor = C.bad; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(700, 900, 110 * E.back(q), 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(700 - 78, 900 - 78); ctx.lineTo(700 + 78, 900 + 78); ctx.stroke(); ctx.restore(); } });
    return label(540, 600, 'مي حار', C.heat, (t - at('L0:حار') - 0.1) / 0.4, 'c') + rise((t - at('L0:بالبرد') + 0.1) / 0.4, card(C.cool, ICON.thermo, 'برد الجو'), center(1500));
  }
  // ---------------------------------------------------------------- 2. outside: the bathroom window steams into the freezing night
  function outside(lt, t) {
    const ts = tl(1, 'حمام'), tq = tl(1, 'الصقيع');
    const k0 = { x: 1000, y: 1500, z: 0.7 }, c = camera([k0, { t: Math.max(0.7, ts - 0.3), x: 920, y: 1180, z: 0.85 }, { t: Math.max(ts + 1.1, tq - 0.5), x: 900, y: 940, z: 1.0 }, { t: tq + 0.4, x: 905, y: 900, z: 1.15, ease: E.out }, { t: tq + 2.4, x: 905, y: 890, z: 1.18 }], lt);
    ctx.fillStyle = '#0A1028'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => ctx.drawImage(SKYN, -1500, 0, 3600, 1500));
    withCam(c, () => {
      ctx.drawImage(BRICK, -600, 300); ctx.fillStyle = 'rgba(6,8,20,.35)'; ctx.fillRect(-600, 300, 3000, 1600);
      // the small bathroom window, lit and steamy; a vent above; frost on the frame
      ctx.fillStyle = '#2A2030'; rr(ctx, 770, 780, 270, 340, 16); ctx.fill(); const wg = ctx.createLinearGradient(0, 800, 0, 1100); wg.addColorStop(0, '#FFC890'); wg.addColorStop(1, '#FF9C60'); ctx.fillStyle = wg; rr(ctx, 790, 800, 230, 300, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.45)'; rr(ctx, 790, 800, 230, 300, 10); ctx.fill();
      ctx.strokeStyle = '#2A2030'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(905, 800); ctx.lineTo(905, 1100); ctx.moveTo(790, 950); ctx.lineTo(1020, 950); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.rect(790, 800, 230, 300); ctx.clip(); ctx.fillStyle = 'rgba(225,240,255,.75)'; for (const [fx, fy] of [[790, 800], [1020, 800]]) { ctx.beginPath(); ctx.arc(fx, fy, 60, 0, TAU); ctx.fill(); } ctx.restore();
      add(() => { glow(905, 950, 500, 'rgba(255,170,100,A)', 0.5); });
      steamUp(905, 790, lt, 1, 6, 120, 560);
      ctx.fillStyle = '#3E3A46'; rr(ctx, 1150, 880, 120, 120, 10); ctx.fill(); ctx.strokeStyle = '#1A1620'; ctx.lineWidth = 6; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(1160, 900 + k * 26); ctx.lineTo(1260, 900 + k * 26); ctx.stroke(); } kreti(540, 1300, 52, 0.85);
      ctx.fillStyle = '#4A404E'; ctx.fillRect(-600, 1500, 3000, 400);
    });
    bubbles2(lt, 0.7); film(lt, false); scrim(0.88);
    return rise((t - at('L1:البرد') + 0.1) / 0.4, card(C.cool, SNOW, 'موجة برد'), center(1500));
  }
  function bubbles2(lt, a) { add(() => { const r = rng(23); for (let i = 0; i < 40; i++) { const x = (r() * W + lt * 12 + Math.sin(lt + i) * 20) % W, y = (r() * H + lt * (30 + r() * 40)) % H; ctx.fillStyle = `rgba(215,235,255,${(0.18 + r() * 0.3) * a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2.2, 0, TAU); ctx.fill(); } }); }
  // ---------------------------------------------------------------- 3. the skin: bricks and golden fat, water held underneath
  function barrier(lt, t) {
    const td = tl(2, 'دهون'), tr = tl(2, 'الرطوبة');
    const k0 = { x: 540, y: 1000, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, td - 0.2), x: 380, y: 960, z: 1.35 }, { t: Math.max(td + 1.0, tr - 0.3), x: 520, y: 1000, z: 1.3 }, { t: tr + 0.4, x: 640, y: 1260, z: 1.2, ease: E.out }, { t: tr + 2.4, x: 650, y: 1290, z: 1.18 }], lt);
    skinBg(c, k0, lt);
    withCam(c, () => { skinWall(lt, {}); });
    film(lt, false); scrim(0.88);
    const pd = proj(c, 380, 880 - 40), pw = proj(c, 640, 1330);
    return label(clamp(pd[0], 260, 800), clamp(pd[1] - 60, 640, 800), 'دهون طبيعية', LIPID, (t - at('L2:دهون') - 0.1) / 0.4, 'c') + label(clamp(pw[0], 260, 800), clamp(pw[1], 1100, 1500), 'رطوبة', WATERC, (t - at('L2:الرطوبة') - 0.1) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 4. hot water: the fat washes away, the water escapes
  function wash(lt, t) {
    const ts = tl(3, 'يسحب'), tj = tl(3, 'يجف');
    const k0 = { x: 540, y: 880, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, ts - 0.2), x: 560, y: 940, z: 1.25 }, { t: Math.max(ts + 1.0, tj - 0.4), x: 520, y: 1100, z: 1.15 }, { t: tj + 0.4, x: 540, y: 1180, z: 1.05, ease: E.out }, { t: tj + 2.4, x: 540, y: 1190, z: 1.03 }], lt);
    const q = E.inout(clamp((lt - ts + 0.3) / 1.8));
    skinBg(c, k0, lt, '#4A1C20');
    withCam(c, () => {
      skinWall(lt, { wash: q });
      // hot drops falling onto the skin
      add(() => { for (let i = 0; i < 40; i++) { const x = -300 + i * 52 + Math.sin(i * 2.1) * 20, u = (lt * 1.6 + i * 0.177) % 1, y = 300 + u * 600; ctx.strokeStyle = `rgba(255,150,100,${0.7 * (1 - u * 0.3)})`; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 44); ctx.stroke(); } glow(540, 860, 640, 'rgba(255,120,70,A)', 0.18); });
      steamUp(540, 880, lt, 0.9, 8, 900, 520);
    });
    film(lt, true); scrim(0.88);
    return rise((t - at('L3:الحار') + 0.1) / 0.4, card(C.heat, ICON.thermo, 'مي حار'), center(1420)) + rise((t - at('L3:يسحب') + 0.1) / 0.4, card(C.bad, ICON.warn, 'يسحب الدهون'), center(1550));
  }
  // ---------------------------------------------------------------- 5. the result: dry, flaky, itchy skin
  function dryskin(lt, t) {
    const tj = tl(4, 'جاف'), tf = tl(4, 'متقشر'), th = tl(4, 'حكة');
    const k0 = { x: 540, y: 960, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, tj + 0.2), x: 440, y: 940, z: 1.3 }, { t: Math.max(tj + 0.9, tf), x: 700, y: 960, z: 1.3 }, { t: Math.max(tf + 0.8, th - 0.2), x: 600, y: 900, z: 1.2 }, { t: th + 0.4, x: 560, y: 980, z: 1.1, ease: E.out }, { t: th + 2.4, x: 560, y: 990, z: 1.08 }], lt);
    const q = E.out(clamp((lt - 0.1) / 1.2));
    skinBg(c, k0, lt, '#4A1A22');
    withCam(c, () => { skinWall(lt, { wash: 1, dry: q });
      // flakes lifting off and a red irritation glow
      add(() => { glow(540, 940, 800, 'rgba(255,70,80,A)', 0.14 * q); const r = rng(7); for (let i = 0; i < 24; i++) { const u = (lt * 0.3 + r()) % 1, x = -300 + r() * 1700, y = 900 - u * 360 * q; ctx.fillStyle = `rgba(250,225,205,${0.7 * (1 - u) * q})`; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 5 + i); ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } }); });
    film(lt, false); scrim(0.88);
    const cd = (q, col, icon, text, top) => rise(q, card(col, icon, text), center(top));
    return cd((t - at('L4:جاف،') + 0.1) / 0.4, C.bad, ICON.sun, 'جاف', 1330) + cd((t - at('L4:متقشر،') + 0.1) / 0.4, C.bad, ICON.warn, 'متقشر', 1460) + cd((t - at('L4:حكة.') + 0.1) / 0.4, C.bad, 'M5 5 L11 19 M10 4 L16 18 M15 5 L21 19', 'حكة', 1590);
  }
  // ---------------------------------------------------------------- 6. dry winter air and a heater: the humidity gauge falls
  function air(lt, t) {
    const tj = tl(5, 'جاف،'), th = tl(5, 'والتدفئة');
    const k0 = { x: 540, y: 1000, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, tj), x: 500, y: 1060, z: 1.0 }, { t: Math.max(tj + 0.9, th - 0.2), x: 420, y: 1180, z: 1.1 }, { t: th + 0.4, x: 520, y: 1100, z: 1.0, ease: E.out }, { t: th + 2.4, x: 525, y: 1100, z: 0.98 }], lt);
    const qh = E.inout(clamp((lt - tj + 0.3) / 2.2));
    ctx.fillStyle = '#10121E'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => { const wl = ctx.createLinearGradient(0, 0, 0, 1500); wl.addColorStop(0, '#1C2440'); wl.addColorStop(1, '#3A2E48'); ctx.fillStyle = wl; ctx.fillRect(-900, -400, 2900, 1900); add(() => glow(300, 1150, 800, 'rgba(255,150,80,A)', 0.3)); });
    withCam(c, () => {
      const fl = ctx.createLinearGradient(0, 1480, 0, 2200); fl.addColorStop(0, '#3A241E'); fl.addColorStop(1, '#130C0C'); ctx.fillStyle = fl; ctx.fillRect(-900, 1480, 2900, 800);
      // an electric heater with glowing bars (left)
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.filter = 'blur(12px)'; ctx.beginPath(); ctx.ellipse(220, 1490, 190, 20, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
      ctx.fillStyle = '#5A5E6A'; rr(ctx, 60, 1060, 320, 420, 26); ctx.fill(); ctx.fillStyle = '#2A2C34'; rr(ctx, 90, 1090, 260, 340, 16); ctx.fill();
      for (let k = 0; k < 5; k++) { const gg = ctx.createLinearGradient(100, 0, 340, 0); gg.addColorStop(0, '#FF6A2A'); gg.addColorStop(0.5, '#FFC070'); gg.addColorStop(1, '#FF6A2A'); ctx.fillStyle = gg; rr(ctx, 106, 1110 + k * 64, 228, 26, 12); ctx.fill(); }
      add(() => { glow(220, 1260, 520, 'rgba(255,120,50,A)', 0.55); });
      ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 160, 1442, 40, 28, 8); ctx.fill(); kreti(180, 1456, 24, 1);
      // dry hot air: wavy lines flowing off the heater to the right, taking drops of water with them
      add(() => { for (let k = 0; k < 5; k++) { ctx.strokeStyle = `rgba(255,170,100,${0.3 * qh + 0.1})`; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const x = 400 + i * 30 + ((lt * 120 + k * 50) % 150), y = 1150 + k * 56 + Math.sin(i * 0.8 + lt * 4 + k) * 16; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); } });
      // a round window onto the skin: bricks of cells, drops of water leaving upwards
      ctx.save(); ctx.translate(840, 1290); ctx.beginPath(); ctx.arc(0, 0, 130, 0, TAU); ctx.clip(); ctx.fillStyle = '#8A2E3E'; ctx.fillRect(-130, -130, 260, 260);
      for (let row = 0; row < 3; row++) for (let col = -2; col < 3; col++) { ctx.fillStyle = qh > 0.6 ? '#C99074' : '#F2C0A0'; rr(ctx, -110 + col * 96 + (row % 2) * 48, -90 + row * 36, 88 - qh * 10, 28, 8); ctx.fill(); }
      ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(840, 1290, 130, 0, TAU); ctx.stroke();
      for (let i = 0; i < 8; i++) { const u = (lt * 0.5 + i / 8) % 1, x = 770 + i * 20 + Math.sin(lt * 2 + i) * 8, y = 1230 - u * 380 * qh; ctx.fillStyle = `rgba(110,190,255,${0.85 * (1 - u) * qh})`; ctx.beginPath(); ctx.arc(x, y, 12 - u * 6, 0, TAU); ctx.fill(); }
    });
    film(lt, true); scrim(0.88);
    gauge(540, 840, 130, lerp(0.7, 0.14, qh), qh > 0.5 ? C.bad : C.water);
    return label(540, 585, 'رطوبة الهوى', C.water, (t - at('L5:الهوى') + 0.1) / 0.4, 'c') + rise((t - at('L5:جفافه.') + 0.1) / 0.4, card(C.bad, ICON.warn, 'جفاف أكثر'), center(1560));
  }
  // ---------------------------------------------------------------- 7. the tap: from hot to warm
  function tap(lt, t) {
    const tw = tl(6, 'دافي،'), th = tl(6, 'حار.');
    const k0 = { x: 540, y: 960, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, tw - 0.5), x: 520, y: 900, z: 1.2 }, { t: Math.max(tw + 0.9, th - 0.3), x: 540, y: 1000, z: 1.1 }, { t: th + 0.4, x: 540, y: 960, z: 1.0, ease: E.out }, { t: th + 2.4, x: 545, y: 960, z: 0.98 }], lt);
    const qk = E.inout(clamp((lt - tw + 0.9) / 1.0));
    bath(c, k0, lt, { water: 0, steam: 0.3, head: false }); dim(0.55);
    withCam(c, () => {
      // a chrome mixer tap with a round knob turned from the red side to the middle; the stream changes colour
      const cx = 540, cy = 980;
      ctx.fillStyle = '#C8CED8'; rr(ctx, cx - 40, 700, 80, 220, 20); ctx.fill(); const kg = ctx.createRadialGradient(cx - 40, cy - 40, 20, cx, cy, 190); kg.addColorStop(0, '#FFFFFF'); kg.addColorStop(1, '#8A92A2'); ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(cx, cy, 170, 0, TAU); ctx.fill();
      for (let k = 0; k < 14; k++) { const a = -Math.PI * 0.9 + k * (Math.PI * 1.8 / 13), hotp = k / 13; ctx.strokeStyle = `rgb(${lerp(80, 230, hotp)},${lerp(160, 70, hotp)},${lerp(240, 60, hotp)})`; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 200, cy + Math.sin(a) * 200); ctx.lineTo(cx + Math.cos(a) * 228, cy + Math.sin(a) * 228); ctx.stroke(); }
      const ang = lerp(Math.PI * 0.85, Math.PI * 0.05, qk); ctx.strokeStyle = '#2A2E3A'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * 130, cy + Math.sin(ang) * 130); ctx.stroke(); ctx.fillStyle = '#2A2E3A'; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, TAU); ctx.fill();
      kreti(cx, cy + 86, 40, 0.9);
      const col = qk < 0.5 ? [255, 130, 90] : [150, 215, 255];
      const sg = ctx.createLinearGradient(0, 0, 0, 100); sg.addColorStop(0, '#F2F4F8'); sg.addColorStop(1, '#8A92A2'); ctx.fillStyle = sg; rr(ctx, cx - 60, 1160, 300, 52, 24); ctx.fill(); rr(ctx, cx + 200, 1190, 44, 70, 14); ctx.fill();
      ctx.save(); ctx.lineCap = 'round'; const sx = cx + 222; const wg = ctx.createLinearGradient(0, 1260, 0, 1420); wg.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},.85)`); wg.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},.35)`); ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(sx - 16, 1260); ctx.lineTo(sx + 16, 1260); ctx.lineTo(sx + 11, 1420); ctx.lineTo(sx - 11, 1420); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 6; i++) { const u = (lt * 2.2 + i / 6) % 1; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(sx - 3 + (i % 2 ? 5 : -5), 1260 + u * 150, 3, 22); } ctx.restore();
      add(() => glow(sx, 1420, 300, `rgba(${col[0]},${col[1]},${col[2]},A)`, 0.25));
    });
    film(lt, false); scrim(0.88);
    return rise((t - at('L6:دافي،') + 0.1) / 0.4, card(C.good, CHECK, 'مي دافي'), center(1540)) + rise((t - at('L6:حار.') + 0.1) / 0.4, card(C.bad, X, 'مو حار'), center(1650));
  }
  // ---------------------------------------------------------------- 8. the timer: 5 to 10 minutes
  function timer(lt, t) {
    const tn = tl(7, '5'), tt = tl(7, '10');
    const k0 = { x: 540, y: 960, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, tn), x: 480, y: 1050, z: 1.1 }, { t: Math.max(tn + 0.9, tt - 0.6), x: 600, y: 1020, z: 1.0 }, { t: tt + 0.3, x: 545, y: 1050, z: 1.15, ease: E.out }, { t: tt + 2.4, x: 545, y: 1050, z: 1.17 }], lt);
    const qs = E.inout(clamp((lt - tn + 0.3) / Math.max(1.4, tt - tn + 0.8)));
    bath(c, k0, lt, { water: 0, steam: 0.6, head: false }); dim(0.7);
    withCam(c, () => {
      const cx = 540, cy = 1150, R = 290; ctx.fillStyle = 'rgba(8,10,16,.92)'; ctx.beginPath(); ctx.arc(cx, cy, R + 40, 0, TAU); ctx.fill();
      const A0 = -Math.PI / 2; ctx.lineCap = 'round'; ctx.lineWidth = 40; ctx.strokeStyle = 'rgba(255,255,255,.15)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
      ctx.strokeStyle = C.good; ctx.beginPath(); ctx.arc(cx, cy, R, A0 + TAU * 5 / 15, A0 + TAU * 10 / 15); ctx.stroke(); // the 5 to 10 minute zone of a 15 minute dial
      for (let k = 0; k < 15; k++) { const a = A0 + k * TAU / 15; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (R - 36), cy + Math.sin(a) * (R - 36)); ctx.lineTo(cx + Math.cos(a) * (R - 60), cy + Math.sin(a) * (R - 60)); ctx.stroke(); }
      const m = lerp(0, 10, qs), ha = A0 + TAU * m / 15; ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * (R - 70), cy + Math.sin(ha) * (R - 70)); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 18, 0, TAU); ctx.fill();
      add(() => glow(cx, cy, 460, 'rgba(120,230,160,A)', 0.14));
    });
    film(lt, false); scrim(0.88);
    return `<div style="position:absolute;left:0;right:0;top:610px;text-align:center;direction:ltr">${big(num(String(Math.round(lerp(0, 10, qs)))), '#fff', 150)}</div>` + rise((t - at('L7:دقايق') + 0.1) / 0.4, card(C.good, ICON.clock, '5 إلى 10 دقايق'), center(1590));
  }
  // ---------------------------------------------------------------- 9. after the shower: pat dry, moisturizer within 3 minutes
  function cream(lt, t) {
    const tp = tl(8, 'بخفة،'), tm = tl(8, 'مرطب'), t3 = tl(8, '3');
    const k0 = { x: 540, y: 1000, z: 0.85 }, c = camera([k0, { t: Math.max(0.6, tp - 0.2), x: 480, y: 1060, z: 1.15 }, { t: Math.max(tp + 0.9, tm - 0.2), x: 560, y: 1080, z: 1.2 }, { t: tm + 0.4, x: 560, y: 1070, z: 1.2, ease: E.out }, { t: tm + 2.6, x: 560, y: 1070, z: 1.18 }], lt);
    bath(c, k0, lt, { water: 0, steam: 0.4, head: false }); dim(0.35);
    withCam(c, () => {
      // a shelf with a towel and a cream jar that carries the Kreti label
      ctx.fillStyle = '#7A5A42'; rr(ctx, 100, 1260, 900, 40, 10); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(10px)'; rr(ctx, 120, 1300, 860, 24, 10); ctx.fill(); ctx.filter = 'none';
      const pq = clamp((lt - tp + 0.2) / 1.2), pat = Math.sin(lt * 9) * 14 * pq * (1 - clamp((lt - tm + 0.2) / 0.4));
      const PX = 330, PY = 1060, PR = 150;
      ctx.save(); ctx.beginPath(); ctx.arc(PX, PY, PR, 0, TAU); ctx.clip(); const pg = ctx.createRadialGradient(PX - 40, PY - 40, 20, PX, PY, PR); pg.addColorStop(0, '#F2C6A8'); pg.addColorStop(1, SKIND); ctx.fillStyle = pg; ctx.fillRect(PX - PR, PY - PR, PR * 2, PR * 2);
      const wet = 1 - clamp((lt - tp - 0.4) / 1.2) * 0.7; for (let i = 0; i < 16; i++) { ctx.fillStyle = `rgba(150,210,255,${0.85 * wet})`; ctx.beginPath(); ctx.arc(PX - 100 + (i % 4) * 66 + ((i / 4 | 0) % 2) * 20, PY - 90 + Math.floor(i / 4) * 56, 11, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${0.5 * wet})`; ctx.beginPath(); ctx.arc(PX - 104 + (i % 4) * 66 + ((i / 4 | 0) % 2) * 20, PY - 94 + Math.floor(i / 4) * 56, 3.5, 0, TAU); ctx.fill(); }
      const sp = clamp((lt - tm - 0.5) / 1.4); if (sp > 0) { ctx.fillStyle = `rgba(255,248,240,${0.75 * E.out(sp)})`; ctx.beginPath(); ctx.arc(PX, PY, PR * 1.1 * E.out(sp), 0, TAU); ctx.fill(); }
      ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(PX, PY, PR, 0, TAU); ctx.stroke();
      const tw = clamp((lt - tp + 0.5) / 0.4) * (1 - clamp((lt - tm + 0.2) / 0.5));
      if (tw > 0) { ctx.save(); ctx.globalAlpha = tw; ctx.translate(PX + 60, PY + pat - 10); ctx.fillStyle = '#F4EEE4'; rr(ctx, -150, -70, 300, 140, 30); ctx.fill(); ctx.strokeStyle = '#C8C0B0'; ctx.lineWidth = 5; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-130, k * 22); ctx.lineTo(130, k * 22); ctx.stroke(); } ctx.restore(); }
      const jq = clamp((lt - tm + 0.3) / 0.5);
      ctx.fillStyle = '#F4F1EA'; rr(ctx, 640, 1120, 280, 140, 24); ctx.fill(); ctx.fillStyle = '#8A5AD0'; rr(ctx, 640, 1090, 280, 50, 16); ctx.fill(); ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 730, 1150, 100, 100, 16); ctx.fill(); kreti(780, 1200, 80, 1);
      if (jq > 0) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(PX + 0, PY - 30, 46 * E.out(jq) * (1 - sp * 0.9), 26 * E.out(jq) * (1 - sp * 0.9), 0, 0, TAU); ctx.fill(); }
    });
    film(lt, true); scrim(0.88);
    const r3 = clamp((t - at('L8:3') + 0.3) / 2.6), rem = Math.max(0, 3 - 3 * r3);
    const ring = `<svg width="200" height="200" viewBox="0 0 200 200" style="position:absolute;left:440px;top:660px"><circle cx="100" cy="100" r="80" fill="rgba(8,10,16,.92)" stroke="rgba(255,255,255,.2)" stroke-width="16"/><circle cx="100" cy="100" r="80" fill="none" stroke="${C.good}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(503 * (1 - r3)).toFixed(1)} 503" transform="rotate(-90 100 100)"/><text x="100" y="124" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="72" fill="#fff">${Math.ceil(rem)}</text></svg>`;
    return rise((t - at('L8:3') + 0.3) / 0.4, ring) + rise((t - at('L8:بخفة،') + 0.1) / 0.4, card(C.good, TOWEL, 'نشف بخفة'), center(1450)) + rise((t - at('L8:مرطب') + 0.1) / 0.4, card(C.good, JAR, 'مرطب'), center(1580));
  }
  // ---------------------------------------------------------------- 10. gentle soap
  function soap(lt, t) {
    const ts = tl(9, 'لطيف'), tf = tl(9, 'عطر،'), tn = tl(9, 'تحتاجه.');
    const k0 = { x: 540, y: 1000, z: 0.85 }, c = camera([k0, { t: Math.max(0.6, ts), x: 600, y: 1040, z: 1.15 }, { t: Math.max(ts + 0.9, tf - 0.2), x: 500, y: 1020, z: 1.2 }, { t: tf + 0.4, x: 540, y: 980, z: 1.05, ease: E.out }, { t: tn + 2.2, x: 545, y: 980, z: 1.03 }], lt);
    bath(c, k0, lt, { water: 0, steam: 0.3, head: false }); dim(0.4);
    withCam(c, () => {
      ctx.fillStyle = '#7A5A42'; rr(ctx, 100, 1240, 900, 40, 10); ctx.fill();
      // a pump bottle with the Kreti label and a small dollop of foam
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.ellipse(540, 1284, 160, 16, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
      const bg = ctx.createLinearGradient(400, 0, 680, 0); bg.addColorStop(0, '#E8EEF4'); bg.addColorStop(0.5, '#FFFFFF'); bg.addColorStop(1, '#C8D0DA'); ctx.fillStyle = bg; rr(ctx, 410, 820, 260, 420, 40); ctx.fill(); ctx.fillStyle = '#B8C0CC'; rr(ctx, 520, 740, 40, 90, 8); ctx.fill(); rr(ctx, 450, 706, 170, 44, 18); ctx.fill(); rr(ctx, 590, 718, 120, 26, 12); ctx.fill();
      ctx.fillStyle = 'rgba(16,12,26,.92)'; rr(ctx, 470, 940, 140, 140, 20); ctx.fill(); kreti(540, 1010, 110, 1);
      const fq = clamp((lt - ts + 0.2) / 0.9); if (fq > 0) { ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(750 + (i % 3) * 26 - 26, 770 + Math.floor(i / 3) * 18 + (1 - E.out(fq)) * 30, 22 * E.out(fq), 0, TAU); ctx.fill(); } }
      // fragrance crossed out: a flower and a bad ring
      const nq = clamp((lt - tf + 0.2) / 0.5); if (nq > 0) { ctx.save(); ctx.globalAlpha = E.out(nq); ctx.translate(880, 1050); ctx.strokeStyle = '#F4A8D0'; ctx.fillStyle = '#F4A8D0'; for (let k = 0; k < 6; k++) { const a = k * TAU / 6; ctx.beginPath(); ctx.arc(Math.cos(a) * 46, Math.sin(a) * 46, 32, 0, TAU); ctx.fill(); } ctx.fillStyle = '#FFD25C'; ctx.beginPath(); ctx.arc(0, 0, 28, 0, TAU); ctx.fill(); ctx.strokeStyle = C.bad; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 112 * E.back(nq), 0, TAU); ctx.moveTo(-80, -80); ctx.lineTo(80, 80); ctx.stroke(); ctx.restore(); }
    });
    bubbles2(lt, 0.4); film(lt, true); scrim(0.88);
    const cd = (q, col, icon, text, top) => rise(q, card(col, icon, text), center(top));
    return cd((t - at('L9:لطيف') + 0.1) / 0.4, C.good, SOAP, 'صابون لطيف', 1360) + cd((t - at('L9:عطر،') + 0.1) / 0.4, C.good, LEAF, 'بلا عطر', 1470) + cd((t - at('L9:للأماكن') + 0.1) / 0.4, C.good, CHECK, 'للأماكن اللي تحتاجه', 1580);
  }
  // ---------------------------------------------------------------- 11. end card
  function end(lt, t) {
    const tk = tl(10, 'كريتيفيا');
    const k0 = { x: 560, y: 960, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, tk - 0.2), x: 580, y: 1000, z: 0.8 }, { t: tk + 3, x: 590, y: 1020, z: 0.76 }], lt);
    bath(c, k0, lt, { water: 0.5, steam: 0.8 });
    dim(clamp((t - at('L10:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, true); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipU' }, draw: outside },
    { from: 'L2', enter: { type: 'zoom', x: 540, y: 960 }, draw: barrier },
    { from: 'L3', enter: { type: 'none' }, draw: wash },
    { from: 'L4', enter: { type: 'morph' }, draw: dryskin },
    { from: 'L5', enter: { type: 'iris', x: 220, y: 1250, color: 'rgba(255,140,70,A)' }, draw: air },
    { from: 'L6', enter: { type: 'dip' }, draw: tap },
    { from: 'L7', enter: { type: 'whipR' }, draw: timer },
    { from: 'L8', enter: { type: 'reveal', x: 700, y: 1100 }, draw: cream },
    { from: 'L9', enter: { type: 'zoom', x: 540, y: 1000 }, draw: soap },
    { from: 'L10', enter: { type: 'pull', x: 540, y: 1000 }, draw: end }
  ];
})();
