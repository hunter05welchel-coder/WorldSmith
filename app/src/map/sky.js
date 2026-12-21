/* Marrow's sky, worked out the way the real sky is: one sun, the Widow and the Ember on tilted orbits whose nodes
   slowly turn, the stars fixed on a celestial sphere that wheels once a sidereal day, and eclipses wherever the
   geometry makes them. Canon: 02 > Sky and Celestial Bodies. Units: angles in radians, distances in Marrow radii.

   Frames:
   - equatorial: x toward the spring equinox, z toward the north celestial pole (y completes it)
   - planet-fixed (the globe view): +y the north pole, +z the meridian of the known lands, +x 90° east of it
   - local (the 3D map): x east, y up, z south, for an observer standing on the surface */
import { YEAR_DAYS, LAT, TILT, widowPhase, emberPhase } from './calendar.js';

const TAU = Math.PI * 2, D = Math.PI / 180;
const frac = v => v - Math.floor(v);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// canon numbers (02 > The sky in numbers)
export const SKY = {
  obliquity: TILT,
  sunRadius: 0.267 * D,                       // the sun looks the size it does from Earth
  planetKm: 69911,
  widow: { synodic: 32, dist: 30.8, radius: 0.537, inc: 14 * D, nodeDays: 6800, node0: 155 * D, albedo: 0.32 },
  ember: { synodic: 9, dist: 13.7, radius: 0.0598, inc: 12 * D, nodeDays: 2100, node0: 300 * D, albedo: 0.14 },
  epoch: 1312 * YEAR_DAYS,
};
// the sidereal period follows from the observed (synodic) one and the year
SKY.widow.sidereal = 1 / (1 / SKY.widow.synodic + 1 / YEAR_DAYS);
SKY.ember.sidereal = 1 / (1 / SKY.ember.synodic + 1 / YEAR_DAYS);

/* ---------------------------------------------------------------- vectors */
const v = (x = 0, y = 0, z = 0) => [x, y, z];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const len = a => Math.hypot(a[0], a[1], a[2]);
const norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const scale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
export const dirOfLatLon = (lat, lon) => [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];

// ecliptic longitude and latitude to an equatorial unit vector
function eclToEq(lam, beta) {
  const e = SKY.obliquity, cb = Math.cos(beta), x = cb * Math.cos(lam), y = cb * Math.sin(lam), z = Math.sin(beta);
  return [x, y * Math.cos(e) - z * Math.sin(e), y * Math.sin(e) + z * Math.cos(e)];
}
// equatorial vector to the planet-fixed frame, given the sidereal angle of the known lands' meridian
export function eqToFixed(q, gst) {
  const ra = Math.atan2(q[1], q[0]), r = Math.hypot(q[0], q[1]), lon = ra - gst;
  return [r * Math.sin(lon), q[2], r * Math.cos(lon)];
}
// the local frame at a point on the surface
export function localFrame(lat, lon) {
  const U = dirOfLatLon(lat, lon), N = [-Math.sin(lat) * Math.sin(lon), Math.cos(lat), -Math.sin(lat) * Math.cos(lon)], E = [Math.cos(lon), 0, -Math.sin(lon)];
  return { U, N, E, toLocal: a => [dot(a, E), dot(a, U), -dot(a, N)] };
}

/* ---------------------------------------------------------------- where everything is */
export const sunLongitude = abs => { const doy = abs - Math.floor(abs / YEAR_DAYS) * YEAR_DAYS; return TAU * (doy - 79) / YEAR_DAYS; };   // spring equinox: day 79

// the sky's state at a moment, in the equatorial and planet-fixed frames (moons as positions, in Marrow radii)
export function celestial(abs) {
  const lamS = sunLongitude(abs), sunEq = eclToEq(lamS, 0);
  const raS = Math.atan2(sunEq[1], sunEq[0]);
  const gst = raS + TAU * (frac(abs) - 0.5);          // noon over the known lands at the middle of each day
  const moon = (m, phase) => {
    const lam = lamS + TAU * phase, node = m.node0 - TAU * (abs - SKY.epoch) / m.nodeDays;
    const beta = m.inc * Math.sin(lam - node);
    const eq = eclToEq(lam, beta);
    return { eq: scale(eq, m.dist), fixed: scale(eqToFixed(eq, gst), m.dist), lam, beta, node };
  };
  const wp = widowPhase(abs), ep = emberPhase(abs);
  return { gst, sunEq, sunFixed: eqToFixed(sunEq, gst), widow: moon(SKY.widow, wp), ember: moon(SKY.ember, ep), widowPhase: wp, emberPhase: ep, lamS };
}

