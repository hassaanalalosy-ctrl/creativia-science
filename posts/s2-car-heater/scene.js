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
  function fuel(x, y, s) { G(x, y, 0, s, s, () => { P('M-70 -90 L30 -90 L30 100 L-70 100Z', '#E8705A', 14); P('M-48 -66 L8 -66 L8 -14 L-48 -14Z', '#CFE6F6', 10); L('M30 -20 C70 -20 60 60 84 60 C108 60 100 0 100 -40 L70 -74', 15); }); }
  // the engine sits in the bay of the open car; the front of the car covers its feet
  const bay = (t, o, dx) => { S.engine(540 + dx, 1050, .86, t, o); S.over('garage', S.BAY); };
  function loop(t, q, hot) { // the water pipe round the engine: cool on one side, hot on the other
    const f = u => { const a = u * 6.2832 - 1.5708; return [540 + Math.cos(a) * 352, 1000 + Math.sin(a) * 222]; }, pth = (a, b) => { let d = ''; for (let i = 0; i <= 24; i++) { const p = f(a + (b - a) * i / 24); d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); } return d; };
    L(pth(0, q), 62); L(pth(0, Math.min(q, .5)), 38, hot ? '#FFB08A' : '#BFE8FF'); if (q > .5) L(pth(.5, q), 38, '#BFE8FF'); for (let k = 0; k < 7; k++) { const u = (t * .13 + k / 7) % 1; if (u > q) continue; const p = f(u); S.drop(p[0], p[1], .4, t, { ph: k, hot: hot && u < .5 ? 1 : 0, face: { mouth: 'smile' } }); }
  }
  const arcs = (c1, c2) => { L('M100 1290 A196 196 0 0 1 150 1050', 30, c1); L('M190 1022 A196 196 0 0 1 338 1022', 30, '#FFD23E'); L('M378 1050 A196 196 0 0 1 428 1290', 30, c2); };
  const needle = v => { G(264, 1215, lerp(-118, 118, v), 1, 1, () => { L('M0 24 L0 -150', 30); L('M0 24 L0 -150', 12, '#FF5D4A'); }); C(264, 1215, 28, '#39435C', 11); };
  function dial(v) { arcs('#FF5D4A', '#7DE89A'); fuel(264, 1345, .5); needle(v); }
  function temp(v) { arcs('#5AC8FF', '#FF5D4A'); S.thermo(264, 1335, .24, .2, { c: '#5AC8FF' }); needle(v); }
  CINE.scenes = [
    { from: 0, draw(lt, t) {
      const f = t > T.free - .15, c = S.set('car', camera([{ t: 0, x: 560, y: 960, z: 1.06 }, { t: T.off, x: 640, y: 960, z: 1.2 }, { t: T.free, x: 540, y: 960, z: 1.04 }, { t: at('L1'), x: 540, y: 960, z: 1.08 }], t, E.inout));
      driver(t, f ? { mouth: 'smile', open: 1.1, brow: 1, look: [0, 0] } : { mouth: 'zip', brow: 1, browA: .9, look: [-.5, .7], open: S.blink(t) }, { cold: !f }); if (!f) { S.tint('rgba(170,195,255,.4)'); } S.over('car', DASH); S.kreti(180, 1330, 84, -6); if (!f) { breath(t); snow(t); } else warm(t);
      return f ? S.word(540, 1590, 'ببلاش!', t - T.free + .1, { size: 200, w: 38, c: GR, rot: -4 }) : t > T.off - .2 ? S.word(540, 1590, 'تدفئة؟ لا!', t - T.off + .2, { size: 150, w: 34, c: '#7FE0FF' }) : '';
    } },
    { from: 'L1-0.1', enter: { type: 'zoom', x: 540, y: 1500 }, draw(lt, t) { // under the open bonnet of a real car
      const h = S.ease(t, T.hot - .3, T.hot + .4), l2 = t > T.L2 - .05; S.set('garage', camera([{ t: T.L1, x: 540, y: 960, z: 1.02 }, { t: T.hot, x: 540, y: 1010, z: 1.2 }, { t: T.take, x: 540, y: 1010, z: 1.16 }, { t: T.L2, x: 540, y: 960, z: 1.02 }, { t: at('L3'), x: 540, y: 970, z: 1.08 }], t, E.inout));
      bay(t, { heat: h, face: h > .5 ? { mouth: 'teeth', browA: 1, open: 1.05 } : { mouth: 'smile', open: S.blink(t) } }, 0);
      const q = S.ease(t, T.wat - .4, T.wat + .5); if (q > 0) loop(t, q, t > T.take - .5);
      if (l2) { const w = t > T.heat - .2; [[270, 880], [540, 850], [810, 880]].forEach((q, i) => S.air([q[0], q[1], q[0] - 60, q[1] - 70, q[0] + 60, q[1] - 150, q[0], q[1] - 240], t + i * .2, '#FF8A3D', 4, 20)); if (w) S.air([700, 1130, 860, 1080, 1010, 1240, 930, 1560], t, '#FFD23E', 6, 24); }
      return l2 && t > T.heat - .2 ? S.tag(800, 1650, 'شوية إلك', t - T.heat, { size: 60, c: '#FFD23E', label: 1 }) + S.tag(290, 1650, 'والباقي للهوى', t - T.heat - .15, { size: 54, c: '#FF9F5A', label: 1 }) : '';
    } },
    { from: 'L3-0.1', enter: { type: 'whipR' }, draw(lt, t) {
      const c = S.set('car', camera([{ t: T.L3, x: 540, y: 960, z: 1.06 }, { t: at('L4'), x: 580, y: 960, z: 1.16 }], t, E.inout)); driver(t, { mouth: 'smile', open: 0, brow: .3 }); S.over('car', DASH); S.kreti(180, 1330, 84, -6); warm(t); const p = Math.max(0, S.pop(t, T.fan - .3));
      if (p) G(290, 960, 0, p * .9, p * .9, () => { C(0, 0, 128, '#39435C', 14); for (let q = 0; q < 4; q++) G(0, 0, t * 900 + q * 90, 1, 1, () => C(54, 0, 50, '#8FD8FF', 9, 26)); C(0, 0, 24, '#FFD23E', 10); P('M120 60 L86 122 L118 122 L98 176 L164 104 L130 104 L152 60Z', '#FFD23E', 11); });
      return '';
    } },
    { from: 'L4-0.1', enter: { type: 'whipL' }, draw(lt, t) { // the button on the dashboard, then the compressor on the engine
      const a = t > T.ac - .1, co = t > T.comp - .3;
      if (!co) { S.set('dash', camera([{ t: T.L4, x: 540, y: 960, z: 1.02 }, { t: T.ac - .3, x: 540, y: 1080, z: 1.08 }, { t: T.comp, x: 540, y: 1080, z: 1.05 }], t, E.inout)); dial(lerp(.85, .3, S.ease(t, T.ac, T.comp + 1)));
        const pr = clamp(1 - Math.abs(t - T.ac) / .22), on = a; G(851, 1205, 0, 1 - pr * .08, null, () => { C(0, 0, 178, on ? '#5AC8FF' : '#39435C', 14); for (let k = 0; k < 3; k++) G(0, 0, k * 60, .92, .92, () => { L('M0 -100 L0 100 M-30 -78 L0 -52 L30 -78 M-30 78 L0 52 L30 78', 24); L('M0 -100 L0 100 M-30 -78 L0 -52 L30 -78 M-30 78 L0 52 L30 78', 9, '#fff'); }); });
        const u = S.ease(t, T.ac - .75, T.ac - .05, E.out) - S.ease(t, T.ac + .25, T.ac + .8); if (u > 0) { const y = lerp(2050, 1385, u) - pr * 24; S.tube(`M1010 2100 C1000 ${y + 420} 905 ${y + 330} 893 ${y + 72}`, S.PU, 120, 14); S.hand(880, y, -8, 1.75, 'point', 1); }
        if (on) [190, 540, 890].forEach((x, i) => S.air([x, 1660, x - 30, 1730, x + 30, 1800, x, 1890], t + i * .2, '#8FE0FF', 3, 18)); return ''; }
      S.set('garage', camera([{ t: T.comp - .3, x: 540, y: 1010, z: 1.24 }, { t: at('L5'), x: 540, y: 1000, z: 1.14 }], t, E.inout)); bay(t, { heat: .4, face: { mouth: 'sad', browA: 1, open: .7 }, rot: S.wob(t, 2) * 2 }, -90);
      G(800, 1010, S.wob(t, 2) * 3, .8, .8, () => { L('M-176 210 L-118 -8 M-146 240 L62 142', 15); C(0, 40, 130, '#5AC8FF', 14, 122); C(0, 122, 32, '#39435C', 11); G(0, 122, t * 600, 1, 1, () => L('M-20 0 L20 0 M0 -20 L0 20', 9, '#C9D3DE')); G(0, 14, 0, .95, .95, () => S.face({ mouth: 'teeth', browA: -1, lid: '#fff' })); }); S.over('garage', S.BAY);
      for (let k = 0; k < 5; k++) { const u = (t * .9 + k / 5) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * 3.14); G(200 + k * 26, 1420 + u * 330, 0, .5, .5, () => P('M0 -46 C-28 0 -22 28 0 28 C24 28 26 0 0 -46Z', '#FFB43E', 15)); ctx.restore(); } fuel(560, 1690, .95); G(760, 1700, 0, 1, 1, () => { const y = Math.abs(S.wob(t, 1.4)) * 22; P(`M-26 ${-70 + y} l52 0 l0 60 l34 0 l-60 66 l-60 -66 l34 0Z`, RED, 13); }); return '';
    } },
    { from: 'L5-0.1', enter: { type: 'whipU' }, draw(lt, t) { // a cold morning: wait
      const cd = t > T.cold - .45;
      if (!cd) { S.set('dash', camera([{ t: T.L5, x: 540, y: 980, z: 1.02 }, { t: T.cold, x: 540, y: 1040, z: 1.12 }], t, E.inout)); ctx.save(); ctx.beginPath(); ctx.rect(0, 80, 1080, 730); ctx.clip(); snow(t); ctx.restore(); temp(.08 + .1 * S.ease(t, T.min, T.cold)); G(0, 0, 0, 1, 1, () => { C(851, 1205, 178, '#FFF8EC', 13); const m = 5 * S.ease(t, T.L5 + .2, T.min + .6); ctx.fillStyle = '#7DE89A'; ctx.beginPath(); ctx.moveTo(851, 1205); ctx.arc(851, 1205, 150, -1.5708, -1.5708 + m / 60 * 6.283 * 3); ctx.fill(); for (let k = 0; k < 12; k++) G(851, 1205, k * 30, 1, 1, () => L('M0 -152 L0 -136', 10)); G(851, 1205, m * 18, 1, 1, () => L('M0 16 L0 -124', 16)); G(851, 1205, 210, 1, 1, () => L('M0 10 L0 -78', 20)); C(851, 1205, 16, '#E8705A', 9); }); S.tint('rgba(190,215,255,.3)'); return ''; }
      S.set('garage', camera([{ t: T.cold - .45, x: 540, y: 1010, z: 1.12 }, { t: at('L6'), x: 540, y: 1010, z: 1.24 }], t, E.inout)); bay(t, { face: { mouth: 'wavy', mouth: 'teeth', browA: 1, open: S.blink(t), look: [0, -.4] } }, Math.sin(t * 46) * 4);
      S.tint('rgba(165,200,255,.5)'); [[250, 1196, 1], [330, 1200, .7], [700, 1200, .8], [800, 1196, 1.1]].forEach(q => P(`M${q[0] - 26 * q[2]} ${q[1]} L${q[0] + 26 * q[2]} ${q[1]} L${q[0]} ${q[1] + 92 * q[2]}Z`, '#E4F6FF', 10)); snow(t); return '';
    } },
    { from: 'L6-0.1', enter: { type: 'iris', x: 540, y: 960 }, draw(lt, t) {
      S.set('car', camera([{ t: T.L6, x: 540, y: 960, z: 1.12 }, { t: T.end + 1.2, x: 540, y: 960, z: 1.02 }], t, E.inout)); const q = t > T.coat - .3; driver(t, { mouth: 'smile', open: S.blink(t), look: [-.8, 0], brow: .4 });
      S.person(305 + Math.sin(t * 44) * 2.5, 1010, .62, { h: 460, shirt: '#3F6FD8', shirtS: '#2F4FA8', collar: false, l: { x: -90, y: 190, r: 50, pose: 'open', over: 1 }, r: { x: 90, y: 230, r: -50, pose: 'open', over: 1 }, mid() { P('M-78 -14 C-60 40 60 40 78 -14 C92 30 70 92 0 92 C-70 92 -92 30 -78 -14Z', '#E8705A', 14); L('M-48 34 L-44 72 M-16 44 L-15 82 M16 44 L15 82 M48 34 L44 72', 8, '#FFF3DC'); }, head: { hair: 'curly', stache: false, mouth: 'zip', look: [q ? 0 : .8, 0], brow: .8, browA: .8, open: S.blink(t, 1), blush: .6 } }); S.over('car', DASH); S.kreti(180, 1330, 84, -6); warm(t);
      return t > T.fol ? S.brand(t - T.fol) : t > T.share ? S.word(540, 1600, 'يطفيها ويرجف؟', t - T.share, { size: 130, w: 32, rot: -3 }) : S.word(540, 1600, 'تدفئة لو قبوط؟', t - T.L6 - .4, { size: 130, w: 32 });
    } }
  ];
})();
