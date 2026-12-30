(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L, C, K } = S;
  const A = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, at(v)]));
  const T = A({ touch: 'L0:الجدر', fast: 'L0:بسرعة', think: 'L0:وعبالك', L1: 'L1', L2: 'L2', burn: 'L2:دتنحرك', L3: 'L3', paste: 'L3:معجون', cool: 'L3:ببرودة', L4: 'L4', cover: 'L4:تغطي', heat: 'L4:والحرارة', L5: 'L5', ice: 'L5:ثلج', worse: 'L5:أسوأ', L6: 'L6', tapOn: 'L6:خلي', min: 'L6:20', L7: 'L7', bored: 'L7:وتمل', L8: 'L8', ring: 'L8:خاتم', off: 'L8:انزعه', swell: 'L8:تورم', L9: 'L9', big: 'L9:أكبر', white: 'L9:أبيض', hosp: 'L9:للمستشفى', L10: 'L10', paste2: 'L10:المعجون', L11: 'L11', L12: 'L12', share: 'L12:دزلها', fol: 'L12:وتابعنا', end: 'L12:end' });
  const SINK = 'M-10 1226 L1090 1226 L1090 1930 L-10 1930Z', TABLE = 'M-10 1232 L1090 1232 L1090 1930 L-10 1930Z M62 1350 C62 1190 1010 1190 1010 1350 Z';
  const MUM = { hair: 'scarf', scarf: '#3F6FD8', stache: false };
  const mum = (x, y, s, o) => S.person(x, y, s, Object.assign({ h: 470, shirt: '#E8705A', shirtS: '#B84E3C', collar: false }, o, { head: Object.assign({}, MUM, o.head) }));
  // the burn on the hand, drawn in the hand's own frame (palm centre about 0, -20); k 0..1 how red, w 0..1 white centre, b 0..1 grows over the fingers
  function burn(k, w = 0, b = 0) { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, k); const r = 1 + b * .7;
    G(0, -24 - b * 26, 0, r, r, () => { P('M-40 -46 C-14 -66 30 -60 40 -30 C50 0 30 26 -2 26 C-38 26 -56 -12 -40 -46Z', '#F0604A', 6, '#B8362A'); fill2('M-24 -30 C-8 -42 18 -38 24 -18 C28 0 16 12 -2 12 C-24 12 -34 -10 -24 -30Z', '#FF9078'); if (w > 0) { ctx.globalAlpha *= w; P('M-18 -22 C-6 -32 14 -28 18 -14 C20 0 10 8 -2 8 C-18 8 -26 -8 -18 -22Z', '#FFF8F2', 5, '#D8C8C0'); } }); ctx.restore(); }
  const fill2 = (d, c) => S.fill(d, c);
  // a steel pot (جدر) on the counter, with a face; hot 0..1 makes its handles glow
  function pot(x, y, s, t, o = {}) {
    const h = o.hot || 0;
    G(x, y, 0, s, s, () => {
      for (let k = 0; k < 3; k++) { const u = (t * .5 + k / 3) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(u * 3.14) * .7; L(`M${-60 + k * 60} ${-120 - u * 110} c-22 -26 22 -42 0 -70`, 13, '#fff'); ctx.restore(); }
      [-1, 1].forEach(q => { if (h) { ctx.save(); ctx.globalAlpha *= h * .55; C(q * 190, -46, 24, '#FF7A3D', 0); ctx.restore(); } P(`M${q * 146} -66 C${q * 200} -76 ${q * 226} -42 ${q * 204} -24 L${q * 146} -24Z`, h > .3 ? '#FF8A4A' : '#7F8CA0', 12); });
      P('M-152 -80 L152 -80 L140 96 C134 118 -134 118 -140 96Z', '#B9C6D4', 14); S.fill('M60 -74 L150 -74 L138 94 C132 110 80 114 40 114 C70 60 74 0 60 -74Z', '#97A6B8'); L('M-118 -52 L-108 70', 12, 'rgba(255,255,255,.7)');
      P('M-172 -104 L172 -104 C180 -104 182 -78 172 -76 L-172 -76 C-182 -78 -180 -104 -172 -104Z', '#DDE5EE', 12);
      G(4, 16, 0, .95, .95, () => S.face(Object.assign({ lid: '#B9C6D4' }, o.face || {})));
    });
  }
  // the toothpaste tube, standing up, cap on top, with a face
  function paste(x, y, s, r, t, o = {}) {
    G(x, y, r, s, s, () => {
      if (o.legs) { S.limb('M-30 176 L-36 226', '#3F8FE8', 18); S.limb('M30 176 L36 226', '#3F8FE8', 18); C(-44, 232, 26, '#8A55E6', 9, 14); C(44, 232, 26, '#8A55E6', 9, 14); }
      P('M-30 -124 L30 -124 L26 -180 L-26 -180Z', '#3F8FE8', 11); P('M-66 -120 L66 -120 L76 150 L-76 150Z', '#F4FAFF', 13); S.fill('M24 -112 L60 -112 L68 144 L36 144Z', '#DCE8F4');
      P('M-70 -66 L70 -66 L72 -30 L-72 -30Z', '#3F8FE8', 0); L('M-70 -66 L70 -66 M-72 -30 L72 -30', 8, '#2F6FC8');
      P('M-86 146 L86 146 L86 180 L-86 180Z', '#DCE8F4', 11); L('M-60 156 L-60 170 M-30 156 L-30 170 M0 156 L0 170 M30 156 L30 170 M60 156 L60 170', 6, '#B8C8DC');
      G(0, 54, 0, .82, .82, () => S.face(Object.assign({ lid: '#F4FAFF' }, o.face || {})));
    });
  }
  // a toothbrush standing up: bristles on top facing left
  function brush(x, y, s, r, blob) { G(x, y, r, s, s, () => { P('M-16 -60 L16 -60 L14 230 C14 246 -14 246 -14 230Z', '#5AC8D8', 11); P('M-20 -190 L20 -190 L16 -56 L-16 -56Z', '#5AC8D8', 11); P('M-24 -186 L-62 -186 L-62 -96 L-24 -96Z', '#FFFFFF', 10); L('M-36 -180 L-36 -102 M-50 -180 L-50 -102', 5, '#CFE4F0'); if (blob) { const b = Math.min(1, blob); G(-60, -200, 0, b, b, () => { P('M-40 0 C-40 -36 40 -36 40 0 C40 26 -40 26 -40 0Z', '#F4FAFF', 9); L('M-30 -6 C-10 -16 10 -16 30 -6', 8, '#3F8FE8'); }); } }); }
  const sparks = (x, y, t, q, c = '#BFF0FF') => { if (q <= 0) return; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + t * .8, r = 70 + 18 * Math.sin(t * 3 + k); G(x + Math.cos(a) * r, y + Math.sin(a) * r, t * 90 + k * 30, .5 * q, .5 * q, () => P('M0 -30 L8 -8 L30 0 L8 8 L0 30 L-8 8 L-30 0 L-8 -8Z', c, 8)); } };
  function tap(t, on) { S.tube('M706 1262 L706 1060 C706 950 560 950 560 1040 L560 1070', '#C9D3DE', 34, 12); S.C(706, 1268, 46, '#C9D3DE', 12, 20); S.tube('M720 1120 L790 1096', '#C9D3DE', 18, 10); }
  function water(t, on) { if (on <= 0) return; const w = (18 + S.wob(t, 5) * 3) * on; ctx.save(); ctx.globalAlpha *= .82; P(`M${560 - w} 1078 L${560 + w} 1078 L${560 + w + 8} 1262 L${560 - w - 8} 1262Z`, '#8FD8FF', 10); L('M554 1092 L552 1250', 7, 'rgba(255,255,255,.85)'); ctx.restore(); for (let k = 0; k < 6; k++) { const u = (t * 1.6 + k / 6) % 1, a = -2.6 + k * .42; ctx.save(); ctx.globalAlpha *= (1 - u) * on; G(560 + Math.cos(a) * (30 + u * 110), 1196 + Math.sin(a) * (20 + u * 60) + u * u * 90, 0, .28, .28, () => P('M0 -46 C-28 0 -22 28 0 28 C24 28 26 0 0 -46Z', '#8FD8FF', 16)); ctx.restore(); } }

  const blobChar = (x, y, s, t, f) => G(x, y, S.wob(t, 1) * 2, s, s, () => { P('M-120 30 C-130 -40 -60 -80 0 -78 C70 -80 130 -40 120 30 C110 70 -110 70 -120 30Z', '#F4FAFF', 12); L('M-96 -10 C-40 -40 40 -40 96 -10', 12, '#3F8FE8'); G(0, 4, 0, .8, .8, () => S.face(Object.assign({ lid: '#F4FAFF' }, f))); });
  const ringAt = (x, y) => { ctx.lineWidth = 22; ctx.strokeStyle = K; ctx.beginPath(); ctx.ellipse(x, y, 24, 10, 0, 0, 7); ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#FFC83E'; ctx.stroke(); C(x - 8, y - 12, 8, '#FFF3B0', 5); };
  CINE.scenes = [
    // 1. the kitchen counter: the pot sits on a wooden board; he touches it, pulls his hand back, and thinks it is nothing
    { from: 0, draw(lt, t) {
      S.set('sink', camera([{ t: 0, x: 470, y: 1020, z: 1.08 }, { t: T.touch, x: 450, y: 1010, z: 1.1 }, { t: T.think, x: 480, y: 1010, z: 1.08 }, { t: at('L2'), x: 420, y: 1000, z: 1.12 }], t, E.inout));
      const reach = S.ease(t, 0, T.touch, E.inout), j = S.ease(t, T.touch + .05, T.touch + .3, E.out), smug = t > T.think - .1, wrong = t > T.L1 - .08, hurt = Math.max(0, 1 - (t - T.touch) * 1.5) * (t > T.touch ? 1 : 0);
      const sh = S.shake(t, 6 * hurt), hx = lerp(lerp(-160, -30, reach), -300, j), hy = lerp(lerp(470, 420, reach), 40, j) + sh[1], hr = lerp(165, -16, j);
      const head = t < T.touch ? { mouth: 'smile', look: [-.5, 1], brow: .2, open: S.blink(t) } : !smug ? { mouth: 'panic', brow: 1, browA: .8, look: [-1, -.2], open: 1.12 } : !wrong ? { mouth: 'smile', look: [-1, .1], brow: .5, browA: -.3, open: S.blink(t) } : { mouth: 'wavy', brow: 1, browA: 1, look: [-1, .1], open: 1.12, sweat: 1 };
      S.person(540 + sh[0], 905, .82, { h: 440, l: { x: hx, y: hy, r: hr, pose: 'open', over: 1 }, r: { x: 214, y: 560, r: -178 }, head, after() { if (t > T.touch) G(hx, hy, hr, 1, 1, () => burn(S.ease(t, T.touch, T.L1 + .6) * .9)); } });
      S.over('sink', SINK); S.soft(300, 1470, 230, 30, .4); P('M90 1438 L510 1438 L500 1470 L100 1470Z', '#B8763E', 11); L('M120 1450 L480 1450', 5, '#D89A5E');
      pot(300, 1318, 1.1, t, { hot: 1, face: t < T.touch ? { mouth: 'grin', look: [.8, -.6], open: S.blink(t, 1) } : { mouth: 'teeth', look: [.8, -.8], browA: -1, brows: true } });
      if (t > T.touch && t < T.touch + .5) S.burst(520, 1250, 80 * S.pop(t, T.touch), 9, '#FFD23E');
      if (wrong) S.sense('heat', 300, 890, .5 * Math.max(0, S.pop(t, T.L1 - .08)), t, { face: { mouth: 'teeth', browA: -1, brows: true, look: [1, 0] } });
      return '';
    } },
    // 2. inside the skin: the heat keeps going down
    { from: 'L2-0.05', enter: { type: 'zoom', x: 300, y: 900 }, draw(lt, t) {
      S.set('skin', camera([{ t: T.L2, x: 540, y: 900, z: 1.1 }, { t: T.burn, x: 540, y: 980, z: 1.14 }, { t: at('L3'), x: 540, y: 1060, z: 1.2 }], t, E.inout));
      const u = S.ease(t, T.L2, at('L3'), E.inout); ctx.save(); const g = ctx.createRadialGradient(540, 700 + u * 500, 40, 540, 700 + u * 500, 520); g.addColorStop(0, 'rgba(255,90,40,.5)'); g.addColorStop(1, 'rgba(255,90,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
      S.sense('heat', 540, lerp(640, 1290, u), .8, t, { rot: S.wob(t, 2) * 8, face: { mouth: 'teeth', browA: -1, brows: true, look: [0, 1] } });
      [[413, 1070, 0], [665, 1070, .25]].forEach((q, i) => { const p = Math.max(0, S.pop(t, T.burn - .1 + q[2])); if (p) S.sense('heat', q[0], q[1], .55 * p, t, { face: { mouth: 'grin', look: [i ? -.6 : .6, -.6], browA: -1, brows: true } }); });
      S.thermo(880, 1480, .62, .3 + .6 * u, { c: '#FF5D4A' });
      return '';
    } },
    // 3. the bathroom: his mother puts toothpaste on it, and it feels cool
    { from: 'L3-0.05', enter: { type: 'whipL' }, draw(lt, t) {
      S.set('basin', camera([{ t: T.L3, x: 540, y: 1040, z: 1.06 }, { t: T.paste, x: 500, y: 1040, z: 1.12 }, { t: at('L4'), x: 510, y: 1040, z: 1.1 }], t, E.inout));
      const pz = t > T.paste - .05, cool = t > T.cool - .1, sq = S.ease(t, T.paste - .25, T.paste + .1);
      S.person(290, 970, .82, { h: 450, l: { x: -214, y: 560, r: 178 }, r: { x: 262, y: 230, r: 84, pose: 'open', over: 1, el: .6 }, head: cool ? { mouth: 'smile', open: 0, squeeze: true, brow: .4 } : { mouth: 'sad', brow: .8, browA: .8, look: [1, .7], open: S.blink(t) },
        after() { G(262, 230, 84, 1, 1, () => { burn(.9); if (pz) { const b = Math.min(1, (t - T.paste + .05) * 4); G(4, -30, 0, b * .8, b * .8, () => { P('M-44 0 C-44 -34 44 -34 44 0 C44 26 -44 26 -44 0Z', '#F4FAFF', 8); L('M-30 -4 C-10 -16 10 -16 30 -4', 8, '#3F8FE8'); }); } }); } });
      mum(810, 970, .82, { h: 450, l: { x: -150, y: 120, r: -80, pose: 'hold', flip: -1, over: 1 }, r: { x: 214, y: 520, r: -178 }, mid() { S.hand(-150, 120, -80, 1, 'holdBack', -1, { cuff: false }); paste(-262, 112, .62, -62 - 10 * sq, t, { face: { mouth: pz ? 'grin' : 'smile', look: [-.6, 1], open: S.blink(t, 2) } }); }, head: { mouth: 'smile', brow: .6, look: [-1, .6], open: S.blink(t, 1) } });
      S.over('basin', S.COUNTER); S.soft(860, 1420, 90, 16, .3); P('M780 1400 C780 1370 940 1370 940 1400 C940 1424 780 1424 780 1400Z', '#FFFFFF', 10); P('M800 1384 C800 1360 920 1360 920 1384 C920 1400 800 1400 800 1384Z', '#7DE89A', 9);
      sparks(505, 1128, t, cool ? Math.max(0, S.pop(t, T.cool - .1)) : 0);
      return '';
    } },
    // 4. inside the skin again: the paste lies on top like a cool blanket, the heat is still under it
    { from: 'L4-0.05', enter: { type: 'morph' }, draw(lt, t) {
      S.set('skin', camera([{ t: T.L4, x: 540, y: 850, z: 1.1 }, { t: T.cover, x: 540, y: 850, z: 1.12 }, { t: T.heat, x: 540, y: 850, z: 1.17 }, { t: at('L5'), x: 540, y: 850, z: 1.19 }], t, E.inout));
      const b = S.ease(t, T.L4, T.cover + .2, E.out), hp = t > T.heat - .1, pl = .38 + (hp ? .14 * Math.sin(t * 9) : 0); ctx.save(); const g = ctx.createRadialGradient(540, 1200, 60, 540, 1200, 560); g.addColorStop(0, `rgba(255,90,40,${pl})`); g.addColorStop(1, 'rgba(255,90,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
      if (b > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080 * b, 1920); ctx.clip(); P('M-20 548 C140 520 300 540 460 526 C640 512 820 544 1100 522 L1100 640 L-20 640Z', '#F4FAFF', 12); L('M-20 584 C200 568 420 592 640 574 C820 560 960 586 1100 572', 12, '#5AC8F0'); L('M-20 612 C220 600 440 618 660 604 C840 594 960 612 1100 604', 8, '#BFE4F4'); ctx.restore(); }
      const cb = Math.max(0, S.pop(t, T.cover - .2)); if (cb) blobChar(540, 548, .62 * cb, t, { mouth: 'smile', open: 0, squeeze: true });
      [[413, 1070], [665, 1070], [540, 1475]].forEach((q, i) => { const up = hp ? Math.abs(S.wob(t, 2.2, i)) * 30 : 0; S.sense('heat', q[0], q[1] - (i === 2 ? 20 : 0) - up, (i === 2 ? .62 : .55), t, { rot: hp ? S.wob(t, 2.2, i) * 8 : 0, face: { mouth: i === 2 ? 'teeth' : 'grin', look: [0, -1], browA: -1, brows: true, open: S.blink(t, i) } }); });
      return '';
    } },
    // 5. the sitting room: ice on the burn makes it worse
    { from: 'L5-0.05', enter: { type: 'whipR' }, draw(lt, t) {
      S.set('dining', camera([{ t: T.L5, x: 540, y: 1040, z: 1.1 }, { t: T.ice, x: 500, y: 1050, z: 1.15 }, { t: T.worse, x: 480, y: 1050, z: 1.18 }, { t: at('L6'), x: 490, y: 1050, z: 1.16 }], t, E.inout));
      const ice = Math.max(0, S.pop(t, T.ice - .2)), bad = t > T.worse - .1, sh = bad ? S.shake(t, 3) : [0, 0], fr = S.ease(t, T.worse - .2, T.worse + .5);
      S.person(390 + sh[0], 965, .82, { h: 440, l: { x: -262, y: -40, r: -16, pose: 'open' }, r: { x: 214, y: 560, r: -178 }, head: bad ? { mouth: 'panic', brow: 1, browA: .9, look: [-.8, -.4], open: 1.12, sweat: 1 } : { mouth: 'smile', brow: .3, look: [-.8, -.4], open: S.blink(t) },
        after() { G(-262, -40, -16, 1, 1, () => { burn(.95); if (fr) { ctx.save(); ctx.globalAlpha *= fr; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28; L(`M${Math.cos(a) * 30} ${-24 + Math.sin(a) * 30} L${Math.cos(a) * 62} ${-24 + Math.sin(a) * 62} l${8 * Math.cos(a + 1)} ${8 * Math.sin(a + 1)}`, 7, '#8FE0FF'); } ctx.restore(); } }); if (ice) S.sense('cold', -262, -64, .5 * ice, t, { rot: -8, face: { mouth: bad ? 'teeth' : 'smile', browA: bad ? -1 : 0, brows: bad, look: [.6, .4] } }); } });
      mum(770, 965, .8, { h: 440, l: bad ? { x: -250, y: 10, r: -20, pose: 'open' } : { x: -262, y: 40, r: -24, pose: 'point' }, r: bad ? { x: 250, y: 10, r: 20, pose: 'open' } : { x: 214, y: 560, r: -178 }, head: bad ? { mouth: 'wavy', brow: 1, browA: .9, look: [-1, -.3], open: 1.1 } : { mouth: 'smile', brow: .5, look: [-1, -.3], open: S.blink(t, 1) } });
      S.over('dining', TABLE);
      if (bad) S.sense('pain', 150, 700, .42 * Math.max(0, S.pop(t, T.worse - .1)), t, { face: { mouth: 'teeth', browA: -1, brows: true } });
      return '';
    } },
    // 6. back at the kitchen sink: cool tap water for 20 minutes, then the ring comes off
    { from: 'L6-0.05', enter: { type: 'iris', x: 560, y: 1080 }, draw(lt, t) {
      S.set('sink', camera([{ t: T.L6, x: 540, y: 1040, z: 1.04 }, { t: T.min, x: 560, y: 1060, z: 1.07 }, { t: T.ring, x: 570, y: 1070, z: 1.08 }, { t: at('L9'), x: 560, y: 1060, z: 1.06 }], t, E.inout));
      const on = S.ease(t, T.tapOn - .1, T.tapOn + .25), bored = t > T.L7 && t < T.L8, g1 = S.ease(t, T.ring + .1, T.off - .05), g2 = S.ease(t, T.off + .05, T.off + .5), sw = S.ease(t, T.swell - .2, T.swell + .3);
      const RH = { x: 24, y: 236 }, ringL = [RH.x + 8, RH.y + 60], grabX = lerp(lerp(-214, ringL[0] - 6, g1), 320, g2), grabY = lerp(lerp(560, ringL[1] + 20, g1), 290, g2), hold = g1 > 0 && g2 < 1, inPlay = g1 > 0;
      S.person(540, 975, .82, { h: 440, r: { x: RH.x, y: RH.y, r: -172, pose: 'open', over: 1, s: 1 + .1 * sw }, l: inPlay ? { x: grabX, y: grabY, r: 160, pose: g2 >= 1 ? 'open' : 'grip', over: 1 } : { x: -214, y: 560, r: 178 },
        head: bored ? { mouth: 'flat', open: .5, look: [-.9, .8], brow: 0 } : { mouth: 'smile', look: [0, .9], brow: .3, open: S.blink(t) },
        after() { G(RH.x, RH.y, -172, 1 + .1 * sw, 1 + .1 * sw, () => { burn(.9 - .4 * on); if (g1 < 1) ringAt(-4, -62); }); if (g1 >= 1 && g2 < 1) ringAt(grabX, grabY + 30); } });
      S.over('sink', SINK); tap(t); { const w = (16 + S.wob(t, 5) * 3) * on; if (on > 0) { ctx.save(); ctx.globalAlpha *= .82; P(`M${560 - w} 1078 L${560 + w} 1078 L${560 + w + 4} 1150 L${560 - w - 4} 1150Z`, '#8FD8FF', 10); P(`M${552 - w * .6} 1214 L${552 + w * .6} 1214 L${552 + w * .6} 1262 L${552 - w * .6} 1262Z`, '#8FD8FF', 8); ctx.restore(); for (let k = 0; k < 6; k++) { const u = (t * 1.6 + k / 6) % 1, a = -2.8 + k * .5; ctx.save(); ctx.globalAlpha *= (1 - u) * on; G(560 + Math.cos(a) * (40 + u * 110), 1160 + Math.sin(a) * (20 + u * 50) + u * u * 90, 0, .26, .26, () => P('M0 -46 C-28 0 -22 28 0 28 C24 28 26 0 0 -46Z', '#8FD8FF', 16)); ctx.restore(); } } }
      if (g2 >= 1) { S.soft(810, 1300, 40, 8, .3); ringAt(810, 1290); }
      const ck = Math.max(0, S.pop(t, T.min - .25)); if (ck) S.clock(220, 1440, .66 * ck, 20 * S.ease(t, T.min, T.L8 - .2), { arc: true, hr: 12 });
      return '';
    } },
    // 7. the hospital: a burn bigger than the hand, or a white one, goes to the doctor
    { from: 'L9-0.05', enter: { type: 'cut' }, draw(lt, t) {
      const c = S.set('hospital', camera([{ t: T.L9, x: 540, y: 1000, z: 1.06 }, { t: T.big, x: 400, y: 960, z: 1.3 }, { t: T.white + .4, x: 400, y: 960, z: 1.34 }, { t: at('L10'), x: 520, y: 1000, z: 1.08 }], t, E.inout));
      const big = S.ease(t, T.big - .1, T.big + .4), wh = S.ease(t, T.white - .1, T.white + .3), go = t > T.hosp - .1;
      if (go) { const p = c.at(105, 720), a = .5 + .4 * Math.sin(t * 10); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(p[0], p[1], 20, p[0], p[1], 170); g.addColorStop(0, `rgba(255,80,90,${a})`); g.addColorStop(1, 'rgba(255,80,90,0)'); ctx.fillStyle = g; ctx.fillRect(p[0] - 180, p[1] - 180, 360, 360); ctx.restore(); }
      S.person(380, 925, .74, { h: 450, l: { x: -262, y: -30, r: -16, pose: 'open' }, r: { x: 214, y: 560, r: -178 }, head: { mouth: big ? 'wavy' : 'sad', brow: .9, browA: .9, look: [-.9, -.3], open: 1.05 },
        after() { if (big > 0) { ctx.save(); ctx.globalAlpha *= big * .85; S.hand(-262, -30, -16, 1, 'open', -1, { skin: '#F2765E', cuff: false }); ctx.restore(); } G(-262, -30, -16, 1, 1, () => burn(1 - big, 0, 0)); if (wh > 0) G(-262, -30, -16, 1, 1, () => { ctx.save(); ctx.globalAlpha *= wh; P('M-34 -50 C-8 -70 34 -60 38 -28 C42 6 18 24 -6 22 C-38 20 -52 -18 -34 -50Z', '#FFF6EE', 6, '#D8C0B8'); ctx.restore(); }); } });
      S.person(800, 925, .74, { h: 450, shirt: '#F4FAFF', shirtS: '#C9D8E8', l: { x: -262, y: 0, r: -28, pose: 'point' }, r: { x: 214, y: 560, r: -178 }, front() { L('M0 60 L0 420 M-60 0 L-30 120 L0 60 L30 120 L60 0', 11); }, head: { hair: 'curly', glasses: '#39435C', stache: false, mouth: go ? 'smile' : 'flat', brow: .5, look: [-1, -.2], open: S.blink(t) } });
      S.over('hospital', S.COUNTER);
      return '';
    } },
    // 8. the bathroom again: the toothpaste goes back to the toothbrush
    { from: 'L10-0.05', enter: { type: 'reveal', x: 540, y: 1100 }, draw(lt, t) {
      S.set('basin', camera([{ t: T.L10, x: 560, y: 1050, z: 1.12 }, { t: T.L11, x: 540, y: 1040, z: 1.08 }, { t: T.end + 1.2, x: 540, y: 1030, z: 1.05 }], t, E.inout));
      const hop = S.ease(t, T.paste2 - .45, T.paste2 + .35, E.inout), blob = t > T.paste2 ? (t - T.paste2) * 4 : 0, q = t > T.L11 - .1, sh = t > T.share - .2;
      S.person(270, 965, .82, { h: 450, l: { x: -214, y: 560, r: 178 }, r: q ? { x: 236, y: lerp(560, -150, S.ease(t, T.L11, T.L11 + .4, E.out)), r: 16, pose: 'point' } : { x: 214, y: 560, r: -178 }, head: { mouth: 'smile', look: q ? [0, 0] : [1, .3], brow: .5, open: S.blink(t) } });
      mum(810, 965, .82, { h: 450, l: { x: -250, y: 230, r: -90, pose: 'wrap', over: 1 }, r: { x: 214, y: 520, r: -178 }, after() { S.grab(-250, 230, -90, () => brush(-250, 150, 1.0, 0, blob), { cuffC: '#B84E3C' }); }, head: { mouth: sh ? 'grin' : 'smile', brow: .5, look: q ? [-.2, 0] : [-1, .4], open: S.blink(t, 1) } });
      S.over('basin', S.COUNTER);
      const k = Math.sin(hop * 3.14), px = lerp(420, 470, k), py = 1262 - k * 330; S.soft(420, 1392, 90, 16, .3 * (1 - k)); paste(px, py, .55, -k * 35, t, { legs: true, face: { mouth: k > .5 ? 'grin' : 'smile', look: [.8, -.6], open: S.blink(t, 3) } });
      return t > T.fol ? S.brand(t - T.fol) : '';
    } }
  ];
})();
