/* Marrow's weather, worked out from the hour and season the map is showing (Hunter, 2026-12-21).
   Every place has its own climate from world/03 (each region's "Weather through the year"), and its named weather:
   Arc's storms circling Lastlight, the Sink Fogs, the Ash Season, the Pale Whiteouts, the Pass Storms, the Drownland
   Storm Season, the Barrens Cloudbursts, the Spring Floods and the Widow's Tides. Nothing here is random at run
   time: the same hour of the same day always has the same weather, and it moves on as time does.
   This file is plain logic (no drawing), so it can be tested in Node. */
import { dateOf, dayOfYear, YEAR_DAYS, DAY_HOURS, widowPhase, emberPhase, widowNightOf } from './calendar.js';

export const WX_N = 64;                   // the weather field is 64 × 64 cells over the 1,000 km map (about 16 km a cell)
// regions, as in the realm raster: 0 Warm Barrens · 1 Heartlands · 2 Pale · 3 Spine · 4 Drownlands · 5 Ashward ·
// 6 the Sink country · 7 Greyroot · and two seas: 8 the Rimewater (north) · 9 the open sea
const R = 10;
// month: 0 Frostwake 1 Thaw 2 Seedfall 3 Greening 4 Bloom 5 Highsun 6 Ember 7 Harvest 8 Rot 9 Ashfall 10 Longdark 11 Deepcold 12 Dead Days
// cover: mean cloud · wet: how often it rains or snows · conv: afternoon thunderheads · fog: morning fog · t: mean °C at the ground
const CLIMATE = [
  { name: 'Warm Barrens', cover: [.10, .10, .22, .22, .10, .05, .05, .05, .05, .10, .15, .15, .15], wet: [.02, .02, .03, .03, .01, 0, 0, 0, 0, .01, .02, .02, .02], conv: [0, 0, .05, .05, .02, 0, 0, 0, 0, 0, 0, 0, 0], fog: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], t: [6, 10, 18, 24, 32, 40, 42, 36, 28, 20, 10, 5, 5] },
  { name: 'Heartlands', cover: [.62, .60, .66, .66, .50, .45, .45, .32, .32, .60, .66, .66, .66], wet: [.35, .45, .60, .60, .40, .35, .35, .12, .12, .50, .40, .35, .35], conv: [0, 0, .10, .20, .40, .65, .65, .30, .10, 0, 0, 0, 0], fog: [.30, .30, .20, .15, .10, .05, .05, .15, .25, .35, .35, .30, .30], t: [-2, 3, 9, 13, 18, 25, 27, 20, 13, 7, 0, -3, -3] },
  { name: 'Pale', cover: [.72, .70, .65, .60, .55, .55, .55, .60, .65, .70, .75, .76, .76], wet: [.45, .40, .35, .30, .30, .30, .30, .35, .40, .45, .45, .45, .45], conv: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], fog: [.10, .10, .15, .20, .35, .50, .50, .30, .20, .10, .10, .10, .10], t: [-28, -18, -10, -4, 3, 9, 11, 4, -4, -10, -20, -30, -30] },
  { name: 'Spine', cover: [.76, .72, .70, .65, .55, .50, .50, .50, .55, .66, .76, .80, .80], wet: [.50, .50, .50, .45, .40, .35, .35, .30, .35, .45, .55, .60, .60], conv: [0, 0, .05, .10, .25, .35, .35, .15, .05, 0, 0, 0, 0], fog: [.20, .20, .20, .20, .15, .10, .10, .15, .20, .25, .25, .20, .20], t: [-10, -6, -2, 3, 7, 11, 12, 8, 3, -2, -7, -11, -11] },
  { name: 'Drownlands', cover: [.25, .30, .40, .50, .55, .62, .66, .66, .60, .40, .25, .20, .20], wet: [.08, .15, .30, .40, .45, .50, .55, .55, .50, .30, .10, .08, .08], conv: [0, 0, .05, .15, .30, .45, .50, .45, .30, .10, 0, 0, 0], fog: [.20, .25, .30, .30, .20, .15, .15, .15, .20, .25, .20, .20, .20], t: [13, 16, 21, 25, 29, 33, 35, 31, 26, 20, 15, 12, 12] },
  { name: 'Ashward', cover: [.60, .55, .30, .25, .20, .15, .15, .20, .25, .35, .60, .66, .66], wet: [.50, .45, .10, .05, .03, .02, .02, .03, .05, .10, .50, .55, .55], conv: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], fog: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], t: [16, 19, 24, 27, 33, 39, 41, 33, 28, 24, 17, 15, 15] },
  { name: 'Sink country', cover: [.66, .66, .66, .60, .55, .50, .50, .50, .60, .66, .70, .70, .70], wet: [.35, .40, .50, .50, .35, .30, .30, .30, .35, .40, .35, .35, .35], conv: [0, 0, .05, .10, .20, .30, .30, .15, .05, 0, 0, 0, 0], fog: [.80, .70, .60, .55, .50, .45, .45, .55, .70, .85, .90, .90, .90], t: [-2, 2, 7, 11, 15, 20, 22, 17, 11, 6, 1, -3, -3] },
  { name: 'Greyroot', cover: [.70, .70, .70, .65, .60, .55, .55, .70, .80, .80, .75, .70, .70], wet: [.40, .45, .50, .50, .40, .40, .40, .65, .75, .75, .50, .40, .40], conv: [0, 0, 0, .05, .10, .15, .15, .05, 0, 0, 0, 0, 0], fog: [.30, .30, .30, .25, .20, .20, .25, .45, .55, .55, .40, .30, .30], t: [-10, -4, 3, 8, 13, 18, 20, 14, 8, 3, -5, -11, -11] },
  { name: 'Rimewater', cover: [.72, .72, .70, .66, .62, .62, .62, .66, .70, .72, .74, .74, .74], wet: [.40, .38, .34, .30, .30, .30, .30, .34, .38, .40, .40, .40, .40], conv: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], fog: [.15, .15, .20, .30, .45, .55, .55, .40, .25, .15, .15, .15, .15], t: [-20, -16, -10, -4, 1, 5, 6, 2, -3, -8, -14, -20, -20] },
  { name: 'Open sea', cover: [.46, .46, .44, .42, .40, .36, .36, .40, .44, .46, .48, .48, .48], wet: [.30, .30, .30, .28, .25, .25, .25, .28, .30, .32, .32, .30, .30], conv: [0, 0, .05, .10, .15, .20, .20, .15, .10, .05, 0, 0, 0], fog: [.10, .10, .12, .12, .10, .08, .08, .10, .12, .12, .12, .10, .10], t: [10, 11, 13, 16, 19, 22, 23, 21, 18, 15, 12, 10, 10] },
];

