// Reel: a frozen water pipe bursts, but not where the ice is. Water expands about 9% when it freezes (JLC "Understanding How
// Water Pipes Freeze"; USGS). The ice forms a plug, the liquid trapped between the plug and the closed tap cannot go anywhere,
// the pressure rises and the pipe usually splits there, where there is little or no ice (Live Science / Consumer Reports "Why do
// freezing pipes burst?"; JLC). Tips: let the tap fed by exposed pipes drip; wrap exposed pipes (sleeves, even newspaper); thaw
// with a hair dryer or towels soaked in hot water, never an open flame (American Red Cross fact sheet; ICC winter safety).
// Trend: Iraq's meteorological authority, 5 Dec 2026: first polar cold wave from Tuesday evening 8 Dec, below zero in several cities.
// Worlds: a Baghdad rooftop at night, the water tank and its pipe to the tap, a burst → whipU: the sky, cold wind, the thermometer
// drops below zero → zoom into a drop: molecules lock into ice, +9% → pull: the pipe cut open, an ice plug grows → whipL: along the
// pipe to the closed tap, trapped water, the gauge rises → dip: the pipe splits, spray → reveal: the rooftop at night → iris: the
// tap drips into a bucket → whipR: foam sleeve and newspaper wrap the pipe → morph: a flame crossed out, a hair dryer thaws the
// pipe → pull: the rooftop at dawn, end card. Kreti: a sticker on the water tank, the end card.
// Meaning colours: water (liquid), cool (ice, cold), bad (pressure, burst, flame), good (safe steps), heat (warm air).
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
  const TAP = 'M4 9 H14 a3 3 0 0 1 3 3 V15 M17 18 V18.5 M17 21 V21.5 M8 9 V6 M5 6 H11';
  const WRAP = 'M3 10 H21 V14 H3 Z M7 10 L5 14 M11 10 L9 14 M15 10 L13 14 M19 10 L17 14';
  const FIRE = 'M12 21 C7 21 5 17 7 13 C8 11 9 10 9 7 C11 9 12 10 12 12 C13 10 14 8 14 5 C17 8 19 12 18 16 C17 19 15 21 12 21 Z';
  const DRYER = 'M4 9 a5 5 0 0 1 10 0 a5 5 0 0 1 -10 0 M14 7 H20 V11 H14 M8 14 L7 21 H10 L11 14';

  // ---------------------------------------------------------------- the city behind: night sky, moon, stars, rooftops with tanks, palms, a dome
  const SKY = layer(2200, 1500, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1500); sg.addColorStop(0, '#04060F'); sg.addColorStop(0.6, '#0E1630'); sg.addColorStop(1, '#22304E'); g.fillStyle = sg; g.fillRect(0, 0, 2200, 1500);
    const r = rng(7); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(230,240,255,${0.25 + r() * 0.6})`; const s = r() < 0.1 ? 4 : 2; g.fillRect(r() * 2200, r() * 900, s, s); }
    const mg = g.createRadialGradient(1500, 300, 0, 1500, 300, 260); mg.addColorStop(0, 'rgba(210,230,255,.35)'); mg.addColorStop(1, 'rgba(210,230,255,0)'); g.fillStyle = mg; g.fillRect(1240, 40, 520, 520);
    g.fillStyle = '#E8F0FF'; g.beginPath(); g.arc(1500, 300, 62, 0, TAU); g.fill(); g.fillStyle = 'rgba(140,160,200,.25)'; g.beginPath(); g.arc(1480, 290, 14, 0, TAU); g.arc(1520, 320, 9, 0, TAU); g.fill();
    // far rooftops: flat Baghdadi houses with tanks on stands, palms, a dome and a minaret
    const rb = rng(21); let x = -40; g.fillStyle = '#0A0E1C';
    while (x < 2240) { const w = 140 + rb() * 220, h = 160 + rb() * 260; g.fillStyle = '#0A0E1C'; g.fillRect(x, 1500 - h, w, h); g.fillRect(x - 4, 1500 - h - 14, w + 8, 14);
      if (rb() < 0.7) { const tx = x + 20 + rb() * (w - 70); g.fillRect(tx, 1500 - h - 70, 6, 56); g.fillRect(tx + 40, 1500 - h - 70, 6, 56); rr(g, tx - 6, 1500 - h - 120, 58, 56, 10); g.fill(); }
      for (let k = 0; k < 4; k++) if (rb() < 0.35) { g.fillStyle = `rgba(255,${180 + rb() * 40 | 0},120,.55)`; g.fillRect(x + 16 + rb() * (w - 40), 1500 - h + 40 + rb() * (h - 80), 18, 24); }
      x += w + 10 + rb() * 30; }
    g.fillStyle = '#0A0E1C'; g.beginPath(); g.arc(700, 1180, 110, Math.PI, 0); g.fill(); g.fillRect(586, 1180, 228, 320); g.fillRect(860, 900, 34, 600); g.beginPath(); g.moveTo(852, 905); g.lineTo(877, 840); g.lineTo(902, 905); g.fill(); // dome and minaret
    for (const [px, ph] of [[380, 420], [1180, 380], [1900, 460]]) { g.strokeStyle = '#0A0E1C'; g.lineWidth = 16; g.beginPath(); g.moveTo(px, 1500); g.quadraticCurveTo(px + 20, 1500 - ph / 2, px + 6, 1500 - ph); g.stroke(); g.fillStyle = '#0A0E1C'; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.45; g.beginPath(); g.ellipse(px + 6 + Math.cos(a) * 60, 1500 - ph + 10 + Math.sin(a) * 26 + 20, 70, 14, a, 0, TAU); g.fill(); } }
  });
  // frost specks on a horizontal surface (seeded)
  function frost(x0, y0, w, h, n, a, seed) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < n; i++) { ctx.fillStyle = `rgba(215,240,255,${(0.35 + r() * 0.5) * a})`; const s = 2 + r() * 4; ctx.fillRect(x0 + r() * w, y0 + r() * h, s, s); } }); }
  // falling frost/snow-like ice particles in screen space
  function icyAir(lt, a, seed = 5) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < 70; i++) { const sp = 40 + r() * 80, x = (r() * W + Math.sin(lt * 0.7 + i) * 30 + lt * 30) % W, y = (r() * H + lt * sp) % H; ctx.fillStyle = `rgba(210,235,255,${(0.2 + r() * 0.35) * a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); } }); }

  // ---------------------------------------------------------------- the rooftop: parapet, the water tank on its stand, the pipe to the tap
  const ROOF_Y = 1420, PIPE_Y = 1440, TAP_X = 860;
  function tank(x, y, o = {}) { // origin: the stand's foot centre on the roof floor
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.ellipse(0, 6, 210, 22, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    ctx.fillStyle = '#3A404E'; for (const sx of [-150, 136]) ctx.fillRect(sx, -330, 16, 330); ctx.fillRect(-160, -340, 320, 18); ctx.fillStyle = '#2A2F3A'; ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#2E3440'; ctx.beginPath(); ctx.moveTo(-142, -300); ctx.lineTo(144, -40); ctx.moveTo(144, -300); ctx.lineTo(-142, -40); ctx.stroke(); ctx.restore(); // stand
    const tg = ctx.createLinearGradient(-170, 0, 170, 0); tg.addColorStop(0, '#5C6E8A'); tg.addColorStop(0.4, '#A8B8D0'); tg.addColorStop(0.55, '#C8D4E6'); tg.addColorStop(1, '#4A5874'); ctx.fillStyle = tg;
    rr(ctx, -170, -720, 340, 382, 40); ctx.fill(); // the tank body (plastic, ribbed)
    ctx.strokeStyle = 'rgba(20,30,50,.3)'; ctx.lineWidth = 6; for (const yy of [-640, -560, -480, -400]) { ctx.beginPath(); ctx.moveTo(-168, yy); ctx.quadraticCurveTo(0, yy + 16, 168, yy); ctx.stroke(); }
    ctx.fillStyle = '#4A5874'; ctx.beginPath(); ctx.ellipse(0, -720, 120, 22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#3A4660'; rr(ctx, -50, -752, 100, 34, 10); ctx.fill(); // lid
    frost(-160, -730, 320, 20, 40, o.frost === undefined ? 1 : o.frost, 61);
    ctx.fillStyle = 'rgba(16,12,26,.92)'; ctx.globalAlpha = o.sticker === undefined ? 1 : o.sticker; rr(ctx, -55, -620, 110, 110, 18); ctx.fill(); ctx.globalAlpha = 1; kreti(0, -565, 86, o.sticker === undefined ? 1 : o.sticker); // the Kreti sticker
    ctx.restore(); }
  function pipePath(g, y0 = 1090) { g.beginPath(); g.moveTo(240, y0); g.lineTo(240, PIPE_Y - 30); g.quadraticCurveTo(240, PIPE_Y, 270, PIPE_Y); g.lineTo(TAP_X - 30, PIPE_Y); g.quadraticCurveTo(TAP_X, PIPE_Y, TAP_X, PIPE_Y - 30); g.lineTo(TAP_X, 1290); }
  function pipe(o = {}) {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const y0 = o.noTank ? 1200 : 1090;
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 40; ctx.translate(6, 10); pipePath(ctx, y0); ctx.stroke(); ctx.translate(-6, -10);
    ctx.strokeStyle = '#7A8496'; ctx.lineWidth = 34; pipePath(ctx, y0); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 8; ctx.translate(-6, -8); pipePath(ctx, y0); ctx.stroke(); ctx.restore();
    if (o.noTank) { ctx.fillStyle = '#5A6274'; rr(ctx, 206, 1180, 68, 44, 10); ctx.fill(); ctx.fillStyle = '#3A3E48'; ctx.fillRect(196, 1172, 88, 12); } // the pipe comes out of the parapet wall
    // joints
    ctx.fillStyle = '#5A6274'; for (const [jx, jy] of [[240, 1120], [520, PIPE_Y], [TAP_X, 1330]]) { rr(ctx, jx - 26, jy - 26, 52, 52, 10); ctx.fill(); }
    // the wrap: a grey foam sleeve along the horizontal run, then newspaper near the tap
    if (o.wrap > 0.08) { const x1 = lerp(270, 640, clamp(o.wrap)); ctx.fillStyle = '#9A9AA6'; rr(ctx, 262, PIPE_Y - 30, x1 - 262, 60, 28); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (let x = 290; x < x1 - 10; x += 34) { ctx.beginPath(); ctx.moveTo(x, PIPE_Y - 28); ctx.lineTo(x - 10, PIPE_Y + 28); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(266, PIPE_Y - 24, Math.max(0, x1 - 276), 8); }
    if (o.paper > 0.08) { const x1 = lerp(650, TAP_X - 34, clamp(o.paper)); ctx.fillStyle = '#D8D2C2'; rr(ctx, 646, PIPE_Y - 30, x1 - 646, 60, 14); ctx.fill(); ctx.fillStyle = 'rgba(60,60,70,.45)'; for (let x = 660; x < x1 - 12; x += 22) for (let k = 0; k < 4; k++) ctx.fillRect(x, PIPE_Y - 20 + k * 11, 14, 4); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (let x = 690; x < x1 - 10; x += 60) { ctx.beginPath(); ctx.moveTo(x, PIPE_Y - 30); ctx.lineTo(x - 16, PIPE_Y + 30); ctx.stroke(); } }
    // ice inside shows as a glowing pale section with frost
    if (o.ice > 0) { add(() => glow(430, PIPE_Y, 170, 'rgba(127,224,255,A)', 0.4 * o.ice)); ctx.fillStyle = `rgba(200,240,255,${0.85 * o.ice})`; rr(ctx, 360, PIPE_Y - 19, 150, 38, 18); ctx.fill(); frost(350, PIPE_Y - 26, 170, 52, 30, o.ice, 77); }
    // the tap on a short standpipe
    ctx.fillStyle = '#C8A040'; rr(ctx, TAP_X - 22, 1240, 44, 60, 8); ctx.fill(); ctx.fillStyle = '#B08A30'; ctx.beginPath(); ctx.moveTo(TAP_X - 22, 1250); ctx.lineTo(TAP_X - 80, 1258); ctx.quadraticCurveTo(TAP_X - 96, 1262, TAP_X - 96, 1282); ctx.lineTo(TAP_X - 80, 1282); ctx.quadraticCurveTo(TAP_X - 80, 1272, TAP_X - 60, 1272); ctx.lineTo(TAP_X - 22, 1272); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#C83A3A'; rr(ctx, TAP_X - 40, 1212, 80, 22, 10); ctx.fill(); ctx.fillStyle = '#8A2A2A'; ctx.fillRect(TAP_X - 5, 1224, 10, 18);
    if (o.drip > 0) for (let i = 0; i < 3; i++) { const u = (i / 3 + o.lt * 1.1) % 1; ctx.fillStyle = `rgba(120,190,255,${0.9 * o.drip})`; ctx.beginPath(); ctx.arc(TAP_X - 88, 1290 + u * u * 120, 6, 0, TAU); ctx.fill(); }
  }
  function spray(x, y, q, lt, s = 1, seed = 4) { if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const r = rng(seed);
    add(() => glow(0, -60, 260, 'rgba(88,174,255,A)', 0.35 * q));
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.22 + Math.sin(lt * 9 + k) * 0.04, len = (200 + r() * 160) * E.out(q); ctx.strokeStyle = `rgba(150,210,255,${0.55 + 0.3 * r()})`; ctx.lineWidth = 10 - Math.abs(k - 3) * 1.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(Math.cos(a) * len * 0.6, Math.sin(a) * len * 0.6, Math.cos(a) * len + (k - 3) * 30, Math.sin(a) * len * 0.8 + len * 0.35); ctx.stroke(); }
    for (let i = 0; i < 40; i++) { const u = (r() + lt * (0.8 + r())) % 1, a = -Math.PI / 2 + (r() - 0.5) * 1.8, d = u * (260 + r() * 140) * q; ctx.fillStyle = `rgba(190,230,255,${(1 - u) * 0.9})`; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d + u * u * 220, 3 + r() * 5, 0, TAU); ctx.fill(); }
    ctx.restore(); }
  function crack(x, y, q, s = 1) { if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#1A1E28'; ctx.lineWidth = 5; ctx.beginPath(); const L = 50 * E.out(q); ctx.moveTo(-L, -4); ctx.lineTo(-L * 0.4, 4); ctx.lineTo(0, -6); ctx.lineTo(L * 0.5, 3); ctx.lineTo(L, -3); ctx.stroke(); ctx.restore(); }
  function roof(c, k0, lt, o = {}) {
    ctx.fillStyle = '#04060F'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.35), () => ctx.drawImage(SKY, -560, -120));
    if (o.dawn) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const dg = ctx.createLinearGradient(0, 0, 0, H); dg.addColorStop(0, 'rgba(255,170,120,0)'); dg.addColorStop(0.7, `rgba(255,170,120,${0.5 * o.dawn})`); ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    withCam(c, () => {
      // the roof floor and the parapet wall
      const fg = ctx.createLinearGradient(0, 1380, 0, 2400); fg.addColorStop(0, '#3A3A46'); fg.addColorStop(1, '#1E1E26'); ctx.fillStyle = fg; ctx.fillRect(-1400, 1380, 4000, 1100);
      ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 3; for (let k = -8; k < 16; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 200, 1380); ctx.lineTo(540 + k * 380, 2400); ctx.stroke(); }
      const pg = ctx.createLinearGradient(0, 1180, 0, 1390); pg.addColorStop(0, '#6A625A'); pg.addColorStop(1, '#4A443E'); ctx.fillStyle = pg; ctx.fillRect(-1400, 1190, 4000, 200); ctx.fillStyle = '#7A7268'; ctx.fillRect(-1400, 1176, 4000, 22);
      { const r = rng(12); ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < 80; i++) ctx.fillRect(-1400 + r() * 4000, 1200 + r() * 180, 40 + r() * 60, 3); }
      frost(-1400, 1170, 4000, 16, 260, o.frost === undefined ? 0.8 : o.frost, 33);
      // the stair room (بيتونة) on the right with a warm lit door, a satellite dish on it, an air cooler and a plastic chair
      { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(1040, 1410, 560, 16); const sg = ctx.createLinearGradient(1040, 0, 1600, 0); sg.addColorStop(0, '#5A524A'); sg.addColorStop(1, '#3A342E'); ctx.fillStyle = sg; ctx.fillRect(1040, 880, 560, 540); ctx.fillStyle = '#6A625A'; ctx.fillRect(1030, 866, 580, 22);
        ctx.fillStyle = '#FFC880'; ctx.fillRect(1110, 1100, 150, 320); add(() => { glow(1185, 1260, 330, 'rgba(255,190,120,A)', 0.35); glow(1185, 1500, 260, 'rgba(255,190,120,A)', 0.15); }); ctx.fillStyle = '#4A3A2A'; ctx.beginPath(); ctx.moveTo(1260, 1100); ctx.lineTo(1320, 1080); ctx.lineTo(1320, 1440); ctx.lineTo(1260, 1420); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.translate(1450, 830); ctx.rotate(-0.5); ctx.fillStyle = '#B8BCC6'; ctx.beginPath(); ctx.ellipse(0, 0, 70, 30, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8A8E98'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(60, -40); ctx.stroke(); ctx.restore(); ctx.fillStyle = '#5A5E68'; ctx.fillRect(1440, 846, 10, 22);
        ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(1430, 1700, 150, 18, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#C8C0A8'; rr(ctx, 1300, 1440, 260, 260, 14); ctx.fill(); ctx.fillStyle = '#8A8270'; for (let k = 0; k < 7; k++) ctx.fillRect(1320, 1470 + k * 28, 220, 10); // an air cooler, off for winter
        ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(-280, 1650, 110, 14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#E8E4DC'; rr(ctx, -360, 1500, 160, 26, 8); ctx.fill(); ctx.fillRect(-350, 1380, 20, 140); ctx.fillRect(-230, 1380, 20, 140); rr(ctx, -360, 1370, 160, 70, 14); ctx.fill(); ctx.fillRect(-352, 1520, 14, 130); ctx.fillRect(-222, 1520, 14, 130); } // a plastic chair
      if (!o.noTank) tank(240, ROOF_Y, o);
      pipe(Object.assign({ lt }, o));
      frost(240, PIPE_Y - 24, 640, 10, 60, (o.frost === undefined ? 0.8 : o.frost) * (o.wrap > 0.5 ? 0 : 1), 41);
      // a cold blue moonlight wash and a warm window glow from the stair room door on the right
      add(() => { glow(900, 700, 900, 'rgba(140,170,230,A)', 0.1); });
      if (o.crack) { crack(760, PIPE_Y - 16, o.crack); spray(760, PIPE_Y - 18, o.crack, lt); }
    });
  }

  // ---------------------------------------------------------------- 1. hook: the rooftop at night; ice in the pipe, the pipe splits near the tap
  function hook(lt, t) {
    const tb = at('L0:ينفجر') - at('L0'), ti = at('L0:الثلج') - at('L0');
    const k0 = { x: 540, y: 1080, z: 0.78 }, c = camera([k0, { t: Math.max(0.7, tb - 0.1), x: 640, y: 1330, z: 1.25 }, { t: tb + 0.25, x: 700, y: 1320, z: 1.5, ease: E.out }, { t: Math.max(tb + 1, ti + 0.1), x: 580, y: 1130, z: 1.0 }, { t: ti + 2.6, x: 600, y: 1125, z: 1.03 }], lt);
    const qc = clamp((t - at('L0:ينفجر') + 0.05) / 0.25);
    roof(c, k0, lt, { ice: clamp(lt / 0.6), crack: qc });
    icyAir(lt, 0.8); film(lt, false); scrim(0.75);
    const [ix, iy] = proj(c, 435, PIPE_Y), [bx, by] = proj(c, 760, PIPE_Y);
    return label(clamp(bx, 200, 820), clamp(by + 150, 640, 1680), 'ينفجر هنا', C.bad, (t - at('L0:ينفجر') - 0.1) / 0.4, 'c')
      + label(clamp(ix, 160, 820), clamp(iy - 170, 640, 1680), 'ثلج', C.cool, (t - at('L0:الثلج')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 2. the sky: the polar wave, cold wind ribbons, the thermometer drops below zero
  function sky(lt, t) {
    const tq = at('L1:قطبية') - at('L1'), tz = at('L1:الصفر') - at('L1');
    const k0 = { x: 560, y: 520, z: 1.0 }, c = camera([k0, { t: Math.max(0.8, tq), x: 560, y: 820, z: 0.95 }, { t: Math.max(tq + 0.9, tz - 0.2), x: 640, y: 1180, z: 1.1 }, { t: tz + 0.6, x: 680, y: 1220, z: 1.12 }, { t: tz + 2.4, x: 675, y: 1215, z: 1.14 }], lt);
    ctx.fillStyle = '#04060F'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => ctx.drawImage(SKY, -560, -140));
    const qw = E.out(clamp((t - at('L1') + 0.2) / 1.2));
    // the cold wind: wide cyan ribbons sweeping down from the north-west
    withCam(camD(c, k0, 0.75), () => add(() => { for (let k = 0; k < 7; k++) { const ph = lt * (0.5 + k * 0.07) + k; ctx.strokeStyle = `rgba(127,224,255,${0.13 * qw})`; ctx.lineWidth = 50 - k * 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, x = -300 + u * 1700 + ((ph * 300) % 400) - 200, y = 100 + k * 160 + u * 500 + Math.sin(u * 6 + ph) * 50; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }));
    // the thermometer fixed on the parapet of the near roof
    const q0 = clamp((t - at('L1') - 0.2) / Math.max(0.8, tz + 0.3)), lv = lerp(10, -3, E.inout(q0)); // the drawn level only (no number shown)
    withCam(c, () => {
      const pg = ctx.createLinearGradient(0, 1440, 0, 1700); pg.addColorStop(0, '#6A625A'); pg.addColorStop(1, '#3A342E'); ctx.fillStyle = pg; ctx.fillRect(-1400, 1450, 4000, 500); ctx.fillStyle = '#7A7268'; ctx.fillRect(-1400, 1436, 4000, 22); frost(-1400, 1430, 4000, 18, 300, 0.4 + 0.6 * q0, 35);
      const tx = 760, y0 = 1400, yTop = 1050, yZero = 1290, per = (yZero - yTop) / 10; // 1 degree = per units
      ctx.fillStyle = 'rgba(0,0,0,.4)'; rr(ctx, tx - 58, yTop - 54, 128, y0 - yTop + 170, 60); ctx.fill();
      ctx.fillStyle = '#E8ECF4'; rr(ctx, tx - 64, yTop - 60, 128, y0 - yTop + 170, 60); ctx.fill(); ctx.fillStyle = '#C8CED8'; ctx.fillRect(tx + 40, yTop - 30, 10, y0 - yTop + 80);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.filter = 'blur(8px)'; rr(ctx, tx - 50, yTop - 40, 128, y0 - yTop + 170, 60); ctx.fill(); ctx.filter = 'none'; ctx.fillStyle = '#8A8E98'; for (const by of [yTop - 20, y0 + 70]) { rr(ctx, tx - 84, by - 12, 168, 24, 8); ctx.fill(); } ctx.fillStyle = '#2A2E3A'; for (let d = -4; d <= 10; d += 2) { const y = yZero - d * per; ctx.fillRect(tx - 50, y - 2, d === 0 ? 40 : 22, d === 0 ? 6 : 4); }
      ctx.fillStyle = '#1A1E28'; ctx.font = '800 36px Rubik'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#EAF2FF'; ctx.fillText('0', tx - 80, yZero);
      ctx.fillStyle = '#C8D0DC'; rr(ctx, tx - 14, yTop - 30, 28, y0 - yTop + 40, 14); ctx.fill();
      const lvY = yZero - lv * per, col = lv < 0 ? C.cool : '#FF6A6A'; ctx.fillStyle = col; rr(ctx, tx - 10, lvY, 20, y0 + 10 - lvY, 10); ctx.fill(); ctx.beginPath(); ctx.arc(tx, y0 + 40, 40, 0, TAU); ctx.fill();
      add(() => glow(tx, y0 + 40, 140, lv < 0 ? 'rgba(127,224,255,A)' : 'rgba(255,106,106,A)', 0.45));
      frost(tx - 64, yTop - 70, 128, 30, 30, q0, 91);
    });
    icyAir(lt, 0.6 + 0.4 * qw, 9); film(lt, false); scrim(0.75);
    const [bx, by] = proj(c, 760, 1440);
    return (t < at('L1:الصفر') - 0.5 ? label(540, 640, 'موجة برد قطبية', C.cool, (t - at('L1:قطبية')) / 0.4, 'c') : '')
      + label(clamp(bx - 160, 170, 600), clamp(by, 700, 1680), 'تحت الصفر', C.cool, (t - at('L1:الصفر')) / 0.4, 'l');
  }

  // ---------------------------------------------------------------- 3. inside a drop: molecules lock into a hexagonal lattice, the volume grows 9%
  const MOLS = (() => { const out = [], cols = 7, rows = 6, sx = 112, sy = 97; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const r = rng(400 + j * 10 + i); out.push({ hx: (i - (cols - 1) / 2) * sx + (j % 2 ? sx / 2 : 0), hy: (j - (rows - 1) / 2) * sy, rx: (r() - 0.5) * 620, ry: (r() - 0.5) * 420, a: r() * TAU, sp: 0.6 + r() }); } return out; })();
  function h2o(x, y, a, col, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-26, 18); ctx.lineTo(0, 0); ctx.lineTo(26, 18); ctx.stroke(); ctx.fillStyle = '#FF7A8A'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, TAU); ctx.fill(); ctx.fillStyle = '#E8F2FF'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 28, 20, 11, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(-5, -6, 6, 0, TAU); ctx.fill(); ctx.restore(); }
  function lattice(lt, t) {
    const tf = at('L2:ينجمد') - at('L2'), tn = at('L2:9%') - at('L2');
    const k0 = { x: 540, y: 980, z: 1.35 }, c = camera([k0, { t: Math.max(0.6, tf - 0.1), x: 540, y: 990, z: 0.98 }, { t: tn + 0.05, x: 545, y: 995, z: 0.98 }, { t: tn + 0.7, x: 540, y: 960, z: 1.06, ease: E.out }, { t: tn + 2.4, x: 538, y: 958, z: 1.08 }], lt);
    const bg = ctx.createRadialGradient(540, 900, 80, 540, 1000, 1200); bg.addColorStop(0, '#0E2A4A'); bg.addColorStop(1, '#040814'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.45; ctx.filter = 'blur(16px)'; ctx.drawImage(SKY, -700, 300, 2600, 1780); ctx.restore(); ctx.fillStyle = 'rgba(8,24,48,.45)'; ctx.fillRect(0, 0, W, H);
    const qf = E.inout(clamp((t - at('L2:ينجمد') + 0.2) / 1.4)), grow = 1 + 0.09 * qf;
    withCam(c, () => {
      // the boundary of the drop/ice block: a soft rounded outline that grows with the lattice
      ctx.save(); ctx.translate(540, 930); ctx.scale(grow, grow); ctx.strokeStyle = `rgba(127,224,255,${0.35 + 0.4 * qf})`; ctx.lineWidth = 6; ctx.setLineDash([22, 14]); rr(ctx, -440, -330, 880, 660, 80); ctx.stroke(); ctx.setLineDash([]);
      // hydrogen bonds of the lattice appear as faint lines
      if (qf > 0.3) { ctx.strokeStyle = `rgba(127,224,255,${0.35 * (qf - 0.3) / 0.7})`; ctx.lineWidth = 3; for (let i = 0; i < MOLS.length; i++) for (let j = i + 1; j < MOLS.length; j++) { const a = MOLS[i], b = MOLS[j], d = Math.hypot(a.hx - b.hx, a.hy - b.hy); if (d < 120) { ctx.beginPath(); ctx.moveTo(a.hx, a.hy); ctx.lineTo(b.hx, b.hy); ctx.stroke(); } } }
      for (const m of MOLS) { const jx = m.rx + Math.sin(lt * m.sp * 2 + m.a) * 40, jy = m.ry + Math.cos(lt * m.sp * 1.7 + m.a) * 40, x = lerp(jx, m.hx, qf), y = lerp(jy, m.hy, qf), a = lerp(m.a + lt * m.sp, Math.PI * (m.hy > 0 ? 1 : 0), qf);
        h2o(x, y, a, qf > 0.5 ? 'rgba(200,240,255,.9)' : 'rgba(150,200,255,.9)', 0.85); }
      ctx.restore();
      add(() => glow(540, 930, 600, 'rgba(127,224,255,A)', 0.12 + 0.18 * qf));
    });
    film(lt, false); scrim(0.75);
    const qn = clamp((t - at('L2:9%') + 0.5) / 0.9), n = Math.round(9 * E.expo(qn));
    return rise((t - at('L2:9%') + 0.5) / 0.4, big(num('+' + n + '%'), C.cool, 210), 'position:absolute;left:0;right:0;top:1380px')
      + label(540, 1660, 'الحجم يكبر', C.cool, (t - at('L2:9%') + 0.1) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- the pipe cut open (scenes 4, 5, 6): metal walls, water inside, an ice plug, the closed tap
  const PC = 1150, PR = 150, WALLT = 30, PLUG = [140, 470], VALVE_X = 1000;
  function cutBg(c, k0) { const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0A0E1A'); bg.addColorStop(1, '#141A28'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.5), () => { ctx.fillStyle = 'rgba(122,114,104,.18)'; for (let y = 400; y < 2000; y += 70) for (let x = -800 + ((y / 70) % 2) * 70; x < 2200; x += 140) { rr(ctx, x, y, 130, 60, 6); ctx.fill(); } });
    withCam(c, () => { const fg = ctx.createLinearGradient(0, 1500, 0, 2400); fg.addColorStop(0, '#3A3A46'); fg.addColorStop(1, '#16161E'); ctx.fillStyle = fg; ctx.fillRect(-1200, 1500, 3600, 1000); ctx.fillStyle = '#5A544C'; ctx.fillRect(-1200, 1488, 3600, 18); const r = rng(71); add(() => { for (let i = 0; i < 160; i++) { ctx.fillStyle = `rgba(215,240,255,${0.3 + r() * 0.5})`; ctx.fillRect(-1200 + r() * 3600, 1484 + r() * 30, 3, 3); } }); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(400, 1520, 900, 26, 0, 0, TAU); ctx.fill(); }); }
  function cutPipe(lt, o = {}) {
    const top = PC - PR, bot = PC + PR, inT = top + WALLT, inB = bot - WALLT;
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-900, bot + 10, VALVE_X + 900, 30);
    // the water inside (flowing ripples), the trapped part tinted and pulsing with pressure
    const wg = ctx.createLinearGradient(0, inT, 0, inB); wg.addColorStop(0, '#2A70C8'); wg.addColorStop(1, '#123A78'); ctx.fillStyle = wg; ctx.fillRect(-900, inT, VALVE_X + 900, inB - inT);
    ctx.strokeStyle = 'rgba(170,215,255,.35)'; ctx.lineWidth = 4; for (let k = 0; k < 5; k++) { ctx.beginPath(); for (let x = -900; x <= VALVE_X; x += 24) { const flow = x < PLUG[0] ? lt * 60 : 0, y = inT + 30 + k * 40 + Math.sin((x + flow) * 0.02 + k) * 6; x > -900 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    if (o.press > 0) { const pulse = 0.5 + 0.5 * Math.sin(lt * (6 + 10 * o.press)); ctx.fillStyle = `rgba(255,93,108,${0.12 + 0.25 * o.press * pulse})`; ctx.fillRect(PLUG[1], inT, VALVE_X - PLUG[1], inB - inT);
      ctx.strokeStyle = `rgba(255,140,150,${0.5 + 0.4 * o.press})`; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (const x of [640, 760, 880]) for (const dir of [-1, 1]) { const L = 30 + 30 * o.press * pulse, y0 = PC + dir * 20; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + dir * L); ctx.moveTo(x - 14, y0 + dir * (L - 14)); ctx.lineTo(x, y0 + dir * L); ctx.lineTo(x + 14, y0 + dir * (L - 14)); ctx.stroke(); } }
    // the ice plug: grows inward from the walls
    const ice = clamp(o.ice || 0); if (ice > 0) { const th = ice * (inB - inT) / 2; const ig = ctx.createLinearGradient(0, inT, 0, inB); ig.addColorStop(0, '#E8F8FF'); ig.addColorStop(0.5, '#A8E0FF'); ig.addColorStop(1, '#E0F4FF'); ctx.fillStyle = ig;
      ctx.beginPath(); ctx.moveTo(PLUG[0], inT); for (let x = PLUG[0]; x <= PLUG[1]; x += 15) ctx.lineTo(x, inT + th * Math.sin(Math.PI * (x - PLUG[0]) / (PLUG[1] - PLUG[0])) ** 0.4 + Math.sin(x * 0.3) * 4 * ice); ctx.lineTo(PLUG[1], inT); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(PLUG[0], inB); for (let x = PLUG[0]; x <= PLUG[1]; x += 15) ctx.lineTo(x, inB - th * Math.sin(Math.PI * (x - PLUG[0]) / (PLUG[1] - PLUG[0])) ** 0.4 - Math.sin(x * 0.27) * 4 * ice); ctx.lineTo(PLUG[1], inB); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3; const r = rng(55); for (let i = 0; i < 18 * ice; i++) { const x = PLUG[0] + 30 + r() * (PLUG[1] - PLUG[0] - 60), y = PC + (r() - 0.5) * (inB - inT) * ice * 0.9; ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 12, y + Math.sin(a) * 12); } ctx.stroke(); }
      add(() => glow((PLUG[0] + PLUG[1]) / 2, PC, 280, 'rgba(127,224,255,A)', 0.35 * ice)); }
    // the steel walls (cut face), with a bulge where the pressure builds
    const bulge = o.bulge || 0, mg = ctx.createLinearGradient(0, top, 0, top + WALLT); mg.addColorStop(0, '#C8D0DC'); mg.addColorStop(1, '#6A7484');
    for (const sd of [-1, 1]) { ctx.fillStyle = sd < 0 ? mg : '#5A6474'; ctx.beginPath(); const yO = sd < 0 ? top : bot, yI = sd < 0 ? inT : inB;
      ctx.moveTo(-900, yO); for (let x = -900; x <= VALVE_X; x += 20) ctx.lineTo(x, yO + sd * bulge * 26 * Math.exp(-(((x - 550) / 110) ** 2))); ctx.lineTo(VALVE_X, yI); for (let x = VALVE_X; x >= -900; x -= 20) ctx.lineTo(x, yI + sd * bulge * 26 * Math.exp(-(((x - 550) / 110) ** 2))); ctx.closePath(); ctx.fill(); }
    frost(-900, top - 12, PLUG[1] + 900, 14, 120, 0.9, 13);
    for (const cx of [-250, 560]) { ctx.fillStyle = '#4A505C'; ctx.fillRect(cx - 18, top - 26, 36, bot - top + 52); ctx.fillStyle = '#2A2E38'; ctx.fillRect(cx - 8, bot + 26, 16, 1500 - bot - 26); ctx.fillRect(cx - 40, 1480, 80, 14); } // pipe clamps on posts down to the roof
    { const r = rng(19); ctx.fillStyle = 'rgba(220,245,255,.85)'; for (let i = 0; i < 6; i++) { const x = PLUG[0] + 20 + i * 55, L = 30 + r() * 50; ctx.beginPath(); ctx.moveTo(x - 9, bot); ctx.lineTo(x + 9, bot); ctx.lineTo(x, bot + L); ctx.closePath(); ctx.fill(); } } // icicles
    // the closed tap / valve body at the end
    ctx.fillStyle = '#B08A30'; rr(ctx, VALVE_X - 10, top - 40, 120, bot - top + 80, 20); ctx.fill(); ctx.fillStyle = '#D8B050'; ctx.fillRect(VALVE_X, top - 30, 18, bot - top + 60);
    ctx.fillStyle = '#C83A3A'; rr(ctx, VALVE_X + 10, top - 120, 80, 40, 12); ctx.fill(); ctx.fillStyle = '#8A2A2A'; ctx.fillRect(VALVE_X + 42, top - 84, 16, 46);
    // the gauge on a short stem above the trapped section
    if (o.gauge !== undefined) { const gx = 900, gy = top - 150; ctx.fillStyle = '#6A7484'; ctx.fillRect(gx - 10, gy + 60, 20, top - gy - 60); ctx.fillStyle = '#1A1E28'; ctx.beginPath(); ctx.arc(gx, gy, 92, 0, TAU); ctx.fill(); ctx.fillStyle = '#EEF0F4'; ctx.beginPath(); ctx.arc(gx, gy, 78, 0, TAU); ctx.fill();
      ctx.lineWidth = 12; for (const [a0, a1, col] of [[0.75, 1.35, C.good], [1.35, 1.95, C.gold], [1.95, 2.25, C.bad]]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(gx, gy, 62, a0 * Math.PI, a1 * Math.PI); ctx.stroke(); }
      const sh = o.gauge > 0.85 ? Math.sin(lt * 60) * 0.03 : 0, na = (0.8 + 1.4 * clamp(o.gauge) + sh) * Math.PI; ctx.strokeStyle = '#1A1E28'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(na) * 56, gy + Math.sin(na) * 56); ctx.stroke(); ctx.fillStyle = '#1A1E28'; ctx.beginPath(); ctx.arc(gx, gy, 10, 0, TAU); ctx.fill();
      if (o.gauge > 0.85) add(() => glow(gx, gy, 200, 'rgba(255,93,108,A)', 0.4 * (0.5 + 0.5 * Math.sin(lt * 12)))); }
  }

  // ---------------------------------------------------------------- 4. the pipe cut open: the ice plug grows from the walls
  function plug(lt, t) {
    const ts = at('L3:سدادة') - at('L3');
    const k0 = { x: 300, y: 1150, z: 1.5 }, c = camera([k0, { t: Math.max(0.8, ts * 0.5), x: 330, y: 1130, z: 1.25 }, { t: Math.max(1.4, ts - 0.1), x: 310, y: 1150, z: 1.05 }, { t: ts + 0.4, x: 305, y: 1150, z: 1.2, ease: E.out }, { t: ts + 2.4, x: 320, y: 1150, z: 1.22 }], lt);
    cutBg(c, k0);
    withCam(c, () => cutPipe(lt, { ice: E.inout(clamp((t - at('L3') + 0.1) / Math.max(1, ts + 0.2))) }));
    film(lt, false); scrim(0.75);
    const [px, py] = proj(c, 305, PC);
    return label(540, clamp(py + PR * c.z + 110, 640, 1680), 'سدادة ثلج', C.cool, (t - at('L3:سدادة')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 5. along the pipe to the closed tap: the trapped water, the gauge rises
  function trapped(lt, t) {
    const tm = at('L4:المحبوس') - at('L4'), ty = at('L4:يروح') - at('L4');
    const k0 = { x: 420, y: 1150, z: 1.05 }, c = camera([k0, { t: Math.max(0.8, tm + 0.2), x: 640, y: 1130, z: 0.95 }, { t: Math.max(tm + 1.2, ty - 0.2), x: 760, y: 1080, z: 1.0 }, { t: ty + 0.5, x: 800, y: 1020, z: 1.15 }, { t: ty + 2.4, x: 805, y: 1015, z: 1.18 }], lt);
    cutBg(c, k0);
    const qp = clamp((t - at('L4:المحبوس') + 0.2) / Math.max(1, ty + 0.5 - tm));
    withCam(c, () => cutPipe(lt, { ice: 1, press: qp * 0.7, gauge: 0.1 + 0.5 * qp }));
    film(lt, false); scrim(0.75);
    const [wx, wy] = proj(c, 735, PC);
    return label(clamp(wx, 260, 800), clamp(wy + PR * c.z + 90, 640, 1680), 'مي محبوس', C.water, (t - at('L4:المحبوس')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 6. the pressure peaks, the pipe splits next to the tap, far from the ice
  function burst(lt, t) {
    const tb = at('L5:وينفجر') - at('L5'), tt = at('L5:الثلج') - at('L5');
    const k0 = { x: 760, y: 1060, z: 1.25 }, c = camera([k0, { t: Math.max(0.6, tb - 0.2), x: 740, y: 1080, z: 1.35 }, { t: tb + 0.2, x: 720, y: 1100, z: 1.2, ease: E.out }, { t: Math.max(tb + 1, tt - 0.1), x: 580, y: 1130, z: 0.85 }, { t: tt + 2.4, x: 570, y: 1135, z: 0.82 }], lt);
    const sh = Math.exp(-Math.max(0, t - at('L5:وينفجر')) * 7) * (t > at('L5:وينفجر') ? 1 : 0); ctx.save(); ctx.translate(Math.sin(t * 90) * 10 * sh, Math.cos(t * 77) * 8 * sh);
    cutBg(c, k0);
    const qp = clamp((t - at('L5') + 0.3) / Math.max(0.8, tb + 0.3)), qb = clamp((t - at('L5:وينفجر') + 0.05) / 0.3);
    withCam(c, () => { cutPipe(lt, { ice: 1, press: lerp(0.7, 1, qp) * (1 - 0.6 * qb), gauge: lerp(0.6, 1, qp), bulge: qp * (1 - qb) + 0.4 * qb }); if (qb > 0) { ctx.save(); ctx.fillStyle = '#05070C'; ctx.beginPath(); ctx.moveTo(510, PC - PR - 2); ctx.lineTo(530, PC - PR + 34); ctx.lineTo(550, PC - PR + 4); ctx.lineTo(575, PC - PR + 34); ctx.lineTo(590, PC - PR - 2); ctx.closePath(); ctx.fill(); ctx.restore(); spray(550, PC - PR - 6, qb, lt, 0.8, 8); } });
    ctx.restore();
    if (qb > 0) { ctx.fillStyle = `rgba(255,255,255,${0.35 * Math.exp(-(t - at('L5:وينفجر')) * 6)})`; ctx.fillRect(0, 0, W, H); }
    film(lt, false); scrim(0.75);
    const [bx, by] = proj(c, 550, PC + PR), [ix, iy] = proj(c, 305, PC + PR);
    return label(clamp(bx, 300, 820), clamp(by + 90, 640, 1680), 'ينفجر هنا', C.bad, (t - at('L5:وينفجر') - 0.1) / 0.4, 'c')
      + label(clamp(ix, 170, 400), clamp(iy + 90, 640, 1680), 'الثلج', C.cool, (t - at('L5:الثلج')) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 7. the rooftop again at night: what do we do?
  function nightRoof(lt, t) {
    const k0 = { x: 1100, y: 1250, z: 1.05 }, c = camera([k0, { t: 1.0, x: 900, y: 1230, z: 0.92 }, { t: 2.2, x: 700, y: 1180, z: 0.85 }, { t: 3.6, x: 690, y: 1175, z: 0.86 }], lt);
    roof(c, k0, lt, { ice: 0.4 });
    icyAir(lt, 1, 15); film(lt, false); scrim(0.75);
    return '';
  }
  // ---------------------------------------------------------------- 8. the tap drips into a bucket; the water keeps moving, the gauge stays low
  function drip(lt, t) {
    const td = at('L7:تقطر') - at('L7'), tp = at('L7:الضغط') - at('L7');
    const k0 = { x: 460, y: 1020, z: 1.5 }, c = camera([k0, { t: Math.max(0.6, td + 0.3), x: 450, y: 1120, z: 1.25 }, { t: Math.max(td + 1.2, tp - 0.3), x: 520, y: 1260, z: 1.0 }, { t: tp + 0.4, x: 640, y: 1160, z: 0.95 }, { t: tp + 2.4, x: 645, y: 1155, z: 0.96 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2A2622'); wg.addColorStop(1, '#3A342E'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    const qd = clamp((t - at('L7:تقطر') + 0.3) / 0.4);
    withCam(camD(c, k0, 0.85), () => { ctx.fillStyle = 'rgba(0,0,0,.18)'; for (let y = -200; y < 2400; y += 80) for (let x = -400 + ((y / 80) % 2) * 90; x < 1600; x += 180) { rr(ctx, x, y, 170, 70, 6); ctx.fill(); } });
    withCam(c, () => {
      ctx.fillStyle = '#2E2A26'; ctx.fillRect(-600, 1560, 2400, 900); ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(-600, 1560, 2400, 10);
      // the pipe coming down the wall to the tap; arrows show the water moving through it
      ctx.fillStyle = '#7A8496'; ctx.fillRect(560, 948, 900, 44); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(560, 954, 900, 10); ctx.fillStyle = '#5A6274'; for (const jx of [760, 1100]) { rr(ctx, jx - 20, 936, 40, 68, 8); ctx.fill(); }
      if (qd > 0) for (let i = 0; i < 4; i++) { const u = (i / 4 + lt * 0.6) % 1, x = 1100 - u * 500; ctx.strokeStyle = `rgba(124,242,154,${0.9 * qd * Math.sin(Math.PI * u)})`; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 16, 956); ctx.lineTo(x, 970); ctx.lineTo(x + 16, 984); ctx.stroke(); }
      // the tap (big)
      ctx.fillStyle = '#B08A30'; rr(ctx, 480, 920, 84, 110, 16); ctx.fill(); ctx.fillStyle = '#C8A040'; ctx.beginPath(); ctx.moveTo(480, 950); ctx.lineTo(360, 960); ctx.quadraticCurveTo(320, 968, 320, 1010); ctx.lineTo(320, 1040); ctx.lineTo(356, 1040); ctx.lineTo(356, 1014); ctx.quadraticCurveTo(356, 1000, 380, 1000); ctx.lineTo(480, 1000); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(370, 964, 100, 8);
      ctx.fillStyle = '#C83A3A'; rr(ctx, 470, 870, 104, 38, 14); ctx.fill(); ctx.fillStyle = '#8A2A2A'; ctx.fillRect(514, 900, 16, 24);
      // the drops and the bucket
      if (qd > 0) for (let i = 0; i < 3; i++) { const u = (i / 3 + lt * 1.2) % 1, y = 1050 + u * u * 420; ctx.fillStyle = `rgba(120,190,255,${0.95 * qd})`; ctx.beginPath(); ctx.moveTo(338, y - 16); ctx.quadraticCurveTo(350, y + 4, 338, y + 10); ctx.quadraticCurveTo(326, y + 4, 338, y - 16); ctx.fill(); add(() => glow(338, y, 40, 'rgba(120,190,255,A)', 0.4 * qd)); }
      const bg = ctx.createLinearGradient(200, 0, 480, 0); bg.addColorStop(0, '#6A7080'); bg.addColorStop(0.5, '#A8B0BE'); bg.addColorStop(1, '#5A6070'); ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(200, 1460); ctx.lineTo(476, 1460); ctx.lineTo(452, 1600); ctx.lineTo(224, 1600); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3A6AA8'; ctx.beginPath(); ctx.ellipse(338, 1462, 138, 18, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8A909E'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(338, 1460, 140, 20, 0, 0, TAU); ctx.stroke();
      if (qd > 0) { const u = (lt * 1.2) % (1 / 3) * 3; ctx.strokeStyle = `rgba(170,215,255,${0.6 * (1 - u)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(338, 1462, 20 + 90 * u, 4 + 10 * u, 0, 0, TAU); ctx.stroke(); }
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(338, 1604, 130, 14, 0, 0, TAU); ctx.fill();
      // a small gauge on the pipe: the needle stays in the green
      const gx = 900, gy = 820; ctx.fillStyle = '#6A7484'; ctx.fillRect(gx - 10, gy + 60, 20, 948 - gy - 60); ctx.fillStyle = '#1A1E28'; ctx.beginPath(); ctx.arc(gx, gy, 78, 0, TAU); ctx.fill(); ctx.fillStyle = '#EEF0F4'; ctx.beginPath(); ctx.arc(gx, gy, 66, 0, TAU); ctx.fill();
      ctx.lineWidth = 10; for (const [a0, a1, col] of [[0.75, 1.35, C.good], [1.35, 1.95, C.gold], [1.95, 2.25, C.bad]]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(gx, gy, 52, a0 * Math.PI, a1 * Math.PI); ctx.stroke(); }
      const qn = E.inout(clamp((t - at('L7:الضغط') + 0.3) / 0.8)), na = (0.8 + 1.4 * lerp(0.75, 0.2, qn)) * Math.PI; ctx.strokeStyle = '#1A1E28'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(na) * 46, gy + Math.sin(na) * 46); ctx.stroke();
      if (qn > 0.5) add(() => glow(gx, gy, 170, 'rgba(124,242,154,A)', 0.4 * qn));
    });
    film(lt, false); scrim(0.75);
    return rise((t - at('L7:تقطر')) / 0.4, card(C.water, TAP, 'خلي الحنفية تقطر'), center(1600));
  }
  // ---------------------------------------------------------------- 9. a foam sleeve, then newspaper, wrap the rooftop pipe
  function wrap(lt, t) {
    const tl = at('L8:لف') - at('L8'), tj = at('L8:جرايد') - at('L8');
    const k0 = { x: 460, y: 1420, z: 1.5 }, c = camera([k0, { t: Math.max(0.6, tl + 0.4), x: 500, y: 1400, z: 1.4 }, { t: Math.max(tl + 1.4, tj - 0.4), x: 640, y: 1380, z: 1.45 }, { t: tj + 0.5, x: 720, y: 1390, z: 1.55 }, { t: tj + 2.4, x: 640, y: 1370, z: 1.3 }], lt);
    const qw = E.inout(clamp((t - at('L8:لف') + 0.1) / Math.max(1, tj - tl - 0.3))), qp = E.inout(clamp((t - at('L8:جرايد') + 0.4) / 1.0));
    roof(c, k0, lt, { wrap: qw, paper: qp, noTank: true });
    icyAir(lt, 0.6, 19); film(lt, false); scrim(0.75);
    return rise((t - at('L8:لف')) / 0.4, card(C.good, WRAP, 'لف الأنابيب المكشوفة'), center(1580));
  }
  // ---------------------------------------------------------------- 10. a frozen pipe: no flame (crossed out), a hair dryer thaws it
  function hand(s) { // drawn in the dryer's own frame: the handle runs from y 30 to 240 at x -20..50. A right hand from the thumb side:
    // the palm sits on the right of the handle, four fingers wrap round its front (two joints each, the tips curl behind the left
    // edge), the thumb lies over the index finger; the wrist narrows into a sleeve that runs out of frame.
    const sk = '#C68A62', sd = '#A86E4A', nail = '#E2B898';
    ctx.fillStyle = '#34445E'; ctx.beginPath(); ctx.moveTo(-10, 228); ctx.lineTo(88, 228); ctx.lineTo(150, 900); ctx.lineTo(-60, 900); ctx.closePath(); ctx.fill(); // sleeve
    ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 5; for (const y of [320, 420, 540]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(40, y + 26, 90, y - 6); ctx.stroke(); }
    ctx.fillStyle = '#2A3850'; rr(ctx, -16, 222, 110, 30, 12); ctx.fill(); // cuff
    ctx.fillStyle = sd; ctx.beginPath(); ctx.moveTo(6, 236); ctx.lineTo(80, 236); ctx.lineTo(90, 190); ctx.lineTo(0, 196); ctx.closePath(); ctx.fill(); // wrist (narrow)
    ctx.fillStyle = sk; ctx.beginPath(); ctx.moveTo(40, 40); ctx.quadraticCurveTo(108, 50, 102, 130); ctx.quadraticCurveTo(100, 196, 70, 206); ctx.lineTo(30, 204); ctx.closePath(); ctx.fill(); // palm, on the right of the handle
    ctx.fillStyle = '#2A2E3A'; rr(ctx, -20, 196, 70, 44, 18); ctx.fill(); // handle end below the little finger
    for (let k = 0; k < 4; k++) { const fy = 58 + k * 36, h = 32 - k * 2, x0 = 70, x1 = -26 + k * 4;
      ctx.fillStyle = sd; rr(ctx, x1 - 6, fy + 2, 22, h - 4, 10); ctx.fill(); // fingertip curling behind the left edge (shaded)
      ctx.fillStyle = sk; rr(ctx, x1 + 6, fy, x0 - x1 - 6, h, h / 2); ctx.fill();
      ctx.strokeStyle = 'rgba(90,45,25,.45)'; ctx.lineWidth = 3; for (const jx of [x1 + 30, x1 + 62]) { ctx.beginPath(); ctx.moveTo(jx, fy + 6); ctx.quadraticCurveTo(jx - 4, fy + h / 2, jx, fy + h - 6); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(90,45,25,.3)'; ctx.beginPath(); ctx.moveTo(x1 + 10, fy + h); ctx.lineTo(x0, fy + h); ctx.stroke(); }
    ctx.fillStyle = sk; ctx.beginPath(); ctx.moveTo(92, 70); ctx.quadraticCurveTo(70, 30, 20, 38); ctx.quadraticCurveTo(-4, 42, -2, 56); ctx.quadraticCurveTo(10, 66, 40, 62); ctx.quadraticCurveTo(70, 66, 84, 96); ctx.closePath(); ctx.fill(); // thumb over the index finger
    ctx.fillStyle = nail; ctx.beginPath(); ctx.ellipse(8, 48, 9, 6, -0.1, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(90,45,25,.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, 40); ctx.quadraticCurveTo(36, 50, 40, 60); ctx.stroke();
  }
  function dryer(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.fillStyle = '#2A2E3A'; rr(ctx, -20, 30, 70, 210, 26); ctx.fill(); // the handle
    const bg = ctx.createLinearGradient(0, -90, 0, 90); bg.addColorStop(0, '#E85A7A'); bg.addColorStop(1, '#A83050'); ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(60, 0, 100, 0, TAU); ctx.fill(); ctx.fillRect(-260, -58, 320, 116); // body and barrel
    ctx.fillStyle = '#1A1E28'; rr(ctx, -300, -66, 60, 132, 16); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-240, -46, 260, 14); ctx.fillStyle = '#3A3E4A'; ctx.beginPath(); ctx.arc(60, 0, 52, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2A2E3A'; ctx.lineWidth = 4; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(60 + Math.cos(a) * 48, Math.sin(a) * 48); ctx.stroke(); }
    hand(s);
    ctx.restore(); }
  function thaw(lt, t) {
    const tf = at('L9:بالنار') - at('L9'), td = at('L9:السشوار') - at('L9'), th = at('L9:حار') - at('L9');
    const k0 = { x: 480, y: 1420, z: 1.4 }, c = camera([k0, { t: Math.max(0.6, tf), x: 460, y: 1440, z: 1.3 }, { t: Math.max(tf + 0.9, td - 0.2), x: 560, y: 1400, z: 1.2 }, { t: Math.max(td + 1, th), x: 600, y: 1380, z: 1.28 }, { t: th + 2.4, x: 590, y: 1385, z: 1.25 }], lt);
    const qf = clamp((t - at('L9:بالنار') + 0.3) / 0.4), qx = clamp((t - at('L9:بالنار') + 0.05) / 0.5), qd = clamp((t - at('L9:السشوار') + 0.2) / 0.5), melt = clamp((t - at('L9:السشوار')) / 3);
    roof(c, k0, lt, { ice: 1 - 0.85 * melt, noTank: true }); dim(0.4);
    withCam(c, () => {
      // a small camping gas burner sits on the roof under the pipe; its flame grows, is crossed out, then dies down
      const qin = E.back(clamp((t - at('L9') - 0.1) / 0.4)), flame = qf * (1 - clamp((t - at('L9:السشوار') + 0.4) / 0.4)), cross = qx * (1 - clamp((t - at('L9:السشوار') + 0.3) / 0.3));
      if (qin > 0) { ctx.save(); ctx.translate(450, 1670 - 60 * (1 - qin)); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 4, 90, 12, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#3A3E4A'; rr(ctx, -70, -50, 140, 50, 10); ctx.fill(); ctx.fillStyle = '#2A2E38'; ctx.fillRect(-30, -80, 60, 34); ctx.restore(); }
      if (flame > 0) add(() => { glow(450, 1530, 200, 'rgba(255,162,67,A)', 0.6 * flame); for (let k = 0; k < 3; k++) { ctx.fillStyle = ['rgba(255,120,40,.85)', 'rgba(255,190,80,.85)', 'rgba(140,200,255,.8)'][k]; ctx.beginPath(); const fh = (110 - k * 30) * flame * (1 + 0.1 * Math.sin(lt * 20 + k)); ctx.moveTo(450 - 34 + k * 10, 1590); ctx.quadraticCurveTo(450 - 40 + k * 10, 1590 - fh * 0.6, 450, 1590 - fh); ctx.quadraticCurveTo(450 + 40 - k * 10, 1590 - fh * 0.6, 450 + 34 - k * 10, 1590); ctx.fill(); } });
      if (cross > 0) { ctx.strokeStyle = C.bad; ctx.lineCap = 'round'; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(450, 1540, 140, -Math.PI / 2, -Math.PI / 2 + TAU * cross); ctx.stroke(); if (cross > 0.6) { const v = (cross - 0.6) / 0.4; ctx.beginPath(); ctx.moveTo(351, 1441); ctx.lineTo(351 + 198 * v, 1441 + 198 * v); ctx.stroke(); } }
      // the hair dryer, held by a hand coming up from the bottom right, points down at the ice; warm air flows onto it
      if (qd > 0) { const dx = lerp(320, 0, E.out(qd)), dy = lerp(260, 0, E.out(qd)), DX = 820 + dx, DY = 1250 + dy, rot = -0.55;
        const nx = DX + Math.cos(Math.PI + rot) * 240, ny = DY + Math.sin(Math.PI + rot) * 240;
        add(() => { for (let k = 0; k < 6; k++) { const u = (k / 6 + lt * 1.5) % 1, ox = (k - 2.5) * 10; ctx.strokeStyle = `rgba(255,162,67,${0.55 * (1 - u) * qd})`; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); const x0 = lerp(nx, 450, u * 0.7) + ox, y0 = lerp(ny, PIPE_Y, u * 0.7) + ox * 0.5; ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 - 30, y0 + 20 + 8 * Math.sin(lt * 8 + k), x0 - 70, y0 + 50); ctx.stroke(); } glow(450, PIPE_Y, 220, 'rgba(255,162,67,A)', 0.35 * qd); });
        dryer(DX, DY, 0.8, rot); }
      if (melt > 0) for (let i = 0; i < 3; i++) { const u = (i / 3 + lt * 1.1) % 1; ctx.fillStyle = `rgba(120,190,255,${0.9 * melt})`; ctx.beginPath(); ctx.arc(420 + i * 30, PIPE_Y + 30 + u * u * 150, 6, 0, TAU); ctx.fill(); }
    });
    film(lt, false); scrim(0.75);
    return (t < at('L9:السشوار') - 0.1 ? rise((t - at('L9:بالنار')) / 0.4, card(C.bad, FIRE, 'لا تذوبه بالنار'), center(1610)) : rise((t - at('L9:السشوار')) / 0.4, card(C.heat, DRYER, 'سشوار أو منشفة حارة'), center(1610)));
  }
  // ---------------------------------------------------------------- 11. the rooftop at dawn, the pipe wrapped and safe; end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10'), k0 = { x: 900, y: 1450, z: 1.3 }, c = camera([k0, { t: Math.max(0.8, tk * 0.5), x: 860, y: 1100, z: 0.9 }, { t: Math.max(1.4, tk - 0.2), x: 700, y: 900, z: 0.82 }, { t: tk + 3, x: 640, y: 860, z: 0.8 }], lt);
    const dq = clamp((t - at('L10:كريتيفيا') + 0.6) / 0.6);
    roof(c, k0, lt, { wrap: 1, paper: 1, dawn: 1, frost: 0.5, sticker: 1 - dq }); dim(dq * 0.92); film(lt, true); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }
  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipU' }, draw: sky },
    { from: 'L2', enter: { type: 'zoom', x: 637, y: 1260 }, draw: lattice },
    { from: 'L3', enter: { type: 'pull', x: 547, y: 960 }, draw: plug },
    { from: 'L4', enter: { type: 'whipR' }, draw: trapped },
    { from: 'L5', enter: { type: 'dip' }, draw: burst },
    { from: 'L6', enter: { type: 'reveal', x: 980, y: 260 }, draw: nightRoof },
    { from: 'L7', enter: { type: 'zoom', x: 620, y: 1080 }, draw: drip },
    { from: 'L8', enter: { type: 'whipL' }, draw: wrap },
    { from: 'L9', enter: { type: 'morph' }, draw: thaw },
    { from: 'L10', enter: { type: 'pull', x: 488, y: 947 }, draw: end }
  ];
})();
