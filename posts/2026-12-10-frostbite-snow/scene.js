// Reel: frostbite and the old "rub it with snow" habit. Frostbite freezes the skin and the tissue under it; the fingers, toes,
// ears, cheeks, chin and tip of the nose are most at risk (Mayo Clinic "Frostbite: First aid"); cold narrows the blood vessels
// and less blood reaches the tissue (MSD Manual "Frostbite"). Signs: cold, then numbness, the skin turns white or greyish and hard
// (Mayo; MSD). Rubbing, also with snow, damages the frozen tissue more (MSD; Mayo). No direct heat (heater, fire): numb skin
// cannot feel a burn (MSD; Mayo). Go indoors, take off wet clothes, warm the part in warm (not hot) water, about 37-39 °C, for
// about 30 minutes, and see a doctor (Mayo; MSD).
// Trend: snow on the mountains of Erbil and Sulaymaniyah with the polar cold wave, 8-9 Dec 2026 (Shafaq News, 5 Dec 2026).
// Worlds: a snowy slope at dusk, a bare hand rubs snow → whipU: the Kurdistan mountains, snowfall, cars climb to the snow →
// zoom into a fingertip: the skin layers, ice crystals grow → pull: a person in profile in the snow, the cold spots glow →
// morph: an X-ray view of the hand, the vessels narrow, the warm blood slows → cut: the fingertips: cold, tingling, white and
// hard → dip: the frozen skin under a rubbing hand, the crystals tear it → whipR: a kerosene heater in a room, the hand too
// close, a burn it cannot feel → reveal: a warm cabin door opens, the wet jacket comes off → whipL: a basin of warm water,
// 37-39 °C, 30 minutes, a doctor → pull: the mountain at night, end card.
// Kreti: a patch on the person's beanie, a sticker on the cabin door, the end card. Colours: cool (cold, ice), heat (warmth),
// bad (danger), good (safe steps), water (wet clothes), light (the trip, tingling).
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
  const DOOR = 'M6 21 V3 H18 V21 M3 21 H21 M14 12 H15';
  const SHIRT = 'M8 3 L3 7 L6 10 L7 9 V21 H17 V9 L18 10 L21 7 L16 3 Q12 7 8 3 Z';
  const THERMO = 'M10 4 a2 2 0 0 1 4 0 V14 a4 4 0 1 1 -4 0 Z M12 9 V16';
  const DOC = 'M12 3 V21 M3 12 H21';
  const X = 'M6 6 L18 18 M18 6 L6 18';
  const SKIN = '#D99B74', SHADE = '#A8694A';

  // ---------------------------------------------------------------- the hand: the back of a right hand, fingers up (four fingers with two
  // joints and nails, the thumb low on the left side, knuckles, a sleeve from the lower right). opt.tip 0..1 = fingertips white and hard,
  // opt.cold 0..1 = a bluish-red cold flush, opt.burn 0..1 = a red burn on the tips, opt.ghost = an X-ray silhouette
  function finger(x, y, len, w, ang, skin, shade, o) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, skin); g.addColorStop(0.65, skin); g.addColorStop(1, shade);
    const shape = () => { ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w * 0.42, -len + w * 0.42); ctx.arc(0, -len + w * 0.42, w * 0.42, Math.PI, 0); ctx.lineTo(w / 2, 0); ctx.closePath(); };
    ctx.fillStyle = g; shape(); ctx.fill();
    if (o.tip > 0) { ctx.save(); shape(); ctx.clip(); const tg = ctx.createLinearGradient(0, -len, 0, -len * 0.45); tg.addColorStop(0, `rgba(236,240,244,${o.tip})`); tg.addColorStop(0.7, `rgba(214,222,230,${o.tip * 0.9})`); tg.addColorStop(1, 'rgba(214,222,230,0)'); ctx.fillStyle = tg; ctx.fillRect(-w, -len, 2 * w, len * 0.6); ctx.restore(); }
    if (o.burn > 0) { ctx.save(); shape(); ctx.clip(); const bg = ctx.createLinearGradient(0, -len, 0, -len * 0.5); bg.addColorStop(0, `rgba(255,70,60,${0.75 * o.burn})`); bg.addColorStop(1, 'rgba(255,70,60,0)'); ctx.fillStyle = bg; ctx.fillRect(-w, -len, 2 * w, len * 0.5); ctx.restore(); }
    ctx.fillStyle = o.tip > 0.5 ? 'rgba(240,244,248,.9)' : 'rgba(255,226,206,.75)'; rr(ctx, -w * 0.27, -len + w * 0.12, w * 0.54, w * 0.62, w * 0.24); ctx.fill(); // the nail
    ctx.strokeStyle = 'rgba(110,60,40,.38)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const u of [0.36, 0.66]) { ctx.beginPath(); ctx.moveTo(-w * 0.28, -len * u); ctx.quadraticCurveTo(0, -len * u + 5, w * 0.28, -len * u); ctx.stroke(); }
    ctx.restore();
  }
  const FING = [[-66, 176, -0.07, -90], [-22, 198, -0.02, -96], [22, 184, 0.03, -92], [62, 140, 0.12, -72]];
  function handBack(x, y, s, rot = 0, opt = {}) {
    const cold = opt.cold || 0;
    const skin = cold > 0 ? mix(SKIN, '#C88A8A', cold) : SKIN, shade = cold > 0 ? mix(SHADE, '#8A5A6A', cold) : SHADE;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (opt.sleeve !== false) { ctx.save(); ctx.translate(30, 210); ctx.rotate(-0.38);
      const sg = ctx.createLinearGradient(-130, 0, 130, 0); sg.addColorStop(0, '#5A2A3A'); sg.addColorStop(0.5, '#7A3A4E'); sg.addColorStop(1, '#3A1A26'); ctx.fillStyle = sg; rr(ctx, -125, 30, 250, 900, 70); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; for (const fy of [180, 330, 470]) { ctx.beginPath(); ctx.moveTo(-110, fy); ctx.quadraticCurveTo(0, fy + 30, 110, fy - 10); ctx.stroke(); }
      ctx.fillStyle = '#C8C0B8'; rr(ctx, -112, 0, 224, 70, 30); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 3; for (let k = -96; k < 100; k += 16) { ctx.beginPath(); ctx.moveTo(k, 6); ctx.lineTo(k, 64); ctx.stroke(); }
      ctx.restore(); }
    const pg = ctx.createLinearGradient(-110, 0, 110, 0); pg.addColorStop(0, skin); pg.addColorStop(0.7, skin); pg.addColorStop(1, shade);
    ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(-72, 200); ctx.lineTo(-100, 40); ctx.quadraticCurveTo(-108, -88, -86, -104); ctx.lineTo(92, -100); ctx.quadraticCurveTo(108, -60, 96, 40); ctx.lineTo(70, 200); ctx.closePath(); ctx.fill();
    ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(-80, 150); ctx.bezierCurveTo(-150, 120, -160, 30, -128, -10); ctx.bezierCurveTo(-110, -30, -96, -20, -92, 10); ctx.closePath(); ctx.fill();
    const fo = { tip: opt.tip || 0, burn: opt.burn || 0 };
    finger(-112, 90, 170, 52, -0.72, skin, shade, { tip: fo.tip * 0.8, burn: fo.burn });
    for (const [fx, len, a, fy] of FING) finger(fx, fy, len, fx > 50 ? 36 : 42, a, skin, shade, fo);
    ctx.strokeStyle = 'rgba(110,60,40,.3)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const [fx] of FING) { ctx.beginPath(); ctx.arc(fx, -92, 13, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.beginPath(); ctx.moveTo(fx * 0.5, 150); ctx.quadraticCurveTo(fx * 0.8, 20, fx, -70); ctx.stroke(); }
    ctx.restore();
  }
  function mix(a, b, u) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(u)))).join(',')})`; }
  // the fingertip positions of the hand in world units (for glows and labels)
  const tipsOf = (x, y, s, rot = 0) => FING.map(([fx, len, a, fy]) => { const lx = fx + Math.sin(a) * len * 0.85, ly = fy - Math.cos(a) * len * 0.85; return [x + (lx * Math.cos(rot) - ly * Math.sin(rot)) * s, y + (lx * Math.sin(rot) + ly * Math.cos(rot)) * s]; });

  // ---------------------------------------------------------------- the mountains at dusk (far ranges, a near slope with pines, a road)
  const SKY = layer(3200, 1800, g => {
    const sg = g.createLinearGradient(0, 0, 0, 1800); sg.addColorStop(0, '#0A0E26'); sg.addColorStop(0.5, '#262E5C'); sg.addColorStop(0.8, '#6A6A9A'); sg.addColorStop(1, '#B49AB8'); g.fillStyle = sg; g.fillRect(0, 0, 3200, 1800);
    const r = rng(3); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(230,240,255,${0.1 + r() * 0.4})`; g.fillRect(r() * 3200, r() * 700, 2, 2); }
    const range = (base, amp, col, snow, seed) => { const rr2 = rng(seed); const pts = []; for (let x = -100; x <= 3300; x += 160) pts.push([x, base - amp * (0.4 + rr2() * 0.6)]);
      g.fillStyle = col; g.beginPath(); g.moveTo(-100, 1800); pts.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(3300, 1800); g.closePath(); g.fill();
      g.fillStyle = snow; for (let i = 1; i < pts.length - 1; i++) { const p = pts[i]; if (p[1] < pts[i - 1][1] && p[1] < pts[i + 1][1]) { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(lerp(p[0], pts[i - 1][0], 0.45), lerp(p[1], pts[i - 1][1], 0.45)); g.lineTo(p[0] - 10, p[1] + 60); g.lineTo(lerp(p[0], pts[i + 1][0], 0.45), lerp(p[1], pts[i + 1][1], 0.45)); g.closePath(); g.fill(); } } };
    range(1300, 520, '#3A4270', 'rgba(220,230,250,.85)', 11); range(1500, 380, '#2A3258', 'rgba(210,222,245,.8)', 12);
  });
  const SLOPE = layer(3400, 1100, g => { // a near snowy slope with pines; top edge around y 200
    const sg = g.createLinearGradient(0, 100, 0, 1100); sg.addColorStop(0, '#C8D2EA'); sg.addColorStop(1, '#7A86AE'); g.fillStyle = sg;
    g.beginPath(); g.moveTo(0, 1100); for (let x = 0; x <= 3400; x += 100) g.lineTo(x, 260 - 120 * Math.sin(x * 0.0012) - 40 * Math.sin(x * 0.006)); g.lineTo(3400, 1100); g.closePath(); g.fill();
    const r = rng(19); for (let i = 0; i < 46; i++) { const x = r() * 3400, y = 300 + r() * 600, h = 120 + r() * 180; g.fillStyle = 'rgba(40,50,80,.35)'; g.beginPath(); g.ellipse(x + 30, y + 6, h * 0.3, 14, 0, 0, TAU); g.fill();
      g.fillStyle = '#1E3A34'; for (let k = 0; k < 3; k++) { const yy = y - h + k * h * 0.3, ww = h * (0.22 + k * 0.1); g.beginPath(); g.moveTo(x, yy); g.lineTo(x - ww, yy + h * 0.42); g.lineTo(x + ww, yy + h * 0.42); g.closePath(); g.fill(); g.fillStyle = 'rgba(235,242,255,.85)'; g.beginPath(); g.moveTo(x, yy); g.lineTo(x - ww * 0.5, yy + h * 0.2); g.lineTo(x + ww * 0.3, yy + h * 0.22); g.closePath(); g.fill(); g.fillStyle = '#1E3A34'; } g.fillStyle = '#3A2A20'; g.fillRect(x - 6, y - 6, 12, 22); }
    // a winding road with a guard rail
    g.strokeStyle = '#3A3E4C'; g.lineWidth = 40; g.lineCap = 'round'; g.beginPath(); g.moveTo(-50, 1000); g.bezierCurveTo(900, 900, 600, 600, 1700, 560); g.bezierCurveTo(2600, 530, 2400, 380, 3450, 330); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 3; g.setLineDash([24, 20]); g.stroke(); g.setLineDash([]);
  });
  function snowfall(lt, a, seed = 7, n = 90, sz = 1) { if (a <= 0.01) return; const r = rng(seed); for (let i = 0; i < n; i++) { const sp = 50 + r() * 90, x = (r() * (W + 200) + Math.sin(lt * 0.8 + i) * 40 + lt * 20) % (W + 200) - 100, y = (r() * (H + 100) + lt * sp) % (H + 100) - 50, rad = (2 + r() * 4) * sz; ctx.fillStyle = `rgba(240,246,255,${(0.35 + r() * 0.5) * a})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill(); } }
  function mountains(c, k0, lt, o = {}) {
    ctx.fillStyle = '#0A0E26'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.25), () => ctx.drawImage(SKY, -1100, -200));
    withCam(camD(c, k0, 0.6), () => { ctx.drawImage(SLOPE, -1200, 1100); ctx.fillStyle = '#7A86AE'; ctx.fillRect(-1400, 2196, 3800, 2400); add(() => { for (const [x, y] of [[-300, 2050], [200, 2060], [700, 2030]]) glow(x, y, 80, 'rgba(255,200,130,A)', 0.5); });
      // cars climbing the road (two pairs of headlights)
      if (o.cars) for (let k = 0; k < 3; k++) { const u = (((lt * 0.05 + k * 0.33) % 1) + 1) % 1, x = lerp(-1150, 2200, u), y = lerp(2090, 1440, Math.pow(u, 0.8)); add(() => { glow(x, y, 50, 'rgba(255,230,170,A)', 0.8); glow(x + 30, y - 4, 40, 'rgba(255,230,170,A)', 0.6); }); } });
    if (o.draw) withCam(c, o.draw);
  }

  // ---------------------------------------------------------------- 1. hook: a bare hand rubs a lump of snow on a snowy slope at dusk
  function hook(lt, t) {
    const tg = at('L0:غلط') - at('L0');
    const k0 = { x: 540, y: 1200, z: 0.9 }, c = camera([k0, { t: Math.max(0.8, tg * 0.6), x: 560, y: 1280, z: 1.02 }, { t: tg + 0.3, x: 540, y: 1300, z: 1.12, ease: E.out }, { t: tg + 2.4, x: 535, y: 1305, z: 1.14 }], lt);
    const stop = clamp((t - at('L0:غلط') + 0.1) / 0.3), rub = Math.sin(lt * 9) * 60 * (1 - stop);
    mountains(c, k0, lt, { draw: () => {
      // snow ground in front
      const gg = ctx.createLinearGradient(0, 1500, 0, 2200); gg.addColorStop(0, '#DCE4F4'); gg.addColorStop(1, '#9AA6C8'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(-400, 1560); ctx.quadraticCurveTo(540, 1480, 1500, 1580); ctx.lineTo(1500, 2400); ctx.lineTo(-400, 2400); ctx.closePath(); ctx.fill();
      handBack(560 + rub, 1480, 1.05, -0.1 + rub * 0.0012, { cold: 0.4 });
      // the lump of snow pressed on the back of the hand by the other hand's palm, crumbs flying
      const sx = 560 + rub * 1.6, sy = 1440; ctx.fillStyle = '#EEF3FA'; ctx.beginPath(); ctx.ellipse(sx, sy, 120, 90, 0.2, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(160,180,215,.5)'; ctx.beginPath(); ctx.ellipse(sx + 20, sy + 30, 90, 50, 0.2, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(sx - 30, sy - 30, 50, 26, 0.2, 0, TAU); ctx.fill();
      const r = rng(5); for (let i = 0; i < 20; i++) { const u = ((lt * 2 + r()) % 1) * (1 - stop * 0.8), a = r() * TAU; ctx.fillStyle = `rgba(240,246,255,${0.9 * (1 - u)})`; ctx.beginPath(); ctx.arc(sx + Math.cos(a) * (110 + u * 160), sy + Math.sin(a) * (80 + u * 120) + u * 80, 4 + r() * 6, 0, TAU); ctx.fill(); }
    } });
    snowfall(lt, 0.8); dim(0.35 * stop); film(lt, false); scrim(0.86);
    const ring = `<svg width="220" height="220" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="${C.bad}" stroke-width="1.6"/><path d="${X}" stroke="${C.bad}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
    return rise((t - at('L0:غلط') + 0.1) / 0.35, `<div style="filter:drop-shadow(0 0 30px ${C.bad})">${ring}</div>`, center(560));
  }
  // ---------------------------------------------------------------- 2. the Kurdistan mountains under snow; cars climb to see it
  function sky(lt, t) {
    const ta = at('L1:أربيل') - at('L1'), tn = at('L1:تشوفه') - at('L1');
    const k0 = { x: 500, y: 500, z: 0.6 }, c = camera([k0, { t: Math.max(0.7, ta - 0.2), x: 560, y: 760, z: 0.58 }, { t: Math.max(ta + 1.2, tn - 0.6), x: 620, y: 1300, z: 0.62 }, { t: tn + 0.4, x: 560, y: 1500, z: 0.7, ease: E.out }, { t: tn + 2.4, x: 550, y: 1510, z: 0.71 }], lt);
    mountains(c, k0, lt, { cars: true });
    snowfall(lt, 1, 9, 120); film(lt, false); scrim(0.86);
    return rise((t - at('L1:أربيل') + 0.1) / 0.4, card(C.light, SNOW, 'ثلج على جبال أربيل والسليمانية'), center(620));
  }
  // ---------------------------------------------------------------- 3. inside a fingertip: skin layers; ice crystals grow in the tissue
  function cells(lt, o = {}) { // a cross-section: epidermis (top), dermis with vessels, fat; ice crystals (o.ice), tears (o.tear)
    const top = 700;
    ctx.fillStyle = '#121A34'; ctx.fillRect(-600, -400, 2300, top + 400);
    const lay = [[top, 120, '#E8B49A'], [top + 120, 520, '#D88A80'], [top + 640, 800, '#F0D49A']];
    for (const [y, h, col] of lay) { ctx.fillStyle = col; ctx.fillRect(-600, y, 2300, h); }
    { const rf = rng(13); ctx.strokeStyle = 'rgba(190,150,80,.55)'; ctx.lineWidth = 4; ctx.fillStyle = 'rgba(255,236,180,.5)'; for (let i = 0; i < 70; i++) { const x = -560 + rf() * 2200, y = top + 680 + rf() * 700, r0 = 40 + rf() * 30; ctx.beginPath(); ctx.arc(x, y, r0, 0, TAU); ctx.fill(); ctx.stroke(); } ctx.strokeStyle = '#9A2232'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-600, top + 900); ctx.bezierCurveTo(200, top + 820, 800, top + 1000, 1700, top + 880); ctx.stroke(); }
    // cells of the epidermis and the dermis
    const r = rng(23); ctx.strokeStyle = 'rgba(120,50,50,.35)'; ctx.lineWidth = 3;
    for (let row = 0; row < 3; row++) for (let i = 0; i < 26; i++) { const x = -560 + i * 90 + (row % 2) * 45, y = top + 20 + row * 34; ctx.beginPath(); ctx.ellipse(x, y, 40, 15, 0, 0, TAU); ctx.stroke(); }
    for (let i = 0; i < 60; i++) { const x = -560 + r() * 2200, y = top + 160 + r() * 440; ctx.fillStyle = 'rgba(255,190,180,.5)'; ctx.beginPath(); ctx.ellipse(x, y, 34 + r() * 16, 24 + r() * 10, r() * 3, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(150,60,70,.5)'; ctx.beginPath(); ctx.arc(x, y, 7, 0, TAU); ctx.fill(); }
    // a small vessel through the dermis
    const vw = o.vessel === undefined ? 1 : o.vessel; ctx.strokeStyle = '#B02A3A'; ctx.lineWidth = 10 + 30 * vw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-600, top + 470); ctx.bezierCurveTo(100, top + 380, 700, top + 560, 1700, top + 440); ctx.stroke();
    // ice crystals: six-armed stars growing in the tissue
    if (o.ice > 0) { const ri = rng(31); for (let i = 0; i < 26; i++) { const x = -500 + ri() * 2100, y = top + 30 + ri() * 560, s = (24 + ri() * 40) * clamp(o.ice * 1.6 - ri() * 0.6); if (s <= 1) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(ri() * 3); add(() => glow(0, 0, s * 1.6, 'rgba(127,224,255,A)', 0.35)); ctx.strokeStyle = 'rgba(230,248,255,.95)'; ctx.lineWidth = 5; for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s); ctx.moveTo(0, -s * 0.55); ctx.lineTo(-s * 0.22, -s * 0.75); ctx.moveTo(0, -s * 0.55); ctx.lineTo(s * 0.22, -s * 0.75); ctx.stroke(); } ctx.restore(); } }
    if (o.tear > 0) { const rt = rng(41); ctx.strokeStyle = `rgba(200,20,40,${0.9 * o.tear})`; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { let x = -300 + rt() * 1600, y = top + 20 + rt() * 300; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rt() - 0.3) * 70 * o.tear; y += 30 + rt() * 40 * o.tear; ctx.lineTo(x, y); } ctx.stroke(); } add(() => glow(540, top + 160, 600, 'rgba(255,60,80,A)', 0.2 * o.tear)); }
  }
  function freeze(lt, t) {
    const tj = at('L2:يجمد') - at('L2'), tq = at('L2:قضمة') - at('L2');
    const k0 = { x: 540, y: 820, z: 1.3 }, c = camera([k0, { t: Math.max(0.7, tj + 0.2), x: 500, y: 960, z: 1.0 }, { t: Math.max(tj + 1, tq - 0.2), x: 600, y: 940, z: 0.95 }, { t: tq + 0.4, x: 560, y: 880, z: 0.82, ease: E.out }, { t: tq + 2.4, x: 555, y: 875, z: 0.8 }], lt);
    const qi = E.inout(clamp((t - at('L2:يجمد') + 0.2) / 1.8));
    withCam(c, () => { cells(lt, { ice: qi, vessel: 1 - 0.4 * qi }); add(() => glow(540, 640, 800, 'rgba(127,224,255,A)', 0.15 * qi)); });
    snowfall(lt, 0.3, 4, 30); dim(0.4 * clamp((t - at('L2:قضمة') + 0.3) / 0.5)); film(lt, false); scrim(0.86);
    return rise((t - at('L2:قضمة') + 0.1) / 0.4, big('قضمة الصقيع', C.cool, 140), 'position:absolute;left:0;right:0;top:600px');
  }
  // ---------------------------------------------------------------- 4. a person in profile on the slope; the cold spots glow one by one
  function profile(x, y, s, o = {}) { // facing right; origin at the bottom of the neck
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // the coat and shoulders
    const cg = ctx.createLinearGradient(-300, 0, 300, 0); cg.addColorStop(0, '#3A1A26'); cg.addColorStop(0.6, '#7A3A4E'); cg.addColorStop(1, '#5A2A3A'); ctx.fillStyle = cg;
    ctx.beginPath(); ctx.moveTo(-60, -10); ctx.quadraticCurveTo(-260, 20, -300, 200); ctx.lineTo(-320, 700); ctx.lineTo(300, 700); ctx.lineTo(260, 180); ctx.quadraticCurveTo(220, 30, 80, -10); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(40, 60); ctx.lineTo(60, 700); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-200, 200); ctx.quadraticCurveTo(-180, 400, -220, 600); ctx.stroke();
    // the neck, the head and the face profile
    const sg = ctx.createLinearGradient(-120, 0, 160, 0); sg.addColorStop(0, SHADE); sg.addColorStop(0.5, SKIN); sg.addColorStop(1, SKIN); ctx.fillStyle = sg;
    ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-56, -120); ctx.bezierCurveTo(-150, -150, -170, -320, -110, -420); ctx.bezierCurveTo(-60, -500, 80, -500, 120, -400);
    ctx.lineTo(132, -330); ctx.quadraticCurveTo(140, -300, 136, -290); ctx.lineTo(176, -222); ctx.quadraticCurveTo(182, -206, 166, -202); ctx.lineTo(140, -200); ctx.quadraticCurveTo(150, -186, 142, -176); ctx.quadraticCurveTo(152, -164, 140, -152); ctx.quadraticCurveTo(146, -120, 112, -104); ctx.quadraticCurveTo(70, -92, 46, -96); ctx.lineTo(40, -40); ctx.lineTo(50, 0); ctx.closePath(); ctx.fill();
    // eye, brow, mouth line, nostril
    ctx.fillStyle = '#1A1210'; ctx.beginPath(); ctx.ellipse(96, -290, 9, 12, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(76, -322); ctx.quadraticCurveTo(100, -332, 124, -322); ctx.stroke();
    ctx.strokeStyle = 'rgba(110,50,40,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(140, -164); ctx.lineTo(118, -162); ctx.stroke(); ctx.beginPath(); ctx.arc(150, -212, 8, 0.5, 2.6); ctx.stroke();
    // the ear
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.ellipse(-28, -250, 30, 46, 0.1, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(110,60,40,.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(-24, -250, 16, 30, 0.1, -1.2, 2.2); ctx.stroke();
    // the beanie down to the brow, with a Kreti patch
    const hg = ctx.createLinearGradient(0, -520, 0, -330); hg.addColorStop(0, '#2E4A7A'); hg.addColorStop(1, '#1E3258'); ctx.fillStyle = hg;
    ctx.beginPath(); ctx.moveTo(-150, -330); ctx.bezierCurveTo(-170, -470, -60, -540, 40, -520); ctx.bezierCurveTo(120, -505, 150, -430, 140, -350); ctx.lineTo(-150, -330); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3A5A8E'; rr(ctx, -160, -370, 310, 52, 20); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 3; for (let k = -150; k < 150; k += 14) { ctx.beginPath(); ctx.moveTo(k, -366); ctx.lineTo(k, -322); ctx.stroke(); }
    ctx.fillStyle = '#E8ECF4'; ctx.beginPath(); ctx.arc(-20, -540, 34, 0, TAU); ctx.fill(); kreti(-60, -440, 54, 0.95);
    // the scarf
    ctx.fillStyle = '#C8A040'; rr(ctx, -110, -60, 230, 90, 40); ctx.fill(); ctx.fillStyle = '#A88030'; rr(ctx, 40, -10, 60, 200, 26); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.15)'; ctx.lineWidth = 4; for (let k = -90; k < 110; k += 30) { ctx.beginPath(); ctx.moveTo(k, -56); ctx.lineTo(k + 10, 26); ctx.stroke(); }
    // the cold spots: ear, cheek, nose tip (o.spots = [ear, cheek, nose] 0..1)
    const sp = o.spots || [0, 0, 0];
    add(() => { glow(-28, -250, 70, 'rgba(127,224,255,A)', 0.5 * sp[0]); glow(80, -196, 58, 'rgba(127,224,255,A)', 0.42 * sp[1]); glow(172, -218, 52, 'rgba(127,224,255,A)', 0.85 * sp[2]); });
    ctx.restore();
  }
  function spots(lt, t) {
    const ta = at('L3:الأصابع') - at('L3'), tn = at('L3:الأنف') - at('L3');
    const q = w => E.out(clamp((t - at('L3:' + w) + 0.15) / 0.4));
    const k0 = { x: 540, y: 1150, z: 0.82 }, c = camera([k0, { t: Math.max(0.6, ta + 0.2), x: 700, y: 1250, z: 1.0 }, { t: Math.max(ta + 1, at('L3:والأذن') - at('L3') + 0.2), x: 420, y: 900, z: 1.05 }, { t: Math.max(ta + 2, tn + 0.2), x: 560, y: 880, z: 1.08 }, { t: tn + 2.4, x: 540, y: 1080, z: 0.84 }], lt);
    mountains(c, k0, lt, { draw: () => {
      const gg = ctx.createLinearGradient(0, 1700, 0, 2300); gg.addColorStop(0, '#DCE4F4'); gg.addColorStop(1, '#9AA6C8'); ctx.fillStyle = gg; ctx.fillRect(-600, 1700, 2300, 800);
      profile(420, 1080, 1.0, { spots: [q('والأذن'), q('والخدود'), q('الأنف')] });
      // the raised bare hand in front of the coat
      handBack(760, 1250, 0.8, 0.6, { cold: 0.5 });
      const qf = q('الأصابع'); add(() => tipsOf(760, 1250, 0.8, 0.6).forEach(([x, y]) => glow(x, y, 44, 'rgba(127,224,255,A)', 0.55 * qf)));
    } });
    snowfall(lt, 0.8, 11); film(lt, false); scrim(0.86);
    return '';
  }
  // ---------------------------------------------------------------- 5. an X-ray view: the vessels in the hand narrow, the warm blood slows
  function vessels(lt, t) {
    const tn = at('L4:يضيق') - at('L4'), td = at('L4:الدافي') - at('L4');
    const k0 = { x: 540, y: 1150, z: 0.9 }, c = camera([k0, { t: Math.max(0.7, tn + 0.2), x: 540, y: 1000, z: 1.1 }, { t: Math.max(tn + 1.1, td - 0.2), x: 520, y: 880, z: 1.25 }, { t: td + 0.4, x: 540, y: 1000, z: 1.05, ease: E.out }, { t: td + 2.4, x: 540, y: 1010, z: 1.03 }], lt);
    const qn = E.inout(clamp((t - at('L4:يضيق') + 0.2) / 1.2)), qd = E.out(clamp((t - at('L4:الدافي') + 0.2) / 0.8));
    const bg = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1200); bg.addColorStop(0, '#0E2040'); bg.addColorStop(1, '#040810'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.save(); ctx.globalAlpha = 0.32; handBack(540, 1250, 1.5, 0); ctx.restore();
      // the outline glow of the hand
      add(() => glow(540, 1100, 700, 'rgba(127,200,255,A)', 0.08));
      // vessels: from the wrist up each finger (and the thumb)
      const paths = FING.map(([fx, len, a, fy]) => [[540 + fx * 0.3 * 1.5, 1250 + 300], [540 + fx * 0.8 * 1.5, 1250 + 20 * 1.5], [540 + (fx + Math.sin(a) * len * 0.5) * 1.5, 1250 + (fy - len * 0.5) * 1.5], [540 + (fx + Math.sin(a) * len * 0.85) * 1.5, 1250 + (fy - len * 0.85) * 1.5]]);
      paths.push([[-30, 200], [-80, 120], [-130, 40], [-195, -18]].map(([x, y]) => [540 + x * 1.5, 1250 + y * 1.5]));
      paths.forEach((p, i) => {
        const w0 = 20, w = lerp(w0, 7, qn); ctx.strokeStyle = '#C02A3A'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (let s = 0; s < 3; s++) { ctx.lineWidth = s === 0 ? w0 : lerp(w0, w, (s) / 2); ctx.beginPath(); ctx.moveTo(p[s][0], p[s][1]); ctx.lineTo(p[s + 1][0], p[s + 1][1]); ctx.stroke(); }
        // warm blood cells travel up; slower and fewer after the narrowing
        const speed = lerp(0.8, 0.25, qn); for (let k = 0; k < 4; k++) { const u = (((lt * speed + k / 4 + i * 0.13) % 1) + 1) % 1; if (qd > 0 && u > 0.55 && k % 2) continue; const seg = Math.min(2, Math.floor(u * 3)), uu = u * 3 - seg; const x = lerp(p[seg][0], p[seg + 1][0], uu), y = lerp(p[seg][1], p[seg + 1][1], uu); add(() => glow(x, y, 26, 'rgba(255,162,67,A)', 0.9 * (1 - 0.6 * qd * (u > 0.55)))); }
      });
      // cold at the tips
      add(() => tipsOf(540, 1250, 1.5).forEach(([x, y]) => glow(x, y, 90, 'rgba(127,224,255,A)', 0.5 * qn)));
    });
    film(lt, false); scrim(0.86);
    return label(540, 1660, 'العروق تضيق', C.cool, (t - at('L4:يضيق')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 6. the fingertips change: cold, tingling, white and hard
  function signs(lt, t) {
    const tb = at('L5:برد') - at('L5'), tt = at('L5:تنميل') - at('L5'), tw = at('L5:أبيض') - at('L5');
    const k0 = { x: 520, y: 1000, z: 1.25 }, c = camera([k0, { t: Math.max(0.6, tb + 0.2), x: 500, y: 960, z: 1.35 }, { t: Math.max(tb + 0.9, tt + 0.2), x: 560, y: 940, z: 1.42 }, { t: Math.max(tt + 0.9, tw + 0.3), x: 520, y: 900, z: 1.6, ease: E.out }, { t: tw + 2.4, x: 515, y: 896, z: 1.63 }], lt);
    const qb = E.out(clamp((t - at('L5:برد') + 0.1) / 0.6)), qt = clamp((t - at('L5:تنميل') + 0.1) / 0.4) * (1 - clamp((t - at('L5:أبيض')) / 0.6)), qw = E.inout(clamp((t - at('L5:أبيض') + 0.1) / 1.0));
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#2A3460'); bg.addColorStop(1, '#8A96BE'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { add(() => { for (let k = 0; k < 7; k++) glow(-200 + k * 260, 600 + (k % 2) * 200, 120, 'rgba(230,240,255,A)', 0.18); }); });
    withCam(c, () => {
      handBack(520, 1240, 1.0, -0.05, { cold: Math.max(qb * 0.8, 0), tip: qw });
      if (qt > 0) { const r = rng(9); add(() => tipsOf(520, 1240, 1.0, -0.05).forEach(([x, y], i) => { for (let k = 0; k < 6; k++) { const a = r() * TAU, d = 30 + r() * 40, tw2 = 0.5 + 0.5 * Math.sin(lt * 14 + i * 3 + k); ctx.fillStyle = `rgba(255,240,180,${qt * tw2})`; ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 4, 0, TAU); ctx.fill(); } })); }
    });
    snowfall(lt, 0.5, 21, 40, 1.4); film(lt, false); scrim(0.86);
    const step = (q, col, txt, top) => label(540, top, txt, col, q, 'c');
    return step((t - at('L5:برد')) / 0.4, C.cool, '1 برد', 600) + step((t - at('L5:تنميل')) / 0.4, C.light, '2 تنميل', 690) + step((t - at('L5:أبيض')) / 0.4, '#FFFFFF', '3 أبيض وقاسي', 780);
  }
  function sparkles(pts, a, lt) { add(() => pts.forEach(([x, y], i) => { const tw = 0.5 + 0.5 * Math.sin(lt * 4 + i); ctx.fillStyle = `rgba(230,248,255,${a * tw})`; ctx.fillRect(x - 12, y - 2, 24, 4); ctx.fillRect(x - 2, y - 12, 4, 24); })); }
  // ---------------------------------------------------------------- 7. rubbing frozen skin: the crystals tear the tissue
  function rubbing(lt, t) {
    const tr = at('L6:الفرك') - at('L6'), tj = at('L6:يضر') - at('L6');
    const k0 = { x: 540, y: 900, z: 0.85 }, c = camera([k0, { t: Math.max(0.6, tr + 0.2), x: 560, y: 880, z: 0.95 }, { t: Math.max(tr + 1, tj - 0.1), x: 500, y: 880, z: 1.0 }, { t: tj + 0.3, x: 540, y: 880, z: 1.15, ease: E.out }, { t: tj + 2.4, x: 545, y: 885, z: 1.17 }], lt);
    const qr = clamp((t - at('L6:الفرك') + 0.2) / 0.3), qj = E.out(clamp((t - at('L6:يضر') + 0.2) / 0.8));
    withCam(c, () => {
      cells(lt, { ice: 1, vessel: 0.5, tear: qj });
      // a lump of snow (the rubbing) slides back and forth over the skin surface
      if (qr > 0) { const sx = 540 + Math.sin(lt * 7) * 360, sy = 610; ctx.fillStyle = '#EEF3FA'; ctx.beginPath(); ctx.ellipse(sx, sy, 230, 110, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(150,170,210,.55)'; ctx.beginPath(); ctx.ellipse(sx + 30, sy + 50, 190, 50, 0, 0, TAU); ctx.fill();
        const r = rng(3); for (let i = 0; i < 16; i++) { const u = (lt * 2 + r()) % 1; ctx.fillStyle = `rgba(240,246,255,${0.9 * (1 - u)})`; ctx.beginPath(); ctx.arc(sx + (r() - 0.5) * 500, sy - 60 - u * 160, 5 + r() * 6, 0, TAU); ctx.fill(); } }
    });
    film(lt, false); scrim(0.86);
    return label(540, 1660, 'الفرك يضر الجلد', C.bad, (t - at('L6:يضر')) / 0.4, 'c');
  }
  // ---------------------------------------------------------------- 8. a kerosene heater in a room; the numb hand too close, a burn it cannot feel
  function heaterDraw(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.filter = 'blur(10px)'; ctx.beginPath(); ctx.ellipse(0, 0, 200, 26, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    const bg = ctx.createLinearGradient(-170, 0, 170, 0); bg.addColorStop(0, '#2A3A30'); bg.addColorStop(0.5, '#4A6A58'); bg.addColorStop(1, '#22302A'); ctx.fillStyle = bg; rr(ctx, -170, -360, 340, 350, 30); ctx.fill();
    ctx.fillStyle = '#1A1A1E'; rr(ctx, -110, -330, 220, 200, 20); ctx.fill();
    const fl = 0.85 + 0.15 * Math.sin(lt * 9); add(() => { glow(0, -230, 220, 'rgba(255,120,40,A)', 0.7 * fl); glow(0, -230, 90, 'rgba(255,220,140,A)', 0.8 * fl); });
    ctx.strokeStyle = 'rgba(40,30,20,.8)'; ctx.lineWidth = 5; for (let k = -90; k <= 90; k += 30) { ctx.beginPath(); ctx.moveTo(k, -330); ctx.lineTo(k, -130); ctx.stroke(); }
    ctx.fillStyle = '#5A7A68'; ctx.beginPath(); ctx.ellipse(0, -360, 170, 40, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#3A4A40'; rr(ctx, -40, -430, 80, 50, 12); ctx.fill();
    ctx.fillStyle = '#8AA090'; rr(ctx, 110, -90, 40, 24, 8); ctx.fill(); ctx.restore(); }
  function heater(lt, t) {
    const ts = at('L7:الصوبة') - at('L7'), tb = at('L7:ويحترق') - at('L7');
    const k0 = { x: 400, y: 1150, z: 0.75 }, c = camera([k0, { t: Math.max(0.7, ts + 0.3), x: 480, y: 1200, z: 0.95 }, { t: Math.max(ts + 1.2, tb - 0.2), x: 560, y: 1150, z: 1.1 }, { t: tb + 0.4, x: 600, y: 1080, z: 1.3, ease: E.out }, { t: tb + 2.4, x: 605, y: 1078, z: 1.32 }], lt);
    const qh = E.inout(clamp((t - at('L7') + 0.2) / Math.max(1, tb))), qb = E.out(clamp((t - at('L7:ويحترق') + 0.1) / 0.8));
    ctx.fillStyle = '#0E0A0A'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the room: a dark wall with a curtained window (snow outside), a rug on the floor
      const wg = ctx.createLinearGradient(0, 400, 0, 1500); wg.addColorStop(0, '#2A1E1A'); wg.addColorStop(1, '#3A2A22'); ctx.fillStyle = wg; ctx.fillRect(-700, 0, 2600, 1500);
      ctx.fillStyle = '#1A2440'; ctx.fillRect(-300, 500, 400, 500); snowWin(-300, 500, 400, 500, lt); ctx.fillStyle = '#6A2A2A'; ctx.fillRect(-340, 470, 90, 560); ctx.fillRect(60, 470, 90, 560);
      ctx.fillStyle = '#4A3428'; ctx.fillRect(-700, 1500, 2600, 900); ctx.fillStyle = '#7A2A30'; ctx.beginPath(); ctx.ellipse(500, 1560, 700, 120, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#C89A50'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(500, 1560, 640, 100, 0, 0, TAU); ctx.stroke();
      add(() => glow(330, 1300, 700, 'rgba(255,140,60,A)', 0.25));
      heaterDraw(330, 1480, 1.0, lt);
      // heat waves rising
      add(() => { for (let k = 0; k < 4; k++) { const u = (lt * 0.6 + k / 4) % 1; ctx.strokeStyle = `rgba(255,170,90,${0.3 * (1 - u)})`; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const yy = 1020 - u * 300 - i * 10, xx = 260 + k * 45 + Math.sin(i * 0.6 + lt * 3 + k) * 12; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } });
      // the hand comes towards the heater (from the right), fingers pointing left
      const hx = lerp(1300, 760, qh); handBack(hx, 1180, 0.9, -Math.PI / 2 - 0.05, { tip: 0.8, burn: qb });
      if (qb > 0) add(() => tipsOf(hx, 1180, 0.9, -Math.PI / 2 - 0.05).forEach(([x, y]) => glow(x, y, 60, 'rgba(255,60,50,A)', 0.6 * qb)));
    });
    film(lt, true); scrim(0.86);
    const [lx, ly] = proj(c, 820, 900);
    return label(clamp(lx, 220, 800), clamp(ly, 640, 1500), 'ما يحس', C.bad, (t - at('L7:يحس')) / 0.4, 'c') + rise((t - at('L7:ويحترق') + 0.1) / 0.4, card(C.bad, X, 'لا صوبة ولا نار'), center(1580));
  }
  function snowWin(x, y, w, h, lt) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#16203C'); g.addColorStop(1, '#3A4670'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); const r = rng(77); for (let i = 0; i < 40; i++) { const yy = y + ((r() * h + lt * (40 + r() * 40)) % h); ctx.fillStyle = 'rgba(240,246,255,.8)'; ctx.beginPath(); ctx.arc(x + r() * w, yy, 3 + r() * 3, 0, TAU); ctx.fill(); } ctx.restore(); ctx.strokeStyle = '#5A4436'; ctx.lineWidth = 14; ctx.strokeRect(x, y, w, h); ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke(); }
  // ---------------------------------------------------------------- 9. a warm cabin: the door opens on the snow, the wet jacket comes off
  function cabin(lt, t) {
    const td = at('L8:دافي') - at('L8'), tw = at('L8:المبلولة') - at('L8');
    const k0 = { x: 540, y: 1000, z: 0.9 }, c = camera([k0, { t: Math.max(0.7, td + 0.2), x: 460, y: 1020, z: 0.95 }, { t: Math.max(td + 1, tw - 0.2), x: 640, y: 1060, z: 1.05 }, { t: tw + 0.4, x: 700, y: 1100, z: 1.12, ease: E.out }, { t: tw + 2.4, x: 705, y: 1102, z: 1.13 }], lt);
    const qd = E.out(clamp((t - at('L8') + 0.2) / 1.0)), qw = E.out(clamp((t - at('L8:المبلولة') + 0.2) / 0.8));
    ctx.fillStyle = '#1A120E'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // a warm room in wood, a lamp, the door on the left open to the snowy dusk
      const wg = ctx.createLinearGradient(0, 200, 0, 1500); wg.addColorStop(0, '#5A3A26'); wg.addColorStop(1, '#7A5234'); ctx.fillStyle = wg; ctx.fillRect(-600, 0, 2400, 1500);
      ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 4; for (let y = 120; y < 1500; y += 90) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(1800, y); ctx.stroke(); }
      ctx.fillStyle = '#3A2618'; ctx.fillRect(-600, 1500, 2400, 900);
      ctx.fillStyle = '#16203C'; ctx.fillRect(-60, 560, 380, 940); snowWin(-60, 560, 380, 940, lt);
      // the door leaf swings open inward (towards the camera) with a Kreti sticker
      const dw = 380 * (1 - 0.85 * qd); ctx.fillStyle = '#6A4428'; ctx.fillRect(-60, 560, dw, 940); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 6; ctx.strokeRect(-50, 580, dw - 20, 900); if (dw > 120) kreti(-60 + dw / 2, 760, 70, 0.95);
      add(() => { glow(900, 500, 600, 'rgba(255,190,110,A)', 0.4); glow(900, 420, 90, 'rgba(255,230,170,A)', 0.8); }); ctx.fillStyle = '#C89A50'; ctx.beginPath(); ctx.moveTo(840, 380); ctx.lineTo(960, 380); ctx.lineTo(990, 460); ctx.lineTo(810, 460); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3A2A20'; ctx.fillRect(896, 0, 8, 380);
      // a coat hook with the wet jacket: it drips
      ctx.fillStyle = '#2A1A10'; ctx.fillRect(560, 700, 200, 20); ctx.fillStyle = '#8A8A90'; ctx.beginPath(); ctx.arc(660, 740, 14, 0, TAU); ctx.fill();
      const jy = lerp(760, 740, qw); const jg = ctx.createLinearGradient(520, 0, 800, 0); jg.addColorStop(0, '#2A3A5A'); jg.addColorStop(0.5, '#3A5A8A'); jg.addColorStop(1, '#22304A'); ctx.fillStyle = jg;
      ctx.beginPath(); ctx.moveTo(620, jy); ctx.lineTo(700, jy); ctx.lineTo(800, jy + 60); ctx.lineTo(830, jy + 420); ctx.lineTo(770, jy + 430); ctx.lineTo(760, jy + 200); ctx.lineTo(740, jy + 520); ctx.lineTo(580, jy + 520); ctx.lineTo(560, jy + 200); ctx.lineTo(550, jy + 430); ctx.lineTo(490, jy + 420); ctx.lineTo(520, jy + 60); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(660, jy + 10); ctx.lineTo(660, jy + 520); ctx.stroke();
      ctx.fillStyle = 'rgba(120,170,230,.35)'; ctx.beginPath(); ctx.ellipse(660, jy + 380, 120, 60, 0, 0, TAU); ctx.fill();
      for (let k = 0; k < 4; k++) { const u = (lt * 0.9 + k / 4) % 1; ctx.fillStyle = `rgba(150,200,255,${0.9 * (1 - u)})`; ctx.beginPath(); ctx.arc(600 + k * 40, jy + 530 + u * 900, 9, 0, TAU); ctx.fill(); }
      ctx.fillStyle = 'rgba(120,170,230,.3)'; ctx.beginPath(); ctx.ellipse(660, 1520, 160, 26, 0, 0, TAU); ctx.fill();
    });
    film(lt, true); scrim(0.86);
    return rise((t - at('L8:دافي') + 0.1) / 0.4, card(C.heat, DOOR, 'ادخل لمكان دافي'), center(1440)) + rise((t - at('L8:المبلولة') + 0.1) / 0.4, card(C.water, SHIRT, 'شيل الملابس المبلولة'), center(1580));
  }
  // ---------------------------------------------------------------- 10. a basin of warm water: 37-39 degrees, about 30 minutes, then a doctor
  function basin(lt, t) {
    const td = at('L9:دافية') - at('L9'), ts = at('L9:ساعة') - at('L9'), tdoc = at('L9:الطبيب') - at('L9');
    const k0 = { x: 540, y: 1150, z: 0.85 }, c = camera([k0, { t: Math.max(0.7, td + 0.2), x: 560, y: 1200, z: 1.0 }, { t: Math.max(td + 1, ts - 0.2), x: 520, y: 1230, z: 1.06 }, { t: ts + 0.4, x: 540, y: 1180, z: 0.95, ease: E.out }, { t: tdoc + 2.4, x: 545, y: 1170, z: 0.92 }], lt);
    const qin = E.inout(clamp((t - at('L9') + 0.1) / Math.max(1, td + 0.4)));
    ctx.fillStyle = '#1A120E'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      const wg = ctx.createLinearGradient(0, 300, 0, 1500); wg.addColorStop(0, '#5A3A26'); wg.addColorStop(1, '#7A5234'); ctx.fillStyle = wg; ctx.fillRect(-600, 0, 2400, 1420);
      ctx.fillStyle = '#6A4A30'; ctx.fillRect(-600, 1420, 2400, 60); ctx.fillStyle = '#4A3020'; ctx.fillRect(-600, 1480, 2400, 900);
      add(() => glow(540, 1300, 700, 'rgba(255,190,110,A)', 0.2));
      // the basin: back rim, water, the hand going in (fingers down), the front wall
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(540, 1480, 360, 40, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#B8C4D0'; ctx.beginPath(); ctx.ellipse(540, 1200, 340, 80, 0, 0, TAU); ctx.fill();
      const water = () => { ctx.beginPath(); ctx.ellipse(540, 1214, 306, 64, 0, 0, TAU); };
      ctx.fillStyle = '#5A9AD0'; water(); ctx.fill();
      handBack(lerp(760, 600, qin), lerp(950, 1170, qin), 0.95, Math.PI + 1.05, { cold: 0.3 * (1 - qin) });
      // the water surface over the submerged fingers, ripples
      ctx.save(); water(); ctx.clip(); ctx.beginPath(); ctx.rect(0, 1206, 1080, 200); ctx.clip(); ctx.fillStyle = 'rgba(90,154,208,.78)'; ctx.fillRect(200, 1150, 700, 200); ctx.restore();
      ctx.strokeStyle = 'rgba(220,240,255,.5)'; ctx.lineWidth = 4; for (let k = 0; k < 3; k++) { const u = (lt * 0.5 + k / 3) % 1; ctx.beginPath(); ctx.ellipse(560, 1214, 80 + u * 200, 16 + u * 40, 0, 0, TAU); ctx.globalAlpha = 1 - u; ctx.stroke(); ctx.globalAlpha = 1; }
      const fg = ctx.createLinearGradient(180, 0, 900, 0); fg.addColorStop(0, '#8A96A6'); fg.addColorStop(0.5, '#D8E0EA'); fg.addColorStop(1, '#7A8696'); ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(200, 1214); ctx.quadraticCurveTo(540, 1300, 880, 1214); ctx.lineTo(820, 1460); ctx.quadraticCurveTo(540, 1520, 260, 1460); ctx.closePath(); ctx.fill();
      // steam, gentle
      add(() => { for (let k = 0; k < 5; k++) { const u = (lt * 0.35 + k / 5) % 1; glow(360 + k * 90 + Math.sin(lt + k) * 20, 1150 - u * 380, 60 + u * 60, 'rgba(255,240,230,A)', 0.18 * (1 - u)); } });
    });
    film(lt, true); scrim(0.86);
    const thermo = `<div style="display:flex;align-items:center;gap:18px;padding:16px 36px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${C.heat}">${iconSvg(C.heat, 64, THERMO, 2.4)}<div style="font-weight:900;font-size:64px;color:#fff">${num('37–39°')}</div></div>`;
    const clock = `<div style="display:flex;align-items:center;gap:18px;padding:16px 36px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${C.good}">${iconSvg(C.good, 64, ICON.clock, 2.4)}<div style="font-weight:900;font-size:56px;color:#fff;direction:rtl">${num('30')} دقيقة</div></div>`;
    return rise((t - at('L9:دافية') + 0.1) / 0.4, thermo, center(1300)) + rise((t - at('L9:ساعة') + 0.1) / 0.4, clock, center(1440))
      + rise((t - at('L9:الطبيب') + 0.1) / 0.4, card(C.good, DOC, 'راجع الطبيب'), center(1580));
  }
  // ---------------------------------------------------------------- 11. the mountain at night, end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10'), tr = at('L10:رايح') - at('L10');
    const k0 = { x: 560, y: 1500, z: 0.7 }, c = camera([k0, { t: Math.max(0.6, tr), x: 600, y: 1300, z: 0.64 }, { t: Math.max(tr + 0.6, tk - 0.2), x: 620, y: 900, z: 0.58 }, { t: tk + 3, x: 640, y: 760, z: 0.55 }], lt);
    mountains(c, k0, lt, { cars: true });
    snowfall(lt, 1, 9, 110); dim(clamp((t - at('L10:كريتيفيا') + 0.6) / 0.6) * 0.92); film(lt, false); scrim(0.7);
    return endCard((t - at('L10:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipU' }, draw: sky },
    { from: 'L2', enter: { type: 'dip' }, draw: freeze },
    { from: 'L3', enter: { type: 'pull', x: 507, y: 741 }, draw: spots },
    { from: 'L4', enter: { type: 'zoom', x: 780, y: 940 }, draw: vessels },
    { from: 'L5', enter: { type: 'cut' }, draw: signs },
    { from: 'L6', enter: { type: 'morph' }, draw: rubbing },
    { from: 'L7', enter: { type: 'iris', x: 487, y: 1035, color: 'rgba(255,140,60,A)' }, draw: heater },
    { from: 'L8', enter: { type: 'reveal', x: 140, y: 1000, color: 'rgba(255,190,110,A)' }, draw: cabin },
    { from: 'L9', enter: { type: 'whipL' }, draw: basin },
    { from: 'L10', enter: { type: 'pull', x: 540, y: 1300 }, draw: end }
  ];
})();
