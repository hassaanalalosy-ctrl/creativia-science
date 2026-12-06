// Reel: the camel's advice. A parable (psychology of advice) with two verified facts.
// Biology: in hot summer a dromedary goes about a week without drinking and tolerates losing about 30% of its body weight as
// water (Schmidt-Nielsen, Desert Animals; WorldAtlas; Ripley's "a week without drinking"; NHM: the hump is fat, not water).
// Humans: most people do not last more than about 3 days without water, much less in desert heat (Healthline; Medical News Today;
// HowStuffWorks "3 to 5 days in temperate conditions"). Psychology: survivorship bias (Britannica): we hear from those who made it.
// Owner rule: the camel is NOT seen before line 2 "…الجمل!": the advice comes from off screen (sound arcs from the right edge).
// Worlds: a hot desert at noon, a traveller walks (sound arcs from the right) → whipL: time-lapse, the sun crosses 7 times → cut:
// close on his puzzled face, at "الجمل" the camera slides right and pulls out: a camel chewing beside him → zoom: low hero shot of
// the camel against the sun, a check → reveal: x-ray infographic, the camel, 7 summer suns → morph: its water level falls 30%, fine
// → whipR: split, camel vs human, 3 days, less in the heat → dip: two trails, the human one ends at an empty bottle, vultures → iris:
// portals of other lives (camel, fish, bird, rich man, climber) all giving advice → whipU: a mountain summit, climbers cheering →
// none: the crane down shows the ones who fell, silent → zoom: the desert fork, his bottle on his pack → morph: the camel's hump
// glows (its success), the same hump on him is a red cross → pull: dusk, they walk apart, end card.
// Kreti: a patch on the traveller's backpack, the end card. Colours: heat, water, gold (the camel), good, bad, brand (the idea).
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
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 620); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 620); };
  const kreti = (x, y, s, a = 0.95) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const big = (txt, col, size = 110) => `<div style="direction:rtl;font-weight:900;font-size:${size}px;line-height:1.1;color:${col};text-shadow:0 0 50px ${col}88,0 4px 16px rgba(0,0,0,.7);text-align:center">${txt}</div>`;
  const CROSS = 'M6 6 L18 18 M18 6 L6 18';
  const MUTE = 'M4 9 H8 L13 5 V19 L8 15 H4 Z M16 9 L21 14 M21 9 L16 14';
  const SPEAK = 'M4 9 H8 L13 5 V19 L8 15 H4 Z M16 9 C17.5 10.5 17.5 13.5 16 15 M18.5 6.5 C21.5 9.5 21.5 14.5 18.5 17.5';
  const BULB = 'M9 18 H15 M10 21 H14 M12 3 a6 6 0 0 0 -3.5 10.9 V16 H15.5 V13.9 A6 6 0 0 0 12 3 Z';
  const FLOOR = 1560, HOR = 1300;
  const SKIN = '#C68E62', SKIN_D = '#A06F48';

  // ---------------------------------------------------------------- the desert: sky (sun position by "day phase"), far and mid dunes, sand
  function dunes(w, h, base, amp, seed, cLight, cBody, cShade) { return layer(w, h, g => { const r = rng(seed), waves = [];
      for (let i = 0; i < 5; i++) waves.push([0.0012 + r() * 0.004, r() * TAU, amp * (0.25 + r() * 0.6)]);
      const y = x => base - waves.reduce((acc, [f, p, a]) => acc + a * Math.pow(0.5 + 0.5 * Math.sin(x * f + p), 1.6), 0);
      const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), L = hex(cLight), B = hex(cBody), S = hex(cShade);
      for (let x = 0; x < w; x += 2) { const y0 = y(x), sl = clamp((y(x + 6) - y(x - 6)) / 6, -1, 1), u = Math.abs(sl), T = sl > 0 ? S : L, col = B.map((v, i) => Math.round(lerp(v, T[i], Math.pow(u, 0.6)))); g.fillStyle = `rgb(${col})`; g.fillRect(x, y0, 2, h - y0); }
      const sg = g.createLinearGradient(0, base - amp * 2, 0, h); sg.addColorStop(0, 'rgba(255,240,215,.0)'); sg.addColorStop(1, 'rgba(150,95,45,.25)'); g.globalCompositeOperation = 'source-atop'; g.fillStyle = sg; g.fillRect(0, 0, w, h); }); }
  const DFAR = dunes(3600, 520, 330, 150, 3, '#EED3A2', '#E2BD84', '#CFA36A');
  const DMID = dunes(3600, 640, 420, 230, 9, '#E9C48A', '#D9A666', '#B98144');
  const SAND = layer(4400, 1400, g => { const sg = g.createLinearGradient(0, 0, 0, 1400); sg.addColorStop(0, '#E7C185'); sg.addColorStop(0.35, '#DDB06E'); sg.addColorStop(1, '#B9844A'); g.fillStyle = sg; g.fillRect(0, 0, 4400, 1400);
    const r = rng(41); g.lineWidth = 3; for (let i = 0; i < 260; i++) { const x = r() * 4400, y = 40 + r() * 1360, w = 60 + r() * 160 * (0.4 + y / 1400); g.strokeStyle = `rgba(150,100,50,${0.12 + r() * 0.12})`; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y - 8, x + w, y); g.stroke(); g.strokeStyle = 'rgba(255,240,210,.18)'; g.beginPath(); g.moveTo(x, y - 4); g.quadraticCurveTo(x + w / 2, y - 12, x + w, y - 4); g.stroke(); }
    for (let i = 0; i < 1400; i++) { g.fillStyle = r() < 0.5 ? 'rgba(120,80,40,.18)' : 'rgba(255,240,210,.2)'; g.fillRect(r() * 4400, r() * 1400, 3, 3); } });
  const STARS = layer(1080, 1300, g => { const r = rng(77); for (let i = 0; i < 180; i++) { g.fillStyle = `rgba(240,240,255,${0.3 + r() * 0.6})`; const s = r() < 0.1 ? 4 : 2; g.fillRect(r() * 1080, r() * 1300, s, s); } });
  function skyCol(e) { // e = sun elevation -1..1 → [top, horizon]
    const day = [[70, 150, 215], [246, 226, 188]], dusk = [[40, 50, 110], [250, 140, 80]], night = [[6, 8, 22], [24, 28, 58]];
    const mix = (a, b, u) => a.map((v, i) => Math.round(lerp(v, b[i], u)));
    let top, hor; if (e >= 0) { const u = clamp(e / 0.5); top = mix(dusk[0], day[0], u); hor = mix(dusk[1], day[1], u); } else { const u = clamp(-e / 0.3); top = mix(dusk[0], night[0], u); hor = mix(dusk[1], night[1], u); }
    return [`rgb(${top})`, `rgb(${hor})`];
  }
  // o: sunA (day phase, 0 sunrise, 0.25 noon, 0.5 sunset), heat (red harsh tint), dusk, shimmer
  function desert(c, k0, lt, o = {}) {
    const sunA = o.sunA === undefined ? 0.3 : o.sunA, e = Math.sin(TAU * sunA);
    const [top, hor] = skyCol(e); const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, top); sg.addColorStop(0.62, hor); sg.addColorStop(1, hor); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    if (e < 0.1) { ctx.globalAlpha = clamp((0.1 - e) / 0.3); ctx.drawImage(STARS, 0, 0); ctx.globalAlpha = 1; }
    // the sun (screen space, slight parallax)
    const p = camD(c, k0, 0.08), ang = Math.PI * (1 - 2 * sunA), sx = 540 + 640 * Math.cos(ang) - (p.x - k0.x), sy = 1240 - 680 * Math.sin(ang) - (p.y - k0.y) * 0.5;
    if (e > -0.15) { add(() => { glow(sx, sy, 520, 'rgba(255,220,150,A)', 0.45 * clamp(e + 0.6)); glow(sx, sy, 160, 'rgba(255,250,230,A)', 0.9); });
      ctx.fillStyle = e > 0.3 ? '#FFFBEA' : '#FFD9A0'; ctx.beginPath(); ctx.arc(sx, sy, 58, 0, TAU); ctx.fill(); add(() => glow(sx, sy, 90, 'rgba(255,255,240,A)', 0.8));
      if (o.rays) add(() => { for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + lt * 0.08; ctx.strokeStyle = `rgba(255,240,200,${0.07 * o.rays})`; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 90, sy + Math.sin(a) * 90); ctx.lineTo(sx + Math.cos(a) * 900, sy + Math.sin(a) * 900); ctx.stroke(); } }); }
    o.sun = [sx, sy];
    const shade = e >= 0 ? 1 - 0.45 * clamp(1 - e / 0.4) : 0.35;
    ctx.save(); ctx.filter = shade < 0.98 ? `brightness(${shade.toFixed(2)})` : 'none';
    withCam(camD(c, k0, 0.3), () => ctx.drawImage(DFAR, -1260, HOR - 300));
    // mirage: a bright shimmering band where the sky meets the far dunes
    if (o.shimmer !== false && e > 0.2) withCam(camD(c, k0, 0.3), () => { for (let k = 0; k < 6; k++) { const y = HOR - 40 + k * 14 + Math.sin(lt * 3 + k) * 4; ctx.fillStyle = `rgba(230,240,255,${0.12 - k * 0.015})`; ctx.fillRect(-1300, y, 3700, 8 + Math.sin(lt * 5 + k * 2) * 3); } });
    withCam(camD(c, k0, 0.6), () => ctx.drawImage(DMID, -1260, HOR - 260));
    withCam(c, () => ctx.drawImage(SAND, -1700, HOR + 40));
    ctx.restore();
    o.fgDraw = () => { if (o.fg === false) return; withCam(camD(c, k0, 1.25), () => { const r = rng(o.fgSeed || 21); for (let i = 0; i < 6; i++) { const x = -700 + i * 420 + r() * 200, y = FLOOR + 180 + r() * 160;
      ctx.fillStyle = 'rgba(90,50,20,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 6, 70, 12, 0, 0, TAU); ctx.fill();
      if (r() < 0.5) { ctx.fillStyle = '#8A6A4A'; ctx.beginPath(); ctx.moveTo(x - 60, y + 4); ctx.quadraticCurveTo(x - 50, y - 50, x, y - 56); ctx.quadraticCurveTo(x + 56, y - 40, x + 60, y + 4); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,230,190,.25)'; ctx.beginPath(); ctx.ellipse(x - 14, y - 36, 26, 10, -0.3, 0, TAU); ctx.fill(); }
      else { ctx.strokeStyle = '#6E5A3A'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let k = 0; k < 11; k++) { const a = -Math.PI / 2 + (k - 5) * 0.22; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * 40, y + Math.sin(a) * 30, x + Math.cos(a) * 70, y + Math.sin(a) * 60); ctx.stroke(); } ctx.fillStyle = '#7C8A4A'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.arc(x + (r() - 0.5) * 100, y - 20 - r() * 40, 7, 0, TAU); ctx.fill(); } } } }); };
    if (o.heat > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(255,120,80,${0.35 * o.heat})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    if (o.dusk > 0) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = `rgba(255,120,60,${0.5 * o.dusk})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }
  function sandDust(lt, a, seed = 5) { if (a <= 0.01) return; const r = rng(seed); add(() => { for (let i = 0; i < 60; i++) { const sp = 60 + r() * 120, x = (r() * W + lt * sp) % W, y = 900 + r() * 1000 + Math.sin(lt * 2 + i) * 20; ctx.fillStyle = `rgba(255,230,190,${(0.12 + r() * 0.2) * a})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2, 0, TAU); ctx.fill(); } }); }
  // the advice comes from off screen: soft sound arcs from the right edge (screen space)
  function voiceArcs(lt, a, y = 1000) { if (a <= 0.01) return; for (let k = 0; k < 3; k++) { const u = (lt * 1.2 + k / 3) % 1; ctx.strokeStyle = `rgba(255,209,102,${0.85 * a * Math.sin(Math.PI * u)})`; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(W + 40, y, 60 + u * 170, Math.PI * 0.78, Math.PI * 1.22); ctx.stroke(); } }

  // ---------------------------------------------------------------- the traveller: side view facing right; origin between the feet, height ~ 440 * s
  // a right hand gripping a backpack strap, seen from the thumb side: the back of the hand, the index finger curled round the strap
  // (two joints), the other fingers' tips tucked below, the thumb lying over the strap on top. Drawn about as long as the face.
  function fist(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = SKIN_D; rr(ctx, -30, -10, 22, 26, 9); ctx.fill(); // wrist
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(-16, -14); ctx.quadraticCurveTo(4, -20, 22, -14); ctx.quadraticCurveTo(30, -4, 26, 10); ctx.lineTo(18, 22); ctx.quadraticCurveTo(-2, 26, -16, 18); ctx.closePath(); ctx.fill(); // back of the hand
    for (let k = 0; k < 3; k++) { ctx.fillStyle = k % 2 ? SKIN : '#BC845A'; rr(ctx, 14, 12 + k * 9, 20, 11, 5); ctx.fill(); } // the lower fingers' tips, tucked under
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(20, -14); ctx.quadraticCurveTo(36, -14, 38, 0); ctx.quadraticCurveTo(38, 12, 28, 14); ctx.lineTo(22, 6); ctx.closePath(); ctx.fill(); // the curled index finger
    ctx.strokeStyle = SKIN_D; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(30, -12); ctx.quadraticCurveTo(34, -6, 30, -1); ctx.moveTo(22, -12); ctx.lineTo(22, 8); ctx.stroke(); // knuckle and joint lines
    ctx.fillStyle = '#E2B28A'; rr(ctx, 30, 2, 8, 9, 3); ctx.fill(); // nail
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(-6, -16); ctx.quadraticCurveTo(14, -30, 32, -24); ctx.quadraticCurveTo(36, -20, 30, -16); ctx.quadraticCurveTo(12, -14, 0, -6); ctx.closePath(); ctx.fill(); // thumb over the strap
    ctx.fillStyle = '#E2B28A'; ctx.beginPath(); ctx.ellipse(30, -21, 5, 3.5, -0.2, 0, TAU); ctx.fill();
    ctx.restore(); }
  function shemagh(g, cx, cy) { // the red and white checked cloth pattern clipped to the current path
    g.fillStyle = '#F2EEE6'; g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(190,40,50,.75)';
    for (let x = cx - 80; x < cx + 80; x += 14) for (let y = cy - 90; y < cy + 140; y += 14) if (((x - cx + 80) / 14 + (y - cy + 90) / 14) % 2 < 1) g.fillRect(x, y, 6, 6);
    g.restore(); }
  function man(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const wk = o.walk || 0, ph = t * 5.2, sw = Math.sin(ph) * 0.42 * wk, bob = Math.abs(Math.cos(ph)) * 6 * wk;
    ctx.fillStyle = 'rgba(90,50,20,.32)'; ctx.beginPath(); ctx.ellipse(0, 3, 90, 14, 0, 0, TAU); ctx.fill();
    ctx.translate(0, -bob);
    const leg = (a, col) => { const hx = 0, hy = -205, kx = hx + Math.sin(a) * 100, ky = hy + Math.cos(a) * 100, b = a - Math.max(0, -a) * 1.1 - 0.05, fx = kx + Math.sin(b) * 100, fy = ky + Math.cos(b) * 100;
      ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(kx, ky); ctx.stroke(); ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
      ctx.fillStyle = '#4A3424'; rr(ctx, fx - 16, fy - 10, 50, 22, 9); ctx.fill(); ctx.fillStyle = '#2E2016'; ctx.fillRect(fx - 16, fy + 6, 50, 6); };
    leg(-sw, '#3E3A36'); // far leg (darker)
    { const fa = -sw * 0.8; ctx.strokeStyle = '#A8987A'; ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(10, -330); const ex = 10 + Math.sin(fa) * 70, ey = -330 + Math.cos(fa) * 70; ctx.lineTo(ex, ey); ctx.lineTo(ex + Math.sin(fa + 0.5) * 62, ey + Math.cos(fa + 0.5) * 62); ctx.stroke(); ctx.fillStyle = SKIN_D; ctx.beginPath(); ctx.arc(ex + Math.sin(fa + 0.5) * 72, ey + Math.cos(fa + 0.5) * 72, 15, 0, TAU); ctx.fill(); } // far arm, behind the body
    // backpack (behind the back) with a water bottle in its side pocket and the Kreti patch
    ctx.fillStyle = '#56663F'; rr(ctx, -92, -350, 70, 150, 20); ctx.fill(); ctx.fillStyle = '#48563A'; rr(ctx, -98, -260, 40, 66, 12); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-88, -300); ctx.lineTo(-26, -300); ctx.stroke();
    if (o.bottle !== false) { const bg = o.bottleGlow || 0; if (bg > 0) add(() => glow(-100, -330, 90, o.bottleCol || 'rgba(124,242,154,A)', 0.6 * bg));
      ctx.fillStyle = 'rgba(160,215,255,.95)'; rr(ctx, -116, -360, 30, 84, 10); ctx.fill(); ctx.fillStyle = '#58AEFF'; rr(ctx, -116, -326, 30, 50, 8); ctx.fill(); ctx.fillStyle = '#2B6CB8'; rr(ctx, -112, -376, 22, 18, 5); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-110, -352, 5, 40); }
    kreti(-58, -240, 40, 0.95);
    leg(sw, '#4E4842'); // near leg
    // torso: a loose beige shirt with folds, belt
    const tg = ctx.createLinearGradient(-40, 0, 50, 0); tg.addColorStop(0, '#BFAE88'); tg.addColorStop(1, '#DDCCA6'); ctx.fillStyle = tg;
    ctx.beginPath(); ctx.moveTo(-34, -352); ctx.quadraticCurveTo(10, -366, 40, -348); ctx.quadraticCurveTo(52, -280, 44, -196); ctx.lineTo(-30, -196); ctx.quadraticCurveTo(-40, -280, -34, -352); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(110,90,60,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -330); ctx.quadraticCurveTo(10, -280, 4, -220); ctx.moveTo(28, -320); ctx.quadraticCurveTo(36, -270, 30, -230); ctx.stroke();
    ctx.fillStyle = '#5A4030'; ctx.fillRect(-32, -210, 78, 14);
    // strap over the shoulder and down the chest
    ctx.strokeStyle = '#3E4A2E'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-30, -350); ctx.quadraticCurveTo(20, -360, 30, -330); ctx.lineTo(34, -230); ctx.stroke();
    // near arm: shoulder, upper arm down, elbow, forearm up to the hand on the strap (sleeve with a fold)
    ctx.strokeStyle = '#CDBB94'; ctx.lineCap = 'round'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(4, -330); ctx.lineTo(-4, -262); ctx.stroke();
    ctx.lineWidth = 28; ctx.beginPath(); ctx.moveTo(-4, -262); ctx.lineTo(22, -300); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,100,70,.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, -272); ctx.quadraticCurveTo(-4, -266, 6, -272); ctx.stroke();
    fist(36, -300, 0.95);
    ctx.save(); ctx.translate(12, -382); ctx.scale(0.74, 0.74); ctx.translate(-12, 382 - 6);
    // neck, head facing right: profile with nose, eye, brow, short beard; the shemagh wrapped over the head with a tail behind
    ctx.fillStyle = SKIN_D; ctx.fillRect(-2, -384, 30, 34);
    ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(-14, -440); ctx.quadraticCurveTo(-18, -470, 14, -478); ctx.quadraticCurveTo(44, -476, 50, -446); ctx.lineTo(60, -424); ctx.quadraticCurveTo(62, -418, 54, -416); ctx.lineTo(52, -402); ctx.quadraticCurveTo(48, -384, 26, -382); ctx.quadraticCurveTo(-6, -382, -14, -410); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2A1C14'; ctx.beginPath(); ctx.moveTo(10, -406); ctx.quadraticCurveTo(30, -386, 50, -398); ctx.lineTo(52, -392); ctx.quadraticCurveTo(46, -380, 26, -380); ctx.quadraticCurveTo(4, -382, 0, -402); ctx.closePath(); ctx.fill(); // beard
    ctx.fillStyle = '#1A120C'; ctx.beginPath(); ctx.ellipse(38, -440, 4, 5, 0, 0, TAU); ctx.fill(); // eye
    const br = o.puzzled || 0; ctx.strokeStyle = '#2A1C14'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(28, -452 - 6 * br); ctx.quadraticCurveTo(38, -458 - 10 * br, 48, -452 - 4 * br); ctx.stroke();
    ctx.strokeStyle = '#7A4E34'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(44, -404); ctx.lineTo(52, -404 + 2 * br); ctx.stroke(); // mouth
    ctx.beginPath(); ctx.moveTo(-26, -440); ctx.quadraticCurveTo(-30, -494, 16, -500); ctx.quadraticCurveTo(54, -498, 54, -454); ctx.lineTo(48, -450); ctx.quadraticCurveTo(30, -462, 8, -458); ctx.quadraticCurveTo(-4, -430, -10, -400); ctx.lineTo(-40, -350); ctx.quadraticCurveTo(-52, -380, -26, -440); ctx.closePath(); shemagh(ctx, 0, -440);
    ctx.strokeStyle = 'rgba(150,40,50,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-20, -470); ctx.quadraticCurveTo(10, -488, 46, -470); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }
  // ---------------------------------------------------------------- the camel (a dromedary) facing left; origin between the feet; hump top ~ 540 * s
  function camel(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const wk = o.walk || 0, ph = t * 3.4, chew = Math.sin(t * 6) * 4 * (o.chew === undefined ? 1 : o.chew);
    const body = '#C99A5B', light = '#E3BC7E', dark = '#9E7240';
    ctx.fillStyle = 'rgba(90,50,20,.3)'; ctx.beginPath(); ctx.ellipse(10, 3, 230, 18, 0, 0, TAU); ctx.fill();
    // legs: long, a knobbed knee, a wide pad foot; the far pair darker
    const leg = (lx, phase, far, hind) => { const a = Math.sin(ph + phase) * 0.28 * wk, col = far ? dark : body, sh = far ? '#7E5630' : '#A87A42';
      const kx = lx + Math.sin(a) * 150 + (hind ? 22 : -4), ky = hind ? -190 : -175, fx = lx + Math.sin(a) * 60 + (hind ? 6 : -4), fy = -10;
      ctx.fillStyle = col; ctx.beginPath(); if (hind) { ctx.moveTo(lx - 44, -340); ctx.quadraticCurveTo(lx + 50, -360, lx + 40, -300); ctx.quadraticCurveTo(kx + 20, -230, kx + 10, ky); ctx.lineTo(kx - 14, ky); ctx.quadraticCurveTo(lx - 30, -250, lx - 44, -340); }
      else { ctx.moveTo(lx - 28, -330); ctx.lineTo(lx + 26, -330); ctx.quadraticCurveTo(lx + 20, -250, kx + 13, ky); ctx.lineTo(kx - 13, ky); ctx.quadraticCurveTo(lx - 20, -260, lx - 28, -330); } ctx.closePath(); ctx.fill();
      ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy - 8); ctx.stroke();
      ctx.fillStyle = sh; ctx.beginPath(); ctx.ellipse(kx, ky + 4, 14, 17, 0, 0, TAU); ctx.fill(); // knee / hock callus
      ctx.fillStyle = far ? '#6E4C2A' : '#7E5A34'; ctx.beginPath(); ctx.ellipse(fx - 14, fy, 18, 11, 0, 0, TAU); ctx.ellipse(fx + 10, fy, 18, 11, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(fx - 2, fy - 8, 3, 14); }; // two-toed pad
    leg(-110, Math.PI, true, false); leg(140, 0, true, true);
    // tail
    ctx.strokeStyle = dark; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(196, -400); ctx.quadraticCurveTo(222, -340, 210, -270); ctx.stroke(); ctx.fillStyle = '#6E4C2A'; ctx.beginPath(); ctx.ellipse(210, -262, 10, 22, 0.1, 0, TAU); ctx.fill();
    // body with the hump
    const bg = ctx.createLinearGradient(0, -540, 0, -270); bg.addColorStop(0, light); bg.addColorStop(0.6, body); bg.addColorStop(1, dark); ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(-170, -380); ctx.quadraticCurveTo(-150, -430, -80, -436); ctx.quadraticCurveTo(-30, -540, 40, -540); ctx.quadraticCurveTo(120, -540, 150, -440); ctx.quadraticCurveTo(206, -430, 206, -380); ctx.quadraticCurveTo(206, -300, 150, -290); ctx.quadraticCurveTo(10, -266, -130, -296); ctx.quadraticCurveTo(-180, -320, -170, -380); ctx.closePath(); ctx.fill();
    const hg = o.humpGlow || 0; if (hg > 0) add(() => { glow(40, -480, 200, o.humpCol || 'rgba(255,209,102,A)', 0.7 * hg); });
    ctx.strokeStyle = 'rgba(255,240,210,.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-60, -446); ctx.quadraticCurveTo(-20, -530, 40, -534); ctx.stroke(); // hump light
    ctx.strokeStyle = 'rgba(110,70,30,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-120, -320); ctx.quadraticCurveTo(-90, -360, -60, -330); ctx.moveTo(110, -330); ctx.quadraticCurveTo(140, -360, 170, -330); ctx.stroke(); // shoulder and hip shapes
    const r = rng(5); ctx.fillStyle = 'rgba(140,95,50,.5)'; for (let i = 0; i < 26; i++) { const a = Math.PI * (1.1 + r() * 0.8); ctx.beginPath(); ctx.ellipse(40 + Math.cos(a) * 80, -460 + Math.sin(a) * 70, 10, 4, a, 0, TAU); ctx.fill(); } // shaggy hump hair
    leg(-80, 0, false, false); leg(170, Math.PI, false, true);
    // neck: dips forward and down from the chest, then rises to the head (an S)
    const ng = ctx.createLinearGradient(-380, 0, -140, 0); ng.addColorStop(0, light); ng.addColorStop(1, body); ctx.fillStyle = ng;
    const hy = -560 + Math.sin(t * 1.3) * 6;
    ctx.beginPath(); ctx.moveTo(-110, -430); ctx.lineTo(-150, -424); ctx.quadraticCurveTo(-250, -420, -290, hy + 70); ctx.quadraticCurveTo(-300, hy + 20, -310, hy + 10); ctx.lineTo(-340, hy + 40); ctx.quadraticCurveTo(-320, hy + 140, -250, -360); ctx.quadraticCurveTo(-200, -320, -150, -320); ctx.lineTo(-110, -340); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(120,80,40,.45)'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.ellipse(-180 - k * 18, -420 + k * 6 - (k > 3 ? (k - 3) * 22 : 0), 9, 4, -0.6, 0, TAU); ctx.fill(); } // neck mane
    // head: long, a heavy brow, droopy lips that chew, a nostril slit, a small round ear
    ctx.save(); ctx.translate(-320, hy);
    ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(10, 4, 18, 12, -0.4, 0, TAU); ctx.fill(); // ear
    ctx.fillStyle = light; ctx.beginPath(); ctx.moveTo(30, 40); ctx.quadraticCurveTo(10, -26, -40, -18); ctx.quadraticCurveTo(-96, -10, -112, 20); ctx.quadraticCurveTo(-120, 40, -108, 52); ctx.lineTo(-60, 60); ctx.quadraticCurveTo(0, 70, 30, 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#B98C52'; ctx.beginPath(); ctx.moveTo(-110, 48 + chew * 0.3); ctx.quadraticCurveTo(-118, 70 + chew, -90, 74 + chew); ctx.quadraticCurveTo(-64, 72 + chew, -56, 58); ctx.closePath(); ctx.fill(); // lower lip (chewing)
    ctx.strokeStyle = '#7E5A34'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-100, 8); ctx.quadraticCurveTo(-92, 16, -98, 24); ctx.stroke(); // nostril
    ctx.beginPath(); ctx.moveTo(-112, 46); ctx.quadraticCurveTo(-90, 54, -62, 50); ctx.stroke(); // mouth line
    ctx.fillStyle = '#2A1A10'; ctx.beginPath(); ctx.ellipse(-30, -2, 9, 8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-33, -5, 2.5, 0, TAU); ctx.fill();
    const lid = o.smug === undefined ? 0.5 : o.smug; ctx.fillStyle = light; ctx.beginPath(); ctx.ellipse(-30, -2 - 10 + lid * 8, 13, 10, 0, Math.PI, TAU); ctx.fill(); // heavy lid
    ctx.strokeStyle = '#2A1A10'; ctx.lineWidth = 2.5; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-40 + k * 6, -4 + lid * 6); ctx.lineTo(-46 + k * 5, 4 + lid * 6); ctx.stroke(); } // lashes
    ctx.strokeStyle = 'rgba(110,70,30,.6)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-50, -16); ctx.quadraticCurveTo(-30, -24, -10, -16); ctx.stroke(); // brow ridge
    ctx.restore();
    ctx.restore(); }
  // footprints: o.from, o.to (world x), y, step, kind 'man' | 'camel', fade
  function prints(x0, x1, y, step, kind, a = 1, wob = 1e9) { for (let x = x0; x < x1; x += step) { const k = Math.round((x - x0) / step), dy = (k % 2 ? 1 : -1) * (kind === 'man' ? 12 : 20) + (x > wob ? Math.sin(k * 1.7) * (x - wob) * 0.25 : 0); ctx.fillStyle = `rgba(120,75,35,${0.45 * a})`; ctx.beginPath(); if (kind === 'man') ctx.ellipse(x, y + dy, 16, 7, 0, 0, TAU); else { ctx.ellipse(x, y + dy, 20, 12, 0, 0, TAU); } ctx.fill(); ctx.fillStyle = `rgba(255,235,200,${0.25 * a})`; ctx.fillRect(x - 12, y + dy - 9, 24, 3); } }
  function bottleOnSand(x, y, s = 1) { ctx.fillStyle = 'rgba(90,50,20,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 18, 60 * s, 10 * s, 0, 0, TAU); ctx.fill(); ctx.save(); ctx.translate(x, y); ctx.rotate(-1.35); ctx.scale(s, s); ctx.fillStyle = 'rgba(230,240,250,.55)'; ctx.beginPath(); ctx.moveTo(-16, -50); ctx.lineTo(16, -50); ctx.lineTo(14, -10); ctx.lineTo(18, 10); ctx.lineTo(16, 46); ctx.lineTo(-16, 46); ctx.lineTo(-12, 12); ctx.lineTo(-18, -8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-12, -66, 24, 14); ctx.restore(); }
  function vulture(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const f = Math.sin(t * 4) * 10; ctx.fillStyle = '#2A1E18'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-40, -20 - f, -90, -6 - f); ctx.lineTo(-60, 4); ctx.lineTo(-30, 6); ctx.lineTo(0, 10); ctx.lineTo(30, 6); ctx.lineTo(60, 4); ctx.lineTo(90, -6 - f); ctx.quadraticCurveTo(40, -20 - f, 0, 0); ctx.fill(); ctx.restore(); }

  // ---------------------------------------------------------------- 1. hook: the traveller walks in the noon heat; the advice comes from off screen (right)
  function hook(lt, t) {
    const tm = at('L0:مي') - at('L0'), ta = at('L0:أبد') - at('L0'), mx = 380 + lt * 70;
    const k0 = { x: 540, y: 1250, z: 0.85 }, c = camera([k0, { t: Math.max(0.8, tm - 0.4), x: mx - 40, y: 1260, z: 1.15 }, { t: ta + 0.1, x: mx - 120, y: 1240, z: 1.7, ease: E.out }, { t: ta + 2.5, x: mx - 90, y: 1250, z: 1.8 }], lt);
    const qx = E.out(clamp((t - at('L0:أبد') + 0.05) / 0.35)), qb = E.out(clamp((t - at('L0:مي') + 0.1) / 0.4));
    const DO = { sunA: 0.31, rays: 1 }; desert(c, k0, lt, DO);
    withCam(c, () => { prints(-400, mx - 60, FLOOR + 8, 70, 'man', 0.8); man(mx, FLOOR, 1.25, lt, { walk: 1, bottleGlow: qb * (1 - qx), bottleCol: 'rgba(88,174,255,A)' });
      if (qx > 0) { const bx = mx - 126, by = FLOOR - 400; ctx.save(); ctx.translate(bx, by); ctx.scale(0.6 + 0.4 * E.back(qx), 0.6 + 0.4 * E.back(qx)); ctx.globalAlpha = clamp(qx * 3); ctx.lineCap = 'round'; for (const [w, col] of [[26, 'rgba(20,10,10,.85)'], [14, C.bad]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-42, -42); ctx.lineTo(42, 42); ctx.moveTo(42, -42); ctx.lineTo(-42, 42); ctx.stroke(); } ctx.restore(); } });
    sandDust(lt, 0.7); voiceArcs(lt, 1, 1060); DO.fgDraw && DO.fgDraw(); film(lt, true); scrim(0.7);
    return '';
  }
  // ---------------------------------------------------------------- 2. time-lapse: the sun crosses the sky again and again while he walks; a day counter to 7
  function days(lt, t) {
    const T0 = at('L1'), T1 = at('L1:عادي'), u = clamp((t - T0 + 0.2) / Math.max(0.8, T1 - T0)), d = 7 * E.out(u), mx = 540 + lt * 40;
    const k0 = { x: 540, y: 1300, z: 0.75 }, c = camera([k0, { t: Math.max(0.8, (T1 - T0) * 0.5), x: 560, y: 1180, z: 0.7 }, { t: T1 - T0 + 0.3, x: 580, y: 1180, z: 0.9, ease: E.out }, { t: T1 - T0 + 2.5, x: 600, y: 1180, z: 0.95 }], lt);
    const sunA = 0.08 + 0.36 * clamp((t - T0 + 0.2) / Math.max(1, T1 - T0 + 1.2));
    desert(c, k0, lt, { sunA, shimmer: false });
    withCam(c, () => { prints(-400, mx - 50, FLOOR + 8, 56, 'man', 0.7); man(mx, FLOOR, 0.85, lt, { walk: 1 }); });
    voiceArcs(lt, 1, 1150); film(lt, true); scrim(0.7);
    const n = Math.min(7, Math.floor(d) + 1), qd = clamp((t - T0) / 0.3);
    return rise(qd, big(num(String(n)), C.heat, 230) + `<div style="direction:rtl;font-weight:800;font-size:56px;color:#fff;text-align:center;margin-top:-10px;text-shadow:0 3px 12px rgba(0,0,0,.7)">${n === 1 ? 'يوم' : 'أيام'} بلا مي</div>`, 'position:absolute;left:60px;width:360px;top:560px;text-align:center')
      + label(240, 960, 'عادي!', C.good, (t - T1) / 0.35, 'c');
  }
  // ---------------------------------------------------------------- 3. close on his puzzled face; at "الجمل" the camera slides right and pulls out: a camel beside him
  function reveal(lt, t) {
    const tc = at('L2:الجمل') - at('L2'), mx = 420, cx = 1200;
    const k0 = { x: mx + 30, y: FLOOR - 430, z: 2.6 }, c = camera([k0, { t: Math.max(0.8, tc), x: mx + 50, y: FLOOR - 420, z: 2.9 }, { t: tc + 0.55, x: 800, y: FLOOR - 330, z: 0.8, ease: E.out }, { t: tc + 2.6, x: 805, y: FLOOR - 320, z: 0.84 }], lt);
    const qp = E.out(clamp((t - at('L2') - 0.2) / 0.5)), qc = E.out(clamp((t - at('L2:الجمل') + 0.05) / 0.5));
    const DO = { sunA: 0.31 }; desert(c, k0, lt, DO);
    withCam(c, () => { camel(cx, FLOOR + 10, 0.95, lt, { smug: 0.65 }); man(mx, FLOOR, 1.0, lt, { puzzled: qp }); if (qp > 0 && t < at('L2:الجمل') - 0.15) { const qo = clamp((at('L2:الجمل') - 0.15 - t) / 0.15); ctx.save(); ctx.globalAlpha = qp; ctx.translate(mx + 80, FLOOR - 540); ctx.scale(qo, qo); ctx.translate(-(mx + 80), -(FLOOR - 540)); ctx.fillStyle = '#fff'; ctx.font = '900 70px Rubik'; ctx.textAlign = 'center'; ctx.fillText('؟', mx + 80, FLOOR - 520); ctx.restore(); } });
    if (qc > 0 && qc < 1) add(() => glow(W / 2, H / 2, 900, 'rgba(255,230,170,A)', 0.25 * Math.sin(Math.PI * qc)));
    sandDust(lt, 0.5); DO.fgDraw && DO.fgDraw(); film(lt, true); scrim(0.7);
    return '';
  }
  // ---------------------------------------------------------------- 4. the camel's point of view: a low hero shot against the sun, golden rim light, a check
  function hero(lt, t) {
    const ts = at('L3:صح') - at('L3');
    const k0 = { x: 560, y: 1450, z: 1.15 }, c = camera([k0, { t: Math.max(0.6, ts - 0.3), x: 600, y: 1270, z: 1.22 }, { t: ts + 0.35, x: 610, y: 1240, z: 1.45, ease: E.out }, { t: ts + 2, x: 615, y: 1240, z: 1.5 }], lt);
    const DO = { sunA: 0.18, rays: 1, shimmer: false }; desert(c, k0, lt, DO);
    withCam(c, () => { add(() => glow(560, FLOOR - 400, 420, 'rgba(255,200,120,A)', 0.35)); camel(660, FLOOR + 140, 1.1, lt, { smug: 0.8 }); });
    sandDust(lt, 0.8, 8); DO.fgDraw && DO.fgDraw(); film(lt, true); scrim(0.7);
    return label(270, 1640, 'من وجهة نظره', C.gold, (t - at('L3') - 0.2) / 0.4, 'c') + rise((t - at('L3:صح')) / 0.35, `<div style="width:150px;height:150px;border-radius:75px;background:rgba(8,10,16,.9);border:5px solid ${C.good};display:flex;align-items:center;justify-content:center;box-shadow:0 0 50px ${C.good}66">${iconSvg(C.good, 100, ICON.check, 3)}</div>`, 'position:absolute;left:195px;top:1440px');
  }
  // ---------------------------------------------------------------- the x-ray infographic camel (scenes 5 and 6): an outline, the hump (fat), a water fill
  function xray(lt, c, o = {}) { const bg = ctx.createRadialGradient(540, 1100, 100, 540, 1100, 1200); bg.addColorStop(0, '#16223E'); bg.addColorStop(1, '#05070F'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(127,224,255,.06)'; ctx.lineWidth = 2; const gx = -(c.x * 0.3) % 60, gy = -(c.y * 0.3) % 60; for (let x = gx; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = gy; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    const s = o.s || 1.0, X = o.x || 640, Y = o.y || 1480, lvl = o.level === undefined ? 1 : o.level;
    withCam(c, () => {
      ctx.save(); camelPath(X, Y, s); ctx.clip(); ctx.fillStyle = 'rgba(20,30,60,.9)'; ctx.fillRect(-500, 0, 2000, 2400);
      const top = Y - 560 * s, bot = Y, wy = lerp(bot, top + 60 * s, lvl);
      const wg = ctx.createLinearGradient(0, wy, 0, Y); wg.addColorStop(0, 'rgba(88,174,255,.85)'); wg.addColorStop(1, 'rgba(40,110,220,.9)'); ctx.fillStyle = wg;
      ctx.beginPath(); ctx.moveTo(-500, 2400); for (let x = -500; x <= 1600; x += 20) ctx.lineTo(x, wy + Math.sin(x * 0.02 + lt * 3) * 8); ctx.lineTo(1600, 2400); ctx.closePath(); ctx.fill();
      if (o.fat) { ctx.fillStyle = `rgba(255,209,102,${0.8 * o.fat})`; ctx.beginPath(); ctx.ellipse(X + 40 * s, Y - 480 * s, 110 * s, 62 * s, 0, 0, TAU); ctx.fill(); }
      ctx.restore();
      ctx.save(); camelPath(X, Y, s); ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.shadowColor = C.gold; ctx.shadowBlur = 20; ctx.stroke(); ctx.restore();
    });
  }
  function camelPath(X, Y, s) { // the camel's outline (the same shapes as camel(), head still): body + hump, neck, head, legs
    const P = (x, y) => [X + x * s, Y + y * s]; const m = (x, y) => ctx.moveTo(...P(x, y)), l = (x, y) => ctx.lineTo(...P(x, y)), q = (a, b, x, y) => ctx.quadraticCurveTo(...P(a, b), ...P(x, y)), hy = -560;
    ctx.beginPath();
    m(-170, -380); q(-150, -430, -80, -436); q(-30, -540, 40, -540); q(120, -540, 150, -440); q(206, -430, 206, -380); q(206, -300, 150, -290); q(10, -266, -130, -296); q(-180, -320, -170, -380);
    m(-150, -420); q(-250, -420, -290, hy + 70); q(-300, hy + 20, -310, hy + 10); l(-340, hy + 40); q(-320, hy + 140, -250, -360); q(-200, -320, -160, -330); l(-150, -420);
    const hx = -320; m(hx + 30, hy + 40); q(hx + 10, hy - 26, hx - 40, hy - 18); q(hx - 96, hy - 10, hx - 112, hy + 20); q(hx - 120, hy + 40, hx - 108, hy + 52); l(hx - 60, hy + 60); q(hx, hy + 70, hx + 30, hy + 40);
    for (const [lx, hind] of [[-110, 0], [-80, 0], [140, 1], [170, 1]]) { const kx = lx + (hind ? 14 : -6), w1 = hind ? 23 : 20; m(lx - w1, -320); l(lx + w1, -320); l(kx + 16, -150); l(lx + 10, -6); l(lx - 16, -6); l(kx - 16, -150); l(lx - w1, -320); }
  }
  function water(lt, t) {
    const T0 = at('L4'), tw = at('L4:أسبوع') - T0;
    const tm = at('L4:مي') - T0, k0 = { x: 560, y: 1160, z: 0.95 }, c = camera([k0, { t: Math.max(0.6, tw), x: 590, y: 1080, z: 1.02 }, { t: Math.max(tw + 0.5, tm + 0.2), x: 660, y: 1040, z: 1.22, ease: E.out }, { t: tm + 2, x: 665, y: 1040, z: 1.26 }], lt);
    xray(lt, c, { level: 1, fat: E.out(clamp((t - T0 - 0.4) / 0.6)) });
    film(lt, false); scrim(0.6);
    // seven summer suns light up one by one on "أسبوع"
    const qs = k => E.back(clamp((t - at('L4:أسبوع') - k * 0.12) / 0.3));
    let suns = ''; for (let k = 0; k < 7; k++) suns += `<div style="width:84px;height:84px;opacity:${clamp(qs(k) * 3)};transform:scale(${0.4 + 0.6 * qs(k)})">${iconSvg(C.heat, 84, ICON.sun, 2.2)}</div>`;
    return `<div style="position:absolute;left:0;right:0;top:570px;display:flex;justify-content:center;gap:18px">${suns}</div>`
      + label(700, 720, 'السنام: دهن، مو مي', C.gold, (t - T0 - 0.6) / 0.4, 'c');
  }
  function loss(lt, t) {
    const T0 = at('L5'), t3 = at('L5:30') - T0, tk = at('L5:شي') - T0, u = E.inout(clamp((t - at('L5:يخسر')) / Math.max(0.6, at('L5:30') - at('L5:يخسر') + 0.3)));
    const k0 = { x: 580, y: 1110, z: 1.1 }, c = camera([k0, { t: Math.max(0.8, t3), x: 600, y: 1060, z: 1.16 }, { t: Math.max(t3 + 0.6, tk), x: 600, y: 1100, z: 1.0 }, { t: tk + 2, x: 600, y: 1110, z: 0.98 }], lt);
    xray(lt, c, { level: 1 - 0.14 * u, fat: 1 });
    film(lt, false); scrim(0.6);
    const n = Math.round(30 * E.expo(clamp((t - at('L5:30') + 0.5) / 0.6)));
    return rise((t - at('L5:يخسر')) / 0.4, big(num('-' + n + '%'), C.water, 180), center(560))
      + rise((t - at('L5:شي')) / 0.35, card(C.good, ICON.check, 'ما يصير بيه شي'), center(1580));
  }
  // ---------------------------------------------------------------- 7. split: the camel's week against the human's three days (less in the heat)
  function versus(lt, t) {
    const T0 = at('L6'), t3 = at('L6:3'), tb = at('L6:الصحرا');
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1A1020'); bg.addColorStop(1, '#2A1408'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const heat = E.out(clamp((t - tb) / 0.8)); add(() => glow(540, 640, 900, 'rgba(255,120,60,A)', 0.15 + 0.25 * heat));
    const pv = E.inout(clamp((t - T0 - 0.2) / Math.max(0.6, t3 - T0))), dz = 1.08 + 0.1 * heat, fx = lerp(280, 740, pv) * (1 - heat) + 885 * heat, fy = lerp(1100, 1100, pv) * (1 - heat) + 1000 * heat; ctx.save(); ctx.translate(540, 1100); ctx.scale(dz, dz); ctx.translate(-lerp(540, fx, 0.35), -lerp(1100, fy, 0.35));
    const panel = (x, w, col) => { ctx.fillStyle = 'rgba(8,8,14,.7)'; rr(ctx, x, 640, w, 900, 36); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; rr(ctx, x, 640, w, 900, 36); ctx.stroke(); };
    panel(70, 420, C.gold); panel(530, 410, C.bad);
    const mini = (x, w, hot) => { ctx.save(); rr(ctx, x + 4, 644, w - 8, 892, 32); ctx.clip(); const sk = ctx.createLinearGradient(0, 640, 0, 1250); sk.addColorStop(0, hot ? '#7A3A22' : '#3A4A7A'); sk.addColorStop(1, hot ? '#E89A5A' : '#E8C894'); ctx.fillStyle = sk; ctx.fillRect(x, 640, w, 620);
      add(() => glow(x + w * 0.7, 760, 160 + 80 * hot, 'rgba(255,220,150,A)', 0.6)); ctx.fillStyle = '#FFF4D8'; ctx.beginPath(); ctx.arc(x + w * 0.7, 760, 34 + 8 * hot, 0, TAU); ctx.fill();
      ctx.fillStyle = '#D9A666'; ctx.beginPath(); ctx.moveTo(x, 1200); ctx.quadraticCurveTo(x + w * 0.4, 1150, x + w, 1210); ctx.lineTo(x + w, 1540); ctx.lineTo(x, 1540); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#C89456'; ctx.fillRect(x, 1250, w, 300);
      if (hot) { ctx.strokeStyle = `rgba(110,60,30,${0.6 * hot})`; ctx.lineWidth = 3; const r = rng(31); for (let i = 0; i < 14; i++) { const cx0 = x + 20 + r() * (w - 40), cy0 = 1270 + r() * 40; ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + 20 - r() * 40, cy0 + 14); ctx.lineTo(cx0 + 30 - r() * 60, cy0 + 26); ctx.stroke(); } }
      ctx.restore(); };
    mini(70, 420, 0); mini(530, 410, heat);
    // left: a small camel and a full tank of 7 days
    ctx.fillStyle = 'rgba(90,50,20,.35)'; ctx.beginPath(); ctx.ellipse(300, 1252, 100, 10, 0, 0, TAU); ctx.ellipse(740, 1252, 50, 8, 0, 0, TAU); ctx.fill(); camel(300, 1250, 0.42, lt, { chew: 1 });
    for (let k = 0; k < 7; k++) { ctx.fillStyle = C.heat; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(130 + k * 50, 1340, 16, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    // right: the traveller (small) and a water bar that drains fast, faster in the heat
    man(740, 1250, 0.72, lt, {});
    const drain = clamp((t - T0) / Math.max(1, t3 - T0 + 0.6)) * 0.6 + 0.35 * heat;
    ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, 860, 760, 50, 460, 20); ctx.fill(); ctx.fillStyle = C.water; const hh = 460 * (1 - drain); rr(ctx, 860, 760 + 460 - hh, 50, hh, 20); ctx.fill();
    for (let k = 0; k < 3; k++) { ctx.fillStyle = C.bad; ctx.globalAlpha = clamp((t - t3 - k * 0.12) / 0.2); ctx.beginPath(); ctx.arc(640 + k * 60, 1340, 16, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    ctx.restore();
    film(lt, true); scrim(0.6);
    return label(280, 1450, num('7') + ' أيام', C.gold, (t - T0) / 0.4, 'c') + label(720, 1450, num('3') + ' أيام', C.bad, (t - t3) / 0.35, 'c')
      + rise((t - tb - 0.1) / 0.4, card(C.heat, ICON.sun, 'بالحر: أقل بكثير'), center(1590));
  }
  // ---------------------------------------------------------------- 8. two trails in the hot sand: the camel's goes on, the human one ends at an empty bottle; vultures
  function trails(lt, t) {
    const T0 = at('L7'), tc = at('L7:الجمل') - T0, td = at('L7:تموت') - T0;
    const k0 = { x: 760, y: 1380, z: 0.95 }, c = camera([k0, { t: Math.max(0.8, tc), x: 800, y: 1450, z: 1.1 }, { t: Math.max(tc + 0.6, td + 0.2), x: 820, y: 1600, z: 1.45 }, { t: td + 2.2, x: 830, y: 1610, z: 1.5 }], lt);
    const DO = { sunA: 0.27, heat: 0.45, rays: 1 }; desert(c, k0, lt, DO);
    withCam(c, () => { prints(-500, 2600, FLOOR - 40, 80, 'camel', 0.9); prints(-500, 780, FLOOR + 120, 64, 'man', 0.9, 480); bottleOnSand(840, FLOOR + 140, 1.0); camel(1150 - lt * 25, FLOOR - 40, 0.5, lt, { walk: 1 }); });
    vulture(380 + Math.cos(lt * 0.6) * 120, 660 + Math.sin(lt * 0.6) * 24, 0.8, lt); vulture(700 + Math.cos(lt * 0.5 + 2) * 110, 610 + Math.sin(lt * 0.5 + 2) * 22, 0.6, lt + 1); // screen space, always below the captions
    sandDust(lt, 1, 12); DO.fgDraw && DO.fgDraw(); film(lt, true); scrim(0.7);
    return '';
  }
  // ---------------------------------------------------------------- 9. portals of other lives: each one gives advice from its own world
  function portal(x, y, r, kind, lt, q) { if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(0.5 + 0.5 * E.back(q), 0.5 + 0.5 * E.back(q)); ctx.globalAlpha = clamp(q * 3);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
    const cols = { camel: ['#F0C27E', '#C9894A'], fish: ['#1E6FB0', '#0A2E5A'], bird: ['#8FD3FF', '#E8F6FF'], rich: ['#2A2440', '#4A3C70'], climber: ['#D86A4A', '#3A2440'] }[kind];
    const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    if (kind === 'camel') { ctx.fillStyle = '#D69F5E'; ctx.beginPath(); ctx.ellipse(0, r * 0.9, r * 1.4, r * 0.5, 0, 0, TAU); ctx.fill(); camel(40, r * 0.8, r / 420, lt, {}); }
    if (kind === 'fish') { for (let k = 0; k < 5; k++) { ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.arc(-r * 0.5 + k * 30, -r * 0.4 - ((lt * 40 + k * 30) % 120), 6, 0, TAU); ctx.fill(); }
      ctx.fillStyle = '#FFA243'; ctx.beginPath(); ctx.ellipse(0, 10, 70, 38, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(60, 10); ctx.lineTo(110, -24 + Math.sin(lt * 6) * 6); ctx.lineTo(110, 44 + Math.sin(lt * 6) * 6); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-38, 0, 11, 0, TAU); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-40, 0, 5, 0, TAU); ctx.fill(); }
    if (kind === 'bird') { ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(-60, 60, 70, 20, 0, 0, TAU); ctx.ellipse(50, -70, 50, 14, 0, 0, TAU); ctx.fill(); const f = Math.sin(lt * 7) * 26; ctx.fillStyle = '#3A3A48'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-50, -30 - f, -110, -10 - f); ctx.lineTo(-40, 10); ctx.lineTo(40, 10); ctx.lineTo(110, -10 - f); ctx.quadraticCurveTo(50, -30 - f, 0, 0); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 6, 30, 14, 0, 0, TAU); ctx.fill(); }
    if (kind === 'rich') { ctx.fillStyle = '#18142A'; for (let k = 0; k < 5; k++) ctx.fillRect(-r + k * 70, -40 - k % 2 * 60, 50, 300); ctx.fillStyle = 'rgba(255,209,102,.7)'; const rq = rng(4); for (let k = 0; k < 30; k++) ctx.fillRect(-r + rq() * 2 * r, -80 + rq() * 200, 8, 10); ctx.fillStyle = '#C0C4D0'; rr(ctx, -90, 70, 180, 50, 20); ctx.fill(); ctx.fillStyle = '#20222A'; ctx.beginPath(); ctx.arc(-50, 122, 20, 0, TAU); ctx.arc(50, 122, 20, 0, TAU); ctx.fill(); }
    if (kind === 'climber') { ctx.fillStyle = '#2A1830'; ctx.beginPath(); ctx.moveTo(-r, r); ctx.lineTo(0, -r * 0.5); ctx.lineTo(r, r); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#F2EEF6'; ctx.beginPath(); ctx.moveTo(-36, -r * 0.5 + 36); ctx.lineTo(0, -r * 0.5); ctx.lineTo(36, -r * 0.5 + 36); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -r * 0.5); ctx.lineTo(0, -r * 0.5 - 60); ctx.stroke(); ctx.fillStyle = C.bad; ctx.fillRect(0, -r * 0.5 - 60, 40, 24); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); add(() => glow(0, 0, r * 1.4, 'rgba(192,139,255,A)', 0.25));
    ctx.restore(); }
  function lives(lt, t) {
    const T0 = at('L8'), t9 = at('L9') - T0, tg = at('L9:غير') - T0;
    const k0 = { x: 540, y: 1300, z: 1.6 }, c = camera([k0, { t: Math.max(0.8, t9), x: 540, y: 1150, z: 1.05 }, { t: Math.max(t9 + 0.8, tg), x: 540, y: 1130, z: 1.0 }, { t: tg + 2.5, x: 545, y: 1150, z: 1.04 }], lt);
    const bg = ctx.createRadialGradient(540, 1200, 50, 540, 1200, 1300); bg.addColorStop(0, '#2A1E48'); bg.addColorStop(1, '#07060F'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      const P = [[250, 930, 'camel'], [830, 930, 'fish'], [200, 1190, 'bird'], [860, 1190, 'rich'], [540, 790, 'climber']];
      // the traveller small in the middle of the floor; speech tails from every portal towards him
      ctx.fillStyle = 'rgba(192,139,255,.12)'; ctx.beginPath(); ctx.ellipse(540, 1560, 420, 70, 0, 0, TAU); ctx.fill();
      P.forEach(([x, y, k], i) => { const q = clamp((t - at('L8') - 0.1 - i * 0.15) / 0.5), qa = clamp((t - at('L9') - i * 0.12) / 0.4);
        if (qa > 0) { ctx.save(); ctx.globalAlpha = qa * (0.5 + 0.3 * Math.sin(lt * 4 + i)); ctx.strokeStyle = C.brand; ctx.lineWidth = 5; ctx.setLineDash([14, 14]); ctx.lineDashOffset = -lt * 40; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo((x + 540) / 2, (y + 1400) / 2 - 60, 540, 1400); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
        const pu = Math.exp(-Math.pow((t - at('L9:غير') - 0.2 - i * 0.06) / 0.18, 2)); portal(x, y, 118 * (1 + 0.12 * pu), k, lt, q); });
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(540, 1566, 90, 14, 0, 0, TAU); ctx.fill(); man(540, 1560, 0.72, lt, {});
    });
    add(() => { const r = rng(12); for (let i = 0; i < 60; i++) { const x = (r() * W + lt * 12) % W, y = (r() * H - lt * 20 + H) % H; ctx.fillStyle = `rgba(200,170,255,${0.1 + r() * 0.2})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2, 0, TAU); ctx.fill(); } });
    film(lt, false); scrim(0.75);
    return '';
  }
  const LEDGES = [[520, 1700], [1060, 2100], [460, 2500], [1150, 2900]];
  // ---------------------------------------------------------------- 10–11. the mountain: climbers cheer at the summit; the crane down shows the ones who fell, silent
  const MTN = layer(1600, 3200, g => { g.fillStyle = '#2A2238'; g.beginPath(); g.moveTo(0, 3200); g.lineTo(300, 1700); g.lineTo(520, 900); g.lineTo(700, 320); g.lineTo(745, 214); g.lineTo(855, 214); g.lineTo(900, 330); g.lineTo(1080, 980); g.lineTo(1300, 1800); g.lineTo(1600, 3200); g.closePath(); g.fill();
    g.fillStyle = '#3A304C'; g.beginPath(); g.moveTo(855, 214); g.lineTo(900, 330); g.lineTo(1080, 980); g.lineTo(1300, 1800); g.lineTo(1600, 3200); g.lineTo(980, 3200); g.lineTo(940, 1400); g.lineTo(860, 600); g.closePath(); g.fill();
    g.fillStyle = '#F2EEF6'; g.beginPath(); g.moveTo(712, 290); g.lineTo(745, 212); g.lineTo(855, 212); g.lineTo(890, 296); g.lineTo(850, 312); g.lineTo(815, 282); g.lineTo(772, 318); g.closePath(); g.fill(); g.fillStyle = '#D8D2E4'; g.fillRect(745, 208, 110, 8);
    g.strokeStyle = 'rgba(255,170,120,.35)'; g.lineWidth = 10; g.beginPath(); g.moveTo(855, 214); g.lineTo(1080, 980); g.lineTo(1300, 1800); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 6; const r = rng(8); for (let i = 0; i < 40; i++) { const y = 400 + r() * 2700, x = 800 + (r() - 0.5) * (y / 3200) * 1300; g.beginPath(); g.moveTo(x - 60, y); g.lineTo(x + 60, y + 20); g.stroke(); }
    for (const [lx, ly] of LEDGES) { g.fillStyle = '#4A3E5E'; g.beginPath(); g.moveTo(lx - 150, ly); g.lineTo(lx + 150, ly); g.lineTo(lx + 120, ly + 40); g.lineTo(lx - 130, ly + 40); g.closePath(); g.fill(); } });
  function climber(x, y, s, pose, t, col = '#F2EEF6') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const jacket = pose === 'cheer' ? '#E0504A' : '#6E6878', pants = pose === 'cheer' ? '#2A2A3A' : '#4E4A58', skin = pose === 'cheer' ? '#E0A880' : '#9A8C88';
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 2, 34, 7, 0, 0, TAU); ctx.fill();
    if (pose === 'cheer') { const w = Math.sin(t * 6) * 0.15;
      ctx.strokeStyle = pants; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(-8, -62); ctx.lineTo(-12, -32); ctx.lineTo(-10, -4); ctx.moveTo(8, -62); ctx.lineTo(12, -32); ctx.lineTo(10, -4); ctx.stroke();
      ctx.fillStyle = '#1A1A22'; rr(ctx, -24, -10, 22, 12, 4); ctx.fill(); rr(ctx, 4, -10, 22, 12, 4); ctx.fill();
      ctx.fillStyle = '#3A6AA0'; rr(ctx, -26, -110, 16, 40, 6); ctx.fill(); // backpack behind
      ctx.fillStyle = jacket; ctx.beginPath(); ctx.moveTo(-16, -108); ctx.quadraticCurveTo(0, -114, 16, -108); ctx.lineTo(14, -58); ctx.lineTo(-14, -58); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = jacket; ctx.lineWidth = 11; for (const sd of [-1, 1]) { const a = sd * (0.5 + w * sd); ctx.beginPath(); ctx.moveTo(sd * 13, -104); ctx.lineTo(sd * 13 + Math.sin(a) * 28, -104 - Math.cos(a) * 26); ctx.lineTo(sd * 13 + Math.sin(a) * 40, -104 - Math.cos(a) * 52); ctx.stroke(); ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(sd * 13 + Math.sin(a) * 42, -104 - Math.cos(a) * 58, 6, 0, TAU); ctx.fill(); }
      ctx.fillStyle = skin; ctx.fillRect(-4, -118, 8, 8); ctx.beginPath(); ctx.arc(0, -128, 12, 0, TAU); ctx.fill(); ctx.fillStyle = '#F2C230'; ctx.beginPath(); ctx.arc(0, -131, 13, Math.PI, 0); ctx.fill(); }
    else { // sitting on the ledge, knees up, back to the rock, head down
      ctx.strokeStyle = pants; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-6, -8); ctx.lineTo(22, -34); ctx.lineTo(34, -2); ctx.stroke(); ctx.fillStyle = '#2A2830'; rr(ctx, 28, -8, 20, 10, 4); ctx.fill();
      ctx.fillStyle = jacket; ctx.beginPath(); ctx.moveTo(-18, -10); ctx.lineTo(-14, -62); ctx.quadraticCurveTo(-2, -68, 8, -60); ctx.lineTo(6, -10); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = jacket; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(2, -54); ctx.lineTo(18, -36); ctx.stroke(); ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(20, -34, 5, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(2, -72, 11, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A5466'; ctx.beginPath(); ctx.arc(0, -75, 12, Math.PI, 0); ctx.fill(); }
    ctx.restore(); }
  function mountain(c, k0, lt, t, o = {}) {
    const sg = ctx.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, '#120E28'); sg.addColorStop(0.6, '#5A2E50'); sg.addColorStop(1, '#D8704A'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.2), () => { ctx.globalAlpha = 0.6; ctx.drawImage(STARS, -200, -400); ctx.globalAlpha = 1; });
    withCam(camD(c, k0, 0.5), () => { ctx.fillStyle = '#3A2442'; ctx.beginPath(); ctx.moveTo(-1200, 3000); ctx.lineTo(-500, 1100); ctx.lineTo(-100, 1500); ctx.lineTo(300, 900); ctx.lineTo(1400, 2000); ctx.lineTo(1800, 1000); ctx.lineTo(2400, 3000); ctx.closePath(); ctx.fill(); });
    withCam(c, () => { ctx.drawImage(MTN, -260, 0);
      // the summit: a spotlight, a flag, climbers cheering, bright speech marks
      add(() => glow(540, 180, 420, 'rgba(255,209,102,A)', 0.4));
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(540, 210); ctx.lineTo(540, 70); ctx.stroke(); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(540, 70); ctx.quadraticCurveTo(600, 60 + Math.sin(lt * 8) * 8, 640, 80); ctx.lineTo(600, 110); ctx.lineTo(540, 114); ctx.closePath(); ctx.fill();
      for (const [x, d] of [[505, 0], [585, 1.3]]) climber(x, 210, 1.0, 'cheer', lt + d);
      // the ledges below: those who fell or stopped, grey, silent; a broken rope
      const fq = o.fallen || 0; LEDGES.forEach(([lx, ly], i) => { const lx2 = lx - 260; climber(lx2 - 40, ly - 2, 1.0, 'sit', lt, '#8A8494'); climber(lx2 + 60, ly - 2, 0.95, 'sit', lt, '#7A7484');
        ctx.strokeStyle = 'rgba(200,190,170,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx2 + 120, ly - 4); ctx.quadraticCurveTo(lx2 + 150, ly - 120, lx2 + 130, ly - 180 - i * 10); ctx.stroke();
        if (fq > 0) { ctx.save(); ctx.globalAlpha = clamp(fq * 2 - i * 0.2); ctx.fillStyle = 'rgba(8,8,14,.85)'; rr(ctx, lx2 - 220, ly - 120, 92, 80, 24); ctx.fill(); ctx.strokeStyle = '#8A8494'; ctx.lineWidth = 4; rr(ctx, lx2 - 220, ly - 120, 92, 80, 24); ctx.stroke(); ctx.translate(lx2 - 206, ly - 110); ctx.scale(2.6, 2.6); ctx.stroke(new Path2D(MUTE)); ctx.restore(); } });
    });
    ctx.fillStyle = 'rgba(255,255,255,.04)'; const r = rng(Math.floor(lt * 20)); for (let i = 0; i < 80; i++) ctx.fillRect(r() * W, r() * H, 3, 10); // blown snow
  }
  function summit(lt, t) {
    const T0 = at('L10'), tb = at('L10:انحياز') - T0;
    const k0 = { x: 540, y: 1300, z: 0.8 }, c = camera([k0, { t: Math.max(0.8, tb - 0.2), x: 540, y: 300, z: 1.1 }, { t: tb + 0.5, x: 540, y: 280, z: 1.45, ease: E.out }, { t: tb + 2.5, x: 550, y: 280, z: 1.5 }], lt);
    mountain(c, k0, lt, t); film(lt, false); scrim(0.7);
    return label(540, 1560, 'انحياز البقاء', C.gold, (t - at('L10:انحياز')) / 0.4, 'c') + rise((t - at('L10') - 0.3) / 0.4, `<div style="display:flex;gap:14px">${iconSvg(C.good, 80, SPEAK, 2.2)}</div>`, 'position:absolute;left:740px;top:600px');
  }
  function fallen(lt, t) {
    const T0 = at('L11'), tf = at('L11:وفشلوا') - T0, tm = at('L11:صوتهم') - T0;
    const k0 = { x: 550, y: 280, z: 1.5 }, c = camera([k0, { t: Math.max(0.8, tf - 0.6), x: 560, y: 800, z: 1.2 }, { t: Math.max(tf + 0.8, tm), x: 600, y: 2200, z: 0.85 }, { t: tm + 2.4, x: 560, y: 2350, z: 0.6 }], lt);
    mountain(c, k0, lt, t, { fallen: clamp((t - at('L11:وفشلوا')) / 1.6) }); film(lt, false); scrim(0.7);
    return '';
  }
  // ---------------------------------------------------------------- 12–13. back in the desert at a fork: his bottle on his pack (good); the camel's hump glows, the same hump on him is a red cross
  function signpost(x, y, s, q) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#6A4A2E'; ctx.fillRect(-8, -300, 16, 300); ctx.fillStyle = '#8A6440'; ctx.beginPath(); ctx.moveTo(-10, -280); ctx.lineTo(-150, -280); ctx.lineTo(-180, -250); ctx.lineTo(-150, -220); ctx.lineTo(-10, -220); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(10, -200); ctx.lineTo(150, -200); ctx.lineTo(180, -170); ctx.lineTo(150, -140); ctx.lineTo(10, -140); ctx.closePath(); ctx.fill(); ctx.restore(); }
  function fork(lt, t) {
    const T0 = at('L12'), tg = at('L12:غيرك') - T0;
    const tn = at('L12:نصيحة') - T0, k0 = { x: 560, y: 1280, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, tn), x: 420, y: 1240, z: 1.3 }, { t: Math.max(tn + 0.5, tg - 0.2), x: 440, y: 1240, z: 1.32 }, { t: tg + 0.5, x: 900, y: 1300, z: 1.1, ease: E.inout }, { t: tg + 2.4, x: 910, y: 1300, z: 1.12 }], lt);
    const qb = E.out(clamp((t - at('L12') - 0.3) / 0.5)), qg = E.out(clamp((t - at('L12:غيرك') + 0.1) / 0.5));
    const DO = { sunA: 0.36 }; desert(c, k0, lt, DO);
    withCam(c, () => { ctx.fillStyle = 'rgba(160,110,60,.35)'; ctx.beginPath(); ctx.moveTo(500, 1700); ctx.lineTo(-500, HOR + 90); ctx.lineTo(-380, HOR + 80); ctx.lineTo(560, 1640); ctx.lineTo(1500, HOR + 80); ctx.lineTo(1620, HOR + 90); ctx.closePath(); ctx.fill();
      signpost(720, FLOOR - 40, 1.0); camel(1150 - lt * 20, FLOOR - 100, 0.6, lt, { walk: 1, humpGlow: qg }); man(440, FLOOR, 1.05, lt, { bottleGlow: qb }); });
    sandDust(lt, 0.6); DO.fgDraw && DO.fgDraw(); film(lt, true); scrim(0.7);
    return t < at('L12:غيرك') - 0.25 ? label(200, 820, 'مي', C.water, (t - at('L12') - 0.4) / 0.4, 'c') : '';
  }
  function mirror(lt, t) {
    const T0 = at('L13'), tn = at('L13:ينجح') - T0, ty = at('L13:يوكفك') - T0;
    const k0 = { x: 540, y: 1230, z: 1.0 }, c = camera([k0, { t: Math.max(0.8, tn), x: 640, y: 1180, z: 1.05 }, { t: Math.max(tn + 0.8, ty), x: 380, y: 1200, z: 1.2 }, { t: ty + 2.2, x: 400, y: 1210, z: 1.25 }], lt);
    const qn = E.out(clamp((t - at('L13:ينجح') + 0.1) / 0.5)), qy = E.out(clamp((t - at('L13:يوكفك') + 0.05) / 0.4));
    const DO = { sunA: 0.42, dusk: 0.3 }; desert(c, k0, lt, DO);
    withCam(c, () => { camel(860, FLOOR - 20, 0.75, lt, { humpGlow: qn, smug: 0.8 }); man(320, FLOOR, 1.0, lt, {});
      if (qy > 0) { ctx.save(); ctx.globalAlpha = qy; const hp = () => { ctx.beginPath(); ctx.moveTo(196, FLOOR - 250); ctx.quadraticCurveTo(170, FLOOR - 440, 250, FLOOR - 470); ctx.quadraticCurveTo(320, FLOOR - 480, 330, FLOOR - 360); ctx.lineTo(320, FLOOR - 250); ctx.closePath(); };
        ctx.fillStyle = 'rgba(201,154,91,.9)'; hp(); ctx.fill(); ctx.fillStyle = 'rgba(140,95,50,.6)'; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.ellipse(205 + k * 14, FLOOR - 430 + Math.abs(k - 3) * 10, 8, 3, 0.4, 0, TAU); ctx.fill(); } ctx.setLineDash([18, 12]); ctx.strokeStyle = C.bad; ctx.lineWidth = 8; hp(); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); } });
    sandDust(lt, 0.5); DO.fgDraw && DO.fgDraw(); film(lt, true); scrim(0.7);
    return (t < at('L13:يوكفك') - 0.35 ? label(760, 740, 'سر نجاحه', C.gold, (t - at('L13:ينجح')) / 0.4, 'c') : '') + rise((t - at('L13:يوكفك')) / 0.35, `<div style="width:130px;height:130px;border-radius:65px;background:rgba(8,10,16,.9);border:5px solid ${C.bad};display:flex;align-items:center;justify-content:center">${iconSvg(C.bad, 84, CROSS, 3)}</div>`, 'position:absolute;left:120px;top:700px');
  }
  // ---------------------------------------------------------------- 14. dusk: they walk apart, end card
  function end(lt, t) {
    const tk = at('L14:كريتيفيا') - at('L14'), k0 = { x: 540, y: 1280, z: 1.15 }, c = camera([k0, { t: Math.max(0.8, tk - 0.3), x: 540, y: 1240, z: 0.9 }, { t: tk + 3, x: 540, y: 1220, z: 0.82 }], lt);
    const DO = { sunA: 0.47, dusk: 0.6, shimmer: false }; desert(c, k0, lt, DO);
    withCam(c, () => { prints(-600, 560 + lt * 45 - 50, FLOOR + 10, 64, 'man', 0.7); camel(330 - lt * 45, FLOOR - 40, 0.55, lt, { walk: 1 }); man(560 + lt * 45, FLOOR, 0.9, lt, { walk: 1, bottleGlow: 0.4 }); });
    dim(clamp((t - at('L14:كريتيفيا') + 0.6) / 0.6) * 0.9); DO.fgDraw && DO.fgDraw(); film(lt, true); scrim(0.7);
    return endCard((t - at('L14:كريتيفيا') + 0.2) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipR' }, draw: days },
    { from: 'L2', enter: { type: 'cut' }, draw: reveal },
    { from: 'L3', enter: { type: 'zoom', x: 476, y: 776 }, draw: hero },
    { from: 'L4', enter: { type: 'reveal', x: 667, y: 772, color: 'rgba(127,224,255,A)' }, draw: water },
    { from: 'L5', enter: { type: 'morph' }, draw: loss },
    { from: 'L6', enter: { type: 'whipR' }, draw: versus },
    { from: 'L7', enter: { type: 'zoom', x: 885, y: 990 }, draw: trails },
    { from: 'L8', enter: { type: 'iris', x: 555, y: 1095, color: 'rgba(192,139,255,A)' }, draw: lives },
    { from: 'L10', enter: { type: 'whipU' }, draw: summit },
    { from: 'L11', enter: { type: 'none' }, draw: fallen },
    { from: 'L12', enter: { type: 'whipD' }, draw: fork },
    { from: 'L13', enter: { type: 'morph' }, draw: mirror },
    { from: 'L14', enter: { type: 'reveal', x: 900, y: 760 }, draw: end }
  ];
})();
