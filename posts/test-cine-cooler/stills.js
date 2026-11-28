// Style stills for the cine test: node posts/test-cine-cooler/stills.js [times...]
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..');
const { chromium } = require('playwright');
const { mark } = require(path.join(ROOT, 'engine/kreti'));
const times = process.argv.slice(2).map(Number);
const T = times.length ? times : [2.6, 7.6, 11.4, 16.2, 21.2, 27];
(async () => {
  let lib = fs.readFileSync(path.join(ROOT, 'engine/toon-lib.js'), 'utf8');
  lib = lib.replace(/\}\)\(\);\s*$/, 'window.__TOONLIB={actorAt,drawActor,charDefs,LOOKS,POSES};})();');
  const fonts = ['rubik/500', 'rubik/700', 'rubik/800', 'rubik/900'].map(f => `<link rel="stylesheet" href="file://${path.join(ROOT, 'node_modules/@fontsource', f)}.css">`).join('');
  const kreti = 'data:image/svg+xml;base64,' + Buffer.from(mark({ size: 240, gradient: true, cut: '#FFFDF7' }).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')).toString('base64');
  const html = `<!doctype html><html lang="ar"><head><meta charset="utf-8">${fonts}<style>body{margin:0;background:#000}#stage{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Rubik}canvas,#ui{position:absolute;left:0;top:0}#sci{position:absolute;overflow:visible}</style></head>
<body><div id="stage"><canvas id="world" width="1080" height="1920"></canvas><svg id="sci"></svg><div id="ui" style="width:1080px;height:1920px"></div></div>
<script>window.TOON={shots:[]};window.KRETI={poster:'',jar:'',mark:''};</script><script>${lib}</script>
<script>window.KRETI_IMG=new Image();window.KRETI_IMG.src=${JSON.stringify(kreti)};</script>
<script>${fs.readFileSync(path.join(__dirname, 'scene.js'), 'utf8')}</script></body></html>`;
  const out = path.join(__dirname, 'frames'); fs.mkdirSync(out, { recursive: true });
  const file = path.join(out, '_page.html'); fs.writeFileSync(file, html);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('page error:', e.message));
  await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready); await p.waitForFunction(() => window.KRETI_IMG.complete);
  for (const [i, t] of T.entries()) { await p.evaluate(x => window.seek(x), t); await p.screenshot({ path: path.join(out, `frame-${i + 1}.jpg`), type: 'jpeg', quality: 90 }); }
  await b.close(); fs.unlinkSync(file); console.log('done', T.join(','));
})();
