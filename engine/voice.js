// Generates the voiceover for a reel: one clip per scene that has "say".
// Needs env ELEVENLABS_API_KEY (GitHub secret). Writes posts/<id>/voice/NN.mp3 and voice.json.
// Usage: node engine/voice.js <post-id>
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const DEFAULT_VOICE = process.env.VOICE_ID || 'sF6WikvVDXayF64N9CRT'; // the owner's own cloned voice "Hassaan" (owner's choice, 3 Dec 2026)
const MODEL = 'eleven_v4';

(async () => {
  const id = process.argv[2];
  const dir = path.join(ROOT, 'posts', id);
  // story reels keep their spec in reel.json; cine reels (engine 5) in cine.json; animated (engine 4) reels in toon.json
  const specFile = ['reel.json', 'cine.json', 'toon.json'].find(f => fs.existsSync(path.join(dir, f)));
  const spec = JSON.parse(fs.readFileSync(path.join(dir, specFile), 'utf8'));
  if (!spec.voice) { console.log('no voice for', id); return; }
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error('ELEVENLABS_API_KEY missing');
  const vdir = path.join(dir, 'voice');
  fs.mkdirSync(vdir, { recursive: true });
  const old = fs.existsSync(path.join(vdir, 'voice.json')) ? JSON.parse(fs.readFileSync(path.join(vdir, 'voice.json'), 'utf8')) : { clips: [] };
  const voiceId = spec.voiceId || DEFAULT_VOICE;
  if (!voiceId) throw new Error('No voice chosen yet: add voiceId to reel.json or set DEFAULT_VOICE in engine/voice.js');
  // engine 3 reels keep their lines in shots[].beats[]; older reels in scenes[]
  const says = spec.lines ? spec.lines.map(l => l.say || '') : spec.shots ? spec.shots.flatMap(sh => sh.beats.map(b => b.say || '')) : spec.scenes.map(s => s.say || '');
  const clips = [];
  let chars = 0;
  // cine reels (engine 5): the whole script in ONE take (owner, 2 Dec 2026: line-by-line clips sounded like separate
  // announcements), with the looser settings the owner picked (sample "b"). Lines are cut from the take by its timestamps.
  if (specFile === 'cine.json' && spec.take !== false) {
    const MODEL_T = spec.model || MODEL;
    // eleven_v3 understands emotion tags in the text ([curious], [serious], [thoughtful], [warmly], [chuckles]...)
    const SETTINGS = MODEL_T === 'eleven_v3' ? { stability: 0.5, similarity_boost: 0.8 } : { stability: 0.3, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true, speed: 1.05 };
    const idx = says.map((t, k) => t ? k : -1).filter(k => k >= 0);
    const text = idx.map(k => says[k].trim()).join(' ');
    if (old.take && old.text === text && old.voiceId === voiceId && fs.existsSync(path.join(vdir, 'take.mp3'))) { console.log('voice cached', id); return; }
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json' }, body: JSON.stringify({ text, model_id: MODEL_T, voice_settings: SETTINGS }) });
    if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const j = await res.json();
    fs.writeFileSync(path.join(vdir, 'take.mp3'), Buffer.from(j.audio_base64, 'base64'));
    const al = j.alignment;
    const st = al.character_start_times_seconds, en = al.character_end_times_seconds;
    let pos = 0;
    for (const k of idx) {
      const t0 = says[k].trim(), a0 = pos, a1 = pos + t0.length - 1; pos += t0.length + 1;
      let b0 = a0; const lead = says[k].trim().match(/^(\[[^\]]*\]\s*)+/); if (lead) b0 += lead[0].length;
      const off = st[b0], end = en[Math.min(a1, en.length - 1)];
      const words = []; let cur = '', start = null;
      for (let i = a0; i <= a1; i++) { const ch = al.characters[i]; if (/\s/.test(ch)) { if (cur && !/^\[.*\]$/.test(cur)) words.push({ w: cur, t: start - off }); cur = ''; start = null; } else { if (start === null) start = st[i]; cur += ch; } }
      if (cur && !/^\[.*\]$/.test(cur)) words.push({ w: cur, t: start - off });
      clips.push({ scene: k, file: 'take.mp3', text: says[k], voiceId, offset: Math.round(off * 1000) / 1000, dur: Math.round((end - off) * 100) / 100, words });
    }
    fs.writeFileSync(path.join(vdir, 'voice.json'), JSON.stringify({ model: MODEL_T, voiceId, take: true, text, settings: SETTINGS, clips }, null, 2));
    console.log('voice done (one take)', id, clips.length, 'lines,', text.length, 'characters');
    return;
  }
  for (let k = 0; k < says.length; k++) {
    if (!says[k]) continue;
    const file = String(k).padStart(2, '0') + '.mp3';
    const prev = old.clips.find(c => c.scene === k);
    if (prev && prev.text === says[k] && prev.voiceId === voiceId && fs.existsSync(path.join(vdir, file))) { clips.push(prev); continue; }
    const body = { text: says[k], model_id: MODEL, previous_text: says.slice(0, k).filter(Boolean).slice(-1)[0] || undefined, next_text: says.slice(k + 1).filter(Boolean)[0] || undefined };
    // with-timestamps returns the audio plus the start time of every character, so captions and actions can follow the words
    const call = b => fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': key, 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
    let res = await call(body);
    if (!res.ok) { delete body.previous_text; delete body.next_text; res = await call(body); }
    if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 300)}`);
    const j = await res.json();
    fs.writeFileSync(path.join(vdir, file), Buffer.from(j.audio_base64, 'base64'));
    const al = j.alignment || j.normalized_alignment;
    const words = [];
    if (al && al.characters) {
      let cur = '', start = null;
      al.characters.forEach((ch, i) => {
        if (/\s/.test(ch)) { if (cur) words.push({ w: cur, t: start }); cur = ''; start = null; }
        else { if (start === null) start = al.character_start_times_seconds[i]; cur += ch; }
      });
      if (cur) words.push({ w: cur, t: start });
    }
    const dur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(vdir, file)]).toString());
    chars += says[k].length;
    clips.push({ scene: k, file, text: says[k], voiceId, dur: Math.round(dur * 100) / 100, words });
  }
  fs.writeFileSync(path.join(vdir, 'voice.json'), JSON.stringify({ model: MODEL, voiceId, clips }, null, 2));
  console.log('voice done', id, clips.length, 'clips,', chars, 'new characters');
})().catch(e => { console.error(e); process.exit(1); });
