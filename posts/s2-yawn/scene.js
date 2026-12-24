(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L } = S, K = S.K;
  const T = Object.fromEntries(Object.entries({ dare: 'L0:تتحدى', L1: 'L1', close: 'L1:تغمض', L2: 'L2', half: 'L2:نص', see: 'L2:يشوفون', L3: 'L3', dog: 'L3:ممكن', L4: 'L4', word: 'L4:تثاؤب', L5: 'L5', ox: 'L5:أوكسجين', myth: 'L5:خرافة', L6: 'L6', cool: 'L6:يبرد', L7: 'L7', in: 'L7:بارد', out: 'L7:وحرارة', L8: 'L8', L9: 'L9', sec: 'L9:ثانية', share: 'L9:وشاركه', follow: 'L9:وتابعنا', end: 'L9:end' }).map(([k, v]) => [k, at(v)]));
  const yw = (t, a, d = 1.9) => { const u = (t - a) / d; return u <= 0 || u >= 1 ? 0 : u < .4 ? E.inout(u / .4) : u < .72 ? 1 : 1 - E.inout((u - .72) / .28); };
  const face = (y, t, o = {}) => Object.assign(y > .02 ? { yawn: y, open: y > .35 ? 0 : 1 - y * 2, squeeze: true, brow: y, browA: .5 * y, tear: y > .85 } : { open: S.blink(t, o.seed || 0) }, y > .02 ? {} : { mouth: o.mouth || 'flat' }, o);
  // the man on the sofa; neck base (540, 960)
  function sofa(t, y, o = {}) {
    const x = o.x || 540, s = o.s || .66; S.soft(x, 1400, 170, 30, .35); const p = Object.assign({ l: { x: -122, y: 440, r: 168, pose: 'open', over: 1, el: .9 }, r: { x: 122, y: 440, r: -168, pose: 'open', over: 1, el: .9 }, mid: () => S.legs(0, 0, 1, { c: o.c }) }, o.p); S.person(x, 960 - y * 12, s, Object.assign(p, { h: 440, head: face(y, t, o.h || {}), hr: (o.hr || 0) - y * 5 })); }
  const stand = s => { S.soft(518, 1372, 90, 16, .4); G(518, 960, 0, s, s, () => [-1, 1].forEach(k => { L(`M${k * 62} 400 L${k * 66} 860`, 142); L(`M${k * 62} 400 L${k * 66} 860`, 116, '#3B4C78'); P(`M${k * 66 - 60} 860 L${k * 66 + 60} 860 L${k * 66 + 64} 910 C${k * 66 + 64} 936 ${k * 66 - 64} 936 ${k * 66 - 64} 910Z`, '#fff', 13); })); }; // the legs of the man standing in the bus
  const badge = (x, y) => S.kreti(x, y, 90);

  CINE.scenes = [
    { from: 0, draw(lt, t) { // the dare, then one huge yawn into the camera
      const y = Math.max(yw(t, .1, 1.5) * .55, yw(t, T.L1 + .15, Math.max(1.6, T.L2 - T.L1 - .1))), c = camera([{ t: 0, x: 540, y: 960, z: 1.5 }, { t: T.dare, x: 540, y: 950, z: 1.36 }, { t: T.L1, x: 540, y: 930, z: 1.5 }, { t: T.L2, x: 552, y: 850, z: 1.95 }], t, E.inout); S.set('living', c);
      const d = t > T.dare - .1 && t < T.L1 + .1; sofa(t, y, { h: { mouth: d ? 'smile' : 'flat', brow: d ? .8 : .1, browA: d ? -.7 : 0, look: [0, 0] }, p: d ? { r: { x: 262, y: -70, r: 14, pose: 'point' } } : {} });
      if (y > .6 && t > T.L1) { ctx.save(); ctx.globalAlpha = (y - .6) * 2; for (let k = 0; k < 5; k++) { const a = -2.6 + k * .52; L(`M${552 + Math.cos(a) * 190} ${880 + Math.sin(a) * 200} L${552 + Math.cos(a) * 214} ${880 + Math.sin(a) * 226}`, 9, '#FFD23E'); } ctx.restore(); }
      return d ? S.word(540, 1590, 'تتحدى؟', t - T.dare, { size: 200, w: 36, c: '#FF6B6B', rot: -4 }) : '';
    } },
    { from: 'L2-0.1', enter: { type: 'zoom', x: 575, y: 900 }, draw(lt, t) { // about half the people catch it
      S.set('bus', camera([{ t: T.L2, x: 540, y: 1000, z: 1.14 }, { t: T.half, x: 540, y: 960, z: 1.02 }, { t: at('L3'), x: 540, y: 960, z: 1.08 }], t, E.inout));
      const M = [[355, 905, .2, 'curly', '#C98A5A', 1], [725, 905, .2, 'scarf', '#EDB183', 0, '#FFD23E'], [518, 960, .44, 'messy', '#EDB183', 1], [215, 985, .56, 'quiff', '#EDB183', 0], [865, 985, .56, 'scarf', '#D9A070', 1, '#3F6FD8']], SH = ['#3F9A8A', '#E8705A', '#E8705A', '#8A55E6', '#F0A83A'];
      M.forEach((m, i) => { const yes = m[5], y = yes ? yw(t, T.half - .15 + (4 - i) * .2, 2.7) : 0, s = m[2]; if (i === 2) stand(s); S.person(m[0], m[1] + (i > 2 ? 45 : i === 2 ? 0 : -8) + S.wob(t, 1.3, i) * 3, s, { h: 440, collar: m[3] !== 'scarf', shirt: SH[i], shirtS: ['#2B7466', '#B84E3C', '#B84E3C', '#6A39C0', '#C98420'][i], skin: m[4], skinS: m[4] === '#C98A5A' ? '#A86C42' : '#D8926A', l: { x: -110, y: 380, r: 160, over: 1, el: .9 }, r: i === 2 ? { x: 262, y: 120, r: 64, pose: 'hold', flip: 1, over: 1 } : y > .3 && i > 2 ? { x: 128, y: 96, r: -30, pose: 'open', over: 1 } : { x: 110, y: 380, r: -160, over: 1, el: .9 }, mid: () => i > 2 && S.legs(0, 0, 1, { c: i % 2 ? '#4A3878' : '#3B4C78' }), front: () => { }, head: face(y, t, { hair: m[3], scarf: m[6], stache: m[3] === 'quiff', seed: i * .7, mouth: yes ? 'flat' : 'grin', look: yes ? [0, 0] : t > T.half ? [i === 3 ? .9 : -.8, .1] : [0, 0], brow: !yes && t > T.half ? .8 : 0 }) }); });
      return '';
    } },
    { from: 'L3-0.1', enter: { type: 'whipL' }, draw(lt, t) { // even the dog
      const y = yw(t, T.L3 - .2, 1.5), dy = yw(t, T.dog - .1, 1.7), c = camera([{ t: T.L3, x: 480, y: 1040, z: 1.3 }, { t: T.dog, x: 800, y: 1200, z: 1.9 }, { t: at('L4'), x: 800, y: 1195, z: 2.05 }], t, E.inout); S.set('living', c);
      sofa(t, y, { x: 300, h: { look: t > T.dog ? [1, .6] : [0, 0], mouth: 'smile' } }); S.soft(790, 1425, 170, 34, .4); S.dog(790, 1240, .78, t, { yawn: dy, open: dy > .3 ? 0 : S.blink(t, 1) }); return '';
    } },
    { from: 'L4-0.1', enter: { type: 'whipU' }, draw(lt, t) { // the word itself yawns
      const c = camera([{ t: T.L4, x: 540, y: 1000, z: 1.02 }, { t: at('L5'), x: 540, y: 1020, z: 1.12 }], t, E.inout); S.set('room', c); const y = yw(t, T.word + .1, 1.6), q = Math.max(0, S.pop(t, T.L4)); S.soft(540, 1440, 280, 40, .4);
      G(540, 1270, S.wob(t, .6) * 2, q, q, () => { P('M-270 -150 C-180 -180 -60 -170 0 -130 C60 -170 180 -180 270 -150 L270 170 C180 140 60 150 0 186 C-60 150 -180 140 -270 170Z', '#FFF8EC', 14); L('M0 -130 L0 186', 11); for (let k = 0; k < 4; k++) L(`M52 ${-92 + k * 62} C110 ${-116 + k * 62} 170 ${-118 + k * 62} 228 ${-104 + k * 62}`, 10, '#CDBFA6'); L('M-52 -92 C-110 -116 -170 -118 -228 -104', 10, '#CDBFA6'); S.kreti(-140, 40, 120); });
      return t > T.word - .1 ? `<div style="position:absolute;left:540px;top:800px;translate:-50% -50%;direction:rtl;font-weight:900;font-size:250px;color:#FFD23E;white-space:nowrap;-webkit-text-stroke:40px ${K};paint-order:stroke fill;transform:scale(${(E.spring(t - T.word + .1, 13, .55) * (1 + y * .12)).toFixed(3)},${(E.spring(t - T.word + .1, 13, .55) * (1 + y * .55)).toFixed(3)})">تثاؤب</div>` : '';
    } },
    { from: 'L5-0.1', enter: { type: 'whipR' }, draw(lt, t) { // the oxygen story is a myth
      const my = t > T.myth - .1, c = camera([{ t: T.L5, x: 540, y: 900, z: 1.07 }, { t: T.myth - .1, x: 540, y: 890, z: 1.1 }, { t: at('L6'), x: 540, y: 885, z: 1.13 }], t, E.inout), sh = S.shake(t, my ? 16 * Math.exp(-(t - T.myth) * 6) : 0); S.set('hospital', { x: c.x + sh[0], y: c.y + sh[1], z: c.z });
      S.person(330, 960, .76, { h: 440, shirt: '#F4FAFC', shirtS: '#BFD6E0', l: { x: -235, y: -10, r: -14, pose: 'point' }, r: { x: 262, y: 200, r: 30, pose: 'open' }, head: { mouth: my ? 'panic' : 'flat', look: [.8, my ? 0 : -.6], brow: .8, open: S.blink(t) }, hr: -4 }); S.over('hospital', S.COUNTER);
      const p = Math.max(0, S.pop(t, T.ox - .2)); if (p) { S.soft(780, 1424, 130, 26, .3); G(780, 1200, my ? S.wob(t, 3) * 3 * Math.exp(-(t - T.myth) * 2) : 0, p, p, () => { P('M-96 -120 C-96 -200 96 -200 96 -120 L96 200 C96 226 -96 226 -96 200Z', '#5AB0FF', 14); S.fill('M40 -166 C80 -156 88 -130 88 -110 L88 200 C80 210 60 214 40 216Z', '#2F7FC8'); L('M-60 -110 L-60 60', 14, '#CDEBFF'); P('M-34 -186 L-34 -232 L34 -232 L34 -186Z', '#C9D3DE', 12); P('M-66 -252 C-66 -272 66 -272 66 -252 L66 -230 L-66 -230Z', '#E8705A', 12); S.C(0, 30, 74, '#fff', 12); }); }
      const pp = [540 + (780 - 540) * c.z, 960 + (1212 - c.y) * c.z]; return (p ? `<div style="position:absolute;left:${pp[0]}px;top:${pp[1]}px;translate:-50% -50%;font-weight:900;font-size:${74 * c.z}px;color:${K};transform:scale(${clamp(p, 0, 1.2)})">O<span style="font-size:.6em;position:relative;top:.25em">2</span></div>` : '') + (my ? S.word(540 + 240 * c.z, 960 + (1200 - c.y) * c.z, '×', t - T.myth + .1, { size: 420, w: 44, c: '#FF6B6B' }) : '');
    } },
    { from: 'L6-0.1', enter: { type: 'zoom', x: 400, y: 1000 }, draw(lt, t) { // inside: the brain is hot, a yawn cools it
      const k = S.ease(t, T.cool - .1, T.cool + .7), c = camera([{ t: T.L6, x: 540, y: 1160, z: 1.12 }, { t: T.cool, x: 540, y: 1180, z: 1.24 }, { t: at('L7'), x: 540, y: 1180, z: 1.27 }], t, E.inout); S.set('brain', c); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(255,130,90,${.4 * (1 - k)})`; ctx.fillRect(0, 0, 1080, 1920); ctx.fillStyle = `rgba(150,215,255,${.32 * k})`; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); mon(t, k);
      if (k > .05) { ctx.save(); ctx.globalAlpha = k; S.air([40, 1240, 260, 1040, 760, 1060, 1040, 1230], t, '#BDEBFF', 5, 16); S.air([40, 1400, 300, 1300, 780, 1300, 1040, 1420], t, '#BDEBFF', 5, 16); ctx.restore(); } S.soft(540, 1600, 200, 40, .4); const cold = k > .5; S.brain(540, 1392, .98, t, { hot: !cold, sweat: !cold, l: cold ? [-228, -70] : [-222 + S.wob(t, 3) * 14, -90], r: cold ? [228, -70] : [222, 60], face: cold ? { mouth: 'smile', open: .12, squeeze: true } : { mouth: 'o', browA: 1, open: .8 }, rot: S.wob(t, .7) * 3 });
      if (!cold) for (let q = 0; q < 3; q++) { const u = (t * .8 + q / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * 3.14) * (1 - k); [0, 1].forEach(z => L(`M${440 + q * 100} ${1200 - u * 90} c-22 -26 22 -42 0 -70`, z ? 12 : 26, z ? '#FF8A3D' : K)); ctx.restore(); }
      return '';
    } },
    { from: 'L7-0.1', enter: { type: 'whipL' }, draw(lt, t) { // like a car radiator: cool air in, heat out
      S.set('garage', camera([{ t: T.L7, x: 540, y: 960, z: 1.02 }, { t: at('L8'), x: 540, y: 1010, z: 1.12 }], t, E.inout)); const y = S.ease(t, T.L7 + .1, T.in - .1) * (1 - S.ease(t, at('L8') - .3, at('L8') + .2)), o = t > T.out - .1, i = t > T.in - .2, h = 1 - S.ease(t, T.in, T.out + .6);
      ctx.save(); const g = ctx.createRadialGradient(540, 1000, 60, 540, 1000, 420); g.addColorStop(0, `rgba(255,110,50,${.6 * h})`); g.addColorStop(1, 'rgba(255,110,50,0)'); ctx.fillStyle = g; ctx.fillRect(80, 560, 920, 800); ctx.restore();
      S.head(530, 985, .92, face(y, t, { look: [0, 0], mouth: 'smile', skin: h > .5 ? '#F5A07A' : S.SK, sweat: h > .5 ? 1 + t % 1 : 0 }), S.wob(t, .6) * 2); S.over('garage', S.BAY);
      if (i) [330, 440, 640, 750].forEach((x, k) => S.air([x + (x - 540) * 1.2, 1880, x + (x - 540) * .6, 1720, x, 1560, x, 1330], t + k * .17, '#8FD8FF', 4, 20));
      if (o) [230, 330, 760, 860].forEach((x, k) => S.air([x, 920, x - 50, 840, x + 50, 760, x, 600], t + k * .21, '#FF8A3D', 4, 20)); return '';
    } },
    { from: 'L8-0.1', enter: { type: 'whipD' }, draw(lt, t) { // not always boredom
      const c = camera([{ t: T.L8, x: 540, y: 1160, z: 1.12 }, { t: at('L9'), x: 540, y: 1180, z: 1.24 }], t, E.inout); S.set('brain', c); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(190,225,255,.4)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); mon(t, 1); S.soft(540, 1600, 200, 40, .4);
      G(836, 1240, 0, 1, 1, () => { L('M0 90 L0 330', 40); L('M0 90 L0 330', 16, '#C9D3DE'); S.C(0, 330, 80, '#5A4488', 12, 22); S.C(0, 0, 118, '#E9F6FF', 13); for (let q = 0; q < 4; q++) G(0, 0, t * 900 + q * 90, 1, 1, () => S.C(50, 0, 46, '#8FD8FF', 8, 24)); S.C(0, 0, 22, '#5A4488', 9); });
      S.air([720, 1230, 640, 1190, 560, 1260, 300, 1190], t, '#fff', 5, 14); S.brain(470, 1392, .98, t, { l: [-226, -60], r: [222, 50], face: { mouth: 'smile', open: .5, look: [.6, 0] }, rot: -4 + S.wob(t, .5) * 2 }); return '';
    } },
    { from: 'L9-0.1', enter: { type: 'pull', x: 540, y: 1100 }, draw(lt, t) { // everybody has caught it
      const c = camera([{ t: T.L9, x: 540, y: 1050, z: 1.14 }, { t: T.end + 1.2, x: 540, y: 1050, z: 1.06 }], t, E.inout); S.set('living', c); const a = yw(t, T.share - .3, 2.2), b = yw(t, T.share + .2, 2.4), d = yw(t, T.follow, 2.2);
      sofa(t, a, { x: 330, s: .6, h: { mouth: 'smile', look: [.4, .1] }, p: { l: { x: -250, y: -10, r: -14, pose: 'point' } } });
      sofa(t, b, { x: 750, s: .6, c: '#7A4BD0', h: { hair: 'curly', stache: false, mouth: 'grin', brow: b ? 1 : .6, seed: 1.2, look: [-.5, 0] }, p: { shirt: '#3F9A8A', shirtS: '#2B7466' } });
      S.soft(540, 1560, 190, 36, .4); S.dog(540, 1380, .74, t, { yawn: d, open: d > .3 ? 0 : S.blink(t, 2) });
      return t > T.follow ? S.brand(t - T.follow) : '';
    } }
  ];
  function mon(t, k) { ctx.save(); ctx.translate(0, 135); try { bar(k); } finally { ctx.restore(); } }
  function bar(k) { // the brain's screen: a thermometer
    P('M300 700 L780 700 C810 700 810 760 780 760 L300 760 C270 760 270 700 300 700Z', '#2B2458', 12); const w = lerp(440, 150, k); P(`M312 712 L${312 + w} 712 L${312 + w} 748 L312 748Z`, k > .5 ? '#5AC8FF' : '#FF5D4A', 0); S.C(296, 730, 52, k > .5 ? '#5AC8FF' : '#FF5D4A', 13); }
})();
