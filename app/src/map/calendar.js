/* Marrow's calendar and sky, from canon (02 > Time, 12 > Calendar):
   a 26-hour day; a 388-day year of twelve 32-day months and four Dead Days; years counted AV.
   The Widow waxes and wanes every 32 days, the Ember every 9. Both are full or dark together every 144 days
   (the Widow's Tides); the next falls on 16 Deepcold 1312 AV. The known lands lie about 40° north, and the
   seasons come from the world's tilt, "like ours". */
export const MONTHS = ['Frostwake', 'Thaw', 'Seedfall', 'Greening', 'Bloom', 'Highsun', 'Ember', 'Harvest', 'Rot', 'Ashfall', 'Longdark', 'Deepcold'];
export const YEAR_DAYS = 388, DAY_HOURS = 26, LAT = 40 * Math.PI / 180, TILT = 23.4 * Math.PI / 180;
export const STILLNESS = { year: 1312, month: 10, day: 9, hour: 13 };   // 9 Longdark 1312 AV, midday

export const dayOfYear = (month, day) => (month >= 12 ? 384 : month * 32) + day - 1;
export const absDay = (year, month, day) => year * YEAR_DAYS + dayOfYear(month, day);
export function dateOf(abs) {
  const d = Math.floor(abs), year = Math.floor(d / YEAR_DAYS), doy = d - year * YEAR_DAYS;
  const month = doy >= 384 ? 12 : Math.floor(doy / 32), day = month === 12 ? doy - 383 : doy % 32 + 1;
  const hour = (abs - d) * DAY_HOURS;
  return { year, month, day, doy, hour, monthName: month === 12 ? 'the Dead Days' : MONTHS[month] };
}
export function dateText(abs) {
  const t = dateOf(abs), h = Math.floor(t.hour), m = Math.floor((t.hour - h) * 60);
  const day = t.month === 12 ? `Dead Day ${t.day}` : `${t.day} ${t.monthName}`;
  return `${day}, ${t.year} AV · ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
export const stillnessAbs = () => absDay(STILLNESS.year, STILLNESS.month, STILLNESS.day) + STILLNESS.hour / DAY_HOURS;

// moon phases: 0 = dark, 0.5 = full. Both full at midnight on the night of 16 Deepcold 1312 AV (the Widow's Night); with whole-day cycles every full moon falls at midnight and every new moon at noon
const TIDE_NIGHT = absDay(1312, 11, 16) + 1.0;   // midnight at the end of 16 Deepcold: both moons full high in the sky
const frac = v => v - Math.floor(v);
export const widowPhase = abs => frac(0.5 + (abs - TIDE_NIGHT) / 32);
export const emberPhase = abs => frac(0.5 + (abs - TIDE_NIGHT) / 9);
// the Widow's Night (canon, 02 and 12): both moons full or dark on the same night, lined up with the sun, once every
// 144 days (the Widow is full or dark every 16, the Ember every 4.5: they meet at the same midnight every 144). 1 at
// that midnight, fading over the night either side; 0 on every other night, even when the two come close but a
// half-day apart
export const widowNightOf = abs => { const k = Math.round((abs - TIDE_NIGHT) / 144); return Math.exp(-Math.pow((abs - TIDE_NIGHT - 144 * k) / 0.6, 2)); };

// a direction in the sky, in map space: x east, y up, z south
function skyDir(hourAngle, dec, out, lat = LAT) {
  const e = -Math.cos(dec) * Math.sin(hourAngle);
  const n = Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(hourAngle);
  const u = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(hourAngle);
  out = out || [0, 0, 0]; out[0] = e; out[1] = u; out[2] = -n; return out;
}
// the sky over the known lands, or (given a latitude and longitude in degrees) over anywhere else on Marrow:
// east of the known lands the sun comes up earlier, and south of the equator the seasons turn round
export function skyAt(abs, latDeg, lonDeg) {
  const t = frac(abs), doy = Math.floor(abs) - Math.floor(Math.floor(abs) / YEAR_DAYS) * YEAR_DAYS + t;
  const dec = TILT * Math.sin(2 * Math.PI * (doy - 79) / YEAR_DAYS);       // longest day mid-Highsun
  const lat = latDeg == null ? LAT : latDeg * Math.PI / 180;
  const H = 2 * Math.PI * (t + (lonDeg || 0) / 360 - 0.5);
  const wp = widowPhase(abs), ep = emberPhase(abs);
  return {
    sun: skyDir(H, dec, null, lat), widow: skyDir(H - 2 * Math.PI * wp, dec * 0.9 + 0.05, null, lat), ember: skyDir(H - 2 * Math.PI * ep, dec * 0.6 - 0.08, null, lat),
    widowPhase: wp, emberPhase: ep, doy,
  };
}

/* What the land looks like through the year, as smooth values the map's shaders use.
   Keyed to the middle of each month (and the Dead Days), from the canon seasons and weather in 03. */
const KEYS = [
  //          snowLine leaf autumn fields(0 bare 1 sprouts 2 green 3 gold 4 stubble) lowSnow paleSnow flood packIce ashFall
  /*Frostwake*/[700, 0.0, 0.0, 0.0, 0.45, 1.0, 0.0, 1.0, 1.0],
  /*Thaw*/     [1200, 0.1, 0.0, 0.5, 0.12, 1.0, 0.75, 0.95, 0.6],
  /*Seedfall*/ [1700, 0.45, 0.0, 1.0, 0.0, 0.65, 1.0, 0.8, 0.0],
  /*Greening*/ [2300, 0.85, 0.0, 1.5, 0.0, 0.35, 0.65, 0.55, 0.0],
  /*Bloom*/    [2900, 1.0, 0.0, 2.0, 0.0, 0.12, 0.1, 0.3, 0.0],
  /*Highsun*/  [3600, 1.0, 0.0, 2.6, 0.0, 0.0, 0.0, 0.0, 0.0],
  /*Ember*/    [3900, 1.0, 0.05, 3.0, 0.0, 0.0, 0.0, 0.0, 0.0],
  /*Harvest*/  [3600, 0.95, 0.3, 3.6, 0.0, 0.08, 0.0, 0.0, 0.0],
  /*Rot*/      [2800, 0.75, 0.8, 4.0, 0.0, 0.4, 0.0, 0.35, 0.0],
  /*Ashfall*/  [2000, 0.4, 1.0, 4.3, 0.05, 0.8, 0.0, 0.6, 0.15],
  /*Longdark*/ [1200, 0.08, 0.45, 4.6, 0.3, 1.0, 0.0, 0.85, 0.9],
  /*Deepcold*/ [650, 0.0, 0.1, 4.9, 0.55, 1.0, 0.0, 1.0, 1.0],
  /*Dead Days*/[600, 0.0, 0.0, 0.0, 0.6, 1.0, 0.0, 1.0, 1.0],
];
const CENTRES = KEYS.map((_, i) => i < 12 ? i * 32 + 16 : 386);
export function seasonAt(doy) {
  let i = CENTRES.length - 1;
  for (let k = 0; k < CENTRES.length; k++) if (doy >= CENTRES[k]) i = k;
  const j = (i + 1) % CENTRES.length;
  let span = CENTRES[j] - CENTRES[i]; if (span <= 0) span += YEAR_DAYS;
  let d = doy - CENTRES[i]; if (d < 0) d += YEAR_DAYS;
  const s = Math.min(1, d / span), k = s * s * (3 - 2 * s), a = KEYS[i], b = KEYS[j];
  const v = a.map((x, n) => {
    let dv = b[n] - x;
    if (n === 3) { if (dv < -2.5) dv += 5; return (x + dv * k) % 5; }   // the fields go round: bare, green, gold, stubble, bare
    return x + dv * k;
  });
  return { snowLine: v[0], leaf: v[1], autumn: v[2], fields: v[3], lowSnow: v[4], paleSnow: v[5], flood: v[6], packIce: v[7], ash: v[8] };
}
export const SEASON_PREVIEW = { spring: dayOfYear(2, 16), summer: dayOfYear(5, 16), autumn: dayOfYear(8, 16), winter: dayOfYear(11, 8) };