/* ---------------------------------------------------------------- small deterministic helpers */
const fract = v => v - Math.floor(v);
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const clamp01 = v => Math.min(1, Math.max(0, v));
function hash(a, b = 0, c = 0) { let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => (s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 >>> 0) / 4294967296; }
// smooth 1-D noise in time (one knot a period) and 2-D value noise in space
function noise1(t, seed) { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return hash(i, seed) * (1 - u) + hash(i + 1, seed) * u; }
function noise2(x, y, seed) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(i, j, seed), b = hash(i + 1, j, seed), c = hash(i, j + 1, seed), d = hash(i + 1, j + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm2 = (x, y, seed) => 0.55 * noise2(x, y, seed) + 0.3 * noise2(x * 2.1 + 5.2, y * 2.1 - 1.3, seed + 1) + 0.15 * noise2(x * 4.3 - 2.7, y * 4.3 + 3.1, seed + 2);
// a value from a month table, eased between months so nothing jumps at the turn of a month
function monthly(table, doy) {
  if (doy >= 384) return table[12];
  const p = (doy - 16) / 32, m0 = Math.floor(p), f = p - m0, k = f * f * (3 - 2 * f);
  const a = table[(m0 + 12) % 12], b = table[(m0 + 13) % 12];
  return a + (b - a) * k;
}

/* ---------------------------------------------------------------- named events, worked out per year */
const D = (m, d) => dayOfYear(m, d);
function eventsOfYear(year) {
  const out = [];
  // the Drownland Storm Season (Highsun to Rot): four to eight great storms, each after a day of dead calm, lasting two to four days
  { const r = rng(year * 31 + 7), n = 4 + Math.floor(r() * 5), from = D(5, 1), to = D(8, 31) - 5;
    for (let i = 0; i < n; i++) { const s = from + Math.floor((to - from) * (i + r() * 0.8) / n); out.push({ kind: 'drownStorm', start: year * YEAR_DAYS + s + 1, len: 2 + r() * 2, calm: 1 }); } }
  // the Pass Storms (Longdark to Frostwake): blizzards that close the Spine's passes for two to five days, several a winter
  { const r = rng(year * 37 + 11), n = 3 + Math.floor(r() * 4), from = D(10, 1), to = D(12, 3) + 31;   // into Frostwake of next year
    for (let i = 0; i < n; i++) { const s = from + Math.floor((to - from) * (i + r() * 0.7) / n); out.push({ kind: 'passStorm', start: year * YEAR_DAYS + s, len: 2 + r() * 3 }); } }
  // the Pale Whiteouts (Deepcold to Frostwake, sometimes into Thaw): one long run of three to six weeks, and shorter ones
  { const r = rng(year * 41 + 13), from = year * YEAR_DAYS + D(11, 1);
    const longLen = 21 + r() * 21, longStart = from + 6 + r() * 24;
    out.push({ kind: 'whiteout', start: longStart, len: longLen });
    const k = 2 + Math.floor(r() * 3);
    for (let i = 0; i < k; i++) { const st = from + r() * 75; if (st + 10 < longStart || st > longStart + longLen + 2) out.push({ kind: 'whiteout', start: st, len: 3 + r() * 7 }); } }
  // the Barrens Cloudbursts (Seedfall and Greening): three to five a year, some years none — a black cloud out of a clear afternoon
  { const r = rng(year * 43 + 17); if (r() > 0.15) { const n = 3 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) { const d = D(2, 1) + Math.floor(r() * 64); out.push({ kind: 'cloudburst', start: year * YEAR_DAYS + d + (14 + r() * 4) / DAY_HOURS, len: 3 / DAY_HOURS, x: 0.60 + r() * 0.28, y: 0.55 + r() * 0.18 }); } } }
  // the Spring Floods: every spring; about one year in four the Vell breaks its banks badly
  out.push({ kind: 'floodYear', start: year * YEAR_DAYS, len: YEAR_DAYS, bad: rng(year * 47 + 19)() < 0.25 });
  return out;
}
const yearCache = new Map();
function eventsNear(abs) {
  const y = Math.floor(abs / YEAR_DAYS), list = [];
  for (const yy of [y - 1, y]) { if (!yearCache.has(yy)) yearCache.set(yy, eventsOfYear(yy)); list.push(...yearCache.get(yy)); }
  return list;
}
// how strong an event is at time abs: eases in over a few hours, holds, eases out
function strength(e, abs) { const t = abs - e.start; if (t < -0.2 || t > e.len + 0.2) return 0; return ss(-0.2, 0.15, t) * ss(e.len + 0.2, e.len - 0.15, t); }

