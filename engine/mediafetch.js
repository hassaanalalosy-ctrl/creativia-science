// Real photos and video clips for cine reels (owner, 11 Dec 2026: mix real footage with the motion graphics for the hard
// things: hands, bodies, real motion). Reads "media" from posts/<id>/cine.json and puts each source file in
// <tmp>/cine-media/<id>/src/<name>.<ext>, where engine/cine.js picks it up. Nothing is committed to the repo.
// A media entry: {"name": "tap", one source:
//    "pexels": "hand turning shower tap"   (a Pexels video search, portrait first; needs the PEXELS_API_KEY secret)
//    "pexelsPhoto": "dry skin close up"     (a Pexels photo search)
//    "url": "https://upload.wikimedia.org/...webm|jpg" (a free-licence file, e.g. Wikimedia Commons)
//    "commons": "electric heater" / "commonsVideo": "sparks" (a Wikimedia Commons search; author + licence read from the file)
//    "file": "assets/media/x.mp4" or a path inside posts/<id>/
//  optional: "pick": 0 (which search result), "start": seconds into the clip, "dur": seconds to keep}
// Credits (author, source page, licence) go to posts/<id>/media-credits.json for the caption.
// Usage: node engine/mediafetch.js <post-id>
const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');

const ROOT = path.join(__dirname, '..');

function get(url, headers = {}, hops = 0) {
  return new Promise((res, rej) => {
    https.get(url, { headers: Object.assign({ 'User-Agent': 'CreativiaScienceBot/1.0 (https://github.com/hassaanalalosy-ctrl/creativia-science; creativia@hassaanalalosy.com) node' }, headers) }, r => {
      if ([301, 302, 303, 307, 308].includes(r.statusCode) && r.headers.location && hops < 6) { r.resume(); return res(get(new URL(r.headers.location, url).toString(), headers, hops + 1)); }
      if (r.statusCode === 429 && hops < 6) { r.resume(); return setTimeout(() => res(get(url, headers, hops + 1)), 4000 * (hops + 1)); } // rate limit: wait and retry
      if (r.statusCode !== 200) { r.resume(); return rej(new Error(`HTTP ${r.statusCode} for ${url}`)); }
      const chunks = []; r.on('data', c => chunks.push(c)); r.on('end', () => res(Buffer.concat(chunks)));
    }).on('error', rej);
  });
}

