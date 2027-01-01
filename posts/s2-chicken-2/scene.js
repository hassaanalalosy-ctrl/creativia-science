(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L, C, K } = S;
  const A = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, at(v)])), T = A({ zfr: 'L0:زفرة', see: 'L0:نشوف', L1: 'L1', fresh: 'L1:الطازج', L2: 'L2', sour: 'L2:حامضة', bad: 'L2:خربان', toss: 'L2:ترميه', L3: 'L3', pink: 'L3:الوردي', blood: 'L3:دم', water: 'L3:شربه', cold: 'L3:التبريد', dye: 'L3:صبغة', L4: 'L4', vin: 'L4:بالخل', lem: 'L4:الليمون', bac: 'L4:البكتيريا', no: 'L8:لا', fly: 'L4:يطير', L5: 'L5', wipe: 'L5:امسحه', wash: 'L5:واغسل', L6: 'L6', deg: 'L6:74', L7: 'L7', mom: 'L7:أمك', know: 'L7:نعرف', L8: 'L8', share: 'L8:دزه', fol: 'L8:وتابعنا', end: 'L8:end' });
  const TOP = 'M-10 1226 L1090 1226 L1090 1930 L-10 1930Z', GC = ['#7DCB4E', '#C77DE0', '#F2B63C', '#5FC7C0'];
  const cook = (o = {}) => S.person(540, 905, .82, Object.assign({ h: 440, apron: true }, o));
  function tap(t, on) { S.tube('M706 1262 L706 1060 C706 950 560 950 560 1040 L560 1070', '#C9D3DE', 34, 12); S.C(706, 1268, 46, '#C9D3DE', 12, 20); S.tube('M720 1120 L790 1096', '#C9D3DE', 18, 10); if (on) { const w = 20 + S.wob(t, 5) * 3; P(`M${560 - w} 1080 L${560 + w} 1080 L${560 + w + 6} 1262 L${560 - w - 6} 1262Z`, '#8FD8FF', 11); L('M556 1092 L554 1250', 8, 'rgba(255,255,255,.8)'); } }
  const plates = () => G(930, 1330, 0, 1, 1, () => { [0, 1, 2].forEach(k => P(`M-110 ${40 - k * 26} C-90 ${66 - k * 26} 90 ${66 - k * 26} 110 ${40 - k * 26} C70 ${28 - k * 26} -70 ${28 - k * 26} -110 ${40 - k * 26}Z`, k % 2 ? '#CDEBFF' : '#fff', 11)); });
  const hop = t => [[440, 1250, 880, 1300, 1.1], [560, 1240, 960, 1290, 1.9], [470, 1290, 900, 1270, 2.8]].forEach((q, i) => { const u = ((t - q[4] * .5) % 1.6) / 1.6; if (t < q[4] * .5) return; const v = S.ease(u, 0, .6, E.inout); S.germ(lerp(q[0], q[2], v), lerp(q[1], q[3], v) - Math.sin(v * 3.14) * 220, .3, t, { ph: i, col: GC[(i + 1) % 4], rot: v * 300, face: { mouth: 'teeth' } }); });
  const splash = (t, k) => { for (let i = 0; i < 12; i++) { const u = (t * 1.5 + i / 12) % 1, a = -2.7 + i * .21, r = 90 + u * 230; ctx.save(); ctx.globalAlpha = (1 - u) * k; G(560 + Math.cos(a) * r, 1270 + Math.sin(a) * r + u * u * 170, 0, .44, .44, () => P('M0 -46 C-28 0 -22 28 0 28 C24 28 26 0 0 -46Z', '#8FD8FF', 20)); ctx.restore(); } };
  // the party on the chicken: germs dance on it (the damage is moving from frame 1)
  const party = (t, x, y, s, k = 1, f) => [[-120, -60], [10, -120], [130, -70], [-40, 10], [90, 20]].forEach((q, i) => { const p = Math.max(0, S.pop(t, .05 + i * .07)) * k; if (p <= 0) return; S.germ(x + q[0] * s, y + q[1] * s - Math.abs(S.wob(t, 2.2, i)) * 24 * s, .34 * s * p, t, { ph: i * 2, col: GC[i % 4], rot: S.wob(t, 1.1, i) * 14, face: f || { mouth: i % 2 ? 'teeth' : 'smile', open: S.blink(t, i) } }); });
  // a comment from the viewers: a bubble with a small cross face inside (no fake text)
  const comment = (t, x, y, t0, i) => { const p = Math.max(0, S.pop(t, t0)); if (!p) return; const dy = S.wob(t, .8, i) * 14; G(x, y + dy, S.wob(t, .6, i) * 4, p, p, () => { S.bubble(0, 0, 210, 150, i % 2 ? -90 : 90, 120); G(0, -6, 0, .62, .62, () => S.face({ mouth: i % 3 ? 'sad' : 'flat', browA: -1, look: [i % 2 ? .6 : -.6, 0], lid: '#fff' })); }); };
  const board = (x, y, w = 380) => { S.soft(x, y + 30, w * .55, 20, .3); P(`M${x - w / 2} ${y - 16} L${x + w / 2} ${y - 16} L${x + w / 2} ${y + 20} L${x - w / 2} ${y + 20}Z`, '#E8B878', 12); L(`M${x - w / 2 + 30} ${y} L${x + w / 2 - 30} ${y}`, 6, '#C99858'); };
  const stink = (t, x, y, c, k) => { for (let j = 0; j < 3; j++) { const u = (t * .6 + j / 3) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(u * 3.14) * k; L(`M${x - 80 + j * 80} ${y - u * 140} c-26 -24 26 -44 0 -70 c-26 -24 26 -44 0 -70`, 12, c); ctx.restore(); } };
  const bag = (x, y, s, t, lq) => G(x, y, 0, s, s, () => { S.chicken(0, 0, .62, { face: { mouth: 'smile', open: S.blink(t, 3) } }); ctx.save(); ctx.beginPath(); ctx.rect(-260, 56 - 44 * lq, 520, 200); ctx.clip(); P('M-250 30 C-250 96 -200 118 0 118 C200 118 250 96 250 30Z', 'rgba(244,140,160,.78)', 0); ctx.restore(); P('M-250 -120 C-270 -20 -262 80 -230 104 C-170 130 170 130 230 104 C262 80 270 -20 250 -120 C200 -160 150 -110 110 -150 L-110 -150 C-150 -110 -200 -160 -250 -120Z', 'rgba(230,245,255,.28)', 11); L('M-200 -90 C-214 -20 -210 40 -190 70', 9, 'rgba(255,255,255,.85)'); });
  const bin = (x, y, p, t) => G(x, y, 0, p, p, () => { P('M-96 -120 L96 -120 L80 110 C78 124 -78 124 -80 110Z', '#6A7488', 13); L('M-40 -90 L-34 90 M0 -90 L0 90 M40 -90 L34 90', 8, '#8A93A8'); P('M-112 -150 L112 -150 L112 -118 L-112 -118Z', '#8A93A8', 12); });

  CINE.scenes = [
    // 1 · the sink: the same man of wash-chicken reads the comments on his phone; the bacteria party again on the chicken
    { from: 0, draw(lt, t) {
      S.set('sink', camera([{ t: 0, x: 540, y: 930, z: 1.1 }, { t: T.zfr, x: 540, y: 920, z: 1.04 }, { t: at('L1'), x: 540, y: 940, z: 1.02 }], t, E.inout));
      const up = t > T.see - .2;
      cook({ l: up ? { x: -262, y: -40, r: -16, pose: 'open' } : { x: -214, y: 520, r: 178 }, r: { x: 402, y: 196, r: -6, pose: 'wrap' }, head: up ? { mouth: 'grin', brow: .8, browA: -.3, look: [-.2, .1], open: 1.05 } : { mouth: 'wavy', brow: 1, browA: .8, look: [1, .5], open: S.blink(t) },
        after() { S.behindHold([402, 196, -6], () => S.phone(400, 6, .74, t, { limbs: false, rot: S.wob(t, 1.6) * 2, face: { mouth: 'o', browA: 1, open: 1.1 } }), [[502, 40, 0], [502, 78, 0], [501, 116, 0], [498, 152, 0]], [302, 104, 205]); } });
      S.over('sink', TOP); plates(); S.soft(520, 1386, 200, 34, .4); S.chicken(500, 1318, .74, { face: { mouth: 'sad', browA: 1, look: [.6, -.8] } }); party(t, 500, 1300, 1); tap(t, true); splash(t, 1); hop(t);
      [[200, 700, .05], [860, 620, .4], [200, 1000, .75]].forEach((q, i) => comment(t, q[0], q[1], q[2], i));
      return '';
    } },
    // 2 · the kitchen: a fresh chicken on the board smells a little and the dog likes it; a sour one goes in the bin
    { from: 'L1-0.1', enter: { type: 'whipR' }, draw(lt, t) {
      S.set('kitchen', camera([{ t: T.L1, x: 700, y: 1240, z: 1.24 }, { t: T.L2, x: 740, y: 1220, z: 1.18 }, { t: T.toss, x: 720, y: 1230, z: 1.14 }, { t: at('L3'), x: 720, y: 1230, z: 1.12 }], t, E.inout));
      const g = S.ease(t, T.sour - .3, T.sour + .2), gone = S.ease(t, T.toss - .2, T.toss + .35, E.inout), run = S.ease(t, T.bad - .2, T.bad + .6, E.inout);
      board(800, 1410, 420);
      const cx = lerp(800, 610, gone), cy = lerp(1340, 1300, gone) - Math.sin(gone * 3.14) * 160;
      if (gone < 1) { ctx.save(); if (g) ctx.filter = `hue-rotate(${-60 * g}deg) saturate(${1 - .2 * g})`; S.chicken(cx, cy, .7 * (1 - gone * .5), { rot: gone * -40, face: g > .5 ? { mouth: 'wavy', browA: 1, look: [0, 1], open: .8 } : { mouth: 'smile', open: S.blink(t) } }); ctx.restore(); }
      if (t > T.toss - .6) bin(610, 1330, Math.max(0, S.pop(t, T.toss - .6)), t);
      if (t < T.sour) stink(t, 800, 1210, 'rgba(255,255,255,.9)', .8); else if (gone < .5) stink(t, 800, 1210, '#8ED05A', g);
      S.dog(lerp(930, 1240, run), 1640, .7, t, { flip: 1, open: t > T.sour - .1 ? 0 : S.blink(t, 2) });
      return '';
    } },
    // 3 · the poultry shop (new set): the pink liquid in the bag is mostly water from the cold chilling bath
    { from: 'L3-0.1', enter: { type: 'zoom', x: 740, y: 1350 }, draw(lt, t) {
      S.set('butcher', camera([{ t: T.L3, x: 540, y: 1000, z: 1.12 }, { t: T.water, x: 560, y: 980, z: 1.06 }, { t: at('L4'), x: 560, y: 990, z: 1.04 }], t, E.inout));
      const th = t > T.water - .2;
      S.person(300, 960, .74, { h: 440, apron: true, shirt: '#E8705A', shirtS: '#B84E3C', l: { x: -214, y: 520, r: 178 }, r: th ? { x: 262, y: -20, r: 20, pose: 'point' } : { x: 300, y: 380, r: -60, pose: 'point' }, head: { hair: 'curly', stache: true, mouth: t > T.blood - .2 && t < T.water ? 'grin' : 'smile', look: th ? [.9, -.4] : [.9, .6], brow: .5, open: S.blink(t) } });
      S.over('butcher', S.COUNTER);
      bag(720, 1300, .9, t, S.ease(t, T.pink - .4, T.pink + .3));
      if (t > T.blood - .2 && t < T.water + .2) { const p = Math.max(0, S.pop(t, T.blood - .2)); G(900, 1070, 0, p, p, () => { P('M0 -70 C-40 -10 -44 40 0 44 C44 40 40 -10 0 -70Z', '#D8303E', 12); L('M-60 -70 L60 60 M60 -70 L-60 60', 22); L('M-60 -70 L60 60 M60 -70 L-60 60', 10, '#FF5D6C'); }); }
      if (th) { const p = Math.max(0, S.pop(t, T.water - .2)); G(770, 790, 0, p, p, () => { S.cloud(0, 0, 420, 300, { dots: [[-60, 200], [-120, 260]] }); P('M-150 -20 L150 -20 L130 110 L-130 110Z', '#8FD8FF', 12); S.chicken(0, 10, .34, { face: { mouth: 'o', open: 1.1, browA: 1 } }); [[-110, -40], [110, -46], [70, -70]].forEach((q, i) => { P(`M${q[0] - 24} ${q[1] - 24} L${q[0] + 24} ${q[1] - 24} L${q[0] + 24} ${q[1] + 24} L${q[0] - 24} ${q[1] + 24}Z`, '#E6F8FF', 9); }); if (t > T.cold) for (let k = 0; k < 4; k++) { const u = (t * .8 + k / 4) % 1; S.drop(-60 + k * 40, 60 - u * 60 + 20, .16, t, {}); } }); }
      return t > T.dye - .1 ? S.tag(740, 1520, 'مي + صبغة اللحم', t - T.dye, { size: 52, c: '#FFB3C4' }) : '';
    } },
    // 4 · back at the sink: vinegar and lemon do not make it safe, the water still splashes; then the fix: pat it with a damp paper towel, wash the hands
    { from: 'L4-0.1', enter: { type: 'whipD' }, draw(lt, t) {
      S.set('sink', camera([{ t: T.L4, x: 540, y: 960, z: 1.12 }, { t: T.bac, x: 540, y: 940, z: 1.05 }, { t: T.L5, x: 540, y: 930, z: 1.1 }, { t: T.wash, x: 540, y: 930, z: 1.05 }, { t: at('L6'), x: 540, y: 930, z: 1.04 }], t, E.inout));
      const fix = t > T.L5 - .1, w = t > T.wash - .25, on = !fix ? t > T.fly - .6 : w, sq = t > T.lem - .3;
      const pat = fix && !w ? Math.abs(S.wob(t, 1.6)) : 0;
      cook({ l: w ? { x: -30 + S.wob(t, 2) * 10, y: 330, r: 60, pose: 'open', over: 1 } : fix ? { x: -354, y: 330 + pat * 24, r: 176, pose: 'open', over: 1 } : { x: -250, y: 200, r: 78, pose: 'hold', flip: 1, over: 1 },
        r: w ? { x: 80 - S.wob(t, 2) * 10, y: 340, r: -60, pose: 'open', over: 1 } : { x: 214, y: 560, r: -178, pose: 'open' },
        mid() { if (fix) return; S.hand(-250, 200, 78, 1, 'holdBack', 1, { cuff: false }); if (sq) S.lemon(-146, 190, .62, { rot: -80 }); else G(-146, 190, 0, 1.15, 1.15, () => { P('M-34 -90 L34 -90 L40 60 C40 80 -40 80 -40 60Z', '#F4ECD8', 12); P('M-20 -130 L20 -130 L24 -90 L-24 -90Z', '#C8503E', 11); P('M-40 -20 L40 -20 L40 30 L-40 30Z', '#FFF3B0', 0); }); },
        head: { mouth: fix ? 'smile' : (t > T.bac - .2 ? 'panic' : 'smile'), open: S.blink(t), look: [-.2, .95], brow: t > T.bac - .2 && !fix ? 1 : .3, browA: t > T.bac - .2 && !fix ? .8 : 0 },
        after() { if (w) [[-130, 260, 30], [10, 250, 28], [160, 270, 30], [-40, 420, 30], [110, 430, 24], [-110, 400, 24]].forEach((q, i) => { const y = q[1] + S.wob(t, 1.4, i) * 8; C(q[0] + S.wob(t, 1, i) * 8, y, q[2], 'rgba(255,255,255,.93)', 9); C(q[0] - 8, y - 9, q[2] * .28, '#CDEBFF', 0); }); } });
      S.over('sink', TOP); plates(); if (fix) { board(250, 1330, 330); S.chicken(250, 1270, .5, { face: { mouth: 'smile', open: S.blink(t, 1) } }); } else S.soft(520, 1386, 200, 34, .4); if (!fix) S.chicken(500, 1318, .74, { face: fix ? { mouth: 'smile', open: S.blink(t, 1) } : { mouth: 'flat', look: [.4, -.9] } });
      if (fix && !w) G(540, 905, 0, .82, .82, () => { const y = 330 + pat * 24; G(-300, -10, 0, 1, 1, () => { P(`M-190 ${y + 40} L60 ${y + 30} L76 ${y + 130} L-180 ${y + 140}Z`, '#F4FAFF', 11); L(`M-150 ${y + 70} L30 ${y + 66} M-140 ${y + 100} L40 ${y + 96}`, 6, '#BFE0F4'); }); S.hand(-354, y, 176, 1, 'open', 1); });
      if (!fix) { party(t, 500, 1250, 1, 1, t > T.bac - .2 ? { mouth: 'teeth' } : null); if (sq) for (let k = 0; k < 3; k++) { const u = (t * 1.2 + k / 3) % 1; ctx.save(); ctx.globalAlpha *= 1 - u; G(500 + (k - 1) * 20, 1090 + u * 160, 0, .26, .26, () => P('M0 -46 C-28 0 -22 28 0 28 C24 28 26 0 0 -46Z', '#FFE066', 18)); ctx.restore(); } }
      tap(t, on); if (!fix && on) splash(t, S.ease(t, T.fly - .4, T.fly + .2));
      return '';
    } },
    // 5 · the kitchen again: the heat finishes the job, 74 degrees inside the chicken
    { from: 'L6-0.1', enter: { type: 'iris', x: 500, y: 1300 }, draw(lt, t) {
      const f = S.ease(t, T.L6, T.L6 + .4), d = S.ease(t, T.L6 + .2, T.deg + .5); S.set('kitchen', camera([{ t: T.L6, x: 420, y: 1150, z: 1.3 }, { t: T.deg, x: 440, y: 1140, z: 1.38 }, { t: at('L7'), x: 440, y: 1140, z: 1.42 }], t, E.inout));
      for (let k = 0; k < 7; k++) { const x = 170 + k * 56, h = (70 + 34 * Math.abs(S.wob(t, 2.3, k * 1.7))) * f; P(`M${x - 26} 1398 C${x - 34} ${1398 - h * .5} ${x - 6} ${1398 - h * .6} ${x} ${1398 - h} C${x + 8} ${1398 - h * .6} ${x + 34} ${1398 - h * .5} ${x + 26} 1398Z`, k % 2 ? '#FF8A3D' : '#FFC23E', 9); }
      S.chicken(330, 1228, .62, { done: d, face: d > .5 ? { mouth: 'smile', open: 0, squeeze: true, brows: false } : { mouth: 'flat', look: [0, 1] } }); for (let k = 0; k < 3; k++) { const u = (t * .5 + k / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * 3.14) * d * .8; L(`M${260 + k * 80} ${1120 - u * 120} c-24 -28 24 -46 0 -76`, 14, '#fff'); ctx.restore(); }
      [[210, 1130], [330, 1096], [450, 1130], [520, 1190], [140, 1200]].forEach((q, i) => { const u = S.ease(t, T.L6 + .3 + i * .16, T.L6 + .7 + i * .16); if (u >= 1) return; S.germ(q[0], q[1] - u * 80, .4 * (1 - u), t, { ph: i, col: GC[i % 4], face: { mouth: 'o', browA: 1, open: 1.15 } }); }); S.thermo(700, 1130, .84, .12 + .7 * d, { c: '#FF5D4A' });
      return t > T.deg - .1 ? S.word(540, 1470, S.ltr('74°'), t - T.deg + .1, { size: 210, w: 38, c: '#FFA243' }) + S.tag(540, 1650, 'بداخل الدجاجة', t - T.deg, { size: 50, c: '#FFC98A' }) : '';
    } },
    // 6 · the sitting room: mother is not wrong, she learned it this way
    { from: 'L7-0.1', enter: { type: 'whipL' }, draw(lt, t) {
      S.set('living', camera([{ t: T.L7, x: 540, y: 1050, z: 1.16 }, { t: T.know, x: 540, y: 1040, z: 1.1 }, { t: at('L8'), x: 540, y: 1040, z: 1.08 }], t, E.inout));
      const k = t > T.know - .2;
      S.soft(360, 1400, 170, 30, .35); S.person(360, 960, .62, { h: 440, shirt: '#E8705A', shirtS: '#B84E3C', collar: false, l: { x: -122, y: 440, r: 168, pose: 'open', over: 1, el: .9 }, r: { x: 122, y: 440, r: -168, pose: 'open', over: 1, el: .9 }, mid: () => S.legs(0, 0, 1, { c: '#3F6FD8' }), head: { hair: 'scarf', scarf: '#3F6FD8', stache: false, mouth: k ? 'grin' : 'smile', look: [.6, 0], brow: .5, open: S.blink(t, 1), blush: .5 } });
      S.soft(730, 1400, 170, 30, .35); S.person(730, 960, .62, { h: 440, apron: true, l: { x: -262, y: -20, r: -16, pose: 'point' }, r: { x: 122, y: 440, r: -168, pose: 'open', over: 1, el: .9 }, mid: () => S.legs(0, 0, 1, {}), head: { mouth: 'smile', look: [-.7, 0], brow: .6, open: S.blink(t) } });
      if (k) { const p = Math.max(0, S.pop(t, T.know - .2)); G(540, 810, 0, p, p, () => { C(0, 0, 70, '#FFE066', 13); L('M-24 66 L24 66 M-20 90 L20 90', 14); [0, 1, 2, 3, 4].forEach(i => { const a = -2.6 + i * .5; L(`M${Math.cos(a) * 96} ${Math.sin(a) * 96} L${Math.cos(a) * 130} ${Math.sin(a) * 130}`, 12, '#FFE066'); }); }); }
      return '';
    } },
    // 7 · lunch outside: the cooked chicken, mother and son, and the dog finally gets a piece
    { from: 'L8-0.1', enter: { type: 'morph' }, draw(lt, t) {
      S.set('patio', camera([{ t: T.L8, x: 540, y: 970, z: 1.08 }, { t: T.end + 1.2, x: 540, y: 970, z: 1.02 }], t, E.inout)); const sh = t > T.no - .1;
      S.person(290, 925, .72, { h: 470, apron: true, l: { x: -214, y: 520, r: 178 }, r: { x: 262, y: lerp(560, 20, S.ease(t, T.L8 + .1, T.L8 + .5, E.out)), r: 24, pose: 'point' }, head: { mouth: 'smile', look: [1, 0], brow: .6, browA: -.4, open: S.blink(t) } });
      S.person(790, 925, .72, { h: 470, shirt: '#E8705A', shirtS: '#B84E3C', collar: false, l: { x: -214, y: 520, r: 178 }, r: { x: 214, y: 520, r: -178 }, head: { hair: 'scarf', scarf: '#3F6FD8', stache: false, mouth: sh ? 'grin' : 'wavy', look: sh ? [-.4, .6] : [-1, 0], brow: .9, browA: .7, open: S.blink(t, 1) } }); S.over('patio', S.COUNTER);
      S.soft(540, 1410, 260, 36, .35); G(540, 1392, 0, 1, 1, () => { P('M-270 0 C-220 66 220 66 270 0 C200 -28 -200 -28 -270 0Z', '#fff', 13); }); S.chicken(530, 1316, .72, { done: 1, face: { mouth: 'smile', open: S.blink(t, 2) } });
      S.soft(170, 1650, 110, 18, .35); S.dog(170, 1500, .56, t, { open: S.blink(t, 3) });
      return t > T.fol ? S.brand(t - T.fol) : '';
    } }
  ];
})();
