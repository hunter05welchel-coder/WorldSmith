// Marrow's sky follows the canon: the Widow about four times our Moon across, both moons full together at midnight on
// the Widow's Night, the sun's path through the seasons, eclipses only where the geometry allows, the same star
// catalogue every time, and the star patterns the peoples name.
const assert = require('assert');
let checks = 0;
function check(condition, message) { assert.ok(condition, message); checks++; }

(async () => {
  const S = await import('../app/src/map/sky.js');
  const { absDay } = await import('../app/src/map/calendar.js');
  const deg = r => r * 180 / Math.PI;
  const wn = absDay(1312, 11, 16) + 1.0;   // midnight at the end of 16 Deepcold 1312: the Widow's Night

  // sizes as seen from the known lands
  const k = S.skyAt(wn);
  check(Math.abs(deg(2 * k.widowRadius) - 2.0) < 0.25, `the Widow is about 2° across, four times our Moon (got ${deg(2 * k.widowRadius).toFixed(2)}°)`);
  check(deg(2 * k.emberRadius) > 0.4 && deg(2 * k.emberRadius) < 0.65, 'the Ember is about the size of the sun in the sky');
  check(k.emberDist < k.widowDist, 'the Ember (nine-day circuit) is the nearer moon, so it passes in front of the Widow');

  // the Widow's Night: both full, both high in the south at midnight, the sun far below
  check(Math.abs(k.widowPhase - 0.5) < 0.002 && Math.abs(k.emberPhase - 0.5) < 0.002, "both moons are full at midnight on the Widow's Night");
  check(k.widow[1] > 0.5 && k.widow[2] > 0, "the full Widow stands high in the southern sky that midnight");
  check(k.sun[1] < -0.5, 'the sun is far below the horizon at midnight');
  check(k.widowShadow === 0, "no eclipse darkens the Widow's Night of 1312");

  // the sun through the year at 40° north
  const noonAlt = abs => deg(Math.asin(S.skyAt(abs).sun[1]));
  const summer = Math.max(...Array.from({ length: 388 }, (_, d) => noonAlt(absDay(1313, 0, 1) + d + 0.5)));
  check(Math.abs(summer - (90 - 40 + 23.4)) < 0.6, `midsummer noon sun about 73° high (got ${summer.toFixed(1)}°)`);
  check(noonAlt(absDay(1313, 5, 16) + 0.5) > 0 && noonAlt(absDay(1313, 5, 16) + 0.0) < 0, 'day at noon, night at midnight');

  // eclipses: the Ember often darkens in Marrow's shadow; the Widow a few times a year; the Widow never covers the
  // sun over the known lands (a new Widow always stands over the far side of the world)
  const ev = S.findEclipses(absDay(1313, 0, 1), absDay(1317, 0, 1), 40, 0, 0.004);
  const n = kind => ev.filter(e => e.kind === kind).length;
  check(n('ember-dark') > 20 && n('ember-dark') < 80, `the Ember darkens many times in four years (got ${n('ember-dark')})`);
  check(n('widow-dark') >= 2 && n('widow-dark') < 20, `the Widow darkens now and then (got ${n('widow-dark')})`);
  check(n('widow-sun') === 0, 'the Widow never covers the sun over the known lands');
  check(ev.every(e => e.mag > 0 && e.mag <= 1 && e.start <= e.peak && e.peak <= e.end), 'every eclipse has a sensible start, peak and depth');
  const firstEmber = S.findEclipses(absDay(1312, 10, 9), absDay(1312, 10, 20), 40, 0, 0.002).find(e => e.kind === 'ember-dark');
  check(firstEmber && firstEmber.peak > absDay(1312, 10, 12) && firstEmber.peak < absDay(1312, 10, 13) + 0.1, 'the first sign after the Stillness: the Ember darkens on the night of 12 Longdark 1312');

  // the stars: the same catalogue every time, thousands of them, real colours
  const a = S.makeStars(), b = S.makeStars();
  check(a.length > 4000 && a.length === b.length && a.every((s, i) => s.d[0] === b[i].d[0] && s.mag === b[i].mag), 'the star catalogue is the same every time');
  check(a.filter(s => s.mag < 1.5).length < 40, 'only a few dozen stars are very bright');

  // the star patterns
  const ids = S.CONSTELLATIONS.map(c => c.id);
  check(['lantern', 'elk', 'anvil', 'net', 'hook', 'crown', 'gallows', 'boat'].every(id => ids.includes(id)), 'the eight star patterns are all there');
  check(S.CONSTELLATIONS.every(c => c.stars.length >= 3 && c.lines.every(([p, q]) => c.stars[p] && c.stars[q])), "each pattern's lines join its own stars");
  const lantern = S.CONSTELLATIONS.find(c => c.id === 'lantern');
  check(lantern.stars.every(([, dec]) => dec > 60 && dec < 89), 'the Lantern circles the pole with no pole star');
  check(Object.keys(S.GALAXY_NAMES).length >= 3, 'the galaxy band has its names');

  // fast enough for every frame
  const t0 = Date.now(); for (let i = 0; i < 2000; i++) S.skyAt(wn + i * 0.01); const ms = (Date.now() - t0) / 2000;
  check(ms < 0.5, `skyAt is fast (${ms.toFixed(3)} ms)`);

  console.log(`sky: ${checks} checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