/* ---------------------------------------------------------------- shadows and eclipses */
// how much of a disc of radius r is covered by a disc of radius R whose centre is d away (all angles), 0..1
export function discCover(r, R, d) {
  if (d >= r + R) return 0;
  if (d <= Math.abs(R - r)) return R >= r ? 1 : (R * R) / (r * r);
  const a = Math.acos(clamp((d * d + r * r - R * R) / (2 * d * r), -1, 1)), b = Math.acos(clamp((d * d + R * R - r * r) / (2 * d * R), -1, 1));
  const area = r * r * a + R * R * b - 0.5 * Math.sqrt(Math.max(0, (-d + r + R) * (d + r - R) * (d - r + R) * (d + r + R)));
  return clamp(area / (Math.PI * r * r), 0, 1);
}
// how deep a moon sits in Marrow's shadow: 0 in full sun, 1 wholly in the umbra (the penumbra counts partly)
export function moonShadow(pos, radius, sunDir) {
  const along = -dot(pos, sunDir);
  if (along <= 0) return 0;
  const p = len(sub(pos, scale(sunDir, -along)));             // distance from the shadow's axis
  const ru = 1 - along * SKY.sunRadius, rp = 1 + along * SKY.sunRadius;
  if (p >= rp + radius) return 0;
  const umbra = clamp((ru + radius - p) / (2 * radius), 0, 1);
  const pen = clamp((rp + radius - p) / (rp - ru + 2 * radius), 0, 1);
  return clamp(umbra * 0.85 + pen * 0.15, 0, 1);
}

/* ---------------------------------------------------------------- the sky from a place on the surface */
// directions are local (x east, y up, z south); the moons are seen from where you stand, not from the planet's
// centre, which on a world this large shifts them by a degree or more (and decides where an eclipse is seen)
export function skyAt(abs, latDeg, lonDeg) {
  const lat = latDeg == null ? LAT : latDeg * D, lon = lonDeg == null ? 0 : lonDeg * D;
  const c = celestial(abs), F = localFrame(lat, lon), O = F.U;
  const sunL = F.toLocal(c.sunFixed);
  const topo = m => { const rel = sub(m.fixed, O), d = len(rel); return { dir: F.toLocal(scale(rel, 1 / d)), dist: d }; };
  const W = topo(c.widow), E = topo(c.ember);
  const wr = Math.asin(SKY.widow.radius / W.dist), er = Math.asin(SKY.ember.radius / E.dist), sr = SKY.sunRadius;
  const ang = (a, b) => Math.acos(clamp(dot(a, b), -1, 1));
  // the sun hidden by a moon: the Widow can cover it whole for hours; the Ember is about the sun's size, so it
  // covers it exactly when it passes high overhead and leaves a ring of fire when it passes lower
  const sunByWidow = discCover(sr, wr, ang(sunL, W.dir)), sunByEmber = discCover(sr, er, ang(sunL, E.dir));
  const sunVisible = clamp(1 - sunByWidow - sunByEmber * (1 - sunByWidow), 0, 1);
  // the Ember (the nearer moon) passing across the face of the Widow: "the Widow swallows the Ember"
  const emberOnWidow = W.dist > E.dist ? discCover(er, wr, ang(E.dir, W.dir)) : 0;
  const sd = norm(c.sunFixed);
  const widowShadow = moonShadow(c.widow.fixed, SKY.widow.radius, sd), emberShadow = moonShadow(c.ember.fixed, SKY.ember.radius, sd);
  // the stars: a matrix taking equatorial directions to local ones (columns: where the equatorial x, y, z axes point)
  const ax = q => F.toLocal(eqToFixed(q, c.gst));
  const starRot = [ax([1, 0, 0]), ax([0, 1, 0]), ax([0, 0, 1])];
  const doy = abs - Math.floor(abs / YEAR_DAYS) * YEAR_DAYS;
  return {
    sun: sunL, widow: W.dir, ember: E.dir, widowDist: W.dist, emberDist: E.dist, widowRadius: wr, emberRadius: er, sunRadius: sr,
    widowPhase: c.widowPhase, emberPhase: c.emberPhase, doy, gst: c.gst,
    sunVisible, sunByWidow, sunByEmber, emberOnWidow, widowShadow, emberShadow, starRot,
    widowFixed: c.widow.fixed, emberFixed: c.ember.fixed, sunFixed: sd,
  };
}

