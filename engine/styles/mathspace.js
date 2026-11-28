// Style "mathspace" — thin crisp blue lines on pure black, one yellow thing to follow.
// Shot: {"type":"style","style":"mathspace","start","end",
//   "preset":"valley"|"well"|"wave",
//   valley: a grid bends into hills and one valley, arrows point downhill, a yellow ball drops and rolls to the lowest point
//   well:   a mass dents the grid (gravity), a yellow planet orbits in the dip leaving a trace
//   wave:   the grid ripples outward from the centre, a yellow ball bobs up and down in place (waves move energy, not matter)
//   "rise": seconds for the surface to form (default 1.4), "drop": seconds after start when the yellow thing enters,
//   "camera": [{t, a, e, d}] optional orbit angle (rad), elevation (rad), distance}
/* global TOON_STYLES */
window.TOON_STYLES = window.TOON_STYLES || {};
TOON_STYLES.mathspace = (function () {
  const G = (x, y, cx, cy, s) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (s * s));
  const H0 = {
    valley: (x, y) => 1.1 * G(x, y, -1.5, 1.1, 0.9) + 0.95 * G(x, y, 1.6, -1.3, 0.85) + 0.8 * G(x, y, 1.3, 1.7, 0.75) + 0.6 * G(x, y, -1.6, -1.6, 0.8) - 1.5 * G(x, y, 0.25, -0.1, 1.05),
    well: (x, y) => -1.7 / (1 + (x * x + y * y) / 0.35),
    wave: (x, y, t) => { const r = Math.hypot(x, y); return 0.32 * Math.sin(2.4 * r - 4.2 * t) / (1 + 0.35 * r); }
  };
  const paths = {};
  function rollPath(h) {
    // precompute the ball rolling downhill (simple damped gradient physics)
    const pts = []; let x = -1.35, y = 1.35, vx = 0, vy = 0; const dt = 1 / 30, e = 0.01;
    for (let i = 0; i < 300; i++) {
      const gx = (h(x + e, y) - h(x - e, y)) / (2 * e), gy = (h(x, y + e) - h(x, y - e)) / (2 * e);
      vx = (vx - gx * 9.0 * dt) * 0.972; vy = (vy - gy * 9.0 * dt) * 0.972; x += vx * dt; y += vy * dt; pts.push([x, y]);
    }
    return pts;
  }
  return function (lt, sh, Hs) {
    const { f, clamp, EASE, smooth } = Hs;
    const preset = sh.preset || 'valley';
    const rise = sh.rise || 1.4, drop = sh.drop !== undefined ? sh.drop : rise + 0.05;
    const k = EASE.out(clamp(lt / rise));
    const h = (x, y) => k * H0[preset](x, y, lt);
    // camera
    const cam = sh.camera || [{ t: 0, a: -0.75, e: 0.42, d: 7.6 }, { t: 2.2, a: -0.35, e: 0.62, d: 6.6 }, { t: 8, a: 0.1, e: 0.7, d: 6.2 }];
    const ca = smooth(cam, lt, 'a'), ce = smooth(cam, lt, 'e'), cd = smooth(cam, lt, 'd');
    const cs = Math.cos(ca), sn = Math.sin(ca), ce1 = Math.cos(ce), se1 = Math.sin(ce), F = 520;
    const P = (x, y, z) => {
      const x1 = x * cs - y * sn, y1 = x * sn + y * cs;
      const depth = y1 * ce1 - z * se1 + cd, up = y1 * se1 + z * ce1;
      return [180 + F * x1 / depth, 318 - F * up / depth, depth];
    };
    const N = 24, S = 3.2, st = 2 * S / N;
    const V = [];
    for (let i = 0; i <= N; i++) { V[i] = []; for (let jj = 0; jj <= N; jj++) { const x = -S + i * st, y = -S + jj * st, z = h(x, y); V[i][jj] = { x, y, z, p: P(x, y, z) }; } }
    const quads = [];
    for (let i = 0; i < N; i++) for (let jj = 0; jj < N; jj++) {
      const a = V[i][jj], b = V[i + 1][jj], c = V[i + 1][jj + 1], d = V[i][jj + 1];
      const r = Math.hypot((a.x + c.x) / 2, (a.y + c.y) / 2);
      const fade = clamp(1 - (r - 2.0) / 1.1);
      if (fade <= 0.02) continue;
      const zc = (a.z + b.z + c.z + d.z) / 4;
      const col = zc < -0.4 ? '#5CD0B3' : zc > 0.45 ? '#9CDCEB' : '#58C4DD';
      const glow = 1 + clamp(Math.abs(zc) * 0.6) * (lt < rise + 0.3 ? 0.5 : 0.15);
      quads.push({ dep: (a.p[2] + c.p[2]) / 2, s: `<path d="M${f(a.p[0])} ${f(a.p[1])} L${f(b.p[0])} ${f(b.p[1])} L${f(c.p[0])} ${f(c.p[1])} L${f(d.p[0])} ${f(d.p[1])} Z" fill="${(i + jj) % 2 ? '#05090B' : '#070C0F'}" fill-opacity="${f(0.96 * fade)}" stroke="${col}" stroke-opacity="${f(fade * Math.min(1, 0.75 * glow))}" stroke-width="1.05"/>` + (fade > 0.6 ? `<circle cx="${f(a.p[0])}" cy="${f(a.p[1])}" r="1.15" fill="${col}" opacity="${f(fade)}"/>` : '') });
    }
    quads.sort((q1, q2) => q2.dep - q1.dep);
    let s = quads.map(q => q.s).join('');
    // downhill arrows (valley)
    if (preset === 'valley') {
      const grow = clamp((lt - 0.4) / 1.2);
      for (let i = 2; i < N - 1; i += 3) for (let jj = 2; jj < N - 1; jj += 3) {
        const v = V[i][jj]; if (Math.hypot(v.x, v.y) > 2.2) continue;
        const e = 0.02, gx = (h(v.x + e, v.y) - h(v.x - e, v.y)) / (2 * e), gy = (h(v.x, v.y + e) - h(v.x, v.y - e)) / (2 * e), g = Math.hypot(gx, gy);
        if (g < 0.08) continue;
        const L = Math.min(0.34, g * 0.22) * grow, ux = -gx / g, uy = -gy / g;
        const x2 = v.x + ux * L, y2 = v.y + uy * L, p1 = P(v.x, v.y, v.z + 0.02), p2 = P(x2, y2, h(x2, y2) + 0.02);
        const ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
        s += `<path d="M${f(p1[0])} ${f(p1[1])} L${f(p2[0])} ${f(p2[1])} M${f(p2[0] - 4 * Math.cos(ang - 0.5))} ${f(p2[1] - 4 * Math.sin(ang - 0.5))} L${f(p2[0])} ${f(p2[1])} L${f(p2[0] - 4 * Math.cos(ang + 0.5))} ${f(p2[1] - 4 * Math.sin(ang + 0.5))}" stroke="#58C4DD" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="${f(0.85 * grow)}"/>`;
      }
    }
    // the one yellow thing
    const Y = '#FFFF00';
    const ballAt = (x, y, zoff) => { const p = P(x, y, h(x, y) + (zoff || 0.12)); return { p, r: 0.13 * F / p[2] }; };
    if (lt > drop) {
      const u = lt - drop;
      if (preset === 'valley') {
        if (!paths.valley) paths.valley = rollPath((x, y) => H0.valley(x, y));
        const pts = paths.valley, fall = clamp(u / 0.35), idx = Math.min(pts.length - 1, Math.floor(Math.max(0, u - 0.35) * 30));
        const trail = pts.slice(0, idx + 1).map(q => P(q[0], q[1], h(q[0], q[1]) + 0.05));
        if (trail.length > 1) s += `<path d="M${trail.map(q => f(q[0]) + ' ' + f(q[1])).join(' L')}" stroke="${Y}" stroke-width="2" fill="none" opacity=".9"/>`;
        const q = pts[idx]; const b = ballAt(q[0], q[1], 0.12 + (1 - fall) * 3.2);
        if (fall >= 1 && u < 1.2) { const rr = (u - 0.35) * 2.4; const ring = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI * 2, x = pts[0][0] + rr * Math.cos(a), y = pts[0][1] + rr * Math.sin(a); ring.push(P(x, y, h(x, y) + 0.02)); } s += `<path d="M${ring.map(q2 => f(q2[0]) + ' ' + f(q2[1])).join(' L')}" stroke="${Y}" stroke-width="1.4" fill="none" opacity="${f(clamp(1 - (u - 0.35) / 0.85) * 0.8)}"/>`; }
        s += `<circle cx="${f(b.p[0])}" cy="${f(b.p[1])}" r="${f(b.r * 2.2)}" fill="${Y}" opacity=".18"/><circle cx="${f(b.p[0])}" cy="${f(b.p[1])}" r="${f(b.r)}" fill="${Y}"/>`;
      } else if (preset === 'well') {
        const R = 1.55, w = 1.6 + 0.4 * clamp(u / 3), ang = u * w;
        const trail = []; for (let i = 0; i <= 60; i++) { const a2 = ang - i * 0.05; if (a2 < 0) break; trail.push(P(R * Math.cos(a2), R * Math.sin(a2), h(R * Math.cos(a2), R * Math.sin(a2)) + 0.12)); }
        if (trail.length > 1) s += `<path d="M${trail.map(q => f(q[0]) + ' ' + f(q[1])).join(' L')}" stroke="${Y}" stroke-width="2" fill="none" opacity=".85"/>`;
        const b = ballAt(R * Math.cos(ang), R * Math.sin(ang), 0.14);
        s += `<circle cx="${f(b.p[0])}" cy="${f(b.p[1])}" r="${f(b.r * 2.2)}" fill="${Y}" opacity=".18"/><circle cx="${f(b.p[0])}" cy="${f(b.p[1])}" r="${f(b.r)}" fill="${Y}"/>`;
      } else {
        const b = ballAt(0.9, 0.6, 0.14);
        s += `<circle cx="${f(b.p[0])}" cy="${f(b.p[1])}" r="${f(b.r * 2.2)}" fill="${Y}" opacity=".18"/><circle cx="${f(b.p[0])}" cy="${f(b.p[1])}" r="${f(b.r)}" fill="${Y}"/>`;
      }
    }
    // the central mass for the gravity well: a dark sphere with a thin blue rim (not glowing)
    if (preset === 'well') { const c = P(0, 0, h(0, 0) + 0.45); const r = 0.42 * F / c[2]; s += `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(r)}" fill="#0A1418" stroke="#9CDCEB" stroke-width="1.4"/>`; }
    return `<svg width="360" height="640" viewBox="0 0 360 640" style="position:absolute;inset:0"><rect width="360" height="640" fill="#000"/>${s}</svg>`;
  };
})();
