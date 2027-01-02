// Style 2 character kit (style2/README.md): the approved drawings from art.py as a moving rig on CINE.ctx.
// Everything is a pure function of its arguments. Local units are the ones of art.py (a head is about 360 wide).
/* global CINE */
(function () {
  const { ctx, W, H, clamp, lerp, E } = CINE;
  const K = '#2B1A20', SK = '#EDB183', SKS = '#D8926A', PU = '#8A55E6', PUS = '#6A39C0', HAIR = '#2F2030', HAIRL = '#5A4258';
  const cache = new Map(), p2 = d => { let p = cache.get(d); if (!p) { p = new Path2D(d); if (cache.size > 4000) cache.clear(); cache.set(d, p); } return p; };
  const G = (x, y, r, sx, sy, fn) => { ctx.save(); ctx.translate(x, y); if (r) ctx.rotate(r * Math.PI / 180); ctx.scale(sx, sy === undefined || sy === null ? sx : sy); fn(); ctx.restore(); };
  const stroke = (d, w, c = K) => { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(typeof d === 'string' ? p2(d) : d); };
  const fill = (d, c, a) => { ctx.save(); if (a !== undefined) ctx.globalAlpha *= a; ctx.fillStyle = c; ctx.fill(typeof d === 'string' ? p2(d) : d); ctx.restore(); };
  const P = (d, c, w = 13, lc = K) => { fill(d, c); if (w) stroke(d, w, lc); };
  const L = stroke;
  const C = (x, y, r, c, w = 13, ry) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, r), Math.max(0, ry === undefined ? r : ry), 0, 0, 7); ctx.fillStyle = c; ctx.fill(); if (w) { ctx.lineWidth = w; ctx.strokeStyle = K; ctx.stroke(); } };
  const tube = (d, c, w = 40, o = 13) => { L(d, w + 2 * o); L(d, w, c); };
  const wob = (t, f = 1, p = 0) => Math.sin(t * f * 6.2832 + p);
  const soft = (x, y, rx, ry, a = .35) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(30,10,30,${a})`); g.addColorStop(1, 'rgba(30,10,30,0)'); ctx.fillStyle = g; ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore(); };

  // ---- hands: one drawn shape, a thumb and three fingers, the wrist at the bottom (0, 78)
  const HANDS = {
    // holding something: the hand comes from the side and three fingers lie across the front of the object; the thumb is behind it
    // (draw 'holdBack' first, then the object, then the hand)
    hold() {
      P('M-26 58 C-44 46 -52 26 -52 4 L-50 -58 C-50 -82 -18 -84 -17 -62 L-17 -70 C-17 -95 17 -95 17 -70 L17 -60 C18 -82 50 -80 50 -56 L50 4 C50 28 42 46 26 58Z', HANDS.skin, 12); L('M-17 -62 L-17 -20 M17 -60 L17 -20', 9);
    },
    holdBack() { P('M-30 44 C-62 30 -84 2 -84 -34 C-84 -66 -48 -68 -46 -38 L-40 10Z', HANDS.skin, 12); },
    open(wig, back) {
      const a = wig || 0, r = (x, y) => { const s = Math.sin(a), c = Math.cos(a), X = x + 23, Y = y + 21; return `${(X * c - Y * s - 23).toFixed(1)} ${(X * s + Y * c - 21).toFixed(1)}`; };
      P(`M-25 58 C-30 44 -46 38 -62 26 C-84 10 -96 -10 -82 -23 C-68 -34 -54 -18 -39 -8 C-41 -30 ${r(-57, -60)} ${r(-55, -82)} C${r(-52, -102)} ${r(-26, -103)} ${r(-20, -83)} C${r(-15, -66)} -12 -48 -7 -34 C-8 -56 -11 -80 -7 -100 C-3 -120 26 -120 29 -99 C31 -80 27 -54 25 -33 C32 -48 41 -68 50 -81 C64 -98 88 -84 81 -61 C74 -38 61 -14 55 8 C50 34 36 44 27 58Z`, HANDS.skin, 12);
      if (!back) L('M-34 0 C-26 8 -22 18 -24 30', 6, SKS); if (!back) L('M4 -14 C14 -8 26 -8 36 -14', 6, SKS);
    },
    point() {
      P('M-24 58 C-42 46 -50 28 -48 6 C-46 -10 -44 -20 -42 -34 L-42 -98 C-42 -122 -8 -122 -8 -98 L-8 -36 C-4 -50 22 -50 26 -32 C34 -44 58 -38 56 -16 C58 20 46 44 26 58Z', HANDS.skin, 12); L('M-8 -34 L-8 -8 M26 -30 L27 -6', 9);
      P('M-46 18 C-40 0 -14 -4 14 -4 C36 -4 38 22 18 26 C0 28 -14 28 -24 36', HANDS.skin, 10);
    },
    grip() {
      P('M-24 -42 C-48 -44 -54 -20 -42 -15 C-58 -12 -58 12 -43 15 C-55 20 -50 46 -28 44 L8 46 L26 58 C50 44 60 22 57 -6 C54 -34 36 -46 10 -46Z', HANDS.skin, 12); L('M-42 -15 C-26 -18 -10 -17 2 -13 M-43 15 C-28 13 -12 13 0 15', 9);
      P('M42 -30 C36 -60 2 -76 -22 -68 C-44 -60 -38 -36 -18 -39 C-2 -41 10 -36 18 -20', HANDS.skin, 10);
    },
    thumb() {
      P('M-24 58 C-46 48 -54 28 -50 4 C-48 -16 -40 -30 -36 -48 C-34 -66 -36 -84 -30 -98 C-22 -114 4 -108 6 -86 C8 -66 2 -52 0 -40 L38 -42 C62 -42 64 -18 50 -14 C68 -10 66 14 50 16 C62 22 58 44 38 44 L26 58Z', HANDS.skin, 12);
      L('M50 -14 C36 -17 22 -16 10 -13 M50 16 C36 13 22 13 10 15', 9); L('M0 -40 C-8 -30 -10 -18 -4 -8', 8);
    }
  };
  function hand(x, y, r = 0, s = 1, pose = 'open', flip = 1, o = {}) {
    HANDS.skin = o.skin || SK; if (pose === 'gun' || pose === 'wrap') return;
    G(x, y, r, s * flip, s, () => { HANDS[pose](o.wig, Math.abs(r) > 45); if (o.cuff !== false) P('M-36 52 C-18 44 18 44 36 52 L35 78 C16 71 -16 71 -35 78Z', o.cuffC || PUS, 12); });
  }

  // ---- head. o: open (lids 0..1.15), look [x, y], brow (lift 0..1), browA (worry + / anger -), mouth, hair, stache, glasses, sweat, blink
  const MOUTH = {
    smile: () => { P('M-24 90 C10 108 70 108 104 86 C100 130 74 148 40 148 C4 148 -20 126 -24 90Z', '#7A1E2C'); fill('M-14 98 C20 110 66 110 94 94 L92 106 C60 120 14 120 -10 110Z', '#fff'); },
    evil: () => { P('M-40 84 C0 104 70 104 116 70 C112 126 84 146 40 146 C0 146 -30 126 -40 84Z', '#7A1E2C'); fill('M-32 92 C4 110 70 108 108 82 C104 102 98 116 88 126 C60 136 14 134 -10 124 C-22 116 -28 104 -32 92Z', '#fff'); L('M2 104 L2 130 M32 106 L32 134 M62 102 L62 132 M-32 108 C10 122 70 122 104 100', 6); fill('M34 108 L60 106 L60 130 L34 132Z', '#FFC23E'); },
    grin: () => L('M-20 98 C10 124 70 124 98 94', 13),
    flat: () => L('M-10 106 C20 102 60 102 88 106', 13),
    sad: () => L('M-10 116 C16 92 62 92 90 114', 13),
    wavy: () => L('M-20 106 C-8 92 8 92 18 106 C28 120 44 120 54 106 C64 92 80 92 94 106', 13),
    zip: () => { L('M-18 104 L96 104', 13); L('M0 92 L0 116 M24 92 L24 116 M48 92 L48 116 M72 92 L72 116', 8); },
    panic: () => { P('M-30 92 C-24 60 96 56 104 88 C110 134 80 158 36 158 C-10 158 -34 130 -30 92Z', '#7A1E2C'); fill('M-14 134 C10 112 70 112 88 130 C76 150 56 152 36 152 C14 152 -4 148 -14 134Z', '#F0707A'); fill('M-22 84 C10 70 70 68 97 84 L95 96 C60 86 10 88 -22 98Z', '#fff'); }
  };
  function yawnMouth(u) { // u 0..1: closed to a huge yawn
    const rx = lerp(26, 62, u), ry = lerp(5, 78, u), cy = lerp(104, 118, u);
    C(38, cy, rx, '#7A1E2C', 13, ry); if (u < .15) return;
    ctx.save(); ctx.beginPath(); ctx.ellipse(38, cy, rx - 6, ry - 6, 0, 0, 7); ctx.clip(); C(38, cy + ry * .75, rx * .8, '#F0707A', 0, ry * .55); ctx.fillStyle = '#fff'; ctx.fillRect(38 - rx, cy - ry, rx * 2, ry * .32); C(38, cy - ry * .42, 9, '#B23A4C', 0, 18 * u); ctx.restore();
  }
  function head(x, y, s = 1, o = {}, r = 0) {
    const skin = o.skin || SK, sh = o.skinS || SKS, hc = o.hairC || HAIR, open = o.open === undefined ? 1 : o.open, lk = o.look || [0, 0], bl = (o.brow || 0) * 26, ba = o.browA || 0;
    G(x, y, r, (o.flip ? -1 : 1) * s, s, () => {
      if (window.__FACES) { const m = ctx.getTransform(); window.__FACES.push({ x: m.e, y: m.f, r: 190 * Math.hypot(m.c, m.d) }); }
      const ya = o.yawn || 0, jaw = ya * 46;
      if (o.hair === 'scarf') P('M-206 -20 C-220 -190 -110 -276 14 -272 C150 -270 226 -170 214 -10 C222 90 214 190 176 250 C90 300 -90 300 -160 250 C-204 180 -208 80 -206 -20Z', o.scarf || '#E8705A');
      else { C(-172, 20, 34, skin, 13, 44); L('M-182 6 C-166 14 -168 32 -180 38', 8, sh); }
      if (o.back) { // seen from behind: ears, neck and hair only
        C(180, 20, 34, skin, 13, 44); P('M-70 120 L-64 210 L74 210 L80 120Z', skin, 13); P('M-172 20 C-196 -110 -190 -230 -110 -250 C-70 -286 -20 -262 4 -280 C40 -300 90 -262 120 -252 C200 -230 206 -110 182 20 C178 90 130 122 70 114 C40 132 -30 132 -60 114 C-120 122 -170 90 -172 20Z', hc, 14); L('M-96 -196 C-70 -226 -30 -236 6 -230 M-120 -110 C-110 -130 -96 -146 -80 -156 M80 -210 C110 -196 130 -176 140 -150', 9, o.hairL || HAIRL); return;
      }
      const J = 178 + jaw;
      if (o.hair === 'scarf') P(`M-140 -60 C-140 -160 -70 -196 20 -194 C110 -192 160 -130 156 -20 C154 100 116 ${J - 22} 10 ${J - 18} C-94 ${J - 16} -136 100 -140 -60Z`, skin);
      else P(`M-168 -60 C-172 -190 -80 -232 20 -228 C130 -224 184 -150 180 -20 C178 ${110 + jaw * .6} 130 ${J - 2} 10 ${J} C-110 ${J + 2} -162 ${110 + jaw * .6} -168 -60Z`, skin);
      ctx.save(); ctx.globalAlpha *= .55; fill(o.hair === 'scarf' ? `M-130 -10 C-126 90 -90 ${J - 26} 8 ${J - 26} C60 ${J - 26} 90 ${J - 40} 112 ${J - 66} C50 ${J - 40} -60 110 -96 -20Z` : `M-160 -20 C-158 ${100 + jaw * .6} -104 ${J - 8} 8 ${J - 7} C70 ${J - 7} 110 ${J - 26} 138 ${J - 60} C60 ${J - 28} -80 ${130 + jaw * .5} -118 -30Z`, sh); ctx.restore();
      if (o.blush) { ctx.save(); ctx.globalAlpha *= o.blush; C(-92, 56, 30, '#FF7A7A', 0, 18); C(134, 56, 24, '#FF7A7A', 0, 18); ctx.restore(); }
      const hr = o.hair || 'quiff';
      if (hr === 'quiff') { P('M-182 -30 C-206 -170 -130 -262 -10 -262 C30 -300 130 -290 150 -236 C196 -220 206 -160 184 -112 C150 -150 96 -160 40 -150 C-20 -140 -80 -150 -116 -128 C-128 -96 -128 -60 -140 -24 C-152 -14 -170 -14 -182 -30Z', hc); L('M-90 -214 C-50 -240 0 -236 30 -226 M40 -262 C80 -262 108 -244 116 -220', 9, o.hairL || HAIRL); }
      if (hr === 'messy') { P('M-182 -30 C-214 -120 -200 -190 -150 -216 C-190 -240 -170 -270 -120 -250 C-110 -300 -60 -300 -40 -268 C-10 -316 50 -310 56 -272 C100 -306 150 -280 142 -238 C196 -240 204 -190 184 -160 C206 -140 198 -112 184 -100 C160 -140 120 -128 96 -156 C70 -130 30 -132 10 -160 C-20 -128 -70 -130 -92 -152 C-108 -110 -126 -70 -140 -24 C-152 -14 -170 -14 -182 -30Z', hc); L('M-130 -200 C-110 -226 -80 -236 -56 -232 M20 -264 C40 -270 60 -262 70 -246', 9, o.hairL || HAIRL); }
      if (hr === 'curly') { const pts = [[-170, -70, 40], [-168, -130, 48], [-130, -188, 54], [-66, -226, 58], [10, -240, 60], [84, -226, 56], [146, -184, 50], [178, -128, 42]]; pts.forEach(q => C(q[0], q[1], q[2], hc, 13)); pts.forEach(q => C(q[0], q[1], q[2] - 7, hc, 0)); fill('M-150 -90 C-140 -190 -40 -220 20 -218 C110 -216 160 -160 170 -120 C100 -160 -60 -170 -150 -90Z', hc); pts.slice(1, 7).forEach(q => L(`M${q[0] - 18} ${q[1] - 12} C${q[0] - 8} ${q[1] - 28} ${q[0] + 12} ${q[1] - 28} ${q[0] + 20} ${q[1] - 12}`, 8, o.hairL || HAIRL)); }
      if (hr === 'cap') { P('M-186 -64 C-206 -200 -110 -274 20 -270 C140 -268 206 -200 190 -96 C100 -132 -60 -134 -186 -64Z', o.capC || '#23232F', 14); P('M20 -138 C110 -156 220 -132 268 -92 C200 -84 90 -90 20 -106Z', o.capC || '#23232F', 13); L('M-120 -190 C-80 -232 -20 -240 20 -238', 10, '#4A4A5E'); }
      if (o.stubble) { ctx.save(); ctx.globalAlpha *= .5; fill('M-160 30 C-150 130 -100 172 10 174 C110 172 160 130 172 30 C140 60 120 74 96 74 C60 60 10 60 -40 76 C-90 80 -130 60 -160 30Z', '#4A3A44'); ctx.restore(); }
      if (o.scar) { L('M112 34 L146 86 M116 66 L142 52 M124 86 L152 72', 7, '#A8503E'); }
      if (o.bandage) { P('M-172 -92 C-80 -150 100 -156 182 -104 L186 -166 C110 -214 -80 -210 -172 -150Z', '#FFFDF6', 12); L('M-110 -170 L-90 -122 M-20 -190 L-10 -142 M80 -188 L82 -140', 7, '#D8D0C4'); C(110, -160, 17, '#FF5D6C', 0, 13); }
      // eyes
      const eye = (ex, rx, ry) => {
        if (open <= .12) { L(`M${ex - rx * .8} -34 C${ex - rx * .4} ${-34 + (o.squeeze ? -26 : 16)} ${ex + rx * .4} ${-34 + (o.squeeze ? -26 : 16)} ${ex + rx * .8} -34`, 13); return; }
        const a = Math.min(1, open); C(ex, -36, rx, '#fff', 13, ry * Math.max(1, open));
        ctx.save(); ctx.beginPath(); ctx.ellipse(ex, -36, rx - 4, ry * Math.max(1, open) - 4, 0, 0, 7); ctx.clip(); C(ex + 6 + lk[0] * rx * .52, -30 + lk[1] * ry * .5, o.pupil || 13, K, 0);
        if (a < 1) { const yy = -36 - ry + (1 - a) * ry * 1.9; ctx.fillStyle = skin; ctx.fillRect(ex - rx, -36 - ry - 4, 2 * rx, yy + 36 + ry + 4); ctx.fillStyle = K; ctx.fillRect(ex - rx, yy - 6, 2 * rx, 12); } ctx.restore();
      };
      eye(-34, 50, 56); eye(98, 46, 54);
      if (o.glasses) { ctx.lineWidth = 13; ctx.strokeStyle = o.glasses; ctx.beginPath(); ctx.ellipse(-34, -36, 66, 70, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(104, -36, 60, 68, 0, 0, 7); ctx.stroke(); L('M32 -44 L44 -44 M-100 -44 L-150 -36', 13, o.glasses); }
      const by = -bl + (hr === 'cap' ? 44 : 0); L(`M-92 ${-118 + by + ba * 14} C-70 ${-142 + by + ba * 4} -30 ${-140 + by - ba * 8} -6 ${-122 + by - ba * 18} M62 ${-126 + by - ba * 18} C90 ${-146 + by - ba * 6} 124 ${-138 + by + ba * 6} 142 ${-112 + by + ba * 14}`, o.hair === 'scarf' ? 14 : 20, hc);
      if (o.yawn !== undefined) yawnMouth(ya); else (MOUTH[o.mouth || 'smile'])();
      if (o.stache !== false) G(0, -ya * 14, 0, 1, 1, () => P('M36 44 C14 28 -34 34 -56 66 C-24 72 8 72 36 62 C64 72 96 70 128 62 C106 32 60 28 36 44Z', hc, 8));
      P('M28 -10 C54 -4 66 22 48 36 C34 44 12 40 10 26', skin, 11);
      if (o.sweat) G(0, (o.sweat - 1) * 40, 0, 1, 1, () => P('M-150 -110 C-176 -70 -170 -44 -148 -44 C-126 -44 -124 -72 -150 -110Z', '#9FDCFF', 9));
      if (o.tear) P('M-84 0 C-104 34 -98 54 -82 54 C-66 54 -64 34 -84 0Z', '#9FDCFF', 8);
    });
  }

  // ---- a person from the waist up. (x, y) is the neck base; arms grow from the shoulders to each hand.
  // o: shirt, shirtS, legs, apron, l / r: {x, y (hand centre, local), r, pose, s, flip}, head: options, hr: head tilt, front(fn): drawn between body and hands
  function arm(sx, sy, h, side) {
    const a = (h.r || 0) * Math.PI / 180, s = h.s || 1, dn = [-Math.sin(a), Math.cos(a)], wx = h.x + dn[0] * 66 * s, wy = h.y + dn[1] * 66 * s, D = Math.hypot(wx - sx, wy - sy), k = Math.min(230, 60 + D * .42), el = h.el === undefined ? 1 : h.el;
    return `M${sx} ${sy} C${(sx + side * 104 * el).toFixed(1)} ${(sy + 40 * el).toFixed(1)} ${(wx + dn[0] * k).toFixed(1)} ${(wy + dn[1] * k).toFixed(1)} ${wx.toFixed(1)} ${wy.toFixed(1)}`;
  }
  // which side the thumb is on: a raised hand shows its palm, thumb towards the head; a hand lying down shows its back
  const side = (h, k) => Math.abs(h.r || 0) > 45 ? k : -k;
  function person(x, y, s, o = {}) {
    const sh = o.shirt || PU, shs = o.shirtS || PUS, h = o.h || 420, l = o.l, r = o.r;
    G(x, y, 0, s * (o.flip ? -1 : 1), s, () => {
      const T = `M-204 ${h} C-214 260 -214 150 -186 80 C-170 32 -126 6 -66 0 L66 0 C126 6 170 32 186 80 C214 150 214 260 204 ${h}Z`;
      const arms = []; if (l) arms.push(arm(-138, 72, l, -1)); if (r) arms.push(arm(138, 72, r, 1));
      const back = arms.filter((_, i) => !((i === 0 && l ? l : r) || {}).over), over = arms.filter((_, i) => ((i === 0 && l ? l : r) || {}).over);
      back.forEach(d => L(d, 92)); fill(T, sh); L(T, 26); back.forEach(d => L(d, 66, sh)); fill(T, sh);
      fill(`M-200 ${h} C-208 270 -206 180 -190 116 C-176 180 -160 280 -154 ${h}Z`, shs);
      if (o.apron) { P(`M-148 ${h} L-124 162 L124 162 L148 ${h}Z`, '#FFF3DC'); L('M-122 164 C-110 110 -94 60 -78 8 M122 164 C110 110 94 60 78 8', 16); }
      else if (o.collar !== false) { P('M-60 0 C-40 44 40 44 60 0Z', o.skin || SK, 12); }
      if (o.front) o.front();
      const hd = () => head(-4, -170, o.hs || 1, Object.assign({ skin: o.skin, skinS: o.skinS }, o.head || {}), o.hr || 0), late = (o.head || {}).hair === 'scarf'; if (!late) hd();
      if (o.mid) o.mid();
      over.forEach(d => { L(d, 92); L(d, 66, sh); });
      // no seam where a front arm meets the chest: the sleeve and the body are one shape
      if (over.length) { ctx.save(); ctx.clip(p2(T)); [[l, -1], [r, 1]].forEach(([q, k]) => { if (q && q.over) C(k * 128, 74, 48, sh, 0); }); ctx.restore(); }
      if (late) hd();
      if (l) hand(l.x, l.y, l.r || 0, l.s || 1, l.pose || 'open', l.flip || side(l, 1), { skin: o.skin, cuffC: shs, wig: l.wig });
      if (r) hand(r.x, r.y, r.r || 0, r.s || 1, r.pose || 'open', r.flip || side(r, -1), { skin: o.skin, cuffC: shs, wig: r.wig });
      if (o.after) o.after();
    });
  }

  // ---- small characters: little tube arms and legs with round mitten ends that never pretend to be hands
  const face = (o = {}) => { // eyes around (0, 0), about 120 wide
    const open = o.open === undefined ? 1 : o.open, lk = o.look || [0, 0], e = x => { if (open < .12) return L(`M${x - 18} 2 C${x - 8} ${o.squeeze ? -12 : 14} ${x + 8} ${o.squeeze ? -12 : 14} ${x + 18} 2`, 9); C(x, 0, 25, '#fff', 9, 29 * Math.max(1, open)); ctx.save(); ctx.beginPath(); ctx.ellipse(x, 0, 22, 26, 0, 0, 7); ctx.clip(); C(x + lk[0] * 11, 2 + lk[1] * 12, o.pupil || 9, K, 0); if (open < 1) { ctx.fillStyle = o.lid || '#fff'; ctx.fillRect(x - 30, -34, 60, (1 - open) * 58); ctx.fillStyle = K; ctx.fillRect(x - 30, -38 + (1 - open) * 58, 60, 8); } ctx.restore(); };
    e(-32); e(32); const a = o.browA || 0; if (o.brows !== false) L(`M-60 ${-42 + a * 10} L-14 ${-46 - a * 10} M60 ${-42 + a * 10} L14 ${-46 - a * 10}`, 11);
    const m = o.mouth || 'smile';
    if (m === 'smile') { P('M-26 40 C-10 48 10 48 26 40 C24 64 12 72 0 72 C-12 72 -24 64 -26 40Z', '#7A1E2C', 9); } else if (m === 'grin') L('M-24 46 C-8 62 8 62 24 46', 10); else if (m === 'o') C(0, 56, 15, '#7A1E2C', 9, 19); else if (m === 'sad') L('M-22 60 C-8 44 8 44 22 60', 10); else if (m === 'teeth') { P('M-34 38 C-12 46 12 46 34 38 C32 66 16 72 0 72 C-16 72 -32 66 -34 38Z', '#fff', 9); L('M-31 54 L31 54 M-14 44 L-14 70 M14 44 L14 70', 5); } else if (m === 'flat') L('M-18 52 L18 52', 10); else if (m === 'whistle') C(6, 52, 10, '#7A1E2C', 9);
  };
  const limb = (d, c, w = 20) => tube(d, c, w, 8);
  function brain(x, y, s, t, o = {}) { // the brain: pink folds, legs, arms with simple round ends
    const b = o.bob === false ? 0 : wob(t, .9) * 5, l = o.l || [-222, 60], r = o.r || [222, 60], col = o.hot ? '#FF8A7A' : '#FF9FB6', sh = o.hot ? '#E4574E' : '#E56F92';
    G(x, y, o.rot || 0, s, s, () => {
      const wk = o.walk ? wob(t, 2) * 26 : 0; limb(`M-52 120 L${-58 + wk} 214`, '#E56F92', 24); limb(`M52 120 L${58 - wk} 214`, '#E56F92', 24); C(-68 + wk, 222, 40, '#6A39C0', 11, 22); C(68 - wk, 222, 40, '#6A39C0', 11, 22);
      G(0, b, 0, 1 + (o.sq || 0), 1 - (o.sq || 0), () => {
        const arms = () => { limb(`M-150 50 C-190 90 ${l[0] - 20} ${l[1] + 60} ${l[0]} ${l[1]}`, '#E56F92', 24); C(l[0], l[1], 27, '#FFB9CB', 11); limb(`M150 50 C190 90 ${r[0] + 20} ${r[1] + 60} ${r[0]} ${r[1]}`, '#E56F92', 24); C(r[0], r[1], 27, '#FFB9CB', 11); };
        if (!o.armsFront) arms();
        P('M-168 70 C-210 30 -204 -30 -168 -52 C-176 -104 -126 -146 -82 -134 C-58 -176 -10 -176 6 -150 C30 -180 84 -176 100 -138 C150 -144 188 -100 172 -54 C208 -30 210 34 168 70 C160 124 100 142 60 122 C30 146 -30 146 -60 122 C-104 142 -160 122 -168 70Z', col, 14);
        fill('M-160 72 C-140 60 -96 84 -56 100 C0 116 90 110 158 72 C150 116 98 132 60 112 C30 136 -30 136 -60 112 C-100 132 -150 114 -160 72Z', sh, .7);
        L('M4 -148 C-6 -120 10 -104 2 -78 M-82 -132 C-96 -104 -66 -92 -84 -66 M-166 -52 C-146 -34 -130 -50 -112 -36 M100 -136 C84 -112 112 -98 96 -72 M172 -54 C150 -34 136 -52 116 -38 M-52 -112 C-36 -96 -40 -84 -28 -80 M54 -116 C40 -98 52 -86 40 -78', 11, sh);
        G(0, 6, 0, 1.15, 1.15, () => face(Object.assign({ lid: col }, o.face || {})));
        if (o.cap) { P('M-120 -108 C-110 -190 110 -190 120 -108 C70 -128 -70 -128 -120 -108Z', '#3F6FD8', 12); P('M-140 -100 C-80 -132 80 -132 140 -100 C90 -92 -90 -92 -140 -100Z', '#2F4FA8', 11); C(0, -146, 17, '#FFD23E', 9); }
        if (o.armsFront) arms();
        if (o.sweat) for (let k = 0; k < 3; k++) { const u = (t * 1.1 + k / 3) % 1; G([-120, 130, 20][k], -90 + u * 90, 0, .5, .5, () => { ctx.globalAlpha *= 1 - u; P('M0 -40 C-26 0 -20 26 0 26 C22 26 24 0 0 -40Z', '#9FDCFF', 14); }); }
      });
    });
  }
  function shade(x, y, s, t, o = {}) { // the sleep-paralysis shape: a soft comic shadow with glowing eyes
    const p = []; const n = 14; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, top = Math.max(0, -Math.sin(a)), r = 150 + 14 * Math.sin(t * 2.4 + i * 1.9) + top * 40; p.push([Math.cos(a) * r * 1.08, Math.sin(a) * r]); }
    const path = new Path2D(); p.forEach((q, i) => { const n1 = p[(i + 1) % n], mx = (q[0] + n1[0]) / 2, my = (q[1] + n1[1]) / 2; if (!i) { const l = p[n - 1]; path.moveTo((l[0] + q[0]) / 2, (l[1] + q[1]) / 2); } path.quadraticCurveTo(q[0], q[1], mx, my); }); path.closePath();
    G(x, y, o.rot || 0, s, s * (1 + wob(t, .5) * .02), () => {
      const col = o.col || '#3A2A66'; const al = o.arms; if (al) { tube(`M-120 40 C-200 60 -190 ${120 + al * 30} -150 ${150 + al * 20}`, col, 40, 12); tube(`M120 40 C200 60 190 ${120 + al * 30} 150 ${150 + al * 20}`, col, 40, 12); }
      P('M-110 -120 C-130 -190 -110 -220 -96 -226 C-84 -196 -60 -170 -40 -160Z', col, 14); P('M110 -120 C130 -190 110 -220 96 -226 C84 -196 60 -170 40 -160Z', col, 14);
      fill(path, col); L(path, 14); ctx.save(); ctx.clip(path); C(-70, 110, 190, 'rgba(20,10,50,.35)', 0, 90); C(60, -110, 90, 'rgba(150,120,230,.28)', 0, 50); ctx.restore();
      const g = o.cute; if (g) { G(0, -20, 0, 1.15, 1.15, () => face({ brows: false, mouth: o.mouth || 'grin', look: o.look, open: o.open, lid: col })); C(-84, 30, 18, '#FF7AA8', 0, 11); C(84, 30, 18, '#FF7AA8', 0, 11); } else { ctx.save(); ctx.shadowColor = '#FFE04A'; ctx.shadowBlur = 40; const lk = o.look || [0, 0]; P('M-92 -50 C-70 -30 -40 -24 -16 -22 C-20 20 -80 26 -92 -50Z', '#FFE04A', 0); P('M92 -50 C70 -30 40 -24 16 -22 C20 20 80 26 92 -50Z', '#FFE04A', 0); ctx.restore(); C(-46 + lk[0] * 10, -12 + lk[1] * 6, 9, K, 0, 14); C(46 + lk[0] * 10, -12 + lk[1] * 6, 9, K, 0, 14); P('M-66 46 C-30 66 30 66 66 46 C56 96 -56 96 -66 46Z', '#160C2C', 9); fill('M-54 54 L-40 74 L-26 60 L-10 78 L6 62 L22 78 L36 60 L48 70 L56 53 C28 66 -28 66 -54 54Z', '#fff'); }
    });
  }
  function iron(x, y, s, t, o = {}) { // iron: a shiny steel ball with a helmet bolt and a small backpack flag
    G(x, y, o.rot || 0, s, s, () => {
      const wk = o.walk ? wob(t, 2.2, o.ph || 0) * 22 : 0, up = o.walk ? Math.abs(wob(t, 2.2, o.ph || 0)) * -8 : wob(t, .8, o.ph || 0) * -3;
      limb(`M-34 70 L${-38 + wk} 132`, '#7F93A8', 18); limb(`M34 70 L${38 - wk} 132`, '#7F93A8', 18); C(-46 + wk, 138, 28, '#C8503E', 9, 16); C(46 - wk, 138, 28, '#C8503E', 9, 16);
      G(0, up, 0, 1, 1, () => {
        const l = o.cuff ? [-26, 74] : (o.l || [-116, 40]), r = o.cuff ? [26, 74] : (o.r || [116, 40]);
        if (!o.cuff) { limb(`M-86 20 C-116 50 ${l[0]} ${l[1] + 30} ${l[0]} ${l[1]}`, '#7F93A8', 18); C(l[0], l[1], 19, '#C5D3E0', 9); limb(`M86 20 C116 50 ${r[0]} ${r[1] + 30} ${r[0]} ${r[1]}`, '#7F93A8', 18); C(r[0], r[1], 19, '#C5D3E0', 9); }
        C(0, 0, 96, '#A9BACB', 12); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.clip(); C(26, 40, 120, '#8499AE', 0, 80); C(-14, -22, 100, '#BFD0DF', 0, 74); C(-44, -52, 24, '#fff', 0, 14); ctx.restore(); ctx.lineWidth = 12; ctx.strokeStyle = K; ctx.beginPath(); ctx.arc(0, 0, 96, 0, 7); ctx.stroke();
        P('M-26 -90 L-22 -116 L22 -116 L26 -90Z', '#8499AE', 9);
        G(0, -8, 0, .92, .92, () => face(Object.assign({ brows: !!(o.face && o.face.browA), lid: '#BFD0DF' }, o.face || {})));
        if (o.cuff) { limb('M-88 26 C-104 70 -60 84 -30 76', '#7F93A8', 18); limb('M88 26 C104 70 60 84 30 76', '#7F93A8', 18); ctx.lineWidth = 22; ctx.strokeStyle = K; ctx.beginPath(); ctx.arc(-28, 78, 20, 0, 7); ctx.arc(28, 78, 20, 0, 7); ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#FFC83E'; ctx.beginPath(); ctx.arc(-28, 78, 20, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(28, 78, 20, 0, 7); ctx.stroke(); }
      });
    });
  }
  function thief(x, y, s, t, o = {}) { // tannin: a tea-brown drop with a burglar mask
    G(x, y, o.rot || 0, s * (o.flip ? -1 : 1), s, () => {
      const wk = o.walk ? wob(t, 2.6, o.ph || 0) * 22 : 0, up = o.walk ? -Math.abs(wob(t, 2.6, o.ph || 0)) * 10 : wob(t, .9, o.ph || 0) * -4, l = o.l || [-108, 50], r = o.r || [108, 50];
      if (o.legs !== false) { limb(`M-30 84 L${-34 + wk} 140`, '#6E2E14', 17); limb(`M30 84 L${34 - wk} 140`, '#6E2E14', 17); C(-42 + wk, 146, 26, K, 6, 13); C(42 - wk, 146, 26, K, 6, 13); }
      G(0, up, 0, 1, 1, () => {
        limb(`M-78 34 C-110 60 ${l[0]} ${l[1] + 30} ${l[0]} ${l[1]}`, '#8A3E1A', 17); C(l[0], l[1], 18, '#D98A4E', 9); limb(`M78 34 C110 60 ${r[0]} ${r[1] + 30} ${r[0]} ${r[1]}`, '#8A3E1A', 17); C(r[0], r[1], 18, '#D98A4E', 9);
        P('M8 -150 C-20 -100 -96 -50 -92 22 C-90 74 -46 98 0 98 C48 98 92 74 92 22 C92 -40 26 -80 8 -150Z', '#B4561F', 12);
        fill('M-84 22 C-82 66 -44 90 0 90 C46 90 84 66 84 24 C60 62 -30 70 -84 22Z', '#8A3E1A'); fill('M-8 -92 C-34 -62 -62 -40 -68 -10 C-50 -34 -24 -52 -8 -92Z', '#E08A4A');
        P('M-94 -10 C-60 -34 60 -34 94 -10 C96 14 88 30 74 32 C40 36 -40 36 -74 32 C-88 30 -96 14 -94 -10Z', K, 6);
        G(0, 2, 0, .82, .82, () => face(Object.assign({ brows: false, mouth: 'none', lid: K }, o.face || {})));
        const m = (o.face && o.face.m) || 'grin'; if (m === 'grin') L('M-22 54 C-6 70 18 68 30 50', 9); else L('M-20 66 C-8 54 10 54 22 66', 9);
      });
    });
  }
  function dog(x, y, s, t, o = {}) { // a small tan dog sitting, facing the viewer
    const ya = o.yawn || 0, F = '#E8B36A', FS = '#C98A44', W2 = '#FFF1DA';
    G(x, y, 0, s * (o.flip ? -1 : 1), s, () => {
      const tw = wob(t, 2.2) * 16; tube(`M96 170 C170 160 ${190 + tw} 110 ${176 + tw} 60`, F, 34, 11);
      P('M-110 220 C-130 120 -90 20 0 20 C90 20 130 120 110 220Z', F, 13); P('M-54 212 C-64 130 -40 70 0 70 C40 70 64 130 54 212Z', W2, 0);
      P('M-84 236 C-110 236 -110 200 -80 200 L-30 200 C-10 200 -10 236 -30 236Z', W2, 11); P('M84 236 C110 236 110 200 80 200 L30 200 C10 200 10 236 30 236Z', W2, 11);
      G(0, -60 - ya * 10, -ya * 7, 1, 1, () => {
        P('M-112 -40 C-180 -60 -196 40 -164 84 C-140 104 -112 70 -104 30Z', FS, 13); P('M112 -40 C180 -60 196 40 164 84 C140 104 112 70 104 30Z', FS, 13);
        P(`M-122 -20 C-126 -100 -70 -132 0 -132 C70 -132 126 -100 122 -20 C124 ${40 + ya * 20} 90 ${100 + ya * 56} 0 ${104 + ya * 56} C-90 ${100 + ya * 56} -124 ${40 + ya * 20} -122 -20Z`, F, 13);
        fill('M-18 -124 C-30 -70 -20 -30 0 -20 C20 -30 30 -70 18 -124Z', W2);
        if (ya > .1) { C(0, 74 + ya * 14, 30 + ya * 26, '#7A1E2C', 12, 12 + ya * 52); ctx.save(); ctx.beginPath(); ctx.ellipse(0, 74 + ya * 14, 25 + ya * 25, 8 + ya * 50, 0, 0, 7); ctx.clip(); C(0, 84 + ya * 62, 36, '#F0707A', 0, 40); ctx.fillStyle = '#fff'; [-1, 1].forEach(k => { ctx.beginPath(); ctx.moveTo(k * 34, 20 - ya * 6); ctx.lineTo(k * 16, 20 - ya * 6); ctx.lineTo(k * 24, 62); ctx.fill(); }); ctx.restore(); }
        P(`M0 16 C-50 10 -70 40 -58 62 C-40 82 -10 74 0 ${56} C10 74 40 82 58 62 C70 40 50 10 0 16Z`, W2, 11); P('M-26 6 C-20 -10 20 -10 26 6 C24 26 10 34 0 34 C-10 34 -24 26 -26 6Z', K, 4);
        const op = o.open === undefined ? 1 - ya : o.open; [-52, 52].forEach(ex => { if (op < .2) L(`M${ex - 18} -34 C${ex - 6} -48 ${ex + 6} -48 ${ex + 18} -34`, 10); else { C(ex, -38, 17, K, 0, 21); C(ex - 5, -46, 6, '#fff', 0); } });
      });
    });
  }

  // ---- props
  function istikan(x, y, s, o = {}) { // the Iraqi tea glass on its saucer; lvl 0..1
    const lv = o.lvl === undefined ? 1 : o.lvl, I = 'M-62 -104 C-58 -60 -34 -44 -36 -12 C-38 24 -66 40 -62 74 C-58 100 58 100 62 74 C66 40 38 24 36 -12 C34 -44 58 -60 62 -104Z';
    G(x, y, o.rot || 0, s, s, () => {
      if (o.saucer !== false) { P('M-136 92 C-110 134 110 134 136 92 C90 82 -90 82 -136 92Z', '#fff', 12); L('M-104 104 C-60 116 60 116 104 104', 6, '#E0457A'); }
      fill(I, 'rgba(235,246,255,.75)'); ctx.save(); ctx.clip(p2(I)); ctx.fillStyle = '#A8431A'; ctx.fillRect(-90, 100 - lv * 178, 180, 220); ctx.fillStyle = '#D9702E'; ctx.fillRect(-90, 100 - lv * 178, 180, 14); ctx.fillStyle = '#7E2C10'; ctx.fillRect(18, 114 - lv * 178, 80, 220); ctx.restore(); L(I, 12); C(0, -104, 62, 'rgba(255,255,255,0)', 9, 10);
      L('M-34 -78 C-30 -58 -20 -44 -18 -26', 8, 'rgba(255,255,255,.85)'); L('M-40 52 C-42 64 -40 72 -34 78', 8, 'rgba(255,255,255,.7)'); L('M-60 -96 L60 -96', 6, '#E8B23A');
      if (o.steam) for (let k = 0; k < 3; k++) { const u = (o.steam * .35 + k / 3) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(u * 3.14) * .75; L(`M${-30 + k * 30} ${-130 - u * 90} c-18 -20 18 -34 0 -58`, 10, '#fff'); ctx.restore(); }
    });
  }
  function plate(x, y, s, o = {}) { // rice and red bean stew
    G(x, y, 0, s, s, () => {
      P('M-240 0 C-200 74 200 74 240 0 C180 -30 -180 -30 -240 0Z', '#fff', 13); L('M-196 26 C-120 50 120 50 196 26', 7, '#5AB0FF');
      const e = o.eat || 0; if (e < .98) G(0, 0, 0, 1 - e * .4, 1 - e, () => { P('M-184 2 C-170 -70 -110 -110 -40 -108 C40 -112 110 -80 130 2 C60 20 -110 20 -184 2Z', '#FFF6DC', 12); [[-120, -30], [-90, -62], [-50, -40], [-20, -76], [10, -44], [50, -66], [-70, -14], [20, -12], [70, -26]].forEach((q, i) => L(`M${q[0]} ${q[1]} l${i % 2 ? 12 : 10} ${i % 2 ? 5 : -6}`, 6, '#E3C98C')); });
      if (e < .9) G(96, -6, 0, 1, 1 - e, () => { P('M-96 -34 C-96 44 96 44 96 -34Z', '#3F9A8A', 12); C(0, -34, 96, '#D8432E', 11, 28); [[-54, -38], [-20, -28], [14, -42], [48, -32], [-34, -48], [30, -22], [66, -42]].forEach((q, i) => G(q[0], q[1], i * 40, 1, 1, () => C(0, 0, 14, '#8E2A1C', 5, 9))); });
    });
  }
  function lemon(x, y, s, o = {}) { G(x, y, o.rot || 0, s, s, () => { P('M-96 0 C-96 -62 -46 -78 0 -78 C46 -78 96 -62 96 0Z', '#FFD42E', 12); P('M-96 0 C-60 -22 60 -22 96 0 C60 24 -60 24 -96 0Z', '#FFF3B0', 11); L('M0 -14 L0 14 M-44 -12 L-24 12 M44 -12 L24 12', 6, '#F0C020'); }); }
  function clock(x, y, s, min, o = {}) { G(x, y, 0, s, s, () => { C(-96, -148, 44, '#E8705A', 13); C(96, -148, 44, '#E8705A', 13); L('M-90 130 L-126 176 M90 130 L126 176', 26); C(0, 0, 170, '#E8705A', 14); C(0, 0, 134, '#FFF8EC', 11); if (o.arc) { ctx.save(); ctx.globalAlpha *= .9; ctx.fillStyle = '#FFD23E'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 126, -1.5708, -1.5708 + Math.min(6.283, min / 60 * 6.283)); ctx.fill(); ctx.restore(); } for (let k = 0; k < 12; k++) G(0, 0, k * 30, 1, 1, () => L('M0 -116 L0 -104', 9)); G(0, 0, min * 6, 1, 1, () => L('M0 14 L0 -98', 14)); G(0, 0, 30 * (o.hr || 1) + min / 2, 1, 1, () => L('M0 10 L0 -62', 18)); C(0, 0, 14, '#E8705A', 9); }); }
  function lever(x, y, s, u, o = {}) { // a big wall switch: u 1 = on (up), 0 = off (down)
    G(x, y, 0, s, s, () => {
      P('M-120 -190 C-120 -214 -106 -226 -84 -226 L84 -226 C106 -226 120 -214 120 -190 L120 190 C120 214 106 226 84 226 L-84 226 C-106 226 -120 214 -120 190Z', '#F6EEFF', 14); P('M-26 -140 C-26 -160 26 -160 26 -140 L26 140 C26 160 -26 160 -26 140Z', '#3A2A5E', 11);
      const a = lerp(62, -62, u), on = u > .5; C(-78, -170, 20, on ? '#5ED08A' : '#5A4488', 9); C(78, -170, 20, on ? '#5A4488' : '#FF5D6C', 9);
      const hy = Math.sin(a * Math.PI / 180) * 150; tube(`M0 0 L0 ${hy}`, '#C9B8EC', 28, 11); C(0, hy, 46, on ? '#5ED08A' : '#FF5D6C', 13); C(-14, hy - 16, 10, 'rgba(255,255,255,.8)', 0);
    });
  }
  function bubble(x, y, w, h, tx, ty, o = {}) { // speech bubble with its tail at (tx, ty)
    const r = 46; const p = new Path2D(); p.roundRect(x - w / 2, y - h / 2, w, h, r); const a = Math.atan2(ty - y, tx - x), bx = clamp(tx, x - w / 2 + 70, x + w / 2 - 70), by = ty > y ? y + h / 2 : y - h / 2, dy = ty > y ? -8 : 8; const tail = new Path2D(`M${bx - 34} ${by + dy} L${tx} ${ty} L${bx + 34} ${by + dy}Z`);
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = K; ctx.stroke(tail); ctx.stroke(p); ctx.fillStyle = o.fill || '#fff'; ctx.fill(tail); ctx.fill(p); ctx.restore(); return a;
  }
  function cloud(x, y, w, h, o = {}) { // thought bubble
    const b = [[-.36, .1, .3], [-.2, -.26, .32], [.08, -.34, .34], [.32, -.14, .32], [.36, .16, .28], [.1, .3, .34], [-.16, .32, .32]], c = o.fill || '#fff';
    G(x, y, 0, 1, 1, () => { b.forEach(q => C(q[0] * w, q[1] * h, q[2] * h + 13, K, 0)); b.forEach(q => C(q[0] * w, q[1] * h, q[2] * h, c, 0)); C(0, 0, w * .4, c, 0, h * .4); }); (o.dots || []).forEach((q, i) => C(q[0], q[1], 26 - i * 8, c, 12));
  }
  function burst(x, y, r, n, c, rot = 0) { let d = ''; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * 6.2832, q = i % 2 ? r * .76 : r; d += (i ? 'L' : 'M') + (Math.cos(a) * q).toFixed(1) + ' ' + (Math.sin(a) * q).toFixed(1); } G(x, y, rot, 1, 1, () => P(d + 'Z', c, 14)); }
  // outlined word drawn in the world (short: numbers, one or two words). Uses html so Arabic joins stay clean.
  // a word that only repeats what the caption says right now is not drawn (owner, 25 Dec 2026: the texts got in each other's way);
  // numbers always stay, and `label: 1` keeps a name tag that points at somebody
  const norm = s => s.replace(/<[^>]*>/g, ' ').replace(/[ً-ْٰـ،,.!؟?…:«»"×{}]/g, ' ').replace(/\|[a-z]+/g, ' ').split(/\s+/).filter(Boolean);
  const dup = (txt, o) => { if (o.label || /\d|×/.test(txt)) return false; const t = window.__T || 0, D = window.CINE_DATA.lines, i = D.findIndex(l => t < l.end + .35), l = D[i < 0 ? D.length - 1 : i], h = new Set(l.words.flatMap(w => norm(w.w))), n = norm(txt); return n.length > 0 && n.every(w => h.has(w) || (w.length > 3 && [...h].some(k => k.includes(w)))); };
  const word = (x, y, txt, q, o = {}) => q <= 0 || dup(txt, o) ? '' : `<div style="position:absolute;left:${x}px;top:${y}px;translate:-50% -50%;direction:rtl;white-space:nowrap;font-weight:900;font-size:${o.size || 120}px;color:${o.c || '#FFD23E'};-webkit-text-stroke:${o.w || 24}px ${K};paint-order:stroke fill;transform:rotate(${o.rot || 0}deg) scale(${(o.k || 1) * E.spring(q, 15, .55)});${o.a !== undefined ? `opacity:${o.a};` : ''}">${txt}</div>`;
  const tag = (x, y, txt, q, o = {}) => q <= 0 || dup(txt, o) ? '' : `<div style="position:absolute;left:${x}px;top:${y}px;translate:-50% -50%;direction:rtl;white-space:nowrap;font-weight:800;font-size:${o.size || 46}px;color:${o.c || '#fff'};background:${o.bg || K};padding:10px 30px 14px;border-radius:24px;border:8px solid ${K};transform:rotate(${o.rot || 0}deg) scale(${E.spring(q, 15, .6)})">${txt}</div>`;

  // ---- the set: a rendered still under a camera. cam = {x, y, z} in 1080x1920 picture units
  function set(name, cam = { x: 540, y: 960, z: 1 }) {
    const im = window.CINE_IMG[name], z = Math.max(1, cam.z), x = clamp(cam.x, 540 / z, W - 540 / z), y = clamp(cam.y, 960 / z, H - 960 / z);
    ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-x, -y); ctx.drawImage(im, 0, 0, W, H); return { x, y, z, at: (px, py) => [W / 2 + (px - x) * z, H / 2 + (py - y) * z] };
  }
  // a piece of the set drawn again over the characters (table edge, console), inside a path in picture units
  function over(name, d) { const p = typeof d === 'string' ? p2(d) : d; ctx.save(); ctx.clip(p); ctx.drawImage(window.CINE_IMG[name], 0, 0, W, H); ctx.restore(); }
  const blink = (t, seed = 0) => { const u = (t + seed) % 3.1; return u < .14 ? Math.abs(u - .07) / .07 : 1; };
  const shake = (t, a) => [Math.sin(t * 61) * a, Math.cos(t * 53) * a];
  const pop = (lt, at, w = 15, z = .55) => E.spring(lt - at, w, z);
  const ease = (lt, a, b, f = E.inout) => f(clamp((lt - a) / (b - a)));
  function legs(x, y, s, o = {}) { // sitting legs, drawn after person() at the same x, y, s
    const c = o.c || '#3B4C78', b = 'M-70 392 C-104 440 -106 500 -100 640', d = 'M70 392 C104 440 106 500 100 640';
    G(x, y, 0, s, s, () => { [b, d].forEach(q => L(q, 142)); [b, d].forEach(q => L(q, 116, c)); [-1, 1].forEach(k => P(`M${k * 100 - 52} 636 L${k * 100 + 52} 636 L${k * 100 + 60} 690 C${k * 100 + 60} 720 ${k * 100 - 60} 720 ${k * 100 - 60} 690Z`, '#fff', 13)); L('M0 420 L0 456', 11); });
  }
  function air(pts, t, c, n = 5, w = 16) { // moving air: outlined dashes that travel along a cubic [x0,y0,x1,y1,x2,y2,x3,y3]
    const f = u => { const v = 1 - u, q = i => v * v * v * pts[i] + 3 * v * v * u * pts[i + 2] + 3 * v * u * u * pts[i + 4] + u * u * u * pts[i + 6]; return [q(0), q(1)]; };
    for (let pass = 0; pass < 2; pass++) for (let k = 0; k < n; k++) { const u = (t * .8 + k / n) % 1, e = Math.min(1, u + .1), a = f(u), m = f((u + e) / 2), b = f(e), al = Math.min(1, Math.sin(u * Math.PI) * 2.2); ctx.save(); ctx.globalAlpha *= al; L(`M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${b[0]} ${b[1]}`, pass ? w : w + 16, pass ? c : K); ctx.restore(); }
  }
  const kreti = (x, y, w, r = 0) => G(x, y, r, 1, 1, () => ctx.drawImage(window.KRETI_IMG, -w / 2, -w / 2, w, w));
  // the front of the stage's podium: draw people first, then S.over('stage', S.PODIUM), so they stand behind it
  const PODIUM = 'M74 1412 A466 112 0 0 1 1006 1412 L1006 1930 L74 1930Z M172 1368 A368 84 0 0 1 908 1368 L908 1500 L172 1500Z';
  // ---- added 25 Dec 2026 for the second week
  function bite(x, y, s, t, o = {}) { // a piece of kubba (a fried rice-and-meat bite): the thing that goes down the wrong way
    G(x, y, (o.rot || 0) + wob(t, .8, o.ph || 0) * 4, s, s * (o.squash || 1), () => { const d = 'M-130 0 C-130 -70 -70 -104 0 -104 C70 -104 130 -70 130 0 C130 70 70 104 0 104 C-70 104 -130 70 -130 0Z';
      fill(d, o.c || '#C8782E'); ctx.save(); ctx.clip(p2(d)); C(30, 80, 150, 'rgba(90,40,10,.3)', 0, 70); C(-50, -56, 34, 'rgba(255,230,180,.55)', 0, 18); [[-70, 30], [40, -40], [80, 40], [-20, 60], [-90, -30]].forEach(q => C(q[0], q[1], 9, '#9A5420', 0)); ctx.restore(); L(d, 13); G(0, -8, 0, .9, .9, () => face(Object.assign({ lid: o.c || '#C8782E', mouth: 'grin' }, o.face || {}))); });
  }
  function germ(x, y, s, t, o = {}) { // a small green microbe
    const c = o.col || '#7DCB4E', n = 9; const path = new Path2D(), q = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, r = 92 + 9 * Math.sin(t * 5 + i * 2.1 + (o.ph || 0)); q.push([Math.cos(a) * r, Math.sin(a) * r]); }
    q.forEach((v, i) => { const w = q[(i + 1) % n], l = q[n - 1]; if (!i) path.moveTo((l[0] + v[0]) / 2, (l[1] + v[1]) / 2); path.quadraticCurveTo(v[0] * 1.08, v[1] * 1.08, (v[0] + w[0]) / 2, (v[1] + w[1]) / 2); }); path.closePath();
    G(x, y, (o.rot || 0) + wob(t, .9, o.ph || 0) * 5, s, s, () => { for (let i = 0; i < n; i++) { const a = (i + .5) / n * 6.2832; L(`M${Math.cos(a) * 80} ${Math.sin(a) * 80} L${Math.cos(a) * 118} ${Math.sin(a) * 118}`, 24); L(`M${Math.cos(a) * 80} ${Math.sin(a) * 80} L${Math.cos(a) * 118} ${Math.sin(a) * 118}`, 9, c); C(Math.cos(a) * 122, Math.sin(a) * 122, 12, c, 8); }
      fill(path, c); ctx.save(); ctx.clip(path); C(20, 70, 110, 'rgba(20,40,20,.26)', 0, 60); C(-34, -48, 26, 'rgba(255,255,255,.5)', 0, 15); ctx.restore(); L(path, 12); face(Object.assign({ lid: c, mouth: 'smile' }, o.face || {})); });
  }
  function chicken(x, y, s, o = {}) { // a whole raw (or cooked: o.done 0..1) chicken
    const mix = (a, b, u) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join(''), u = o.done || 0, c = mix('#FBD9C0', '#D9853B', u), d = mix('#EFB595', '#B4601F', u);
    G(x, y, o.rot || 0, s, s, () => {
      P('M150 -40 C210 -70 246 -96 262 -92 C290 -108 306 -80 288 -66 C304 -52 284 -30 266 -44 C240 -30 210 0 176 22Z', c, 13); C(276, -72, 15, '#FFF8EC', 9);
      P('M-196 20 C-206 -90 -110 -150 10 -142 C120 -136 206 -80 202 6 C200 90 110 116 0 116 C-110 116 -190 96 -196 20Z', c, 14); fill('M-184 40 C-120 90 100 100 190 34 C176 96 90 108 0 108 C-100 108 -172 92 -184 40Z', d, .8);
      P('M60 70 C90 10 170 -10 210 20 C250 44 330 40 344 28 C368 16 384 44 364 56 C380 74 350 88 336 74 C300 84 240 108 190 112 C130 118 70 112 60 70Z', c, 13); C(358, 54, 16, '#FFF8EC', 9);
      P('M-120 6 C-150 40 -140 84 -96 86 C-50 90 -10 70 6 34', c, 12); L('M-90 -100 C-50 -118 0 -120 40 -112', 11, 'rgba(255,255,255,.6)');
      if (o.face) G(-60, -34, 0, .9, .9, () => face(Object.assign({ lid: c }, o.face)));
    });
  }
  function phone(x, y, s, t, o = {}) { // a phone with a face on its screen
    const l = o.l || [-190, 90], r = o.r || [190, 90], wk = o.walk ? wob(t, 2) * 24 : 0;
    G(x, y, o.rot || 0, s, s, () => {
      if (o.limbs !== false) { limb(`M-56 220 L${-60 + wk} 300`, '#5A6478', 24); limb(`M56 220 L${60 - wk} 300`, '#5A6478', 24); C(-70 + wk, 308, 40, '#8A55E6', 11, 22); C(70 - wk, 308, 40, '#8A55E6', 11, 22); [l, r].forEach((h, i) => { const k = i ? 1 : -1; limb(`M${k * 116} 30 C${k * 170} 60 ${h[0] - k * 10} ${h[1] + 50} ${h[0]} ${h[1]}`, '#5A6478', 24); C(h[0], h[1], 26, '#C9D3DE', 11); }); }
      const b = new Path2D(); b.roundRect(-134, -236, 268, 472, 44); fill(b, '#39435C'); L(b, 15); const sc = new Path2D(); sc.roundRect(-108, -208, 216, 416, 24); fill(sc, o.off ? '#1B2030' : o.scr || '#6FC8F5'); L(sc, 9); ctx.save(); ctx.clip(sc); if (!o.off) fill('M-108 60 C-40 20 40 100 108 50 L108 208 L-108 208Z', 'rgba(255,255,255,.22)'); fill('M-108 -208 L10 -208 L-60 208 L-108 208Z', 'rgba(255,255,255,.12)'); ctx.restore();
      C(0, -186, 9, K, 0); P('M-34 226 L34 226 L34 246 L-34 246Z', '#C9D3DE', 9); G(0, -36, 0, 1.35, 1.35, () => face(Object.assign({ lid: o.off ? '#1B2030' : o.scr || '#6FC8F5' }, o.off ? { open: 0, mouth: 'flat', brows: false } : {}, o.face || {})));
      if (o.wet) for (let k = 0; k < 6; k++) { const u = (t * .7 + k / 6) % 1; G([-96, 70, -30, 104, -120, 24][k], -200 + u * 430, 0, .5, .5, () => { ctx.globalAlpha *= Math.min(1, (1 - u) * 3); P('M0 -46 C-28 0 -22 28 0 28 C24 28 26 0 0 -46Z', '#8FD8FF', 14); }); }
    });
  }
  function bullet(x, y, s, t, o = {}) { // the falling bullet (only the metal head), nose towards rot 0 = up
    G(x, y, o.rot || 0, s, s, () => { if (o.trail) { const g = ctx.createLinearGradient(0, 60, 0, 60 + o.trail); g.addColorStop(0, 'rgba(255,220,140,.85)'); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-58, 90); ctx.lineTo(58, 90); ctx.lineTo(12, 60 + o.trail); ctx.lineTo(-12, 60 + o.trail); ctx.fill(); }
      P('M0 -170 C46 -110 74 -40 74 30 L74 104 L-74 104 L-74 30 C-74 -40 -46 -110 0 -170Z', '#D98A3E', 14); fill('M20 -128 C48 -80 66 -30 66 30 L66 96 L26 96 C40 20 40 -60 20 -128Z', '#A85F20'); fill('M-22 -110 C-44 -70 -54 -30 -56 10 C-44 -20 -34 -60 -22 -110Z', '#FFC98A'); L('M-70 62 L70 62', 9); G(0, 8, o.faceRot || 0, .72, .72, () => face(Object.assign({ lid: '#D98A3E' }, o.face || {}))); });
  }
  function engine(x, y, s, t, o = {}) { // a car engine: red cover, grey block, a belt fan; o.heat 0..1 glows, o.off sleeps
    const h = o.heat || 0, j = o.off ? 0 : Math.sin(t * 38) * 2.4;
    G(x + j, y, o.rot || 0, s, s, () => {
      if (h) { ctx.save(); const g = ctx.createRadialGradient(0, 0, 80, 0, 0, 380); g.addColorStop(0, `rgba(255,120,40,${.6 * h})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 800, 800); ctx.restore(); }
      P('M-196 -70 L196 -70 L216 40 L176 190 L-176 190 L-216 40Z', '#9AA8B8', 15); fill('M60 -62 L190 -62 L208 40 L170 182 L30 182Z', '#7B899B'); P('M-176 -176 L176 -176 C196 -176 204 -162 204 -146 L204 -70 L-204 -70 L-204 -146 C-204 -162 -196 -176 -176 -176Z', h > .5 ? '#FF6B3D' : '#D8483E', 14); [-120, -40, 40, 120].forEach(k => { P(`M${k - 20} -176 L${k - 16} -214 L${k + 16} -214 L${k + 20} -176Z`, '#C9D3DE', 11); L(`M${k} -214 L${k} -236`, 13); });
      L('M-184 -128 L184 -128', 9, 'rgba(255,255,255,.35)'); G(0, 40, 0, 1.35, 1.35, () => face(Object.assign({ lid: '#9AA8B8' }, o.off ? { open: 0, mouth: 'flat', brows: false } : {}, o.face || {})));
      C(-214, 90, 62, '#39435C', 13); for (let k = 0; k < 4; k++) G(-214, 90, (o.off ? 20 : t * 700) + k * 90, 1, 1, () => C(28, 0, 24, '#C9D3DE', 8, 12)); C(-214, 90, 13, '#FFC83E', 8); C(170, 170, 18, '#C8503E', 9);
    });
  }
  function drop(x, y, s, t, o = {}) { // a water drop; o.hot 0..1 carries heat
    const h = o.hot || 0; G(x, y, (o.rot || 0) + wob(t, 1, o.ph || 0) * 4, s, s, () => { P('M0 -150 C-24 -96 -96 -46 -92 22 C-90 74 -46 98 0 98 C46 98 90 74 92 22 C96 -46 24 -96 0 -150Z', h > .5 ? '#FF9A4A' : '#5FC3F5', 12); fill('M-84 26 C-82 68 -44 90 0 90 C44 90 82 68 84 26 C50 60 -40 62 -84 26Z', h > .5 ? '#E8702A' : '#3E9ED8'); fill('M-8 -92 C-34 -62 -60 -40 -66 -10 C-48 -34 -24 -52 -8 -92Z', 'rgba(255,255,255,.7)'); G(0, 10, 0, .9, .9, () => face(Object.assign({ brows: false, lid: h > .5 ? '#FF9A4A' : '#5FC3F5' }, o.face || {}))); });
  }
  function thermo(x, y, s, v, o = {}) { // a standing thermometer, v 0..1
    const c = o.c || (v > .5 ? '#FF5D4A' : '#5AC8FF'); G(x, y, o.rot || 0, s, s, () => { P('M-38 -230 C-38 -280 38 -280 38 -230 L38 100 C80 130 76 220 0 220 C-76 220 -80 130 -38 100Z', '#fff', 14); C(0, 156, 44, c, 0); const h = 40 + v * 270; ctx.lineCap = 'round'; L(`M0 150 L0 ${100 - h + 30}`, 34, c); for (let k = 0; k < 6; k++) L(`M38 ${-200 + k * 52} L14 ${-200 + k * 52}`, 8); });
  }
  function firework(x, y, r, u, c) { if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - Math.pow(u, 3); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.2832, q = E.out(u), i = r * q * .45, e = r * q; L(`M${x + Math.cos(a) * i} ${y + Math.sin(a) * i + 40 * u * u} L${x + Math.cos(a) * e} ${y + Math.sin(a) * e + 60 * u * u}`, 14 * (1 - u) + 3, c); } ctx.restore(); }
  function behind(fn, dy = 0) { ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, 1500, 1660); ctx.clip(); fn(); ctx.restore(); over('stage', PODIUM); } // people standing behind the stage's podium
  // the man in the bed of the 'bed' set, seen from above; h: head options, o: l, r, rate, hold
  function inBed(t, h, o = {}) {
    const br = wob(t, o.rate || .3) * 6, l = Object.assign({ x: -300, y: 330, r: 172, pose: 'open', over: 1, el: .8 }, o.l), r = Object.assign({ x: 300, y: 330, r: -172, pose: 'open', over: 1, el: .8 }, o.r), B = '#3FA7A0', y = 170 + br, bl = `M-484 ${y + 20} C-300 ${y - 20} 300 ${y - 20} 484 ${y + 20} L500 1010 C300 1040 -300 1040 -500 1010Z`;
    soft(540, 700, 230, 200, .28); person(540, 800, .62, { l, r, head: Object.assign({ hair: 'messy' }, h), hr: o.hr || 0, mid() { P(bl, B, 20); ctx.save(); ctx.clip(p2(bl)); for (let k = 0; k < 5; k++) fill(`M-520 ${430 + k * 130} C-200 ${400 + k * 130} 200 ${400 + k * 130} 520 ${430 + k * 130} L520 ${470 + k * 130} C200 ${440 + k * 130} -200 ${440 + k * 130} -520 ${470 + k * 130}Z`, '#2C7F7C', .55); ctx.restore(); L(bl, 20); P(`M-492 ${y + 14} C-300 ${y - 34} 300 ${y - 34} 492 ${y + 14} L488 ${y + 104} C300 ${y + 60} -300 ${y + 60} -488 ${y + 104}Z`, '#F4F0FF', 18); if (o.hold) o.hold(); } });
  }
  const tint = (c) => { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = c; ctx.fillRect(-300, -300, 1800, 2600); ctx.restore(); };
  const pt = (c, x, y) => [540 + (x - c.x) * c.z, 960 + (y - c.y) * c.z]; // picture point -> screen point, for words and tags (c = what set() returned)
  const COUNTER = 'M-10 1232 L1090 1232 L1090 1930 L-10 1930Z', BAY = 'M-10 1186 L1090 1186 L1090 1930 L-10 1930Z'; // the counter of hospital, shop, room, lab, cafe, class, patio; the front of the car of 'garage'
  // the end: only the handle, on one plate (the voice and the caption already say the name)
  const brand = q => tag(540, 1660, `<span style="direction:ltr;display:inline-flex;align-items:center;gap:22px"><img src="${window.KRETI_SRC}" style="width:84px;height:84px">@creativia.sci</span>`, q, { size: 66, c: '#fff', bg: '#5B2FB0' });
  // ---- a real grip (owner, 25 Dec 2026: "the hand comes out in front of the gun, it must be behind it"): the palm is BEHIND the thing,
  // the thing is in front of the palm, and only the finger tips come over its upper edge, with the thumb on the near side.
  // Hand units: the handle lies flat through (0, 0), about 76 thick; the wrist is at the bottom (0, 78).
  const finger = (d, w = 32) => { L(d, w + 22); L(d, w, HANDS.skin); };
  const wrapBack = () => P('M-27 60 C-58 50 -74 24 -72 -8 C-72 -44 -54 -62 -20 -62 L62 -62 C88 -60 94 -30 88 0 C82 34 58 52 27 60Z', HANDS.skin, 12);
  const wrapFront = (n = 3) => { for (let k = n - 1; k >= 0; k--) finger(`M${10 + k * 35} -50 C${12 + k * 35} -34 ${10 + k * 35} -16 ${6 + k * 35} -4`); finger('M-22 50 C-48 40 -60 22 -52 0', 30); };
  HANDS.wrap = () => {}; HANDS.gun = () => {};
  function grab(x, y, r, thing, o = {}) { HANDS.skin = o.skin || SK; const s = o.s || 1, f = o.flip || 1; G(x, y, r, s * f, s, () => { wrapBack(); P('M-36 52 C-18 44 18 44 36 52 L35 78 C16 71 -16 71 -35 78Z', o.cuffC || PUS, 12); }); thing(); HANDS.skin = o.skin || SK; G(x, y, r, s * f, s, () => wrapFront(o.n)); }
  // something flat that faces us (a phone, a book, a card): the hand is behind it, and only tips show on its edges.
  // wrist [x, y, r]; tips: [[x, y, angle]] on the far edge, thumb: [x, y, angle] on the near edge; the arm's pose is 'wrap' at the same x, y, r
  function behindHold(w, thing, tips, thumb, o = {}) { const tip = (q, wd) => G(q[0], q[1], q[2], 1, 1, () => finger('M22 0 L-16 0', wd)); HANDS.skin = o.skin || SK;
    G(w[0], w[1], w[2], 1, 1, () => { P('M-30 58 C-52 40 -58 0 -54 -60 L54 -60 C58 0 52 40 30 58Z', HANDS.skin, 12); P('M-36 52 C-18 44 18 44 36 52 L35 78 C16 71 -16 71 -35 78Z', o.cuffC || PUS, 12); }); thing(); HANDS.skin = o.skin || SK; tips.forEach(q => tip(q, 28)); if (thumb) tip(thumb, 32); }
  function gun(x, y, r = 0, o = {}) { // the pistol, barrel to the sky, in his fist; call it in person({after}) with the arm's pose 'gun'
    const f = o.flash || 0; HANDS.skin = o.skin || SK;
    G(x, y, r, 1, 1, () => {
      wrapBack(); P('M-36 52 C-18 44 18 44 36 52 L35 78 C16 71 -16 71 -35 78Z', o.cuffC || PUS, 12);
      finger('M34 -66 C14 -74 -8 -74 -24 -66', 26); // the first finger, on the trigger
      L('M-46 -40 L-46 -104 M-46 -104 C-6 -112 22 -92 20 -44', 25); L('M-46 -104 C-6 -112 22 -92 20 -44', 9, '#5B6480'); // trigger guard
      P('M-52 -36 L104 -44 C118 -44 124 -36 124 -24 L122 30 C122 42 114 48 102 46 L-52 34Z', '#5A3A2A', 13); L('M96 -30 L94 32', 8, '#3E261A'); // the handle, through the hand
      P('M-122 -262 C-122 -276 -52 -276 -52 -262 L-48 44 C-48 60 -122 60 -122 44Z', '#4A5168', 14); fill('M-78 -262 L-62 -262 L-58 46 L-78 48Z', '#343A4E'); L('M-110 -4 L-66 -4 M-110 16 L-66 16 M-110 -24 L-66 -24', 8, '#2B3042'); P('M-104 -270 L-74 -270 L-76 -292 L-102 -292Z', '#2B3042', 10); L('M-108 -240 L-108 -70', 9, '#7A84A0');
      wrapFront(3);
      if (f > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, f * 1.6); const k = .7 + .5 * (1 - f); G(-89, -350, 0, k, k, () => { P('M0 -120 L26 -46 L92 -78 L54 -10 L112 30 L38 34 L0 64 L-38 34 L-112 30 L-54 -10 L-92 -78 L-26 -46Z', '#FFD23E', 13); C(0, 0, 32, '#FFF8E0', 0); }); ctx.restore(); }
    });
  }
  // the man who fires into the air: cap, stubble, scar, gold tooth and gold chain
  const thug = (x, y, s, o = {}) => person(x, y, s, Object.assign({ shirt: '#3A3F55', shirtS: '#262A3C', collar: false, h: 900 }, o, { front() { P('M-70 0 C-44 50 44 50 70 0 L54 -10 L-54 -10Z', o.skin || '#D9A070', 12); L('M-92 14 C-60 120 60 120 92 14', 26); L('M-92 14 C-60 120 60 120 92 14', 11, '#FFC83E'); C(0, 104, 26, '#FFC83E', 11); if (o.front) o.front(); }, skin: '#D9A070', skinS: '#B87C4E', head: Object.assign({ hair: 'cap', stubble: 1, scar: 1, browA: -1.1, mouth: 'evil', hairC: '#23232F' }, o.head) }));
  // ---- 25 Dec 2026, "skin cannot feel water"
  function roach(x, y, s, t, o = {}) { // a cockroach standing up; o.a: the two antenna tips (local), o.glow 0..1 lights them, o.l / o.r: arm ends
    const B = '#8A4A22', D = '#5E2E14', Y = '#C98242', g = o.glow || 0, a = o.a || [[-150 + wob(t, 1.1) * 14, -330], [150 + wob(t, 1.3, 1) * 14, -330]], l = o.l || [-150, 30], r = o.r || [150, 30];
    G(x, y, (o.rot || 0) + wob(t, .8) * 1.5, s * (o.flip ? -1 : 1), s, () => {
      [[-1, 60], [1, 60], [-1, 104], [1, 104]].forEach((q, i) => { const w = wob(t, 1.6, i) * 6; limb(`M${q[0] * 84} ${q[1]} C${q[0] * 130} ${q[1] - 20} ${q[0] * 150} ${q[1] + 30} ${q[0] * (138 + w)} ${q[1] + 62}`, D, 13); });
      P('M-104 -20 C-126 90 -84 206 0 214 C84 206 126 90 104 -20Z', B, 14); P('M-62 0 C-78 90 -50 172 0 180 C50 172 78 90 62 0Z', Y, 10); L('M-66 44 C-30 56 30 56 66 44 M-66 86 C-30 98 30 98 66 86 M-54 128 C-26 138 26 138 54 128', 8, D);
      [l, r].forEach((h, i) => { const q = i ? 1 : -1; limb(`M${q * 84} 14 C${q * 130} 30 ${h[0]} ${h[1] + 44} ${h[0]} ${h[1]}`, D, 15); C(h[0], h[1], 18, Y, 9); });
      const an = [`M-42 -150 C-60 -240 ${a[0][0] + 30} ${a[0][1] - 60} ${a[0][0]} ${a[0][1]}`, `M42 -150 C60 -240 ${a[1][0] - 30} ${a[1][1] - 60} ${a[1][0]} ${a[1][1]}`]; an.forEach(d => L(d, 25)); an.forEach(d => L(d, 9, g > .3 ? '#7FF0E0' : Y)); if (g) a.forEach(q => { ctx.save(); ctx.globalAlpha *= g; C(q[0], q[1], 17, '#7FF0E0', 8); ctx.restore(); });
      P('M-116 -70 C-116 -150 -66 -178 0 -178 C66 -178 116 -150 116 -70 C116 -4 66 16 0 16 C-66 16 -116 -4 -116 -70Z', B, 14); ctx.save(); ctx.globalAlpha *= .6; fill('M-90 -110 C-70 -150 -30 -162 10 -160 C-20 -146 -60 -132 -78 -96Z', '#C88A5A'); ctx.restore(); G(0, -84, 0, 1.12, 1.12, () => face(Object.assign({ lid: B }, o.face || {})));
    });
  }
  // the four senses of the skin: heat, cold, pressure, pain; each about 200 wide, with a face
  const SENSE = {
    heat: t => { const w = wob(t, 2) * 8; P(`M${w} -132 C22 -84 88 -56 90 22 C90 84 46 104 0 104 C-46 104 -90 84 -90 22 C-90 -20 -62 -38 -58 -84 C-36 -76 -24 -62 -20 -46 C-10 -70 -14 -104 ${w} -132Z`, '#FF7A2E', 12); fill('M4 -40 C16 -10 56 0 56 44 C56 80 28 92 0 92 C-28 92 -56 80 -56 44 C-56 10 -10 0 4 -40Z', '#FFC23E'); return '#FFC23E'; },
    cold: () => { P('M-86 -76 C-86 -92 -78 -98 -62 -98 L62 -98 C78 -98 86 -92 86 -76 L86 76 C86 92 78 98 62 98 L-62 98 C-78 98 -86 92 -86 76Z', '#8FE0FF', 12); fill('M30 -90 L78 -90 L78 86 L-70 90 C10 70 40 10 30 -90Z', '#4FB4EC'); fill('M-72 -82 L-30 -86 L-66 -30Z', 'rgba(255,255,255,.9)'); return '#8FE0FF'; },
    press: () => { L('M-34 -78 C-40 -136 40 -136 34 -78', 38); L('M-34 -78 C-40 -136 40 -136 34 -78', 14, '#C9D3DE'); P('M-62 -80 L62 -80 L98 98 L-98 98Z', '#7F8CA6', 12); fill('M24 -72 L56 -72 L88 90 L30 90Z', '#5E6A86'); return '#7F8CA6'; },
    pain: t => { G(0, 0, wob(t, 6) * 2, 1, 1, () => { P('M20 -134 L-92 14 L-26 14 L-48 112 L88 -32 L24 -32 L60 -134Z', '#FFD23E', 13); fill('M44 -126 L10 -26 L70 -26 L-30 84 L-8 4 L-60 4Z', '#F0A83A', .45); }); return '#FFD23E'; } };
  function sense(k, x, y, s, t, o = {}) { G(x, y, (o.rot || 0) + wob(t, 1, x) * 2, s, s, () => { const c = SENSE[k](t); G(k === 'pain' ? -2 : 0, k === 'pain' ? -18 : 4, 0, k === 'pain' ? .72 : .88, k === 'pain' ? .72 : .88, () => face(Object.assign({ lid: c, brows: false }, o.face || {}))); }); }
  const ltr = s => `<span style="direction:ltr;display:inline-block">${s}</span>`;
  CINE.S2 = { bite, roach, sense, COUNTER, BAY, behindHold, grab, gun, thug, germ, chicken, phone, bullet, engine, drop, thermo, firework, behind, inBed, tint, pt, brand, ltr, yawn: 0, PODIUM, legs, air, kreti, K, SK, SKS, PU, PUS, G, P, L, C, tube, limb, fill, soft, wob, hand, head, person, brain, shade, iron, thief, dog, istikan, plate, lemon, clock, lever, bubble, cloud, burst, word, tag, set, over, blink, shake, pop, ease, face };
})();
