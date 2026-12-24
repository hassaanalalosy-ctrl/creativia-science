// Creativia Science cine engine (engine 5) — browser runtime. Loaded before the reel's own posts/<id>/scene.js.
// The page: <canvas id="world"> (the world, drawn by the scenes), two scene-text layers (<div id="uiA">, <div id="uiB">)
// and <div id="cap"> (captions, drawn here). Every frame is a pure function of time: window.seek(t).
// A scene file sets CINE.scenes = [{from: "L0", enter: {type, x, y}, draw(lt, t) { ...draw on CINE.ctx...; return html }}].
// "from" is an anchor ("L2", "L2:word", "L2:end", optional offset "L2:word-0.3") or seconds.
// "enter" is how the camera gets INTO this scene (guide/CINE.md "Transitions"): zoom (through a point of the old scene),
// pull (pull back out of a point of the new scene), whipL / whipR / whipU / whipD, iris (opens from a point), reveal
// (soft light wipe from a point), morph (blur swap on one stage), dip (darken, then cut), cut, none (same world continues).
/* global CINE_DATA */
(function () {
  const W = 1080, H = 1920;
  const view = document.getElementById('world'), vctx = view.getContext('2d');
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const buf = mk(), ctx = buf.getContext('2d');
  const bufA = mk(), bufB = mk(), tmp = mk(), tctx = tmp.getContext('2d');
  const uiA = document.getElementById('uiA'), uiB = document.getElementById('uiB'), cap = document.getElementById('cap');
  const D = window.CINE_DATA;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, u) => a + (b - a) * u;
  const E = {
    out: u => 1 - Math.pow(1 - u, 3), in: u => u * u * u, inout: u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2,
    back: u => { const c = 1.7; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); },
    expo: u => u >= 1 ? 1 : 1 - Math.pow(2, -10 * u), expoIn: u => u <= 0 ? 0 : Math.pow(2, 10 * u - 10),
    spring: (t, w = 14, z = 0.8) => { if (t <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); }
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
  const C = { heat: '#FFA243', hot: '#FF6A3D', cool: '#7FE0FF', light: '#BDEFFF', sound: '#FFB547', water: '#58AEFF', brand: '#C08BFF', good: '#7CF29A', bad: '#FF5D6C', gold: '#FFD166', tissue: '#FF9BB0', germ: '#B6F25A' };
  const ICON = {
    drop: 'M12 3 C12 3 5 11 5 15 a7 7 0 0 0 14 0 C19 11 12 3 12 3 Z', window: 'M4 4 H20 V20 H4 Z M12 4 V20 M4 12 H20',
    swap: 'M4 8 H17 L13 4 M20 16 H7 L11 20', check: 'M5 12 L10 17 L19 7', warn: 'M12 3 L22 20 H2 Z M12 9 V14 M12 17 V17.5',
    clock: 'M12 3 a9 9 0 1 0 0.01 0 M12 7 V12 L15.5 14', bolt: 'M13 2 L4 14 H11 L10 22 L20 9 H13 Z', heart: 'M12 20 C5 14 3 11 3 8 a4.5 4.5 0 0 1 9 -1 a4.5 4.5 0 0 1 9 1 c0 3 -2 6 -9 12 Z',
    thermo: 'M10 4 a2 2 0 0 1 4 0 V14 a4 4 0 1 1 -4 0 Z M12 9 V16', head: 'M7 20 V16 C4 14 4 9 6 6 C8 3 14 2 17 5 C19 7 19 10 18 12 L20 15 H18 V18 H15 V20',
    neck: 'M9 3 a3 3 0 1 1 6 0 a3 3 0 1 1 -6 0 M10 8 V13 M14 8 V13 M6 21 C6 16 18 16 18 21', sun: 'M12 8 a4 4 0 1 0 0.01 0 M12 2 V4 M12 20 V22 M2 12 H4 M20 12 H22 M5 5 L6.5 6.5 M17.5 17.5 L19 19 M5 19 L6.5 17.5 M17.5 6.5 L19 5',
    sick: 'M12 3 a9 9 0 1 0 0.01 0 M8 10 H10 M14 10 H16 M8 16 C10 14 14 14 16 16', baby: 'M12 4 a6 6 0 1 0 0.01 0 M9 10 H9.5 M14.5 10 H15 M10 13 C11 14 13 14 14 13 M6 21 C6 17 18 17 18 21',
    shield: 'M12 3 L19 6 V11 C19 16 16 19 12 21 C8 19 5 16 5 11 V6 Z', hands: 'M7 21 V11 a1.5 1.5 0 0 1 3 0 V6 a1.5 1.5 0 0 1 3 0 V11 V5 a1.5 1.5 0 0 1 3 0 V13 L18 11 a1.5 1.5 0 0 1 2 2 L16 21 Z',
    cup: 'M6 6 H18 L16 20 H8 Z M4 4 L20 20', syringe: 'M15 3 L21 9 M18 6 L9 15 L6 15 L6 12 L15 3 M11 7 L13 9 M9 9 L11 11 M6 15 L3 21 M12 4 L20 12', hospital: 'M4 21 V7 L12 3 L20 7 V21 Z M12 8 V14 M9 11 H15', phone: 'M8 2 H16 a2 2 0 0 1 2 2 V20 a2 2 0 0 1 -2 2 H8 a2 2 0 0 1 -2 -2 V4 a2 2 0 0 1 2 -2 Z M11 18 H13'
  };
  const num = s => `<span style="unicode-bidi:isolate;direction:ltr;display:inline-block">${s}</span>`;
  // things rise into place with a spring (never a plain fade). Group opacity only, never translucent text colour.
  function rise(q, html, style = '') {
    const u = clamp(q); if (u <= 0) return '';
    return `<div style="${style};opacity:${clamp(u * 4)};filter:blur(${((1 - clamp(u * 2.5)) * 6).toFixed(1)}px);transform:translateY(${(1 - E.out(u)) * 34}px) scale(${0.9 + 0.1 * E.back(u)})">${html}</div>`;
  }
  // a label on a dark pill so it reads on any background (no diacritics on screen; the usual written tanween fath stays: إذاً، تقريباً)
  function label(x, y, text, col, q, anchor = 'r', pill = true) {
    return rise(q, String(text).replace(/[ٌ-ْٰ]/g, ''), (pill ? 'padding:8px 24px;border-radius:18px;background:rgba(10,8,16,.72);' : '') + `position:absolute;left:${x}px;top:${y}px;translate:${anchor === 'l' ? '-100%' : anchor === 'c' ? '-50%' : '0'} -50%;direction:rtl;font-weight:800;font-size:46px;color:${col};white-space:nowrap;text-shadow:0 0 22px ${col}66,0 3px 10px rgba(0,0,0,.75)`);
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
  // a camera for a scene: keys [{t, x, y, z}] in world units, one smooth eased move (fast start, easing to rest by default)
  function camera(keys, lt, ease = E.out) {
    if (keys[0].t === undefined) keys[0] = Object.assign({ t: 0 }, keys[0]); // a first key without t starts at 0
    if (lt <= keys[0].t) return keys[0];
    for (let i = 1; i < keys.length; i++) { const a = keys[i - 1], b = keys[i]; if (lt <= b.t) { const u = (b.ease || ease)((lt - a.t) / (b.t - a.t)); return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)) }; } }
    return keys[keys.length - 1];
  }
  const applyCam = c => { ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); };
  // end card: the Kreti mark, the page name and the handle
  function endCard(q) {
    const img = window.KRETI_SRC ? `<img src="${window.KRETI_SRC}" style="width:230px;height:230px;filter:drop-shadow(0 0 40px rgba(192,139,255,.6))">` : '';
    return rise(q, img, 'position:absolute;left:0;right:0;top:760px;text-align:center')
      + rise(clamp(q - 0.15) / 0.85, 'كريتيفيا ساينس', 'position:absolute;left:0;right:0;top:1020px;text-align:center;direction:rtl;font-weight:900;font-size:92px;color:#fff;text-shadow:0 0 50px rgba(192,139,255,.9),0 0 14px rgba(192,139,255,.8)')
      + rise(clamp(q - 0.3) / 0.7, num('@creativia.sci'), 'position:absolute;left:0;right:0;top:1150px;text-align:center;font-weight:700;font-size:48px;color:#D9C2FF');
  }
  // a built style shot (engine/styles, guide/STYLES.md) as a full-screen layer for the scene's html
  function style(name, lt, shot) {
    const fn = window.TOON_STYLES && window.TOON_STYLES[name];
    if (!fn) throw new Error('no style ' + name);
    return `<div style="position:absolute;left:0;top:0;width:360px;height:640px;transform:scale(3);transform-origin:0 0;overflow:hidden">${fn(lt, shot, window.__TOONLIB.STYLE_H)}</div>`;
  }

  // ---------------------------------------------------------------- captions: words appear one by one as they are spoken
  // show tokens: plain words, or {word|colourKey}; a line is cut into chunks of up to 5 words (and at punctuation).
  // A word that is not spoken yet is not drawn at all (no dim preview: translucent Arabic text shows its letter joins).
  function parse(w) { const m = w.match(/^\{(.+)\|([a-z]+)\}$/); return m ? { w: m[1], c: m[2] } : { w, c: null }; }
  const CH = D.lines.map(l => {
    const out = []; let cur = [];
    l.words.forEach(x => { cur.push(Object.assign(parse(x.w), { t: x.t })); if (/[،,.!؟?…:]$/.test(parse(x.w).w) && cur.length >= 2 || cur.length >= 5) { out.push(cur); cur = []; } });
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
    const out = clamp((t - (tEnd - 0.16)) / 0.16);
    // style 2 captions (cine.json "capStyle": "outline"): big outlined words that pop in, each in its final place
    if (D.capStyle === 'outline') {
      const o = g.map(w => { const u = clamp((t - w.t + 0.05) / 0.2), ww = w.w.replace(/[ٌ-ْٰ]/g, ''), txt = /^[\d.,%°+\-×]+$/.test(bare(ww)) ? num(ww) : ww;
        return `<span style="display:inline-block;color:${w.c ? (w.c === 'bad' ? '#FF6B6B' : w.c === 'good' ? '#7DE89A' : w.c === 'heat' ? '#FFA243' : w.c === 'cool' ? '#7FE0FF' : '#FFD23E') : '#fff'};visibility:${u > 0 ? 'visible' : 'hidden'};transform:scale(${(0.6 + 0.4 * E.back(u)).toFixed(3)})">${txt}</span>`; }).join(' ');
      return `<div style="position:absolute;left:70px;right:70px;top:${D.capTop || 270}px;text-align:center;direction:rtl;font-weight:900;font-size:92px;line-height:1.3;-webkit-text-stroke:22px #2B1A20;paint-order:stroke fill;opacity:${1 - out}">${o}</div>`;
    }
    const html = g.filter(w => w.t <= t + 0.04).map(w => {
      const col = w.c ? C[w.c] : '#fff', ww = w.w.replace(/[ٌ-ْٰ]/g, ''), txt = /^[\d.,%°+\-×]+$/.test(bare(ww)) ? num(ww) : ww;
      const b = (1 - clamp((t - w.t + 0.04) / 0.13)) * 7;
      return `<span style="display:inline-block;color:${col};filter:blur(${b.toFixed(1)}px);${w.c ? `text-shadow:0 0 30px ${col}99,0 4px 18px rgba(0,0,0,.6)` : ''}">${txt}</span>`;
    }).join(' ');
    return `<div style="position:absolute;left:0;right:0;top:200px;height:420px;background:radial-gradient(ellipse 70% 50% at 50% 48%,rgba(0,0,0,.42),rgba(0,0,0,0));opacity:${1 - out}"></div>`
      + `<div style="position:absolute;left:84px;right:84px;top:300px;text-align:center;direction:rtl;font-weight:900;font-size:68px;line-height:1.32;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.6),0 0 2px rgba(0,0,0,.5);opacity:${1 - out};filter:blur(${(out * 10).toFixed(1)}px)">${html}</div>`;
  }

  // ---------------------------------------------------------------- transitions (guide/CINE.md "Transitions")
  // [out, in] seconds around the seam; a scene can override with enter.dur
  const DUR = { zoom: [0.45, 0.5], pull: [0.25, 0.8], whipL: [0.16, 0.2], whipR: [0.16, 0.2], whipU: [0.16, 0.2], whipD: [0.16, 0.2], iris: [0, 0.5], reveal: [0, 0.65], morph: [0.2, 0.25], dip: [0.1, 0], cut: [0, 0.2], none: [0, 0] };
  const WHIP = { whipL: [-1, 0], whipR: [1, 0], whipU: [0, -1], whipD: [0, 1] };
  function drawScene(i, t, target) {
    const S = window.CINE.scenes, st = S._starts[i];
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    const html = S[i].draw(t - st, t) || '';
    const g = target.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'none'; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, W, H); g.drawImage(buf, 0, 0);
    return html;
  }
  // a scene buffer on screen with a camera-like move: scale s about (x, y), shift (dx, dy), blur, radial zoom streak or a
  // directional smear; hole: a transparent circle {x, y, r, edge} cut out of it (the next world shows through)
  function put(src, o) {
    let img = src;
    if (o.hole && o.hole.r > 0) {
      tctx.setTransform(1, 0, 0, 1, 0, 0); tctx.globalCompositeOperation = 'source-over'; tctx.clearRect(0, 0, W, H); tctx.drawImage(src, 0, 0);
      tctx.globalCompositeOperation = 'destination-out';
      const hx = o.hole.sx, hy = o.hole.sy, g = tctx.createRadialGradient(hx, hy, Math.max(0, o.hole.r - o.hole.edge), hx, hy, o.hole.r);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); tctx.fillStyle = g; tctx.fillRect(0, 0, W, H);
      tctx.globalCompositeOperation = 'source-over'; img = tmp;
    }
    const s = o.s || 1, x = o.x !== undefined ? o.x : W / 2, y = o.y !== undefined ? o.y : H / 2;
    const one = (ss, dx, dy, a) => { vctx.setTransform(1, 0, 0, 1, 0, 0); vctx.globalAlpha = a; vctx.translate(x + dx, y + dy); vctx.scale(ss, ss); vctx.translate(-x, -y); vctx.drawImage(img, 0, 0); };
    vctx.filter = o.blur > 0.3 ? `blur(${o.blur.toFixed(1)}px)` : 'none';
    one(s, o.dx || 0, o.dy || 0, o.a !== undefined ? o.a : 1);
    if (o.streak > 0.02) for (let k = 1; k <= 4; k++) one(s * (1 + o.streak * k * 0.03), o.dx || 0, o.dy || 0, 0.2);
    if (o.dir) for (let k = 1; k <= 6; k++) one(s, (o.dx || 0) + o.dir[0] * k * 22, (o.dy || 0) + o.dir[1] * k * 22, 0.16);
    vctx.setTransform(1, 0, 0, 1, 0, 0); vctx.globalAlpha = 1; vctx.filter = 'none';
  }
  const css = (el, html, o = {}) => {
    el.innerHTML = html;
    const s = o.s || 1, x = o.x !== undefined ? o.x : W / 2, y = o.y !== undefined ? o.y : H / 2;
    el.style.transformOrigin = `${x}px ${y}px`;
    el.style.transform = `translate(${o.dx || 0}px,${o.dy || 0}px) scale(${s})`;
    el.style.filter = o.blur > 0.3 ? `blur(${o.blur.toFixed(1)}px)` : 'none';
    el.style.opacity = o.a !== undefined ? o.a : 1;
    const m = o.mask || 'none'; el.style.webkitMaskImage = m; el.style.maskImage = m;
  };
  const ring = (x, y, r, w, col, a) => { if (a <= 0.01 || r <= 0) return; vctx.save(); vctx.globalCompositeOperation = 'screen'; const g = vctx.createRadialGradient(x, y, Math.max(0, r - w), x, y, r + w * 0.3); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.7, col.replace('A', a)); g.addColorStop(1, 'rgba(0,0,0,0)'); vctx.fillStyle = g; vctx.fillRect(0, 0, W, H); vctx.restore(); };
  // ---------------------------------------------------------------- real footage (owner, 11 Dec 2026): photos and video clips
  // listed in cine.json "media" (fetched by engine/mediafetch.js, cut into 1080x1920 frames by engine/cine.js).
  // media(name, localTime, {x, y, w, h, zoom, panX, panY, speed, offset, loop, alpha, filter, radius}) draws the frame of the
  // clip for that time, cover-fitted into the rect (full screen by default). Frames load on demand; the driver waits for them.
  const MED = window.CINE_MEDIA || {}, mcache = new Map(); window.__mediaWait = [];
  function mediaImg(name, idx) { const m = MED[name]; const key = name + '/' + idx; let im = mcache.get(key);
    if (!im) { im = new Image(); im.src = m.dir + String(idx + 1).padStart(4, '0') + '.jpg'; mcache.set(key, im); if (mcache.size > 90) mcache.delete(mcache.keys().next().value); }
    if (!im.complete) window.__mediaWait.push(new Promise(r => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); }));
    return im; }
  function media(name, lt, o = {}) {
    const m = MED[name], x = o.x || 0, y = o.y || 0, w = o.w || W, h = o.h || H;
    ctx.save(); if (o.radius) { ctx.beginPath(); ctx.roundRect(x, y, w, h, o.radius); ctx.clip(); }
    if (!m || !m.n) { ctx.fillStyle = '#2A2E34'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#9AA'; ctx.font = '700 40px Rubik'; ctx.textAlign = 'center'; ctx.fillText('media: ' + name, x + w / 2, y + h / 2); ctx.restore(); return; }
    const f = m.n > 1 ? Math.floor(Math.max(0, lt + (o.offset || 0)) * m.fps * (o.speed || 1)) : 0, idx = o.loop ? f % m.n : Math.min(m.n - 1, f);
    const im = mediaImg(name, idx);
    if (im.complete && im.naturalWidth) { const z = o.zoom || 1, ar = w / h; let cw = im.naturalWidth / z, ch = cw / ar; if (ch > im.naturalHeight / z) { ch = im.naturalHeight / z; cw = ch * ar; }
      const sx = (im.naturalWidth - cw) / 2 * (1 + clamp(o.panX || 0, -1, 1)), sy = (im.naturalHeight - ch) / 2 * (1 + clamp(o.panY || 0, -1, 1));
      if (o.alpha !== undefined) ctx.globalAlpha = o.alpha; if (o.filter) ctx.filter = o.filter; ctx.drawImage(im, sx, sy, cw, ch, x, y, w, h); }
    ctx.restore(); }
  window.CINE = { W, H, ctx, rng, clamp, lerp, E, C, ICON, at, num, rise, label, layer, film, camera, applyCam, endCard, style, media, data: D, scenes: [], TL: window.__TOONLIB };
  window.cineTransitions = () => { const S = window.CINE.scenes; return S.map(s => ({ t: at(s.from), type: (s.enter && s.enter.type) || 'cut', sound: !(s.enter && s.enter.sound === false), vol: s.enter && s.enter.vol })); };
  window.seek = function (t) {
    window.__T = t; window.__FACES = []; // for the kit's duplicate-word rule and the text check
    const S = window.CINE.scenes;
    if (!S._starts) S._starts = S.map(s => at(s.from));
    let i = 0; for (let k = 0; k < S.length; k++) if (t >= S._starts[k]) i = k;
    // which seam (if any) are we in? seam k = the entry of scene k
    let k = null;
    const win = j => { const en = S[j].enter || {}, ty = en.type || 'cut', d = en.dur || DUR[ty] || [0, 0]; return { en, ty, d, st: S._starts[j] }; };
    if (S[i + 1]) { const w = win(i + 1); if (t >= w.st - w.d[0]) k = i + 1; }
    if (k === null && i > 0) { const w = win(i); if (t < w.st + w.d[1]) k = i; }
    vctx.setTransform(1, 0, 0, 1, 0, 0); vctx.fillStyle = '#000'; vctx.fillRect(0, 0, W, H);
    cap.innerHTML = captions(t);
    if (k === null) { css(uiA, drawScene(i, t, bufA)); put(bufA, {}); css(uiB, ''); return; }
    const { en, ty, d, st } = win(k), a = k - 1, b = k;
    const ex = en.x !== undefined ? en.x : W / 2, ey = en.y !== undefined ? en.y : H / 2;
    const ox = en.ox !== undefined ? en.ox : ex, oy = en.oy !== undefined ? en.oy : ey;
    const pin = t >= st ? (t - st) / Math.max(1e-3, d[1]) : -1, pout = t < st ? (t - (st - d[0])) / Math.max(1e-3, d[0]) : 2;
    if (ty in WHIP) { // one continuous pan: both worlds on screen, no black
      const dv = WHIP[ty], P = E.inout(clamp((t - (st - d[0])) / (d[0] + d[1]))), span = dv[0] ? W : H, bl = 18 * Math.sin(Math.PI * P);
      const ha = drawScene(a, t, bufA), oa = { dx: -dv[0] * span * P, dy: -dv[1] * span * P, blur: bl, dir: [dv[0] * Math.sin(Math.PI * P), dv[1] * Math.sin(Math.PI * P)] };
      put(bufA, oa); css(uiA, ha, oa);
      const hb = drawScene(b, t, bufB), ob = { dx: dv[0] * span * (1 - P), dy: dv[1] * span * (1 - P), blur: bl, dir: oa.dir };
      put(bufB, ob); css(uiB, hb, ob); return;
    }
    if (ty === 'iris' || ty === 'reveal') {
      const u = clamp(pin), R = Math.hypot(W, H) * 1.05 * E.inout(u), edge = ty === 'iris' ? 8 : 260;
      const ha = drawScene(a, t, bufA); put(bufA, {}); css(uiA, ha, { mask: `radial-gradient(circle at ${ex}px ${ey}px, transparent ${Math.max(0, R - 2).toFixed(0)}px, #000 ${(R + edge).toFixed(0)}px)` });
      const hb = drawScene(b, t, bufB);
      tctx.setTransform(1, 0, 0, 1, 0, 0); tctx.globalCompositeOperation = 'source-over'; tctx.clearRect(0, 0, W, H); tctx.drawImage(bufB, 0, 0);
      tctx.globalCompositeOperation = 'destination-in';
      const gr = tctx.createRadialGradient(ex, ey, Math.max(0, R - edge), ex, ey, R + 1); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      tctx.fillStyle = gr; tctx.fillRect(0, 0, W, H); tctx.globalCompositeOperation = 'source-over';
      vctx.drawImage(tmp, 0, 0);
      ring(ex, ey, R, ty === 'iris' ? 40 : 160, en.color || (ty === 'iris' ? 'rgba(255,255,255,A)' : 'rgba(255,230,190,A)'), (ty === 'iris' ? 0.6 : 0.5) * (1 - u));
      css(uiB, hb, { mask: `radial-gradient(circle at ${ex}px ${ey}px, #000 ${Math.max(0, R - edge).toFixed(0)}px, transparent ${R.toFixed(0)}px)` });
      return;
    }
    if (t < st) { // exit phase of scene a
      const p = clamp(pout), ha = drawScene(a, t, bufA); let o = {};
      if (ty === 'zoom') {
        const e = E.expoIn(p); o = { s: 1 + 5 * e, x: ex, y: ey, streak: 3 * e, blur: 10 * e };
        if (p > 0.7) { const hb = drawScene(b, t, bufB), ob = { s: 1.4, x: ex, y: ey, blur: 14 }; put(bufB, ob); css(uiB, '', ob); o.hole = { sx: ex, sy: ey, r: Math.pow((p - 0.7) / 0.3, 2) * Math.hypot(W, H), edge: 220 }; }
        else css(uiB, '');
        put(bufA, o); css(uiA, ha, Object.assign({}, o, { a: 1 - clamp((p - 0.7) / 0.3) }));
        return;
      }
      if (ty === 'pull') o = { s: 1 + 0.6 * E.in(p), x: ox, y: oy, blur: 6 * p };
      else if (ty === 'morph') o = { blur: 8 * p, a: 1 - 0.4 * p };
      put(bufA, o); css(uiA, ha, o); css(uiB, '');
      if (ty === 'dip') { vctx.fillStyle = `rgba(0,0,0,${0.45 * p})`; vctx.fillRect(0, 0, W, H); }
      return;
    }
    // entry phase of scene b
    const u = clamp(pin), hb = drawScene(b, t, bufB); let o = {};
    if (ty === 'zoom') { const e = 1 - E.expo(u); o = { s: 1 + 0.4 * e, x: ex, y: ey, blur: 14 * e, streak: 1.5 * e }; }
    else if (ty === 'pull') { const e = 1 - E.expo(u); o = { s: 1 + 5 * e * e, x: ex, y: ey, streak: 2.5 * e, blur: 14 * e }; }
    else if (ty === 'morph') o = { blur: 8 * (1 - u) };
    else if (ty === 'cut') o = { s: 1 + 0.04 * (1 - E.out(u)) };
    put(bufB, o); css(uiB, hb, o); css(uiA, '');
  };
})();
