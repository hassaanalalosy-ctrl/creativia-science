// Reel: an electric heater on a power strip is a fire risk. 12 Dec 2026 (Iraq cold wave).
// Facts: space heaters draw a high current; most extension cords and power strips are not made for it and can overheat and
// start a fire (CPSC 2026 winter release; Mass. DFS space heater safety; realtor.com via KHOU Verify). The current heats the
// wire (Joule heating), a thinner wire heats more (OpenStax College Physics). A coiled cable keeps its heat, which builds up and
// can melt the insulation (HSA Ireland cable reel alert; Brennenstuhl). Tips: plug the heater straight into the wall, keep it
// at least 3 feet (about 1 m) from curtains, bedding and furniture, turn it off when sleeping or leaving the room (CPSC; Mass.gov; PIRG).
// Owner, 12 Dec 2026: drawn only (no photos), fewer scenes. Worlds: the night room, heater on a power strip (sayyar) →
// a drawn night room where the cable runs from the heater to a drawn power strip (Kreti sticker), a current gauge →
// iris into the wire: copper core, electrons, the core heats → morph: cross-section, thin copper → none: the insulation melts →
// dip: real sparks → whipR: a coiled cable with trapped heat (thermal colours) → reveal: real hand plugs into a wall socket →
// pull: top-down room plan with a 1 m ring → whipL: real night bedroom, the heater off → zoom: end card.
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
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 180, 0, 640); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 640); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.92);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const big = (txt, col, size = 200) => `<div style="direction:rtl;font-weight:900;font-size:${size}px;line-height:1.05;color:${col};text-shadow:0 0 50px ${col}88,0 4px 16px rgba(0,0,0,.7);text-align:center">${txt}</div>`;
  const kreti = (x, y, s, a = 0.95) => { if (window.KRETI_IMG) { const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * a; ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); ctx.globalAlpha = g0; } };
  const MOON = 'M20 14 A8 8 0 1 1 10 4 A6 6 0 0 0 20 14 Z';
  const PLUG = 'M8 3 V8 M16 3 V8 M6 8 H18 V12 a6 6 0 0 1 -12 0 Z M12 18 V22';
  // heat colour ramp 0..1: dark copper → orange → yellow-white
  const heatCol = (h, a = 1) => { const r = Math.round(lerp(184, 255, clamp(h * 1.4))), g = Math.round(lerp(115, 230, clamp(h * 1.6 - 0.6))), b = Math.round(lerp(51, 170, clamp(h * 2 - 1.2))); return `rgba(${r},${g},${b},${a})`; };

  // ---------------------------------------------------------------- real footage with a camera: keys {t, x, y, z} in screen units
  // (x, y = the point the camera looks at, z = zoom). Graded towards the reel's warm night palette, film added by the scene.
  function shot(name, lt, keys, o = {}) { const c = camera(keys, lt), z = c.z;
    const px = clamp((c.x - 540) / (540 * Math.max(0.01, 1 - 1 / z)) || 0, -1, 1), py = clamp((c.y - 960) / (960 * Math.max(0.01, 1 - 1 / z)) || 0, -1, 1);
    CINE.media(name, lt, Object.assign({ zoom: z, panX: z > 1.001 ? px : 0, panY: z > 1.001 ? py : 0, filter: 'saturate(.9) contrast(1.06) brightness(.92)' }, o)); return c; }

  // ---------------------------------------------------------------- drawn world: a winter night room (wall, window, floor with a rug)
  const ROOM = layer(1800, 2600, g => {
    const wall = g.createLinearGradient(0, 0, 0, 1500); wall.addColorStop(0, '#2B2230'); wall.addColorStop(1, '#3A2E3A'); g.fillStyle = wall; g.fillRect(0, 0, 1800, 1500);
    const r = rng(5); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.025})`; g.fillRect(r() * 1800, r() * 1500, 3, 3); }
    // window with night sky and rain, curtains
    g.fillStyle = '#1A1420'; g.fillRect(180, 260, 460, 560); const sky = g.createLinearGradient(0, 280, 0, 800); sky.addColorStop(0, '#0B1330'); sky.addColorStop(1, '#1C2C52'); g.fillStyle = sky; g.fillRect(200, 280, 420, 520);
    g.strokeStyle = 'rgba(190,215,255,.28)'; g.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = 210 + r() * 400, y = 290 + r() * 480; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5, y + 26); g.stroke(); }
    g.fillStyle = '#1A1420'; g.fillRect(404, 280, 12, 520); g.fillRect(200, 534, 420, 12);
    for (const [x0, dir] of [[120, 1], [620, -1]]) { const cg = g.createLinearGradient(x0, 0, x0 + 140 * dir, 0); cg.addColorStop(0, '#7A2E4A'); cg.addColorStop(1, '#A8466A'); g.fillStyle = cg; g.beginPath(); g.moveTo(x0, 230); g.lineTo(x0 + 150 * dir, 230); g.quadraticCurveTo(x0 + 110 * dir, 700, x0 + 140 * dir, 1290); g.lineTo(x0, 1290); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 4; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x0 + 36 * k * dir, 240); g.lineTo(x0 + 34 * k * dir, 1280); g.stroke(); } }
    g.fillStyle = '#5A4A3A'; g.fillRect(90, 218, 700, 18);
    // skirting, wall socket at the right
    g.fillStyle = '#4A3A40'; g.fillRect(0, 1440, 1800, 60);
    g.fillStyle = '#EDE6DA'; rr(g, 1330, 1250, 110, 150, 14); g.fill(); g.fillStyle = '#BDB4A6'; g.beginPath(); g.arc(1385, 1325, 36, 0, TAU); g.fill(); g.fillStyle = '#3A3230'; g.beginPath(); g.arc(1370, 1325, 7, 0, TAU); g.arc(1400, 1325, 7, 0, TAU); g.fill();
    // floor and rug (zooliya)
    const fl = g.createLinearGradient(0, 1500, 0, 2600); fl.addColorStop(0, '#4E3C30'); fl.addColorStop(1, '#2C211A'); g.fillStyle = fl; g.fillRect(0, 1500, 1800, 1100);
    g.fillStyle = '#7E2A2A'; g.beginPath(); g.moveTo(120, 1640); g.lineTo(1500, 1640); g.lineTo(1700, 2400); g.lineTo(-80, 2400); g.closePath(); g.fill();
    g.strokeStyle = '#D9A44A'; g.lineWidth = 10; g.beginPath(); g.moveTo(170, 1680); g.lineTo(1450, 1680); g.lineTo(1620, 2340); g.lineTo(-20, 2340); g.closePath(); g.stroke();
    g.strokeStyle = 'rgba(217,164,74,.5)'; g.lineWidth = 5; for (let k = 0; k < 6; k++) { const y = 1760 + k * 100; g.beginPath(); g.moveTo(200 - k * 30, y); g.lineTo(1400 + k * 35, y); g.stroke(); }
  });
  function heaterDrawn(x, y, s, on, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 250, 190, 26, 0, 0, TAU); ctx.fill(); // contact shadow
    const bg = ctx.createLinearGradient(-160, 0, 160, 0); bg.addColorStop(0, '#CFCAC2'); bg.addColorStop(0.6, '#EEEAE3'); bg.addColorStop(1, '#A9A39A'); ctx.fillStyle = bg; rr(ctx, -160, -220, 320, 450, 40); ctx.fill();
    ctx.fillStyle = '#2A2224'; rr(ctx, -125, -170, 250, 300, 20); ctx.fill();
    for (let k = 0; k < 3; k++) { const yy = -120 + k * 100, fl = 0.85 + 0.15 * Math.sin(lt * 9 + k); ctx.strokeStyle = on > 0 ? heatCol(on * fl) : '#6A5A50'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-100, yy); ctx.lineTo(100, yy); ctx.stroke(); if (on > 0) add(() => glow(0, yy, 200, 'rgba(255,140,60,A)', 0.35 * on * fl)); }
    ctx.strokeStyle = 'rgba(200,190,180,.7)'; ctx.lineWidth = 5; for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(k * 28, -170); ctx.lineTo(k * 28, 130); ctx.stroke(); } // the grill
    ctx.fillStyle = '#8A8278'; rr(ctx, -150, 226, 90, 24, 10); ctx.fill(); rr(ctx, 60, 226, 90, 24, 10); ctx.fill(); // feet
    ctx.fillStyle = on > 0 ? '#FF6A3D' : '#5A4A44'; ctx.beginPath(); ctx.arc(110, 180, 12, 0, TAU); ctx.fill();
    ctx.restore(); }
  // the power strip (drawn), with the Kreti sticker, 4 sockets; heater plug in socket 0
  function strip(x, y, s, hot, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 70, 360, 20, 0, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, '#F6F3EE'); g.addColorStop(1, '#C9C2B8'); ctx.fillStyle = g; rr(ctx, -340, -60, 680, 120, 36); ctx.fill();
    for (let k = 0; k < 4; k++) { const sx = -230 + k * 140; ctx.fillStyle = '#DAD3C8'; ctx.beginPath(); ctx.arc(sx, 0, 40, 0, TAU); ctx.fill(); ctx.fillStyle = '#3A3230'; ctx.beginPath(); ctx.arc(sx - 13, 0, 7, 0, TAU); ctx.arc(sx + 13, 0, 7, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#E04848'; rr(ctx, 260, -26, 52, 52, 12); ctx.fill(); // switch
    kreti(150, -92, 70, 0.95); // the Kreti sticker on the strip's top edge
    if (hot > 0) { add(() => glow(-230, 0, 190, 'rgba(255,110,50,A)', 0.55 * hot)); ctx.fillStyle = `rgba(80,40,20,${0.5 * hot})`; ctx.beginPath(); ctx.ellipse(-230, -42, 60 * hot, 16 * hot, 0, 0, TAU); ctx.fill(); }
    // the heater plug in socket 0, its thick cable going up-left
    ctx.fillStyle = '#2E2A2C'; rr(ctx, -280, -70, 100, 120, 20); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-270, -60, 30, 90);
    ctx.restore(); }
  function room(c, lt, o = {}) {
    ctx.fillStyle = '#120E14'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(ROOM, -420, -400);
      add(() => glow(560, 1350, 900, 'rgba(255,150,70,A)', 0.28 * (o.heat === undefined ? 1 : o.heat)));
      heaterDrawn(560, 1450, 1.0, o.heat === undefined ? 1 : o.heat, lt);
      const hot = o.cableHot || 0; ctx.lineCap = 'round';
      if (o.wall) { // the plug travels from the sayyar up to the wall socket (layer 1385,1325 → world 965,925)
        const q = clamp(o.wall), P = bez([853, 1790], [1060, 1600], [1010, 1150], [965, 930], E.inout(q));
        if (q < 1) { ctx.save(); ctx.globalAlpha = 1 - q; strip(980, 1830, 0.55, 0, lt); ctx.restore(); }
        ctx.strokeStyle = '#1C1A1C'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(700, 1600); ctx.bezierCurveTo(820, 1660, P[0] + 40, P[1] + 380 * (1 - q) + 260 * q, P[0], P[1] + 40); ctx.stroke();
        ctx.fillStyle = '#2E2A2C'; rr(ctx, P[0] - 30, P[1] - 40, 60, 80, 14); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(P[0] - 23, P[1] - 32, 16, 60);
        if (q > 0.9) { const k = clamp((q - 0.9) / 0.1); ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = C.good; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(1050, 870); ctx.lineTo(1075, 898); ctx.lineTo(1120, 840); ctx.stroke(); add(() => glow(1085, 870, 90, 'rgba(124,242,154,A)', 0.4 * k)); ctx.restore(); }
        return; }
      // cable from the heater's back to the strip on the floor
      ctx.strokeStyle = '#1C1A1C'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(700, 1600); ctx.bezierCurveTo(760, 1720, 800, 1650, 850, 1790); ctx.stroke();
      if (hot > 0) { ctx.strokeStyle = heatCol(hot, 0.85); ctx.lineWidth = 8; ctx.stroke(); add(() => glow(780, 1700, 160, 'rgba(255,110,50,A)', 0.4 * hot)); }
      if (o.flow) { const N = 12; for (let i = 0; i < N; i++) { const u = ((i / N + lt * 0.55 * o.flow) % 1); const p = bez([700, 1600], [760, 1720], [800, 1650], [850, 1790], u); add(() => glow(p[0], p[1], 26, 'rgba(160,230,255,A)', 0.9)); ctx.fillStyle = '#E8FBFF'; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, TAU); ctx.fill(); } }
      strip(980, 1830, 0.55, hot, lt);
    });
  }
  const bez = (a, b, c2, d, u) => { const v = 1 - u; return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c2[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c2[1] + u * u * u * d[1]]; };

  // ---------------------------------------------------------------- drawn world: inside the wire (a cut-away cable lying across the screen)
  // st: heat 0..1 (the copper glows), thin 0..1 (copper narrows), melt 0..1 (insulation sags and drips), flow (electron speed)
  const ATOMS = (() => { const out = []; for (let row = 0; row < 7; row++) for (let col = 0; col < 30; col++) out.push({ x: -560 + col * 90 + (row % 2) * 45, y: (row + 0.5) / 7, p: row * 1.7 + col * 0.9 }); return out; })();
  const ELEC = (() => { const r = rng(13), out = []; for (let i = 0; i < 90; i++) out.push({ x: r() * 2400, y: r(), s: 0.7 + r() * 0.6 }); return out; })();
  function wire(c, lt, st = {}) {
    const bgc = ctx.createLinearGradient(0, 0, 0, H); bgc.addColorStop(0, '#0C0A12'); bgc.addColorStop(1, '#1A1020'); ctx.fillStyle = bgc; ctx.fillRect(0, 0, W, H);
    const heat = st.heat || 0, thin = st.thin || 0, melt = st.melt || 0, cy = 980, Ri = 330, Rc = lerp(210, 110, thin), X0 = 40;
    withCam(c, () => {
      add(() => glow(540, cy, 1100, 'rgba(255,110,40,A)', 0.35 * heat));
      // floor under the cable with its contact shadow
      const fl = ctx.createLinearGradient(0, cy + Ri, 0, cy + Ri + 700); fl.addColorStop(0, '#2A1E22'); fl.addColorStop(1, '#120C10'); ctx.fillStyle = fl; ctx.fillRect(-800, cy + Ri - 10, 2700, 900);
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(800, cy + Ri + 30, 1300, 50, 0, 0, TAU); ctx.fill();
      // insulation (PVC) tube from the cut end X0 to the right
      ctx.fillStyle = '#D8D2C8'; ctx.fillRect(X0, cy - Ri, 2000, 2 * Ri);
      const ig = ctx.createLinearGradient(0, cy - Ri, 0, cy + Ri); ig.addColorStop(0, 'rgba(255,255,255,.5)'); ig.addColorStop(0.5, 'rgba(0,0,0,0)'); ig.addColorStop(1, 'rgba(0,0,0,.35)'); ctx.fillStyle = ig; ctx.fillRect(X0, cy - Ri, 2000, 2 * Ri);
      if (melt > 0) { ctx.fillStyle = `rgba(90,60,40,${0.7 * melt})`; ctx.fillRect(X0, cy - Ri, 2000, 2 * Ri); const r = rng(77); for (let i = 0; i < 12; i++) { const x = 160 + r() * 1300, L = (60 + r() * 100) * melt + Math.sin(lt * 2 + i) * 6; ctx.fillStyle = `rgba(200,180,150,${0.95 * melt})`; ctx.beginPath(); ctx.moveTo(x - 26, cy + Ri - 4); ctx.quadraticCurveTo(x, cy + Ri + L * 1.2, x + 26, cy + Ri - 4); ctx.fill(); }
        const r2 = rng(78); for (let i = 0; i < 8; i++) { const x = 200 + r2() * 1200, y = cy - Ri - ((lt * 90 + r2() * 500) % 500); ctx.fillStyle = `rgba(120,110,110,${0.25 * melt})`; ctx.beginPath(); ctx.arc(x + Math.sin(lt + i) * 30, y, 40 + r2() * 40, 0, TAU); ctx.fill(); } } // smoke
      // the cut window into the core
      ctx.fillStyle = '#16121A'; ctx.fillRect(X0 + 120, cy - Ri + 50, 2000, 2 * Ri - 100);
      // copper core
      const cg = ctx.createLinearGradient(0, cy - Rc, 0, cy + Rc); cg.addColorStop(0, heat > 0.05 ? heatCol(Math.min(1, heat + 0.15)) : '#E8A066'); cg.addColorStop(0.5, heat > 0.05 ? heatCol(heat) : '#C57A3E'); cg.addColorStop(1, '#7A4220'); ctx.fillStyle = cg; ctx.fillRect(X0 - 60, cy - Rc, 2100, 2 * Rc);
      // copper atoms on a lattice, vibrating more when hot
      for (const a of ATOMS) { if (a.x < X0 - 50) continue; const j = (1.5 + 10 * heat) * Math.sin(lt * (8 + 20 * heat) + a.p), y = cy - Rc + 16 + a.y * (2 * Rc - 32); ctx.fillStyle = heat > 0.3 ? heatCol(Math.min(1, heat + 0.2)) : '#9A5A2A'; ctx.beginPath(); ctx.arc(a.x + j, y + j * 0.6, lerp(12, 8, thin), 0, TAU); ctx.fill(); }
      // electrons: small cyan streaks along the flow
      const fl2 = st.flow === undefined ? 1 : st.flow; ctx.lineCap = 'round'; for (const e of ELEC) { const x = ((e.x + lt * 520 * fl2 * e.s) % 2200) + X0 - 60, y = cy - Rc + 12 + e.y * (2 * Rc - 24); ctx.strokeStyle = 'rgba(160,240,255,.95)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 18, y); ctx.lineTo(x, y); ctx.stroke(); }
      // the cut end: copper face (ellipse) and insulation cap
      ctx.fillStyle = '#C9C2B6'; ctx.beginPath(); ctx.ellipse(X0, cy, 60, Ri, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#1C1820'; ctx.beginPath(); ctx.ellipse(X0, cy, 48, Ri - 40, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = heat > 0.05 ? heatCol(heat) : '#D08A4E'; ctx.beginPath(); ctx.ellipse(X0 - 60, cy, 34, Rc, 0, 0, TAU); ctx.fill();
      if (heat > 0.2) { const r = rng(88); for (let i = 0; i < 20; i++) { const x = 100 + r() * 1400, y = cy - Ri - ((lt * 120 + r() * 500) % 500); add(() => glow(x, y, 60, 'rgba(255,140,60,A)', 0.2 * heat)); } }
    });
  }
  function section(x, y, R, rc, heat, lt) { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.arc(x + 10, y + 16, R, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E3DDD2'; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill(); ctx.fillStyle = '#1C1820'; ctx.beginPath(); ctx.arc(x, y, R * 0.8, 0, TAU); ctx.fill();
    const r = rng(3); ctx.fillStyle = heat > 0.05 ? heatCol(heat) : '#D08A4E'; for (let i = 0; i < 40; i++) { const a = r() * TAU, d = Math.sqrt(r()) * (rc - 9); ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 9, 0, TAU); ctx.fill(); }
    ctx.beginPath(); ctx.arc(x, y, rc, 0, TAU); ctx.strokeStyle = heat > 0.05 ? heatCol(heat) : '#D08A4E'; ctx.lineWidth = 6; ctx.stroke();
    if (heat > 0.05) add(() => glow(x, y, rc * 2.6, 'rgba(255,110,40,A)', 0.6 * heat * (0.85 + 0.15 * Math.sin(lt * 7)))); }

  // ---------------------------------------------------------------- drawn world: the coiled cable reel (thermal view)
  function reel(c, lt, st = {}) {
    ctx.fillStyle = '#0B0A10'; ctx.fillRect(0, 0, W, H);
    const th = st.thermal || 0, trap = st.trap || 0;
    withCam(c, () => {
      const fl = ctx.createLinearGradient(0, 1460, 0, 2100); fl.addColorStop(0, '#2A2228'); fl.addColorStop(1, '#141016'); ctx.fillStyle = fl; ctx.fillRect(-400, 1460, 1900, 800);
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(560, 1515, 430, 46, 0, 0, TAU); ctx.fill();
      // stand legs and carry handle (orange plastic), back flange offset for depth
      ctx.strokeStyle = '#B85A18'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(300, 1500); ctx.lineTo(540, 1080); ctx.lineTo(780, 1500); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(380, 640); ctx.quadraticCurveTo(540, 560, 700, 640); ctx.stroke();
      ctx.fillStyle = '#8E4210'; ctx.beginPath(); ctx.arc(590, 1070, 420, 0, TAU); ctx.fill();
      ctx.fillStyle = '#D86A1E'; ctx.beginPath(); ctx.arc(540, 1080, 420, 0, TAU); ctx.fill(); ctx.fillStyle = '#A84E14'; ctx.beginPath(); ctx.arc(540, 1080, 400, 0, TAU); ctx.fill();
      for (let k = 0; k < 16; k++) { const R = 120 + k * 17, hk = th * clamp(1 - k / 18 + 0.25) * (0.9 + 0.1 * Math.sin(lt * 5 + k)); ctx.strokeStyle = th > 0.02 ? thermal(hk) : (k % 2 ? '#1E1C20' : '#2A282C'); ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(540, 1080, R, 0, TAU); ctx.stroke(); }
      ctx.fillStyle = '#E8E0D4'; ctx.beginPath(); ctx.arc(540, 1080, 100, 0, TAU); ctx.fill();
      kreti(540, 1080, 120, 0.95);
      // the cable that left the reel stays dark (cool) on the floor, then leaves the frame downwards
      ctx.strokeStyle = '#26232A'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(900, 1200); ctx.quadraticCurveTo(940, 1480, 870, 1700); ctx.stroke(); ctx.fillStyle = '#2E2A2C'; rr(ctx, 845, 1690, 50, 70, 12); ctx.fill();
      if (trap > 0) { const r = rng(41); for (let i = 0; i < 30; i++) { const a = r() * TAU, R0 = 140 + r() * 240, ph = (lt * (0.6 + r() * 0.5) + r()) % 1, R = R0 + Math.sin(ph * Math.PI) * 34; const x = 540 + Math.cos(a) * R, y = 1080 + Math.sin(a) * R; add(() => glow(x, y, 34, 'rgba(255,150,60,A)', 0.55 * trap)); } }
      if (th > 0.02) add(() => glow(540, 1080, 520, 'rgba(255,80,30,A)', 0.3 * th));
    });
  }
  const thermal = h => { const stops = [[0, [30, 20, 120]], [0.35, [160, 30, 160]], [0.6, [255, 80, 40]], [0.85, [255, 190, 40]], [1, [255, 250, 210]]]; h = clamp(h); for (let i = 1; i < stops.length; i++) if (h <= stops[i][0]) { const [a, ca] = stops[i - 1], [b, cb] = stops[i], u = (h - a) / (b - a); return `rgb(${ca.map((v, j) => Math.round(lerp(v, cb[j], u))).join(',')})`; } return 'rgb(255,250,210)'; };

  // ---------------------------------------------------------------- drawn world: the room plan from above (1 m around the heater)
  function plan(c, lt, st = {}) {
    ctx.fillStyle = '#16121A'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.fillStyle = '#3A3036'; ctx.fillRect(-300, 300, 1700, 1700); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 3; for (let x = -300; x < 1400; x += 120) { ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 2000); ctx.stroke(); } for (let y = 300; y < 2000; y += 120) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(1400, y); ctx.stroke(); }
      ctx.fillStyle = '#5A4A50'; ctx.fillRect(-300, 560, 1700, 50); ctx.fillStyle = '#A8466A'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(40 + k * 44, 640, 26, 30, 0, 0, TAU); ctx.fill(); }
      // wall socket on the top wall and the heater's cable going straight to it
      ctx.fillStyle = '#EDE6DA'; rr(ctx, 680, 598, 70, 34, 8); ctx.fill(); ctx.strokeStyle = '#1C1A1C'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(560, 1020); ctx.quadraticCurveTo(600, 800, 715, 630); ctx.stroke();
      // bed with a blanket (right)
      ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, 910, 720, 270, 560, 30); ctx.fill(); ctx.fillStyle = '#E9E2D6'; rr(ctx, 900, 700, 270, 560, 30); ctx.fill(); ctx.fillStyle = '#4A7AB8'; rr(ctx, 900, 900, 270, 360, 30); ctx.fill(); ctx.fillStyle = '#F7F2EA'; rr(ctx, 930, 720, 210, 100, 40); ctx.fill();
      // the heater from above: grill bars, a warm glow cone on the floor in front
      const on = st.on === undefined ? 1 : st.on; if (on > 0) add(() => { const g = ctx.createRadialGradient(540, 1140, 10, 540, 1260, 260); g.addColorStop(0, `rgba(255,150,70,${0.45 * on})`); g.addColorStop(1, 'rgba(255,150,70,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(460, 1140); ctx.lineTo(620, 1140); ctx.lineTo(760, 1400); ctx.lineTo(320, 1400); ctx.closePath(); ctx.fill(); });
      ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, 450, 1030, 200, 120, 24); ctx.fill(); ctx.fillStyle = '#D8D2C8'; rr(ctx, 440, 1020, 200, 120, 24); ctx.fill();
      ctx.strokeStyle = '#8A8278'; ctx.lineWidth = 5; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(468 + k * 24, 1036); ctx.lineTo(468 + k * 24, 1106); ctx.stroke(); }
      ctx.fillStyle = on > 0 ? heatCol(0.6 * on) : '#5A4A44'; rr(ctx, 460, 1114, 160, 16, 8); ctx.fill();
      const q = st.ring || 0; if (q > 0) { const R = 340; ctx.save(); ctx.setLineDash([26, 18]); ctx.lineDashOffset = -lt * 40; ctx.strokeStyle = C.good; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(540, 1080, R, -Math.PI / 2, -Math.PI / 2 + TAU * E.inout(q)); ctx.stroke(); ctx.restore(); ctx.fillStyle = `rgba(124,242,154,${0.08 * q})`; ctx.beginPath(); ctx.arc(540, 1080, R * E.out(q), 0, TAU); ctx.fill();
        ctx.strokeStyle = `rgba(124,242,154,${q})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(650, 1080); ctx.lineTo(650 + (R - 110) * E.out(q), 1080); ctx.stroke(); }
    });
  }
  // ================================================================ scenes (owner, 12 Dec 2026: drawn only, no photos; fewer scenes)
  // 1. hook: close on the power strip (sayyar) glowing hot under the heater's plug, pull back to the night room; red pulse on "حريق"
  function hook(lt, t) {
    const tk = at('L0:حريق') - at('L0'), tq = at('L1:المشكلة') - at('L0');
    const c = camera([{ x: 960, y: 1790, z: 2.3 }, { t: 0.7, x: 950, y: 1770, z: 2.0, ease: E.out }, { t: Math.max(1.3, tk - 0.4), x: 760, y: 1500, z: 1.15 }, { t: tk + 0.5, x: 860, y: 1700, z: 1.6, ease: E.out }, { t: Math.max(tk + 1.2, tq), x: 700, y: 1320, z: 1.0 }, { t: tq + 2.5, x: 680, y: 1300, z: 0.98 }], lt);
    const qk = clamp((t - at('L0:حريق')) / 0.4), pulse = qk * (0.6 + 0.4 * Math.sin(lt * 9));
    room(c, lt, { heat: 1, flow: 0.6, cableHot: 0.35 + 0.4 * pulse });
    if (qk > 0) withCam(c, () => add(() => glow(870, 1810, 260, 'rgba(255,93,108,A)', 0.45 * pulse)));
    film(lt, true); scrim(0.75);
    const out = t > at('L1') + 0.2 ? clamp(1 - (t - at('L1') - 0.2) / 0.3) : 1;
    return (out > 0 ? rise(Math.min(qk, out), card(C.bad, ICON.warn, 'خطر حريق'), center(1560)) : '') + rise((t - at('L1:المشكلة')) / 0.4, big('؟', C.heat, 200), 'position:absolute;left:720px;width:220px;top:720px');
  }
  // 2. the same room: current dots run, the gauge climbs to red on "عالي", the cable heats on "يسخن"
  function current(lt, t) {
    const T0 = at('L2'), ta = at('L2:تسحب') - T0, th = at('L2:عالي') - T0, ty = at('L2:يسخن') - T0;
    const c = camera([{ x: 560, y: 1350, z: 2.0 }, { t: Math.max(0.7, ta), x: 700, y: 1400, z: 1.25 }, { t: Math.max(ta + 0.6, th), x: 720, y: 1300, z: 1.0 }, { t: Math.max(th + 0.6, ty), x: 760, y: 1560, z: 1.2 }, { t: ty + 2.4, x: 780, y: 1560, z: 1.3 }], lt);
    const qy = E.inout(clamp((t - at('L2:يسخن') + 0.1) / 1.0));
    room(c, lt, { heat: 1, flow: clamp((t - at('L2:تسحب') + 0.2) / 0.5) * (1 + 1.5 * clamp((t - at('L2:عالي')) / 0.6)), cableHot: 0.7 * qy });
    film(lt, true); scrim(0.75);
    const q = E.out(clamp((t - at('L2:تسحب') + 0.2) / 0.5)) * (1 - clamp((t - at('L2:يسخن') - 0.2) / 0.4)), v = E.inout(clamp((t - at('L2:عالي') + 0.3) / 0.9));
    if (q > 0.01) { const gx = 800, gy = 820, R = 140 * (0.85 + 0.15 * E.back(q)); ctx.save(); ctx.globalAlpha = clamp(q * 3);
      ctx.fillStyle = 'rgba(8,8,14,.9)'; ctx.beginPath(); ctx.arc(gx, gy, R + 36, Math.PI, 0); ctx.lineTo(gx + R + 36, gy + 46); ctx.lineTo(gx - R - 36, gy + 46); ctx.closePath(); ctx.fill();
      ctx.lineWidth = 24; for (const [a0, a1, col] of [[0, 0.5, C.good], [0.5, 0.75, C.heat], [0.75, 1, C.bad]]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(gx, gy, R, Math.PI + a0 * Math.PI, Math.PI + a1 * Math.PI); ctx.stroke(); }
      const a = Math.PI + Math.PI * lerp(0.12, 0.93, v) + Math.sin(lt * 23) * 0.015 * v; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(a) * (R - 26), gy + Math.sin(a) * (R - 26)); ctx.stroke(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(gx, gy, 14, 0, TAU); ctx.fill();
      ctx.restore(); }
    return label(800, 930, 'تيار عالي', C.heat, Math.min((t - at('L2:عالي')) / 0.4, 1 - clamp((t - at('L2:يسخن') - 0.2) / 0.3) * 1.01), 'c') + label(540, 1650, 'السلك يسخن', C.heat, (t - at('L2:يسخن') - 0.3) / 0.4, 'c');
  }
  // 3. inside the sayyar's cable: copper lattice, electrons crowd; "ما يتحمل" card
  function inside(lt, t) {
    const T0 = at('L3'), tt = at('L3:يتحمل') - T0, qh = E.inout(clamp((t - at('L3:يتحمل') + 0.2) / 1.2));
    const c = camera([{ x: 300, y: 980, z: 1.6 }, { t: Math.max(0.8, tt - 0.4), x: 480, y: 1000, z: 1.1 }, { t: tt + 0.5, x: 560, y: 980, z: 1.25, ease: E.out }, { t: tt + 2.6, x: 640, y: 980, z: 1.3 }], lt);
    wire(c, lt, { heat: 0.4 * qh, flow: 1.2 + 1.2 * qh });
    film(lt, false); scrim(0.75);
    return label(540, 1480, 'سلك نحاس', C.gold, (t - at('L3') - 0.3) / 0.4, 'c') + rise((t - at('L3:يتحمل')) / 0.4, card(C.bad, ICON.bolt, 'ما يتحمل تيار الصوبة'), center(1600));
  }
  // 4. along the wire (L4–L6): the core narrows and glows on "يسخن", the insulation melts on "يذوب", a spark on "شرارة", flames on "حريق"
  const FLAMES = (() => { const r = rng(91), out = []; for (let i = 0; i < 9; i++) out.push({ x: 180 + i * 150 + r() * 60, h: 110 + r() * 110, p: r() * TAU }); return out; })();
  function melt(lt, t) {
    const T0 = at('L4'), th = at('L4:يسخن') - T0, ty = at('L5:يذوب') - T0, ts = at('L6:شرارة') - T0;
    const qt = E.inout(clamp((t - at('L4') - 0.1) / 0.8)), qh = E.inout(clamp((t - at('L4:يسخن') + 0.2) / 1.0)), qm = E.inout(clamp((t - at('L5:يذوب') + 0.2) / 1.6)), qs = clamp((t - at('L6:شرارة')) / 0.12), qf = E.out(clamp((t - at('L6:حريق') + 0.1) / 0.8));
    const c = camera([{ x: 640, y: 980, z: 1.3 }, { t: Math.max(0.6, th), x: 520, y: 970, z: 1.1 }, { t: Math.max(th + 0.6, ty), x: 460, y: 990, z: 1.2 }, { t: Math.max(ty + 0.6, ts - 0.2), x: 600, y: 900, z: 0.92, ease: E.out }, { t: ts + 0.3, x: 560, y: 900, z: 0.95, ease: E.out }, { t: ts + 3, x: 540, y: 900, z: 0.96 }], lt);
    wire(c, lt, { thin: qt, heat: 0.3 + 0.45 * qh + 0.2 * qm, melt: qm, flow: 1.6 });
    withCam(c, () => {
      if (qs > 0) { const k = (t - at('L6:شرارة')), r = rng(7); for (let i = 0; i < 46; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.6, sp = 300 + r() * 700, d = Math.min(1, k * 1.3) * sp, x = 640 + Math.cos(a) * d, y = 650 + Math.sin(a) * d + 300 * k * k; if (k > 1.2) break; ctx.strokeStyle = `rgba(255,${200 + Math.round(r() * 55)},120,${Math.max(0, 1 - k)})`; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(a) * 40, y - Math.sin(a) * 40); ctx.stroke(); }
        add(() => glow(640, 650, 420, 'rgba(255,230,180,A)', 0.9 * Math.max(0, 1 - k * 1.6))); }
      if (qf > 0) for (const f of FLAMES) { const h = f.h * qf * (0.85 + 0.15 * Math.sin(lt * 9 + f.p)), y0 = 650; const g = ctx.createLinearGradient(0, y0, 0, y0 - h); g.addColorStop(0, 'rgba(255,90,30,.95)'); g.addColorStop(0.6, 'rgba(255,170,50,.8)'); g.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(f.x - 60, y0); ctx.quadraticCurveTo(f.x - 50 + Math.sin(lt * 7 + f.p) * 18, y0 - h * 0.6, f.x + Math.sin(lt * 5 + f.p) * 26, y0 - h); ctx.quadraticCurveTo(f.x + 50 + Math.sin(lt * 6 + f.p) * 18, y0 - h * 0.6, f.x + 60, y0); ctx.closePath(); ctx.fill(); add(() => glow(f.x, y0 - h * 0.3, h * 0.8, 'rgba(255,120,40,A)', 0.3 * qf)); }
    });
    if (qs > 0) { const fl = Math.max(0, 1 - (t - at('L6:شرارة')) / 0.5); ctx.fillStyle = `rgba(255,245,230,${0.4 * fl})`; ctx.fillRect(0, 0, W, H); }
    film(lt, true); scrim(0.75);
    const lab = t < at('L5:يذوب') ? label(540, 1690, 'سلك رفيع', C.bad, (t - at('L4') - 0.3) / 0.4, 'c') : t < at('L6:حريق') ? label(540, 1690, 'البلاستيك يذوب', C.bad, (t - at('L5:يذوب')) / 0.4, 'c') : '';
    return lab + rise((t - at('L6:حريق')) / 0.4, card(C.bad, ICON.warn, 'خطر حريق'), center(1580));
  }
  // 5. the coiled cable reel: normal first, thermal on "الملفوف"; heat bubbles bounce back inside on "تنحبس"
  function coil(lt, t) {
    const T0 = at('L7'), tm = at('L7:الملفوف') - T0, tb = at('L7:تنحبس') - T0, qt = E.inout(clamp((t - at('L7:الملفوف') + 0.1) / 1.2)), qb = E.out(clamp((t - at('L7:تنحبس')) / 0.8));
    const c = camera([{ x: 820, y: 1400, z: 1.7 }, { t: Math.max(0.7, tm), x: 560, y: 1120, z: 0.95 }, { t: Math.max(tm + 0.6, tb), x: 560, y: 1100, z: 1.0 }, { t: tb + 0.6, x: 560, y: 1070, z: 1.08, ease: E.out }, { t: tb + 3, x: 560, y: 1060, z: 1.05 }], lt);
    reel(c, lt, { thermal: qt, trap: qb });
    film(lt, false); scrim(0.78);
    return label(540, 1690, 'الحرارة محبوسة', C.heat, (t - at('L7:تنحبس')) / 0.4, 'c') + (t < at('L7:تنحبس') ? label(540, 1690, 'سلك ملفوف', C.bad, (t - at('L7:الملفوف')) / 0.4, 'c') : '');
  }
  // 6. back in the room: the plug moves from the sayyar to the wall socket (check) on "الحايط"
  function wall(lt, t) {
    const T0 = at('L8'), tw = at('L8:الحايط') - T0, qw = E.inout(clamp((t - at('L8:الحايط') + 0.5) / 0.8));
    const c = camera([{ x: 700, y: 1500, z: 1.0 }, { t: Math.max(0.7, tw - 0.3), x: 860, y: 1250, z: 1.2 }, { t: tw + 0.6, x: 720, y: 1260, z: 1.02, ease: E.out }, { t: tw + 3, x: 700, y: 1250, z: 1.0 }], lt);
    room(c, lt, qw > 0.02 ? { heat: 1, flow: 0, wall: qw } : { heat: 1, flow: 0.5 });
    film(lt, true); scrim(0.75);
    return rise((t - at('L8:مباشرة')) / 0.4, card(C.good, ICON.check, 'على الحايط مباشرة'), center(1460)) + rise((t - at('L8:سيار')) / 0.4, card(C.bad, 'M6 6 L18 18 M18 6 L6 18', 'بلا سيار كهرباء'), center(1590));
  }
  // 7. the room plan from above (L9–L10): the 1 m ring draws on; on "وطفيها" the heater goes dark
  function meter(lt, t) {
    const T0 = at('L9'), tm = at('L9:متر') - T0, qr = clamp((t - at('L9:متر') + 0.2) / 1.0), on = 1 - clamp((t - at('L10:وطفيها') - 0.1) / 0.5), tf = at('L10:وطفيها') - T0;
    const c = camera([{ x: 540, y: 1080, z: 1.9 }, { t: Math.max(0.7, tm - 0.1), x: 540, y: 1080, z: 1.15 }, { t: tm + 1.2, x: 600, y: 1120, z: 0.92 }, { t: Math.max(tm + 1.8, tf - 0.2), x: 620, y: 1140, z: 0.88 }, { t: tf + 0.6, x: 560, y: 1090, z: 0.98, ease: E.out }, { t: tf + 3.5, x: 550, y: 1080, z: 1.0 }], lt);
    plan(c, lt, { ring: qr, on });
    if (on < 1) dim(0.35 * (1 - on));
    film(lt, true); scrim(0.75);
    const C2 = (x, y) => ({ x: W / 2 + (x - c.x) * c.z, y: H / 2 + (y - c.y) * c.z });
    const pc = C2(240, 730), pb = C2(1035, 1330), pr = C2(540, 1490), tl = t < at('L10');
    return (tl ? rise((t - at('L9:متر') + 0.1) / 0.35, big(num('1') + ' م', C.good, 100), `position:absolute;left:${Math.round(pr.x - 120)}px;width:240px;top:${Math.round(pr.y - 10)}px`)
      + label(Math.round(pc.x), Math.round(pc.y), 'الستارة', '#FFFFFF', (t - at('L9:الستارة')) / 0.4, 'c') + label(Math.round(pb.x), Math.round(pb.y), 'البطانية', '#FFFFFF', (t - at('L9:والبطانية')) / 0.4, 'c') : '')
      + rise((t - at('L10:وطفيها')) / 0.4, card(C.good, MOON, 'طفيها قبل النوم'), center(1440)) + rise((t - at('L10:تطلع')) / 0.4, card(C.good, PLUG, 'وإذا طلعت من الغرفة'), center(1590));
  }
  // 8. end: the room, the heater plugged straight into the wall (check), dim to the end card
  function end(lt, t) {
    const tk = at('L11:كريتيفيا') - at('L11');
    const c = camera([{ x: 760, y: 1150, z: 1.4 }, { t: Math.max(0.8, tk * 0.5), x: 700, y: 1250, z: 1.1 }, { t: Math.max(1.4, tk), x: 600, y: 1250, z: 0.95 }, { t: tk + 3, x: 580, y: 1230, z: 0.9 }], lt);
    room(c, lt, { heat: 1, flow: 0, wall: 1 });
    dim(clamp((t - at('L11:كريتيفيا') + 0.3) / 0.5) * 0.97); film(lt, true); scrim(0.75);
    return endCard((t - at('L11:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L2', enter: { type: 'cut' }, draw: current },
    { from: 'L3', enter: { type: 'iris', x: 540, y: 1140 }, draw: inside },
    { from: 'L4', enter: { type: 'none' }, draw: melt },
    { from: 'L7', enter: { type: 'whipR' }, draw: coil },
    { from: 'L8', enter: { type: 'reveal', x: 540, y: 1000, color: 'rgba(124,242,154,A)' }, draw: wall },
    { from: 'L9', enter: { type: 'zoom', x: 820, y: 1100 }, draw: meter },
    { from: 'L11', enter: { type: 'dip' }, draw: end }
  ];
})();
