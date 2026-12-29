/**
 * 03 - Arrays, Objects, Strings, Destructuring, Spread & Rest
 */

const students = [
  { name: "Aarav", score: 88, track: "JS" },
  { name: "Priya", score: 94, track: "CSS" },
  { name: "Rohan", score: 72, track: "JS" },
];

// Array methods: map, filter, reduce
const topNames = students
  .filter((s) => s.score >= 80)
  .map((s) => s.name.toUpperCase());

const averageScore =
  students.reduce((sum, s) => sum + s.score, 0) / students.length;

// Object methods & destructuring
const [firstStudent, ...others] = students;
const { name, score } = firstStudent;
const updatedStudent = { ...firstStudent, score: score + 2 };

console.log("Top names:", topNames);
console.log("Average:", averageScore.toFixed(1));
console.log("Updated:", updatedStudent, "Others:", others.length);
console.log("Keys:", Object.keys(updatedStudent));
console.log("Entries:", Object.entries(updatedStudent));
