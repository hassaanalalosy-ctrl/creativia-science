// Reel: why we get sick more in winter. The cold itself does not make you sick: viruses do. 3 reasons: people gather indoors with
// the windows shut; cold air cools the inside of the nose by about 5 °C and its virus-catching bubbles (extracellular vesicles)
// drop by about 40% (Bleier et al., J Allergy Clin Immunol 2022: HMS, Mass General, CORDIS); dry air weakens airway clearing
// (Yale, PNAS 2019, in mice). Tips: wash hands, open the window a little, ask the doctor about the flu vaccine. Engine 5 (cine).
// Worlds: a cold Baghdad street at dusk, breath steaming → into the breath: flu viruses → an apartment block at night, 3 windows
// light up → inside a closed living room with a heater, viruses drift between people → a side profile cut open: cold air in the
// nose, a thermometer drops 5° → into the nose: bubbles leave the lining and catch viruses → the same stage frozen: 40% fewer →
// a lab bench: a mouse cage, a dry hygrometer, a lens on the airway cilia → a sink: soap and water → the living room window opens →
// a clinic tray: the flu vaccine → the end card.
// Meaning colours: cool cyan (cold), germ green (viruses), good green (bubbles, the fix), bad red (fewer, closed), heat amber (dry air).
// Kreti: a sign on the apartment block, a sticker on the soap bottle, a label on the vaccine box, the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, camera, applyCam } = CINE;
  const TAU = Math.PI * 2;
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const dim = a => { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); };
  const bokeh = (seed, n, col, t, drift = 10) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = (r() * W + t * drift * (0.5 + r())) % W, y = r() * H, s = 30 + r() * 110; glow(x, y, s, col, 0.05 + r() * 0.1); } };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  const scrim = (a = 0.7) => { const g = ctx.createLinearGradient(0, 200, 0, 600); g.addColorStop(0, `rgba(6,5,10,${a})`); g.addColorStop(1, 'rgba(6,5,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 600); };
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.9);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:48px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const SNOW = 'M12 2 V22 M3.3 7 L20.7 17 M3.3 17 L20.7 7 M12 2 L10 4.5 M12 2 L14 4.5 M12 22 L10 19.5 M12 22 L14 19.5 M3.3 7 L6.3 6.8 M20.7 17 L17.7 17.2 M3.3 17 L6.3 17.2 M20.7 7 L17.7 6.8';
  const X = 'M6 6 L18 18 M18 6 L6 18';
  const kreti = (x, y, s, a = 0.9) => { if (window.KRETI_IMG) { ctx.globalAlpha = a; ctx.drawImage(window.KRETI_IMG, x, y, s, s); ctx.globalAlpha = 1; } };

  // ---------------------------------------------------------------- shared pieces
  function flu(x, y, r, rot, a = 1) { // an influenza-like virus: a green sphere with short spikes
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
    ctx.strokeStyle = '#D9F58A'; ctx.lineWidth = Math.max(2, r * 0.07); ctx.lineCap = 'round'; ctx.fillStyle = '#E6FA9E';
    for (let k = 0; k < 20; k++) { const an = k / 20 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 0.92, Math.sin(an) * r * 0.92); ctx.lineTo(Math.cos(an) * r * 1.25, Math.sin(an) * r * 1.25); ctx.stroke(); ctx.beginPath(); ctx.arc(Math.cos(an) * r * 1.3, Math.sin(an) * r * 1.3, r * 0.09, 0, TAU); ctx.fill(); }
    const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r); g.addColorStop(0, '#E8FF9A'); g.addColorStop(0.6, '#9CCB34'); g.addColorStop(1, '#4E7414'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(40,70,10,.35)'; for (let k = 0; k < 7; k++) { const an = k * 2.3, d = r * (0.3 + 0.4 * ((k * 37) % 10) / 10); ctx.beginPath(); ctx.arc(Math.cos(an) * d, Math.sin(an) * d, r * 0.1, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,230,.45)'; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 0.4, r * 0.25, r * 0.15, -0.6, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function bubble(x, y, r, a = 1) { // an extracellular vesicle: a glassy bubble with a green rim
    ctx.save(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, 'rgba(240,255,245,.75)'); g.addColorStop(0.7, 'rgba(124,242,154,.22)'); g.addColorStop(1, 'rgba(124,242,154,.6)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(160,255,190,.85)'; ctx.lineWidth = Math.max(2, r * 0.08); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.4, r * 0.22, r * 0.12, -0.6, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function breath(x, y, lt, a, seed, dir = -1, size = 1) { // steamy breath puffs drifting away from the mouth
    const r = rng(seed); ctx.save(); ctx.filter = 'blur(10px)';
    for (let i = 0; i < 7; i++) { const u = (lt * 0.45 + i / 7) % 1, sp = 0.7 + r() * 0.5; ctx.fillStyle = `rgba(230,242,255,${a * 0.75 * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.ellipse(x + dir * u * 260 * sp * size, y - u * 120 * size - r() * 20, (30 + u * 90) * size, (20 + u * 50) * size, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  const SKYLINE = layer(1700, 760, g => { // Baghdad at dusk: blocks, a dome and a minaret, palms, a few warm windows
    const r = rng(12); let x = -20;
    while (x < 1700) { const w = 120 + r() * 170, h = 220 + r() * 380; g.fillStyle = r() < 0.5 ? '#141B2C' : '#18213A'; g.fillRect(x, 760 - h, w, h);
      for (let wy = 760 - h + 40; wy < 740; wy += 56) for (let wx = x + 20; wx < x + w - 26; wx += 46) if (r() < 0.22) { g.fillStyle = 'rgba(255,190,110,.75)'; g.fillRect(wx, wy, 20, 28); }
      x += w + 8; }
    g.fillStyle = '#10172A'; g.beginPath(); g.arc(1180, 470, 120, Math.PI, 0); g.fill(); g.fillRect(1060, 470, 240, 290); g.fillRect(1196, 330, 8, 30);
    g.fillRect(1360, 180, 34, 580); g.beginPath(); g.moveTo(1350, 190); g.lineTo(1377, 120); g.lineTo(1404, 190); g.fill(); g.fillRect(1346, 300, 62, 18);
    for (const px of [160, 640, 980]) { g.strokeStyle = '#0C1222'; g.lineWidth = 14; g.beginPath(); g.moveTo(px, 760); g.quadraticCurveTo(px - 14, 560, px + 6, 430); g.stroke(); g.fillStyle = '#0C1222'; for (let k = 0; k < 8; k++) { g.save(); g.translate(px + 6, 430); g.rotate(-2.9 + k * 0.75); g.beginPath(); g.ellipse(70, 0, 78, 13, 0.2, 0, TAU); g.fill(); g.restore(); } }
  });
  function duskSky(top = '#0A1222', bottom = '#2C3A5A', horizon = true) {
    const s = ctx.createLinearGradient(0, 0, 0, H); s.addColorStop(0, top); s.addColorStop(0.62, bottom); s.addColorStop(1, '#0A0E18'); ctx.fillStyle = s; ctx.fillRect(0, 0, W, H);
    if (horizon) glow(540, 1260, 900, 'rgba(255,150,90,A)', 0.22);
  }

  // ---------------------------------------------------------------- 1. hook: a cold Baghdad street at dusk, breath steaming
  function walker(x, y, s, lt) { // a man in a winter coat, red scarf and wool hat, side view facing left; y = feet
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(0, 4, 150, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#161A26'; rr(ctx, -44, -380, 40, 370, 18); ctx.fill(); rr(ctx, 6, -380, 40, 370, 18); ctx.fill();
    ctx.fillStyle = '#0E0F14'; rr(ctx, -80, -22, 80, 26, 12); ctx.fill(); rr(ctx, -30, -22, 80, 26, 12); ctx.fill();
    // the far arm (behind the body), darker
    ctx.fillStyle = '#121C30'; ctx.save(); ctx.translate(40, -640); ctx.rotate(-0.12); rr(ctx, -26, 0, 52, 300, 26); ctx.fill(); ctx.restore();
    const cg = ctx.createLinearGradient(-110, 0, 110, 0); cg.addColorStop(0, '#34507A'); cg.addColorStop(0.55, '#24385A'); cg.addColorStop(1, '#16233A'); ctx.fillStyle = cg;
    ctx.beginPath(); ctx.moveTo(-88, -665); ctx.quadraticCurveTo(0, -690, 92, -665); ctx.lineTo(118, -300); ctx.lineTo(-112, -300); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, -640); ctx.lineTo(-70, -305); ctx.stroke(); // the coat's front edge
    ctx.fillStyle = '#C8D0E0'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(-50, -600 + k * 80, 6, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#1A2A44'; rr(ctx, -82, -320, 194, 26, 12); ctx.fill(); // the hem
    // the near arm: a sleeve from the shoulder down, bent a little forward, a cuff and a hand
    ctx.save(); ctx.translate(10, -650); ctx.rotate(0.08 + Math.sin(lt * 1.6) * 0.03);
    const ag = ctx.createLinearGradient(-30, 0, 34, 0); ag.addColorStop(0, '#2C4468'); ag.addColorStop(1, '#1A2A46'); ctx.fillStyle = ag; rr(ctx, -32, 0, 66, 310, 32); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-28, 150); ctx.quadraticCurveTo(0, 160, 30, 150); ctx.stroke();
    ctx.fillStyle = '#16233A'; rr(ctx, -34, 280, 68, 34, 12); ctx.fill(); ctx.fillStyle = '#C89070'; ctx.beginPath(); ctx.ellipse(0, 336, 24, 30, 0, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(127,224,255,.45)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-90, -660); ctx.lineTo(-114, -304); ctx.stroke(); // cold rim light
    ctx.fillStyle = '#A82E30'; rr(ctx, -66, -706, 128, 52, 22); ctx.fill(); rr(ctx, -50, -680, 40, 170, 16); ctx.fill(); // scarf, the tail hangs in front
    const hg = ctx.createLinearGradient(-70, 0, 60, 0); hg.addColorStop(0, '#D8A080'); hg.addColorStop(1, '#A87050'); ctx.fillStyle = hg;
    ctx.beginPath(); ctx.ellipse(0, -790, 60, 72, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-56, -808); ctx.lineTo(-80, -772); ctx.lineTo(-54, -764); ctx.fill(); // nose
    ctx.fillStyle = '#B07050'; ctx.beginPath(); ctx.ellipse(40, -790, 12, 18, 0, 0, TAU); ctx.fill(); // ear
    ctx.fillStyle = '#2A1A14'; ctx.beginPath(); ctx.arc(-30, -808, 6, 0, TAU); ctx.fill(); ctx.fillRect(-44, -828, 26, 5); ctx.fillRect(-56, -748, 18, 4);
    ctx.fillStyle = '#4A5A7A'; ctx.beginPath(); ctx.ellipse(4, -836, 66, 52, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#3A4866'; rr(ctx, -64, -846, 134, 30, 12); ctx.fill(); ctx.fillStyle = '#C8D4EA'; ctx.beginPath(); ctx.arc(4, -892, 16, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function lampPost(x, y, h) { ctx.fillStyle = '#1A1E2A'; ctx.fillRect(x - 9, y - h, 18, h); ctx.fillRect(x - 9, y - h, 70, 12); ctx.fillStyle = '#FFE0A8'; ctx.beginPath(); ctx.ellipse(x + 58, y - h + 22, 24, 12, 0, 0, TAU); ctx.fill(); }
  function hook(lt, t) {
    const k0 = { x: 540, y: 960, z: 1.0 }, c = camera([k0, { t: 4.6, x: 480, y: 880, z: 1.18 }], lt);
    duskSky();
    withCam(camD(c, k0, 0.35), () => { ctx.drawImage(SKYLINE, -300, 460); });
    withCam(camD(c, k0, 0.7), () => { lampPost(150, 1460, 760); glow(208, 722, 300, 'rgba(255,190,110,A)', 0.45); ctx.fillStyle = '#1E2232'; ctx.fillRect(-300, 1280, 1700, 200); ctx.fillStyle = 'rgba(255,255,255,.06)'; for (let x = -300; x < 1400; x += 120) ctx.fillRect(x, 1280, 3, 200); });
    withCam(c, () => {
      const gg = ctx.createLinearGradient(0, 1460, 0, 2200); gg.addColorStop(0, '#2A3044'); gg.addColorStop(1, '#0C0E16'); ctx.fillStyle = gg; ctx.fillRect(-300, 1460, 1700, 800);
      ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 4; for (let k = -6; k <= 8; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 120, 1460); ctx.lineTo(540 + k * 360, 2200); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,190,110,.12)'; ctx.beginPath(); ctx.ellipse(260, 1540, 380, 40, 0, 0, TAU); ctx.fill();
      walker(600, 1590, 1.0, lt);
      breath(540, 838, lt, 1, 4, -1, 0.55);
    });
    withCam(camD(c, k0, 1.6), () => { ctx.save(); ctx.filter = 'blur(16px)'; ctx.fillStyle = '#06080E'; rr(ctx, 900, 1250, 400, 900, 60); ctx.fill(); ctx.restore(); }); // a dark wall edge in the near foreground
    film(lt, false); scrim(0.75);
    const ts = at('L0:بالبرد'), tx = at('L0:يمرضك');
    const b = `<div style="position:relative;width:170px;height:170px;border-radius:50%;background:rgba(6,10,18,.9);border:4px solid ${C.cool};display:flex;align-items:center;justify-content:center">${iconSvg(C.cool, 104, SNOW, 2)}</div>`;
    return rise((t - ts) / 0.4, b, 'position:absolute;left:760px;top:600px')
      + rise((t - tx + 0.1) / 0.3, iconSvg(C.bad, 120, X, 2.8), 'position:absolute;left:785px;top:625px');
  }

  // ---------------------------------------------------------------- 2. into the breath: flu viruses
  function micro(lt, t) {
    const k0 = { x: 540, y: 1080, z: 1.25 }, c = camera([k0, { t: 4.4, x: 560, y: 1040, z: 1.0 }], lt);
    const g = ctx.createRadialGradient(W / 2, H * 0.55, 100, W / 2, H * 0.55, H * 0.8); g.addColorStop(0, '#15304E'); g.addColorStop(1, '#040A16'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => bokeh(31, 24, 'rgba(170,210,255,A)', lt, 16));
    const r = rng(5), q = E.back(clamp((t - at('L1:فايروسات') + 0.3) / 0.6));
    for (let i = 0; i < 10; i++) { const d = 0.6 + r() * 0.3, x = 200 + r() * 680, y = 660 + r() * 1000, s = 34 + r() * 36; if (Math.hypot(x - 540, y - 1060) < 300 || (y > 1220 && Math.abs(x - 540) < 280)) continue; withCam(camD(c, k0, d), () => flu(x + Math.sin(lt + i) * 16, y + Math.cos(lt * 0.8 + i) * 16, s, lt * 0.2 + i, 0.85)); }
    withCam(c, () => { glow(540, 1060, 360, 'rgba(182,242,90,A)', 0.18); flu(540 + Math.sin(lt * 0.7) * 10, 1060, 170 * (0.6 + 0.4 * q), lt * 0.15, clamp(q * 2)); });
    // near foreground: a big out-of-focus virus and a droplet drifting past (clearly blurred, they frame the shot)
    withCam(camD(c, k0, 1.8), () => { ctx.save(); ctx.filter = 'blur(18px)'; flu(150 + lt * 30, 1620, 150, lt * 0.1, 0.7); ctx.fillStyle = 'rgba(210,235,255,.35)'; ctx.beginPath(); ctx.arc(980 - lt * 20, 760, 120, 0, TAU); ctx.fill(); ctx.restore(); });
    withCam(camD(c, k0, 1.7), () => { ctx.save(); ctx.filter = 'blur(26px)'; const rb = rng(8); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(225,240,255,.16)'; ctx.beginPath(); ctx.ellipse(((rb() * 1400 + lt * 90) % 1600) - 260, 600 + rb() * 1300, 260, 110, 0, 0, TAU); ctx.fill(); } ctx.restore(); });
    film(lt, false); scrim(0.75);
    const [vx, vy] = proj(c, 540, 1060);
    return label(540, Math.min(1560, vy + 300 * c.z), 'فايروس', C.germ, (t - at('L1:فايروسات') - 0.2) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 3. an apartment block at night: 3 windows light up
  const WINS = [[50, 680], [330, 960], [610, 680]]; // world top-left of the three windows (180 x 210)
  const BLOCK = layer(1700, 1700, g => {
    const bg = g.createLinearGradient(0, 0, 1700, 0); bg.addColorStop(0, '#302E34'); bg.addColorStop(1, '#1C1B22'); g.fillStyle = bg; g.fillRect(0, 0, 1700, 1700);
    const r = rng(3); for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(0,0,0,${0.05 + r() * 0.1})`; g.fillRect(r() * 1700, r() * 1700, 2 + r() * 6, 2 + r() * 6); }
    g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 520; y < 1700; y += 280) g.fillRect(0, y, 1700, 14);
    for (let row = 0; row < 5; row++) for (let col = 0; col < 6; col++) { const x = 70 + col * 280, y = 140 + row * 280;
      g.fillStyle = '#0B0D14'; g.fillRect(x, y, 180, 210); g.strokeStyle = '#3A3840'; g.lineWidth = 10; g.strokeRect(x, y, 180, 210); g.fillStyle = '#3A3840'; g.fillRect(x + 85, y, 10, 210);
      g.fillStyle = '#4A4A52'; g.fillRect(x - 10, y + 214, 200, 14);
      if ((row + col) % 2) { g.fillStyle = '#8A8C92'; g.fillRect(x + 196, y + 40, 60, 46); g.fillStyle = '#5A5C62'; for (let k = 0; k < 4; k++) g.fillRect(x + 202, y + 48 + k * 10, 48, 4); }
      else if (r() < 0.3) { g.fillStyle = 'rgba(120,150,200,.18)'; g.fillRect(x + 6, y + 6, 76, 198); } } // a few windows with a faint TV glow
  });
  function block(lt, t) {
    const k0 = { x: 440, y: 960, z: 1.0 }, c = camera([k0, { t: 4, x: 430, y: 1020, z: 1.15 }], lt, E.inout);
    duskSky('#05070F', '#141C30', false);
    withCam(camD(c, k0, 0.2), () => { glow(880, 360, 160, 'rgba(230,235,255,A)', 0.4); ctx.fillStyle = '#E8ECF6'; ctx.beginPath(); ctx.arc(880, 360, 46, 0, TAU); ctx.fill(); const r = rng(2); for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.5})`; ctx.fillRect(r() * W, r() * 600, 3, 3); } });
    const t3 = at('L2:3') - 0.15;
    withCam(c, () => {
      ctx.drawImage(BLOCK, -300, 540);
      WINS.forEach(([x, y], i) => { const q = E.out(clamp((t - t3 - i * 0.2) / 0.3)); if (q <= 0) return;
        ctx.fillStyle = `rgba(255,190,100,${0.95 * q})`; ctx.fillRect(x + 5, y + 5, 170, 200); ctx.fillStyle = `rgba(150,60,40,${0.7 * q})`; ctx.fillRect(x + 5, y + 5, 40, 200); ctx.fillRect(x + 135, y + 5, 40, 200);
        ctx.fillStyle = '#3A3840'; ctx.fillRect(x + 85, y, 10, 210); glow(x + 90, y + 105, 240, 'rgba(255,180,90,A)', 0.35 * q); });
      // the entrance with the Kreti sign, the pavement, the kerb and the street
      ctx.fillStyle = '#121218'; rr(ctx, 400, 1500, 140, 80, 14); ctx.fill(); kreti(442, 1510, 60, 0.95);
      ctx.fillStyle = '#26262C'; ctx.fillRect(-400, 1640, 1900, 60); ctx.fillStyle = '#4A4A50'; ctx.fillRect(-400, 1700, 1900, 16); ctx.fillStyle = '#121318'; ctx.fillRect(-400, 1716, 1900, 600);
      ctx.fillStyle = 'rgba(255,200,130,.14)'; ctx.beginPath(); ctx.ellipse(-60, 1690, 400, 40, 0, 0, TAU); ctx.fill();
      // a parked car at the kerb, lit from the street lamp
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.beginPath(); ctx.ellipse(800, 1772, 300, 24, 0, 0, TAU); ctx.fill();
      const cg = ctx.createLinearGradient(0, 1560, 0, 1760); cg.addColorStop(0, '#5A6476'); cg.addColorStop(1, '#2A303C'); ctx.fillStyle = cg;
      rr(ctx, 520, 1620, 560, 130, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(620, 1625); ctx.lineTo(690, 1545); ctx.lineTo(900, 1545); ctx.lineTo(980, 1625); ctx.fill();
      ctx.fillStyle = 'rgba(150,180,220,.35)'; ctx.beginPath(); ctx.moveTo(650, 1620); ctx.lineTo(700, 1560); ctx.lineTo(790, 1560); ctx.lineTo(790, 1620); ctx.fill(); ctx.beginPath(); ctx.moveTo(805, 1620); ctx.lineTo(805, 1560); ctx.lineTo(890, 1560); ctx.lineTo(950, 1620); ctx.fill();
      ctx.fillStyle = '#0C0C10'; ctx.beginPath(); ctx.arc(640, 1752, 46, 0, TAU); ctx.arc(960, 1752, 46, 0, TAU); ctx.fill(); ctx.fillStyle = '#6A6E78'; ctx.beginPath(); ctx.arc(640, 1752, 18, 0, TAU); ctx.arc(960, 1752, 18, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FF5A4A'; rr(ctx, 1060, 1650, 18, 30, 6); ctx.fill();
      // generator wires sagging across the facade
      ctx.strokeStyle = 'rgba(10,10,14,.9)'; ctx.lineWidth = 4; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-300, 1250 + k * 26); ctx.quadraticCurveTo(450, 1420 + k * 30, 1400, 1230 + k * 22); ctx.stroke(); }
    });
    withCam(camD(c, k0, 1.4), () => { // a palm in the near foreground, its fronds lit by the street lamp
      ctx.save(); ctx.filter = 'blur(6px)'; ctx.strokeStyle = '#2A1E16'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-40, 2200); ctx.quadraticCurveTo(-70, 1600, 20, 1150); ctx.stroke();
      for (let k = 0; k < 9; k++) { ctx.save(); ctx.translate(20, 1150); ctx.rotate(-2.8 + k * 0.6); const fg = ctx.createLinearGradient(0, 0, 260, 0); fg.addColorStop(0, '#3A4A22'); fg.addColorStop(1, '#8A9A4A'); ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(130, 0, 150, 22, 0.2, 0, TAU); ctx.fill(); ctx.restore(); }
      ctx.restore(); glow(40, 1150, 260, 'rgba(255,190,110,A)', 0.25); });
    film(lt, false); scrim(0.75);
    return WINS.map(([x, y], i) => { const [px, py] = proj(c, x + 90, y + 260); return label(Math.min(900, px), py, num(String(i + 1)), C.gold, (t - t3 - i * 0.2) / 0.3, 'c'); }).join('');
  }

  // ---------------------------------------------------------------- 4 / 9b. the living room at night, the window shut (or opening)
  function person(x, y, face, ln, col) { // a seated person, silhouette with a warm rim from the heater
    ctx.save(); ctx.translate(x, y); ctx.scale(face, 1); ctx.rotate(ln);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-150, 420); ctx.lineTo(-140, 0); ctx.quadraticCurveTo(-120, -260, 0, -280); ctx.quadraticCurveTo(120, -260, 140, 0); ctx.lineTo(150, 420); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, -400, 74, 90, 0, 0, TAU); ctx.fill(); ctx.fillRect(-22, -330, 56, 70);
    ctx.beginPath(); ctx.moveTo(76, -414); ctx.lineTo(98, -382); ctx.lineTo(74, -374); ctx.fill();
    ctx.strokeStyle = 'rgba(255,170,90,.75)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(8, -400, 74, 90, 0, -1.3, 0.8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(120, -200); ctx.quadraticCurveTo(140, -100, 140, 0); ctx.stroke();
    ctx.restore();
  }
  function room(lt, t, open) {
    const k0 = open ? { x: 760, y: 730, z: 1.15 } : { x: 540, y: 1080, z: 1.0 };
    const c = open ? camera([k0, { t: 3, x: 720, y: 760, z: 1.05 }], lt) : camera([k0, { t: 5, x: 560, y: 1040, z: 1.1 }], lt);
    ctx.fillStyle = '#100B0A'; ctx.fillRect(0, 0, W, H);
    const qo = open ? E.out(clamp((t - at('L8:الشباك') + 0.2) / 0.9)) : 0;
    const vx = 640, vy = 620, vw = 320, vh = 440;
    withCam(camD(c, k0, 0.85), () => {
      const wg = ctx.createLinearGradient(0, -200, 0, 1450); wg.addColorStop(0, '#2A1E19'); wg.addColorStop(1, '#4A3426'); ctx.fillStyle = wg; ctx.fillRect(-400, -400, 1900, 1900);
      // the window: night outside with street lights, fog on the glass, the right sash swings open
      const sky = ctx.createLinearGradient(0, vy, 0, vy + vh); sky.addColorStop(0, '#0E1A3A'); sky.addColorStop(1, '#2A3A5E'); ctx.fillStyle = sky; ctx.fillRect(vx, vy, vw, vh);
      const r0 = rng(14); for (let i = 0; i < 18; i++) { ctx.fillStyle = `rgba(255,255,255,${0.4 + r0() * 0.5})`; ctx.fillRect(vx + r0() * vw, vy + r0() * 200, 3, 3); }
      ctx.fillStyle = '#0C1222'; ctx.fillRect(vx, vy + vh - 130, vw, 130); ctx.fillStyle = 'rgba(255,190,110,.85)'; for (let k = 0; k < 6; k++) ctx.fillRect(vx + 20 + k * 50, vy + vh - 110 + (k % 2) * 30, 14, 20);
      for (const lx of [vx + 70, vx + 250]) { glow(lx, vy + vh - 170, 70, 'rgba(255,200,120,A)', 0.6); ctx.fillStyle = '#FFE0A8'; ctx.beginPath(); ctx.arc(lx, vy + vh - 170, 7, 0, TAU); ctx.fill(); ctx.fillStyle = '#1A2030'; ctx.fillRect(lx - 3, vy + vh - 165, 6, 60); }
      ctx.fillStyle = '#E8ECF6'; ctx.beginPath(); ctx.arc(vx + 240, vy + 80, 24, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(200,215,230,.32)'; ctx.fillRect(vx, vy, vw / 2, vh); const r = rng(6); ctx.fillStyle = 'rgba(230,240,250,.35)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(vx + r() * vw / 2, vy + r() * vh, 2 + r() * 5, 0, TAU); ctx.fill(); }
      const sw = vw / 2 * (1 - 0.82 * qo);
      ctx.fillStyle = `rgba(200,215,230,${0.32 * (1 - qo * 0.7)})`; ctx.fillRect(vx + vw - sw, vy, sw, vh); ctx.fillStyle = '#E9DCC6'; ctx.fillRect(vx + vw - sw - 6, vy, 12, vh);
      ctx.fillStyle = '#E9DCC6'; ctx.fillRect(vx - 14, vy - 14, vw + 28, 14); ctx.fillRect(vx - 14, vy, 14, vh); ctx.fillRect(vx + vw, vy, 14, vh); ctx.fillRect(vx + vw / 2 - 6, vy, 12, vh); rr(ctx, vx - 30, vy + vh, vw + 60, 22, 6); ctx.fill();
      ctx.fillStyle = '#6E2F2A'; ctx.beginPath(); ctx.moveTo(vx - 60, vy - 50); ctx.quadraticCurveTo(vx - 10, vy + 220, vx - 50, vy + vh + 70); ctx.lineTo(vx - 110, vy + vh + 70); ctx.lineTo(vx - 110, vy - 50); ctx.fill();
      ctx.beginPath(); ctx.moveTo(vx + vw + 60, vy - 50); ctx.quadraticCurveTo(vx + vw + 10, vy + 220, vx + vw + 50, vy + vh + 70); ctx.lineTo(vx + vw + 110, vy + vh + 70); ctx.lineTo(vx + vw + 110, vy - 50); ctx.fill();
      ctx.fillStyle = '#2A1C14'; ctx.fillRect(-400, 1400, 1900, 30);
      if (qo > 0) { glow(vx + vw - 60, vy + vh / 2, 300, 'rgba(127,224,255,A)', 0.18 * qo); ctx.save(); ctx.strokeStyle = C.cool; ctx.lineCap = 'round'; ctx.shadowColor = C.cool; ctx.shadowBlur = 16;
        for (let i = 0; i < 11; i++) { const u = (lt * 0.7 + i / 11) % 1, y0 = vy + 50 + i * 34; ctx.globalAlpha = qo * 0.9 * Math.sin(u * Math.PI); ctx.lineWidth = 7; ctx.beginPath(); for (let k = 0; k < 10; k++) { const xx = vx + vw - 40 - (u * 760) - k * 22; ctx.lineTo(xx, y0 + u * 300 + Math.sin(k * 0.7 + lt * 4) * 10); } ctx.stroke(); }
        ctx.restore(); }
    });
    withCam(c, () => {
      ctx.fillStyle = '#1D140F'; ctx.fillRect(-400, 1430, 1900, 900);
      ctx.fillStyle = '#5A1E1A'; rr(ctx, 0, 1520, 1080, 440, 18); ctx.fill(); ctx.strokeStyle = '#C8A15A'; ctx.lineWidth = 6; rr(ctx, 30, 1545, 1020, 390, 12); ctx.stroke();
      glow(540, 1360, 420, 'rgba(255,130,50,A)', 0.42 + 0.05 * Math.sin(lt * 9));
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(540, 1560, 130, 20, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#3A4050'; rr(ctx, 450, 1280, 180, 280, 40); ctx.fill(); ctx.fillStyle = '#1A1C22'; rr(ctx, 470, 1300, 140, 180, 30); ctx.fill();
      const fg = ctx.createLinearGradient(0, 1480, 0, 1310); fg.addColorStop(0, '#FF6A1A'); fg.addColorStop(1, '#FFD27A'); ctx.fillStyle = fg; rr(ctx, 485, 1320 + 6 * Math.sin(lt * 11), 110, 150, 26); ctx.fill();
      ctx.strokeStyle = '#5A6070'; ctx.lineWidth = 6; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(480, 1330 + k * 32); ctx.lineTo(600, 1330 + k * 32); ctx.stroke(); }
      // the sneeze: the second person leans back, then jerks forward
      const ts = at('L3:ينتقل') - 0.75, u = t - ts;
      const jerk = open ? 0.02 : (u < 0 ? 0.02 - 0.08 * E.out(clamp((u + 0.4) / 0.4)) : -0.06 + 0.2 * E.out(clamp(u / 0.1)) - 0.12 * E.out(clamp((u - 0.15) / 0.6)));
      person(150, 1480, 1, -0.04, '#0B0807'); person(330, 1560, 1, jerk, '#120C0A'); person(760, 1560, -1, -0.02, '#120C0A'); person(940, 1480, -1, 0.04, '#0B0807');
      if (!open) {
        const qs = clamp(u / 1.4); if (qs > 0) { const r = rng(55); for (let i = 0; i < 120; i++) { const sp = 0.4 + r() * 0.9, an = -0.25 + (r() - 0.5) * 0.6, d = E.out(qs) * 380 * sp; ctx.fillStyle = `rgba(210,240,255,${0.75 * (1 - qs * 0.7)})`; ctx.beginPath(); ctx.arc(440 + Math.cos(an) * d, 1150 + Math.sin(an) * d + qs * qs * 60 * r(), 1.6 + r() * 3.2, 0, TAU); ctx.fill(); } }
        const tv = at('L3:ينتقل'), q = clamp((t - tv + 0.5) / 1.6), r = rng(19);
        const route = [[330, 1130, 760, 1130], [150, 1060, 330, 1130], [760, 1130, 940, 1060]];
        route.forEach(([x1, y1, x2, y2], i) => { const w = clamp(q * 1.4 - i * 0.2); if (w <= 0) return;
          ctx.save(); ctx.strokeStyle = `rgba(182,242,90,${0.55 * clamp(w * 3)})`; ctx.lineWidth = 4; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - 170, lerp(x1, x2, w), lerp(y1, y2, w) - Math.sin(w * Math.PI) * 120); ctx.stroke(); ctx.restore();
          flu(lerp(x1, x2, w), lerp(y1, y2, w) - Math.sin(w * Math.PI) * 120, 22, lt + i, 1); });
        for (let i = 0; i < 16; i++) { const x = 120 + r() * 840, y = 820 + r() * 420; if (x > 140 && x < 580 && y < 940) continue; flu(x + Math.sin(lt * 0.9 + i) * 20, y + Math.cos(lt * 0.7 + i) * 14, 9 + r() * 8, lt * 0.3 + i, 0.75); }
      } else { const r = rng(19); for (let i = 0; i < 10; i++) { const w = clamp(qo * 1.3 - i * 0.03), x = lerp(120 + r() * 840, 880, w), y = lerp(820 + r() * 420, 760 + r() * 200, w); flu(x, y, (9 + r() * 8) * (1 - 0.7 * w), lt * 0.3 + i, 0.75 * (1 - w)); } }
    });
    film(lt, true); scrim(0.75);
    if (open) return '';
    const [sx, sy] = proj(camD(c, k0, 0.85), vx - 14, vy + vh * 0.75), ql = clamp((t - at('L3:مسدودة')) / 0.4);
    return (ql > 0 ? `<svg style="position:absolute;inset:0;opacity:${clamp(ql * 3)}" width="${W}" height="${H}"><path d="M505 832 L${sx} ${sy}" stroke="${C.bad}" stroke-width="3"/><circle cx="${sx}" cy="${sy}" r="7" fill="${C.bad}"/></svg>` : '')
      + label(395, 820, 'شباك مسدود', C.bad, ql, 'c');
  }

  // ---------------------------------------------------------------- 5. a man in profile on the cold street, the nose cut away: cold air in, the inside cools about 5°
  function headPath() { // a profile facing left (head coords; drawn 120 lower in the world)
    ctx.beginPath(); ctx.moveTo(640, 560); ctx.bezierCurveTo(820, 560, 900, 720, 880, 900); ctx.bezierCurveTo(870, 1040, 820, 1120, 760, 1180);
    ctx.lineTo(760, 1500); ctx.lineTo(460, 1500); ctx.lineTo(470, 1300); ctx.bezierCurveTo(400, 1290, 380, 1240, 390, 1200); ctx.lineTo(370, 1180);
    ctx.lineTo(385, 1150); ctx.lineTo(370, 1120); ctx.bezierCurveTo(360, 1100, 380, 1090, 380, 1070); ctx.lineTo(320, 1040); ctx.bezierCurveTo(300, 1030, 310, 1010, 330, 990);
    ctx.lineTo(400, 860); ctx.bezierCurveTo(400, 680, 500, 560, 640, 560); ctx.closePath();
  }
  function noseCut(lt, t) {
    const tf = at('L4:5') - at('L4');
    const k0 = { x: 560, y: 1100, z: 1.0 }, c = camera([k0, { t: Math.max(0.6, tf - 0.1), x: 535, y: 1095, z: 1.04 }, { t: tf + 0.2, x: 520, y: 1090, z: 1.08, ease: E.expo }, { t: tf + 3, x: 515, y: 1090, z: 1.09 }], lt);
    duskSky('#070C18', '#1C2742', false);
    const q5 = clamp((t - at('L4:5') + 0.5) / 0.9), qc = E.out(clamp((t - at('L4:البارد') + 0.2) / 1.6));
    withCam(camD(c, k0, 0.35), () => { ctx.save(); ctx.filter = 'blur(10px)'; ctx.drawImage(SKYLINE, -320, 640); ctx.restore(); glow(160, 900, 260, 'rgba(255,190,110,A)', 0.3); });
    withCam(camD(c, k0, 0.5), () => bokeh(41, 10, 'rgba(255,200,140,A)', lt, 6));
    withCam(c, () => {
      // the coat and the scarf
      const cg = ctx.createLinearGradient(300, 0, 1000, 0); cg.addColorStop(0, '#34507A'); cg.addColorStop(1, '#16233A'); ctx.fillStyle = cg;
      ctx.beginPath(); ctx.moveTo(300, 2300); ctx.lineTo(360, 1720); ctx.quadraticCurveTo(560, 1600, 800, 1640); ctx.quadraticCurveTo(980, 1700, 1040, 2300); ctx.fill();
      ctx.save(); ctx.translate(0, 120);
      // skin
      headPath(); const sg = ctx.createLinearGradient(320, 0, 880, 0); sg.addColorStop(0, '#E0A886'); sg.addColorStop(1, '#A86E50'); ctx.fillStyle = sg; ctx.fill();
      ctx.save(); headPath(); ctx.clip();
      ctx.fillStyle = '#2A1A14'; ctx.beginPath(); ctx.moveTo(420, 700); ctx.bezierCurveTo(500, 520, 820, 520, 900, 760); ctx.lineTo(900, 1000); ctx.bezierCurveTo(840, 900, 760, 820, 700, 780); ctx.bezierCurveTo(600, 700, 500, 700, 420, 760); ctx.fill(); // hair
      ctx.fillStyle = '#B87A5A'; ctx.beginPath(); ctx.ellipse(700, 960, 34, 54, 0.1, 0, TAU); ctx.fill(); // ear
      ctx.strokeStyle = 'rgba(127,224,255,.55)'; ctx.lineWidth = 10; headPath(); ctx.stroke(); // cold rim light on the face side
      ctx.restore();
      ctx.fillStyle = '#2A1A14'; ctx.beginPath(); ctx.ellipse(445, 935, 9, 7, 0, 0, TAU); ctx.fill(); ctx.fillRect(420, 900, 46, 8); // eye, brow
      ctx.fillStyle = '#A82E30'; ctx.beginPath(); ctx.moveTo(440, 1370); ctx.quadraticCurveTo(620, 1320, 790, 1380); ctx.lineTo(800, 1500); ctx.quadraticCurveTo(620, 1460, 430, 1500); ctx.fill(); // scarf around the neck
      // the cut-away window into the nose
      ctx.save(); headPath(); ctx.clip();
      ctx.fillStyle = 'rgba(20,8,14,.92)'; ctx.beginPath(); ctx.ellipse(520, 1005, 215, 120, -0.12, 0, TAU); ctx.fill();
      const cav = ctx.createLinearGradient(330, 0, 690, 0); cav.addColorStop(0, `rgb(${Math.round(lerp(240, 150, qc))},${Math.round(lerp(130, 200, qc))},${Math.round(lerp(150, 235, qc))})`); cav.addColorStop(1, '#C8607A');
      ctx.fillStyle = cav; ctx.beginPath(); ctx.moveTo(340, 1035); ctx.bezierCurveTo(420, 940, 560, 900, 690, 960); ctx.bezierCurveTo(710, 1010, 690, 1060, 650, 1080); ctx.bezierCurveTo(540, 1070, 440, 1080, 372, 1066); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(120,30,60,.55)'; ctx.lineWidth = 7; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(430 + k * 30, 990 + k * 26); ctx.bezierCurveTo(500 + k * 20, 950 + k * 30, 590, 960 + k * 30, 650, 985 + k * 28); ctx.stroke(); }
      if (qc > 0) { ctx.globalAlpha = 0.5 * qc; const r = rng(3); ctx.fillStyle = '#E8F8FF'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(380 + r() * 300, 960 + r() * 110, 2 + r() * 3, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 5; ctx.setLineDash([16, 10]); ctx.save(); headPath(); ctx.clip(); ctx.beginPath(); ctx.ellipse(520, 1005, 215, 120, -0.12, 0, TAU); ctx.stroke(); ctx.restore(); ctx.setLineDash([]);
      // cold air streams flowing into the nostril
      ctx.save(); ctx.strokeStyle = C.cool; ctx.lineCap = 'round'; ctx.shadowColor = C.cool; ctx.shadowBlur = 14;
      for (let i = 0; i < 9; i++) { const u = (lt * 0.8 + i / 9) % 1; ctx.globalAlpha = 0.9 * Math.sin(u * Math.PI); ctx.lineWidth = 7; ctx.beginPath(); for (let k = 0; k < 8; k++) { const x = lerp(-60, 600, u) - k * 26, y = 1052 + (i - 4) * 16 * (1 - clamp((x - 100) / 230)) - (x > 330 ? (x - 330) * 0.25 : 0); ctx.lineTo(x, y); } ctx.stroke(); }
      ctx.restore();
      ctx.restore();
    });
    film(lt, false); scrim(0.75);
    const v = Math.round(5 * E.expo(q5)), [cx, cy] = proj(c, 520, 1125), ql = clamp((t - at('L4:أنفك')) / 0.4);
    return (q5 > 0 ? rise(q5 * 1.6, `<div style="display:flex;align-items:center;gap:8px;direction:ltr">${iconSvg(C.cool, 96, ICON.thermo, 2.2)}<div style="font-weight:900;font-size:118px;line-height:1;color:${C.cool};text-shadow:0 0 44px ${C.cool}88">${num('↓' + v + '°')}</div></div>`, 'position:absolute;left:30px;top:700px') : '')
      + (ql > 0 ? `<svg style="position:absolute;inset:0;opacity:${clamp(ql * 3)}" width="${W}" height="${H}"><path d="M300 1290 L${cx} ${cy}" stroke="${C.tissue}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="8" fill="${C.tissue}"/></svg>` : '')
      + label(190, 1300, 'جوه الأنف', C.tissue, ql, 'c');
  }

  // ---------------------------------------------------------------- 6 / 7. inside the nose: bubbles bud off the lining and catch viruses; then the cold: 40% fewer
  const LINING = layer(1500, 520, g => {
    const gr = g.createLinearGradient(0, 0, 0, 520); gr.addColorStop(0, '#E0778E'); gr.addColorStop(1, '#7A2440'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(0, 120); for (let x = 0; x <= 1500; x += 50) g.lineTo(x, 100 + Math.sin(x * 0.012) * 40 + Math.sin(x * 0.05) * 10); g.lineTo(1500, 520); g.lineTo(0, 520); g.fill();
    const r = rng(7); g.fillStyle = 'rgba(255,200,215,.35)'; for (let i = 0; i < 220; i++) { g.beginPath(); g.ellipse(r() * 1500, 160 + r() * 360, 10 + r() * 24, 6 + r() * 12, 0, 0, TAU); g.fill(); }
    g.strokeStyle = 'rgba(255,210,225,.6)'; g.lineWidth = 3; for (let x = 6; x < 1500; x += 12) { const y = 100 + Math.sin(x * 0.012) * 40 + Math.sin(x * 0.05) * 10; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x - 4, y - 22); g.stroke(); }
  });
  const surf = x => 1560 + Math.sin((x + 210) * 0.012) * 40 + Math.sin((x + 210) * 0.05) * 10; // the lining's surface in world units
  function inside(lt, t, cold) {
    const tf = cold ? at('L6:40%') - at('L6') : 0;
    const k0 = cold ? { x: 540, y: 1080, z: 1.0 } : { x: 540, y: 1140, z: 1.18 };
    const c = cold ? camera([k0, { t: Math.max(0.5, tf - 0.1), x: 540, y: 1070, z: 0.97 }, { t: tf + 0.25, x: 540, y: 1080, z: 1.06, ease: E.expo }, { t: tf + 3, x: 540, y: 1080, z: 1.08 }], lt) : camera([k0, { t: 4, x: 540, y: 1080, z: 1.0 }], lt);
    const g = ctx.createRadialGradient(W / 2, H * 0.5, 100, W / 2, H * 0.5, H * 0.8); g.addColorStop(0, cold ? '#1E3246' : '#3A1428'); g.addColorStop(1, cold ? '#060C16' : '#12050C'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => bokeh(cold ? 52 : 51, 18, cold ? 'rgba(160,220,255,A)' : 'rgba(255,150,180,A)', lt, 10));
    // the far tissue wall above, out of focus
    withCam(camD(c, k0, 0.6), () => { ctx.save(); ctx.filter = 'blur(22px)'; const fw = ctx.createLinearGradient(0, 380, 0, 760); fw.addColorStop(0, cold ? '#6A7A9A' : '#B04A6A'); fw.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = fw; ctx.beginPath(); ctx.moveTo(-300, 380); for (let x = -300; x <= 1400; x += 60) ctx.lineTo(x, 640 + Math.sin(x * 0.01) * 50); ctx.lineTo(1400, 380); ctx.fill(); ctx.restore(); });
    const tb = at('L5:فقاعات'), tc = at('L5:تصيد'), qb = clamp((t - tb + 0.4) / 1.4), qc = cold ? 1 : clamp((t - tc + 0.1) / 1.2);
    const tr0 = cold ? at('L6:تقل') - 0.3 : 1e9, q40 = cold ? clamp((t - at('L6:40%') + 0.9) / 0.9) : 0;
    withCam(c, () => {
      ctx.drawImage(LINING, -210, 1460);
      if (cold) { ctx.fillStyle = 'rgba(200,235,255,.25)'; ctx.fillRect(-210, 1460, 1500, 520); }
      const r = rng(23), N = 26;
      for (let i = 0; i < N; i++) {
        const x0 = 400 + r() * 600, rise0 = 0.4 + r() * 0.6, rad = 26 + r() * 22, seed = r();
        let shrink = 1, pop = 0;
        if (i >= N * 0.6) { const u = clamp((t - tr0 - (i - N * 0.6) * 0.08) / 0.25); shrink = 1 - E.in(u); pop = u > 0 && u < 1 ? u : 0; }
        const u = cold ? 1 : clamp(qb * 1.3 - seed * 0.3), x = x0 + Math.sin(lt * 1.2 + i) * 12 * u, y = lerp(surf(x0) - rad * 0.4, 1450 - rise0 * 700, E.out(u)) + Math.cos(lt + i) * 10 * u;
        if (shrink > 0.02) bubble(x, y, rad * (0.55 + 0.45 * clamp(u * 2)) * shrink, cold ? 0.9 : 1);
        if (pop > 0) { ctx.strokeStyle = `rgba(200,255,220,${0.8 * (1 - pop)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, rad * (0.6 + pop), 0, TAU); ctx.stroke(); }
      }
      // buds still attached to the lining
      for (let i = 0; i < 7; i++) { const x = 420 + i * 95 + Math.sin(i * 3) * 20, rad = 16 + (i % 3) * 6, gq = 0.6 + 0.4 * Math.sin(lt * 2 + i); bubble(x, surf(x) - rad * 0.55 * gq, rad * gq, 0.85); }
      const rv = rng(41);
      for (let i = 0; i < 7; i++) { const x = 330 + rv() * 560, yy = 700 + rv() * 300, caught = !cold || i % 3 !== 0;
        const fall = cold ? clamp((lt * 0.25 + i * 0.1) % 1) : 0;
        const px = x + Math.sin(lt * 0.8 + i) * 14; let py = yy + (cold ? fall * 760 : 0);
        if (!cold && caught) { const w = E.out(clamp(qc * 1.4 - i * 0.08)); py = lerp(yy, yy + 260, w); ctx.save(); ctx.strokeStyle = `rgba(124,242,154,${0.8 * w})`; ctx.lineWidth = 6; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.arc(px, py, 62, 0, TAU); ctx.stroke(); ctx.restore(); for (let k = 0; k < 3; k++) { const an = k * 2.1 + lt * 0.5; bubble(px + Math.cos(an) * 66 * w + Math.cos(an) * 140 * (1 - w), py + Math.sin(an) * 66 * w + 140 * (1 - w), 22, w); } }
        if (cold && caught && i % 3 === 1) continue;
        flu(px, py, 38, lt * 0.3 + i, 1);
      }
    });
    if (cold) {
      ctx.save(); const fr = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.7); fr.addColorStop(0, 'rgba(200,240,255,0)'); fr.addColorStop(1, 'rgba(200,240,255,.28)'); ctx.fillStyle = fr; ctx.fillRect(0, 0, W, H);
      const r = rng(9); ctx.strokeStyle = 'rgba(220,245,255,.55)'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { const side = i % 4, x = side === 0 ? r() * 80 : side === 1 ? W - r() * 80 : r() * W, y = side === 2 ? 560 + r() * 60 : side === 3 ? H - r() * 80 : 560 + r() * (H - 640); const s = 10 + r() * 18; for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(x - Math.cos(an) * s, y - Math.sin(an) * s); ctx.lineTo(x + Math.cos(an) * s, y + Math.sin(an) * s); ctx.stroke(); } } ctx.restore();
      if (q40 > 0) { const a = clamp(q40 * 2); dim(0.65 * a);
        const cd = ctx.createRadialGradient(540, 1180, 200, 540, 1180, 460); cd.addColorStop(0, `rgba(6,8,14,${0.95 * a})`); cd.addColorStop(0.75, `rgba(6,8,14,${0.8 * a})`); cd.addColorStop(1, 'rgba(6,8,14,0)'); ctx.fillStyle = cd; ctx.fillRect(0, 700, W, 1000);
        const cx = 540, cy = 1090, k = E.expo(q40);
        ctx.save(); ctx.lineCap = 'butt'; ctx.lineWidth = 56; ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.arc(cx, cy, 210, 0, TAU); ctx.stroke();
        ctx.strokeStyle = C.good; ctx.shadowColor = C.good; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(cx, cy, 210, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - 0.4 * k)); ctx.stroke();
        ctx.strokeStyle = C.bad; ctx.shadowColor = C.bad; ctx.beginPath(); ctx.arc(cx, cy, 210, -Math.PI / 2 + TAU * (1 - 0.4 * k), -Math.PI / 2 + TAU); ctx.stroke(); ctx.restore(); }
    }
    film(lt, false); scrim(0.75);
    if (cold) { const v = Math.round(40 * E.expo(q40));
      return (q40 > 0 ? `<div style="position:absolute;left:340px;width:400px;top:1038px;text-align:center;font-weight:900;font-size:104px;line-height:1;color:${C.bad};text-shadow:0 0 50px ${C.bad}88">${num('−' + v + '%')}</div>` : '')
        + label(540, 1398, 'فقاعات أقل', C.bad, (t - at('L6:40%') - 0.2) / 0.4, 'c'); }
    return label(200, 1300, 'فقاعات', C.good, (t - tb - 0.2) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 8. the lab: a mouse cage, a dry hygrometer, a lens on the airway cilia
  const LAB = layer(1500, 1300, g => {
    const wg = g.createLinearGradient(0, 0, 0, 1300); wg.addColorStop(0, '#C8D0DA'); wg.addColorStop(1, '#AEB8C4'); g.fillStyle = wg; g.fillRect(0, 0, 1500, 1300);
    g.strokeStyle = 'rgba(90,100,115,.25)'; g.lineWidth = 3; for (let x = 0; x < 1500; x += 90) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1300); g.stroke(); } for (let y = 0; y < 1300; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(1500, y); g.stroke(); }
  });
  function lab(lt, t) {
    const k0 = { x: 540, y: 1100, z: 1.0 }, c = camera([k0, { t: 4.6, x: 550, y: 1040, z: 1.06 }], lt);
    const top = ctx.createLinearGradient(0, 0, 0, 700); top.addColorStop(0, '#5A6474'); top.addColorStop(1, '#9AA4B2'); ctx.fillStyle = top; ctx.fillRect(0, 0, W, H);
    const tw = at('L7:تنظيف'), qw = E.out(clamp((t - tw + 0.2) / 1.2));
    withCam(camD(c, k0, 0.7), () => { ctx.drawImage(LAB, -210, 560); glow(540, 700, 700, 'rgba(255,255,255,A)', 0.25); });
    let mouse = [0, 0];
    withCam(c, () => {
      ctx.fillStyle = '#E6E9EE'; ctx.fillRect(-300, 1500, 1700, 40); ctx.fillStyle = '#3A4250'; ctx.fillRect(-300, 1540, 1700, 700);
      ctx.fillStyle = '#2E3542'; for (let k = -1; k < 5; k++) { rr(ctx, k * 290 + 20, 1730, 270, 200, 10); ctx.fill(); } ctx.fillStyle = '#9AA4B2'; for (let k = -1; k < 5; k++) { rr(ctx, k * 290 + 115, 1760, 80, 14, 7); ctx.fill(); }
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(400, 1505, 300, 22, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#E8D2A0'; ctx.fillRect(130, 1420, 540, 80); const r = rng(8); ctx.fillStyle = '#C8A870'; for (let i = 0; i < 70; i++) ctx.fillRect(130 + r() * 530, 1420 + r() * 70, 10, 4);
      const mx = 380 + Math.sin(lt * 0.9) * 30; mouse = proj(c, mx - 110, 1350);
      ctx.fillStyle = '#F4F2F0'; ctx.beginPath(); ctx.ellipse(mx, 1392, 92, 48, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(mx - 92, 1372, 46, 34, -0.2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#F2B8C0'; ctx.beginPath(); ctx.arc(mx - 82, 1332, 18, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(mx - 130, 1368, 7, 0, TAU); ctx.fill(); ctx.fillStyle = '#20141A'; ctx.beginPath(); ctx.arc(mx - 108, 1362, 5, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#F2B8C0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx + 90, 1400); ctx.quadraticCurveTo(mx + 170, 1430, mx + 200, 1380); ctx.stroke();
      ctx.fillStyle = 'rgba(220,240,255,.18)'; ctx.fillRect(120, 1260, 560, 240); ctx.strokeStyle = 'rgba(240,250,255,.8)'; ctx.lineWidth = 6; ctx.strokeRect(120, 1260, 560, 240);
      ctx.strokeStyle = '#8A94A4'; ctx.lineWidth = 5; for (let x = 140; x < 680; x += 30) { ctx.beginPath(); ctx.moveTo(x, 1260); ctx.lineTo(x, 1232); ctx.stroke(); } ctx.fillStyle = '#8A94A4'; ctx.fillRect(116, 1224, 568, 12);
      const hx = 820, hy = 1330; ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(hx, 1505, 100, 14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A6270'; ctx.fillRect(hx - 14, hy + 80, 28, 100); rr(ctx, hx - 70, 1480, 140, 24, 8); ctx.fill();
      ctx.fillStyle = '#F4F4F0'; ctx.beginPath(); ctx.arc(hx, hy, 100, 0, TAU); ctx.fill(); ctx.strokeStyle = '#5A6270'; ctx.lineWidth = 12; ctx.stroke();
      ctx.lineWidth = 16; ctx.strokeStyle = C.heat; ctx.beginPath(); ctx.arc(hx, hy, 72, Math.PI * 0.8, Math.PI * 1.2); ctx.stroke(); ctx.strokeStyle = C.good; ctx.beginPath(); ctx.arc(hx, hy, 72, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke(); ctx.strokeStyle = C.water; ctx.beginPath(); ctx.arc(hx, hy, 72, Math.PI * 1.8, Math.PI * 2.2); ctx.stroke();
      const na = Math.PI * (1.5 - 0.42 * E.out(clamp((t - at('L7:الناشف') + 0.3) / 0.8))) + Math.sin(lt * 3) * 0.02; ctx.strokeStyle = '#20242C'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(na) * 80, hy + Math.sin(na) * 80); ctx.stroke(); ctx.fillStyle = '#20242C'; ctx.beginPath(); ctx.arc(hx, hy, 10, 0, TAU); ctx.fill();
    });
    const lx = 560, ly = 790, lr = 160, ql = E.back(clamp((t - at('L7:يضعف') + 0.4) / 0.6));
    if (ql > 0) {
      ctx.save(); ctx.globalAlpha = clamp(ql); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(mouse[0], mouse[1]); ctx.lineTo(lx - lr * 0.7, ly + lr * 0.7); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(lx, ly); ctx.scale(ql, ql);
      ctx.fillStyle = 'rgba(10,14,22,.92)'; ctx.beginPath(); ctx.arc(0, 0, lr + 12, 0, TAU); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, lr, 0, TAU); ctx.clip();
      const bg = ctx.createLinearGradient(0, -lr, 0, lr); bg.addColorStop(0, '#3A1A2A'); bg.addColorStop(1, '#6A2A40'); ctx.fillStyle = bg; ctx.fillRect(-lr, -lr, lr * 2, lr * 2);
      ctx.fillStyle = '#D87890'; ctx.fillRect(-lr, 80, lr * 2, 120);
      const sp = lerp(6, 1.6, qw), amp = lerp(0.5, 0.18, qw), droop = lerp(0, 0.5, qw);
      ctx.strokeStyle = '#F6C2D0'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let x = -lr; x < lr; x += 14) { const ph = Math.sin(lt * sp + x * 0.08) * amp + droop; ctx.beginPath(); ctx.moveTo(x, 82); ctx.quadraticCurveTo(x + Math.sin(ph) * 30, 40, x + Math.sin(ph) * 60, 82 - Math.cos(ph) * 80); ctx.stroke(); }
      ctx.fillStyle = `rgba(230,240,180,${lerp(0.5, 0.75, qw)})`; ctx.beginPath(); ctx.moveTo(-lr, -40); for (let x = -lr; x <= lr; x += 20) ctx.lineTo(x, -30 + Math.sin(x * 0.03 + lt * lerp(1.6, 0.3, qw)) * 10 + qw * 20); ctx.lineTo(lr, -90); ctx.lineTo(-lr, -90); ctx.fill();
      ctx.restore(); ctx.strokeStyle = '#E8ECF2'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, lr + 6, 0, TAU); ctx.stroke(); ctx.restore();
    }
    film(lt, false); scrim(0.8);
    const [cb] = proj(c, 400, 1500), [gb, gy] = proj(c, 820, 1504), lead = (x1, y1, x2, y2, col, q) => q > 0 ? `<svg style="position:absolute;inset:0;opacity:${clamp(q * 3)}" width="${W}" height="${H}"><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="3"/><circle cx="${x2}" cy="${y2}" r="7" fill="${col}"/></svg>` : '';
    const qf = (t - at('L7:الفئران')) / 0.4, qd = (t - at('L7:الناشف')) / 0.4;
    return lead(400, 1600, cb, gy - 30, C.gold, qf) + label(400, 1640, 'فئران', C.gold, qf, 'c')
      + lead(800, 1600, gb, gy + 6, C.heat, qd) + label(800, 1640, 'هوا ناشف', C.heat, qd, 'c')
      + label(620, 1065, 'تنظيف أضعف', C.bad, (t - tw - 0.1) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 9. a sink: hands, soap and water
  function sink(lt, t) {
    const k0 = { x: 540, y: 1180, z: 1.18 }, c = camera([k0, { t: 3, x: 540, y: 1140, z: 1.04 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#1E262E'); wg.addColorStop(1, '#3A4654'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    const qs = E.out(clamp((t - at('L8:والصابون') + 0.3) / 1.0));
    withCam(camD(c, k0, 0.8), () => { ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4; for (let x = -200; x < 1400; x += 130) { ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 1500); ctx.stroke(); } for (let y = 300; y < 1500; y += 130) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(1400, y); ctx.stroke(); }
      glow(120, 820, 420, 'rgba(255,225,170,A)', 0.35); ctx.fillStyle = '#C8B89A'; rr(ctx, 90, 780, 60, 90, 20); ctx.fill(); ctx.fillStyle = '#FFE9C0'; ctx.beginPath(); ctx.arc(120, 820, 22, 0, TAU); ctx.fill(); // a wall lamp
      ctx.fillStyle = '#9AA6B2'; rr(ctx, 40, 1190, 200, 16, 6); ctx.fill(); ctx.fillStyle = 'rgba(180,220,240,.7)'; rr(ctx, 80, 1110, 56, 80, 10); ctx.fill(); ctx.fillStyle = '#E8A040'; ctx.fillRect(100, 1060, 8, 70); ctx.fillStyle = '#5AB0E0'; ctx.fillRect(116, 1070, 8, 60); }); // a shelf with a toothbrush cup
    withCam(c, () => {
      ctx.fillStyle = '#E8ECF0'; rr(ctx, -100, 1340, 1300, 90, 20); ctx.fill(); ctx.fillStyle = '#C8D0D8'; ctx.beginPath(); ctx.ellipse(540, 1380, 330, 60, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#9AA6B2'; ctx.beginPath(); ctx.ellipse(540, 1385, 290, 44, 0, 0, TAU); ctx.fill();
      // the cabinet under the counter: two doors, handles, a towel on a ring
      ctx.fillStyle = '#4A5462'; ctx.fillRect(-100, 1430, 1300, 700); ctx.fillStyle = '#56606E'; rr(ctx, 40, 1460, 480, 600, 14); ctx.fill(); rr(ctx, 560, 1460, 480, 600, 14); ctx.fill();
      ctx.fillStyle = '#C8D0D8'; rr(ctx, 490, 1560, 14, 90, 7); ctx.fill(); rr(ctx, 576, 1560, 14, 90, 7); ctx.fill();
      ctx.strokeStyle = '#C8D0D8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(880, 1475, 30, 0, Math.PI); ctx.stroke(); ctx.fillStyle = '#E8E0D0'; rr(ctx, 820, 1490, 120, 240, 14); ctx.fill(); ctx.fillStyle = '#C8B8A0'; ctx.fillRect(820, 1690, 120, 12);
      ctx.fillStyle = '#B8C2CC'; rr(ctx, 510, 1000, 60, 320, 20); ctx.fill(); rr(ctx, 430, 1000, 160, 50, 24); ctx.fill(); ctx.fillStyle = '#D8E0E8'; ctx.fillRect(516, 1010, 10, 300);
      ctx.save(); const sg = ctx.createLinearGradient(440, 0, 470, 0); sg.addColorStop(0, 'rgba(170,215,255,.5)'); sg.addColorStop(0.5, 'rgba(230,245,255,.9)'); sg.addColorStop(1, 'rgba(170,215,255,.5)'); ctx.fillStyle = sg; ctx.fillRect(440, 1050, 30, 320); ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(850, 1342, 70, 12, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#7CC8F2'; rr(ctx, 790, 1140, 120, 200, 28); ctx.fill(); ctx.fillStyle = '#E8ECF0'; ctx.fillRect(838, 1090, 24, 52); rr(ctx, 836, 1080, 70, 20, 8); ctx.fill(); kreti(818, 1200, 64, 0.95);
      // two hands rubbing in the stream; the arms run down out of the frame, sleeves pushed up
      const rub = Math.sin(lt * 9) * 18;
      for (const s of [-1, 1]) { ctx.save(); ctx.translate(455 + s * (58 + rub * 0.5 * s), 1230 + rub * s * 0.4); ctx.rotate(-s * 0.22); const hg = ctx.createLinearGradient(-60, 0, 60, 0); hg.addColorStop(0, s < 0 ? '#E8B08A' : '#C88A62'); hg.addColorStop(1, s < 0 ? '#C88A62' : '#E8B08A'); ctx.fillStyle = hg;
        rr(ctx, -50, -60, 100, 130, 44); ctx.fill(); for (let k = 0; k < 4; k++) { rr(ctx, -46 + k * 24, -150 + Math.abs(k - 1.5) * 12, 22, 110, 11); ctx.fill(); } rr(ctx, -s * 40 - 16, -50, 32, 80, 16); ctx.fill(); rr(ctx, -42, 60, 84, 440, 36); ctx.fill();
        ctx.fillStyle = 'rgba(60,40,70,.95)'; rr(ctx, -54, 420, 108, 560, 34); ctx.fill(); ctx.fillStyle = 'rgba(40,26,50,.95)'; rr(ctx, -56, 420, 112, 40, 16); ctx.fill(); ctx.restore(); }
      const r = rng(5); for (let i = 0; i < 46; i++) { const a = r() * TAU, d = r() * 150 * qs; bubble(455 + Math.cos(a) * d * 1.3, 1200 + Math.sin(a) * d * 0.7 + Math.sin(lt * 3 + i) * 4, (8 + r() * 16) * qs, 0.9 * qs); }
    });
    film(lt, true); scrim(0.8);
    return rise((t - at('L8:والصابون')) / 0.45, card(C.water, ICON.clock, `${num('20')} ثانية`), 'position:absolute;left:540px;top:600px;translate:-50% 0');
  }

  // ---------------------------------------------------------------- 10. a clinic counter: the doctor's hand by the flu vaccine
  function clinic(lt, t) {
    const tv = at('L9:لقاح') - at('L9');
    const k0 = { x: 540, y: 1160, z: 1.04 }, c = camera([k0, { t: Math.max(0.4, tv - 0.15), x: 570, y: 1160, z: 1.07 }, { t: tv + 0.6, x: 680, y: 1150, z: 1.18 }, { t: tv + 3, x: 690, y: 1150, z: 1.2 }], lt);
    const wg = ctx.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2A3A48'); wg.addColorStop(0.45, '#8FA8B8'); wg.addColorStop(1, '#9FB8C8'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
    const qb = clamp((t - at('L9:لقاح') + 0.1) / 0.6);
    withCam(camD(c, k0, 0.7), () => {
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 3; for (let x = -300; x < 1500; x += 120) { ctx.beginPath(); ctx.moveTo(x, 700); ctx.lineTo(x, 1270); ctx.stroke(); }
      ctx.fillStyle = '#E8F0F4'; rr(ctx, 60, 900, 340, 320, 16); ctx.fill(); ctx.fillStyle = '#B8D4E4'; rr(ctx, 80, 920, 300, 280, 10); ctx.fill(); ctx.fillStyle = '#E8F0F4'; ctx.fillRect(225, 920, 10, 280); glow(230, 1060, 380, 'rgba(255,255,255,A)', 0.45); // a window
      ctx.fillStyle = '#3AA0C8'; rr(ctx, 900, 1000, 160, 180, 14); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(966, 1030, 28, 120); ctx.fillRect(920, 1076, 120, 28); // a clinic cross sign
      ctx.fillStyle = '#7A9AAE'; ctx.fillRect(-300, 1270, 1800, 14);
    });
    withCam(c, () => {
      ctx.fillStyle = '#F2F5F8'; ctx.fillRect(-300, 1300, 1800, 40);
      const fg = ctx.createLinearGradient(0, 1340, 0, 2100); fg.addColorStop(0, '#8A6A50'); fg.addColorStop(1, '#4A3626'); ctx.fillStyle = fg; ctx.fillRect(-300, 1340, 1800, 800); // the counter front, wood
      ctx.strokeStyle = 'rgba(40,24,14,.45)'; ctx.lineWidth = 6; for (let x = -260; x < 1500; x += 300) { rr(ctx, x, 1390, 260, 520, 12); ctx.stroke(); }
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(540, 1306, 330, 20, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#E4EBF2'; rr(ctx, 230, 1230, 620, 76, 20); ctx.fill(); ctx.strokeStyle = '#AAB8C6'; ctx.lineWidth = 4; rr(ctx, 230, 1230, 620, 76, 20); ctx.stroke();
      // the vaccine box (springs up on the word), a vial, a capped syringe, cotton
      ctx.save(); const s = 0.88 + 0.12 * E.back(qb); ctx.translate(730, 1240); ctx.scale(s, s); glow(0, -90, 200, 'rgba(124,242,154,A)', 0.3 * qb);
      ctx.fillStyle = '#FFFFFF'; rr(ctx, -90, -180, 180, 180, 10); ctx.fill(); ctx.fillStyle = C.good; ctx.fillRect(-90, -140, 180, 26); kreti(-30, -90, 60, 0.95); ctx.restore();
      ctx.fillStyle = 'rgba(220,240,250,.9)'; rr(ctx, 420, 1130, 70, 110, 14); ctx.fill(); ctx.fillStyle = '#3AA0C8'; rr(ctx, 418, 1104, 74, 30, 8); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(420, 1170, 70, 30);
      ctx.save(); ctx.translate(300, 1220); ctx.rotate(-0.08); ctx.fillStyle = 'rgba(240,248,255,.95)'; rr(ctx, -40, -14, 200, 28, 8); ctx.fill(); ctx.fillStyle = '#9AA8B6'; ctx.fillRect(160, -8, 50, 16); ctx.fillStyle = C.cool; rr(ctx, -80, -12, 44, 24, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(560, 1262, 22, 0, TAU); ctx.arc(586, 1268, 18, 0, TAU); ctx.fill();
      // the doctor's arm in a white coat, from the right, the hand resting by the box
      ctx.save(); ctx.translate(1300, 1140); ctx.rotate(0.12); const cg = ctx.createLinearGradient(0, -60, 0, 60); cg.addColorStop(0, '#FFFFFF'); cg.addColorStop(1, '#C8D2DC'); ctx.fillStyle = cg; rr(ctx, -380, -58, 520, 116, 50); ctx.fill();
      ctx.fillStyle = '#AEBBC8'; rr(ctx, -390, -60, 40, 120, 16); ctx.fill(); ctx.fillStyle = '#C88A62'; rr(ctx, -480, -42, 110, 84, 36); ctx.fill(); rr(ctx, -500, -10, 60, 40, 18); ctx.fill(); ctx.restore();
    });
    withCam(camD(c, k0, 1.5), () => { ctx.save(); ctx.filter = 'blur(14px)'; ctx.fillStyle = '#1E2A36'; rr(ctx, -200, 1500, 360, 700, 60); ctx.fill(); ctx.fillStyle = '#2E3E4E'; rr(ctx, -160, 1540, 280, 280, 40); ctx.fill(); ctx.restore(); }); // a chair back in the near foreground
    film(lt, true); scrim(0.85);
    const [bx, by] = proj(c, 730, 1060), ql = (t - at('L9:لقاح') - 0.1) / 0.4;
    return (ql > 0 ? `<svg style="position:absolute;inset:0;opacity:${clamp(ql * 3)}" width="${W}" height="${H}"><path d="M${bx} 808 L${bx} ${by - 6}" stroke="${C.good}" stroke-width="3"/><circle cx="${bx}" cy="${by - 6}" r="7" fill="${C.good}"/></svg>` : '')
      + label(bx, 770, 'لقاح الإنفلونزا', C.good, ql, 'c');
  }

  // ---------------------------------------------------------------- 11. the cold street at night, the end card
  function end(lt, t) {
    duskSky('#05070F', '#18203A', false);
    ctx.save(); ctx.filter = 'blur(8px)'; ctx.drawImage(SKYLINE, -320 - lt * 8, 780); ctx.restore();
    breath(620, 1300, lt, 0.6, 9, -1, 1.0);
    dim(0.78); film(lt, false);
    return CINE.endCard((t - at('L10:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 470, y: 860 }, draw: micro },
    { from: 'L2', enter: { type: 'whipR' }, draw: block },
    { from: 'L3', enter: { type: 'zoom', x: 528, y: 1012 }, draw: (lt, t) => room(lt, t, false) },
    { from: 'L4', enter: { type: 'pull', x: 310, y: 1020 }, draw: noseCut },
    { from: 'L5', enter: { type: 'zoom', x: 500, y: 1080 }, draw: (lt, t) => inside(lt, t, false) },
    { from: 'L6', enter: { type: 'morph' }, draw: (lt, t) => inside(lt, t, true) },
    { from: 'L7', enter: { type: 'iris', x: 540, y: 1100 }, draw: lab },
    { from: 'L8', enter: { type: 'whipR' }, draw: sink },
    { from: 'L8:وافتح', enter: { type: 'reveal', x: 586, y: 1080 }, draw: (lt, t) => room(lt, t, true) },
    { from: 'L9', enter: { type: 'iris', x: 230, y: 1000 }, draw: clinic },
    { from: 'L10', enter: { type: 'reveal', x: 540, y: 875, color: 'rgba(192,139,255,A)' }, draw: end }
  ];
})();
