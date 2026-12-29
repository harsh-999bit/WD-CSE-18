/**
 * 01 - JavaScript Basics: Variables, Data Types, Operators, Conditionals & Loops
 */

// Variables (prefer const, use let when reassigning)
const courseName = "WD-CSE-18";
let completedLessons = 0;

// Data types
const samples = {
  string: "Frontend",
  number: 42,
  boolean: true,
  empty: null,
  notAssigned: undefined,
  array: ["HTML", "CSS", "JS"],
  object: { topic: "Basics" },
};

// Operators & Conditionals
function classifyScore(score) {
  if (score >= 90) return "A+";
  if (score >= 75) return "A";
  if (score >= 60) return "B";
  return score >= 40 ? "C" : "Needs Improvement";
}

// Loops (for, for..of, while)
function sumUpTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i += 1) {
    total += i;
  }
  return total;
}

completedLessons += 1;
console.log(courseName, "lessons:", completedLessons, samples.array);
console.log("Grade(82):", classifyScore(82));
console.log("Sum(1..5):", sumUpTo(5));
