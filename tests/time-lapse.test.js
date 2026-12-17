const assert = require('assert');
const TimeLapse = require('../app/src/main/assets/simulation/time-lapse.js');
const day = TimeLapse.DAY_MS;
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };

const durations = {
  day: TimeLapse.durationForInterval(0, day),
  week: TimeLapse.durationForInterval(0, 7 * day),
  month: TimeLapse.durationForInterval(0, 32 * day),
  year: TimeLapse.durationForInterval(0, 388 * day)
};
ok(durations.day > durations.week, 'a week compresses more aggressively than a day');
ok(durations.week > durations.month, 'a month compresses more aggressively than a week');
ok(durations.month > durations.year, 'a year is the fastest and shortest time-lapse');
ok(durations.year >= 3000, 'even a year remains visible rather than becoming an instantaneous date jump');

const lapse = TimeLapse.createTimeLapse(1000, 1000 + 100 * day);
const beginning = lapse.sample(0);
const middle = lapse.sample(lapse.durationMs / 2);
const end = lapse.sample(lapse.durationMs);
ok(beginning.worldTimeMs === 1000 && beginning.progress === 0, 'time-lapse begins at the exact saved world time');
ok(middle.worldTimeMs > 1000 && middle.worldTimeMs < 1000 + 100 * day && middle.progress === 0.5, 'time-lapse exposes an intermediate world timestamp for visible progression');
ok(end.worldTimeMs === 1000 + 100 * day && end.complete, 'time-lapse lands on the exact requested target');
assert.throws(() => TimeLapse.createTimeLapse(10, 10), /later than its start/); checks++;
assert.throws(() => lapse.sample(-1), /non-negative/); checks++;

console.log('Time-lapse: ' + checks + ' checks passed');
