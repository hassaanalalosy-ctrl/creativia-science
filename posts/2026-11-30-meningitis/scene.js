// Reel: what meningitis (السحايا) is — trending in Iraq (Nov 2026). Engine 5 (cine).
// Worlds: a head in the dark → a slice through the head's layers → the meninges down the spine → the slice inflamed →
// the micro world (viruses, then bacteria) → a living room with window light (a sneeze) → a bedroom at night (symptoms) →
// a baby's cot → the emergency entrance in the rain → a washbasin (protection) → the ministry's numbers → Baghdad at night.
// Meaning colours: tissue pink (the meninges), bad red (inflammation, danger), germ olive (virus), good green (protection),
// water blue (droplets), heat amber (fever). Kreti: a sticker on the phone, on the emergency door, and the end card.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, camera, applyCam } = CINE;
  const TAU = Math.PI * 2;
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const glow = (x, y, r, col, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const hexA = c => `rgba(${parseInt(c.substr(1, 2), 16)},${parseInt(c.substr(3, 2), 16)},${parseInt(c.substr(5, 2), 16)},A)`;
  const dim = a => { ctx.fillStyle = `rgba(4,6,14,${a})`; ctx.fillRect(0, 0, W, H); };
  const iconSvg = (name, col, size = 56, sw = 2, path) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path || ICON[name]}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const bokeh = (seed, n, col, t, drift = 10) => { const r = rng(seed); for (let i = 0; i < n; i++) { const x = (r() * W + t * drift * (0.5 + r())) % W, y = r() * H, s = 30 + r() * 110; glow(x, y, s, col, 0.05 + r() * 0.1); } };
  // depth: a layer at depth d follows the camera d times as much (far < 1 < near)
  const camD = (c, k0, d) => ({ x: k0.x + (c.x - k0.x) * d, y: k0.y + (c.y - k0.y) * d, z: Math.exp(Math.log(c.z) * d) });
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const proj = (c, x, y) => [W / 2 + (x - c.x) * c.z, H / 2 + (y - c.y) * c.z];
  // a dark band behind the captions so they read on any world
  const scrim = () => { const g = ctx.createLinearGradient(0, 200, 0, 600); g.addColorStop(0, 'rgba(8,4,10,.7)'); g.addColorStop(1, 'rgba(8,4,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 600); };
  const CUP_OK = 'M6 6 H18 L16 20 H8 Z M9.5 13 L11.5 15 L15 10.5';
  const WASH = 'M12 3 C12 3 7 9 7 12 a5 5 0 0 0 10 0 C17 9 12 3 12 3 Z M5 21 H19';

  // ---------------------------------------------------------------- the head (profile facing left), with shoulders
  const HEAD = new Path2D('M380 40 C250 30 150 90 120 210 C105 260 100 300 85 340 L58 418 C52 436 66 448 92 452 L96 478 C82 492 88 508 100 514 L98 540 C96 570 120 590 150 592 C190 594 232 602 250 640 L262 820 L540 820 L505 640 C565 560 602 468 592 340 C582 180 520 58 380 40 Z');
  const BUST = new Path2D('M262 760 C200 800 40 840 -60 930 C-160 1020 -200 1200 -220 1500 L900 1500 C880 1200 860 1010 760 930 C680 860 560 800 540 760 Z');
  const BRAINP = new Path2D('M210 250 C200 150 290 85 380 92 C470 88 560 150 556 250 C560 320 520 372 452 384 C420 410 360 412 330 392 C260 392 214 330 210 250 Z');
  const FOLDS = layer(420, 340, g => { const r = rng(14); g.strokeStyle = 'rgba(120,40,70,.55)'; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 34; i++) { let x = r() * 420, y = r() * 340; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { const nx = x + (r() - 0.5) * 90, ny = y + (r() - 0.5) * 70; g.quadraticCurveTo(x + (r() - 0.5) * 60, y + (r() - 0.5) * 60, nx, ny); x = nx; y = ny; } g.stroke(); } });
  function brainIn(pulse, ring) { // drawn in head coords
    ctx.save(); ctx.fillStyle = `rgba(236,150,170,${0.35 + 0.25 * pulse})`; ctx.fill(BRAINP);
    ctx.clip(BRAINP); ctx.globalAlpha = 0.9; ctx.drawImage(FOLDS, 175, 70); ctx.restore();
    ctx.save(); ctx.strokeStyle = `rgba(255,150,176,${(0.5 + 0.4 * pulse) * ring})`; ctx.lineWidth = 9; ctx.shadowColor = C.tissue; ctx.shadowBlur = 30 * ring; ctx.stroke(BRAINP); ctx.restore();
  }

  // ---------------------------------------------------------------- 1. the hook: everybody is talking about it
  function hook(lt, t) {
    const g0 = ctx.createLinearGradient(0, 0, 0, H); g0.addColorStop(0, '#03050C'); g0.addColorStop(1, '#0B1430'); ctx.fillStyle = g0; ctx.fillRect(0, 0, W, H);
    const k0 = { t: 0, x: 540, y: 1010, z: 1.0 }, c = camera([k0, { t: 4.4, x: 585, y: 960, z: 1.16 }], lt);
    withCam(camD(c, k0, 0.3), () => bokeh(3, 18, 'rgba(120,150,255,A)', lt, 6));
    // message bubbles (no words) at different depths: everybody is talking about it
    const r = rng(17);
    for (let i = 0; i < 14; i++) {
      const depth = 0.5 + r(), x = 140 + r() * 820, y = ((r() * 1500 + 300) - lt * 40 * depth) % 1700 + 200, w = 150 + r() * 120;
      withCam(camD(c, k0, depth), () => {
        ctx.globalAlpha = 0.25 + 0.4 * (depth - 0.5); ctx.filter = depth < 0.85 ? 'blur(5px)' : depth > 1.35 ? 'blur(3px)' : 'none';
        rr(ctx, x, y, w, 64, 32); ctx.fillStyle = 'rgba(40,52,90,.9)'; ctx.fill();
        ctx.fillStyle = 'rgba(200,210,240,.5)'; ctx.fillRect(x + 22, y + 20, w * 0.55, 8); ctx.fillRect(x + 22, y + 36, w * 0.35, 8);
        ctx.fillStyle = C.bad; ctx.beginPath(); ctx.arc(x + w - 8, y + 8, 10, 0, TAU); ctx.fill();
      });
    }
    const pulse = 0.55 + 0.45 * Math.pow(Math.sin(lt * Math.PI), 2); // 60 beats a minute, with the heartbeat sound
    const ring = 0.6 + 0.4 * clamp((t - at('L0:السحايا') + 0.1) / 0.3) * (1 - clamp((t - at('L0:السحايا') - 0.9) / 0.6) * 0.5);
    withCam(c, () => {
      ctx.translate(250, 560); ctx.scale(1.05, 1.05);
      ctx.fillStyle = '#070A14'; ctx.fill(BUST); ctx.fill(HEAD);
      ctx.save(); ctx.clip(HEAD);
      brainIn(pulse, ring);
      // the phone lights the face from below (front and chin only)
      const fg = ctx.createRadialGradient(120, 640, 20, 120, 640, 420); fg.addColorStop(0, 'rgba(127,224,255,.55)'); fg.addColorStop(1, 'rgba(127,224,255,0)');
      ctx.fillStyle = fg; ctx.fillRect(0, 250, 400, 600);
      ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(160,120,255,.35)'; ctx.lineWidth = 4; ctx.stroke(HEAD); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, 300, 260, 400); ctx.clip(); ctx.strokeStyle = 'rgba(160,235,255,.9)'; ctx.lineWidth = 5; ctx.shadowColor = C.cool; ctx.shadowBlur = 22; ctx.stroke(HEAD); ctx.restore();
    });
    // the hand holding the phone under the face
    withCam(c, () => {
      const px = 300, py = 1215;
      glow(px, py - 40, 300, 'rgba(127,224,255,A)', 0.3);
      ctx.strokeStyle = '#0A0E1C'; ctx.lineWidth = 92; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(420, 2000); ctx.quadraticCurveTo(330, 1500, px + 10, py + 80); ctx.stroke();
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.3);
      rr(ctx, -52, -98, 104, 196, 16); ctx.fillStyle = '#0E1526'; ctx.fill(); rr(ctx, -44, -89, 88, 178, 10); ctx.fillStyle = '#BFEFFF'; ctx.fill();
      for (let k = 0; k < 4; k++) { ctx.fillStyle = 'rgba(30,60,100,.35)'; rr(ctx, -34, -74 + k * 30, 50 + (k % 2) * 16, 18, 9); ctx.fill(); }
      if (window.KRETI_IMG) ctx.drawImage(window.KRETI_IMG, -20, 46, 40, 40);
      ctx.fillStyle = '#0A0E1C'; for (let k = 0; k < 3; k++) { rr(ctx, 40, -40 + k * 34, 44, 28, 14); ctx.fill(); } rr(ctx, -84, 10, 46, 70, 22); ctx.fill();
      ctx.restore();
    });
    film(lt, false);
    return '';
  }

  // ---------------------------------------------------------------- 2. a slice through the head: skin, bone, 3 meninges, fluid, brain
  const BANDS = [['skin', 0, 200], ['bone', 200, 520], ['dura', 520, 660], ['arach', 660, 690], ['csf', 690, 880], ['pia', 880, 906], ['brain', 906, 2600]];
  const bow = x => Math.pow(x - 540, 2) / 9000;
  const bandY = name => { const b = BANDS.find(q => q[0] === name); return (b[1] + b[2]) / 2; };
  const BONE = layer(1300, 360, g => { const r = rng(5); g.fillStyle = '#E9DDC3'; g.fillRect(0, 0, 1300, 360); for (let i = 0; i < 260; i++) { const x = r() * 1300, y = 60 + r() * 240, s = 6 + r() * 22; g.fillStyle = `rgba(170,140,100,${0.25 + r() * 0.3})`; g.beginPath(); g.ellipse(x, y, s, s * (0.5 + r() * 0.5), r() * 3, 0, TAU); g.fill(); } g.fillStyle = '#F6EEDC'; g.fillRect(0, 0, 1300, 30); g.fillRect(0, 330, 1300, 30); });
  const DURA = layer(1300, 200, g => { const r = rng(8); const gr = g.createLinearGradient(0, 0, 0, 200); gr.addColorStop(0, '#E8A79B'); gr.addColorStop(1, '#D58C84'); g.fillStyle = gr; g.fillRect(0, 0, 1300, 200); g.strokeStyle = 'rgba(255,220,210,.35)'; g.lineWidth = 2; for (let i = 0; i < 90; i++) { const y = r() * 200; g.beginPath(); g.moveTo(r() * 1300, y); g.bezierCurveTo(r() * 1300, y + 10, r() * 1300, y - 10, r() * 1300, y + (r() - 0.5) * 20); g.stroke(); } });
  const SKIN = layer(1300, 240, g => { const r = rng(6); const gr = g.createLinearGradient(0, 0, 0, 240); gr.addColorStop(0, '#D9A283'); gr.addColorStop(1, '#BE8062'); g.fillStyle = gr; g.fillRect(0, 0, 1300, 240); g.fillStyle = '#E8B898'; g.fillRect(0, 0, 1300, 16); g.strokeStyle = 'rgba(60,35,25,.6)'; g.lineWidth = 4; for (let i = 0; i < 40; i++) { const x = r() * 1300; g.beginPath(); g.moveTo(x, -10); g.quadraticCurveTo(x + 8, 40, x + 3, 90 + r() * 40); g.stroke(); g.fillStyle = 'rgba(150,90,70,.6)'; g.beginPath(); g.ellipse(x + 3, 100 + r() * 40, 6, 12, 0, 0, TAU); g.fill(); } });
  // the brain with real folds: grooves going down from the surface, the pia lining them
  const BRAIN = layer(1300, 1700, g => {
    const r = rng(12); const gr = g.createLinearGradient(0, 0, 0, 1700); gr.addColorStop(0, '#EDAFBB'); gr.addColorStop(1, '#B9788A'); g.fillStyle = gr; g.fillRect(0, 0, 1300, 1700);
    g.lineCap = 'round';
    for (let x = 40; x < 1300; x += 95 + r() * 60) {
      let px = x, py = 0; const len = 260 + r() * 360;
      g.beginPath(); g.moveTo(px, py); for (let y = 0; y < len; y += 30) { px += (r() - 0.5) * 26; g.lineTo(px, y); }
      g.strokeStyle = 'rgba(150,60,90,.55)'; g.lineWidth = 14; g.stroke(); g.strokeStyle = 'rgba(255,143,168,.85)'; g.lineWidth = 4; g.stroke();
    }
    g.strokeStyle = 'rgba(160,80,105,.25)'; g.lineWidth = 5; for (let i = 0; i < 50; i++) { let x = r() * 1300, y = 300 + r() * 1300; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 120; y += (r() - 0.5) * 90; g.lineTo(x, y); } g.stroke(); }
  });
  function slice(lt, t, inflamed) {
    ctx.fillStyle = '#1B0F18'; ctx.fillRect(0, 0, W, H);
    const c = inflamed ? camera([{ t: 0, x: 540, y: 790, z: 1.18 }, { t: 3.2, x: 540, y: 770, z: 1.42 }], lt)
      : camera([{ t: 0, x: 540, y: 560, z: 1.0 }, { t: 5.2, x: 540, y: 780, z: 1.14 }], lt);
    const inf = inflamed ? E.out(clamp(lt / 0.8)) : 0, beat = inflamed ? 0.5 + 0.5 * Math.sin(lt * TAU) : 0;
    const sw = 40 * inf;
    withCam(c, () => {
      const band = (top, bottom, fill) => { ctx.beginPath(); for (let x = -160; x <= 1240; x += 30) ctx.lineTo(x, top + bow(x)); for (let x = 1240; x >= -160; x -= 30) ctx.lineTo(x, bottom + bow(x)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } };
      const img = (top, bottom, im) => { ctx.save(); band(top, bottom); ctx.clip(); ctx.drawImage(im, -160, top - 20, 1400, bottom - top + 120); ctx.restore(); };
      img(-200, 200, SKIN);
      img(200, 520, BONE);
      img(520, 660 + sw * 0.3, DURA);
      band(660 + sw * 0.3, 690 + sw * 0.4, inf ? `rgb(255,${lerp(198, 120, inf)},${lerp(208, 130, inf)})` : '#F3C6D0');
      const fl = ctx.createLinearGradient(0, 690, 0, 900); fl.addColorStop(0, inf ? '#7A2A4A' : '#2E5E9E'); fl.addColorStop(1, inf ? '#A0304A' : '#4F8FD6');
      band(690 + sw * 0.4, 880 + sw, fl);
      // web strands (irregular), blood vessels in the fluid
      const wr = rng(19); ctx.strokeStyle = inf ? 'rgba(255,170,180,.55)' : 'rgba(246,213,222,.55)'; ctx.lineWidth = 3;
      for (let i = 0; i < 46; i++) { const x = wr() * 1400 - 160, x2 = x + (wr() - 0.5) * 90; ctx.beginPath(); ctx.moveTo(x, 692 + sw * 0.4 + bow(x)); ctx.bezierCurveTo(x + (wr() - 0.5) * 80, 760 + sw * 0.6 + bow(x), x2 + (wr() - 0.5) * 80, 820 + sw * 0.8 + bow(x), x2, 878 + sw + bow(x2)); ctx.stroke(); }
      [[730, '#C8323F', 15], [800, '#3F58B8', 12], [845, '#C8323F', 9]].forEach(([y, col, w], k) => {
        ctx.strokeStyle = col; ctx.lineWidth = w * (1 + 0.8 * inf) + (inf ? 3 * beat : 0); ctx.lineCap = 'round'; ctx.beginPath();
        for (let x = -160; x <= 1240; x += 40) { const yy = y + sw * (0.5 + k * 0.15) + bow(x) + Math.sin(x * 0.01 + k * 2) * 18; x > -160 ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = w * 0.25; ctx.stroke();
      });
      const pr = rng(31); ctx.fillStyle = inf ? 'rgba(255,230,230,.7)' : 'rgba(200,235,255,.7)';
      for (let i = 0; i < 60; i++) { const x = ((pr() * 1400) + lt * 50 * (0.4 + pr())) % 1400 - 160, y = 710 + sw * 0.6 + pr() * 150 + bow(x); ctx.beginPath(); ctx.arc(x, y, 2 + pr() * 3, 0, TAU); ctx.fill(); }
      band(880 + sw, 906 + sw * 1.1, inf ? '#FF5F78' : '#FF8FA8');
      img(906 + sw * 1.1, 2600, BRAIN);
      if (inf) {
        ctx.save(); ctx.globalCompositeOperation = 'screen'; band(520, 906 + sw * 1.1); ctx.clip();
        const rg = ctx.createLinearGradient(0, 520, 0, 960); rg.addColorStop(0, `rgba(255,60,80,${0.25 * inf})`); rg.addColorStop(0.6, `rgba(255,70,90,${(0.4 + 0.25 * beat) * inf})`); rg.addColorStop(1, `rgba(255,60,80,${0.3 * inf})`);
        ctx.fillStyle = rg; ctx.fillRect(-160, 500, 1400, 520); ctx.restore();
        // pus cells (white cells with lobed nuclei), crowding near the pia
        const cr = rng(44);
        for (let i = 0; i < 46 * inf; i++) { const x = cr() * 1300 - 110, y = 870 + sw - Math.pow(cr(), 2) * 160 + bow(x) + Math.sin(lt * 3 + i) * 5; ctx.fillStyle = 'rgba(255,248,220,.92)'; ctx.beginPath(); ctx.arc(x, y, 13, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(190,120,170,.85)'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x - 5 + k * 5, y + (k % 2 ? 3 : -2), 3.6, 0, TAU); ctx.fill(); } }
        ctx.fillStyle = `rgba(20,6,12,${0.45 * inf})`; ctx.fillRect(-160, 960 + sw, 1400, 1800);
      }
      if (!inflamed) { // the three layers light up one by one on "3", then glow green on "تحميه"
        const t3 = at('L1:3'), tp = at('L1:تحميه');
        [['dura', 520, 660], ['arach', 660, 690], ['pia', 880, 906]].forEach(([n, a, b], k) => {
          const q = clamp((t - t3 - k * 0.3) / 0.25) * (1 - clamp((t - t3 - k * 0.3 - 0.9) / 0.6) * 0.6), gq = clamp((t - tp) / 0.2) * (1 - clamp((t - tp - 0.6) / 0.4));
          if (q <= 0 && gq <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'screen'; band(a - 4, b + 4);
          if (q > 0) { ctx.fillStyle = `rgba(255,190,215,${0.55 * q})`; ctx.fill(); } if (gq > 0) { ctx.fillStyle = `rgba(124,242,154,${0.5 * gq})`; ctx.fill(); } ctx.restore();
        });
      }
    });
    const lg = ctx.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, 'rgba(255,240,230,.08)'); lg.addColorStop(0.5, 'rgba(0,0,0,0)'); lg.addColorStop(1, 'rgba(0,0,0,.35)');
    ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
    film(lt, false); scrim();
    const S = (wx, wy) => proj(c, wx, wy + bow(wx));
    let html = '';
    if (!inflamed) {
      const tl = at('L1:3') + 1.1, tb = at('L2:السحايا');
      const rows = [['الأم الجافية', 'dura', 0], ['الأم العنكبوتية', 'arach', 0.25], ['الأم الحنون', 'pia', 0.5]];
      let prev = 560;
      rows.forEach(([txt, n, d]) => {
        const [bx, by] = S(720, bandY(n)), ly = Math.max(by, prev + 92); prev = ly;
        const q = (t - tl - d) / 0.4; if (q <= 0) return;
        html += `<svg style="position:absolute;inset:0;opacity:${clamp(q * 3)}" width="${W}" height="${H}"><path d="M560 ${ly} L${bx} ${by}" stroke="#fff" stroke-width="3" fill="none"/><circle cx="${bx}" cy="${by}" r="9" fill="#fff"/></svg>`;
        html += label(540, ly, txt, '#fff', q, 'l');
      });
      const qb = (t - tb) / 0.45;
      if (qb > 0) {
        const [, y1] = S(160, 520), [, y2] = S(160, 906);
        html += `<svg style="position:absolute;inset:0;opacity:${clamp(qb * 3)}" width="${W}" height="${H}"><path d="M${170} ${y1} q-34 0 -34 34 L136 ${(y1 + y2) / 2 - 20} l-22 20 l22 20 L136 ${y2 - 34} q0 34 34 34" stroke="${C.tissue}" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`;
        html += rise(qb, 'السحايا', `position:absolute;left:540px;top:1330px;translate:-50% 0;padding:4px 56px 14px;border-radius:36px;background:rgba(12,6,14,.82);direction:rtl;font-weight:900;font-size:120px;color:${C.tissue};text-shadow:0 0 40px rgba(255,155,176,.6)`);
      }
    } else html += label(540, 1450, 'التهاب', C.bad, (t - at('L3:التهبت')) / 0.4, 'c');
    return html;
  }

  // ---------------------------------------------------------------- 3. the meninges go on down the spine
  function spine(lt, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0A0714'); g.addColorStop(1, '#170E24'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const k0 = { t: 0, x: 540, y: 600, z: 1.5 }, c = camera([k0, { t: 2.6, x: 540, y: 1000, z: 1.0 }], lt);
    withCam(camD(c, k0, 0.4), () => bokeh(8, 14, 'rgba(255,150,180,A)', lt, 4));
    const ts = at('L2:الشوكي') - 0.3, q = E.inout(clamp((t - ts) / 0.9));
    withCam(c, () => {
      ctx.save(); ctx.translate(180, 150); ctx.scale(1.1, 1.1);
      ctx.fillStyle = '#0D0A1A'; ctx.fill(BUST); ctx.fill(HEAD);
      ctx.save(); ctx.clip(HEAD); brainIn(0.5, 1); ctx.restore();
      ctx.strokeStyle = 'rgba(160,120,255,.35)'; ctx.lineWidth = 4; ctx.stroke(HEAD);
      ctx.restore();
      // the spinal column (vertebrae) and the cord inside it, from the base of the skull down
      const sx = 700, y0 = 650, y1 = 2200;
      ctx.save(); ctx.globalAlpha = 0.9;
      for (let y = y0 + 120; y < y1; y += 92) { ctx.fillStyle = '#E8DCC6'; rr(ctx, sx - 2, y, 92, 70, 18); ctx.fill(); ctx.fillStyle = '#C9B89A'; rr(ctx, sx + 60, y + 14, 60, 40, 14); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(sx - 2, y + 62, 92, 8); }
      ctx.restore();
      const cord = (a, b) => { ctx.beginPath(); ctx.moveTo(sx - 26, a); ctx.lineTo(sx - 26, b); };
      ctx.strokeStyle = '#F2C2CF'; ctx.lineWidth = 26; ctx.lineCap = 'round'; cord(y0 - 40, y1); ctx.stroke();
      // the meninges draw on along the cord on "الشوكي"
      if (q > 0) { ctx.strokeStyle = C.tissue; ctx.lineWidth = 9; ctx.shadowColor = C.tissue; ctx.shadowBlur = 26; for (const dx of [-17, 17]) { ctx.beginPath(); ctx.moveTo(sx - 26 + dx, y0 - 40); ctx.lineTo(sx - 26 + dx, lerp(y0 - 40, y1, q)); ctx.stroke(); } ctx.shadowBlur = 0; }
    });
    film(lt, false); scrim();
    const [lx, ly] = proj(c, 674, 1450);
    return label(lx - 60, Math.max(620, ly), 'الحبل الشوكي', C.tissue, (t - at('L2:الشوكي')) / 0.4, 'l');
  }

  // ---------------------------------------------------------------- 4-5. the micro world: viruses, then bacteria
  function microBase(lt, red, c, k0) {
    const g = ctx.createRadialGradient(W / 2, H * 0.55, 100, W / 2, H * 0.55, H * 0.8);
    g.addColorStop(0, red ? '#4A1630' : '#12264A'); g.addColorStop(1, red ? '#1E0814' : '#050B1A');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.3), () => bokeh(red ? 71 : 70, 22, red ? 'rgba(255,140,160,A)' : 'rgba(120,180,255,A)', lt, 14));
  }
  // foreground: blurred strands of the fluid layer and the brain surface (where we are)
  function strands(c, k0, red) {
    withCam(camD(c, k0, 1.7), () => {
      ctx.filter = 'blur(10px)'; ctx.strokeStyle = red ? 'rgba(255,150,170,.4)' : 'rgba(246,213,222,.35)'; ctx.lineWidth = 16; const r = rng(81);
      for (let i = 0; i < 7; i++) { const x = r() * 1200 - 60; ctx.beginPath(); ctx.moveTo(x, 1500); ctx.bezierCurveTo(x + 80, 1650, x - 60, 1800, x + 30, 2100); ctx.stroke(); }
      ctx.fillStyle = red ? 'rgba(200,90,110,.5)' : 'rgba(237,175,187,.45)'; ctx.beginPath(); ctx.moveTo(-200, 1880); for (let x = -200; x <= 1300; x += 60) ctx.lineTo(x, 1830 + Math.sin(x * 0.012) * 40); ctx.lineTo(1300, 2300); ctx.lineTo(-200, 2300); ctx.fill();
      ctx.filter = 'none';
    });
  }
  function virus(x, y, r, rot, a) { // enterovirus: a small 20-sided shell, no spikes
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
    const P = k => [Math.cos(k / 6 * TAU) * r, Math.sin(k / 6 * TAU) * r];
    const shades = ['#E3EE6A', '#C9E24A', '#A9BE34', '#8FA22A', '#B4CB3C', '#D4E85A'];
    for (let k = 0; k < 6; k++) { const a1 = P(k), a2 = P(k + 1); ctx.fillStyle = shades[k]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = 'rgba(70,85,20,.8)'; ctx.lineWidth = r * 0.05; ctx.beginPath(); for (let k = 0; k <= 6; k++) { const p = P(k); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    ctx.beginPath(); for (let k = 0; k < 6; k++) { const p = P(k); ctx.moveTo(0, 0); ctx.lineTo(p[0], p[1]); } ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,220,.45)'; ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.35, r * 0.18, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function immune(x, y, r, a) {
    ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 4, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(200,215,240,.6)');
    ctx.fillStyle = g; ctx.beginPath(); for (let k = 0; k <= 24; k++) { const an = k / 24 * TAU, q = r * (1 + 0.08 * Math.sin(an * 5 + x * 0.01)); k ? ctx.lineTo(x + Math.cos(an) * q, y + Math.sin(an) * q) : ctx.moveTo(x + Math.cos(an) * q, y + Math.sin(an) * q); } ctx.fill();
    ctx.fillStyle = 'rgba(150,120,200,.75)'; ctx.beginPath(); ctx.ellipse(x + r * 0.15, y, r * 0.38, r * 0.3, 0.4, 0, TAU); ctx.fill(); ctx.restore();
  }
  function viral(lt, t) {
    const k0 = { t: 0, x: 600, y: 1060, z: 1 }, c = camera([k0, { t: 4.6, x: 500, y: 990, z: 1.2 }], lt);
    microBase(lt, false, c, k0);
    const r = rng(9), tc = at('L4:يتعافون'), cure = clamp((t - tc + 0.3) / 1.2);
    const pts = [];
    for (let i = 0; i < 9; i++) pts.push({ x: i === 0 ? 540 : 120 + r() * 840, y: i === 0 ? 900 : 600 + r() * 1050, s: i === 0 ? 120 : 40 + r() * 50, d: i === 0 ? 1 : 0.7 + r() * 0.25 });
    pts.forEach((p, i) => { const gone = clamp((cure - i * 0.07) * 1.6); withCam(camD(c, k0, p.d), () => virus(p.x + Math.sin(lt * 0.8 + i) * 14, p.y + Math.cos(lt * 0.7 + i) * 14, p.s * (1 - 0.5 * gone), lt * 0.25 + i, 1 - gone)); });
    withCam(c, () => { for (let i = 1; i < 5; i++) { const p = pts[i]; immune(p.x + 110 - 100 * E.out(cure), p.y + 80 - 70 * E.out(cure), 72, 0.92); } });
    withCam(camD(c, k0, 1.7), () => { const rb = rng(3); for (let i = 0; i < 3; i++) { ctx.filter = 'blur(12px)'; virus(((rb() * 1400 + lt * 120) % 1600) - 260, 500 + rb() * 1200, 110, lt * 0.2 + i, 0.5); } ctx.filter = 'none'; });
    strands(c, k0, false);
    film(lt, false);
    const [hx, hy] = proj(c, 540, 900);
    return `<svg style="position:absolute;inset:0;opacity:${clamp((t - at('L4:فايروس')) / 0.15)}" width="${W}" height="${H}"><path d="M${hx + 130} ${hy + 40} L800 1080" stroke="${C.germ}" stroke-width="3"/></svg>`
      + label(830, 1110, 'فايروس', C.germ, (t - at('L4:فايروس')) / 0.4, 'c')
      + rise((t - tc) / 0.45, iconSvg('check', C.good, 150, 2.6), 'position:absolute;left:465px;top:1200px')
      + label(540, 1420, 'يتعافى خلال 7 لـ 10 أيام', C.good, (t - tc - 0.25) / 0.45, 'c');
  }
  function bacteria(lt, t) {
    const k0 = { t: 0, x: 540, y: 1000, z: 1.25 }, c = camera([k0, { t: 3.6, x: 560, y: 1040, z: 1 }], lt);
    microBase(lt, true, c, k0);
    const tb = at('L5:بكتيريا'), ts = at('L5:بسرعة');
    const n = Math.min(64, Math.pow(2, Math.floor(clamp((t - tb) / 1.9) * 6)));
    const r = rng(23), kill = clamp((t - ts - 0.2) / 1.0);
    withCam(c, () => {
      for (let i = 0; i < 64; i++) {
        const x = 140 + r() * 800, y = 620 + r() * 1000, rot = r() * 3, s = 0.8 + r() * 0.5;
        if (i >= n) continue;
        const k = clamp(kill * 1.6 - (Math.hypot(x - 900, y - 1000) / 900));
        ctx.save(); ctx.translate(x + Math.sin(lt * 2 + i) * 6, y); ctx.rotate(rot + lt * 0.3); ctx.scale(s * (1 - 0.6 * k), s * (1 - 0.6 * k)); ctx.globalAlpha = 1 - k;
        for (const d of [-1, 1]) { const g = ctx.createRadialGradient(d * 18 - 6, -6, 2, d * 18, 0, 26); g.addColorStop(0, '#FFD3D8'); g.addColorStop(1, '#D62E46'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(d * 18, 0, 20, 24, d * 0.3, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,235,240,.6)'; ctx.lineWidth = 2.5; ctx.stroke(); }
        ctx.restore();
      }
      // the treatment arrives fast, in hospital: an injection streaks in from the right
      const qa = clamp((t - ts + 0.15) / 0.5);
      if (qa > 0) {
        const x = lerp(1500, 900, E.out(qa)), y = 1060;
        ctx.strokeStyle = 'rgba(127,224,255,.45)'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 60, y); ctx.lineTo(x + 60 + 500 * (1 - qa), y); ctx.stroke();
        ctx.save(); ctx.translate(x, y); ctx.rotate(0.05);
        ctx.fillStyle = '#C9D3DC'; ctx.fillRect(-150, -3, 70, 6);
        rr(ctx, -84, -32, 190, 64, 12); ctx.fillStyle = 'rgba(240,248,255,.92)'; ctx.fill();
        ctx.fillStyle = '#5ED0F5'; ctx.fillRect(-74, -24, 120, 48);
        ctx.fillStyle = '#9AA8B6'; ctx.fillRect(106, -10, 90, 20); ctx.fillRect(196, -34, 16, 68);
        ctx.strokeStyle = 'rgba(30,60,90,.5)'; ctx.lineWidth = 2; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-60 + k * 22, -32); ctx.lineTo(-60 + k * 22, -18); ctx.stroke(); }
        ctx.restore();
        glow(x - 120, y, 260, 'rgba(127,224,255,A)', 0.35 * qa);
      }
    });
    const pa = 0.22 + 0.18 * Math.sin(lt * 6);
    const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.7); vg.addColorStop(0, 'rgba(255,0,40,0)'); vg.addColorStop(1, `rgba(255,30,60,${pa})`);
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    strands(c, k0, true);
    film(lt, false);
    return label(540, 1560, `${num(n + '')} بكتيريا`, C.bad, (t - tb - 0.2) / 0.4, 'c') + label(800, 800, 'علاج سريع', C.cool, (t - ts) / 0.4, 'c');
  }

  // ---------------------------------------------------------------- 6. the living room: a sneeze in the window light
  function room(lt, t) {
    const ts = at('L6:العطاس'), tsL = ts - at('L6');
    const k0 = { t: 0, x: 540, y: 1100, z: 1.0 };
    const c = camera([k0, { t: Math.max(0.5, tsL), x: 500, y: 1060, z: 1.08 }, { t: tsL + 0.35, x: 470, y: 1040, z: 1.2, ease: E.expo }, { t: tsL + 3, x: 460, y: 1030, z: 1.24 }], lt);
    ctx.fillStyle = '#120D0B'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.8), () => {
      // back wall (full height), skirting, the window with frame, sill, curtains and a view of a palm in the sun
      const wg = ctx.createLinearGradient(0, -200, 0, 1450); wg.addColorStop(0, '#2A1E17'); wg.addColorStop(1, '#4A3527'); ctx.fillStyle = wg; ctx.fillRect(-300, -400, 1700, 1900);
      ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let x = -300; x < 1400; x += 60) ctx.fillRect(x, -400, 2, 1850);
      const vx = 760, vy = 600, vw = 260, vh = 400;
      const sky = ctx.createLinearGradient(0, vy, 0, vy + vh); sky.addColorStop(0, '#FFE7B8'); sky.addColorStop(1, '#FFF4DA'); ctx.fillStyle = sky; ctx.fillRect(vx, vy, vw, vh);
      ctx.fillStyle = 'rgba(160,120,70,.6)'; ctx.fillRect(vx, vy + vh - 90, vw, 90); ctx.strokeStyle = 'rgba(120,90,50,.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(vx + 180, vy + vh - 80); ctx.quadraticCurveTo(vx + 170, vy + 200, vx + 190, vy + 120); ctx.stroke();
      ctx.fillStyle = 'rgba(120,90,50,.8)'; for (let k = 0; k < 7; k++) { ctx.save(); ctx.translate(vx + 190, vy + 120); ctx.rotate(-2.6 + k * 0.6); ctx.beginPath(); ctx.ellipse(40, 0, 46, 9, 0, 0, TAU); ctx.fill(); ctx.restore(); }
      ctx.fillStyle = '#E9DCC6'; ctx.fillRect(vx - 14, vy - 14, vw + 28, 14); ctx.fillRect(vx - 14, vy, 14, vh); ctx.fillRect(vx + vw, vy, 14, vh); ctx.fillRect(vx + vw / 2 - 5, vy, 10, vh); ctx.fillRect(vx, vy + vh / 2 - 5, vw, 10);
      rr(ctx, vx - 30, vy + vh, vw + 60, 22, 6); ctx.fill();
      ctx.fillStyle = '#6E2F2A'; ctx.beginPath(); ctx.moveTo(vx - 70, vy - 40); ctx.quadraticCurveTo(vx - 20, vy + 200, vx - 60, vy + vh + 60); ctx.lineTo(vx - 110, vy + vh + 60); ctx.lineTo(vx - 110, vy - 40); ctx.fill();
      ctx.beginPath(); ctx.moveTo(vx + vw + 70, vy - 40); ctx.quadraticCurveTo(vx + vw + 20, vy + 200, vx + vw + 60, vy + vh + 60); ctx.lineTo(vx + vw + 110, vy + vh + 60); ctx.lineTo(vx + vw + 110, vy - 40); ctx.fill();
      ctx.fillStyle = '#2A1C14'; ctx.fillRect(-300, 1430, 1700, 30);
    });
    withCam(c, () => {
      // floor and rug; the light falls from the window onto the floor towards the camera
      ctx.fillStyle = '#1D140F'; ctx.fillRect(-300, 1450, 1700, 900);
      ctx.fillStyle = '#5A1E1A'; rr(ctx, 40, 1540, 1000, 420, 18); ctx.fill(); ctx.strokeStyle = '#C8A15A'; ctx.lineWidth = 6; rr(ctx, 70, 1565, 940, 370, 12); ctx.stroke();
      ctx.fillStyle = 'rgba(200,161,90,.35)'; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(140 + k * 115, 1750); ctx.lineTo(180 + k * 115, 1700); ctx.lineTo(220 + k * 115, 1750); ctx.lineTo(180 + k * 115, 1800); ctx.fill(); }
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const bm = ctx.createLinearGradient(890, 800, 400, 1900); bm.addColorStop(0, 'rgba(255,225,170,.3)'); bm.addColorStop(1, 'rgba(255,225,170,0)');
      ctx.fillStyle = bm; ctx.beginPath(); ctx.moveTo(760, 600); ctx.lineTo(1020, 600); ctx.lineTo(900, 2000); ctx.lineTo(120, 2000); ctx.closePath(); ctx.fill(); ctx.restore();
      // two people on floor cushions; the left one sneezes (leans back, then snaps forward)
      const u = t - ts;
      const lean = u < 0 ? -0.06 - 0.1 * E.out(clamp((u + 0.45) / 0.45)) : -0.16 + 0.26 * E.out(clamp(u / 0.12)) - 0.16 * E.out(clamp((u - 0.15) / 0.6));
      const person = (x, face, ln) => {
        ctx.fillStyle = '#3B2A3E'; rr(ctx, x - 200, 1560, 400, 120, 40); ctx.fill();
        ctx.save(); ctx.translate(x, 1600); ctx.scale(face, 1); ctx.rotate(ln);
        ctx.fillStyle = '#0A0706'; ctx.beginPath(); ctx.moveTo(-190, 700); ctx.lineTo(-180, 0); ctx.quadraticCurveTo(-160, -380, 0, -400); ctx.quadraticCurveTo(160, -380, 180, 0); ctx.lineTo(190, 700); ctx.fill();
        ctx.beginPath(); ctx.ellipse(10, -560, 95, 115, 0, 0, TAU); ctx.fill(); ctx.fillRect(-30, -470, 70, 80);
        ctx.beginPath(); ctx.moveTo(96, -580); ctx.lineTo(122, -540); ctx.lineTo(94, -530); ctx.fill();
        // warm rim on the window side (+x in the world)
        ctx.strokeStyle = 'rgba(255,200,140,.8)'; ctx.lineWidth = 5; ctx.beginPath();
        if (face > 0) ctx.ellipse(10, -560, 95, 115, 0, -1.2, 0.6); else ctx.ellipse(10, -560, 95, 115, 0, Math.PI - 0.6, Math.PI + 1.2);
        ctx.stroke();
        ctx.restore();
      };
      person(300, 1, lean);
      person(760, -1, 0.02);
      // tea table in front with an istikan on a saucer, contact shadow
      ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(540, 1625, 140, 22, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#6B4530'; rr(ctx, 430, 1490, 220, 28, 8); ctx.fill(); ctx.fillRect(462, 1518, 18, 102); ctx.fillRect(600, 1518, 18, 102);
      ctx.fillStyle = '#E8E2D8'; ctx.beginPath(); ctx.ellipse(540, 1488, 46, 9, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(220,240,255,.55)'; ctx.beginPath(); ctx.moveTo(522, 1410); ctx.quadraticCurveTo(530, 1450, 524, 1484); ctx.lineTo(556, 1484); ctx.quadraticCurveTo(550, 1450, 558, 1410); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#B2441E'; ctx.beginPath(); ctx.moveTo(525, 1428); ctx.quadraticCurveTo(531, 1458, 526, 1482); ctx.lineTo(554, 1482); ctx.quadraticCurveTo(549, 1458, 555, 1428); ctx.closePath(); ctx.fill();
      // droplets: the sneeze, then a smaller puff on the cough
      const cloud = (t0, n, reach, seed) => { const q = clamp((t - t0) / 1.6); if (q <= 0) return; const r = rng(seed);
        for (let i = 0; i < n; i++) { const sp = 0.4 + r() * 0.9, an = (r() - 0.5) * 0.7, d = E.out(q) * reach * sp, x = 425 + Math.cos(an) * d, y = 1040 + Math.sin(an) * d + q * q * 120 * r();
          const lit = clamp(1 - Math.abs((x - 640) / 360)); ctx.fillStyle = `rgba(200,235,255,${(0.25 + 0.7 * lit) * (1 - q * 0.5)})`; ctx.beginPath(); ctx.arc(x, y, 1.6 + r() * 3.6, 0, TAU); ctx.fill(); } };
      cloud(ts - 0.05, 260, 520, 55); cloud(at('L6:والسعال') - 0.05, 70, 300, 56);
    });
    withCam(camD(c, k0, 1.6), () => { ctx.filter = 'blur(14px)'; ctx.fillStyle = '#0A0605'; rr(ctx, -260, 1500, 360, 700, 60); ctx.fill(); ctx.filter = 'none'; });
    withCam(camD(c, k0, 0.9), () => bokeh(90, 12, 'rgba(255,210,150,A)', lt, 5));
    film(lt, true); scrim();
    const [dx, dy] = proj(c, 620, 1010), q = (t - ts - 0.3) / 0.4;
    return (q > 0 ? `<svg style="position:absolute;inset:0;opacity:${clamp(q * 3)}" width="${W}" height="${H}"><path d="M540 680 L${dx} ${dy}" stroke="${C.water}" stroke-width="3"/><circle cx="${dx}" cy="${dy}" r="8" fill="${C.water}"/></svg>` : '')
      + label(540, 650, 'رذاذ', C.water, q, 'c');
  }

  // ---------------------------------------------------------------- 7. symptoms: a bedroom at night, someone sitting up in bed, the lamp on the right
  function symptoms(lt, t) {
    const k0 = { t: 0, x: 680, y: 1250, z: 1.6 }, c = camera([k0, { t: 3.2, x: 540, y: 1300, z: 1 }], lt);
    ctx.fillStyle = '#070A16'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.8), () => { const wg = ctx.createLinearGradient(0, 600, 0, 2000); wg.addColorStop(0, '#0C1228'); wg.addColorStop(1, '#171E3A'); ctx.fillStyle = wg; ctx.fillRect(-400, -200, 1900, 2400); ctx.fillStyle = 'rgba(255,255,255,.03)'; for (let x = -400; x < 1500; x += 70) ctx.fillRect(x, -200, 3, 2400); });
    const X0 = 900, Y0 = 1080, SC = 0.6;
    const P = (hx, hy) => [X0 - hx * SC, Y0 + hy * SC];
    withCam(c, () => {
      // lamp and night table on the right, its warm light on the face
      const lx = 1010, ly = 1330;
      glow(lx, ly - 30, 560, 'rgba(255,200,120,A)', 0.55);
      ctx.fillStyle = '#3B2A22'; rr(ctx, 900, 1480, 300, 300, 10); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(900, 1600, 300, 6);
      ctx.fillStyle = '#5A4636'; ctx.fillRect(1000, 1380, 18, 100); ctx.fillStyle = '#F7D9A0'; ctx.beginPath(); ctx.moveTo(940, 1380); ctx.lineTo(1080, 1380); ctx.lineTo(1052, 1290); ctx.lineTo(968, 1290); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(220,240,255,.5)'; rr(ctx, 920, 1418, 44, 62, 6); ctx.fill(); ctx.fillStyle = 'rgba(120,180,255,.5)'; ctx.fillRect(924, 1446, 36, 30);
      ctx.save(); ctx.translate(1050, 1470); ctx.rotate(0.1); ctx.fillStyle = '#EEF2F6'; rr(ctx, 0, -8, 110, 16, 8); ctx.fill(); ctx.fillStyle = C.bad; ctx.fillRect(10, -3, 60, 6); ctx.restore();
      // bed: headboard and pillow behind the back
      ctx.fillStyle = '#2B1E2E'; rr(ctx, 120, 1250, 760, 300, 30); ctx.fill(); ctx.fillStyle = '#C9C3D6'; rr(ctx, 260, 1470, 360, 120, 50); ctx.fill();
      // the person, mirrored to face the lamp, hand on the forehead
      ctx.save(); ctx.translate(X0, Y0); ctx.scale(-SC, SC);
      ctx.fillStyle = '#0B0D1A'; ctx.fill(BUST); ctx.fill(HEAD);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 300, 900); ctx.clip(); ctx.strokeStyle = 'rgba(255,210,150,.95)'; ctx.lineWidth = 8; ctx.shadowColor = '#FFC27A'; ctx.shadowBlur = 26; ctx.stroke(HEAD); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(140,150,255,.35)'; ctx.lineWidth = 6; ctx.stroke(HEAD); ctx.restore();
      ctx.fillStyle = 'rgba(255,240,220,.95)'; ctx.beginPath(); ctx.ellipse(158, 290, 16, 9, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#1A1220'; ctx.beginPath(); ctx.arc(150, 291, 6, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,210,150,.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(126, 268); ctx.quadraticCurveTo(160, 255, 190, 268); ctx.stroke();
      ctx.strokeStyle = '#0B0D1A'; ctx.lineWidth = 80; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(260, 980); ctx.quadraticCurveTo(-40, 700, 170, 190); ctx.stroke();
      ctx.fillStyle = '#0B0D1A'; ctx.beginPath(); ctx.ellipse(205, 165, 95, 48, -0.25, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,210,150,.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(205, 165, 95, 48, -0.25, Math.PI * 0.7, Math.PI * 1.3); ctx.stroke();
      ctx.restore();
      // blanket in the foreground
      const bg = ctx.createLinearGradient(0, 1650, 0, 2000); bg.addColorStop(0, '#3E4C86'); bg.addColorStop(1, '#222A50'); ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(-100, 2200); ctx.lineTo(-80, 1740); ctx.quadraticCurveTo(400, 1660, 1000, 1720); ctx.lineTo(1100, 2200); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 6; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(40 + k * 190, 1730); ctx.quadraticCurveTo(80 + k * 190, 1880, 40 + k * 200, 2150); ctx.stroke(); }
      // markers on the body, each on its word
      const marks = [['L7:حرارة', P(220, 100), C.heat], ['L7:صداع', P(330, 200), C.bad], ['L8:بالرقبة', P(520, 640), C.tissue], ['L8:والضوء', P(152, 290), C.gold], ['L8:وتقيؤ', P(110, 520), C.germ]];
      marks.forEach(([a, [x, y], col]) => { const q = clamp((t - at(a)) / 0.3); if (q <= 0) return; const p = 0.6 + 0.4 * Math.sin(lt * 5 + x); glow(x, y, 90 * q, hexA(col), 0.55); ctx.fillStyle = col; ctx.globalAlpha = q; ctx.beginPath(); ctx.arc(x, y, 12 + 4 * p, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; });
    });
    film(lt, true); scrim();
    const cards = [['thermo', 'حرارة', C.heat, 'L7:حرارة'], ['head', 'صداع قوي', C.bad, 'L7:صداع'], ['neck', 'تيبس الرقبة', C.tissue, 'L8:بالرقبة'], ['sun', 'الضوء يزعج', C.gold, 'L8:والضوء'], ['sick', 'تقيؤ', C.germ, 'L8:وتقيؤ']];
    let html = '';
    cards.forEach(([ic, tx, col, a], k) => {
      html += rise((t - at(a)) / 0.4, `<div style="display:flex;flex-direction:row-reverse;align-items:center;gap:22px;width:400px;height:112px;padding:0 24px;box-sizing:border-box;border-radius:28px;background:rgba(14,20,44,.9);border:3px solid ${col}">${iconSvg(ic, col, 58, 2.2)}<div style="direction:rtl;font-weight:800;font-size:46px;color:#fff;white-space:nowrap">${tx}</div></div>`, `position:absolute;left:60px;top:${560 + k * 134}px`);
    });
    return html;
  }

  // ---------------------------------------------------------------- 8. a baby in the cot at night
  function baby(lt, t) {
    const tn = at('L10') - at('L9');
    const k0 = { t: 0, x: 540, y: 1300, z: 1 }, c = camera([k0, { t: tn, x: 540, y: 1330, z: 1.12 }, { t: tn + 0.3, x: 560, y: 1380, z: 1.32, ease: E.expo }], lt);
    ctx.fillStyle = '#0A0B1C'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.7), () => { const wg = ctx.createLinearGradient(0, 400, 0, 2000); wg.addColorStop(0, '#141A36'); wg.addColorStop(1, '#232A4E'); ctx.fillStyle = wg; ctx.fillRect(-400, -200, 1900, 2400); glow(200, 1000, 420, 'rgba(255,190,120,A)', 0.5); ctx.fillStyle = '#FFE2B0'; ctx.beginPath(); ctx.arc(200, 1000, 46, 0.6, Math.PI * 2 - 0.6); ctx.arc(226, 990, 40, Math.PI * 2 - 0.9, 0.9, true); ctx.fill(); const r = rng(6); ctx.fillStyle = 'rgba(255,240,200,.6)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(r() * 1100, 500 + r() * 700, 3 + r() * 4, 0, TAU); ctx.fill(); } });
    withCam(c, () => {
      // mattress, baby under a blanket, head on a small pillow, eyes closed (very sleepy)
      ctx.fillStyle = '#E8E4F2'; rr(ctx, 170, 1530, 760, 80, 20); ctx.fill();
      ctx.fillStyle = '#F4F0FA'; rr(ctx, 600, 1420, 220, 100, 40); ctx.fill();
      const hx = 700, hy = 1440, br = Math.sin(lt * 1.6) * 3;
      const sk = ctx.createRadialGradient(hx - 30, hy - 30, 10, hx, hy, 95); sk.addColorStop(0, '#F6CDB0'); sk.addColorStop(1, '#D9A07E'); ctx.fillStyle = sk; ctx.beginPath(); ctx.arc(hx, hy, 88, 0, TAU); ctx.fill();
      ctx.fillStyle = '#9DB8F0'; ctx.beginPath(); ctx.arc(hx + 8, hy - 30, 90, Math.PI * 1.02, Math.PI * 1.95); ctx.fill();
      ctx.strokeStyle = '#6B4636'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const ex of [-34, 22]) { ctx.beginPath(); ctx.arc(hx + ex, hy + 8, 14, 0.2, Math.PI - 0.2); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,120,120,.35)'; ctx.beginPath(); ctx.arc(hx - 50, hy + 34, 16, 0, TAU); ctx.arc(hx + 40, hy + 34, 16, 0, TAU); ctx.fill();
      const bl = ctx.createLinearGradient(0, 1440, 0, 1560); bl.addColorStop(0, '#A8C4F4'); bl.addColorStop(1, '#7E9CD8'); ctx.fillStyle = bl;
      ctx.beginPath(); ctx.moveTo(240, 1560); ctx.quadraticCurveTo(250, 1440 - br, 420, 1450 - br); ctx.quadraticCurveTo(560, 1440 - br, 640, 1500); ctx.lineTo(640, 1560); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(300 + k * 55, 1500 - br + (k % 2) * 16, 8, 0, TAU); ctx.fill(); }
      // the cot's back rail
      ctx.fillStyle = '#C9A57A'; rr(ctx, 140, 1210, 820, 26, 12); ctx.fill(); for (let x = 170; x < 940; x += 64) ctx.fillRect(x, 1236, 14, 300);
    });
    withCam(camD(c, k0, 1.35), () => { ctx.filter = 'blur(6px)'; ctx.fillStyle = '#D8B78C'; rr(ctx, 40, 1560, 1000, 34, 14); ctx.fill(); for (let x = 70; x < 1040; x += 96) ctx.fillRect(x, 1594, 22, 500); ctx.filter = 'none'; });
    // a red pulse on "شفت هاي العلامات؟"
    const pq = clamp((t - at('L10')) / 0.2) * (1 - clamp((t - at('L10') - 0.25) / 0.5));
    if (pq > 0) { const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.7); vg.addColorStop(0, 'rgba(255,0,40,0)'); vg.addColorStop(1, `rgba(255,30,60,${0.45 * pq})`); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H); }
    film(lt, true); scrim();
    return rise((t - at('L9:نعسان')) / 0.45, `<div style="display:flex;flex-direction:row-reverse;align-items:center;justify-content:center;gap:22px;width:888px;height:130px;padding:0 28px;box-sizing:border-box;border-radius:28px;background:rgba(14,20,44,.88);border:3px solid ${C.light}">${iconSvg('baby', C.light, 66, 2.2)}<div style="direction:rtl;font-weight:800;font-size:46px;color:#fff;white-space:nowrap">الطفل الصغير: نعسان كثير وما يرضع زين</div></div>`, 'position:absolute;left:96px;top:600px');
  }

  // ---------------------------------------------------------------- 9. the emergency entrance at night, rain on the street
  function emergency(lt, t) {
    const k0 = { t: 0, x: 560, y: 1150, z: 1 }, c = camera([k0, { t: 2.8, x: 540, y: 1080, z: 1.15 }], lt);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#04060E'); g.addColorStop(1, '#0B1226'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const tr = rng(Math.floor(lt * 30));
    withCam(camD(c, k0, 0.5), () => { // far buildings and thin far rain
      const r = rng(7); for (let x = -300; x < 1400; x += 150 + r() * 80) { const h = 300 + r() * 500; ctx.fillStyle = '#0E1426'; ctx.fillRect(x, 1420 - h, 140, h); for (let wy = 1440 - h; wy < 1400; wy += 60) for (let wx = x + 16; wx < x + 120; wx += 40) if (r() < 0.25) { ctx.fillStyle = 'rgba(255,214,150,.5)'; ctx.fillRect(wx, wy, 16, 22); } }
      ctx.strokeStyle = 'rgba(190,210,255,.2)'; ctx.lineWidth = 1.5; for (let i = 0; i < 160; i++) { const x = tr() * 1600 - 260, y = tr() * 2200 - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 26); ctx.stroke(); }
    });
    const tsign = at('L10:للطوارئ'), sig = t < tsign ? 0.35 + 0.25 * ((Math.floor(t * 20) % 3) === 0 ? 1 : 0) : 1;
    withCam(c, () => {
      ctx.fillStyle = '#1A2238'; ctx.fillRect(80, 520, 920, 920); ctx.fillStyle = '#232D48'; ctx.fillRect(70, 505, 940, 22);
      for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const wx = 130 + k * 145, wy = 570 + r * 130; ctx.fillStyle = '#10172A'; ctx.fillRect(wx - 6, wy - 6, 102, 82); ctx.fillStyle = (r * 7 + k * 3) % 5 ? '#FFE2A8' : '#2B3550'; ctx.fillRect(wx, wy, 90, 70); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(wx, wy + 62, 90, 8); }
      // canopy, sign, glass door with light spilling out, the Kreti sticker on the glass
      ctx.fillStyle = '#2C364F'; ctx.beginPath(); ctx.moveTo(330, 1250); ctx.lineTo(750, 1250); ctx.lineTo(790, 1290); ctx.lineTo(290, 1290); ctx.fill();
      rr(ctx, 300, 1110, 480, 110, 18); ctx.fillStyle = `rgba(181,18,31,${0.4 + 0.6 * sig})`; ctx.fill(); glow(540, 1165, 340, 'rgba(255,40,60,A)', 0.42 * sig);
      ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.65 * sig})`; ctx.font = '900 72px Rubik'; ctx.textAlign = 'center'; ctx.direction = 'rtl'; ctx.fillText('طوارئ', 540, 1190);
      ctx.fillStyle = '#BFE6FF'; ctx.fillRect(400, 1295, 280, 145); ctx.fillStyle = 'rgba(30,60,90,.5)'; ctx.fillRect(538, 1295, 4, 145);
      if (window.KRETI_IMG) { ctx.save(); ctx.globalAlpha = 0.9; ctx.drawImage(window.KRETI_IMG, 600, 1315, 50, 50); ctx.restore(); }
      // curb, wet street, light spill and streak reflections
      ctx.fillStyle = '#2A3348'; ctx.fillRect(-300, 1440, 1700, 26);
      ctx.fillStyle = '#070A12'; ctx.fillRect(-300, 1466, 1700, 900);
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const sp = ctx.createRadialGradient(540, 1470, 10, 540, 1470, 380); sp.addColorStop(0, 'rgba(160,220,255,.35)'); sp.addColorStop(1, 'rgba(160,220,255,0)'); ctx.fillStyle = sp; ctx.fillRect(140, 1466, 800, 400);
      const rf = rng(12); for (let i = 0; i < 26; i++) { const x = 320 + rf() * 440, w = 6 + rf() * 10, h = 120 + rf() * 260, red = i % 2; const gr = ctx.createLinearGradient(0, 1470, 0, 1470 + h); gr.addColorStop(0, red ? `rgba(255,40,60,${0.35 * sig})` : 'rgba(160,220,255,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gr; ctx.fillRect(x + Math.sin(lt * 3 + i) * 4, 1470, w, h); }
      ctx.restore();
      // street lamp with a cone of light (right side, behind the action)
      ctx.fillStyle = '#1A1F2C'; ctx.fillRect(900, 980, 16, 470); ctx.fillRect(860, 980, 60, 12);
      ctx.save(); ctx.globalCompositeOperation = 'screen'; const cn = ctx.createLinearGradient(0, 990, 0, 1460); cn.addColorStop(0, 'rgba(255,220,160,.35)'); cn.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = cn; ctx.beginPath(); ctx.moveTo(870, 992); ctx.lineTo(760, 1460); ctx.lineTo(1000, 1460); ctx.lineTo(900, 992); ctx.fill(); ctx.restore();
    });
    // the ambulance drives in on the left foreground and stops on "فوراً"
    const qa = E.out(clamp((t - at('L10:روح') + 0.1) / Math.max(0.4, at('L10:فوراً') - at('L10:روح') + 0.2)));
    withCam(camD(c, k0, 1.25), () => {
      const ax = lerp(-620, 40, qa), ay = 1300, sw = Math.sin(lt * 9), red = sw > 0;
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(ax + 210, ay + 188, 230, 20, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#E8ECF2'; rr(ctx, ax, ay, 300, 170, 14); ctx.fill(); rr(ctx, ax + 300, ay + 50, 120, 120, 14); ctx.fill();
      ctx.fillStyle = '#9FC6E8'; rr(ctx, ax + 318, ay + 64, 80, 50, 8); ctx.fill();
      ctx.fillStyle = '#D21F2E'; ctx.fillRect(ax, ay + 90, 420, 18); ctx.fillRect(ax + 120, ay + 30, 18, 50); ctx.fillRect(ax + 104, ay + 46, 50, 18);
      ctx.fillStyle = red ? '#FF2A3A' : '#3A7BFF'; rr(ctx, ax + 60, ay - 22, 120, 22, 8); ctx.fill();
      glow(ax + 120, ay - 10, 320, red ? 'rgba(255,40,60,A)' : 'rgba(60,120,255,A)', 0.55 * Math.abs(sw));
      ctx.fillStyle = '#10131A'; for (const wx of [70, 340]) { ctx.beginPath(); ctx.arc(ax + wx, ay + 172, 34, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A606C'; ctx.beginPath(); ctx.arc(ax + wx, ay + 172, 14, 0, TAU); ctx.fill(); ctx.fillStyle = '#10131A'; }
    });
    withCam(camD(c, k0, 1.4), () => { ctx.strokeStyle = 'rgba(200,220,255,.4)'; ctx.lineWidth = 3; ctx.filter = 'blur(1.5px)'; for (let i = 0; i < 70; i++) { const x = tr() * 1600 - 260, y = tr() * 2200 - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 70); ctx.stroke(); } ctx.filter = 'none'; });
    film(lt, false); scrim();
    return '';
  }

  // ---------------------------------------------------------------- 10. protection: at the washbasin
  function protect(lt, t) {
    const k0 = { t: 0, x: 600, y: 1300, z: 1.15 }, c = camera([k0, { t: 3.4, x: 540, y: 1270, z: 1 }], lt);
    ctx.fillStyle = '#0B1418'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.7), () => { // tiled wall and a mirror's edge
      ctx.fillStyle = '#1F3A40'; ctx.fillRect(-400, -400, 1900, 2400); ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 3;
      for (let x = -400; x < 1500; x += 110) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 1700); ctx.stroke(); } for (let y = -390; y < 1700; y += 110) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(1500, y); ctx.stroke(); }
      glow(540, 700, 700, 'rgba(200,240,255,A)', 0.25);
    });
    withCam(c, () => {
      // counter, basin, tap and running water
      ctx.fillStyle = '#D9DEE2'; rr(ctx, -100, 1420, 1300, 60, 10); ctx.fill(); ctx.fillStyle = '#AEB6BD'; ctx.fillRect(-300, 1480, 1700, 1200);
      ctx.fillStyle = '#EEF2F4'; ctx.beginPath(); ctx.ellipse(540, 1440, 300, 60, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#C7D0D6'; ctx.beginPath(); ctx.ellipse(540, 1445, 260, 44, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#B8C2CA'; rr(ctx, 520, 1150, 40, 160, 12); ctx.fill(); rr(ctx, 450, 1140, 120, 36, 14); ctx.fill();
      const wq = 0.7 + 0.3 * Math.sin(lt * 20); ctx.fillStyle = `rgba(190,230,255,${0.55 * wq})`; ctx.fillRect(462, 1176, 22, 230);
      // two hands rubbing under the water, foam
      const rub = Math.sin(lt * 7) * 16;
      for (const s of [-1, 1]) { ctx.save(); ctx.translate(540 + s * (60 + rub * s * 0.5), 1340); ctx.scale(s, 1); ctx.fillStyle = '#C98E6E'; rr(ctx, -60, -40, 120, 90, 40); ctx.fill(); for (let k = 0; k < 4; k++) { rr(ctx, -70 + k * 10, -70 + k * 22, 70, 22, 11); ctx.fill(); } ctx.fillStyle = '#B87C5C'; ctx.fillRect(-34, 40, 68, 900); ctx.restore(); }
      const fr = rng(5); for (let i = 0; i < 24; i++) { ctx.fillStyle = `rgba(255,255,255,${0.6 + fr() * 0.35})`; ctx.beginPath(); ctx.arc(470 + fr() * 140 + Math.sin(lt * 4 + i) * 6, 1290 + fr() * 90, 6 + fr() * 14, 0, TAU); ctx.fill(); }
      // tray with a vaccine vial and syringe (left), a personal istikan with a tag (right)
      ctx.fillStyle = '#E9EEF2'; rr(ctx, 60, 1380, 300, 40, 10); ctx.fill();
      ctx.fillStyle = 'rgba(200,230,255,.8)'; rr(ctx, 100, 1290, 60, 92, 10); ctx.fill(); ctx.fillStyle = '#7CF29A'; ctx.fillRect(100, 1290, 60, 22); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(110, 1330, 40, 26);
      ctx.save(); ctx.translate(250, 1360); ctx.rotate(-0.15); ctx.fillStyle = '#F4F8FB'; rr(ctx, -70, -12, 140, 24, 6); ctx.fill(); ctx.fillStyle = '#9AA8B6'; ctx.fillRect(70, -3, 50, 6); ctx.fillRect(-100, -6, 30, 12); ctx.restore();
      ctx.fillStyle = 'rgba(220,240,255,.55)'; ctx.beginPath(); ctx.moveTo(800, 1330); ctx.quadraticCurveTo(810, 1380, 804, 1420); ctx.lineTo(846, 1420); ctx.quadraticCurveTo(840, 1380, 850, 1330); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#7CF29A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(850, 1350); ctx.lineTo(890, 1380); ctx.stroke(); ctx.fillStyle = '#7CF29A'; rr(ctx, 880, 1370, 46, 30, 6); ctx.fill();
      // the protective glow closing over the scene when the vaccine is named
      const q = E.out(clamp((t - at('L11:اللقاح')) / 0.9)), fl = clamp((t - at('L11:اللقاح') - 0.7) / 0.15) * (1 - clamp((t - at('L11:اللقاح') - 0.9) / 0.4));
      ctx.save(); ctx.translate(540, 1470); const R = 380;
      for (let k = 0; k < 6; k++) { const a0 = k / 6 * TAU - Math.PI / 2, a1 = (k + 1) / 6 * TAU - Math.PI / 2, p = clamp(q * 6 - k); if (p <= 0) continue; ctx.strokeStyle = C.good; ctx.lineWidth = 8 + 8 * fl; ctx.shadowColor = C.good; ctx.shadowBlur = 30 + 40 * fl; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(Math.cos(a0) * R, Math.sin(a0) * R * 0.75); ctx.lineTo(lerp(Math.cos(a0), Math.cos(a1), p) * R, lerp(Math.sin(a0), Math.sin(a1), p) * R * 0.75); ctx.stroke(); }
      ctx.restore();
    });
    film(lt, false); scrim();
    const items = [['syringe', 'لقاح', 'L11:اللقاح', 200, 700, null], ['drop', 'اغسل إيدك', 'L11:واغسل', 540, 640, WASH], ['cup', 'لا تشارك الكوب', 'L11:تشرب', 880, 700, CUP_OK]];
    let html = '';
    items.forEach(([ic, tx, a, x, y, path]) => {
      html += rise((t - at(a)) / 0.45, `<div style="width:150px;height:150px;border-radius:50%;background:rgba(10,30,20,.8);border:4px solid ${C.good};display:flex;align-items:center;justify-content:center;margin:0 auto">${iconSvg(ic, C.good, 78, 2, path)}</div><div style="direction:rtl;font-weight:800;font-size:44px;color:#fff;margin-top:14px;white-space:nowrap;text-shadow:0 3px 12px rgba(0,0,0,.8)">${tx}</div>`, `position:absolute;left:${x - 160}px;top:${y - 75}px;width:320px;text-align:center`);
    });
    return html;
  }

  // ---------------------------------------------------------------- 11. the ministry's numbers, then: watch the signs
  function numbers(lt, t) {
    const k0 = { t: 0, x: 540, y: 1350, z: 1.35 }, c = camera([k0, { t: 2, x: 540, y: 1100, z: 1 }], lt);
    ctx.fillStyle = '#050A16'; ctx.fillRect(0, 0, W, H);
    withCam(camD(c, k0, 0.4), () => { ctx.filter = 'blur(8px)'; const r = rng(17); for (let i = 0; i < 70; i++) { ctx.fillStyle = r() < 0.8 ? 'rgba(255,214,150,.45)' : 'rgba(170,210,255,.4)'; ctx.fillRect(r() * 1400 - 160, 600 + r() * 1300, 26, 36); } ctx.filter = 'none'; });
    dim(0.45);
    const data = [['2024', 3948], ['2025', 4129], ['2026', 4358]], t0 = at('L12') + 0.1, tb = at('L12:بس'), off = 1 - 0.8 * clamp((t - tb) / 0.35);
    const base = 1560, maxH = 500, BW = 200;
    let html = '';
    withCam(c, () => {
      ctx.globalAlpha = off; ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 2; for (let y = 940; y <= base; y += 100) { ctx.beginPath(); ctx.moveTo(110, y); ctx.lineTo(970, y); ctx.stroke(); }
      data.forEach(([y, v], k) => { const q = E.expo(clamp((t - t0 - k * 0.3) / 0.9)), h = maxH * v / 4600 * q, x = 160 + k * 280; const gr = ctx.createLinearGradient(0, base - h, 0, base); gr.addColorStop(0, '#7E9BBA'); gr.addColorStop(1, 'rgba(40,60,90,.6)'); ctx.fillStyle = gr; rr(ctx, x, base - h, BW, h + 1, 14); ctx.fill(); });
      ctx.globalAlpha = 1;
    });
    if (off > 0.5) data.forEach(([y, v], k) => {
      const q = E.expo(clamp((t - t0 - k * 0.3) / 0.9)), h = maxH * v / 4600 * q, x = 160 + k * 280;
      const [sx, sy] = proj(c, x + BW / 2, base - h), [, by] = proj(c, x, base);
      html += rise(q * 1.2, num(Math.round(v * q).toLocaleString('en-US')), `position:absolute;left:${sx - 150}px;width:300px;top:${sy - 104}px;text-align:center;font-weight:900;font-size:76px;color:#fff;opacity:${off}`);
      html += rise(q * 2, num(y), `position:absolute;left:${sx - 150}px;width:300px;top:${by + 14}px;text-align:center;font-weight:700;font-size:42px;color:rgba(255,255,255,.75);opacity:${off}`);
    });
    film(lt, false); scrim();
    if (off > 0.5) {
      html += label(540, 620, 'الإصابات بالعراق كل سنة', '#fff', (t - t0) / 0.4, 'c');
      html += label(540, 745, `ضمن المعدلات المتوقعة ${iconSvg('check', C.good, 40, 3)}`, C.good, (t - at('L12:المعدلات') - 0.2) / 0.4, 'c');
      html += label(540, 1690, 'المصدر: وزارة الصحة، 28 تشرين الثاني 2026', 'rgba(255,255,255,.75)', (t - t0 - 0.6) / 0.4, 'c').replace('font-size:46px', 'font-size:32px');
    }
    // "بس أهم شي، انتبه للعلامات": the five signs in a row
    const sg = [['thermo', C.heat], ['head', C.bad], ['neck', C.tissue], ['sun', C.gold], ['sick', C.germ]];
    sg.forEach(([ic, col], k) => { html += rise((t - tb - 0.15 - k * 0.12) / 0.4, `<div style="width:150px;height:150px;border-radius:50%;background:rgba(14,20,44,.9);border:4px solid ${col};display:flex;align-items:center;justify-content:center">${iconSvg(ic, col, 80, 2.2)}</div>`, `position:absolute;left:${84 + k * 178}px;top:1100px`); });
    return html;
  }

  // ---------------------------------------------------------------- 12. Baghdad at night by the Tigris, the end card
  const SKY_FAR = layer(W + 300, 700, g => { const r = rng(9); let x = -40; g.fillStyle = 'rgba(30,24,70,.9)'; while (x < W + 300) { const w = 60 + r() * 110, h = 80 + r() * 220; g.fillRect(x, 700 - h, w, h); x += w + 4; } });
  const CITY = layer(W + 300, 700, g => {
    const r = rng(4); let x = -20, k = 0;
    while (x < W + 300) {
      const w = 70 + r() * 130, h = 120 + r() * 280; g.fillStyle = '#0B1124'; g.fillRect(x, 700 - h, w, h);
      for (let wy = 700 - h + 22; wy < 690; wy += 46) for (let wx = x + 14; wx < x + w - 24; wx += 34) if (r() < 0.32) { g.fillStyle = r() < 0.8 ? 'rgba(255,214,150,.85)' : 'rgba(170,210,255,.8)'; g.fillRect(wx, wy, 16, 22); }
      g.fillStyle = '#0B1124';
      if (k === 3) { g.beginPath(); g.ellipse(x + w / 2, 700 - h, w * 0.42, w * 0.5, 0, Math.PI, 0); g.fill(); g.fillRect(x + w + 10, 700 - h - 220, 22, h + 220); g.fillRect(x + w + 2, 700 - h - 160, 38, 10); }
      if (k === 6) { g.fillRect(x + w / 2 - 14, 120, 28, 580); g.beginPath(); g.ellipse(x + w / 2, 150, 46, 40, 0, 0, TAU); g.fill(); g.fillRect(x + w / 2 - 3, 40, 6, 80); g.fillStyle = 'rgba(255,80,90,.9)'; g.beginPath(); g.arc(x + w / 2, 42, 6, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,214,150,.8)'; for (let i = 0; i < 8; i++) g.fillRect(x + w / 2 - 38 + i * 10, 150, 5, 8); g.fillStyle = '#0B1124'; }
      if (k % 4 === 1) { const px = x + w + 3; g.strokeStyle = '#0B1124'; g.lineWidth = 7; g.beginPath(); g.moveTo(px, 700); g.quadraticCurveTo(px + 8, 560, px + 4, 470); g.stroke(); for (let i = 0; i < 8; i++) { g.save(); g.translate(px + 4, 470); g.rotate(-2.8 + i * 0.5); g.beginPath(); g.ellipse(36, 0, 40, 7, 0, 0, TAU); g.fill(); g.restore(); } }
      x += w + 6; k++;
    }
  });
  function city(lt, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05030E'); g.addColorStop(0.55, '#1A1140'); g.addColorStop(1, '#2C1A4A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const r = rng(2); ctx.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { ctx.globalAlpha = 0.3 + 0.5 * Math.abs(Math.sin(lt + i)); ctx.fillRect(r() * W, r() * 900, 2, 2); } ctx.globalAlpha = 1;
    const y = lerp(1320, 1260, E.out(clamp(lt / 4)));
    ctx.drawImage(SKY_FAR, -150 - lt * 2.5, y - 120 + (1320 - y) * 0.5);
    ctx.drawImage(CITY, -150 - lt * 6, y);
    // the Tigris below the skyline with streaked reflections
    const ry = y + 700; ctx.fillStyle = '#0A0E24'; ctx.fillRect(0, ry, W, H - ry);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const rr2 = rng(31);
    for (let i = 0; i < 60; i++) { const x = rr2() * W, w = 10 + rr2() * 40, col = rr2() < 0.8 ? 'rgba(255,214,150,' : 'rgba(170,210,255,'; ctx.fillStyle = col + (0.15 + rr2() * 0.25) + ')'; ctx.fillRect(x + Math.sin(lt * 2 + i) * 6, ry + 10 + rr2() * 200, w, 4); }
    ctx.restore();
    dim(0.25); film(lt, false);
    return CINE.endCard((t - at('L13:كريتيفيا') + 0.3) / 0.7);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 614, y: 807 }, draw: (lt, t) => slice(lt, t, false) },
    { from: 'L2:الدماغ', enter: { type: 'whipD' }, draw: spine },
    { from: 'L3:التهبت-0.15', enter: { type: 'reveal', x: 540, y: 700, color: 'rgba(255,70,90,A)' }, draw: (lt, t) => slice(lt, t, true) },
    { from: 'L4', enter: { type: 'pull', x: 540, y: 1000 }, draw: viral },
    { from: 'L5', enter: { type: 'morph', sound: false }, draw: bacteria },
    { from: 'L6', enter: { type: 'whipL' }, draw: room },
    { from: 'L7', enter: { type: 'zoom', x: 876, y: 900 }, draw: symptoms },
    { from: 'L9', enter: { type: 'morph' }, draw: baby },
    { from: 'L10:روح', enter: { type: 'cut' }, draw: emergency },
    { from: 'L11', enter: { type: 'zoom', x: 540, y: 1265 }, draw: protect },
    { from: 'L12', enter: { type: 'cut' }, draw: numbers },
    { from: 'L13', enter: { type: 'reveal', x: 800, y: 860, color: 'rgba(192,139,255,A)' }, draw: city }
  ];
})();
