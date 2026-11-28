// Style "crayon" — science notebook: thin boiling ink, flat fills, the invisible thing in soft crayon.
// Shot: {"type":"style","style":"crayon","start","end",
//   "cause":"bolt"|"sun"|"fire"|"speaker", "wave":"sound"|"heat"|"light"|"gravity",
//   "go": seconds after the shot start when the waves leave the cause (default 0.6),
//   "travel": seconds the first wave needs to reach the person (default 2.4),
//   "tag": {"text":"{n} ث", "from":1, "to":3} (optional counter, {n} is replaced),
//   "react": "ears"|"sweat"|"squint"|"wow" (what the person does when the wave arrives),
//   "camera": [{t,z,x,y}] optional (z zoom, x/y pan in screen px)}
/* global TOON_STYLES */
window.TOON_STYLES = window.TOON_STYLES || {};
TOON_STYLES.crayon = function (lt, sh, H) {
  const { f, hash, clamp, lerp, EASE } = H;
  const INK = '#1E1E1E';
  const boil = Math.floor(lt * 10);                       // ink redrawn every 3 frames
  const j = (i, a) => (hash(i * 13.7 + boil * 3.1) - 0.5) * (a || 1.1);
  // a hand-drawn path through points, jittered per boil step
  const wob = (pts, seed, close) => 'M' + pts.map((p, i) => `${f(p[0] + j(seed + i))} ${f(p[1] + j(seed + i + 50))}`).join(' L') + (close ? ' Z' : '');
  const curve = (pts, seed) => { let d = `M${f(pts[0][0] + j(seed))} ${f(pts[0][1] + j(seed + 1))}`; for (let i = 1; i < pts.length - 1; i += 2) d += ` Q${f(pts[i][0] + j(seed + i))} ${f(pts[i][1] + j(seed + i + 9))} ${f(pts[i + 1][0] + j(seed + i + 3))} ${f(pts[i + 1][1] + j(seed + i + 7))}`; return d; };
  const ink = (d, w, fill) => `<path d="${d}" fill="${fill || 'none'}" stroke="${INK}" stroke-width="${w || 1.8}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const GROUND = 468, CX = 82, PX = 286;
  const go = sh.go !== undefined ? sh.go : 0.6, travel = sh.travel || 2.4, kind = sh.wave || 'sound';
  const dist = PX - CX - 20;
  const speed = dist / travel;
  const arrive = go + travel;
  // camera: slow drift + push-in
  const cz = sh.camera ? H.smooth(sh.camera, lt, 'z', true) || 1 : 1 + lt * 0.012;
  const cx = sh.camera ? H.smooth(sh.camera, lt, 'x') || 0 : -lt * 2.2;
  const cy = sh.camera ? H.smooth(sh.camera, lt, 'y') || 0 : 0;
  let s = '';
  // ground: one crayon line
  s += `<path d="M14 ${GROUND} Q120 ${GROUND - 3} 200 ${GROUND + 1} T346 ${GROUND - 1}" stroke="#9CC77C" stroke-width="7" fill="none" stroke-linecap="round" filter="url(#cray)" opacity=".95"/>`;
  // ---- cause
  const cause = sh.cause || 'bolt';
  if (cause === 'bolt') {
    const cl = [[22, 188], [30, 160], [58, 150], [72, 128], [104, 126], [124, 140], [146, 136], [164, 156], [158, 180], [130, 190], [70, 192]];
    s += `<path d="${curve(cl.concat([cl[0]]), 3)} Z" fill="#BCC4D3" stroke="none" filter="url(#cray)" opacity="${f(0.85 + 0.1 * Math.sin(lt * 3))}"/>`;
    const hit = clamp((lt - go + 0.25) / 0.12);
    if (lt > go - 0.25 && lt < go + 0.6) {
      const pts = [[96, 188], [80, 250], [100, 262], [76, 340], [98, 350], [CX, GROUND]];
      const n = Math.max(2, Math.ceil(pts.length * hit));
      s += `<path d="${wob(pts.slice(0, n), 7)}" fill="none" stroke="#F7C844" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity=".95"/>` + ink(wob(pts.slice(0, n), 7), 1.6);
      if (hit >= 1) for (let i = 0; i < 5; i++) { const a = -150 + i * 30; s += ink(`M${f(CX + 10 * Math.cos(a * Math.PI / 180))} ${f(GROUND + 10 * Math.sin(a * Math.PI / 180))} L${f(CX + 22 * Math.cos(a * Math.PI / 180))} ${f(GROUND + 22 * Math.sin(a * Math.PI / 180))}`, 1.6); }
    }
    // a little house next to the strike
    s += `<path d="${wob([[24, GROUND], [24, 420], [62, 420], [62, GROUND]], 21)}" fill="#fff"/>` + ink(wob([[24, GROUND], [24, 420], [62, 420], [62, GROUND]], 21), 1.8)
      + `<path d="${wob([[18, 422], [43, 396], [68, 422]], 31, true)}" fill="#D4583F"/>` + ink(wob([[18, 422], [43, 396], [68, 422]], 31, true), 1.8)
      + ink(wob([[38, GROUND], [38, 444], [48, 444], [48, GROUND]], 41), 1.6);
  } else if (cause === 'sun') {
    const r = 30 + Math.sin(lt * 2) * 1.5;
    s += `<circle cx="${CX}" cy="150" r="${f(r + 10)}" fill="#F7C844" opacity=".35" filter="url(#cray)"/>`;
    const ring = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2; ring.push([CX + r * Math.cos(a), 150 + r * Math.sin(a)]); }
    s += `<path d="${wob(ring, 61, true)}" fill="#F7C844"/>` + ink(wob(ring, 61, true), 1.8);
    for (let i = 0; i < 10; i++) { const a = i * 36 + lt * 8; const c = Math.cos(a * Math.PI / 180), d = Math.sin(a * Math.PI / 180); s += ink(`M${f(CX + (r + 6) * c)} ${f(150 + (r + 6) * d)} L${f(CX + (r + 16) * c)} ${f(150 + (r + 16) * d)}`, 1.6); }
  } else if (cause === 'fire') {
    const fl = [[CX - 22, GROUND - 4], [CX - 26, GROUND - 30], [CX - 10, GROUND - 52], [CX - 4, GROUND - 36], [CX + 4, GROUND - 70 - 6 * Math.sin(lt * 9)], [CX + 14, GROUND - 40], [CX + 22, GROUND - 52], [CX + 26, GROUND - 22], [CX + 20, GROUND - 4]];
    s += `<path d="${wob(fl, 71, true)}" fill="#F29B4B"/>` + `<path d="${wob(fl.map(p => [CX + (p[0] - CX) * 0.5, GROUND - 4 + (p[1] - GROUND + 4) * 0.55]), 81, true)}" fill="#F7C844"/>` + ink(wob(fl, 71, true), 1.8)
      + ink(wob([[CX - 30, GROUND - 2], [CX + 30, GROUND - 10]], 91), 4) + ink(wob([[CX - 28, GROUND - 10], [CX + 28, GROUND - 2]], 93), 4);
  } else if (cause === 'speaker') {
    const b = [[CX - 22, GROUND], [CX - 22, GROUND - 96], [CX + 22, GROUND - 96], [CX + 22, GROUND]];
    s += `<path d="${wob(b, 101, true)}" fill="#4A4A4A"/>` + ink(wob(b, 101, true), 1.8);
    const pulse = 1 + 0.08 * Math.max(0, Math.sin(lt * 14));
    s += `<circle cx="${CX}" cy="${GROUND - 66}" r="${f(13 * pulse)}" fill="#D9D9D9" stroke="${INK}" stroke-width="1.8"/><circle cx="${CX}" cy="${GROUND - 26}" r="${f(8 * pulse)}" fill="#D9D9D9" stroke="${INK}" stroke-width="1.8"/>`;
  }
  // ---- the invisible thing travelling (crayon)
  const srcY = cause === 'sun' ? 150 : cause === 'bolt' ? GROUND - 40 : GROUND - 50;
  const col = { sound: '#7189C2', heat: '#E8734A', light: '#F2C230', gravity: '#9A7FD1' }[kind];
  if (lt > go) {
    for (let i = 0; i < 6; i++) {
      const r = (lt - go) * speed - i * 34;
      if (r < 6 || r > dist + 8) continue;
      const fade = clamp(1 - (r - dist + 14) / 22) * clamp(r / 30);
      if (kind === 'light') {
        s += `<path d="M${f(CX + r - 26)} ${f(lerp(srcY, GROUND - 90, r / dist))} L${f(CX + r)} ${f(lerp(srcY, GROUND - 90, (r + 26) / dist))}" stroke="${col}" stroke-width="7" stroke-linecap="round" filter="url(#cray)" opacity="${f(fade)}"/>`;
      } else if (kind === 'heat') {
        const x = CX + r, y0 = lerp(srcY, GROUND - 90, r / dist);
        s += `<path d="M${f(x)} ${f(y0 - 34)} q 8 8 0 17 t 0 17 t 0 17 t 0 17" stroke="${col}" stroke-width="6" fill="none" stroke-linecap="round" filter="url(#cray)" opacity="${f(fade * 0.9)}"/>`;
      } else {
        const a0 = kind === 'gravity' ? -70 : -48, a1 = -a0;
        const cy0 = lerp(srcY, GROUND - 90, Math.min(1, r / dist));
        const p0 = [CX + r * Math.cos(a0 * Math.PI / 180) * 0.35 + r * 0.65, cy0 + r * Math.sin(a0 * Math.PI / 180) * 0.6];
        const p1 = [CX + r * Math.cos(a1 * Math.PI / 180) * 0.35 + r * 0.65, cy0 + r * Math.sin(a1 * Math.PI / 180) * 0.6];
        const pm = [CX + r * 1.08, cy0];
        s += `<path d="M${f(p0[0])} ${f(p0[1])} Q${f(pm[0] + r * 0.08)} ${f(pm[1])} ${f(p1[0])} ${f(p1[1])}" stroke="${col}" stroke-width="${kind === 'gravity' ? 7 : 9}" fill="none" stroke-linecap="round" filter="url(#cray)" opacity="${f(fade * 0.92)}"/>`;
      }
    }
  }
  // ---- the person
  const arrived = lt > arrive;
  const re = sh.react || 'ears';
  const shud = arrived && lt < arrive + 0.5 ? Math.sin(lt * 60) * 1.4 : 0;
  const hx = PX + shud, hy = GROUND - 112;
  let arms;
  if (arrived && re === 'ears') arms = [[[hx - 12, hy + 46], [hx - 24, hy + 26], [hx - 16, hy + 2]], [[hx + 12, hy + 46], [hx + 24, hy + 26], [hx + 16, hy + 2]]];
  else if (arrived && re === 'wow') arms = [[[hx - 12, hy + 46], [hx - 30, hy + 30], [hx - 34, hy + 6]], [[hx + 12, hy + 46], [hx + 30, hy + 30], [hx + 34, hy + 6]]];
  else arms = [[[hx - 12, hy + 46], [hx - 20, hy + 66], [hx - 22, hy + 86]], [[hx + 12, hy + 46], [hx + 20, hy + 66], [hx + 22, hy + 86]]];
  const body = [[hx - 14, hy + 40], [hx + 14, hy + 40], [hx + 16, hy + 82], [hx - 16, hy + 82]];
  s += ink(wob([[hx - 8, hy + 82], [hx - 12, GROUND]], 201), 2.2) + ink(wob([[hx + 8, hy + 82], [hx + 12, GROUND]], 211), 2.2)
    + `<path d="${wob(body, 221, true)}" fill="#F29B4B"/>` + ink(wob(body, 221, true), 1.8)
    + ink(wob(arms[0], 231), 2.2) + ink(wob(arms[1], 241), 2.2);
  const head = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2; head.push([hx + 20 * Math.cos(a), hy + 18 + 20 * Math.sin(a)]); }
  s += `<path d="${wob(head, 251, true)}" fill="#F4D2B5"/>` + ink(wob(head, 251, true), 1.8)
    + `<path d="${wob([[hx - 20, hy + 14], [hx - 14, hy - 2], [hx + 4, hy - 4], [hx + 18, hy + 6], [hx + 20, hy + 14], [hx + 4, hy + 8], [hx - 10, hy + 10]], 261, true)}" fill="#5A3A28"/>`;
  if (arrived && (re === 'ears' || re === 'squint')) s += ink(`M${hx - 10} ${hy + 20} l6 2 M${hx + 4} ${hy + 22} l6 -2`, 1.8);
  else s += `<circle cx="${hx - 7}" cy="${hy + 20}" r="2" fill="${INK}"/><circle cx="${hx + 7}" cy="${hy + 20}" r="2" fill="${INK}"/>`;
  s += arrived && re === 'wow' ? `<ellipse cx="${hx}" cy="${hy + 30}" rx="3" ry="4" fill="${INK}"/>` : ink(`M${hx - 5} ${hy + 30} Q${hx} ${hy + (arrived ? 28 : 33)} ${hx + 5} ${hy + 30}`, 1.6);
  if (arrived && re === 'sweat') s += `<path d="M${hx + 24} ${f(hy + 2 + ((lt * 20) % 14))} q4 6 0 8 q-4 -2 0 -8" fill="#8FD3FF" stroke="${INK}" stroke-width="1.2"/>`;
  // ---- tag that counts
  if (sh.tag && lt > go) {
    const p = clamp((lt - go) / travel), n = Math.round(lerp(sh.tag.from || 1, sh.tag.to || 3, EASE.inout(p)));
    const txt = String(sh.tag.text || '{n}').replace('{n}', n);
    const pop = EASE.back(clamp((lt - go) / 0.35));
    s += `<g transform="translate(180 ${GROUND - 210}) scale(${f(pop)}) rotate(-3)"><path d="${wob([[-58, -18], [58, -18], [58, 18], [-58, 18]], 301, true)}" fill="#fff"/>${ink(wob([[-58, -18], [58, -18], [58, 18], [-58, 18]], 301, true), 1.6)}<text x="0" y="7" text-anchor="middle" font-family="Playpen Sans Arabic, Rubik" font-weight="600" font-size="17" fill="${INK}" direction="rtl">${txt}</text></g>`;
  }
  return `<svg width="360" height="640" viewBox="0 0 360 640" style="position:absolute;inset:0"><defs>`
    + `<filter id="cray" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${boil % 4}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" result="d"/><feComposite in="d" in2="n" operator="in" result="g"/><feBlend in="d" in2="g" mode="multiply"/></filter>`
    + `<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0"/></filter></defs>`
    + `<rect width="360" height="640" fill="#F7F7F5"/><rect width="360" height="640" filter="url(#paper)"/>`
    + `<g transform="translate(${f(180 + cx)} ${f(320 + cy)}) scale(${f(cz)}) translate(-180 -320)">${s}</g></svg>`;
};
