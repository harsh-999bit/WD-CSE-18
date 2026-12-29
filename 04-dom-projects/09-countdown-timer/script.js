const input = document.getElementById("secondsInput");
const display = document.getElementById("timeDisplay");
const statusEl = document.getElementById("status");
let remaining = 60;
let intervalId = null;

function render() {
  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  display.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

document.getElementById("startBtn").addEventListener("click", () => {
  clearInterval(intervalId);
  remaining = Math.max(1, Number(input.value) || 60);
  statusEl.textContent = "Counting down...";
  render();
  intervalId = setInterval(() => {
    remaining -= 1;
    render();
    if (remaining <= 0) {
      clearInterval(intervalId);
      statusEl.textContent = "Time's up!";
    }
  }, 1000);
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(intervalId);
  remaining = Math.max(1, Number(input.value) || 60);
  statusEl.textContent = "";
  render();
});
render();
