(function () {
  const { ctx, C, clamp, lerp, E, at, camera } = CINE, S = CINE.S2, { G, P, L } = S, K = S.K;
  const T = Object.fromEntries(Object.entries({ thing: 'L0:وتحس', chest: 'L0:صدرك', name: 'L1:الجاثوم', dr: 'L2:وتحلم', you: 'L2:دماغك', off: 'L2:يوكف', run: 'L3:تركض', L4: 'L4', eye: 'L4:تكعد', stuck: 'L4:صاحي', dream: 'L5:بقايا', L7: 'L6', breathe: 'L6:تنفس', finger: 'L6:إصبع', L8: 'L7', go: 'L7:يروح', sec: 'L7:بثواني', back: 'L8:ظهرك', late: 'L8:تسهر', doc: 'L8:روح', L9: 'L9', safe: 'L9:يأذي', write: 'L9:اكتبلنا', follow: 'L9:وتابعنا', end: 'L9:end' }).map(([k, v]) => [k, at(v)]));
  const night = a => { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(120,120,215,${a})`; ctx.fillRect(-200, -200, 1500, 2400); ctx.restore(); };
  const BL = '#3FA7A0', BS = '#2C7F7C';
  // the man lying under his blanket, seen from above; neck base at (540, 800) in picture units
  function man(t, h, o = {}) {
    const br = S.wob(t, o.rate || .3) * 6, l = Object.assign({ x: -300, y: 330, r: 172, pose: 'open', over: 1, el: .8 }, o.l), r = Object.assign({ x: 300, y: 330, r: -172, pose: 'open', over: 1, el: .8 }, o.r);
    S.soft(540, 700, 230, 200, .28);
    S.person(540, 800, .62, { l, r, head: Object.assign({ hair: 'messy' }, h), hr: o.hr || 0, collar: true, mid() {
      const y = 170 + br; P(`M-484 ${y + 20} C-300 ${y - 20} 300 ${y - 20} 484 ${y + 20} L500 1010 C300 1040 -300 1040 -500 1010Z`, BL, 20);
      ctx.save(); ctx.clip(new Path2D(`M-484 ${y + 20} C-300 ${y - 20} 300 ${y - 20} 484 ${y + 20} L500 1010 C300 1040 -300 1040 -500 1010Z`)); for (let k = 0; k < 5; k++) S.fill(`M-520 ${430 + k * 130} C-200 ${400 + k * 130} 200 ${400 + k * 130} 520 ${430 + k * 130} L520 ${470 + k * 130} C200 ${440 + k * 130} -200 ${440 + k * 130} -520 ${470 + k * 130}Z`, BS, .55); S.fill('M260 200 C330 500 300 800 360 1040 L520 1040 L520 180Z', '#1E5F60', .3); ctx.restore(); L(`M-484 ${y + 20} C-300 ${y - 20} 300 ${y - 20} 484 ${y + 20} L500 1010 C300 1040 -300 1040 -500 1010Z`, 20);
      P(`M-492 ${y + 14} C-300 ${y - 34} 300 ${y - 34} 492 ${y + 14} L488 ${y + 104} C300 ${y + 60} -300 ${y + 60} -488 ${y + 104}Z`, '#F4F0FF', 18); if (o.hold) o.hold();
    } });
  }
  const badge = () => S.kreti(1012, 545, 62, 10); // Kreti on the book by the lamp
  const bed = (cam) => { const c = S.set('bed', cam); badge(); return c; };

  // the man on the brain's screen
  function screen(t, mode, sh = 0) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(204, 530, 668, 406, 18); ctx.clip(); ctx.fillStyle = mode === 'dream' ? '#5C4FD0' : mode === 'awake' ? '#24386E' : '#2B2458'; ctx.fillRect(200, 520, 680, 430);
    if (mode === 'dream') { for (let k = 0; k < 7; k++) { const u = (t * 1.6 + k / 7) % 1; L(`M${900 - u * 760} ${570 + k * 52} l90 0`, 10, 'rgba(255,255,255,.45)'); } const b = Math.abs(S.wob(t, 2.2)) * 24, p = S.wob(t, 2.2); S.person(540, 850 - b, .52, { l: { x: -250 - p * 60, y: 10 - p * 70, r: -20, pose: 'grip', flip: -1 }, r: { x: 250 - p * 60, y: 10 + p * 70, r: 20, pose: 'grip', flip: 1 }, head: { hair: 'messy', mouth: 'panic', browA: -.8 }, hr: p * 4 }); }
    else { P('M330 800 C330 700 750 700 750 800 L750 900 L330 900Z', '#F4F0FF', 14); S.head(530, 770, .62, { hair: 'messy', open: mode === 'awake' ? 1.12 : 0, mouth: mode === 'awake' ? 'zip' : 'flat', brow: mode === 'awake' ? 1 : 0, look: mode === 'awake' ? [S.wob(t, 1.2) * .9, 0] : [0, 0] }, mode === 'awake' ? 0 : 6); P('M190 912 C400 872 700 872 890 912 L890 960 L190 960Z', BL, 14); }
    ctx.restore();
  }
  const KN = [863, 1290];
  function room(t, o) { // the control room with its lever and the brain at the switch
    screen(t, o.mode); S.lever(KN[0], KN[1], .8, o.u); S.kreti(300, 1392, 120, -8);
    const ky = KN[1] + Math.sin(lerp(62, -62, o.u) * Math.PI / 180) * 120, x = o.x || 560, y = o.y || 1392; S.soft(x, y + 215, 190, 40, .4);
    const r = o.hold ? [(KN[0] - 30 - x) / .95, (ky - y) / .95] : o.r || [222, 60];
    S.brain(x, y, .95, t, { l: o.l, r, face: o.face, rot: o.rot || 0, sq: o.sq, bob: !o.hold, cap: true, sweat: o.sweat });
  }

  CINE.scenes = [
    { from: 0, draw(lt, t) { // the hook: he wakes up and something is already at the foot of the bed
      const c0 = camera([{ t: 0, x: 540, y: 960, z: 1.04 }, { t: T.thing, x: 540, y: 900, z: 1.14 }, { t: T.chest + .15, x: 540, y: 832, z: 1.3, ease: E.in }, { t: at('L1'), x: 540, y: 832, z: 1.34 }, { t: T.name - .1, x: 540, y: 826, z: 1.4 }, { t: at('L2'), x: 540, y: 850, z: 1.32 }], t, E.inout);
      const hit = t > T.chest ? Math.exp(-(t - T.chest) * 5) : 0, sh = S.shake(t, 22 * hit); bed({ x: c0.x + sh[0], y: c0.y + sh[1], z: c0.z });
      const u = S.ease(t, T.thing - .3, T.chest, E.in), open = t < .25 ? 0 : 1.12, talk = t > at('L1');
      man(t, { open: open * (t > .25 ? Math.max(.15, S.blink(t, 1)) : 1), pupil: 11, look: t < T.thing ? [S.wob(t, .7) * .9, .2] : [S.wob(t, 9) * .06, .95], brow: 1, browA: .9, mouth: talk ? (t < T.name ? 'wavy' : 'zip') : t > T.thing ? 'wavy' : 'flat', sweat: 1 + (t * .5 % 1) }, { rate: t > T.chest ? 1.1 : .5 });
      const y = lerp(1500, 1140, u) - Math.sin(u * 3.14) * 90, s = lerp(.62, .92, u) * (1 + .12 * hit); S.soft(540, y + 120, 200, 60, .5);
      S.shade(540, y, s, t, { arms: 1, look: [0, t < T.chest ? -.4 : -1], rot: S.wob(t, .4) * 3 }); night(.3);
      if (talk) { const q = S.pop(t, at('L1:تصيح')) - S.ease(t, T.name - .25, T.name); if (q > 0.02) G(772, 560, 0, q * .85, q * .85, () => { S.bubble(0, 0, 230, 150, -130, 110); L('M-50 -30 L-50 26 M-16 -44 L-16 40 M18 -30 L18 26 M52 -14 L52 12', 14, '#8A55E6'); S.L('M-84 52 L84 -52', 20, '#FF5D6C'); }); }
      return t > T.name ? S.word(540, 1610, 'الجاثوم', t - T.name, { size: 190, w: 34, rot: -3 }) : '';
    } },
    { from: 'L2-0.1', enter: { type: 'zoom', x: 540, y: 690 }, draw(lt, t) { // who did it? the brain, at the switch
      const c = camera([{ t: at('L2') - .1, x: 540, y: 960, z: 1 }, { t: T.you - .1, x: 540, y: 990, z: 1.05 }, { t: T.off + .4, x: 560, y: 1000, z: 1.12 }, { t: T.run, x: 540, y: 900, z: 1.2 }, { t: at('L4'), x: 540, y: 880, z: 1.26 }], t, E.inout); S.set('brain', c);
      const u = 1 - S.ease(t, T.off + .05, T.off + .28, E.in), caught = false, hold = t > T.dr + .25;
      room(t, { mode: t < T.off + .3 ? 'dream' : 'sleep', u, hold, x: hold ? lerp(560, 600, S.ease(t, T.dr + .25, T.dr + .6)) : 560, l: caught ? [-236, -70] : [-222, 60], r: caught ? [236, -70] : [222, 60], rot: hold ? 3 * (1 - u) : S.wob(t, .8) * 3, sq: caught ? .16 * Math.exp(-(t - T.you) * 6) * Math.cos((t - T.you) * 22) : 0, face: caught ? { mouth: 'grin', look: [0, 0], open: 1.15, pupil: 7 } : hold ? { mouth: 'grin', browA: -1, look: [.9, .1], open: 1 } : { mouth: 'whistle', look: [S.wob(t, .5), -.7] } });
      let h = '';
      if (t > T.off + .3) h += S.tag(...S2pt(c, KN[0], 1040), 'العضلات: طافية', t - T.off - .3, { c: '#FF8A8A', size: 42 });
      return h;
    } },
    { from: 'L4-0.05', enter: { type: 'none' }, draw(lt, t) { // the glitch: his eyes open but the switch is still off
      const c = camera([{ t: T.L4, x: 540, y: 880, z: 1.26 }, { t: T.eye - .1, x: 540, y: 740, z: 1.5 }, { t: T.stuck - .5, x: 540, y: 740, z: 1.54 }, { t: T.stuck, x: 580, y: 930, z: 1.1 }, { t: at('L5'), x: 580, y: 930, z: 1.14 }], t, E.inout); S.set('brain', c);
      const aw = t > T.eye, st = t > T.stuck - .4, j = st ? S.wob(t, 7) : 0; room(t, { mode: aw ? 'awake' : 'sleep', u: st ? .06 + .05 * j : 0, hold: st, x: 600 + j * 5, rot: st ? -8 + j * 2 : 0, sweat: st, l: st ? [-222, -90] : [-222, 60], face: st ? { mouth: 'teeth', browA: 1, open: 1.15, pupil: 7, look: [.8, 0] } : { mouth: 'flat', open: .12 } });
      return st ? S.tag(...S2pt(c, KN[0] - 10, 1030), 'علك!', t - T.stuck, { c: '#FFD23E', rot: 5 }) : '';
    } },
    { from: 'L5-0.1', enter: { type: 'pull', x: 540, y: 690 }, draw(lt, t) { // the black thing is a leftover of the dream
      const c = camera([{ t: at('L5'), x: 540, y: 860, z: 1.3 }, { t: T.dream + .2, x: 540, y: 900, z: 1.16 }, { t: at('L6'), x: 540, y: 900, z: 1.22 }], t, E.inout); bed(c);
      const cute = t > T.dream, k = S.pop(t, T.dream), go = 0; man(t, { open: cute ? Math.max(.1, S.blink(t)) : 1.1, look: cute ? [go * .9, .8 - go * .9] : [0, .95], brow: cute ? .3 : 1, browA: cute ? .3 : .9, mouth: cute ? 'flat' : 'wavy' }, { rate: .45 });
      const x = 540 + go * 420, y = 1130 - Math.sin(go * 3) * 170 + go * 60, s = cute ? lerp(.92, .6, clamp(k)) * (1 - go * .55) : .92; ctx.save(); ctx.globalAlpha *= 1 - S.ease(go, .82, 1); if (!go) S.soft(540, y + 110, 180, 50, .45); S.shade(x, y, s, t, { cute, arms: 1, mouth: 'o', look: [0, -.4], rot: go * 14 + S.wob(t, .5) * 3 }); ctx.restore();
      if (cute && t < T.dream + .45) { const q = (t - T.dream) / .45; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; S.C(540 + Math.cos(a) * (120 + 150 * E.out(q)), 1130 + Math.sin(a) * (110 + 130 * E.out(q)), 34 * (1 - q), '#B9A4F5', 10); } }
      night(cute ? .16 : .3); let h = ''; if (cute && t < at('L6') - .1) h = S.word(540, 1590, 'حلم!', t - T.dream, { size: 170, w: 32, rot: 3 });
      return h;
    } },
    { from: 'L6-0.1', enter: { type: 'whipR' }, draw(lt, t) { // what to do: breathe, then one finger
      const f = S.ease(t, T.finger - .75, T.finger - .15), c = camera([{ t: T.L7, x: 540, y: 760, z: 1.5 }, { t: T.finger - .18, x: 540, y: 750, z: 1.5 }, { t: T.finger + .1, x: 745, y: 1070, z: 2.5 }, { t: at('L7'), x: 745, y: 1068, z: 2.7 }], t, E.inout); bed(c);
      const w = t > T.finger - .1 ? Math.sin((t - T.finger) * 9) * .2 - .1 : 0, ex = t > T.breathe; man(t, { open: t > T.breathe ? .12 : 1, look: [0, 0], brow: ex ? .2 : .8, browA: ex ? .2 : .8, mouth: ex ? 'grin' : 'wavy' }, { rate: .4, r: { wig: w } });
      if (ex && f < .6) for (let k = 0; k < 2; k++) { const u = ((t - T.breathe) * .7 + k * .5) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * 3.14) * (1 - f); [K, '#fff'].forEach((q, i) => L(`M${590 + u * 60} ${748 - k * 16} c40 -26 70 20 110 -6 c20 -14 6 -36 -12 -26`, i ? 9 : 22, q)); ctx.restore(); }
      night(.14); if (f > .9) { const p = S.pop(t, T.finger); [[-1, 0], [0, -1], [1, 0]].forEach((q, i) => 0); L(`M676 1076 l${-20 * p} ${10 * p} M686 1092 l${-10 * p} ${22 * p}`, 7, '#FFD23E'); }
      return '';
    } },
    { from: 'L7-0.1', enter: { type: 'whipD' }, draw(lt, t) { // the black thing is a leftover of the dream
      const c = camera([{ t: T.L8, x: 540, y: 900, z: 1.2 }, { t: at('L8'), x: 540, y: 940, z: 1.08 }], t, E.inout); bed(c);
      const cute = true, k = 1, go = S.ease(t, T.go, at('L7:end') + .15, E.inout); man(t, { open: cute ? Math.max(.1, S.blink(t)) : 1.1, look: cute ? [go * .9, .8 - go * .9] : [0, .95], brow: cute ? .3 : 1, browA: cute ? .3 : .9, mouth: t > T.go ? 'grin' : 'wavy' }, { rate: .45 });
      const x = 540 + go * 420, y = 1130 - Math.sin(go * 3) * 170 + go * 60, s = cute ? lerp(.92, .6, clamp(k)) * (1 - go * .55) : .92; ctx.save(); ctx.globalAlpha *= 1 - S.ease(go, .82, 1); if (!go) S.soft(540, y + 110, 180, 50, .45); S.shade(x, y, s, t, { cute, arms: 1, mouth: t > T.go ? 'smile' : 'o', look: [0, -.4], rot: go * 14 + S.wob(t, .5) * 3 }); ctx.restore();
      if (false) { const q = (t - T.dream) / .45; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; S.C(540 + Math.cos(a) * (120 + 150 * E.out(q)), 1130 + Math.sin(a) * (110 + 130 * E.out(q)), 34 * (1 - q), '#B9A4F5', 10); } }
      night(cute ? .16 : .3); let h = ''; if (false) h = S.word(540, 1590, 'حلم!', t - T.dream, { size: 170, w: 32, rot: 3 });
      if (t > T.sec) h = S.tag(540, 1600, 'ثواني… أو كم دقيقة', t - T.sec, { size: 60, c: '#7DE89A' }); return h;
    } },
    { from: 'L8-0.1', enter: { type: 'whipL' }, draw(lt, t) { // staying up late, on his back; the shadow waits
      const c = camera([{ t: at('L8'), x: 540, y: 880, z: 1.2 }, { t: at('L9'), x: 540, y: 900, z: 1.1 }], t, E.inout); bed(c); const dc = t > T.doc - .1;
      man(t, { open: dc ? Math.max(.1, S.blink(t)) : .55, look: dc ? [0, 0] : [.8, .4], brow: .2, mouth: dc ? 'smile' : 'flat' }, { r: { x: 366, y: 66, r: -40, pose: 'hold', flip: -1, over: 1, el: 1 }, hold: () => G(338, 0, 8, 1 / .62, 1 / .62, () => { P('M-44 -96 L44 -96 C54 -96 54 -86 54 -80 L54 66 C54 78 48 82 40 82 L-40 82 C-50 82 -54 76 -54 66 L-54 -80 C-54 -92 -52 -96 -44 -96Z', '#2B2458', 9); S.kreti(0, -30, 56); }) });
      G(690, 740, 0, 1, 1, () => { const g = ctx.createRadialGradient(-20, -40, 10, -20, -40, 260); g.addColorStop(0, 'rgba(150,200,255,.4)'); g.addColorStop(1, 'rgba(150,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -320, 600, 600); });
      const p = S.pop(t, T.back - .3); if (p > 0) S.shade(208, 1430 - 150 * Math.min(1.1, p), .5, t, { cute: 1, look: [.9, -.6], mouth: 'grin', rot: 8 }); night(.24);
      let h = ''; if (t > T.late && t < T.doc) h += S.tag(300, 1560, 'السهر', t - T.late, { c: '#FF8A8A', size: 64, rot: -3 }); if (t > T.back && t < T.doc) h += S.tag(760, 1560, 'على الظهر', t - T.back, { c: '#FF8A8A', size: 64, rot: 3 }); if (t > T.doc) h += S.tag(540, 1580, 'يتكرر؟ اسأل طبيب', t - T.doc, { c: '#7DE89A', size: 66 }); return h;
    } },
    { from: 'L9-0.1', enter: { type: 'iris', x: 540, y: 1000 }, draw(lt, t) { // friends now: tell us what you saw
      const c = camera([{ t: T.L9, x: 540, y: 860, z: 1.24 }, { t: T.end + 1.2, x: 540, y: 900, z: 1.12 }], t, E.inout); bed(c); const q = S.pop(t, T.L9 + .15);
      man(t, { open: Math.max(.1, S.blink(t)), look: [0, t > T.write && t < T.follow ? .8 : 0], mouth: 'smile', brow: .5 }, { r: { x: 330, y: 60, r: 20, pose: 'thumb', flip: -1, over: 1, el: 1 } });
      S.soft(500, 1240, 170, 50, .4); S.shade(500, 1140, .62 * Math.min(1.08, q), t, { cute: 1, arms: 1, mouth: 'smile', look: [0, -.3], rot: S.wob(t, 1) * 5 }); night(.08);
      return t > T.follow ? S.brand(t - T.follow) : t > T.write ? S.word(540, 1600, 'شنو شفت؟', t - T.write, { size: 150, w: 32, rot: -3 }) : '';
    } }
  ];
  function S2pt(c, x, y) { return [clamp(540 + (x - clamp(c.x, 540 / c.z, 1080 - 540 / c.z)) * c.z, 210, 870), 960 + (y - clamp(c.y, 960 / c.z, 1920 - 960 / c.z)) * c.z]; }
})();
