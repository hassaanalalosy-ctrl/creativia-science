// Reel: the tyre goes soft on a cold morning with no puncture. 20 Dec 2026.
// Facts: AAA (Club Alliance): tyre pressure drops about 1 PSI for every 10 °F (≈ 5.6 °C) drop; check cold (not driven for 3 hours);
// the right pressure is on the sticker in the driver's door jamb, the sidewall number is the tyre's maximum. Cars.com: air contracts
// when cooled, 1–2 PSI per 10 °F, check in the morning, driving heats the tyre and raises the reading. NHTSA: underinflated tyres are
// visually difficult to detect; use the vehicle maker's pressure, NOT the number on the tyre; pressure affects safety and fuel; check
// monthly with a gauge. Underinflation: more heat, worse braking and handling, more fuel (AAA, NHTSA). Never bleed air from hot
// tyres (Goodyear JustTires, Volvo owner's manual). Iraqis call PSI "باوند". Trend: the Iraqi winter mornings.
// Worlds: a Baghdad street at dawn, a parked car, the rear tyre soft → zoom: inside the tyre, warm then cold air → morph: the
// thermometer and the gauge → whipL: two tyres that look the same → cut: the car on the road, heat and braking → iris: the petrol
// station gauge after driving → pull: the morning street, the door sticker, the tips → morph: the sky, the end card.
// Kreti: a sticker on the car's rear window. Drawn only.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }).concat((() => { const l = keys[keys.length - 1]; return [{ t: Math.max(prev + 0.5, (l.t || 0) + 3), x: l.x + 30, y: l.y - 12, z: l.z * 1.05, ease: E.inout }]; })()), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const box = (g, x, y, w, h, r, f) => { g.fillStyle = f; rr(g, x, y, w, h, r); g.fill(); };
  const lin = (g, x0, y0, x1, y1, ...s) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col.replace('A', a)); q.addColorStop(1, col.replace('A', 0)); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { if (a > 0) { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); } };
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const scrim = (a = 0.7) => { ctx.fillStyle = lin(ctx, 0, 180, 0, 640, `rgba(6,5,10,${a})`, 'rgba(6,5,10,0)'); ctx.fillRect(0, 0, W, 640); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.94);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const q = (a, t, d = 0.4) => (t - at(a) + 0.05) / d;
  const kreti = (g, x, y, s) => { if (window.KRETI_IMG) g.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); };
  const mix = (a, b, u) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join(''); };
  const vign = () => { const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); };
  const proj = c => (x, y) => [Math.round(W / 2 + (x - c.x) * c.z), Math.round(H / 2 + (y - c.y) * c.z)];
  const TYRE = 'M12 3 a9 9 0 1 0 0.01 0 M12 8 a4 4 0 1 0 0.01 0';
  const FUEL = 'M5 21 V5 a2 2 0 0 1 2 -2 H13 a2 2 0 0 1 2 2 V21 Z M3 21 H17 M7 7 H13 V11 H7 Z M15 9 H17 a2 2 0 0 1 2 2 V17 a1.5 1.5 0 0 0 3 0 V8 L19 5';
  const SUN = 'M12 8 a4 4 0 1 0 0.01 0 M12 2 V4 M12 20 V22 M2 12 H4 M20 12 H22 M5 5 L6.5 6.5 M17.5 17.5 L19 19 M5 19 L6.5 17.5 M17.5 6.5 L19 5';
  const DOOR = 'M5 3 H17 L20 8 V21 H5 Z M8 6 H16 V10 H8 Z M14 14 H17';

  // ---------------------------------------------------------------- a tyre seen from the side: centre (cx, cy), radius R;
  // sag 0..1 flattens the bottom on the ground and bulges the sidewall; heat 0..1 = an amber glow; spin = wheel angle
  function tyre(cx, cy, R, o = {}) {
    const sag = o.sag || 0, heat = o.heat || 0, spin = o.spin || 0, ground = cy + R;
    const cy2 = cy + sag * R * 0.3; // a soft tyre: the shape sinks, the bottom flattens on the ground and the sidewall bulges
    const pts = []; for (let k = 0; k < 96; k++) { const a = k / 96 * TAU, s = Math.max(0, Math.sin(a)); const x = cx + Math.cos(a) * R * (1 + sag * 0.22 * s * s), y = Math.min(cy2 + Math.sin(a) * R, ground); pts.push([x, y]); }
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(cx, ground + 4, R * (1.05 + sag * 0.2), 14, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    ctx.fillStyle = lin(ctx, cx, cy - R, cx, cy + R, '#2E2C34', '#1A191E', '#121116'); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = R * 0.05; ctx.stroke(); ctx.restore();
    // tread blocks along the outer edge (spin with the wheel)
    ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = R * 0.05; for (let k = 0; k < 28; k++) { const a = spin + k / 28 * TAU, s = Math.sin(a); if (cy2 + s * R > ground - 6) continue; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R * 0.9, cy2 + s * R * 0.9); ctx.lineTo(cx + Math.cos(a) * R * 0.99, cy2 + s * R * 0.99); ctx.stroke(); }
    // sidewall ring and the rim
    const hy = cy2; ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, hy, R * 0.8, 0, TAU); ctx.stroke();
    ctx.fillStyle = lin(ctx, cx, hy - R * 0.6, cx, hy + R * 0.6, '#E4E6EE', '#9A9EAC', '#62667A'); ctx.beginPath(); ctx.arc(cx, hy, R * 0.58, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3A3E4C'; for (let k = 0; k < 5; k++) { const a = spin + k / 5 * TAU; ctx.save(); ctx.translate(cx, hy); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(R * 0.12, -R * 0.07); ctx.lineTo(R * 0.5, -R * 0.15); ctx.lineTo(R * 0.5, R * 0.15); ctx.lineTo(R * 0.12, R * 0.07); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#C8CCD8'; ctx.beginPath(); ctx.arc(cx, hy, R * 0.13, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A5E6C'; ctx.beginPath(); ctx.arc(cx, hy, R * 0.05, 0, TAU); ctx.fill();
    // the valve
    const va = spin - 1.2; ctx.fillStyle = '#2A2A30'; ctx.beginPath(); ctx.arc(cx + Math.cos(va) * R * 0.66, hy + Math.sin(va) * R * 0.66, R * 0.045, 0, TAU); ctx.fill();
    if (o.frost) add(() => { const r = rng(5); for (let k = 0; k < 30; k++) { const a = r() * Math.PI + Math.PI, d = R * (0.85 + r() * 0.3); ctx.fillStyle = `rgba(200,235,255,${0.5 * o.frost * r()})`; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + r() * 4, 0, TAU); ctx.fill(); } });
    if (heat > 0) add(() => { glow(cx, ground - R * 0.1, R * 1.4, 'rgba(255,140,50,A)', 0.55 * heat); glow(cx, ground - 6, R * 0.9, 'rgba(255,90,40,A)', 0.35 * heat); });
  }
  // a saloon car seen from the side, facing left; (x, y) = the middle of the car on the ground; sagR = the rear tyre is soft
  function car(x, y, o = {}) {
    const R = 104, fx = x - 300, bx = x + 290, wy = y - R, sink = (o.sagR || 0) * 12, sp = o.spin || 0;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x, y + 6, 520, 26, 0, 0, TAU); ctx.fill();
    ctx.translate(0, 0);
    // body (tilts a little towards the soft rear tyre)
    ctx.save(); ctx.translate(bx, y); ctx.rotate(-sink / 600); ctx.translate(-bx, -y + sink * 0.6);
    const body = new Path2D(); body.moveTo(x - 500, y - 120); body.quadraticCurveTo(x - 510, y - 210, x - 440, y - 236); body.lineTo(x - 250, y - 262); body.quadraticCurveTo(x - 170, y - 392, x - 60, y - 402); body.lineTo(x + 170, y - 402); body.quadraticCurveTo(x + 290, y - 396, x + 360, y - 280); body.lineTo(x + 470, y - 262); body.quadraticCurveTo(x + 520, y - 240, x + 510, y - 140); body.lineTo(x + 500, y - 70); body.lineTo(x - 490, y - 70); body.closePath();
    ctx.fillStyle = lin(ctx, 0, y - 400, 0, y - 70, o.paint2 || '#E9ECF2', o.paint || '#C9CEDA', '#8A90A2'); ctx.fill(body);
    // wheel arches (cut dark)
    ctx.fillStyle = '#16151A'; for (const wx of [fx, bx]) { ctx.beginPath(); ctx.arc(wx, wy + 6, R * 1.2, Math.PI, 0); ctx.lineTo(wx + R * 1.2, y - 64); ctx.lineTo(wx - R * 1.2, y - 64); ctx.closePath(); ctx.fill(); }
    // windows
    ctx.fillStyle = lin(ctx, 0, y - 390, 0, y - 270, '#3A4E6E', '#1E2A40'); ctx.beginPath(); ctx.moveTo(x - 220, y - 270); ctx.quadraticCurveTo(x - 150, y - 378, x - 70, y - 386); ctx.lineTo(x + 40, y - 386); ctx.lineTo(x + 40, y - 270); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 64, y - 386); ctx.lineTo(x + 160, y - 386); ctx.quadraticCurveTo(x + 260, y - 380, x + 320, y - 276); ctx.lineTo(x + 64, y - 270); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,190,.18)'; ctx.beginPath(); ctx.moveTo(x - 140, y - 290); ctx.lineTo(x - 70, y - 380); ctx.lineTo(x - 30, y - 380); ctx.lineTo(x - 100, y - 290); ctx.closePath(); ctx.fill();
    // the Kreti sticker on the rear side window
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x + 250, y - 300, 20, 0, TAU); ctx.fill(); kreti(ctx, x + 250, y - 300, 32);
    // door lines, handles, mirror, lights, bumper line
    ctx.strokeStyle = 'rgba(40,44,60,.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 230, y - 262); ctx.lineTo(x - 236, y - 80); ctx.moveTo(x + 52, y - 268); ctx.lineTo(x + 52, y - 80); ctx.moveTo(x + 330, y - 262); ctx.quadraticCurveTo(x + 336, y - 170, x + 300, y - 84); ctx.stroke();
    box(ctx, x - 90, y - 236, 54, 12, 6, '#7A8092'); box(ctx, x + 180, y - 236, 54, 12, 6, '#7A8092');
    box(ctx, x - 250, y - 296, 40, 30, 8, '#9AA0B2');
    ctx.fillStyle = '#FFE6A8'; rr(ctx, x - 506, y - 214, 46, 30, 10); ctx.fill(); ctx.fillStyle = '#D8343E'; rr(ctx, x + 478, y - 230, 30, 40, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 470, y - 236); ctx.lineTo(x + 460, y - 250); ctx.stroke();
    if (o.sticker) { box(ctx, x + 60, y - 250, 70, 92, 8, '#F6F4EA'); ctx.strokeStyle = '#9A9688'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 95, y - 222, 16, 0, TAU); ctx.stroke(); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x + 72, y - 192 + k * 13); ctx.lineTo(x + 118, y - 192 + k * 13); ctx.stroke(); } add(() => glow(x + 95, y - 204, 120, 'rgba(124,242,154,A)', 0.4 * o.sticker)); }
    if (o.lights) add(() => { glow(x - 500, y - 200, 160, 'rgba(255,230,170,A)', 0.5 * o.lights); });
    ctx.restore();
    tyre(fx, wy, R, { spin: sp, heat: o.heatF || 0, frost: o.frost });
    tyre(bx, wy, R, { spin: sp, sag: o.sagR || 0, heat: o.heat || 0, frost: o.frost });
    ctx.restore();
  }

  // ---------------------------------------------------------------- the Baghdad street at dawn (world -400..1500 x 0..2000)
  const SKY = layer(1900, 1300, g => { g.fillStyle = lin(g, 0, 0, 0, 1300, '#0E1438', '#2A2C66', '#7A4A7A', '#E0886A', '#F6C08A'); g.fillRect(0, 0, 1900, 1300); const r = rng(5); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.5})`; g.beginPath(); g.arc(r() * 1900, r() * 420, 0.8 + r() * 1.8, 0, TAU); g.fill(); } });
  const SKYLINE = layer(1900, 520, g => { const r = rng(17);
    g.fillStyle = '#4A3A62'; for (let x = -20; x < 1900;) { const w = 60 + r() * 110, h = 90 + r() * 170; g.fillRect(x, 400 - h, w, h + 120); x += w + 6; }
    // a dome and a minaret, palm trees
    g.fillStyle = '#3A2C52'; g.beginPath(); g.arc(1300, 270, 90, Math.PI, 0); g.fill(); g.fillRect(1210, 270, 180, 250); g.fillRect(1430, 60, 30, 460); g.beginPath(); g.moveTo(1424, 64); g.lineTo(1445, 0); g.lineTo(1466, 64); g.fill(); g.fillRect(1420, 150, 50, 16);
    for (const px of [180, 620, 980, 1700]) { g.strokeStyle = '#2E2444'; g.lineWidth = 14; g.beginPath(); g.moveTo(px, 520); g.quadraticCurveTo(px + 20, 380, px + 6, 250); g.stroke(); g.fillStyle = '#2E2444'; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.5; g.beginPath(); g.ellipse(px + 6 + Math.cos(a) * 60, 250 + Math.sin(a) * 30 + 20, 70, 14, a, 0, TAU); g.fill(); } }
    g.fillStyle = '#2C2240'; for (let x = 0; x < 1900;) { const w = 110 + r() * 130, h = 120 + r() * 120; g.fillRect(x, 520 - h, w, h); for (let yy = 530 - h; yy < 500; yy += 36) for (let xx = x + 14; xx < x + w - 16; xx += 30) if (r() > 0.65) { g.fillStyle = 'rgba(255,200,120,.7)'; g.fillRect(xx, yy, 12, 16); g.fillStyle = '#2C2240'; } x += w + 10; } });
  const WALLL = layer(1900, 360, g => { g.fillStyle = lin(g, 0, 0, 0, 360, '#8A6A5A', '#6A4E44'); g.fillRect(0, 0, 1900, 360); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 3; for (let y = 0; y < 360; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(1900, y); g.stroke(); for (let x = ((y / 40) & 1) * 45; x < 1900; x += 90) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 40); g.stroke(); } } g.fillStyle = '#5A4038'; g.fillRect(0, 0, 1900, 18); });
  const ROAD = layer(2200, 1100, g => { g.fillStyle = '#9A8E86'; g.fillRect(0, 0, 2200, 60); g.fillStyle = '#6A605A'; g.fillRect(0, 56, 2200, 14); g.fillStyle = lin(g, 0, 70, 0, 700, '#3A3842', '#24232A'); g.fillRect(0, 70, 2200, 1030); g.fillStyle = 'rgba(255,255,255,.55)'; for (let x = 0; x < 2200; x += 220) g.fillRect(x, 400, 120, 12); const r = rng(9); g.fillStyle = 'rgba(255,255,255,.04)'; for (let k = 0; k < 900; k++) g.fillRect(r() * 2200, 70 + r() * 490, 3, 3); });
  const GROUND = 1440; // the car stands on y 1440
  function street(lt, o = {}) {
    const sunUp = o.sunUp || 0, scroll = o.scroll || 0;
    ctx.drawImage(SKY, -400, -200 - sunUp * 60);
    add(() => { glow(1180, 1000 - sunUp * 160, 520, 'rgba(255,190,120,A)', 0.35 + 0.3 * sunUp); });
    ctx.fillStyle = '#FFE2B0'; ctx.beginPath(); ctx.arc(1180, 1040 - sunUp * 200, 56, 0, TAU); ctx.fill();
    const wrap = (v, P) => ((v % P) + P) % P; const kx = -400 - wrap(scroll * 0.2, 1900); ctx.drawImage(SKYLINE, kx, 560); if (scroll) ctx.drawImage(SKYLINE, kx + 1900, 560);
    // haze
    ctx.fillStyle = lin(ctx, 0, 900, 0, 1100, 'rgba(230,170,150,0)', 'rgba(230,170,150,.28)'); ctx.fillRect(-400, 900, 1900, 200);
    const wx = -400 - wrap(scroll * 0.6, 1900); ctx.drawImage(WALLL, wx, 1080); ctx.drawImage(WALLL, wx + 1900, 1080);
    const rx = -400 - wrap(scroll, 220); ctx.drawImage(ROAD, rx, 1380 - 60 + 60);
    if (!o.noCar) car(o.carX || 540, GROUND + 60, o.car || {});
    if (o.frostAir) add(() => { const r = rng(3); for (let k = 0; k < 50; k++) { const u = (r() + lt * 0.08) % 1; ctx.fillStyle = `rgba(220,235,255,${0.25 * o.frostAir * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.arc(-300 + r() * 1700, 500 + u * 1300, 3 + r() * 3, 0, TAU); ctx.fill(); } });
  }
  const BACK = 540 + 290, TY = GROUND + 60 - 104; // the rear tyre's centre in world units

  // ================================================================ scenes
  // 1. hook (L0): close on the soft rear tyre, frost; pull back to the car in the cold dawn street; push back in on the question
  function hook(lt, t) {
    const T0 = at('L0'), tn = at('L0:نازل') - T0, tt = at('L0:ثقب') - T0, th = at('L0:الهوى') - T0;
    const sag = 0.25 + 0.75 * E.inout(clamp((lt - tn + 0.5) / 0.9));
    const c = camera([{ x: BACK - 20, y: TY, z: 2.4 }, { t: tn + 0.4, x: BACK - 40, y: TY - 20, z: 2.1 }, { t: tt + 0.5, x: 560, y: 1150, z: 0.98 }, { t: th + 0.5, x: BACK - 60, y: TY - 40, z: 1.6 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => street(lt, { car: { sagR: sag, frost: 1 }, frostAir: 1 }));
    film(lt, false); scrim(0.75);
    if (t > at('L1') - 0.35) return '';
    const p = proj(c), [x0, y0] = p(BACK, TY + 104);
    return (lt > tn - 0.2 && lt < th - 0.2 ? label(clamp(x0, 300, 780), clamp(y0 + 90, 640, 1660), 'ما بيه ثقب', C.bad, q('L0:ثقب', t), 'c') : '')
      + (lt > th - 0.2 ? label(clamp(x0, 300, 780), clamp(y0 + 90, 640, 1660), 'وين راح الهوى؟', C.cool, q('L0:الهوى', t), 'c') : '');
  }

  // 2. inside the tyre (L1): a cut ring of rubber around the rim; warm air molecules race and hit the wall, then the cold slows them
  const RUB = layer(1100, 1100, g => { g.translate(550, 550); g.fillStyle = '#1C1B22'; g.beginPath(); g.arc(0, 0, 540, 0, TAU); g.arc(0, 0, 450, 0, TAU, true); g.fill('evenodd');
    g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 22; for (let k = 0; k < 40; k++) { const a = k / 40 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 500, Math.sin(a) * 500); g.lineTo(Math.cos(a) * 540, Math.sin(a) * 540); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 455, 0, TAU); g.stroke();
    g.fillStyle = lin(g, 0, -280, 0, 280, '#D6DAE4', '#8A90A2', '#5A6072'); g.beginPath(); g.arc(0, 0, 270, 0, TAU); g.fill(); g.fillStyle = '#2A2E3A'; g.beginPath(); g.arc(0, 0, 200, 0, TAU); g.fill(); });
  function molecules(lt, cold, cx, cy) {
    const r = rng(21), sp = lerp(1.0, 0.28, cold), N = 70;
    for (let k = 0; k < N; k++) { const a0 = r() * TAU, w = (r() - 0.5) * 2.4, rad0 = r(), ph = r() * TAU;
      const a = a0 + lt * w * sp * 0.6, rb = lerp(255, 365, 0.5 + 0.5 * Math.sin(ph + lt * 5.5 * sp)), rad = lerp(rb, lerp(280, 357, rad0), cold * 0.6);
      const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad, col = cold > 0.5 ? '127,224,255' : '255,170,70';
      add(() => { glow(x, y, 30, `rgba(${col},A)`, 0.5); }); ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.fill();
      if (rb > 357 && cold < 0.5) add(() => glow(cx + Math.cos(a) * 381, cy + Math.sin(a) * 381, 50, 'rgba(255,220,150,A)', 0.8 * (1 - cold))); }
  }
  function inside(lt, t) {
    const T0 = at('L1'), ts = at('L1:تقلص') - T0, tb = at('L1:البارد') - T0, ta = at('L1:أقل') - T0;
    const cold = E.inout(clamp((lt - ts + 0.4) / 1.0)), bal = clamp((lt - tb + 0.2) / 0.7);
    const c = camera([{ x: 540, y: 1060, z: 1.5 }, { t: ts + 0.3, x: 540, y: 1080, z: 1.0 }, { t: tb + 0.3, x: 560, y: 1100, z: 0.92 }, { t: ta + 0.5, x: 540, y: 1110, z: 1.18 }], lt);
    ctx.fillStyle = mix('#2A1A1A', '#0E1A2E', cold); ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.strokeStyle = 'rgba(160,200,255,.06)'; ctx.lineWidth = 2; for (let x = -500; x < 1600; x += 70) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 2100); ctx.stroke(); }
      add(() => glow(540, 1100, 700, cold > 0.5 ? 'rgba(90,170,255,A)' : 'rgba(255,140,60,A)', 0.18));
      ctx.drawImage(RUB, 540 - 467, 1100 - 467, 935, 935);
      molecules(lt, cold, 540, 1100);
      // two balloons in the hub: warm air (big) and the same air cold (smaller)
      if (bal > 0) { const s = E.back(bal); ctx.save(); ctx.translate(540, 1100); ctx.scale(s, s);
        for (const [bx, br, col] of [[70, 92, '#FFA243'], [-90, 64, '#7FE0FF']]) { ctx.strokeStyle = '#E8E4F0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, br + 4); ctx.quadraticCurveTo(bx + 14, br + 50, bx, 170); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(bx, 0, br * 0.88, br, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(bx - 8, br + 10); ctx.lineTo(bx + 8, br + 10); ctx.lineTo(bx, br - 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(bx - br * 0.35, -br * 0.4, br * 0.18, br * 0.3, -0.5, 0, TAU); ctx.fill(); }
        ctx.restore(); }
      if (cold > 0) add(() => { const r = rng(4); for (let k = 0; k < 40; k++) { const u = (r() + lt * 0.15) % 1; ctx.fillStyle = `rgba(200,235,255,${0.4 * cold * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.arc(-200 + r() * 1500, 300 + u * 1600, 4, 0, TAU); ctx.fill(); } });
    });
    vign(); film(lt, cold < 0.5); scrim(0.75);
    if (t > at('L2') - 0.35) return '';
    const p = proj(c), [, by] = p(540, 1100 + 475);
    return (lt < ts - 0.2 ? label(540, clamp(by + 60, 640, 1640), 'هوى دافي', C.heat, q('L1', t, 0.6), 'c') : '')
      + (lt > ts - 0.2 && lt < tb - 0.1 ? label(540, clamp(by + 60, 640, 1640), 'برد… الهوى تقلص', C.cool, q('L1:تقلص', t), 'c') : '')
      + (lt > tb - 0.1 ? label(540, clamp(by + 60, 640, 1640), 'نفس الهوى بارد: مكان أقل', C.cool, q('L1:البارد', t), 'c') : '');
  }

  // 3. the rule (L2): the street blurred behind; a thermometer drops 6 degrees, the gauge needle drops 1 pound
  function gauge(x, y, r, val, col) { // val 0..1 across the dial
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#0E0E16'; ctx.beginPath(); ctx.arc(0, 0, r + 20, 0, TAU); ctx.fill(); ctx.strokeStyle = '#C8CCD8'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, r + 14, 0, TAU); ctx.stroke();
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25; ctx.lineWidth = 6; for (let k = 0; k <= 20; k++) { const a = lerp(a0, a1, k / 20), l = k % 5 ? 20 : 40; ctx.strokeStyle = k % 5 ? '#6A6E80' : '#E8E8F0'; ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r - l), Math.sin(a) * (r - l)); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); }
    ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r - 70, a0, lerp(a0, a1, val)); ctx.stroke();
    const a = lerp(a0, a1, val); ctx.strokeStyle = '#FF5D6C'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-Math.cos(a) * 30, -Math.sin(a) * 30); ctx.lineTo(Math.cos(a) * (r - 30), Math.sin(a) * (r - 30)); ctx.stroke();
    ctx.fillStyle = '#E8E8F0'; ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill(); ctx.restore();
  }
  function thermo(x, y, h, lev, col) {
    box(ctx, x - 40, y, 80, h, 40, 'rgba(14,12,22,.96)'); ctx.strokeStyle = '#C8C4E0'; ctx.lineWidth = 6; rr(ctx, x - 40, y, 80, h, 40); ctx.stroke();
    box(ctx, x - 18, y + 20 + (1 - lev) * (h - 60), 36, lev * (h - 60) + 40, 18, col); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y + h + 10, 62, 0, TAU); ctx.fill();
    for (let k = 0; k < 9; k++) { ctx.strokeStyle = '#C8C4E0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 40, y + 40 + k * (h - 80) / 8); ctx.lineTo(x + 64, y + 40 + k * (h - 80) / 8); ctx.stroke(); }
  }
  function rule(lt, t) {
    const T0 = at('L2'), t6 = at('L2:6') - T0, tp = at('L2:باوند') - T0;
    const down = E.inout(clamp((lt - t6 + 0.3) / 1.0)), nd = E.inout(clamp((lt - tp + 0.5) / 0.8));
    const c = camera([{ x: 560, y: 1050, z: 0.9 }, { t: t6 + 0.4, x: 600, y: 1060, z: 0.96 }, { t: tp + 0.3, x: 500, y: 1075, z: 0.96 }, { t: tp + 1.2, x: 540, y: 1065, z: 0.92 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.filter = 'blur(12px)'; withCam({ x: 600, y: 1200, z: 1.1 }, () => street(lt, { car: { sagR: 1, frost: 1 } })); ctx.restore(); dim(0.68);
    withCam(c, () => {
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(560, 1428, 620, 22, 0, 0, TAU); ctx.fill(); box(ctx, -60, 1410, 1240, 30, 12, '#2A2638'); box(ctx, -60, 1410, 1240, 6, 3, '#4A4460');
      box(ctx, 316, 1220, 28, 192, 8, '#8A8EA0'); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(800, 1408, 90, 8, 0, 0, TAU); ctx.fill();
      thermo(800, 690, 640, lerp(0.72, 0.42, down), mix(C.heat, C.cool, down));
      ctx.strokeStyle = C.cool; ctx.lineWidth = 10; ctx.lineCap = 'round'; if (down > 0.02) { const ay = 840 + 120 * down; ctx.beginPath(); ctx.moveTo(920, 840); ctx.lineTo(920, ay); if (down > 0.6) { ctx.moveTo(892, ay - 28); ctx.lineTo(920, ay); ctx.lineTo(948, ay - 28); } ctx.stroke(); }
      gauge(330, 1000, 210, lerp(0.66, 0.6, nd), mix(C.good, C.bad, nd));
      add(() => glow(330, 1000, 320, 'rgba(255,93,108,A)', 0.2 * nd));
    });
    film(lt, false); scrim(0.7);
    if (t > at('L3') - 0.35) return '';
    const p = proj(c), [tx] = p(800, 0), [gx] = p(330, 0);
    const big = (v, unit, col, qq, x) => rise(qq, `<div style="display:flex;align-items:baseline;gap:16px;direction:rtl;padding:6px 30px;border-radius:36px;background:rgba(10,6,12,.94);border:3px solid ${col};box-shadow:0 0 50px ${col}55"><div style="font-weight:900;font-size:120px;line-height:1.05;color:${col}">${num(v)}</div><div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${unit}</div></div>`, `position:absolute;top:1430px;left:${x}px;translate:-50% 0`);
    return (lt > t6 - 0.3 ? big('-' + Math.round(6 * E.expo(clamp((lt - t6 + 0.2) / 0.8))), 'درجات', C.cool, q('L2:6', t), clamp(tx, 690, 780)) : '')
      + (lt > tp - 0.3 ? big('-1', 'باوند', C.bad, q('L2:باوند', t), clamp(gx, 290, 380)) : '');
  }

  // 4. the eye (L3): two tyres side by side close up; one full, one low; they look almost the same; a lens sweeps across
  function eye(lt, t) {
    const T0 = at('L3'), tn = at('L3:الناقص') - T0, te = at('L3:بالعين') - T0;
    const c = camera([{ x: 600, y: 1150, z: 1.05 }, { t: tn + 0.3, x: 480, y: 1160, z: 1.05 }, { t: te + 0.4, x: 540, y: 1140, z: 0.98 }], lt);
    ctx.fillStyle = '#20182E'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.fillStyle = lin(ctx, 0, 500, 0, 1300, '#3A2E4E', '#5A4A5A'); ctx.fillRect(-400, 400, 1900, 960); ctx.drawImage(WALLL, -400, 900);
      ctx.fillStyle = lin(ctx, 0, 1300, 0, 1900, '#3A3842', '#1E1D24'); ctx.fillRect(-400, 1340, 1900, 700);
      add(() => glow(540, 800, 700, 'rgba(255,190,140,A)', 0.18));
      tyre(760, 1340 - 200, 200, { sag: 0 }); tyre(320, 1340 - 200, 200, { sag: 0.45 });
      // the lens (an eye-shaped magnifier) sweeping from the full tyre to the low one
      const lx = lerp(760, 320, E.inout(clamp((lt - 0.2) / Math.max(0.6, tn)))), ly = 820; ctx.strokeStyle = '#E8E4F0'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(lx, ly, 90, 0, TAU); ctx.stroke(); ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx + 64, ly - 64); ctx.lineTo(lx + 130, ly - 130); ctx.stroke();
      add(() => glow(lx, ly, 100, 'rgba(255,255,255,A)', 0.12));
    });
    film(lt, true); scrim(0.75);
    if (t > at('L4') - 0.35) return '';
    const p = proj(c), [ax] = p(760, 0), [bx] = p(320, 0), [, gy] = p(0, 1360);
    return label(clamp(ax, 260, 820), clamp(gy + 70, 640, 1640), 'مليان', C.good, q('L3', t, 0.5), 'c')
      + (lt > tn - 0.3 ? label(clamp(bx, 260, 820), clamp(gy + 70, 640, 1640), 'ناقص', C.bad, q('L3:الناقص', t), 'c') : '')
      + (lt > te - 0.2 ? rise(q('L3:بالعين', t), card(C.bad, ICON.warn, 'نفس الشكل تقريباً!'), center(1590)) : '');
  }

  // 5. the road (L4): the car drives left to right… the soft tyre heats, the car brakes long, the fuel card
  function road(lt, t) {
    const T0 = at('L4'), th = at('L4:يسخن') - T0, tb = at('L4:يضعف') - T0, tf = at('L4:بنزين') - T0;
    const heat = clamp((lt - th + 0.4) / 0.8), brake = clamp((lt - tb + 0.3) / 0.9), speed = lerp(900, 120, E.out(brake)), sc = -lt * speed;
    const c = camera([{ x: 600, y: 1150, z: 1.0 }, { t: th + 0.3, x: BACK, y: TY, z: 1.5 }, { t: tb + 0.2, x: 560, y: 1200, z: 1.02 }, { t: tf + 0.5, x: 520, y: 1150, z: 0.95 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { street(lt, { scroll: sc, sunUp: 0.4, car: { sagR: 0.7, heat, spin: sc / 104, lights: 1 } });
      ctx.save(); ctx.filter = 'blur(6px)'; ctx.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 0; k < 8; k++) { const x = -400 + (((k * 260 - sc * 1.4) % 1900) + 1900) % 1900; ctx.fillRect(x, 1480 + k * 12, 160, 4); } ctx.restore();
      if (brake > 0) { ctx.fillStyle = `rgba(20,18,22,${0.6 * brake})`; ctx.fillRect(BACK + 60, GROUND + 52, 300 * brake, 10); } });
    film(lt, true); scrim(0.72);
    if (t > at('L5') - 0.35) return '';
    const pos = 1580;
    return lt < tb - 0.1 ? (lt > th - 0.3 ? rise(q('L4:يسخن', t), card(C.heat, ICON.thermo, 'يسخن أكثر'), center(pos)) : '')
      : lt < tf - 0.1 ? rise(q('L4:يضعف', t), card(C.bad, ICON.warn, 'البريك أضعف'), center(pos))
      : rise(q('L4:بنزين', t), card(C.bad, FUEL, 'بنزين أكثر'), center(pos));
  }

  // 6. the hot reading (L5): the petrol station, the car parked after a drive, the tyre warm; the air machine's dial reads high
  function station(lt, t) {
    const T0 = at('L5'), ty = at('L5:يحمى') - T0, tr = at('L5:والرقم') - T0, ta = at('L5:أعلى') - T0;
    const heat = clamp((lt - ty + 0.4) / 0.8), read = E.inout(clamp((lt - tr + 0.2) / 0.9)), pop = clamp((lt - tr + 0.4) / 0.5);
    const c = camera([{ x: 560, y: 1100, z: 0.95 }, { t: ty + 0.3, x: BACK, y: TY - 40, z: 1.45 }, { t: tr + 0.2, x: 400, y: 1140, z: 1.05 }, { t: ta + 0.5, x: 380, y: 1120, z: 1.1 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { street(lt, { sunUp: 0.7, car: { heat: heat * 0.9, heatF: heat * 0.6 } });
      box(ctx, -400, 560, 1900, 90, 0, '#E8E4EE'); box(ctx, -400, 640, 1900, 26, 0, '#C0303A'); add(() => { for (let x = -300; x < 1500; x += 300) glow(x, 690, 220, 'rgba(255,250,230,A)', 0.4); });
      box(ctx, 1180, 660, 50, 780, 8, '#B8B4C4');
      // the air machine on the sidewalk: a red post with the dial on top and a hose along the ground to the rear valve
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(80, 1404, 90, 12, 0, 0, TAU); ctx.fill();
      box(ctx, 20, 1100, 120, 300, 18, '#C0303A'); box(ctx, 34, 1300, 92, 16, 6, '#8A2028');
      ctx.strokeStyle = '#121216'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(130, 1250); ctx.bezierCurveTo(240, 1300, 200, 1490, 420, 1492); ctx.lineTo(700, 1492); ctx.quadraticCurveTo(BACK - 40, 1490, BACK - 50, TY + 50); ctx.stroke();
      ctx.save(); ctx.translate(80, 1000); const s = 0.6 + 0.4 * E.back(pop); ctx.scale(s, s); ctx.translate(-80, -1000);
      box(ctx, 50, 1080, 60, 40, 8, '#8A2028'); gauge(80, 1000, 110, lerp(0.55, 0.72, read), C.heat);
      ctx.strokeStyle = 'rgba(127,224,255,.95)'; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); const a = lerp(Math.PI * 0.75, Math.PI * 2.25, 0.55); ctx.beginPath(); ctx.moveTo(80, 1000); ctx.lineTo(80 + Math.cos(a) * 86, 1000 + Math.sin(a) * 86); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); });
    film(lt, true); scrim(0.72);
    if (t > at('L6') - 0.35) return '';
    const p = proj(c), [gx, gy] = p(80, 1000), [tx, tyy] = p(BACK, TY + 104);
    return (lt > ty - 0.2 && lt < tr - 0.2 ? label(clamp(tx, 300, 780), clamp(tyy + 70, 640, 1640), 'التاير حار', C.heat, q('L5:يحمى', t), 'c') : '')
      + (lt > ta - 0.3 ? label(clamp(gx + 180, 300, 620), clamp(gy - 50, 640, 1500), 'الرقم أعلى', C.bad, q('L5:أعلى', t), 'r') : '')
      + (lt > ta - 0.3 ? label(clamp(gx + 180, 300, 620), clamp(gy + 50, 740, 1600), 'الأزرق: وهو بارد', C.cool, q('L5:أعلى', t, 0.6), 'r') : '');
  }

  // 7. the tips (L6-L9): the morning street, the sun comes up; push to the door sticker; the tyre; then a hot tyre that cools and sinks
  function tips(lt, t) {
    const T0 = at('L6'), tc = at('L6:افحصه') - T0, ts = at('L7:الصحيح') - T0, td = at('L7:باب') - T0, tt = at('L8:التاير') - T0, tm = at('L8:المطلوب') - T0, tn = at('L9:تطلع') - T0, tb = at('L9:يبرد') - T0;
    const st = clamp((lt - ts + 0.3) / 0.8), hot = clamp((lt - tn + 0.3) / 0.6) * (1 - clamp((lt - tb + 0.2) / 0.6)), cool = clamp((lt - tb + 0.2) / 0.8);
    const c = camera([{ x: 560, y: 1050, z: 0.95 }, { t: tc + 0.5, x: 760, y: 1100, z: 1.05 }, { t: td + 0.4, x: 640, y: GROUND - 160, z: 2.0 }, { t: tt + 0.4, x: BACK - 60, y: TY, z: 1.7 }, { t: tm + 0.3, x: BACK - 80, y: TY - 30, z: 1.5 }, { t: tn + 0.4, x: BACK - 20, y: TY - 10, z: 1.85 }, { t: tb + 0.7, x: BACK - 60, y: TY - 60, z: 1.55 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => street(lt, { sunUp: clamp(lt / 3) * 0.8, car: { sticker: st, heat: hot * 0.9, sagR: 0.35 * cool, frost: cool } }));
    film(lt, true); scrim(0.72);
    if (t > at('L10') - 0.3) return '';
    const pos = 1580;
    return lt < ts - 0.1 ? rise(q('L6:افحصه', t), card(C.good, SUN, 'افحصه الصبح، وهو بارد'), center(pos))
      : lt < tt - 0.1 ? rise(q('L7:باب', t), card(C.good, DOOR, 'الرقم على باب السايق'), center(pos))
      : lt < tn - 0.1 ? rise(q('L8:التاير', t), card(C.bad, TYRE, 'رقم التاير: الحد الأعلى'), center(pos))
      : rise(q('L9:تطلع', t), card(C.bad, ICON.warn, 'لا تطلع منه هوى وهو حار'), center(pos));
  }

  // 8. the end (L10): the camera rises from the car to the morning sky over the city; the end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10');
    const c = camera([{ x: 560, y: 1150, z: 1.0 }, { t: 1.4, x: 900, y: 900, z: 1.05 }, { t: Math.max(2.2, tk + 0.3), x: 1000, y: 820, z: 1.25 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => street(lt, { sunUp: 0.9 }));
    dim(clamp((t - at('L10:كريتيفيا') + 0.35) / 0.5) * 0.92); film(lt, true); scrim(0.6);
    return (t < at('L10:كريتيفيا') - 0.4 ? rise(q('L10:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا واحد عنده سيارة'), center(1600)) : '') + endCard((t - at('L10:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 900, y: 1180 }, draw: inside },
    { from: 'L2', enter: { type: 'morph' }, draw: rule },
    { from: 'L3', enter: { type: 'whipL' }, draw: eye },
    { from: 'L4', enter: { type: 'cut' }, draw: road },
    { from: 'L5', enter: { type: 'iris', x: 640, y: 1240 }, draw: station },
    { from: 'L6', enter: { type: 'pull', x: 540, y: 1200 }, draw: tips },
    { from: 'L10', enter: { type: 'whipU' }, draw: end }
  ];
  CINE.scenes.forEach(z => { const d = z.draw; z.draw = (lt, t) => d(Math.max(0, lt), t); });
})();
