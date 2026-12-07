// Reel: on a frost night farmers spray WATER on their crops. Water gives out heat as it freezes, so while the ice stays wet it
// stays at about 0 C and the leaf inside does not get colder (OSU Ohioline HYG-1262: "while this water freezing process occurs, it
// releases heat that protects the plants", "the sprinklers must be left on all the time until the temperatures rise"; MSU
// Extension: "the ice temperature will stay at 32 F", "keep it running until the ice starts to melt on its own"). Radiation frost
// comes on clear, calm nights when the ground loses heat to the sky (Colorado State Extension; MSU Extension; NWS).
// Home tips: water the soil a day or two before the cold, moist soil holds more heat and gives it back at night (UF/IFAS Leon Co.;
// MSU "Moist, weed-free soil retains more heat"); at night cover plants with cloth or a sheet, not plastic, let the cover reach the
// ground to trap the soil's heat (UF/IFAS; Univ. of Arizona Extension; Colorado State); uncover in the morning so the sun warms the
// soil again (Colorado State; Univ. of Arizona).
// Trend: Iraq's meteorological authority, 5 Dec 2026 (Shafaq News): first polar wave from 8 Dec, ground frost likely, protect crops.
// Worlds: a farm at night, sprinklers over rows of plants, the leaves turn to ice → whipU: the sky, the polar wave → dip: a clear
// still night, the ground's heat leaving to the sky → zoom: a drop on a leaf freezes and glows with released heat → morph: the leaf
// inside its ice shell, a thermometer at 0 → cut: the sprinkler stops, warning → whipR: a home courtyard, a hose waters the soil →
// iris: the soil cut open, wet soil holding warmth → reveal: a cloth sheet falls over the bed to the ground → whipL: morning, the
// sheet lifts off, the sun warms the soil → pull: the farm at dawn, end card.
// Kreti: a sign on the farm's pump box, a sticker on the courtyard tap box, the end card. No people: the plants are the heroes.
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
  const LEAF = 'M5 19 C5 10 11 4 20 4 C20 13 14 19 5 19 Z M5 19 L14 10';
  const CLOTH = 'M3 18 C6 8 18 8 21 18 Z M3 18 H21 M8 12 L7 18 M12 10 V18 M16 12 L17 18';
  const CAN = 'M5 9 H15 V19 H5 Z M15 11 L21 6 M5 11 C2 11 2 15 5 15';
  const STOP = 'M8 3 H16 L21 8 V16 L16 21 H8 L3 16 V8 Z M8 12 H16';

  const GROUND = 1420;
  // ---------------------------------------------------------------- the night sky: stars, the moon, a palm and village skyline
  const SKY = layer(3000, 1600, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1600); sg.addColorStop(0, '#03050E'); sg.addColorStop(0.6, '#0C1430'); sg.addColorStop(1, '#22305A'); g.fillStyle = sg; g.fillRect(0, 0, 3000, 1600);
    const r = rng(19); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(230,240,255,${0.25 + r() * 0.65})`; const s = r() < 0.12 ? 4 : 2; g.fillRect(r() * 3000, r() * 1200, s, s); }
    const mg = g.createRadialGradient(2000, 300, 0, 2000, 300, 260); mg.addColorStop(0, 'rgba(210,230,255,.35)'); mg.addColorStop(1, 'rgba(210,230,255,0)'); g.fillStyle = mg; g.fillRect(1740, 40, 520, 520);
    g.fillStyle = '#E8F0FF'; g.beginPath(); g.arc(2000, 300, 58, 0, TAU); g.fill();
    g.fillStyle = '#070A16'; const rb = rng(33); let x = -40; while (x < 3040) { const w = 80 + rb() * 160, h = 30 + rb() * 90; if (rb() < 0.35) { g.fillRect(x, 1600 - h, w, h); if (rb() < 0.5) { g.fillStyle = 'rgba(255,200,130,.5)'; g.fillRect(x + 10 + rb() * (w - 30), 1600 - h + 12, 10, 12); g.fillStyle = '#070A16'; } } x += w + rb() * 80; }
    for (let k = 0; k < 14; k++) { const px = 80 + k * 215 + rb() * 60, ph = 220 + rb() * 220; g.strokeStyle = '#070A16'; g.lineWidth = 12; g.beginPath(); g.moveTo(px, 1600); g.quadraticCurveTo(px + 14, 1600 - ph / 2, px + 4, 1600 - ph); g.stroke(); for (let j = 0; j < 7; j++) { const a = -Math.PI / 2 + (j - 3) * 0.45; g.beginPath(); g.ellipse(px + 4 + Math.cos(a) * 48, 1600 - ph + 22 + Math.sin(a) * 20, 56, 11, a, 0, TAU); g.fill(); } }
  });
  const SOIL = layer(1400, 700, g => { const sg = g.createLinearGradient(0, 0, 0, 700); sg.addColorStop(0, '#3A2A20'); sg.addColorStop(1, '#1A120C'); g.fillStyle = sg; g.fillRect(0, 0, 1400, 700); const r = rng(8); for (let i = 0; i < 900; i++) { const v = r(); g.fillStyle = `rgba(${80 + v * 50 | 0},${58 + v * 34 | 0},${40 + v * 20 | 0},.7)`; g.beginPath(); g.ellipse(r() * 1400, r() * 700, 3 + r() * 9, 2 + r() * 6, r() * 3, 0, TAU); g.fill(); } });

  function sparkles(x0, x1, y0, y1, a, seed, lt, n = 40) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()), tw = 0.5 + 0.5 * Math.sin(lt * (3 + r() * 4) + i); ctx.fillStyle = `rgba(220,245,255,${a * tw * 0.9})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); if (r() < 0.25) { ctx.fillRect(x - 7 * tw, y - 1, 14 * tw, 2); ctx.fillRect(x - 1, y - 7 * tw, 2, 14 * tw); } } }); }
  function icyAir(lt, a, seed = 5) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < 50; i++) { const sp = 20 + r() * 40, x = (r() * W + Math.sin(lt * 0.6 + i) * 30 + lt * 14) % W, y = (r() * H + lt * sp) % H; ctx.fillStyle = `rgba(210,235,255,${(0.12 + r() * 0.25) * a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2, 0, TAU); ctx.fill(); } }); }

  // ---------------------------------------------------------------- a leaf (pointed oval with a midrib and veins); ice 0..1 coats it
  function leaf(x, y, len, ang, ice, col = '#3E9A4A') { ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const shape = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.45, -len * 0.32, len, 0); ctx.quadraticCurveTo(len * 0.45, len * 0.32, 0, 0); ctx.closePath(); };
    const g = ctx.createLinearGradient(0, -len * 0.3, 0, len * 0.3); g.addColorStop(0, col); g.addColorStop(1, '#1E5A2A'); ctx.fillStyle = g; shape(); ctx.fill();
    ctx.strokeStyle = 'rgba(200,240,190,.45)'; ctx.lineWidth = Math.max(1.5, len * 0.03); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * 0.92, 0); for (let k = 1; k < 4; k++) { const u = k / 4; ctx.moveTo(len * u, 0); ctx.lineTo(len * (u + 0.12), -len * 0.12); ctx.moveTo(len * u, 0); ctx.lineTo(len * (u + 0.12), len * 0.12); } ctx.stroke();
    if (ice > 0) { ctx.fillStyle = `rgba(200,236,255,${0.45 * ice})`; ctx.save(); ctx.scale(1.08, 1.25); shape(); ctx.fill(); ctx.restore(); ctx.strokeStyle = `rgba(235,250,255,${0.85 * ice})`; ctx.lineWidth = Math.max(2, len * 0.035); ctx.save(); ctx.scale(1.08, 1.25); shape(); ctx.stroke(); ctx.restore();
      ctx.fillStyle = `rgba(230,248,255,${0.8 * ice})`; for (const u of [0.35, 0.6, 0.85]) { ctx.beginPath(); ctx.moveTo(len * u - 5, len * 0.12); ctx.lineTo(len * u, len * 0.12 + len * 0.18 * ice); ctx.lineTo(len * u + 5, len * 0.12); ctx.fill(); } }
    ctx.restore(); }
  // a young vegetable plant: a stem and 6 leaves; s scale (height ~160 s)
  function plant(x, y, s, ice, seed, lt) { const r = rng(seed), sway = Math.sin(lt * 1.2 + seed) * 0.04 * (1 - ice);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 70 * s, 10 * s, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2E6A30'; ctx.lineWidth = 10 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 6 * s, y - 80 * s, x, y - 150 * s); ctx.stroke();
    for (let k = 0; k < 6; k++) { const side = k % 2 ? 1 : -1, yy = y - (30 + k * 22) * s, a = side > 0 ? -0.5 - r() * 0.3 : Math.PI + 0.5 + r() * 0.3; leaf(x, yy, (90 - k * 8) * s, a + sway, ice, k % 3 ? '#4AAA52' : '#3E9A4A'); }
    if (ice > 0) sparkles(x - 90 * s, x + 90 * s, y - 170 * s, y - 20 * s, ice, seed + 3, lt, 12); }
  // a sprinkler riser with a rotating head; o.on 0..1, o.ice
  function sprinkler(x, y, s, lt, on, seed) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#5A606C'; ctx.fillRect(-7, -300, 14, 300); ctx.fillStyle = '#8A909C'; rr(ctx, -16, -322, 32, 26, 6); ctx.fill(); const a = Math.sin(lt * 2.2 + seed) * 0.9; ctx.save(); ctx.translate(0, -314); ctx.rotate(a); ctx.fillStyle = '#B0B6C2'; rr(ctx, -4, -6, 50, 12, 5); ctx.fill(); ctx.restore();
    ctx.restore();
    if (on <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < 120; i++) { const u = (r() + lt * (0.7 + r() * 0.3)) % 1, dir = Math.sin(lt * 2.2 + seed + r() * 0.6) * 0.9 > 0 ? 1 : -1, sp = 300 + r() * 380; const px = x + dir * sp * u * s, py = y - 314 * s - (300 * u - 614 * u * u) * s; ctx.fillStyle = `rgba(170,220,255,${0.75 * on * (1 - 0.7 * u)})`; ctx.beginPath(); ctx.arc(px, py, 4 + r() * 4, 0, TAU); ctx.fill(); } }); }
  // the farm world: sky, far palms, a row of citrus trees, furrows of plants, two sprinklers, a pump box with the Kreti sign
  function farm(c, k0, lt, o = {}) { const ice = o.ice || 0, on = o.on === undefined ? 1 : o.on, dawn = o.dawn || 0;
    ctx.fillStyle = '#03050E'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.25), () => { ctx.drawImage(SKY, -1000, 0); if (dawn > 0) add(() => { glow(1700, 1600, 1000, 'rgba(255,180,120,A)', 0.4 * dawn); }); });
    withCam(camD(c, k0, 0.6), () => { // a row of citrus trees in the middle distance
      ctx.fillStyle = '#0A1A14'; ctx.fillRect(-1400, 1330, 4200, 200);
      for (let k = 0; k < 16; k++) { const x = -1300 + k * 260; ctx.fillStyle = '#0E2218'; ctx.fillRect(x - 8, 1260, 16, 80); ctx.fillStyle = '#123A24'; ctx.beginPath(); ctx.arc(x, 1230, 80, 0, TAU); ctx.arc(x - 50, 1260, 54, 0, TAU); ctx.arc(x + 50, 1260, 54, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,170,60,.5)'; for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.arc(x - 50 + ((j * 37 + k * 13) % 100), 1200 + ((j * 23 + k * 7) % 70), 8, 0, TAU); ctx.fill(); } if (ice > 0) sparkles(x - 100, x + 100, 1150, 1300, ice * 0.6, 200 + k, lt, 8); } });
    withCam(c, () => {
      ctx.drawImage(SOIL, -1600, GROUND - 40, 4200, 1400);
      // furrows: ridges running across, frost speckle on them
      for (let j = 0; j < 4; j++) { const y = GROUND + j * 120; ctx.fillStyle = 'rgba(70,50,36,.9)'; rr(ctx, -1600, y - 14, 4200, 34, 16); ctx.fill(); ctx.fillStyle = 'rgba(20,12,8,.5)'; ctx.fillRect(-1600, y + 20, 4200, 10); if (ice > 0) sparkles(-1400, 2400, y - 16, y + 4, ice * 0.7, 40 + j, lt, 60); }
      // the pump box with the Kreti sign, a pipe running along the field
      ctx.fillStyle = '#3A404C'; ctx.fillRect(-1600, GROUND - 6, 4200, 10);
      ctx.fillStyle = '#4A505C'; rr(ctx, -700, GROUND - 200, 220, 200, 10); ctx.fill(); ctx.fillStyle = '#2A2E38'; ctx.fillRect(-690, GROUND - 60, 200, 8); ctx.fillStyle = 'rgba(16,12,26,.92)'; rr(ctx, -650, GROUND - 180, 110, 110, 14); ctx.fill(); kreti(-595, GROUND - 125, 90, 1);
      for (const [sx, sd] of [[60, 3], [980, 7], [1900, 11]]) sprinkler(sx, GROUND, 1, lt, on, sd);
      for (let j = 0; j < 3; j++) for (let k = 0; k < 14; k++) { const x = -500 + k * 190 + (j % 2) * 95, y = GROUND + j * 120 - 10; if (Math.abs(x - 60) < 60 || Math.abs(x - 980) < 60) continue; plant(x, y, 0.9 + j * 0.15, ice, 300 + j * 20 + k, lt); }
      for (let k = 0; k < 9; k++) plant(-700 + k * 330, GROUND + 420, 1.8, ice, 900 + k, lt);
      if (o.draw) o.draw();
    }); }

  // ---------------------------------------------------------------- 1. hook: the field at night, sprinklers on; at "يتجمد" the leaves glaze with ice
  function hook(lt, t) {
    const tm = at('L0:مي') - at('L0'), ti = at('L0:يتجمد') - at('L0');
    const k0 = { x: 700, y: 1250, z: 0.72 }, c = camera([k0, { t: Math.max(0.7, tm), x: 820, y: 1300, z: 0.95 }, { t: ti + 0.35, x: 640, y: 1360, z: 1.5, ease: E.out }, { t: ti + 2.6, x: 615, y: 1365, z: 1.56 }], lt);
    const qi = E.out(clamp((t - at('L0:يتجمد') + 0.2) / 0.8));
    farm(c, k0, lt, { ice: 0.15 + 0.85 * qi });
    icyAir(lt, 0.7); film(lt, false); scrim(0.75);
    const [sx, sy] = proj(c, 980, GROUND - 420);
    return label(clamp(sx, 200, 860), clamp(sy, 640, 1650), 'مي', C.water, (t - at('L0:مي')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 2. the sky: the polar wave over the farm and the town
  function sky(lt, t) {
    const th = at('L1:الأنواء') - at('L1'), ts = at('L1:الصقيع') - at('L1');
    const k0 = { x: 615, y: 1365, z: 1.56 }, c = camera([k0, { t: Math.max(0.7, th), x: 700, y: 760, z: 0.75 }, { t: Math.max(th + 1, ts - 0.4), x: 760, y: 820, z: 0.7 }, { t: ts + 0.5, x: 700, y: 1260, z: 0.72 }, { t: ts + 2.4, x: 690, y: 1270, z: 0.74 }], lt);
    const qw = E.out(clamp((t - at('L1') + 0.2) / 1.2)), qs = E.out(clamp((t - at('L1:الصقيع') + 0.2) / 1.0));
    farm(c, k0, lt, { ice: 0.5 + 0.5 * qs });
    withCam(camD(c, k0, 0.45), () => add(() => { for (let k = 0; k < 7; k++) { const ph = lt * (0.5 + k * 0.07) + k; ctx.strokeStyle = `rgba(127,224,255,${0.12 * qw})`; ctx.lineWidth = 50 - k * 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, x = -500 + u * 2200 + ((ph * 300) % 400) - 200, y = 140 + k * 140 + u * 460 + Math.sin(u * 6 + ph) * 50; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }));
    icyAir(lt, 0.6 + 0.4 * qw, 9); film(lt, false); scrim(0.75);
    return rise((t - at('L1:الأنواء')) / 0.4, card(C.cool, ICON.warn, 'تحذير الأنواء الجوية'), center(640))
      + rise((t - at('L1:الصقيع')) / 0.4, card(C.cool, LEAF, 'صقيع على الزرع'), center(1580));
  }
  // ---------------------------------------------------------------- 3. a clear still night: the ground's warmth rises away to the sky
  function night(lt, t) {
    const tc = at('L2:الصافي') - at('L2'), th = at('L2:حرارتها') - at('L2');
    const k0 = { x: 900, y: 1100, z: 0.62 }, c = camera([k0, { t: Math.max(0.6, tc), x: 1000, y: 900, z: 0.6 }, { t: Math.max(tc + 1, th - 0.2), x: 900, y: 1150, z: 0.66 }, { t: th + 0.5, x: 760, y: 1300, z: 0.8, ease: E.out }, { t: th + 2.4, x: 740, y: 1310, z: 0.82 }], lt);
    const qh = E.out(clamp((t - at('L2:حرارتها') + 0.2) / 0.6));
    farm(c, k0, lt, { ice: 0.4, on: 0, draw: () => { // heat leaving the ground: amber wavy arrows rising and fading
      for (let k = 0; k < 9; k++) { const x = -300 + k * 300; for (let j = 0; j < 2; j++) { const u = ((lt * 0.35 + j / 2 + k * 0.13) % 1), y = lerp(GROUND - 40, 400, u); ctx.save(); ctx.globalAlpha = (0.25 + 0.75 * qh) * Math.sin(Math.PI * u) * 0.9; ctx.strokeStyle = C.heat; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 12; i++) { const yy = y + 160 - i * 14, xx = x + Math.sin(i * 0.9 + lt * 3) * 14; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 30, y + 30); ctx.lineTo(x, y - 6); ctx.lineTo(x + 30, y + 30); ctx.stroke(); ctx.restore(); } } } });
    film(lt, false); scrim(0.75);
    return (t < at('L2:حرارتها') - 0.1 ? label(540, 1600, 'ليل صافي وما بيه هوى', C.light, (t - at('L2:الصافي')) / 0.4, 'c') : label(540, 1600, 'الأرض تطلع حرارتها', C.heat, (t - at('L2:حرارتها')) / 0.4, 'c'));
  }
  // ---------------------------------------------------------------- 4. macro: a drop on a leaf freezes and gives out heat
  function bigLeaf(cx, cy, s, lt, ice) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); leaf(-560, 120, 1120, -0.12, ice, '#4AAA52'); ctx.restore(); }
  function drop(lt, t) {
    const tf = at('L3:يتجمد') - at('L3'), th = at('L3:حرارة') - at('L3');
    const k0 = { x: 540, y: 1100, z: 0.9 }, c = camera([k0, { t: Math.max(0.6, tf - 0.2), x: 560, y: 1060, z: 1.15 }, { t: tf + 0.4, x: 560, y: 1050, z: 1.3, ease: E.out }, { t: Math.max(tf + 1, th), x: 540, y: 1040, z: 1.22 }, { t: th + 2.4, x: 520, y: 1030, z: 1.12 }], lt);
    const qf = E.out(clamp((t - at('L3:يتجمد') + 0.1) / 0.7)), qh = clamp((t - at('L3:حرارة') + 0.3) / 0.4);
    const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1200); bg.addColorStop(0, '#12203E'); bg.addColorStop(1, '#03050E'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => add(() => { for (let k = 0; k < 8; k++) glow(80 + k * 140, 640 + (k % 3) * 90, 60, 'rgba(160,215,255,A)', 0.25); }));
    withCam(c, () => {
      bigLeaf(540, 1100, 1, lt, 0.2 * qf);
      // the drop sitting on the leaf: liquid (blue, round) then crystal (faceted, white-cyan)
      const dx = 560, dy = 1010, R = 120;
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(dx, dy + R * 0.85, R * 0.9, 22, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.globalAlpha = 1 - qf; const dg = ctx.createRadialGradient(dx - 40, dy - 50, 10, dx, dy, R); dg.addColorStop(0, 'rgba(230,245,255,.95)'); dg.addColorStop(0.4, 'rgba(120,190,255,.55)'); dg.addColorStop(1, 'rgba(60,130,220,.75)'); ctx.fillStyle = dg; ctx.beginPath(); ctx.ellipse(dx, dy, R, R * 0.85, 0, 0, TAU); ctx.fill(); ctx.restore();
      if (qf > 0) { ctx.save(); ctx.globalAlpha = qf; ctx.fillStyle = 'rgba(210,240,255,.75)'; ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + 0.2; const rr2 = R * (k % 2 ? 0.92 : 1.02); ctx.lineTo(dx + Math.cos(a) * rr2, dy + Math.sin(a) * rr2 * 0.85); } ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(dx - Math.cos(a) * R * 0.8, dy - Math.sin(a) * R * 0.7); ctx.lineTo(dx + Math.cos(a) * R * 0.8, dy + Math.sin(a) * R * 0.7); ctx.stroke(); } ctx.restore(); sparkles(dx - R, dx + R, dy - R, dy + R, qf, 71, lt, 18); }
      // the heat given out as it freezes: amber rings and sparks outwards
      if (qh > 0) add(() => { for (let k = 0; k < 3; k++) { const u = ((lt * 0.7 + k / 3) % 1); ctx.strokeStyle = `rgba(255,162,67,${0.6 * qh * (1 - u)})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(dx, dy, R + u * 320, (R + u * 320) * 0.8, 0, 0, TAU); ctx.stroke(); } glow(dx, dy, 420, 'rgba(255,162,67,A)', 0.35 * qh); });
    });
    film(lt, false); scrim(0.75);
    return label(540, 1560, 'المي يتجمد', C.cool, (t - at('L3:يتجمد')) / 0.4, 'c') + label(540, 1660, 'ويطلع حرارة', C.heat, (t - at('L3:حرارة')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 5. the leaf inside its ice shell, held at about 0 degrees
  function thermo(x, y0, y1, lv, col) { ctx.fillStyle = 'rgba(0,0,0,.4)'; rr(ctx, x - 44, y0 - 40, 100, y1 - y0 + 150, 50); ctx.fill(); ctx.fillStyle = '#E8ECF4'; rr(ctx, x - 50, y0 - 46, 100, y1 - y0 + 150, 50); ctx.fill(); ctx.fillStyle = '#C8D0DC'; rr(ctx, x - 12, y0 - 20, 24, y1 - y0 + 40, 12); ctx.fill();
    const ly = lerp(y1, y0, lv); ctx.fillStyle = col; rr(ctx, x - 8, ly, 16, y1 + 30 - ly, 8); ctx.fill(); ctx.beginPath(); ctx.arc(x, y1 + 56, 38, 0, TAU); ctx.fill(); add(() => glow(x, y1 + 56, 130, 'rgba(127,224,255,A)', 0.45)); }
  function shell(lt, t) {
    const tz = at('L4:الصفر') - at('L4'), tl = at('L4:الورقة') - at('L4');
    const k0 = { x: 560, y: 1050, z: 1.2 }, c = camera([k0, { t: Math.max(0.6, tz), x: 600, y: 1000, z: 0.95 }, { t: Math.max(tz + 0.8, tl - 0.2), x: 560, y: 1020, z: 0.9 }, { t: tl + 0.4, x: 540, y: 1100, z: 1.0, ease: E.out }, { t: tl + 2.4, x: 535, y: 1105, z: 1.02 }], lt);
    const qz = E.out(clamp((t - at('L4:الصفر') + 0.2) / 0.6)), ql = E.out(clamp((t - at('L4:الورقة') + 0.2) / 0.6));
    const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1200); bg.addColorStop(0, '#12203E'); bg.addColorStop(1, '#03050E'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.save(); ctx.translate(380, 1260); ctx.scale(0.62, 0.62); leaf(-560, 120, 1120, -0.12, 1, '#4AAA52'); ctx.restore();
      add(() => glow(380, 1330, 300, 'rgba(124,242,154,A)', 0.3 * ql));
      sparkles(-40, 760, 1100, 1480, 0.8, 81, lt, 40);
      thermo(860, 760, 1140, 0.42, C.cool); ctx.fillStyle = C.cool; ctx.fillRect(700, lerp(1140, 760, 0.42) - 4, 110, 8);
    });
    film(lt, false); scrim(0.75);
    const [tx, ty] = proj(c, 650, lerp(1140, 760, 0.42));
    return rise((t - at('L4:الصفر') + 0.1) / 0.4, big(num('0°'), C.cool, 130), `position:absolute;left:${clamp(tx - 250, 40, 600)}px;width:240px;top:${clamp(ty - 80, 560, 1500)}px`)
      + label(540, 1600, 'الورقة محمية بداخله', C.good, (t - at('L4:الورقة')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 6. the sprinkler must not stop until the ice melts by itself
  function stop(lt, t) {
    const ts = at('L5:يوقف') - at('L5'), tm = at('L5:يذوب') - at('L5');
    const k0 = { x: 980, y: 1180, z: 1.05 }, c = camera([k0, { t: Math.max(0.6, ts), x: 960, y: 1150, z: 1.2 }, { t: Math.max(ts + 0.9, tm - 0.2), x: 900, y: 1200, z: 1.0 }, { t: tm + 0.5, x: 760, y: 1240, z: 0.82, ease: E.out }, { t: tm + 2.4, x: 740, y: 1245, z: 0.8 }], lt);
    const qs = clamp((t - at('L5:يوقف') + 0.3) / 0.3);
    farm(c, k0, lt, { ice: 1, on: 1 - 0.85 * qs });
    if (qs > 0 && t < at('L5:يذوب')) { ctx.fillStyle = `rgba(255,40,60,${0.1 * qs * (0.5 + 0.5 * Math.sin(lt * 7))})`; ctx.fillRect(0, 0, W, H); }
    icyAir(lt, 0.7, 23); film(lt, false); scrim(0.75);
    return rise((t - at('L5:يوقف')) / 0.4, card(C.bad, STOP, 'لا توقف الرش'), center(1440)) + rise((t - at('L5:يذوب')) / 0.4, card(C.cool, ICON.drop, 'لحد ما يذوب الثلج'), center(1580));
  }
  // ---------------------------------------------------------------- the home courtyard: a wall, a tap with a hose, a raised bed, pots
  function yard(c, k0, lt, o = {}) { const sheet = o.sheet || 0, lift = o.lift || 0, day = o.day || 0, wet = o.wet || 0, ice = o.ice === undefined ? 0.3 : o.ice;
    const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, `rgb(${lerp(6, 60, day) | 0},${lerp(10, 90, day) | 0},${lerp(26, 150, day) | 0})`); sg.addColorStop(1, `rgb(${lerp(26, 220, day) | 0},${lerp(34, 170, day) | 0},${lerp(64, 140, day) | 0})`); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { const r = rng(4); for (let i = 0; i < 80; i++) { ctx.fillStyle = `rgba(230,240,255,${(0.5 + r() * 0.4) * (1 - day)})`; ctx.fillRect(-400 + r() * 1900, r() * 700, 3, 3); }
      });
    withCam(c, () => {
      // the courtyard wall (plaster over brick) with a wooden door and a lamp
      const wg = ctx.createLinearGradient(0, 900, 0, 1450); wg.addColorStop(0, lerp(0, 1, day) > 0.5 ? '#C8B490' : '#3A3448'); wg.addColorStop(1, day > 0.5 ? '#A89070' : '#2A2434'); if (day > 0) { add(() => { glow(1100, 900, 300, 'rgba(255,200,120,A)', 0.6 * day); }); ctx.fillStyle = `rgba(255,236,190,${day})`; ctx.beginPath(); ctx.arc(1100, 900, 80, 0, TAU); ctx.fill(); }
      ctx.fillStyle = wg; ctx.fillRect(-900, 900, 2900, 560);
      ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 920; y < 1450; y += 60) for (let x = -900 + ((y / 60) % 2) * 60; x < 2000; x += 120) ctx.fillRect(x, y, 116, 4);
      ctx.fillStyle = day > 0.5 ? '#6A4A30' : '#2A1E18'; rr(ctx, 1250, 960, 230, 500, 12); ctx.fill(); ctx.fillStyle = '#C8A060'; ctx.beginPath(); ctx.arc(1290, 1220, 10, 0, TAU); ctx.fill();
      add(() => glow(1365, 930, 260, 'rgba(255,200,130,A)', 0.3 * (1 - day))); ctx.fillStyle = '#FFE2B0'; rr(ctx, 1340, 910, 50, 30, 8); ctx.fill();
      // the tap on the wall, its box with a Kreti sticker, the hose
      ctx.fillStyle = '#4A505C'; rr(ctx, -260, 1060, 120, 150, 10); ctx.fill(); ctx.fillStyle = 'rgba(16,12,26,.92)'; rr(ctx, -240, 1080, 80, 80, 12); ctx.fill(); kreti(-200, 1120, 64, 1);
      ctx.fillStyle = '#9AA0AC'; ctx.fillRect(-150, 1150, 70, 18); ctx.fillRect(-92, 1150, 14, 40);
      ctx.strokeStyle = '#2E7A3A'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-85, 1192); ctx.bezierCurveTo(-80, 1420, 40, 1460, o.hoseX || 120, o.hoseY || 1440); ctx.stroke();
      // the ground (tiles) and the raised bed of soil
      ctx.fillStyle = day > 0.5 ? '#8A7A68' : '#2A2630'; ctx.fillRect(-900, 1460, 2900, 900); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4; for (let x = -900; x < 2000; x += 160) { ctx.beginPath(); ctx.moveTo(x, 1460); ctx.lineTo(x - 80, 2300); ctx.stroke(); }
      ctx.fillStyle = '#6A4A34'; rr(ctx, 180, 1400, 920, 120, 10); ctx.fill(); ctx.fillStyle = '#7A5A40'; ctx.fillRect(180, 1400, 920, 14);
      ctx.fillStyle = wet > 0 ? `rgb(${lerp(70, 40, wet) | 0},${lerp(50, 28, wet) | 0},${lerp(36, 20, wet) | 0})` : '#46322A'; ctx.beginPath(); ctx.ellipse(640, 1404, 450, 26, 0, Math.PI, 0); ctx.fill();
      for (let k = 0; k < 5; k++) plant(270 + k * 185, 1396, 1.05, ice * (1 - sheet), 500 + k, lt);
      // two clay pots by the wall
      for (const [px, ps] of [[-480, 1], [-340, 0.8]]) { ctx.fillStyle = '#A05A3A'; ctx.beginPath(); ctx.moveTo(px - 60 * ps, 1340); ctx.lineTo(px + 60 * ps, 1340); ctx.lineTo(px + 44 * ps, 1460); ctx.lineTo(px - 44 * ps, 1460); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#B86A48'; ctx.fillRect(px - 66 * ps, 1330, 132 * ps, 20); plant(px, 1336, 0.6 * ps, ice * (1 - sheet), 600 + px, lt); }
      // the cloth sheet: falls from above over the bed and drapes to the ground; o.lift lifts it away
      if (sheet > 0) { const yTop = lerp(700, 1180, E.out(sheet)) - lift * 800, a = 1 - clamp(lift * 1.4); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#E8E0D0'; ctx.beginPath(); ctx.moveTo(150, yTop + 230 + 30 * (1 - sheet)); ctx.quadraticCurveTo(200, yTop - 10, 640, yTop); ctx.quadraticCurveTo(1080, yTop - 10, 1130, yTop + 230 + 30 * (1 - sheet)); ctx.lineTo(1130, lerp(yTop + 260, 1520, E.out(sheet)) - lift * 600); ctx.lineTo(150, lerp(yTop + 260, 1520, E.out(sheet)) - lift * 600); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(120,100,80,.35)'; ctx.lineWidth = 5; for (let k = 0; k < 6; k++) { const x = 240 + k * 150; ctx.beginPath(); ctx.moveTo(x, yTop + 40); ctx.quadraticCurveTo(x + 30, yTop + 300, x - 10, lerp(yTop + 260, 1510, E.out(sheet)) - lift * 600); ctx.stroke(); } ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(150, lerp(yTop + 250, 1500, E.out(sheet)) - lift * 600, 980, 20); ctx.restore();
        if (o.warm > 0) add(() => glow(640, 1420, 420, 'rgba(255,162,67,A)', 0.3 * o.warm)); }
      if (o.draw) o.draw();
      for (const [px, ps] of [[-60, 1.7], [1300, 1.9]]) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(px, 1862, 70 * ps, 12 * ps, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#8A4A30'; ctx.beginPath(); ctx.moveTo(px - 60 * ps, 1740); ctx.lineTo(px + 60 * ps, 1740); ctx.lineTo(px + 44 * ps, 1860); ctx.lineTo(px - 44 * ps, 1860); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#A05A3A'; ctx.fillRect(px - 66 * ps, 1730, 132 * ps, 22); plant(px, 1736, 0.7 * ps, ice * (1 - sheet), 650 + px, lt); }
    }); }
  // ---------------------------------------------------------------- 7. at home: the hose waters the soil the day before
  function water(lt, t) {
    const ts = at('L6:التربة') - at('L6'), tb = at('L6:بيوم') - at('L6');
    const k0 = { x: 300, y: 1200, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, ts), x: 420, y: 1280, z: 1.0 }, { t: Math.max(ts + 0.9, tb - 0.2), x: 520, y: 1300, z: 1.08 }, { t: tb + 0.4, x: 620, y: 1260, z: 0.92, ease: E.out }, { t: tb + 2.4, x: 630, y: 1255, z: 0.9 }], lt);
    const qw = E.out(clamp((t - at('L6:التربة') + 0.2) / 1.4)), hx = lerp(220, 860, clamp(lt / 4));
    yard(c, k0, lt, { day: 0.55, ice: 0, wet: qw, hoseX: hx, hoseY: 1330, draw: () => { // the hose nozzle resting on the bed's edge, water running onto the soil
      ctx.fillStyle = '#C8CCD4'; rr(ctx, hx - 10, 1318, 50, 24, 8); ctx.fill(); add(() => { for (let i = 0; i < 40; i++) { const u = ((lt * 1.8 + i / 40) % 1); ctx.fillStyle = `rgba(170,220,255,${0.85 * (1 - 0.6 * u)})`; ctx.beginPath(); ctx.arc(hx + 46 + u * 36 + Math.sin(i) * 4, 1332 + u * 66, 7, 0, TAU); ctx.fill(); } glow(hx + 66, 1398, 150, 'rgba(88,174,255,A)', 0.5 * qw); }); } });
    film(lt, true); scrim(0.75);
    return rise((t - at('L6:التربة')) / 0.4, card(C.water, CAN, 'اسقي التربة قبل البرد بيوم'), center(1600));
  }
  // ---------------------------------------------------------------- 8. the soil cut open: wet soil stores warmth by day and gives it back at night
  function soilCut(lt, t) {
    const tr = at('L7:الرطبة') - at('L7'), tn = at('L7:بالليل') - at('L7');
    const k0 = { x: 540, y: 1000, z: 1.15 }, c = camera([k0, { t: Math.max(0.6, tr), x: 540, y: 1150, z: 0.95 }, { t: Math.max(tr + 0.9, tn - 0.2), x: 560, y: 1200, z: 0.92 }, { t: tn + 0.4, x: 540, y: 1000, z: 1.02, ease: E.out }, { t: tn + 2.4, x: 530, y: 990, z: 1.04 }], lt);
    const qr = E.out(clamp((t - at('L7:الرطبة') + 0.2) / 0.6)), qn = E.out(clamp((t - at('L7:بالليل') + 0.2) / 0.8));
    const ag = ctx.createLinearGradient(0, 0, 0, 900); ag.addColorStop(0, '#060A1C'); ag.addColorStop(1, '#1A2448'); ctx.fillStyle = ag; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(SOIL, -600, 900, 2400, 1500); ctx.fillStyle = `rgba(20,30,60,${0.35 * qr})`; ctx.fillRect(-600, 900, 2400, 1500);
      const r = rng(55); for (let i = 0; i < 70; i++) { const x = -500 + r() * 2100, y = 950 + r() * 1100; ctx.fillStyle = `rgba(110,180,255,${0.55 * qr})`; ctx.beginPath(); ctx.ellipse(x, y, 7, 10, 0, 0, TAU); ctx.fill(); }
      add(() => glow(540, 1350, 800, 'rgba(255,162,67,A)', 0.3 * qr));
      for (let k = 0; k < 4; k++) plant(160 + k * 250, 900, 1.3, 0.15, 700 + k, lt);
      for (let k = 0; k < 5; k++) { const x = 40 + k * 250; for (let j = 0; j < 2; j++) { const u = ((lt * 0.5 + j / 2 + k * 0.2) % 1), y = lerp(1300, 640, u); ctx.save(); ctx.globalAlpha = qn * Math.sin(Math.PI * u); ctx.strokeStyle = C.heat; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + 100); ctx.lineTo(x, y); ctx.moveTo(x - 28, y + 34); ctx.lineTo(x, y); ctx.lineTo(x + 28, y + 34); ctx.stroke(); ctx.restore(); } }
    });
    film(lt, false); scrim(0.75);
    return label(540, 1600, 'التربة الرطبة تحفظ الحرارة', C.heat, (t - at('L7:الرطبة')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 9. night: a cloth sheet falls over the bed, down to the ground
  function cover(lt, t) {
    const tq = at('L8:بقماش') - at('L8'), tg = at('L8:للأرض') - at('L8');
    const k0 = { x: 640, y: 1150, z: 0.8 }, c = camera([k0, { t: Math.max(0.6, tq), x: 640, y: 1200, z: 0.88 }, { t: Math.max(tq + 1, tg - 0.2), x: 560, y: 1260, z: 0.92 }, { t: tg + 0.5, x: 640, y: 1360, z: 1.05, ease: E.out }, { t: tg + 2.4, x: 650, y: 1365, z: 1.07 }], lt);
    const qs = clamp((t - at('L8:بقماش') + 0.3) / 1.2), qg = E.out(clamp((t - at('L8:للأرض') + 0.1) / 0.8));
    yard(c, k0, lt, { sheet: qs, warm: qg, ice: 0.6 });
    icyAir(lt, 0.6, 31); film(lt, false); scrim(0.75);
    const noPlastic = `<div style="display:flex;align-items:center;gap:18px;direction:rtl;padding:16px 30px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${C.bad}"><div style="font-weight:800;font-size:46px;color:#fff;white-space:nowrap">مو نايلون</div>${iconSvg(C.bad, 56, 'M5 5 L19 19 M19 5 L5 19', 3)}</div>`;
    return rise((t - at('L8:بقماش')) / 0.4, card(C.good, CLOTH, 'قماش أو شرشف'), center(600)) + rise((t - at('L8:نايلون')) / 0.4, noPlastic, center(730))
      + label(540, 1660, 'نزله للأرض', C.good, (t - at('L8:للأرض')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 10. morning: the sheet lifts off, the sun warms the soil
  function morning(lt, t) {
    const tc = at('L9:الغطاء') - at('L9'), tsun = at('L9:الشمس') - at('L9');
    const k0 = { x: 640, y: 1300, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, tc), x: 660, y: 1260, z: 0.9 }, { t: Math.max(tc + 0.9, tsun - 0.2), x: 760, y: 1100, z: 0.8 }, { t: tsun + 0.5, x: 700, y: 1250, z: 0.9, ease: E.out }, { t: tsun + 2.4, x: 690, y: 1255, z: 0.92 }], lt);
    const ql = E.inout(clamp((t - at('L9:الغطاء') + 0.2) / 1.0)), qd = E.out(clamp((t - at('L9') + 0.3) / 1.5)), qs = E.out(clamp((t - at('L9:الشمس') + 0.2) / 0.8));
    yard(c, k0, lt, { sheet: 1, lift: ql, day: qd, ice: 0.3 * (1 - qd), draw: () => { if (qs > 0) add(() => { for (let k = 0; k < 6; k++) { ctx.strokeStyle = `rgba(255,210,140,${0.18 * qs})`; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(1100, 900); ctx.lineTo(200 + k * 160, 1420); ctx.stroke(); } glow(640, 1410, 460, 'rgba(255,190,110,A)', 0.35 * qs); }); } });
    film(lt, true); scrim(0.75);
    return rise((t - at('L9:الغطاء')) / 0.4, card(C.light, ICON.sun, 'الصبح شيل الغطاء'), center(1600));
  }
  // ---------------------------------------------------------------- 11. the farm at dawn, end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10'), tz = at('L10:زرع') - at('L10');
    const k0 = { x: 640, y: 1400, z: 1.2 }, c = camera([k0, { t: Math.max(0.5, tz), x: 700, y: 1300, z: 0.95 }, { t: Math.max(tz + 0.6, tk - 0.2), x: 760, y: 1200, z: 0.75 }, { t: tk + 3, x: 800, y: 1150, z: 0.66 }], lt);
    farm(c, k0, lt, { ice: 0.5, on: 0.6, dawn: 1 });
    dim(clamp((t - at('L10:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, true); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipU' }, draw: sky },
    { from: 'L2', enter: { type: 'dip' }, draw: night },
    { from: 'L3', enter: { type: 'zoom', x: 540, y: 1300 }, draw: drop },
    { from: 'L4', enter: { type: 'morph' }, draw: shell },
    { from: 'L5', enter: { type: 'cut' }, draw: stop },
    { from: 'L6', enter: { type: 'whipR' }, draw: water },
    { from: 'L7', enter: { type: 'iris', x: 640, y: 1380, color: 'rgba(255,162,67,A)' }, draw: soilCut },
    { from: 'L8', enter: { type: 'reveal', x: 640, y: 700 }, draw: cover },
    { from: 'L9', enter: { type: 'whipL' }, draw: morning },
    { from: 'L10', enter: { type: 'pull', x: 540, y: 1200 }, draw: end }
  ];
})();
