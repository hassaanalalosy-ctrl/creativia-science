(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L, C, K } = S;
  const A = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, at(v)])), T = A({ cold: 'L0:يبرد', L1: 'L1', L2: 'L2', down: 'L2:تنزل', L3: 'L3', blood: 'L3:الدم', out: 'L3:تطلع', L4: 'L4', cool: 'L4:يبرد', slp: 'L4:النوم', L5: 'L5', num: 'L5:10', L6: 'L6', burn: 'L6:يحرك', wait: 'L6:وتنتظر', L7: 'L7', q: 'L7:لو', fol: 'L7:وتابعنا', end: 'L7:end' });
  const FOAM = [[90, 1172, 62], [190, 1160, 74], [300, 1176, 60], [392, 1164, 70], [500, 1178, 62], [610, 1162, 72], [720, 1176, 62], [826, 1160, 76], [930, 1174, 66], [1010, 1166, 60]];
  function tub(t, who, o = {}) { // the man in the tub: chest and head, foam, a rubber duck
    who(); FOAM.forEach((q, i) => C(q[0], q[1] + S.wob(t, .5, i) * 5, q[2] + 12, K, 0)); FOAM.forEach((q, i) => { C(q[0], q[1] + S.wob(t, .5, i) * 5, q[2], o.foam || '#F4FBFF', 0); C(q[0] - 16, q[1] - 20 + S.wob(t, .5, i) * 5, q[2] * .3, '#fff', 0); }); S.over('bath', 'M-10 1186 L1090 1186 L1090 1930 L-10 1930Z');
    G(o.duck || 842, 1118 + S.wob(t, .6) * 7, S.wob(t, .4) * 6, .62, .62, () => { P('M-96 20 C-110 90 -40 104 10 104 C80 104 122 70 116 8 C96 24 60 24 40 6 C20 -20 -20 -20 -96 20Z', '#FFD23E', 14); C(-46, -46, 66, '#FFD23E', 14); P('M-104 -50 C-150 -56 -156 -22 -104 -20Z', '#FF8A3D', 11); C(-66, -62, 9, K, 0); });
  }
  const steam = (t, c = '#fff', a = .55) => { for (let k = 0; k < 6; k++) { const u = (t * .28 + k / 6) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * 3.14) * a; L(`M${130 + k * 165} ${1090 - u * 330} c-34 -40 34 -66 0 -110`, 20, c); ctx.restore(); } };
  const bather = (t, h, o = {}) => S.person(540, 1010, .8, Object.assign({ shirt: S.SK, shirtS: S.SKS, collar: false, head: h }, o));
  CINE.scenes = [
    { from: 0, draw(lt, t) {
      const c = S.set('bath', camera([{ t: 0, x: 540, y: 960, z: 1.02 }, { t: T.cold, x: 540, y: 960, z: 1.12 }, { t: T.L1, x: 540, y: 950, z: 1.18 }, { t: at('L2'), x: 540, y: 950, z: 1.26 }], t, E.inout)); const cold = t > T.cold - .1, k = S.ease(t, T.cold - .1, T.cold + .6);
      steam(t); tub(t, () => bather(t, t > T.L1 ? { mouth: 'flat', brow: 1, browA: .7, look: [.7, -.2], open: S.blink(t) } : cold ? { mouth: 'panic', brow: 1, look: [0, 0], open: 1.1 } : { mouth: 'smile', open: t < 1 ? 0 : S.blink(t), squeeze: true, brow: .3, look: [.2, .1] }, { hr: S.wob(t, .5) * 2 }));
      S.thermo(934, 850, .62, lerp(.86, .22, k)); if (k > .05) S.tint(`rgba(170,215,255,${.45 * k})`);
      return cold && t < T.L1 ? S.word(540, 1590, 'يبرد!', t - T.cold + .1, { size: 200, w: 38, c: '#7FE0FF', rot: -4 }) : t > T.L1 ? S.word(540, 1590, 'شلون؟', t - T.L1, { size: 170, w: 34 }) : '';
    } },
    { from: 'L2-0.1', enter: { type: 'whipL' }, draw(lt, t) {
      S.set('bed', camera([{ t: T.L2, x: 540, y: 900, z: 1.16 }, { t: T.down, x: 560, y: 880, z: 1.22 }, { t: at('L3'), x: 560, y: 880, z: 1.28 }], t, E.inout)); const k = S.ease(t, T.down - .2, T.down + 1);
      S.inBed(t, { open: k > .8 ? .4 : Math.max(.1, S.blink(t, 1)) * 1.02, look: [k ? .9 : S.wob(t, .6), .1], mouth: k > .8 ? 'grin' : 'flat', brow: .4, browA: k > .8 ? 0 : .7 }, { rate: .4 }); S.tint('rgba(130,130,220,.26)');
      S.thermo(860, 1010, .74, lerp(.82, .42, k), { c: k > .5 ? '#5AC8FF' : '#FF5D4A' }); if (k > .1) { const y = 860 + (t * 1.4 % 1) * 60; P(`M518 ${y + 250} l44 0 l0 60 l30 0 l-52 60 l-52 -60 l30 0Z`, '#7FE0FF', 11); }
      return t > T.down ? S.tag(540, 1590, 'حرارة الجسم تنزل', t - T.down, { size: 64, c: '#7FE0FF' }) : '';
    } },
    { from: 'L3-0.1', enter: { type: 'whipR' }, draw(lt, t) { // still in the bath: the warm water sends the blood to his hands
      S.set('bath', camera([{ t: T.L3, x: 540, y: 960, z: 1.06 }, { t: T.out, x: 540, y: 960, z: 1.02 }, { t: at('L4'), x: 540, y: 950, z: 1.08 }], t, E.inout)); const b = S.ease(t, T.blood - .1, T.blood + .8), o = S.ease(t, T.out - .3, T.out + .4), up = S.wob(t, .7) * 6, H = [{ x: -330, y: -30 + up, r: -28, pose: 'open' }, { x: 330, y: -30 - up, r: 28, pose: 'open' }], hot = b > .6 ? '#F2A57C' : S.SK;
      if (o) [240, 840].forEach(x => { const g = ctx.createRadialGradient(x, 905, 20, x, 905, 230); g.addColorStop(0, `rgba(255,140,60,${.75 * o})`); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - 240, 660, 480, 480); }); steam(t);
      tub(t, () => S.person(540, 955, .86, { h: 420, shirt: hot, shirtS: S.SKS, collar: false, skin: hot, l: H[0], r: H[1], head: { mouth: b > .3 ? 'smile' : 'flat', look: [b > .3 ? S.wob(t, .5) : 0, .5], open: S.blink(t), brow: .3 }, after() { if (b > .05) { ctx.save(); ctx.globalAlpha *= b; S.air([-40, 130, -80, 30, -238, 140, -299, 28], t, '#FF5D6C', 5, 20); S.air([40, 130, 80, 30, 238, 140, 299, 28], t, '#FF5D6C', 5, 20); ctx.restore(); G(0, 132, 0, .9 + .08 * Math.abs(S.wob(t, 1.2)), null, () => P('M0 60 C-90 0 -76 -66 -34 -62 C-14 -60 -4 -44 0 -32 C4 -44 14 -60 34 -62 C76 -66 90 0 0 60Z', '#FF5D6C', 13)); } } }));
      if (o) [170, 260, 820, 910].forEach((x, i) => { const u = (t * .9 + i * .27) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * 3.14) * o; [0, 1].forEach(z => L(`M${x} ${790 - u * 150} c-26 -30 26 -50 0 -84`, z ? 15 : 32, z ? '#FF8A3D' : K)); ctx.restore(); }); return '';
    } },
    { from: 'L4-0.1', enter: { type: 'zoom', x: 540, y: 760 }, draw(lt, t) {
      const c = S.set('brain', camera([{ t: T.L4, x: 540, y: 950, z: 1.03 }, { t: T.cool, x: 540, y: 940, z: 1.08 }, { t: T.slp, x: 580, y: 940, z: 1.12 }, { t: at('L5'), x: 580, y: 940, z: 1.16 }], t, E.inout)), k = S.ease(t, T.cool - .3, T.cool + .6), z = S.ease(t, T.slp - .15, T.slp + .1, E.in);
      G(540, 735, 0, 1, 1, () => { C(-206, 0, 58, k > .5 ? '#5AC8FF' : '#FF5D4A', 13); P('M-186 -32 L226 -32 C262 -32 262 32 226 32 L-186 32Z', '#4A3878', 13); const w = lerp(390, 150, k); P(`M-170 -20 L${-170 + w} -20 L${-170 + w} 20 L-170 20Z`, k > .5 ? '#5AC8FF' : '#FF5D4A', 0); });
      S.lever(863, 1290, .8, 1 - z); S.kreti(300, 1392, 120, -8); const ky = 1290 + Math.sin(lerp(62, -62, 1 - z) * Math.PI / 180) * 120; S.soft(600, 1607, 190, 40, .4);
      S.brain(600, 1392, .95, t, { cap: true, bob: false, r: [(833 - 600) / .95, (ky - 1392) / .95], face: z > .5 ? { open: .25, mouth: 'smile', brows: false } : k > .5 ? { mouth: 'smile', look: [0, -1] } : { mouth: 'flat', look: [0, -1] } }); if (z > .3) S.tint(`rgba(120,120,215,${.42 * z})`);
      return z > .3 ? S.word(...S.pt(c, 400, 1060), S.ltr('Zzz'), t - T.slp, { size: 130, rot: -10 }) : '';
    } },
    { from: 'L5-0.1', enter: { type: 'whipR' }, draw(lt, t) { // the clock by the bed, and him already asleep behind it
      const n = t > T.num - .1, u = S.ease(t, T.L5, T.num), c = S.set('room', camera([{ t: T.L5, x: 540, y: 1020, z: 1.08 }, { t: T.num, x: 540, y: 1010, z: 1.14 }, { t: at('L6'), x: 540, y: 1010, z: 1.2 }], t, E.inout));
      const zz = S.ease(t, T.num - .6, T.num); ctx.save(); ctx.beginPath(); ctx.rect(0, 600, 1080, 632); ctx.clip(); S.head(300, 1040 + S.wob(t, .3) * 4, .5, zz > .5 ? { hair: 'messy', open: 0, mouth: 'grin' } : { hair: 'messy', open: S.blink(t) * .8, mouth: 'flat', look: [.8, .6] }, -10); P('M-20 1300 C40 1130 120 1110 300 1122 C520 1112 620 1150 700 1300Z', '#3FA7A0', 14); L('M70 1180 C200 1160 420 1160 600 1190', 11, '#2C7F7C'); ctx.restore(); S.over('room', S.COUNTER);
      S.soft(720, 1420, 200, 36, .35); S.clock(720, 1250, .92 * Math.max(0, S.pop(t, T.L5)), n ? 50 : 60 * u, { arc: !n, hr: 11 });
      return n ? S.word(540, 1660, S.ltr('10') + ' دقايق', t - T.num + .1, { size: 170, w: 36, c: '#7DE89A' }) : '';
    } },
    { from: 'L6-0.1', enter: { type: 'whipU' }, draw(lt, t) {
      const w = t > at('L6:لازم') - .1, c = S.set('bath', camera([{ t: T.L6, x: 540, y: 960, z: 1.12 }, { t: T.burn, x: 540, y: 950, z: 1.22 }, { t: at('L7'), x: 540, y: 950, z: 1.14 }], t, E.inout)), sh = t > T.burn && !w ? S.shake(t, 6) : [0, 0]; ctx.translate(...sh);
      steam(t, w ? '#fff' : '#FFB08A', w ? .4 : .9); tub(t, () => bather(t, w ? { mouth: 'smile', open: S.blink(t), look: [.8, 0] } : { mouth: 'panic', open: 1.15, pupil: 8, brow: 1, browA: .8, sweat: 1 + t % 1 }, { shirt: w ? S.SK : '#F58A6A', shirtS: w ? S.SKS : '#D9603F', skin: w ? S.SK : '#F58A6A', skinS: w ? S.SKS : '#D9603F' }), { foam: w ? '#F4FBFF' : '#FFE2D2', duck: 220 }); if (!w) S.tint('rgba(255,150,110,.35)');
      const q = Math.max(0, S.pop(t, T.wait - .1)); if (q) S.clock(868, 1082, .56 * q, S.ease(t, T.wait, T.wait + 1) * 60, { arc: true, hr: 10 });
      return w && t < T.wait - .1 ? '' : w ? S.word(540, 1590, 'انتظر ساعة', t - T.wait + .1, { size: 150, w: 32, c: '#7DE89A' }) : S.word(540, 1590, 'مو يحرك!', t - T.burn, { size: 170, w: 34, c: '#FF6B6B', rot: -4 });
    } },
    { from: 'L7-0.1', enter: { type: 'iris', x: 540, y: 760 }, draw(lt, t) {
      S.set('bed', camera([{ t: T.L7, x: 540, y: 850, z: 1.26 }, { t: T.end + 1.2, x: 540, y: 890, z: 1.12 }], t, E.inout)); const s = t > T.fol; S.inBed(t, s ? { open: 0, mouth: 'grin' } : { open: S.blink(t), mouth: 'smile', look: [0, 0], brow: .5 }, { rate: .25, r: s ? {} : { x: 330, y: 60, r: 20, pose: 'thumb', flip: -1 } }); S.tint(`rgba(130,130,220,${s ? .3 : .12})`);
      return s ? S.brand(t - T.fol) : t > T.q - .4 ? S.word(540, 1600, 'الصبح لو بالليل؟', t - T.q + .4, { size: 124, w: 30, rot: -3 }) : '';
    } }
  ];
})();
