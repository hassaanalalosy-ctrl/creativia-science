// Style "claycity" — an endless matte grey clay city seen from a drone; one block rises and turns gold.
// Use ONLY to show where something is: a specific place or facility (a city, an observatory, a lab, a launch site).
// Shot: {"type":"style","style":"claycity","start","end",
//   "label": Arabic name shown in gold above the block (short, 1-3 words),
//   "event": seconds after start when the block rises (default 1.0),
//   "seed": number to vary the city (default 7)}
// Camera: one steady arc round the block, one direction, with a slow push in, fastest at the start, easing to rest.
/* global TOON_STYLES */
window.TOON_STYLES = window.TOON_STYLES || {};
TOON_STYLES.claycity = (function () {
  let city = null, citySeed = null;
  function build(seed, hash) {
    const boxes = [], pads = [], parks = [];
    const B = 1.0, ST = 0.36, N = 6;
    for (let bi = -N; bi <= N; bi++) for (let bj = -N; bj <= N; bj++) {
      const x0 = bi * (B + ST) - B / 2, y0 = bj * (B + ST) - B / 2;
      const hb = hash(bi * 31.7 + bj * 17.3 + seed);
      const gold = bi === 0 && bj === 0;
      pads.push({ x0, y0, x1: x0 + B, y1: y0 + B, park: !gold && hb < 0.1, gold });
      if (!gold && hb < 0.1) { for (let k = 0; k < 5; k++) parks.push({ x: x0 + 0.2 + hash(k + bi * 7 + seed) * 0.6, y: y0 + 0.2 + hash(k + bj * 11 + seed) * 0.6, r: 0.11 + hash(k + 3) * 0.06 }); continue; }
      // lots: 2x2 with courtyards; far cluster a little taller
      const far = Math.hypot(bi - 3, bj + 4) < 2.2 ? 0.5 : 0;
      for (let li = 0; li < 2; li++) for (let lj = 0; lj < 2; lj++) {
        const g = 0.06, w = (B - 3 * g) / 2;
        const lx0 = x0 + g + li * (w + g), ly0 = y0 + g + lj * (w + g);
        const h = gold ? 0.75 + hash(li * 3 + lj * 5 + seed) * 0.7 + (li === 0 && lj === 1 ? 0.55 : 0) : 0.12 + Math.pow(hash(bi * 13 + bj * 7 + li * 3 + lj + seed), 2) * 0.55 + far * hash(li + lj + bi);
        boxes.push({ x0: lx0, y0: ly0, x1: lx0 + w, y1: ly0 + w, h, gold, order: li * 2 + lj });
      }
    }
    return { boxes, pads, parks };
  }
  const hex = c => c[0] === '#' ? [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)) : c.match(/\d+/g).slice(0, 3).map(Number);
  const mixc = (a, b, u) => { const A = hex(a), Bc = hex(b); return 'rgb(' + A.map((v, i) => Math.round(v + (Bc[i] - v) * Math.max(0, Math.min(1, u)))).join(',') + ')'; };
  return function (lt, sh, H) {
    const { f, clamp, EASE, hash, smooth } = H;
    const seed = sh.seed || 7;
    if (!city || citySeed !== seed) { city = build(seed, hash); citySeed = seed; }
    const ev = sh.event !== undefined ? sh.event : 1.0;
    // camera: one arc, one direction, moving at frame one, fastest at the start, easing to rest
    const dur = Math.max(3, (sh.end || 6) - (sh.start || 0));
    const u = EASE.out(clamp(lt / dur));
    const ca = 0.35 + 0.75 * u, ce = 0.62 - 0.05 * u, cd = 8.6 - 2.0 * u;
    const cs = Math.cos(ca), sn = Math.sin(ca), c1 = Math.cos(ce), s1 = Math.sin(ce), F = 560;
    const P = (x, y, z) => { const x1 = x * cs - y * sn, y1 = x * sn + y * cs; const dp = y1 * c1 - z * s1 + cd, up = y1 * s1 + z * c1; return [180 + F * x1 / dp, 300 - F * up / dp, dp]; };
    const SKY = '#E3E4E2';
    const haze = (col, dp) => mixc(col, SKY, clamp((dp - 6.5) / 9));
    const poly = pts => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join(' L') + ' Z';
    const sun = [-0.55, 0.62, 0.56]; // direction to the low sun
    let ground = '', shadows = '', items = [];
    // street plane
    for (let gx = -9; gx < 9; gx++) for (let gy = -9; gy < 9; gy++) { const q = [P(gx, gy, 0), P(gx + 1, gy, 0), P(gx + 1, gy + 1, 0), P(gx, gy + 1, 0)]; if (q.some(v => v[2] < 0.8)) continue; ground += `<path d="${poly(q)}" fill="${haze('#646668', q[0][2])}" stroke="${haze('#646668', q[0][2])}" stroke-width=".6"/>`; }
    for (const p of city.pads) {
      const pts = [P(p.x0, p.y0, 0.01), P(p.x1, p.y0, 0.01), P(p.x1, p.y1, 0.01), P(p.x0, p.y1, 0.01)];
      if (pts.some(v => v[2] < 0.8)) continue;
      const dp = (pts[0][2] + pts[2][2]) / 2;
      ground += `<path d="${poly(pts)}" fill="${haze(p.park ? '#989E95' : '#8B8C8E', dp)}"/>`;
      if (p.gold && lt > ev + 0.4) { const k = clamp((lt - ev - 0.4) / 0.5); ground += `<path d="${poly(pts)}" fill="none" stroke="#F9CB21" stroke-width="${f(1.2 + k)}" opacity="${f(k)}"/>`; }
    }
    // rise of the gold block
    const riseOf = b => { if (!b.gold) return 1; const q = clamp((lt - ev - b.order * 0.06) / 0.55); return q <= 0 ? 0.02 : EASE.back(q); };
    const goldOf = b => b.gold ? clamp((lt - ev - 0.25 - b.order * 0.06) / 0.6) : 0;
    for (const b of city.boxes) {
      const h = b.h * riseOf(b);
      if (h < 0.01) continue;
      if (P(b.x0, b.y0, 0)[2] < 1 || P(b.x1, b.y1, 0)[2] < 1 || P(b.x0, b.y1, 0)[2] < 1 || P(b.x1, b.y0, 0)[2] < 1) continue;
      // shadow on the ground (low side sun -> long soft shadow)
      const sx = -sun[0] / sun[2] * h * 1.6, sy = -sun[1] / sun[2] * h * 1.6;
      shadows += `<path d="${poly([P(b.x0, b.y0, 0.02), P(b.x1, b.y0, 0.02), P(b.x1 + sx, b.y0 + sy, 0.02), P(b.x1 + sx, b.y1 + sy, 0.02), P(b.x0 + sx, b.y1 + sy, 0.02), P(b.x0, b.y1, 0.02)])}"/>`;
      const gq = goldOf(b);
      const top = b.gold ? mixc('#D2D2D1', '#F9CB21', gq) : '#D2D2D1';
      const side = (n) => { const l = 0.62 + 0.38 * Math.max(0, n[0] * sun[0] + n[1] * sun[1]); const c = hex(b.gold ? mixc('#BDBDBB', '#E8B514', gq) : '#BDBDBB'); return 'rgb(' + c.map(v => Math.round(v * l)).join(',') + ')'; };
      const faces = [
        { pts: [[b.x0, b.y0, h], [b.x1, b.y0, h], [b.x1, b.y1, h], [b.x0, b.y1, h]], col: top },
        { pts: [[b.x0, b.y0, 0], [b.x1, b.y0, 0], [b.x1, b.y0, h], [b.x0, b.y0, h]], col: side([0, -1]) },
        { pts: [[b.x1, b.y0, 0], [b.x1, b.y1, 0], [b.x1, b.y1, h], [b.x1, b.y0, h]], col: side([1, 0]) },
        { pts: [[b.x1, b.y1, 0], [b.x0, b.y1, 0], [b.x0, b.y1, h], [b.x1, b.y1, h]], col: side([0, 1]) },
        { pts: [[b.x0, b.y1, 0], [b.x0, b.y0, 0], [b.x0, b.y0, h], [b.x0, b.y1, h]], col: side([-1, 0]) }
      ];
      for (const fc of faces) {
        const pp = fc.pts.map(q => P(q[0], q[1], q[2]));
        let area = 0; for (let i = 0; i < 4; i++) { const a = pp[i], c = pp[(i + 1) % 4]; area += a[0] * c[1] - c[0] * a[1]; }
        if (area >= 0) continue; // back face
        const dp = pp.reduce((s, q) => s + q[2], 0) / 4;
        let svg = `<path d="${poly(pp)}" fill="${b.gold ? fc.col : haze(fc.col, dp)}"${b.gold && gq > 0.95 ? ' stroke="#FFE07A" stroke-width=".9"' : ''}/>`;
        // the light line running up the walls
        if (b.gold && gq > 0 && gq < 1 && fc !== faces[0]) { const zl = h * gq; const l0 = P(fc.pts[0][0], fc.pts[0][1], zl), l1 = P(fc.pts[1][0], fc.pts[1][1], zl); svg += `<path d="M${f(l0[0])} ${f(l0[1])} L${f(l1[0])} ${f(l1[1])}" stroke="#FFF3B0" stroke-width="2" filter="url(#cglow)"/>`; }
        items.push({ dp, svg });
      }
    }
    for (const t of city.parks) { const c = P(t.x, t.y, t.r); if (c[2] < 1) continue; items.push({ dp: c[2], svg: `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(t.r * F / c[2])}" fill="${haze('#A3AA9F', c[2])}"/>` }); }
    items.sort((a, b) => b.dp - a.dp);
    // gold spill on the street once the block is lit
    const spill = clamp((lt - ev - 0.6) / 0.8);
    let glow = '';
    if (spill > 0) { const c = P(0, 0, 0); glow = `<ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="${f(70 * 7 / c[2])}" ry="${f(26 * 7 / c[2])}" fill="#F9CB21" opacity="${f(0.35 * spill)}" filter="url(#cglow)"/>`; }
    // the name in gold, rising into place above the tallest roof
    let label = '';
    if (sh.label && lt > ev + 0.7) {
      const q = EASE.out(clamp((lt - ev - 0.7) / 0.6)), mh = Math.max(...city.boxes.filter(b => b.gold).map(b => b.h)), top = P(0, 0, mh + 0.35); top[1] = Math.max(top[1], 170);
      label = `<g transform="translate(${f(top[0])} ${f(top[1] + (1 - q) * 18)})" opacity="${f(q)}"><text text-anchor="middle" font-family="Rubik" font-weight="800" font-size="24" fill="#F9CB21" filter="url(#cglow)" direction="rtl">${sh.label}</text><text text-anchor="middle" font-family="Rubik" font-weight="800" font-size="24" fill="#FFE27A" direction="rtl">${sh.label}</text></g>`;
    }
    return `<svg width="360" height="640" viewBox="0 0 360 640" style="position:absolute;inset:0"><defs><linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDEEEC"/><stop offset="1" stop-color="${SKY}"/></linearGradient><filter id="cglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter><filter id="csoft"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`
      + `<rect width="360" height="640" fill="url(#csky)"/>${ground}<g fill="#3E4043" opacity=".28" filter="url(#csoft)">${shadows}</g>${glow}${items.map(i => i.svg).join('')}${label}`
      + `<rect width="360" height="640" fill="url(#cvig)" opacity="0"/></svg>`;
  };
})();
