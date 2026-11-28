// Reel: how the evaporative cooler (المبردة) cools without any gas. Engine 5 (cine), world: a Baghdad rooftop at noon.
// Meaning colours: heat amber, cool cyan, water blue. Kreti only as a sticker on the cooler and on the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label } = CINE;
  const eOut = E.out, eInOut = E.inout, eBack = E.back;
  // ---------------------------------------------------------------- offscreen layers (drawn once)
  function layer(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); return c; }
  function skyline(seed, base, col, tall, detail) {
    return layer(W + 200, H, g => {
      const r = rng(seed); let x = -40;
      g.fillStyle = col;
      while (x < W + 200) {
        const bw = 50 + r() * 120, bh = (40 + r() * 140) * tall, kind = r();
        g.fillRect(x, base - bh, bw, bh + 400);
        if (kind < 0.16) { // dome on a drum
          const cx = x + bw / 2, rr = Math.min(bw * 0.42, 60);
          g.fillRect(cx - rr * 0.8, base - bh - rr * 0.5, rr * 1.6, rr * 0.5);
          g.beginPath(); g.ellipse(cx, base - bh - rr * 0.5, rr, rr * 1.05, 0, Math.PI, 0); g.fill();
          g.fillRect(cx - 2, base - bh - rr * 1.55 - 26, 4, 30);
        } else if (kind < 0.27) { // minaret
          const mx = x + bw * 0.7, mh = 160 * tall + r() * 120;
          g.fillRect(mx - 9, base - bh - mh, 18, mh);
          g.fillRect(mx - 16, base - bh - mh * 0.72, 32, 9);
          g.beginPath(); g.moveTo(mx - 10, base - bh - mh); g.lineTo(mx, base - bh - mh - 42); g.lineTo(mx + 10, base - bh - mh); g.fill();
        } else if (kind < 0.47 && detail) { // water tank on legs, the Baghdad roof signature
          const tx = x + 14 + r() * (bw - 50);
          g.fillRect(tx, base - bh - 30, 3, 30); g.fillRect(tx + 30, base - bh - 30, 3, 30);
          g.beginPath(); g.ellipse(tx + 16, base - bh - 52, 22, 26, 0, 0, Math.PI * 2); g.fill();
        } else if (kind < 0.6 && detail) { // satellite dish
          const dx = x + 20 + r() * (bw - 40);
          g.beginPath(); g.ellipse(dx, base - bh - 18, 16, 10, -0.6, 0, Math.PI * 2); g.fill(); g.fillRect(dx - 1, base - bh - 14, 3, 14);
        } else if (kind < 0.7) { // palm
          const px = x + bw / 2, ph = 120 + r() * 90;
          g.save(); g.lineWidth = 9; g.strokeStyle = col; g.beginPath(); g.moveTo(px, base - bh); g.quadraticCurveTo(px + 14, base - bh - ph / 2, px + 6, base - bh - ph); g.stroke();
          for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.42; g.beginPath(); g.moveTo(px + 6, base - bh - ph); g.quadraticCurveTo(px + 6 + Math.cos(a) * 50, base - bh - ph + Math.sin(a) * 50 - 14, px + 6 + Math.cos(a) * 92, base - bh - ph + Math.sin(a) * 66 + 26); g.lineWidth = 6; g.stroke(); }
          g.restore();
        }
        x += bw + (r() < 0.3 ? 10 + r() * 30 : 0);
      }
    });
  }
  const FAR = skyline(11, 1180, '#E6B27C', 0.9, false);
  const MID = skyline(23, 1330, '#B67A4B', 1.25, true);
  // windows on the mid layer (shaded openings)
  const MIDWIN = layer(W + 200, H, g => { const r = rng(5); g.fillStyle = 'rgba(70,35,20,.45)'; for (let i = 0; i < 140; i++) { const x = r() * (W + 200), y = 1180 + r() * 140; g.fillRect(x, y, 10 + r() * 8, 14 + r() * 8); } });
  // straw pad texture
  function strawTex(w, h, seed, wet) {
    return layer(w, h, g => {
      const r = rng(seed); g.fillStyle = wet ? '#7A5524' : '#B88A45'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < w * h / 55; i++) {
        const x = r() * w, y = r() * h, a = (r() - 0.5) * 2.4, l = 16 + r() * 40;
        g.strokeStyle = r() < 0.5 ? (wet ? '#A9783A' : '#D9AC5E') : (wet ? '#5E3E18' : '#9C7034'); g.lineWidth = 1.5 + r() * 2.2;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
      }
      if (wet) for (let i = 0; i < w * h / 900; i++) { const x = r() * w, y = r() * h; g.fillStyle = `rgba(200,235,255,${0.35 + r() * 0.5})`; g.beginPath(); g.arc(x, y, 1.4 + r() * 2.6, 0, 7); g.fill(); }
    });
  }
  const PAD = strawTex(120, 860, 3, true);
  const PADBACK = strawTex(560, 760, 9, true);

  // ---------------------------------------------------------------- shared painters
  function film(t, warm) {
    const v = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.28, W / 2, H * 0.5, H * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    if (warm) { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,170,90,.18)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
    const r = rng(Math.floor(t * 30) + 1); ctx.fillStyle = 'rgba(255,255,255,.035)';
    for (let i = 0; i < 900; i++) ctx.fillRect(r() * W, r() * H, 2, 2);
  }
  function shimmer(img, t, y0, y1, amp, ox) { // heat haze: the layer drawn in thin strips that sway
    for (let y = y0; y < y1; y += 6) { const dx = Math.sin(y * 0.045 + t * 7) * amp + Math.sin(y * 0.11 - t * 4) * amp * 0.5; ctx.drawImage(img, 0, y, img.width, 6, ox + dx, y, img.width, 6); }
  }
  function dust(t, n, col) {
    const r = rng(77);
    for (let i = 0; i < n; i++) {
      const x = (r() * W + t * (8 + r() * 14)) % W, y = (r() * H - t * (4 + r() * 6) + H) % H, s = 1 + r() * 3.2;
      ctx.fillStyle = col; ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 1.3 + i)); ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // the roof world: Baghdad noon, heat haze, our roof cooler
  function roof(t, cam, opt = {}) {
    const z = cam.z, cx = cam.x, cy = cam.y;
    const sky = ctx.createLinearGradient(0, 0, 0, 1300);
    if (opt.gold) { sky.addColorStop(0, '#6E3A2A'); sky.addColorStop(0.5, '#D9773E'); sky.addColorStop(1, '#FFC57A'); }
    else { sky.addColorStop(0, '#B8743F'); sky.addColorStop(0.45, '#EBAE68'); sky.addColorStop(1, '#FCE4B4'); }
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-cx, -cy);
    // sun + bloom
    const sx = opt.gold ? 330 : 250, sy = opt.gold ? 1080 : 620;
    const b = ctx.createRadialGradient(sx, sy, 10, sx, sy, 720);
    b.addColorStop(0, 'rgba(255,252,235,1)'); b.addColorStop(0.08, 'rgba(255,240,200,.95)'); b.addColorStop(0.3, 'rgba(255,210,140,.35)'); b.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = b; ctx.fillRect(sx - 800, sy - 800, 1600, 1600);
    if (!opt.noSun) { ctx.fillStyle = '#FFFDF2'; ctx.beginPath(); ctx.arc(sx, sy, 64, 0, 7); ctx.fill(); }
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 9; i++) { const a = 0.15 + i * 0.16 + Math.sin(t * 0.3 + i) * 0.015, len = 1500; ctx.fillStyle = `rgba(255,236,190,${0.05 + 0.03 * Math.sin(i * 2.1)})`; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a - 0.035) * len, sy + Math.sin(a - 0.035) * len); ctx.lineTo(sx + Math.cos(a + 0.035) * len, sy + Math.sin(a + 0.035) * len); ctx.fill(); }
    ctx.restore();
    // far / mid skyline with heat shimmer and parallax
    ctx.globalAlpha = 0.85; shimmer(FAR, t, 900, 1260, 2.4, -100 + (cx - 540) * -0.2); ctx.globalAlpha = 1;
    const haze = ctx.createLinearGradient(0, 1000, 0, 1300); haze.addColorStop(0, 'rgba(252,228,180,0)'); haze.addColorStop(1, 'rgba(252,228,180,.55)');
    ctx.fillStyle = haze; ctx.fillRect(-400, 1000, W + 800, 300);
    shimmer(MID, t, 1000, 1400, 1.4, -100 + (cx - 540) * -0.08); ctx.drawImage(MIDWIN, -100 + (cx - 540) * -0.08, 0);
    // our roof: parapet at the back, the floor
    ctx.fillStyle = '#E4C69C'; ctx.fillRect(-400, 1360, W + 800, 110);
    ctx.fillStyle = '#F2DDB8'; ctx.fillRect(-400, 1352, W + 800, 16);
    ctx.fillStyle = 'rgba(120,70,40,.18)'; for (let x = -400; x < W + 400; x += 130) ctx.fillRect(x, 1368, 3, 102);
    const fl = ctx.createLinearGradient(0, 1470, 0, H); fl.addColorStop(0, '#CFA77A'); fl.addColorStop(1, '#9C7452');
    ctx.fillStyle = fl; ctx.fillRect(-400, 1470, W + 800, 700);
    ctx.strokeStyle = 'rgba(80,50,30,.16)'; ctx.lineWidth = 3;
    for (let i = -12; i < 14; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 90, 1470); ctx.lineTo(540 + i * 260, 2200); ctx.stroke(); }
    for (let y = 1500, s = 30; y < 2200; s *= 1.35, y += s) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); ctx.stroke(); }
    cooler(t, 700, 1560, opt);
    ctx.restore();
    dust(t, 70, opt.gold ? '#FFD9A0' : '#FFF4D6');
  }
  // the roof cooler (3/4 view): louvred box on a stand, duct down into the roof, Kreti sticker
  function cooler(t, x, base, opt) {
    const w = 330, h = 350, sd = 96, top = base - 70 - h, vib = Math.sin(t * 90) * 0.6;
    ctx.save(); ctx.translate(vib, 0);
    ctx.fillStyle = 'rgba(60,30,10,.28)'; ctx.beginPath(); ctx.ellipse(x + 40, base + 6, 260, 30, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(70,45,30,.35)'; ctx.beginPath(); ctx.ellipse(x - 120, base + 30, 70, 14, 0, 0, 7); ctx.fill(); // wet stain
    ctx.fillStyle = '#5E5A55'; for (const lx of [x - w / 2 + 16, x + w / 2 - 22, x + w / 2 + sd - 30]) ctx.fillRect(lx, base - 72, 10, 72);
    // duct: out of the bottom of the box, down through the roof into the house
    ctx.fillStyle = '#B9BEC3'; ctx.fillRect(x - 60, base - 74, 120, 84);
    ctx.fillStyle = '#E3E7EA'; ctx.fillRect(x - 46, base - 74, 10, 84);
    ctx.fillStyle = '#8E949A'; ctx.fillRect(x - 78, base + 2, 156, 14);
    // side face
    ctx.fillStyle = '#C9BBA0'; ctx.beginPath(); ctx.moveTo(x + w / 2, top); ctx.lineTo(x + w / 2 + sd, top - 46); ctx.lineTo(x + w / 2 + sd, top + h - 46); ctx.lineTo(x + w / 2, top + h); ctx.fill();
    // front face + top
    ctx.fillStyle = '#EFE4CC'; ctx.fillRect(x - w / 2, top, w, h);
    ctx.fillStyle = '#F8F0DD'; ctx.beginPath(); ctx.moveTo(x - w / 2, top); ctx.lineTo(x - w / 2 + sd, top - 46); ctx.lineTo(x + w / 2 + sd, top - 46); ctx.lineTo(x + w / 2, top); ctx.fill();
    // louvres
    for (let i = 0; i < 13; i++) {
      const y = top + 34 + i * 23;
      ctx.fillStyle = '#7B6A50'; ctx.fillRect(x - w / 2 + 26, y, w - 52, 9);
      ctx.fillStyle = '#FFF8E8'; ctx.fillRect(x - w / 2 + 26, y + 9, w - 52, 3);
      ctx.fillStyle = '#6C5C44'; ctx.beginPath(); ctx.moveTo(x + w / 2 + 14, y - 4); ctx.lineTo(x + w / 2 + sd - 14, y - 40); ctx.lineTo(x + w / 2 + sd - 14, y - 32); ctx.lineTo(x + w / 2 + 14, y + 4); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(90,60,30,.35)'; ctx.lineWidth = 3; ctx.strokeRect(x - w / 2, top, w, h);
    // rust line and highlight edge
    ctx.fillStyle = 'rgba(150,80,30,.25)'; ctx.fillRect(x - w / 2, top + h - 16, w, 16);
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x - w / 2, top, 4, h);
    // Kreti sticker (hidden brand touch), a little worn and tilted
    if (window.KRETI_IMG) { ctx.save(); ctx.translate(x + w / 2 - 60, top + 62); ctx.rotate(0.12); ctx.fillStyle = '#FFFDF7'; ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); ctx.fill(); ctx.drawImage(KRETI_IMG, -34, -34, 68, 68); ctx.restore(); }
    ctx.restore();
    // hot air being pulled into the louvres
    if (!opt.noWisps) {
      ctx.save(); ctx.lineCap = 'round';
      for (let i = 0; i < 22; i++) {
        const sd2 = i % 2 ? 1 : -1, u = ((t * 0.45 + i / 22) % 1), y0 = top + 40 + (i * 53) % (h - 60), sx = sd2 > 0 ? x + w / 2 + 330 - u * 300 : x - w / 2 - 330 + u * 300 - 70;
        ctx.strokeStyle = `rgba(255,130,50,${0.8 * Math.sin(u * Math.PI)})`; ctx.lineWidth = 7; ctx.shadowColor = '#FF8A3D'; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.moveTo(sx + 70, y0 + Math.sin(u * 6 + i) * 14); ctx.quadraticCurveTo(sx + 35, y0 + Math.sin(u * 6 + i + 1) * 14, sx, y0); ctx.stroke();
      }
      ctx.restore();
    }
  }

  // ---------------------------------------------------------------- the scientist (toon-lib), placed with the world camera
  // cutaway of the cooler: pads, water, fan, the air turning from hot to cool
  function cutaway(t) {
    const L = 240, R = 840, T = 600, B = 1560;
    ctx.save();
    ctx.fillStyle = '#121826'; ctx.fillRect(L, T, R - L, B - T);
    ctx.globalAlpha = 0.5; ctx.drawImage(PADBACK, 260, 640, R - L - 180, B - T - 260); ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(10,14,24,.55)'; ctx.fillRect(260, 640, R - L - 180, B - T - 260);
    ctx.drawImage(PAD, L, T + 60, 92, B - T - 200); ctx.drawImage(PAD, R - 92, T + 60, 92, B - T - 200);
    // water pipe on top and drips running down the pads
    ctx.fillStyle = '#2F7BD6'; ctx.fillRect(L, T + 30, R - L, 26); ctx.fillStyle = '#8FD0FF'; ctx.fillRect(L, T + 32, R - L, 5);
    for (let i = 0; i < 22; i++) {
      const px = i < 11 ? L + 10 + i * 7.5 : R - 88 + (i - 11) * 7.5, u = (t * 0.7 + (i * 0.37) % 1) % 1, y = T + 60 + u * (B - T - 210);
      ctx.fillStyle = 'rgba(150,215,255,.85)'; ctx.beginPath(); ctx.ellipse(px, y, 3, 9, 0, 0, 7); ctx.fill();
    }
    // basin with water + pump
    const wg = ctx.createLinearGradient(0, B - 140, 0, B); wg.addColorStop(0, '#3C8FE8'); wg.addColorStop(1, '#173C78');
    ctx.fillStyle = wg; ctx.fillRect(L, B - 140, R - L, 140);
    ctx.strokeStyle = 'rgba(190,230,255,.6)'; ctx.lineWidth = 3; ctx.beginPath();
    for (let x = L; x <= R; x += 10) ctx.lineTo(x, B - 140 + Math.sin(x * 0.04 + t * 3) * 4); ctx.stroke();
    ctx.fillStyle = '#4B5568'; ctx.fillRect(700, B - 120, 70, 90); ctx.fillStyle = '#2F7BD6'; ctx.fillRect(728, T + 40, 14, B - T - 160);
    // blower wheel (spinning, with motion blur)
    const fx = 540, fy = 1030, fr = 170;
    ctx.fillStyle = '#1C2438'; ctx.beginPath(); ctx.arc(fx, fy, fr + 26, 0, 7); ctx.fill();
    for (let g = 0; g < 4; g++) {
      ctx.strokeStyle = `rgba(190,200,215,${0.5 - g * 0.11})`; ctx.lineWidth = 7;
      for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + t * 9 - g * 0.05; ctx.beginPath(); ctx.moveTo(fx + Math.cos(a) * fr * 0.62, fy + Math.sin(a) * fr * 0.62); ctx.lineTo(fx + Math.cos(a + 0.25) * fr, fy + Math.sin(a + 0.25) * fr); ctx.stroke(); }
    }
    ctx.fillStyle = '#5A6478'; ctx.beginPath(); ctx.arc(fx, fy, 46, 0, 7); ctx.fill();
    // outlet duct
    ctx.fillStyle = '#9AA3AE'; ctx.fillRect(460, B, 160, 260);
    // airflow: hot (amber) outside -> through the pad -> cool (cyan) into the fan -> down the duct
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) for (let i = 0; i < 26; i++) {
      const y0 = T + 120 + (i * 97) % 720, ph = (i * 0.618) % 1;
      const path = u => { // u 0..1
        const xo = side < 0 ? -60 : W + 60, xp = side < 0 ? L + 92 : R - 92;
        if (u < 0.4) { const v = u / 0.4; return [lerp(xo, xp, v), y0 + Math.sin(v * 5 + i) * 10, 0]; }
        if (u < 0.8) { const v = (u - 0.4) / 0.4, a0 = Math.atan2(y0 - fy, xp - fx), a = a0 - side * v * 2.4, r = lerp(Math.hypot(xp - fx, y0 - fy), fr * 0.9, v); return [fx + Math.cos(a) * r, fy + Math.sin(a) * r, 1]; }
        const v = (u - 0.8) / 0.2; return [lerp(fx + side * 20, 540, v), lerp(fy + fr, B + 260, v), 1];
      };
      const u = (t * 0.32 + ph) % 1, p0 = path(Math.max(0, u - (u < 0.4 ? 0.07 : 0.035))), p1 = path(u);
      const cool = clamp((p1[0] - (side < 0 ? L + 60 : R - 60)) * -side / 80);
      const col = cool > 0.5 || p1[2] ? C.cool : C.heat;
      ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 22; ctx.lineWidth = p1[2] ? 6 : 9; ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
    }
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    // box frame (the front panel is cut away)
    ctx.strokeStyle = '#EFE4CC'; ctx.lineWidth = 10; ctx.strokeRect(L, T, R - L, B - T);
    if (window.KRETI_IMG) { ctx.save(); ctx.translate(R - 70, B - 196); ctx.rotate(0.1); ctx.fillStyle = '#FFFDF7'; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.fill(); ctx.drawImage(KRETI_IMG, -29, -29, 58, 58); ctx.restore(); }
    ctx.restore();
  }
  // macro: one straw fibre, a water drop, molecules leaving with heat
  function macro(t) {
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#24130A'); bg.addColorStop(0.6, '#4A2610'); bg.addColorStop(1, '#1A0F08');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const r = rng(41);
    for (let i = 0; i < 26; i++) { const x = r() * W, y = r() * H, s = 40 + r() * 120; const g = ctx.createRadialGradient(x, y, 0, x, y, s); g.addColorStop(0, `rgba(255,170,80,${0.12 + r() * 0.14})`); g.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = g; ctx.fillRect(x - s, y - s, 2 * s, 2 * s); }
    // cooler half on the right
    const cg = ctx.createLinearGradient(0, 0, W, 0); cg.addColorStop(0, 'rgba(60,160,220,0)'); cg.addColorStop(0.55, 'rgba(60,160,220,0)'); cg.addColorStop(1, 'rgba(60,170,230,.28)');
    ctx.fillStyle = cg; ctx.fillRect(0, 0, W, H);
    // air molecules: hot ones fast with long streaks on the left, cool ones slower on the right
    for (let i = 0; i < 70; i++) {
      const y = 560 + r() * 1150, sp = 0.05, x = ((r() * W + t * 60 * sp * 20) % (W + 100)) - 50, cool = clamp((x - 450) / 300);
      const len = lerp(70, 18, cool), col = cool > 0.5 ? C.cool : C.heat;
      ctx.strokeStyle = col; ctx.globalAlpha = 0.65; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(x - len, y + Math.sin(i) * 8); ctx.lineTo(x, y); ctx.stroke();
    }
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    // straw fibre (diagonal)
    ctx.save(); ctx.translate(540, 1330); ctx.rotate(-0.16);
    const fg = ctx.createLinearGradient(0, -70, 0, 70); fg.addColorStop(0, '#F3C978'); fg.addColorStop(0.35, '#C8913F'); fg.addColorStop(1, '#6E4515');
    ctx.fillStyle = fg; ctx.fillRect(-800, -62, 1600, 124);
    ctx.strokeStyle = 'rgba(90,55,20,.45)'; ctx.lineWidth = 3; for (let k = -50; k < 60; k += 16) { ctx.beginPath(); ctx.moveTo(-800, k); ctx.lineTo(800, k + 6); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,240,200,.5)'; ctx.fillRect(-800, -50, 1600, 7);
    // the drop sitting on the fibre
    const dg = ctx.createRadialGradient(-40, -170, 10, 0, -110, 190);
    dg.addColorStop(0, 'rgba(235,250,255,.95)'); dg.addColorStop(0.3, 'rgba(120,195,245,.55)'); dg.addColorStop(0.85, 'rgba(40,110,190,.6)'); dg.addColorStop(1, 'rgba(20,70,140,.9)');
    ctx.fillStyle = dg; ctx.beginPath(); ctx.moveTo(-200, -58); ctx.bezierCurveTo(-200, -260, 200, -260, 200, -58); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(200,240,255,.8)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(-80, -180, 40, 18, -0.5, 0, 7); ctx.fill();
    ctx.restore();
    // water molecules leaving the drop (slow motion), each carrying a heat ember
    for (let i = 0; i < 7; i++) {
      const u = (t * 0.09 + i / 7) % 1, a = -Math.PI / 2 + (i - 3) * 0.33, d = 200 + u * 560;
      const x = 540 + Math.cos(a) * d * 0.9, y = 1250 + Math.sin(a) * d, op = Math.sin(clamp(u * 1.2) * Math.PI) * 0.95 + 0.05;
      ctx.save(); ctx.globalAlpha = op; ctx.translate(x, y); ctx.rotate(u * 2 + i); ctx.scale(1.6, 1.6);
      const eg = ctx.createRadialGradient(0, 0, 0, 0, 0, 80); eg.addColorStop(0, 'rgba(255,150,60,.65)'); eg.addColorStop(1, 'rgba(255,150,60,0)');
      ctx.fillStyle = eg; ctx.fillRect(-80, -80, 160, 160);
      const og = ctx.createRadialGradient(-6, -8, 2, 0, 0, 26); og.addColorStop(0, '#E8F6FF'); og.addColorStop(1, '#3E8FE0');
      ctx.fillStyle = og; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.arc(Math.sin(0.91) * 30 * sg, Math.cos(0.91) * 30, 15, 0, 7); ctx.fill(); }
      ctx.restore();
    }
  }
  // cool air flowing out of a vent for the number scene
  function coolAir(t) {
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < 30; i++) {
      const u = (t * 0.25 + i / 30) % 1, y = 1280 + (i * 41) % 420, x = 120 + u * 860;
      ctx.strokeStyle = `rgba(127,224,255,${0.35 * Math.sin(u * Math.PI)})`; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(x - 90, y + Math.sin(u * 7 + i) * 16); ctx.quadraticCurveTo(x - 45, y + Math.sin(u * 7 + i + 1) * 16, x, y); ctx.stroke();
    }
    ctx.restore();
  }
  function thermometer(x, top, hgt, t) {
    const q = eInOut(clamp((t - 0.4) / 1.4)), lvl = lerp(0.86, 0.5, q); // 40° -> 25°
    const col = q > 0.6 ? C.cool : C.heat;
    return `<svg style="position:absolute;left:${x - 60}px;top:${top}px" width="200" height="${hgt + 120}">`
      + `<rect x="40" y="0" width="40" height="${hgt}" rx="20" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" stroke-width="3"/>`
      + `<rect x="50" y="${hgt * (1 - lvl)}" width="20" height="${hgt * lvl}" rx="10" fill="${col}"/>`
      + `<circle cx="60" cy="${hgt + 40}" r="48" fill="${col}" stroke="rgba(255,255,255,.6)" stroke-width="3"/>`
      + `<path d="M84 ${hgt * 0.14} h20 M84 ${hgt * 0.5} h20" stroke="rgba(255,255,255,.7)" stroke-width="3"/>`
      + `<text x="110" y="${hgt * 0.14 + 12}" font-family="Rubik" font-weight="700" font-size="34" fill="${C.heat}">40°</text>`
      + `<text x="110" y="${hgt * 0.5 + 12}" font-family="Rubik" font-weight="700" font-size="34" fill="${C.cool}">25°</text></svg>`;
  }
  // split: dry (right) vs humid (left)
  function split(t) {
    const g1 = ctx.createLinearGradient(0, 0, 0, H); g1.addColorStop(0, '#6B3A1E'); g1.addColorStop(1, '#D98C45');
    ctx.fillStyle = g1; ctx.fillRect(540, 0, 540, H);
    const g2 = ctx.createLinearGradient(0, 0, 0, H); g2.addColorStop(0, '#26323D'); g2.addColorStop(1, '#5E7282');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, 540, H);
    // mist on the humid side
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip();
    for (let i = 0; i < 9; i++) { const y = 400 + i * 170, x = ((t * 30 + i * 140) % 900) - 200; const m = ctx.createRadialGradient(x, y, 0, x, y, 320); m.addColorStop(0, 'rgba(220,232,240,.22)'); m.addColorStop(1, 'rgba(220,232,240,0)'); ctx.fillStyle = m; ctx.fillRect(x - 320, y - 320, 640, 640); }
    const r = rng(8); ctx.fillStyle = 'rgba(210,230,245,.5)'; for (let i = 0; i < 160; i++) { ctx.beginPath(); ctx.arc(r() * 540, (r() * H + t * 20) % H, 1.5 + r() * 2.5, 0, 7); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = 'rgba(6,10,20,.35)'; ctx.fillRect(0, 0, W, H);
    // gauges
    for (const [cx, val, col] of [[810, 0.15, C.heat], [270, 0.85, '#A9C4DA']]) {
      const q = eOut(clamp((t - 0.3) / 1.1)), v = val * q, cy = 1060, rr = 180;
      ctx.lineWidth = 26; ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.arc(cx, cy, rr, Math.PI, 0); ctx.stroke();
      ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(cx, cy, rr, Math.PI, Math.PI + Math.PI * v); ctx.stroke();
      const a = Math.PI + Math.PI * v; ctx.strokeStyle = '#fff'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * (rr - 40), cy + Math.sin(a) * (rr - 40)); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 7); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(538, 680, 4, 1000);
  }

  const dim = a => { ctx.fillStyle = `rgba(6,10,20,${a})`; ctx.fillRect(0, 0, W, H); };
  CINE.scenes = [
    { from: 0, draw(lt) { // hook: the roof at noon, camera pushing slowly onto the cooler
      const u = eOut(clamp(lt / 4.5));
      roof(lt, { x: 730 - 50 * u, y: 1280, z: 1.24 + 0.12 * u });
      film(lt, true);
      return '';
    } },
    { from: 'L1', draw(lt, t) { // inside the cooler
      ctx.filter = 'blur(14px)'; roof(lt, { x: 700, y: 1200, z: 1.6 }, { noWisps: true }); ctx.filter = 'none';
      dim(0.72); cutaway(lt); film(lt, false);
      const q = x => (t - x) / 0.4;
      return label(36, 640, 'هوا حار', C.heat, q(at('L1') + 0.1)) + label(1044, 640, 'هوا حار', C.heat, q(at('L1') + 0.25), 'l')
        + label(380, 1300, 'قش مبلول', C.water, q(at('L1:القش')))
        + label(600, 1660, 'هوا بارد للبيت', C.cool, q(at('L1:end') - 0.1));
    } },
    { from: 'L2', draw(lt, t) { // macro in slow motion: one drop on one straw
      macro(lt); film(lt, false);
      return label(150, 1640, 'حار', C.heat, (t - at('L2:حرارة')) / 0.4) + label(930, 1640, 'أبرد', C.cool, (t - at('L2:حرارة') - 0.2) / 0.4, 'l');
    } },
    { from: 'L3', draw(lt, t) { // the number
      roof(lt + 13, { x: 700, y: 900 - 30 * eOut(clamp(lt / 5)), z: 1.0 }, { noSun: true, noWisps: true });
      dim(0.66); coolAir(lt); film(lt, false);
      const t15 = at('L3:15'), q = E.expo(clamp((t - t15 + 0.7) / 0.9)), n = Math.round(lerp(0, 15, q));
      const show = clamp((t - t15 + 0.8) / 0.3);
      return (show > 0 ? `<div style="position:absolute;left:60px;width:700px;top:600px;text-align:center;font-weight:900;font-size:260px;line-height:1;color:${C.cool};text-shadow:0 0 60px rgba(127,224,255,.55);opacity:${show};transform:scale(${0.92 + 0.08 * E.back(show)})">${num('-' + n + '°')}</div>` : '')
        + label(410, 920, 'أبرد من الهوا بره', 'rgba(255,255,255,.9)', (t - t15 - 0.2) / 0.4, 'c')
        + thermometer(870, 610, 380, t - t15 + 0.7);
    } },
    { from: 'L4', draw(lt, t) { // the twist: dry vs humid
      split(lt); film(lt, false);
      const r = x => (t - x) / 0.4, t0 = at('L4');
      return label(810, 760, 'جو ناشف', C.heat, r(t0), 'c') + label(270, 760, 'جو رطب', '#A9C4DA', r(t0 + 0.15), 'c')
        + label(810, 1205, `رطوبة ${num('15%')}`, 'rgba(255,255,255,.85)', r(t0 + 0.3), 'c') + label(270, 1205, `رطوبة ${num('85%')}`, 'rgba(255,255,255,.85)', r(t0 + 0.45), 'c')
        + rise(r(at('L4:رطب')), num('-15°'), `position:absolute;left:560px;width:500px;top:1270px;text-align:center;font-weight:900;font-size:190px;line-height:1;color:${C.cool};text-shadow:0 0 40px rgba(127,224,255,.5)`)
        + rise(r(at('L4:شي') - 0.15), num('-2°'), 'position:absolute;left:20px;width:500px;top:1270px;text-align:center;font-weight:900;font-size:190px;line-height:1;color:#8C9BA8');
    } },
    { from: 'L5', draw(lt, t) { // the payoff: three tips, one per line
      roof(lt + 23, { x: 700, y: 900, z: 1.0 }, { gold: true });
      dim(0.58); film(lt, false);
      const tips = [['drop', 'خلي القش مبلول', 'L6'], ['window', 'افتح شباك شوية', 'L7'], ['swap', 'بدل القش كل صيف', 'L8']];
      let s = '';
      tips.forEach(([ic, tx, ln], i) => {
        const q = clamp((t - at(ln) + 0.1) / 0.45), y = 640 + i * 165;
        if (q <= 0) return;
        s += `<div style="position:absolute;right:110px;top:${y}px;display:flex;flex-direction:row-reverse;align-items:center;gap:30px;opacity:${clamp(q * 3)};transform:translateY(${(1 - E.out(q)) * 30}px)">`
          + `<div style="width:110px;height:110px;border-radius:50%;background:rgba(127,224,255,.16);border:4px solid ${C.cool};display:flex;align-items:center;justify-content:center;transform:scale(${E.back(q)})"><svg width="56" height="56" viewBox="0 0 24 24"><path d="${ICON[ic]}" fill="none" stroke="${C.cool}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`
          + `<div style="direction:rtl;font-weight:800;font-size:60px;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.6)">${tx}</div></div>`;
      });
      return s;
    } },
    { from: 'L9', draw(lt, t) { // end card over the roof at golden hour
      roof(lt + 30, { x: 520, y: 860 - 100 * eOut(clamp(lt / 4)), z: 1.0 }, { gold: true });
      dim(0.5); film(lt, false);
      return CINE.endCard((t - at('L9') - 0.2) / 0.7);
    } }
  ];
})();
