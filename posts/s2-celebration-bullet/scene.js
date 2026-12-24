(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L, C, K } = S;
  const A = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, at(v)]));
  const T = A({ down: 'L0:تنزل', L1: 'L1', stop: 'L1:توقف', L2: 'L2', ret: 'L2:وترجع', sp: 'L2:300', skull: 'L2:الجمجمة', L3: 'L3', sit: 'L3:جالس', tea: 'L3:يشرب', hit: 'L3:مسوي', L4: 'L4', num: 'L4:43', L5: 'L5', no: 'L5:بدون', roof: 'L5:سقف', L6: 'L6', share: 'L6:وشاركه', fol: 'L6:وتابعنا', end: 'L6:end' });
  const FW = ['#FFD23E', '#FF6B8A', '#7FE0FF', '#7DE89A', '#C9A0FF'], works = (t, a = 1) => { for (let k = 0; k < 5; k++) { const u = (t * .62 + k * .21) % 1.25; S.firework([210, 860, 520, 930, 130][k], [640, 560, 760, 860, 900][k], [150, 170, 130, 120, 110][k] * a, u, FW[k]); } };
  const near = (t, o) => S.person(430, 1330, .92, Object.assign({ h: 900 }, o)); // he stands on the roof, close to us
  function sky(alt) { ctx.fillStyle = '#14235F'; ctx.fillRect(-10, -10, 1100, 1940); const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0B1444'); g.addColorStop(1, '#2C4796'); ctx.fillStyle = g; ctx.fillRect(-10, -10, 1100, 1940); const r = CINE.rng(5); for (let k = 0; k < 60; k++) { const x = r() * 1080, y = ((r() * 2100 + alt * (.25 + r() * .2)) % 2100 + 2100) % 2100 - 90; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(x, y, 2 + r() * 4, 0, 7); ctx.fill(); }
    for (let k = 0; k < 5; k++) { const x = [170, 880, 480, 60, 960][k], y = ((k * 460 + alt) % 2300 + 2300) % 2300 - 190; G(x, y, 0, 1, 1, () => { [[-90, 10, 60], [-20, -24, 80], [70, 4, 64]].forEach(q => C(q[0], q[1], q[2] + 11, K, 0)); [[-90, 10, 60], [-20, -24, 80], [70, 4, 64]].forEach(q => C(q[0], q[1], q[2], '#8EA2DE', 0)); P('M-150 40 L134 40 L134 76 L-150 76Z', '#8EA2DE', 0); L('M-140 76 L126 76', 11); }); } }
  CINE.scenes = [
    { from: 0, draw(lt, t) {
      const d = t > T.down - .2, c = S.set('roof', camera([{ t: 0, x: 540, y: 980, z: 1.02 }, { t: T.down, x: 540, y: 950, z: 1.1 }, { t: at('L1'), x: 540, y: 940, z: 1.16 }], t, E.inout)); works(t);
      const u = S.ease(t, .35, 1.9, E.in); if (t > .2 && t < .42) S.firework(780, 1010, 90, (t - .2) / .3, '#FFF1C4'); if (u > 0 && u < .44) { ctx.save(); ctx.globalAlpha = clamp((.44 - u) / .08); S.bullet(780, 1010 - u * 1100, .34, t, { trail: 900 * u, face: { mouth: 'flat' } }); ctx.restore(); }
      near(t, { l: { x: -270, y: -40, r: -16, pose: 'open' }, r: d ? { x: 270, y: -60, r: 14, pose: 'point' } : { x: 270, y: -40, r: 16, pose: 'open' }, head: d ? { mouth: 'wavy', brow: .9, browA: .8, look: [.7, -1], open: 1.08 } : { mouth: 'smile', look: [.5, -1], open: S.blink(t), brow: .5 }, hr: 4 });
      return d ? S.word(885, 1075, '؟', t - T.down + .1, { size: 260, w: 40, c: '#FF6B6B', rot: 8 }) : '';
    } },
    { from: 'L1-0.1', enter: { type: 'whipU' }, draw(lt, t) {
      const st = S.ease(t, T.L1, T.stop - .1, E.out), fl = t > T.ret - .12, f = Math.max(0, t - T.ret + .12), alt = st * 2600 - (fl ? f * f * 900 + f * 700 : 0); sky(alt); const sh = fl && t > T.sp ? S.shake(t, 5) : [0, 0];
      const rot = fl ? 180 * S.ease(t, T.ret - .12, T.ret + .3) : S.wob(t, .8) * (st > .9 ? 7 : 2), y = lerp(1300, 1000, S.ease(t, T.L1, T.L1 + 1.2)); 
      if (fl) for (let k = 0; k < 9; k++) { const u = (t * 2.6 + k * .37) % 1; L(`M${110 + k * 108} ${1900 - u * 2100} l0 -150`, 10, 'rgba(255,255,255,.4)'); }
      S.bullet(540 + sh[0], y + sh[1], 1.05, t, { rot, faceRot: -rot, trail: fl ? 560 : (1 - st) * 520, face: fl ? { mouth: 'teeth', browA: -1, open: 1.1 } : st > .92 ? { mouth: 'o', look: [S.wob(t, 1.2), .7], browA: 1, open: 1.1 } : { mouth: 'flat', look: [0, -1] } });
      let h = ''; if (!fl) h = S.word(540, 1560, S.ltr((3 * st).toFixed(st > .97 ? 0 : 1)) + ' كم', t - T.L1 - .1, { size: 200, w: 38 }); else { const v = Math.round(300 * S.ease(t, T.ret + .1, T.sp + .3, E.out)); h = S.word(540, 1530, S.ltr(v + (v >= 300 ? '+' : '')), t - T.ret, { size: 250, w: 42, c: '#FF6B6B' }) + S.tag(540, 1690, t > T.skull - .3 ? 'تكفي تخترق الجمجمة' : 'كيلومتر بالساعة', t - T.ret - .1, { size: 60, c: '#FF9B9B' }); } return h;
    } },
    { from: 'L3-0.1', enter: { type: 'whipD' }, draw(lt, t) {
      const b = t > T.hit - .05, k = b ? Math.exp(-(t - T.hit + .05) * 5) : 0, sh = S.shake(t, 20 * k), c = camera([{ t: T.L3, x: 540, y: 900, z: 1.02 }, { t: T.hit - .1, x: 540, y: 890, z: 1.08 }, { t: at('L4'), x: 540, y: 890, z: 1.06 }], t, E.inout); S.set('dining', { x: c.x + sh[0], y: c.y + sh[1], z: c.z });
      S.person(500, 905, .82, { h: 440, shirt: '#3F9A8A', shirtS: '#2B7466', l: b ? { x: -270, y: -40, r: -18, pose: 'open' } : { x: -46, y: 226, r: 78, pose: 'hold', flip: 1, over: 1 }, r: b ? { x: 270, y: -40, r: 18, pose: 'open' } : { x: 214, y: 560, r: -178, pose: 'open' }, mid() { if (b) return; S.hand(-46, 226, 78, 1, 'holdBack', 1, { cuff: false }); S.istikan(6, 214, 1, { saucer: false, steam: t }); }, head: b ? { hair: 'curly', stache: false, mouth: 'panic', open: 1.15, pupil: 8, brow: 1, browA: .9, look: [.8, .8] } : { hair: 'curly', stache: false, mouth: 'smile', open: S.blink(t), look: [0, .7] } });
      S.over('dining', 'M-10 1232 L1090 1232 L1090 1930 L-10 1930Z M62 1350 C62 1190 1010 1190 1010 1350 Z'); S.soft(300, 1392, 200, 30, .3); S.plate(300, 1366, .74, { eat: .2 }); S.soft(790, 1400, 190, 30, .3); 
      if (!b) P('M610 1366 C650 1424 930 1424 970 1366 C900 1342 680 1342 610 1366Z', '#fff', 13); else { P('M600 1376 L690 1350 L742 1376 L712 1412 C660 1408 620 1396 600 1376Z', '#fff', 13); P('M980 1380 L884 1346 L838 1384 L868 1414 C920 1410 962 1398 980 1380Z', '#fff', 13); const u = clamp((t - T.hit + .05) / .5); if (u < 1) for (let i = 0; i < 9; i++) { const a = -2.9 + i * .33; G(790 + Math.cos(a) * 240 * u, 1366 + Math.sin(a) * 260 * u + u * u * 160, u * 400 + i * 40, .5, .5, () => P('M-30 20 L0 -34 L32 18Z', '#fff', 16)); } S.C(790, 1384, 46, '#5C2A14', 12, 20); S.bullet(790, 1352, .36, t, { rot: 180, faceRot: 180, face: { mouth: 'flat' } }); }
      const d = S.ease(t, T.hit - .3, T.hit - .05, E.in); if (d > 0 && !b) S.bullet(790, lerp(300, 1352, d), .36, t, { rot: 180, faceRot: 180, trail: 900 });
      return b ? S.word(540, 1610, 'ما مسوي شي!', t - T.hit, { size: 150, w: 34, c: '#FF6B6B', rot: -3 }) : S.tag(540, 1620, 'بحي ثاني…', t - T.sit, { size: 70 });
    } },
    { from: 'L4-0.1', enter: { type: 'whipR' }, draw(lt, t) {
      S.set('stage', camera([{ t: T.L4, x: 540, y: 1060, z: 1.02 }, { t: T.num, x: 540, y: 1060, z: 1.08 }, { t: at('L5'), x: 540, y: 1060, z: 1.13 }], t, E.inout)); const n = Math.round(43 * S.ease(t, T.L4 + .3, T.num + .2, E.inout));
      for (let k = 0; k < n; k++) { const r = Math.floor(k / 9), m = r < 4 ? 9 : 7, i = k - r * 9, x = 540 + (i - (m - 1) / 2) * 94, y = 1046 + r * 92; G(x, y, 0, .92, .92, () => { C(0, 0, 38, '#fff', 11); P('M-9 -24 L9 -24 L9 -9 L24 -9 L24 9 L9 9 L9 24 L-9 24 L-9 9 L-24 9 L-24 -9 L-9 -9Z', '#FF5D6C', 0); }); }
      return S.word(540, 745, S.ltr(String(n)), t - T.L4 - .2, { size: 270, w: 42, c: '#FF6B6B' }) + S.tag(540, 1600, 'ليلة وحدة بس', t - T.num - .2, { size: 68 });
    } },
    { from: 'L5-0.1', enter: { type: 'pull', x: 540, y: 900 }, draw(lt, t) {
      const inn = t > T.roof - .7;
      if (!inn) { S.set('roof', camera([{ t: T.L5, x: 540, y: 970, z: 1.12 }, { t: T.roof, x: 540, y: 960, z: 1.04 }], t, E.inout)); works(t + .6, 1.3);
        [[150, 960, '#FF6B8A'], [930, 930, '#FFD23E'], [830, 1080, '#7FE0FF']].forEach((q, i) => { const y = q[1] + S.wob(t, .5, i) * 14; L(`M${q[0]} ${y + 88} C${q[0] + 20} ${y + 160} ${q[0] - 20} ${y + 220} ${q[0]} ${y + 300}`, 9, '#F6E8CE'); C(q[0], y, 74, q[2], 13, 88); C(q[0] - 24, y - 34, 16, 'rgba(255,255,255,.7)', 0, 24); });
        near(t, { l: { x: -270, y: -50, r: -16, pose: 'open' }, r: { x: 270, y: -50, r: 16, pose: 'open' }, head: { mouth: 'smile', open: S.blink(t), brow: .6, look: [0, -.4] }, hr: S.wob(t, 1.2) * 4 }); return t > T.no - .1 ? S.word(540, 1610, 'بدون رصاص!', t - T.no + .1, { size: 160, w: 34, c: '#7DE89A', rot: -3 }) : ''; }
      const q = T.roof - .7; S.set('living', camera([{ t: q, x: 540, y: 1040, z: 1.12 }, { t: at('L6'), x: 540, y: 1040, z: 1.04 }], t, E.inout)); const rest = (x, o, h) => { S.soft(x, 1400, 170, 30, .35); S.person(x, 960, .6, Object.assign({ h: 440, l: { x: -122, y: 440, r: 168, over: 1, el: .9 }, r: { x: 122, y: 440, r: -168, over: 1, el: .9 }, mid: () => S.legs(0, 0, 1, { c: o.c }), head: h }, o)); };
      rest(330, {}, { mouth: 'smile', open: S.blink(t), look: [.5, .1] }); rest(750, { shirt: '#3F9A8A', shirtS: '#2B7466', c: '#7A4BD0' }, { hair: 'curly', stache: false, mouth: 'grin', open: S.blink(t, 1), look: [-.5, 0] }); S.soft(540, 1560, 190, 36, .4); S.dog(540, 1380, .74, t, {});
      return S.word(540, 1640, 'تحت سقف', t - q - .1, { size: 160, w: 34, c: '#7DE89A' });
    } },
    { from: 'L6-0.1', enter: { type: 'iris', x: 540, y: 800 }, draw(lt, t) {
      S.set('roof', camera([{ t: T.L6, x: 540, y: 950, z: 1.12 }, { t: T.end + 1.2, x: 540, y: 970, z: 1.02 }], t, E.inout)); works(t + .3, 1.2); const s = t > T.fol;
      S.person(540, 1190, .8, { h: 900, l: { x: -270, y: -40, r: -16, pose: 'open' }, r: s ? { x: 262, y: 20, r: 14, pose: 'thumb', flip: -1 } : { x: 262, y: -60, r: 14, pose: 'point' }, head: { mouth: s ? 'smile' : 'flat', open: S.blink(t), look: [0, 0], brow: s ? .3 : .8, browA: s ? 0 : .5 } });
      return s ? S.brand(t - T.fol) : t > T.share ? S.word(540, 1610, 'شاركه هسه!', t - T.share, { size: 160, w: 34, c: '#7DE89A', rot: -3 }) : S.word(540, 1610, 'اكو رمي يمكم؟', t - T.L6 - .3, { size: 130, w: 32 });
    } }
  ];
})();
