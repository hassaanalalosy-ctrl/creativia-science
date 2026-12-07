// Reel: a bridge freezes before the road. The road lies on the ground and the ground keeps warming it from below; a bridge
// hangs in the air, so cold air takes heat from its top and its underside and it cools and ices first (NWS "Ice and frost":
// "Bridges and overpasses are particularly dangerous because they freeze before other surfaces"; Fox Weather; UW-Madison SSEC
// "a bridge hangs above the ground, while the roadway rests on the ground"). Twist: black ice is clear, not white, the black
// road shows through it and it looks only wet; most common in the early morning (NWS). On ice a car can need up to ten times
// the stopping distance (UK Highway Code rule 230; Met Office). Tips: slow down before the bridge, brake gently, no sudden
// braking, keep a long gap, take extra care early in the morning (Highway Code rule 231; Met Office).
// Trend: Iraq's meteorological authority, 5 Dec 2026 (Shafaq News): first polar wave from 8 Dec, frost may form on roads and
// bridges, drive carefully.
// Worlds: dawn on a Tigris bridge, a red car on the approach road, the deck glints → whipU: the sky, the polar wave over the city →
// zoom: the road cut open, warmth rising from the ground → morph: the bridge deck cut open, cold from above and below → cut: a
// split screen, road vs bridge, the bridge thermometer falls below 0 and frost spreads → iris: a macro of the deck, clear ice
// over black asphalt, "black ice" → dip: the car slides, ×10 stopping distance → whipR: the approach, the speed gauge falls →
// reveal: sunrise, two cars with a long gap → pull: the whole bridge, end card.
// Kreti: a sticker on the car's rear side window, the end card. Colours: cool (cold, ice), heat (ground warmth), bad (danger),
// good (safe steps), light (morning), water (wet look).
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const TAU = Math.PI * 2;
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }), lt); };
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
  const ROAD = 'M5 21 L9 3 M19 21 L15 3 M12 5 V8 M12 11 V14 M12 17 V20';
  const BRIDGE = 'M2 9 H22 M2 9 V13 M22 9 V13 M2 13 H22 M7 13 V20 M17 13 V20 M3 20 H21';
  const GAP = 'M3 12 H21 M3 8 V16 M21 8 V16 M7 12 L9 10 M7 12 L9 14 M17 12 L15 10 M17 12 L15 14';
  const SLOW = 'M4 16 a8 8 0 1 1 16 0 M12 16 L8 11 M3 20 H21';

  const GROUND = 1350, BR0 = 420, RIVER = 1690, BR1 = 3600;
  const PIERS = [BR0 + 640, BR0 + 1400, BR0 + 2160, BR0 + 2920];

  // ---------------------------------------------------------------- the far city at dawn: sky gradient, last stars, a pale horizon band, skyline
  const SKY = layer(3000, 1700, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1700); sg.addColorStop(0, '#060A1C'); sg.addColorStop(0.45, '#17234A'); sg.addColorStop(0.78, '#3E4E7E'); sg.addColorStop(0.92, '#8A90B4'); sg.addColorStop(1, '#C8A8A8'); g.fillStyle = sg; g.fillRect(0, 0, 3000, 1700);
    const r = rng(41); for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(230,240,255,${(0.15 + r() * 0.5) * (1 - i / 160)})`; const s = r() < 0.1 ? 4 : 2; g.fillRect(r() * 3000, r() * 800, s, s); }
    const rb = rng(29); let x = -40; g.fillStyle = '#1A2040';
    while (x < 3040) { const w = 90 + rb() * 200, h = 60 + rb() * 170; g.fillRect(x, 1700 - h, w, h); if (rb() < 0.45) { const tx = x + 20 + rb() * (w - 60); g.fillRect(tx, 1700 - h - 46, 5, 40); g.fillRect(tx + 30, 1700 - h - 46, 5, 40); rr(g, tx - 5, 1700 - h - 84, 44, 40, 8); g.fill(); }
      for (let k = 0; k < 3; k++) if (rb() < 0.35) { g.fillStyle = 'rgba(255,200,130,.5)'; g.fillRect(x + 12 + rb() * (w - 30), 1700 - h + 20 + rb() * (h - 30), 12, 16); g.fillStyle = '#1A2040'; }
      x += w + 6 + rb() * 24; }
    // a dome and a minaret, palms
    g.beginPath(); g.arc(1900, 1560, 90, Math.PI, 0); g.fill(); g.fillRect(1810, 1560, 180, 140); g.fillRect(2060, 1330, 26, 370); g.beginPath(); g.moveTo(2054, 1336); g.lineTo(2073, 1280); g.lineTo(2092, 1336); g.fill();
    for (const [px, ph] of [[500, 300], [1150, 260], [2500, 320], [2800, 280]]) { g.strokeStyle = '#1A2040'; g.lineWidth = 12; g.beginPath(); g.moveTo(px, 1700); g.quadraticCurveTo(px + 16, 1700 - ph / 2, px + 4, 1700 - ph); g.stroke(); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.45; g.beginPath(); g.ellipse(px + 4 + Math.cos(a) * 46, 1700 - ph + 22 + Math.sin(a) * 20, 54, 11, a, 0, TAU); g.fill(); } }
  });
  // the asphalt grain for the macro shot
  const GRAIN = layer(1600, 900, g => { g.fillStyle = '#0B0C10'; g.fillRect(0, 0, 1600, 900); const r = rng(7); for (let i = 0; i < 5200; i++) { const s = 2 + r() * 7, v = 18 + r() * 34 | 0; g.fillStyle = `rgb(${v},${v + 2},${v + 6})`; g.beginPath(); g.ellipse(r() * 1600, r() * 900, s, s * (0.6 + r() * 0.4), r() * 3, 0, TAU); g.fill(); } });

  function sparkles(x0, x1, y, a, seed, lt, n = 40, dy = 10) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, r()), yy = y - r() * dy, tw = 0.5 + 0.5 * Math.sin(lt * (3 + r() * 4) + i); ctx.fillStyle = `rgba(220,245,255,${a * tw * 0.9})`; ctx.beginPath(); ctx.arc(x, yy, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); if (r() < 0.25) { ctx.fillRect(x - 7 * tw, yy - 1, 14 * tw, 2); ctx.fillRect(x - 1, yy - 7 * tw, 2, 14 * tw); } } }); }
  function icyAir(lt, a, seed = 5) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < 60; i++) { const sp = 30 + r() * 60, x = (r() * W + Math.sin(lt * 0.7 + i) * 30 + lt * 26) % W, y = (r() * H + lt * sp) % H; ctx.fillStyle = `rgba(210,235,255,${(0.15 + r() * 0.3) * a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2, 0, TAU); ctx.fill(); } }); }

  // ---------------------------------------------------------------- the car (side view, facing right, towards the bridge)
  function bodyPath(g) { g.beginPath(); g.moveTo(-440, -70); g.lineTo(-452, -180); g.quadraticCurveTo(-447, -216, -400, -222); g.lineTo(-262, -228); g.lineTo(-182, -342); g.quadraticCurveTo(-162, -362, -122, -362);
    g.lineTo(108, -362); g.quadraticCurveTo(140, -360, 162, -340); g.lineTo(256, -244); g.lineTo(418, -222); g.quadraticCurveTo(456, -212, 456, -172); g.lineTo(452, -84); g.quadraticCurveTo(448, -60, 420, -60); g.lineTo(-420, -60); g.closePath(); }
  function wheel(x, y, rot) { ctx.fillStyle = '#0A0A0E'; ctx.beginPath(); ctx.arc(x, y, 74, 0, TAU); ctx.fill(); ctx.fillStyle = '#16161C'; ctx.beginPath(); ctx.arc(x, y, 64, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8A909C'; ctx.beginPath(); ctx.arc(x, y, 40, 0, TAU); ctx.fill(); ctx.strokeStyle = '#4A505C'; ctx.lineWidth = 9; for (let k = 0; k < 5; k++) { const a = rot + k * TAU / 5; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 10, y + Math.sin(a) * 10); ctx.lineTo(x + Math.cos(a) * 38, y + Math.sin(a) * 38); ctx.stroke(); }
    ctx.fillStyle = '#C8CCD4'; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); }
  // o.col: 'red' | 'white'; o.rot wheel rotation; o.brake 0..1 brake lights; o.sticker
  function car(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.tilt) ctx.rotate(o.tilt);
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.filter = 'blur(14px)'; ctx.beginPath(); ctx.ellipse(0, 6, 470, 26, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    const white = o.col === 'white', bg = ctx.createLinearGradient(0, -362, 0, -60);
    if (white) { bg.addColorStop(0, '#9AA2B4'); bg.addColorStop(0.45, '#C8CEDA'); bg.addColorStop(0.5, '#E8ECF4'); bg.addColorStop(0.56, '#B4BAC8'); bg.addColorStop(1, '#5A6070'); }
    else { bg.addColorStop(0, '#5A1E26'); bg.addColorStop(0.45, '#8A2A34'); bg.addColorStop(0.5, '#B8414C'); bg.addColorStop(0.56, '#7A242E'); bg.addColorStop(1, '#3A1218'); }
    ctx.fillStyle = bg; bodyPath(ctx); ctx.fill();
    ctx.fillStyle = '#08080C'; for (const wx of [-280, 290]) { ctx.beginPath(); ctx.arc(wx, -70, 92, Math.PI, 0); ctx.fill(); }
    const wg = ctx.createLinearGradient(0, -340, 0, -240); wg.addColorStop(0, '#5A6A92'); wg.addColorStop(1, '#141A28'); ctx.fillStyle = wg;
    ctx.beginPath(); ctx.moveTo(-222, -244); ctx.lineTo(-160, -332); ctx.lineTo(-14, -332); ctx.lineTo(-14, -244); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(6, -332); ctx.lineTo(112, -332); ctx.quadraticCurveTo(134, -328, 148, -314); ctx.lineTo(222, -244); ctx.lineTo(6, -244); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0A0C12'; ctx.beginPath(); ctx.ellipse(70, -292, 32, 38, 0, 0, TAU); ctx.fill(); ctx.fillRect(32, -262, 80, 18); // the driver's head through the glass
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(-150, -326); ctx.lineTo(-110, -326); ctx.lineTo(-170, -250); ctx.lineTo(-200, -250); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = white ? '#6A7080' : '#2A0E12'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, -340); ctx.lineTo(-4, -70); ctx.stroke(); ctx.beginPath(); ctx.moveTo(250, -230); ctx.lineTo(250, -84); ctx.stroke();
    ctx.fillStyle = '#C8CCD4'; rr(ctx, 40, -216, 54, 12, 6); ctx.fill(); rr(ctx, -150, -216, 54, 12, 6); ctx.fill();
    ctx.fillStyle = '#FFE8A0'; ctx.shadowColor = '#FFE8A0'; ctx.shadowBlur = 30; rr(ctx, 420, -196, 34, 26, 8); ctx.fill();
    const br = o.brake || 0; ctx.fillStyle = br > 0.1 ? '#FF2A2A' : '#A81E1E'; ctx.shadowColor = '#FF3A3A'; ctx.shadowBlur = 10 + 40 * br; rr(ctx, -452, -196, 22, 30, 6); ctx.fill(); ctx.shadowBlur = 0;
    add(() => { glow(600, -160, 300, 'rgba(255,230,160,A)', 0.22); if (br > 0) glow(-470, -180, 200, 'rgba(255,40,40,A)', 0.5 * br); });
    if (o.sticker !== false) { ctx.fillStyle = 'rgba(16,12,26,.88)'; rr(ctx, -112, -318, 64, 64, 12); ctx.fill(); kreti(-80, -286, 52, 1); }
    wheel(-280, -70, o.rot || 0); wheel(290, -70, o.rot || 0);
    ctx.restore(); }

  // ---------------------------------------------------------------- the world: river, far bank, approach road on its bank, the bridge
  function lamp(x, y, lit = 1) { ctx.fillStyle = '#3A3F4C'; ctx.fillRect(x - 6, y - 280, 12, 280); ctx.fillRect(x - 6, y - 280, 90, 10); ctx.fillStyle = '#FFE2B0'; rr(ctx, x + 50, y - 276, 46, 16, 6); ctx.fill(); add(() => { glow(x + 72, y - 260, 300, 'rgba(255,200,130,A)', 0.22 * lit); glow(x + 72, y - 262, 70, 'rgba(255,230,180,A)', 0.55 * lit); }); }
  function world(c, k0, lt, o = {}) {
    const ice = o.ice || 0, sun = o.sun || 0;
    ctx.fillStyle = '#060A1C'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => { ctx.drawImage(SKY, -1000, 0); if (sun > 0) add(() => { glow(1500, 1640, 900, 'rgba(255,190,120,A)', 0.45 * sun); glow(1500, 1640, 260, 'rgba(255,230,170,A)', 0.7 * sun); }); });
    withCam(camD(c, k0, 0.6), () => { // the far bank: a low wall of trees and houses just above the water
      ctx.fillStyle = '#121830'; ctx.beginPath(); ctx.moveTo(-1400, 1640); for (let x = -1400; x <= 3800; x += 60) ctx.lineTo(x, 1600 - 30 * Math.abs(Math.sin(x * 0.013)) - 20 * Math.abs(Math.sin(x * 0.041))); ctx.lineTo(3800, 1700); ctx.lineTo(-1400, 1700); ctx.closePath(); ctx.fill();
      for (let x = -1300; x < 3800; x += 230) { ctx.fillStyle = 'rgba(255,200,130,.45)'; ctx.fillRect(x, 1612 + (x % 3) * 6, 8, 8); } });
    withCam(c, () => {
      // the river with lamp reflections and low mist
      const wg = ctx.createLinearGradient(0, RIVER - 40, 0, 2700); wg.addColorStop(0, '#2A3A5C'); wg.addColorStop(0.2, '#15203A'); wg.addColorStop(1, '#070B16'); ctx.fillStyle = wg; ctx.fillRect(-2000, RIVER - 40, 6400, 1400);
      add(() => { for (let k = 0; k < 7; k++) { const x = BR0 + 280 + k * 500; for (let j = 0; j < 9; j++) { ctx.fillStyle = `rgba(255,200,130,${0.16 - j * 0.015})`; const w = 40 + Math.sin(lt * 2 + j + k) * 14; ctx.fillRect(x - w / 2, RIVER + 20 + j * 34, w, 8); } } if (sun > 0) { for (let j = 0; j < 14; j++) { ctx.fillStyle = `rgba(255,190,120,${(0.25 - j * 0.015) * sun})`; const w = 160 + Math.sin(lt * 2 + j) * 40; ctx.fillRect(1500 - w / 2, RIVER + 10 + j * 30, w, 10); } } });
      add(() => { for (let k = 0; k < 6; k++) { const x = ((k * 700 + lt * 40) % 4600) - 1200; glow(x, RIVER - 10, 420, 'rgba(180,200,230,A)', 0.08); } });
      // the near bank: soil under the approach road, sloping down to the water at the abutment
      const sg = ctx.createLinearGradient(0, GROUND, 0, RIVER + 200); sg.addColorStop(0, '#3A3030'); sg.addColorStop(1, '#1A1414'); ctx.fillStyle = sg;
      ctx.beginPath(); ctx.moveTo(-2400, GROUND + 30); ctx.lineTo(BR0 + 20, GROUND + 30); ctx.lineTo(BR0 + 20, GROUND + 140); ctx.quadraticCurveTo(BR0 + 120, RIVER - 80, BR0 + 260, RIVER); ctx.lineTo(-2400, RIVER + 400); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.25)'; const rs = rng(12); for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.ellipse(-2300 + rs() * 2700, GROUND + 80 + rs() * 300, 10 + rs() * 16, 6 + rs() * 8, 0, 0, TAU); ctx.fill(); }
      // the road: asphalt band with a kerb, lane dashes seen edge on
      ctx.fillStyle = '#1C1F26'; ctx.fillRect(-2400, GROUND - 4, BR0 + 2420, 34); ctx.fillStyle = '#4A4E58'; ctx.fillRect(-2400, GROUND + 26, BR0 + 2420, 8);
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-2400, GROUND - 4, BR0 + 2420, 3);
      // the abutment wall
      ctx.fillStyle = '#4A4E5A'; ctx.fillRect(BR0 - 10, GROUND - 4, 50, 210); ctx.fillStyle = '#3A3E48'; ctx.fillRect(BR0 + 30, GROUND + 30, 14, 176);
      // the bridge: piers into the water, a girder and the deck
      for (const px of PIERS) { const pg = ctx.createLinearGradient(px - 50, 0, px + 50, 0); pg.addColorStop(0, '#2E323C'); pg.addColorStop(0.5, '#4A4F5C'); pg.addColorStop(1, '#2A2E38'); ctx.fillStyle = pg; ctx.fillRect(px - 50, GROUND + 100, 100, RIVER - GROUND - 60); ctx.fillStyle = '#3A3E48'; rr(ctx, px - 80, GROUND + 92, 160, 30, 8); ctx.fill();
        ctx.fillStyle = 'rgba(80,90,110,.25)'; ctx.fillRect(px - 50, RIVER + 40, 100, 120); }
      ctx.fillStyle = '#2E323C'; ctx.fillRect(BR0 + 40, GROUND + 30, BR1 - BR0, 66);
      ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 3; for (let x = BR0 + 120; x < BR1; x += 160) { ctx.beginPath(); ctx.moveTo(x, GROUND + 34); ctx.lineTo(x, GROUND + 94); ctx.stroke(); }
      ctx.fillStyle = '#5A5F6C'; ctx.fillRect(BR0 + 40, GROUND - 4, BR1 - BR0, 36); ctx.fillStyle = '#1C1F26'; ctx.fillRect(BR0 + 40, GROUND - 4, BR1 - BR0, 14);
      // ice on the deck: a cold sheen and glints (it grows with o.ice)
      if (ice > 0) { add(() => { ctx.fillStyle = `rgba(127,224,255,${0.35 * ice})`; ctx.fillRect(BR0 + 40, GROUND - 6, BR1 - BR0, 6); for (let x = BR0 + 200; x < BR1; x += 360) glow(x + ((lt * 60) % 360), GROUND - 4, 120, 'rgba(160,230,255,A)', 0.25 * ice); }); sparkles(BR0 + 60, BR1, GROUND - 2, ice, 61, lt, 70, 6); }
      // railing on the bridge with frost, and lamps on both
      ctx.fillStyle = '#4A505C'; ctx.fillRect(BR0 + 40, GROUND - 76, BR1 - BR0, 10); ctx.fillRect(BR0 + 40, GROUND - 46, BR1 - BR0, 6); for (let x = BR0 + 50; x < BR1; x += 70) ctx.fillRect(x, GROUND - 76, 8, 72);
      if (ice > 0) sparkles(BR0 + 40, BR1, GROUND - 70, ice * 0.8, 63, lt, 50, 6);
      for (let x = -1800; x < BR0; x += 600) lamp(x, GROUND - 4, o.lit === undefined ? 1 : o.lit);
      for (let x = BR0 + 260; x < BR1; x += 600) lamp(x, GROUND - 76, o.lit === undefined ? 1 : o.lit);
      if (o.draw) o.draw();
    });
  }
  function road(c, k0, lt, o = {}) { world(c, k0, lt, o); }
  const ROT = lt => lt * 9;

  // ---------------------------------------------------------------- 1. hook: the car drives towards the bridge; the deck glints with ice
  function hook(lt, t) {
    const tb = at('L0:الجسر') - at('L0'), ti = at('L0:متجمد') - at('L0');
    const k0 = { x: 140, y: 1180, z: 0.78 }, c = camera([k0, { t: Math.max(0.7, tb), x: 420, y: 1220, z: 0.92 }, { t: ti + 0.35, x: 880, y: 1290, z: 1.45, ease: E.out }, { t: ti + 2.6, x: 940, y: 1295, z: 1.52 }], lt);
    const qi = E.out(clamp((t - at('L0:متجمد') + 0.15) / 0.6)), cx = lerp(-520, 760, E.out(clamp(lt / Math.max(1, ti + 1.5))));
    world(c, k0, lt, { ice: 0.15 + 0.85 * qi, draw: () => car(cx, GROUND, 0.42, { rot: ROT(lt) * (1 - 0.5 * clamp(lt / 3)) }) });
    icyAir(lt, 0.6); film(lt, false); scrim(0.75);
    const [rx, ry] = proj(c, -200, GROUND + 110), [bx, by] = proj(c, 1000, GROUND + 160);
    return (t < at('L0:الجسر') ? label(clamp(rx, 200, 860), clamp(ry, 640, 1680), 'الشارع', C.good, (t - at('L0:عادي')) / 0.4, 'c') : '')
      + label(clamp(bx, 200, 820), clamp(by, 640, 1650), 'الجسر', C.cool, (t - at('L0:متجمد')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 2. the sky: the polar wave sweeping over the city; frost spreads on the bridge
  function sky(lt, t) {
    const th = at('L1:حذرت') - at('L1'), tj = at('L1:والجسور') - at('L1');
    const k0 = { x: 700, y: 1250, z: 0.9 }, c = camera([k0, { t: Math.max(0.7, th + 0.2), x: 820, y: 640, z: 0.7 }, { t: Math.max(th + 1.2, tj - 0.5), x: 860, y: 760, z: 0.62 }, { t: tj + 0.4, x: 760, y: 1240, z: 0.6 }, { t: tj + 2.4, x: 740, y: 1250, z: 0.63 }], lt);
    const qw = E.out(clamp((t - at('L1') + 0.2) / 1.2)), qj = E.out(clamp((t - at('L1:تجمد') + 0.2) / 1.2));
    world(c, k0, lt, { ice: 0.25 + 0.75 * qj, draw: () => car(-60, GROUND, 0.42, { rot: ROT(lt) }) });
    withCam(camD(c, k0, 0.5), () => add(() => { for (let k = 0; k < 7; k++) { const ph = lt * (0.5 + k * 0.07) + k; ctx.strokeStyle = `rgba(127,224,255,${0.12 * qw})`; ctx.lineWidth = 50 - k * 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, x = -500 + u * 2200 + ((ph * 300) % 400) - 200, y = 140 + k * 140 + u * 460 + Math.sin(u * 6 + ph) * 50; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }));
    icyAir(lt, 0.6 + 0.4 * qw, 9); film(lt, false); scrim(0.75);
    return rise((t - at('L1:حذرت')) / 0.4, card(C.cool, ICON.warn, 'تحذير الأنواء الجوية'), center(640))
      + rise((t - at('L1:تجمد')) / 0.4, card(C.cool, BRIDGE, 'انجماد على الطرق والجسور'), center(1560));
  }
  // ---------------------------------------------------------------- 3. the road cut open: it lies on the ground, warmth rises from below
  function section(lt, o) { // a cutaway slab, centred on x 540; o.bridge: the slab floats in the air
    const top = 900, br = o.bridge, slabB = br ? 1080 : 1000;
    // the air above (cold) and, for the road, the ground below
    const ag = ctx.createLinearGradient(0, 0, 0, top); ag.addColorStop(0, '#0C1430'); ag.addColorStop(1, '#2A3A64'); ctx.fillStyle = ag; ctx.fillRect(-600, -400, 2280, top + 400);
    if (!br) { const sg = ctx.createLinearGradient(0, slabB, 0, 2400); sg.addColorStop(0, '#5A4030'); sg.addColorStop(1, '#2A1C14'); ctx.fillStyle = sg; ctx.fillRect(-600, slabB, 2280, 1600);
      const r = rng(5); for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(${90 + r() * 40 | 0},${64 + r() * 30 | 0},${44 + r() * 20 | 0},.8)`; ctx.beginPath(); ctx.ellipse(-560 + r() * 2200, slabB + 40 + r() * 1300, 10 + r() * 26, 7 + r() * 14, r() * 3, 0, TAU); ctx.fill(); }
      add(() => glow(540, slabB + 520, 900, 'rgba(255,162,67,A)', 0.28 * (o.warm || 0))); }
    else { const bg = ctx.createLinearGradient(0, slabB, 0, 2400); bg.addColorStop(0, '#22305A'); bg.addColorStop(1, '#0A1024'); ctx.fillStyle = bg; ctx.fillRect(-600, slabB, 2280, 1600);
      ctx.fillStyle = '#15203A'; ctx.fillRect(-600, 1760, 2280, 700); add(() => { for (let j = 0; j < 8; j++) { ctx.fillStyle = `rgba(160,190,230,${0.1 - j * 0.01})`; ctx.fillRect(-600, 1770 + j * 30, 2280, 4); } }); // the river far below
      ctx.fillStyle = '#3A3E4A'; ctx.fillRect(140, slabB, 120, 700); ctx.fillRect(820, slabB, 120, 700); }
    // the slab: asphalt on top, then the base (road) or the concrete deck (bridge)
    const sw0 = -600, sw = 2280;
    ctx.fillStyle = '#1C1F26'; ctx.fillRect(sw0, top, sw, 40); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(sw0, top, sw, 4);
    if (!br) { ctx.fillStyle = '#4A4440'; ctx.fillRect(sw0, top + 40, sw, slabB - top - 40); const r = rng(9); for (let i = 0; i < 140; i++) { ctx.fillStyle = `rgba(150,140,130,${0.4 + r() * 0.4})`; ctx.beginPath(); ctx.arc(sw0 + r() * sw, top + 46 + r() * (slabB - top - 52), 3 + r() * 6, 0, TAU); ctx.fill(); } }
    else { const cg = ctx.createLinearGradient(0, top + 40, 0, slabB); cg.addColorStop(0, '#6A6F7C'); cg.addColorStop(1, '#4A4F5C'); ctx.fillStyle = cg; ctx.fillRect(sw0, top + 40, sw, slabB - top - 40); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4; for (let x = -560; x < 1700; x += 120) { ctx.beginPath(); ctx.moveTo(x, top + 50); ctx.lineTo(x, slabB - 6); ctx.stroke(); } }
    // cold arrows press on the top; on a bridge also on the underside; heat dots leave the slab
    const cold = o.cold || 0, r = rng(31);
    const arrow = (x, y, dir, a) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, dir); ctx.strokeStyle = `rgba(127,224,255,${a})`; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, -24); ctx.moveTo(-30, -60); ctx.lineTo(0, -24); ctx.lineTo(30, -60); ctx.stroke(); ctx.restore(); };
    for (let k = 0; k < 5; k++) { const x = 60 + k * 240, bob = Math.sin(lt * 3 + k) * 12; arrow(x, top - 10 + bob, 1, 0.8 * cold); if (br) arrow(x + 120, slabB + 14 - bob, -1, 0.8 * (o.under || 0)); }
    if (!br) { const wm = o.warm || 0; for (let k = 0; k < 4; k++) { const x = 180 + k * 240; for (let j = 0; j < 3; j++) { const u = ((lt * 0.6 + j / 3 + k * 0.17) % 1), y = lerp(1700, slabB + 20, u); ctx.save(); ctx.globalAlpha = wm * Math.sin(Math.PI * u); ctx.strokeStyle = C.heat; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + 90); ctx.lineTo(x, y); ctx.moveTo(x - 28, y + 34); ctx.lineTo(x, y); ctx.lineTo(x + 28, y + 34); ctx.stroke(); ctx.restore(); } }
      add(() => { for (let i = 0; i < 18; i++) { const x = -200 + r() * 1500; glow(x, top + 40 + r() * 50, 60, 'rgba(255,162,67,A)', 0.35 * wm); } }); }
    else { const lv = o.lose || 0; add(() => { for (let i = 0; i < 26; i++) { const x = -300 + r() * 1700, up = r() < 0.5, u = ((lt * 0.5 + r()) % 1); glow(x, up ? top - u * 200 : slabB + u * 200, 30, 'rgba(255,162,67,A)', 0.5 * lv * (1 - u)); } }); }
    if (o.frost > 0) sparkles(-500, 1600, top, o.frost, 77, lt, 120, 8);
  }
  function roadCut(lt, t) {
    const tg = at('L2:الأرض') - at('L2'), tw = at('L2:تدفيه') - at('L2');
    const k0 = { x: 540, y: 820, z: 1.35 }, c = camera([k0, { t: Math.max(0.6, tg), x: 540, y: 1080, z: 1.05 }, { t: Math.max(tg + 0.9, tw), x: 500, y: 1260, z: 0.95 }, { t: tw + 0.6, x: 540, y: 1040, z: 1.02 }, { t: tw + 2.4, x: 560, y: 1020, z: 1.05 }], lt);
    const qw = E.out(clamp((t - at('L2:الأرض') + 0.2) / 0.8));
    withCam(c, () => { section(lt, { warm: qw, cold: 0.7 }); car(400, 900, 0.62, { rot: 0 }); });
    film(lt, true); scrim(0.75);
    const [, sy] = proj(c, 0, 1500), [, ry] = proj(c, 0, 960);
    return label(540, clamp(ry, 640, 1500), 'الشارع', C.good, (t - at('L2') - 0.3) / 0.4, 'c') + label(540, clamp(sy, 1200, 1640), 'دفء الأرض', C.heat, (t - at('L2:تدفيه')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 4. the bridge deck cut open: air above and below, cold from both sides
  function deckCut(lt, t) {
    const tb = at('L3:بالهوى') - at('L3'), tj = at('L3:تحت') - at('L3');
    const k0 = { x: 540, y: 1040, z: 1.05 }, c = camera([k0, { t: Math.max(0.6, tb), x: 540, y: 1180, z: 0.82 }, { t: Math.max(tb + 0.9, tj - 0.2), x: 600, y: 1200, z: 0.8 }, { t: tj + 0.4, x: 540, y: 1100, z: 0.92, ease: E.out }, { t: tj + 2.4, x: 520, y: 1100, z: 0.95 }], lt);
    const qa = E.out(clamp((t - at('L3:بالهوى') + 0.2) / 0.6)), qj = E.out(clamp((t - at('L3:تحت') + 0.2) / 0.6));
    withCam(c, () => { section(lt, { bridge: true, cold: 0.5 + 0.5 * qj, under: qj, lose: qj }); car(400, 900, 0.62, { rot: 0 }); });
    icyAir(lt, 0.4 + 0.4 * qa, 13); film(lt, false); scrim(0.75);
    const [, gy] = proj(c, 0, 1300), [, hy] = proj(c, 0, 1560);
    return (t < at('L3:تحت') - 0.1 ? label(540, clamp(gy, 1060, 1600), 'هوى تحت الجسر', C.cool, (t - at('L3:بالهوى')) / 0.4, 'c') : '')
      + label(540, clamp(hy, 1200, 1640), 'برد من الجهتين', C.cool, (t - at('L3:تحت')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 5. split screen: road (right) vs bridge (left); the bridge falls below 0 first, frost spreads
  function thermo(x, y0, y1, lv, col) { // lv 0..1 of the tube (0 = bottom)
    ctx.fillStyle = 'rgba(0,0,0,.4)'; rr(ctx, x - 44, y0 - 40, 100, y1 - y0 + 150, 50); ctx.fill();
    ctx.fillStyle = '#E8ECF4'; rr(ctx, x - 50, y0 - 46, 100, y1 - y0 + 150, 50); ctx.fill(); ctx.fillStyle = '#C8D0DC'; rr(ctx, x - 12, y0 - 20, 24, y1 - y0 + 40, 12); ctx.fill();
    ctx.fillStyle = '#3A3F4C'; ctx.fillRect(x - 8, y1 + 90, 16, 1380 - (y1 + 90)); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(x, 1380, 50, 8, 0, 0, TAU); ctx.fill();
    const ly = lerp(y1, y0, lv); ctx.fillStyle = col; rr(ctx, x - 8, ly, 16, y1 + 30 - ly, 8); ctx.fill(); ctx.beginPath(); ctx.arc(x, y1 + 56, 38, 0, TAU); ctx.fill();
    add(() => glow(x, y1 + 56, 130, col === C.cool ? 'rgba(127,224,255,A)' : 'rgba(255,162,67,A)', 0.45)); }
  function compare(lt, t) {
    const ta = at('L4:أسرع') - at('L4'), tf = at('L4:ويتجمد') - at('L4');
    const k0 = { x: 600, y: 980, z: 0.98 }, c = camera([k0, { t: Math.max(0.6, ta), x: 520, y: 990, z: 1.02 }, { t: Math.max(ta + 0.8, tf - 0.1), x: 470, y: 1000, z: 1.04 }, { t: tf + 0.5, x: 440, y: 1060, z: 1.1, ease: E.out }, { t: tf + 2.4, x: 435, y: 1062, z: 1.12 }], lt);
    const qa = E.inout(clamp((t - at('L4') + 0.1) / Math.max(1, ta + 0.6))), qf = E.out(clamp((t - at('L4:ويتجمد') + 0.1) / 1.0));
    ctx.fillStyle = '#08091A'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the right half: road on the ground, warm tint
      ctx.save(); ctx.beginPath(); ctx.rect(545, -400, 1200, 2800); ctx.clip();
      const rg = ctx.createLinearGradient(0, 600, 0, 1700); rg.addColorStop(0, '#1E2440'); rg.addColorStop(1, '#3A2A2A'); ctx.fillStyle = rg; ctx.fillRect(545, -400, 1200, 2800);
      ctx.fillStyle = '#1C1F26'; ctx.fillRect(545, 1380, 1200, 40); const sg = ctx.createLinearGradient(0, 1420, 0, 2200); sg.addColorStop(0, '#5A4030'); sg.addColorStop(1, '#2A1C14'); ctx.fillStyle = sg; ctx.fillRect(545, 1420, 1200, 900);
      add(() => glow(810, 1600, 380, 'rgba(255,162,67,A)', 0.25)); thermo(810, 800, 1180, lerp(0.62, 0.5, qa), C.heat); ctx.restore();
      // the left half: the bridge deck in the air, cold tint, frost
      ctx.save(); ctx.beginPath(); ctx.rect(-600, -400, 1135, 2800); ctx.clip();
      const bg = ctx.createLinearGradient(0, 600, 0, 1700); bg.addColorStop(0, '#0E1636'); bg.addColorStop(1, '#16244A'); ctx.fillStyle = bg; ctx.fillRect(-600, -400, 1135, 2800);
      ctx.fillStyle = '#1C1F26'; ctx.fillRect(-600, 1380, 1135, 40); ctx.fillStyle = '#5A5F6C'; ctx.fillRect(-600, 1420, 1135, 70); ctx.fillStyle = '#3A3E4A'; ctx.fillRect(160, 1490, 90, 900);
      ctx.fillStyle = '#15203A'; ctx.fillRect(-600, 1900, 1135, 600);
      if (qf > 0) { add(() => { ctx.fillStyle = `rgba(127,224,255,${0.45 * qf})`; ctx.fillRect(-600, 1374, 1135 * qf + 0.1, 8); }); sparkles(-560, -560 + 1095 * qf, 1378, qf, 91, lt, 70, 10); }
      thermo(270, 800, 1180, lerp(0.62, 0.18, qa), qa > 0.6 ? C.cool : '#FF8A6A');
      // the 0 mark on the bridge thermometer
      ctx.fillStyle = C.cool; ctx.fillRect(330, lerp(1180, 800, 0.36) - 4, 50, 8); ctx.font = '900 46px Rubik'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('0°', 392, lerp(1180, 800, 0.36));
      ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(535, -400, 10, 2800);
    });
    icyAir(lt, 0.5, 17); film(lt, false); scrim(0.75);
    const [lx, ly] = proj(c, 270, 640), [rx] = proj(c, 810, 640);
    return label(clamp(rx, 640, 900), clamp(ly, 570, 700), 'الشارع', C.heat, (t - at('L4') - 0.1) / 0.4, 'c') + label(clamp(lx, 160, 440), clamp(ly, 570, 700), 'الجسر', C.cool, (t - at('L4') - 0.25) / 0.4, 'c')
      + label(540, 1620, 'الجسر يتجمد أول', C.cool, (t - at('L4:ويتجمد')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 6. macro on the deck: clear ice over black asphalt; it looks wet. "black ice"
  function macro(lt, t) {
    const ts = at('L5:شفاف') - at('L5'), tw = at('L5:مبلول') - at('L5'), tb = at('L6:الأسود') - at('L5');
    const k0 = { x: 300, y: 1100, z: 1.0 }, c = camera([k0, { t: Math.max(0.7, ts), x: 520, y: 1140, z: 1.12 }, { t: Math.max(ts + 1, tw), x: 700, y: 1160, z: 1.2 }, { t: Math.max(tw + 0.8, tb - 0.3), x: 640, y: 1060, z: 1.05 }, { t: tb + 0.4, x: 600, y: 1000, z: 0.95, ease: E.out }, { t: tb + 2.6, x: 590, y: 990, z: 0.93 }], lt);
    const qs = E.out(clamp((t - at('L5:شفاف') + 0.15) / 0.5)), qw = E.out(clamp((t - at('L5:مبلول') + 0.15) / 0.5)), qb = E.out(clamp((t - at('L6:الأسود') + 0.2) / 0.5));
    // far: blurred lamps of the bridge (bokeh) over the dawn sky
    const sg = ctx.createLinearGradient(0, 0, 0, 1100); sg.addColorStop(0, '#0A1024'); sg.addColorStop(1, '#3A4670'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { add(() => { for (let k = 0; k < 9; k++) { const x = -300 + k * 220; glow(x, 860 - k * 6, 70, 'rgba(255,200,130,A)', 0.6); glow(x, 860 - k * 6, 20, 'rgba(255,240,210,A)', 0.8); } }); ctx.fillStyle = '#2A2E3A'; ctx.fillRect(-1000, 900, 3200, 40); });
    withCam(c, () => {
      ctx.fillStyle = '#22252E'; ctx.fillRect(-1200, 920, 3600, 90); ctx.fillStyle = '#4A4F5C'; ctx.fillRect(-1200, 920, 3600, 8);
      // the deck surface in perspective: asphalt grain, then the ice sheet over it
      ctx.save(); ctx.beginPath(); ctx.moveTo(-1200, 1000); ctx.lineTo(2400, 1000); ctx.lineTo(2400, 2600); ctx.lineTo(-1200, 2600); ctx.closePath(); ctx.clip();
      ctx.drawImage(GRAIN, -1200, 1000, 3600, 1600);
      const ig = ctx.createLinearGradient(0, 1000, 0, 2000); ig.addColorStop(0, 'rgba(180,220,255,.22)'); ig.addColorStop(1, 'rgba(180,220,255,.05)'); ctx.fillStyle = ig; ctx.fillRect(-1200, 1000, 3600, 1600);
      add(() => { glow(700, 1080, 520, 'rgba(255,200,130,A)', 0.35); for (let k = 0; k < 6; k++) { ctx.fillStyle = `rgba(255,220,170,${0.18 - k * 0.025})`; ctx.fillRect(600 - k * 20, 1010 + k * 60, 200 + k * 40, 14); } // the lamp's reflection on the glassy ice
        for (let k = 0; k < 5; k++) { ctx.strokeStyle = 'rgba(220,240,255,.18)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-300 + k * 380, 1300 + k * 40); ctx.lineTo(-100 + k * 380, 1240 + k * 40); ctx.stroke(); } });
      ctx.restore();
      // the ice edge: a cut through the sheet showing its thickness (glows cool at "شفاف")
      if (qs > 0) { ctx.save(); ctx.globalAlpha = qs; ctx.fillStyle = 'rgba(160,225,255,.25)'; ctx.fillRect(-1200, 1460, 3600, 36); add(() => { ctx.strokeStyle = C.cool; ctx.lineWidth = 6; ctx.shadowColor = C.cool; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(-1200, 1460); ctx.lineTo(2400, 1460); ctx.stroke(); }); ctx.restore(); }
      sparkles(-800, 2000, 1458, 0.5 + 0.5 * qs, 99, lt, 60, 400);
      // a tyre rolling in from the left, its tread just above the ice
      const tx = lerp(-420, 260, E.inout(clamp(lt / 4))) - 900 * E.inout(clamp((t - at('L6') + 0.2) / 1.0)); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.filter = 'blur(16px)'; ctx.beginPath(); ctx.ellipse(tx, 1462, 300, 30, 0, 0, TAU); ctx.fill(); ctx.filter = 'none'; ctx.fillStyle = '#0A0A0E'; ctx.beginPath(); ctx.arc(tx, 1160, 300, 0, TAU); ctx.fill(); ctx.fillStyle = '#16161C'; ctx.beginPath(); ctx.arc(tx, 1160, 260, 0, TAU); ctx.fill(); ctx.fillStyle = '#7A808C'; ctx.beginPath(); ctx.arc(tx, 1160, 160, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#3A3E48'; ctx.lineWidth = 26; for (let k = 0; k < 5; k++) { const a = lt * 1.6 + k * TAU / 5; ctx.beginPath(); ctx.moveTo(tx + Math.cos(a) * 40, 1160 + Math.sin(a) * 40); ctx.lineTo(tx + Math.cos(a) * 150, 1160 + Math.sin(a) * 150); ctx.stroke(); }
    });
    if (qb > 0) dim(0.55 * qb);
    film(lt, false); scrim(0.75);
    return (t < at('L6') - 0.1 ? label(560, 1560, 'شفاف', C.cool, (t - at('L5:شفاف')) / 0.4, 'c') + label(560, 1660, 'يبين بس مبلول', C.water, (t - at('L5:مبلول')) / 0.4, 'c') : '')
      + rise((t - at('L6:الأسود') + 0.1) / 0.45, big('الجليد الأسود', C.cool, 130), 'position:absolute;left:0;right:0;top:860px');
  }
  // ---------------------------------------------------------------- 7. the car brakes on the iced deck and slides; ×10 stopping distance
  function slide(lt, t) {
    const tn = at('L7:10') - at('L7');
    const qn = clamp((t - at('L7:أطول') + 0.2) / Math.max(0.6, at('L7:10') - at('L7:أطول') + 0.3)), n = Math.max(1, Math.round(1 + 9 * E.expo(qn)));
    const sx = lerp(900, 1900, E.out(clamp(lt / Math.max(1.5, tn + 0.8))));
    const k0 = { x: 900, y: 1150, z: 0.85 }, c = camera([k0, { t: Math.max(0.8, tn * 0.5), x: 1300, y: 1100, z: 0.9 }, { t: Math.max(1.4, tn), x: 1750, y: 1060, z: 0.8 }, { t: tn + 2.4, x: 1800, y: 1050, z: 0.78 }], lt);
    world(c, k0, lt, { ice: 1, draw: () => { ctx.strokeStyle = 'rgba(20,20,26,.5)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(900, GROUND - 2); ctx.lineTo(sx - 120, GROUND - 2); ctx.stroke(); car(sx, GROUND, 0.42, { brake: 1, rot: 0, tilt: Math.sin(lt * 5) * 0.012 }); } });
    dim(0.62 * clamp((t - at('L7:أطول') + 0.4) / 0.6)); film(lt, false); scrim(0.75);
    const bars = `<div style="position:absolute;left:150px;right:150px;top:1440px;direction:rtl">
      <div style="display:flex;align-items:center;gap:18px;margin-bottom:34px"><div style="width:180px;font-weight:800;font-size:42px;color:${C.good};white-space:nowrap">جاف</div><div style="height:34px;width:${66}px;border-radius:17px;background:${C.good};box-shadow:0 0 24px ${C.good}88"></div></div>
      <div style="display:flex;align-items:center;gap:18px"><div style="width:180px;font-weight:800;font-size:42px;color:${C.bad};white-space:nowrap">جليد</div><div style="height:34px;width:${Math.round(66 * n)}px;border-radius:17px;background:${C.bad};box-shadow:0 0 24px ${C.bad}88"></div></div></div>`;
    return rise((t - at('L7:أطول') + 0.2) / 0.4, big(num('×' + n), C.bad, 230), 'position:absolute;left:0;right:0;top:590px')
      + label(540, 900, 'مسافة التوقف', '#FFFFFF', (t - at('L7:أطول')) / 0.4, 'c') + rise((t - at('L7:أطول') + 0.1) / 0.4, bars);
  }
  // ---------------------------------------------------------------- 8. the approach: the speed gauge falls before the bridge; tips
  function gauge(cx, cy, r, v, col) { ctx.save(); ctx.lineCap = 'round'; { const dg = ctx.createLinearGradient(0, cy - r - 70, 0, cy + 70); dg.addColorStop(0, 'rgba(14,16,22,0)'); dg.addColorStop(0.25, 'rgba(14,16,22,.96)'); dg.addColorStop(1, '#0A0B10'); ctx.fillStyle = dg; ctx.fillRect(0, cy - r - 70, W, r + 150); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(0, cy + 72, W, 4); } ctx.fillStyle = 'rgba(8,10,16,.88)'; ctx.beginPath(); ctx.arc(cx, cy, r + 30, Math.PI, 0); ctx.lineTo(cx + r + 30, cy + 40); ctx.lineTo(cx - r - 30, cy + 40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 0); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI + Math.PI * v); ctx.stroke();
    for (let k = 0; k <= 8; k++) { const a = Math.PI + k * Math.PI / 8; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (r - 34), cy + Math.sin(a) * (r - 34)); ctx.lineTo(cx + Math.cos(a) * (r - 56), cy + Math.sin(a) * (r - 56)); ctx.stroke(); }
    const a = Math.PI + Math.PI * v; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * (r - 40), cy + Math.sin(a) * (r - 40)); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 16, 0, TAU); ctx.fill(); ctx.restore(); }
  function approach(lt, t) {
    const ts = at('L8:خفف') - at('L8'), tf = at('L8:فجأة') - at('L8');
    const qs = E.inout(clamp((t - at('L8:خفف') + 0.1) / 1.4)), cx = lerp(-900, -120, E.out(clamp(lt / Math.max(1.5, tf + 1.2)))) ;
    const k0 = { x: -500, y: 1220, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, ts), x: -300, y: 1250, z: 0.95 }, { t: Math.max(ts + 1, tf - 0.2), x: -60, y: 1250, z: 1.0 }, { t: tf + 0.4, x: 60, y: 1260, z: 1.12, ease: E.out }, { t: tf + 2.4, x: 70, y: 1262, z: 1.14 }], lt);
    world(c, k0, lt, { ice: 0.9, draw: () => car(cx, GROUND, 0.42, { rot: ROT(lt) * (1 - 0.7 * qs), brake: qs > 0 && qs < 1 ? 0.6 : 0 }) });
    icyAir(lt, 0.5, 21); film(lt, false); scrim(0.75);
    gauge(540, 1310, 160, lerp(0.72, 0.3, qs), qs > 0.5 ? C.good : C.gold);
    return rise((t - at('L8:خفف')) / 0.4, card(C.good, SLOW, 'خفف قبل الجسر'), center(1440)) + rise((t - at('L8:فجأة')) / 0.4, card(C.bad, ICON.warn, 'لا توقف فجأة عليه'), center(1580));
  }
  // ---------------------------------------------------------------- 9. sunrise: two cars cross with a long gap; early morning
  function gap(lt, t) {
    const tm = at('L9:مسافة') - at('L9'), tp = at('L9:الصبح') - at('L9');
    const sun = E.out(clamp((t - at('L9') + 0.3) / 2.5)), lead = lerp(1500, 2100, clamp(lt / 6)), back = lead - 900;
    const k0 = { x: 1100, y: 1240, z: 0.62 }, c = camera([k0, { t: Math.max(0.6, tm + 0.3), x: 1050, y: 1260, z: 0.7 }, { t: Math.max(tm + 1.2, tp - 0.3), x: 1300, y: 1220, z: 0.66 }, { t: tp + 0.5, x: 1500, y: 1120, z: 0.55, ease: E.out }, { t: tp + 2.4, x: 1520, y: 1110, z: 0.54 }], lt);
    const qm = E.out(clamp((t - at('L9:مسافة') + 0.1) / 0.6));
    world(c, k0, lt, { ice: 0.7, sun, lit: 1 - 0.6 * sun, draw: () => { car(lead, GROUND, 0.42, { col: 'white', rot: ROT(lt) * 0.6, sticker: false }); car(back, GROUND, 0.42, { rot: ROT(lt) * 0.6 });
      if (qm > 0) { ctx.save(); ctx.globalAlpha = qm; ctx.strokeStyle = C.good; ctx.lineWidth = 10; ctx.lineCap = 'round'; const y = GROUND + 150, x0 = back + 200, x1 = lerp(x0, lead - 200, qm); ctx.beginPath(); ctx.moveTo(x0, y - 30); ctx.lineTo(x0, y + 30); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.moveTo(x1, y - 30); ctx.lineTo(x1, y + 30); ctx.stroke(); ctx.restore(); } } });
    film(lt, true); scrim(0.75);
    const [gx, gy] = proj(c, back + 450, GROUND + 260);
    return label(clamp(gx, 260, 820), clamp(gy, 640, 1500), 'مسافة طويلة', C.good, (t - at('L9:مسافة')) / 0.4, 'c') + rise((t - at('L9:الصبح')) / 0.4, card(C.light, ICON.clock, 'انتبه أول الصبح'), center(1580));
  }
  // ---------------------------------------------------------------- 10. the whole bridge at sunrise, end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10'), ty = at('L10:يسوق') - at('L10');
    const k0 = { x: 900, y: 1240, z: 0.75 }, c = camera([k0, { t: Math.max(0.6, ty), x: 1000, y: 1220, z: 0.66 }, { t: Math.max(ty + 0.6, tk - 0.2), x: 1150, y: 1180, z: 0.56 }, { t: tk + 3, x: 1250, y: 1160, z: 0.5 }], lt);
    world(c, k0, lt, { ice: 0.5, sun: 1, lit: 0.4, draw: () => car(lerp(700, 1800, clamp(lt / 6)), GROUND, 0.42, { rot: ROT(lt) * 0.6 }) });
    dim(clamp((t - at('L10:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, true); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipU' }, draw: sky },
    { from: 'L2', enter: { type: 'zoom', x: 300, y: 1300 }, draw: roadCut },
    { from: 'L3', enter: { type: 'morph' }, draw: deckCut },
    { from: 'L4', enter: { type: 'cut' }, draw: compare },
    { from: 'L5', enter: { type: 'iris', x: 270, y: 900, color: 'rgba(127,224,255,A)' }, draw: macro },
    { from: 'L7', enter: { type: 'dip' }, draw: slide },
    { from: 'L8', enter: { type: 'whipR' }, draw: approach },
    { from: 'L9', enter: { type: 'reveal', x: 900, y: 1300 }, draw: gap },
    { from: 'L10', enter: { type: 'pull', x: 540, y: 1100 }, draw: end }
  ];
})();
