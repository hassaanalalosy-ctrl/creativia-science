(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L } = S, K = S.K;
  const T = Object.fromEntries(Object.entries({ dare: 'L0:تتحدى', L1: 'L1', close: 'L1:تغمض', L2: 'L2', half: 'L2:نص', see: 'L2:يشوفون', L3: 'L3', dog: 'L3:ممكن', L4: 'L4', word: 'L4:تثاؤب', L5: 'L5', ox: 'L5:أوكسجين', myth: 'L5:خرافة', L6: 'L6', cool: 'L6:يبرد', L7: 'L7', in: 'L7:بارد', out: 'L7:وحرارة', L8: 'L8', L9: 'L9', sec: 'L9:ثانية', share: 'L9:وشاركه', follow: 'L9:وتابعنا', end: 'L9:end' }).map(([k, v]) => [k, at(v)]));
  const yw = (t, a, d = 1.9) => { const u = (t - a) / d; return u <= 0 || u >= 1 ? 0 : u < .4 ? E.inout(u / .4) : u < .72 ? 1 : 1 - E.inout((u - .72) / .28); };
  const face = (y, t, o = {}) => Object.assign(y > .02 ? { yawn: y, open: y > .35 ? 0 : 1 - y * 2, squeeze: true, brow: y, browA: .5 * y, tear: y > .85 } : { open: S.blink(t, o.seed || 0) }, y > .02 ? {} : { mouth: o.mouth || 'flat' }, o);
  // the man on the sofa; neck base (540, 960)
  function sofa(t, y, o = {}) {
    const x = o.x || 540, s = o.s || .66; S.soft(x, 1400, 170, 30, .35); const p = Object.assign({ l: { x: -236, y: 250, r: -20, pose: 'open' }, r: { x: 236, y: 250, r: 20, pose: 'open' } }, o.p); S.person(x, 960 - y * 12, s, Object.assign(p, { h: 440, head: face(y, t, o.h || {}), hr: (o.hr || 0) - y * 5 })); S.legs(x, 960, s, { c: o.c }); }
  const badge = (x, y) => S.kreti(x, y, 90);

  CINE.scenes = [
    { from: 0, draw(lt, t) { // the dare, then one huge yawn into the camera
      const y = Math.max(yw(t, .1, 1.5) * .55, yw(t, T.L1 + .15, Math.max(1.6, T.L2 - T.L1 - .1))), c = camera([{ t: 0, x: 540, y: 960, z: 1.5 }, { t: T.dare, x: 540, y: 950, z: 1.36 }, { t: T.L1, x: 540, y: 930, z: 1.5 }, { t: T.L2, x: 552, y: 915, z: 2.35 }], t, E.inout); S.set('living', c);
      const d = t > T.dare - .1 && t < T.L1 + .1; sofa(t, y, { h: { mouth: d ? 'smile' : 'flat', brow: d ? .8 : .1, browA: d ? -.7 : 0, look: [0, 0] }, p: d ? { r: { x: 262, y: -70, r: 14, pose: 'point' } } : {} });
      if (y > .6 && t > T.L1) { ctx.save(); ctx.globalAlpha = (y - .6) * 2; for (let k = 0; k < 5; k++) { const a = -2.6 + k * .52; L(`M${552 + Math.cos(a) * 190} ${880 + Math.sin(a) * 200} L${552 + Math.cos(a) * 214} ${880 + Math.sin(a) * 226}`, 9, '#FFD23E'); } ctx.restore(); }
      return d ? S.word(540, 1590, 'تتحدى؟', t - T.dare, { size: 200, w: 36, c: '#FF6B6B', rot: -4 }) : t >= T.L1 && t < T.L2 - .3 ? S.word(540, 1640, 'لا تتثاوب!', t - T.L1 - .1, { size: 130, w: 32 }) : '';
    } },
    { from: 'L2-0.1', enter: { type: 'zoom', x: 575, y: 900 }, draw(lt, t) { // about half the people catch it
      const c = camera([{ t: T.L2, x: 540, y: 1100, z: 1.12 }, { t: T.half, x: 540, y: 1080, z: 1.02 }, { t: at('L3'), x: 540, y: 1080, z: 1.1 }], t, E.inout); S.set('stage', c);
      const M = [['quiff', '#EDB183'], ['scarf', '#F3CBA0', '#E8705A'], ['curly', '#C98A5A'], ['messy', '#EDB183'], ['scarf', '#EDB183', '#3F9A8A'], ['curly', '#F3CBA0'], ['messy', '#C98A5A'], ['scarf', '#D9A070', '#3F6FD8'], ['quiff', '#F3CBA0'], ['curly', '#EDB183']];
      M.forEach((m, i) => { const r = i < 3 ? 0 : i < 7 ? 1 : 2, n = [3, 4, 3][r], j = i - [0, 3, 7][r], x = 540 + (j - (n - 1) / 2) * [270, 235, 270][r], y0 = [760, 1000, 1240][r], p = Math.max(0, S.pop(t, T.L2 + i * .05)), yes = [1, 0, 1, 0, 1, 1, 0, 1, 0, 0][i], y = yes ? yw(t, T.half - .1 + i * .09, 2.6) : 0; if (!p) return;
        S.soft(x, y0 + 110, 100, 22, .25); S.head(x, y0 - Math.sin(clamp(p) * 3.14) * 40, .5 * p, face(y, t, { hair: m[0], skin: m[1], skinS: ['#D8926A', '#DDA878', '#A86C42'][m[1] === '#F3CBA0' ? 1 : m[1] === '#C98A5A' ? 2 : 0], scarf: m[2], stache: m[0] === 'quiff' || i === 6, seed: i * .7, mouth: yes ? 'flat' : 'grin', look: yes ? [0, 0] : t > T.half ? [j % 2 ? -.8 : .8, .2] : [0, 0] })); });
      return t > T.half ? S.word(540, 1540, 'تقريباً النص!', t - T.half, { size: 140, w: 32 }) : '';
    } },
    { from: 'L3-0.1', enter: { type: 'whipL' }, draw(lt, t) { // even the dog
      const y = yw(t, T.L3 - .2, 1.5), dy = yw(t, T.dog - .1, 1.7), c = camera([{ t: T.L3, x: 480, y: 1040, z: 1.3 }, { t: T.dog, x: 800, y: 1200, z: 1.9 }, { t: at('L4'), x: 800, y: 1195, z: 2.05 }], t, E.inout); S.set('living', c);
      sofa(t, y, { x: 300, h: { look: t > T.dog ? [1, .6] : [0, 0], mouth: 'smile' } }); S.soft(790, 1425, 170, 34, .4); S.dog(790, 1240, .78, t, { yawn: dy, open: dy > .3 ? 0 : S.blink(t, 1) }); return '';
    } },
    { from: 'L4-0.1', enter: { type: 'whipU' }, draw(lt, t) { // the word itself yawns
      const c = camera([{ t: T.L4, x: 540, y: 1000, z: 1.02 }, { t: at('L5'), x: 540, y: 1000, z: 1.14 }], t, E.inout); S.set('stage', c); const y = yw(t, T.word + .1, 1.6), q = Math.max(0, S.pop(t, T.L4)); S.soft(540, 1390, 230, 40, .3);
      G(540, 1220, S.wob(t, .6) * 2, q, q, () => { P('M-270 -150 C-180 -180 -60 -170 0 -130 C60 -170 180 -180 270 -150 L270 170 C180 140 60 150 0 186 C-60 150 -180 140 -270 170Z', '#FFF8EC', 14); L('M0 -130 L0 186', 11); for (let k = 0; k < 4; k++) L(`M52 ${-92 + k * 62} C110 ${-116 + k * 62} 170 ${-118 + k * 62} 228 ${-104 + k * 62}`, 10, '#CDBFA6'); L('M-52 -92 C-110 -116 -170 -118 -228 -104', 10, '#CDBFA6'); S.kreti(-140, 40, 120); });
      return t > T.word - .1 ? `<div style="position:absolute;left:540px;top:830px;translate:-50% -50%;direction:rtl;font-weight:900;font-size:250px;color:#FFD23E;white-space:nowrap;-webkit-text-stroke:40px ${K};paint-order:stroke fill;transform:scale(${(E.spring(t - T.word + .1, 13, .55) * (1 + y * .12)).toFixed(3)},${(E.spring(t - T.word + .1, 13, .55) * (1 + y * .55)).toFixed(3)})">تثاؤب</div>` : '';
    } },
    { from: 'L5-0.1', enter: { type: 'whipR' }, draw(lt, t) { // the oxygen story is a myth
      const my = t > T.myth - .1, c = camera([{ t: T.L5, x: 540, y: 1040, z: 1.02 }, { t: T.myth - .1, x: 540, y: 1040, z: 1.12 }, { t: at('L6'), x: 540, y: 1040, z: 1.18 }], t, E.inout), sh = S.shake(t, my ? 16 * Math.exp(-(t - T.myth) * 6) : 0); S.set('stage', { x: c.x + sh[0], y: c.y + sh[1], z: c.z });
      ctx.save(); ctx.beginPath(); ctx.rect(-100, 0, 1300, 1420); ctx.clip(); S.person(330, 1090, .76, { h: 480, l: { x: -235, y: -10, r: -14, pose: 'point' }, r: { x: 262, y: 200, r: 30, pose: 'open' }, head: { mouth: my ? 'panic' : 'flat', look: [.8, my ? 0 : -.6], brow: .8, open: S.blink(t) }, hr: -4 }); ctx.restore(); S.over('stage', 'M-10 1400 L1090 1400 L1090 1930 L-10 1930Z');
      const p = Math.max(0, S.pop(t, T.ox - .2)); if (p) { S.soft(780, 1400, 130, 26, .3); G(780, 1160, my ? S.wob(t, 3) * 3 * Math.exp(-(t - T.myth) * 2) : 0, p, p, () => { P('M-96 -120 C-96 -200 96 -200 96 -120 L96 200 C96 226 -96 226 -96 200Z', '#5AB0FF', 14); S.fill('M40 -166 C80 -156 88 -130 88 -110 L88 200 C80 210 60 214 40 216Z', '#2F7FC8'); L('M-60 -110 L-60 60', 14, '#CDEBFF'); P('M-34 -186 L-34 -232 L34 -232 L34 -186Z', '#C9D3DE', 12); P('M-66 -252 C-66 -272 66 -272 66 -252 L66 -230 L-66 -230Z', '#E8705A', 12); S.C(0, 30, 74, '#fff', 12); }); }
      const pp = [540 + (780 - 540) * c.z, 960 + (1192 - c.y) * c.z]; return (p ? `<div style="position:absolute;left:${pp[0]}px;top:${pp[1]}px;translate:-50% -50%;font-weight:900;font-size:${74 * c.z}px;color:${K};transform:scale(${clamp(p, 0, 1.2)})">O<span style="font-size:.6em;position:relative;top:.25em">2</span></div>` : '') + (my ? S.word(540, 1590, 'خرافة!', t - T.myth + .1, { size: 210, w: 40, c: '#FF6B6B', rot: -4 }) : '');
    } },
    { from: 'L6-0.1', enter: { type: 'zoom', x: 400, y: 1000 }, draw(lt, t) { // inside: the brain is hot, a yawn cools it
      const k = S.ease(t, T.cool - .1, T.cool + .7), c = camera([{ t: T.L6, x: 540, y: 1160, z: 1.12 }, { t: T.cool, x: 540, y: 1180, z: 1.24 }, { t: at('L7'), x: 540, y: 1180, z: 1.27 }], t, E.inout); S.set('brain', c); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(255,130,90,${.4 * (1 - k)})`; ctx.fillRect(0, 0, 1080, 1920); ctx.fillStyle = `rgba(150,215,255,${.32 * k})`; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); mon(t, k);
      if (k > .05) { ctx.save(); ctx.globalAlpha = k; S.air([40, 1240, 260, 1040, 760, 1060, 1040, 1230], t, '#BDEBFF', 5, 16); S.air([40, 1400, 300, 1300, 780, 1300, 1040, 1420], t, '#BDEBFF', 5, 16); ctx.restore(); } S.soft(540, 1600, 200, 40, .4); const cold = k > .5; S.brain(540, 1392, .98, t, { hot: !cold, sweat: !cold, l: cold ? [-228, -70] : [-222 + S.wob(t, 3) * 14, -90], r: cold ? [228, -70] : [222, 60], face: cold ? { mouth: 'smile', open: .12, squeeze: true } : { mouth: 'o', browA: 1, open: .8 }, rot: S.wob(t, .7) * 3 });
      if (!cold) for (let q = 0; q < 3; q++) { const u = (t * .8 + q / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * 3.14) * (1 - k); [0, 1].forEach(z => L(`M${440 + q * 100} ${1200 - u * 90} c-22 -26 22 -42 0 -70`, z ? 12 : 26, z ? '#FF8A3D' : K)); ctx.restore(); }
      return '';
    } },
    { from: 'L7-0.1', enter: { type: 'whipL' }, draw(lt, t) { // like a car radiator: cool air in, heat out
      const c = camera([{ t: T.L7, x: 540, y: 1040, z: 1 }, { t: at('L8'), x: 540, y: 1050, z: 1.08 }], t, E.inout); S.set('stage', c); const y = S.ease(t, T.L7 + .1, T.in - .1) * (1 - S.ease(t, at('L8') - .3, at('L8') + .2)), o = t > T.out - .1, i = t > T.in - .2;
      S.soft(270, 1310, 190, 34, .3); G(790, 1130, 0, 1.06, 1.06, () => { S.soft(0, 190, 260, 40, .4); [-150, 150].forEach(x => P(`M${x - 40} 110 L${x + 40} 110 L${x + 40} 190 C${x + 40} 206 ${x - 40} 206 ${x - 40} 190Z`, '#3A3444', 12)); P('M-150 -60 L-112 -170 C-106 -186 106 -186 112 -170 L150 -60Z', '#BFE4FF', 13); P('M-210 20 C-214 -40 -180 -64 -140 -66 L140 -66 C180 -64 214 -40 210 20 L206 130 C204 146 -204 146 -206 130Z', '#E8705A', 14); P('M-96 -20 L96 -20 L86 72 L-86 72Z', '#3A2A3A', 11); for (let q = 0; q < 5; q++) L(`M${-62 + q * 31} -6 L${-58 + q * 29} 58`, 8, '#C9D3DE'); S.C(-152, 14, 32, '#FFF3B0', 11); S.C(152, 14, 32, '#FFF3B0', 11); P('M-190 92 L190 92 L186 122 L-186 122Z', '#C9D3DE', 10); S.kreti(0, -118, 54); });
      S.head(262, 1130, .82, face(y, t, { look: [.5, 0], mouth: 'smile' }), -4);
      if (i) { S.air([-60, 1500, 80, 1560, 300, 1480, 292, 1250], t, '#8FD8FF', 4, 18); S.air([1140, 1540, 1000, 1600, 800, 1500, 790, 1190], t, '#8FD8FF', 4, 18); }
      if (o) { S.air([200, 930, 120, 860, 220, 800, 140, 690], t, '#FF8A3D', 4, 18); S.air([330, 920, 400, 850, 300, 790, 380, 690], t, '#FF8A3D', 4, 18); S.air([730, 920, 660, 850, 760, 790, 690, 690], t, '#FF8A3D', 4, 18); S.air([860, 920, 940, 850, 840, 790, 920, 690], t, '#FF8A3D', 4, 18); }
      return (i ? S.tag(540, 1620, 'هوى بارد', t - T.in + .1, { size: 64, c: '#8FD8FF' }) : '') + (o ? S.tag(540, 540, 'حرارة تطلع', t - T.out, { size: 60, c: '#FF9F5A' }) : '');
    } },
    { from: 'L8-0.1', enter: { type: 'whipD' }, draw(lt, t) { // not always boredom
      const c = camera([{ t: T.L8, x: 540, y: 1160, z: 1.12 }, { t: at('L9'), x: 540, y: 1180, z: 1.24 }], t, E.inout); S.set('brain', c); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(190,225,255,.4)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); mon(t, 1); S.soft(540, 1600, 200, 40, .4);
      G(836, 1240, 0, 1, 1, () => { L('M0 90 L0 330', 40); L('M0 90 L0 330', 16, '#C9D3DE'); S.C(0, 330, 80, '#5A4488', 12, 22); S.C(0, 0, 118, '#E9F6FF', 13); for (let q = 0; q < 4; q++) G(0, 0, t * 900 + q * 90, 1, 1, () => S.C(50, 0, 46, '#8FD8FF', 8, 24)); S.C(0, 0, 22, '#5A4488', 9); });
      S.air([720, 1230, 640, 1190, 560, 1260, 300, 1190], t, '#fff', 5, 14); S.brain(470, 1392, .98, t, { l: [-226, -60], r: [222, 50], face: { mouth: 'smile', open: .5, look: [.6, 0] }, rot: -4 + S.wob(t, .5) * 2 }); return '';
    } },
    { from: 'L9-0.1', enter: { type: 'pull', x: 540, y: 1100 }, draw(lt, t) { // everybody has caught it
      const c = camera([{ t: T.L9, x: 540, y: 1050, z: 1.14 }, { t: T.end + 1.2, x: 540, y: 1050, z: 1.06 }], t, E.inout); S.set('living', c); const a = yw(t, T.share - .3, 2.2), b = yw(t, T.share + .2, 2.4), d = yw(t, T.follow, 2.2);
      sofa(t, a, { x: 330, s: .6, h: { mouth: 'smile', look: [.4, .1] }, p: { l: { x: -250, y: -10, r: -14, pose: 'point' }, r: { x: 200, y: 260, r: 20, pose: 'open' } } });
      sofa(t, b, { x: 750, s: .6, c: '#7A4BD0', h: { hair: 'curly', stache: false, mouth: 'grin', brow: b ? 1 : .6, seed: 1.2, look: [-.5, 0] }, p: { shirt: '#3F9A8A', shirtS: '#2B7466' } });
      S.soft(540, 1560, 190, 36, .4); S.dog(540, 1380, .74, t, { yawn: d, open: d > .3 ? 0 : S.blink(t, 2) });
      return t > T.follow ? S.word(540, 1590, 'كريتيفيا ساينس', t - T.follow, { size: 100, w: 28, c: '#fff' }) + S.tag(540, 1700, '<span style="direction:ltr;display:inline-block">@creativia.sci</span>', t - T.follow - .2, { size: 46, c: '#D9C2FF' }) : t > T.sec ? S.word(540, 1640, 'بأي ثانية؟', t - T.sec, { size: 150, w: 32, rot: -3 }) : '';
    } }
  ];
  function mon(t, k) { ctx.save(); ctx.translate(0, 135); try { bar(k); } finally { ctx.restore(); } }
  function bar(k) { // the brain's screen: a thermometer
    P('M300 700 L780 700 C810 700 810 760 780 760 L300 760 C270 760 270 700 300 700Z', '#2B2458', 12); const w = lerp(440, 150, k); P(`M312 712 L${312 + w} 712 L${312 + w} 748 L312 748Z`, k > .5 ? '#5AC8FF' : '#FF5D4A', 0); S.C(296, 730, 52, k > .5 ? '#5AC8FF' : '#FF5D4A', 13); }
})();
