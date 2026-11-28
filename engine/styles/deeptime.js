// Style "deeptime" — letterboxed space simulation, one fire colour ramp, a small grey caption.
// Shot: {"type":"style","style":"deeptime","start","end",
//   "preset":"blackhole"|"starbirth",
//   blackhole: a black hole with a thin bright ring pulls a passing star apart into a stream that wraps around it
//   starbirth: a dusty cloud spins inward and ignites into a new star with a disk of forming planets
//   "event": seconds after start when the main event happens (default 1.3),
//   "caption": small grey caption text (Arabic), "count": {"from":0,"to":100,"text":"قبل {n} مليون سنة"} optional}
/* global TOON_STYLES */
window.TOON_STYLES = window.TOON_STYLES || {};
TOON_STYLES.deeptime = function (lt, sh, H) {
  const { f, hash, clamp, lerp, EASE } = H;
  const R = Math.PI / 180, CX = 180, CY = 320;
  const ev = sh.event !== undefined ? sh.event : 1.3;
  const ramp = u => u < 0.33 ? mix('#613821', '#B26D3C', u / 0.33) : u < 0.66 ? mix('#B26D3C', '#EEB86F', (u - 0.33) / 0.33) : mix('#EEB86F', '#FCFADA', (u - 0.66) / 0.34);
  function mix(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return 'rgb(' + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(u))).join(',') + ')'; }
  const zoom = 1 + lt * 0.035, rot = lt * 2.5;
  let s = '';
  // stars (fixed, slow parallax)
  for (let i = 0; i < 140; i++) { const x = hash(i) * 420 - 30 - lt * (2 + hash(i + 3) * 4), y = hash(i + 40) * 640, r = 0.4 + hash(i + 7) * 1.1; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" opacity="${f(0.25 + 0.6 * hash(i + 11) * (0.7 + 0.3 * Math.sin(lt * 2 + i)))}"/>`; }
  let w = '';
  const tilt = 0.32; // disk seen from slightly above
  const diskPt = (r, a) => [CX + r * Math.cos(a), CY + r * Math.sin(a) * tilt];
  if ((sh.preset || 'blackhole') === 'blackhole') {
    const disk = (front) => {
      let d = '';
      for (let i = 0; i < 260; i++) {
        const r = 46 + Math.pow(hash(i + 100), 1.6) * 110, sp = 2.6 / Math.sqrt(r / 46);
        const a = hash(i + 200) * Math.PI * 2 + lt * sp;
        const inFront = Math.sin(a) > 0;
        if (inFront !== front) continue;
        const len = 0.25 + hash(i + 300) * 0.35, a2 = a - len;
        const p1 = diskPt(r, a2), p2 = diskPt(r, a), pm = diskPt(r, (a + a2) / 2);
        const u = clamp(1 - (r - 46) / 120 + 0.12 * hash(i));
        d += `<path d="M${f(p1[0])} ${f(p1[1])} Q${f(pm[0] * 2 - (p1[0] + p2[0]) / 2)} ${f(pm[1] * 2 - (p1[1] + p2[1]) / 2)} ${f(p2[0])} ${f(p2[1])}" stroke="${ramp(u)}" stroke-width="${f(1.2 + u * 2.4)}" fill="none" stroke-linecap="round" opacity="${f(0.35 + 0.55 * u)}"/>`;
      }
      return d;
    };
    // far side of the disk bent up over the top (lensing)
    let arc = ''; for (let i = 0; i < 70; i++) { const a = -Math.PI + (i / 69) * Math.PI, rr = 50 + hash(i + 900) * 40; arc += `<path d="M${f(CX + rr * Math.cos(a))} ${f(CY - 6 + rr * 0.9 * Math.sin(a))} L${f(CX + rr * Math.cos(a + 0.06))} ${f(CY - 6 + rr * 0.9 * Math.sin(a + 0.06))}" stroke="${ramp(clamp(1 - (rr - 50) / 50))}" stroke-width="2" opacity=".55"/>`; }
    w += disk(false) + arc;
    // the star and its stream
    const u = lt - ev;
    const sa = -0.6 + lt * 0.18, sr = lerp(150, 110, clamp(lt / (ev + 1)));
    const sp = diskPt(sr, sa);
    if (u < 0) {
      const stretch = 1 + clamp((lt - ev + 0.8) / 0.8) * 0.35;
      w += `<ellipse cx="${f(sp[0])}" cy="${f(sp[1])}" rx="${f(12 * stretch)}" ry="${f(12 / stretch)}" fill="#EEB86F"/><ellipse cx="${f(sp[0])}" cy="${f(sp[1])}" rx="${f(7 * stretch)}" ry="${f(7 / stretch)}" fill="#FCFADA"/>`;
      const wisp = []; for (let i = 0; i < 12; i++) wisp.push(diskPt(sr - i * 3, sa + i * 0.05));
      w += `<path d="M${wisp.map(p => f(p[0]) + ' ' + f(p[1])).join(' L')}" stroke="#B26D3C" stroke-width="2" fill="none" opacity="${f(clamp((lt - 0.2) / 0.8) * 0.7)}"/>`;
    } else {
      const L = clamp(u / 1.6);
      const stream = []; const n = 70;
      for (let i = 0; i < n; i++) { const q = i / (n - 1) * L; const r = lerp(sr, 60, q), a = sa + q * 5.2; stream.push(diskPt(r, a)); }
      for (let i = 1; i < stream.length; i++) { const q = i / stream.length; w += `<path d="M${f(stream[i - 1][0])} ${f(stream[i - 1][1])} L${f(stream[i][0])} ${f(stream[i][1])}" stroke="${ramp(0.35 + 0.6 * q)}" stroke-width="${f(lerp(9, 3, q))}" stroke-linecap="round" opacity=".9"/>`; }
      const rest = 1 - clamp(u / 0.8);
      if (rest > 0) w += `<circle cx="${f(sp[0])}" cy="${f(sp[1])}" r="${f(10 * rest)}" fill="#FCFADA"/>`;
    }
    // shadow + ring
    w += `<circle cx="${CX}" cy="${CY}" r="44" fill="none" stroke="#FFF1E0" stroke-width="6" opacity=".25" filter="url(#dglow)"/><circle cx="${CX}" cy="${CY}" r="40" fill="#000"/><circle cx="${CX}" cy="${CY}" r="41.5" fill="none" stroke="#FFF1E0" stroke-width="1.6"/>`;
    w += disk(true);
  } else {
    // starbirth: dust spirals in, ignites, leaves a disk with clumps
    const u = lt - ev, ign = clamp(u / 0.5);
    for (let i = 0; i < 320; i++) {
      const r0 = 30 + hash(i + 10) * 160, r = r0 * (1 - 0.55 * clamp(lt / (ev + 0.5)) * (1 - 0.4 * hash(i)));
      const a = hash(i + 20) * Math.PI * 2 + lt * (1.6 / Math.sqrt(r / 30));
      const p = diskPt(r, a), uu = clamp(1 - r / 190 + 0.3 * ign);
      w += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(0.8 + hash(i + 30) * 1.8)}" fill="${ramp(uu)}" opacity="${f(0.35 + 0.5 * uu)}"/>`;
    }
    if (u > 0) for (let k = 0; k < 4; k++) { const r = 60 + k * 26, a = hash(k + 50) * 6 + lt * (1.6 / Math.sqrt(r / 30)); const p = diskPt(r, a); w += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(2 + k * 0.6) * clamp(u / 1.2)}" fill="#B26D3C"/>`; }
    const core = 6 + ign * 12 + Math.sin(lt * 3) * 0.6;
    w += `<circle cx="${CX}" cy="${CY}" r="${f(core * 3)}" fill="#EEB86F" opacity="${f(0.12 + 0.2 * ign)}" filter="url(#dglow)"/><circle cx="${CX}" cy="${CY}" r="${f(core)}" fill="${ign > 0 ? '#FCFADA' : '#B26D3C'}"/>`;
    if (u > 0 && u < 0.6) w += `<circle cx="${CX}" cy="${CY}" r="${f(core + u * 160)}" fill="none" stroke="#FCFADA" stroke-width="${f(3 * (1 - u / 0.6))}" opacity="${f(1 - u / 0.6)}"/>`;
  }
  s += `<g transform="translate(${CX} ${CY}) scale(${f(zoom)}) rotate(${f(rot)}) translate(${-CX} ${-CY})">${w}</g>`;
  // drifting dust in front of the lens
  for (let i = 0; i < 6; i++) { const x = (hash(i + 70) * 420 + lt * (30 + i * 8)) % 420 - 30, y = 140 + hash(i + 80) * 360; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(2 + hash(i) * 3)}" fill="#B26D3C" opacity=".12" filter="url(#dglow)"/>`; }
  // caption (small, grey) inside the picture above the bottom bar
  let cap = sh.caption || '';
  if (sh.count) { const n = Math.round(lerp(sh.count.from, sh.count.to, EASE.inout(clamp(lt / Math.max(0.5, (sh.end - sh.start) * 0.7))))); cap = String(sh.count.text).replace('{n}', n.toLocaleString('en-US')); }
  const bar = 112;
  return `<svg width="360" height="640" viewBox="0 0 360 640" style="position:absolute;inset:0"><defs><filter id="dglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>`
    + `<rect width="360" height="640" fill="#070504"/>${s}`
    + `<rect width="360" height="${bar}" fill="#000"/><rect y="${640 - bar}" width="360" height="${bar}" fill="#000"/>`
    + (cap ? `<text x="180" y="${640 - bar - 18}" text-anchor="middle" font-family="Rubik" font-weight="500" font-size="13" fill="#9A958F" letter-spacing=".5" direction="rtl">${cap}</text>` : '')
    + `</svg>`;
};
