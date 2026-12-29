const BEST_KEY = "wd_cse18_quiz_best";
const BANK = [
  { q: "Which tag represents self-contained content like a blog post?", opts: ["<article>", "<span>", "<br>", "<meta>"], ans: 0 },
  { q: "Which CSS unit scales relative to the root font size?", opts: ["px", "rem", "cm", "pt"], ans: 1 },
  { q: "Which runs before setTimeout(fn, 0) in the Event Loop?", opts: ["UI render", "Promise.then microtask", "Another setTimeout", "XHR"], ans: 1 },
  { q: "Which method creates a deep copy of structured data natively?", opts: ["Object.assign", "structuredClone", "slice()", "concat()"], ans: 1 },
];

const qEl = document.getElementById("question");
const optsEl = document.getElementById("options");
const startBtn = document.getElementById("startBtn");
const timerEl = document.getElementById("timer");
const bestEl = document.getElementById("highScore");
const progressBar = document.getElementById("progressBar");

let bestScore = Number(localStorage.getItem(BEST_KEY) || 0);
let index = 0;
let score = 0;
let timeLeft = 15;
let timerId = null;

bestEl.textContent = `Best: ${bestScore}`;

function startTimer() {
  clearInterval(timerId);
  timeLeft = 15;
  timerEl.textContent = `${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) nextQuestion(false);
  }, 1000);
}

function showQuestion() {
  if (index >= BANK.length) {
    clearInterval(timerId);
    progressBar.style.width = "100%";
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(BEST_KEY, String(bestScore));
      bestEl.textContent = `Best: ${bestScore}`;
    }
    optsEl.innerHTML = "";
    qEl.textContent = `Finished! You scored ${score} / ${BANK.length}`;
    startBtn.hidden = false;
    startBtn.textContent = "Play Again";
    return;
  }

  const item = BANK[index];
  progressBar.style.width = `${(index / BANK.length) * 100}%`;
  qEl.textContent = item.q;
  optsEl.innerHTML = "";
  item.opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = opt;
    btn.addEventListener("click", () => nextQuestion(i === item.ans));
    optsEl.appendChild(btn);
  });
  startTimer();
}

function nextQuestion(isCorrect) {
  if (isCorrect) score += 1;
  index += 1;
  showQuestion();
}

startBtn.addEventListener("click", () => {
  index = 0;
  score = 0;
  startBtn.hidden = true;
  showQuestion();
});