/* ---------------------------------------------------------------- eclipse tables */
// every eclipse seen from a place between two moments: kind, the moment of greatest eclipse, and how deep it goes
export function findEclipses(from, to, latDeg, lonDeg, step = 1 / 260) {
  const kinds = [
    ['widow-sun', s => s.sunByWidow * (s.sun[1] > -0.01 ? 1 : 0)],
    ['ember-sun', s => s.sunByEmber * (s.sun[1] > -0.01 ? 1 : 0)],
    ['ember-on-widow', s => s.emberOnWidow * (s.widow[1] > -0.01 && s.sun[1] < 0.05 ? 1 : 0)],
    ['widow-dark', s => s.widowShadow * (s.widow[1] > -0.01 ? 1 : 0)],
    ['ember-dark', s => s.emberShadow * (s.ember[1] > -0.01 ? 1 : 0)],
  ];
  const out = [], open = {};
  for (let t = from; t <= to; t += step) {
    const s = skyAt(t, latDeg, lonDeg);
    for (const [k, f] of kinds) {
      const m = f(s);
      if (m > 0.02) { const e = open[k] || (open[k] = { kind: k, start: t, peak: t, mag: 0 }); if (m > e.mag) { e.mag = m; e.peak = t; } e.end = t; }
      else if (open[k]) { out.push(open[k]); delete open[k]; }
    }
  }
  Object.values(open).forEach(e => out.push(e));
  return out.sort((a, b) => a.peak - b.peak);
}

/* ---------------------------------------------------------------- the stars */
// a fixed catalogue: the same stars, in the same places, every time. Brighter stars are rarer; the faint ones crowd
// toward the band of the galaxy. Colours run from blue-white to deep orange, as real stars' do.
export const GALAXY = { pole: norm([-0.42, 0.38, 0.82]), centre: null };
GALAXY.centre = norm(sub([0.2, -0.9, 0.35], scale(GALAXY.pole, dot([0.2, -0.9, 0.35], GALAXY.pole))));
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 >>> 0) / 4294967296); }
export function starColour(bv) {   // B-V colour index to an RGB tint (via the star's temperature)
  const T = 4600 * (1 / (0.92 * bv + 1.7) + 1 / (0.92 * bv + 0.62)), t = T / 100;
  let r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332);
  let g = t <= 66 ? 99.47 * Math.log(t) - 161.1 : 288.1 * Math.pow(t - 60, -0.0755);
  let b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5 * Math.log(t - 10) - 305.0;
  return [clamp(r, 0, 255) / 255, clamp(g, 0, 255) / 255, clamp(b, 0, 255) / 255];
}
export function makeStars(n = 5200, seed = 1312) {
  const r = rng(seed), out = [];
  const mMin = -1.2, mMax = 6.4, k = 0.47, q = Math.pow(10, k * (mMin - mMax));
  while (out.length < n) {
    const m = mMax + Math.log10(r() * (1 - q) + q) / k;
    const z = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - z * z), d = [s * Math.cos(a), s * Math.sin(a), z];
    const b = Math.asin(clamp(dot(d, GALAXY.pole), -1, 1)), crowd = 1 + (0.4 + 2.2 * clamp(m / 6, 0, 1)) * Math.exp(-Math.pow(b / (13 * D), 2));
    if (r() * 3.6 > crowd) continue;
    const u = r(), bv = u < 0.1 ? -0.2 + r() * 0.2 : u < 0.45 ? r() * 0.5 : u < 0.85 ? 0.5 + r() * 0.7 : 1.2 + r() * 0.6;
    out.push({ d, mag: m, bv });
  }
  return out;
}

/* ---------------------------------------------------------------- the star patterns of the known lands (02 > Star patterns)
   Positions are right ascension (hours) and declination (degrees); magnitudes as astronomers write them. The
   Lantern rings the north pole and never sets from the known lands; the others rise and set with the seasons. */
