const PROJECTS = [
  { title: "Weather App", cat: "api", desc: "Real-time forecast powered by Open-Meteo API." },
  { title: "E-commerce UI", cat: "ui", desc: "Searchable catalog with persistent shopping cart." },
  { title: "Task Dashboard", cat: "ui", desc: "Priority tracking with live metrics and localStorage." },
  { title: "Quiz Engine", cat: "api", desc: "Category-based timed quiz with saved high scores." },
];

const grid = document.getElementById("projectGrid");
const filterBar = document.getElementById("filterBar");
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("portfolio_theme") === "dark") {
  document.body.classList.add("dark");
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
});

function renderProjects(category = "all") {
  const list = category === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === category);
  grid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p>`;
    grid.appendChild(card);
  });
}

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-cat]");
  if (!btn) return;
  filterBar.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.cat);
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("cStatus").textContent = "Thanks! Your message was validated locally.";
  e.target.reset();
});

renderProjects();
