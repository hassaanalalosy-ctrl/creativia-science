// Reel: antibiotics do not treat colds and flu. Colds, flu, most sore throats and most bronchitis are viral and antibiotics do not
// work on viruses; they will not make you feel better (CDC "Antibiotic Do's and Don'ts"; Mayo Clinic Network "Why you shouldn't
// take antibiotics for cold and flu symptoms"; Illinois DPH "Cold vs flu"). Side effects: rash, nausea, diarrhoea; any use
// contributes to antibiotic resistance (CDC). About 46% of urgent-care patients with acute respiratory conditions that need no
// antibiotic got one (Pew + CDC, JAMA Internal Medicine, 2018; cited by Mayo). Instead: rest and fluids (Consumer Reports), hand
// washing (Mayo; IDPH); see a doctor if it gets worse or lasts long (IDPH); a prescribed course as told, never shared (Mayo).
// Trend: flu and cold season with the cold wave over Iraq, Dec 2026 (Shafaq News; health warnings).
// Worlds: night bedroom, the pill strip → whipU: winter street → zoom: micro world, virus and bacterium → morph: the capsule
// opens, bacteria die, the virus stays → cut: thermometer, the pill bounces → iris: body cutaway → dip: resistant bacteria →
// whipR: 100 people, 46 light up → reveal: the room, rest, water, soap → whipL: the doctor's desk → pull: end card.
// Kreti: a sticker on the tissue box, a label on the pill bottle, the end card.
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

  // ---------------------------------------------------------------- colours and small icons
  const VIRUS = '#FF6AA2', BAC = '#8BD65A', GOLD = '#FFD25C';
  const PILLI = 'M5 14 L14 5 a4.5 4.5 0 0 1 6.4 6.4 L11.4 20.4 a4.5 4.5 0 0 1 -6.4 -6.4 Z M9.5 9.5 L16 16';
  const BED = 'M3 18 V7 M3 14 H21 V18 M21 14 V11 a2 2 0 0 0 -2 -2 H11 V14 M6 11 a1.6 1.6 0 1 0 0.01 0';
  const CUP = 'M6 8 H16 V15 a4 4 0 0 1 -4 4 H10 a4 4 0 0 1 -4 -4 Z M16 10 H18 a2 2 0 0 1 0 4 H16 M8 3 V5 M12 3 V5';
  const HANDS = ICON.hands, HOSP = ICON.hospital, CHECK = ICON.check;
  const tl = (k, name) => at(`L${k}:${name}`) - at(`L${k}`);
  const clampK = (keys, lt) => camera(keys, lt);

  // ---------------------------------------------------------------- sky and houses (night), reused from the Baghdad street
  const SKYN = layer(3600, 1500, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1500); sg.addColorStop(0, '#070B1E'); sg.addColorStop(0.5, '#172552'); sg.addColorStop(0.85, '#3A4478'); sg.addColorStop(1, '#6A5A84'); g.fillStyle = sg; g.fillRect(0, 0, 3600, 1500);
    const r = rng(41); for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(230,240,255,${(0.15 + r() * 0.5) * (1 - i / 170)})`; g.fillRect(r() * 3600, r() * 800, 2, 2); }
    g.fillStyle = 'rgba(190,200,230,.12)'; g.beginPath(); g.arc(2400, 300, 120, 0, TAU); g.fill(); g.fillStyle = '#E8EEFF'; g.beginPath(); g.arc(2400, 300, 52, 0, TAU); g.fill();
  });
  const HOUSEN = layer(3600, 900, g => {
    const r = rng(77); let x = -10;
    while (x < 3600) {
      const w = 380 + r() * 240, h = 420 + r() * 300, tone = ['#3A3046', '#32293E', '#40344C', '#2C2438'][Math.floor(r() * 4)];
      g.fillStyle = tone; g.fillRect(x, 900 - h, w, h); g.fillStyle = '#241C2E'; g.fillRect(x - 8, 900 - h - 24, w + 16, 24);
      g.fillStyle = '#6E7480'; rr(g, x + w * 0.6, 900 - h - 104, 84, 80, 10); g.fill();
      for (let row = 0; row < 3; row++) for (let k = 0; k < 2; k++) { const wx = x + 56 + k * (w - 196), wy = 900 - h + 60 + row * 150; g.fillStyle = r() < 0.55 ? '#FFC27A' : '#141826'; g.fillRect(wx, wy, 86, 108); g.strokeStyle = '#1A1420'; g.lineWidth = 6; g.strokeRect(wx, wy, 86, 108); g.beginPath(); g.moveTo(wx + 43, wy); g.lineTo(wx + 43, wy + 108); g.stroke(); }
      x += w + 20 + r() * 40;
    }
  });

  function bubbles(lt, a, seed = 3) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < 40; i++) { const x = (r() * W + Math.sin(lt * 0.6 + i) * 30) % W, y = H - ((r() * H + lt * (16 + r() * 22)) % H); ctx.fillStyle = `rgba(210,225,255,${(0.1 + r() * 0.22) * a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); } }); }

  // ---------------------------------------------------------------- the bedroom at night (world coordinates)
  function steam(x, y, lt, k, seed = 2) { const r = rng(seed); for (let i = 0; i < 8; i++) { const ph = (lt * 0.4 + i / 8) % 1, px = x + Math.sin(ph * 6 + i) * 16 + r() * 6, py = y - ph * 120; glow(px, py, 16 + ph * 26, 'rgba(235,240,250,A)', k * 0.3 * (1 - ph)); } }
  function strip(x, y, s, o = {}) { // a foil blister strip lying flat: 4 capsules; o.gone = index of a capsule popped out
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(8px)'; rr(ctx, -118, 14, 236, 44, 10); ctx.fill(); ctx.filter = 'none';
    const fg = ctx.createLinearGradient(0, -30, 0, 40); fg.addColorStop(0, '#E4E8EE'); fg.addColorStop(1, '#9AA2B0'); ctx.fillStyle = fg; rr(ctx, -120, -30, 240, 70, 12); ctx.fill();
    for (let k = 0; k < 4; k++) { const cx = -78 + k * 52; ctx.fillStyle = 'rgba(70,80,100,.35)'; rr(ctx, cx - 22, -20, 44, 50, 18); ctx.fill();
      if (o.gone !== k) { const g = ctx.createLinearGradient(cx - 18, 0, cx + 18, 0); g.addColorStop(0, '#E8465A'); g.addColorStop(0.5, '#E8465A'); g.addColorStop(0.5, '#F4F1EA'); g.addColorStop(1, '#F4F1EA'); ctx.fillStyle = g; rr(ctx, cx - 17, -14, 34, 38, 16); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; rr(ctx, cx - 11, -10, 6, 26, 3); ctx.fill(); } }
    ctx.restore(); }
  function room(c, k0, lt, o = {}) {
    const wall = ctx.createLinearGradient(0, 0, 0, 1500); wall.addColorStop(0, '#171C32'); wall.addColorStop(1, '#2A2440');
    ctx.fillStyle = '#10121E'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.55), () => {
      ctx.fillStyle = wall; ctx.fillRect(-900, -400, 2900, 2000);
      // the window: frame, night glass with the city, frost in the corners, a curtain
      ctx.fillStyle = '#3A2A24'; ctx.fillRect(40, 330, 400, 640); ctx.drawImage(SKYN, 1900, 80, 920, 1520, 56, 346, 368, 608);
      ctx.save(); ctx.beginPath(); ctx.rect(56, 346, 368, 608); ctx.clip(); ctx.drawImage(HOUSEN, 0, 700, 1500, 375); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(56, 346, 368, 608); ctx.clip(); ctx.fillStyle = 'rgba(210,230,250,.35)'; for (const [fx, fy] of [[56, 346], [424, 346], [56, 954], [424, 954]]) { ctx.beginPath(); ctx.arc(fx, fy, 90, 0, TAU); ctx.fill(); } ctx.restore();
      ctx.fillStyle = '#3A2A24'; ctx.fillRect(236, 346, 10, 608); ctx.fillRect(56, 640, 368, 10);
      ctx.fillStyle = '#5A2A36'; ctx.beginPath(); ctx.moveTo(-60, 300); ctx.lineTo(120, 300); ctx.quadraticCurveTo(170, 700, 110, 1100); ctx.lineTo(-60, 1100); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let k = 0; k < 4; k++) ctx.fillRect(-40 + k * 38, 300, 14, 800);
      // a bed with a blanket at the right
      ctx.fillStyle = '#2E2A4A'; rr(ctx, 700, 860, 640, 700, 30); ctx.fill(); ctx.fillStyle = '#4A3E6E'; rr(ctx, 720, 1020, 640, 540, 40); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 4; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(760 + k * 110, 1040); ctx.quadraticCurveTo(740 + k * 110, 1300, 780 + k * 110, 1550); ctx.stroke(); }
      ctx.fillStyle = '#E8E4F0'; rr(ctx, 780, 940, 280, 120, 50); ctx.fill();
      ctx.fillStyle = '#1A1220'; ctx.fillRect(-900, 1500, 2900, 120);
      const fl = ctx.createLinearGradient(0, 1520, 0, 2300); fl.addColorStop(0, '#3A241E'); fl.addColorStop(1, '#130C0C'); ctx.fillStyle = fl; ctx.fillRect(-900, 1520, 2900, 900);
      ctx.fillStyle = '#6A2C34'; ctx.beginPath(); ctx.moveTo(-200, 1640); ctx.lineTo(1500, 1640); ctx.lineTo(1700, 1900); ctx.lineTo(-400, 1900); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(240,200,140,.35)'; ctx.lineWidth = 6; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-100 + k * 270, 1660); ctx.lineTo(-170 + k * 300, 1880); ctx.stroke(); }
      add(() => glow(700, 1000, 700, 'rgba(255,190,120,A)', 0.3));
    });
    withCam(c, () => {
      // the bedside table
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.filter = 'blur(14px)'; ctx.beginPath(); ctx.ellipse(640, 1560, 330, 22, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
      const tg = ctx.createLinearGradient(0, 1190, 0, 1540); tg.addColorStop(0, '#7A5238'); tg.addColorStop(1, '#4A2E1E'); ctx.fillStyle = tg; rr(ctx, 360, 1190, 560, 36, 8); ctx.fill(); ctx.fillRect(380, 1226, 520, 120); ctx.fillStyle = '#3E2618'; ctx.fillRect(380, 1346, 520, 14); ctx.fillStyle = '#5A3A28'; ctx.fillRect(380, 1360, 28, 180); ctx.fillRect(872, 1360, 28, 180);
      ctx.fillStyle = '#C8A878'; rr(ctx, 600, 1262, 80, 20, 8); ctx.fill();
      // the lamp
      ctx.fillStyle = '#3A2A24'; ctx.fillRect(786, 1100, 14, 82); ctx.fillStyle = '#4A3A30'; rr(ctx, 750, 1170, 86, 22, 10); ctx.fill();
      const sh = ctx.createLinearGradient(0, 1000, 0, 1100); sh.addColorStop(0, '#E8B86A'); sh.addColorStop(1, '#C8923E'); ctx.fillStyle = sh; ctx.beginPath(); ctx.moveTo(730, 1100); ctx.lineTo(856, 1100); ctx.lineTo(826, 1000); ctx.lineTo(760, 1000); ctx.closePath(); ctx.fill(); add(() => { glow(793, 1050, 380, 'rgba(255,190,110,A)', 0.4); glow(793, 1050, 90, 'rgba(255,225,170,A)', 0.35); });
      // the tissue box with the Kreti sticker, a tea glass, a thermometer
      ctx.fillStyle = '#5A8AB8'; rr(ctx, 410, 1120, 150, 70, 10); ctx.fill(); ctx.fillStyle = '#F4F1EA'; ctx.beginPath(); ctx.moveTo(440, 1122); ctx.quadraticCurveTo(470, 1050, 500, 1122); ctx.quadraticCurveTo(520, 1060, 540, 1122); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 462, 1138, 46, 46, 10); ctx.fill(); kreti(485, 1161, 38, 1);
      ctx.fillStyle = 'rgba(200,120,50,.85)'; ctx.beginPath(); ctx.moveTo(606, 1134); ctx.lineTo(646, 1134); ctx.lineTo(640, 1190); ctx.lineTo(612, 1190); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(604, 1128); ctx.lineTo(612, 1192); ctx.lineTo(640, 1192); ctx.lineTo(648, 1128); ctx.stroke();
      steam(626, 1128, lt, 1);
      if (o.strip !== false) strip(o.sx || 700, 1186, o.ss || 0.9, { gone: o.gone });
    });
  }

  // ---------------------------------------------------------------- the micro world: a virus, a bacterium, a capsule
  function micro(c, k0, lt, o = {}) {
    const g = ctx.createRadialGradient(W / 2, H * 0.45, 100, W / 2, H * 0.5, 1400); g.addColorStop(0, o.warm ? '#2A1230' : '#14344A'); g.addColorStop(1, '#070A18'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const r = rng(o.seed || 9);
    withCam(camD(c, k0, 0.35), () => { for (let i = 0; i < 26; i++) { const x = -900 + r() * 3000, y = -200 + r() * 2400, s = 60 + r() * 160; glow(x + Math.sin(lt * 0.3 + i) * 20, y + Math.cos(lt * 0.25 + i) * 20, s, o.warm ? 'rgba(200,80,120,A)' : 'rgba(90,190,220,A)', 0.07 + r() * 0.07); } });
    withCam(camD(c, k0, 0.7), () => { for (let i = 0; i < 14; i++) { const x = -800 + r() * 2800, y = 0 + r() * 2000, s = 30 + r() * 60; ctx.fillStyle = o.warm ? 'rgba(180,70,110,.16)' : 'rgba(80,170,200,.16)'; ctx.beginPath(); ctx.arc(x + Math.sin(lt * 0.5 + i) * 14, y + Math.cos(lt * 0.4 + i) * 10, s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 4; ctx.stroke(); } });
    withCam(c, () => { if (o.draw) o.draw(); });
  }
  function virus(x, y, rad, lt, seed = 1, a = 1) {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a; ctx.rotate(lt * 0.15 + seed);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.arc(10, 14, rad * 1.05, 0, TAU); ctx.fill(); ctx.filter = 'none';
    ctx.strokeStyle = VIRUS; ctx.lineWidth = rad * 0.09; ctx.fillStyle = VIRUS;
    for (let i = 0; i < 16; i++) { const an = i / 16 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(an) * rad * 0.9, Math.sin(an) * rad * 0.9); ctx.lineTo(Math.cos(an) * rad * 1.26, Math.sin(an) * rad * 1.26); ctx.stroke(); ctx.beginPath(); ctx.arc(Math.cos(an) * rad * 1.33, Math.sin(an) * rad * 1.33, rad * 0.12, 0, TAU); ctx.fill(); }
    const cg = ctx.createRadialGradient(-rad * 0.3, -rad * 0.3, rad * 0.1, 0, 0, rad); cg.addColorStop(0, '#FFA8CC'); cg.addColorStop(1, '#C83E7E'); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU); ctx.fill();
    const r = rng(seed * 7 + 1); ctx.fillStyle = 'rgba(120,20,60,.35)'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc((r() - 0.5) * rad * 1.2, (r() - 0.5) * rad * 1.2, rad * (0.06 + r() * 0.08), 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  // a rod bacterium; armor 0..1 draws a golden shell; die 0..1 shrinks and bursts into specks
  function bac(x, y, len, w, ang, lt, seed = 1, o = {}) {
    const die = o.die || 0; if (die >= 1) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.sin(lt * 2 + seed) * 0.07); const sc = 1 - 0.35 * die; ctx.scale(sc, sc); ctx.globalAlpha *= 1 - die * die;
    ctx.strokeStyle = 'rgba(139,214,90,.7)'; ctx.lineWidth = w * 0.08; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12, px = -len / 2 - u * len * 0.5, py = (k - 1) * w * 0.28 + Math.sin(u * 7 + lt * 6 + k + seed) * w * 0.18 * u; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); }
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.filter = 'blur(8px)'; rr(ctx, -len / 2 + 8, -w / 2 + 12, len, w, w / 2); ctx.fill(); ctx.filter = 'none';
    const bg = ctx.createLinearGradient(0, -w / 2, 0, w / 2); bg.addColorStop(0, '#C6F08A'); bg.addColorStop(0.5, BAC); bg.addColorStop(1, '#4E9A38'); ctx.fillStyle = bg; rr(ctx, -len / 2, -w / 2, len, w, w / 2); ctx.fill();
    ctx.strokeStyle = 'rgba(40,90,30,.45)'; ctx.lineWidth = w * 0.07; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const px = -len * 0.34 + i * len * 0.068, py = Math.sin(i * 1.4 + seed) * w * 0.16; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke();
    if (o.armor) { ctx.save(); ctx.globalAlpha *= o.armor; ctx.strokeStyle = GOLD; ctx.lineWidth = w * 0.2; rr(ctx, -len / 2 - w * 0.1, -w / 2 - w * 0.1, len + w * 0.2, w * 1.2, w * 0.6); ctx.stroke(); ctx.strokeStyle = 'rgba(255,240,180,.8)'; ctx.lineWidth = w * 0.05; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-len * 0.42 + i * len * 0.17, -w * 0.6); ctx.lineTo(-len * 0.42 + i * len * 0.17 + w * 0.15, -w * 0.45); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
    if (die > 0) { const r = rng(seed * 13 + 5); ctx.save(); ctx.globalAlpha *= 1 - die * die; for (let i = 0; i < 12; i++) { const an = r() * TAU, d = die * (60 + r() * 110); ctx.fillStyle = i % 3 ? 'rgba(139,214,90,.9)' : 'rgba(210,255,170,.9)'; ctx.beginPath(); ctx.arc(x + Math.cos(an) * d, y + Math.sin(an) * d, 4 + r() * 8 * (1 - die), 0, TAU); ctx.fill(); } ctx.restore(); }
  }
  // a capsule; open 0..1 pulls its halves apart along its axis
  function pill(x, y, s, ang, open = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); const gap = open * s * 0.9;
    glow(0, 0, s * 2.4, 'rgba(120,200,255,A)', 0.22);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.filter = 'blur(10px)'; rr(ctx, -s * 1.2 - gap + 8, -s * 0.5 + 14, s * 2.4 + gap * 2, s, s * 0.5); ctx.fill(); ctx.filter = 'none';
    const a = ctx.createLinearGradient(0, -s * 0.5, 0, s * 0.5); a.addColorStop(0, '#FF8A98'); a.addColorStop(1, '#C42E44'); ctx.fillStyle = a; ctx.beginPath(); ctx.moveTo(-gap, -s * 0.5); ctx.lineTo(-s * 0.7 - gap, -s * 0.5); ctx.arc(-s * 0.7 - gap, 0, s * 0.5, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(-gap, s * 0.5); ctx.closePath(); ctx.fill();
    const b = ctx.createLinearGradient(0, -s * 0.5, 0, s * 0.5); b.addColorStop(0, '#FFFFFF'); b.addColorStop(1, '#C8CCD6'); ctx.fillStyle = b; ctx.beginPath(); ctx.moveTo(gap, -s * 0.5); ctx.lineTo(s * 0.7 + gap, -s * 0.5); ctx.arc(s * 0.7 + gap, 0, s * 0.5, -Math.PI / 2, Math.PI / 2); ctx.lineTo(gap, s * 0.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.45)'; rr(ctx, -s * 1.0 - gap, -s * 0.36, s * 0.9, s * 0.14, s * 0.07); ctx.fill(); rr(ctx, s * 0.2 + gap, -s * 0.36, s * 0.9, s * 0.14, s * 0.07); ctx.fill();
    ctx.restore();
  }
  function molecules(x, y, lt, q, spread, seed = 4, n = 40) { // drug specks swirling out of the opened capsule
    if (q <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < n; i++) { const an = r() * TAU, d = (40 + r() * spread) * E.out(clamp(q)), wob = Math.sin(lt * 2 + i) * 14; ctx.fillStyle = `rgba(140,215,255,${0.6 * (1 - clamp(q) * 0.3)})`; ctx.beginPath(); ctx.arc(x + Math.cos(an) * d + wob, y + Math.sin(an) * d + wob * 0.7, 3 + r() * 6, 0, TAU); ctx.fill(); } }); }

  // ---------------------------------------------------------------- 1. hook: the pill strip on the bedside table at night
  function hook(lt, t) {
    const tm = tl(0, 'مضاد'), tg = tl(0, 'غلط');
    const k0 = { x: 540, y: 1000, z: 0.72 }, c = camera([k0, { t: Math.max(0.8, tm + 0.2), x: 640, y: 1150, z: 1.15 }, { t: Math.max(tm + 1, tg - 0.3), x: 690, y: 1170, z: 1.6 }, { t: tg + 0.4, x: 700, y: 1175, z: 1.9, ease: E.out }, { t: tg + 2.5, x: 705, y: 1178, z: 1.95 }], lt);
    room(c, k0, lt, { gone: lt > tm + 0.2 ? 3 : -1 });
    const pq = clamp((lt - tm - 0.1) / 0.5); if (pq > 0 && pq < 1.01) withCam(c, () => pill(700 + 78 - 0 + 0, 1186 - 120 * E.out(pq) - 30 * Math.sin(pq * Math.PI), 34, -0.6 + pq * 1.2));
    withCam(c, () => { const q = clamp((lt - tg) / 0.4); if (q > 0) { ctx.save(); ctx.globalAlpha = E.out(q); ctx.strokeStyle = C.bad; ctx.lineWidth = 9 * c.z / 1.6; ctx.shadowColor = C.bad; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(700, 1182, 150 * E.back(q), 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(700 - 106, 1182 - 106); ctx.lineTo(700 + 106, 1182 + 106); ctx.stroke(); ctx.restore(); } });
    film(lt, true); scrim(0.88);
    return label(540, 590, 'مضاد حيوي', C.light, (t - at('L0:مضاد') - 0.1) / 0.4, 'c') + rise((t - at('L0:الزكام') + 0.1) / 0.4, card(C.cool, ICON.sick, 'زكام'), center(1500));
  }
  // ---------------------------------------------------------------- 2. the winter street: the season of colds and flu
  function season(lt, t) {
    const ts = tl(1, 'موسم'), tq = tl(1, 'سريع');
    const k0 = { x: 560, y: 640, z: 0.66 }, c = camera([k0, { t: Math.max(0.7, ts + 0.3), x: 600, y: 760, z: 0.74 }, { t: Math.max(ts + 1.1, tq - 0.4), x: 760, y: 900, z: 0.9 }, { t: tq + 0.4, x: 860, y: 1000, z: 1.1, ease: E.out }, { t: tq + 2.4, x: 880, y: 1010, z: 1.12 }], lt);
    ctx.fillStyle = '#070B1E'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.25), () => ctx.drawImage(SKYN, -1500, 0));
    withCam(camD(c, k0, 0.7), () => { ctx.drawImage(HOUSEN, -1500, 1380 - 900); add(() => { for (const lx of [-900, 300, 1500]) glow(lx, 960, 140, 'rgba(255,190,110,A)', 0.2); }); });
    withCam(c, () => {
      ctx.fillStyle = '#34343E'; ctx.fillRect(-2500, 1380, 6000, 160); ctx.fillStyle = '#4A4A56'; ctx.fillRect(-2500, 1520, 6000, 14); const rg = ctx.createLinearGradient(0, 1534, 0, 2400); rg.addColorStop(0, '#20202A'); rg.addColorStop(1, '#0C0C12'); ctx.fillStyle = rg; ctx.fillRect(-2500, 1534, 6000, 1000);
      // two people walking in coats, breath puffs, one sneezes
      for (const [px, dir, ph] of [[300, 1, 0], [1100, -1, 1.7]]) { const x = px + dir * Math.sin(lt * 0.4 + ph) * 20; ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.ellipse(x, 1536, 80, 14, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
        ctx.fillStyle = dir > 0 ? '#5A6C8E' : '#7A4E4A'; ctx.beginPath(); ctx.moveTo(x - 46, 1530); ctx.lineTo(x - 36, 1240); ctx.quadraticCurveTo(x, 1190, x + 36, 1240); ctx.lineTo(x + 46, 1530); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#D9A88A'; ctx.beginPath(); ctx.arc(x, 1190, 34, 0, TAU); ctx.fill(); ctx.fillStyle = dir > 0 ? '#2A2C3A' : '#3A2A2A'; ctx.beginPath(); ctx.arc(x, 1180, 36, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#E8E0D0'; ctx.fillRect(x - 40, 1222, 80, 22); // scarf
        for (let i = 0; i < 5; i++) { const u = (lt * 0.5 + i / 5 + ph) % 1; glow(x + dir * (36 + u * 60), 1200 - u * 40, 12 + u * 26, 'rgba(230,240,255,A)', 0.4 * (1 - u)); } }
      const sq = clamp((lt - tl(1, 'الزكام') - 0.1) / 1.2); if (sq > 0 && sq < 1) add(() => { for (let i = 0; i < 18; i++) { const an = -0.5 + i * 0.07, d = 30 + sq * (160 + i * 8); ctx.fillStyle = `rgba(225,240,255,${0.5 * (1 - sq)})`; ctx.beginPath(); ctx.arc(1100 - 40 - Math.cos(an) * d, 1190 + Math.sin(an) * d * 0.5, 3 + (i % 3) * 2, 0, TAU); ctx.fill(); } });
      for (const lx of [-150, 650, 1500]) { ctx.fillStyle = '#2A2A34'; ctx.fillRect(lx - 7, 1000, 14, 540); ctx.fillRect(lx - 7, 1000, 90, 12); ctx.fillStyle = '#FFD9A0'; rr(ctx, lx + 60, 1010, 50, 18, 8); ctx.fill(); add(() => { glow(lx + 85, 1040, 300, 'rgba(255,200,130,A)', 0.4); glow(lx + 85, 1560, 220, 'rgba(255,200,130,A)', 0.2); }); }
      ctx.fillStyle = '#3A4A6A'; rr(ctx, 1380, 1380, 360, 140, 40); ctx.fill(); ctx.fillStyle = '#2A3652'; rr(ctx, 1450, 1310, 210, 90, 30); ctx.fill(); ctx.fillStyle = '#0A0C14'; ctx.beginPath(); ctx.arc(1470, 1520, 40, 0, TAU); ctx.arc(1650, 1520, 40, 0, TAU); ctx.fill();
      kreti(300, 1330, 40, 0.9);
    });
    bubbles(lt, 0.5, 5); film(lt, false); scrim(0.88);
    return rise((t - at('L1:موسم') + 0.1) / 0.4, card(C.cool, ICON.sick, 'موسم الزكام والإنفلونزا'), center(900));
  }
  // ---------------------------------------------------------------- 3. inside: a virus and a bacterium
  function twins(lt, t) {
    const tv = tl(2, 'فايروسات'), tb = tl(2, 'بكتيريا');
    const k0 = { x: 220, y: 900, z: 0.7 }, c = camera([k0, { t: Math.max(0.6, tv + 0.2), x: 150, y: 1000, z: 1.1 }, { t: Math.max(tv + 1, tb - 0.5), x: 400, y: 1000, z: 1.0 }, { t: tb + 0.4, x: 900, y: 1000, z: 1.1, ease: E.out }, { t: tb + 2.4, x: 960, y: 1000, z: 1.0 }], lt);
    micro(c, k0, lt, { seed: 5, draw: () => {
      virus(150, 960, 130, lt, 1); virus(-110, 760, 70, lt + 2, 2, 0.8); virus(330, 1220, 60, lt + 4, 3, 0.7); virus(-60, 1240, 50, lt + 1, 4, 0.6);
      bac(900, 990, 360, 130, 0.12, lt, 3); bac(1250, 1230, 230, 84, -0.5, lt, 5); bac(1180, 780, 200, 76, 0.4, lt, 7);
    } });
    film(lt, false); scrim(0.88);
    const pv = proj(c, 150, 960 - 190), pb = proj(c, 900, 990 - 190);
    return label(clamp(pv[0], 200, 880), clamp(pv[1], 640, 1500), 'فايروس', VIRUS, (t - at('L2:فايروسات') - 0.1) / 0.4, 'c') + label(clamp(pb[0], 200, 880), clamp(pb[1], 640, 1500), 'بكتيريا', BAC, (t - at('L2:بكتيريا') - 0.1) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 4. the capsule opens, the bacteria die, the virus stays
  function strike(lt, t) {
    const tk = tl(3, 'يقتل'), tu = tl(3, 'يتأثر');
    const k0 = { x: 540, y: 600, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, tk - 0.4), x: 520, y: 900, z: 1.05 }, { t: Math.max(tk + 0.9, tu - 0.6), x: 380, y: 1100, z: 1.0 }, { t: tu + 0.3, x: 900, y: 1140, z: 1.05, ease: E.out }, { t: tu + 2.4, x: 940, y: 1150, z: 1.02 }], lt);
    const qo = clamp((lt - tk + 0.5) / 0.6), qd = clamp((lt - tk - 0.3) / 1.3);
    micro(c, k0, lt, { seed: 6, draw: () => {
      const py = lerp(380, 900, E.out(clamp(lt / Math.max(0.8, tk - 0.2)))); pill(540, py, 56, 0.4 + lt * 0.2, E.out(qo));
      molecules(540, py, lt, qo, 560, 4, 50);
      bac(300, 1130, 300, 110, 0.3, lt, 3, { die: qd }); bac(620, 1290, 220, 80, -0.4, lt, 5, { die: clamp(qd * 1.15 - 0.1) }); bac(120, 1330, 190, 70, 0.9, lt, 7, { die: clamp(qd * 1.3 - 0.2) });
      virus(1000, 1140, 120, lt, 2); virus(1230, 1350, 62, lt + 3, 3, 0.8);
      const vq = clamp((lt - tu) / 0.5); ctx.save(); ctx.strokeStyle = `rgba(255,106,162,${0.6 * vq})`; ctx.lineWidth = 10; ctx.setLineDash([22, 16]); ctx.beginPath(); ctx.arc(1000, 1140, 196 + Math.sin(lt * 4) * 4, 0, TAU); ctx.stroke(); ctx.restore();
    } });
    film(lt, false); scrim(0.88);
    const pb = proj(c, 380, 1130 - 160), pv = proj(c, 1000, 1140 - 280);
    return (t < at('L3:يتأثر') - 0.1 ? rise((t - at('L3:يقتل') - 0.2) / 0.4, card(C.light, ICON.bolt, 'يقتل البكتيريا'), center(1500)) : '') + label(clamp(pv[0], 220, 860), clamp(pv[1], 640, 1500), 'ما يتأثر', VIRUS, (t - at('L3:يتأثر')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 5. a thermometer: the pill bounces off, nothing changes
  function nothing(lt, t) {
    const ta = tl(4, 'أحسن');
    const k0 = { x: 540, y: 960, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, ta - 1.0), x: 540, y: 1100, z: 1.0 }, { t: ta + 0.3, x: 520, y: 1040, z: 1.15, ease: E.out }, { t: ta + 2.2, x: 530, y: 1040, z: 1.12 }], lt);
    ctx.fillStyle = '#0A0C18'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { const bg = ctx.createRadialGradient(540, 1000, 80, 540, 1000, 1100); bg.addColorStop(0, '#3A1C2E'); bg.addColorStop(1, '#0A0C18'); ctx.fillStyle = bg; ctx.fillRect(-900, -300, 2900, 2600); });
    withCam(c, () => {
      const TX = 300;
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(16px)'; rr(ctx, TX - 10, 720, 70, 660, 35); ctx.fill(); ctx.filter = 'none';
      ctx.fillStyle = 'rgba(230,240,255,.22)'; rr(ctx, TX - 40, 700, 80, 640, 40); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 6; rr(ctx, TX - 40, 700, 80, 640, 40); ctx.stroke();
      ctx.fillStyle = 'rgba(230,240,255,.22)'; ctx.beginPath(); ctx.arc(TX, 1350, 84, 0, TAU); ctx.fill(); ctx.stroke();
      const hot = ctx.createLinearGradient(0, 820, 0, 1350); hot.addColorStop(0, '#FF8A5A'); hot.addColorStop(1, '#E02A3A'); ctx.fillStyle = hot; ctx.beginPath(); ctx.arc(TX, 1350, 66, 0, TAU); ctx.fill(); rr(ctx, TX - 18, 830, 36, 520, 18); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 5; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(TX + 58, 740 + k * 70); ctx.lineTo(TX + (k % 2 ? 88 : 110), 740 + k * 70); ctx.stroke(); }
      add(() => glow(TX, 1350, 360, 'rgba(255,80,70,A)', 0.4 + 0.08 * Math.sin(lt * 5)));
      const fall = clamp((lt - (ta - 1.0)) / 0.7), bounce = clamp((lt - (ta - 0.3)) / 0.9);
      if (fall > 0) { const py = lerp(560, 780, E.in(fall)) - (bounce > 0 ? Math.sin(bounce * Math.PI) * 110 : 0), px = TX + (bounce > 0 ? bounce * 420 : 0); pill(px, py, 50, 0.7 + lt * 4 * (bounce > 0 ? 1 : 0.3), 0); }
      ctx.save(); ctx.globalAlpha = clamp((lt - (ta - 0.3)) / 0.2) * (1 - clamp((lt - ta - 0.4) / 0.6)); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; for (let k = 0; k < 5; k++) { const an = -Math.PI * 0.9 + k * 0.4; ctx.beginPath(); ctx.moveTo(TX + Math.cos(an) * 70, 700 + Math.sin(an) * 70); ctx.lineTo(TX + Math.cos(an) * 120, 700 + Math.sin(an) * 120); ctx.stroke(); } ctx.restore();
      kreti(760, 1250, 48, 0.9);
    });
    film(lt, true); scrim(0.88);
    return rise((t - at('L4:يعني') + 0.1) / 0.4, card(C.heat, ICON.thermo, 'ما يخفف الأعراض'), 'position:absolute;left:450px;top:1000px') + rise((t - at('L4:أحسن') + 0.1) / 0.4, card(C.bad, X, 'ما يخليك تحس أحسن'), center(1500));
  }
  // ---------------------------------------------------------------- 6. a body cutaway: the stomach, the bowel, a rash
  function inside(lt, t) {
    const tg = tl(5, 'غثيان'), ti = tl(5, 'وإسهال'), tj = tl(5, 'بالجلد');
    const k0 = { x: 540, y: 900, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, tg), x: 500, y: 1080, z: 1.15 }, { t: Math.max(tg + 0.9, ti), x: 560, y: 1230, z: 1.15 }, { t: Math.max(ti + 0.8, tj - 0.2), x: 700, y: 1100, z: 1.0 }, { t: tj + 0.4, x: 660, y: 1160, z: 1.15, ease: E.out }, { t: tj + 2.4, x: 665, y: 1165, z: 1.12 }], lt);
    ctx.fillStyle = '#0A0C18'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.45), () => { const bg = ctx.createRadialGradient(540, 1000, 80, 540, 1000, 1200); bg.addColorStop(0, '#2A1A3A'); bg.addColorStop(1, '#0A0C18'); ctx.fillStyle = bg; ctx.fillRect(-900, -300, 2900, 2600); });
    withCam(c, () => {
      // torso silhouette (pyjama top), arms, the stomach and the bowel glowing inside
      const body = ctx.createLinearGradient(0, 600, 0, 1700); body.addColorStop(0, '#5A6C9A'); body.addColorStop(1, '#2E3A5A'); ctx.fillStyle = body;
      ctx.beginPath(); ctx.moveTo(260, 720); ctx.quadraticCurveTo(330, 650, 440, 640); ctx.lineTo(640, 640); ctx.quadraticCurveTo(750, 650, 820, 720); ctx.lineTo(850, 2100); ctx.lineTo(230, 2100); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3A4A78'; ctx.beginPath(); ctx.moveTo(440, 640); ctx.quadraticCurveTo(540, 740, 640, 640); ctx.quadraticCurveTo(540, 700, 440, 640); ctx.fill();
      ctx.fillStyle = 'rgba(6,8,20,.82)'; rr(ctx, 300, 800, 340, 700, 110); ctx.fill();
      const gl = 0.5 + 0.5 * Math.sin(lt * 4);
      ctx.fillStyle = '#E0807A'; ctx.beginPath(); ctx.moveTo(380, 900); ctx.quadraticCurveTo(480, 840, 590, 930); ctx.quadraticCurveTo(620, 1040, 540, 1090); ctx.quadraticCurveTo(460, 1130, 410, 1060); ctx.quadraticCurveTo(340, 1000, 380, 900); ctx.fill();
      add(() => glow(480, 990, 260, 'rgba(255,70,70,A)', clamp((lt - tg + 0.2) / 0.4) * (0.3 + 0.2 * gl)));
      ctx.strokeStyle = '#F2A8A0'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i < 6; i++) { const y = 1150 + i * 50, x = i % 2 ? 560 : 380; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
      add(() => glow(470, 1340, 240, 'rgba(255,90,90,A)', clamp((lt - ti + 0.2) / 0.4) * (0.3 + 0.2 * gl)));
      // wavy sick lines over the stomach
      const wq = clamp((lt - tg) / 0.5); ctx.save(); ctx.globalAlpha = wq; ctx.strokeStyle = C.bad; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = 340 + i * 12, y = 960 + k * 40 + Math.sin(i * 0.9 + lt * 8) * 14; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore();
      // the rash: a round magnifier with an arm and red spots
      const rq = clamp((lt - tj + 0.2) / 0.5); ctx.save(); ctx.globalAlpha = E.out(rq); ctx.translate(830, 920 + (1 - E.out(rq)) * 30);
      ctx.fillStyle = '#D9A88A'; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 10; ctx.stroke(); ctx.clip();
      ctx.fillStyle = '#C8906E'; ctx.fillRect(-150, 40, 300, 140); const rs = rng(21); for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(220,50,70,${0.6 + rs() * 0.4})`; ctx.beginPath(); ctx.arc((rs() - 0.5) * 250, (rs() - 0.5) * 250, 8 + rs() * 12, 0, TAU); ctx.fill(); } ctx.restore();
      kreti(190, 1000, 40, 0.8);
    });
    film(lt, false); scrim(0.88);
    return rise((t - at('L5:غثيان') + 0.1) / 0.4, card(C.bad, ICON.sick, 'غثيان'), center(1530)) + rise((t - at('L5:وإسهال') + 0.1) / 0.4, card(C.bad, ICON.drop, 'إسهال'), center(1640)) + rise((t - at('L5:بالجلد')) / 0.4, card(C.bad, ICON.warn, 'طفح بالجلد'), center(1420));
  }
  // ---------------------------------------------------------------- 7. resistance: some bacteria grow armour and multiply
  function armor(lt, t) {
    const tl0 = tl(6, 'الأخطر'), tc = tl(6, 'تتعلم'), tq = tl(6, 'تقاومه');
    const k0 = { x: 540, y: 1000, z: 1.1 }, c = camera([k0, { t: Math.max(0.6, tl0 + 0.4), x: 520, y: 1050, z: 1.0 }, { t: Math.max(tl0 + 1.4, tc - 0.2), x: 540, y: 1090, z: 0.85 }, { t: tq + 0.2, x: 560, y: 1100, z: 0.7, ease: E.out }, { t: tq + 2.4, x: 560, y: 1100, z: 0.68 }], lt);
    const qa = E.inout(clamp((lt - tc + 0.3) / 1.2)), qs = clamp((lt - 0.2) / Math.max(1, tc - 0.2));
    micro(c, k0, lt, { seed: 8, warm: true, draw: () => {
      const r = rng(44); const slots = []; for (let i = 0; i < 12; i++) slots.push([100 + (i % 4) * 280 + (r() - 0.5) * 80, 900 + Math.floor(i / 4) * 260 + (r() - 0.5) * 60, 180 + r() * 40, 70 + r() * 16, r() * 3 - 1.5]);
      slots.forEach((s, i) => { const resist = i % 3 === 0; const die = resist ? 0 : clamp((qs * 1.2 - i * 0.04) * 1) * (qa < 0.2 ? 0.0 : 1) * 0; bac(s[0], s[1], s[2], s[3], s[4], lt, i + 1, { armor: resist ? qa : 0, die: resist ? 0 : clamp(qa * 1.3 - (i % 5) * 0.12) }); });
      // the survivors split in two: new armoured copies appear beside them
      slots.forEach((s, i) => { if (i % 3 === 0) { const q = clamp((lt - tc - 0.8 - i * 0.05) / 0.9); if (q > 0) bac(s[0] + 60, s[1] + 110 * E.out(q), s[2] * 0.9, s[3] * 0.9, s[4] + 0.5, lt, i + 21, { armor: 1 }); } });
      const rain = clamp((lt - tc + 0.3) / 0.8); for (let i = 0; i < 10; i++) { const rx = 140 + i * 90, ry = ((lt * 700 + i * 213) % 1800) - 200; if (rain > 0 && ry < 1200) pill(rx, ry + 200, 22, 1.3, 0); }
    } });
    film(lt, false); scrim(0.88);
    return rise((t - at('L6:تتعلم')) / 0.4, card(C.bad, ICON.shield, 'البكتيريا تقاوم'), center(1450)) + rise((t - at('L6:بلا') + 0.1) / 0.4, card(C.heat, ICON.warn, 'استعمال بلا داعي'), center(640));
  }
  // ---------------------------------------------------------------- 8. the number: 46% of 100 patients
  function stat(lt, t) {
    const t46 = at('L8:46%') - at('L7'), tdp = tl(7, 'بدراسة');
    const k0 = { x: 540, y: 960, z: 0.9 }, c = camera([k0, { t: tdp + 0.3, x: 500, y: 1000, z: 1.0 }, { t: Math.max(tdp + 1.4, t46 - 0.8), x: 560, y: 980, z: 0.9 }, { t: t46 + 0.3, x: 545, y: 1010, z: 1.1, ease: E.out }, { t: t46 + 2.8, x: 545, y: 1020, z: 1.12 }], lt);
    ctx.fillStyle = '#0A0C18'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { const bg = ctx.createRadialGradient(540, 1100, 80, 540, 1100, 1200); bg.addColorStop(0, '#3A1424'); bg.addColorStop(1, '#0A0C18'); ctx.fillStyle = bg; ctx.fillRect(-900, -300, 2900, 2600); });
    const q = E.expo(clamp((t - at('L8:46%') + 0.2) / 1.3)), n = Math.round(q * 46);
    withCam(c, () => {
      for (let i = 0; i < 100; i++) { const col = i % 10, row = Math.floor(i / 10), x = 110 + col * 80, y = 860 + row * 74, on = i < n; ctx.fillStyle = on ? C.bad : 'rgba(215,225,245,.7)'; ctx.beginPath(); ctx.arc(x + 43, y + 20, 13, 0, TAU); ctx.fill(); rr(ctx, x + 24, y + 36, 38, 30, 12); ctx.fill(); if (on) add(() => glow(x + 43, y + 50, 48, 'rgba(255,93,108,A)', 0.35)); }
    });
    film(lt, false); scrim(0.7);
    return `<div style="position:absolute;left:0;right:0;top:560px;text-align:center;direction:ltr">${big(num(String(n) + '%'), C.bad, 210)}</div>` + (t < at('L8') - 0.1 ? rise((t - at('L7:بدراسة') + 0.1) / 0.4, card(C.light, ICON.hospital, 'دراسة أمريكية'), center(1625)) : rise((t - at('L8') + 0.1) / 0.4, card(C.bad, X, 'مضاد بلا حاجة'), center(1625)));
  }
  // ---------------------------------------------------------------- 9. back in the room: rest, water, soap
  function tips(lt, t) {
    const tr = tl(9, 'ارتاح'), tw = tl(9, 'سوائل'), ts = tl(9, 'إيدك');
    const k0 = { x: 900, y: 1050, z: 0.8 }, c = camera([k0, { t: Math.max(0.5, tr + 0.2), x: 980, y: 1180, z: 0.95 }, { t: Math.max(tr + 1, tw), x: 640, y: 1150, z: 1.1 }, { t: Math.max(tw + 0.9, ts - 0.2), x: 560, y: 1130, z: 1.0 }, { t: ts + 0.4, x: 520, y: 1100, z: 1.1, ease: E.out }, { t: ts + 2.2, x: 520, y: 1100, z: 1.08 }], lt);
    room(c, k0, lt, { strip: false });
    withCam(c, () => { // a glass of water beside the tea, filling; soap bubbles rising near the end
      const fq = clamp((lt - tw + 0.2) / 1.0); ctx.fillStyle = 'rgba(200,225,255,.35)'; ctx.beginPath(); ctx.moveTo(706, 1110); ctx.lineTo(752, 1110); ctx.lineTo(746, 1190); ctx.lineTo(712, 1190); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(80,150,255,.75)'; ctx.beginPath(); ctx.moveTo(712, 1190 - 74 * fq); ctx.lineTo(748, 1190 - 74 * fq); ctx.lineTo(746, 1190); ctx.lineTo(712, 1190); ctx.closePath(); ctx.fill();
      const sq = clamp((lt - ts + 0.2) / 0.5); if (sq > 0) for (let i = 0; i < 16; i++) { const u = (lt * 0.4 + i / 16) % 1, x = 470 + ((i * 53) % 240) + Math.sin(lt * 2 + i) * 14, y = 1000 - u * 380, s = 12 + (i % 5) * 7; ctx.strokeStyle = `rgba(220,240,255,${0.8 * (1 - u) * sq})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.stroke(); ctx.fillStyle = `rgba(200,230,255,${0.12 * sq})`; ctx.fill(); }
    });
    film(lt, true); scrim(0.88);
    const tip = (q, icon, text, top) => rise(q, card(C.good, icon, text), center(top));
    return tip((t - at('L9:ارتاح')) / 0.4, BED, 'ارتاح', 1330) + tip((t - at('L9:سوائل')) / 0.4, CUP, 'اشرب سوائل', 1460) + tip((t - at('L9:إيدك')) / 0.4, HANDS, 'غسل اليدين', 1590);
  }
  // ---------------------------------------------------------------- 10. the doctor's desk
  function doctor(lt, t) {
    const tw = tl(10, 'أسوأ'), tp = tl(10, 'بوصفته');
    const k0 = { x: 540, y: 1050, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, tw), x: 470, y: 1090, z: 1.0 }, { t: Math.max(tw + 1, tp - 0.7), x: 640, y: 1130, z: 1.12 }, { t: tp + 0.3, x: 620, y: 1120, z: 1.2, ease: E.out }, { t: tp + 2.2, x: 625, y: 1120, z: 1.18 }], lt);
    ctx.fillStyle = '#10121E'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => { const wl = ctx.createLinearGradient(0, 0, 0, 1400); wl.addColorStop(0, '#1C2C3C'); wl.addColorStop(1, '#2A3C4C'); ctx.fillStyle = wl; ctx.fillRect(-900, -400, 2900, 1800);
      ctx.fillStyle = '#6A7886'; rr(ctx, 60, 560, 340, 420, 10); ctx.fill(); ctx.fillStyle = '#4E5C6A'; for (let k = 0; k < 5; k++) ctx.fillRect(90, 600 + k * 70, 280, 16);
      ctx.fillStyle = '#3A6A8A'; ctx.fillRect(600, 560, 380, 400); ctx.strokeStyle = '#E8EEF2'; ctx.lineWidth = 10; ctx.strokeRect(600, 560, 380, 400); ctx.beginPath(); ctx.moveTo(790, 560); ctx.lineTo(790, 960); ctx.moveTo(600, 760); ctx.lineTo(980, 760); ctx.stroke();
      add(() => glow(540, 800, 800, 'rgba(255,230,190,A)', 0.2)); });
    withCam(c, () => {
      const dk = ctx.createLinearGradient(0, 1220, 0, 1700); dk.addColorStop(0, '#8A5A3A'); dk.addColorStop(1, '#4A2E1E'); ctx.fillStyle = dk; ctx.fillRect(-900, 1220, 2900, 700); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(-900, 1220, 2900, 8);
      // a prescription pad, a pen, a stethoscope, a pill bottle with the Kreti label
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.filter = 'blur(10px)'; rr(ctx, 360, 1250, 300, 36, 10); ctx.fill(); ctx.filter = 'none';
      ctx.save(); ctx.translate(500, 1250); ctx.transform(1, 0, -0.5, 1, 0, 0); ctx.fillStyle = '#F4F1EA'; ctx.fillRect(-120, -190, 240, 190); ctx.strokeStyle = 'rgba(60,70,100,.45)'; ctx.lineWidth = 4; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-90, -150 + k * 32); ctx.lineTo(90, -150 + k * 32); ctx.stroke(); } ctx.strokeStyle = '#2E5A8A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-90, -168); ctx.lineTo(-60, -168); ctx.moveTo(-75, -178); ctx.lineTo(-75, -156); ctx.stroke(); ctx.restore();
      ctx.strokeStyle = '#2A4A8A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(620, 1290); ctx.lineTo(800, 1240); ctx.stroke();
      ctx.strokeStyle = '#2A2E3A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(250, 1230); ctx.bezierCurveTo(200, 1420, 380, 1480, 440, 1380); ctx.stroke(); ctx.fillStyle = '#C8CCD6'; ctx.beginPath(); ctx.arc(440, 1392, 28, 0, TAU); ctx.fill(); ctx.strokeStyle = '#2A2E3A'; ctx.stroke();
      ctx.fillStyle = '#E8902A'; rr(ctx, 840, 1060, 150, 200, 18); ctx.fill(); ctx.fillStyle = '#F4F1EA'; rr(ctx, 826, 1020, 178, 56, 12); ctx.fill(); ctx.fillStyle = 'rgba(16,12,26,.9)'; rr(ctx, 868, 1110, 94, 94, 14); ctx.fill(); kreti(915, 1157, 74, 1);
    });
    film(lt, true); scrim(0.88);
    return rise((t - at('L10:أسوأ') + 0.1) / 0.4, card(C.good, HOSP, 'ساءت الحالة؟ راجع الطبيب'), center(1330)) + rise((t - at('L10:بوصفته') + 0.1) / 0.4, card(C.good, CHECK, 'مضاد بوصفة الطبيب فقط'), center(1500));
  }
  // ---------------------------------------------------------------- 11. end card
  function end(lt, t) {
    const tk = tl(11, 'كريتيفيا');
    const k0 = { x: 540, y: 1000, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, tk - 0.2), x: 560, y: 1060, z: 0.8 }, { t: tk + 3, x: 570, y: 1080, z: 0.76 }], lt);
    room(c, k0, lt, { strip: false });
    dim(clamp((t - at('L11:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, true); scrim(0.7);
    return endCard((t - at('L11:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipU' }, draw: season },
    { from: 'L2', enter: { type: 'zoom', x: 880, y: 1300 }, draw: twins },
    { from: 'L3', enter: { type: 'morph' }, draw: strike },
    { from: 'L4', enter: { type: 'cut' }, draw: nothing },
    { from: 'L5', enter: { type: 'iris', x: 540, y: 1000, color: 'rgba(255,106,162,A)' }, draw: inside },
    { from: 'L6', enter: { type: 'morph' }, draw: armor },
    { from: 'L7', enter: { type: 'whipR' }, draw: stat },
    { from: 'L9', enter: { type: 'reveal', x: 800, y: 1000 }, draw: tips },
    { from: 'L10', enter: { type: 'whipL' }, draw: doctor },
    { from: 'L11', enter: { type: 'pull', x: 540, y: 1100 }, draw: end }
  ];
})();
