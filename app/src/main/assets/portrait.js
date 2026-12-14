/* Painted silhouette cards: a portrait drawn in code for any entry that has no picture.
   Same entry, same card every time (everything is seeded from the entry's name).
   Portrait.draw(entry, doc) -> data URL (JPEG). */
(function (root) {
  'use strict';
  const W = 300, H = 400, GROUND = 0.78;
  const INK = '#0b0908';

  function seed(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(s) { s = s || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }

  const PALETTES = {
    dusk: ['#1a0f12', '#5c2a22', '#c4673a', '#f2b56b'],
    storm: ['#0d1116', '#2b3a47', '#6c7f8c', '#c9d3d6'],
    sick: ['#0f130d', '#2f3b22', '#78804a', '#c9c58a'],
    ember: ['#120806', '#4a160c', '#b2401b', '#ffb054'],
    cold: ['#0a0f17', '#20344d', '#6d8db0', '#dfe9f2'],
    violet: ['#0d0a14', '#2e2140', '#7d5d8c', '#d9c3d9'],
    bone: ['#14110e', '#3b332b', '#8b7d69', '#e8dcc4'],
    blood: ['#100606', '#3d0f0f', '#8e2a22', '#e0a07a'],
    sea: ['#071014', '#163640', '#4f7f84', '#cfe0d8'],
  };

  function kindOf(e, doc) {
    const n = (doc && doc.num) || '', sec = (e.section && e.section.title || '').toLowerCase();
    const type = ((e.fields.find(f => /^type/i.test(f.label)) || {}).value || '').toLowerCase();
    const all = (e.name + ' ' + type).toLowerCase();
    const f = (l) => ((e.fields.find(x => x.label.toLowerCase() === l) || {}).value || '').toLowerCase();
    if (n === '08') return /gods|beings/.test(sec) ? 'being' : 'person';
    if (n === '05') return 'person';
    if (n === '04') return 'place';
    if (n === '03') return /region/.test(sec) ? 'region' : 'feature';
    if (n === '07') return 'faction';
    if (n === '09') return /plant|fungi/.test(sec) ? 'plant' : /disease|plague/.test(sec) ? 'disease' : 'creature';
    if (n === '06') return /religio|belief/.test(sec) ? 'religion' : /language/.test(sec) ? 'language' : 'culture';
    if (n === '10') return /invention|device/.test(sec) ? 'device' : 'power';
    if (n === '11') return /material/.test(sec) ? 'material' : /relic/.test(sec) ? 'relic' : 'item';
    if (n === '12') return /age|era/.test(sec) ? 'era' : 'event';
    if (n === '13') return 'government';
    if (n === '14') return 'situation';
    if (n === '02') return 'cosmos';
    if (n === '19') return 'document';
    return /person|people/.test(all) ? 'person' : 'sigil';
  }

  function paletteFor(kind, text, r) {
    const t = text.toLowerCase();
    if (/fever|blight|rot|sick|mycel|fung|gravecap|husk|choir/.test(t)) return PALETTES.sick;
    if (/ash|fire|forge|ember|volcan|cinder|lava|kiln|starheart|burn/.test(t)) return PALETTES.ember;
    if (/pale|cold|frost|ice|snow|warden|rime|winter/.test(t)) return PALETTES.cold;
    if (/tide|sea|salt|drown|wailer|undertow|gullet|fish/.test(t)) return PALETTES.sea;
    if (/dread|blood|pall|warm hand|gallows|tithe|war/.test(t)) return PALETTES.blood;
    if (/dream|lull|luxna|mirage|vail|dice|quiet|vigil|hush/.test(t)) return PALETTES.violet;
    if (/sink|deep|stone|bone|ruin|varrow|crown/.test(t)) return PALETTES.bone;
    const keys = ['dusk', 'storm', 'dusk', 'bone', 'storm', 'violet'];
    return PALETTES[keys[Math.floor(r() * keys.length)]];
  }

  /* ---------- painting helpers ---------- */
  function sky(g, pal, r) {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, pal[0]); gr.addColorStop(0.45, pal[1]); gr.addColorStop(0.72, pal[2]); gr.addColorStop(0.8, pal[3]); gr.addColorStop(1, pal[0]);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // a low sun or moon glowing behind the subject
    const sx = W * (0.3 + r() * 0.4), sy = H * (0.45 + r() * 0.2);
    const glow = g.createRadialGradient(sx, sy, 0, sx, sy, W * 0.55);
    glow.addColorStop(0, hexA(pal[3], 0.55)); glow.addColorStop(1, hexA(pal[3], 0)); g.fillStyle = glow; g.fillRect(0, 0, W, H);
    // painted cloud strokes
    for (let i = 0; i < 46; i++) {
      const y = H * (0.08 + r() * 0.62), x = r() * W, len = 40 + r() * 140, th = 3 + r() * 10;
      g.fillStyle = hexA(r() < 0.5 ? pal[1] : pal[2], 0.10 + r() * 0.18);
      g.beginPath(); g.ellipse(x, y, len, th, (r() - 0.5) * 0.15, 0, Math.PI * 2); g.fill();
    }
  }
  function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
  function ground(g, r, y0, rough) {
    const y = H * (y0 || GROUND); g.fillStyle = INK; g.beginPath(); g.moveTo(0, H); g.lineTo(0, y);
    for (let x = 0; x <= W; x += 10) g.lineTo(x, y + Math.sin(x * 0.02 + r() * 0.3) * 4 + (r() - 0.5) * (rough || 3));
    g.lineTo(W, H); g.fill();
  }
  function finish(g, pal, r) {
    // grain, vignette, frame
    const img = g.getImageData(0, 0, W, H), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 18; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    g.putImageData(img, 0, 0);
    const v = g.createRadialGradient(W / 2, H * 0.45, W * 0.3, W / 2, H * 0.5, W * 0.85);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
    g.strokeStyle = hexA(pal[3], 0.55); g.lineWidth = 2; g.strokeRect(9, 9, W - 18, H - 18);
    g.strokeStyle = 'rgba(0,0,0,0.8)'; g.lineWidth = 6; g.strokeRect(3, 3, W - 6, H - 6);
  }
  const P = (g) => { g.fillStyle = INK; g.strokeStyle = INK; };

  /* ---------- silhouettes ---------- */
  function figure(g, r, o) {
    o = o || {};
    const cx = W * (0.5 + (r() - 0.5) * 0.1), base = H * GROUND, sc = o.scale || 1;
    const hw = 62 * sc * (o.broad ? 1.18 : 1), hh = 150 * sc;
    P(g);
    // shoulders and cloak
    g.beginPath(); g.moveTo(cx - hw * 1.25, H); g.quadraticCurveTo(cx - hw * 1.2, base - hh * 0.55, cx - hw * 0.55, base - hh * 0.72);
    g.lineTo(cx + hw * 0.55, base - hh * 0.72); g.quadraticCurveTo(cx + hw * 1.2, base - hh * 0.55, cx + hw * 1.25, H); g.fill();
    // neck and head
    const hy = base - hh * 0.95, hr = 26 * sc;
    g.fillRect(cx - 11 * sc, hy, 22 * sc, hh * 0.3);
    g.beginPath(); g.ellipse(cx, hy, hr * 0.86, hr, o.tilt || 0, 0, Math.PI * 2); g.fill();
    if (o.hood) { g.beginPath(); g.moveTo(cx - hr * 1.3, hy + hr * 1.6); g.quadraticCurveTo(cx - hr * 1.5, hy - hr * 1.5, cx, hy - hr * 1.45); g.quadraticCurveTo(cx + hr * 1.5, hy - hr * 1.5, cx + hr * 1.3, hy + hr * 1.6); g.fill(); }
    if (o.crown) { g.beginPath(); g.moveTo(cx - hr * 0.8, hy - hr * 0.7); for (let i = 0; i <= 4; i++) { g.lineTo(cx - hr * 0.8 + i * hr * 0.4, hy - hr * (i % 2 ? 1.25 : 1.6)); } g.lineTo(cx + hr * 0.8, hy - hr * 0.7); g.fill(); }
    if (o.hair) { g.beginPath(); g.ellipse(cx, hy + hr * 0.6, hr * 1.15, hr * 1.5, 0, Math.PI, Math.PI * 2.0); g.fill(); g.fillRect(cx - hr * 1.15, hy, hr * 2.3, hr * 1.8); }
    if (o.helm) { g.beginPath(); g.ellipse(cx, hy - hr * 0.2, hr * 1.05, hr * 0.95, 0, Math.PI, 0); g.fill(); g.fillRect(cx - hr * 1.25, hy - hr * 0.25, hr * 2.5, 5 * sc); }
    if (o.hat) { g.fillRect(cx - hr * 1.6, hy - hr * 0.75, hr * 3.2, 6 * sc); g.fillRect(cx - hr * 0.8, hy - hr * 1.7, hr * 1.6, hr * 1.0); }
    if (o.staff) { g.lineWidth = 7 * sc; g.beginPath(); g.moveTo(cx + hw * 0.95, H); g.lineTo(cx + hw * 1.05, base - hh * 1.25); g.stroke(); if (o.hook) { g.beginPath(); g.arc(cx + hw * 1.05 - 12, base - hh * 1.25, 12, 0, Math.PI, true); g.stroke(); } }
    if (o.box) g.fillRect(cx - hw * 0.9, base - hh * 0.62, hw * 0.5, hh * 0.32);
    if (o.eyes) { g.fillStyle = o.eyes; g.beginPath(); g.arc(cx - 9 * sc, hy - 2, 2.6 * sc, 0, 7); g.arc(cx + 9 * sc, hy - 2, 2.6 * sc, 0, 7); g.fill(); P(g); }
    if (o.lantern) { const lx = cx - hw * 1.05, ly = base - hh * 0.35; const gl = g.createRadialGradient(lx, ly, 0, lx, ly, 46); gl.addColorStop(0, o.lantern); gl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gl; g.fillRect(lx - 50, ly - 50, 100, 100); P(g); g.fillRect(lx - 6, ly - 8, 12, 16); }
  }
  function crowd(g, r, n) { for (let i = 0; i < n; i++) { const x = W * (0.15 + i * 0.7 / Math.max(1, n - 1)), s = 0.45 + r() * 0.15; g.save(); g.translate(x - W / 2, H * 0.08 + r() * 10); figure(g, r, { scale: s }); g.restore(); } }
  function mountains(g, r, yb, hmax, snow, col) {
    const base = H * (yb || 0.7); g.fillStyle = col || INK; g.beginPath(); g.moveTo(0, H); g.lineTo(0, base);
    let x = 0; const pts = [];
    while (x < W) { const w = 30 + r() * 60, hh = hmax * (0.35 + r() * 0.65); pts.push([x + w / 2, base - hh]); g.lineTo(x + w / 2, base - hh); x += w; g.lineTo(x, base - hh * (0.2 + r() * 0.3)); }
    g.lineTo(W, base); g.lineTo(W, H); g.fill();
    if (snow) { g.fillStyle = snow; pts.forEach(([px, py]) => { g.beginPath(); g.moveTo(px, py); g.lineTo(px - 10, py + 16); g.lineTo(px + 10, py + 16); g.fill(); }); }
  }
  function trees(g, r, n, y0, birch) {
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = H * (y0 || GROUND) + r() * 8, h = 60 + r() * 120, w = 14 + r() * 22;
      g.fillStyle = INK; g.fillRect(x - 2, y - h * 0.3, 4, h * 0.3);
      g.beginPath(); g.moveTo(x, y - h); g.lineTo(x - w, y - h * 0.25); g.lineTo(x + w, y - h * 0.25); g.fill();
      if (birch) { g.fillStyle = 'rgba(220,215,200,0.55)'; g.fillRect(x - 1.5, y - h * 0.9, 3, h * 0.9); }
    }
  }
  function towers(g, r, n, wall) {
    const base = H * GROUND; P(g);
    if (wall) g.fillRect(W * 0.1, base - 70, W * 0.8, 70);
    for (let i = 0; i < n; i++) {
      const x = W * (0.12 + r() * 0.76), w = 16 + r() * 22, h = 70 + r() * 150;
      g.fillRect(x - w / 2, base - h, w, h);
      if (r() < 0.5) { g.beginPath(); g.moveTo(x - w * 0.7, base - h); g.lineTo(x, base - h - w * 1.3); g.lineTo(x + w * 0.7, base - h); g.fill(); }
      else for (let k = 0; k < 3; k++) g.fillRect(x - w / 2 + k * w / 2.5, base - h - 7, w / 5, 7);
    }
  }
  function chimneys(g, r, pal) {
    const base = H * GROUND; P(g);
    for (let i = 0; i < 5; i++) { const x = W * (0.15 + i * 0.17) + r() * 10, h = 80 + r() * 120; g.fillRect(x, base - h, 12, h);
      for (let k = 0; k < 6; k++) { g.fillStyle = hexA(pal[2], 0.12); g.beginPath(); g.ellipse(x + 6 + k * 8, base - h - 10 - k * 18, 10 + k * 4, 7 + k * 2, 0, 0, 7); g.fill(); } P(g); }
    g.fillRect(0, base - 50, W, 50);
  }
  function sigil(g, r, pal, kind) {
    const cx = W / 2, cy = H * 0.42, R = 78;
    g.strokeStyle = hexA(pal[3], 0.85); g.lineWidth = 3;
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(cx, cy, R * 0.62, 0, Math.PI * 2); g.stroke();
    const n = 3 + Math.floor(r() * 5);
    g.beginPath(); for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / n * (n % 2 ? 2 : 1); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); } g.stroke();
    const gl = g.createRadialGradient(cx, cy, 0, cx, cy, R * 0.6); gl.addColorStop(0, hexA(pal[3], 0.6)); gl.addColorStop(1, hexA(pal[3], 0)); g.fillStyle = gl; g.beginPath(); g.arc(cx, cy, R * 0.6, 0, 7); g.fill();
  }
  function banner(g, r, pal, emblem) {
    const x = W * 0.5, top = H * 0.12, bw = 120, bh = 190; P(g);
    g.fillRect(x - 64, top - 6, 128, 8); g.fillRect(x - 3, top - 10, 6, H * GROUND - top + 10);
    g.beginPath(); g.moveTo(x - bw / 2, top); g.lineTo(x + bw / 2, top); g.lineTo(x + bw / 2, top + bh); g.lineTo(x, top + bh - 30); g.lineTo(x - bw / 2, top + bh); g.fill();
    g.fillStyle = hexA(pal[3], 0.85); g.strokeStyle = hexA(pal[3], 0.85); g.lineWidth = 5;
    const cx = x, cy = top + 80; emblem(g, cx, cy);
  }
  const EMBLEMS = [
    [/tower|castle|keep/, (g, x, y) => { g.fillRect(x - 14, y - 30, 28, 60); for (let k = 0; k < 3; k++) g.fillRect(x - 14 + k * 11, y - 40, 7, 10); }],
    [/anvil|hammer|forge/, (g, x, y) => { g.fillRect(x - 32, y - 14, 64, 14); g.fillRect(x - 12, y, 24, 22); g.fillRect(x - 24, y + 20, 48, 8); }],
    [/bell/, (g, x, y) => { g.beginPath(); g.moveTo(x - 26, y + 22); g.quadraticCurveTo(x - 20, y - 34, x, y - 32); g.quadraticCurveTo(x + 20, y - 34, x + 26, y + 22); g.fill(); g.beginPath(); g.arc(x, y + 28, 6, 0, 7); g.fill(); }],
    [/antler|elk/, (g, x, y) => { g.beginPath(); g.moveTo(x, y + 30); g.lineTo(x, y - 30); g.moveTo(x, y - 5); g.lineTo(x - 26, y - 28); g.moveTo(x, y - 15); g.lineTo(x + 24, y - 34); g.moveTo(x, y + 8); g.lineTo(x + 22, y - 6); g.stroke(); }],
    [/lamp|lantern/, (g, x, y) => { g.beginPath(); g.arc(x, y, 30, 0, 7); g.stroke(); g.fillRect(x - 10, y - 16, 20, 30); }],
    [/eye/, (g, x, y) => { g.beginPath(); g.ellipse(x, y, 32, 16, 0, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }],
    [/gauntlet|fist|hand/, (g, x, y) => { g.fillRect(x - 18, y - 10, 36, 36); for (let k = 0; k < 4; k++) g.fillRect(x - 18 + k * 9.5, y - 30, 7, 22); }],
    [/needle|heart/, (g, x, y) => { g.beginPath(); g.moveTo(x, y + 26); g.bezierCurveTo(x - 40, y - 4, x - 16, y - 34, x, y - 12); g.bezierCurveTo(x + 16, y - 34, x + 40, y - 4, x, y + 26); g.fill(); g.beginPath(); g.moveTo(x - 30, y + 30); g.lineTo(x + 30, y - 34); g.stroke(); }],
    [/mouth|breath/, (g, x, y) => { g.beginPath(); g.moveTo(x - 30, y); g.quadraticCurveTo(x, y - 14, x + 30, y); g.quadraticCurveTo(x, y + 14, x - 30, y); g.fill(); }],
    [/blossom|flower/, (g, x, y) => { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; g.beginPath(); g.ellipse(x + Math.cos(a) * 16, y + Math.sin(a) * 16, 12, 8, a, 0, 7); g.fill(); } }],
    [/die|dice/, (g, x, y) => { g.save(); g.translate(x, y); g.rotate(0.3); g.strokeRect(-24, -24, 48, 48); g.restore(); }],
    [/coal|flame|fire/, (g, x, y) => { g.beginPath(); g.moveTo(x, y - 34); g.quadraticCurveTo(x + 30, y, x, y + 26); g.quadraticCurveTo(x - 30, y, x, y - 34); g.fill(); }],
    [/chair|seat/, (g, x, y) => { g.fillRect(x - 18, y - 34, 6, 64); g.fillRect(x - 18, y, 36, 6); g.fillRect(x + 12, y, 6, 30); }],
    [/snow|frost/, (g, x, y) => { for (let k = 0; k < 3; k++) { g.save(); g.translate(x, y); g.rotate(k * Math.PI / 3); g.fillRect(-30, -2.5, 60, 5); g.restore(); } }],
    [/coin|gold|gear/, (g, x, y) => { g.beginPath(); g.arc(x, y, 26, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); }],
    [/stone|cracked/, (g, x, y) => { g.beginPath(); g.moveTo(x - 26, y + 18); g.lineTo(x - 18, y - 22); g.lineTo(x + 20, y - 26); g.lineTo(x + 28, y + 16); g.fill(); }],
  ];
  function emblemFor(text) { const t = text.toLowerCase(); for (const [re, fn] of EMBLEMS) if (re.test(t)) return fn; return (g, x, y) => { g.beginPath(); g.arc(x, y, 26, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, y - 26); g.lineTo(x, y + 26); g.stroke(); }; }

  function creature(g, r, t, pal) {
    const base = H * GROUND; P(g);
    if (/hound|dog|wolf/.test(t)) { g.beginPath(); g.ellipse(150, base - 70, 70, 26, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(225, base - 100, 24, 16, -0.4, 0, 7); g.fill(); g.beginPath(); g.moveTo(232, base - 112); g.lineTo(240, base - 134); g.lineTo(222, base - 116); g.fill();
      [95, 115, 185, 200].forEach(x => g.fillRect(x, base - 60, 8, 60)); g.lineWidth = 6; g.beginPath(); g.moveTo(85, base - 78); g.quadraticCurveTo(50, base - 100, 40, base - 70); g.stroke(); return; }
    if (/ox|greyback/.test(t)) { g.beginPath(); g.ellipse(140, base - 90, 85, 42, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(228, base - 98, 28, 24, 0.2, 0, 7); g.fill();
      [80, 105, 175, 200].forEach(x => g.fillRect(x, base - 62, 13, 62)); g.lineWidth = 6; g.beginPath(); g.moveTo(218, base - 118); g.quadraticCurveTo(200, base - 140, 215, base - 150); g.moveTo(240, base - 118); g.quadraticCurveTo(262, base - 138, 250, base - 150); g.stroke(); return; }
    if (/elk|deer/.test(t)) { g.beginPath(); g.ellipse(140, base - 95, 80, 38, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(225, base - 120, 26, 20, -0.3, 0, 7); g.fill();
      [85, 108, 170, 195].forEach(x => g.fillRect(x, base - 70, 11, 70)); g.lineWidth = 5; g.beginPath(); g.moveTo(222, base - 138); g.lineTo(205, base - 190); g.moveTo(212, base - 165); g.lineTo(185, base - 180); g.moveTo(232, base - 138); g.lineTo(258, base - 188); g.moveTo(248, base - 165); g.lineTo(275, base - 172); g.stroke(); return; }
    if (/crawler|insect|arthropod|louse/.test(t) && !/moth/.test(t)) { for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(70 + i * 26, base - 40 - Math.sin(i / 6 * Math.PI) * 26, 22, 26, 0, 0, 7); g.fill(); }
      g.lineWidth = 4; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(70 + i * 26, base - 30); g.lineTo(60 + i * 26, base); g.stroke(); } return; }
    if (/fish|wailer/.test(t)) { g.fillStyle = hexA(pal[0], 0.85); g.fillRect(0, base - 40, W, H); P(g); g.beginPath(); g.ellipse(150, base + 20, 100, 30, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(50, base + 20); g.lineTo(15, base - 5); g.lineTo(15, base + 45); g.fill();
      g.lineWidth = 5; g.beginPath(); g.moveTo(200, base); g.quadraticCurveTo(215, base - 80, 190, base - 120); g.stroke(); g.beginPath(); g.ellipse(188, base - 126, 8, 14, 0.3, 0, 7); g.fill(); return; }
    if (/moth/.test(t)) { for (const s of [-1, 1]) { g.beginPath(); g.ellipse(150 + s * 52, H * 0.42, 56, 40, s * 0.5, 0, 7); g.fill(); g.beginPath(); g.ellipse(150 + s * 36, H * 0.52, 34, 26, -s * 0.4, 0, 7); g.fill(); }
      g.fillRect(146, H * 0.36, 8, 80); g.fillStyle = hexA(pal[3], 0.5); for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(r() * W, H * 0.25 + r() * H * 0.4, 1.5, 0, 7); g.fill(); } return; }
    if (/husk|walker|corpse|dead/.test(t)) { crowd(g, r, 3); return; }
    sigil(g, r, pal);
  }
  function plant(g, r, t, pal) {
    const base = H * GROUND; P(g);
    if (/birch|tree|wood/.test(t)) { trees(g, r, 9, GROUND, true); return; }
    if (/cap|mushroom|fung/.test(t)) { for (let i = 0; i < 6; i++) { const x = 50 + r() * 200, h = 30 + r() * 90, w = 20 + r() * 26; g.fillRect(x - 5, base - h, 10, h); g.beginPath(); g.ellipse(x, base - h, w, w * 0.55, 0, Math.PI, 0); g.fill(); } return; }
    if (/reed|grass/.test(t)) { g.lineWidth = 3; for (let i = 0; i < 60; i++) { const x = r() * W; g.beginPath(); g.moveTo(x, base); g.quadraticCurveTo(x + (r() - 0.5) * 30, base - 80, x + (r() - 0.5) * 50, base - 120 - r() * 90); g.stroke(); } return; }
    if (/moss/.test(t)) { for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(r() * W, base - 10, 30 + r() * 30, 18 + r() * 20, 0, Math.PI, 0); g.fill(); } return; }
    g.lineWidth = 3; for (let i = 0; i < 7; i++) { const x = 60 + i * 30, h = 90 + r() * 110; g.beginPath(); g.moveTo(x, base); g.quadraticCurveTo(x + 20, base - h * 0.6, x + 8, base - h); g.stroke(); g.beginPath(); g.ellipse(x + 10, base - h, 10, 16, 0.6, 0, 7); g.fill(); }
  }
  function place(g, r, t, pal) {
    if (/stilt|tavern|bell/.test(t)) { const base = H * GROUND; g.fillStyle = hexA(pal[0], 0.9); g.fillRect(0, base - 10, W, H); P(g);
      for (let i = 0; i < 4; i++) { const x = 20 + i * 70, w = 50, h = 60 + r() * 50; for (let k = 0; k < 4; k++) g.fillRect(x + k * 15, base - 40, 4, 60); g.fillRect(x - 5, base - 40 - h, w + 10, h); g.beginPath(); g.moveTo(x - 10, base - 40 - h); g.lineTo(x + w / 2, base - 70 - h); g.lineTo(x + w + 10, base - 40 - h); g.fill(); } return; }
    if (/fortress|fort|castle|keep/.test(t)) { ground(g, r); towers(g, r, 5, true); return; }
    if (/grove|sacred/.test(t)) { ground(g, r); trees(g, r, 12, GROUND, true); return; }
    if (/battle|gallows|field/.test(t)) { ground(g, r); P(g); for (let i = 0; i < 4; i++) { const x = 40 + i * 70; g.fillRect(x, H * GROUND - 150, 8, 150); g.fillRect(x, H * GROUND - 150, 50, 8); g.lineWidth = 2; g.beginPath(); g.moveTo(x + 44, H * GROUND - 142); g.lineTo(x + 44, H * GROUND - 110); g.stroke(); } return; }
    if (/crossroads|ruin|swallowed|sunken/.test(t)) { ground(g, r); P(g); for (let i = 0; i < 7; i++) { const x = 25 + i * 40 + r() * 10, h = 40 + r() * 140; g.fillRect(x, H * GROUND - h, 18, h); g.beginPath(); g.moveTo(x - 4, H * GROUND - h); g.lineTo(x + 9, H * GROUND - h - 16 * r()); g.lineTo(x + 22, H * GROUND - h); g.fill(); } return; }
    if (/underground|cave|deep/.test(t)) { mountains(g, r, 0.8, 200); g.fillStyle = hexA(pal[3], 0.9); for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(90 + r() * 120, H * 0.55 + r() * 120, 2.5, 0, 7); g.fill(); } return; }
    if (/reactor|wells|boiling/.test(t)) { ground(g, r, 0.72); for (let i = 0; i < 5; i++) { const x = 40 + i * 55; g.fillStyle = hexA(pal[3], 0.15); for (let k = 0; k < 8; k++) { g.beginPath(); g.ellipse(x + k * 3, H * 0.7 - k * 26, 14 + k * 5, 10 + k * 3, 0, 0, 7); g.fill(); } } return; }
    if (/boomtown|camp|tent/.test(t)) { ground(g, r); P(g); for (let i = 0; i < 6; i++) { const x = 20 + i * 48, h = 40 + r() * 30; g.beginPath(); g.moveTo(x, H * GROUND); g.lineTo(x + 22, H * GROUND - h); g.lineTo(x + 44, H * GROUND); g.fill(); } g.fillRect(230, H * GROUND - 220, 8, 220); g.fillRect(200, H * GROUND - 220, 60, 6); return; }
    ground(g, r); towers(g, r, 9, false);
  }
  function region(g, r, t, pal) {
    if (/spine|mountain/.test(t)) { mountains(g, r, 0.62, 120, 'rgba(0,0,0,0)', hexA(pal[1], 0.9)); mountains(g, r, 0.8, 220, hexA(pal[3], 0.75)); return; }
    if (/sink|basin|collapse/.test(t)) { ground(g, r, 0.62); g.fillStyle = hexA(pal[2], 0.35); g.beginPath(); g.ellipse(150, H * 0.75, 120, 40, 0, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.ellipse(150, H * 0.78, 100, 30, 0, 0, 7); g.fill(); return; }
    if (/pale|tundra|ice|rime/.test(t)) { mountains(g, r, 0.74, 60, hexA(pal[3], 0.8)); return; }
    if (/greyroot|forest/.test(t)) { ground(g, r); trees(g, r, 16, GROUND, true); return; }
    if (/drown|marsh|tide/.test(t)) { g.fillStyle = hexA(pal[0], 0.9); g.fillRect(0, H * 0.76, W, H); plant(g, r, 'reed', pal); return; }
    if (/ashward|volcan|island/.test(t)) { g.fillStyle = hexA(pal[0], 0.95); g.fillRect(0, H * 0.78, W, H); P(g); for (const [x, h, w] of [[70, 160, 90], [200, 230, 120], [270, 110, 60]]) { g.beginPath(); g.moveTo(x - w, H * 0.8); g.lineTo(x - 12, H * 0.8 - h); g.lineTo(x + 12, H * 0.8 - h); g.lineTo(x + w, H * 0.8); g.fill(); g.fillStyle = hexA(pal[3], 0.8); g.fillRect(x - 8, H * 0.8 - h - 3, 16, 5); P(g); } return; }
    if (/barren|badland|warm/.test(t)) { ground(g, r, 0.82); P(g); for (let i = 0; i < 4; i++) { const x = r() * W, w = 50 + r() * 70, h = 60 + r() * 80; g.fillRect(x, H * 0.82 - h, w, h); } return; }
    ground(g, r, 0.74, 12); trees(g, r, 4, 0.74);
  }
  function feature(g, r, t, pal) {
    if (/river|vell/.test(t)) { ground(g, r, 0.7); g.fillStyle = hexA(pal[3], 0.5); g.beginPath(); g.moveTo(120, H * 0.7); g.quadraticCurveTo(220, H * 0.85, 60, H); g.lineTo(200, H); g.quadraticCurveTo(260, H * 0.84, 150, H * 0.7); g.fill(); return; }
    if (/scorch/.test(t)) { mountains(g, r, 0.78, 200); g.strokeStyle = hexA(pal[3], 0.9); g.lineWidth = 4; g.beginPath(); g.moveTo(0, H * 0.55); g.lineTo(W, H * 0.72); g.stroke(); return; }
    if (/gullet|trench|whirl/.test(t)) { g.fillStyle = hexA(pal[0], 0.9); g.fillRect(0, H * 0.62, W, H); g.strokeStyle = hexA(pal[3], 0.5); g.lineWidth = 3; for (let i = 1; i < 8; i++) { g.beginPath(); g.ellipse(150, H * 0.8, i * 18, i * 6, 0, 0, Math.PI * 1.6 + i); g.stroke(); } return; }
    if (/seam/.test(t)) { ground(g, r, 0.7); g.strokeStyle = hexA(pal[3], 0.9); g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(r() * W, H * 0.7); g.lineTo(r() * W, H); g.stroke(); } return; }
    if (/tide|wave/.test(t)) { g.fillStyle = hexA(pal[0], 0.9); g.fillRect(0, H * 0.72, W, H); g.fillStyle = hexA(pal[3], 0.9); g.beginPath(); g.arc(110, H * 0.28, 34, 0, 7); g.fill(); g.fillStyle = 'rgba(200,90,60,0.9)'; g.beginPath(); g.arc(190, H * 0.3, 14, 0, 7); g.fill(); return; }
    ground(g, r);
  }
  function device(g, r, t, pal) {
    const base = H * GROUND; ground(g, r); P(g);
    if (/engine/.test(t)) { g.fillRect(70, base - 120, 160, 120); g.fillRect(200, base - 200, 22, 90); g.beginPath(); g.arc(110, base - 60, 40, 0, 7); g.fill(); g.fillStyle = hexA(pal[3], 0.8); g.fillRect(140, base - 95, 60, 18); return; }
    if (/box|chest/.test(t)) { g.fillRect(80, base - 110, 140, 110); g.fillStyle = hexA(pal[3], 0.6); g.fillRect(80, base - 110, 140, 8); return; }
    if (/firelock|gun/.test(t)) { g.save(); g.translate(150, base - 140); g.rotate(-0.5); g.fillRect(-130, -6, 220, 12); g.fillRect(60, -6, 60, 28); g.restore(); return; }
    if (/stone|hum/.test(t)) { for (const x of [100, 200]) { g.beginPath(); g.ellipse(x, base - 40, 34, 24, 0, 0, 7); g.fill(); } g.strokeStyle = hexA(pal[3], 0.7); g.lineWidth = 2; for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(150, base - 40, i * 26, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } return; }
    sigil(g, r, pal);
  }
  function item(g, r, t, pal) {
    const base = H * GROUND; P(g);
    if (/hook|polearm|spear/.test(t)) { ground(g, r); g.lineWidth = 8; g.beginPath(); g.moveTo(80, base); g.lineTo(220, H * 0.15); g.stroke(); g.beginPath(); g.arc(205, H * 0.15, 18, -0.5, Math.PI * 1.1, true); g.stroke(); return; }
    if (/glass|crystal/.test(t)) { ground(g, r); for (let i = 0; i < 6; i++) { const x = 90 + i * 25, h = 60 + r() * 110; g.fillStyle = i % 2 ? INK : hexA(pal[3], 0.5); g.beginPath(); g.moveTo(x - 14, base); g.lineTo(x, base - h); g.lineTo(x + 14, base); g.fill(); } return; }
    if (/steel|ingot|metal/.test(t)) { ground(g, r); for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(80 + i * 10, base - i * 34); g.lineTo(220 + i * 10, base - i * 34); g.lineTo(205 + i * 10, base - 30 - i * 34); g.lineTo(95 + i * 10, base - 30 - i * 34); g.fill(); } return; }
    if (/wood|birch/.test(t)) { ground(g, r); for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(100 + (i % 3) * 50, base - 20 - Math.floor(i / 3) * 40, 22, 20, 0, 0, 7); g.fill(); } return; }
    if (/stone|seam/.test(t)) { ground(g, r); g.beginPath(); g.moveTo(90, base); g.lineTo(110, base - 90); g.lineTo(190, base - 110); g.lineTo(215, base); g.fill(); g.strokeStyle = hexA(pal[3], 0.8); g.lineWidth = 3; g.beginPath(); g.moveTo(120, base - 70); g.lineTo(150, base - 40); g.lineTo(190, base - 80); g.stroke(); return; }
    device(g, r, t, pal);
  }

  function power(g, r, t, pal) {
    const big = (fn) => { g.fillStyle = hexA(pal[3], 0.9); g.strokeStyle = hexA(pal[3], 0.9); g.lineWidth = 8; g.save(); g.translate(150, H * 0.42); g.scale(2.4, 2.4); g.translate(-150, -H * 0.42); fn(g, 150, H * 0.42); g.restore(); };
    if (/pall|raising|necro/.test(t)) { ground(g, r); P(g); g.beginPath(); g.ellipse(150, H * GROUND + 6, 70, 16, 0, 0, 7); g.fill(); figure(g, r, { scale: 0.8, tilt: 0.35, eyes: hexA(pal[3], 1) }); return; }
    if (/tithe/.test(t)) { ground(g, r); big(emblemFor('needle heart')); return; }
    if (/quicken|graft|growth/.test(t)) { ground(g, r); plant(g, r, 'herb', pal); g.fillStyle = hexA(pal[3], 0.3); g.beginPath(); g.arc(150, H * 0.55, 90, 0, 7); g.fill(); return; }
    if (/tether/.test(t)) { ground(g, r); g.save(); g.translate(-70, 0); figure(g, r, { scale: 0.7 }); g.restore(); g.save(); g.translate(70, 0); figure(g, r, { scale: 0.7 }); g.restore(); g.strokeStyle = hexA(pal[3], 0.9); g.lineWidth = 3; g.beginPath(); g.moveTo(80, H * 0.6); g.quadraticCurveTo(150, H * 0.45, 220, H * 0.6); g.stroke(); return; }
    if (/mirage|veil/.test(t)) { ground(g, r); big(emblemFor('eye')); return; }
    if (/temper|engine/.test(t)) { item(g, r, 'crystal', pal); return; }
    if (/hazard|debt|chance/.test(t)) { ground(g, r); big(emblemFor('die')); return; }
    if (/wither|rot|decay/.test(t)) { ground(g, r); P(g); g.lineWidth = 9; g.beginPath(); g.moveTo(150, H * GROUND); g.lineTo(150, H * 0.4); g.moveTo(150, H * 0.55); g.lineTo(100, H * 0.38); g.moveTo(150, H * 0.48); g.lineTo(205, H * 0.33); g.moveTo(150, H * 0.45); g.lineTo(130, H * 0.28); g.stroke(); return; }
    if (/heave|force/.test(t)) { ground(g, r); P(g); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(90 + i * 45, H * (0.5 - i * 0.07), 18, 14, 0, 0, 7); g.fill(); } figure(g, r, { scale: 0.6 }); return; }
    if (/vigil|still/.test(t)) { ground(g, r); sigil(g, r, pal); P(g); g.beginPath(); g.moveTo(80, H * GROUND); g.quadraticCurveTo(150, H * 0.6, 220, H * GROUND); g.fill(); g.beginPath(); g.arc(150, H * 0.56, 18, 0, 7); g.fill(); return; }
    if (/coldcall|cold/.test(t)) { ground(g, r); big(emblemFor('snow')); return; }
    sigil(g, r, pal); ground(g, r, 0.92); P(g); g.beginPath(); g.ellipse(150, H * 0.82, 40, 70, 0, 0, 7); g.fill(); for (let k = 0; k < 4; k++) g.fillRect(118 + k * 18, H * 0.62, 12, 60);
  }

  function documentCard(g, r, t, pal) {
    ground(g, r, 0.9);
    const paper = hexA(pal[3], 0.92), ink = 'rgba(20,14,10,0.75)';
    const lines = (x, y, w, n, gap) => { g.fillStyle = ink; for (let i = 0; i < n; i++) { const lw = w * (0.55 + r() * 0.45); g.fillRect(x, y + i * gap, lw, 3); } };
    const seal = (x, y, rad) => { g.fillStyle = '#7a1712'; g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, rr = rad * (0.85 + r() * 0.25); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); g.fillStyle = 'rgba(255,200,170,0.35)'; g.beginPath(); g.arc(x - rad * 0.25, y - rad * 0.25, rad * 0.35, 0, 7); g.fill(); };
    g.save(); g.translate(150, H * 0.46); g.rotate((r() - 0.5) * 0.12); g.translate(-150, -H * 0.46);
    if (/letter|note/.test(t)) {
      const small = /note/.test(t);
      const w = small ? 150 : 200, h = small ? 120 : 250, x = 150 - w / 2, y = H * 0.5 - h / 2;
      g.fillStyle = paper; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + (small ? 6 : 0)); g.lineTo(x + w - 4, y + h); g.lineTo(x + 3, y + h - 5); g.fill();
      lines(x + 16, y + 22, w - 32, small ? 6 : 13, 15);
      if (!small) seal(150, y + h - 20, 18);
    } else if (/board|notice|price/.test(t)) {
      P(g); g.fillRect(40, 70, 220, 230); g.fillRect(60, 300, 12, 70); g.fillRect(228, 300, 12, 70);
      g.fillStyle = paper; g.fillRect(62, 92, 176, 186); lines(76, 110, 148, 11, 15);
      g.fillStyle = INK; [[66, 96], [232, 96], [66, 272], [232, 272]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); });
    } else if (/journal|book|ledger|record|pages|scripture|debts/.test(t)) {
      g.fillStyle = INK; g.beginPath(); g.moveTo(26, 150); g.lineTo(150, 170); g.lineTo(274, 150); g.lineTo(274, 330); g.lineTo(150, 350); g.lineTo(26, 330); g.fill();
      g.fillStyle = paper; g.beginPath(); g.moveTo(36, 152); g.quadraticCurveTo(95, 150, 147, 168); g.lineTo(147, 338); g.quadraticCurveTo(95, 320, 36, 322); g.fill();
      g.beginPath(); g.moveTo(264, 152); g.quadraticCurveTo(205, 150, 153, 168); g.lineTo(153, 338); g.quadraticCurveTo(205, 320, 264, 322); g.fill();
      lines(48, 180, 88, 9, 15); lines(164, 186, 88, 9, 15);
      if (/scripture|debts/.test(t)) { const gl = g.createRadialGradient(240, 110, 0, 240, 110, 60); gl.addColorStop(0, hexA(pal[3], 0.8)); gl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gl; g.fillRect(180, 50, 120, 120); P(g); g.fillRect(234, 110, 12, 40); }
      if (/pages|digger/.test(t)) { g.fillStyle = 'rgba(70,10,8,0.55)'; g.beginPath(); g.ellipse(210, 300, 30, 18, 0.4, 0, 7); g.fill(); }
    } else if (/song|ballad|rhyme/.test(t)) {
      g.fillStyle = paper; g.fillRect(70, 70, 160, 250);
      g.fillStyle = ink; for (let k = 0; k < 4; k++) for (let i = 0; i < 5; i++) g.fillRect(84, 92 + k * 56 + i * 7, 132, 1.5);
      for (let i = 0; i < 18; i++) { const x = 92 + r() * 118, y = 90 + Math.floor(r() * 4) * 56 + r() * 26; g.beginPath(); g.ellipse(x, y, 4, 3, -0.4, 0, 7); g.fill(); g.fillRect(x + 3, y - 14, 1.5, 14); }
    } else if (/testimony/.test(t)) {
      g.fillStyle = paper; g.fillRect(70, 70, 160, 250); lines(86, 96, 128, 13, 16);
      g.fillStyle = 'rgba(8,6,5,0.9)'; g.beginPath(); g.moveTo(150, 120); for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2; g.lineTo(150 + Math.cos(a) * (40 + r() * 22), 210 + Math.sin(a) * (40 + r() * 22)); } g.fill();
    } else {
      g.fillStyle = paper; g.fillRect(60, 60, 180, 270); lines(78, 86, 144, 14, 15);
      seal(150, 300, 22); g.fillStyle = '#7a1712'; g.fillRect(140, 318, 8, 46); g.fillRect(154, 318, 8, 40);
    }
    g.restore();
  }

  function drawInto(g, e, doc) {
    const kind = kindOf(e, doc);
    const text = (e.name + ' ' + e.fields.map(f => f.label + ' ' + f.value).join(' ')).slice(0, 1600);
    const r = rng(seed(e.name + '|' + kind));
    const pal = paletteFor(kind, e.name + ' ' + ((e.fields.find(f => /^(type|role|who they are|appearance)/i.test(f.label)) || {}).value || ''), r);
    sky(g, pal, r);
    const t = (e.name + ' ' + ((e.fields.find(f => /^type/i.test(f.label)) || {}).value || '') + ' ' + ((e.fields.find(f => /^(role|who they are|appearance)/i.test(f.label)) || {}).value || '')).toLowerCase();
    if (kind === 'person') {
      ground(g, r, 0.92, 2);
      figure(g, r, { crown: /king|queen|princess|crown/.test(t), hood: /sister|mother|monk|hood|wool|cult|penitent/.test(t), helm: /soldier|guard|warden|marshal|ironguard|commander/.test(t) && !/sister/.test(t),
        hat: /scholar|master|broker|merchant/.test(t), hair: /woman|princess|queen|guide|mistress|her /.test(t) && !/hood/.test(t), staff: /warden|guide|clan|elder|commander/.test(t), hook: /warden|hesper/.test(t),
        box: /coldbox|box on her back/.test(t), broad: /broad|strong/.test(t), eyes: /black eyes|hollowborn|chosen/.test(t) ? '#c9b6ff' : null, lantern: /guide|miner|lamp|lantern|deep/.test(t) ? hexA(pal[3], 0.9) : null });
    } else if (kind === 'being') { sigil(g, r, pal); figure(g, r, { scale: 1.1, eyes: hexA(pal[3], 1) }); }
    else if (kind === 'place') place(g, r, t, pal);
    else if (kind === 'region') region(g, r, t, pal);
    else if (kind === 'feature') feature(g, r, t, pal);
    else if (kind === 'faction') { ground(g, r); banner(g, r, pal, emblemFor(((e.fields.find(f => /symbol/i.test(f.label)) || {}).value || e.name))); }
    else if (kind === 'creature') { ground(g, r); creature(g, r, t, pal); }
    else if (kind === 'plant') { ground(g, r); plant(g, r, t, pal); }
    else if (kind === 'disease') { ground(g, r); crowd(g, r, 2); g.fillStyle = hexA(pal[3], 0.45); for (let i = 0; i < 160; i++) { g.beginPath(); g.arc(r() * W, H * (0.2 + r() * 0.5), 1 + r() * 2, 0, 7); g.fill(); } }
    else if (kind === 'religion') { ground(g, r); P(g); g.fillRect(90, H * GROUND - 70, 120, 70); g.fillStyle = hexA(pal[3], 0.9); for (let i = 0; i < 5; i++) { g.fillRect(100 + i * 24, H * GROUND - 96, 6, 26); g.beginPath(); g.ellipse(103 + i * 24, H * GROUND - 104, 4, 8, 0, 0, 7); g.fill(); } sigil(g, r, pal); }
    else if (kind === 'language') { P(g); g.fillStyle = hexA(pal[3], 0.85); g.fillRect(60, H * 0.25, 180, 220); g.fillStyle = INK; for (let i = 0; i < 9; i++) for (let k = 0; k < 6; k++) if (r() < 0.8) g.fillRect(75 + k * 27, H * 0.29 + i * 22, 10 + r() * 12, 5); }
    else if (kind === 'culture') { ground(g, r, 0.9); crowd(g, r, 3); }
    else if (kind === 'power') power(g, r, t, pal);
    else if (kind === 'device') device(g, r, t, pal);
    else if (kind === 'item' || kind === 'material' || kind === 'relic') item(g, r, t, pal);
    else if (kind === 'era') { mountains(g, r, 0.8, 120); g.fillStyle = hexA(pal[3], 0.9); for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(r() * W, r() * H * 0.5, 1.2, 0, 7); g.fill(); } }
    else if (kind === 'event') { if (/engine/.test(t)) chimneys(g, r, pal); else if (/war|battle|siege/.test(t)) { ground(g, r); crowd(g, r, 5); P(g); g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(40 + i * 45, H * 0.82); g.lineTo(50 + i * 45, H * 0.3); g.stroke(); } } else if (/swallow|flood|fell/.test(t)) { place(g, r, 'ruin', pal); } else { ground(g, r); figure(g, r, { crown: /found|crown/.test(t) }); } }
    else if (kind === 'government') { ground(g, r); P(g); g.fillRect(110, H * GROUND - 220, 80, 220); g.fillRect(90, H * GROUND - 80, 120, 80); figure(g, r, { scale: 0.55, crown: true }); }
    else if (kind === 'situation') { if (/fever/.test(t)) { ground(g, r); crowd(g, r, 3); g.fillStyle = hexA(pal[3], 0.4); for (let i = 0; i < 140; i++) { g.beginPath(); g.arc(r() * W, H * (0.2 + r() * 0.5), 1.5, 0, 7); g.fill(); } } else if (/engine/.test(t)) chimneys(g, r, pal); else if (/rush|relic/.test(t)) place(g, r, 'boomtown', pal); else if (/expedition/.test(t)) place(g, r, 'reactor', pal); else { ground(g, r); crowd(g, r, 4); } }
    else if (kind === 'document') documentCard(g, r, t, pal);
    else if (kind === 'cosmos' && /quiet|void|hush/.test(t)) { g.fillStyle = '#000'; g.beginPath(); g.arc(150, H * 0.42, 80, 0, 7); g.fill(); g.strokeStyle = hexA(pal[3], 0.5); g.lineWidth = 2; g.beginPath(); g.arc(150, H * 0.42, 84, 0, 7); g.stroke(); ground(g, r, 0.9); }
    else if (kind === 'cosmos' && /dream/.test(t)) { g.fillStyle = hexA(pal[3], 0.9); for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(r() * W, r() * H * 0.7, 1.3, 0, 7); g.fill(); } g.beginPath(); g.ellipse(150, H * 0.4, 60, 22, 0, 0, Math.PI); g.lineWidth = 3; g.strokeStyle = hexA(pal[3], 0.9); g.stroke(); ground(g, r, 0.9); figure(g, r, { scale: 0.6, tilt: 0.5 }); }
    else if (kind === 'cosmos' && /ichor|seam/.test(t)) { ground(g, r, 0.6); g.strokeStyle = hexA(pal[3], 0.9); g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(r() * W, H * 0.6); g.bezierCurveTo(r() * W, H * 0.75, r() * W, H * 0.85, r() * W, H); g.stroke(); } }
    else if (kind === 'cosmos' && /time|calendar/.test(t)) { P(g); g.beginPath(); g.moveTo(100, 90); g.lineTo(200, 90); g.lineTo(155, 200); g.lineTo(200, 310); g.lineTo(100, 310); g.lineTo(145, 200); g.fill(); g.fillStyle = hexA(pal[3], 0.85); g.beginPath(); g.moveTo(130, 290); g.lineTo(170, 290); g.lineTo(150, 250); g.fill(); }
    else if (kind === 'cosmos' && /marrow|world/.test(t)) { g.fillStyle = INK; g.beginPath(); g.arc(150, H * 0.62, 120, 0, 7); g.fill(); g.strokeStyle = hexA(pal[3], 0.7); g.lineWidth = 3; g.beginPath(); g.arc(150, H * 0.62, 120, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else if (kind === 'cosmos') { g.fillStyle = hexA(pal[3], 0.9); g.beginPath(); g.arc(110, H * 0.3, 40, 0, 7); g.fill(); g.fillStyle = 'rgba(200,90,60,0.9)'; g.beginPath(); g.arc(210, H * 0.22, 14, 0, 7); g.fill(); mountains(g, r, 0.85, 90); }
    else sigil(g, r, pal);
    finish(g, pal, r);
  }

  const cache = {};
  function draw(e, doc) {
    const key = (doc ? doc.path : '') + '|' + e.name;
    if (cache[key]) return cache[key];
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    drawInto(c.getContext('2d'), e, doc);
    return (cache[key] = c.toDataURL('image/jpeg', 0.86));
  }

  root.Portrait = { draw, kindOf };
})(this);
