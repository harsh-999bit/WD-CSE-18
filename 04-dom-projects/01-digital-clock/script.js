const timeEl = document.getElementById("clockTime");
const dateEl = document.getElementById("clockDate");
const toggleBtn = document.getElementById("toggleFormat");

let use24Hour = true;

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  let suffix = "";

  if (!use24Hour) {
    suffix = hours >= 12 ? " PM" : " AM";
    hours = hours % 12 || 12;
  }

  timeEl.textContent = `${String(hours).padStart(2, "0")}:${minutes}:${seconds}${suffix}`;
  dateEl.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

toggleBtn.addEventListener("click", () => {
  use24Hour = !use24Hour;
  toggleBtn.textContent = use24Hour ? "Switch to 12-Hour" : "Switch to 24-Hour";
  updateClock();
});

updateClock();
setInterval(updateClock, 1000);
