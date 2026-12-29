/**
 * 04 - Debouncing, Throttling & Shallow vs Deep Copies
 */

export function debounce(fn, delayMs = 250) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), delayMs);
  };
}

export function throttle(fn, intervalMs = 250) {
  let lastRun = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastRun >= intervalMs) {
      lastRun = now;
      fn.apply(this, args);
    }
  };
}

export function shallowCopy(obj) {
  return { ...obj };
}

export function deepCopy(obj) {
  return typeof structuredClone === "function"
    ? structuredClone(obj)
    : JSON.parse(JSON.stringify(obj));
}
