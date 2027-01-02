(function () {
  const { ctx, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L, C, K } = S;
  const A = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, at(v)])), T = A({ hit: 'L0:تضربه', let: 'L0:خليه', L1: 'L1', air: 'L1:الهوى', cheer: 'L1:شجعه', near: 'L1:قريب', L2: 'L2', breath: 'L2:يتنفس', neck: 'L2:ويلزم', so: 'L2:يعني', shut: 'L2:سدت', L3: 'L3', tilt: 'L3:ميله', strike: 'L3:واضربه', five: 'L3:5', L4: 'L4', stand: 'L4:اوكف', fist: 'L4:قبضتك', pull: 'L4:واسحب', L5: 'L5', call: 'L5:بالإسعاف', rep: 'L5:وكرر', come: 'L5:يوصلون', L6: 'L6', doc: 'L6:طبيب', fine: 'L6:زين', L7: 'L7', fear: 'L7:خوفهم', first: 'L7:أول', cough2: 'L7:يكح', send: 'L7:دز', fol: 'L7:وتابعنا', end: 'L7:end' });
  const TABLE = 'M-10 1232 L1090 1232 L1090 1930 L-10 1930Z M62 1350 C62 1190 1010 1190 1010 1350 Z';
  const DAD = { shirt: '#3F6FD8', shirtS: '#2C4FA8' }, MUM = { shirt: '#E8705A', shirtS: '#B84E3C', collar: false }, MH = { hair: 'scarf', scarf: '#8A55E6', stache: false }, SON = { shirt: '#F2B63C', shirtS: '#C88A1E' }, UNC = { shirt: '#4E9A6E', shirtS: '#36724E' };
  const dadHead = o => Object.assign({ hair: 'messy', stache: true }, o), sonHead = o => Object.assign({ hair: 'quiff', stache: false }, o);
  // cough puffs from the mouth: three small clouds that fly out and fade
  const puffs = (t, x, y, dir = 1, k = 1) => { for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= (1 - u) * k; G(x + dir * u * 150, y - u * 40, 0, .5 + u * .5, .5 + u * .5, () => { C(0, 0, 34, '#fff', 10); C(30, -10, 24, '#fff', 10); C(0, 0, 30, '#fff', 0); }); ctx.restore(); } };
  // a slap lands: a short star burst
  const bam = (x, y, q, s = 1) => { if (q <= 0 || q >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - q; G(x, y, 0, s * (.6 + q * .6), s * (.6 + q * .6), () => { for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; L(`M${Math.cos(a) * 40} ${Math.sin(a) * 40} L${Math.cos(a) * 90} ${Math.sin(a) * 90}`, 22); L(`M${Math.cos(a) * 40} ${Math.sin(a) * 40} L${Math.cos(a) * 90} ${Math.sin(a) * 90}`, 10, '#FFE066'); } }); ctx.restore(); };
  const beat = (t, f) => { const u = (t * f) % 1; return u < .35 ? Math.sin(u / .35 * Math.PI) : 0; };
  const kubbaPlate = (x, y, t, n = 3) => G(x, y, 0, 1, 1, () => { S.soft(0, 40, 210, 26, .35); P('M-220 0 C-180 66 180 66 220 0 C160 -28 -160 -28 -220 0Z', '#fff', 13); L('M-180 24 C-110 44 110 44 180 24', 7, '#5AB0FF'); for (let k = 0; k < n; k++) S.bite(-90 + k * 90, -30 - (k % 2) * 16, .36, t, { ph: k, face: { mouth: 'smile', open: S.blink(t, k) } }); });
  // the family of scene 1: mother (left) and son (right) slap his back, then freeze
  const dinner = (t, lt) => {
    const stop = t > T.let - .15, sl = stop ? 0 : beat(t, 2.4), sr = stop ? 0 : beat(t + .2, 2.4), sh = stop ? [0, 0] : S.shake(t, 5);
    S.person(215, 930, .68, Object.assign({ h: 440, r: { x: 214, y: 520, r: -178 }, l: stop ? { x: -300, y: -70, r: -24, pose: 'open' } : { x: -214, y: 520, r: 178 }, head: Object.assign({ mouth: stop ? 'flat' : 'wavy', brow: .9, browA: .9, look: [.9, .3], open: stop ? 1.12 : S.blink(t, 2) }, MH) }, MUM, stop ? {} : { r: { x: 235, y: 130 + sl * 70, r: 80, pose: 'open' } }));
    S.person(865, 930, .64, Object.assign({ h: 440, l: { x: -214, y: 520, r: 178 }, r: stop ? { x: 300, y: -70, r: 24, pose: 'open' } : { x: 214, y: 520, r: -178 }, head: sonHead({ mouth: stop ? 'flat' : 'wavy', brow: .9, browA: .9, look: [-.9, .3], open: stop ? 1.12 : S.blink(t, 4) }) }, SON, stop ? {} : { l: { x: -250, y: 150 + sr * 70, r: -80, pose: 'open' } }));
    S.person(540 + sh[0], 985 + sh[1], .8, Object.assign({ h: 440, l: { x: -214, y: 520, r: 178 }, r: { x: 214, y: 520, r: -178 }, head: dadHead({ mouth: 'wavy', brow: 1, browA: .9, look: [0, -.2], open: 1.1, sweat: 1, blush: .8 }) }, DAD));
    S.over('dining', TABLE); kubbaPlate(540, 1330, t, 2);
    puffs(t, 600, 870, 1); if (!stop) { bam(385, 1050, (t * 2.4) % 1 * 2.2, .7); bam(698, 1050, ((t + .2) * 2.4) % 1 * 2.2, .7); }
  };

  CINE.scenes = [
    // 1 · lunch: the father coughs on a kubba and the family drums on his back; at «خليه يكح» everybody freezes
    { from: 0, draw(lt, t) {
      S.set('dining', camera([{ t: 0, x: 540, y: 1000, z: 1.1 }, { t: T.hit, x: 540, y: 990, z: 1.04 }, { t: T.let, x: 540, y: 990, z: 1.06 }, { t: T.L1, x: 560, y: 980, z: 1.12 }], t, E.inout));
      dinner(t, lt);
      return '';
    } },
    // 2 · inside the neck (new set): the kubba sits in the windpipe, air still goes round it, every cough lifts it
    { from: 'L1-0.1', enter: { type: 'zoom', x: 600, y: 860 }, draw(lt, t) {
      S.set('throat', camera([{ t: T.L1, x: 640, y: 1080, z: 1.08 }, { t: T.cheer, x: 660, y: 1040, z: 1.12 }, { t: T.L2, x: 650, y: 1020, z: 1.1 }], t, E.inout));
      const kick = beat(t, 1.25), y = 1120 - kick * 70 - S.ease(t, T.L1, T.L2) * 120;
      S.air([735, 1560, 735, 1420, 725, y + 60, 740, y - 160], t, '#8FE6FF', 4, 14); S.air([840, 1560, 840, 1420, 850, y + 60, 830, y - 160], t + .4, '#8FE6FF', 4, 14);
      S.bite(785, y, .5, t, { rot: kick * 10, face: { mouth: kick > .3 ? 'o' : 'sad', browA: 1, look: [0, -1], open: 1.1 } });
      if (kick > .2) for (let k = 0; k < 3; k++) L(`M${740 + k * 45} ${y - 150 - kick * 40} l0 -50`, 12, '#fff');
      return S.tag(785, 1640, 'مجرى الهوى', lt - .5, { size: 44, c: '#8FE6FF', label: 1 }) + S.tag(315, 1640, 'مجرى الأكل', lt - .8, { size: 44, c: '#FFD0C0', label: 1 });
    } },
    // 3 · back at the table: no sound now, both hands on the neck
    { from: 'L2-0.1', enter: { type: 'pull', x: 540, y: 900 }, draw(lt, t) {
      S.set('dining', camera([{ t: T.L2, x: 540, y: 1000, z: 1.1 }, { t: T.neck, x: 540, y: 990, z: 1.16 }, { t: T.so, x: 540, y: 990, z: 1.2 }], t, E.inout));
      const nk = t > T.neck - .3;
      S.person(215, 930, .68, Object.assign({ h: 440, r: { x: 214, y: 520, r: -178 }, l: { x: -300, y: -70, r: -24, pose: 'open' }, head: Object.assign({ mouth: 'wavy', brow: 1, browA: .9, look: [.9, .2], open: 1.12 }, MH) }, MUM));
      S.person(865, 930, .64, Object.assign({ h: 440, l: { x: -214, y: 520, r: 178 }, r: { x: 300, y: -70, r: 24, pose: 'open' }, head: sonHead({ mouth: 'wavy', brow: 1, browA: .9, look: [-.9, .2], open: 1.12 }) }, SON));
      const sh = S.shake(t, 2);
      S.person(540 + sh[0], 985, .8, Object.assign({ h: 440, l: nk ? { x: -70, y: -30, r: -95, pose: 'grip', over: 1 } : { x: -214, y: 520, r: 178 }, r: nk ? { x: 70, y: -30, r: 95, pose: 'grip', over: 1 } : { x: 214, y: 520, r: -178 }, head: dadHead({ mouth: 'zip', brow: 1, browA: 1, look: [0, 0], open: 1.15, sweat: 1, blush: .8 }) }, DAD));
      S.over('dining', TABLE); kubbaPlate(540, 1330, t, 2);
      return '';
    } },
    // 4 · inside the neck again: the kubba turns and fills the windpipe, the air stops
    { from: 'L2:يعني-0.15', enter: { type: 'zoom', x: 540, y: 860 }, draw(lt, t) {
      S.set('throat', camera([{ t: T.so, x: 700, y: 1000, z: 1.22 }, { t: T.shut, x: 760, y: 990, z: 1.34 }, { t: T.L3, x: 760, y: 990, z: 1.36 }], t, E.inout));
      const g = S.ease(t, T.shut - .35, T.shut + .1, E.back);
      const af = 1 - S.ease(t, T.shut - .2, T.shut + .3); if (af > 0) { ctx.save(); ctx.globalAlpha *= af; S.air([785, 1900, 785, 1600, 785, 1300, 785, 1080], t, '#8FE6FF', 3, 14); ctx.restore(); }
      S.bite(785, 980, lerp(.5, .82, g), t, { squash: lerp(1, .78, g), face: { mouth: 'teeth', browA: 1, look: [0, 0], open: 1.15 } });
      if (t > T.shut) { const p = Math.max(0, S.pop(t, T.shut)); G(785, 1250, 0, p, p, () => { L('M-70 -70 L70 70 M70 -70 L-70 70', 44); L('M-70 -70 L70 70 M70 -70 L-70 70', 22, '#FF5D6C'); }); }
      return '';
    } },
    // 5 · from behind the father: the son bends him forward and gives up to 5 back blows between the shoulder blades
    { from: 'L3-0.1', enter: { type: 'whipR' }, draw(lt, t) {
      S.set('dining', camera([{ t: T.L3, x: 540, y: 1120, z: 1.14 }, { t: T.strike, x: 540, y: 1150, z: 1.2 }, { t: T.L4, x: 540, y: 1150, z: 1.22 }], t, E.inout));
      S.over('dining', TABLE); kubbaPlate(540, 1330, t, 2);
      const bend = S.ease(t, T.tilt - .1, T.tilt + .5), t0 = T.strike, n = clamp(Math.floor((t - t0) / .55) + 1, 0, 5), ph = t > t0 ? ((t - t0) / .55) % 1 : 0, sw = n > 0 && t < t0 + 5 * .55 ? Math.sin(Math.min(1, ph / .4) * Math.PI) : 0;
      S.person(420, 1130 + bend * 100, .88, Object.assign({ h: 480, l: { x: -214, y: 560, r: 178 }, r: { x: 214, y: 560, r: -178 }, head: { hair: 'messy', back: 1 }, hr: 0 }, DAD));
      S.person(730, 1080, .8, Object.assign({ h: 480, r: { x: 214, y: 560, r: -178 }, l: { x: -320 + sw * 14, y: 250 + bend * 90 + sw * 50, r: -60 + sw * 14, pose: 'open' }, head: sonHead({ mouth: 'flat', brow: .6, browA: .4, look: [-1, .3], open: S.blink(t, 1) }) }, SON));
      if (n > 0) bam(470, 1340 + bend * 70, ph * 1.8, .7);
      let h = ''; for (let k = 0; k < 5; k++) { const y = 1000 + k * 80, on = k < n; G(180, y, 0, 1, 1, () => { C(0, 0, 34, on ? '#FFD23E' : 'rgba(255,255,255,.25)', 10); }); }
      return h;
    } },
    // 6 · abdominal thrusts: the son behind him, a fist above the belly button, in and up; then the phone calls the ambulance, and the kubba flies out
    { from: 'L4-0.1', enter: { type: 'morph' }, draw(lt, t) {
      S.set('dining', camera([{ t: T.L4, x: 560, y: 960, z: 1.08 }, { t: T.pull, x: 560, y: 950, z: 1.12 }, { t: T.L5, x: 520, y: 1000, z: 1.1 }, { t: T.come, x: 540, y: 990, z: 1.08 }, { t: at('L6'), x: 540, y: 990, z: 1.08 }], t, E.inout));
      const t0 = T.pull, pu = t > t0 && t < T.L5 ? beat(t - t0, 1.4) : (t > T.rep && t < T.come ? beat(t - T.rep, 1.4) : 0), out = S.ease(t, T.come - .2, T.come + .5, E.out), free = t > T.come - .2;
      if (t > T.L5 - .2 && !free) { const a = .35 + .3 * Math.sin(t * 9); ctx.save(); const g = ctx.createRadialGradient(150, 820, 20, 150, 820, 260); g.addColorStop(0, `rgba(${Math.sin(t * 9) > 0 ? '255,70,80' : '70,140,255'},${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-120, 560, 540, 520); ctx.restore(); }
      S.person(770, 850, .78, Object.assign({ h: 440, l: { x: -214, y: 560, r: 178 }, r: { x: 214, y: 560, r: -178 }, head: sonHead({ mouth: free ? 'grin' : 'flat', brow: .7, browA: .5, look: [-.5, .6], open: S.blink(t, 1) }),
        mid() { // the father in front, in the son's frame (son at 690, 880, .78 -> father at 530, 985, .8)
          G((530 - 770) / .78, (985 - 850) / .78 - pu * 14, 0, .8 / .78, .8 / .78, () => S.person(0, 0, 1, Object.assign({ h: 440, l: { x: -214, y: 520, r: 178 }, r: { x: 214, y: 520, r: -178 }, head: dadHead({ mouth: free ? 'grin' : 'wavy', brow: 1, browA: free ? 0 : .9, look: [0, -.2], open: free ? 1 : 1.12, sweat: free ? 0 : 1, blush: free ? 0 : .8 }) }, DAD)));
        },
        after() { // his forearms come round the father's waist: a fist above the belly button and the other hand over it
          if (free) return; const fx = (530 - 770) / .78, fy = (985 - 850) / .78 + 170 - pu * 40;
          [[fx - 190, fy - 30], [fx + 190, fy - 30]].forEach(([sx, sy], i) => { const d = `M${sx} ${sy} C${sx + (i ? -60 : 60)} ${sy + 20} ${fx + (i ? 60 : -60)} ${fy + 10} ${fx + (i ? 30 : -30)} ${fy}`; L(d, 92); L(d, 66, SON.shirt); });
          S.hand(fx - 10, fy - 10, 90, 1, 'grip', 1, { cuffC: SON.shirtS }); S.hand(fx + 14, fy - 4, -96, 1, 'open', -1, { cuffC: SON.shirtS });
        } }, SON));
      const ph = t > T.L5 - .3;
      if (ph) S.person(140, 935, .66, Object.assign({ h: 440, l: { x: -214, y: 520, r: 178 }, r: { x: 250, y: 150, r: -6, pose: 'wrap' }, head: Object.assign({ mouth: free ? 'grin' : 'wavy', brow: .9, browA: free ? 0 : .8, look: [.8, -.2], open: S.blink(t, 3) }, MH),
        after() { S.behindHold([250, 150, -6], () => S.phone(248, -40, .74, t, { limbs: false, face: { mouth: free ? 'smile' : 'o', browA: free ? 0 : 1, open: 1.1 } }), [[350, -6, 0], [350, 32, 0], [349, 70, 0], [346, 106, 0]], [150, 58, 205]); } }, MUM));
      S.over('dining', TABLE); kubbaPlate(540, 1330, t, 1);
      if (out > 0) S.bite(lerp(560, 760, out), lerp(850, 1270, out) - Math.sin(out * 3.14) * 260, .34, t, { rot: out * 360, face: { mouth: 'sad', browA: 1, open: 1.1 } });
      return '';
    } },
    // 7 · the hospital: after the belly thrusts he sees a doctor, even though he feels fine
    { from: 'L6-0.1', enter: { type: 'iris', x: 540, y: 800 }, draw(lt, t) {
      S.set('hospital', camera([{ t: T.L6, x: 540, y: 1000, z: 1.06 }, { t: T.doc, x: 600, y: 990, z: 1.14 }, { t: at('L7'), x: 580, y: 990, z: 1.16 }], t, E.inout));
      const ok = t > T.fine - .2;
      S.person(400, 925, .74, Object.assign({ h: 450, l: ok ? { x: -262, y: -40, r: -16, pose: 'thumb' } : { x: -214, y: 560, r: 178 }, r: { x: 214, y: 560, r: -178 }, head: dadHead({ mouth: ok ? 'grin' : 'smile', brow: .5, look: [.9, -.2], open: S.blink(t) }) }, DAD));
      S.person(720, 925, .74, { h: 450, shirt: '#F4FAFF', shirtS: '#C9D8E8', l: { x: -300, y: 180, r: -100, pose: 'point' }, r: { x: 214, y: 560, r: -178 }, front() { L('M0 60 L0 420 M-60 0 L-30 120 L0 60 L30 120 L60 0', 11); }, after() { L('M-380 170 C-300 250 -120 200 -40 40 C-20 0 20 0 40 40', 12, '#39435C'); C(-392, 166, 24, '#C9D3DE', 10); }, head: { hair: 'quiff', glasses: '#39435C', stache: false, mouth: 'smile', brow: .5, look: [-1, -.2], open: S.blink(t, 2) } });
      S.over('hospital', S.COUNTER);
      return '';
    } },
    // 8 · the sitting room in the evening: the mother raises her hand again, then lets him cough; he is fine and gives a thumbs up
    { from: 'L7-0.1', enter: { type: 'whipL' }, draw(lt, t) {
      S.set('majlis', camera([{ t: T.L7, x: 540, y: 1050, z: 1.14 }, { t: T.first, x: 540, y: 1040, z: 1.1 }, { t: T.end + 1.2, x: 540, y: 1040, z: 1.04 }], t, E.inout));
      const up = t < T.first - .1, c2 = t > T.cough2 - .2 && t < T.send;
      S.soft(220, 1400, 150, 28, .35); S.person(220, 980, .6, Object.assign({ h: 440, l: { x: -122, y: 440, r: 168, pose: 'open', over: 1, el: .9 }, r: { x: 122, y: 440, r: -168, pose: 'open', over: 1, el: .9 }, mid: () => S.legs(0, 0, 1, { c: '#3A4A5A' }), head: sonHead({ mouth: 'smile', brow: .5, look: [.9, 0], open: S.blink(t, 4) }) }, SON));
      S.soft(540, 1400, 150, 28, .35); S.person(540, 980, .6, Object.assign({ h: 440, l: { x: -122, y: 440, r: 168, pose: 'open', over: 1, el: .9 }, r: up ? { x: 200, y: -120, r: 20, pose: 'open' } : { x: 122, y: 440, r: -168, pose: 'open', over: 1, el: .9 }, mid: () => S.legs(0, 0, 1, { c: '#8A55E6' }), head: Object.assign({ mouth: up ? 'wavy' : 'smile', brow: .8, browA: up ? .8 : .2, look: [.9, 0], open: S.blink(t, 2), blush: up ? 0 : .5 }, MH) }, MUM));
      S.soft(860, 1400, 150, 28, .35); S.person(860, 980, .6, Object.assign({ h: 440, l: t > T.send - .1 ? { x: -262, y: -40, r: -16, pose: 'thumb' } : { x: -122, y: 440, r: 168, pose: 'open', over: 1, el: .9 }, r: { x: 122, y: 440, r: -168, pose: 'open', over: 1, el: .9 }, mid: () => S.legs(0, 0, 1, { c: '#2F3A58' }), head: dadHead({ mouth: c2 ? 'panic' : 'smile', brow: .5, look: [-.6, .2], open: S.blink(t) }) }, DAD));
      if (c2) puffs(t, 830, 880, 1, .9);
      return t > T.fol ? S.brand(t - T.fol) : '';
    } }
  ];
})();