export const CONSTELLATIONS = [
  { id: 'lantern', name: 'The Lantern', names: { Tidespeak: 'Tota o na Sowol', Ashtongue: 'Etin Karr' },
    stars: [[2.0, 77, 2.1], [6.5, 79, 2.6], [10.8, 76, 2.4], [15.5, 78, 2.2], [20.2, 80, 2.7], [1.0, 70, 3.3]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5]],
    lore: 'Five stars round the empty dark at the north pole. No star marks the pole itself: sailors, Hollowborn guides and Pale herders find north as the middle of the Lantern.' },
  { id: 'elk', name: 'The Old Elk', names: { 'Pale-speech': 'the Old Elk' },
    stars: [[4.4, 52, 1.6], [5.0, 48, 2.5], [5.6, 46, 2.3], [5.3, 40, 2.9], [6.1, 41, 3.0], [4.0, 58, 2.8], [3.7, 61, 3.1], [4.6, 61, 3.2]], lines: [[0, 1], [1, 2], [1, 3], [2, 4], [0, 5], [5, 6], [5, 7]],
    lore: 'High overhead on winter nights. The Pale clans say the Old Elk leads the herds through the dark months; when it stands lowest, the thaw is near.' },
  { id: 'anvil', name: 'The Anvil', names: { Ashtongue: 'Kemkak', Tidespeak: 'Tuyuti' },
    stars: [[9.2, 22, 1.9], [10.1, 23, 2.4], [10.0, 15, 2.6], [9.1, 14, 2.8], [9.6, 18.5, 3.4]], lines: [[0, 1], [1, 2], [2, 3], [3, 0]],
    lore: 'A square of four stars with a faint fifth in the middle. Ashkin smiths say the Great Forge sets it on the sky each spring.' },
  { id: 'net', name: 'The Net', names: { Tidespeak: 'Sonola', Ashtongue: 'Skegrash' },
    stars: [[3.0, 24.0, 2.9], [3.1, 24.6, 3.7], [2.93, 24.9, 3.9], [3.05, 23.4, 4.1], [3.15, 23.9, 4.3], [2.88, 23.6, 4.4], [3.2, 24.3, 4.6]], lines: [],
    lore: 'A tight knot of faint stars. Tidekin children are tested by how many of its stars they can count; seven is good eyes.' },
  { id: 'hook', name: 'The Hook', names: { Tidespeak: 'Nemuhi' },
    stars: [[16.4, -26, 1.1], [16.0, -21, 2.4], [16.8, -33, 2.5], [17.2, -38, 2.2], [17.6, -40, 2.0], [17.6, -36, 2.6], [15.7, -19, 3.0]], lines: [[6, 1], [1, 0], [0, 2], [2, 3], [3, 4], [4, 5]],
    lore: 'A curved line low over the southern sea on summer nights, with a red star at its bend. Fishers set their longlines when it rises at dusk.' },
  { id: 'crown', name: 'The Crown', names: { Ashtongue: 'Tubra' },
    stars: [[15.6, 27, 2.2], [15.4, 29, 3.4], [15.3, 31, 3.7], [15.8, 30, 3.6], [15.95, 27.5, 3.8], [15.55, 26.5, 4.0]], lines: [[2, 1], [1, 0], [0, 5], [5, 4], [4, 3]],
    lore: 'A small broken circle. Varric kings take their oath when it stands overhead; the Ashkin say it is a crown no one has won.' },
  { id: 'gallows', name: 'The Gallows', names: {},
    stars: [[20.7, 45, 1.3], [20.7, 34, 2.5], [20.7, 27, 2.9], [21.4, 45, 2.9], [22.0, 44, 3.5], [19.8, 45, 3.2]], lines: [[2, 1], [1, 0], [5, 0], [0, 3], [3, 4]],
    lore: 'A tall post with a crossbeam, setting in the west at dusk as the year ends. Pilgrims on the way to the Gallows Field walk under it at the Dead Days.' },
  { id: 'boat', name: 'The Boat', names: { Tidespeak: 'Uwi' },
    stars: [[7.6, 5, 0.4], [7.7, 2, 2.9], [8.2, -2, 3.1], [8.6, 3, 3.4], [8.0, 8, 3.2]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]],
    lore: 'A hull of stars led by the brightest star the known lands see. Tidekin boat clans each claim one of its stars as their own.' },
];
export const GALAXY_NAMES = { Varric: 'the Long Road', Tidespeak: 'Amara o na Wote', Ashtongue: 'Nurrin Ush', 'Pale-speech': "the Herd's Track" };
// the patterns' stars as unit vectors in the equatorial frame
export function constellationStars() {
  return CONSTELLATIONS.map(c => ({ ...c, pts: c.stars.map(([h, dec, mag]) => ({ d: [Math.cos(dec * D) * Math.cos(h * 15 * D), Math.cos(dec * D) * Math.sin(h * 15 * D), Math.sin(dec * D)], mag })) }));
}
