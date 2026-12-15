// Reel: the power is back? Do not restart the fridge at once. 15 Dec 2026 (Iraq: daily power cuts, national grid + generators).
// Facts: Secop (Danfoss Lectures, "Operational defects in hermetic compressors and refrigerating systems"): pressure equalizing takes
// about 5 minutes in most refrigerators; an early start = locked rotor, the full starting current, the motor protector trips within
// seconds; frequent tripping can in time destroy the protector and perhaps the starting winding. LG manual: wait 5 minutes or longer
// before reconnecting the plug, the compressor needs time to decompress. Samsung manual: wait at least five minutes.
// FDA / CDC / USDA: an unopened refrigerator keeps food cold for about 4 hours.
// Drawn only. Worlds: a kitchen at night, the lights come back (Kreti magnet on the fridge) → whipL: the back of the fridge → zoom into
// the cut-open compressor → dip (power cut): two gas chambers and the thin tube → reveal (power back): the stuck compressor → pull:
// the neighbourhood, lights on and off → zoom through a window: the kitchen by day, plug, timer, cold inside → morph: end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const box = (g, x, y, w, h, r, f) => { g.fillStyle = f; rr(g, x, y, w, h, r); g.fill(); };
  const lin = (g, x0, y0, x1, y1, ...s) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col.replace('A', a)); q.addColorStop(1, col.replace('A', 0)); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { if (a > 0) { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); } };
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const scrim = (a = 0.7) => { ctx.fillStyle = lin(ctx, 0, 180, 0, 640, `rgba(6,5,10,${a})`, 'rgba(6,5,10,0)'); ctx.fillRect(0, 0, W, 640); };
  const toS = c => (x, y) => ({ x: Math.round(W / 2 + (x - c.x) * c.z), y: Math.round(H / 2 + (y - c.y) * c.z) });
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.94);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const X = 'M6 6 L18 18 M18 6 L6 18', PLUG = 'M9 2 V7 M15 2 V7 M6 7 H18 V11 a6 6 0 0 1 -12 0 Z M12 17 V22', GAUGE = 'M4 17 a9 9 0 1 1 16 0 M12 13 L16 8', SNOW = 'M12 2 V22 M3.5 7 L20.5 17 M20.5 7 L3.5 17', LOOP = 'M20 12 a8 8 0 1 1 -2.5 -5.8 M20 3 V7 H16';
  const kreti = (x, y, s) => { if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); };
  const mix = (a, b, u) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(u)))).join(',')})`; };
  const q = (a, t, d = 0.4) => (t - at(a) + 0.05) / d;

  // ================================================================ world: the kitchen (fridge, window, counter, socket)
  const FX = 330, FY = 760, FW = 400, FH = 860; // the fridge
  const KIT = layer(1900, 2500, g => { g.translate(400, 300);
    g.fillStyle = lin(g, 0, -300, 0, 1640, '#8D7A8E', '#C9A98F'); g.fillRect(-400, -300, 1900, 1940);
    // wall tiles behind the counter
    for (let y = 900; y < 1260; y += 72) for (let x = 760; x < 1500; x += 104) box(g, x + ((y / 72) % 2 ? 0 : -52), y, 98, 66, 6, ['#E9DFD2', '#E2D5C6', '#EDE6DB'][(x * 7 + y * 3) % 3]);
    // floor with perspective lines
    g.fillStyle = lin(g, 0, 1620, 0, 2200, '#A97C58', '#5C3D2A'); g.fillRect(-400, 1620, 1900, 600);
    g.strokeStyle = 'rgba(60,34,20,.4)'; g.lineWidth = 4; for (let k = -12; k < 22; k++) { g.beginPath(); g.moveTo(540 + (k * 100 - 540) * 0.9, 1620); g.lineTo(540 + (k * 100 - 540) * 2.1, 2200); g.stroke(); } for (const y of [1660, 1730, 1840, 2010]) { g.beginPath(); g.moveTo(-400, y); g.lineTo(1500, y); g.stroke(); }
    g.fillStyle = '#6E4B38'; g.fillRect(-400, 1596, 1900, 26);
    // window frame (glass is drawn live)
    box(g, -40, 740, 320, 440, 12, '#5B4034'); box(g, -60, 1176, 360, 26, 6, '#7A5848');
    // counter: cabinets, top, drawers
    box(g, 776, 1300, 760, 300, 6, lin(g, 776, 0, 1400, 0, '#6F8F86', '#557269')); for (const x of [800, 986, 1172]) { box(g, x, 1330, 168, 246, 8, 'rgba(255,255,255,.10)'); g.fillStyle = '#E8C890'; g.fillRect(x + 66, 1350, 36, 8); }
    box(g, 756, 1262, 780, 42, 6, '#E9E2D6'); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(776, 1304, 760, 10);
    // teapot and cups on the counter
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(1080, 1262, 80, 9, 0, 0, TAU); g.fill();
    g.fillStyle = lin(g, 1020, 0, 1140, 0, '#F2F5F8', '#9AA6B2'); g.beginPath(); g.moveTo(1030, 1262); g.quadraticCurveTo(1000, 1160, 1060, 1150); g.lineTo(1100, 1150); g.quadraticCurveTo(1160, 1160, 1130, 1262); g.closePath(); g.fill(); g.beginPath(); g.moveTo(1036, 1200); g.lineTo(990, 1160); g.lineTo(1000, 1152); g.lineTo(1046, 1178); g.closePath(); g.fill(); g.strokeStyle = '#8A96A2'; g.lineWidth = 10; g.beginPath(); g.arc(1136, 1204, 28, -1.2, 1.3); g.stroke(); box(g, 1062, 1134, 36, 16, 8, '#3A3A44');
    // socket plate
    box(g, 852, 1020, 96, 96, 14, '#FBF8F2'); g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 3; rr(g, 852, 1020, 96, 96, 14); g.stroke(); g.fillStyle = '#3A3036'; for (const [x, y] of [[882, 1078], [918, 1078]]) { g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); } g.fillRect(894, 1042, 12, 16);
    // fridge shadow and body (two doors)
    g.fillStyle = 'rgba(40,20,10,.35)'; g.beginPath(); g.ellipse(FX + FW / 2 + 14, 1628, 240, 20, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(50,28,20,.22)'; g.fillRect(FX + FW, FY + 20, 26, FH - 20);
    box(g, FX, FY, FW, FH - 12, 26, lin(g, FX, 0, FX + FW, 0, '#AEB9C6', '#F3F7FB', '#DCE4EC', '#95A2B0')); box(g, FX + 20, FY + FH - 24, 50, 26, 4, '#2A2A30'); box(g, FX + FW - 70, FY + FH - 24, 50, 26, 4, '#2A2A30');
    g.fillStyle = '#5E6974'; g.fillRect(FX + 4, FY + 268, FW - 8, 9); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(FX + 4, FY + 277, FW - 8, 4);
    box(g, FX + 26, FY + 110, 18, 136, 9, '#6C7884'); box(g, FX + 26, FY + 310, 18, 210, 9, '#6C7884');
    // magnets and a note
    box(g, FX + 238, FY + 330, 96, 110, 6, '#FFF4B8'); g.fillStyle = '#C9B66A'; for (let k = 0; k < 4; k++) g.fillRect(FX + 252, FY + 356 + k * 20, 68 - (k % 2) * 20, 5); g.fillStyle = '#E0506A'; g.beginPath(); g.arc(FX + 286, FY + 332, 11, 0, TAU); g.fill();
    // wall clock-free shelf with jars, upper right
    box(g, 830, 800, 560, 22, 5, '#7A5848'); for (const [x, h, col] of [[860, 84, '#C8793F'], [950, 100, '#8FAE5A'], [1040, 76, '#D9B85A'], [1130, 96, '#A8504A']]) { box(g, x, 800 - h, 64, h, 12, 'rgba(255,255,255,.35)'); box(g, x + 5, 800 - h * 0.65, 54, h * 0.65 - 4, 8, col); box(g, x + 4, 790 - h, 56, 16, 5, '#5B4034'); }
  });
  const WINDOW = (day, lt, pw) => { // live glass: night skyline with lights that follow the power, or a winter day
    ctx.save(); rr(ctx, -22, 758, 284, 404, 4); ctx.clip();
    ctx.fillStyle = day ? lin(ctx, 0, 758, 0, 1162, '#7FB6DE', '#DCEBF2') : lin(ctx, 0, 758, 0, 1162, '#0E1638', '#2C3566'); ctx.fillRect(-22, 758, 284, 404);
    if (day) { ctx.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(40 + k * 44 + lt * 5, 850 + Math.sin(k * 2) * 10, 46, 18, 0, 0, TAU); ctx.fill(); } } else { ctx.fillStyle = '#F2EBD0'; ctx.beginPath(); ctx.arc(196, 826, 22, 0, TAU); ctx.fill(); add(() => glow(196, 826, 110, 'rgba(200,215,255,A)', 0.35)); }
    const r = rng(9); for (let x = -22; x < 262;) { const w = 40 + r() * 46, h = 80 + r() * 140; ctx.fillStyle = day ? '#B89E86' : '#121833'; ctx.fillRect(x, 1162 - h, w, h); for (let y = 1162 - h + 14; y < 1150; y += 26) for (let i = x + 8; i < x + w - 10; i += 18) { const on = r() > 0.45; if (!day && on) { ctx.fillStyle = `rgba(255,214,130,${0.06 + 0.85 * pw})`; ctx.fillRect(i, y, 9, 13); } else if (day) { ctx.fillStyle = '#8E7663'; ctx.fillRect(i, y, 9, 13); } } x += w + 4; }
    ctx.restore(); ctx.fillStyle = '#5B4034'; ctx.fillRect(114, 758, 12, 404); ctx.fillRect(-22, 940, 284, 10);
  };
  // st: pw 0..1 (mains on), day, plug 0 (in) .. 1 (out), xray 0..1 (see inside through the closed door), led
  function kitchen(c, lt, st) {
    const pw = st.pw, day = st.day;
    ctx.fillStyle = '#2A2028'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(KIT, -400, -300); WINDOW(day, lt, pw);
      // the lamp on its cord
      ctx.strokeStyle = '#3A2C30'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(620, -300); ctx.lineTo(620, 320); ctx.stroke();
      // Kreti magnet
      box(ctx, FX + 246, FY + 88, 110, 110, 24, '#FFFFFF'); kreti(FX + 301, FY + 143, 92);
      // the cable: from behind the fridge up to the plug
      const pu = E.inout(clamp(st.plug || 0)), px = lerp(900, 840, pu), py = lerp(1068, 1330, pu);
      ctx.strokeStyle = '#2E2A32'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(FX + FW - 4, 1540); ctx.bezierCurveTo(800, 1590, lerp(775, 800, pu), lerp(1180, 1600, pu), px, py + 40); ctx.stroke();
      if (pu > 0.02) { ctx.fillStyle = '#C9CED6'; ctx.fillRect(px - 22, py - 46, 10, 30); ctx.fillRect(px + 12, py - 46, 10, 30); }
      box(ctx, px - 36, py - 22, 72, 66, 16, lin(ctx, px - 36, 0, px + 36, 0, '#4A4552', '#2A2630'));
      // darkness when the mains is off (night only); moonlight from the window stays
      if (!day) { const dk = 0.78 * (1 - pw); ctx.fillStyle = `rgba(9,12,38,${dk})`; ctx.fillRect(-400, -300, 1900, 2500); if (dk > 0.05) { add(() => { glow(120, 960, 620, 'rgba(90,120,220,A)', 0.4 * (1 - pw)); ctx.fillStyle = lin(ctx, 120, 1160, 480, 1860, `rgba(120,150,240,${0.16 * (1 - pw)})`, 'rgba(120,150,240,0)'); ctx.beginPath(); ctx.moveTo(-20, 1160); ctx.lineTo(260, 1160); ctx.lineTo(760, 1900); ctx.lineTo(240, 1900); ctx.closePath(); ctx.fill(); }); } }
      // the lamp light
      ctx.fillStyle = day ? '#D8C8A8' : mix('#4A4450', '#FFE9B8', pw); ctx.beginPath(); ctx.moveTo(520, 400); ctx.quadraticCurveTo(530, 320, 620, 316); ctx.quadraticCurveTo(710, 320, 720, 400); ctx.closePath(); ctx.fill();
      if (!day && pw > 0) add(() => { glow(620, 420, 900, 'rgba(255,180,90,A)', 0.2 * pw); glow(620, 410, 120, 'rgba(255,220,160,A)', 0.4 * pw); });
      if (day) add(() => { ctx.fillStyle = lin(ctx, 120, 800, 620, 1860, 'rgba(255,236,190,.2)', 'rgba(255,236,190,0)'); ctx.beginPath(); ctx.moveTo(-20, 760); ctx.lineTo(260, 760); ctx.lineTo(980, 1900); ctx.lineTo(300, 1900); ctx.closePath(); ctx.fill(); });
      // cold inside, seen through the closed door
      const xr = clamp(st.xray || 0); if (xr > 0) { const ix = FX + 62, iy = FY + 300, iw = 314, ih = 500; ctx.save(); ctx.globalAlpha = xr; box(ctx, ix, iy, iw, ih, 22, lin(ctx, 0, iy, 0, iy + ih, '#E9FAFF', '#A9DDF2'));
        ctx.save(); rr(ctx, ix, iy, iw, ih, 22); ctx.clip();
        for (const y of [150, 310]) { ctx.fillStyle = 'rgba(80,130,160,.65)'; ctx.fillRect(ix, iy + y, iw, 9); }
        const B = iy + 150, M = iy + 310, D = iy + ih;
        box(ctx, ix + 28, B - 112, 50, 112, 12, '#FFFFFF'); box(ctx, ix + 40, B - 130, 26, 22, 5, '#4A90D9'); box(ctx, ix + 28, B - 76, 50, 34, 0, '#8CC4F0'); // milk
        box(ctx, ix + 100, B - 84, 64, 84, 12, '#D86A4A'); box(ctx, ix + 98, B - 98, 68, 18, 6, '#F0E4D0'); // jar
        for (let k = 0; k < 4; k++) { ctx.fillStyle = '#F6E3C8'; ctx.beginPath(); ctx.ellipse(ix + 198 + k * 28, B - 18, 13, 18, 0, 0, TAU); ctx.fill(); } box(ctx, ix + 182, B - 14, 116, 14, 5, '#B0A28C'); // eggs
        box(ctx, ix + 26, M - 74, 128, 74, 14, 'rgba(255,255,255,.85)'); box(ctx, ix + 36, M - 46, 108, 38, 10, '#E8B04A'); box(ctx, ix + 20, M - 84, 140, 16, 6, '#58AEFF'); // box of rice
        for (let k = 0; k < 3; k++) { ctx.fillStyle = '#E4483E'; ctx.beginPath(); ctx.arc(ix + 196 + k * 42, M - 22, 22, 0, TAU); ctx.fill(); ctx.fillStyle = '#4E9A42'; ctx.fillRect(ix + 190 + k * 42, M - 48, 12, 9); }
        box(ctx, ix + 14, D - 130, iw - 28, 118, 14, 'rgba(255,255,255,.4)'); for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? '#5FB04E' : '#7CC462'; ctx.beginPath(); ctx.ellipse(ix + 50 + k * 54, D - 62, 34, 42, k, 0, TAU); ctx.fill(); }
        for (let k = 0; k < 26; k++) { const r = rng(60 + k), x = ix + r() * iw, y = iy + ((r() * ih + lt * (14 + r() * 16)) % ih); ctx.fillStyle = `rgba(255,255,255,${0.5 + r() * 0.4})`; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 3, 0, TAU); ctx.fill(); }
        ctx.restore(); ctx.strokeStyle = C.cool; ctx.lineWidth = 7; rr(ctx, ix, iy, iw, ih, 22); ctx.stroke(); ctx.restore(); add(() => glow(ix + iw / 2, iy + ih / 2, 420, 'rgba(127,224,255,A)', 0.2 * xr)); }
    });
  }

  // ================================================================ world: the back of the fridge (condenser grid, compressor)
  const BACK = layer(1700, 2500, g => { g.translate(300, 300);
    g.fillStyle = lin(g, 0, -300, 0, 2200, '#4A3A48', '#2C2230'); g.fillRect(-300, -300, 1700, 2500);
    for (let y = -280; y < 1660; y += 110) for (let x = -300; x < 1400; x += 160) { g.strokeStyle = 'rgba(255,255,255,.045)'; g.lineWidth = 3; g.strokeRect(x + ((y / 110) % 2 ? 60 : 0), y, 160, 110); }
    g.fillStyle = lin(g, 0, 1690, 0, 2200, '#6A4A38', '#2E1E18'); g.fillRect(-300, 1690, 1700, 520);
    g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(560, 1712, 480, 36, 0, 0, TAU); g.fill();
    box(g, 140, 420, 800, 1280, 24, lin(g, 140, 0, 940, 0, '#B9C2CC', '#8C97A3')); box(g, 168, 450, 744, 1220, 14, '#59636E');
    // condenser: thin wires and the serpentine tube
    g.strokeStyle = '#2B3138'; g.lineWidth = 4; for (let x = 210; x < 880; x += 22) { g.beginPath(); g.moveTo(x, 490); g.lineTo(x, 1190); g.stroke(); }
    const serp = () => { g.beginPath(); for (let k = 0; k < 8; k++) { const y = 520 + k * 88; if (k % 2 === 0) { if (!k) g.moveTo(230, y); g.lineTo(840, y); g.arc(840, y + 44, 44, -Math.PI / 2, Math.PI / 2); } else { g.lineTo(230, y); if (k < 7) g.arc(230, y + 44, 44, -Math.PI / 2, Math.PI / 2, true); } } g.stroke(); };
    g.lineCap = 'round'; g.strokeStyle = '#14181C'; g.lineWidth = 24; serp(); g.strokeStyle = '#3B434C'; g.lineWidth = 12; serp();
    // machine bay
    box(g, 190, 1260, 700, 400, 16, lin(g, 0, 1260, 0, 1660, '#15181D', '#2A3038')); g.fillStyle = '#0E1014'; g.fillRect(190, 1640, 700, 20);
    box(g, 330, 1618, 420, 26, 8, '#6A747F'); for (const x of [370, 690]) { box(g, x, 1600, 26, 24, 5, '#15181D'); }
  });
  function back(c, lt, st) {
    ctx.fillStyle = '#1A141C'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.drawImage(BACK, -300, -300);
      add(() => { for (let k = 0; k < 8; k++) { ctx.fillStyle = `rgba(255,140,60,${0.10 + 0.05 * Math.sin(lt * 3 - k)})`; ctx.fillRect(230, 510 + k * 88, 610, 20); } });
      const j = Math.sin(lt * 70) * 1.6; ctx.save(); ctx.translate(540 + j, 1480);
      // pipes out of the dome: hot up to the grid, cool from the inside
      ctx.lineCap = 'round'; const pipe = (col, hi, p) => { ctx.strokeStyle = col; ctx.lineWidth = 24; p(); ctx.strokeStyle = hi; ctx.lineWidth = 8; p(); };
      pipe('#A8552A', '#FFB070', () => { ctx.beginPath(); ctx.moveTo(-120, -40); ctx.bezierCurveTo(-250, -60, -270, -160, -270, -330); ctx.stroke(); });
      pipe('#2F7FA8', '#9FE6FF', () => { ctx.beginPath(); ctx.moveTo(130, -40); ctx.bezierCurveTo(260, -60, 275, -150, 275, -250); ctx.stroke(); });
      ctx.fillStyle = lin(ctx, -160, 0, 160, 0, '#0E1014', '#4A535E', '#14171B'); ctx.beginPath(); ctx.moveTo(-165, 120); ctx.quadraticCurveTo(-178, -130, 0, -138); ctx.quadraticCurveTo(178, -130, 165, 120); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#080A0C'; ctx.fillRect(-176, 20, 352, 18);
      ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(-60, -88, 52, 16, -0.4, 0, TAU); ctx.fill(); box(ctx, 80, 46, 74, 64, 8, '#D8DCE2'); ctx.restore();
      const a = st.hl || 0; add(() => glow(540, 1460, 360, 'rgba(192,139,255,A)', 0.4 * a)); if (a > 0) { ctx.strokeStyle = C.brand; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 1470, 226 * (0.7 + 0.3 * E.back(clamp(a))), 0, TAU); ctx.stroke(); }
    });
  }

  // ================================================================ world: inside the compressor (cut open)
  const SHOP = layer(1700, 2500, g => { g.fillStyle = lin(g, 0, 0, 0, 2500, '#1B2230', '#0E0F18'); g.fillRect(0, 0, 1700, 2500); const r = rng(21); g.filter = 'blur(10px)'; for (let k = 0; k < 9; k++) { g.strokeStyle = `rgba(90,110,140,${0.12 + r() * 0.12})`; g.lineWidth = 26; g.beginPath(); g.moveTo(0, 200 + k * 260); g.lineTo(1700, 200 + k * 260); g.stroke(); } g.strokeStyle = 'rgba(110,135,170,.16)'; g.lineWidth = 12; for (let x = 60; x < 1700; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1300); g.stroke(); } g.fillStyle = 'rgba(130,155,190,.10)'; g.fillRect(120, 1250, 1460, 560); g.filter = 'none'; const b = g.createRadialGradient(850, 1100, 50, 850, 1100, 950); b.addColorStop(0, 'rgba(120,150,210,.22)'); b.addColorStop(1, 'rgba(120,150,210,0)'); g.fillStyle = b; g.fillRect(0, 0, 1700, 2500); });
  const mol = (x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, TAU); ctx.fill(); };
  // bouncing molecules in a rect, density n; a pure function of time
  const tri = (v, a, b) => { const L = b - a; let u = ((v % (2 * L)) + 2 * L) % (2 * L); return a + (u > L ? 2 * L - u : u); };
  const gas = (seed, n, x, y, w, h, r, col, lt, sp) => { const q0 = rng(seed); for (let k = 0; k < n; k++) { const vx = (q0() - 0.5) * sp, vy = (q0() - 0.5) * sp; mol(tri(q0() * 2 * w + vx * lt, r, w - r) + x, tri(q0() * 2 * h + vy * lt, r, h - r) + y, r, col); } };
  // st: ang (crank angle), heat 0..1, shake, hi / lo label glow, trip 0..1 (protector opens), amps 0..1
  function comp(c, lt, st) {
    ctx.fillStyle = '#0E0F18'; ctx.fillRect(0, 0, W, H); ctx.drawImage(SHOP, -310 - (c.x - 540) * 0.3, -290 - (c.y - 1100) * 0.3);
    withCam(c, () => { box(ctx, -400, 1636, 1900, 26, 0, '#4A5666'); ctx.fillStyle = lin(ctx, 0, 1662, 0, 2300, '#232B38', '#0C0E14'); ctx.fillRect(-400, 1662, 1900, 900);
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(540, 1646, 340, 22, 0, 0, TAU); ctx.fill(); for (const x of [330, 680]) box(ctx, x, 1590, 72, 54, 10, '#2A3038');
      const sx = (st.shake || 0) * Math.sin(lt * 95) * 7, ht = st.heat || 0; ctx.save(); ctx.translate(sx, 0);
      // pipes (wide, glass-cut so the gas shows): left hot discharge, right cool suction
      ctx.lineCap = 'butt'; box(ctx, 60, -400, 110, 1520, 18, '#5A2E18'); box(ctx, 76, -400, 78, 1520, 10, '#2A140A'); box(ctx, 60, 1010, 220, 110, 18, '#5A2E18'); box(ctx, 76, 1026, 210, 78, 10, '#2A140A');
      box(ctx, 910, -400, 110, 1520, 18, '#1E4E66'); box(ctx, 926, -400, 78, 1520, 10, '#0A1E2A'); box(ctx, 800, 1010, 220, 110, 18, '#1E4E66'); box(ctx, 796, 1026, 208, 78, 10, '#0A1E2A');
      gas(31, 110, 78, -380, 74, 1480, 13, '#FFA243', lt, 190); gas(33, 28, 928, -380, 74, 1480, 12, '#7FE0FF', lt, 120);
      // the shell, cut open
      const shell = (o) => { ctx.beginPath(); ctx.moveTo(230 - o, 1480); ctx.lineTo(230 - o, 1060); ctx.bezierCurveTo(230 - o, 800 - o, 400, 760 - o, 540, 760 - o); ctx.bezierCurveTo(680, 760 - o, 850 + o, 800 - o, 850 + o, 1060); ctx.lineTo(850 + o, 1480); ctx.bezierCurveTo(850 + o, 1640 + o, 230 - o, 1640 + o, 230 - o, 1480); ctx.closePath(); };
      shell(30); ctx.fillStyle = lin(ctx, 200, 0, 880, 0, '#59636E', '#AEB9C4', '#59636E'); ctx.fill(); shell(0); ctx.fillStyle = lin(ctx, 0, 760, 0, 1620, '#232A36', '#141820'); ctx.fill();
      ctx.save(); shell(0); ctx.clip(); ctx.fillStyle = 'rgba(214,160,60,.55)'; ctx.fillRect(200, 1520 + Math.sin(lt * 2) * 3, 700, 140); ctx.restore();
      // motor: laminated stator, copper windings, rotor
      box(ctx, 310, 1230, 460, 250, 16, '#6B7683'); ctx.strokeStyle = 'rgba(20,26,34,.5)'; ctx.lineWidth = 3; for (let y = 1245; y < 1475; y += 14) { ctx.beginPath(); ctx.moveTo(312, y); ctx.lineTo(768, y); ctx.stroke(); }
      const cop = mix('#C4713A', '#FF3A2A', ht); for (const x of [330, 660]) { box(ctx, x, 1196, 90, 318, 26, cop); ctx.strokeStyle = mix('#7A3C1A', '#A01810', ht); ctx.lineWidth = 5; for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.moveTo(x + 4, 1216 + k * 21); ctx.lineTo(x + 86, 1208 + k * 21); ctx.stroke(); } }
      if (ht > 0) add(() => { for (const x of [375, 705]) glow(x, 1355, 260, 'rgba(255,60,30,A)', 0.6 * ht * (0.85 + 0.15 * Math.sin(lt * 20))); });
      const a = st.ang; box(ctx, 450, 1220, 180, 270, 12, lin(ctx, 450, 0, 630, 0, '#39424D', '#A3AEBA', '#39424D')); ctx.save(); rr(ctx, 450, 1220, 180, 270, 12); ctx.clip(); ctx.fillStyle = 'rgba(20,26,34,.55)'; for (let k = 0; k < 8; k++) { const u = ((a / TAU * 4 + k) % 8 + 8) % 8 / 8; ctx.fillRect(450 + (0.5 - 0.5 * Math.cos(u * Math.PI)) * 180, 1220, 9, 270); } ctx.restore();
      // shaft and crank
      box(ctx, 520, 1080, 40, 150, 8, '#C7D0DA'); const cx = 520, cy = 1066, pin = { x: cx + Math.cos(a) * 46, y: cy }; box(ctx, 478, 1078, 124, 34, 14, '#8D99A6');
      // cylinder block with the piston (compresses to the left)
      box(ctx, 250, 960, 260, 210, 18, '#7C8895'); box(ctx, 262, 1000, 252, 130, 8, '#10141B'); ctx.fillStyle = '#4A5561'; ctx.fillRect(250, 960, 260, 14);
      const pxL = 392 + Math.cos(a) * 46; gas(35, 17, 264, 1002, Math.max(50, pxL - 264), 126, 11, '#FFA243', lt, 170);
      box(ctx, pxL, 1004, 86, 122, 8, lin(ctx, 0, 1004, 0, 1126, '#E8EEF4', '#8D99A6')); ctx.fillStyle = '#39424D'; ctx.fillRect(pxL + 14, 1004, 7, 122); ctx.fillRect(pxL + 28, 1004, 7, 122);
      ctx.strokeStyle = '#C7D0DA'; ctx.lineWidth = 24; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pxL + 62, 1066); ctx.lineTo(pin.x + 20, pin.y); ctx.stroke(); ctx.fillStyle = '#39424D'; ctx.beginPath(); ctx.arc(pin.x + 20, pin.y, 13, 0, TAU); ctx.fill();
      if (st.push > 0) { ctx.save(); ctx.globalAlpha = clamp(st.push); ctx.strokeStyle = '#FFFFFF'; ctx.fillStyle = '#FFFFFF'; ctx.lineWidth = 12; for (let k = 0; k < 3; k++) { const y = 1030 + k * 36, d = (lt * 60) % 14; ctx.beginPath(); ctx.moveTo(282 + d, y); ctx.lineTo(330 + d, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(350 + d, y); ctx.lineTo(328 + d, y - 14); ctx.lineTo(328 + d, y + 14); ctx.closePath(); ctx.fill(); } ctx.restore(); }
      // the discharge stub through the shell wall, the valve plate; sparse suction gas fills the top of the shell
      box(ctx, 150, 1034, 108, 62, 6, '#5A2E18'); box(ctx, 150, 1044, 112, 42, 4, '#2A140A'); gas(37, 7, 150, 1045, 112, 40, 10, '#FFA243', lt, 150); ctx.fillStyle = '#E8EEF4'; ctx.fillRect(258, 1030, 8, 70);
      gas(39, 13, 360, 812, 370, 130, 11, '#7FE0FF', lt, 110);
      // the protector on the shell side: a small box with a contact that opens
      const tr = E.back(clamp(st.trip || 0)); box(ctx, 858, 1270, 150, 150, 18, '#ECEFF3'); box(ctx, 872, 1284, 122, 122, 10, '#1A202A'); const hot = st.trip > 0.5; ctx.strokeStyle = hot ? C.bad : C.good; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(884, 1360); ctx.lineTo(908, 1360); ctx.moveTo(958, 1360); ctx.lineTo(984, 1360); ctx.stroke(); ctx.save(); ctx.translate(908, 1360); ctx.rotate(-0.75 * tr); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(50, 0); ctx.stroke(); ctx.restore();
      if (st.amps > 0) add(() => { const r = rng(Math.floor(lt * 24)); ctx.strokeStyle = `rgba(190,235,255,${0.85 * st.amps})`; ctx.lineWidth = 6; for (const x of [375, 705]) { ctx.beginPath(); ctx.moveTo(x, 1196); for (let k = 1; k < 9; k++) ctx.lineTo(x + (r() - 0.5) * 80, 1196 + k * 38); ctx.stroke(); } });
      ctx.restore();
    });
  }

  // ================================================================ world: two chambers and the thin tube (pressure evens out)
  function tanks(c, lt, p) {
    ctx.fillStyle = '#0E0F18'; ctx.fillRect(0, 0, W, H); ctx.drawImage(SHOP, -310 - (c.x - 540) * 0.3, -290 - (c.y - 1150) * 0.3);
    withCam(c, () => {
      box(ctx, -200, 1500, 1480, 60, 8, '#3A4452'); ctx.fillStyle = lin(ctx, 0, 1560, 0, 2300, '#1E2530', '#0C0E14'); ctx.fillRect(-200, 1560, 1480, 800);
      const L = { x: 110, y: 900 }, R = { x: 620, y: 900 }, w = 350, h = 540, cl = mix('#FFA243', '#7CF29A', p), cr = mix('#7FE0FF', '#7CF29A', p);
      // the thin tube: a long coil between the two
      const tube = () => { ctx.beginPath(); ctx.moveTo(285, 1440); ctx.bezierCurveTo(285, 1640, 420, 1640, 430, 1600); for (let k = 0; k < 5; k++) ctx.bezierCurveTo(430 + k * 44, 1500, 490 + k * 44, 1500, 474 + k * 44, 1600); ctx.bezierCurveTo(660, 1650, 795, 1640, 795, 1440); };
      ctx.lineJoin = 'round'; ctx.strokeStyle = '#B86A3A'; ctx.lineWidth = 26; tube(); ctx.stroke(); ctx.strokeStyle = '#2A140A'; ctx.lineWidth = 13; tube(); ctx.stroke(); ctx.save(); ctx.strokeStyle = cl; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.setLineDash([2, 34]); ctx.lineDashOffset = -420 * p; tube(); ctx.stroke(); ctx.restore();
      [[L, cl, lerp(62, 38, p), 41], [R, cr, lerp(14, 38, p), 43]].forEach(([B, col, n, sd], i) => {
        ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(B.x + w / 2, 1502, 190, 18, 0, 0, TAU); ctx.fill();
        add(() => glow(B.x + w / 2, B.y + h / 2, 420, i ? 'rgba(127,224,255,A)' : 'rgba(255,162,67,A)', 0.22 * (1 - p * 0.6)));
        box(ctx, B.x + 40, B.y + h - 10, w - 80, 70, 10, '#56616E'); box(ctx, B.x, B.y, w, h, 120, 'rgba(160,190,220,.16)'); ctx.save(); rr(ctx, B.x + 8, B.y + 8, w - 16, h - 16, 112); ctx.clip(); gas(sd, Math.round(n), B.x + 26, B.y + 26, w - 52, h - 52, 15, col, lt, 260); ctx.restore();
        ctx.strokeStyle = '#C9D6E2'; ctx.lineWidth = 12; rr(ctx, B.x, B.y, w, h, 120); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(B.x + 40, B.y + 150); ctx.lineTo(B.x + 40, B.y + 360); ctx.stroke();
        // the gauge on top
        const gx = B.x + w / 2, gy = 780; box(ctx, gx - 16, 850, 32, 60, 4, '#B98A4A'); ctx.fillStyle = '#F4F1EA'; ctx.beginPath(); ctx.arc(gx, gy, 92, 0, TAU); ctx.fill(); ctx.strokeStyle = '#B98A4A'; ctx.lineWidth = 14; ctx.stroke(); ctx.lineWidth = 12; const arcs = [[C.cool, 0.8, 1.2], [C.good, 1.2, 1.8], [C.heat, 1.8, 2.2]]; arcs.forEach(([k, s, e]) => { ctx.strokeStyle = k; ctx.beginPath(); ctx.arc(gx, gy, 66, s * Math.PI, e * Math.PI); ctx.stroke(); });
        const v = lerp(i ? 0.9 : 2.1, 1.5, p) * Math.PI + Math.sin(lt * 9 + i) * 0.02; ctx.strokeStyle = '#2A2224'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(v) * 60, gy + Math.sin(v) * 60); ctx.stroke(); ctx.fillStyle = '#2A2224'; ctx.beginPath(); ctx.arc(gx, gy, 12, 0, TAU); ctx.fill();
      });
    });
  }

  // ================================================================ world: the neighbourhood at night (a near house with the fridge in its window)
  const TOWN = layer(2000, 2600, g => { g.translate(460, 340); g.fillStyle = lin(g, 0, -340, 0, 1200, '#0B1130', '#34305E', '#7A4A66'); g.fillRect(-460, -340, 2000, 2600); const r = rng(5); for (let k = 0; k < 120; k++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`; g.beginPath(); g.arc(r() * 2000 - 460, r() * 1000 - 340, 1 + r() * 2, 0, TAU); g.fill(); } });
  const HOUSES = (() => { const r = rng(17), out = []; for (const [row, base, hMin, col] of [[0, 1150, 110, '#241F42'], [1, 1270, 150, '#2E2646']]) { let x = -440; while (x < 1500) { const w = 130 + r() * 110, h = hMin + r() * 130; const wins = []; for (let y = base - h + 26; y < base - 30; y += 50) for (let i = x + 20; i < x + w - 34; i += 46) if (r() > 0.35) wins.push([i, y]); out.push({ x, w, h, base, col, row, wins, tank: r() > 0.5 }); x += w + 8; } } return out; })();
  const HX = 170, HY = 1000, HW = 740, HH = 740; // the near house
  function town(c, lt, st) {
    const pw = st.pw; ctx.fillStyle = '#0B1130'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.drawImage(TOWN, -460 + (c.x - 540) * 0.5, -340);
      for (const b of HOUSES) { ctx.fillStyle = b.col; ctx.fillRect(b.x, b.base - b.h, b.w, b.h + 400); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(b.x, b.base - b.h, b.w, 8); if (b.tank) { box(ctx, b.x + 20, b.base - b.h - 34, 50, 34, 6, b.col); } for (const [x, y] of b.wins) { ctx.fillStyle = mix('#141230', '#FFD27A', pw * (b.row ? 1 : 0.8)); ctx.fillRect(x, y, 22, 28); } }
      if (pw > 0) add(() => { glow(540, 1120, 900, 'rgba(255,190,100,A)', 0.16 * pw); });
      // ground, street
      ctx.fillStyle = lin(ctx, 0, 1700, 0, 2300, '#2A2438', '#12101C'); ctx.fillRect(-460, 1700, 2000, 700); ctx.fillStyle = '#3A3348'; ctx.fillRect(-460, 1700, 2000, 34);
      // the near house: roof parapet, wall, a big window on the kitchen
      box(ctx, HX, HY, HW, HH, 6, lin(ctx, HX, 0, HX + HW, 0, '#6B5148', '#8A6A5A', '#57423C')); ctx.fillStyle = '#9A7A68'; ctx.fillRect(HX - 20, HY - 26, HW + 40, 34); box(ctx, HX + 60, HY - 130, 130, 104, 14, '#B9472F'); ctx.fillStyle = '#8A3222'; ctx.fillRect(HX + 60, HY - 94, 130, 9); // roof tank
      for (let y = HY + 40; y < HY + HH; y += 46) { ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(HX, y, HW, 4); }
      const wx = 270, wy = 1110, ww = 540, wh = 520; box(ctx, wx - 22, wy - 22, ww + 44, wh + 44, 10, '#3E2C28'); ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
      ctx.fillStyle = mix('#15152C', '#C89A66', pw); ctx.fillRect(wx, wy, ww, wh); ctx.fillStyle = mix('#0E0E20', '#B98A5A', pw); ctx.fillRect(wx, wy + wh - 60, ww, 60);
      // the fridge in the room, its motor seen through the bottom
      const fx = 440, fy = wy + 85;
      if (st.wear > 0.75) for (let k = 0; k < 9; k++) { const u = (lt * 0.4 + k / 9) % 1; glow(fx + 206 + u * 34 + Math.sin(k * 2 + lt * 2) * 10, fy + 330 - u * 300, 34 + u * 60, 'rgba(70,62,72,A)', 0.5 * Math.sin(u * Math.PI) * clamp((st.wear - 0.75) * 4)); }
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(fx + 100, fy + 412, 125, 10, 0, 0, TAU); ctx.fill(); box(ctx, fx, fy, 200, 410, 16, lin(ctx, fx, 0, fx + 200, 0, mix('#262C40', '#C4CED8', pw), mix('#39415A', '#F3F7FB', pw))); ctx.fillStyle = mix('#14182A', '#6C7884', pw); ctx.fillRect(fx, fy + 124, 200, 6); box(ctx, fx + 14, fy + 44, 10, 64, 5, mix('#14182A', '#6C7884', pw)); box(ctx, fx + 14, fy + 150, 10, 90, 5, mix('#14182A', '#6C7884', pw));
      box(ctx, fx + 50, fy + 312, 100, 80, 10, '#10131C'); add(() => glow(fx + 100, fy + 382, 90, 'rgba(255,70,40,A)', 0.5 * st.wear)); ctx.fillStyle = mix('#4A535E', '#7A2A20', st.wear); ctx.beginPath(); ctx.moveTo(fx + 68, fy + 382); ctx.quadraticCurveTo(fx + 64, fy + 326, fx + 100, fy + 324); ctx.quadraticCurveTo(fx + 136, fy + 326, fx + 132, fy + 382); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#15181D'; ctx.fillRect(fx + 64, fy + 352, 72, 6); ctx.strokeStyle = mix('#59636E', '#FF8A5A', st.wear); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(fx + 70, fy + 366); ctx.quadraticCurveTo(fx + 56, fy + 350, fx + 58, fy + 318); ctx.stroke(); add(() => glow(fx + 100, fy + 350, 150, 'rgba(255,70,40,A)', 0.3 * st.wear));
      // table with a bowl, lamp
      box(ctx, 690, wy + 330, 130, 16, 4, mix('#1C1830', '#7A5638', pw)); box(ctx, 700, wy + 346, 14, 120, 2, mix('#1C1830', '#7A5638', pw)); ctx.fillStyle = mix('#24203A', '#D9634A', pw); ctx.beginPath(); ctx.arc(750, wy + 308, 34, 0, Math.PI); ctx.fill();
      ctx.strokeStyle = '#2A2228'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(350, wy); ctx.lineTo(350, wy + 70); ctx.stroke(); ctx.fillStyle = mix('#2A2840', '#FFF0C4', pw); ctx.beginPath(); ctx.moveTo(306, wy + 110); ctx.lineTo(394, wy + 110); ctx.lineTo(368, wy + 64); ctx.lineTo(332, wy + 64); ctx.closePath(); ctx.fill(); if (pw > 0) add(() => glow(350, wy + 116, 320, 'rgba(255,210,140,A)', 0.28 * pw));
      ctx.restore(); ctx.fillStyle = '#3E2C28'; ctx.fillRect(wx, wy + 40, ww, 0); if (pw > 0) add(() => { ctx.fillStyle = lin(ctx, 0, wy + wh, 0, 2030, `rgba(255,200,120,${0.22 * pw})`, 'rgba(255,200,120,0)'); ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx + ww, wy + wh); ctx.lineTo(wx + ww + 180, 2050); ctx.lineTo(wx - 180, 2050); ctx.closePath(); ctx.fill(); });
      // power pole and wires in front, a pulse runs along the wire when the power is on
      const wire = (y0, y1) => { ctx.beginPath(); ctx.moveTo(-460, y0); ctx.quadraticCurveTo(-200, y0 + 90, 62, y1); ctx.quadraticCurveTo(140, 960, HX + 4, 1010); };
      ctx.fillStyle = '#1A1424'; ctx.fillRect(50, 700, 24, 1060); ctx.fillRect(-20, 740, 170, 16); ctx.strokeStyle = '#1A1424'; ctx.lineWidth = 6; wire(720, 742); ctx.stroke(); if (pw > 0.3) { ctx.save(); ctx.strokeStyle = C.light; ctx.lineWidth = 7; ctx.setLineDash([26, 90]); ctx.lineDashOffset = -lt * 420; wire(720, 742); ctx.globalAlpha = pw; ctx.stroke(); ctx.restore(); }
    });
  }

  // ================================================================ scenes
  // 1. hook (L0): the kitchen in moonlight, the lights come back, push in to the fridge, red card on "فوراً"
  function hook(lt, t) {
    const tf = at('L0:الثلاجة') - at('L0'), tw = at('L0:فوراً') - at('L0');
    const u = lt - 0.3, pw = u < 0 ? 0 : u < 0.08 ? 0.8 : u < 0.16 ? 0.2 : clamp(0.5 + (u - 0.16) * 3);
    const c = camera([{ x: 440, y: 1060, z: 1.12 }, { t: 0.9, x: 520, y: 1090, z: 0.98 }, { t: Math.max(1.5, tf), x: 530, y: 1130, z: 1.16 }, { t: tw + 0.4, x: 530, y: 1130, z: 1.2, ease: E.out }, { t: tw + 3, x: 530, y: 1145, z: 1.24 }], lt);
    kitchen(c, lt, { pw, day: 0, plug: 0 }); film(lt, true); scrim(0.75);
    return rise(q('L0:فوراً', t), card(C.bad, X, 'مو فوراً!'), center(1600));
  }
  // 2. the back (L1): slide past the grid down to the compressor, ring on "بالمحرك"
  function backS(lt, t) {
    const tm = at('L1:بالمحرك') - at('L1');
    const c = camera([{ x: 470, y: 860, z: 1.0 }, { t: Math.max(0.7, tm), x: 540, y: 1300, z: 1.15 }, { t: tm + 0.9, x: 540, y: 1400, z: 1.5 }, { t: tm + 3, x: 540, y: 1410, z: 1.6 }], lt);
    back(c, lt, { hl: clamp(q('L1:بالمحرك', t)) }); film(lt, false); scrim(0.75);
    return '';
  }
  // 3. inside the compressor, running (L2): amber side on "عالي", cyan side on "واطي"
  function compRun(lt, t) {
    const T0 = at('L2'), th = at('L2:عالي') - T0, tl = at('L2:واطي') - T0;
    const c = camera([{ x: 560, y: 1130, z: 1.2 }, { t: Math.max(1.0, th - 0.5), x: 540, y: 1020, z: 0.92 }, { t: th + 0.2, x: 450, y: 1000, z: 1.06 }, { t: Math.max(th + 0.9, tl), x: 630, y: 1000, z: 1.06 }, { t: tl + 1.2, x: 540, y: 1010, z: 0.95 }], lt);
    comp(c, lt, { ang: lt * 13, heat: 0 }); film(lt, false); scrim(0.75); const P = toS(c), a = P(188, 600), b = P(892, 600);
    return label(Math.max(70, a.x), 606, 'ضغط عالي', C.heat, q('L2:عالي', t), 'r') + label(Math.min(1010, b.x), 606, 'ضغط واطي', C.cool, q('L2:واطي', t), 'l');
  }
  // 4. the power cut (L3): the two chambers even out while the timer runs to 5 minutes
  function tankS(lt, t) {
    const T0 = at('L3'), t5 = at('L3:5') - T0, te = at('L3:يتساوى') - T0;
    const p = E.inout(clamp((t - at('L3:يحتاج')) / Math.max(0.8, te + 0.5 - (at('L3:يحتاج') - T0))));
    const c = camera([{ x: 430, y: 1010, z: 1.2 }, { t: Math.max(0.9, t5 - 0.4), x: 540, y: 1040, z: 1.02 }, { t: Math.max(t5 + 0.6, te), x: 540, y: 1000, z: 0.92 }, { t: te + 2.5, x: 540, y: 1010, z: 0.98 }], lt);
    tanks(c, lt, p); dim(0.5 * (1 - clamp(lt / 0.7))); film(lt, false); scrim(0.75);
    return rise(q('L3:بحدود', t), card(C.good, ICON.clock, 'بحدود ' + num('5') + ' دقايق'), center(1590));
  }
  // 5. the power is back too soon (L4–L5): the rotor jerks and stalls, current, red windings, the protector opens
  function compStuck(lt, t) {
    const T0 = at('L4'), tr = at('L4:يدور') - T0, ta = at('L5:تيار') - T0, ts = at('L5:ويسخن') - T0, tp = at('L5:يفصله') - T0;
    const trip = clamp((t - at('L5:يفصله') + 0.05) / 0.25), live = (1 - trip) * clamp((lt - tr + 0.3) / 0.3);
    const ang = 0.9 + 0.22 * live * Math.sin(lt * 26) * (0.6 + 0.4 * Math.sin(lt * 5));
    const c = camera([{ x: 540, y: 1060, z: 0.92 }, { t: Math.max(0.8, tr), x: 470, y: 1105, z: 1.16 }, { t: Math.max(tr + 1.0, ta - 0.3), x: 460, y: 1113, z: 1.2 }, { t: Math.max(ta + 0.7, ts), x: 540, y: 1113, z: 1.1 }, { t: Math.max(ts + 0.7, tp), x: 660, y: 1113, z: 1.19 }, { t: tp + 2.5, x: 670, y: 1113, z: 1.21 }], lt);
    comp(c, lt, { ang, shake: live * 0.8, push: clamp((t - at('L4:والضغط')) / 0.3) * (t < at('L5') ? 1 : 0), heat: clamp((t - at('L5:ويسخن') + 0.6) / 0.9) * (1 - 0.35 * trip), amps: clamp((t - at('L5:تيار')) / 0.2) * (1 - trip), trip }); film(lt, false); scrim(0.75);
    const L5 = t >= at('L5') - 0.05;
    return (!L5 ? rise(q('L4:يخليه', t), card(C.bad, X, 'المحرك ما يدور!'), center(1590)) : '') + (L5 ? (trip <= 0 ? rise(q('L5:عالي', t), card(C.light, ICON.bolt, 'تيار عالي'), center(1590)) : rise(q('L5:يفصله', t), card(C.good, ICON.shield, 'الحماية فصلته'), center(1590))) : '');
  }
  // 6. the neighbourhood (L6–L7): the power drops and returns again and again, the motor glows more; then calm (off) vs the quick return
  function townS(lt, t) {
    const T0 = at('L6'), tb = at('L6:يحترق') - T0, t7 = at('L7') - T0, to = at('L7:بالانقطاع') - T0, tr = at('L7:بالرجعة') - T0;
    let pw, wear; if (t < at('L7') - 0.1) { const ph = (lt % 0.95) / 0.95; pw = ph < 0.4 ? clamp(1 - (ph - 0.0) * 14) : clamp((ph - 0.4) * 14); wear = clamp(lt / Math.max(1, tb + 0.3)); } else if (t < at('L7:بالرجعة') - 0.05) { pw = clamp(1 - (t - at('L7') + 0.1) * 5); wear = 1 - clamp((t - at('L7')) / 0.6); } else { const u = t - at('L7:بالرجعة') + 0.05; pw = clamp(u * 9); wear = clamp(u / 0.5); }
    const c = camera([{ x: 540, y: 1330, z: 1.5 }, { t: 1.2, x: 540, y: 1180, z: 0.94 }, { t: Math.max(1.8, tb), x: 540, y: 1270, z: 1.15 }, { t: Math.max(t7 + 0.5, to), x: 520, y: 1150, z: 0.92 }, { t: Math.max(to + 0.5, tr + 0.4), x: 540, y: 1270, z: 1.15 }, { t: tr + 3, x: 540, y: 1272, z: 1.19 }], lt);
    town(c, lt, { pw, wear }); film(lt, true); scrim(0.75);
    const L7 = t >= at('L7') - 0.05;
    return (!L7 ? rise(q('L6:يحترق', t), card(C.bad, LOOP, 'التكرار ممكن يضره'), center(1590)) : t < at('L7:بالرجعة') - 0.08 ? rise(q('L7:بالانقطاع', t), card(C.good, ICON.check, 'الانقطاع ما يضر المحرك'), center(1590)) : rise(q('L7:بالرجعة', t), card(C.bad, ICON.warn, 'الرجعة السريعة'), center(1590)));
  }
  // 7. what to do (L8–L9): by day; the plug comes out, the timer ring fills, then the cold food through the closed door
  function tips(lt, t) {
    const T0 = at('L8'), tu = at('L8:افصل') - T0, tw = at('L8:انتظر') - T0, t9 = at('L9') - T0, tc = at('L9:مسدود') - T0;
    const plug = t < at('L9') - 0.3 ? clamp((t - at('L8:افصل')) / 0.5) : 1;
    const c = camera([{ x: 500, y: 1120, z: 0.98 }, { t: Math.max(0.8, tu - 0.1), x: 720, y: 1075, z: 1.2 }, { t: tu + 0.9, x: 720, y: 1112, z: 1.2 }, { t: Math.max(tu + 1.4, tw), x: 560, y: 1210, z: 1.08 }, { t: Math.max(tw + 0.9, t9 + 0.2), x: 540, y: 1220, z: 1.12 }, { t: Math.max(t9 + 1.0, tc + 0.3), x: 540, y: 1130, z: 1.2 }, { t: tc + 4, x: 540, y: 1140, z: 1.26 }], lt);
    kitchen(c, lt, { pw: 1, day: 1, plug, xray: clamp((t - at('L9:مسدود') + 0.35) / 0.6) }); film(lt, true); scrim(0.78);
    const L9 = t >= at('L9') - 0.05, w5 = clamp((t - at('L8:انتظر')) / Math.max(0.3, at('L8:5') - at('L8:انتظر'))), R = 92, CC = TAU * R;
    const ring = `<div style="position:relative;width:240px;height:240px;border-radius:50%;background:rgba(8,10,16,.94)"><svg width="240" height="240" viewBox="0 0 240 240" style="position:absolute;left:0;top:0"><circle cx="120" cy="120" r="${R}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="18"/><circle cx="120" cy="120" r="${R}" fill="none" stroke="${C.good}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${CC * w5} ${CC}" transform="rotate(-90 120 120)"/></svg><div style="position:absolute;left:0;right:0;top:56px;text-align:center;font-weight:900;font-size:84px;line-height:1;color:#fff">${num(Math.round(5 * w5))}</div><div style="position:absolute;left:0;right:0;top:140px;text-align:center;font-weight:800;font-size:36px;color:${C.good}">دقايق</div></div>`;
    return (!L9 ? (t < at('L8:انتظر') - 0.08 ? rise(q('L8:افصل', t), card(C.good, PLUG, 'افصلها'), center(1605)) : rise(q('L8:انتظر', t), ring, center(1460))) : rise(q('L9:4', t), card(C.cool, SNOW, 'باردة بحدود ' + num('4') + ' ساعات'), center(1600)));
  }
  // 8. end (L10): evening again, the plug is back, the fridge runs; dim to the end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10');
    const c = camera([{ x: 600, y: 950, z: 1.5 }, { t: Math.max(1.0, tk * 0.6), x: 540, y: 1080, z: 1.1 }, { t: Math.max(1.5, tk), x: 530, y: 1060, z: 1.02 }, { t: tk + 3, x: 530, y: 1050, z: 0.99 }], lt);
    kitchen(c, lt, { pw: 1, day: 0, plug: 0 }); dim(clamp((t - at('L10:كريتيفيا') + 0.3) / 0.5) * 0.97); film(lt, true); scrim(0.75);
    return endCard((t - at('L10:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipL' }, draw: backS },
    { from: 'L2', enter: { type: 'zoom', x: 540, y: 1060 }, draw: compRun },
    { from: 'L3', enter: { type: 'dip' }, draw: tankS },
    { from: 'L4', enter: { type: 'reveal', x: 540, y: 1200 }, draw: compStuck },
    { from: 'L6', enter: { type: 'pull', x: 540, y: 1300 }, draw: townS },
    { from: 'L8', enter: { type: 'zoom', x: 540, y: 1200 }, draw: tips },
    { from: 'L10', enter: { type: 'morph' }, draw: end }
  ];
})();