/* ---------------------------------------------------------------- the weather */
export function makeWeather({ realm, rn, sink, pins }) {
  // which climate each cell has: the realm raster, blurred about 50 km so coasts and borders blend; over open water,
  // the Rimewater to the north and the open sea elsewhere
  const W = new Float32Array(WX_N * WX_N * R);
  const cls = (x, y) => { if (!realm) return 9; const i = Math.min(rn - 1, Math.max(0, Math.floor(x * rn))), j = Math.min(rn - 1, Math.max(0, Math.floor(y * rn))); const v = realm[j * rn + i]; return v === 255 ? (y < 0.30 ? 8 : 9) : v; };
  for (let j = 0; j < WX_N; j++) for (let i = 0; i < WX_N; i++) {
    const x = (i + 0.5) / WX_N, y = (j + 0.5) / WX_N, o = (j * WX_N + i) * R; let tot = 0;
    for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) {
      const wgt = Math.exp(-(a * a + b * b) / 6), c = cls(x + a * 0.015, y + b * 0.015);
      W[o + c] += wgt; tot += wgt;
    }
    for (let k = 0; k < R; k++) W[o + k] /= tot;
  }
  const last = pins && pins.find(p => p.name === 'Lastlight'), LL = last ? { x: last.x, y: last.y } : { x: 0.641, y: 0.418 };
  const SK = sink ? { x: sink[0], y: sink[1], r: sink[2] } : { x: 0.62, y: 0.44, r: 0.032 };

  function regionNow(k, abs) {
    const d = dateOf(abs), doy = d.doy, hour = (abs - Math.floor(abs)) * DAY_HOURS, C = CLIMATE[k];
    const at = t => monthly(t, doy);
    const regime = noise1(abs / 2.6, 101 + k * 17);                // spells of weather a few days long
    const wetChance = at(C.wet);
    const wet = ss(1 - wetChance - 0.12, 1 - wetChance + 0.12, regime);   // 0 dry spell … 1 rain or snow
    const cover = clamp01(at(C.cover) * (0.55 + 0.7 * regime) + wet * 0.35);
    const aft = Math.exp(-Math.pow((hour - 15.5) / 3.2, 2));        // afternoons build thunderheads
    const morn = Math.exp(-Math.pow((hour - 7.0) / 2.4, 2));        // dawn fogs
    return { cover, wet, conv: at(C.conv) * aft * (0.4 + 0.9 * noise1(abs * 1.3, 77 + k)), fog: at(C.fog) * (0.35 + 0.65 * morn) * (0.5 + 0.8 * noise1(abs / 1.7, 55 + k)),
      t: at(C.t) + 6 * Math.sin((hour - 9) / DAY_HOURS * 2 * Math.PI) * 0.5, regime };
  }

  /* everything at one moment: per-cell fields (for drawing) and the named events */
  function state(abs) {
    const ev = eventsNear(abs).map(e => ({ ...e, s: strength(e, abs) })).filter(e => e.s > 0 || e.kind === 'floodYear' && abs >= e.start && abs < e.start + e.len);
    const rs = Array.from({ length: R }, (_, k) => regionNow(k, abs));
    const d = dateOf(abs), doy = d.doy, hour = (abs - Math.floor(abs)) * DAY_HOURS;
    // the wind: westerlies most of the year, off the frozen Rimewater from the north in deep winter; it carries the
    // weather and the cloud shapes along (km per day)
    const winter = ss(30, 0, Math.min(Math.abs(doy - D(11, 16)), YEAR_DAYS - Math.abs(doy - D(11, 16))));
    const wdir = [Math.cos(-0.25 - winter * 1.1), Math.sin(-0.25 - winter * 1.1)];   // map x east, y south
    const wspeed = 220 + 160 * noise1(abs / 1.9, 9);                               // km/day
    const drown = ev.filter(e => e.kind === 'drownStorm'), pass = ev.filter(e => e.kind === 'passStorm'), white = ev.filter(e => e.kind === 'whiteout');
    const bursts = ev.filter(e => e.kind === 'cloudburst'), floodYear = ev.find(e => e.kind === 'floodYear');
    const calm = drown.reduce((m, e) => Math.max(m, ss(-1.0, -0.6, abs - e.start) * ss(0.05, -0.1, abs - e.start)), 0);   // the sea holding its breath
    const dS = drown.reduce((m, e) => Math.max(m, e.s), 0), pS = pass.reduce((m, e) => Math.max(m, e.s), 0), wS = white.reduce((m, e) => Math.max(m, e.s), 0);
    const dFront = drown.length ? clamp01((abs - drown[0].start) / drown[0].len) : 0;   // the storm rolls in off the Western Deep, west to east
    // Arc's storms: storm after storm circling Lastlight — they keep no season (world/03 > Arc's Storms)
    const arc = [0, 1, 2].map(i => {
      const life = 0.42, ph = abs / life + i / 3, k = fract(ph), n = Math.floor(ph);
      const a = abs * 2 * Math.PI / 0.36 + i * 2.1 + hash(n, i) * 3, r = 0.010 + 0.006 * hash(n, i, 3);
      return { x: LL.x + Math.cos(a) * r, y: LL.y + Math.sin(a) * r * 0.85, s: ss(0, 0.25, k) * ss(1, 0.7, k), rad: 0.011 + 0.006 * hash(n, i, 5) };
    });
    const off = [wdir[0] * wspeed * abs, wdir[1] * wspeed * abs];    // km the air has moved: cloud shapes ride on it
    const A = new Uint8Array(WX_N * WX_N * 4), B = new Uint8Array(WX_N * WX_N * 4);
    for (let j = 0; j < WX_N; j++) for (let i = 0; i < WX_N; i++) {
      const x = (i + 0.5) / WX_N, y = (j + 0.5) / WX_N, o = (j * WX_N + i) * R, p = (j * WX_N + i) * 4;
      let cover = 0, wet = 0, conv = 0, fog = 0, t = 0;
      for (let k = 0; k < R; k++) { const w = W[o + k]; if (w < 0.001) continue; const s = rs[k]; cover += w * s.cover; wet += w * s.wet; conv += w * s.conv; fog += w * s.fog; t += w * s.t; }
      // fronts: big slow patches riding the wind, so a region is never one flat colour of weather
      const fx = (x * 1000 - off[0]) / 260, fy = (y * 1000 - off[1]) / 260;
      const front = fbm2(fx, fy, 3) - 0.5;
      cover = clamp01(cover + front * 0.55); wet = clamp01(wet + front * 0.6);
      let low = cover, mid = clamp01(cover * 0.8 + front * 0.3 - 0.15), high = clamp01(0.25 + (fbm2(fx * 0.7 + 9, fy * 0.7, 8) - 0.5) * 1.2 + cover * 0.2);
      let tower = clamp01(conv * 1.4 * ss(0.45, 0.75, fbm2(x * 34 - off[0] / 40, y * 34 - off[1] / 40, 21)));
      let rain = wet * (0.35 + 0.65 * cover), ash = 0;
      const wDrown = W[o + 4] + (x < 0.35 ? W[o + 9] * ss(0.35, 0.05, x) : 0), wSpine = W[o + 3], wPale = W[o + 2], wAsh = W[o + 5], wBar = W[o + 0];
      // the Drownland storm: a day of dead calm, then wind and rain off the Western Deep for two to four days
      if (wDrown > 0.05) {
        const band = dS * ss(dFront * 0.45 - 0.25, dFront * 0.45 + 0.05, x) * wDrown;
        low = Math.max(low * (1 - calm * wDrown), band); mid = Math.max(mid * (1 - calm * wDrown), band * 0.9); rain = Math.max(rain * (1 - calm * wDrown), band); tower = Math.max(tower, band * 0.45 * ss(0.4, 0.7, fbm2(x * 20, y * 20 + abs, 5)));
        if (calm > 0) { high *= 1 - 0.7 * calm * wDrown; tower *= 1 - calm * wDrown; }
      }
      if (wSpine > 0.05 && pS > 0) { const b = pS * wSpine; low = Math.max(low, b); mid = Math.max(mid, b * 0.8); rain = Math.max(rain, b * 0.9); fog = Math.max(fog, b * 0.6); }
      if (wPale > 0.05 && wS > 0) { const b = wS * wPale * ss(0.35, 0.15, y); low = Math.max(low, b); rain = Math.max(rain, b * 0.8); fog = Math.max(fog, b); }
      // the Ash Season (Longdark to Thaw): the year's only rain drags the volcanoes' smoke down — grey ash falls like snow
      if (wAsh > 0.05) { const season = monthly([1, .8, .1, 0, 0, 0, 0, 0, 0, .1, .8, 1, 1], doy); ash = clamp01(wAsh * (0.25 + 0.75 * season * (0.4 + 0.6 * wet)) + wAsh * monthly([0, 0, 0, .1, .2, .5, .6, .4, .2, 0, 0, 0, 0], doy) * 0.5); }
      // the Barrens Cloudbursts: one black cloud out of a clear sky, a month's rain in an hour
      for (const e of bursts) { const dd = Math.hypot(x - e.x, (y - e.y) * 0.9); const b = e.s * wBar * ss(0.03, 0.008, dd); low = Math.max(low, b); tower = Math.max(tower, b); rain = Math.max(rain, b); }
      // Arc's storms over Lastlight
      for (const c of arc) { const dd = Math.hypot(x - c.x, y - c.y); const b = c.s * ss(c.rad * 1.6, c.rad * 0.4, dd); low = Math.max(low, b * 0.95); mid = Math.max(mid, b * 0.8); tower = Math.max(tower, b); rain = Math.max(rain, b); }
      // the Sink Fogs: cold air pools in the basin like milk in a bowl, thickest on autumn and winter mornings, and it can sit for days
      const sd = Math.hypot(x - SK.x, y - SK.y) / SK.r;
      if (sd < 1.4) { const sits = ss(0.55, 0.8, noise1(abs / 3.1, 66)); const f = ss(1.25, 0.75, sd) * clamp01(rs[6].fog * 1.3 + sits * monthly(CLIMATE[6].fog, doy)); fog = Math.max(fog, f); }
      A[p] = low * 255; A[p + 1] = mid * 255; A[p + 2] = high * 255; A[p + 3] = tower * 255;
      B[p] = clamp01(rain) * 255; B[p + 1] = clamp01((t + 40) / 85) * 255; B[p + 2] = clamp01(fog) * 255; B[p + 3] = ash * 255;
    }
    // tides: the ordinary high tides come every sixteen days with the Widow; on the Widow's Night both moons line up and
    // the sea floods whole villages — higher every year; and twice a day the tide comes and goes
    const wp = widowPhase(abs), ep = emberPhase(abs);
    const spring = (1 + Math.cos(4 * Math.PI * (wp - 0.5))) / 2;
    // (canon, 02 and 12: both moons full or dark on the same night, lined up with the sun: once every 144 days)
    const widowNight = widowNightOf(abs);
    const semi = 0.5 + 0.5 * Math.cos(2 * Math.PI * 2 * (abs * (1 - 1 / 32) - 0.3));   // two tides a lunar day, each day a little later
    const tide = (0.3 + 1.1 * spring + (3.2 + 0.03 * Math.max(0, d.year - 1300)) * widowNight) * (0.35 + 0.65 * semi);   // metres over the usual high water
    const floodBad = floodYear && floodYear.bad ? 1 : 0;
    return { A, B, abs, wind: wdir, windSpeed: wspeed, off, arc, tide, widowNight, flood: floodBad,
      events: { drown: dS, calm, pass: pS, whiteout: wS, bursts: bursts.filter(e => e.s > 0) }, hour, doy };
  }
  // the weather at one spot, from a state (for rain around the camera, fog you fly into, and the sounds)
  function at(st, x, y) {
    const fx = Math.min(WX_N - 1.001, Math.max(0, x * WX_N - 0.5)), fy = Math.min(WX_N - 1.001, Math.max(0, y * WX_N - 0.5));
    const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j;
    const s = (T, c) => { const g = (a, b) => T[((j + b) * WX_N + i + a) * 4 + c] / 255; return g(0, 0) * (1 - u) * (1 - v) + g(1, 0) * u * (1 - v) + g(0, 1) * (1 - u) * v + g(1, 1) * u * v; };
    return { low: s(st.A, 0), mid: s(st.A, 1), high: s(st.A, 2), tower: s(st.A, 3), rain: s(st.B, 0), tempC: s(st.B, 1) * 85 - 40, fog: s(st.B, 2), ash: s(st.B, 3) };
  }
  return { state, at, climateOf: (x, y) => { const i = Math.min(WX_N - 1, Math.floor(x * WX_N)), j = Math.min(WX_N - 1, Math.floor(y * WX_N)), o = (j * WX_N + i) * R; let best = 0; for (let k = 1; k < R; k++) if (W[o + k] > W[o + best]) best = k; return CLIMATE[best].name; } };
}
export { CLIMATE, eventsNear };
