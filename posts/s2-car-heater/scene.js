(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L, C, K } = S;
  const A = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, at(v)]));
  const T = A({ off: 'L0:توفر', free: 'L0:ببلاش', L1: 'L1', hot: 'L1:يحمى', wat: 'L1:مي', take: 'L1:الحرارة', L2: 'L2', lost: 'L2:للهوى', heat: 'L2:التدفئة', me: 'L2:إلك', L3: 'L3', fan: 'L3:المروحة', L4: 'L4', ac: 'L4:التبريد', comp: 'L4:الكمبريسر', L5: 'L5', min: 'L5:دقيقة', cold: 'L5:البارد', L6: 'L6', coat: 'L6:قبوط', share: 'L6:وشاركه', fol: 'L6:وتابعنا', end: 'L6:end' });
  const DASH = 'M-10 1186 L1090 1186 L1090 1930 L-10 1930Z', GR = '#7DE89A', RED = '#FF6B6B';
  function wheel() { G(0, 300, 0, 1.75, 1.45, () => { L('M-112 0 A112 112 0 0 1 112 0', 44); L('M-112 0 A112 112 0 0 1 112 0', 20, '#4A4E66'); }); }
  function snow(t) { const r = CINE.rng(9); for (let k = 0; k < 46; k++) { const x0 = r() * 1080, sp = .1 + r() * .12, s = 5 + r() * 9, y = ((r() + t * sp) % 1) * 1960 - 20; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(x0 + Math.sin(t + k) * 24, y, s, 0, 7); ctx.fill(); } }
  function driver(t, h, o = {}) { const cold = o.cold; S.person(775 + (cold ? Math.sin(t * 46) * 3 : 0), 1010, .62, Object.assign({ h: 460, l: { x: -122, y: 196, r: 12, pose: 'hold', flip: -1, over: 1, s: .86 }, r: { x: 122, y: 196, r: -12, pose: 'hold', flip: 1, over: 1, s: .86 }, mid() { S.hand(-122, 196, 12, .86, 'holdBack', -1, { cuff: false, skin: cold ? '#C9C2DA' : S.SK }); S.hand(122, 196, -12, .86, 'holdBack', 1, { cuff: false, skin: cold ? '#C9C2DA' : S.SK }); wheel(); }, skin: cold ? '#C9C2DA' : S.SK, skinS: cold ? '#A8A0C4' : S.SKS, head: h }, o.p || {})); }
  const breath = t => { for (let k = 0; k < 2; k++) { const u = (t * .6 + k * .5) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * 3.14) * .85; C(720 - u * 130, 960 - u * 40, 20 + u * 34, '#fff', 0); C(690 - u * 130, 976 - u * 40, 14 + u * 26, '#fff', 0); ctx.restore(); } };
  const warm = (t, c = '#FF9A4A') => { [70, 540, 1010].forEach((x, i) => { S.air([x, 1180, x - 30, 1080, x + 30, 980, x - 8, 860], t + i * .13, c, 3, 17); }); };
  function gauge(x, y, s, v) { G(x, y, 0, s, s, () => { P('M-190 40 A190 190 0 0 1 190 40 L150 70 L-150 70Z', '#2B2D3E', 15); L('M-140 30 A140 140 0 0 1 -70 -92', 24, '#FF5D4A'); L('M-40 -106 A140 140 0 0 1 140 30', 24, '#7DE89A'); G(0, 34, lerp(-80, 80, v), 1, 1, () => L('M0 0 L0 -112', 17, '#FFD23E')); C(0, 34, 22, '#FFD23E', 11); }); }
  function fuel(x, y, s) { G(x, y, 0, s, s, () => { P('M-70 -90 L30 -90 L30 100 L-70 100Z', '#E8705A', 14); P('M-48 -66 L8 -66 L8 -14 L-48 -14Z', '#CFE6F6', 10); L('M30 -20 C70 -20 60 60 84 60 C108 60 100 0 100 -40 L70 -74', 15); }); }
  CINE.scenes = [
    { from: 0, draw(lt, t) {
      const f = t > T.free - .15, c = S.set('car', camera([{ t: 0, x: 560, y: 960, z: 1.06 }, { t: T.off, x: 640, y: 960, z: 1.2 }, { t: T.free, x: 540, y: 960, z: 1.04 }, { t: at('L1'), x: 540, y: 960, z: 1.08 }], t, E.inout));
      driver(t, f ? { mouth: 'smile', open: 1.1, brow: 1, look: [0, 0] } : { mouth: 'zip', brow: 1, browA: .9, look: [-.5, .7], open: S.blink(t) }, { cold: !f }); if (!f) { S.tint('rgba(170,195,255,.4)'); } S.over('car', DASH); S.kreti(180, 1330, 84, -6); if (!f) { breath(t); snow(t); } else warm(t);
      return f ? S.word(540, 1590, 'ببلاش!', t - T.free + .1, { size: 200, w: 38, c: GR, rot: -4 }) : t > T.off - .2 ? S.word(540, 1590, 'تدفئة؟ لا!', t - T.off + .2, { size: 150, w: 34, c: '#7FE0FF' }) : '';
    } },
    { from: 'L1-0.1', enter: { type: 'zoom', x: 540, y: 1400 }, draw(lt, t) {
      const h = S.ease(t, T.hot - .3, T.hot + .4), l2 = t > T.L2 - .05; S.set('stage', camera([{ t: T.L1, x: 540, y: 1080, z: 1.03 }, { t: T.hot, x: 540, y: 1070, z: 1.1 }, { t: T.L2, x: 540, y: 1050, z: 1.03 }, { t: T.heat, x: 540, y: 1050, z: 1.07 }, { t: at('L3'), x: 540, y: 1050, z: 1.12 }], t, E.inout)); S.soft(540, 1400, 300, 44, .35);
      S.engine(540, 1210, .92, t, { heat: h, face: h > .5 ? { mouth: 'teeth', browA: 1, open: 1.05 } : { mouth: 'smile', open: S.blink(t) } });
      if (t > T.wat - .5) for (let k = 0; k < 6; k++) { const u = (t * .16 + k / 6) % 1, a = u * 6.2832 - 1.57, x = 540 + Math.cos(a) * 410, y = 1190 + Math.sin(a) * 250, p = Math.min(1, Math.max(0, S.pop(t, T.wat - .4 + k * .05))); S.drop(x, y, .46 * p, t, { ph: k, hot: Math.cos(a) > -.2 && t > T.take - .6 ? 1 : 0, face: { mouth: 'smile', look: [Math.sin(a) * -.8, 0] } }); }
      if (l2) { const w = t > T.heat - .2; [[300, 900], [540, 880], [780, 900]].forEach((q, i) => S.air([q[0], q[1], q[0] - 60, q[1] - 80, q[0] + 60, q[1] - 170, q[0], q[1] - 270], t + i * .2, '#FF8A3D', 4, 18)); if (w) S.air([740, 1080, 860, 1040, 900, 1260, 860, 1500], t, '#FFD23E', 6, 22); }
      return l2 ? (t > T.heat - .2 ? S.tag(790, 1600, 'شوية إلك', t - T.heat, { size: 62, c: '#FFD23E' }) + S.tag(300, 1600, 'والباقي للهوى', t - T.heat - .15, { size: 56, c: '#FF9F5A' }) : S.word(540, 1610, 'تروح للهوى!', t - T.lost + .2, { size: 150, w: 34, c: '#FFA243' })) : t > T.wat ? S.word(540, 1610, 'ياخذ الحرارة', t - T.take + .2, { size: 140, w: 32, c: '#FFA243' }) : '';
    } },
    { from: 'L3-0.1', enter: { type: 'whipR' }, draw(lt, t) {
      const c = S.set('car', camera([{ t: T.L3, x: 540, y: 960, z: 1.06 }, { t: at('L4'), x: 580, y: 960, z: 1.16 }], t, E.inout)); driver(t, { mouth: 'smile', open: 0, brow: .3 }); S.over('car', DASH); S.kreti(180, 1330, 84, -6); warm(t); const p = Math.max(0, S.pop(t, T.fan - .3));
      if (p) G(290, 960, 0, p * .9, p * .9, () => { C(0, 0, 128, '#39435C', 14); for (let q = 0; q < 4; q++) G(0, 0, t * 900 + q * 90, 1, 1, () => C(54, 0, 50, '#8FD8FF', 9, 26)); C(0, 0, 24, '#FFD23E', 10); P('M120 60 L86 122 L118 122 L98 176 L164 104 L130 104 L152 60Z', '#FFD23E', 11); });
      return S.tag(540, 1600, 'كهرباء قليلة بس', t - T.fan - .1, { size: 70, c: GR });
    } },
    { from: 'L4-0.1', enter: { type: 'whipL' }, draw(lt, t) {
      const a = t > T.ac - .1, co = t > T.comp - .3; S.set('stage', camera([{ t: T.L4, x: 540, y: 1060, z: 1.03 }, { t: T.ac, x: 540, y: 1060, z: 1.09 }, { t: at('L5'), x: 540, y: 1060, z: 1.14 }], t, E.inout)); S.soft(540, 1362, 260, 36, .3);
      if (!co) { const pr = a ? Math.exp(-(t - T.ac + .1) * 7) * 24 : 0; G(540, 1190 + pr, 0, 1, 1, () => { P('M-190 -120 C-190 -160 190 -160 190 -120 L190 130 C190 170 -190 170 -190 130Z', a ? '#5AC8FF' : '#E9DCF8', 16); for (let k = 0; k < 3; k++) G(0, 0, k * 60, 1, 1, () => { L('M0 -100 L0 100 M-30 -78 L0 -52 L30 -78 M-30 78 L0 52 L30 78', 24); L('M0 -100 L0 100 M-30 -78 L0 -52 L30 -78 M-30 78 L0 52 L30 78', 8, '#fff'); }); }); }
      else { S.engine(500, 1240, .74, t, { heat: .4, face: { mouth: 'sad', browA: 1, open: .7 }, rot: S.wob(t, 2) * 2 }); G(770, 1130, 0, .9, .9, () => { L('M-176 250 L-118 -8 M-146 280 L62 142', 15); C(0, 40, 130, '#5AC8FF', 14, 122); C(0, 122, 32, '#39435C', 11); G(0, 122, t * 600, 1, 1, () => L('M-20 0 L20 0 M0 -20 L0 20', 9, '#C9D3DE')); G(0, 4, 0, .82, .82, () => S.face({ mouth: 'teeth', browA: -1, lid: '#fff' })); }); }
      gauge(540, 860, 1.05, lerp(.85, .2, S.ease(t, T.ac, T.comp + 1))); fuel(850, 830, .7); return a ? S.word(540, 1610, co ? 'يصرف بنزين!' : 'زر التبريد', t - (co ? T.comp - .3 : T.ac), { size: 150, w: 34, c: co ? RED : '#7FE0FF', rot: co ? -3 : 0 }) : '';
    } },
    { from: 'L5-0.1', enter: { type: 'whipU' }, draw(lt, t) {
      const cd = t > T.cold - .3; S.set('stage', camera([{ t: T.L5, x: 540, y: 1060, z: 1.04 }, { t: T.cold, x: 540, y: 1060, z: 1.12 }, { t: at('L6'), x: 540, y: 1060, z: 1.16 }], t, E.inout)); S.soft(420, 1400, 270, 40, .3); S.engine(430, 1220, .82, t, { off: cd ? false : true, face: cd ? { mouth: 'sad', browA: 1, open: S.blink(t), look: [.4, -.3] } : {} }); S.clock(850, 1160, .74 * Math.max(0, S.pop(t, T.L5 + .1)), 5 * S.ease(t, T.L5 + .2, T.min + .6), { arc: true, hr: 7 });
      S.tint('rgba(175,205,255,.42)'); snow(t);
      return cd ? S.word(540, 1610, 'محرك بارد', t - T.cold + .2, { size: 150, w: 34, c: '#7FE0FF' }) : S.word(540, 780, 'كم دقيقة', t - T.min + .3, { size: 170, w: 34, c: GR });
    } },
    { from: 'L6-0.1', enter: { type: 'iris', x: 540, y: 960 }, draw(lt, t) {
      S.set('car', camera([{ t: T.L6, x: 540, y: 960, z: 1.12 }, { t: T.end + 1.2, x: 540, y: 960, z: 1.02 }], t, E.inout)); const q = t > T.coat - .3; driver(t, { mouth: 'smile', open: S.blink(t), look: [-.8, 0], brow: .4 });
      S.person(305 + Math.sin(t * 44) * 2.5, 1010, .62, { h: 460, shirt: '#3F6FD8', shirtS: '#2F4FA8', collar: false, l: { x: -90, y: 190, r: 50, pose: 'open', over: 1 }, r: { x: 90, y: 230, r: -50, pose: 'open', over: 1 }, mid() { P('M-78 -14 C-60 40 60 40 78 -14 C92 30 70 92 0 92 C-70 92 -92 30 -78 -14Z', '#E8705A', 14); L('M-48 34 L-44 72 M-16 44 L-15 82 M16 44 L15 82 M48 34 L44 72', 8, '#FFF3DC'); }, head: { hair: 'curly', stache: false, mouth: 'zip', look: [q ? 0 : .8, 0], brow: .8, browA: .8, open: S.blink(t, 1), blush: .6 } }); S.over('car', DASH); S.kreti(180, 1330, 84, -6); warm(t);
      return t > T.fol ? S.brand(t - T.fol) : t > T.share ? S.word(540, 1600, 'يطفيها ويرجف؟', t - T.share, { size: 130, w: 32, rot: -3 }) : S.word(540, 1600, 'تدفئة لو قبوط؟', t - T.L6 - .4, { size: 130, w: 32 });
    } }
  ];
})();
