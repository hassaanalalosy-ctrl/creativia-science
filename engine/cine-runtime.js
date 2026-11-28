// Creativia Science cine engine (engine 5) — browser runtime. Loaded before the reel's own posts/<id>/scene.js.
// The page: <canvas id="world"> (the world, drawn by the scenes), <div id="ui"> (scene text: labels, numbers, cards),
// <div id="cap"> (karaoke captions, drawn here). Every frame is a pure function of time: window.seek(t).
// A scene file sets CINE.scenes = [{from: "L0", draw(lt, t) { ...draw on CINE.ctx...; return "<html for the ui layer>"; }}]
// ("from" is an anchor: "L2", "L2:word", "L2:end", with an optional offset "L2:word-0.3", or a number of seconds).
/* global CINE_DATA */
(function () {
  const W = 1080, H = 1920;
  const view = document.getElementById('world'), vctx = view.getContext('2d');
  const buf = document.createElement('canvas'); buf.width = W; buf.height = H;
  const ctx = buf.getContext('2d');
  const ui = document.getElementById('ui'), cap = document.getElementById('cap');
  const D = window.CINE_DATA;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const E = {
    out: u => 1 - Math.pow(1 - u, 3), in: u => u * u * u, inout: u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2,
    back: u => { const c = 1.7; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); },
    expo: u => u >= 1 ? 1 : 1 - Math.pow(2, -10 * u)
  };
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const bare = s => s.replace(/^\{|\|[a-z]+\}$/g, '').replace(/[ً-ْٰـ]/g, '').replace(/[،,.!؟?…:«»"]/g, '');
  function at(v) {
    if (typeof v === 'number') return v;
    const m = String(v).match(/^L(\d+)(?::(.+?))?([+-]\d+(?:\.\d+)?)?$/);
    if (!m) throw new Error('bad anchor ' + v);
    const l = D.lines[+m[1]]; if (!l) throw new Error('no line ' + m[1]);
    let t = l.start;
    if (m[2] === 'end') t = l.end;
    else if (m[2]) { const w = l.words.find(x => bare(x.w).indexOf(bare(m[2])) >= 0); if (w) t = w.t; else console.warn('anchor word not found', v); }
    return t + (m[3] ? parseFloat(m[3]) : 0);
  }
  // meaning colours (keep them: the viewer learns them)
  const C = { heat: '#FFA243', hot: '#FF6A3D', cool: '#7FE0FF', light: '#BDEFFF', sound: '#FFB547', water: '#58AEFF', brand: '#C08BFF', good: '#7CF29A', bad: '#FF5D6C', gold: '#FFD166' };
  const ICON = {
    drop: 'M12 3 C12 3 5 11 5 15 a7 7 0 0 0 14 0 C19 11 12 3 12 3 Z', window: 'M4 4 H20 V20 H4 Z M12 4 V20 M4 12 H20',
    swap: 'M4 8 H17 L13 4 M20 16 H7 L11 20', check: 'M5 12 L10 17 L19 7', warn: 'M12 3 L22 20 H2 Z M12 9 V14 M12 17 V17.5',
    clock: 'M12 3 a9 9 0 1 0 0.01 0 M12 7 V12 L15.5 14', bolt: 'M13 2 L4 14 H11 L10 22 L20 9 H13 Z', heart: 'M12 20 C5 14 3 11 3 8 a4.5 4.5 0 0 1 9 -1 a4.5 4.5 0 0 1 9 1 c0 3 -2 6 -9 12 Z'
  };
  const num = s => `<span style="unicode-bidi:isolate;direction:ltr;display:inline-block">${s}</span>`;
  // a word that rises into place with a spring (things never just fade in)
  function rise(q, html, style = '') {
    const u = clamp(q), sc = E.back(u);
    return `<div style="${style};opacity:${clamp(u * 3)};transform:translateY(${(1 - E.out(u)) * 34}px) scale(${0.9 + 0.1 * sc})">${html}</div>`;
  }
  function label(x, y, text, col, q, anchor = 'r') {
    return rise(q, text, `position:absolute;left:${x}px;top:${y}px;translate:${anchor === 'l' ? '-100%' : anchor === 'c' ? '-50%' : '0'} -50%;direction:rtl;font-weight:800;font-size:46px;color:${col};white-space:nowrap;text-shadow:0 0 22px ${col}66,0 3px 10px rgba(0,0,0,.75)`);
  }
  function layer(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); return c; }
  function film(t, warm) {
    const v = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.28, W / 2, H * 0.5, H * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    if (warm) { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(255,170,90,.18)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; }
    const r = rng(Math.floor(t * 30) + 1); ctx.fillStyle = 'rgba(255,255,255,.035)';
    for (let i = 0; i < 900; i++) ctx.fillRect(r() * W, r() * H, 2, 2);
  }
  // end card: the Kreti mark, the page name and the handle (centre of the screen, clear of the caption and the safe zone)
  function endCard(q) {
    const img = window.KRETI_SRC ? `<img src="${window.KRETI_SRC}" style="width:230px;height:230px;filter:drop-shadow(0 0 40px rgba(192,139,255,.6))">` : '';
    return rise(q, img, 'position:absolute;left:0;right:0;top:760px;text-align:center')
      + rise(clamp(q - 0.15) / 0.85, 'كريتيفيا ساينس', 'position:absolute;left:0;right:0;top:1020px;text-align:center;direction:rtl;font-weight:900;font-size:92px;color:#fff;text-shadow:0 0 50px rgba(192,139,255,.9),0 0 14px rgba(192,139,255,.8)')
      + rise(clamp(q - 0.3) / 0.7, num('@creativia.sci'), 'position:absolute;left:0;right:0;top:1150px;text-align:center;font-weight:700;font-size:48px;color:#D9C2FF');
  }

  // ---------------------------------------------------------------- karaoke captions
  // show text tokens: plain words, or {word|colourKey}; the line is cut into chunks of up to 5 words (and at punctuation)
  function parse(w) { const m = w.match(/^\{(.+)\|([a-z]+)\}$/); return m ? { w: m[1], c: m[2] } : { w, c: null }; }
  const CH = D.lines.map(l => {
    const out = []; let cur = [];
    l.words.forEach((x, i) => { cur.push(Object.assign(parse(x.w), { t: x.t })); if (/[،,.!؟?…:]$/.test(parse(x.w).w) && cur.length >= 2 || cur.length >= 5) { out.push(cur); cur = []; } });
    if (cur.length) { if (cur.length === 1 && out.length) out[out.length - 1].push(...cur); else out.push(cur); }
    return out;
  });
  function captions(t) {
    let k = -1; for (let i = 0; i < D.lines.length; i++) if (t >= D.lines[i].start - 0.05) k = i;
    if (k < 0) return '';
    const l = D.lines[k], next = D.lines[k + 1], tEnd = next ? next.start - 0.05 : l.end + 1.2;
    if (t > tEnd) return '';
    let g = null; for (const c of CH[k]) if (c[0].t <= t + 0.05) g = c;
    if (!g) return '';
    const out = clamp((t - (tEnd - 0.18)) / 0.18), inq = clamp((t - g[0].t + 0.05) / 0.12);
    const html = g.map(w => {
      const on = w.t <= t + 0.04, col = w.c ? C[w.c] : '#fff', txt = /^[\d.,%°+\-×]+$/.test(bare(w.w)) ? num(w.w) : w.w;
      return `<span style="color:${on ? col : 'rgba(255,255,255,.3)'};${on && w.c ? `text-shadow:0 0 30px ${col}99,0 4px 18px rgba(0,0,0,.55)` : ''}">${txt}</span>`;
    }).join(' ');
    return `<div style="position:absolute;left:84px;right:84px;top:300px;text-align:center;direction:rtl;font-weight:900;font-size:68px;line-height:1.32;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.6),0 0 2px rgba(0,0,0,.5);opacity:${1 - out};filter:blur(${out * 10}px);transform:translateY(${(1 - inq) * 10}px)">${html}</div>`;
  }

  window.CINE = { W, H, ctx, buf, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, endCard, data: D, scenes: [], TL: window.__TOONLIB };
  // transitions between scenes: the old scene pushes in with blur, the new one settles from a slight zoom, a soft flash between
  window.seek = function (t) {
    const S = window.CINE.scenes;
    if (!S._starts) S._starts = S.map(s => at(s.from));
    let i = 0; for (let k = 0; k < S.length; k++) if (t >= S._starts[k]) i = k;
    const st = S._starts[i], nx = S._starts[i + 1];
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    const html = S[i].draw(t - st, t) || '';
    let sc = 1, bl = 0, fl = 0;
    const ein = i > 0 ? 1 - E.out(clamp((t - st) / 0.32)) : 0;
    const eout = nx !== undefined && !S[i].noExit ? E.in(clamp(1 - (nx - t) / 0.22)) : 0;
    sc += 0.12 * ein + 0.2 * eout; bl = 14 * ein + 12 * eout; fl = 0.35 * ein * ein;
    vctx.setTransform(1, 0, 0, 1, 0, 0); vctx.filter = bl > 0.2 ? `blur(${bl.toFixed(1)}px)` : 'none';
    vctx.fillStyle = '#000'; vctx.fillRect(0, 0, W, H);
    vctx.translate(W / 2, H / 2); vctx.scale(sc, sc); vctx.translate(-W / 2, -H / 2); vctx.drawImage(buf, 0, 0);
    vctx.setTransform(1, 0, 0, 1, 0, 0); vctx.filter = 'none';
    if (fl > 0.01) { vctx.fillStyle = `rgba(255,250,240,${fl})`; vctx.fillRect(0, 0, W, H); }
    ui.style.transform = `scale(${sc})`; ui.style.filter = bl > 0.2 ? `blur(${bl.toFixed(1)}px)` : 'none';
    ui.innerHTML = html;
    cap.innerHTML = captions(t);
  };
})();
