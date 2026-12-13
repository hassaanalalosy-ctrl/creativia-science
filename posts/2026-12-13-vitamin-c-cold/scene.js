// Reel: vitamin C (oranges) does not prevent colds. 13 Dec 2026 (Iraq winter, cold and flu season, oranges in every house).
// Facts: Cochrane review (Hemilä & Chalker 2013): 29 trial comparisons, 11,306 participants, regular vitamin C did not reduce
// cold incidence in the general population (RR 0.97); colds 8% shorter in adults (14% in children); taken after the cold starts:
// no consistent effect; marathon runners, skiers and soldiers on subarctic exercises: risk about halved (RR 0.48).
// Mayo Clinic: a week-long cold about 13 hours shorter; a bell pepper has more vitamin C than an orange; too much vitamin C can
// cause nausea and stomach cramps. CDC: wash hands, do not touch the face with unwashed hands.
// Drawn only (owner, 12 Dec 2026). Worlds: night kitchen table with oranges (Kreti sticker on the crate) → zoom: the study
// (29 report folders, a crowd of 10,000+, two equal groups) → whipL: a 7-day calendar and a wall clock (8%, 13 hours) →
// morph: the same table, a vitamin tablet fizzing in a glass → whipU: snowy mountain, runners and a soldiers' camp, risk halves →
// pull: a market fruit stall, pepper vs orange jars → zoom: bathroom shelf (pills spill) and the sink (soap, water) → dip: end card.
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
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 640); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 640); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const big = (txt, col, size = 200) => `<div style="direction:rtl;font-weight:900;font-size:${size}px;line-height:1.05;color:${col};text-shadow:0 0 50px ${col}88,0 4px 16px rgba(0,0,0,.7);text-align:center">${txt}</div>`;
  const kreti = (x, y, s, a = 0.95) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const X_ICON = 'M6 6 L18 18 M18 6 L6 18';
  const DROP = 'M12 3 C8 9 6 12 6 15 a6 6 0 0 0 12 0 C18 12 16 9 12 3 Z';
  const STOMACH = 'M9 3 V7 C9 9 6 9 6 13 C6 18 10 21 14 20 C18 19 19 15 17 12 C15 9 13 11 12 8 V3';
  const FACE = 'M12 3 a8 9 0 1 0 0.01 0 Z M9 10 h0.01 M15 10 h0.01 M9 15 Q12 17 15 15';

  // ---------------------------------------------------------------- props
  function orange(x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r); g.addColorStop(0, '#FFC25A'); g.addColorStop(0.6, '#F58A1F'); g.addColorStop(1, '#B9520C'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(120,50,0,.18)'; const q = rng(Math.round(r * 7)); for (let i = 0; i < 26; i++) { const a = q() * TAU, d = q() * r * 0.85; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.025, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-r * 0.38, -r * 0.42, r * 0.22, r * 0.12, -0.6, 0, TAU); ctx.fill();
    ctx.fillStyle = '#5E7A2A'; ctx.beginPath(); ctx.arc(0, -r * 0.92, r * 0.09, 0, TAU); ctx.fill();
    ctx.fillStyle = '#4E8F3A'; ctx.beginPath(); ctx.ellipse(r * 0.22, -r * 1.02, r * 0.26, r * 0.1, -0.4, 0, TAU); ctx.fill(); ctx.restore(); }
  function pepper(x, y, s, col, dark) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 92, 80, 14, 0, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(-80, 0, 80, 0); g.addColorStop(0, dark); g.addColorStop(0.4, col); g.addColorStop(1, dark); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-70, -40); ctx.bezierCurveTo(-95, 20, -70, 95, -25, 90); ctx.quadraticCurveTo(0, 70, 25, 90); ctx.bezierCurveTo(70, 95, 95, 20, 70, -40); ctx.quadraticCurveTo(40, -70, 0, -55); ctx.quadraticCurveTo(-40, -70, -70, -40); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -50); ctx.quadraticCurveTo(-6, 20, 0, 75); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-42, -10, 10, 30, 0.2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3E7A2C'; rr(ctx, -10, -88, 20, 40, 8); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -52, 34, 10, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  function virus(x, y, r, lt, a = 1, ph = 0) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(lt * 0.6 + ph);
    add(() => glow(0, 0, r * 2.2, 'rgba(127,224,255,A)', 0.35));
    ctx.strokeStyle = '#7FE0FF'; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; for (let k = 0; k < 10; k++) { const an = k / 10 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 0.8, Math.sin(an) * r * 0.8); ctx.lineTo(Math.cos(an) * r * 1.35, Math.sin(an) * r * 1.35); ctx.stroke(); ctx.fillStyle = '#BFF2FF'; ctx.beginPath(); ctx.arc(Math.cos(an) * r * 1.4, Math.sin(an) * r * 1.4, r * 0.14, 0, TAU); ctx.fill(); }
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#CFF6FF'); g.addColorStop(1, '#2E9CC0'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.restore(); }
  function tea(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#E9E4DA'; ctx.beginPath(); ctx.ellipse(0, 70, 95, 20, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#C9C2B6'; ctx.beginPath(); ctx.ellipse(0, 66, 70, 12, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(230,240,255,.35)'; ctx.beginPath(); ctx.moveTo(-45, -70); ctx.quadraticCurveTo(-20, 0, -35, 62); ctx.lineTo(35, 62); ctx.quadraticCurveTo(20, 0, 45, -70); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#A8321A'; ctx.beginPath(); ctx.moveTo(-40, -45); ctx.quadraticCurveTo(-20, 0, -33, 58); ctx.lineTo(33, 58); ctx.quadraticCurveTo(20, 0, 40, -45); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(-30, -40, 8, 80);
    for (let k = 0; k < 3; k++) { const u = (lt * 0.35 + k / 3) % 1; ctx.strokeStyle = `rgba(255,255,255,${0.22 * Math.sin(u * Math.PI)})`; ctx.lineWidth = 8; ctx.beginPath(); const sx = -18 + k * 18; ctx.moveTo(sx, -80 - u * 30); ctx.bezierCurveTo(sx + 20, -110 - u * 60, sx - 20, -140 - u * 80, sx + 6, -170 - u * 110); ctx.stroke(); }
    ctx.restore(); }
  function tissues(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 72, 150, 16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#5FA3C8'; rr(ctx, -140, -40, 280, 110, 12); ctx.fill(); ctx.fillStyle = '#4B86A8'; ctx.fillRect(-140, 30, 280, 40);
    ctx.fillStyle = 'rgba(255,255,255,.5)'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(-100 + k * 50, 10, 10, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#F6F3EE'; ctx.beginPath(); ctx.moveTo(-40, -40); ctx.quadraticCurveTo(-30, -110, 0, -120); ctx.quadraticCurveTo(30, -100, 40, -40); ctx.closePath(); ctx.fill(); ctx.restore(); }
  function crumpled(x, y, s, seed) { const q = rng(seed); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 34, 56, 10, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#F2EEE6'; ctx.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, R = 34 + q() * 16; k ? ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R * 0.8) : ctx.moveTo(Math.cos(a) * R, Math.sin(a) * R * 0.8); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 3; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-20 + q() * 10, -15 + k * 9); ctx.lineTo(18 - q() * 10, -10 + k * 8); ctx.stroke(); } ctx.restore(); }
  function crate(x, y, s, n = 7) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 112, 260, 22, 0, 0, TAU); ctx.fill();
    for (let k = 0; k < n; k++) { const q = rng(k + 3); orange(-200 + (k % 5) * 100 + (k > 4 ? 50 : 0), -30 - (k > 4 ? 60 : 0) + q() * 10, 62, q() * 2); }
    const g = ctx.createLinearGradient(0, -20, 0, 110); g.addColorStop(0, '#C48A4E'); g.addColorStop(1, '#8A5A2C'); ctx.fillStyle = g; rr(ctx, -250, 0, 500, 110, 10); ctx.fill();
    ctx.strokeStyle = 'rgba(60,30,10,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-250, 55); ctx.lineTo(250, 55); ctx.stroke();
    ctx.fillStyle = '#F4EEE2'; rr(ctx, -60, 14, 120, 82, 14); ctx.fill(); kreti(0, 55, 70, 0.95); // the Kreti sticker on the crate
    ctx.restore(); }

  // ---------------------------------------------------------------- world: a winter night kitchen, table under a warm lamp
  const KITCHEN = layer(1600, 2400, g => {
    const wall = g.createLinearGradient(0, 0, 0, 1400); wall.addColorStop(0, '#2A2433'); wall.addColorStop(1, '#3B3140'); g.fillStyle = wall; g.fillRect(0, 0, 1600, 1400);
    const r = rng(9); for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.02})`; g.fillRect(r() * 1600, r() * 1400, 3, 3); }
    // tiles behind the counter
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 3; for (let y = 760; y < 1400; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(1600, y); g.stroke(); } for (let x = 0; x < 1600; x += 90) { g.beginPath(); g.moveTo(x, 760); g.lineTo(x, 1400); g.stroke(); }
    // window with rain
    g.fillStyle = '#1A1420'; g.fillRect(940, 230, 440, 500); const sky = g.createLinearGradient(0, 250, 0, 710); sky.addColorStop(0, '#0B1330'); sky.addColorStop(1, '#22345E'); g.fillStyle = sky; g.fillRect(960, 250, 400, 460);
    g.strokeStyle = 'rgba(190,215,255,.3)'; g.lineWidth = 2; for (let i = 0; i < 46; i++) { const x = 970 + r() * 380, y = 260 + r() * 430; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 24); g.stroke(); }
    g.fillStyle = '#1A1420'; g.fillRect(1154, 250, 12, 460); g.fillRect(960, 474, 400, 12);
    // a shelf with jars
    g.fillStyle = '#5A4434'; g.fillRect(140, 520, 560, 22); for (let k = 0; k < 4; k++) { g.fillStyle = ['#7A5A3A', '#B8863E', '#6A8A4A', '#A04A3A'][k]; rr(g, 180 + k * 130, 410, 90, 110, 14); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(196 + k * 130, 424, 12, 80); }
    // the table top (wood) and its front edge
    const tb = g.createLinearGradient(0, 1400, 0, 2400); tb.addColorStop(0, '#6E4A30'); tb.addColorStop(1, '#3A2618'); g.fillStyle = tb; g.fillRect(0, 1400, 1600, 1000);
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 3; for (let k = 0; k < 14; k++) { g.beginPath(); g.moveTo(0, 1440 + k * 70); g.bezierCurveTo(500, 1430 + k * 70 + r() * 20, 1100, 1450 + k * 70, 1600, 1440 + k * 70); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 1392, 1600, 14);
  });
  function kitchen(c, lt, o = {}) {
    ctx.fillStyle = '#120E14'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(KITCHEN, -260, -240);
      add(() => glow(540, 1100, 900, 'rgba(255,170,90,A)', 0.22));
      crate(380, 1330, 0.95);
      tea(880, 1290, 0.95, lt);
      if (o.mess) { tissues(880, 1560, 0.8); crumpled(260, 1600, 1, 4); crumpled(420, 1680, 0.9, 5); crumpled(960, 1700, 0.8, 6); }
      else { tissues(760, 1580, 0.75); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(140, 1548, 70, 13, 0, 0, TAU); ctx.fill(); orange(130, 1480, 70, 0.4); }
      if (o.glass !== undefined) glass(600, 1660, 1.0, lt, o.glass);
      for (const v of o.viruses || []) virus(v.x, v.y, v.r, lt, v.a, v.p);
    });
  }
  // a glass of water; fizz 0..1: the tablet drops in (0–0.3), then bubbles rise
  function glass(x, y, s, lt, fz) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 120, 90, 14, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(200,230,255,.16)'; ctx.beginPath(); ctx.moveTo(-80, -130); ctx.lineTo(-66, 118); ctx.lineTo(66, 118); ctx.lineTo(80, -130); ctx.closePath(); ctx.fill();
    const wc = fz > 0.3 ? `rgba(255,214,110,${0.35 + 0.25 * clamp((fz - 0.3) * 2)})` : 'rgba(150,200,255,.35)'; ctx.fillStyle = wc; ctx.beginPath(); ctx.moveTo(-76, -70); ctx.lineTo(-66, 116); ctx.lineTo(66, 116); ctx.lineTo(76, -70); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-80, -130); ctx.lineTo(-66, 118); ctx.lineTo(66, 118); ctx.lineTo(80, -130); ctx.stroke();
    if (fz > 0) { const ty = fz < 0.3 ? lerp(-260, 90, E.in(fz / 0.3)) : 90; ctx.fillStyle = '#FFF4D0'; ctx.beginPath(); ctx.ellipse(0, ty, 34, 12, 0, 0, TAU); ctx.fill();
      if (fz > 0.3) { const q = rng(17); for (let i = 0; i < 40; i++) { const bx = -55 + q() * 110, sp = 0.5 + q(), u = (lt * sp * 0.6 + q()) % 1, by = lerp(90, -66, u); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(bx + Math.sin(lt * 4 + i) * 4, by, 3 + q() * 5, 0, TAU); ctx.stroke(); } } }
    ctx.restore(); }

  // ---------------------------------------------------------------- world: the study (folders, the crowd, two groups)
  const PEOPLE = (() => { const r = rng(21), out = []; for (let row = 0; row < 13; row++) for (let col = 0; col < 16; col++) out.push({ x: 190 + col * 46 + (row % 2) * 23, y: 1200 + row * 44, d: r(), hue: r() }); return out; })();
  function person(x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * 0.9, s * 0.38, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - s * 0.5, y + s * 0.5); ctx.quadraticCurveTo(x - s * 0.5, y - s * 0.4, x, y - s * 0.42); ctx.quadraticCurveTo(x + s * 0.5, y - s * 0.4, x + s * 0.5, y + s * 0.5); ctx.closePath(); ctx.fill(); }
  function folder(x, y, s, q) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (0.6 + 0.4 * E.back(q)), s * (0.6 + 0.4 * E.back(q))); ctx.globalAlpha *= clamp(q * 3);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, -52, -34, 112, 82, 8); ctx.fill();
    ctx.fillStyle = '#E8C77A'; rr(ctx, -56, -44, 40, 16, 5); ctx.fill(); rr(ctx, -56, -38, 112, 80, 8); ctx.fill();
    ctx.fillStyle = '#F6F2E8'; rr(ctx, -44, -28, 88, 60, 4); ctx.fill(); ctx.strokeStyle = 'rgba(80,70,60,.5)'; ctx.lineWidth = 4; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-32, -14 + k * 16); ctx.lineTo(32 - k * 12, -14 + k * 16); ctx.stroke(); }
    ctx.restore(); }
  function study(c, lt, st) {
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0E0B18'); bg.addColorStop(1, '#1C1430'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.strokeStyle = 'rgba(192,139,255,.08)'; ctx.lineWidth = 2; for (let x = -400; x < 1500; x += 80) { ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x, 2200); ctx.stroke(); } for (let y = -200; y < 2200; y += 80) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1500, y); ctx.stroke(); }
      add(() => glow(540, 900, 900, 'rgba(145,46,232,A)', 0.25));
      // the archive room: a floor and a long desk the folders lie on (the crowd stands on the floor later)
      const fl = ctx.createLinearGradient(0, 1150, 0, 2000); fl.addColorStop(0, '#2A2040'); fl.addColorStop(1, '#140E22'); ctx.fillStyle = fl; ctx.fillRect(-500, 1150, 2100, 1000);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-500, 1146, 2100, 8);
      const fa0 = 1 - clamp((st.crowd || 0) * 2.5); if (fa0 > 0) { ctx.save(); ctx.globalAlpha = fa0; ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(560, 1880, 520, 40, 0, 0, TAU); ctx.fill();
        const dg = ctx.createLinearGradient(0, 1220, 0, 1820); dg.addColorStop(0, '#7A5436'); dg.addColorStop(1, '#5A3C26'); ctx.fillStyle = dg; rr(ctx, 90, 1220, 920, 600, 20); ctx.fill(); ctx.fillStyle = '#3E2818'; ctx.fillRect(90, 1810, 920, 30); ctx.fillRect(120, 1840, 40, 120); ctx.fillRect(940, 1840, 40, 120); ctx.restore(); }
      // 29 folders on the top row band
      const fa = 1 - clamp((st.crowd || 0) * 2.5); if (fa > 0) { ctx.save(); ctx.globalAlpha = fa; for (let i = 0; i < 29; i++) { const col = i % 6, row = Math.floor(i / 6); folder(190 + col * 140, 1290 + row * 115, 0.95, clamp(st.folders * 29 - i)); } ctx.restore(); }
      // the crowd: people appear in a wave; split moves the left half left, the right half right
      const sp = st.split || 0;
      for (const p of PEOPLE) { const q = clamp((st.crowd || 0) * 1.4 - p.d * 0.4); if (q <= 0) continue; const left = p.x < 540; const dx = (left ? -60 : 60) * E.inout(sp);
        const sick = st.sick && p.hue < 0.42 && clamp(st.sick * 1.6 - p.d * 0.6) > 0.5;
        const base = sp > 0.5 ? (left ? '#FFD166' : '#C9BBD8') : '#C9BBD8';
        ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(p.x + dx, p.y + 10, 11, 3.5, 0, 0, TAU); ctx.fill(); person(p.x + dx, p.y + (1 - E.out(q)) * 30, 19, sick ? '#7FE0FF' : base); ctx.restore(); }
      if (st.sick) { const r = rng(5); for (let i = 0; i < 14; i++) { const x = 200 + r() * 700, y0 = 1220 + r() * 520; virus(x + (x < 540 ? -60 : 60) * sp, y0 - (1 - clamp(st.sick * 1.5 - r() * 0.5)) * 300, 18, lt, clamp(st.sick * 2), i); } }
    });
  }

  // ---------------------------------------------------------------- world: 7-day calendar on the bedroom wall + a clock
  function calendar(c, lt, st) {
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1A1626'); bg.addColorStop(1, '#2A2236'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // wall texture, a bed headboard and a pillow below
      const r = rng(31); for (let i = 0; i < 900; i++) { ctx.fillStyle = `rgba(255,255,255,${r() * 0.02})`; ctx.fillRect(-300 + r() * 1700, -200 + r() * 2300, 3, 3); }
      ctx.fillStyle = '#4A3428'; rr(ctx, -200, 1640, 1480, 260, 30); ctx.fill(); ctx.fillStyle = '#3A281E'; ctx.fillRect(-200, 1640, 1480, 18); ctx.fillStyle = '#E8E2D6'; rr(ctx, 120, 1770, 380, 130, 60); ctx.fill(); rr(ctx, 580, 1770, 380, 130, 60); ctx.fill(); ctx.fillStyle = '#4A7AB8'; ctx.fillRect(-200, 1860, 1480, 400);
      // wall clock
      const cx = 540, cy = 820; ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(cx + 8, cy + 12, 120, 0, TAU); ctx.fill(); ctx.fillStyle = '#F4EFE6'; ctx.beginPath(); ctx.arc(cx, cy, 120, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8A6A4A'; ctx.lineWidth = 14; ctx.stroke();
      ctx.strokeStyle = '#3A3230'; ctx.lineWidth = 5; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 92, cy + Math.sin(a) * 92); ctx.lineTo(cx + Math.cos(a) * 106, cy + Math.sin(a) * 106); ctx.stroke(); }
      const spin = st.spin || 0, hA = -Math.PI / 2 + 0.6 + spin * TAU * 13 / 12, mA = -Math.PI / 2 + spin * TAU * 13;
      ctx.lineCap = 'round'; ctx.strokeStyle = '#2A2224'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(hA) * 55, cy + Math.sin(hA) * 55); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(mA) * 85, cy + Math.sin(mA) * 85); ctx.stroke();
      ctx.fillStyle = C.good; ctx.beginPath(); ctx.arc(cx, cy, 9, 0, TAU); ctx.fill();
      if (spin > 0 && spin < 1) add(() => glow(cx, cy, 200, 'rgba(124,242,154,A)', 0.3));
      // a pinned paper board on the wall holds the 7 day cards
      ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, 112, 1036, 890, 230, 18); ctx.fill(); ctx.fillStyle = '#C9A877'; rr(ctx, 104, 1024, 890, 230, 18); ctx.fill(); ctx.fillStyle = '#B8955F'; rr(ctx, 104, 1230, 890, 24, 12); ctx.fill();
      for (const px of [150, 950]) { ctx.fillStyle = '#D24A4A'; ctx.beginPath(); ctx.arc(px, 1044, 10, 0, TAU); ctx.fill(); }
      // 7 day tiles; each has a tissue icon (a sick day); the last part of tile 7 is cut (13 h of 168 h)
      const x0 = 128, w = 112, gap = 9, y0 = 1056;
      for (let k = 0; k < 7; k++) { const q = clamp((st.days || 0) * 7 - k); if (q <= 0) continue; const x = x0 + k * (w + gap); ctx.save(); ctx.globalAlpha = q;
        ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, x + 5, y0 + 8, w, 170, 16); ctx.fill(); ctx.fillStyle = '#F2EEE6'; rr(ctx, x, y0, w, 170, 16); ctx.fill(); ctx.fillStyle = '#5FA3C8'; rr(ctx, x, y0, w, 40, 16); ctx.fill(); ctx.fillRect(x, y0 + 24, w, 16);
        virus(x + w / 2, y0 + 105, 22, lt, 1, k); ctx.restore(); }
      const cut = st.cut || 0; if (cut > 0) { const x = x0 + 6 * (w + gap), cw = w * 13 / 24; // 13 h of the last 24 h: show a slice of the last tile
        const sx = x + w - cw * E.out(cut); ctx.save(); ctx.fillStyle = 'rgba(124,242,154,.92)'; rr(ctx, sx, y0, x + w - sx, 170, 16); ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.setLineDash([12, 10]); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, y0 - 20); ctx.lineTo(sx, y0 + 190); ctx.stroke(); ctx.restore(); }
    });
  }

  // ---------------------------------------------------------------- world: snowy mountain at dusk, runners on a trail, a camp
  const MOUNT = layer(1700, 2300, g => {
    const sky = g.createLinearGradient(0, 0, 0, 1300); sky.addColorStop(0, '#1B2350'); sky.addColorStop(0.6, '#5A5A8E'); sky.addColorStop(1, '#C48AA0'); g.fillStyle = sky; g.fillRect(0, 0, 1700, 1400);
    const peak = (pts, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts) g.lineTo(p[0], p[1]); g.lineTo(1700, 2300); g.lineTo(0, 2300); g.closePath(); g.fill(); };
    peak([[0, 1000], [300, 620], [520, 860], [820, 480], [1140, 900], [1400, 640], [1700, 960]], '#8C93BE');
    g.fillStyle = '#EEF2FF'; for (const [x, y] of [[300, 620], [820, 480], [1400, 640]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 90, y + 120); g.lineTo(x - 30, y + 100); g.lineTo(x, y + 140); g.lineTo(x + 40, y + 100); g.lineTo(x + 100, y + 130); g.closePath(); g.fill(); }
    peak([[0, 1300], [400, 1080], [900, 1260], [1300, 1050], [1700, 1250]], '#C9D2EC');
    peak([[0, 1500], [1700, 1440]], '#E8EEFA');
    const r = rng(44); g.fillStyle = '#2E3A4E'; for (let i = 0; i < 16; i++) { const x = r() * 1700, y = 1320 + r() * 90, h = 70 + r() * 60; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x - h * 0.35, y); g.lineTo(x + h * 0.35, y); g.closePath(); g.fill(); }
  });
  const SNOW = (() => { const r = rng(52), out = []; for (let i = 0; i < 160; i++) out.push({ x: r() * 1400, y: r() * 2200, s: 2 + r() * 5, v: 40 + r() * 80, p: r() * TAU }); return out; })();
  function runner(x, y, s, lt, ph, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const k = Math.sin(lt * 9 + ph);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 60, 24, 5, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2A2440'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(16 * k, 36); ctx.lineTo(10 * k + 4, 58); ctx.moveTo(0, 10); ctx.lineTo(-16 * k, 36); ctx.lineTo(-10 * k - 4, 58); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(3, -22); ctx.stroke(); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(2, -16); ctx.lineTo(-14 * k, 0); ctx.moveTo(2, -16); ctx.lineTo(14 * k, 0); ctx.stroke();
    ctx.fillStyle = '#E8B48A'; ctx.beginPath(); ctx.arc(4, -36, 10, 0, TAU); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(4, -40, 10, Math.PI, 0); ctx.fill(); ctx.restore(); }
  function tent(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 4, 120, 14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#5C6B3E'; ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(0, -90); ctx.lineTo(110, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#46532E'; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(0, -70); ctx.lineTo(20, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#F4F7FF'; ctx.beginPath(); ctx.moveTo(-60, -45); ctx.lineTo(0, -90); ctx.lineTo(60, -45); ctx.quadraticCurveTo(0, -60, -60, -45); ctx.fill(); add(() => glow(0, -20, 60, 'rgba(255,190,110,A)', 0.4)); ctx.restore(); }
  function mountain(c, lt, st) {
    ctx.fillStyle = '#101428'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(MOUNT, -310, -240);
      // the trail winding down, a finish arch, runners moving along it
      ctx.strokeStyle = '#B9C3E0'; ctx.lineWidth = 60; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-200, 1420); ctx.bezierCurveTo(300, 1380, 200, 1640, 620, 1640); ctx.bezierCurveTo(900, 1640, 980, 1500, 1300, 1520); ctx.stroke();
      ctx.strokeStyle = '#D24A4A'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(700, 1660); ctx.lineTo(700, 1460); ctx.lineTo(900, 1460); ctx.lineTo(900, 1630); ctx.stroke(); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#2A2440' : '#F4EEE2'; ctx.fillRect(712 + k * 29.3, 1472, 29.3, 40); }
      const bez = (a, b, c2, d, u) => { const v = 1 - u; return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c2[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c2[1] + u * u * u * d[1]]; };
      for (let i = 0; i < 5; i++) { const u = clamp(((lt * 0.07 + i * 0.12) % 1)), p = bez([-200, 1420], [300, 1380], [200, 1640], [620, 1640], u); runner(p[0], p[1] - 40, 0.8 + u * 0.3, lt, i, ['#E05A5A', '#4A90D9', '#F0A030', '#7CC46A', '#B070D0'][i]); }
      tent(200, 1330, 0.9); tent(420, 1310, 0.7);
      for (const f of SNOW) { const y = (f.y + lt * f.v) % 2200 - 200, x = f.x - 160 + Math.sin(lt + f.p) * 16; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(x, y, f.s, 0, TAU); ctx.fill(); }
    });
    // infographic: the risk bar halves
    const q = st.bar || 0; if (q > 0) { dim(0.65 * clamp(q * 2)); const bw = 760, x0 = 160, y0 = 900, h = 70, f = lerp(1, 0.48, E.inout(clamp((q - 0.25) / 0.6)));
      ctx.save(); ctx.globalAlpha = clamp(q * 3); ctx.fillStyle = 'rgba(255,255,255,.12)'; rr(ctx, x0, y0, bw, h, 35); ctx.fill();
      ctx.fillStyle = f > 0.7 ? C.bad : C.good; rr(ctx, x0 + bw * (1 - f), y0, bw * f, h, 35); ctx.fill(); ctx.restore(); }
  }

  // ---------------------------------------------------------------- world: a market fruit stall under a lamp
  function stall(c, lt, st) {
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1A1222'); bg.addColorStop(1, '#2E1E22'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      // awning stripes and string lights
      for (let k = 0; k < 12; k++) { ctx.fillStyle = k % 2 ? '#B83A3A' : '#F0E6D6'; ctx.beginPath(); ctx.moveTo(-300 + k * 150, 380); ctx.lineTo(-150 + k * 150, 380); ctx.lineTo(-150 + k * 150, 520); ctx.quadraticCurveTo(-225 + k * 150, 560, -300 + k * 150, 520); ctx.closePath(); ctx.fill(); }
      for (let k = 0; k < 14; k++) { const x = -260 + k * 130, y = 600 + Math.sin(k) * 14; add(() => glow(x, y, 50, 'rgba(255,200,120,A)', 0.55 + 0.1 * Math.sin(lt * 3 + k))); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill(); }
      // back shelf: crates of apples, tomatoes, kiwis, spinach
      const row = (y, items) => items.forEach(([x, f]) => f(x, y));
      ctx.fillStyle = '#5A3A24'; ctx.fillRect(-300, 1060, 1700, 30);
      const fruitPile = (x, y, col, dark, r, n, seed) => { const q = rng(seed); for (let i = 0; i < n; i++) { const px = x - 120 + (i % 5) * 60 + q() * 8, py = y - 40 - Math.floor(i / 5) * 40; const g = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, 2, px, py, r); g.addColorStop(0, col); g.addColorStop(1, dark); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill(); } ctx.fillStyle = '#8A5A2C'; rr(ctx, x - 160, y - 20, 320, 80, 8); ctx.fill(); };
      fruitPile(40, 1040, '#E84A4A', '#8A1A1A', 30, 10, 1); fruitPile(400, 1040, '#9AC24A', '#4A6A1A', 26, 10, 2); fruitPile(760, 1040, '#FF6A4A', '#A02A1A', 28, 10, 3); fruitPile(1100, 1040, '#5AA04A', '#2A5A1A', 28, 10, 4);
      ctx.fillStyle = '#5A3A24'; ctx.fillRect(-300, 1330, 1700, 26); fruitPile(160, 1310, '#C8283A', '#6A0A18', 34, 10, 5); fruitPile(560, 1310, '#F6E05A', '#B09A1A', 28, 10, 6); fruitPile(960, 1310, '#E86A2A', '#9A3A0A', 30, 10, 7);
      // front counter: oranges crate (Kreti) and peppers
      ctx.fillStyle = '#6E4A30'; ctx.fillRect(-300, 1660, 1700, 600); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-300, 1656, 1700, 12);
      crate(300, 1560, 0.9);
      pepper(700, 1550, 0.95, '#E8402A', '#8A1A0A'); pepper(850, 1580, 0.9, '#FF9A2A', '#A0500A'); pepper(1000, 1550, 0.95, '#F2CC2A', '#A0800A');
      // the comparison jars (vitamin C level): pepper jar fills higher than the orange jar
      const j = 0; if (j > 0) { for (const [x, lvl, col] of [[760, 0.9, '#E8402A'], [320, 0.45, '#F58A1F']]) { const jx = x, jy = 760, jw = 200, jh = 300; ctx.save(); ctx.globalAlpha = clamp(j * 3);
        ctx.fillStyle = 'rgba(8,8,14,.75)'; rr(ctx, jx - jw / 2 - 20, jy - 20, jw + 40, jh + 40, 30); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, jx - jw / 2, jy, jw, jh, 24); ctx.fill(); const lv = jh * lvl * E.inout(clamp((j - 0.2) / 0.7));
        const gg = ctx.createLinearGradient(0, jy + jh - lv, 0, jy + jh); gg.addColorStop(0, '#FFE07A'); gg.addColorStop(1, '#FFB020'); ctx.fillStyle = gg; rr(ctx, jx - jw / 2 + 8, jy + jh - lv, jw - 16, Math.max(0, lv - 8), 18); ctx.fill(); add(() => glow(jx, jy + jh - lv, 140, 'rgba(255,210,90,A)', 0.4));
        ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 5; rr(ctx, jx - jw / 2, jy, jw, jh, 24); ctx.stroke(); ctx.restore(); } }
    });
  }
  function pepperIcon(x, y, s) { pepper(x, y, s, '#E8402A', '#8A1A0A'); }

  // ---------------------------------------------------------------- world: bathroom shelf + sink (camera pans down from shelf to sink)
  const BATH = layer(1500, 2600, g => {
    g.fillStyle = '#C8D6DE'; g.fillRect(0, 0, 1500, 2600); g.strokeStyle = 'rgba(80,100,120,.25)'; g.lineWidth = 4; for (let y = 0; y < 2600; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(1500, y); g.stroke(); } for (let x = 0; x < 1500; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 2600); g.stroke(); }
    const sh = g.createLinearGradient(0, 0, 0, 2600); sh.addColorStop(0, 'rgba(10,20,40,.55)'); sh.addColorStop(1, 'rgba(10,20,40,.25)'); g.fillStyle = sh; g.fillRect(0, 0, 1500, 2600);
    // mirror
    g.fillStyle = '#8A9AA6'; rr(g, 380, 120, 740, 520, 30); g.fill(); g.fillStyle = '#5A6E80'; rr(g, 400, 140, 700, 480, 24); g.fill(); g.fillStyle = 'rgba(255,255,255,.15)'; g.beginPath(); g.moveTo(460, 160); g.lineTo(620, 160); g.lineTo(480, 560); g.lineTo(420, 560); g.closePath(); g.fill();
    // glass shelf
    g.fillStyle = 'rgba(220,240,255,.6)'; g.fillRect(320, 860, 860, 18); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(320, 878, 860, 10);
    // sink basin (counter) lower
    g.fillStyle = '#E9EEF2'; rr(g, 200, 1700, 1100, 160, 30); g.fill(); g.fillStyle = '#B8C6D0'; g.beginPath(); g.ellipse(750, 1740, 380, 60, 0, 0, TAU); g.fill(); g.fillStyle = '#9AAAB6'; g.beginPath(); g.ellipse(750, 1748, 340, 44, 0, 0, TAU); g.fill();
    g.fillStyle = '#5A6A78'; g.fillRect(200, 1860, 1100, 740);
    // tap
    g.fillStyle = '#C0CAD2'; rr(g, 720, 1500, 60, 200, 20); g.fill(); rr(g, 620, 1490, 200, 50, 24); g.fill(); g.fillStyle = '#DDE4EA'; rr(g, 700, 1470, 100, 30, 12); g.fill();
  });
  function bath(c, lt, st) {
    ctx.fillStyle = '#1A2230'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(BATH, -210, -200);
      add(() => glow(540, 400, 700, 'rgba(220,240,255,A)', 0.12));
      // the vitamin bottle on the shelf, tipping on "الزايدة" and spilling tablets
      const tip = E.inout(clamp(st.tip || 0)); ctx.save(); ctx.translate(490, 650); ctx.rotate(-tip * 1.2); ctx.translate(70, 0);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; rr(ctx, -66, -186, 140, 200, 20); ctx.fill(); ctx.fillStyle = '#F0A030'; rr(ctx, -70, -190, 140, 200, 20); ctx.fill(); ctx.fillStyle = '#FFF6E6'; rr(ctx, -56, -140, 112, 90, 10); ctx.fill();
      ctx.fillStyle = '#F58A1F'; ctx.beginPath(); ctx.arc(0, -95, 30, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-30, -232, 60, 44); ctx.restore();
      const sp = clamp(st.spill || 0); if (sp > 0) { const r = rng(61); for (let i = 0; i < 18; i++) { const d = sp * (120 + r() * 340), a = -0.15 + r() * 0.5, x = 470 - Math.cos(a) * d, y = Math.min(640 + Math.sin(a) * d * 0.3 + 0 * d, 650) ; ctx.fillStyle = '#FFE7A8'; ctx.beginPath(); ctx.arc(x, y - 6, 16, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(160,110,40,.6)'; ctx.lineWidth = 2; ctx.stroke(); } }
      // a towel on a rail (left wall)
      ctx.fillStyle = '#8A9AA6'; rr(ctx, 20, 1140, 280, 16, 8); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.2)'; rr(ctx, 66, 1160, 200, 250, 18); ctx.fill(); ctx.fillStyle = '#E87A6A'; rr(ctx, 60, 1150, 200, 250, 18); ctx.fill(); ctx.fillStyle = '#F4F0EA'; ctx.fillRect(60, 1350, 200, 16);
      // water from the tap and soap bubbles in the basin
      const w = st.water || 0; if (w > 0) { const gw = ctx.createLinearGradient(0, 1340, 0, 1560); gw.addColorStop(0, 'rgba(160,210,255,.9)'); gw.addColorStop(1, 'rgba(160,210,255,.5)'); ctx.fillStyle = gw; const ww = 22 * clamp(w * 3); ctx.fillRect(540 - ww / 2, 1340, ww, 220 * clamp(w * 3));
        for (let k = 0; k < 6; k++) { ctx.strokeStyle = `rgba(220,240,255,${0.5 * clamp(w * 2)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540, 1548, 30 + ((lt * 60 + k * 25) % 150), 8 + ((lt * 15 + k * 6) % 36), 0, 0, TAU); ctx.stroke(); }
        const r = rng(71); for (let i = 0; i < 30; i++) { const x = 300 + r() * 480, y = 1520 + r() * 40 - ((lt * (20 + r() * 30)) % 80) * clamp(w * 2); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 6 + r() * 12, 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill(); } }
      // the soap bar on the counter
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(220, 1640, 90, 16, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#9FE0C8'; rr(ctx, 140, 1580, 160, 60, 28); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.4)'; rr(ctx, 160, 1588, 80, 14, 7); ctx.fill();
    });
  }

  // ================================================================ scenes
  // 1. hook: close on an orange in the crate, pull back to the night kitchen; cold viruses float in on "زكام"; red card on "يمنعه"
  const VIR = [{ x: 180, y: 1090, r: 28, p: 0 }, { x: 900, y: 1080, r: 24, p: 1 }, { x: 660, y: 1160, r: 20, p: 2 }, { x: 760, y: 1440, r: 18, p: 3 }];
  function hook(lt, t) {
    const tz = at('L0:زكام') - at('L0'), tm = at('L0:يمنعه') - at('L0');
    const c = camera([{ x: 380, y: 1290, z: 2.4 }, { t: 0.6, x: 390, y: 1280, z: 2.15, ease: E.out }, { t: Math.max(1.2, tz), x: 540, y: 1220, z: 1.05 }, { t: Math.max(tz + 0.6, tm), x: 520, y: 1240, z: 1.12 }, { t: tm + 0.5, x: 400, y: 1280, z: 1.45, ease: E.out }, { t: tm + 3, x: 410, y: 1270, z: 1.5 }], lt);
    const qv = E.out(clamp((t - at('L0:زكام') + 0.2) / 0.7));
    kitchen(c, lt, { viruses: VIR.map((v, i) => ({ x: v.x + Math.sin(lt * 0.8 + i) * 30, y: v.y + Math.cos(lt * 0.7 + i) * 24 - (1 - qv) * 200, r: v.r, a: qv, p: v.p })) });
    film(lt, true); scrim(0.75);
    return rise((t - at('L0:يمنعه')) / 0.4, card(C.bad, X_ICON, 'فيتامين سي ما يمنع الزكام'), center(1500));
  }
  // 2. the study (L1–L2): 29 folders count in, the crowd fills (10,000+), then splits into two groups that get sick alike
  function studyS(lt, t) {
    const T0 = at('L1'), t29 = at('L1:29') - T0, t10 = at('L1:10') - T0, ty = at('L2:ياخذوه') - T0, tm = at('L2:مثل') - T0;
    const c = camera([{ x: 400, y: 1250, z: 1.45 }, { t: Math.max(0.8, t29 + 0.4), x: 540, y: 1280, z: 1.08 }, { t: Math.max(t29 + 1.0, t10), x: 560, y: 1300, z: 1.0 }, { t: Math.max(t10 + 0.8, ty), x: 540, y: 1330, z: 0.98 }, { t: Math.max(ty + 0.8, tm), x: 540, y: 1360, z: 1.04 }, { t: tm + 3, x: 540, y: 1370, z: 1.07 }], lt);
    const qf = clamp((t - at('L1:29') + 0.3) / 1.0), qc = clamp((t - at('L1:10') + 0.2) / 1.4), qs = clamp((t - at('L2:ياخذوه') + 0.1) / 0.8), qk = clamp((t - at('L2:يجيهم')) / 1.2);
    study(c, lt, { folders: qf, crowd: qc, split: qs, sick: qk });
    film(lt, false); scrim(0.78);
    const C2 = (x, y) => ({ x: W / 2 + (x - c.x) * c.z, y: H / 2 + (y - c.y) * c.z });
    const n29 = Math.round(29 * E.expo(clamp((t - at('L1:29') + 0.3) / 0.9))), n10 = Math.round(10000 * E.expo(clamp((t - at('L1:10') + 0.2) / 1.0)));
    const inL2 = t >= at('L2') - 0.1, pa = C2(330, 1130), pb = C2(760, 1130);
    return (!inL2 && t > at('L1:29') - 0.3 && t < at('L1:10') - 0.2 ? rise((t - at('L1:29') + 0.3) / 0.35, big(num(String(n29)), C.brand, 190) + `<div style="text-align:center;font-weight:800;font-size:52px;color:#fff;direction:rtl">تجربة</div>`, 'position:absolute;left:0;right:0;top:560px') : '')
      + (!inL2 && t >= at('L1:10') - 0.2 ? rise((t - at('L1:10') + 0.2) / 0.35, big(num('+' + n10.toLocaleString('en-US')), C.brand, 190) + `<div style="text-align:center;font-weight:800;font-size:52px;color:#fff;direction:rtl">شخص</div>`, 'position:absolute;left:0;right:0;top:560px') : '')
      + (inL2 ? label(Math.round(pa.x - 30), Math.round(Math.max(600, pa.y)), 'فيتامين سي يومياً', C.gold, (t - at('L2:ياخذوه') - 0.3) / 0.4, 'c') + label(Math.round(pb.x + 30), Math.round(Math.max(600, pb.y)), 'بدون', '#FFFFFF', (t - at('L2:ياخذوه') - 0.3) / 0.4, 'c') : '')
      + rise((t - at('L2:مثل')) / 0.4, card(C.cool, X_ICON, 'نفس الزكام تقريباً'), center(1590));
  }
  // 3. calendar (L3–L4): 7 sick days appear, 8% counts up; on "13" the clock spins 13 hours and a green slice is cut off day 7
  function calS(lt, t) {
    const T0 = at('L3'), tw = at('L4:الأسبوع') - T0, t13 = at('L4:13') - T0;
    const c = camera([{ x: 440, y: 990, z: 1.25 }, { t: Math.max(0.9, tw - 0.6), x: 548, y: 1040, z: 1.02 }, { t: Math.max(tw + 0.2, t13 - 0.3), x: 556, y: 1030, z: 1.0 }, { t: t13 + 0.6, x: 590, y: 1050, z: 1.06, ease: E.out }, { t: t13 + 3, x: 600, y: 1055, z: 1.07 }], lt);
    calendar(c, lt, { days: clamp((t - at('L3') + 0.3) / 1.0), spin: E.inout(clamp((t - at('L4:13') + 0.2) / 1.4)), cut: clamp((t - at('L4:13')) / 0.7) });
    film(lt, false); scrim(0.78);
    return (t < at('L4') ? label(540, 1330, 'يخلص أبكر شوية', C.good, (t - at('L3:أبكر')) / 0.4, 'c') : label(540, 1330, '7 أيام زكام', C.cool, (t - at('L4:الأسبوع') + 0.1) / 0.4, 'c'))
      + rise((t - at('L4:13') - 0.2) / 0.4, card(C.good, ICON.clock, num('13') + ' ساعة بس'), center(1480));
  }
  // 4. the same table at a sick night (L5): tissues everywhere, a vitamin tablet drops into a glass and fizzes; "no clear difference"
  function fizzS(lt, t) {
    const T0 = at('L5'), tt = at('L5:تاخذه') - T0, tf = at('L5:فرق') - T0;
    const c = camera([{ x: 560, y: 1480, z: 1.7 }, { t: Math.max(0.6, tt), x: 560, y: 1460, z: 1.55 }, { t: Math.max(tt + 0.8, tf - 0.2), x: 560, y: 1400, z: 1.25 }, { t: tf + 0.5, x: 520, y: 1330, z: 1.05, ease: E.out }, { t: tf + 3, x: 520, y: 1320, z: 1.0 }], lt);
    kitchen(c, lt, { mess: true, glass: clamp((t - at('L5:تاخذه') + 0.1) / 1.6) });
    film(lt, true); scrim(0.75);
    return label(540, 640, 'بعد ما يبدأ الزكام', C.heat, (t - at('L5') - 0.3) / 0.4, 'c') + rise((t - at('L5:فرق')) / 0.4, card(C.bad, X_ICON, 'ما يسوي فرق واضح'), center(1600));
  }
  // 5. twist (L6): the snowy mountain, runners on the trail, a soldiers' camp; on "للنص" the risk bar halves
  function snowS(lt, t) {
    const T0 = at('L6'), tm = at('L6:الماراثون') - T0, tj = at('L6:والجنود') - T0, tn = at('L6:للنص') - T0;
    const c = camera([{ x: 700, y: 700, z: 1.1 }, { t: Math.max(0.7, tm), x: 420, y: 1400, z: 1.45 }, { t: Math.max(tm + 0.8, tj), x: 330, y: 1300, z: 1.6 }, { t: Math.max(tj + 0.8, tn - 0.4), x: 560, y: 1150, z: 1.0 }, { t: tn + 3, x: 560, y: 1140, z: 0.96 }], lt);
    const qb = clamp((t - at('L6:للنص') + 0.5) / 1.2);
    mountain(c, lt, { bar: qb });
    film(lt, false); scrim(0.72);
    return (qb <= 0 ? label(540, 1720 - 60, 'عدائين الماراثون', C.heat, (t - at('L6:الماراثون')) / 0.4 * (t < at('L6:والجنود') ? 1 : 0), 'c') + label(540, 1660, 'جنود بالبرد القاسي', C.cool, (t - at('L6:والجنود')) / 0.4, 'c') : '')
      + (qb > 0 ? label(540, 820, 'خطر الزكام', '#FFFFFF', qb * 3, 'c') + rise((t - at('L6:للنص') - 0.1) / 0.4, card(C.good, ICON.check, 'نزل للنص'), center(1020)) : '');
  }
  // 6. the market stall (L7–L8): pan across colourful fruit and vegetables; on "أكثر" two jars fill: pepper higher than orange
  function marketS(lt, t) {
    const T0 = at('L7'), tf = at('L7:فواكه') - T0, tp = at('L8:الحلو') - T0, ta = at('L8:أكثر') - T0;
    const c = camera([{ x: 300, y: 1000, z: 1.4 }, { t: Math.max(0.8, tf + 0.3), x: 800, y: 1000, z: 1.25 }, { t: Math.max(tf + 1.2, tp - 0.2), x: 560, y: 1150, z: 0.98 }, { t: tp + 0.6, x: 820, y: 1480, z: 1.3, ease: E.out }, { t: Math.max(tp + 1.2, ta), x: 560, y: 1100, z: 1.0 }, { t: ta + 3, x: 560, y: 1080, z: 0.97 }], lt);
    const qj = clamp((t - at('L8:أكثر') + 0.3) / 1.2);
    stall(c, lt, {});
    film(lt, true);
    if (qj > 0) { dim(0.72 * clamp(qj * 2)); for (const [jx, lvl] of [[750, 0.92], [330, 0.42]]) { const jy = 690, jw = 200, jh = 300; ctx.save(); ctx.globalAlpha = clamp(qj * 3);
      ctx.fillStyle = 'rgba(255,255,255,.1)'; rr(ctx, jx - jw / 2, jy, jw, jh, 24); ctx.fill(); const lv = jh * lvl * E.inout(clamp((qj - 0.2) / 0.7));
      const gg = ctx.createLinearGradient(0, jy + jh - lv, 0, jy + jh); gg.addColorStop(0, '#FFE07A'); gg.addColorStop(1, '#FFB020'); ctx.fillStyle = gg; if (lv > 10) { rr(ctx, jx - jw / 2 + 8, jy + jh - lv, jw - 16, lv - 8, 18); ctx.fill(); } add(() => glow(jx, jy + jh - lv, 140, 'rgba(255,210,90,A)', 0.35));
      ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 5; rr(ctx, jx - jw / 2, jy, jw, jh, 24); ctx.stroke(); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = clamp(qj * 3); ctx.fillStyle = '#6E4A30'; rr(ctx, 170, 1236, 740, 22, 10); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(330, 1238, 70, 10, 0, 0, TAU); ctx.fill(); ctx.restore();
      pepper(750, 1150, 0.9 * clamp(qj * 3), '#E8402A', '#8A1A0A'); orange(330, 1160, 76 * clamp(qj * 3), 0.3); }
    scrim(0.75);
        return (qj > 0 ? label(750, 1300, 'فلفل حلو', C.good, qj * 3, 'c') + label(330, 1300, 'برتقال', C.heat, qj * 3, 'c') + label(540, 610, 'كمية فيتامين سي', C.gold, qj * 3, 'c')
      : rise((t - at('L7:فواكه') - 0.2) / 0.4, card(C.good, ICON.check, 'فواكه وخضرة ملونة'), center(620)));
  }
  // 7. bathroom (L9–L10): the vitamin bottle tips and spills on "الزايدة", stomach warning; pan down to the sink, water and soap
  function bathS(lt, t) {
    const T0 = at('L9'), tz = at('L9:الزايدة') - T0, tg = at('L9:غثيان') - T0, tw = at('L10:اغسل') - T0, tl = at('L10:تلمس') - T0;
    const c = camera([{ x: 560, y: 600, z: 1.6 }, { t: Math.max(0.7, tz), x: 520, y: 640, z: 1.3 }, { t: Math.max(tz + 0.8, tg + 0.3), x: 500, y: 680, z: 1.15 }, { t: Math.max(tg + 1.0, tw), x: 540, y: 1350, z: 1.1 }, { t: Math.max(tw + 0.8, tl), x: 520, y: 1380, z: 1.18 }, { t: tl + 3, x: 520, y: 1380, z: 1.22 }], lt);
    bath(c, lt, { tip: clamp((t - at('L9:الزايدة') + 0.3) / 0.6), spill: clamp((t - at('L9:الزايدة')) / 0.8), water: clamp((t - at('L10:اغسل') + 0.2) / 1.0) });
    film(lt, false); scrim(0.75);
    const inL10 = t >= at('L10') - 0.1;
    return (!inL10 ? rise((t - at('L9:غثيان')) / 0.4, card(C.bad, STOMACH, 'غثيان ومغص'), center(1380)) : '')
      + (inL10 ? rise((t - at('L10:اغسل')) / 0.4, card(C.water, DROP, 'اغسل إيدك'), center(1450)) + rise((t - at('L10:تلمس')) / 0.4, card(C.cool, FACE, 'قبل ما تلمس وجهك'), center(1590)) : '');
  }
  // 8. end: the kitchen table, the Kreti crate, dim to the end card
  function end(lt, t) {
    const tk = at('L11:كريتيفيا') - at('L11');
    const c = camera([{ x: 600, y: 1250, z: 1.35 }, { t: Math.max(0.8, tk * 0.5), x: 480, y: 1300, z: 1.15 }, { t: Math.max(1.4, tk), x: 420, y: 1300, z: 1.25 }, { t: tk + 3, x: 400, y: 1300, z: 1.3 }], lt);
    kitchen(c, lt, {});
    dim(clamp((t - at('L11:كريتيفيا') + 0.3) / 0.5) * 0.97); film(lt, true); scrim(0.75);
    return endCard((t - at('L11:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 400, y: 1280 }, draw: studyS },
    { from: 'L3', enter: { type: 'whipL' }, draw: calS },
    { from: 'L5', enter: { type: 'iris', x: 556, y: 760 }, draw: fizzS },
    { from: 'L6', enter: { type: 'whipU' }, draw: snowS },
    { from: 'L7', enter: { type: 'pull', x: 820, y: 1500 }, draw: marketS },
    { from: 'L9', enter: { type: 'zoom', x: 750, y: 840 }, draw: bathS },
    { from: 'L11', enter: { type: 'dip' }, draw: end }
  ];
})();
