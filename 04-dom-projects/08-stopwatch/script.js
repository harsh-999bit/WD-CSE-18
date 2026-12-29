const display = document.getElementById("display");
let elapsedTenths = 0;
let timerId = null;

function format(tenths) {
  const mins = Math.floor(tenths / 600);
  const secs = Math.floor((tenths % 600) / 10);
  const dec = tenths % 10;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${dec}`;
}

document.getElementById("startBtn").addEventListener("click", () => {
  if (timerId !== null) return;
  timerId = setInterval(() => {
    elapsedTenths += 1;
    display.textContent = format(elapsedTenths);
  }, 100);
});

document.getElementById("pauseBtn").addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(timerId);
  timerId = null;
  elapsedTenths = 0;
  display.textContent = "00:00.0";
});
