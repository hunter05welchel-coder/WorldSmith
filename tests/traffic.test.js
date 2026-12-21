// The map's travellers follow the world files: routes, seasons, the present crises, and the same moment always looks the same.
const assert = require('assert');
let checks = 0;
function check(condition, message) { assert.ok(condition, message); checks++; }

(async () => {
  const { makeTraffic, iceGateShut, hardWinter, DATES, widowNight } = await import('../app/src/map/traffic.js');
  const { absDay } = await import('../app/src/map/calendar.js');
  const P = s => s.split('·').map(q => q.split(',').map(Number).map(v => v / 100));
  const routes = [
    ["The King's Road", 'road', '38.5, 52.8 · 45, 50 · 52, 47 · 58.5, 50.5 · 64.1, 41.8', 'Rockfalls, cold, robbers preying on relic hunters'],
    ['The Vell Barges', 'river route', '38.5, 52.8 · 32, 54.2 · 26, 55 · 19.8, 55.2', 'The fever'],
    ['The Coast Road', 'road', '38.5, 52.8 · 30, 50 · 23, 48.5 · 16.9, 47.0', 'Fever villages'],
    ['The North Road', 'road', '38.5, 52.8 · 36, 40 · 37, 23.6 · 37.0, 15.0', 'Cold'],
    ['The Hollow Sea Lane', 'sea route', '19.8, 55.2 · 24, 66 · 36, 74 · 47, 82 · 52.8, 89.2', "The Gullet's whirlpools"],
    ['The Salt Run', 'sea route', '16.9, 47.0 · 15.5, 51 · 17, 54.5 · 19.8, 55.2', "The Widow's Tides"],
    ["The Pilgrims' Way", 'road', '38.5, 52.8 · 43, 60 · 50, 56 · 58.5, 50.5', 'Thieves'],
    ['The Barrens Track', 'trail', '64.1, 41.8 · 70, 44 · 75, 47 · 79.5, 49.0', 'Seamrot'],
  ].map(([name, type, path, dangers]) => ({ name, type, pts: P(path), dangers }));
  const T = makeTraffic({ routes, heightAt: (x) => -Math.abs(x - 0.5) });
  const still = absDay(1312, 10, 9) + 13 / 26;
  const now = T.at(still);
  const on = (list, route) => list.filter(t => t.route === route);

  check(now.length > 150, 'the known lands are busy at the Stillness: ' + now.length + ' travellers');
  check(JSON.stringify(T.at(still).map(t => [t.id, t.f])) === JSON.stringify(now.map(t => [t.id, t.f])), 'the same moment always shows the same travellers in the same places');
  check(now.every(t => t.x >= 0 && t.x <= 1 && t.y >= 0 && t.y <= 1), 'every traveller is on the map');
  check(now.every(t => !t.route || (t.f >= -1e-9 && t.f <= 1 + 1e-9)), 'travellers on a route stay between its ends');
  check(now.every(t => t.title && T.describe(t).length > 0), 'every traveller has a card');
  check(['wagons', 'riders', 'walkers', 'barge', 'sail', 'elk', 'greyhorn', 'warship', 'soldiers'].every(k => now.some(t => t.kind === k)), 'boats, road traffic, patrols and herds are all out');

  // the present crises (14)
  check(!iceGateShut(still) && iceGateShut(absDay(1312, 10, 20)), 'the Ice Gate is days from closing on 9 Longdark and shut by its middle (03, 14)');
  check(iceGateShut(absDay(1313, 3, 30)) && !iceGateShut(absDay(1313, 4, 1)), 'the Ice Gate opens at the end of Greening in an ordinary winter');
  check(!hardWinter(1312), '1312 is not a hard winter, or the gate would already be shut');
  check(on(now, 'The North Road').some(t => /Rimegate/.test(t.title)), 'wagons now setting out north go only as far as Rimegate, because the gate will be shut when they arrive');
  const upVell = on(now, 'The Vell Barges').filter(t => t.f1 === 0);
  check(upVell.length > 0 && upVell.every(t => t.turned), 'the Ironguard turns back every barge heading upriver (04 > Vellmouth)');
  check(on(now, 'The Coast Road').every(t => t.legs[0].f0 === 0), 'no one leaves Saltmere while it is under quarantine');
  check(on(now, 'The Salt Run').every(t => /cooling boat|Pike/.test(t.title)), 'only the cooling boats and the night barges run on the Salt Run under quarantine');
  const before = T.at(absDay(1310, 5, 16) + 0.5);
  check(on(before, 'The Vell Barges').filter(t => t.f1 === 0).every(t => !t.turned), 'before the fever, barges climb the Vell freely');
  check(on(before, 'The Vell Barges').length > on(now, 'The Vell Barges').length * 2, 'the river is far busier before the fever');
  check(on(T.at(absDay(1308, 5, 16) + 0.5), 'The Hollow Sea Lane').every(t => t.kind !== 'engine'), 'no engine ships before the Concord launched its first in 1309');
  check(now.some(t => /Relic hunters bound for the Sink/.test(t.title)), 'the Lastlight Relic Rush fills the King\'s Road eastbound');
  check(!before.some(t => /Relic hunters/.test(t.title)), 'there was no relic rush before Rot 1311');

  // seasons and festivals
  const pilgrims = abs => on(T.at(abs), "The Pilgrims' Way").filter(t => t.kind === 'walkers').reduce((a, t) => a + t.n, 0);
  check(pilgrims(absDay(1312, 11, 30) + 0.5) > pilgrims(absDay(1312, 5, 16) + 0.5) * 4, "the Pilgrims' Way is busiest at the Dead Days");
  check(T.at(absDay(1312, 5, 16) + 0.5).some(t => t.kind === 'whales') && !now.some(t => t.kind === 'whales'), 'rimewhales feed along the ice edge in summer and are gone in winter');
  const exp = abs => T.at(abs).find(t => t.named && /Expedition/.test(t.title));
  check(exp(still) && exp(still).state === 'dwell' && exp(absDay(1313, 1, 12) + 0.5).f === exp(still).f, 'the Lantern College expedition is gathering at Lastlight, and the map never schedules when it leaves');

  // waiting out the Spine's pass storms on the King's Road
  const { eventsNear } = await import('../app/src/map/weather.js');
  const storm = eventsNear(absDay(1313, 0, 1)).find(e => e.kind === 'passStorm' && e.start > absDay(1312, 10, 1));
  if (storm) {
    const mid = storm.start + storm.len / 2, waiting = on(T.at(mid), "The King's Road").filter(t => t.state === 'wait');
    check(waiting.length > 0 && waiting.every(t => /pass storm/.test(t.note)), 'travellers wait out a pass storm in the pass huts');
  }
  check(widowNight(absDay(1312, 11, 16) + 0.96) > 0.9 && widowNight(absDay(1312, 11, 16) + 0.5) < widowNight(absDay(1312, 11, 16) + 0.96), "the Widow's Night falls on the night of 16 Deepcold 1312, both moons full at midnight");

  // fast enough to run every frame in a time-lapse
  let t0 = Date.now(); for (let i = 0; i < 100; i++) T.at(still + i * 0.0006);
  check((Date.now() - t0) / 100 < 6, 'working out who is where takes a few milliseconds');

  console.log(`traffic: ${checks} checks passed`);
})().catch(e => { console.error(e); process.exit(1); });
