// Reel: warm your feet so your body cools and you fall asleep. 19 Dec 2026.
// Facts: Kräuchi et al., Nature 401:36 (1999) "Warm feet promote the rapid onset of sleep": the degree of dilation of the skin
// blood vessels of the hands and feet (heat loss at the extremities) is the best physiological predictor of a rapid sleep onset.
// Cleveland Clinic (sleeping with socks on): warm feet widen the vessels (distal vasodilation), heat leaves the body, the core
// temperature drops, which signals sleep; loose socks of cotton or wool, a fresh pair every night, no compression socks unless a
// doctor recommends them. Ko & Lee, J Physiol Anthropol 2018 (PMC5921564): 6 young men, bed socks in a cool room: fell asleep
// 7.5 min faster (16.0 → 8.5), slept 32 min longer. Trend: the Iraqi winter nights (cold northwesterly winds after the rain).
// Worlds: a Baghdad bedroom at night, cold feet out of the quilt, socks go on → reveal: a thermal body, heat leaves the hands
// and feet → zoom: inside the foot, a narrow vessel keeps the heat in → morph: the vessel opens, heat leaves through the skin →
// dip: the Nature study, two panels → whipL: the bedside clock, 7.5 and 32 minutes → pull: the socks, the tips → reveal: the
// window, the end card. Kreti: a sticker on the bedside clock. Drawn only.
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
  const SOCK = 'M9 3 H15 V12 L19 16 a3 3 0 0 1 -3 5 H10 a3 3 0 0 1 -3 -3 L9 12 Z M9 6 H15';
  const WAVES = 'M4 9 C7 6 10 12 13 9 S19 6 20 9 M4 15 C7 12 10 18 13 15 S19 12 20 15';
  const MOON = 'M20 14 A8 8 0 1 1 10 4 A6 6 0 0 0 20 14 Z';

  // ---------------------------------------------------------------- the feet of a person lying on the back, seen from the side:
  // the leg comes from the right under the quilt, the heel rests on the mattress at (0,0), the sole faces left, the toes point up.
  // o.cold 0..1 = a bluish cold skin with frost glow, o.warm 0..1 = an amber warmth, o.sock 0..1 = a wool sock pulled on from the toes
  const SKIN = '#D99B74', SHADE = '#A8694A';
  function footPath(g) {
    g.beginPath(); g.moveTo(280, -94); g.lineTo(100, -94); g.quadraticCurveTo(56, -116, 58, -186); g.quadraticCurveTo(70, -206, 54, -210); g.quadraticCurveTo(48, -222, 34, -218); g.quadraticCurveTo(28, -232, 14, -228); g.quadraticCurveTo(8, -244, -6, -238);
    g.quadraticCurveTo(-34, -232, -32, -196); g.quadraticCurveTo(-34, -100, -24, -40); g.quadraticCurveTo(-20, 8, 32, 6); g.lineTo(280, 6); g.closePath();
  }
  function foot(x, y, s, o = {}) {
    const cold = o.cold || 0, warm = o.warm || 0, sk = o.sock || 0;
    const skin = mix(mix(SKIN, '#BFA2B4', cold * 0.45), '#F0A878', warm * 0.5), shade = mix(mix(SHADE, '#7A5A78', cold), '#C8704A', warm * 0.4);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = lin(ctx, -40, -240, 120, 0, skin, skin, shade); footPath(ctx); ctx.fill();
    // the sole: a darker strip along the left edge, the arch and the heel crease
    ctx.save(); footPath(ctx); ctx.clip(); ctx.fillStyle = 'rgba(120,60,50,.22)'; ctx.beginPath(); ctx.moveTo(-40, -200); ctx.quadraticCurveTo(-8, -110, -6, -30); ctx.quadraticCurveTo(0, 0, 30, 4); ctx.lineTo(-40, 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,230,210,.35)'; ctx.beginPath(); ctx.ellipse(40, -120, 12, 60, 0.3, 0, TAU); ctx.fill(); ctx.restore();
    // the big toe: a nail on its front, a crease where it meets the foot
    ctx.fillStyle = 'rgba(255,236,222,.85)'; ctx.beginPath(); ctx.ellipse(10, -226, 13, 8, -0.35, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(110,60,40,.35)'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-26, -186); ctx.quadraticCurveTo(-4, -180, 20, -196); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(120, -40); ctx.quadraticCurveTo(140, -60, 128, -78); ctx.stroke();
    ctx.fillStyle = 'rgba(255,230,210,.3)'; ctx.beginPath(); ctx.ellipse(126, -58, 14, 10, 0, 0, TAU); ctx.fill();
    if (sk > 0) { // the sock: clipped to the foot, covering from the toes (left) towards the ankle
      ctx.save(); footPath(ctx); ctx.clip();
      const edge = lerp(-60, 170, E.out(sk));
      ctx.fillStyle = lin(ctx, -40, -250, 160, 10, '#B04A3C', '#8E3230', '#5E2224'); ctx.fillRect(-60, -260, edge + 60, 280);
      ctx.fillStyle = 'rgba(255,220,200,.1)'; for (let yy = -250; yy < 10; yy += 14) for (let xx = -56 + ((yy / 14) & 1) * 7; xx < edge; xx += 14) { ctx.beginPath(); ctx.arc(xx, yy, 2.4, 0, TAU); ctx.fill(); }
      ctx.save(); ctx.beginPath(); ctx.rect(-60, -260, edge + 60, 280); ctx.clip(); ctx.fillStyle = '#E8D2B0'; ctx.beginPath(); ctx.moveTo(-60, -260); ctx.lineTo(40, -260); ctx.quadraticCurveTo(34, -218, 2, -208); ctx.quadraticCurveTo(-30, -204, -60, -186); ctx.closePath(); ctx.fill(); ctx.restore();
      if (sk > 0.85) { ctx.fillStyle = '#E8D2B0'; ctx.fillRect(edge - 40, -260, 40, 280); ctx.strokeStyle = 'rgba(120,80,60,.35)'; ctx.lineWidth = 3; for (let yy = -100; yy < 10; yy += 10) { ctx.beginPath(); ctx.moveTo(edge - 40, yy); ctx.lineTo(edge, yy); ctx.stroke(); } }
      ctx.restore();
    }
    ctx.restore();
    add(() => { if (cold > 0) glow(x + 20 * s, y - 120 * s, 260 * s, 'rgba(120,200,255,A)', 0.15 * cold); if (warm > 0) glow(x + 20 * s, y - 120 * s, 280 * s, 'rgba(255,150,60,A)', 0.45 * warm); });
  }
  // frost specks around cold feet
  function frost(lt, x, y, s, a) { if (a <= 0) return; add(() => { const r = rng(12); for (let k = 0; k < 26; k++) { const ang = r() * TAU, d = (140 + r() * 120) * s, tw = 0.5 + 0.5 * Math.sin(lt * 3 + k); ctx.fillStyle = `rgba(200,235,255,${0.6 * a * tw})`; ctx.beginPath(); ctx.arc(x + Math.cos(ang) * d, y + Math.sin(ang) * d, (2 + r() * 4) * s, 0, TAU); ctx.fill(); } }); }
  // warm heat specks leaving the feet upwards (amber → pale)
  function heatOut(lt, x, y, s, a, seed = 3) { if (a <= 0) return; add(() => { const r = rng(seed); for (let k = 0; k < 40; k++) { const u = (r() + lt * 0.35) % 1, x0 = x + (r() - 0.5) * 160 * s, yy = y - u * 420 * s, xx = x0 + Math.sin(lt * 2 + k) * 18 * s; ctx.fillStyle = `rgba(255,${Math.round(lerp(170, 230, u))},${Math.round(lerp(90, 210, u))},${0.7 * a * (1 - u)})`; ctx.beginPath(); ctx.arc(xx, yy, (6 + r() * 6) * s, 0, TAU); ctx.fill(); } }); }

  // ---------------------------------------------------------------- the bedroom at night (world -300..1400 x 0..2000)
  const SKY = layer(700, 600, g => { g.fillStyle = lin(g, 0, 0, 0, 600, '#070A24', '#1A1A4C', '#3E2A60'); g.fillRect(0, 0, 700, 600); const r = rng(5); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + r() * 0.6})`; g.beginPath(); g.arc(r() * 700, r() * 380, 0.8 + r() * 2, 0, TAU); g.fill(); } });
  const CITY = layer(900, 420, g => { const r = rng(17);
    g.fillStyle = '#231E44'; for (let x = -20; x < 900;) { const w = 50 + r() * 90, h = 80 + r() * 150; g.fillRect(x, 330 - h, w, h + 100); x += w + 4; }
    g.fillStyle = '#16122C'; for (let x = 0; x < 900;) { const w = 80 + r() * 110, h = 100 + r() * 190; g.fillRect(x, 420 - h, w, h); for (let yy = 430 - h; yy < 400; yy += 34) for (let xx = x + 12; xx < x + w - 16; xx += 28) if (r() > 0.6) { g.fillStyle = r() > 0.3 ? 'rgba(255,200,120,.75)' : 'rgba(170,200,255,.55)'; g.fillRect(xx, yy, 11, 15); g.fillStyle = '#16122C'; } x += w + 6; }
    g.fillStyle = '#100D22'; g.beginPath(); g.arc(640, 210, 70, Math.PI, 0); g.fill(); g.fillRect(570, 210, 140, 210); g.fillRect(740, 60, 24, 360); g.beginPath(); g.moveTo(736, 62); g.lineTo(752, 10); g.lineTo(768, 62); g.fill(); });
  const WALL = layer(1800, 1600, g => { g.fillStyle = lin(g, 0, 0, 0, 1600, '#1C1834', '#2A2244', '#231C38'); g.fillRect(0, 0, 1800, 1600); g.strokeStyle = 'rgba(255,255,255,.025)'; g.lineWidth = 2; for (let x = 0; x < 1800; x += 46) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1600); g.stroke(); } });
  const FLOOR = layer(1800, 700, g => { g.fillStyle = lin(g, 0, 0, 0, 700, '#3A2A2A', '#24181C'); g.fillRect(0, 0, 1800, 700); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 3; for (let k = 0; k < 12; k++) { const y = 10 + k * k * 5; g.beginPath(); g.moveTo(0, y); g.lineTo(1800, y); g.stroke(); } });
  const QUILT = layer(1500, 520, g => { // the quilt over the legs and body (origin = quilt's left edge at the mattress top line y 400)
    g.fillStyle = lin(g, 0, 0, 0, 520, '#5A3A8A', '#432A6C', '#2E1E4C'); g.beginPath(); g.moveTo(40, 520); g.lineTo(20, 400); g.quadraticCurveTo(0, 300, 60, 270); g.bezierCurveTo(300, 250, 520, 220, 760, 130); g.bezierCurveTo(900, 80, 1100, 90, 1500, 120); g.lineTo(1500, 520); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 6; for (let k = 0; k < 7; k++) { g.beginPath(); g.moveTo(120 + k * 190, 280 - k * 18); g.quadraticCurveTo(170 + k * 190, 400, 110 + k * 190, 520); g.stroke(); }
    g.fillStyle = 'rgba(255,220,160,.1)'; for (let k = 0; k < 40; k++) { const r = rng(k + 3); g.beginPath(); g.arc(100 + r() * 1350, 250 + r() * 250, 6, 0, TAU); g.fill(); }
    g.fillStyle = '#7A5AAA'; g.beginPath(); g.moveTo(20, 400); g.quadraticCurveTo(0, 300, 60, 270); g.lineTo(80, 282); g.quadraticCurveTo(30, 310, 46, 400); g.closePath(); g.fill(); });
  function bedroom(lt, o = {}) {
    ctx.drawImage(WALL, -400, -100);
    // the window with the night city
    ctx.save(); rr(ctx, 520, 380, 420, 480, 10); ctx.clip(); ctx.drawImage(SKY, 380, 330); ctx.drawImage(CITY, 330 + lt * 3, 500); ctx.restore();
    add(() => glow(840, 470, 120, 'rgba(230,235,255,A)', 0.35)); ctx.fillStyle = '#F2F0E6'; ctx.beginPath(); ctx.arc(840, 470, 30, 0, TAU); ctx.fill(); ctx.fillStyle = '#1C1A4A'; ctx.beginPath(); ctx.arc(855, 462, 27, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#4A3E5C'; ctx.lineWidth = 18; rr(ctx, 520, 380, 420, 480, 10); ctx.stroke(); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(730, 380); ctx.lineTo(730, 860); ctx.stroke();
    box(ctx, 500, 860, 460, 26, 6, '#5A4C6C');
    // curtains
    ctx.fillStyle = lin(ctx, 440, 0, 560, 0, '#5A2840', '#7A3654', '#4A2034'); ctx.beginPath(); ctx.moveTo(430, 340); ctx.lineTo(560, 340); ctx.quadraticCurveTo(520, 700, 560, 1060); ctx.lineTo(430, 1060); ctx.closePath(); ctx.fill();
    ctx.fillStyle = lin(ctx, 900, 0, 1040, 0, '#4A2034', '#7A3654', '#5A2840'); ctx.beginPath(); ctx.moveTo(900, 340); ctx.lineTo(1040, 340); ctx.lineTo(1040, 1060); ctx.lineTo(900, 1060); ctx.quadraticCurveTo(940, 700, 900, 340); ctx.closePath(); ctx.fill();
    box(ctx, 410, 326, 650, 18, 9, '#2A2238');
    // moonlight on the wall and bed
    add(() => { glow(730, 1100, 520, 'rgba(140,170,255,A)', 0.12); });
    // the shelf on the left wall: a small lamp and the bedside clock with the Kreti sticker
    box(ctx, -200, 960, 280, 22, 6, '#4A3428');
    box(ctx, -60, 880, 60, 80, 12, '#2A2030'); ctx.fillStyle = '#FFD9A0'; rr(ctx, -50, 890, 40, 54, 12); ctx.fill(); add(() => { glow(-30, 916, 140, 'rgba(255,200,120,A)', 0.6); glow(-30, 916, 560, 'rgba(255,170,100,A)', 0.16); });
    const cx = 640, cy = 798; ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(cx, 860, 74, 8, 0, 0, TAU); ctx.fill();
    box(ctx, cx - 70, cy - 60, 140, 120, 30, '#3A6A8A'); box(ctx, cx - 56, cy - 46, 112, 70, 14, '#0C1418');
    ctx.fillStyle = '#7CF29A'; ctx.font = '900 44px Rubik'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.clock || '11:40', cx, cy - 10);
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx + 44, cy + 42, 17, 0, TAU); ctx.fill(); kreti(ctx, cx + 44, cy + 42, 28);
    ctx.drawImage(FLOOR, -400, 1500);
    // the bed: frame, mattress, sheet, pillow, a head of dark hair (seen from behind), the quilt; the feet stick out at the left
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(640, 1530, 760, 40, 0, 0, TAU); ctx.fill();
    box(ctx, -40, 1270, 1500, 190, 18, '#5A3A26'); box(ctx, -40, 1440, 40, 90, 6, '#3A2418'); box(ctx, 1080, 1440, 40, 90, 6, '#3A2418');
    box(ctx, -60, 1150, 60, 210, 14, '#6A4630'); // the low footboard
    box(ctx, 0, 1246, 1460, 60, 22, '#E6E2EE'); ctx.fillStyle = 'rgba(120,110,160,.25)'; ctx.fillRect(0, 1286, 1460, 20);
    box(ctx, 960, 1150, 300, 110, 50, '#EDEAF4'); ctx.fillStyle = 'rgba(150,140,190,.3)'; ctx.beginPath(); ctx.ellipse(1100, 1240, 140, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1A1218'; ctx.beginPath(); ctx.ellipse(1040, 1130, 92, 78, -0.2, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.ellipse(1010, 1095, 40, 20, -0.5, 0, TAU); ctx.fill();
    // the far foot first, then the near foot, then the quilt over both legs
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(200, 1254, 160, 14, 0, 0, TAU); ctx.fill();
    foot(214, 1222, 0.86, { cold: o.cold, warm: o.warm, sock: o.sock });
    foot(150, 1250, 1, { cold: o.cold, warm: o.warm, sock: o.sock });
    ctx.drawImage(QUILT, 300, 1250 - 400 + 20);
  }

  // ================================================================ scenes
  // 1. hook (L0): cold feet out of the quilt, frost; socks go on and they glow warm; heat leaves; pull back to the room
  function hook(lt, t) {
    const T0 = at('L0'), tb = at('L0:باردة') - T0, td = at('L0:دفيها') - T0, ty = at('L0:يبرد') - T0;
    const sock = clamp((lt - td + 0.35) / 0.7), warm = clamp((lt - td - 0.1) / 0.9), cold = 1 - warm, out = clamp((lt - ty + 0.3) / 0.8);
    const c = camera([{ x: 210, y: 1100, z: 1.55 }, { t: tb + 0.3, x: 180, y: 1110, z: 1.75 }, { t: td + 0.6, x: 200, y: 1080, z: 1.6 }, { t: ty + 0.9, x: 500, y: 1030, z: 1.0 }], lt);
    ctx.fillStyle = '#120E22'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { bedroom(lt, { cold, warm, sock }); frost(lt, 170, 1130, 1, cold * clamp(lt / 0.4)); heatOut(lt, 170, 1000, 1, out * 0.9); });
    film(lt, true); scrim(0.75);
    if (t > at('L1') - 0.35) return '';
    const p = proj(c), [fx, fy] = p(150, 1250);
    return (lt < td - 0.1 ? label(clamp(fx + 120, 300, 760), clamp(fy + 150, 640, 1660), 'رجلين باردة', C.cool, q('L0:باردة', t), 'c') : label(clamp(fx + 120, 300, 760), clamp(fy + 150, 640, 1660), 'جواريب', C.heat, q('L0:دفيها', t), 'c'));
  }

  // 2. the thermal body (L1): a body in thermal colours; the core cools a little, heat flows to the hands and feet and leaves
  function bodyPath(g) {
    g.beginPath(); g.arc(540, 700, 64, 0, TAU); g.closePath();
    g.moveTo(514, 752); g.lineTo(510, 796); g.lineTo(570, 796); g.lineTo(566, 752); g.closePath();
    // torso with sloped shoulders
    g.moveTo(510, 784); g.quadraticCurveTo(440, 792, 416, 812); g.quadraticCurveTo(392, 830, 394, 870); g.lineTo(410, 1060); g.quadraticCurveTo(414, 1104, 446, 1112); g.lineTo(634, 1112); g.quadraticCurveTo(666, 1104, 670, 1060); g.lineTo(686, 870); g.quadraticCurveTo(688, 830, 664, 812); g.quadraticCurveTo(640, 792, 570, 784); g.closePath();
    // arms hanging slightly away
    g.moveTo(664, 812); g.quadraticCurveTo(704, 818, 712, 870); g.lineTo(742, 1120); g.quadraticCurveTo(744, 1136, 724, 1138); g.quadraticCurveTo(706, 1138, 704, 1120); g.lineTo(680, 900); g.closePath();
    g.moveTo(416, 812); g.quadraticCurveTo(376, 818, 368, 870); g.lineTo(338, 1120); g.quadraticCurveTo(336, 1136, 356, 1138); g.quadraticCurveTo(374, 1138, 376, 1120); g.lineTo(400, 900); g.closePath();
    // two legs with a gap
    g.moveTo(446, 1100); g.lineTo(536, 1100); g.lineTo(530, 1180); g.lineTo(512, 1580); g.lineTo(470, 1580); g.lineTo(452, 1180); g.closePath();
    g.moveTo(544, 1100); g.lineTo(634, 1100); g.lineTo(628, 1180); g.lineTo(610, 1580); g.lineTo(568, 1580); g.lineTo(550, 1180); g.closePath();
  }
  function hands(g) { g.beginPath(); for (const [x, y, rx, ry, a] of [[723, 1160, 26, 38, -0.1], [357, 1160, 26, 38, 0.1], [618, 1596, 46, 24, 0], [462, 1596, 46, 24, 0]]) { g.moveTo(x + rx, y); g.ellipse(x, y, rx, ry, a, 0, TAU); g.closePath(); } }
  function thermal(lt, t) {
    const T0 = at('L1'), th = at('L1:حرارة') - T0, tn = at('L1:تنزل') - T0, ti = at('L1:إيديك') - T0, tr = at('L1:ورجليك') - T0;
    const down = clamp((lt - tn + 0.3) / 1.2), flow = clamp((lt - ti + 0.6) / 1.0);
    const c = camera([{ x: 540, y: 1450, z: 1.2 }, { t: th + 0.4, x: 540, y: 1100, z: 0.95 }, { t: ti + 0.2, x: 560, y: 1140, z: 1.05 }, { t: tr + 0.5, x: 540, y: 1250, z: 1.1 }], lt);
    ctx.fillStyle = '#0A0614'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.strokeStyle = 'rgba(160,120,255,.07)'; ctx.lineWidth = 2; for (let x = -400; x < 1500; x += 60) { ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 2000); ctx.stroke(); } for (let y = 300; y < 2000; y += 60) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1500, y); ctx.stroke(); }
      const core = mix('#FFF4A0', '#FFB040', down * 0.8), rad = lerp(560, 860, flow);
      const g = ctx.createRadialGradient(540, 930, 0, 540, 930, rad); g.addColorStop(0, core); g.addColorStop(0.3, '#FFB43A'); g.addColorStop(0.55, '#FF5A2A'); g.addColorStop(0.78, '#B02A70'); g.addColorStop(1, '#3A1A8A');
      ctx.fillStyle = g; bodyPath(ctx); ctx.fill('nonzero'); hands(ctx); ctx.fill('nonzero');
      for (const [x, y] of [[723, 1160], [357, 1160], [618, 1596], [462, 1596]]) for (const sh of [hands, bodyPath]) { ctx.save(); sh(ctx); ctx.clip(); add(() => glow(x, y, 150, 'rgba(255,180,60,A)', 0.9 * flow)); ctx.restore(); }
      add(() => { glow(540, 930, 300, 'rgba(255,200,90,A)', 0.25 * (1 - 0.5 * down)); });
      // heat streaming out of the hands and feet
      add(() => { const r = rng(8); for (let k = 0; k < 90; k++) { const src = [[724, 1190], [356, 1190], [612, 1610], [468, 1610]][k % 4], u = (r() + lt * 0.5) % 1, ang = (k % 4 < 2 ? (k % 4 ? Math.PI * 0.8 : Math.PI * 0.2) : Math.PI * 0.5) + (r() - 0.5) * 1.3, d = 20 + u * 200;
        ctx.fillStyle = `rgba(255,${Math.round(lerp(170, 230, u))},110,${0.8 * flow * (1 - u)})`; ctx.beginPath(); ctx.arc(src[0] + Math.cos(ang) * d, src[1] + Math.sin(ang) * d, 6 + r() * 5, 0, TAU); ctx.fill(); } });
      // the thermometer on the left: the core level drops a little
      const tx = 170, lev = lerp(0.78, 0.6, E.inout(down)); box(ctx, tx - 34, 760, 68, 520, 34, 'rgba(20,14,30,.95)'); ctx.strokeStyle = '#C8C4E0'; ctx.lineWidth = 5; rr(ctx, tx - 34, 760, 68, 520, 34); ctx.stroke();
      box(ctx, tx - 16, 780 + (1 - lev) * 440, 32, lev * 440 + 40, 16, mix(C.heat, C.cool, down)); ctx.fillStyle = mix(C.heat, C.cool, down); ctx.beginPath(); ctx.arc(tx, 1290, 52, 0, TAU); ctx.fill();
      for (let k = 0; k < 8; k++) { ctx.strokeStyle = '#C8C4E0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(tx + 34, 800 + k * 56); ctx.lineTo(tx + 56, 800 + k * 56); ctx.stroke(); }
      ctx.strokeStyle = C.cool; ctx.lineWidth = 8; ctx.lineCap = 'round'; const ay = 900 + 40 * E.inout(down); ctx.globalAlpha = down; ctx.beginPath(); ctx.moveTo(tx + 100, ay - 50); ctx.lineTo(tx + 100, ay + 50); ctx.moveTo(tx + 76, ay + 26); ctx.lineTo(tx + 100, ay + 50); ctx.lineTo(tx + 124, ay + 26); ctx.stroke(); ctx.globalAlpha = 1;
    });
    film(lt, false); scrim(0.75);
    if (t > at('L2') - 0.35) return '';
    const p = proj(c), [hx, hy] = p(724, 1260), [fx, fy] = p(540, 1660);
    return (lt > tn - 0.2 && lt < ti - 0.1 ? label(540, 1600, 'الحرارة الداخلية تنزل', C.cool, q('L1:تنزل', t), 'c') : '')
      + (lt > ti - 0.2 ? label(clamp(hx + 150, 300, 860), clamp(hy + 60, 640, 1500), 'إيدين', C.heat, q('L1:إيديك', t), 'c') : '')
      + (lt > tr - 0.2 ? label(clamp(fx, 300, 780), clamp(fy + 200, 640, 1640), 'رجلين', C.heat, q('L1:ورجليك', t), 'c') : '');
  }

  // 3 + 4. inside the foot: skin layers, a blood vessel with red cells; open 0..1 = its width; leak 0..1 = heat leaving the skin
  const FIB = layer(1900, 1300, g => { const r = rng(33); g.strokeStyle = 'rgba(255,190,200,.12)'; g.lineWidth = 4; for (let k = 0; k < 70; k++) { const x = r() * 1900, y = r() * 1300; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 60, y - 30, x + 120, y + 30, x + 200, y); g.stroke(); } });
  function macro(lt, open, leak, cold) {
    const vy = 1220, rad = lerp(30, 120, E.inout(open));
    ctx.fillStyle = lin(ctx, 0, 0, 0, 760, mix('#1E2448', '#2A1A30', leak), mix('#2A3460', '#3A2030', leak)); ctx.fillRect(-500, -200, 2100, 960);
    add(() => { if (cold > 0) { const r = rng(4); for (let k = 0; k < 40; k++) { const u = (r() + lt * 0.3) % 1; ctx.fillStyle = `rgba(160,220,255,${0.4 * cold * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.arc(-300 + r() * 1700, 200 + u * 520, 5, 0, TAU); ctx.fill(); } } });
    // the skin: epidermis band and dermis
    ctx.fillStyle = lin(ctx, 0, 740, 0, 820, mix('#E8B49A', '#C9B0C8', cold * 0.6), '#C88A74'); ctx.beginPath(); ctx.moveTo(-500, 760); for (let x = -500; x <= 1600; x += 40) ctx.lineTo(x, 752 + Math.sin(x * 0.02) * 8); ctx.lineTo(1600, 830); ctx.lineTo(-500, 830); ctx.closePath(); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, 830, 0, 1900, '#A85A5E', '#7A3446', '#5A2238'); ctx.fillRect(-500, 830, 2100, 1100); ctx.drawImage(FIB, -500, 860);
    ctx.fillStyle = 'rgba(255,220,200,.25)'; ctx.fillRect(-500, 820, 2100, 10);
    // the vessel
    ctx.fillStyle = 'rgba(40,6,16,.5)'; ctx.fillRect(-500, vy - rad - 14, 2100, 2 * rad + 28);
    ctx.fillStyle = lin(ctx, 0, vy - rad, 0, vy + rad, '#E0606A', '#8A1A2A', '#B8303E'); ctx.fillRect(-500, vy - rad, 2100, 2 * rad);
    ctx.strokeStyle = 'rgba(255,190,190,.7)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-500, vy - rad); ctx.lineTo(1600, vy - rad); ctx.moveTo(-500, vy + rad); ctx.lineTo(1600, vy + rad); ctx.stroke();
    const r = rng(15), spd = lerp(180, 420, open); for (let k = 0; k < 34; k++) { const x = ((r() * 2100 + lt * spd * (0.8 + 0.4 * r())) % 2100) - 500, yy = vy + (r() - 0.5) * rad * 1.2, s = 26 * lerp(0.75, 1, open);
      ctx.fillStyle = '#D23040'; ctx.beginPath(); ctx.ellipse(x, yy, s, s * 0.62, Math.sin(k + lt) * 0.4, 0, TAU); ctx.fill(); ctx.fillStyle = '#9A1828'; ctx.beginPath(); ctx.ellipse(x, yy, s * 0.45, s * 0.25, Math.sin(k + lt) * 0.4, 0, TAU); ctx.fill(); }
    // heat inside the vessel: trapped (bounces inside) or leaving up through the skin into the air
    add(() => { const h = rng(21); for (let k = 0; k < 60; k++) { const x0 = -400 + h() * 1900, ph = h(); const u = (ph + lt * 0.4) % 1, go = leak > 0 && k % 3 !== 0;
      let x = x0 + Math.sin(lt * 2 + k) * 20, y = vy + Math.sin(lt * 3 + k * 1.7) * rad * 0.7, a = 0.8;
      if (go) { y = lerp(vy - rad * 0.5, 380, u); a = 0.85 * leak * (1 - u * 0.7); }
      ctx.fillStyle = `rgba(255,${go ? Math.round(lerp(170, 230, u)) : 170},${go ? Math.round(lerp(80, 200, u)) : 80},${a})`; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); } });
    add(() => glow(540, 760, 700, 'rgba(255,150,70,A)', 0.25 * leak));
    ctx.save(); ctx.filter = 'blur(14px)'; const f = rng(77); for (let k = 0; k < 4; k++) { const x = ((f() * 1800 + lt * 260 * 1.3) % 2200) - 600, y = 1500 + f() * 400, r2 = 120 + f() * 60; ctx.fillStyle = 'rgba(210,50,64,.25)'; ctx.beginPath(); ctx.ellipse(x, y, r2, r2 * 0.6, 0.3, 0, TAU); ctx.fill(); } ctx.restore();
  }
  function narrow(lt, t) {
    const T0 = at('L2'), tb = at('L2:الباردة') - T0, ts = at('L2:تضيق') - T0, th = at('L2:والحرارة') - T0;
    const open = 1 - clamp((lt - ts + 0.6) / 0.9);
    const c = camera([{ x: 620, y: 1000, z: 0.95 }, { t: tb + 0.3, x: 560, y: 1080, z: 1.05 }, { t: ts + 0.4, x: 520, y: 1220, z: 1.4 }, { t: th + 0.6, x: 600, y: 1180, z: 1.25 }], lt);
    ctx.fillStyle = '#1A1A34'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => macro(lt, open * 0.5, 0, 1)); dim(0); vign();
    film(lt, false); scrim(0.72);
    if (t > at('L3') - 0.35) return '';
    return (lt > ts - 0.2 ? rise(q('L2:تضيق', t), card(C.cool, ICON.swap, 'عروق ضيقة'), center(1560)) : '')
      + (lt > th - 0.2 ? label(540, 700, 'الحرارة محبوسة', C.heat, q('L2:والحرارة', t), 'c') : '');
  }
  function wide(lt, t) {
    const T0 = at('L3'), tw = at('L3:تدفى') - T0, to = at('L3:تنفتح') - T0, tt = at('L3:تطلع') - T0;
    const open = 0.5 + 0.5 * clamp((lt - to + 0.5) / 0.9), leak = clamp((lt - tt + 0.6) / 0.9);
    const c = camera([{ x: 600, y: 1180, z: 1.25 }, { t: to + 0.3, x: 540, y: 1150, z: 1.0 }, { t: tt + 0.2, x: 520, y: 900, z: 0.95 }, { t: tt + 1.4, x: 560, y: 760, z: 1.1 }], lt);
    ctx.fillStyle = '#1A1A34'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => macro(lt, open, leak, 1 - clamp((lt - tw) / 0.8))); vign();
    film(lt, true); scrim(0.72);
    if (t > at('L4') - 0.35) return '';
    return (lt > to - 0.2 ? rise(q('L3:تنفتح', t), card(C.good, ICON.swap, 'عروق مفتوحة'), center(1560)) : '')
      + (lt > tt - 0.2 ? label(540, 1460, 'الحرارة تطلع', C.heat, q('L3:تطلع', t), 'c') : '');
  }

  // 5. the study (L4): a night sky, the journal card, two panels: a narrow vessel and a long wait / a wide vessel and a short wait
  function panel(x, y, wideV, a, lt) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a * 3); ctx.translate(x, y); const s = 0.82 * lerp(0.85, 1, E.back(clamp(a))); ctx.scale(s, s);
    box(ctx, -200, -280, 400, 560, 40, 'rgba(14,10,24,.95)'); ctx.strokeStyle = wideV ? C.good : C.cool; ctx.lineWidth = 4; rr(ctx, -200, -280, 400, 560, 40); ctx.stroke();
    const rv = wideV ? 46 : 16; ctx.fillStyle = '#A85A5E'; rr(ctx, -160, -190, 320, 120, 24); ctx.fill(); ctx.fillStyle = lin(ctx, 0, -130 - rv, 0, -130 + rv, '#E0606A', '#8A1A2A'); ctx.fillRect(-160, -130 - rv, 320, 2 * rv);
    if (wideV) add(() => { for (let k = 0; k < 8; k++) { const u = (k / 8 + lt * 0.4) % 1; ctx.fillStyle = `rgba(255,190,110,${0.8 * (1 - u)})`; ctx.beginPath(); ctx.arc(-120 + k * 34, -190 - u * 70, 7, 0, TAU); ctx.fill(); } });
    const end = wideV ? 0.35 : 0.85, u = E.inout(clamp(a * 1.2)) * end; ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = '#2C2A40'; ctx.beginPath(); ctx.arc(0, 90, 100, 0, TAU); ctx.stroke();
    ctx.strokeStyle = wideV ? C.good : C.cool; ctx.beginPath(); ctx.arc(0, 90, 100, -Math.PI / 2, -Math.PI / 2 + TAU * u); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 90, 10, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(Math.cos(-Math.PI / 2 + TAU * u) * 72, 90 + Math.sin(-Math.PI / 2 + TAU * u) * 72); ctx.stroke();
    ctx.restore();
  }
  function study(lt, t) {
    const T0 = at('L4'), tn = at('L4:نيتشر') - T0, tk = at('L4:كل') - T0, ta = at('L4:تنام') - T0;
    const c = camera([{ x: 540, y: 900, z: 1.12 }, { t: tn + 0.3, x: 540, y: 1000, z: 1.0 }, { t: tk + 0.4, x: 600, y: 1080, z: 1.05 }, { t: ta + 0.4, x: 450, y: 1150, z: 1.22 }], lt);
    ctx.fillStyle = '#08081C'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.drawImage(SKY, -200, 200, 1500, 1900); ctx.fillStyle = lin(ctx, 0, 1500, 0, 2100, 'rgba(40,30,70,0)', 'rgba(40,30,70,.6)'); ctx.fillRect(-400, 1500, 1900, 600); add(() => glow(880, 520, 200, 'rgba(230,235,255,A)', 0.2)); ctx.fillStyle = 'rgba(6,5,10,.55)'; ctx.fillRect(-400, 0, 1900, 2000);
      panel(740, 1220, false, (lt - tk + 0.3) / 0.6, lt); panel(340, 1220, true, (lt - ta + 0.4) / 0.6, lt);
      ctx.save(); ctx.filter = 'blur(10px)'; ctx.drawImage(QUILT, -200 - lt * 14, 1560, 1700, 600); ctx.restore(); });
    film(lt, false); scrim(0.7);
    if (t > at('L5') - 0.35) return '';
    const p = proj(c), [rx, ry] = p(740, 1220), [lx, ly] = p(340, 1220);
    const journal = rise(q('L4:نيتشر', t), `<div style="display:flex;align-items:center;gap:20px;direction:rtl;padding:14px 34px;border-radius:30px;background:rgba(8,10,16,.94);border:3px solid ${C.brand}"><div style="font-weight:800;font-size:46px;color:#fff;white-space:nowrap">مجلة نيتشر</div><div style="font-weight:900;font-size:46px;color:${C.brand}">${num('1999')}</div></div>`, center(600));
    return ''
      + (lt > tk - 0.2 ? label(rx, clamp(ry + 290, 640, 1660), 'نوم أبطأ', C.cool, q('L4:كل', t, 0.5), 'c') : '')
      + (lt > ta - 0.3 ? label(lx, clamp(ly + 290, 640, 1660), 'نوم أسرع', C.good, q('L4:تنام', t), 'c') : '');
  }

  // 6. the numbers (L5-L6): the bedroom with socks on, dimmed; 7.5 minutes faster, then 32 minutes longer
  function numbers(lt, t) {
    const T0 = at('L5'), t7 = at('L5:بـ7') - T0, t6 = at('L6') - T0, tl = at('L6:أطول') - T0;
    const c = camera([{ x: 300, y: 1180, z: 1.3 }, { t: t7, x: 380, y: 1160, z: 1.15 }, { t: t6 + 0.3, x: 480, y: 1150, z: 1.05 }, { t: tl + 1, x: 430, y: 1140, z: 0.98 }], lt);
    ctx.fillStyle = '#120E22'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => bedroom(lt, { warm: 0.8, sock: 1, clock: lt < t6 ? '11:52' : lt < t6 + 0.5 ? '0' + (1 + Math.floor((lt - t6) * 10)) + ':' + String(Math.floor((lt - t6) * 117) % 60).padStart(2, '0') : '06:10' }));
    dim(0.42 * clamp(lt / 0.5)); add(() => glow(W * 0.8, 300, 500, 'rgba(255,190,140,A)', 0.2 * clamp((lt - t6) / 1.5))); film(lt, true); scrim(0.7);
    if (t > at('L7') - 0.35) return '';
    const n = (7.5 * E.expo(clamp((lt - t7 + 0.3) / 1.1))).toFixed(1);
    const big = (v, unit, col, qq) => rise(qq, `<div style="display:flex;align-items:baseline;gap:26px;direction:rtl;padding:10px 50px;border-radius:48px;background:rgba(10,6,12,.94);border:3px solid ${col};box-shadow:0 0 60px ${col}55"><div style="font-weight:900;font-size:200px;line-height:1.05;color:${col};text-shadow:0 0 50px ${col}88">${num(v)}</div><div style="font-weight:800;font-size:58px;color:#fff;white-space:nowrap">${unit}</div></div>`, 'display:inline-block');
    const mv = 0; const first = lt > t7 - 0.4 ? `<div style="position:absolute;left:0;right:0;top:${Math.round(lerp(800, 600, mv))}px;display:flex;justify-content:center;transform:scale(${lerp(1, 0.78, mv).toFixed(3)})">${big(n, 'دقيقة أسرع', C.good, q('L5:بـ7', t))}</div>` : '';
    const second = lt > tl - 0.3 ? `<div style="position:absolute;left:0;right:0;top:1110px;display:flex;justify-content:center">${big(String(Math.round(32 * E.expo(clamp((lt - tl + 0.2) / 1.0)))), 'دقيقة نوم أطول', C.good, q('L6:أطول', t))}</div>` : '';
    const note = rise(q('L5', t, 0.6), `<div style="padding:12px 30px;border-radius:26px;background:rgba(8,10,16,.92);border:2px solid #8A84A8;font-weight:700;font-size:40px;color:#D8D4EC;direction:rtl;white-space:nowrap">تجربة صغيرة على ${num('6')} شباب</div>`, center(1520));
    return first + second + note;
  }

  // 7. the tips (L7-L8): back at the bed, close on the socks; a card for each tip
  function tips(lt, t) {
    const T0 = at('L7'), tr = at('L7:واسعة') - T0, tq = at('L7:قطن') - T0, tn = at('L8:ونظيفة') - T0, tp = at('L8:الضغط') - T0;
    const c = camera([{ x: 300, y: 1080, z: 1.0 }, { t: tr + 0.3, x: 200, y: 1100, z: 1.5 }, { t: tq + 0.4, x: 140, y: 1120, z: 1.9 }, { t: tn + 0.3, x: 360, y: 1040, z: 1.2 }, { t: tp + 0.5, x: 300, y: 1090, z: 1.35 }], lt);
    ctx.fillStyle = '#120E22'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { bedroom(lt, { warm: 0.7, sock: 1 }); heatOut(lt, 170, 1000, 0.7, 0.5, 9); });
    film(lt, true); scrim(0.72);
    if (t > at('L9') - 0.3) return '';
    const pos = 1580;
    return lt < tq - 0.1 ? rise(q('L7:واسعة', t), card(C.good, ICON.check, 'واسعة، مو ضيقة'), center(pos))
      : lt < tn - 0.1 ? rise(q('L7:قطن', t), card(C.good, SOCK, 'قطن أو صوف'), center(pos))
      : lt < tp - 0.1 ? rise(q('L8:ونظيفة', t), card(C.good, ICON.drop, 'نظيفة كل ليلة'), center(pos))
      : rise(q('L8:الضغط', t), card(C.cool, ICON.warn, 'جواريب الضغط: بنصيحة الدكتور'), center(pos));
  }

  // 8. the end (L9): the camera rises from the feet to the window and the city; the end card
  function end(lt, t) {
    const tk = at('L9:كريتيفيا') - at('L9');
    const c = camera([{ x: 360, y: 1080, z: 1.15 }, { t: 1.4, x: 700, y: 760, z: 1.0 }, { t: Math.max(2.2, tk + 0.3), x: 730, y: 640, z: 1.2 }], lt);
    ctx.fillStyle = '#120E22'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => bedroom(lt, { warm: 0.7, sock: 1 }));
    dim(clamp((t - at('L9:كريتيفيا') + 0.35) / 0.5) * 0.92); film(lt, true); scrim(0.6);
    return (t < at('L9:كريتيفيا') - 0.4 ? rise(q('L9:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا واحد ما يجيه نوم'), center(1600)) : '') + endCard((t - at('L9:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'reveal', x: 190, y: 1030 }, draw: thermal },
    { from: 'L2', enter: { type: 'zoom', x: 540, y: 1560 }, draw: narrow },
    { from: 'L3', enter: { type: 'morph' }, draw: wide },
    { from: 'L4', enter: { type: 'dip' }, draw: study },
    { from: 'L5', enter: { type: 'whipL' }, draw: numbers },
    { from: 'L7', enter: { type: 'pull', x: 300, y: 1100 }, draw: tips },
    { from: 'L9', enter: { type: 'iris', x: 840, y: 470 }, draw: end }
  ];
  CINE.scenes.forEach(z => { const d = z.draw; z.draw = (lt, t) => d(Math.max(0, lt), t); });
})();
