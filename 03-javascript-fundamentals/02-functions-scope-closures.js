/**
 * 02 - Functions, Scope, Hoisting & Closures
 */

// Function declaration (hoisted)
function greet(name = "Student") {
  return `Hello, ${name}!`;
}

// Arrow function (not hoisted)
const square = (n) => n * n;

// Closure: inner function remembers outer variable `count`
function createCounter(initial = 0) {
  let count = initial;
  return {
    increment: () => ++count,
    decrement: () => --count,
    value: () => count,
  };
}

// Block scope vs function scope
const outer = "global-ish";
function demoScope() {
  const local = "function-scoped";
  if (true) {
    const blockOnly = "block-scoped";
    return `${outer} | ${local} | ${blockOnly}`;
  }
  return `${outer} | ${local}`;
}

const counter = createCounter(10);
console.log(greet("Harsh"), "square(4):", square(4));
console.log("Counter:", counter.increment(), counter.increment(), counter.decrement());
console.log("Scope:", demoScope());
