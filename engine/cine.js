// Creativia Science cine engine (engine 5) — the owner's chosen reel style (Nov 2026, guide/CINE.md).
// Renders posts/<id>/cine.json + posts/<id>/scene.js into posts/<id>/reel.mp4 (1080x1920, 30 fps, audio) and reel-cover.jpg.
// cine.json: {"engine": 5, "voice": true, "voiceId": "...", "lines": [{"say": spoken Iraqi text, "show": caption text with
//   {word|colour} marks, "gap": seconds before it}], "duration": "L9:end+2", "coverAt": "L3:15",
//   "music": {"file", "volume", "start"}, "sfxGen": [{"name", "prompt", "seconds"}],
//   "sfx": [{"file": "gen/name.mp3" or a library file, "at", "vol", "dur", "fadeIn", "fadeOut", "loop"}]}
// Usage: node engine/cine.js <post-id>   (FRAMES=1,2.5 for stills into posts/<id>/frames; without a voice file the timings
// are estimated). Locally set CHROME_PATH to a Chromium binary.
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn, execFileSync } = require('child_process');
const puppeteer = require('puppeteer');
const { mark } = require('./kreti');

const ROOT = path.join(__dirname, '..');
const FPS = 30;
const strip = s => s.replace(/^\{|\|[a-z]+\}$/g, '').replace(/[ً-ْٰـ]/g, '').replace(/[،,.!؟?…:«»"]/g, '');

(async () => {
  const id = process.argv[2];
  const dir = path.join(ROOT, 'posts', id);
  const spec = JSON.parse(fs.readFileSync(path.join(dir, 'cine.json'), 'utf8'));
  const vfile = path.join(dir, 'voice', 'voice.json');
  const vj = fs.existsSync(vfile) ? JSON.parse(fs.readFileSync(vfile, 'utf8')) : null;
  const lines = spec.lines;
  let cursor = 0;
  const TAKE_LEAD = 0.15;
  lines.forEach((l, k) => {
    const clip = vj && vj.clips.find(c => c.scene === k && c.text === l.say);
    const show = l.show.split(/\s+/).filter(Boolean);
    let words, dur;
    if (clip) {
      dur = clip.dur; const ns = clip.words.length;
      words = show.map((w, i) => ({ w, t: ns ? clip.words[Math.min(ns - 1, Math.round(i * (ns - 1) / Math.max(1, show.length - 1)))].t : 0 }));
    } else { const per = 0.38; dur = show.length * per + 0.3; words = show.map((w, i) => ({ w, t: i * per })); }
    // one-take voice: lines start where they are in the take (natural pauses); older per-line clips use the gaps
    l.start = clip && clip.offset !== undefined ? TAKE_LEAD + clip.offset : cursor + (l.gap !== undefined ? l.gap : (k ? 0.3 : 0.15));
    l.dur = dur; l.end = l.start + dur; l.clip = clip;
    l.words = words.map(x => ({ w: x.w, t: l.start + x.t }));
    cursor = l.end;
  });
  const anchor = v => {
    if (typeof v !== 'string') return v;
    const m = v.match(/^L(\d+)(?::(.+?))?([+-]\d+(?:\.\d+)?)?$/);
    if (!m) return v;
    const l = lines[+m[1]]; if (!l) throw new Error('No line ' + m[1] + ' in anchor ' + v);
    let t = l.start;
    if (m[2] === 'end') t = l.end;
    else if (m[2]) { const w = l.words.find(x => strip(x.w).indexOf(strip(m[2])) >= 0); if (w) t = w.t; else console.warn('anchor word not found:', v); }
    return t + (m[3] ? parseFloat(m[3]) : 0);
  };
  for (const s of spec.sfx || []) s.at = anchor(s.at || 0);
  const total = anchor(spec.duration);
  console.log('lines', lines.map((l, k) => `L${k} ${l.start.toFixed(2)}-${l.end.toFixed(2)}${l.clip ? '' : ' (estimated)'}`).join(' | '), 'total', total.toFixed(2));

  // style shots (engine/styles, guide/STYLES.md) load before the library, which exposes its drawing helpers to the runtime
  // real footage: cut each media source (engine/mediafetch.js) into 1080x1920 jpg frames at the reel's frame rate
  const MEDIA = {};
  for (const m of spec.media || []) {
    const mroot = path.join(os.tmpdir(), 'cine-media', id), src = path.join(mroot, 'src');
    const f = fs.existsSync(src) && fs.readdirSync(src).find(n => n.replace(/\.[^.]+$/, '') === m.name);
    if (!f) { if (process.env.FRAMES) { console.warn('media missing, stills show a placeholder:', m.name); MEDIA[m.name] = { n: 0 }; continue; } throw new Error('media missing: ' + m.name + ' (run engine/mediafetch.js first)'); }
    const fdir = path.join(mroot, 'frames', m.name); fs.rmSync(fdir, { recursive: true, force: true }); fs.mkdirSync(fdir, { recursive: true });
    const img = /\.(jpe?g|png|webp)$/i.test(f), a = ['-y', '-loglevel', 'error'];
    if (!img && m.start) a.push('-ss', String(m.start));
    a.push('-i', path.join(src, f));
    if (!img) a.push('-t', String(m.dur || 6));
    a.push('-vf', img ? 'scale=1296:2304:force_original_aspect_ratio=increase,crop=1296:2304' : `scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=${FPS}`, '-q:v', '3');
    if (img) a.push('-frames:v', '1');
    a.push(path.join(fdir, '%04d.jpg')); execFileSync('ffmpeg', a);
    MEDIA[m.name] = { n: fs.readdirSync(fdir).length, dir: 'file://' + fdir + '/', fps: FPS };
    console.log('media', m.name, MEDIA[m.name].n, 'frames');
  }
  const sdir = path.join(__dirname, 'styles');
  const styles = fs.readdirSync(sdir).filter(n => n.endsWith('.js')).sort().map(n => fs.readFileSync(path.join(sdir, n), 'utf8')).join('\n');
  const lib = styles + '\n' + fs.readFileSync(path.join(__dirname, 'toon-lib.js'), 'utf8').replace(/\}\)\(\);\s*$/, 'window.__TOONLIB={actorAt,drawActor,charDefs,LOOKS,POSES,STYLE_H};})();');
  const kreti = 'data:image/svg+xml;base64,' + Buffer.from(mark({ size: 240, gradient: true, cut: '#FFFDF7' }).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')).toString('base64');
  const fonts = ['rubik/500', 'rubik/700', 'rubik/800', 'rubik/900'].map(f => `<link rel="stylesheet" href="file://${path.join(ROOT, 'node_modules/@fontsource', f)}.css">`).join('');
  const data = { lines: lines.map(l => ({ start: l.start, end: l.end, words: l.words })), duration: total, capStyle: spec.capStyle, capTop: spec.capTop };
  // style 2 (style2/README.md): still plates listed in "images" {name: repo path}, and the character kit when "kit" is true
  const IMGS = Object.fromEntries(Object.entries(spec.images || {}).map(([k, f]) => [k, `data:image/${/png$/.test(f) ? 'png' : 'jpeg'};base64,` + fs.readFileSync(path.join(ROOT, f)).toString('base64')]));
  const kit = spec.kit ? fs.readFileSync(path.join(ROOT, 'style2', 'kit.js'), 'utf8') : '';
  const html = `<!doctype html><html lang="ar"><head><meta charset="utf-8">${fonts}
<style>body{margin:0;background:#000}#stage{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Rubik}#world,#uiA,#uiB,#cap{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden}</style></head>
<body><div id="stage"><canvas id="world" width="1080" height="1920"></canvas><div id="uiA"></div><div id="uiB"></div><div id="cap"></div></div>
<script>window.TOON={shots:[]};window.KRETI={poster:'',jar:'',mark:''};window.CINE_DATA=${JSON.stringify(data)};window.CINE_MEDIA=${JSON.stringify(MEDIA)};window.KRETI_SRC=${JSON.stringify(kreti)};window.KRETI_IMG=new Image();window.KRETI_IMG.src=window.KRETI_SRC;window.CINE_IMG={};for(const [k,v] of Object.entries(${JSON.stringify(IMGS)})){const i=new Image();i.src=v;window.CINE_IMG[k]=i;}</script>
<script>${lib}</script><script>${fs.readFileSync(path.join(__dirname, 'cine-runtime.js'), 'utf8')}</script><script>${kit}</script>
<script>${fs.readFileSync(path.join(dir, 'scene.js'), 'utf8')}</script></body></html>`;
  const tmp = path.join(__dirname, '_tmp'); fs.mkdirSync(tmp, { recursive: true });
  const file = path.join(tmp, `cine-${path.basename(dir)}.html`); fs.writeFileSync(file, html);

  const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const page = await browser.newPage();
  page.on('pageerror', e => { console.error('page error:', e.message); process.exitCode = 1; });
  page.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') console.log('page:', m.text()); });
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto('file://' + file, { waitUntil: 'networkidle0' });
  await page.evaluateHandle('document.fonts.ready');
  await page.waitForFunction('window.KRETI_IMG.complete && Object.values(window.CINE_IMG).every(i => i.complete)');
  const el = await page.$('#stage');
  const seekAt = x => page.evaluate(async v => { window.seek(v); for (let k = 0; k < 3 && window.__mediaWait.length; k++) { const w = window.__mediaWait; window.__mediaWait = []; await Promise.all(w); window.seek(v); } }, x);
  // every scene entry gets its own transition sound (made once by engine/sfxgen.js), quiet, unless the spec turns it off
  const TRS = { zoom: 'gen/tr-zoom.mp3', pull: 'gen/tr-pull.mp3', whipL: 'gen/tr-whip.mp3', whipR: 'gen/tr-whip.mp3', whipU: 'gen/tr-whip-up.mp3', whipD: 'gen/tr-whip.mp3', iris: 'gen/tr-iris.mp3', reveal: 'gen/tr-reveal.mp3', morph: 'gen/tr-morph.mp3', dip: 'gen/tr-dip.mp3' };
  if (spec.transitionSounds !== false) for (const x of await page.evaluate(() => window.cineTransitions())) if (TRS[x.type] && x.sound && x.t > 0.1) spec.sfx = (spec.sfx || []).concat({ file: TRS[x.type], at: x.t - (x.type === 'zoom' ? 0.35 : 0.12), vol: x.vol || 0.16, auto: true });
  // CHECK=1: walk through the reel and report text that overlaps other text, a face, or the frame edge (owner, 25 Dec 2026)
  if (process.env.CHECK) {
    const bad = {}; const step = +process.env.CHECK > 1 ? 1 / +process.env.CHECK : 0.2;
    for (let x = 0.1; x < total; x += step) {
      await seekAt(x);
      const r = await page.evaluate(() => {
        const box = e => { const b = e.getBoundingClientRect(); return { x: b.left, y: b.top, r: b.right, b: b.bottom, n: e.textContent.trim().slice(0, 24) }; };
        const vis = e => { let o = 1; for (let n = e; n && n.id !== 'stage'; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o > 0.3; };
        const caps = [...document.querySelectorAll('#cap *')].filter(e => !e.children.length && e.textContent.trim() && vis(e)).map(box), ui = ['uiA', 'uiB'].map(i => [...document.getElementById(i).querySelectorAll('div')].filter(e => e.style.position === 'absolute' && e.textContent.trim() && vis(e)).map(box));
        const hit = (a, b, m = 0) => Math.min(a.r, b.r) - Math.max(a.x, b.x) > m && Math.min(a.b, b.b) - Math.max(a.y, b.y) > m, out = [];
        ui.forEach(l => l.forEach((a, i) => { l.slice(i + 1).forEach(b => hit(a, b, 6) && out.push(`TEXT ON TEXT ${a.n} / ${b.n}`)); caps.forEach(b => hit(a, b, 6) && out.push(`TEXT ON CAPTION ${a.n}`)); if (a.x < 24 || a.r > 1056 || a.b > 1800) out.push(`TEXT AT THE EDGE ${a.n}`); }));
        const F = window.__FACES.map(f => ({ x: f.x - f.r * .8, r: f.x + f.r * .8, y: f.y - f.r * .75, b: f.y + f.r * .8 }));
        F.forEach(f => { caps.forEach(c => hit(c, f, 14) && out.push('CAPTION ON FACE')); ui.flat().forEach(c => hit(c, f, 14) && out.push(`TEXT ON FACE ${c.n}`)); }); return out;
      });
      new Set(r).forEach(k => (bad[k] = bad[k] || []).push(+x.toFixed(1)));
    }
    Object.entries(bad).forEach(([k, v]) => console.log('CHECK', k, v.length > 1 ? `${v[0]}..${v[v.length - 1]} (${v.length})` : v[0])); if (!Object.keys(bad).length) console.log('CHECK ok'); await browser.close(); return;
  }
  if (process.env.FRAMES) {
    const out = path.join(dir, 'frames'); fs.mkdirSync(out, { recursive: true });
    for (const [n, s] of process.env.FRAMES.split(',').entries()) { const x = anchor(isNaN(+s) ? s : +s); await seekAt(x); await el.screenshot({ path: path.join(out, `f-${String(n).padStart(2, '0')}-${s.replace(/[^\w.-]/g, '_')}.jpg`), type: 'jpeg', quality: 88 }); }
    await browser.close(); return;
  }
  const silent = path.join(tmp, `cine-silent-${path.basename(dir)}.mp4`);
  const frames = Math.round(total * FPS);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', silent], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < frames; i++) {
    await seekAt(i / FPS);
    const buf = await el.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log('frame', i, '/', frames);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg exit ' + c))));
  await seekAt(anchor(spec.coverAt) || 1);
  await el.screenshot({ path: path.join(dir, 'reel-cover.jpg'), type: 'jpeg', quality: 92 });
  await browser.close();

  // ---- audio: voice on top; music and effects on their own bus, kept low and ducked under the voice; loudness -14 LUFS
  const args = ['-y', '-loglevel', 'error', '-i', silent];
  const vparts = [], fparts = []; let n = 1;
  const take = lines.find(l => l.clip && l.clip.offset !== undefined);
  if (take) {
    args.push('-i', path.join(dir, 'voice', 'take.mp3'));
    const d = Math.round(TAKE_LEAD * 1000);
    vparts.push(`[${n}:a]volume=1.0,adelay=${d}|${d}[v${n}]`); n++;
  } else for (const l of lines) if (l.clip) {
    args.push('-i', path.join(dir, 'voice', l.clip.file));
    const d = Math.round(l.start * 1000);
    vparts.push(`[${n}:a]volume=1.0,adelay=${d}|${d}[v${n}]`); n++;
  }
  if (spec.music) {
    args.push('-i', path.join(ROOT, 'assets/music', spec.music.file));
    fparts.push(`[${n}:a]atrim=${spec.music.start || 0}:${(spec.music.start || 0) + total},asetpts=PTS-STARTPTS,volume=${Math.min(spec.music.volume || 0.1, 0.14)},afade=t=in:d=0.8,afade=t=out:st=${Math.max(0, total - 1.5)}:d=1.5[f${n}]`); n++;
  }
  for (const s of spec.sfx || []) {
    const f = path.join(ROOT, 'assets/sfx', s.file);
    if (!fs.existsSync(f)) { console.warn('missing sfx', s.file); continue; }
    if (s.loop) args.push('-stream_loop', '-1');
    args.push('-i', f);
    const d = Math.max(0, Math.round(s.at * 1000)), len = s.dur || (s.loop ? total - s.at : 0);
    let fl = len ? `atrim=0:${len},` : '';
    if (s.fadeIn) fl += `afade=t=in:d=${s.fadeIn},`;
    if (s.fadeOut && len) fl += `afade=t=out:st=${Math.max(0, len - s.fadeOut)}:d=${s.fadeOut},`;
    fparts.push(`[${n}:a]${fl}volume=${Math.min(s.vol || 0.2, 0.45)},adelay=${d}|${d}[f${n}]`); n++;
  }
  const out = path.join(dir, 'reel.mp4');
  const V = vparts.map(p => p.match(/\[(v\d+)\]$/)[1]), F = fparts.map(p => p.match(/\[(f\d+)\]$/)[1]);
  if (!V.length && !F.length) fs.copyFileSync(silent, out);
  else {
    let fc = [...vparts, ...fparts].join(';') + ';';
    const mix = (ids, name) => ids.map(x => `[${x}]`).join('') + `amix=inputs=${ids.length}:normalize=0:duration=longest[${name}]`;
    if (V.length && F.length) fc += `${mix(V, 'vm')};${mix(F, 'fm')};[vm]apad=whole_dur=${total},asplit=2[vo][vk];[fm][vk]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=350[fd];[vo][fd]amix=inputs=2:normalize=0:duration=longest,atrim=0:${total},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[out]`;
    else fc += `${mix(V.length ? V : F, 'mm')};[mm]atrim=0:${total},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[out]`;
    args.push('-filter_complex', fc, '-map', '0:v', '-map', '[out]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out);
    execFileSync('ffmpeg', args, { stdio: 'inherit' });
  }
  const hasVoice = V.length > 0;
  fs.writeFileSync(path.join(dir, 'reel-rendered.json'), JSON.stringify({ engine: 5, duration: total, voice: hasVoice, at: new Date().toISOString() }, null, 2));
  console.log('cine done', id);
})().catch(e => { console.error(e); process.exit(1); });
