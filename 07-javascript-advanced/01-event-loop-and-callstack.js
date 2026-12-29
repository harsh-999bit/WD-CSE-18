/**
 * 01 - Execution Context, Call Stack & Event Loop Order
 * Sync code -> Microtasks (Promises) -> Macrotasks (setTimeout)
 */

console.log("1. Synchronous start");

setTimeout(() => {
  console.log("4. Macrotask (setTimeout 0ms)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtask (Promise.then)");
});

console.log("2. Synchronous end");
