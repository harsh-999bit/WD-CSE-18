const HISTORY_KEY = "weather_recent_cities";
const form = document.getElementById("searchForm");
const input = document.getElementById("cityInput");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const historyEl = document.getElementById("history");

let recent = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");

function renderHistory() {
  historyEl.innerHTML = "";
  recent.forEach((city) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = city;
    btn.addEventListener("click", () => fetchWeather(city));
    historyEl.appendChild(btn);
  });
}

async function fetchWeather(city) {
  statusEl.textContent = `Loading weather for "${city}"...`;
  resultEl.hidden = true;

  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    if (!geoRes.ok) throw new Error("Unable to reach geocoding service");
    const geo = await geoRes.json();
    if (!geo.results || geo.results.length === 0) {
      throw new Error(`City "${city}" not found`);
    }

    const { latitude, longitude, name, country } = geo.results[0];
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
    );
    if (!weatherRes.ok) throw new Error("Unable to fetch forecast");
    const data = await weatherRes.json();
    const current = data.current;

    document.getElementById("cityName").textContent = `${name}, ${country}`;
    document.getElementById("temp").textContent = `${current.temperature_2m}°C`;
    document.getElementById("details").textContent =
      `Humidity: ${current.relative_humidity_2m}% | Wind: ${current.wind_speed_10m} km/h`;
    statusEl.textContent = "";
    resultEl.hidden = false;

    recent = [name, ...recent.filter((c) => c !== name)].slice(0, 5);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(recent));
    renderHistory();
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (city) fetchWeather(city);
});

renderHistory();
