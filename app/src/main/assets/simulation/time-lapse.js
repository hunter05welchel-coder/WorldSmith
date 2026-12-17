/* Presentation clock for accelerated, visible time skips.
   This controller never mutates world state. Its sampled timestamps are consumed by
   the authoritative runtime, which resolves and checkpoints real causal processes. */
(function (root) {
  'use strict';

  const DAY_HOURS = 26;
  const DAY_MS = DAY_HOURS * 60 * 60 * 1000;
  const DEFAULT_BASE_DURATION_MS = 20000;
  const DEFAULT_MIN_DURATION_MS = 3000;

  function safeTime(value, label) {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error((label || 'time') + ' must be a non-negative safe integer');
    return value;
  }

  function durationForInterval(startWorldTimeMs, targetWorldTimeMs, options) {
    const start = safeTime(startWorldTimeMs, 'start world time');
    const target = safeTime(targetWorldTimeMs, 'target world time');
    if (target <= start) throw new Error('time-lapse target must be later than its start');
    const config = options || {};
    const base = config.baseDurationMs == null ? DEFAULT_BASE_DURATION_MS : safeTime(config.baseDurationMs, 'base duration');
    const minimum = config.minimumDurationMs == null ? DEFAULT_MIN_DURATION_MS : safeTime(config.minimumDurationMs, 'minimum duration');
    if (base < 1 || minimum < 1 || minimum > base) throw new Error('time-lapse duration bounds are invalid');
    const days = (target - start) / DAY_MS;
    // Longer skips are compressed more aggressively. The floor prevents long spans
    // from becoming an invisible instant while keeping a year faster than a month.
    return Math.max(minimum, Math.round(base / Math.log2(days + 1)));
  }

  function createTimeLapse(startWorldTimeMs, targetWorldTimeMs, options) {
    const start = safeTime(startWorldTimeMs, 'start world time');
    const target = safeTime(targetWorldTimeMs, 'target world time');
    if (target <= start) throw new Error('time-lapse target must be later than its start');
    const durationMs = durationForInterval(start, target, options);

    function sample(realElapsedMs) {
      if (typeof realElapsedMs !== 'number' || !Number.isFinite(realElapsedMs) || realElapsedMs < 0) {
        throw new Error('real elapsed time must be finite and non-negative');
      }
      const progress = Math.max(0, Math.min(1, realElapsedMs / durationMs));
      const complete = progress >= 1;
      const worldTimeMs = complete ? target : start + Math.floor((target - start) * progress);
      return { startWorldTimeMs: start, targetWorldTimeMs: target, worldTimeMs, progress, complete, durationMs };
    }

    return {
      startWorldTimeMs: start,
      targetWorldTimeMs: target,
      durationMs,
      sample
    };
  }

  const API = { DAY_MS, durationForInterval, createTimeLapse };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationTimeLapse = API;
})(typeof window !== 'undefined' ? window : this);
