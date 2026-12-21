/* Who is on the roads, rivers and seas of Marrow at a given moment.
   Everything here comes from the world files: the routes with their travel times, seasons and dangers (03),
   the places (04), the herds (09), the trade chains (13) and the present crises (14). Nothing is random at
   run time: one moment always shows the same travellers in the same places, so the map can be read like a record.
   Positions are in map space (0..1 across the 1,000 km map); travellers on a route also carry the route and how
   far along it they are, so the map can set them exactly on the road it draws. */
import { YEAR_DAYS, absDay, dayOfYear, dateOf, widowPhase, emberPhase } from './calendar.js';
import { eventsNear } from './weather.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function hash(a, b = 0, c = 0) { let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => (s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 >>> 0) / 4294967296; }
function noise1(x, seed) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return (hash(i, seed) * (1 - u) + hash(i + 1, seed) * u) * 2 - 1; }
const pick = (r, list) => list[Math.floor(r() * list.length) % list.length];
const count = (r, rate) => Math.floor(rate) + (r() < rate - Math.floor(rate) ? 1 : 0);

/* ---------------------------------------------------------------- the dates the present turns on */
export const DATES = {
  engines: absDay(1309, 0, 1),        // the Concord launches its first engine ship (14 > The Engine Race)
  rush: absDay(1311, 8, 1),           // the Lastlight Relic Rush, Rot 1311 (14)
  fever: absDay(1311, 9, 1),          // the Greywater Fever returns, Ashfall 1311 (12, 14)
  quarantine: absDay(1311, 11, 1),    // Saltmere shut, Deepcold 1311 (14 > The Greywater Fever)
  vellLine: absDay(1312, 2, 1),       // the Ironguard's line on the Vell, Seedfall 1312 (14 > The Vell line)
  stillness: absDay(1312, 10, 9),     // the present: what the world files describe as happening now
};

/* ---------------------------------------------------------------- time of day and the year's events */
// travellers on roads and rivers move by daylight (about the 6th to the 20th hour of 26) and camp at night
const MT = t => Math.floor(t) * 0.5 + clamp(t - Math.floor(t) - 0.25, 0, 0.5);
const MTinv = m => { const k = Math.floor(m / 0.5 + 1e-9), r = m - k * 0.5; return r < 1e-7 && k > 0 ? k - 1 + 0.75 : k + 0.25 + r; };
export const isDay = t => { const f = t - Math.floor(t); return f > 0.25 && f < 0.75; };
const month = abs => dateOf(abs).month;
const doyOf = abs => dateOf(abs).doy;
export const widowNight = abs => Math.exp(-Math.pow((widowPhase(abs) - 0.5) / 0.035, 2)) * Math.exp(-Math.pow((emberPhase(abs) - 0.5) / 0.08, 2));
const eventAt = (kind, t) => eventsNear(t).find(e => e.kind === kind && t >= e.start && t < e.start + e.len) || null;
// a hard winter (about one in five) shuts the Ice Gate from Ashfall to Bloom and sends Pale raiders over the Rime Wall (03 > The Rime Freeze)
export const hardWinter = y => y !== 1312 && hash(y * 53 + 5, 91) < 0.2;   // 1312's gate is still open on 9 Longdark (14), so it isn't hard
export function iceGateShut(abs) {
  const { year, doy } = dateOf(abs);
  if (doy >= dayOfYear(9, 1)) return hardWinter(year) || doy >= dayOfYear(10, 16);   // from mid-Longdark, or Ashfall in a hard year
  return doy <= (hardWinter(year - 1) ? dayOfYear(4, 32) : dayOfYear(3, 32));       // to the end of Greening, or of Bloom
}
const deadDaysAt = y => y * YEAR_DAYS + 384;

/* ---------------------------------------------------------------- the routes as the world files draw them */
function geometry(route) {
  const p = route.pts, cum = [0];
  for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const L = cum[cum.length - 1] || 1;
  const g = { route, L, fracAt: i => cum[i] / L,
    pointAt(f) {
      const d = clamp(f, 0, 1) * L; let i = 1; while (i < p.length - 1 && cum[i] < d) i++;
      const t = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1), a = p[i - 1], b = p[i];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])];
    },
    near([x, y]) {   // how far along the route a place lies
      let best = 0, bd = 1e9;
      for (let k = 0; k <= 400; k++) { const q = g.pointAt(k / 400), d = Math.hypot(q[0] - x, q[1] - y); if (d < bd) { bd = d; best = k / 400; } }
      return best;
    } };
  return g;
}

/* ---------------------------------------------------------------- one journey: legs, waits, and where it is */
// a leg runs from f0 to f1 along a route; `full` is how many days the whole route takes at that pace (from 03).
// Daylight legs count only the daylight half of each day. Holds are places a traveller may have to wait.
function where(tr, abs, holds) {
  let t = tr.depart;
  if (abs < t) return null;
  for (let li = 0; li < tr.legs.length; li++) {
    const leg = tr.legs[li], dir = Math.sign(leg.f1 - leg.f0) || 1, rate = leg.daylight ? 2 / leg.full : 1 / leg.full;
    const stops = (holds || []).filter(h => !leg.noHold && (h.f - leg.f0) * dir > 1e-6 && (leg.f1 - h.f) * dir > -1e-6 && (!h.dir || h.dir === dir))
      .sort((a, b) => (a.f - b.f) * dir);
    let f = leg.f0;
    for (const s of stops.concat([{ f: leg.f1, end: true }])) {
      const dm = Math.abs(s.f - f) / rate, arrive = leg.daylight ? MTinv(MT(t) + dm) : t + dm;
      if (abs < arrive) {
        const run = leg.daylight ? MT(abs) - MT(t) : abs - t;
        return { f: f + dir * rate * run, dir, leg: li, state: leg.daylight && !isDay(abs) ? 'camp' : 'moving', note: leg.note };
      }
      f = s.f; t = arrive;
      if (!s.end) { const free = s.wait(t); if (abs < free) return { f, dir, leg: li, state: 'wait', note: s.note }; t = free; }
    }
    if (leg.dwell) { if (abs < t + leg.dwell) return { f: leg.f1, dir, leg: li, state: 'dwell', note: leg.dwellNote || leg.note }; t += leg.dwell; }
  }
  return null;
}
// when a journey reaches a point (for gates and lines that decide what happens next)
function reachTime(depart, f0, f1, full, daylight) {
  const dm = Math.abs(f1 - f0) / (daylight ? 2 / full : 1 / full);
  return daylight ? MTinv(MT(depart) + dm) : depart + dm;
}

