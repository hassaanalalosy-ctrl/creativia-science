(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L } = S, K = S.K;
  const T = Object.fromEntries(Object.entries({ thief: 'L0:حرامي', steal: 'L0:ويسرق', lunch: 'L0:غداك', L1: 'L1', iron: 'L1:الحديد', beans: 'L1:بالفاصوليا', blood: 'L1:ودمك', L2: 'L2', door: 'L2:ويريد', tea: 'L2:الجاي', tan: 'L2:التانين', L3: 'L3', grab: 'L3:تمسك', shut: 'L3:يدخل', L4: 'L4', less: 'L4:قلل', num: 'L4:37', L5: 'L5', no: 'L5:طبعاً', iraq: 'L5:احنا', L6: 'L6', hour: 'L6:ساعة', half: 'L6:للنص', L7: 'L7', squeeze: 'L7:ليمون', help: 'L7:يساعد', L8: 'L8', preg: 'L8:للحامل', an: 'L8:فقر', L9: 'L9', pour: 'L9:يصب', follow: 'L9:وتابعنا', end: 'L9:end' }).map(([k, v]) => [k, at(v)]));
  const TOP = 'M-10 1232 L1090 1232 L1090 1930 L-10 1930Z M62 1350 C62 1190 1010 1190 1010 1350 Z';
  const pt = (c, x, y) => [540 + (x - clamp(c.x, 540 / c.z, 1080 - 540 / c.z)) * c.z, 960 + (y - clamp(c.y, 960 / c.z, 1920 - 960 / c.z)) * c.z];
  // the table: set, somebody behind it, then the table top again over them
  function table(cam, who) { const c = S.set('dining', cam); who && who(); S.over('dining', TOP); return c; }
  const man = (o, x = 540) => S.person(x, 905, .82, Object.assign({ h: 440 }, o));
  const dish = (o = {}) => { S.soft(400, 1392, 230, 34, .35); S.plate(400, 1366, .88, o); };
  const glass = (t, o = {}) => { S.soft(812, 1426, 130, 26, .35); S.istikan(812, 1330, 1, Object.assign({ steam: t }, o)); };

  const door = (u) => { // the way into the blood: the lit door of the plate, with a gate that closes (u 1 = shut)
    if (u > 0) { ctx.save(); ctx.beginPath(); ctx.rect(400, 740, 280, 432); ctx.clip(); G(0, (u - 1) * 440, 0, 1, 1, () => { P('M410 750 L670 750 L670 1168 L410 1168Z', '#8A3E1A', 14); for (let k = 0; k < 4; k++) L(`M${450 + k * 60} 770 L${450 + k * 60} 1150`, 12, '#5C2A14'); }); ctx.restore(); }
  };
  const sign = () => { L('M300 1180 L300 1010', 26); L('M300 1180 L300 1010', 10, '#C98A44'); P('M190 900 L384 900 L420 950 L384 1000 L190 1000Z', '#FFF3DC', 12); };
  const signText = (c, q) => { const p = pt(c, 292, 948); return q <= 0 ? '' : `<div style="position:absolute;left:${p[0]}px;top:${p[1]}px;translate:-50% -50%;font-weight:900;font-size:${46 * c.z}px;color:${K};direction:rtl;transform:scale(${E.spring(q, 15, .6)})">للدم</div>`; };

  CINE.scenes = [
    { from: 0, draw(lt, t) { // the hook: a thief climbs out of the tea glass and goes for the lunch
      const c = camera([{ t: 0, x: 800, y: 1215, z: 1.8 }, { t: T.thief + .2, x: 812, y: 1230, z: 2.1 }, { t: T.steal - .1, x: 812, y: 1225, z: 2.15 }, { t: T.lunch - .1, x: 540, y: 1000, z: 1.1 }, { t: T.L1, x: 540, y: 1000, z: 1.12 }], t, E.inout);
      const up = E.spring(t - .15, 7, .7), jump = S.ease(t, T.steal - .1, T.lunch - .1, E.inout), look = t < T.steal ? 0 : 1;
      table(c, () => man({ l: { x: -270, y: -50, r: -18, pose: 'open' }, r: { x: 270, y: -60, r: 18, pose: 'open' }, head: look ? { mouth: 'panic', brow: 1, browA: .8, look: [-.4, 1], open: 1.1 } : { mouth: 'smile', open: S.blink(t), look: [-.7, .7], brow: .2 } }, lerp(60, 430, S.ease(t, T.steal - .2, T.lunch - .1))));
      dish(); const x = lerp(812, 470, jump), y = lerp(1240 - 96 * up, 1236, jump) - Math.sin(jump * 3.14) * 210;
      const th = () => S.thief(x, y, .74, t, { legs: jump > .05, walk: jump > .98, flip: true, rot: -Math.sin(jump * 3.14) * 24, l: [-104, jump > .9 ? 0 : -50], r: jump > .95 ? [96, 60] : [104, -50], face: { look: [t < T.steal ? S.wob(t, 1.1) : .9, jump > .9 ? .6 : 0], m: 'grin' } });
      if (jump < .3) { ctx.save(); ctx.beginPath(); ctx.rect(400, 600, 800, 634); ctx.clip(); th(); ctx.restore(); }
      glass(t, { lvl: 1, steam: jump > .3 ? t : 0 }); if (jump >= .3) th();
      return t > T.lunch - .15 ? S.word(540, 1610, 'حرامي!', t - T.lunch + .15, { size: 170, w: 34, rot: -4, c: '#FF6B6B', a: 1 - S.ease(t, T.L1 - .3, T.L1 - .1) }) : '';
    } },
    { from: 'L1', enter: { type: 'none' }, draw(lt, t) { // what it steals: iron
      const c = camera([{ t: T.L1, x: 540, y: 1000, z: 1.12 }, { t: T.iron, x: 480, y: 925, z: 1.3 }, { t: at('L2'), x: 470, y: 925, z: 1.34 }], t, E.inout);
      table(c, () => man({ l: { x: -270, y: -50, r: -18, pose: 'open' }, r: { x: 270, y: -60, r: 18, pose: 'open' }, head: { mouth: 'flat', brow: .7, look: [-.4, 1], open: S.blink(t) } }, 430));
      dish(); glass(t); const q = Math.max(0, S.pop(t, T.iron - .1)), run = S.ease(t, T.L1 - .05, T.L1 + .5);
      S.thief(lerp(470, 672, run), 1250, .66, t, { flip: run < 1, walk: run < 1, face: { look: [-.9, 0] } });
      for (let k = 0; k < 3; k++) { const p = Math.max(0, S.pop(t, T.iron - .1 + k * .16)); if (p) S.iron([512, 366, 236][k], [1236, 1186, 1262][k] + 60 * (1 - p), [.8, .68, .58][k] * p, t, { ph: k * 2, l: [-116, -50], r: [116, -40], face: { look: [0, 0], open: S.blink(t, k) } }); }
      let h = ''; if (t > T.blood) h += S.tag(540, 1685, 'يحمل الأوكسجين بدمك', t - T.blood, { size: 60, c: '#FF9B9B' }); return h;
    } },
    { from: 'L2-0.1', enter: { type: 'zoom', x: 520, y: 1400 }, draw(lt, t) { // the gut: iron walks to the door of the blood, tea pours down
      const c = camera([{ t: T.L2, x: 540, y: 1060, z: 1.02 }, { t: T.tea, x: 540, y: 1040, z: 1.16 }, { t: T.tan, x: 540, y: 1060, z: 1.1 }, { t: T.L3, x: 540, y: 1080, z: 1.2 }, { t: T.shut, x: 540, y: 1060, z: 1.26 }, { t: at('L4'), x: 540, y: 1060, z: 1.3 }], t, E.inout), hit = t > T.shut ? Math.exp(-(t - T.shut) * 6) : 0, sh = S.shake(t, 16 * hit);
      S.set('gut', { x: c.x + sh[0], y: c.y + sh[1], z: c.z }); sign(); door(S.ease(t, T.shut - .25, T.shut + .05, E.in));
      const tea = S.ease(t, T.tea - .2, T.tea + .35, E.in), teaOut = S.ease(t, T.tan + .3, T.tan + .9), g = t > T.grab - .1;
      const spots = [[540, 1270, .72], [300, 1370, .92], [790, 1380, .95]], from = [[540, 1800], [120, 1840], [980, 1840]];
      if (tea > 0 && teaOut < 1) { ctx.save(); ctx.globalAlpha = 1 - teaOut; ctx.save(); ctx.beginPath(); ctx.rect(0, -200, 1080, 200 + lerp(-60, 1400, tea)); ctx.clip(); const w = 90 + S.wob(t, 3) * 8, yb = 1330; P(`M${540 - w} -80 C${520 - w} 400 ${560 - w} 800 ${530 - w} ${yb} L${550 + w} ${yb} C${530 + w} 800 ${570 + w} 400 ${540 + w} -80Z`, '#B4561F', 16); S.fill(`M${570} -80 C590 400 560 800 ${590} ${yb - 20} L${610} ${yb - 20} C590 800 620 400 ${600} -80Z`, '#E08A4A'); ctx.restore(); if (tea >= 1) { S.C(540, 1340, 250, '#B4561F', 16, 54); S.C(540, 1332, 170, '#D9702E', 0, 30); } ctx.restore(); }
      spots.map((q, i) => i).forEach(i => { const u = S.ease(t, T.L2 + i * .12, T.door + .5 + i * .15), x = lerp(from[i][0], spots[i][0], u), y = lerp(from[i][1], spots[i][1], u), s = lerp(1.2, spots[i][2], u), sc = t > T.tea - .1, side = [1, 1, -1][i];
        const v = E.spring(t - T.tan + .15 - i * .12, 8, .75), tx = lerp(540, x + side * 170 * s, clamp(v)) + (g ? -side * 40 * s * S.ease(t, T.grab - .1, T.grab + .2) : 0), ty = lerp(1000, y + 6, clamp(v));
        S.soft(x, y + 150 * s, 120 * s, 24, .3); S.iron(x, y, s, t, { ph: i, walk: u < 1, cuff: t > T.grab + .1 + i * .1, l: [-116, sc ? -60 : 40], r: [116, sc ? -60 : 40], face: g ? { mouth: 'sad', browA: 1, look: [side * .8, 0] } : sc ? { mouth: 'o', browA: 1, look: [0, -1], open: 1.1 } : { mouth: 'smile', open: S.blink(t, i), look: [0, -.4] } });
        if (v > .02) S.thief(tx, ty, s * .92, t, { ph: i, flip: side > 0, r: g ? [70, 70] : [108, 50], face: { look: [-.6, 0] } }); });
      let h = signText(c, t - T.L2 - .3); if (t > T.tan && t < T.L3 - .05) h += S.word(540, 1640, 'التانين', t - T.tan, { size: 150, w: 32, c: '#FFB26B' }); if (t > T.shut) h += S.word(...pt(c, 540, 960), '×', t - T.shut, { size: 330, w: 40, c: '#FF6B6B' }); return h;
    } },
    { from: 'L4-0.1', enter: { type: 'whipL' }, draw(lt, t) { // the number, with the men of iron themselves: 37 of 100, shown as 4 of 10
      const c = camera([{ t: T.L4, x: 540, y: 960, z: 1.02 }, { t: T.num, x: 540, y: 980, z: 1.07 }, { t: at('L5'), x: 540, y: 990, z: 1.12 }], t, E.inout), cc = S.set('class', c); if (t > T.num - .4) { const u = S.ease(t, T.num - .4, T.num + .1); ctx.save(); ctx.globalAlpha = .9; L(`M330 830 L${330 + 420 * u} ${830 - 6 * u}`, 9, '#FFFFFF'); ctx.restore(); }
      const w = S.ease(t, T.L4, T.L4 + .6); S.G(200, 790, 0, .5 * w, .5 * w, () => 0);
      for (let k = 0; k < 10; k++) { const r = k < 5 ? 0 : 1, i = k % 5, p = Math.max(0, S.pop(t, T.L4 + .1 + k * .05)), x = 540 + (i - 2) * (r ? 138 : 122), y = r ? 1412 : 1290, gone = k > 5 ? S.ease(t, T.less + (k - 6) * .14, T.less + .75 + (k - 6) * .14, E.in) : 0; if (p > 0 && gone < 1) { const gx = x + gone * 900, gy = y - Math.sin(gone * 3) * 90; S.iron(gx, gy, (r ? .6 : .52) * p, t, { ph: k, cuff: gone > 0, rot: gone * 20, walk: false, face: k > 5 && t > T.less ? { mouth: 'sad', browA: 1, look: [1, 0] } : { mouth: t > T.less ? 'o' : 'smile', open: S.blink(t, k), look: [t > T.less ? .9 : 0, .2] } }); if (gone > 0) S.thief(gx + 90, gy, .52, t, { walk: true, flip: false, l: [-120, 40], face: { look: [.9, 0] } }); } }
      const q = S.pt(cc, 540, 700); return t > T.num - .1 ? `<div style="position:absolute;left:${q[0]}px;top:${q[1]}px;translate:-50% -50%;direction:ltr;font-weight:900;font-size:${(210 * cc.z).toFixed(0)}px;line-height:1;color:#FF9AA5;opacity:${S.ease(t, T.num - .1, T.num + .15)}">-37%</div>` : '';
    } },
    { from: 'L5-0.1', enter: { type: 'whipR' }, draw(lt, t) { // give up tea? never
      const n = t > T.no - .1, c = camera([{ t: T.L5, x: 540, y: 940, z: 1.12 }, { t: T.no - .1, x: 540, y: 900, z: 1.24 }, { t: T.no + .15, x: 540, y: 880, z: 1.42, ease: E.out }, { t: at('L6'), x: 540, y: 880, z: 1.46 }], t, E.inout), sh = S.shake(t, n ? 10 * Math.exp(-(t - T.no) * 5) : 0);
      const no = n ? S.wob(t, 2.6) * 8 * Math.exp(-(t - T.no) * 1.2) : 0;
      S.set('cafe', { x: c.x + sh[0], y: c.y, z: c.z }); (man({ l: { x: -46, y: 226, r: 78, pose: 'hold', flip: 1, over: 1 }, r: { x: 262, y: -70 + S.wob(t, 2.6) * 10, r: 14, pose: 'point', over: 0 }, mid() { S.hand(-46, 226, 78, 1, 'holdBack', 1, { cuff: false }); S.istikan(6, 214, 1, { saucer: false, steam: t }); }, hr: no, head: { mouth: n ? 'panic' : 'sad', browA: n ? -1 : 1, brow: .3, look: n ? [0, 0] : [0, .9], open: n ? 1.05 : .9 } })); S.over('cafe', S.COUNTER); [[300, 1400], [770, 1400]].forEach((q, i) => { S.soft(q[0], q[1] + 80, 120, 22, .4); S.istikan(q[0], q[1], .8, { steam: t + i * .4 }); });
      return '';
    } },
    { from: 'L6-0.1', enter: { type: 'whipU' }, draw(lt, t) { // wait an hour
      const u = S.ease(t, T.hour - .3, T.half - .2), hf = t > T.half - .2; S.set('majlis', camera([{ t: T.L6, x: 540, y: 1040, z: 1.12 }, { t: T.half, x: 540, y: 1040, z: 1.03 }, { t: at('L7'), x: 540, y: 1050, z: 1.08 }], t, E.inout));
      S.soft(300, 1400, 170, 30, .35); const tap = Math.max(0, S.wob(t, 2)) * 12; S.person(300, 960, .62, { h: 440, l: { x: -122, y: 440, r: 168, over: 1, el: .9 }, r: { x: 122, y: 440 - (hf ? 0 : tap), r: -168, over: 1, el: .9 }, mid: () => S.legs(0, 0, 1), hr: hf ? 0 : 5, head: hf ? { mouth: 'smile', look: [.8, .8], open: S.blink(t), brow: .5 } : { mouth: 'flat', look: [.95, .1], open: .62, browA: .2 } });
      S.soft(780, 1382, 170, 30, .4); S.clock(780, 1190, .92 * Math.max(0, S.pop(t, T.L6 + .05)), 60 * u, { arc: true, hr: 1 });
      const q = Math.max(0, S.pop(t, T.half - .2)); if (q) { S.soft(620, 1640, 130, 24, .4); S.istikan(620, 1540, .92 * q, { steam: t }); S.soft(330, 1640, 90, 18, .4); S.thief(330, 1560, .62 * q, t, { r: [80, -20], l: [-80, -20], face: { m: 'sad', look: [1, 0] } }); }
      return '';
    } },
    { from: 'L7-0.1', enter: { type: 'whipD' }, draw(lt, t) { // lemon on the food, and the door opens
      const sq = t > T.squeeze - .05, c = camera([{ t: T.L7, x: 540, y: 930, z: 1.04 }, { t: at('L8'), x: 520, y: 925, z: 1.1 }], t, E.inout);
      table(c, () => man({ l: { x: -60, y: 130, r: 78, pose: 'hold', flip: 1, over: 1 }, r: { x: 262, y: 20, r: 14, pose: 'thumb', flip: -1 }, mid() { S.hand(-60, 130, 78, 1, 'holdBack', 1, { cuff: false }); G(22, 176, 6, 1.3, sq ? 1.3 + .07 * S.wob(t, 3) : 1.3, () => S.lemon(0, 0, 1)); }, head: { mouth: 'smile', open: S.blink(t), look: [-.3, .9], brow: .3 } }, 430)); dish();
      if (sq) for (let k = 0; k < 4; k++) { const u = (t * 1.5 + k / 4) % 1; G(432 + k * 16 - 24, 1080 + u * 190, 0, .5, .5, () => P('M0 -46 C-28 0 -22 28 0 28 C24 28 26 0 0 -46Z', '#FFE04A', 15)); }
      const hp = t > T.help - .2; for (let k = 0; k < 3; k++) { const pp = Math.max(0, S.pop(t, at('L7:فيتامين') + k * .12)); if (pp) S.iron([530, 420, 640][k], [1240, 1270, 1290][k] - (hp ? Math.abs(S.wob(t, 1.6, k)) * 46 : 0), .5 * pp, t, { ph: k, l: [-110, -70], r: [110, -70], face: { mouth: 'smile', open: S.blink(t, k) } }); }
      return hp ? S.word(540, 1610, 'فيتامين سي', t - T.help + .2, { size: 140, w: 32 }) : '';
    } },
    { from: 'L8-0.1', enter: { type: 'whipL' }, draw(lt, t) { // who should care most
      S.set('living', camera([{ t: T.L8, x: 540, y: 1040, z: 1.03 }, { t: at('L9'), x: 540, y: 1040, z: 1.12 }], t, E.inout));
      const p = Math.max(0, S.pop(t, T.preg - .5)), q = Math.max(0, S.pop(t, T.an - .5)); S.soft(320, 1400, 170, 30, .35 * Math.min(1, p)); S.soft(770, 1400, 170, 30, .35 * Math.min(1, q));
      if (p) G((p - 1) * 700, 0, 0, 1, 1, () => S.person(320, 960, .62, { h: 440, mid: () => S.legs(0, 0, 1, { c: '#7A4BD0' }), shirt: '#E8705A', shirtS: '#B84E3C', collar: false, l: { x: -170, y: 330, r: 58, pose: 'open', over: 1, el: 1 }, r: { x: 170, y: 330, r: -58, pose: 'open', over: 1, el: 1 }, front() { P('M-150 430 C-190 250 -90 190 0 190 C90 190 190 250 150 430Z', '#E8705A', 0); L('M-128 300 C-90 200 90 200 128 300', 12, '#B84E3C'); }, head: { hair: 'scarf', scarf: '#3F6FD8', stache: false, mouth: 'smile', open: S.blink(t), look: [0, .5] } }));
      if (q) G((1 - q) * 700, 0, 0, 1, 1, () => S.person(770, 960, .62, { h: 440, mid: () => S.legs(0, 0, 1), shirt: '#3F9A8A', shirtS: '#2B7466', l: { x: -60, y: 290, r: 62, pose: 'open', flip: 1, over: 1 }, r: { x: 122, y: 440, r: -168, over: 1, el: .9 }, skin: '#F3D9BE', skinS: '#DDB994', head: { hair: 'curly', stache: false, mouth: 'wavy', open: .55, browA: .9, sweat: 1 + (t * .4 % 1) }, hr: S.wob(t, .5) * 4 }));
      return (t > T.preg ? S.tag(315, 1610, 'الحامل', t - T.preg, { size: 64, c: '#FFD23E', label: 1 }) : '') + (t > T.an ? S.tag(775, 1610, 'فقر الدم', t - T.an, { size: 64, c: '#FF8A8A', label: 1 }) : '');
    } },
    { from: 'L9-0.1', enter: { type: 'whipR' }, draw(lt, t) { // the one who pours the tea too early
      const c = camera([{ t: T.L9, x: 540, y: 970, z: 1.08 }, { t: T.end + 1.2, x: 540, y: 970, z: 1.02 }], t, E.inout), pr = t > T.pour - .3, stop = t > at('L9:تخلص') - .2;
      const tl = pr && !stop ? -26 : -4, lv = pr ? S.ease(t, T.pour, T.pour + 1.1) * .8 : 0;
      S.set('patio', c); (() => { S.person(290, 925, .72, { h: 470, l: { x: -214, y: 520, r: 178, pose: 'open' }, r: { x: 262, y: lerp(560, 40, S.ease(t, at('L9:تخلص') - .25, at('L9:تخلص') + .1, E.out)), r: 20, pose: 'open' }, head: { mouth: stop ? 'panic' : 'smile', look: [1, .2], brow: stop ? 1 : .2, open: 1 } }); S.person(790, 925, .72, { h: 470, shirt: '#E8705A', shirtS: '#B84E3C', collar: false, mid() { G(-292, 240, tl, 1 / .72, 1 / .72, () => { S.tube('M58 -40 C120 -50 120 50 56 44', '#C9D3DE', 18, 10); P('M-60 -60 L56 -60 C76 -10 76 40 60 70 L-62 70 C-80 40 -80 -10 -60 -60Z', '#C9D3DE', 12); P('M-66 10 L-116 -36 L-100 -52 L-62 -26Z', '#C9D3DE', 11); P('M-50 -60 C-40 -92 36 -92 46 -60Z', '#AEBBC8', 11); S.C(-2, -94, 12, '#E8705A', 9); S.kreti(0, 6, 60); }); }, l: { x: -150, y: 262, r: -82, pose: 'hold', flip: -1, over: 1, el: .1, s: .9 }, r: { x: 214, y: 520, r: -178, pose: 'open' }, head: { flip: true, hair: 'scarf', scarf: '#3F6FD8', stache: false, mouth: 'smile', look: [.4, .7], open: S.blink(t) } }); })(); S.over('patio', S.COUNTER);
      S.soft(232, 1392, 190, 30, .3); S.plate(232, 1366, .66, { eat: .3 }); S.soft(526, 1420, 120, 24, .3); if (pr && !stop) S.tube(`M459 1118 C462 1150 520 1160 524 ${1330 + .9 * (100 - lv * 178)}`, '#B4561F', 14, 8); S.istikan(526, 1340, .9, { lvl: lv });
      return t > T.follow ? S.brand(t - T.follow) : stop ? S.word(540, 1650, 'انتظر ساعة!', t - at('L9:تخلص') + .2, { size: 140, w: 32 }) : '';
    } }
  ];
  function ptw(c, x, y) { const p = pt(c, x, y); return [clamp(p[0], 280, 800), clamp(p[1], 620, 1600)]; }
})();
