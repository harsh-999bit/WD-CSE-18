const QUESTIONS = [
  { q: "Which HTML element defines the main content?", options: ["<main>", "<div id='top'>", "<section>", "<head>"], answer: 0 },
  { q: "Which CSS property creates flexible 1D layouts?", options: ["display: block", "display: flex", "float: left", "position: fixed"], answer: 1 },
  { q: "Which method attaches a single listener to a parent element?", options: ["Event bubbling", "Event delegation", "Hoisting", "Currying"], answer: 1 },
];

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const progressEl = document.getElementById("progress");
const restartBtn = document.getElementById("restartBtn");

let idx = 0;
let score = 0;

function render() {
  choicesEl.innerHTML = "";
  if (idx >= QUESTIONS.length) {
    questionEl.textContent = `Quiz Complete! Score: ${score} / ${QUESTIONS.length}`;
    progressEl.textContent = "";
    restartBtn.hidden = false;
    return;
  }
  restartBtn.hidden = true;
  const item = QUESTIONS[idx];
  questionEl.textContent = item.q;
  progressEl.textContent = `Question ${idx + 1} of ${QUESTIONS.length}`;
  item.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      if (i === item.answer) score += 1;
      idx += 1;
      render();
    });
    choicesEl.appendChild(btn);
  });
}

restartBtn.addEventListener("click", () => { idx = 0; score = 0; render(); });
render();