/* ---------------------------------------------------------------- the traffic of the known lands */
export function makeTraffic({ routes = [], pins = [], realm = null, rn = 0, heightAt = null } = {}) {
  const R = {};
  routes.forEach(r => { if (r.pts && r.pts.length > 1) R[r.name] = geometry(r); });
  const P = {};
  const FALLBACK = { Greyhallow: [0.385, 0.528], Lastlight: [0.641, 0.418], Vellmouth: [0.198, 0.552], Saltmere: [0.169, 0.470], Rimegate: [0.37, 0.236],
    Frosthold: [0.37, 0.15], Cinderhaven: [0.528, 0.892], 'The Gallows Field': [0.43, 0.60], 'The Crossroads of Seven Ruins': [0.585, 0.505], 'The Hot Wells': [0.795, 0.49],
    "Whale's Rest": [0.41, 0.078], Reedwake: [0.128, 0.505], 'The Coldhouse': [0.182, 0.566], Millcross: [0.302, 0.541], Mossbridge: [0.341, 0.338],
    'Sunken Varrow': [0.665, 0.445], 'The Drowned Bell': [0.171, 0.479], 'The Sink': [0.665, 0.395], Kretmouth: [0.615, 0.86] };
  Object.keys(FALLBACK).forEach(k => { const p = pins.find(q => q.name === k); P[k] = p ? [p.x, p.y] : FALLBACK[k]; });
  const cls = (x, y) => { if (!realm) return -1; const i = clamp(Math.floor(x * rn), 0, rn - 1), j = clamp(Math.floor(y * rn), 0, rn - 1); return realm[j * rn + i]; };
  const inRealm = (x, y, c) => { if (!realm) return true; const v = cls(x, y); return c === 'sea' ? v === 255 : v === c; };

  // fixed points along the routes, worked out from the routes and places themselves
  const KR = R["The King's Road"], VB = R['The Vell Barges'], CR = R['The Coast Road'], NR = R['The North Road'];
  const HS = R['The Hollow Sea Lane'], SR = R['The Salt Run'], PW = R["The Pilgrims' Way"], BT = R['The Barrens Track'];
  const F = {};
  if (KR) {   // the high pass: the highest ground on the King's Road
    let best = 0.5, bh = -1e9;
    if (heightAt) for (let k = 5; k < 95; k++) { const q = KR.pointAt(k / 100), h = heightAt(q[0], q[1]); if (h > bh) { bh = h; best = k / 100; } }
    F.pass = best; F.passHuts = { e: best - 0.015, w: best + 0.015 };
  }
  if (VB) { F.millcross = VB.near(P.Millcross); F.watchMouth = 0.95; F.watchLine = clamp(F.millcross - 0.08, 0.05, 0.9); }
  if (CR) { F.quarantine = 0.9; F.lastStretch = 0.86; }
  if (NR) { F.rimegate = NR.fracAt(2); F.mossbridge = NR.near(P.Mossbridge); }
  if (PW) F.gallows = PW.fracAt(1);
  if (SR) { F.drownedBell = SR.near(P['The Drowned Bell']); F.belowWatch = 0.97; }

  // places on routes where travellers have to stop and wait
  const HOLDS = {
    "The King's Road": F.pass != null ? [
      { f: F.passHuts.e, dir: 1, note: 'Waiting out a pass storm in the pass huts', wait: t => { const e = eventAt('passStorm', t); return e ? e.start + e.len : t; } },
      { f: F.passHuts.w, dir: -1, note: 'Waiting out a pass storm in the pass huts', wait: t => { const e = eventAt('passStorm', t); return e ? e.start + e.len : t; } }] : [],
    'The Coast Road': [{ f: F.lastStretch || 0.86, dir: 1, note: "Waiting for the Widow's Tide to go off the last stretch", wait: t => { let u = t; while (widowNight(u) > 0.3 && u < t + 2) u += 0.04; return u; } }],
  };

  /* ---- the spawners: each says who sets out on a given day, and how their journey goes */
  const S = [];
  const add = (id, route, fn) => { if (R[route]) S.push({ id, route, fn }); };
  const wintry = abs => [10, 11, 0].includes(month(abs));

  // the King's Road (03): Greyhallow over the Spine to Lastlight, 9 days by horse and 12 on foot; the passes close in pass storms
  add(1, "The King's Road", (d, r) => {
    const out = [], w = wintry(d) ? 0.5 : 1, rush = d >= DATES.rush;
    for (const dir of [1, -1]) {
      const east = dir === 1, f0 = east ? 0 : 1, f1 = east ? 1 : 0;
      for (let i = count(r, 1.4 * w); i--;) out.push({ kind: 'wagons', n: 3 + Math.floor(r() * 8), full: 12, f0, f1,
        title: east ? 'A wagon train bound for Lastlight' : 'A wagon train bound for Greyhallow',
        cargo: east ? pick(r, ['grain and salt meat for Lastlight, which buys nearly all its food', 'rope, lamps, picks and shoring timber for the digs', 'flour and beer at a third of Lastlight prices']) : pick(r, ['crates of leavings for the Greyhallow dealers', 'Seamstone for the engine shops', 'empty wagons and the drivers\' pay']) });
      for (let i = count(r, 0.9 * w); i--;) out.push({ kind: 'riders', n: 1 + Math.floor(r() * 4), full: 9, f0, f1, title: pick(r, ['Riders on the King\'s Road', 'A Crown courier and escort', 'A relic broker\'s riders']),
        cargo: pick(r, ['letters and broker contracts', 'the Crown\'s post', 'a sealed box no one will name']) });
      for (let i = count(r, 0.4 * w); i--;) out.push({ kind: 'coach', n: 1, full: 9, f0, f1, title: 'A coach on the King\'s Road', cargo: pick(r, ['passengers, mostly relic buyers', 'Lantern College scholars', 'a merchant family and their guards']) });
      for (let i = count(r, 0.6 * w); i--;) out.push({ kind: 'walkers', n: 2 + Math.floor(r() * 5), full: 12, f0, f1, title: 'Travellers on foot', cargo: 'what they can carry' });
      if (rush) for (let i = count(r, (east ? 3 : 1) * w); i--;) out.push({ kind: 'walkers', n: 4 + Math.floor(r() * 9), full: 12, f0, f1,
        title: east ? 'Relic hunters bound for the Sink' : 'Relic hunters coming back from the Sink',
        cargo: east ? 'picks, rope and borrowed money; the Lastlight Relic Rush has drawn thousands' : pick(r, ['a few leavings sewn into their coats', 'nothing; the Seam took two of them']) });
    }
    return out;
  });

  // the Vell Barges (03): down to Vellmouth in 4–5 days, about 11 back up; floods slow the climb; the Ironguard turns back every barge going upriver
  add(2, 'The Vell Barges', (d, r) => {
    const out = [], line = d >= DATES.vellLine, spring = [1, 2, 3].includes(month(d)), bad = (eventsNear(d).find(e => e.kind === 'floodYear' && d >= e.start && d < e.start + e.len) || {}).bad;
    const upFull = 11 * (spring ? (bad ? 3.2 : 2.2) : 1);
    for (let i = count(r, 2.6); i--;) out.push({ kind: 'barge', n: 1, full: 4.5, f0: 0, f1: 1, title: 'A barge going down the Vell',
      cargo: pick(r, ['engine parts and iron for the coast', 'Greyroot timber for the shipyards', 'passengers leaving the capital', 'cloth and tools for Vellmouth']) });
    const ups = [[1, 'from Vellmouth', ['salt and dried fish', 'Concord ashsteel bars', 'sea coal and tar']], [F.millcross, 'from Millcross', ['milled grain for Greyhallow\'s bridges', 'flour in sealed sacks']]];
    for (const [from, whence, cargoes] of ups) for (let i = count(r, line ? 0.8 : 2); i--;) {
      const tr = { kind: 'barge', n: 1, full: upFull, f0: from, f1: 0, title: 'A barge going up the Vell ' + whence, cargo: pick(r, cargoes) };
      if (line) {   // the first watched crossing it meets turns it back
        const post = from > F.watchMouth ? F.watchMouth : F.watchLine;
        tr.legs = [{ f0: from, f1: post, full: upFull, daylight: true }, { f0: post, f1: from, full: 4.5, daylight: true, note: 'Turned back by the Ironguard at the watched crossing' }];
        tr.turned = true;
      }
      out.push(tr);
    }
    if (spring) out.forEach(t => { if (t.f1 === 0) t.extra = bad ? 'The Vell has broken its banks this spring; the climb is a crawl' : 'Spring flood: the climb is slow and brown'; });
    return out;
  });

  // the Coast Road (03): Greyhallow to Saltmere, 6 days by coach and 9 on foot; mud in spring and the wet season; Saltmere is under quarantine
  add(3, 'The Coast Road', (d, r) => {
    const out = [], m = month(d), mud = [1, 2, 3, 5, 6, 7, 8].includes(m) ? 1.3 : 1, q = d >= DATES.quarantine;
    for (const dir of [1, -1]) {
      const west = dir === 1, f0 = west ? 0 : 1, f1 = west ? 1 : 0;
      if (q && !west) continue;   // no one leaves Saltmere
      for (let i = count(r, (q ? 0.7 : 1.2)); i--;) {
        const tr = { kind: 'wagons', n: 2 + Math.floor(r() * 5), full: 9 * mud, f0, f1, title: west ? 'Carts bound for Saltmere' : 'Carts bound for Greyhallow',
          cargo: west ? pick(r, ['grain, timber and medicine', 'salt barrels going back empty', 'flour and lamp oil']) : pick(r, ['salt, fish and pearls', 'smoked fish from Reedwake', 'saltreed baskets']) };
        if (q) { tr.legs = [{ f0: 0, f1: F.quarantine, full: 9 * mud, daylight: true, dwell: 0.3, dwellNote: 'Unloading at the quarantine post; Saltmere is shut' }, { f0: F.quarantine, f1: 0, full: 9 * mud, daylight: true, noHold: true, note: 'Going home from the quarantine post' }]; tr.title = 'Supply carts for the Saltmere quarantine'; }
        out.push(tr);
      }
      if (!q) for (let i = count(r, 0.5); i--;) out.push({ kind: 'coach', n: 1, full: 6 * mud, f0, f1, title: 'The Saltmere coach', cargo: 'passengers and post' });
    }
    if (d >= DATES.fever) {
      for (let i = count(r, 0.5); i--;) out.push({ kind: 'wagons', n: 1 + Math.floor(r() * 2), cold: true, full: 7, f0: 0, f1: 1, title: 'Wardens of the Cold with a coldbox cart',
        cargo: 'coldboxes and ice for the fever dead', legs: [{ f0: 0, f1: 1, full: 7, daylight: true, dwell: 1, dwellNote: 'Collecting the dead in Saltmere' }, { f0: 1, f1: 0, full: 7, daylight: true, noHold: true, note: 'Carrying cooled dead back to the Wardens' }] });
      for (let i = count(r, 0.25); i--;) out.push({ kind: 'wagons', n: 1, full: 7, f0: 0, f1: 1, title: 'A Blossom Sisters\' supply cart', cargo: 'food and bandages for the fever hospital, which has 300 beds and 412 sick',
        legs: [{ f0: 0, f1: 1, full: 7, daylight: true, dwell: 2, dwellNote: 'At the Saltmere fever hospital' }, { f0: 1, f1: 0, full: 7, daylight: true, noHold: true }] });
    }
    return out;
  });

  // the North Road (03): Greyhallow by Greyroot's edge to Rimegate and Frosthold, 12 days by horse in summer; the Ice Gate is shut half the year
  add(4, 'The North Road', (d, r) => {
    const out = [], slow = [8, 9].includes(month(d)) ? 1.3 : 1;
    const full = 16 * slow;
    for (const dir of [1, -1]) {
      const north = dir === 1;
      for (let i = count(r, iceGateShut(d) ? 0.5 : 1); i--;) {
        const f0 = north ? 0 : 1, gateAt = reachTime(d + 0.25, f0, F.rimegate, full, true), shut = iceGateShut(gateAt);
        if (!north && shut) continue;   // no one sets out from Frosthold to sit at a shut gate
        const tr = { kind: 'wagons', n: 2 + Math.floor(r() * 6), full, f0, f1: north ? (shut ? F.rimegate : 1) : 0,
          title: north ? (shut ? 'Supply wagons for the Rimegate garrison' : 'A wagon train bound for Frosthold') : 'Pale traders bound for Greyhallow',
          cargo: north ? (shut ? 'grain, oil and boots for the soldiers at the shut Ice Gate' : pick(r, ['grain and iron for the Pale, which buys both', 'grain to trade for whale oil'])) : pick(r, ['furs and whale oil', 'casks of whale oil from Whale\'s Rest', 'furs, bone and elk hides']) };
        if (north && shut) tr.extra = iceGateShut(d) ? 'The Ice Gate at Rimegate is shut; nothing goes north until it opens' : 'Going only as far as Rimegate: the Ice Gate will be shut before they get there';
        out.push(tr);
      }
      if (!iceGateShut(d)) for (let i = count(r, 0.4); i--;) out.push({ kind: 'riders', n: 1 + Math.floor(r() * 3), full: 12 * slow, f0: north ? 0 : 1, f1: north ? 1 : 0, title: 'Riders on the North Road', cargo: pick(r, ['the Crown\'s post for Frosthold', 'a clan envoy to the Pale Moot', 'fur buyers']) });
    }
    for (let i = count(r, 0.9); i--;) out.push({ kind: 'wagons', n: 2 + Math.floor(r() * 4), full, f0: F.mossbridge, f1: 0, title: 'Timber carts from Mossbridge', cargo: pick(r, ['tallied timber for the engine shops', 'bloodbirch under a cutting order']) });
    return out;
  });

  // the Hollow Sea Lane (03): Vellmouth round Ossland's south coast to Cinderhaven, 6 days under sail and 3 by engine ship
  add(5, 'The Hollow Sea Lane', (d, r) => {
    const out = [], y = dateOf(d).year, share = d < DATES.engines ? 0 : clamp(0.08 * (y - 1308), 0, 0.5), winter = wintry(d) ? 1.3 : 1;
    if (eventAt('drownStorm', d + 0.5)) return out;   // summer storms keep ships in port
    const ash = [10, 11, 0, 1].includes(month(d));
    for (const dir of [1, -1]) {
      const east = dir === 1;
      for (let i = count(r, 1.5); i--;) {
        if (!east && ash && r() < 0.3) continue;   // the worst ash days keep ships in Cinderhaven
        const eng = r() < share, f0 = east ? 0 : 1, f1 = east ? 1 : 0;
        out.push({ kind: eng ? 'engine' : 'sail', n: 1, full: eng ? 3 : 6 * winter, f0, f1, daylight: false,
          title: eng ? 'An Ash Concord engine ship' : east ? 'A merchant ship bound for Cinderhaven' : 'A merchant ship bound for Vellmouth',
          cargo: east ? pick(r, ['grain, timber and salt', 'Varric wool and leather', 'salt fish and lamp oil']) : pick(r, ['ashsteel bars', 'cloudy stillglass, the Concord\'s grade', 'sulfur from Kretmouth', 'ashsteel and engine fittings']) });
      }
    }
    return out;
  });

  // the Salt Run (03): Saltmere down the coast to Vellmouth, a day under sail; dangerous at the Widow's Tides; under quarantine, only the cooling boats run
  add(6, 'The Salt Run', (d, r) => {
    const out = [], q = d >= DATES.quarantine, widow = Math.max(widowNight(d + 0.3), widowNight(d + 0.8));
    if (!q) {
      if (widow > 0.15) return out;
      for (const dir of [1, -1]) for (let i = count(r, 2); i--;) out.push({ kind: 'boat', n: 1, full: 1, daylight: false, f0: dir === 1 ? 0 : 1, f1: dir === 1 ? 1 : 0, depart: 0.2 + r() * 0.3,
        title: 'A salt boat on the Salt Run', cargo: pick(r, ['salt from the Saltmere pans', 'fish and pearls', 'grain for Saltmere']) });
      return out;
    }
    // the cooling boats: they leave Saltmere with more dead than they deliver to the Wardens (14 > Saltmere's hospital)
    for (let i = count(r, 1.5); i--;) {
      const stop = r() < 0.4, dead = 6 + Math.floor(r() * 9), taken = stop ? 2 + Math.floor(r() * 4) : 0;
      const legs = stop ? [{ f0: 0, f1: F.drownedBell, full: 1, dwell: 0.12, dwellNote: 'Tied up below the Drowned Bell\'s trapdoor' }, { f0: F.drownedBell, f1: 1, full: 1 }] : [{ f0: 0, f1: 1, full: 1 }];
      legs.push({ f0: 1, f1: 1, full: 1, dwell: 0.2, dwellNote: 'Unloading the dead for the Coldhouse' }, { f0: 1, f1: 0, full: 1, note: 'Going back for more dead' });
      out.push({ kind: 'boat', n: 1, daylight: false, depart: 0.72 + r() * 0.1, legs, title: 'A Tide Court cooling boat', full: 1, f0: 0, f1: 1,
        cargo: `${dead} of the fever dead for the Wardens at the Coldhouse` + (stop ? `. ${taken} of them were taken off at the Drowned Bell and won't arrive` : ''), secret: stop });
    }
    // Edric Pike's night barges unload fever-country cargo below the watched crossings, and paid soldiers look away (14 > The Vell line)
    if (d >= DATES.vellLine && hash(Math.floor(d), 77) < 0.3) out.push({ kind: 'barge', n: 1, daylight: false, depart: 0.62, f0: 0.35, f1: F.belowWatch, full: 1.2,
      legs: [{ f0: 0.35, f1: F.belowWatch, full: 1.2, dwell: 0.12, dwellNote: 'Unloading in the dark below the watched crossings' }, { f0: F.belowWatch, f1: 0.35, full: 1.2 }],
      title: 'One of Edric Pike\'s night barges', cargo: 'Drownlands cargo, landed past the Ironguard for a price. No one aboard knows the fever rides in its bilge water', secret: true });
    return out;
  });

  // the Pilgrims' Way (03): Greyhallow to the Gallows Field (2 days by horse) and the Crossroads (6); busiest at the Dead Days
  add(7, "The Pilgrims' Way", (d, r) => {
    const out = [], y = Math.floor(d / YEAR_DAYS), toDead = deadDaysAt(y) - d, after = d - deadDaysAt(y - 1) - 4;
    const peak = toDead > 0 && toDead < 12 ? Math.exp(-Math.pow((toDead - 4) / 3.2, 2)) : 0, back = after >= 0 && after < 10 ? Math.exp(-Math.pow((after - 1.5) / 2.5, 2)) : 0;
    for (let i = count(r, 0.5 + 9 * peak); i--;) {
      const far = r() < 0.3;
      out.push({ kind: 'walkers', n: 5 + Math.floor(r() * (peak > 0.3 ? 30 : 8)), full: 9, f0: 0, f1: far ? 1 : F.gallows,
        title: far ? 'Pilgrims and gamblers bound for the Crossroads of Seven Ruins' : 'Pilgrims bound for the Gallows Field', cargo: peak > 0.3 ? 'offerings for the Dead Days, and a few thieves among them' : 'offerings and bread' });
    }
    for (let i = count(r, 0.3 + 8 * back); i--;) { const far = r() < 0.3; out.push({ kind: 'walkers', n: 5 + Math.floor(r() * 20), full: 9, f0: far ? 1 : F.gallows, f1: 0, title: 'Pilgrims going home from the Dead Days', cargo: 'empty hands' }); }
    for (let i = count(r, 0.2); i--;) out.push({ kind: 'riders', n: 2 + Math.floor(r() * 3), full: 6, f0: 0, f1: 1, title: 'Gamblers riding for the Crossroads', cargo: 'dice, coin and a guard' });
    return out;
  });

  // the Barrens Track (03): Lastlight across the Warm Barrens to the Hot Wells, about 8 days on foot; summer is deadly hot
  add(8, 'The Barrens Track', (d, r) => {
    const out = [], summer = [5, 6, 7].includes(month(d)) ? 0.3 : 1;
    for (const dir of [1, -1]) {
      const east = dir === 1, f0 = east ? 0 : 1, f1 = east ? 1 : 0;
      for (let i = count(r, 0.7 * summer); i--;) out.push({ kind: 'walkers', n: 3 + Math.floor(r() * 6), full: 8, f0, f1,
        title: east ? pick(r, ['A Hollowborn guide with a relic crew', 'Smugglers carrying food to the camps']) : pick(r, ['Hollowborn bringing Seamstone to Lastlight', 'A relic crew coming back from the Seams']),
        cargo: east ? pick(r, ['water, rope and a map that may already be wrong', 'grain and dried fruit for Nine Carts']) : pick(r, ['Seamstone and leavings to sell in Lastlight', 'two sick men with Seamrot']) });
    }
    for (let i = count(r, 0.12 * summer); i--;) out.push({ kind: 'soldiers', n: 4 + Math.floor(r() * 4), full: 9, f0: 0, f1: 1, banner: 'varrow',
      title: 'Ironguard escorting exiles into the Barrens', cargo: 'Varrow\'s exiles, walking out to where the Crown sends them',
      legs: [{ f0: 0, f1: 0.45, full: 9, daylight: true, dwell: 0.2, dwellNote: 'Leaving the exiles at the edge of the Barrens' }, { f0: 0.45, f1: 0, full: 9, daylight: true }] });
    return out;
  });

  // the Lantern College's Warm Barrens Expedition (14) is gathering at Lastlight and hiring guides. When it sets out, if it
  // does, is for the living world to decide once time runs: the map never schedules what hasn't happened yet
  const expedition = BT ? { id: 'expedition', kind: 'wagons', n: 9, route: 'The Barrens Track', f: 0.012, dir: 1, moving: false, state: 'dwell',
    title: 'The Lantern College\'s Warm Barrens Expedition', cargo: 'Orlen Thace\'s scholars of the Ledger and Ember Schools and their instruments',
    note: 'Gathering at Lastlight and hiring Hollowborn guides; planned to set out for the Hot Wells in Thaw 1313', named: true, ref: { section: '14', name: 'The Warm Barrens Expedition' } } : null;

  /* ---- travellers that keep to a country rather than a road: patrols, war-bands, herds, fleets */
  function roam(base, r, period, seed, t, c, home = base) {   // wander round a base, never leaving its own kind of country
    for (const k of [1, 0.6, 0.3, 0]) {
      const x = base[0] + r * k * noise1(t / period, seed), y = base[1] + r * k * noise1(t / period, seed + 17);
      if (inRealm(x, y, c)) return [x, y];
    }
    return home === base ? base : roam(home, r, period, seed, t, c);
  }
  const headingOf = (fn, t) => { const a = fn(t), b = fn(t + 0.02); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  // points of a kind of country, chosen once: herds and patrols start somewhere true to the realm raster
  function homes(c, box, n, seed) {
    const out = [], r = rng(seed);
    for (let k = 0; out.length < n && k < n * 60; k++) { const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]); if (inRealm(x, y, c)) out.push([x, y]); }
    while (out.length < n) out.push([(box[0] + box[2]) / 2, (box[1] + box[3]) / 2]);
    return out;
  }
  const elkHomes = homes(2, [0.24, 0.05, 0.56, 0.21], 12, 501), hornWild = homes(3, [0.44, 0.15, 0.6, 0.6], 6, 502), hornFlock = homes(0, [0.68, 0.32, 0.9, 0.6], 5, 503);
  const fishHomes = homes('sea', [0.03, 0.36, 0.14, 0.58], 8, 504), whaleHomes = homes('sea', [0.24, 0.0, 0.6, 0.045], 5, 505);
  const wardenHomes = homes(4, [0.1, 0.4, 0.2, 0.52], 4, 506);

  function wanderers(abs) {
    const out = [], m = month(abs), y = dateOf(abs).year, day = isDay(abs);
    const summer = m >= 4 && m <= 7, whiteout = eventAt('whiteout', abs);
    // Pale elk: about 200,000 in clan herds; summer on the coastal lichen, winter in sheltered grazing; whiteouts pin them down (09 > Pale Elk)
    elkHomes.forEach((h, i) => {
      const base = [h[0], h[1] + (summer ? -0.025 : 0.02)], fn = t => roam(base, 0.03, whiteout ? 400 : 9, 600 + i, t, 2, h);
      out.push({ id: 'elk' + i, kind: 'elk', n: 26, x: fn(abs)[0], y: fn(abs)[1], hdg: headingOf(fn, abs), spread: whiteout ? 0.004 : 0.009, moving: !whiteout,
        title: 'A Pale elk herd', cargo: `About ${1000 + Math.floor(hash(i, 3) * 900)} head belonging to one clan; a clan's wealth is counted in elk`, extra: whiteout ? 'Packed tight in a whiteout; the weak ones are starving' : '', ref: { section: '09', name: 'Pale Elk' } });
    });
    // greyhorn: wild herds on the Spine's slopes, Hollowborn flocks driven across the Barrens to water (09 > Greyhorn)
    hornWild.forEach((h, i) => { const fn = t => roam(h, 0.025, 6, 700 + i, t, 3); const p = fn(abs);
      out.push({ id: 'hw' + i, kind: 'greyhorn', n: 18, x: p[0], y: p[1], hdg: headingOf(fn, abs), spread: 0.006, moving: true, title: 'A wild greyhorn herd', cargo: 'A lead nanny who remembers the herd\'s routes and water for years', ref: { section: '09', name: 'Greyhorn' } }); });
    hornFlock.forEach((h, i) => { const fn = t => roam(h, 0.04, 5, 720 + i, t, 0); const p = fn(abs);
      out.push({ id: 'hf' + i, kind: 'greyhorn', n: 14, herders: 2, x: p[0], y: p[1], hdg: headingOf(fn, abs), spread: 0.005, moving: day, title: 'A Hollowborn family and its flock', cargo: 'The family follows its greyhorn to water, not its elders', ref: { section: '09', name: 'Greyhorn' } }); });
    // rimewhales feed along the ice edge in summer; whalers from Whale's Rest follow them until the ice closes (03 > The Rime Freeze)
    if (m >= 4 && m <= 8) {
      whaleHomes.forEach((h, i) => { const fn = t => roam(h, 0.03, 4, 800 + i, t, 'sea'); const p = fn(abs);
        out.push({ id: 'wh' + i, kind: 'whales', n: 4 + (i % 3), x: p[0], y: p[1], hdg: headingOf(fn, abs), spread: 0.004, moving: true, title: 'A rimewhale pod', cargo: 'Feeding along the ice edge', ref: { section: '09', name: 'Rimewhales' } }); });
      for (let i = 0; i < 3; i++) { const fn = t => roam([P["Whale's Rest"][0] + 0.02 * (i - 1), P["Whale's Rest"][1] - 0.02], 0.028, 1.5, 820 + i, t, 'sea'); const p = fn(abs);
        if (day) out.push({ id: 'whaler' + i, kind: 'boat', n: 1, x: p[0], y: p[1], hdg: headingOf(fn, abs), moving: true, title: 'A whaling boat out of Whale\'s Rest', cargo: 'Harpoons, line and a crew of eight', ref: { section: '04', name: "Whale's Rest" } }); }
    }
    // Drownlands fishing boats go out by day and come in at night; the fever has cut the catch to three-quarters; storms keep them in
    if (day && !eventAt('drownStorm', abs)) fishHomes.forEach((h, i) => { if (abs >= DATES.fever && i % 4 === 3) return; const fn = t => roam(h, 0.02, 1.2, 900 + i, t, 'sea'); const p = fn(abs);
      out.push({ id: 'fish' + i, kind: 'boat', n: 1, x: p[0], y: p[1], hdg: headingOf(fn, abs), moving: true, title: 'A Tidekin fishing boat', cargo: 'Nets and a day\'s catch for the Reedwake smokehouse', ref: { section: '04', name: 'Reedwake' } }); });
    // Varric and Concord warships watching each other along the Hollow Sea Lane (03)
    if (HS) [[0.35, 'varrow'], [0.5, 'concord'], [0.62, 'varrow'], [0.78, 'concord']].forEach(([f, side], i) => {
      const c = HS.pointAt(f), fn = t => roam([c[0], c[1] + 0.012], 0.03, 2.5, 950 + i, t, 'sea'); const p = fn(abs);
      out.push({ id: 'war' + i, kind: 'warship', banner: side, n: 1, x: p[0], y: p[1], hdg: headingOf(fn, abs), moving: true,
        title: side === 'varrow' ? 'A Varric warship' : 'An Ash Concord warship', cargo: side === 'varrow' ? 'Watching the Concord\'s ships on the lane' : 'Watching the Varric ships on the lane', ref: { section: '03', name: 'The Hollow Sea Lane' } });
    });
    if (abs >= DATES.fever) {
      // the Wardens hunting the Warm Hand through the fever pits, and Hesper Coldwell after Mother Cindral (14)
      wardenHomes.forEach((h, i) => { const fn = t => roam(h, 0.03, 3, 1000 + i, t, 4); const p = fn(abs);
        out.push({ id: 'warden' + i, kind: 'soldiers', banner: 'wardens', n: i === 0 ? 7 : 5, x: p[0], y: p[1], hdg: headingOf(fn, abs), moving: day, spread: 0.0015,
          title: i === 0 ? 'Hesper Coldwell and her Wardens' : 'A Warden patrol', cargo: i === 0 ? 'Hunting Mother Cindral through the fever pits' : 'Finding the dead before the Warm Hand does', named: i === 0, ref: i === 0 ? { section: '08', name: 'Hesper Coldwell' } : { section: '07', name: 'The Wardens of the Cold' } }); });
      if (!day) for (let i = 0; i < 2; i++) { const fn = t => roam(wardenHomes[(i + 1) % wardenHomes.length], 0.035, 2, 1100 + i, t, 4); const p = fn(abs);
        out.push({ id: 'husks' + i, kind: 'husks', n: 8 + i * 5, x: p[0], y: p[1], hdg: headingOf(fn, abs), moving: true, spread: 0.002, title: 'Husks raised by the Warm Hand', cargo: 'Fever dead, warm and walking, moving between the Warm Hand\'s houses by night', secret: true, ref: { section: '07', name: 'The Warm Hand' } }); }
      // Tide Court quarantine boats off Saltmere
      if (abs >= DATES.quarantine) for (let i = 0; i < 2; i++) { const fn = t => roam([P.Saltmere[0] - 0.012, P.Saltmere[1] + 0.006 * i], 0.01, 0.8, 1150 + i, t, 'sea'); const p = fn(abs);
        out.push({ id: 'qb' + i, kind: 'boat', n: 1, x: p[0], y: p[1], hdg: headingOf(fn, abs), moving: true, title: 'A Tide Court quarantine boat', cargo: 'Keeping boats from leaving Saltmere', ref: { section: '04', name: 'Saltmere' } }); }
    }
    // the Ironguard's line on the Vell: river watches at the crossings and patrols between them (14 > The Vell line)
    if (abs >= DATES.vellLine && VB) {
      [F.watchMouth, F.watchLine].forEach((f, i) => out.push({ id: 'watch' + i, kind: 'soldiers', banner: 'varrow', n: 9, route: 'The Vell Barges', f, side: 1, moving: false, spread: 0.0012,
        title: 'An Ironguard river watch', cargo: 'One of the camps on the line; six thousand soldiers are assigned along the Vell, though never all at once', ref: { section: '14', name: 'The Greywater Fever' } }));
      for (let i = 0; i < 3; i++) { const ph = (abs / 3 + i / 3) % 1, f = F.watchLine + (F.watchMouth - F.watchLine) * (ph < 0.5 ? ph * 2 : 2 - ph * 2);
        out.push({ id: 'patrol' + i, kind: 'soldiers', banner: 'varrow', n: 4, route: 'The Vell Barges', f, dir: ph < 0.5 ? 1 : -1, side: -1, moving: day, spread: 0.0008, title: 'An Ironguard road patrol on the Vell', cargo: 'Walking the bank between the watched crossings', ref: { section: '14', name: 'The Greywater Fever' } }); }
    }
    // the Deep Clans fighting relic hunters who dig into their walls, and Sable Wren guiding diggers into Sunken Varrow (14)
    if (abs >= DATES.rush) {
      const sink = P['The Sink'];
      for (let i = 0; i < 3; i++) { const fn = t => { const a = i * 2.1 + noise1(t / 2, 1200 + i) * 1.2; return [sink[0] + Math.cos(a) * 0.026, sink[1] + Math.sin(a) * 0.026]; }; const p = fn(abs);
        out.push({ id: 'clan' + i, kind: 'soldiers', banner: 'clans', n: 6, x: p[0], y: p[1], hdg: headingOf(fn, abs), moving: true, spread: 0.0012, title: 'A Deep Clan war-band', cargo: 'Driving off brokers\' crews that dig into the clan walls', ref: { section: '07', name: 'The Deep Clans' } }); }
      for (let i = 0; i < 4; i++) { const a = 0.8 + i * 1.3, p = [sink[0] + Math.cos(a) * 0.022, sink[1] + Math.sin(a) * 0.022];
        out.push({ id: 'dig' + i, kind: 'walkers', n: 6 + i, x: p[0], y: p[1], hdg: a, moving: false, spread: 0.0015, title: 'A relic crew digging at the new Seam', cargo: 'Leavings out of the collapsed walls, and sometimes worse', ref: { section: '14', name: 'The Lastlight Relic Rush' } }); }
      { const ph = (abs / 4) % 1, k = ph < 0.5 ? ph * 2 : 2 - ph * 2, a = P.Lastlight, b = P['Sunken Varrow'];
        out.push({ id: 'sable', kind: 'walkers', n: 6, x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, hdg: Math.atan2((b[1] - a[1]) * (ph < 0.5 ? 1 : -1), (b[0] - a[0]) * (ph < 0.5 ? 1 : -1)), moving: day, spread: 0.0012,
          title: 'Sable Wren guiding diggers', cargo: 'Leading a crew down toward Sunken Varrow\'s upper streets', named: true, ref: { section: '08', name: 'Sable Wren' } }); }
    }
    // Pale raiders cross the Rime Wall in hard winters (14 > Active Wars and Conflicts)
    const winterYear = m >= 9 ? y : y - 1;
    if (hardWinter(winterYear) && (m === 11 || m === 0 || m === 12)) for (let i = 0; i < 3; i++) {
      const ph = ((abs - winterYear * YEAR_DAYS) / 10 + i / 3) % 1, k = ph < 0.5 ? ph * 2 : 2 - ph * 2, x = 0.3 + i * 0.07, y0 = 0.205, y1 = 0.285;
      out.push({ id: 'raid' + i, kind: 'soldiers', banner: 'pale', n: 8, x, y: y0 + (y1 - y0) * k, hdg: ph < 0.5 ? Math.PI / 2 : -Math.PI / 2, moving: true, spread: 0.0016,
        title: 'Pale raiders over the Rime Wall', cargo: ph < 0.5 ? 'Coming south in a hard winter, when the stores run short' : 'Going home with what they took', ref: { section: '05', name: 'The Pale' } });
    }
    return out;
  }

  /* ---- who is on the routes now: every journey begun in the last few weeks that hasn't ended */
  const cache = new Map();
  function tripsOf(s, day) {
    const key = s.id * 100000 + day;
    if (cache.has(key)) return cache.get(key);
    const r = rng(s.id * 7919 + day * 104729), list = s.fn(day, r).map((t, k) => {
      t.id = `${s.id}-${day}-${k}`; t.route = s.route;
      t.depart = day + (t.depart != null ? t.depart : 0.26 + r() * 0.06);
      if (!t.legs) t.legs = [{ f0: t.f0, f1: t.f1, full: t.full, daylight: t.daylight !== false }];
      t.days = t.legs.reduce((a, l) => a + Math.abs(l.f1 - l.f0) * l.full + (l.dwell || 0), 0);
      t.endMax = t.depart + t.days + 7;   // past this it has surely arrived, whatever storms and tides held it
      return t;
    });
    if (cache.size > 4000) cache.clear();
    cache.set(key, list); return list;
  }
  const WINDOW = 34;   // the slowest journey: an upriver barge in a bad flood, or a pass storm on top of a long road
  function at(abs) {
    const out = [], d0 = Math.floor(abs);
    for (const s of S) for (let day = d0 - WINDOW; day <= d0; day++) for (const t of tripsOf(s, day)) {
      if (abs > t.endMax || abs < t.depart) continue;
      const w = where(t, abs, HOLDS[t.route]); if (!w) continue;
      const g = R[t.route], p = g.pointAt(w.f);
      out.push({ ...t, f: w.f, dir: w.dir, x: p[0], y: p[1], hdg: w.dir > 0 ? p[2] : p[2] + Math.PI, moving: w.state === 'moving', camp: w.state === 'camp', state: w.state,
        note: w.note || t.extra || '', dayNo: Math.floor(abs - t.depart) + 1 });
    }
    if (expedition && abs >= DATES.stillness) { const p = BT.pointAt(expedition.f); out.push({ ...expedition, x: p[0], y: p[1], hdg: p[2] }); }
    wanderers(abs).forEach(t => {
      if (t.route && R[t.route]) { const p = R[t.route].pointAt(t.f); t.x = p[0]; t.y = p[1]; t.hdg = (t.dir || 1) > 0 ? p[2] : p[2] + Math.PI; }
      out.push(t);
    });
    return out;
  }

  // what the card says about a traveller
  function describe(t) {
    const g = t.route && R[t.route], lines = [];
    if (t.cargo) lines.push(['Carrying', t.cargo]);
    if (g && t.legs) {
      lines.push(['On', g.route.name + (t.days ? ` · day ${Math.min(t.dayNo, Math.ceil(t.days))} of about ${Math.ceil(t.days)}` : '')]);
    }
    const now = t.state === 'camp' ? 'Camped for the night' : t.state === 'wait' || t.state === 'dwell' ? t.note : t.note || (t.moving ? '' : 'Stopped');
    if (now) lines.push(['Now', now]);
    if (g && g.route.dangers && g.route.dangers !== '—') lines.push(['Dangers', g.route.dangers]);
    return lines;
  }

  return { at, describe, holds: HOLDS, fixed: F, routes: R, wanderers };
}