(async () => {
  const id = process.argv[2];
  const dir = path.join(ROOT, 'posts', id);
  const spec = JSON.parse(fs.readFileSync(path.join(dir, 'cine.json'), 'utf8'));
  const list = spec.media || [];
  if (!list.length) return;
  const out = path.join(os.tmpdir(), 'cine-media', id, 'src'); fs.mkdirSync(out, { recursive: true });
  const key = process.env.PEXELS_API_KEY;
  const credits = [], candidates = {};
  for (const m of list) {
    let buf, ext, credit;
    if (m.file) {
      const f = [path.join(ROOT, m.file), path.join(dir, m.file)].find(p => fs.existsSync(p));
      if (!f) throw new Error('media file not found: ' + m.file);
      buf = fs.readFileSync(f); ext = path.extname(f).slice(1).toLowerCase();
    } else if (m.url) {
      buf = await get(m.url); ext = (path.extname(new URL(m.url).pathname).slice(1) || 'jpg').toLowerCase();
      credit = { name: m.name, source: m.page || m.url, author: m.author || '', licence: m.licence || '' };
    } else if (m.commons || m.commonsVideo) {
      // Wikimedia Commons search (every file there is free-licensed); author and licence come from the file's metadata
      const video = !!m.commonsVideo; let words = (m.commonsVideo || m.commons).split(/\s+/), pages = [];
      while (words.length && !pages.length) { // drop the last word until the search finds something
        const q = encodeURIComponent(words.join(' ') + (video ? ' filetype:video' : ' filetype:bitmap'));
        const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=20&gsrsearch=${q}&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1600`;
        const res = JSON.parse((await get(api, { 'Api-User-Agent': 'creativia-science-bot/1.0' })).toString());
        pages = Object.values((res.query && res.query.pages) || {}).sort((a, b) => a.index - b.index)
          .filter(p => p.imageinfo && p.imageinfo[0] && (video ? /^video\//.test(p.imageinfo[0].mime) : /^image\/(jpeg|png)/.test(p.imageinfo[0].mime)));
        words = words.slice(0, -1); }
      if (!pages.length) throw new Error('no Commons result for ' + (m.commonsVideo || m.commons));
      candidates[m.name] = pages.slice(0, 12).map((p, k) => k + ': ' + p.title);
      const pg = pages[Math.min(m.pick || 0, pages.length - 1)], ii = pg.imageinfo[0], md = ii.extmetadata || {};
      const strip = v => String((v && v.value) || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      const src = (video || !ii.thumburl || /thumbnail_unscaled/.test(ii.thumburl) ? ii.url : ii.thumburl).split('?')[0];
      buf = await get(src); ext = (path.extname(new URL(src).pathname).slice(1) || (video ? 'webm' : 'jpg')).toLowerCase();
      credit = { name: m.name, source: ii.descriptionurl, title: pg.title, author: strip(md.Artist) || strip(md.Credit), licence: strip(md.LicenseShortName) };
      console.log('commons', m.name, pg.title, '|', credit.author, '|', credit.licence);
    } else if (m.pexels || m.pexelsPhoto) {
      if (!key) throw new Error('PEXELS_API_KEY is not set (add it as a repository secret) for media ' + m.name);
      const video = !!m.pexels, q = encodeURIComponent(m.pexels || m.pexelsPhoto);
      const api = video ? `https://api.pexels.com/videos/search?query=${q}&orientation=portrait&size=medium&per_page=15`
        : `https://api.pexels.com/v1/search?query=${q}&orientation=portrait&per_page=15`;
      const res = JSON.parse((await get(api, { Authorization: key })).toString());
      const items = video ? res.videos : res.photos;
      if (!items || !items.length) throw new Error('no Pexels result for ' + (m.pexels || m.pexelsPhoto));
      const it = items[Math.min(m.pick || 0, items.length - 1)];
      if (video) {
        // the smallest file that is still at least 1080 wide in portrait (or the largest available), mp4
        const files = it.video_files.filter(f => f.file_type === 'video/mp4' && f.width && f.height).sort((a, b) => a.width * a.height - b.width * b.height);
        const vf = files.find(f => Math.min(f.width, f.height) >= 1080) || files[files.length - 1];
        buf = await get(vf.link); ext = 'mp4';
        credit = { name: m.name, source: it.url, author: it.user && it.user.name, licence: 'Pexels License' };
      } else {
        buf = await get(it.src.large2x || it.src.original); ext = 'jpg';
        credit = { name: m.name, source: it.url, author: it.photographer, licence: 'Pexels License' };
      }
    } else throw new Error('media ' + m.name + ' has no source');
    fs.writeFileSync(path.join(out, `${m.name}.${ext}`), buf); await new Promise(r => setTimeout(r, 3000));
    if (credit) credits.push(credit);
    console.log('media', m.name, ext, (buf.length / 1e6).toFixed(1) + ' MB');
  }
  if (credits.length) fs.writeFileSync(path.join(dir, 'media-credits.json'), JSON.stringify(credits, null, 1));
  if (Object.keys(candidates).length) fs.writeFileSync(path.join(dir, 'media-candidates.json'), JSON.stringify(candidates, null, 1));
})().catch(e => { console.error(e.message); try { fs.writeFileSync(path.join(ROOT, 'posts', process.argv[2], 'media-error.txt'), String(e.stack || e.message)); } catch (_) {} process.exit(1); });
