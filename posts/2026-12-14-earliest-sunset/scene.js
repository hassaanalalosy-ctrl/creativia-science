// Reel: the earliest sunset is not on the shortest day. 14 Dec 2026 (Iraq winter, sunset around 5 pm, the solstice next week).
// Facts: Baghdad (sunrisesunset.io): earliest sunset 4 Dec 2026 (16:55), shortest day 21 Dec (9 h 58 min), latest sunrise about
// 8 Jan (07:05); sunset 14 Dec 16:57, 21 Dec 16:59. USNO "Sunrise and Sunset Times Near the Solstices": clocks keep mean time,
// the equation of time changes by up to about half a minute a day; the clock effect outweighs the geometric effect in December,
// so sunset gets later before the solstice and sunrise keeps getting later after it. timeanddate: elliptical orbit + axial tilt.
// Drawn only (owner, 12 Dec 2026). Worlds: the Tigris at dusk (Kreti sign on a riverside kiosk) → whipL: a wall calendar
// (21, 4, page flip, 8) → reveal: Baghdad rooftops at noon, the sun's arc and a clock → pull: space, the elliptical orbit and the
// tilted Earth → morph: the sunrise / sunset chart → iris: a phone weather app by the window → dip: the river and the end card.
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
  const SUNSET = 'M3 18 H21 M6 18 a6 6 0 0 1 12 0 M12 4 V8 M4.5 9.5 L6.5 11.5 M19.5 9.5 L17.5 11.5 M9 21 H15';
  const SUNRISE = 'M3 18 H21 M6 18 a6 6 0 0 1 12 0 M12 10 V3 M9 6 L12 3 L15 6';
  const CAL = 'M4 6 H20 V20 H4 Z M4 10 H20 M8 3 V7 M16 3 V7';

  // ---------------------------------------------------------------- world: the Tigris at dusk (sun low, skyline, river, kiosk)
  const RIVER = layer(1700, 2500, g => {
    const sky = g.createLinearGradient(0, 0, 0, 1350); sky.addColorStop(0, '#231A46'); sky.addColorStop(0.45, '#6A3A6E'); sky.addColorStop(0.8, '#E0704A'); sky.addColorStop(1, '#FFB35A'); g.fillStyle = sky; g.fillRect(0, 0, 1700, 1400);
    const r = rng(3); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.5})`; g.beginPath(); g.arc(r() * 1700, r() * 420, 1 + r() * 2, 0, TAU); g.fill(); }
    // soft clouds lit from below
    for (let k = 0; k < 6; k++) { const cx = r() * 1700, cy = 520 + r() * 380; g.fillStyle = 'rgba(255,170,140,.22)'; for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(cx + j * 60 - 120, cy + Math.sin(j) * 10, 120, 26, 0, 0, TAU); g.fill(); } }
  });
  const RIVER_F = layer(1700, 2500, g => {
    const r = rng(4);
    // far skyline (low buildings, a dome, towers, palms)
    g.fillStyle = '#3A2440'; let x = 0; while (x < 1700) { const w = 60 + r() * 120, h = 80 + r() * 200; g.fillRect(x, 1340 - h, w, h + 10); x += w + r() * 20; }
    g.beginPath(); g.arc(1180, 1210, 90, Math.PI, 0); g.fill(); g.fillRect(1080, 1210, 200, 140); g.fillRect(1310, 1000, 34, 350); g.beginPath(); g.arc(1327, 1000, 26, Math.PI, 0); g.fill();
    g.fillStyle = 'rgba(255,214,140,.65)'; for (let i = 0; i < 90; i++) { g.fillRect(r() * 1700, 1180 + r() * 150, 6, 9); }
    const palm = (px, py, s) => { g.strokeStyle = '#25182C'; g.lineWidth = 12 * s; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + 20 * s, py - 120 * s, px + 6 * s, py - 230 * s); g.stroke(); g.fillStyle = '#25182C'; for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.5; g.beginPath(); g.ellipse(px + 6 * s + Math.cos(a) * 70 * s, py - 230 * s + Math.sin(a) * 30 * s + 20 * s, 80 * s, 14 * s, a, 0, TAU); g.fill(); } };
    palm(160, 1360, 1.1); palm(420, 1370, 0.9); palm(1500, 1365, 1.05);
    // the river
    const wv = g.createLinearGradient(0, 1350, 0, 2000); wv.addColorStop(0, '#C86A4E'); wv.addColorStop(0.4, '#5A3456'); wv.addColorStop(1, '#1E1630'); g.fillStyle = wv; g.fillRect(0, 1350, 1700, 700);
    // near bank, a promenade
    const bk = g.createLinearGradient(0, 2000, 0, 2500); bk.addColorStop(0, '#3A2A2A'); bk.addColorStop(1, '#1A1214'); g.fillStyle = bk; g.fillRect(0, 2000, 1700, 500);
    g.fillStyle = '#5A4038'; g.fillRect(0, 1990, 1700, 22);
    for (let k = 0; k < 18; k++) { g.fillStyle = '#2A1C1E'; g.fillRect(40 + k * 100, 1930, 12, 70); } g.fillRect(0, 1926, 1700, 10);
  });
  function river(c, lt, o = {}) {
    ctx.fillStyle = '#140E1C'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(RIVER, -310, -300);
      const sy = (o.sunY !== undefined ? o.sunY : 1010);
      add(() => { glow(540, sy, 760, 'rgba(255,150,80,A)', 0.4); glow(540, sy, 220, 'rgba(255,230,170,A)', 0.8); });
      const sg = ctx.createRadialGradient(540, sy, 10, 540, sy, 120); sg.addColorStop(0, '#FFF6D8'); sg.addColorStop(1, '#FFB45A'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(540, sy, 120, 0, TAU); ctx.fill();
      ctx.drawImage(RIVER_F, -310, -300); // the city and the river in front: the sun sinks behind the skyline
      // sun path on the water: broken shimmering bars
      for (let k = 0; k < 16; k++) { const y = 1080 + k * 32, w = (220 - k * 10) * (0.7 + 0.3 * Math.sin(lt * 3 + k * 1.7)); add(() => { ctx.fillStyle = `rgba(255,200,120,${0.45 - k * 0.022})`; ctx.fillRect(540 - w / 2 + Math.sin(lt * 2 + k) * 18, y, w, 6); }); }
      // a small boat drifting
      const bx = 180 + ((lt * 26) % 900); ctx.fillStyle = '#1C1220'; ctx.beginPath(); ctx.moveTo(bx - 70, 1500); ctx.lineTo(bx + 70, 1500); ctx.lineTo(bx + 50, 1530); ctx.lineTo(bx - 50, 1530); ctx.closePath(); ctx.fill(); ctx.fillRect(bx - 4, 1420, 6, 80);
      // riverside kiosk with the Kreti sign (lower, right of centre)
      ctx.save(); ctx.translate(-260, 0);
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(1010, 1712, 220, 22, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#4A3030'; rr(ctx, 820, 1460, 380, 250, 14); ctx.fill(); ctx.fillStyle = '#E8B860'; rr(ctx, 850, 1500, 320, 110, 10); ctx.fill();
      add(() => glow(1010, 1560, 260, 'rgba(255,200,110,A)', 0.35));
      ctx.fillStyle = '#2A1A1C'; rr(ctx, 800, 1400, 420, 70, 16); ctx.fill(); ctx.fillStyle = '#F4EEE2'; rr(ctx, 960, 1360, 100, 100, 50); ctx.fill(); kreti(1010, 1410, 88);
      for (let k = 0; k < 5; k++) { add(() => glow(840 + k * 85, 1478, 30, 'rgba(255,220,150,A)', 0.7)); ctx.fillStyle = '#FFE6B0'; ctx.beginPath(); ctx.arc(840 + k * 85, 1478, 7, 0, TAU); ctx.fill(); }
      ctx.restore();
      // birds
      for (let k = 0; k < 5; k++) { const bx2 = ((lt * 50 + k * 140) % 1400) - 200, by = 640 + k * 30 + Math.sin(lt * 2 + k) * 12, f = Math.sin(lt * 10 + k) * 10; ctx.strokeStyle = '#2A1A30'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx2 - 22, by - f); ctx.quadraticCurveTo(bx2 - 8, by - 10, bx2, by); ctx.quadraticCurveTo(bx2 + 8, by - 10, bx2 + 22, by - f); ctx.stroke(); }
    });
  }

  // ---------------------------------------------------------------- world: a wall calendar in a living room
  const ROOM = layer(1600, 2500, g => {
    const wall = g.createLinearGradient(0, 0, 0, 1900); wall.addColorStop(0, '#3A3044'); wall.addColorStop(1, '#4A3A48'); g.fillStyle = wall; g.fillRect(0, 0, 1600, 1900);
    const r = rng(11); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.025})`; g.fillRect(r() * 1600, r() * 1900, 3, 3); }
    g.fillStyle = '#5A4436'; g.fillRect(0, 1880, 1600, 30); const fl = g.createLinearGradient(0, 1910, 0, 2500); fl.addColorStop(0, '#6A4A34'); fl.addColorStop(1, '#2A1C14'); g.fillStyle = fl; g.fillRect(0, 1910, 1600, 600);
    // a sofa back and a lamp
    g.fillStyle = '#4A3428'; rr(g, 260, 2040, 900, 120, 14); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(260, 2150, 900, 40); // a low sideboard
    g.fillStyle = '#2A2028'; g.fillRect(1250, 1300, 14, 620); g.fillStyle = '#E8C890'; g.beginPath(); g.moveTo(1180, 1300); g.lineTo(1334, 1300); g.lineTo(1300, 1200); g.lineTo(1214, 1200); g.closePath(); g.fill();
  });
  const MONTH = { dec: { start: 3, days: 31 }, jan: { start: 6, days: 31 } }; // 1 Dec 2026 = Tuesday; 1 Jan 2027 = Friday (columns Sat..Fri, RTL)
  function calendarWall(c, lt, st) {
    ctx.fillStyle = '#1C1620'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(ROOM, -260, -300);
      add(() => glow(1257, 1260, 600, 'rgba(255,190,110,A)', 0.25));
      // the calendar board
      const x0 = 150, y0 = 800, cw = 780, ch = 860;
      ctx.fillStyle = 'rgba(0,0,0,.35)'; rr(ctx, x0 + 10, y0 + 14, cw, ch, 20); ctx.fill();
      ctx.fillStyle = '#F4F0E8'; rr(ctx, x0, y0, cw, ch, 20); ctx.fill();
      ctx.fillStyle = '#2A2030'; ctx.beginPath(); ctx.arc(x0 + cw / 2, y0 - 30, 14, 0, TAU); ctx.fill(); ctx.strokeStyle = '#2A2030'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + 200, y0); ctx.lineTo(x0 + cw / 2, y0 - 30); ctx.lineTo(x0 + cw - 200, y0); ctx.stroke();
      const flip = st.flip || 0, jan = flip >= 0.5, m = jan ? MONTH.jan : MONTH.dec;
      // header band (month colour), page content squashed during the flip
      const sq = flip > 0 && flip < 1 ? Math.abs(Math.cos(flip * Math.PI)) : 1;
      ctx.save(); ctx.translate(0, y0); ctx.scale(1, sq); ctx.translate(0, -y0);
      ctx.fillStyle = jan ? '#4A90D9' : '#8A4AD0'; rr(ctx, x0, y0, cw, 150, 20); ctx.fill(); ctx.fillRect(x0, y0 + 120, cw, 30);
      ctx.save(); ctx.direction = 'rtl'; ctx.font = '900 64px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFFFFF'; ctx.fillText(jan ? 'كانون الثاني' : 'كانون الأول', x0 + cw / 2, y0 + 78); ctx.restore();
      // weekday strip and the day grid (Saturday on the right)
      const gx = x0 + 40, gy = y0 + 200, sw = (cw - 80) / 7, sh = 110;
      ctx.fillStyle = '#E0D8CC'; ctx.fillRect(gx, gy - 34, cw - 80, 20);
      ctx.font = '800 44px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let d = 1; d <= m.days; d++) { const idx = m.start + d - 1, col = idx % 7, row = Math.floor(idx / 7); const cx = gx + (cw - 80) - (col + 0.5) * sw, cy = gy + (row + 0.5) * sh;
        const hl = st.marks && st.marks[(jan ? 'j' : 'd') + d]; if (hl) { const q = hl.q; ctx.save(); ctx.globalAlpha = clamp(q * 3); ctx.fillStyle = hl.col; ctx.beginPath(); ctx.arc(cx, cy, 46 * (0.6 + 0.4 * E.back(clamp(q))), 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(20,16,28,.55)'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); add(() => glow(cx, cy, 120, hl.glow, 0.25 * clamp(q * 2))); }
        ctx.fillStyle = hl && hl.q > 0.3 ? '#14101C' : (col === 6 ? '#B03A3A' : '#3A3240'); ctx.fillText(String(d), cx, cy + 2); }
      ctx.restore();
    });
  }

  // ---------------------------------------------------------------- world: Baghdad rooftops at noon, the sun's arc, a clock
  const ROOF = layer(1700, 2500, g => {
    const sky = g.createLinearGradient(0, 0, 0, 1500); sky.addColorStop(0, '#2E6FB8'); sky.addColorStop(1, '#A8D4F0'); g.fillStyle = sky; g.fillRect(0, 0, 1700, 1600);
    const r = rng(23);
    for (let k = 0; k < 5; k++) { const cx = r() * 1700, cy = 500 + r() * 600; g.fillStyle = 'rgba(255,255,255,.55)'; for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(cx + j * 50 - 100, cy + Math.sin(j * 2) * 14, 90, 30, 0, 0, TAU); g.fill(); } }
    // far roofs
    g.fillStyle = '#C8B49A'; let x = 0; while (x < 1700) { const w = 120 + r() * 160, h = 160 + r() * 220; g.fillRect(x, 1550 - h, w, h + 400); g.fillStyle = '#B09A80'; g.fillRect(x, 1550 - h, w, 14); g.fillStyle = '#C8B49A'; x += w + 6; }
    // near roof terrace (parapet), water tanks, dish
    g.fillStyle = '#E2D0B4'; g.fillRect(0, 1720, 1700, 800); g.fillStyle = '#CDB896'; g.fillRect(0, 1700, 1700, 40);
    for (const [tx, ty] of [[220, 1560], [1380, 1580]]) { g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(tx + 70, ty + 170, 110, 18, 0, 0, TAU); g.fill(); g.fillStyle = '#3A6EA8'; rr(g, tx, ty, 140, 150, 18); g.fill(); g.fillStyle = '#2E5A8C'; g.fillRect(tx, ty + 40, 140, 10); g.fillStyle = '#5A8AC0'; g.beginPath(); g.ellipse(tx + 70, ty, 70, 14, 0, 0, TAU); g.fill(); g.strokeStyle = '#6A6A70'; g.lineWidth = 8; g.beginPath(); g.moveTo(tx + 20, ty + 150); g.lineTo(tx + 10, ty + 175); g.moveTo(tx + 120, ty + 150); g.lineTo(tx + 130, ty + 175); g.stroke(); }
    g.fillStyle = '#DDE2E8'; g.beginPath(); g.ellipse(1050, 1620, 70, 60, -0.5, 0, TAU); g.fill(); g.strokeStyle = '#8A9098'; g.lineWidth = 6; g.beginPath(); g.moveTo(1050, 1620); g.lineTo(1090, 1580); g.stroke(); g.fillStyle = '#8A9098'; g.fillRect(1044, 1640, 12, 80);
    // laundry line
    g.strokeStyle = '#5A5050'; g.lineWidth = 3; g.beginPath(); g.moveTo(420, 1600); g.quadraticCurveTo(700, 1640, 980, 1600); g.stroke(); for (const [cx, col] of [[520, '#D24A4A'], [640, '#F0C040'], [780, '#4A90D9'], [880, '#7CC46A']]) { g.fillStyle = col; g.fillRect(cx, 1616, 70, 90); }
  });
  // the sun's arc for "day k" (0..1 across the arc), with the peak shifting right by shift (world px)
  function arcPt(u, shift) { const x = lerp(-80, 1160, u) + shift, y = 1500 - Math.sin(u * Math.PI) * 900; return [x, y]; }
  function roofs(c, lt, st) {
    ctx.fillStyle = '#2E6FB8'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(ROOF, -310, -300);
      // the arc path (dotted), noon line fixed at x 540 (clock noon)
      ctx.setLineDash([6, 20]); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = arcPt(i / 60, (st.days || 0) * 130); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
      const ql = st.noon || 0; if (ql > 0) { ctx.save(); ctx.globalAlpha = clamp(ql * 2); ctx.strokeStyle = C.brand; ctx.lineWidth = 6; ctx.setLineDash([18, 14]); ctx.beginPath(); ctx.moveTo(540, 560); ctx.lineTo(540, 1560); ctx.stroke(); ctx.restore(); }
      // ghost suns: each day the top of the arc lands a little to the right of clock noon
      const days = st.days || 0; for (let k = 0; k < 6; k++) { const q = clamp(days * 6 - k); if (q <= 0) continue; const sx = 540 + k * 26; ctx.save(); ctx.globalAlpha = 0.6 * q; ctx.fillStyle = 'rgba(255,224,138,.35)'; ctx.strokeStyle = '#FFA243'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(sx, 600, 70, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
      // the sun travelling along the arc to its top
      const u = st.sun !== undefined ? st.sun : 0.5, [sx, sy] = arcPt(u, days * 130);
      add(() => { glow(sx, sy, 520, 'rgba(255,230,150,A)', 0.3); glow(sx, sy, 180, 'rgba(255,250,220,A)', 0.55); });
      const sg = ctx.createRadialGradient(sx - 20, sy - 20, 10, sx, sy, 80); sg.addColorStop(0, '#FFFDF0'); sg.addColorStop(1, '#FFD45A'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, 80, 0, TAU); ctx.fill();
      // shadows of the tanks follow the sun
      ctx.fillStyle = 'rgba(60,40,20,.18)'; for (const [tx, ty] of [[-20, 1436], [1140, 1456]]) { ctx.beginPath(); ctx.ellipse(tx - (sx - 540) * 0.12, ty, 95, 14, 0, 0, TAU); ctx.fill(); }
      // the stair tower on the roof with the clock on its wall
      ctx.fillStyle = 'rgba(60,40,20,.25)'; ctx.beginPath(); ctx.ellipse(300, 1500, 220, 22, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#D8C4A4'; ctx.fillRect(110, 1000, 380, 500); ctx.fillStyle = '#BCA684'; ctx.fillRect(110, 990, 380, 24); ctx.fillStyle = 'rgba(0,0,0,.1)'; ctx.fillRect(400, 1014, 90, 486);
      ctx.fillStyle = '#6A4A34'; rr(ctx, 380, 1320, 90, 180, 6); ctx.fill();
      const qc = st.clock || 0; { const cx = 270, cy = 1180, Rr = 120 * (qc > 0 ? 0.85 + 0.15 * E.back(clamp(qc)) : 0.85);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.arc(cx + 10, cy + 12, Rr, 0, TAU); ctx.fill(); ctx.fillStyle = '#F6F2EA'; ctx.beginPath(); ctx.arc(cx, cy, Rr, 0, TAU); ctx.fill(); ctx.strokeStyle = qc > 0 ? C.brand : '#6A5A4A'; ctx.lineWidth = 12; ctx.stroke();
      ctx.strokeStyle = '#3A3240'; ctx.lineWidth = 5; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * Rr * 0.78, cy + Math.sin(a) * Rr * 0.78); ctx.lineTo(cx + Math.cos(a) * Rr * 0.9, cy + Math.sin(a) * Rr * 0.9); ctx.stroke(); }
      const mA = -Math.PI / 2 + (st.tick || 0) * 0.4; ctx.lineCap = 'round'; ctx.strokeStyle = '#2A2224'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - Rr * 0.5); ctx.stroke(); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(mA) * Rr * 0.75, cy + Math.sin(mA) * Rr * 0.75); ctx.stroke();
      ctx.fillStyle = C.brand; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, TAU); ctx.fill(); }
    });
  }

  // ---------------------------------------------------------------- world: space, the elliptical orbit and the tilted Earth
  const STARS = layer(1600, 2400, g => { g.fillStyle = '#05040C'; g.fillRect(0, 0, 1600, 2400); const r = rng(41); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.7})`; g.beginPath(); g.arc(r() * 1600, r() * 2400, 0.6 + r() * 2.2, 0, TAU); g.fill(); }
    for (let k = 0; k < 3; k++) { const gg = g.createRadialGradient(300 + k * 500, 500 + k * 700, 0, 300 + k * 500, 500 + k * 700, 500); gg.addColorStop(0, ['rgba(145,46,232,.18)', 'rgba(185,16,151,.14)', 'rgba(80,120,255,.14)'][k]); gg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gg; g.fillRect(0, 0, 1600, 2400); } });
  function earth(x, y, r, lt, tilt) { ctx.save(); ctx.translate(x, y);
    add(() => glow(0, 0, r * 1.8, 'rgba(110,180,255,A)', 0.35));
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
    ctx.fillStyle = '#2A6FD0'; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.rotate(tilt); ctx.fillStyle = '#5AB04A'; const q = rng(5); for (let k = 0; k < 7; k++) { const px = ((q() * 4 * r + lt * r * 0.5) % (4 * r)) - 2 * r, py = (q() - 0.5) * 1.4 * r; ctx.beginPath(); ctx.ellipse(px, py, r * (0.2 + q() * 0.3), r * (0.12 + q() * 0.2), q() * 3, 0, TAU); ctx.fill(); }
    ctx.rotate(-tilt);
    // night side (away from the sun, which is to the left of the screen centre)
    const sh = ctx.createLinearGradient(-r, 0, r, 0); sh.addColorStop(0, 'rgba(0,0,10,0)'); sh.addColorStop(0.55, 'rgba(0,0,10,.15)'); sh.addColorStop(1, 'rgba(0,0,10,.75)'); ctx.fillStyle = sh; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.restore();
    // the axis
    ctx.rotate(tilt); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.setLineDash([16, 10]); ctx.beginPath(); ctx.moveTo(0, -r * 1.55); ctx.lineTo(0, r * 1.55); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  function space(c, lt, st) {
    ctx.fillStyle = '#05040C'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(STARS, -260, -240);
      // the sun off-centre inside the ellipse (one focus), the orbit
      const ox = 540, oy = 1150, a = 420, b = 345, fx = ox - Math.sqrt(a * a - b * b);
      const qo = st.orbit || 0; ctx.save(); ctx.strokeStyle = 'rgba(192,139,255,.85)'; ctx.lineWidth = 7; ctx.setLineDash([22, 14]); ctx.beginPath(); ctx.ellipse(ox, oy, a, b, 0, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(qo)); ctx.stroke(); ctx.restore();
      add(() => { glow(fx, oy, 420, 'rgba(255,170,60,A)', 0.55); glow(fx, oy, 160, 'rgba(255,240,190,A)', 0.9); });
      const sg = ctx.createRadialGradient(fx - 20, oy - 20, 10, fx, oy, 90); sg.addColorStop(0, '#FFFBE0'); sg.addColorStop(1, '#FFA020'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(fx, oy, 90, 0, TAU); ctx.fill();
      // Earth moving along the orbit (faster near the sun)
      const th = Math.PI - 0.5 + lt * 0.22, ex = ox + a * Math.cos(th), ey = oy + b * Math.sin(th);
      earth(ex, ey, 66, lt, (st.tilt || 0) * 0.41);
    });
  }

  // ---------------------------------------------------------------- the chart: sunrise and sunset times, 1 Dec → 15 Jan (Baghdad)
  // minutes after 06:40 for sunrise, after 16:50 for sunset, from sunrisesunset.io (Dec 1, 4, 14, 21, 31; Jan 8, 15)
  const SR = [[0, 6], [3, 9], [13, 16], [20, 20], [30, 24], [38, 25], [45, 25]], SS = [[0, 5], [3, 5], [13, 7], [20, 9], [30, 15], [38, 22], [45, 28]];
  function chart(lt, st) {
    // right = 1 Dec, left = 15 Jan (RTL reading)
    const X = d => 880 - d / 45 * 720;
    const panel = (y0, data, col, q) => { ctx.save(); ctx.fillStyle = 'rgba(12,10,20,.92)'; rr(ctx, 120, y0 - 20, 800, 340, 26); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; ctx.stroke();
      const Y = m => y0 + 280 - m / 30 * 260; ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(150, y0 + 290); ctx.lineTo(900, y0 + 290); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 20; ctx.beginPath();
      const n = 60, upto = clamp(q); for (let i = 0; i <= n * upto; i++) { const d = i / n * 45; let k = 0; while (k < data.length - 2 && data[k + 1][0] < d) k++; const [d0, m0] = data[k], [d1, m1] = data[k + 1]; const u = clamp((d - d0) / (d1 - d0)), m = lerp(m0, m1, u * u * (3 - 2 * u)); i ? ctx.lineTo(X(d), Y(m)) : ctx.moveTo(X(d), Y(m)); } ctx.stroke(); ctx.restore(); return Y; };
    const qa = st.a || 0, qb = st.b || 0;
    let Ya = null, Yb = null;
    if (qa > 0) { ctx.globalAlpha = clamp(qa * 3); Ya = panel(640, SR, C.light, qa); ctx.globalAlpha = 1; }
    if (qb > 0) { ctx.globalAlpha = clamp(qb * 3); Yb = panel(1180, SS, C.heat, qb); ctx.globalAlpha = 1; }
    // today marker (14 Dec) and the low point of sunset (4 Dec)
    const qt = st.today || 0; if (qt > 0) { ctx.save(); ctx.globalAlpha = clamp(qt * 2); ctx.strokeStyle = C.good; ctx.lineWidth = 5; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(X(13), 640); ctx.lineTo(X(13), 1460); ctx.stroke(); ctx.restore(); }
    if (qb > 0.95 && Yb) { const p = clamp((qb - 0.95) * 20); ctx.fillStyle = C.heat; ctx.beginPath(); ctx.arc(X(3), Yb(5), 16 * p, 0, TAU); ctx.fill(); }
    return { X };
  }

  // ---------------------------------------------------------------- world: by the window at dusk, a phone with the weather app on a stand
  const WIN = layer(1600, 2500, g => {
    const wall = g.createLinearGradient(0, 0, 0, 1800); wall.addColorStop(0, '#2C2438'); wall.addColorStop(1, '#3A2E40'); g.fillStyle = wall; g.fillRect(0, 0, 1600, 1800);
    // the window: dusk sky and roofs
    g.fillStyle = '#1C1424'; g.fillRect(140, 200, 1320, 1020); const sky = g.createLinearGradient(0, 230, 0, 1190); sky.addColorStop(0, '#2A2458'); sky.addColorStop(0.6, '#B05A6A'); sky.addColorStop(1, '#F0A060'); g.fillStyle = sky; g.fillRect(170, 230, 1260, 960);
  });
  const WIN_F = layer(1600, 2500, g => {
    const r = rng(77); g.fillStyle = '#2A1C2A'; let x = 170; while (x < 1430) { const w = 80 + r() * 120, h = 90 + r() * 180; g.fillRect(x, 1190 - h, Math.min(w, 1430 - x), h); x += w; }
    g.fillStyle = 'rgba(255,220,150,.7)'; for (let i = 0; i < 40; i++) g.fillRect(180 + r() * 1240, 1060 + r() * 110, 6, 9);
    g.fillStyle = '#1C1424'; g.fillRect(790, 230, 20, 960); g.fillRect(170, 700, 1260, 20);
    g.fillRect(140, 200, 1320, 30); g.fillRect(140, 200, 30, 1020); g.fillRect(1430, 200, 30, 1020);
    const wall = g.createLinearGradient(0, 0, 0, 1800); wall.addColorStop(0, '#2C2438'); wall.addColorStop(1, '#3A2E40'); g.fillStyle = wall; g.fillRect(0, 0, 1600, 200); g.fillRect(0, 0, 140, 1800); g.fillRect(1460, 0, 140, 1800); g.fillRect(0, 1220, 1600, 600);
    // sill and desk
    g.fillStyle = '#6A5040'; g.fillRect(100, 1220, 1400, 40); const dk = g.createLinearGradient(0, 1560, 0, 2500); dk.addColorStop(0, '#7A5638'); dk.addColorStop(1, '#3A2618'); g.fillStyle = dk; g.fillRect(0, 1560, 1600, 940); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 1552, 1600, 12);
  });
  function desk(c, lt, st) {
    ctx.fillStyle = '#18121E'; ctx.fillRect(0, 0, W, H);
    withCam(c, () => {
      ctx.drawImage(WIN, -260, -300);
      // the sun low in the window
      const sy = 640 + (st.sink || 0) * 50; add(() => { glow(700, sy, 420, 'rgba(255,170,90,A)', 0.45); }); ctx.fillStyle = '#FFE0A0'; ctx.beginPath(); ctx.arc(700, sy, 60, 0, TAU); ctx.fill();
      ctx.drawImage(WIN_F, -260, -300); // roofs, frame and wall in front of the sun
      // a notebook with the Kreti sticker, a cup of tea
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(240, 1690, 200, 22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#4A6AA0'; rr(ctx, 60, 1560, 360, 120, 12); ctx.fill(); ctx.fillStyle = '#F4EEE2'; rr(ctx, 190, 1576, 100, 88, 14); ctx.fill(); kreti(240, 1620, 76);
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(1010, 1690, 90, 14, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(230,240,255,.3)'; ctx.beginPath(); ctx.moveTo(950, 1560); ctx.quadraticCurveTo(970, 1620, 960, 1686); ctx.lineTo(1060, 1686); ctx.quadraticCurveTo(1050, 1620, 1070, 1560); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#A8321A'; ctx.fillRect(962, 1590, 96, 92);
      for (let k = 0; k < 3; k++) { const u = (lt * 0.4 + k / 3) % 1; ctx.strokeStyle = `rgba(255,255,255,${0.2 * Math.sin(u * Math.PI)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(990 + k * 20, 1550 - u * 40); ctx.bezierCurveTo(1010 + k * 20, 1520 - u * 60, 980 + k * 20, 1490 - u * 80, 1000 + k * 20, 1460 - u * 100); ctx.stroke(); }
      // the phone on a stand (screen drawn in html on top)
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(560, 1700, 180, 22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#2A2A30'; ctx.beginPath(); ctx.moveTo(440, 1696); ctx.lineTo(680, 1696); ctx.lineTo(620, 1640); ctx.lineTo(500, 1640); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#141418'; rr(ctx, 380, 940, 360, 720, 46); ctx.fill(); ctx.fillStyle = '#0C1630'; rr(ctx, 398, 960, 324, 680, 34); ctx.fill();
      add(() => glow(560, 1300, 420, 'rgba(120,170,255,A)', 0.25 * clamp((st.screen || 0) * 2)));
    });
  }

  // ================================================================ scenes
  // 1. hook (L0): the Tigris at dusk, the sun sinking behind the city; red card on "لا", calendar card on "فات"
  function hook(lt, t) {
    const tl = at('L0:لا') - at('L0'), tf = at('L0:فات') - at('L0');
    const c = camera([{ x: 540, y: 1000, z: 1.45 }, { t: Math.max(1.0, tl - 0.2), x: 560, y: 1120, z: 1.2 }, { t: Math.max(tl + 0.6, tf), x: 620, y: 1260, z: 1.1 }, { t: tf + 0.6, x: 640, y: 1260, z: 1.22, ease: E.out }, { t: tf + 3, x: 640, y: 1260, z: 1.26 }], lt);
    river(c, lt, { sunY: 790 + lt * 40 });
    film(lt, true); scrim(0.75);
    return rise((t - at('L0:لا')) / 0.4, card(C.bad, 'M6 6 L18 18 M18 6 L6 18', 'مو بأقصر يوم'), center(620))
      + rise((t - at('L0:فات')) / 0.4, card(C.heat, SUNSET, 'أبكر غروب فات'), center(760));
  }
  // 2. the calendar (L1–L3): 21 glows cyan (shortest day), 4 glows amber (earliest sunset), the page flips, 8 Jan glows light
  function calS(lt, t) {
    const T0 = at('L1'), t21 = at('L1:21') - T0, t10 = at('L1:10') - T0, t4 = at('L2:4') - T0, tsr = at('L3') - T0, t8 = at('L3:8') - T0;
    // calendar cells in world units: grid x from 190 to 890, 7 cols of 100; rows of 110 from y 1000
    const cell = (m, d) => { const s = MONTH[m].start + d - 1, col = s % 7, row = Math.floor(s / 7); return { x: 190 + 700 - (col + 0.5) * 100, y: 1000 + (row + 0.5) * 110 }; };
    const p21 = cell('dec', 21), p4 = cell('dec', 4), p8 = cell('jan', 8);
    const cl = (v) => Math.max(520, Math.min(560, v));
    const c = camera([{ x: 540, y: 1200, z: 0.96 }, { t: Math.max(0.6, t21), x: cl(p21.x), y: 1150, z: 1.1 }, { t: Math.max(t21 + 0.8, t10), x: 540, y: 1160, z: 1.06 }, { t: Math.max(t10 + 0.6, t4 - 0.2), x: cl(p4.x), y: 1140, z: 1.12 }, { t: Math.max(t4 + 0.9, tsr - 0.1), x: 540, y: 1180, z: 1.0 }, { t: Math.max(tsr + 0.7, t8), x: cl(p8.x), y: 1150, z: 1.1 }, { t: t8 + 3, x: cl(p8.x), y: 1150, z: 1.13 }], lt);
    const flip = clamp((t - at('L3') + 0.1) / 0.6);
    const marks = { d21: { q: (t - at('L1:21') + 0.1) / 0.5, col: C.cool, glow: 'rgba(127,224,255,A)' }, d4: { q: (t - at('L2:4') + 0.1) / 0.5, col: C.heat, glow: 'rgba(255,162,67,A)' }, j8: { q: (t - at('L3:8') + 0.1) / 0.5, col: '#7FD4FF', glow: 'rgba(189,239,255,A)' } };
    calendarWall(c, lt, { flip, marks });
    film(lt, true); scrim(0.78);
    const inL2 = t >= at('L2') - 0.1, inL3 = t >= at('L3') - 0.1;
    return (!inL2 ? (t < at('L1:10') - 0.05 ? rise((t - at('L1:21')) / 0.4, card(C.cool, CAL, 'أقصر نهار'), center(1580)) : rise((t - at('L1:10') + 0.05) / 0.4, card(C.light, ICON.clock, 'أقل من ' + num('10') + ' ساعات نهار'), center(1580))) : '')
      + (inL2 && !inL3 ? rise((t - at('L2:4')) / 0.4, card(C.heat, SUNSET, 'أبكر غروب'), center(1580)) : '')
      + (inL3 ? rise((t - at('L3:8')) / 0.4, card(C.light, SUNRISE, 'الشروق يتأخر لحد ' + num('8') + ' كانون الثاني'), center(1580)) : '');
  }
  // 3. rooftops at noon (L4–L5): the sun climbs its arc to the top, the noon line and the clock appear; ghost suns step right each day
  function roofS(lt, t) {
    const T0 = at('L4'), tz = at('L4:الظهر') - T0, tn = at('L4:نقطة') - T0, ts = at('L4:ثابت') - T0, td = at('L5:يتأخر') - T0;
    const c = camera([{ x: 300, y: 1500, z: 1.35 }, { t: Math.max(0.8, tz), x: 420, y: 1150, z: 1.1 }, { t: Math.max(tz + 0.8, tn), x: 540, y: 900, z: 1.0 }, { t: Math.max(tn + 0.8, ts), x: 520, y: 1000, z: 0.95 }, { t: Math.max(ts + 0.8, td), x: 560, y: 840, z: 1.12 }, { t: td + 3, x: 570, y: 830, z: 1.15 }], lt);
    const sun = lerp(0.18, 0.5, E.inout(clamp((t - T0) / Math.max(0.5, tn))));
    roofs(c, lt, { sun, noon: clamp((t - at('L4:الظهر')) / 0.6), clock: clamp((t - at('L4:ثابت') + 0.2) / 0.6), days: clamp((t - at('L5:يتأخر')) / 1.6), tick: clamp((t - at('L5:يتأخر')) / 1.6) });
    film(lt, false); scrim(0.45);
    const inL5 = t >= at('L5') - 0.1, P = (x, y) => ({ x: Math.round(W / 2 + (x - c.x) * c.z), y: Math.round(H / 2 + (y - c.y) * c.z) }), pc = P(270, 1340);
    return (!inL5 ? label(570, 1150, 'الظهر الحقيقي', C.light, (t - at('L4:الظهر')) / 0.4, 'r') : '')
      + (!inL5 ? label(Math.max(120, pc.x), Math.min(1680, pc.y + 20), 'ساعتك', C.brand, (t - at('L4:ثابت')) / 0.4, 'c') : '')
      + (inL5 ? rise((t - at('L5:نص')) / 0.4, card(C.heat, ICON.clock, 'نص دقيقة كل يوم'), center(1520)) : '');
  }
  // 4. space (L6): pull back from Earth to the whole orbit; the ellipse draws on, the axis tilts
  function spaceS(lt, t) {
    const T0 = at('L6'), tb = at('L6:بيضوي') - T0, tm = at('L6:مايل') - T0;
    const th = Math.PI - 0.5 + lt * 0.22, ex = 540 + 420 * Math.cos(th), ey = 1150 + 345 * Math.sin(th);
    const c = camera([{ x: ex, y: ey, z: 3.0 }, { t: Math.max(0.9, tb - 0.2), x: 540, y: 1120, z: 1.0, ease: E.out }, { t: Math.max(tb + 0.6, tm), x: 560, y: 1130, z: 0.96 }, { t: tm + 0.7, x: ex, y: ey + 20, z: 1.5 }, { t: tm + 3, x: ex, y: ey + 20, z: 1.55 }], lt);
    space(c, lt, { orbit: clamp((t - T0 - 0.3) / Math.max(0.6, tb)), tilt: E.back(clamp((t - at('L6:مايل') + 0.1) / 0.6)) });
    film(lt, false); scrim(0.7);
    return label(540, 1660, 'مدار بيضوي', C.brand, (t - at('L6:بيضوي')) / 0.4 * (t < at('L6:مايل') - 0.05 ? 1 : 0), 'c')
      + rise((t - at('L6:مايل')) / 0.4, card(C.brand, 'M12 3 L12 21 M8 6 L16 18', 'محور مايل'), center(1580));
  }
  // 5. twist (L7): the chart; the sunrise line climbs all the way, the sunset line dips at 4 Dec then rises; "today" marker on هسه
  function chartS(lt, t) {
    const T0 = at('L7'), ty = at('L7:الغروب') - T0, th = at('L7:هسه') - T0;
    const qa = clamp((t - T0 + 0.2) / Math.max(0.8, ty)), qb = clamp((t - at('L7:الغروب') + 0.2) / 1.2);
    // the chart floats over the dimmed river at dusk; three camera beats on the whole frame: sunrise, sunset low, today
    river(camera([{ x: 600, y: 1150, z: 1.1 }, { t: 6, x: 560, y: 1120, z: 1.18 }], lt), lt, { sunY: 980 + lt * 10 }); dim(0.62);
    const c = camera([{ x: 540, y: 900, z: 1.04 }, { t: Math.max(0.8, ty), x: 540, y: 960, z: 1.0 }, { t: Math.max(ty + 0.9, th - 0.1), x: 580, y: 1060, z: 1.06 }, { t: th + 0.6, x: 600, y: 990, z: 1.06, ease: E.out }, { t: th + 3, x: 600, y: 990, z: 1.07 }], lt);
    ctx.save(); applyCam(c);
    const { X } = chart(lt, { a: qa, b: qb, today: clamp((t - at('L7:هسه') + 0.1) / 0.5) });
    ctx.restore();
    film(lt, true); scrim(0.75);
    const P = (x, y) => ({ x: Math.round(W / 2 + (x - c.x) * c.z), y: Math.round(H / 2 + (y - c.y) * c.z) });
    const a1 = P(150, 600), a2 = P(150, 1140), b1 = P(X(0), 1640), b2 = P(X(45), 1640), lo = P(700, 1112), td = P(X(13), 1530);
    return label(a1.x, a1.y, 'وقت الشروق', C.light, qa * 3, 'r') + label(a2.x, a2.y, 'وقت الغروب', C.heat, qb * 3, 'r')
      + label(b1.x, b1.y, 'أول كانون الأول', '#FFFFFF', qa * 3, 'l') + label(b2.x, b2.y, 'نص كانون الثاني', '#FFFFFF', qa * 3, 'r')
      + label(lo.x, lo.y, 'أبكر غروب ' + num('4') + ' كانون الأول', C.heat, (qb - 0.95) * 10, 'c')
      + label(td.x, td.y, 'اليوم', C.good, (t - at('L7:هسه')) / 0.4, 'c');
  }
  // 6. the desk (L8–L9): push into the phone; the weather app shows today vs a week later; then the day grows
  function deskS(lt, t) {
    const T0 = at('L8'), tf = at('L8:افتح') - T0, tw = at('L8:أسبوع') - T0, t9 = at('L9') - T0, tl = at('L9:يطول') - T0;
    const c = camera([{ x: 560, y: 1000, z: 0.95 }, { t: Math.max(0.8, tf), x: 560, y: 1250, z: 1.15 }, { t: Math.max(tf + 0.8, tw), x: 560, y: 1270, z: 1.3 }, { t: Math.max(tw + 0.8, t9 + 0.2), x: 640, y: 900, z: 1.05 }, { t: Math.max(t9 + 1.0, tl), x: 700, y: 880, z: 1.2 }, { t: tl + 3, x: 700, y: 870, z: 1.25 }], lt);
    const scr = clamp((t - at('L8:افتح') + 0.2) / 0.5);
    desk(c, lt, { screen: scr, sink: clamp((t - T0) / 6) });
    film(lt, true); scrim(0.75);
    // the phone screen in screen space (follows the camera)
    const P = (x, y) => ({ x: W / 2 + (x - c.x) * c.z, y: H / 2 + (y - c.y) * c.z }), a = P(398, 960), b = P(722, 1640);
    const sw = b.x - a.x, sh = b.y - a.y, s = c.z;
    const row = (txt, time, col, q) => rise(q, `<div style="display:flex;justify-content:space-between;align-items:center;direction:rtl;padding:${14 * s}px ${18 * s}px;margin:${10 * s}px ${14 * s}px;border-radius:${18 * s}px;background:rgba(255,255,255,.08);border:${2 * s}px solid ${col}"><div style="font-weight:800;font-size:${26 * s}px;color:#fff">${txt}</div><div style="font-weight:900;font-size:${30 * s}px;color:${col}">${num(time)}</div></div>`);
    const screen = scr > 0 ? `<div style="position:absolute;left:${a.x}px;top:${a.y}px;width:${sw}px;height:${sh}px;overflow:hidden;opacity:${scr}">
      <div style="text-align:center;direction:rtl;margin-top:${40 * s}px;font-weight:800;font-size:${30 * s}px;color:#BFD8FF">بغداد</div>
      <div style="display:flex;justify-content:center;margin:${16 * s}px 0">${iconSvg(C.heat, 90 * s, SUNSET, 2)}</div>
      <div style="text-align:center;direction:rtl;font-weight:800;font-size:${26 * s}px;color:#fff;margin-bottom:${16 * s}px">وقت الغروب</div>
      ${row('اليوم', '4:57', C.heat, (t - at('L8:الغروب')) / 0.4)}${row('بعد أسبوع', '4:59', C.good, (t - at('L8:أسبوع')) / 0.4)}</div>` : '';
    const inL9 = t >= at('L9') - 0.1;
    return screen + (inL9 ? rise((t - at('L9:21') + 0.1) / 0.4, card(C.cool, CAL, num('21') + ' كانون الأول'), center(620)) + rise((t - at('L9:يطول')) / 0.4, card(C.good, SUNRISE, 'النهار يرجع يطول'), center(760)) : '');
  }
  // 7. end (L10): back to the river; dim to the end card
  function end(lt, t) {
    const tk = at('L10:كريتيفيا') - at('L10');
    const c = camera([{ x: 720, y: 1420, z: 1.5 }, { t: Math.max(0.8, tk * 0.6), x: 760, y: 1300, z: 1.2 }, { t: Math.max(1.4, tk), x: 640, y: 1200, z: 1.05 }, { t: tk + 3, x: 620, y: 1190, z: 1.02 }], lt);
    river(c, lt, { sunY: 1090 + lt * 10 });
    dim(clamp((t - at('L10:كريتيفيا') + 0.3) / 0.5) * 0.97); film(lt, true); scrim(0.75);
    return endCard((t - at('L10:كريتيفيا') + 0.1) / 0.8);
  }

  CINE.scenes = [
    { from: 0, draw: hook },
    { from: 'L1', enter: { type: 'whipR' }, draw: calS },
    { from: 'L4', enter: { type: 'whipU' }, draw: roofS },
    { from: 'L6', enter: { type: 'pull', x: 540, y: 900 }, draw: spaceS },
    { from: 'L7', enter: { type: 'zoom', x: 540, y: 900 }, draw: chartS },
    { from: 'L8', enter: { type: 'iris', x: 560, y: 1300 }, draw: deskS },
    { from: 'L10', enter: { type: 'dip' }, draw: end }
  ];
})();
