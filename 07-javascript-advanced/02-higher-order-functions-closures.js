/**
 * 02 - Higher-Order Functions, Callbacks & Memoization Closure
 */

function compose(...fns) {
  return (initial) => fns.reduceRight((acc, fn) => fn(acc), initial);
}

function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const double = (x) => x * 2;
const addTen = (x) => x + 10;
const transform = compose(addTen, double);

const slowSquare = memoize((n) => n * n);
console.log("compose(addTen, double)(5) =", transform(5));
console.log("memoized square(12) =", slowSquare(12), slowSquare(12));
