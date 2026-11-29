// Makes the sound effects a reel asks for with ElevenLabs (sound-generation), once: they are kept in assets/sfx/gen/
// and listed in assets/sfx/gen/index.json, so later reels reuse them (check the index before asking for a new one).
// cine.json: "sfxGen": [{"name": "cooler-hum", "prompt": "English description", "seconds": 6}] -> file "gen/cooler-hum.mp3"
// Needs env ELEVENLABS_API_KEY. Usage: node engine/sfxgen.js <post-id>
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
(async () => {
  const id = process.argv[2];
  const spec = JSON.parse(fs.readFileSync(path.join(ROOT, 'posts', id, 'cine.json'), 'utf8'));
  const gdir = path.join(ROOT, 'assets/sfx/gen'); fs.mkdirSync(gdir, { recursive: true });
  const ifile = path.join(gdir, 'index.json');
  const index = fs.existsSync(ifile) ? JSON.parse(fs.readFileSync(ifile, 'utf8')) : [];
  // the engine's transition sounds (one per transition type), made once
  const BASE = [
    { name: 'tr-zoom', prompt: 'cinematic air rush whoosh accelerating forward into a tunnel, short, soft, no music', seconds: 1.2 },
    { name: 'tr-pull', prompt: 'reverse whoosh pulling back and opening up into a wide space, soft airy, no music', seconds: 1.2 },
    { name: 'tr-whip', prompt: 'very short fast camera whip pan swish, airy, soft, no music', seconds: 0.6 },
    { name: 'tr-whip-up', prompt: 'short fast upward swish rising, airy, soft, no music', seconds: 0.7 },
    { name: 'tr-iris', prompt: 'soft glassy shimmer opening, gentle bright sparkle sweep, no music', seconds: 1 },
    { name: 'tr-reveal', prompt: 'soft warm light swell, gentle airy rise, no music', seconds: 1.2 },
    { name: 'tr-morph', prompt: 'soft muffled blur swoosh, gentle low air, no music', seconds: 0.8 },
    { name: 'tr-dip', prompt: 'soft low cinematic thud, subtle sub boom, no music', seconds: 0.8 }
  ];
  for (const s of [...BASE, ...(spec.sfxGen || [])]) {
    if (!/^[a-z0-9-]+$/.test(s.name)) throw new Error('bad sound name ' + s.name);
    const f = path.join(gdir, s.name + '.mp3');
    if (fs.existsSync(f)) continue;
    const key = process.env.ELEVENLABS_API_KEY; if (!key) throw new Error('ELEVENLABS_API_KEY missing');
    const res = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', { method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ text: s.prompt, duration_seconds: Math.max(0.5, Math.min(22, s.seconds || 3)), prompt_influence: 0.5 }) });
    if (!res.ok) throw new Error(`ElevenLabs sound ${res.status}: ${(await res.text()).slice(0, 300)}`);
    fs.writeFileSync(f, Buffer.from(await res.arrayBuffer()));
    index.push({ name: s.name, file: 'gen/' + s.name + '.mp3', prompt: s.prompt, seconds: s.seconds, made: new Date().toISOString().slice(0, 10), for: id });
    console.log('sound made', s.name);
  }
  fs.writeFileSync(ifile, JSON.stringify(index, null, 2));
})().catch(e => { console.error(e); process.exit(1); });
