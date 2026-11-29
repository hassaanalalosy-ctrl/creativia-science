// Style "blueprint" — a graphite sketch on graph paper that blueprint ink floods into a white-on-blue technical drawing.
// Use ONLY for an invention or an object's design: how a device is built, its parts, idea → object (a telescope, a rocket,
// a light bulb, a microscope...). One object, side view.
// Shot: {"type":"style","style":"blueprint","start","end",
//   "object":"rocket"|"telescope"|"bulb"|"cooler", "label": short Arabic name (top-left, e.g. "تلسكوب جاليليو"),
//   "dims": [{"text":"1.2 م","a":[x,y],"b":[x,y]}] optional measurement lines (screen units, only real numbers),
//   "sketch": seconds for the sketch (default 2.2)}
// Order: construction lines → outlines → joints as circles → hatching; hold ~0.35 s; ink floods out from inside with a wet
// edge and a darker tide line; lines turn white; measurements appear last. One drawing, promoted — never a cut.
/* global TOON_STYLES */
window.TOON_STYLES = window.TOON_STYLES || {};
TOON_STYLES.blueprint = (function () {
  // strokes: [kind, svg path]; kinds: c construction, o outline, j joint circle, h hatch
  const OBJ = {
    rocket: [
      ['c', 'M180 120 L180 528'], ['c', 'M60 520 L300 520'], ['c', 'M150 230 L210 230'], ['c', 'M140 470 L220 470'],
      ['o', 'M180 140 Q206 176 206 230 L154 230 Q154 176 180 140 Z'],
      ['o', 'M154 230 L154 470 L206 470 L206 230'],
      ['o', 'M154 410 L124 470 L124 500 L154 470'], ['o', 'M206 410 L236 470 L236 500 L206 470'],
      ['o', 'M166 470 L160 506 L200 506 L194 470'],
      ['j', 'M180 300 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0'], ['j', 'M180 300 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0'],
      ['o', 'M154 360 L206 360'], ['o', 'M154 260 L206 260'],
      ['h', 'M128 478 L138 468 M128 488 L146 470 M132 494 L150 476'], ['h', 'M232 478 L222 468 M232 488 L214 470 M228 494 L210 476'],
      ['h', 'M160 372 L170 362 M160 384 L182 362 M168 388 L194 362 M180 388 L204 364']
    ],
    telescope: [
      ['c', 'M60 520 L300 520'], ['c', 'M70 300 L292 214'], ['c', 'M180 262 L180 520'],
      ['o', 'M88 318 L272 246 L280 266 L96 338 Z'], ['o', 'M272 246 L292 238 L300 258 L280 266'],
      ['o', 'M88 318 L72 324 L78 340 L96 338'],
      ['j', 'M180 286 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0'],
      ['o', 'M180 295 L130 520 M180 295 L230 520 M180 295 L180 520'],
      ['j', 'M286 252 m-6 0 a6 14 -21 1 0 12 0 a6 14 -21 1 0 -12 0'],
      ['h', 'M110 318 L118 304 M126 312 L134 298 M142 306 L150 292 M158 300 L166 286'],
      ['h', 'M136 470 L146 470 M140 440 L150 440 M222 470 L232 470 M218 440 L228 440']
    ],
    cooler: [ // evaporative (desert) cooler, front view with the panel open: pads, water pipe, fan, pump, duct
      ['c', 'M60 520 L300 520'], ['c', 'M180 150 L180 520'], ['c', 'M80 210 L280 210'],
      ['o', 'M82 190 L278 190 L278 440 L82 440 Z'], ['o', 'M82 190 L104 172 L300 172 L278 190 M278 440 L300 422 L300 172'],
      ['o', 'M96 214 L118 214 L118 410 L96 410 Z'], ['o', 'M242 214 L264 214 L264 410 L242 410 Z'],
      ['o', 'M92 202 L268 202'], ['j', 'M180 300 m-58 0 a58 58 0 1 0 116 0 a58 58 0 1 0 -116 0'], ['j', 'M180 300 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0'],
      ['o', 'M180 242 L180 286 M180 314 L180 358 M122 300 L166 300 M194 300 L238 300 M139 259 L170 290 M190 310 L221 341 M221 259 L190 290 M170 310 L139 341'],
      ['o', 'M96 418 L264 418 L264 436 L96 436 Z'], ['o', 'M214 404 L234 404 L234 418 L214 418 Z M224 404 L224 202'],
      ['o', 'M150 440 L150 500 L210 500 L210 440'], ['o', 'M100 440 L100 520 M260 440 L260 520'],
      ['h', 'M98 230 L116 248 M98 260 L116 278 M98 290 L116 308 M98 320 L116 338 M98 350 L116 368 M98 380 L116 398'],
      ['h', 'M244 230 L262 248 M244 260 L262 278 M244 290 L262 308 M244 320 L262 338 M244 350 L262 368 M244 380 L262 398'],
      ['h', 'M100 426 L110 426 M120 426 L130 426 M140 426 L150 426 M160 426 L170 426 M180 426 L190 426']
    ],
    bulb: [
      ['c', 'M180 150 L180 520'], ['c', 'M110 280 L250 280'], ['c', 'M60 520 L300 520'],
      ['o', 'M150 378 Q112 336 112 282 Q112 216 180 210 Q248 216 248 282 Q248 336 210 378 Z'],
      ['o', 'M154 378 L206 378 L204 420 L156 420 Z'], ['o', 'M158 432 L202 432 M160 444 L200 444 M164 456 L196 456'], ['o', 'M168 462 Q180 478 192 462'],
      ['j', 'M162 300 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0'], ['j', 'M198 300 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0'],
      ['o', 'M162 300 L166 378 M198 300 L194 378'], ['o', 'M162 300 Q170 286 174 300 Q178 314 182 300 Q186 286 190 300 Q194 314 198 300'],
      ['h', 'M160 390 L170 380 M170 400 L186 384 M182 410 L198 394']
    ]
  };
  return function (lt, sh, H) {
    const { f, clamp, EASE } = H;
    const strokes = OBJ[sh.object] || OBJ.rocket;
    const sk = sh.sketch || 2.2, hold = 0.35, flood = 0.9;
    const tF = sk + hold, tD = tF + flood;
    const n = strokes.length, per = sk / n;
    const CX = 180, CY = 340;
    // slow camera drift (push in) and a calm level frame
    const z = 1 + 0.05 * EASE.out(clamp(lt / ((sh.end || 6) - (sh.start || 0))));
    let pencil = '', ink = '';
    strokes.forEach(([k, d], i) => {
      const p = clamp((lt - i * per) / (per * 1.6));
      if (p <= 0) return;
      const e = EASE.inout(p);
      const w = k === 'c' ? 0.9 : k === 'h' ? 1.1 : 1.8, op = k === 'c' ? 0.45 : 0.95;
      pencil += `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${f(1 - e)}" fill="none" stroke="#25262B" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
      if (k !== 'c') ink += `<path d="${d}" fill="none" stroke="#EEF4FB" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    });
    // flood radius from inside the drawing outward, with a wet irregular edge and a darker tide line
    const fp = EASE.inout(clamp((lt - tF) / flood)), R = fp * 520;
    const grid = (col, op) => { let g = ''; for (let x = 4; x < 360; x += 16) g += `<path d="M${x} 0 L${x} 640" stroke="${col}" stroke-width="${x % 64 === 4 ? 0.9 : 0.5}" opacity="${op}"/>`; for (let y = 8; y < 640; y += 16) g += `<path d="M0 ${y} L360 ${y}" stroke="${col}" stroke-width="${y % 64 === 8 ? 0.9 : 0.5}" opacity="${op}"/>`; return g; };
    let dims = '';
    const dq = clamp((lt - tD) / 0.5);
    if (dq > 0) for (const dm of sh.dims || []) {
      const [ax, ay] = dm.a, [bx, by] = dm.b, mx = (ax + bx) / 2, my = (ay + by) / 2;
      dims += `<g opacity="${f(dq)}"><path d="M${ax} ${ay} L${bx} ${by}" stroke="#EEF4FB" stroke-width="1" /><path d="M${ax} ${ay} m-5 -5 l10 10 M${bx} ${by} m-5 -5 l10 10" stroke="#EEF4FB" stroke-width="1"/><text x="${mx}" y="${my - 6}" text-anchor="middle" font-family="Rubik" font-weight="500" font-size="13" fill="#EEF4FB" direction="rtl">${dm.text}</text></g>`;
    }
    const lab = sh.label ? EASE.out(clamp((lt - 0.2) / 0.5)) : 0;
    const label = (col, rule) => sh.label ? `<g opacity="${f(lab)}"><text x="334" y="${f(158 + (1 - lab) * 8)}" text-anchor="start" font-family="Rubik" font-weight="700" font-size="20" fill="${col}" direction="rtl">${sh.label}</text><path d="M334 170 L${f(334 - 150 * lab)} 170" stroke="${rule}" stroke-width="1"/></g>` : '';
    return `<svg width="360" height="640" viewBox="0 0 360 640" style="position:absolute;inset:0"><defs>`
      + `<filter id="wet" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter>`
      + `<mask id="flood"><circle cx="${CX}" cy="${CY}" r="${f(R)}" fill="#fff" filter="url(#wet)"/></mask></defs>`
      + `<g transform="translate(${CX} ${CY}) scale(${f(z)}) translate(${-CX} ${-CY})">`
      + `<rect x="-40" y="-40" width="440" height="720" fill="#ECECE6"/>${grid('#7FA3C4', 0.35)}${pencil}${label('#25262B', '#25262B')}`
      + (R > 0 ? `<g mask="url(#flood)"><rect x="-40" y="-40" width="440" height="720" fill="#1C4C8F"/>${grid('#EEF4FB', 0.12)}${ink}${label('#EEF4FB', '#EEF4FB')}${dims}</g>`
        + (fp < 1 ? `<circle cx="${CX}" cy="${CY}" r="${f(R)}" fill="none" stroke="#143C76" stroke-width="7" opacity=".85" filter="url(#wet)"/>` : '') : '')
      + `</g></svg>`;
  };
})();
