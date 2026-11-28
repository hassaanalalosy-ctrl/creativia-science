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
  lines.forEach((l, k) => {
    const clip = vj && vj.clips.find(c => c.scene === k && c.text === l.say);
    const show = l.show.split(/\s+/).filter(Boolean);
    let words, dur;
    if (clip) {
      dur = clip.dur; const ns = clip.words.length;
      words = show.map((w, i) => ({ w, t: ns ? clip.words[Math.min(ns - 1, Math.round(i * (ns - 1) / Math.max(1, show.length - 1)))].t : 0 }));
    } else { const per = 0.38; dur = show.length * per + 0.3; words = show.map((w, i) => ({ w, t: i * per })); }
    l.start = cursor + (l.gap !== undefined ? l.gap : (k ? 0.3 : 0.15));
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

  let lib = fs.readFileSync(path.join(__dirname, 'toon-lib.js'), 'utf8').replace(/\}\)\(\);\s*$/, 'window.__TOONLIB={actorAt,drawActor,charDefs,LOOKS,POSES};})();');
  const kreti = 'data:image/svg+xml;base64,' + Buffer.from(mark({ size: 240, gradient: true, cut: '#FFFDF7' }).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')).toString('base64');
  const fonts = ['rubik/500', 'rubik/700', 'rubik/800', 'rubik/900'].map(f => `<link rel="stylesheet" href="file://${path.join(ROOT, 'node_modules/@fontsource', f)}.css">`).join('');
  const data = { lines: lines.map(l => ({ start: l.start, end: l.end, words: l.words })), duration: total };
  const html = `<!doctype html><html lang="ar"><head><meta charset="utf-8">${fonts}
<style>body{margin:0;background:#000}#stage{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Rubik}#world,#ui,#cap{position:absolute;left:0;top:0;width:1080px;height:1920px}#ui{transform-origin:540px 960px}</style></head>
<body><div id="stage"><canvas id="world" width="1080" height="1920"></canvas><div id="ui"></div><div id="cap"></div></div>
<script>window.TOON={shots:[]};window.KRETI={poster:'',jar:'',mark:''};window.CINE_DATA=${JSON.stringify(data)};window.KRETI_SRC=${JSON.stringify(kreti)};window.KRETI_IMG=new Image();window.KRETI_IMG.src=window.KRETI_SRC;</script>
<script>${lib}</script><script>${fs.readFileSync(path.join(__dirname, 'cine-runtime.js'), 'utf8')}</script>
<script>${fs.readFileSync(path.join(dir, 'scene.js'), 'utf8')}</script></body></html>`;
  const tmp = path.join(__dirname, '_tmp'); fs.mkdirSync(tmp, { recursive: true });
  const file = path.join(tmp, 'cine.html'); fs.writeFileSync(file, html);

  const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const page = await browser.newPage();
  page.on('pageerror', e => { console.error('page error:', e.message); process.exitCode = 1; });
  page.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') console.log('page:', m.text()); });
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  await page.goto('file://' + file, { waitUntil: 'networkidle0' });
  await page.evaluateHandle('document.fonts.ready');
  await page.waitForFunction('window.KRETI_IMG.complete');
  const el = await page.$('#stage');
  if (process.env.FRAMES) {
    const out = path.join(dir, 'frames'); fs.mkdirSync(out, { recursive: true });
    for (const s of process.env.FRAMES.split(',')) { const x = anchor(isNaN(+s) ? s : +s); await page.evaluate(v => window.seek(v), x); await el.screenshot({ path: path.join(out, `f-${s.replace(/[^\w.-]/g, '_')}.jpg`), type: 'jpeg', quality: 88 }); }
    await browser.close(); return;
  }
  const silent = path.join(tmp, 'cine-silent.mp4');
  const frames = Math.round(total * FPS);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', silent], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < frames; i++) {
    await page.evaluate(x => window.seek(x), i / FPS);
    const buf = await el.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log('frame', i, '/', frames);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg exit ' + c))));
  await page.evaluate(x => window.seek(x), anchor(spec.coverAt) || 1);
  await el.screenshot({ path: path.join(dir, 'reel-cover.jpg'), type: 'jpeg', quality: 92 });
  await browser.close();

  // ---- audio: voice lines on top, music bed far under it, sound effects (library or generated), then loudness to -14 LUFS
  const args = ['-y', '-loglevel', 'error', '-i', silent];
  const parts = []; let n = 1;
  for (const l of lines) if (l.clip) {
    args.push('-i', path.join(dir, 'voice', l.clip.file));
    const d = Math.round(l.start * 1000);
    parts.push(`[${n}:a]volume=1.0,adelay=${d}|${d}[a${n}]`); n++;
  }
  const hasVoice = n > 1;
  if (spec.music) {
    args.push('-i', path.join(ROOT, 'assets/music', spec.music.file));
    parts.push(`[${n}:a]atrim=${spec.music.start || 0}:${(spec.music.start || 0) + total},asetpts=PTS-STARTPTS,volume=${Math.min(spec.music.volume || 0.12, hasVoice ? 0.16 : 0.3)},afade=t=in:d=0.8,afade=t=out:st=${Math.max(0, total - 1.5)}:d=1.5[a${n}]`); n++;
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
    parts.push(`[${n}:a]${fl}volume=${s.vol || 1},adelay=${d}|${d}[a${n}]`); n++;
  }
  const out = path.join(dir, 'reel.mp4');
  if (n === 1) fs.copyFileSync(silent, out);
  else {
    const fc = parts.join(';') + ';' + Array.from({ length: n - 1 }, (_, i) => `[a${i + 1}]`).join('') + `amix=inputs=${n - 1}:normalize=0:duration=longest,atrim=0:${total},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100[out]`;
    args.push('-filter_complex', fc, '-map', '0:v', '-map', '[out]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out);
    execFileSync('ffmpeg', args, { stdio: 'inherit' });
  }
  fs.writeFileSync(path.join(dir, 'reel-rendered.json'), JSON.stringify({ engine: 5, duration: total, voice: hasVoice, at: new Date().toISOString() }, null, 2));
  console.log('cine done', id);
})().catch(e => { console.error(e); process.exit(1); });
