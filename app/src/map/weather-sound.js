/* The weather's sound: real recordings (rain, a storm, wind, thunder — credits in map/sounds.js and CREDITS.md),
   looped without a seam and mixed by what the weather is doing where the camera is, and how high it flies. Thunder
   comes after its lightning, late by the distance (sound covers a kilometre in about three seconds). Nothing plays
   until the first touch on the map, as phones require, and it all stops when the map isn't on screen. */
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export function makeWeatherSound() {
  let ctx = null, master = null, loading = null, alive = true, enabled = true;
  const buf = {}, loops = {};
  function script() {
    if (window.MARROW_SOUNDS) return Promise.resolve();
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'map/sounds.js'; s.onload = () => { s.remove(); res(); }; s.onerror = e => { s.remove(); rej(e); }; document.head.appendChild(s); });
  }
  function decode(b64) {
    const bin = atob(b64), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return new Promise((res, rej) => ctx.decodeAudioData(u.buffer, res, rej));
  }
  function start() {
    if (loading || !alive) return loading;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = enabled ? 1 : 0; master.connect(ctx.destination);
    loading = script().then(() => Promise.all(Object.entries(window.MARROW_SOUNDS).map(([k, v]) => decode(v).then(b => { buf[k] = b; })))).then(() => {
      if (!alive) return;
      ['rain', 'storm', 'wind'].forEach(k => {
        const src = ctx.createBufferSource(); src.buffer = buf[k]; src.loop = true;
        const g = ctx.createGain(); g.gain.value = 0;
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 18000;
        src.connect(f); f.connect(g); g.connect(master); src.start(0, Math.random() * buf[k].duration);
        loops[k] = { src, g, f };
      });
    }).catch(() => { loading = null; });
    return loading;
  }
  const api = {
    /* the first touch on the map unlocks sound (phones won't play before one) */
    unlock() { if (!enabled) return; start(); if (ctx && ctx.state === 'suspended') ctx.resume(); },
    setEnabled(on) { enabled = on; if (master) master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.2); if (on) api.unlock(); },
    /* every frame: how loud each layer should be, from the weather round the camera */
    update(dt, wx, on) {
      if (!ctx || !loops.rain) return;
      if (!on || !enabled) { if (ctx.state === 'running') ctx.suspend(); return; }
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime, high = wx ? ss(800, 9000, wx.aboveM) : 1;
      const rain = wx ? Math.min(1, wx.rainAmt * 1.1) * (1 - high) : 0;
      const storm = wx ? Math.min(1, wx.tower * 1.3 * Math.max(wx.wet, 0.3)) * (1 - high * 0.7) : 0;
      const white = wx ? wx.white * wx.fogIn : 0;
      const windK = wx ? 0.10 + 0.22 * ss(0, 1, (wx.wind - 200) / 200) + 0.28 * high + 0.5 * white + 0.25 * storm + 0.15 * (wx.snowy || 0) : 0.1;
      loops.rain.g.gain.setTargetAtTime(rain * (1 - storm * 0.5) * 0.75, t, 0.6);
      loops.storm.g.gain.setTargetAtTime(storm * 0.7, t, 0.8);
      loops.wind.g.gain.setTargetAtTime(Math.min(0.85, windK), t, 0.8);
      // high up, everything but the wind goes far and muffled
      const lp = 18000 - 15000 * high;
      loops.rain.f.frequency.setTargetAtTime(lp, t, 0.5); loops.storm.f.frequency.setTargetAtTime(lp, t, 0.5);
      loops.wind.f.frequency.setTargetAtTime(white > 0.3 ? 9000 : 4500 + 6000 * high, t, 0.8);
    },
    /* thunder from a strike this far away (km): later, quieter and duller the further it is */
    thunder(distKm) {
      if (!ctx || !enabled || !buf.thunder1 || ctx.state !== 'running') return;
      const delay = Math.min(12, distKm / 0.343), when = ctx.currentTime + delay;
      const src = ctx.createBufferSource(); src.buffer = Math.random() < 0.5 ? buf.thunder1 : buf.thunder2; src.playbackRate.value = 0.8 + Math.random() * 0.3;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = Math.max(250, 9000 / (1 + distKm / 1.5));
      const g = ctx.createGain(); g.gain.value = Math.min(1, 1.1 / (1 + distKm / 2.5));
      src.connect(f); f.connect(g); g.connect(master); src.start(when);
    },
    _state() { return { ctx: ctx && ctx.state, loaded: Object.keys(buf), gains: Object.fromEntries(Object.entries(loops).map(([k, v]) => [k, +v.g.gain.value.toFixed(3)])) }; },
    suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); },
    dispose() { alive = false; if (ctx) ctx.close(); },
  };
  return api;
}
export const SOUND_CREDITS = 'Weather sounds from freesound.org: rain by alex36917 and storm by Digifish music (CC BY 4.0); wind by felix.blume (CC0).';
