// Reel: do not hold a sneeze with the nose and the mouth both shut. 26 Dec 2026.
// Facts: with the nose and mouth closed the pressure in the upper airways can rise up to 20 times (BMJ Case Reports 2023 via Live
// Science, People, The Courier). A man in his 30s pinched his nose and closed his mouth while driving in the UK and tore his windpipe,
// a 2 x 2 mm hole; air escaped into the neck; no surgery, healed at the 5-week check; first known case (Live Science; IFLScience; The
// Courier). A 2018 BMJ case: a torn throat (pharynx) after the same thing (CBC). Sneezing throws dust and germs out of the nose;
// sneeze into a tissue or the elbow, not the hands (CDC; NHS).
// Worlds: a quiet library, he pinches his nose → zoom: the free sneeze in slow motion → morph: the head as an x-ray, the pressure
// turns back, ×20 → whipL: a car on an English road → zoom: the windpipe, the 2 mm tear, air leaks into the neck → dip: the scan on
// the light box → whipR: the library again: tissue, elbow, not the hand → pull: end card. Kreti: mug, book spine. Drawn only.
/* global CINE */
(function () {
  const { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, layer, film, applyCam, endCard } = CINE;
  const TAU = Math.PI * 2;
  const label = (...a) => CINE.label(...a).replace('rgba(10,8,16,.72)', 'rgba(10,8,16,.92)');
  const camera = (keys, lt) => { let prev = -1e9; return CINE.camera(keys.map((k, i) => { const o = Object.assign({}, k); if (i && !o.ease) o.ease = E.inout; if (o.t !== undefined) { o.t = Math.max(o.t, prev + 0.25); prev = o.t; } else prev = 0; return o; }).concat((() => { const l = keys[keys.length - 1]; return [{ t: Math.max(prev + 0.5, (l.t || 0) + 3), x: l.x + 24, y: l.y - 10, z: l.z * 1.05, ease: E.inout }]; })()), lt); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const box = (g, x, y, w, h, r, f) => { g.fillStyle = f; rr(g, x, y, w, h, r); g.fill(); };
  const poly = (g, f, ...p) => { g.fillStyle = f; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  const lin = (g, x0, y0, x1, y1, ...s) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
  const glow = (x, y, r, col, a, g = ctx) => { if (a <= 0.005 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col.replace('A', a)); q.addColorStop(1, col.replace('A', 0)); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const add = f => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; f(); ctx.restore(); };
  const dim = a => { if (a > 0) { ctx.fillStyle = `rgba(6,5,10,${a})`; ctx.fillRect(0, 0, W, H); } };
  const withCam = (c, f) => { ctx.save(); applyCam(c); f(); ctx.restore(); };
  const par = (c, d, x0 = 540, y0 = 1000) => ({ x: x0 + (c.x - x0) * d, y: y0 + (c.y - y0) * d, z: 1 + (c.z - 1) * d }); // a slower camera for far layers
  const scrim = (a = 0.7) => { ctx.fillStyle = lin(ctx, 0, 180, 0, 640, `rgba(6,5,10,${a})`, 'rgba(6,5,10,0)'); ctx.fillRect(0, 0, W, 640); };
  const iconSvg = (col, size, path, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="${path}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const card = (col, icon, text) => `<div style="display:flex;align-items:center;gap:22px;direction:rtl;padding:18px 34px 18px 30px;border-radius:40px;background:rgba(8,10,16,.94);border:3px solid ${col};box-shadow:0 0 40px ${col}44">${iconSvg(col, 66, icon, 2.4)}<div style="font-weight:800;font-size:50px;color:#fff;white-space:nowrap">${text}</div></div>`;
  const center = top => `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center`;
  const q = (a, t, d = 0.4) => (t - at(a) + 0.05) / d;
  const kreti = (g, x, y, s) => { if (window.KRETI_IMG) g.drawImage(window.KRETI_IMG, x - s / 2, y - s / 2, s, s); };
  const mix = (a, b, u) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join(''); };
  const vign = (a = 0.5) => { const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); };
  const proj = c => (x, y) => [Math.round(W / 2 + (x - c.x) * c.z), Math.round(H / 2 + (y - c.y) * c.z)];
  const XMARK = 'M6 6 L18 18 M18 6 L6 18';
  const bigNum = (v, col, size, sub) => `<div style="text-align:center"><div style="font-weight:900;font-size:${size}px;line-height:1.05;color:${col};text-shadow:0 0 60px ${col}88,0 6px 20px rgba(0,0,0,.7)">${num(v)}</div>${sub ? `<div style="direction:rtl;font-weight:800;font-size:60px;color:#fff;text-shadow:0 4px 16px rgba(0,0,0,.8)">${sub}</div>` : ''}</div>`;
  // a hand closed round a bar: the origin is the middle of the bar, the arm goes off to +x, four jointed fingers wrap over the bar
  // towards -x, the thumb lies along the top. Call it AFTER drawing the bar; sleeve = [light, dark].
  function gripHand(x, y, s, rot, o = {}) {
    const slv = o.sleeve || ['#5A6EA8', '#2A3866'], L = o.len || 900;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(o.flip ? -s : s, s);
    // forearm in a sleeve with folds, narrowing to the wrist, then the cuff
    ctx.fillStyle = lin(ctx, 0, -100, 0, 110, slv[0], slv[1]); ctx.beginPath(); ctx.moveTo(128, -48); ctx.quadraticCurveTo(320, -92, L, -124); ctx.lineTo(L, 136); ctx.quadraticCurveTo(330, 96, 128, 56); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(8,10,30,.28)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (const [a, b] of [[210, -58], [270, 34], [380, -70], [470, 40]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(a + 34, b + 18, a + 24, b + 48); ctx.stroke(); }
    box(ctx, 112, -56, 40, 120, 16, slv[0]);
    // wrist and the back of the hand
    ctx.fillStyle = lin(ctx, 0, -70, 0, 74, '#E2B08A', '#B57C59'); ctx.beginPath(); ctx.moveTo(118, -42); ctx.quadraticCurveTo(84, -66, 36, -70); ctx.quadraticCurveTo(0, -70, -6, -40); ctx.lineTo(-6, 52); ctx.quadraticCurveTo(4, 76, 40, 74); ctx.quadraticCurveTo(88, 70, 118, 50); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,70,44,.35)'; ctx.lineWidth = 4; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(14, -36 + j * 31); ctx.quadraticCurveTo(44, -32 + j * 29, 74, -20 + j * 21); ctx.stroke(); }
    // four fingers over the bar: two joints each, a nail on the tip
    for (let j = 0; j < 4; j++) { const w = [82, 92, 88, 70][j], yy = -66 + j * 34; ctx.fillStyle = 'rgba(70,34,20,.28)'; rr(ctx, 26 - w - 4, yy + 5, w + 8, 31, 15); ctx.fill(); box(ctx, 26 - w, yy, w, 31, 15, lin(ctx, 0, yy, 0, yy + 31, '#E8BA96', '#C98F69'));
      ctx.strokeStyle = 'rgba(120,70,44,.5)'; ctx.lineWidth = 3; for (const k of [0.36, 0.68]) { ctx.beginPath(); ctx.moveTo(26 - w * k, yy + 6); ctx.quadraticCurveTo(26 - w * k - 4, yy + 15, 26 - w * k, yy + 25); ctx.stroke(); } box(ctx, 26 - w + 4, yy + 8, 14, 15, 6, '#F6D8C4'); }
    // the thumb
    ctx.strokeStyle = 'rgba(70,34,20,.25)'; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(48, -56); ctx.quadraticCurveTo(24, -92, -18, -100); ctx.stroke(); ctx.strokeStyle = '#DDA982'; ctx.lineWidth = 31; ctx.beginPath(); ctx.moveTo(48, -58); ctx.quadraticCurveTo(24, -94, -18, -102); ctx.stroke(); ctx.fillStyle = '#F6D8C4'; ctx.beginPath(); ctx.ellipse(-22, -106, 11, 7, 0.1, 0, TAU); ctx.fill();
    ctx.restore(); }
  // the profile head (from the nosebleed reel, a different man): origin = the front of the neck base, faces right
  const HEAD = new Path2D();
  HEAD.moveTo(-170, 60); HEAD.lineTo(-140, -190); HEAD.bezierCurveTo(-255, -260, -255, -520, -60, -575); HEAD.bezierCurveTo(90, -612, 192, -520, 200, -430);
  HEAD.lineTo(206, -396); HEAD.bezierCurveTo(200, -380, 206, -360, 216, -346); HEAD.lineTo(266, -276); HEAD.bezierCurveTo(282, -256, 272, -240, 246, -240);
  HEAD.bezierCurveTo(236, -240, 229, -233, 222, -229); HEAD.bezierCurveTo(234, -216, 234, -205, 222, -198); HEAD.bezierCurveTo(232, -190, 232, -178, 219, -170);
  HEAD.bezierCurveTo(224, -150, 226, -124, 200, -110); HEAD.bezierCurveTo(170, -94, 122, -94, 92, -110); HEAD.lineTo(64, -80); HEAD.lineTo(60, 60); HEAD.closePath();
  const HAIR = new Path2D();
  HAIR.moveTo(-150, -250); HAIR.bezierCurveTo(-262, -300, -262, -530, -60, -588); HAIR.bezierCurveTo(90, -626, 200, -530, 198, -470); HAIR.bezierCurveTo(150, -500, 60, -520, 0, -480); HAIR.bezierCurveTo(-60, -440, -90, -380, -80, -320); HAIR.bezierCurveTo(-110, -300, -130, -270, -150, -250); HAIR.closePath();
  const NOSTRIL = [236, -246], MOUTH = [226, -200], SOFT = [244, -268];
  const xf = (x, y, s, rot, px, py) => { const c = Math.cos(rot), sn = Math.sin(rot), X = px * s, Y = py * s; return [x + X * c - Y * sn, y + X * sn + Y * c]; };
  function head(x, y, s, rot, o = {}) {
    // shoulders and body (a sweater), not rotated much
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = lin(ctx, 0, 0, 0, 700 * s, o.top || '#3F7A6A', o.top2 || '#1F4A48'); ctx.beginPath(); ctx.moveTo(-330 * s, 760 * s); ctx.bezierCurveTo(-330 * s, 200 * s, -260 * s, 70 * s, -60 * s, 50 * s); ctx.lineTo(120 * s, 50 * s); ctx.bezierCurveTo(300 * s, 80 * s, 360 * s, 200 * s, 380 * s, 760 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(-150 * s, 200 * s); ctx.quadraticCurveTo(-120 * s, 420 * s, -170 * s, 700 * s); ctx.moveTo(230 * s, 220 * s); ctx.quadraticCurveTo(200 * s, 420 * s, 250 * s, 700 * s); ctx.stroke();
    ctx.fillStyle = o.xray ? '#2A3F66' : '#F0E6D6'; ctx.beginPath(); ctx.ellipse(-20 * s, 58 * s, 150 * s, 40 * s, 0, 0, TAU); ctx.fill();
    ctx.rotate(rot); ctx.scale(s, s);
    // neck + head
    ctx.fillStyle = lin(ctx, -200, 0, 260, 0, '#A86E50', '#CC8E68', '#DCA27C'); ctx.fill(HEAD);
    if (o.xray > 0) { ctx.save(); ctx.globalAlpha = o.xray; ctx.fillStyle = '#16203A'; ctx.fill(HEAD); ctx.restore(); }
    ctx.save(); ctx.clip(HEAD); ctx.fillStyle = 'rgba(80,40,30,.18)'; ctx.beginPath(); ctx.ellipse(-120, -300, 160, 320, 0, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = o.xray > 0 ? mix('#2A1A20', '#2A3A5A', o.xray) : '#2A1A20'; ctx.fill(HAIR);
    if (!(o.xray > 0.5)) { // a short beard, and the flush of a held sneeze
      ctx.save(); ctx.clip(HEAD); ctx.fillStyle = 'rgba(44,28,26,.8)'; ctx.beginPath(); ctx.moveTo(-60, -260); ctx.bezierCurveTo(-30, -170, 60, -150, 140, -186); ctx.bezierCurveTo(170, -206, 196, -216, 214, -222); ctx.lineTo(206, -214); ctx.bezierCurveTo(186, -206, 184, -190, 208, -188); ctx.lineTo(240, -180); ctx.lineTo(240, -90); ctx.lineTo(80, -90); ctx.bezierCurveTo(0, -100, -60, -170, -78, -240); ctx.closePath(); ctx.fill();
      if (o.flush > 0) { glow(120, -300, 150, 'rgba(255,60,50,A)', 0.55 * o.flush); glow(60, -80, 120, 'rgba(255,60,50,A)', 0.4 * o.flush); } ctx.restore(); }
    // ear
    ctx.fillStyle = mix('#C88A66', '#3A4A6A', o.xray || 0); ctx.beginPath(); ctx.ellipse(-30, -330, 40, 62, 0.2, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(90,40,30,.4)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(-26, -330, 20, 38, 0.2, -1, 2.4); ctx.stroke();
    if (!(o.xray > 0.5)) {
      // eye (closed when wincing), brow, nostril, mouth line
      ctx.strokeStyle = '#2A1A1A'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); if (o.wince) { ctx.moveTo(130, -372); ctx.quadraticCurveTo(152, -362, 172, -372); } else { ctx.moveTo(132, -376); ctx.quadraticCurveTo(152, -388, 172, -376); } ctx.stroke();
      if (!o.wince) { ctx.fillStyle = '#2A1A1A'; ctx.beginPath(); ctx.arc(160, -372, 9, 0, TAU); ctx.fill(); }
      ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(116, o.wince ? -404 : -414); ctx.quadraticCurveTo(150, -428, 190, -414); ctx.stroke();
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(90,40,30,.7)'; ctx.beginPath(); ctx.arc(234, -252, 12, 0.3, 2.6); ctx.stroke();
      ctx.strokeStyle = '#7A3A34'; ctx.lineWidth = 6; ctx.beginPath(); if (o.open > 0) { ctx.fillStyle = '#4A1A20'; ctx.ellipse(220, -199, 10, 6 + 8 * o.open, 0, 0, TAU); ctx.fill(); } else { ctx.moveTo(206, -199); ctx.lineTo(226, -199); ctx.stroke(); }
    }
    // the inside (x-ray): the nasal cavity, the throat, the gullet down through the neck
    if (o.xray > 0) {
      ctx.save(); ctx.globalAlpha = o.xray;
      ctx.strokeStyle = 'rgba(190,220,255,.65)'; ctx.lineWidth = 4;
      ctx.stroke(HEAD);
      // skull hint
      ctx.strokeStyle = 'rgba(190,220,255,.35)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-150, -240); ctx.bezierCurveTo(-230, -330, -210, -520, -50, -548); ctx.bezierCurveTo(100, -570, 180, -480, 182, -400); ctx.stroke();
      if (o.skull) { ctx.globalAlpha = 1; const k = o.skull; ctx.strokeStyle = mix('#6E8CC0', '#FFF4EC', k); ctx.lineWidth = 22; ctx.stroke(); add(() => { ctx.strokeStyle = `rgba(255,90,90,${0.5 * k})`; ctx.lineWidth = 44; ctx.stroke(); }); ctx.fillStyle = 'rgba(214,176,196,.5)'; for (const [a, b, c1, d] of [[-90, -400, 96, 84], [20, -450, 110, 80], [100, -390, 70, 62], [-20, -350, 120, 60]]) { ctx.beginPath(); ctx.ellipse(a, b, c1, d, 0, 0, TAU); ctx.fill(); } }
      if (o.airway !== false) { // airway: nostril → nasal cavity (floor) → back of the nose → throat → down the neck
      ctx.fillStyle = 'rgba(255,155,176,.28)'; ctx.beginPath(); ctx.moveTo(240, -250); ctx.bezierCurveTo(200, -300, 120, -330, 40, -320); ctx.bezierCurveTo(-10, -316, -30, -290, -20, -260); ctx.lineTo(0, -120); ctx.lineTo(10, 70); ctx.lineTo(60, 70); ctx.lineTo(52, -120); ctx.bezierCurveTo(60, -200, 80, -250, 130, -262); ctx.bezierCurveTo(180, -266, 214, -250, 232, -238); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,155,176,.85)'; ctx.lineWidth = 5; ctx.stroke();
      // turbinates
      ctx.strokeStyle = 'rgba(255,155,176,.6)'; ctx.lineWidth = 6; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(180 - k * 10, -292 + k * 12); ctx.quadraticCurveTo(110, -300 + k * 14, 60, -296 + k * 14); ctx.stroke(); } }
      ctx.restore();
    }
    ctx.restore();
    const s2 = [NOSTRIL, MOUTH, SOFT].map(p => xf(x, y, s, rot, p[0], p[1]));
    return { nostril: s2[0], mouth: s2[1], soft: s2[2] };
  }
  const TISSUE = 'M4 12 H20 V20 H4 Z M9 12 C8 8 11 8 11 4 C14 6 16 8 15 12', ELBOW = 'M4 5 L13 14 L20 7 M13 14 L10 20', LUNGS = 'M12 3 V12 M12 9 L8 12 M12 9 L16 12 M8 10 C4 12 4 17 5 20 C8 20 10 18 10 15 M16 10 C20 12 20 17 19 20 C16 20 14 18 14 15';
  const HX = 480, HY = 1340, HS = 0.98; // the man: neck base and scale; his nose is near (720, 1080)
  // ================================================================ the library by day (world -460..1540 x 0..2200)
  const LIB = layer(2000, 2200, g => { g.translate(460, 0); const r = rng(21); g.fillStyle = lin(g, 0, 0, 0, 2200, '#6A4A3A', '#8A6248', '#5A3C30'); g.fillRect(-460, 0, 2000, 2200);
    const PAL = ['#C8503E', '#E0A03A', '#3F7FA8', '#4E8A5E', '#8A4A8E', '#D8C8A8', '#2F4A7A', '#B86A3A', '#A83A4E', '#5AA09A'];
    const shelf = (x, w, y0, y1) => { box(g, x - 22, y0 - 22, w + 44, y1 - y0 + 44, 8, '#4A2E22'); for (let y = y0; y < y1 - 60; y += 200) { g.fillStyle = lin(g, 0, y, 0, y + 176, '#2E1A14', '#4A3024'); g.fillRect(x, y, w, 176); let bx = x + 8; while (bx < x + w - 26) { const bw = 20 + r() * 26, bh = 116 + r() * 48, c = PAL[r() * PAL.length | 0]; if (bx + bw > x + w - 6) break; if (r() < 0.07) { bx += 34; continue; } g.fillStyle = lin(g, bx, 0, bx + bw, 0, c, c, 'rgba(0,0,0,.35)'); g.fillStyle = c; rr(g, bx, y + 176 - bh, bw, bh, 4); g.fill(); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(bx + 3, y + 180 - bh, 4, bh - 8); g.fillStyle = 'rgba(255,240,200,.65)'; g.fillRect(bx + 5, y + 196 - bh, bw - 10, 6); g.fillRect(bx + 5, y + 150, bw - 10, 4); bx += bw + 2; } box(g, x - 10, y + 176, w + 20, 24, 4, '#7A5038'); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - 10, y + 200, w + 20, 6); } };
    shelf(-430, 560, 260, 1660); shelf(980, 540, 260, 1660);
    // the tall window between the shelves: a warm afternoon over Baghdad
    box(g, 190, 280, 730, 1130, 14, '#EADBC4'); g.fillStyle = lin(g, 0, 310, 0, 1380, '#6FB4DE', '#B8DCEC', '#FBE6BC'); g.fillRect(216, 306, 678, 1078); for (const [cx, cy, s] of [[380, 520, 1], [700, 640, 1.2], [560, 440, 0.7]]) { g.fillStyle = 'rgba(255,255,255,.75)'; for (const [dx, dy, q0] of [[0, 0, 60], [56, 12, 46], [-56, 14, 44], [20, -30, 46]]) { g.beginPath(); g.arc(cx + dx * s, cy + dy * s, q0 * s, 0, TAU); g.fill(); } }
    g.save(); g.beginPath(); g.rect(216, 306, 678, 1078); g.clip(); g.fillStyle = '#C8A888'; for (let x = 210; x < 900;) { const w = 80 + r() * 80, h = 180 + r() * 170; g.fillStyle = ['#D0AE8C', '#BE977A', '#DCC0A0'][r() * 3 | 0]; g.fillRect(x, 1384 - h, w, h); g.fillStyle = 'rgba(90,66,60,.45)'; for (let yy = 1404 - h; yy < 1370; yy += 40) for (let xx = x + 12; xx < x + w - 20; xx += 32) g.fillRect(xx, yy, 15, 21); x += w + 5; } g.fillStyle = '#4E8AA0'; g.beginPath(); g.arc(700, 1130, 74, Math.PI, 0); g.fill(); g.fillRect(626, 1130, 148, 260); g.fillStyle = '#D8C09A'; g.fillRect(806, 900, 30, 490); g.beginPath(); g.moveTo(800, 904); g.lineTo(821, 830); g.lineTo(842, 904); g.fill(); g.strokeStyle = '#4A6A3E'; g.lineWidth = 20; g.beginPath(); g.moveTo(300, 1390); g.quadraticCurveTo(316, 1240, 304, 1120); g.stroke(); for (let k = 0; k < 11; k++) { const a = -Math.PI * (0.02 + 0.96 * k / 10); g.strokeStyle = '#4E7A42'; g.lineWidth = 17; g.lineCap = 'round'; g.beginPath(); g.moveTo(304, 1120); g.quadraticCurveTo(304 + Math.cos(a) * 60, 1120 + Math.sin(a) * 90 - 10, 304 + Math.cos(a) * 118, 1130 + Math.sin(a) * 62); g.stroke(); } g.restore();
    g.fillStyle = '#EADBC4'; g.fillRect(548, 306, 14, 1078); g.fillRect(216, 660, 678, 14); g.fillRect(216, 1020, 678, 14); box(g, 170, 1396, 770, 34, 8, '#F6EAD6');
    g.fillStyle = lin(g, 0, 1660, 0, 2200, '#6A4632', '#3E281E'); g.fillRect(-460, 1660, 2000, 540); });
  const TABLE = layer(2000, 700, g => { g.translate(460, -1620); box(g, -460, 1640, 2000, 46, 6, lin(g, 0, 1640, 0, 1686, '#C08A58', '#8A5A38')); g.fillStyle = lin(g, 0, 1686, 0, 2300, '#7A4E32', '#4A2E20'); g.fillRect(-460, 1686, 2000, 620); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-460, 1686, 2000, 16); });
  function table(lt) { ctx.drawImage(TABLE, -460, 1620);
    // an open book, a stack, a mug with Kreti, a desk lamp
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(840, 1650, 230, 16, 0, 0, TAU); ctx.fill(); for (const s of [-1, 1]) { ctx.fillStyle = s < 0 ? '#F2E8D4' : '#FBF4E4'; ctx.beginPath(); ctx.moveTo(840, 1636); ctx.quadraticCurveTo(840 + s * 110, 1586, 840 + s * 210, 1622); ctx.lineTo(840 + s * 214, 1646); ctx.quadraticCurveTo(840 + s * 110, 1612, 840, 1654); ctx.fill(); ctx.strokeStyle = 'rgba(110,90,70,.5)'; ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(840 + s * 34, 1622 - k * 1 + k * 7); ctx.quadraticCurveTo(840 + s * 110, 1596 + k * 7, 840 + s * 186, 1618 + k * 6); ctx.stroke(); } }
    [['#3F7FA8', 230], ['#E0A03A', 210], ['#A83A4E', 236]].forEach(([c, w], i) => { box(ctx, 1080 + (i % 2) * 12, 1602 - i * 40, w, 38, 6, c); ctx.fillStyle = '#F6EEDC'; ctx.fillRect(1090 + (i % 2) * 12, 1610 - i * 40, w - 22, 5); }); 
    box(ctx, 1126, 1404, 116, 118, 16, lin(ctx, 1126, 0, 1242, 0, '#F6F2FA', '#CFC6DC')); ctx.strokeStyle = '#DDD4E8'; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(1246, 1460, 30, -1.3, 1.3); ctx.stroke(); kreti(ctx, 1184, 1464, 70); }
  function library(c, lt, sun = 1) { withCam(par(c, 0.72), () => { ctx.drawImage(LIB, -460, 0); add(() => { ctx.fillStyle = lin(ctx, 300, 500, 900, 1700, `rgba(255,226,160,${0.28 * sun})`, 'rgba(255,214,140,0)'); ctx.beginPath(); ctx.moveTo(216, 306); ctx.lineTo(894, 306); ctx.lineTo(1300, 1760); ctx.lineTo(360, 1760); ctx.fill(); const r = rng(3); for (let k = 0; k < 40; k++) { const x = 300 + r() * 800 + Math.sin(lt * 0.5 + k) * 30, y = 500 + ((r() * 1100 + lt * 12) % 1100); ctx.fillStyle = `rgba(255,240,200,${0.35 + 0.3 * Math.sin(lt * 2 + k)})`; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 2.4, 0, TAU); ctx.fill(); } }); }); }

  // a hand pinching the nose, seen from outside: the thumb is behind the nose, the bent index in front, three fingers curl over the mouth
  function pinch(px, py, s, rot, o = {}) { ctx.save(); ctx.translate(px, py); ctx.rotate(rot); ctx.scale(s, s); const slv = o.sleeve || ['#3F7A6A', '#1F4A48'];
    ctx.fillStyle = lin(ctx, 60, 300, 330, 300, slv[1], slv[0], slv[1]); ctx.beginPath(); ctx.moveTo(98, 262); ctx.quadraticCurveTo(80, 520, 40, 1000); ctx.lineTo(360, 1000); ctx.quadraticCurveTo(310, 520, 234, 236); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,20,20,.28)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (const [a, b] of [[110, 350], [210, 420], [120, 520]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(a + 40, b + 30, a + 84, b + 6); ctx.stroke(); } ctx.save(); ctx.translate(166, 250); ctx.rotate(-0.2); box(ctx, -78, -22, 156, 46, 18, '#F0E6D6'); ctx.restore();
    // the back of the hand
    ctx.fillStyle = lin(ctx, 40, 60, 240, 240, '#E0AA84', '#B87E5C'); ctx.beginPath(); ctx.moveTo(100, 246); ctx.bezierCurveTo(60, 200, 50, 140, 74, 92); ctx.bezierCurveTo(96, 44, 160, 28, 196, 60); ctx.bezierCurveTo(236, 100, 246, 170, 232, 224); ctx.closePath(); ctx.fill();
    // three curled fingers, then the index bent towards the nose
    const seg = (pts, w, c0) => { ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(80,40,24,.32)'; ctx.lineWidth = w + 5; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b + 4) : ctx.moveTo(a, b + 4)); ctx.stroke(); ctx.strokeStyle = c0; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); ctx.strokeStyle = 'rgba(120,70,44,.45)'; ctx.lineWidth = 3; const m = pts[1]; ctx.beginPath(); ctx.arc(m[0], m[1], w * 0.34, 3.6, 5.6); ctx.stroke(); };
    seg([[124, 196], [50, 204], [66, 238]], 34, '#CC936E'); seg([[150, 88], [64, 62], [-10, 46]], 42, '#C88A66'); seg([[116, 146], [16, 146], [32, 186]], 38, '#D49B76'); seg([[118, 104], [4, 98], [14, 142]], 41, '#DCA27C'); seg([[150, 68], [72, 30], [4, 14]], 41, '#E4AE88');
    ctx.fillStyle = '#F6DAC6'; ctx.save(); ctx.translate(2, 8); ctx.rotate(0.2); ctx.beginPath(); ctx.ellipse(0, 0, 15, 10, 0, 0, TAU); ctx.fill(); ctx.restore(); ctx.restore(); }
  // the sneeze: a fast cone of droplets with dust and germs
  function spray(x, y, lt, a, len = 700, spread = 0.34) { if (a <= 0) return; const r = rng(17); for (let k = 0; k < 150; k++) { const b = r() * 0.55, u = (lt - b) / 1.2, an = (r() - 0.5) * 2 * spread, v = 0.5 + r() * 0.8, kd = r(); if (u <= 0 || u > 1) continue; const d = len * v * E.out(u), px = x + Math.cos(an) * d, py = y + Math.sin(an) * d + 90 * u * u, s = (kd > 0.9 ? 15 : 4 + r() * 8) * (1 - 0.4 * u); ctx.globalAlpha = a * clamp((1 - u) * 2); if (kd > 0.9) germ(px, py, s, lt + k); else { ctx.fillStyle = kd > 0.62 ? '#D8B07A' : '#D6F0FF'; ctx.beginPath(); ctx.arc(px, py, s, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
    add(() => { for (let k = 0; k < 8; k++) { const u = clamp((lt - k * 0.05) / 0.9); if (u > 0 && u < 1) glow(x + len * 0.8 * E.out(u), y + 40 * u, 60 + 200 * u, 'rgba(200,235,255,A)', 0.22 * a * (1 - u)); } }); }
  function germ(x, y, s, w) { ctx.save(); ctx.translate(x, y); ctx.rotate(w * 1.5); ctx.strokeStyle = '#7FB83A'; ctx.lineWidth = Math.max(2, s * 0.2); ctx.lineCap = 'round'; for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * s * 0.8, Math.sin(a) * s * 0.8); ctx.lineTo(Math.cos(a) * s * 1.4, Math.sin(a) * s * 1.4); ctx.stroke(); } ctx.fillStyle = '#B6F25A'; ctx.beginPath(); ctx.arc(0, 0, s, 0, TAU); ctx.fill(); ctx.fillStyle = '#6E9E2E'; ctx.beginPath(); ctx.arc(-s * 0.3, -s * 0.2, s * 0.25, 0, TAU); ctx.arc(s * 0.35, s * 0.3, s * 0.2, 0, TAU); ctx.fill(); ctx.restore(); }

  // ================================================================ scenes
  // 1. hook (L0): the library; the sneeze comes, he pinches his nose and shuts his mouth; the pressure shakes him; the throat flashes red
  function hook(lt, t) {
    const T0 = at('L0'), ts = at('L0:وتسد') - T0, tn = at('L0:لا') - T0, tb = at('L0:تشق') - T0, inh = E.inout(clamp(lt / Math.max(0.5, ts - 0.2))) * (1 - clamp((lt - ts) / 0.2)), pn = E.back(clamp((lt - ts + 0.35) / 0.35)), jolt = clamp((lt - ts - 0.25) / 0.12) * Math.exp(-Math.max(0, lt - ts - 0.35) * 2.2), th = clamp((lt - tb + 0.1) / 0.35);
    const rot = -0.16 * inh + 0.12 * E.out(clamp((lt - ts - 0.2) / 0.25)) + Math.sin(lt * 48) * 0.012 * jolt;
    const c = camera([{ x: 660, y: 1110, z: 1.4 }, { t: ts + 0.1, x: 600, y: 1100, z: 1.12 }, { t: tn + 0.2, x: 660, y: 1110, z: 1.32 }, { t: tb + 0.2, x: 560, y: 1190, z: 1.5, ease: E.out }], lt);
    ctx.fillStyle = '#3A241C'; ctx.fillRect(0, 0, W, H); library(c, lt);
    withCam(c, () => { const hh = head(HX, HY, HS, rot, { wince: lt > ts - 0.3 || inh > 0.4, open: inh > 0.3 ? inh : 0, flush: clamp((lt - ts - 0.1) / 0.6) * 0.9 });
      if (pn > 0) pinch(hh.soft[0] - 52 + (1 - pn) * 160, hh.soft[1] + 6 + (1 - pn) * 380, 0.82, rot * 0.6 - 0.05);
      if (jolt > 0.05) { ctx.strokeStyle = `rgba(255,255,255,${0.9 * jolt})`; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let k = 0; k < 9; k++) { const a = -2.7 + k * 0.42, R = 330 + 40 * Math.sin(lt * 30); ctx.beginPath(); ctx.moveTo(HX + 20 + Math.cos(a) * R, HY - 330 + Math.sin(a) * R); ctx.lineTo(HX + 20 + Math.cos(a) * (R + 60), HY - 330 + Math.sin(a) * (R + 60)); ctx.stroke(); } }
      if (th > 0) { const [x, y] = xf(HX, HY, HS, rot, 20, -70); add(() => { glow(x, y, 210, 'rgba(255,50,70,A)', 0.75 * th * (0.75 + 0.25 * Math.sin(lt * 12))); }); ctx.save(); ctx.globalAlpha = th; ctx.strokeStyle = '#FFF0F0'; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.beginPath(); [[-6, -70], [14, -34], [-10, -6], [16, 24], [-4, 66]].forEach(([a, b], i) => i ? ctx.lineTo(x + a, y + b) : ctx.moveTo(x + a, y + b)); ctx.stroke(); ctx.strokeStyle = C.bad; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(x, y, 104, 0, TAU); ctx.stroke(); ctx.restore(); }
      table(lt); });
    film(lt, true); scrim(0.8);
    return t > at('L1') - 0.4 ? '' : lt > tn - 0.1 ? rise(q('L0:لا', t), card(C.bad, XMARK, 'لا تحبس العطسة هيج'), center(1600)) : '';
  }

  // 2. the free sneeze in slow motion (L1): dust and germs fly out
  function free(lt, t) {
    const T0 = at('L1'), tn = at('L1:تنظف') - T0, tg = at('L1:الغبار') - T0, go = lt - tn + 0.1, inh = E.inout(clamp(lt / Math.max(0.4, tn - 0.1))) * (1 - clamp(go / 0.12)), rot = -0.2 * inh + 0.2 * E.out(clamp(go / 0.3)) - 0.1 * E.inout(clamp((go - 1.2) / 1));
    const c = camera([{ x: 560, y: 1080, z: 1.5 }, { t: tn + 0.1, x: 700, y: 1080, z: 1.2 }, { t: tg + 0.4, x: 860, y: 1110, z: 1.06 }], lt);
    ctx.fillStyle = '#081420'; ctx.fillRect(0, 0, W, H); withCam(par(c, 0.6), () => { ctx.fillStyle = lin(ctx, 0, 0, 0, 2000, '#0C2A3E', '#14506A', '#0A2234'); ctx.fillRect(-600, -200, 2400, 2500); add(() => { glow(900, 900, 900, 'rgba(120,220,255,A)', 0.25); const r = rng(6); for (let k = 0; k < 16; k++) glow(-200 + r() * 1700, 300 + r() * 1500, 60 + r() * 120, 'rgba(140,220,255,A)', 0.1); }); });
    withCam(c, () => { const hh = head(HX, HY, HS, rot, { wince: true, open: go > 0 && go < 1.1 ? 1.6 : inh }), n = hh.nostril, m = hh.mouth; if (go > 0) { for (const k of [0]) { spray(n[0] + 10, n[1] + 10, go - k * 0.9, 1, 1000, 0.3); spray(m[0] + 16, m[1], go - k * 0.9 - 0.02, 0.9, 860, 0.24); } } });
    film(lt, false); scrim(0.75);
    if (t > at('L2') - 0.35) return ''; return lt > tg - 0.15 ? rise(q('L1:الغبار', t), card(C.germ, ICON.check, 'غبار وجراثيم تطلع لبرا'), center(1600)) : '';
  }

  // 3. the x-ray (L2-L3): nose and mouth blocked; the pressure turns back into the throat and the ears; the number climbs to 20
  const AIR = [[236, -250], [190, -276], [130, -290], [70, -290], [20, -276], [6, -220], [16, -140], [26, -60], [32, 20], [34, 70]];
  function pressure(lt, t) {
    const T0 = at('L2'), ts = at('L2:سديت') - T0, tp = at('L2:الضغط') - T0, tb = at('L3:للداخل') - T0, tn = at('L3:20') - T0, S = 1.12, X = 430, Y = 1360, R = -0.03, blk = clamp((lt - ts + 0.1) / 0.35), P = clamp((lt - ts) / Math.max(1, tn - ts)), shake = P * P * 6;
    const c = camera([{ x: 720, y: 1080, z: 1.5 }, { t: ts + 0.4, x: 640, y: 1080, z: 1.22 }, { t: tp + 0.2, x: 520, y: 1130, z: 1.1 }, { t: tb + 0.4, x: 470, y: 1230, z: 1.36 }, { t: tn + 0.2, x: 540, y: 1180, z: 1.0 }], lt);
    ctx.fillStyle = '#0A1022'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(Math.sin(lt * 60) * shake, Math.cos(lt * 51) * shake);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 0, 0, 2000, '#0E1A3C', '#0A1024'); ctx.fillRect(-600, -300, 2300, 2700); ctx.strokeStyle = 'rgba(120,170,255,.08)'; ctx.lineWidth = 2; for (let x = -600; x < 1700; x += 60) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, 2400); ctx.stroke(); } for (let y = -300; y < 2400; y += 60) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(1700, y); ctx.stroke(); }
      head(X, Y, S, R, { xray: 1, top: '#1E3A5A', top2: '#0E1E3A' }); const pt = AIR.map(([a, b]) => xf(X, Y, S, R, a, b));
      // the hot air column: it swells and reddens with the pressure
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const path = () => { ctx.beginPath(); pt.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.lineTo(pt[9][0] + 4, pt[9][1] + 800); }; ctx.strokeStyle = mix('#58C8FF', '#FF3A4E', P); ctx.globalAlpha = 0.5; ctx.lineWidth = 34 + 34 * P; path(); ctx.stroke(); ctx.globalAlpha = 1; ctx.lineWidth = 12 + 12 * P; ctx.strokeStyle = mix('#BDEFFF', '#FFB0A0', P); path(); ctx.stroke(); ctx.restore(); add(() => { for (const i of [2, 5, 8]) glow(pt[i][0], pt[i][1], 120 + 160 * P, 'rgba(255,80,60,A)', 0.4 * P); });
      // arrows: first towards the nose, after "للداخل" turned back down the throat
      const back = lt > tb - 0.15, L = back ? pt.slice().concat([[pt[9][0] + 4, pt[9][1] + 800]]) : pt.slice().reverse(); const seg = []; let T = 0; for (let i = 1; i < L.length; i++) { const d = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); seg.push(d); T += d; } for (let k = 0; k < 6; k++) { let d = ((lt * (back ? 520 : 300) + k * T / 6) % T), i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++]; const u = d / seg[i], x = lerp(L[i][0], L[i + 1][0], u), y = lerp(L[i][1], L[i + 1][1], u), a = Math.atan2(L[i + 1][1] - L[i][1], L[i + 1][0] - L[i][0]); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-14, -20); ctx.lineTo(-6, 0); ctx.lineTo(-14, 20); ctx.closePath(); ctx.fill(); ctx.restore(); }
      // the two plugs: the nose and the mouth shut
      if (blk > 0) for (const p of [[250, -246], [232, -198]]) { const [x, y] = xf(X, Y, S, R, p[0], p[1]); ctx.save(); ctx.translate(x + 6, y); ctx.scale(E.back(blk), E.back(blk)); ctx.fillStyle = '#2A0810'; ctx.beginPath(); ctx.arc(0, 0, 32, 0, TAU); ctx.fill(); ctx.strokeStyle = C.bad; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, 28, 0, TAU); ctx.moveTo(-13, -13); ctx.lineTo(13, 13); ctx.moveTo(13, -13); ctx.lineTo(-13, 13); ctx.stroke(); ctx.restore(); } }); ctx.restore();
    vign(0.6); film(lt, false); scrim(0.8);
    if (t > at('L4') - 0.35) return ''; const v = Math.max(1, Math.round(20 * E.out(clamp((lt - tb) / Math.max(0.5, tn - tb + 0.15)))));
    const p = proj(c)(...xf(X, Y, S, R, 330, -222));
    return (lt > ts && lt < tp - 0.1 ? label(clamp(p[0] + 30, 700, 880), clamp(p[1], 620, 1200), 'مسدود', C.bad, q('L2:سديت', t), 'c') : '') + (lt > tb - 0.1 ? rise(q('L3:للداخل', t), bigNum('×' + v, C.bad, 180, 'الضغط بمجرى الهوى'), 'position:absolute;left:570px;width:380px;top:1380px') : '');
  }

  // 4. the car (L4): an English road in the rain through the side window; he pinches his nose at the wheel; the neck flashes
  function road(lt) { ctx.fillStyle = lin(ctx, 0, 300, 0, 1300, '#8A9CB0', '#B8C6CE', '#D6DCD4'); ctx.fillRect(-500, 200, 2200, 1200); const r = rng(5); for (const [sp, y, h, c1, n] of [[60, 1010, 150, '#8AA68E', 9], [160, 1090, 120, '#5E8A5E', 11], [420, 1180, 110, '#3E6A44', 13]]) { const W0 = 2600; for (let k = 0; k < n; k++) { const x = W0 - ((k * W0 / n + lt * sp) % W0) - 700, s = 0.7 + r() * 0.7; ctx.fillStyle = c1; ctx.beginPath(); ctx.ellipse(x, y, 190 * s, h * s, 0, 0, TAU); ctx.fill(); } ctx.fillRect(-500, y + 10, 2200, 400); }
    for (let k = 0; k < 4; k++) { const x = 2600 - ((k * 700 + lt * 420) % 2800) - 500; ctx.fillStyle = '#A85A44'; ctx.fillRect(x, 1040, 170, 130); poly(ctx, '#5A3A3A', [x - 16, 1044], [x + 85, 960], [x + 186, 1044]); ctx.fillStyle = '#FFE0A0'; ctx.fillRect(x + 28, 1080, 32, 38); ctx.fillRect(x + 108, 1080, 32, 38); } ctx.fillStyle = '#5A6068'; ctx.fillRect(-500, 1250, 2200, 300); for (let k = 0; k < 9; k++) { const x = 2600 - ((k * 300 + lt * 1300) % 2700) - 500; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(x, 1290, 150, 12); } }
  function drive(lt, t) {
    const T0 = at('L4'), tm = at('L4:سواها') - T0, tb = at('L4:وانشقت') - T0, pn = E.back(clamp((lt - tm + 0.2) / 0.4)), jolt = clamp((lt - tm - 0.5) / 0.1) * Math.exp(-Math.max(0, lt - tm - 0.6) * 2.4), th = clamp((lt - tb + 0.1) / 0.3), bob = Math.sin(lt * 7) * 3;
    const c = camera([{ x: 640, y: 1130, z: 0.94 }, { t: tm + 0.2, x: 620, y: 1100, z: 1.16 }, { t: tb - 0.2, x: 640, y: 1120, z: 1.28 }, { t: tb + 0.5, x: 520, y: 1260, z: 1.75, ease: E.out }], lt), rot = 0.02 + 0.09 * clamp((lt - tm - 0.4) / 0.2) + Math.sin(lt * 50) * 0.012 * jolt;
    ctx.fillStyle = '#14161E'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.save(); const WP = new Path2D(); WP.moveTo(-60, 1330); WP.lineTo(-20, 760); WP.quadraticCurveTo(0, 680, 90, 672); WP.lineTo(820, 672); WP.quadraticCurveTo(900, 680, 960, 760); WP.lineTo(1330, 1290); WP.lineTo(1330, 1330); WP.closePath(); ctx.save(); ctx.clip(WP); road(lt); ctx.strokeStyle = 'rgba(240,250,255,.5)'; ctx.lineWidth = 4; const r = rng(12); for (let k = 0; k < 46; k++) { const u = (r() + lt * (0.7 + r())) % 1, x = 1300 - u * 1500 + r() * 300, y = 700 + r() * 560 + u * 60; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 46, y - 12); ctx.stroke(); } ctx.restore(); ctx.strokeStyle = '#0B0C12'; ctx.lineWidth = 34; ctx.stroke(WP); ctx.restore();
      ctx.fillStyle = lin(ctx, 0, 1330, 0, 2100, '#3A3E4E', '#1C1E28'); ctx.fillRect(-700, 1326, 2500, 1000); ctx.fillStyle = '#0B0C12'; ctx.fillRect(-700, 1318, 2500, 18); box(ctx, 640, 1560, 420, 60, 28, '#4A4E60'); box(ctx, 700, 1450, 160, 34, 17, '#8A90A4');
      // the seat, the man, the belt, the wheel
      box(ctx, 60, 820 + bob, 230, 260, 60, lin(ctx, 60, 0, 290, 0, '#23252F', '#3E4252')); box(ctx, 20, 1130 + bob, 330, 900, 90, lin(ctx, 20, 0, 350, 0, '#1E2029', '#3A3E4E'));
      const hh = head(HX, HY + bob, HS, rot, { wince: lt > tm - 0.1, flush: clamp((lt - tm - 0.3) / 0.4), top: '#4A5E9A', top2: '#263458' }); ctx.strokeStyle = '#15161C'; ctx.lineWidth = 56; ctx.beginPath(); ctx.moveTo(300, 1400 + bob); ctx.quadraticCurveTo(520, 1640, 760, 2000); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 6; ctx.stroke();
      ctx.save(); ctx.translate(1130, 1560); ctx.rotate(-0.34); ctx.strokeStyle = '#0E0F15'; ctx.lineWidth = 50; ctx.beginPath(); ctx.ellipse(0, 0, 90, 300, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = '#3E4252'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(-8, 0, 94, 306, 0, 1.9, 4.4); ctx.stroke(); ctx.restore(); ctx.strokeStyle = '#33467A'; ctx.lineWidth = 230; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(330, 1660 + bob); ctx.lineTo(560, 1600 + bob); ctx.stroke(); gripHand(1040, 1420, 0.92, Math.PI - 0.42, { flip: false, sleeve: ['#4A5E9A', '#263458'], len: 560 });
      if (pn > 0) pinch(hh.soft[0] - 52 + (1 - pn) * 160, hh.soft[1] + 6 + (1 - pn) * 420, 0.82, rot * 0.6 - 0.05, { sleeve: ['#4A5E9A', '#263458'] });
      if (th > 0) { const [x, y] = xf(HX, HY + bob, HS, rot, 0, -20); add(() => glow(x, y, 240, 'rgba(255,40,60,A)', 0.8 * th * (0.75 + 0.25 * Math.sin(lt * 14)))); ctx.strokeStyle = `rgba(255,255,255,${0.95 * th})`; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.beginPath(); [[-6, -56], [12, -24], [-10, 4], [14, 30], [-2, 64]].forEach(([a, b], i) => i ? ctx.lineTo(x + a, y + b) : ctx.moveTo(x + a, y + b)); ctx.stroke(); } });
    film(lt, false); scrim(0.8);
    return t > at('L5') - 0.5 ? '' : lt < tb - 0.2 ? rise(q('L4:ببريطانيا', t), card(C.light, ICON.warn, 'حالة حقيقية ببريطانيا'), center(1600)) : rise(q('L4:وانشقت', t), card(C.bad, LUNGS, 'شق بالقصبة الهوائية'), center(1600));
  }

  // 5. the windpipe (L5): rings of cartilage, a small tear; air bubbles leak out between the neck muscles
  const TX = 430, TWD = 190, TEAR = [TX + TWD, 1110];
  const FLESH = layer(2000, 2400, g => { const r = rng(44); g.fillStyle = lin(g, 0, 0, 2000, 0, '#5A1620', '#A83A40', '#6A1C28'); g.fillRect(0, 0, 2000, 2400); for (let k = 0; k < 150; k++) { const x = r() * 2000, w = 10 + r() * 26; g.strokeStyle = `rgba(${r() > 0.5 ? '255,150,140' : '60,6,16'},${0.1 + r() * 0.16})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, -20); g.bezierCurveTo(x + (r() - 0.5) * 120, 700, x + (r() - 0.5) * 160, 1500, x + (r() - 0.5) * 80, 2420); g.stroke(); } });
  function tear(lt, t) {
    const T0 = at('L5'), t2 = at('L5:2') - T0, ta = at('L5:والهوى') - T0, op = E.out(clamp((lt - 0.05) / 0.5)), leak = clamp((lt - ta + 0.4) / 0.5);
    const c = camera([{ x: 560, y: 1100, z: 2.0 }, { t: Math.max(0.6, t2), x: 610, y: 1110, z: 1.55 }, { t: ta + 0.2, x: 740, y: 1090, z: 1.12 }, { t: ta + 1.2, x: 790, y: 1070, z: 1.04 }], lt);
    ctx.fillStyle = '#3A0E16'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.drawImage(FLESH, -500, -200);
      // the tube: soft wall, cut open to show the bright inside, C-rings in front
      ctx.fillStyle = 'rgba(30,0,8,.45)'; ctx.fillRect(TX - TWD - 26, -200, TWD * 2 + 70, 2500); ctx.fillStyle = lin(ctx, TX - TWD, 0, TX + TWD, 0, '#C86A72', '#F6B4B0', '#FFD8D0', '#EFA09E', '#B85A66'); ctx.fillRect(TX - TWD, -200, TWD * 2, 2500); ctx.fillStyle = lin(ctx, TX - 120, 0, TX + 120, 0, 'rgba(120,20,40,.0)', 'rgba(120,20,40,.35)', 'rgba(120,20,40,.0)'); ctx.fillRect(TX - 130, -200, 260, 2500);
      for (let y = -160; y < 2300; y += 150) { ctx.strokeStyle = 'rgba(90,20,36,.4)'; ctx.lineWidth = 62; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(TX - TWD + 22, y + 10); ctx.quadraticCurveTo(TX, y + 74, TX + TWD - 22, y + 10); ctx.stroke(); ctx.strokeStyle = '#F2E6EE'; ctx.lineWidth = 48; ctx.beginPath(); ctx.moveTo(TX - TWD + 20, y); ctx.quadraticCurveTo(TX, y + 62, TX + TWD - 20, y); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(TX - TWD + 34, y - 12); ctx.quadraticCurveTo(TX, y + 46, TX + TWD - 34, y - 12); ctx.stroke(); }
      add(() => { for (let k = 0; k < 7; k++) { const u = (lt * 0.7 + k / 7) % 1; glow(TX + Math.sin(k * 2) * 60, 2100 - u * 2300, 90, 'rgba(150,226,255,A)', 0.3 * Math.sin(u * Math.PI)); } });
      // the tear on the right wall
      const [x, y] = TEAR; add(() => glow(x, y, 260, 'rgba(255,60,80,A)', 0.55 * op)); ctx.fillStyle = '#2A0008'; ctx.beginPath(); ctx.moveTo(x - 46, y - 8); [[-20, -44], [0, -30], [22, -58], [34, -20], [58, -4], [34, 16], [26, 52], [4, 32], [-18, 46], [-24, 16]].forEach(([a, b]) => ctx.lineTo(x + a * op, y + b * op)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#FF8A94'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.stroke();
      // bubbles pushing between the muscle strands
      if (leak > 0) { const r = rng(61); for (let k = 0; k < 54; k++) { const b = r(), u = (b + lt * (0.24 + r() * 0.2)) % 1, an = (r() - 0.5) * 1.5, d = 30 + 620 * u, bx = x + 30 + Math.cos(an) * d, by = y + Math.sin(an) * d * 1.1 - 40 * u, s = (9 + r() * 26) * (0.5 + u) * leak; ctx.globalAlpha = clamp((1 - u) * 3) * clamp(u * 12) * clamp(leak * 2); ctx.fillStyle = 'rgba(200,240,255,.32)'; ctx.beginPath(); ctx.arc(bx, by, s, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(235,250,255,.95)'; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(bx - s * 0.32, by - s * 0.34, s * 0.18, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; } }
      // a bracket for the size
      const b = clamp((lt - t2 + 0.2) / 0.3) * clamp((ta - 0.1 - lt) / 0.3); if (b > 0) { ctx.globalAlpha = b; ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 50, y + 96); ctx.lineTo(x + 60, y + 96); ctx.moveTo(x - 50, y + 80); ctx.lineTo(x - 50, y + 112); ctx.moveTo(x + 60, y + 80); ctx.lineTo(x + 60, y + 112); ctx.stroke(); ctx.globalAlpha = 1; } });
    vign(0.65); film(lt, false); scrim(0.88);
    if (t > at('L6') - 0.35) return ''; const p = proj(c)(TEAR[0], TEAR[1] + 160);
    return (lt > t2 - 0.1 && lt < ta - 0.1 ? label(clamp(p[0], 300, 780), clamp(p[1] + 30, 700, 1560), num('2') + ' مليمتر', C.bad, q('L5:2', t), 'c') : '') + (lt > ta - 0.05 ? rise(q('L5:والهوى', t), card(C.cool, ICON.swap, 'هوى يتسرب داخل الرقبة'), center(1600)) : '');
  }

  // 6. the scan on a light box (L6): he healed; the warning
  function scan(lt, t) {
    const T0 = at('L6'), tn = at('L6:نادرة') - T0, tw = at('L6:حذروا') - T0, ok = E.back(clamp((lt - at('L6:تعافى') + T0) / 0.45)), wr = clamp((lt - tw + 0.1) / 0.3), c = camera([{ x: 540, y: 980, z: 1.3 }, { t: Math.max(0.8, tn), x: 560, y: 1040, z: 1.02 }, { t: tw + 0.3, x: 540, y: 1080, z: 1.12 }], lt);
    ctx.fillStyle = '#0C1420'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => { ctx.fillStyle = lin(ctx, 0, 200, 0, 1700, '#16283A', '#24405A', '#1A2E42'); ctx.fillRect(-600, -300, 2300, 2050); ctx.fillStyle = '#122030'; ctx.fillRect(-600, 1560, 2300, 900); box(ctx, -600, 1540, 2300, 36, 6, '#5A7A92');
      box(ctx, 190, 600, 700, 860, 26, '#0A121C'); box(ctx, 216, 626, 648, 808, 12, lin(ctx, 0, 626, 0, 1434, '#DDF2FF', '#A8D4F0')); add(() => glow(540, 1030, 900, 'rgba(150,215,255,A)', 0.3)); box(ctx, 250, 660, 580, 740, 10, '#0B1A2C');
      ctx.save(); ctx.beginPath(); ctx.rect(250, 660, 580, 740); ctx.clip(); head(470, 1300, 0.95, 0, { xray: 1, top: '#1A3450', top2: '#0C1C30' }); const u = (lt * 0.5) % 1; add(() => { ctx.fillStyle = `rgba(140,220,255,${0.22})`; ctx.fillRect(250, 660 + 740 * u - 40, 580, 40); }); const [x, y] = xf(470, 1300, 0.95, 0, 40, 20); ctx.strokeStyle = wr > 0 ? C.bad : C.good; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(x, y, 66 + 5 * Math.sin(lt * 5), 0, TAU); ctx.stroke(); ctx.restore();
      if (ok > 0) { ctx.save(); ctx.translate(730, 1290); ctx.scale(ok * (1 - wr), ok * (1 - wr)); ctx.fillStyle = '#0E3A22'; ctx.beginPath(); ctx.arc(0, 0, 66, 0, TAU); ctx.fill(); ctx.strokeStyle = C.good; ctx.lineWidth = 10; ctx.stroke(); ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-28, 2); ctx.lineTo(-8, 24); ctx.lineTo(30, -22); ctx.stroke(); ctx.restore(); }
      // the desk: a stethoscope, a folder, a mug with Kreti
      box(ctx, 770, 1424, 100, 118, 16, lin(ctx, 770, 0, 870, 0, '#F6F2FA', '#CFC6DC')); kreti(ctx, 820, 1484, 62); });
    film(lt, false); scrim(0.75);
    return t > at('L7') - 0.25 ? '' : lt < tw - 0.25 ? rise(q('L6:نادرة', t), card(C.good, ICON.check, 'حالة نادرة جداً'), center(1600)) : rise(q('L6:حذروا', t), card(C.bad, ICON.warn, 'لا تسد أنفك وفمك مع بعض'), center(1600));
  }

  // 7. what to do (L7-L8): the library; he sneezes into a tissue, then into his elbow; a hand full of germs is crossed out
  function elbow(nx, ny, u, part) { // the near arm: 0 = the forearm going behind the head, 1 = the upper arm with the crook over the nose and mouth
    const ex = nx + 62 + (1 - u) * 90, ey = ny + 30 + (1 - u) * 520, sx = HX - 60, sy = HY + 250; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (!part) { ctx.strokeStyle = '#2C655C'; ctx.lineWidth = 128; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 330, ey + 60); ctx.stroke(); ctx.restore(); return; }
    ctx.strokeStyle = 'rgba(0,24,24,.32)'; ctx.lineWidth = 172; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey + 4); ctx.stroke(); ctx.strokeStyle = lin(ctx, ex - 60, ey - 80, ex - 10, ey + 130, '#5AA592', '#3F7A6A', '#23544E'); ctx.lineWidth = 158; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,30,28,.35)'; ctx.lineWidth = 7; for (const [a, b, d, e, f, g0] of [[-66, -34, -30, 6, -40, 52], [-40, -58, 6, -14, -2, 44], [-120, 60, -84, 92, -90, 140], [-190, 130, -150, 160, -150, 206]]) { ctx.beginPath(); ctx.moveTo(ex + a, ey + b); ctx.quadraticCurveTo(ex + d, ey + e, ex + f, ey + g0); ctx.stroke(); } ctx.restore(); }
  function todo(lt, t) {
    const T0 = at('L7'), to = at('L7:تطلع') - T0, tt = at('L7:بمنديل') - T0, te = at('L7:كوعك') - T0, th = at('L8') - T0, tg = at('L8:الجراثيم') - T0;
    const ti = E.back(clamp((lt - tt + 0.55) / 0.4)) * (1 - E.inout(clamp((lt - te + 0.75) / 0.35))), el = E.out(clamp((lt - te + 0.45) / 0.45)) * (1 - E.inout(clamp((lt - th) / 0.4))), sn = lt < te - 0.4 ? lt - tt - 0.02 : lt - te - 0.1, rot = 0.02 - 0.12 * clamp((lt - to + 0.2) / 0.4) * clamp((tt - lt) / 0.2) + 0.12 * clamp(sn / 0.15) * clamp((0.7 - sn) / 0.4), hd = E.back(clamp((lt - th - 0.05) / 0.45));
    const c = camera([{ x: 560, y: 1120, z: 1.0 }, { t: tt, x: 680, y: 1110, z: 1.3 }, { t: te + 0.2, x: 620, y: 1130, z: 1.12 }, { t: th + 0.4, x: 680, y: 1170, z: 1.12 }], lt);
    ctx.fillStyle = '#3A241C'; ctx.fillRect(0, 0, W, H); library(c, lt); 
    withCam(c, () => { if (el > 0.02) { const n0 = xf(HX, HY, HS, rot, 236, -252); elbow(n0[0] - 10, n0[1] + 10, el, 0); } const hh = head(HX, HY, HS, rot, { wince: (sn > -0.35 && sn < 0.6), open: 0 }), n = hh.nostril;
      if (ti > 0.02) { const x = n[0] + 6 + (1 - ti) * 200, y = n[1] + 34 + (1 - ti) * 420, pf = 1 + 0.16 * clamp(sn / 0.1) * clamp((0.5 - sn) / 0.4); ctx.save(); ctx.translate(x, y); ctx.scale(pf, pf); ctx.fillStyle = 'rgba(60,30,20,.22)'; ctx.beginPath(); ctx.ellipse(16, 16, 116, 112, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#FBFAF6'; ctx.beginPath(); ctx.moveTo(-60, -96); ctx.quadraticCurveTo(20, -132, 84, -84); ctx.quadraticCurveTo(136, -30, 112, 50); ctx.quadraticCurveTo(76, 124, -6, 112); ctx.quadraticCurveTo(-72, 96, -80, 20); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(150,140,150,.5)'; ctx.lineWidth = 5; for (const [a, b, d, e] of [[-40, -70, 30, -10], [70, -60, 40, 10], [90, 40, 40, 30], [0, 90, 20, 40]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + d) / 2 + 14, (b + e) / 2 - 8, d, e); ctx.stroke(); } ctx.restore(); pinch(x + 12, y + 14, 0.8, 0.05); }
      if (el > 0.02) elbow(n[0] - 10, n[1] + 10, el, 1);
      if (hd > 0) { const X0 = 880; // an open palm with germs on it, crossed out
        ctx.save(); ctx.translate(X0, 1190); ctx.scale(hd, hd); ctx.fillStyle = lin(ctx, 0, 200, 0, 700, '#3F7A6A', '#1F4A48'); ctx.beginPath(); ctx.moveTo(-74, 210); ctx.lineTo(74, 210); ctx.quadraticCurveTo(90, 520, -150, 900); ctx.lineTo(-420, 900); ctx.quadraticCurveTo(-110, 500, -74, 210); ctx.fill(); box(ctx, -84, 196, 168, 46, 18, '#F0E6D6'); ctx.fillStyle = '#E2B08C'; ctx.beginPath(); ctx.moveTo(-62, 204); ctx.bezierCurveTo(-120, 120, -110, 20, -92, -20); ctx.lineTo(92, -20); ctx.bezierCurveTo(108, 40, 96, 130, 62, 204); ctx.fill(); ctx.strokeStyle = '#E2B08C'; ctx.lineCap = 'round'; for (const [x0, x1, y1, w] of [[-70, -92, -176, 42], [-24, -30, -216, 45], [24, 28, -208, 45], [68, 84, -160, 40]]) { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x1, y1); ctx.stroke(); } ctx.lineWidth = 48; ctx.beginPath(); ctx.moveTo(78, 96); ctx.quadraticCurveTo(140, 50, 166, -26); ctx.stroke(); ctx.strokeStyle = 'rgba(140,80,56,.45)'; ctx.lineWidth = 5; for (const [a, b, d, e, f, g0] of [[-80, 30, -10, 60, 70, 20], [-70, 80, 0, 90, 50, 150], [58, 30, 20, 100, 30, 180]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(d, e, f, g0); ctx.stroke(); } for (const [x0, x1, y1] of [[-70, -92, -176], [-24, -30, -216], [24, 28, -208], [68, 84, -160]]) for (const u of [0.34, 0.68]) { const X = lerp(x0, x1, u), Y = y1 * u; ctx.beginPath(); ctx.moveTo(X - 15, Y); ctx.quadraticCurveTo(X, Y + 6, X + 15, Y); ctx.stroke(); }
        const g1 = clamp((lt - tg + 0.5) / 0.6), r = rng(8); for (let k = 0; k < 13; k++) { const x = -80 + r() * 160, y = -150 + r() * 320; if (k / 13 < g1) germ(x, y, 13 + r() * 9, lt * 0.6 + k); } ctx.restore(); add(() => glow(X0, 1190, 260, 'rgba(182,242,90,A)', 0.25 * g1)); const xx = clamp((lt - tg - 0.1) / 0.25); if (xx > 0) { ctx.lineCap = 'round'; for (const [cl, lw] of [['rgba(50,0,10,.7)', 40], [C.bad, 24]]) { ctx.strokeStyle = cl; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(X0 - 130, 1010); ctx.lineTo(X0 - 130 + 260 * xx, 1010 + 330 * xx); if (xx > 0.5) { const b = (xx - 0.5) * 2; ctx.moveTo(X0 + 130, 1010); ctx.lineTo(X0 + 130 - 260 * b, 1010 + 330 * b); } ctx.stroke(); } } }
      table(lt); });
    film(lt, true); scrim(0.75);
    if (t > at('L9') - 0.3) return '';
    return lt < tt - 0.2 ? '' : lt < te - 0.35 ? rise(q('L7:بمنديل', t), card(C.good, TISSUE, 'بمنديل'), center(1600)) : lt < th - 0.15 ? rise(q('L7:كوعك-0.1', t), card(C.good, ELBOW, 'أو بداخل الكوع'), center(1600)) : rise(q('L8', t), card(C.bad, XMARK, 'إيدك تنقل الجراثيم'), center(1600));
  }

  // 8. the end (L9)
  function end(lt, t) {
    const tk = at('L9:كريتيفيا') - at('L9'), c = camera([{ x: 1000, y: 1380, z: 1.7 }, { t: 1.5, x: 640, y: 1120, z: 0.98 }, { t: Math.max(2.2, tk + 0.3), x: 600, y: 1040, z: 0.92 }], lt);
    ctx.fillStyle = '#3A241C'; ctx.fillRect(0, 0, W, H); library(c, lt); withCam(c, () => { head(HX, HY, HS, 0.05 + 0.02 * Math.sin(lt * 1.2), {}); table(lt); });
    dim(0.72 * clamp((t - at('L9:كريتيفيا') + 0.4) / 0.5)); film(lt, true); scrim(0.7);
    return (t < at('L9:كريتيفيا') - 0.5 ? rise(q('L9:وشاركه', t), card(C.good, ICON.heart, 'شاركه ويا واحد يحبسها'), center(1600)) : '') + endCard((t - at('L9:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'zoom', x: 640, y: 960 }, draw: free },
    { from: 'L2', enter: { type: 'morph' }, draw: pressure },
    { from: 'L4', enter: { type: 'whipL' }, draw: drive },
    { from: 'L5', enter: { type: 'zoom', x: 540, y: 960 }, draw: tear },
    { from: 'L6', enter: { type: 'dip' }, draw: scan },
    { from: 'L7', enter: { type: 'whipR' }, draw: todo },
    { from: 'L9', enter: { type: 'pull', x: 540, y: 960 }, draw: end }
  ];
})();
