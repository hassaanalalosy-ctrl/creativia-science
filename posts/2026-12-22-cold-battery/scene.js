// Reel: the car will not start on a cold morning: the battery is not empty, it is cold. 22 Dec 2026.
// Facts: a car battery makes its electricity by a chemical reaction that slows in the cold (NAPA Know How; ALLDATA). At 32 °F (0 °C)
// a battery loses about 35% of its strength (AAA Automotive Research Center via AAA Oregon and AAA Hudson Valley; NAPA via
// AccuWeather). Engine oil is thicker in the cold, so the engine needs more power to turn over (AccuWeather/NAPA; ALLDATA).
// Tips: turn off headlights, heater, defroster before starting (YourMechanic; AccuWeather); do not crank more than about 10 seconds,
// wait before trying again (Ram 2500 manual: 10 s max, wait 10–15 s; GMC Canyon manual: wait at least 15 s; YourMechanic).
// Battery life 3–5 years, test one older than 3 years (AAA; AccuWeather). Trend: cold foggy December mornings in Iraq.
// Worlds: the dawn street, the car will not start → zoom: the engine bay, the battery opens, ions, the bulb; frost slows it →
// dip: the number → whipR: the engine cutaway, thick oil, two bars → pull: the dashboard, switches off → iris: the key and the
// 10 s ring → zoom: the workshop, the tester → whipU: the morning street, the end card. Kreti: sticker on the rear window, the
// battery label, the wheel hub and the key fob. Drawn only.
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
    if (o.shake) { ctx.save(); ctx.translate(0, o.shake); car(x, y, Object.assign({}, o, { shake: 0 })); ctx.restore(); return; }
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

  // ================================================================ battery-reel helpers
  const KEY = 'M8 14 a4 4 0 1 1 0.01 0 M11 11 L20 2 M16 6 L19 9 M14 8 L16 10';
  const BATT = 'M3 7 H21 V20 H3 Z M7 7 V4 H10 V7 M14 7 V4 H17 V7 M6 13 H10 M8 11 V15 M14 13 H18';
  const OIL = 'M12 3 C12 3 6 10 6 14 a6 6 0 0 0 12 0 C18 10 12 3 12 3 Z M9 15 a3 3 0 0 0 3 3';
  // a car battery: centre (cx, cy), body w x h; o.cut 0..1 opens the front, o.speed = how fast the ions move, o.cold 0..1 frost
  function battery(cx, cy, w, h, o = {}) {
    const lt = o.lt || 0, cut = o.cut || 0, cold = o.cold || 0, sp = o.speed === undefined ? 1 : o.speed;
    const x0 = cx - w / 2, y0 = cy - h / 2, lid = h * 0.13;
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(cx, y0 + h + 8, w * 0.56, 22, 0, 0, TAU); ctx.fill();
    // terminals on the lid
    for (const [k, col, ring] of [[-1, '#C9CDD8', '#D8343E'], [1, '#C9CDD8', '#2E3240']]) { const tx = cx + k * w * 0.32; box(ctx, tx - 30, y0 - lid - 40, 60, 48, 10, ring); ctx.fillStyle = lin(ctx, tx - 22, 0, tx + 22, 0, '#F0F2F6', col, '#7A7E8C'); rr(ctx, tx - 22, y0 - lid - 62, 44, 36, 8); ctx.fill(); ctx.fillStyle = lin(ctx, 0, y0 - lid - 70, 0, y0 - lid - 56, '#FFFFFF', '#B8BCC8'); ctx.beginPath(); ctx.ellipse(tx, y0 - lid - 62, 22, 8, 0, 0, TAU); ctx.fill(); }
    // + and - marks on the lid (signs, not words)
    ctx.strokeStyle = '#FF6B6B'; ctx.lineWidth = 9; ctx.lineCap = 'round'; const px = cx - w * 0.32 + w * 0.13, py = y0 - lid / 2; ctx.beginPath(); ctx.moveTo(px - 16, py); ctx.lineTo(px + 16, py); ctx.moveTo(px, py - 16); ctx.lineTo(px, py + 16); ctx.stroke();
    ctx.strokeStyle = '#9AA4C0'; const mx = cx + w * 0.32 - w * 0.13; ctx.beginPath(); ctx.moveTo(mx - 16, py); ctx.lineTo(mx + 16, py); ctx.stroke();
    ctx.fillStyle = lin(ctx, 0, y0 - lid, 0, y0, '#4A4E5C', '#30333E'); rr(ctx, x0 - 10, y0 - lid, w + 20, lid + 8, 16); ctx.fill();
    // the inside: six cells, plates and moving ions
    ctx.save(); rr(ctx, x0, y0, w, h, 18); ctx.clip();
    ctx.fillStyle = mix('#1C3A5C', '#1C3448', cold); ctx.fillRect(x0, y0, w, h);
    const n = 6, cw = w / n, r = rng(41);
    for (let c = 0; c < n; c++) { const cx0 = x0 + c * cw; ctx.fillStyle = lin(ctx, 0, y0 + 30, 0, y0 + h, mix('#3E7CC0', '#6A9AB8', cold), mix('#1E4878', '#2A5068', cold)); ctx.fillRect(cx0 + 8, y0 + 34, cw - 16, h - 44);
      for (let p = 0; p < 4; p++) { const ppx = cx0 + 16 + p * (cw - 32) / 3.4; box(ctx, ppx, y0 + 50, 12, h - 74, 4, p % 2 ? '#7A4A36' : '#9298A8'); }
      ctx.fillStyle = '#16181E'; ctx.fillRect(cx0 + cw - 4, y0, 8, h); }
    // ions: zig between the plates; slower and bluer in the cold
    for (let k = 0; k < 66; k++) { const c = k % n, a = r(), b = r(), ph = r() * TAU, cx0 = x0 + c * cw + 18, span = cw - 40; const u = 0.5 + 0.5 * Math.sin(ph + lt * (3.2 + 2 * a) * sp); const ix = cx0 + u * span, iy = y0 + 70 + b * (h - 120) + Math.sin(lt * 2 * sp + ph) * 8; const col = cold > 0.5 ? '127,224,255' : '255,214,102';
      add(() => glow(ix, iy, 26, `rgba(${col},A)`, 0.55 * (0.4 + 0.6 * sp))); ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.arc(ix, iy, 7, 0, TAU); ctx.fill(); }
    ctx.restore();
    // the front panel slides down and away (cutaway)
    if (cut < 1) { ctx.save(); ctx.globalAlpha = 1 - cut; const dy = E.inout(cut) * h * 0.25; ctx.fillStyle = lin(ctx, x0, 0, x0 + w, 0, '#3A3D48', '#262830', '#17181E'); rr(ctx, x0, y0 + dy, w, h, 18); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(x0 + 20, y0 + dy + 18, w * 0.25, h - 36);
      box(ctx, cx - 120, y0 + dy + h * 0.28, 240, h * 0.44, 18, '#F4F0FA'); box(ctx, cx - 120, y0 + dy + h * 0.28, 240, 26, 12, '#912EE8'); kreti(ctx, cx, y0 + dy + h * 0.53, h * 0.3); ctx.restore(); }
    ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 6; rr(ctx, x0, y0, w, h, 18); ctx.stroke();
    if (cold > 0) { add(() => glow(cx, cy, w * 0.9, 'rgba(110,190,255,A)', 0.22 * cold)); const rf = rng(8); ctx.fillStyle = `rgba(230,244,255,${0.85 * cold})`; for (let k = 0; k < 120; k++) { const e = rf(), side = rf(); let fx, fy; if (side < 0.5) { fx = x0 - 10 + rf() * (w + 20); fy = y0 - lid + rf() * 16; } else { fx = side < 0.75 ? x0 + rf() * 22 : x0 + w - rf() * 22; fy = y0 + rf() * h; } if (e > cold) continue; ctx.beginPath(); ctx.arc(fx, fy, 2 + rf() * 5, 0, TAU); ctx.fill(); } }
  }
  function bulb(x, y, on) { ctx.fillStyle = '#6A6E7C'; rr(ctx, x - 26, y + 52, 52, 46, 8); ctx.fill(); ctx.strokeStyle = '#4A4E5C'; ctx.lineWidth = 5; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - 26, y + 62 + k * 13); ctx.lineTo(x + 26, y + 62 + k * 13); ctx.stroke(); }
    ctx.fillStyle = `rgba(${Math.round(lerp(120, 255, on))},${Math.round(lerp(130, 236, on))},${Math.round(lerp(150, 170, on))},.95)`; ctx.beginPath(); ctx.arc(x, y, 58, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x - 16, y - 14, 30, Math.PI * 1.05, Math.PI * 1.5); ctx.stroke();
    ctx.strokeStyle = on > 0.3 ? '#FFF6D8' : '#8A8270'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 14, y + 40); ctx.lineTo(x - 10, y); ctx.lineTo(x - 4, y + 10); ctx.lineTo(x + 4, y - 4); ctx.lineTo(x + 10, y + 10); ctx.lineTo(x + 14, y + 40); ctx.stroke();
    add(() => { glow(x, y, 300, 'rgba(255,214,120,A)', 0.55 * on); glow(x, y, 110, 'rgba(255,245,210,A)', 0.6 * on); }); }
  // a cable from a to b with travelling sparks (flow 0..1)
  function cable(pts, col, flow, lt) { ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); if (flow <= 0.02) return;
    let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    const at2 = s => { for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const u = s / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; } s -= seg[i]; } return pts[pts.length - 1]; };
    add(() => { for (let k = 0; k < 14; k++) { const s = ((k / 14 + lt * 0.5 * flow) % 1) * L, [x, y] = at2(s); glow(x, y, 30, 'rgba(255,224,120,A)', 0.8 * flow); } }); }
  // the engine bay behind the battery (world 0..1080)
  const BAY = layer(1700, 2300, g => { g.fillStyle = lin(g, 0, 0, 0, 2300, '#1A1C24', '#24262E', '#121318'); g.fillRect(0, 0, 1700, 2300); const r = rng(14);
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 3; for (let k = 0; k < 30; k++) { g.beginPath(); g.arc(r() * 1700, r() * 2300, 40 + r() * 160, 0, TAU); g.stroke(); }
    g.fillStyle = '#2E313C'; g.beginPath(); g.roundRect(60, 320, 520, 420, 40); g.fill(); g.fillStyle = '#383C48'; for (let k = 0; k < 4; k++) { g.beginPath(); g.roundRect(100 + k * 116, 360, 80, 330, 20); g.fill(); }
    g.strokeStyle = '#121318'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(1200, 260); g.bezierCurveTo(1500, 500, 1300, 800, 1600, 1000); g.stroke(); g.strokeStyle = '#3A3E4A'; g.lineWidth = 22; g.beginPath(); g.moveTo(1200, 260); g.bezierCurveTo(1500, 500, 1300, 800, 1600, 1000); g.stroke();
    g.fillStyle = '#5A3A20'; g.beginPath(); g.arc(1450, 1900, 90, 0, TAU); g.fill(); g.fillStyle = '#E8B040'; g.beginPath(); g.arc(1450, 1900, 60, 0, TAU); g.fill();
    g.fillStyle = '#2A2C34'; g.fillRect(0, 1640, 1700, 660); g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(0, 1640, 1700, 8); });
  const bay = () => { ctx.fillStyle = '#16171D'; ctx.fillRect(-900, -400, 3000, 3000); ctx.drawImage(BAY, -300, -60); };
  // engine cutaway: piston, rod, crank, oil sump; rot = crank angle, thick 0..1 (cold oil: darker, slower waves)
  function engine(cx, cy, s, rot, thick, lt) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 560, 420, 26, 0, 0, TAU); ctx.fill();
    // block
    ctx.fillStyle = lin(ctx, -360, 0, 360, 0, '#6A7080', '#9AA0B2', '#5A6070'); ctx.beginPath(); ctx.moveTo(-300, -520); ctx.lineTo(300, -520); ctx.lineTo(340, 60); ctx.lineTo(380, 220); ctx.lineTo(-380, 220); ctx.lineTo(-340, 60); ctx.closePath(); ctx.fill();
    box(ctx, -330, -600, 660, 100, 26, '#4A5060'); ctx.fillStyle = '#2A2E38'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(-240 + k * 120, -550, 16, 0, TAU); ctx.fill(); }
    // the bore
    ctx.fillStyle = lin(ctx, -150, 0, 150, 0, '#1A1C24', '#30343E', '#1A1C24'); ctx.fillRect(-150, -500, 300, 560);
    // crank (bottom), rod, piston
    const ccy = 180, pin = 84, pxx = Math.sin(rot) * pin, pyy = ccy - Math.cos(rot) * pin, rod = 330, pistonY = pyy - Math.sqrt(rod * rod - pxx * pxx);
    ctx.fillStyle = '#3A3E4A'; ctx.beginPath(); ctx.arc(0, ccy, 130, 0, TAU); ctx.fill(); ctx.fillStyle = '#7A808E'; ctx.beginPath(); ctx.arc(0, ccy, 108, 0, TAU); ctx.fill(); ctx.fillStyle = '#4A4E5A'; ctx.beginPath(); ctx.arc(0, ccy, 34, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#C4C9D6'; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pxx, pyy); ctx.lineTo(0, pistonY + 60); ctx.stroke(); ctx.fillStyle = '#E8EBF2'; ctx.beginPath(); ctx.arc(pxx, pyy, 30, 0, TAU); ctx.fill();
    ctx.fillStyle = lin(ctx, -140, 0, 140, 0, '#B8BECC', '#EEF0F6', '#9AA0AE'); rr(ctx, -140, pistonY - 60, 280, 150, 14); ctx.fill(); ctx.strokeStyle = 'rgba(40,44,60,.5)'; ctx.lineWidth = 6; for (const k of [-36, -16]) { ctx.beginPath(); ctx.moveTo(-140, pistonY + k); ctx.lineTo(140, pistonY + k); ctx.stroke(); }
    // oil film on the bore walls (amber, gets thick in the cold)
    ctx.fillStyle = `rgba(${Math.round(lerp(230, 150, thick))},${Math.round(lerp(160, 90, thick))},40,${0.5 + 0.4 * thick})`; ctx.fillRect(-150, -500, 10 + 16 * thick, 560); ctx.fillRect(140 - 16 * thick, -500, 10 + 16 * thick, 560);
    // the sump
    ctx.fillStyle = '#4A505E'; ctx.beginPath(); ctx.moveTo(-380, 220); ctx.lineTo(380, 220); ctx.lineTo(330, 540); ctx.lineTo(-330, 540); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.moveTo(-370, 230); ctx.lineTo(370, 230); ctx.lineTo(322, 530); ctx.lineTo(-322, 530); ctx.closePath(); ctx.clip();
    const oy = 360, wav = lerp(14, 3, thick), spd = lerp(3, 0.6, thick); ctx.fillStyle = lin(ctx, 0, oy, 0, 540, mix('#F2B03C', '#8A4E14', thick), mix('#B86A12', '#4A2408', thick)); ctx.beginPath(); ctx.moveTo(-400, 600); for (let x = -400; x <= 400; x += 20) ctx.lineTo(x, oy + Math.sin(x / 60 + lt * spd) * wav); ctx.lineTo(400, 600); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,.28)'; ctx.beginPath(); ctx.ellipse(-120, oy + 18, 120, 10, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-300, -520); ctx.lineTo(300, -520); ctx.lineTo(340, 60); ctx.lineTo(380, 220); ctx.lineTo(330, 540); ctx.lineTo(-330, 540); ctx.lineTo(-380, 220); ctx.lineTo(-340, 60); ctx.closePath(); ctx.stroke();
    ctx.restore(); }
  // a thick drop of oil falling from a can spout (x, y); thick 0..1 makes it a slow string
  function oilPour(x, y, lt, thick, len) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.5); ctx.fillStyle = lin(ctx, -110, 0, 110, 0, '#2E7A4E', '#4EAA70', '#1E5A3A'); rr(ctx, -110, -200, 220, 240, 24); ctx.fill(); ctx.fillStyle = '#F4F0FA'; rr(ctx, -70, -150, 140, 120, 14); ctx.fill(); ctx.fillStyle = '#E8B040'; ctx.beginPath(); ctx.arc(0, -90, 34, 0, TAU); ctx.fill(); box(ctx, 90, -40, 120, 34, 12, '#2E7A4E'); ctx.restore();
    const sx = x + 170, sy = y - 110; const col = mix('#F2B03C', '#8A4E14', thick); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = lerp(10, 26, thick); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 20, sy + len * 0.5, sx + 10, sy + len); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(sx + 10, sy + len + 14, lerp(14, 30, thick), lerp(18, 40, thick), 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,240,200,.45)'; ctx.beginPath(); ctx.arc(sx + 2, sy + len + 4, lerp(4, 9, thick), 0, TAU); ctx.fill(); }

  // ================================================================ scenes
  // 1. hook (L0): the cold dawn street; the car tries to start, the lights flicker; push in on the front where the battery sits
  function hook(lt, t) {
    const T0 = at('L0'), ts = at('L0:تشتغل') - T0, tk = at('L0:خلصت') - T0, tb = at('L0:بردت') - T0;
    const crank = lt < tb ? 1 : 0, sh = crank * Math.sin(lt * 46) * 3, fl = 0.25 + 0.25 * Math.max(0, Math.sin(lt * 23) * Math.sin(lt * 7.1));
    const c = camera([{ x: 260, y: 1230, z: 1.6 }, { t: ts + 0.3, x: 560, y: 1150, z: 0.98 }, { t: tk + 0.2, x: 470, y: 1170, z: 1.08 }, { t: tb + 0.5, x: 210, y: 1250, z: 1.7 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { street(lt, { car: { lights: fl, frost: 1, shake: sh }, frostAir: 1 });
      add(() => glow(140, 1290, 220, 'rgba(110,190,255,A)', 0.35 * clamp((lt - tb + 0.3) / 0.6))); });
    film(lt, false); scrim(0.75);
    if (t > at('L1') - 0.35) return '';
    const p = proj(c), [hx, hy] = p(180, 1180);
    return (lt > ts - 0.2 && lt < tb - 0.25 ? label(540, 1600, 'ما تشتغل', C.bad, q('L0:تشتغل', t), 'c') : '')
      + (lt > tb - 0.25 ? label(clamp(hx + 40, 300, 760), clamp(hy - 200, 640, 1560), 'هنا البطارية', C.cool, q('L0:بردت', t), 'c') : '');
  }

  // 2. inside the battery (L1-L2): the engine bay, the battery opens: cells, plates, ions; the cable lights a bulb; then frost, slow ions, dim bulb
  function cells(lt, t) {
    const T0 = at('L1'), tf = at('L1:تفاعل') - T0, te = at('L1:الكهرباء') - T0, tc = at('L2') - T0, ts = at('L2:أبطأ') - T0, tl = at('L2:أقل') - T0;
    const cut = E.inout(clamp((lt - tf + 0.6) / 0.9)), flow = clamp((lt - te + 0.4) / 0.6), cold = E.inout(clamp((lt - tc + 0.1) / 1.2)), slow = E.inout(clamp((lt - ts + 0.4) / 0.9)), dimL = clamp((lt - tl + 0.4) / 0.7);
    const speed = lerp(1, 0.18, slow), on = flow * lerp(1, 0.28, dimL);
    const c = camera([{ x: 560, y: 1220, z: 0.92 }, { t: tf + 0.2, x: 640, y: 1290, z: 1.2 }, { t: te + 0.3, x: 470, y: 1180, z: 0.98 }, { t: tc + 0.4, x: 600, y: 1260, z: 1.2 }, { t: ts + 0.4, x: 640, y: 1290, z: 1.36 }, { t: tl + 0.4, x: 480, y: 1180, z: 1.0 }], lt);
    ctx.fillStyle = '#16171D'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { bay(); add(() => glow(560, 1240, 760, cold > 0.5 ? 'rgba(90,160,255,A)' : 'rgba(255,170,90,A)', 0.14));
      cable([[430, 1030], [430, 930], [300, 900], [190, 900], [190, 1010]], '#B8262E', flow * speed, lt); box(ctx, -300, 1170, 560, 20, 6, '#4A4E5C'); ctx.strokeStyle = '#3A3E4A'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-200, 1380); ctx.lineTo(150, 1186); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(190, 1172, 60, 8, 0, 0, TAU); ctx.fill(); bulb(190, 1072, on);
      battery(640, 1290, 640, 460, { lt, cut, cold, speed });
      if (cold > 0) add(() => { const r = rng(4); for (let k = 0; k < 40; k++) { const u = (r() + lt * 0.12) % 1; ctx.fillStyle = `rgba(210,235,255,${0.4 * cold * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.arc(-100 + r() * 1300, 500 + u * 1400, 3 + r() * 3, 0, TAU); ctx.fill(); } }); });
    ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = '#0A0A0E'; ctx.beginPath(); ctx.ellipse(-40 - lt * 6, 1960, 420, 260, 0.3, 0, TAU); ctx.fill(); ctx.strokeStyle = '#1E2028'; ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(1120, 1500 + lt * 4); ctx.quadraticCurveTo(900, 1800, 1120, 1960); ctx.stroke(); ctx.restore();
    vign(); film(lt, cold < 0.5); scrim(0.75);
    if (t > at('L3') - 0.35) return '';
    const p = proj(c), [bx, by] = p(190, 1240);
    return (lt > tf - 0.2 && lt < tc - 0.2 ? label(540, 1640, 'داخل البطارية', C.good, q('L1:تفاعل', t), 'c') : '')
      + (lt > te - 0.2 && lt < tc - 0.2 ? label(clamp(bx, 200, 400), clamp(by + 40, 900, 1560), 'كهرباء', C.light, q('L1:الكهرباء', t), 'c') : '')
      + (lt > ts - 0.2 && lt < tl - 0.2 ? label(540, 1640, 'التفاعل أبطأ', C.cool, q('L2:أبطأ', t), 'c') : '')
      + (lt > tl - 0.2 ? label(540, 1640, 'كهرباء أقل', C.bad, q('L2:أقل', t), 'c') : '');
  }

  // 3. the number (L3): the battery blurred behind; a thermometer at zero, a big charge bar drops from full to 65%, the -35% lands
  function chargeBar(x, y, w, h, lev, col) { box(ctx, x, y, w, h, 34, 'rgba(14,12,22,.96)'); ctx.strokeStyle = '#E8E4F0'; ctx.lineWidth = 10; rr(ctx, x, y, w, h, 34); ctx.stroke(); box(ctx, x - 34, y + h * 0.3, 30, h * 0.4, 10, '#E8E4F0');
    box(ctx, x + w - 22 - (w - 44) * lev, y + 22, (w - 44) * lev, h - 44, 20, col); add(() => glow(x + w - (w - 44) * lev / 2, y + h / 2, w * 0.5, 'rgba(255,255,255,A)', 0.08)); }
  function number(lt, t) {
    const T0 = at('L3'), tz = at('L3:الصفر') - T0, tn = at('L3:35') - T0, tq = at('L3:قوتها') - T0;
    const down = E.inout(clamp((lt - tz + 0.3) / 0.9)), drop = E.expo(clamp((lt - tn + 0.2) / 1.0));
    const c = camera([{ x: 540, y: 1080, z: 0.92 }, { t: tz + 0.3, x: 620, y: 1060, z: 1.0 }, { t: tn + 0.1, x: 420, y: 1110, z: 1.25 }, { t: tq + 0.6, x: 540, y: 1090, z: 0.96 }], lt);
    ctx.fillStyle = '#0E1A2E'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.filter = 'blur(14px)'; withCam({ x: 560, y: 1240, z: 1.1 }, () => { bay(); battery(640, 1290, 640, 460, { lt, cut: 1, cold: 1, speed: 0.18 }); }); ctx.restore(); dim(0.7);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 1236, 0, 1300, '#C8DCEE', '#6A8098'); ctx.fillRect(-300, 1236, 1700, 26); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(-300, 1262, 1700, 14); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(820, 1236, 90, 10, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(370, 1236, 300, 12, 0, 0, TAU); ctx.fill(); thermo(820, 640, 520, lerp(0.62, 0.3, down), mix(C.heat, C.cool, down));
      ctx.strokeStyle = C.cool; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); const zy = 640 + 40 + 0.7 * (520 - 80); ctx.beginPath(); ctx.moveTo(700, zy); ctx.lineTo(760, zy); ctx.stroke(); ctx.setLineDash([]);
      chargeBar(110, 984, 520, 250, lerp(1, 0.65, drop), mix(C.good, C.bad, drop)); });
    film(lt, false); scrim(0.7);
    if (t > at('L4') - 0.35) return '';
    const p = proj(c), [tx, ty] = p(820, 1270), [bx, byy] = p(370, 1250);
    const v = Math.round(35 * drop);
    return (lt > tz - 0.3 ? label(clamp(tx, 640, 840), clamp(ty + 40, 700, 1560), 'قريب من الصفر', C.cool, q('L3:الصفر', t), 'c') : '')
      + (lt > tn - 0.3 ? rise(q('L3:35', t), `<div style="display:flex;align-items:baseline;gap:18px;direction:rtl;padding:6px 36px;border-radius:40px;background:rgba(10,6,12,.94);border:3px solid ${C.bad};box-shadow:0 0 50px ${C.bad}55"><div style="font-weight:900;font-size:150px;line-height:1.05;color:${C.bad}">${num('-' + v + '%')}</div><div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">من قوتها</div></div>`, `position:absolute;top:${clamp(byy + 70, 1250, 1500)}px;left:${clamp(bx + 60, 440, 560)}px;translate:-50% 0`) : '');
  }

  // 4. the engine (L4-L5): cutaway, cold thick oil, the crank turns slow and heavy; then two bars: what the battery gives, what the engine wants
  function heavy(lt, t) {
    const T0 = at('L4'), to = at('L4:وزيت') - T0, tk = at('L4:ثخين') - T0, tq = at('L4:قوة') - T0, t5 = at('L5') - T0, tg = at('L5:أقل') - T0, tw = at('L5:أكثر') - T0;
    const thick = E.inout(clamp((lt - tk + 0.5) / 1.0)), rot = lt * lerp(6, 1.4, thick) + Math.sin(lt * 9) * 0.06 * thick, pour = clamp((lt - to + 0.3) / 0.8);
    const bars = E.out(clamp((lt - t5 + 0.2) / 0.6)), g1 = E.inout(clamp((lt - tg + 0.5) / 0.7)), g2 = E.inout(clamp((lt - tw + 0.5) / 0.7));
    const c = camera([{ x: 600, y: 1100, z: 1.15 }, { t: tk + 0.3, x: 520, y: 980, z: 1.35 }, { t: tq + 0.3, x: 560, y: 1230, z: 1.2 }, { t: t5 + 0.5, x: 820, y: 1080, z: 0.86 }, { t: tw + 0.6, x: 840, y: 1070, z: 0.9 }], lt);
    ctx.fillStyle = '#1A1820'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { bay(); ctx.drawImage(BAY, 1400, -60); ctx.fillStyle = lin(ctx, 0, 1480, 0, 2200, '#2A2C34', '#121318'); ctx.fillRect(-900, 1480, 3400, 900); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(-900, 1480, 3400, 6);
      add(() => glow(470, 1000, 700, 'rgba(255,160,70,A)', 0.14));
      engine(540, 1140, 0.62, rot, thick, lt);
      if (thick > 0.05) { const r = rng(12); for (let k = 0; k < 4; k++) { const wx = 540 + (k % 2 ? 1 : -1) * (88 - 8 * thick), u = (lt * lerp(0.5, 0.12, thick) + r()) % 1, y = 840 + u * 340; ctx.fillStyle = mix('#F2B03C', '#8A4E14', thick); ctx.beginPath(); ctx.ellipse(wx, y, 7 + 6 * thick, 12 + 14 * thick, 0, 0, TAU); ctx.fill(); ctx.fillRect(wx - 3, y - 40 * thick, 6, 40 * thick); } }
      if (bars > 0) { ctx.save(); ctx.globalAlpha = bars; const base = 1420; box(ctx, 820, base + 10, 420, 14, 7, '#3A3E4C');
        for (const [bx, lev, col] of [[920, lerp(0.7, 0.42, g1), C.cool], [1140, lerp(0.7, 1, g2), C.heat]]) { box(ctx, bx - 70, base - 700, 140, 700, 24, 'rgba(255,255,255,.06)'); const hh = 700 * lev * bars; box(ctx, bx - 70, base - hh, 140, hh, 24, col); add(() => glow(bx, base - hh, 180, 'rgba(255,255,255,A)', 0.1)); }
        ctx.restore(); } });
    film(lt, true); scrim(0.75);
    if (t > at('L6') - 0.3) return '';
    const p = proj(c), [ox, oy] = p(1060, 960 + 300), [ax, ay] = p(920, 1430), [ex] = p(1140, 0);
    return (lt > tq - 0.3 && lt < t5 - 0.2 ? label(540, 1640, 'يدور بصعوبة', C.bad, q('L4:قوة', t), 'c') : '')
      + (lt > t5 - 0.1 ? label(clamp(ax, 220, 660), clamp(ay + 60, 900, 1640), 'البطارية', C.cool, q('L5', t, 0.5), 'c') : '')
      + (lt > t5 - 0.1 ? label(clamp(ex, 560, 860), clamp(ay + 60, 900, 1640), 'المحرك', C.heat, q('L5', t, 0.6), 'c') : '');
  }

  // 5. the dashboard (L6): inside the car at dawn; headlights, heater and radio switch off one by one before starting
  function dashboard(lt, t) {
    const T0 = at('L6'), th = at('L6:الضوء') - T0, tf = at('L6:والتدفئة') - T0, tr = at('L6:والراديو') - T0;
    const off1 = clamp((lt - th) / 0.3), off2 = clamp((lt - tf) / 0.3), off3 = clamp((lt - tr) / 0.3);
    const c = camera([{ x: 540, y: 1000, z: 0.92 }, { t: th + 0.1, x: 430, y: 1150, z: 1.12 }, { t: tf + 0.2, x: 640, y: 1250, z: 1.14 }, { t: tr + 0.3, x: 680, y: 1170, z: 1.12 }, { t: tr + 1.3, x: 560, y: 1120, z: 1.0 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // the windshield: the blurred cold street outside
      ctx.save(); ctx.beginPath(); ctx.moveTo(-300, 980); ctx.lineTo(-200, 420); ctx.quadraticCurveTo(540, 330, 1280, 420); ctx.lineTo(1380, 980); ctx.closePath(); ctx.clip(); ctx.filter = 'blur(5px)'; ctx.save(); ctx.translate(540, 700); ctx.scale(0.62, 0.62); ctx.translate(-540, -1100); street(lt, { noCar: true, frostAir: 1 }); ctx.restore(); ctx.filter = 'none';
      ctx.fillStyle = 'rgba(200,220,240,.16)'; ctx.fillRect(-400, 300, 1900, 700); ctx.restore();
      ctx.fillStyle = '#121218'; ctx.beginPath(); ctx.moveTo(-400, 300); ctx.lineTo(-200, 420); ctx.lineTo(-300, 980); ctx.lineTo(-400, 980); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(1500, 300); ctx.lineTo(1280, 420); ctx.lineTo(1380, 980); ctx.lineTo(1500, 980); ctx.closePath(); ctx.fill(); ctx.fillRect(-400, 220, 1900, 140);
      // the dashboard
      ctx.fillStyle = lin(ctx, 0, 940, 0, 1900, '#2A2A34', '#1C1C24', '#121218'); ctx.beginPath(); ctx.moveTo(-400, 1000); ctx.quadraticCurveTo(540, 900, 1500, 1000); ctx.lineTo(1500, 2200); ctx.lineTo(-400, 2200); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-400, 1010); ctx.quadraticCurveTo(540, 912, 1500, 1010); ctx.stroke();
      // instrument cluster behind the wheel (left), the headlight lamp symbol glows until off
      box(ctx, 90, 1040, 460, 220, 60, '#0A0A10'); for (const gx of [210, 430]) { ctx.strokeStyle = '#3A3E50'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(gx, 1160, 80, Math.PI * 0.8, Math.PI * 2.2); ctx.stroke(); }
      const hl = 1 - off1; ctx.strokeStyle = mix('#3A4A3E', '#5CFF9A', hl); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(318, 1110, 22, Math.PI * 0.5, Math.PI * 1.5); ctx.closePath(); ctx.stroke(); for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(338, 1110 + k * 14); ctx.lineTo(366, 1110 + k * 14); ctx.stroke(); }
      add(() => glow(330, 1110, 120, 'rgba(92,255,154,A)', 0.55 * hl));
      // the steering wheel
      ctx.strokeStyle = '#08080C'; ctx.lineWidth = 56; ctx.beginPath(); ctx.arc(320, 1420, 300, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(320, 1420, 318, Math.PI * 1.15, Math.PI * 1.7); ctx.stroke();
      ctx.fillStyle = '#16161C'; ctx.beginPath(); ctx.moveTo(40, 1460); ctx.lineTo(600, 1460); ctx.lineTo(420, 1560); ctx.lineTo(220, 1560); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(320, 1470, 96, 0, TAU); ctx.fill(); ctx.fillStyle = '#F4F0FA'; ctx.beginPath(); ctx.arc(320, 1470, 40, 0, TAU); ctx.fill(); kreti(ctx, 320, 1470, 64);
      // centre console: the radio screen, the heater knob and its vents
      box(ctx, 610, 1040, 340, 520, 30, '#16161E'); const rd = 1 - off3; ctx.fillStyle = mix('#1A2230', '#2A86D8', rd); rr(ctx, 640, 1080, 280, 140, 16); ctx.fill(); add(() => glow(780, 1150, 220, 'rgba(80,170,255,A)', 0.45 * rd));
      if (rd > 0.05) { ctx.fillStyle = `rgba(210,240,255,${rd})`; for (let k = 0; k < 9; k++) { const hh = 20 + 50 * Math.abs(Math.sin(lt * 6 + k * 1.3)); ctx.fillRect(668 + k * 27, 1190 - hh, 14, hh); } }
      for (const vx of [650, 800]) { box(ctx, vx, 1250, 110, 70, 14, '#0A0A10'); ctx.strokeStyle = '#2E3040'; ctx.lineWidth = 5; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(vx + 10, 1262 + k * 15); ctx.lineTo(vx + 100, 1262 + k * 15); ctx.stroke(); } }
      const ht = 1 - off2; add(() => { for (const vx of [705, 855]) glow(vx, 1300, 200, 'rgba(255,150,60,A)', 0.4 * ht); }); if (ht > 0.05) { const r = rng(5); add(() => { for (let k = 0; k < 16; k++) { const u = (r() + lt * 0.8) % 1, vx = r() > 0.5 ? 705 : 855; ctx.strokeStyle = `rgba(255,170,90,${0.35 * ht * Math.sin(u * Math.PI)})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(vx - 30 + r() * 60, 1250 - u * 220); ctx.quadraticCurveTo(vx + 20, 1220 - u * 240, vx - 10 + r() * 40, 1190 - u * 260); ctx.stroke(); } }); }
      ctx.fillStyle = '#3A3E4C'; ctx.beginPath(); ctx.arc(780, 1440, 74, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A5E6C'; ctx.beginPath(); ctx.arc(780, 1440, 56, 0, TAU); ctx.fill(); const ka = lerp(0.9, -1.7, off2); ctx.strokeStyle = mix('#5A5E6C', '#FFA243', ht); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(780, 1440); ctx.lineTo(780 + Math.cos(ka - Math.PI / 2) * 48, 1440 + Math.sin(ka - Math.PI / 2) * 48); ctx.stroke(); add(() => glow(780, 1440, 110, 'rgba(255,162,67,A)', 0.4 * ht)); });
    film(lt, true); scrim(0.75);
    if (t > at('L7') - 0.3) return '';
    const p = proj(c), [hx, hy] = p(330, 1050), [kx, ky] = p(780, 1540), [rx, ry] = p(780, 1060);
    const chip = (txt, qq) => qq <= 0 ? '' : `<div style="opacity:${clamp(qq)};transform:translateY(${(1 - E.back(clamp(qq))) * 30}px);display:flex;align-items:center;gap:10px;padding:10px 22px;border-radius:30px;background:rgba(8,10,16,.94);border:3px solid ${C.good}">${iconSvg(C.good, 40, ICON.check, 3)}<div style="font-weight:800;font-size:42px;color:#fff;white-space:nowrap">${txt}</div></div>`;
    const row = chip('الضوء', q('L6:الضوء', t)) + chip('التدفئة', q('L6:والتدفئة', t)) + chip('الراديو', q('L6:والراديو', t));
    return (lt < th - 0.25 ? label(540, 1640, 'قبل ما تشغل: طفي', C.good, q('L6', t, 0.6), 'c') : '')
      + (lt > th - 0.25 ? `<div style="position:absolute;left:0;right:0;top:1580px;display:flex;justify-content:center;gap:18px;direction:rtl">${row}</div>` : '');
  }

  // 6. the key (L7): close on the ignition; the key turns and a ring fills like a timer up to 10 s; then the key rests, a clock: wait, try again
  function ignition(lt, t) {
    const T0 = at('L7'), tt = at('L7:10') - T0, tw = at('L7:انتظر') - T0, ta = at('L7:وجرب') - T0;
    const turn = lt < tw - 0.2 ? E.out(clamp(lt / 0.3)) : 1 - E.inout(clamp((lt - tw + 0.2) / 0.4)), ring = lt < tw - 0.2 ? clamp(lt / Math.max(1, tw - 0.3)) : 1, rest = clamp((lt - tw + 0.1) / 0.6), again = clamp((lt - ta + 0.1) / 0.4);
    const hot = clamp((ring - 0.6) / 0.4) * (1 - rest), sh = lt < tw - 0.2 ? Math.sin(lt * 50) * 2.5 : 0;
    const c = camera([{ x: 540, y: 1080, z: 1.25 }, { t: tt + 0.3, x: 540, y: 1060, z: 1.05 }, { t: tw + 0.3, x: 600, y: 1080, z: 1.15 }, { t: ta + 0.5, x: 520, y: 1070, z: 1.0 }], lt);
    ctx.fillStyle = '#121218'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.save(); ctx.translate(sh, 0);
      ctx.fillStyle = lin(ctx, 0, 0, 0, 2200, '#24242E', '#18181F', '#0E0E14'); ctx.fillRect(-900, -400, 3000, 3000); ctx.fillStyle = lin(ctx, 0, 560, 0, 1560, '#34343F', '#22222A', '#16161C'); rr(ctx, 40, 560, 1000, 960, 120); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 6; rr(ctx, 40, 560, 1000, 960, 120); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.035)'; ctx.lineWidth = 3; for (let y = 580; y < 1500; y += 9) { ctx.beginPath(); ctx.moveTo(80, y); ctx.lineTo(1000, y); ctx.stroke(); }
      const cx = 540, cy = 1040; add(() => glow(cx, cy, 520, hot > 0 ? 'rgba(255,93,108,A)' : 'rgba(127,224,255,A)', 0.14 + 0.25 * hot));
      // the timer ring
      ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(cx, cy, 330, 0, TAU); ctx.stroke(); ctx.strokeStyle = rest > 0.5 ? C.cool : mix(C.good, C.bad, clamp((ring - 0.5) * 2)); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, 330, -Math.PI / 2, -Math.PI / 2 + TAU * (rest > 0.5 ? 1 - rest * 0.999 + again * 0 : ring)); ctx.stroke();
      for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k / 10 * TAU; ctx.fillStyle = '#C8CCD8'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 384, cy + Math.sin(a) * 384, 7, 0, TAU); ctx.fill(); }
      // the lock cylinder and the key
      ctx.fillStyle = lin(ctx, cx - 190, cy - 190, cx + 190, cy + 190, '#D8DCE6', '#8A90A2', '#5A6072'); ctx.beginPath(); ctx.arc(cx, cy, 190, 0, TAU); ctx.fill(); ctx.fillStyle = '#2A2C36'; ctx.beginPath(); ctx.arc(cx, cy, 150, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(lerp(-0.2, 1.25, turn)); ctx.fillStyle = '#B8BCC8'; rr(ctx, -26, -110, 52, 220, 14); ctx.fill(); ctx.fillStyle = lin(ctx, -110, 0, 110, 0, '#2E3240', '#4A4E5E', '#2A2C38'); rr(ctx, -120, -230, 240, 150, 50); ctx.fill(); ctx.fillStyle = '#F4F0FA'; ctx.beginPath(); ctx.arc(0, -155, 46, 0, TAU); ctx.fill(); kreti(ctx, 0, -155, 72); ctx.restore();
      if (hot > 0) add(() => glow(cx + 240, cy + 260, 200, 'rgba(255,80,60,A)', 0.4 * hot)); ctx.restore(); });
    ctx.save(); ctx.filter = 'blur(12px)'; ctx.strokeStyle = '#08080C'; ctx.lineWidth = 90; ctx.beginPath(); ctx.arc(-260 + lt * 8, 2150, 760, Math.PI * 1.5, Math.PI * 1.98); ctx.stroke(); ctx.restore();
    film(lt, false); scrim(0.75);
    if (t > at('L8') - 0.3) return '';
    const sec = Math.round(10 * E.expo(clamp((lt - tt + 0.2) / 0.8)));
    return (lt > tt - 0.3 && lt < tw - 0.3 ? rise(q('L7:10', t), `<div style="display:flex;align-items:baseline;gap:16px;direction:rtl;padding:6px 34px;border-radius:36px;background:rgba(10,6,12,.94);border:3px solid ${C.bad};box-shadow:0 0 40px ${C.bad}55"><div style="font-weight:900;font-size:120px;line-height:1.05;color:${C.bad}">${num(String(sec))}</div><div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">ثواني بالكثير</div></div>`, center(1500)) : '')
      + (lt > tw - 0.3 ? rise(q('L7:انتظر', t), card(C.cool, ICON.clock, 'انتظر شوية… وجرب'), center(1530)) : '')
      + (lt < tt - 0.3 ? label(540, 1640, 'لا تطول بالتشغيل', C.bad, q('L7', t, 0.5), 'c') : '');
  }

  // 7. the workshop (L8): the battery on a bench, a tester clamps on its terminals and its needle swings; the age card
  const SHOP = layer(1700, 2300, g => { g.fillStyle = lin(g, 0, 0, 0, 1500, '#3E4656', '#2E3440'); g.fillRect(0, 0, 1700, 1500); g.fillStyle = 'rgba(0,0,0,.28)'; for (let y = 120; y < 1400; y += 60) for (let x = 80; x < 1700; x += 60) { g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
    // tools on the pegboard
    g.strokeStyle = '#9AA0B2'; g.lineWidth = 22; g.lineCap = 'round'; 
    g.strokeStyle = '#9AA0B2'; g.lineWidth = 20; g.lineCap = 'round'; for (const [x, a] of [[520, 0.25], [600, -0.2], [690, 0.1]]) { g.beginPath(); g.moveTo(x, 900); g.lineTo(x + Math.sin(a) * 130, 900 + Math.cos(a) * 130); g.stroke(); g.beginPath(); g.arc(x, 892, 18, 0, TAU); g.stroke(); } g.fillStyle = '#C0303A'; g.beginPath(); g.roundRect(1060, 880, 190, 110, 18); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(1060, 920, 190, 8); g.strokeStyle = '#D8343E'; g.lineWidth = 12; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(1450, 950, 90 - k * 14, 70 - k * 10, 0, 0, TAU); g.stroke(); }
    // bench
    g.fillStyle = lin(g, 0, 1500, 0, 1600, '#B88A5A', '#8A6038'); g.fillRect(0, 1500, 1700, 100); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(0, 1500, 1700, 6); g.fillStyle = '#4A3424'; g.fillRect(0, 1600, 1700, 700); for (const x of [160, 1500]) { g.fillStyle = '#2A1C14'; g.fillRect(x, 1600, 40, 700); } });
  function tester(x, y, needle, on) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x, y + 150, 170, 14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = lin(ctx, x - 160, 0, x + 160, 0, '#E8B040', '#F6CC5A', '#C08A20'); rr(ctx, x - 160, y - 150, 320, 300, 34); ctx.fill();
    box(ctx, x - 120, y - 110, 240, 150, 18, '#101418'); const a0 = Math.PI * 1.15, a1 = Math.PI * 1.85; ctx.lineWidth = 12; for (const [u0, u1, col] of [[0, 0.33, C.bad], [0.33, 0.66, C.heat], [0.66, 1, C.good]]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(x, y + 20, 100, lerp(a0, a1, u0), lerp(a0, a1, u1)); ctx.stroke(); }
    const a = lerp(a0, a1, needle); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y + 20); ctx.lineTo(x + Math.cos(a) * 92, y + 20 + Math.sin(a) * 92); ctx.stroke(); add(() => glow(x, y - 30, 160, 'rgba(124,242,154,A)', 0.25 * on));
    ctx.fillStyle = '#2A2C36'; ctx.beginPath(); ctx.arc(x - 70, y + 95, 18, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x + 70, y + 95, 18, 0, TAU); ctx.fill(); }
  function shop(lt, t) {
    const T0 = at('L8'), ty = at('L8:3') - T0, tc = at('L8:افحصها') - T0, te = at('L8:تعطل') - T0;
    const clampQ = E.out(clamp((lt - tc + 0.4) / 0.6)), needle = E.inout(clamp((lt - tc - 0.2) / 0.9)) * 0.82, on = clamp((lt - tc - 0.6) / 0.5);
    const c = camera([{ x: 560, y: 1250, z: 1.2 }, { t: ty + 0.3, x: 500, y: 1260, z: 1.0 }, { t: tc + 0.3, x: 700, y: 1250, z: 1.15 }, { t: te + 0.5, x: 620, y: 1240, z: 1.0 }], lt);
    ctx.fillStyle = '#2E3440'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = '#2E3440'; ctx.fillRect(-900, -400, 3000, 1960); ctx.fillStyle = '#4A3424'; ctx.fillRect(-900, 1500, 3000, 1400); ctx.drawImage(SHOP, -300, 0);
      add(() => glow(560, 500, 800, 'rgba(255,220,170,A)', 0.22));
      battery(360, 1332, 460, 320, { lt, cut: 0, speed: 0.6 });
      tester(860, 1342, needle, on);
      // the two leads: from the tester down to clamps that move onto the terminals
      const tx = [360 - 147, 360 + 147], ty0 = 1332 - 160 - 41 - 62; for (const [k, col] of [[0, '#D8343E'], [1, '#2E3240']]) { const sx = 860 + (k ? 70 : -70), sy = 1437, ex = lerp(k ? 640 : 580, tx[k], clampQ), ey = lerp(1480, ty0, clampQ); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.bezierCurveTo(sx - 40, sy + 70, ex + 90, Math.min(1480, ey + 160), ex, ey - 20); ctx.stroke(); ctx.fillStyle = col; rr(ctx, ex - 22, ey - 60, 44, 70, 10); ctx.fill(); ctx.fillStyle = '#C8CCD8'; rr(ctx, ex - 16, ey + 4, 32, 18, 5); ctx.fill(); } });
    film(lt, true); scrim(0.75);
    if (t > at('L9') - 0.3) return '';
    return (lt > ty - 0.3 && lt < tc - 0.2 ? rise(q('L8:3', t), `<div style="display:flex;align-items:baseline;gap:16px;direction:rtl;padding:6px 34px;border-radius:36px;background:rgba(10,6,12,.94);border:3px solid ${C.heat};box-shadow:0 0 40px ${C.heat}55"><div style="font-weight:900;font-size:120px;line-height:1.05;color:${C.heat}">${num('+3')}</div><div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">سنين؟</div></div>`, center(1500)) : '')
      + (lt > tc - 0.2 ? rise(q('L8:افحصها', t), card(C.good, ICON.check, 'افحصها قبل ما تعطل بيك'), center(1570)) : '');
  }

  // 8. the end (L9): the street in the morning sun, the car's lights on, the camera rises to the sky; the end card
  function end(lt, t) {
    const tk = at('L9:كريتيفيا') - at('L9');
    const c = camera([{ x: 300, y: 1230, z: 1.4 }, { t: 1.4, x: 560, y: 1150, z: 1.0 }, { t: Math.max(2.2, tk + 0.3), x: 1000, y: 820, z: 1.25 }], lt);
    ctx.fillStyle = '#0E1438'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => street(lt, { sunUp: 0.85, car: { lights: 1 } }));
    dim(clamp((t - at('L9:كريتيفيا') + 0.35) / 0.5) * 0.92); film(lt, true); scrim(0.6);
    return (t < at('L9:كريتيفيا') - 0.4 ? rise(q('L9:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا كل واحد عنده سيارة'), center(1600)) : '') + endCard((t - at('L9:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 300, y: 1050 }, draw: cells },
    { from: 'L3', enter: { type: 'dip' }, draw: number },
    { from: 'L4', enter: { type: 'whipR' }, draw: heavy },
    { from: 'L6', enter: { type: 'pull', x: 760, y: 1365 }, draw: dashboard },
    { from: 'L7', enter: { type: 'iris', x: 540, y: 1040 }, draw: ignition },
    { from: 'L8', enter: { type: 'zoom', x: 520, y: 890 }, draw: shop },
    { from: 'L9', enter: { type: 'whipU' }, draw: end }
  ];
  CINE.scenes.forEach(z => { const d = z.draw; z.draw = (lt, t) => d(Math.max(0, lt), t); });
})();
